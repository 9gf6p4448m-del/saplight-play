var nd=0,Pc=1,id=2;var to=1,sd=2,Zn=3,Cn=0,Ft=1,xt=2,Dn=0,Qi=1,Lt=2,Lc=3,Bc=4,rd=5,Ci=100,od=101,ad=102,ld=103,cd=104,hd=200,ud=201,dd=202,fd=203,$o=204,Ko=205,pd=206,md=207,gd=208,vd=209,yd=210,xd=211,_d=212,bd=213,Md=214,ma=0,ga=1,va=2,es=3,ya=4,xa=5,_a=6,ba=7,Dc=0,Td=1,Ed=2,yi=0,Ma=1,Ta=2,Ea=3,ir=4,Sa=5,wa=6,Aa=7,xc="attached",Sd="detached",Nc=300,fs=301,ps=302,Ra=303,Ca=304,no=306,In=1e3,tn=1001,qs=1002,Ht=1003,Ia=1004;var ms=1005;var Tt=1006,sr=1007;var xn=1008;var $n=1009,Uc=1010,Fc=1011,rr=1012,Pa=1013,Ui=1014,Kt=1015,zt=1016,La=1017,Ba=1018,or=1020,Oc=35902,Hc=1021,kc=1022,pn=1023,zc=1024,Vc=1025,Ys=1026,ar=1027,Da=1028,Na=1029,Gc=1030,Ua=1031;var Fa=1033,io=33776,so=33777,ro=33778,oo=33779,Oa=35840,Ha=35841,ka=35842,za=35843,Va=36196,Ga=37492,Wa=37496,Xa=37808,qa=37809,Ya=37810,Za=37811,$a=37812,Ka=37813,ja=37814,Ja=37815,Qa=37816,el=37817,tl=37818,nl=37819,il=37820,sl=37821,ao=36492,rl=36494,ol=36495,Wc=36283,al=36284,ll=36285,cl=36286;var ts=2300,ns=2301,Zo=2302,_c=2400,bc=2401,Mc=2402,wd=2500;var Xc=0,lo=1,lr=2,Ad=3200,Rd=3201;var qc=0,Cd=1,Nn="",je="srgb",It="srgb-linear",Dr="linear",ot="srgb";var Ji=7680;var Tc=519,Id=512,Pd=513,Ld=514,Yc=515,Bd=516,Dd=517,Nd=518,Ud=519,jo=35044,Zc=35048;var $c="300 es",kn=2e3,Nr=2001;var hi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],mu=1234567,Lr=Math.PI/180,is=180/Math.PI;function Rn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xt[s&255]+Xt[s>>8&255]+Xt[s>>16&255]+Xt[s>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[t&63|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[n&255]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]).toLowerCase()}function ze(s,e,t){return Math.max(e,Math.min(t,s))}function Kc(s,e){return(s%e+e)%e}function vp(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function yp(s,e,t){return s!==e?(t-s)/(e-s):0}function Br(s,e,t){return(1-t)*s+t*e}function xp(s,e,t,n){return Br(s,e,1-Math.exp(-t*n))}function _p(s,e=1){return e-Math.abs(Kc(s,e*2)-e)}function bp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Mp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Tp(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Ep(s,e){return s+Math.random()*(e-s)}function Sp(s){return s*(.5-Math.random())}function wp(s){s!==void 0&&(mu=s);let e=mu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ap(s){return s*Lr}function Rp(s){return s*is}function Cp(s){return(s&s-1)===0&&s!==0}function Ip(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Pp(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Lp(s,e,t,n,i){let r=Math.cos,o=Math.sin,l=r(t/2),a=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(l*h,a*u,a*d,l*c);break;case"YZY":s.set(a*d,l*h,a*u,l*c);break;case"ZXZ":s.set(a*u,a*d,l*h,l*c);break;case"XZX":s.set(l*h,a*g,a*f,l*c);break;case"YXY":s.set(a*f,l*h,a*g,l*c);break;case"ZYZ":s.set(a*g,a*f,l*h,l*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function An(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function dt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Ae={DEG2RAD:Lr,RAD2DEG:is,generateUUID:Rn,clamp:ze,euclideanModulo:Kc,mapLinear:vp,inverseLerp:yp,lerp:Br,damp:xp,pingpong:_p,smoothstep:bp,smootherstep:Mp,randInt:Tp,randFloat:Ep,randFloatSpread:Sp,seededRandom:wp,degToRad:Ap,radToDeg:Rp,isPowerOfTwo:Cp,ceilPowerOfTwo:Ip,floorPowerOfTwo:Pp,setQuaternionFromProperEuler:Lp,normalize:dt,denormalize:An},ae=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Fe=class s{constructor(e,t,n,i,r,o,l,a,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,l,a,c)}set(e,t,n,i,r,o,l,a,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=l,h[3]=t,h[4]=r,h[5]=a,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],l=n[3],a=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],y=i[0],m=i[3],p=i[6],_=i[1],T=i[4],x=i[7],w=i[2],A=i[5],S=i[8];return r[0]=o*y+l*_+a*w,r[3]=o*m+l*T+a*A,r[6]=o*p+l*x+a*S,r[1]=c*y+h*_+u*w,r[4]=c*m+h*T+u*A,r[7]=c*p+h*x+u*S,r[2]=d*y+f*_+g*w,r[5]=d*m+f*T+g*A,r[8]=d*p+f*x+g*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],h=e[8];return t*o*h-t*l*c-n*r*h+n*l*a+i*r*c-i*o*a}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],h=e[8],u=h*o-l*c,d=l*a-h*r,f=c*r-o*a,g=t*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=u*y,e[1]=(i*c-h*n)*y,e[2]=(l*n-i*o)*y,e[3]=d*y,e[4]=(h*t-i*a)*y,e[5]=(i*r-l*t)*y,e[6]=f*y,e[7]=(n*a-c*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,l){let a=Math.cos(r),c=Math.sin(r);return this.set(n*a,n*c,-n*(a*o+c*l)+o+e,-i*c,i*a,-i*(-c*o+a*l)+l+t,0,0,1),this}scale(e,t){return this.premultiply(Wl.makeScale(e,t)),this}rotate(e){return this.premultiply(Wl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Wl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Wl=new Fe;function jc(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Zs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Fd(){let s=Zs("canvas");return s.style.display="block",s}var gu={};function co(s){s in gu||(gu[s]=!0,console.warn(s))}function Od(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Hd(s){let e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function kd(s){let e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var vu=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yu=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bp(){let s={enabled:!0,workingColorSpace:It,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ot&&(i.r=ci(i.r),i.g=ci(i.g),i.b=ci(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ot&&(i.r=Xs(i.r),i.g=Xs(i.g),i.b=Xs(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Nn?Dr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[It]:{primaries:e,whitePoint:n,transfer:Dr,toXYZ:vu,fromXYZ:yu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:e,whitePoint:n,transfer:ot,toXYZ:vu,fromXYZ:yu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:je}}}),s}var We=Bp();function ci(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Xs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Rs,Jo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Rs===void 0&&(Rs=Zs("canvas")),Rs.width=e.width,Rs.height=e.height;let i=Rs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Rs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Zs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ci(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ci(t[n]/255)*255):t[n]=ci(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Dp=0,$s=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=Rn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,l=i.length;o<l;o++)i[o].isDataTexture?r.push(Xl(i[o].image)):r.push(Xl(i[o]))}else r=Xl(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Xl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Jo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Np=0,Et=class s extends hi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=tn,i=tn,r=Tt,o=xn,l=pn,a=$n,c=s.DEFAULT_ANISOTROPY,h=Nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=Rn(),this.name="",this.source=new $s(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=a,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Nc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case In:e.x=e.x-Math.floor(e.x);break;case tn:e.x=e.x<0?0:1;break;case qs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case In:e.y=e.y-Math.floor(e.y);break;case tn:e.y=e.y<0?0:1;break;case qs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Et.DEFAULT_IMAGE=null;Et.DEFAULT_MAPPING=Nc;Et.DEFAULT_ANISOTROPY=1;var nt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,a=e.elements,c=a[0],h=a[4],u=a[8],d=a[1],f=a[5],g=a[9],y=a[2],m=a[6],p=a[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,x=(f+1)/2,w=(p+1)/2,A=(h+d)/4,S=(u+y)/4,C=(g+m)/4;return T>x&&T>w?T<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(T),i=A/n,r=S/n):x>w?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=A/i,r=C/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=S/r,i=C/r),this.set(n,i,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-y)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this.z=ze(this.z,e.z,t.z),this.w=ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this.z=ze(this.z,e,t),this.w=ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qo=class extends hi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new nt(0,0,e,t),this.scissorTest=!1,this.viewport=new nt(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Et(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let l=0;l<o;l++)this.textures[l]=r.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new $s(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yt=class extends Qo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ur=class extends Et{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ea=class extends Et{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,l){let a=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],g=r[o+2],y=r[o+3];if(l===0){e[t+0]=a,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(l===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=y;return}if(u!==y||a!==d||c!==f||h!==g){let m=1-l,p=a*d+c*f+h*g+u*y,_=p>=0?1:-1,T=1-p*p;if(T>Number.EPSILON){let w=Math.sqrt(T),A=Math.atan2(w,p*_);m=Math.sin(m*A)/w,l=Math.sin(l*A)/w}let x=l*_;if(a=a*m+d*x,c=c*m+f*x,h=h*m+g*x,u=u*m+y*x,m===1-l){let w=1/Math.sqrt(a*a+c*c+h*h+u*u);a*=w,c*=w,h*=w,u*=w}}e[t]=a,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let l=n[i],a=n[i+1],c=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=l*g+h*u+a*f-c*d,e[t+1]=a*g+h*d+c*u-l*f,e[t+2]=c*g+h*f+l*d-a*u,e[t+3]=h*g-l*u-a*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,l=Math.cos,a=Math.sin,c=l(n/2),h=l(i/2),u=l(r/2),d=a(n/2),f=a(i/2),g=a(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],l=t[5],a=t[9],c=t[2],h=t[6],u=t[10],d=n+l+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-a)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>l&&n>u){let f=2*Math.sqrt(1+n-l-u);this._w=(h-a)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(l>u){let f=2*Math.sqrt(1+l-n-u);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(a+h)/f}else{let f=2*Math.sqrt(1+u-n-l);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(a+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,l=t._x,a=t._y,c=t._z,h=t._w;return this._x=n*h+o*l+i*c-r*a,this._y=i*h+o*a+r*l-n*c,this._z=r*h+o*c+n*a-i*l,this._w=o*h-n*l-i*a-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,l=o*e._w+n*e._x+i*e._y+r*e._z;if(l<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,l=-l):this.copy(e),l>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let a=1-l*l;if(a<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(a),h=Math.atan2(c,l),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,l=e.z,a=e.w,c=2*(o*i-l*n),h=2*(l*t-r*i),u=2*(r*n-o*t);return this.x=t+a*c+o*u-l*h,this.y=n+a*h+l*c-r*u,this.z=i+a*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this.z=ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this.z=ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,l=t.y,a=t.z;return this.x=i*a-r*l,this.y=r*o-n*a,this.z=n*l-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ql.copy(this).projectOnVector(e),this.sub(ql)}reflect(e){return this.sub(ql.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ql=new R,xu=new Zt,nn=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(En.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(En.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=En.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,l=r.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,En):En.fromBufferAttribute(r,o),En.applyMatrix4(e.matrixWorld),this.expandByPoint(En);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_o.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_o.copy(n.boundingBox)),_o.applyMatrix4(e.matrixWorld),this.union(_o)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,En),En.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(br),bo.subVectors(this.max,br),Cs.subVectors(e.a,br),Is.subVectors(e.b,br),Ps.subVectors(e.c,br),Ti.subVectors(Is,Cs),Ei.subVectors(Ps,Is),Zi.subVectors(Cs,Ps);let t=[0,-Ti.z,Ti.y,0,-Ei.z,Ei.y,0,-Zi.z,Zi.y,Ti.z,0,-Ti.x,Ei.z,0,-Ei.x,Zi.z,0,-Zi.x,-Ti.y,Ti.x,0,-Ei.y,Ei.x,0,-Zi.y,Zi.x,0];return!Yl(t,Cs,Is,Ps,bo)||(t=[1,0,0,0,1,0,0,0,1],!Yl(t,Cs,Is,Ps,bo))?!1:(Mo.crossVectors(Ti,Ei),t=[Mo.x,Mo.y,Mo.z],Yl(t,Cs,Is,Ps,bo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,En).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(En).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ei=[new R,new R,new R,new R,new R,new R,new R,new R],En=new R,_o=new nn,Cs=new R,Is=new R,Ps=new R,Ti=new R,Ei=new R,Zi=new R,br=new R,bo=new R,Mo=new R,$i=new R;function Yl(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){$i.fromArray(s,r);let l=i.x*Math.abs($i.x)+i.y*Math.abs($i.y)+i.z*Math.abs($i.z),a=e.dot($i),c=t.dot($i),h=n.dot($i);if(Math.max(-Math.max(a,c,h),Math.min(a,c,h))>l)return!1}return!0}var Up=new nn,Mr=new R,Zl=new R,$t=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Up.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Mr.subVectors(e,this.center);let t=Mr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Mr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Mr.copy(e.center).add(Zl)),this.expandByPoint(Mr.copy(e.center).sub(Zl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ti=new R,$l=new R,To=new R,Si=new R,Kl=new R,Eo=new R,jl=new R,Ii=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ti.copy(this.origin).addScaledVector(this.direction,t),ti.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){$l.copy(e).add(t).multiplyScalar(.5),To.copy(t).sub(e).normalize(),Si.copy(this.origin).sub($l);let r=e.distanceTo(t)*.5,o=-this.direction.dot(To),l=Si.dot(this.direction),a=-Si.dot(To),c=Si.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*a-l,d=o*l-a,g=r*h,u>=0)if(d>=-g)if(d<=g){let y=1/h;u*=y,d*=y,f=u*(u+o*d+2*l)+d*(o*u+d+2*a)+c}else d=r,u=Math.max(0,-(o*d+l)),f=-u*u+d*(d+2*a)+c;else d=-r,u=Math.max(0,-(o*d+l)),f=-u*u+d*(d+2*a)+c;else d<=-g?(u=Math.max(0,-(-o*r+l)),d=u>0?-r:Math.min(Math.max(-r,-a),r),f=-u*u+d*(d+2*a)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-a),r),f=d*(d+2*a)+c):(u=Math.max(0,-(o*r+l)),d=u>0?r:Math.min(Math.max(-r,-a),r),f=-u*u+d*(d+2*a)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+l)),f=-u*u+d*(d+2*a)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy($l).addScaledVector(To,d),f}intersectSphere(e,t){ti.subVectors(e.center,this.origin);let n=ti.dot(this.direction),i=ti.dot(ti)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),l=n-o,a=n+o;return a<0?null:l<0?this.at(a,t):this.at(l,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,l,a,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(l=(e.min.z-d.z)*u,a=(e.max.z-d.z)*u):(l=(e.max.z-d.z)*u,a=(e.min.z-d.z)*u),n>a||l>i)||((l>n||n!==n)&&(n=l),(a<i||i!==i)&&(i=a),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ti)!==null}intersectTriangle(e,t,n,i,r){Kl.subVectors(t,e),Eo.subVectors(n,e),jl.crossVectors(Kl,Eo);let o=this.direction.dot(jl),l;if(o>0){if(i)return null;l=1}else if(o<0)l=-1,o=-o;else return null;Si.subVectors(this.origin,e);let a=l*this.direction.dot(Eo.crossVectors(Si,Eo));if(a<0)return null;let c=l*this.direction.dot(Kl.cross(Si));if(c<0||a+c>o)return null;let h=-l*Si.dot(jl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pe=class s{constructor(e,t,n,i,r,o,l,a,c,h,u,d,f,g,y,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,l,a,c,h,u,d,f,g,y,m)}set(e,t,n,i,r,o,l,a,c,h,u,d,f,g,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=l,p[13]=a,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Ls.setFromMatrixColumn(e,0).length(),r=1/Ls.setFromMatrixColumn(e,1).length(),o=1/Ls.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),l=Math.sin(n),a=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,g=l*h,y=l*u;t[0]=a*h,t[4]=-a*u,t[8]=c,t[1]=f+g*c,t[5]=d-y*c,t[9]=-l*a,t[2]=y-d*c,t[6]=g+f*c,t[10]=o*a}else if(e.order==="YXZ"){let d=a*h,f=a*u,g=c*h,y=c*u;t[0]=d+y*l,t[4]=g*l-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-l,t[2]=f*l-g,t[6]=y+d*l,t[10]=o*a}else if(e.order==="ZXY"){let d=a*h,f=a*u,g=c*h,y=c*u;t[0]=d-y*l,t[4]=-o*u,t[8]=g+f*l,t[1]=f+g*l,t[5]=o*h,t[9]=y-d*l,t[2]=-o*c,t[6]=l,t[10]=o*a}else if(e.order==="ZYX"){let d=o*h,f=o*u,g=l*h,y=l*u;t[0]=a*h,t[4]=g*c-f,t[8]=d*c+y,t[1]=a*u,t[5]=y*c+d,t[9]=f*c-g,t[2]=-c,t[6]=l*a,t[10]=o*a}else if(e.order==="YZX"){let d=o*a,f=o*c,g=l*a,y=l*c;t[0]=a*h,t[4]=y-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-l*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-y*u}else if(e.order==="XZY"){let d=o*a,f=o*c,g=l*a,y=l*c;t[0]=a*h,t[4]=-u,t[8]=c*h,t[1]=d*u+y,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=l*h,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Fp,e,Op)}lookAt(e,t,n){let i=this.elements;return dn.subVectors(e,t),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),wi.crossVectors(n,dn),wi.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),wi.crossVectors(n,dn)),wi.normalize(),So.crossVectors(dn,wi),i[0]=wi.x,i[4]=So.x,i[8]=dn.x,i[1]=wi.y,i[5]=So.y,i[9]=dn.y,i[2]=wi.z,i[6]=So.z,i[10]=dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],l=n[4],a=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],y=n[6],m=n[10],p=n[14],_=n[3],T=n[7],x=n[11],w=n[15],A=i[0],S=i[4],C=i[8],M=i[12],b=i[1],L=i[5],N=i[9],U=i[13],D=i[2],V=i[6],H=i[10],J=i[14],G=i[3],K=i[7],se=i[11],ee=i[15];return r[0]=o*A+l*b+a*D+c*G,r[4]=o*S+l*L+a*V+c*K,r[8]=o*C+l*N+a*H+c*se,r[12]=o*M+l*U+a*J+c*ee,r[1]=h*A+u*b+d*D+f*G,r[5]=h*S+u*L+d*V+f*K,r[9]=h*C+u*N+d*H+f*se,r[13]=h*M+u*U+d*J+f*ee,r[2]=g*A+y*b+m*D+p*G,r[6]=g*S+y*L+m*V+p*K,r[10]=g*C+y*N+m*H+p*se,r[14]=g*M+y*U+m*J+p*ee,r[3]=_*A+T*b+x*D+w*G,r[7]=_*S+T*L+x*V+w*K,r[11]=_*C+T*N+x*H+w*se,r[15]=_*M+T*U+x*J+w*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],l=e[5],a=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],y=e[7],m=e[11],p=e[15];return g*(+r*a*u-i*c*u-r*l*d+n*c*d+i*l*f-n*a*f)+y*(+t*a*f-t*c*d+r*o*d-i*o*f+i*c*h-r*a*h)+m*(+t*c*u-t*l*f-r*o*u+n*o*f+r*l*h-n*c*h)+p*(-i*l*h-t*a*u+t*l*d+i*o*u-n*o*d+n*a*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],y=e[13],m=e[14],p=e[15],_=u*m*c-y*d*c+y*a*f-l*m*f-u*a*p+l*d*p,T=g*d*c-h*m*c-g*a*f+o*m*f+h*a*p-o*d*p,x=h*y*c-g*u*c+g*l*f-o*y*f-h*l*p+o*u*p,w=g*u*a-h*y*a-g*l*d+o*y*d+h*l*m-o*u*m,A=t*_+n*T+i*x+r*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/A;return e[0]=_*S,e[1]=(y*d*r-u*m*r-y*i*f+n*m*f+u*i*p-n*d*p)*S,e[2]=(l*m*r-y*a*r+y*i*c-n*m*c-l*i*p+n*a*p)*S,e[3]=(u*a*r-l*d*r-u*i*c+n*d*c+l*i*f-n*a*f)*S,e[4]=T*S,e[5]=(h*m*r-g*d*r+g*i*f-t*m*f-h*i*p+t*d*p)*S,e[6]=(g*a*r-o*m*r-g*i*c+t*m*c+o*i*p-t*a*p)*S,e[7]=(o*d*r-h*a*r+h*i*c-t*d*c-o*i*f+t*a*f)*S,e[8]=x*S,e[9]=(g*u*r-h*y*r-g*n*f+t*y*f+h*n*p-t*u*p)*S,e[10]=(o*y*r-g*l*r+g*n*c-t*y*c-o*n*p+t*l*p)*S,e[11]=(h*l*r-o*u*r-h*n*c+t*u*c+o*n*f-t*l*f)*S,e[12]=w*S,e[13]=(h*y*i-g*u*i+g*n*d-t*y*d-h*n*m+t*u*m)*S,e[14]=(g*l*i-o*y*i-g*n*a+t*y*a+o*n*m-t*l*m)*S,e[15]=(o*u*i-h*l*i+h*n*a-t*u*a-o*n*d+t*l*d)*S,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,l=e.y,a=e.z,c=r*o,h=r*l;return this.set(c*o+n,c*l-i*a,c*a+i*l,0,c*l+i*a,h*l+n,h*a-i*o,0,c*a-i*l,h*a+i*o,r*a*a+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,l=t._z,a=t._w,c=r+r,h=o+o,u=l+l,d=r*c,f=r*h,g=r*u,y=o*h,m=o*u,p=l*u,_=a*c,T=a*h,x=a*u,w=n.x,A=n.y,S=n.z;return i[0]=(1-(y+p))*w,i[1]=(f+x)*w,i[2]=(g-T)*w,i[3]=0,i[4]=(f-x)*A,i[5]=(1-(d+p))*A,i[6]=(m+_)*A,i[7]=0,i[8]=(g+T)*S,i[9]=(m-_)*S,i[10]=(1-(d+y))*S,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Ls.set(i[0],i[1],i[2]).length(),o=Ls.set(i[4],i[5],i[6]).length(),l=Ls.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Sn.copy(this);let c=1/r,h=1/o,u=1/l;return Sn.elements[0]*=c,Sn.elements[1]*=c,Sn.elements[2]*=c,Sn.elements[4]*=h,Sn.elements[5]*=h,Sn.elements[6]*=h,Sn.elements[8]*=u,Sn.elements[9]*=u,Sn.elements[10]*=u,t.setFromRotationMatrix(Sn),n.x=r,n.y=o,n.z=l,this}makePerspective(e,t,n,i,r,o,l=kn){let a=this.elements,c=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),f,g;if(l===kn)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(l===Nr)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return a[0]=c,a[4]=0,a[8]=u,a[12]=0,a[1]=0,a[5]=h,a[9]=d,a[13]=0,a[2]=0,a[6]=0,a[10]=f,a[14]=g,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(e,t,n,i,r,o,l=kn){let a=this.elements,c=1/(t-e),h=1/(n-i),u=1/(o-r),d=(t+e)*c,f=(n+i)*h,g,y;if(l===kn)g=(o+r)*u,y=-2*u;else if(l===Nr)g=r*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return a[0]=2*c,a[4]=0,a[8]=0,a[12]=-d,a[1]=0,a[5]=2*h,a[9]=0,a[13]=-f,a[2]=0,a[6]=0,a[10]=y,a[14]=-g,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ls=new R,Sn=new Pe,Fp=new R(0,0,0),Op=new R(1,1,1),wi=new R,So=new R,dn=new R,_u=new Pe,bu=new Zt,Pt=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],l=i[8],a=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,f),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-ze(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,f));break;case"XZY":this._z=Math.asin(-ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _u.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_u,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bu.setFromEuler(this),this.setFromQuaternion(bu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pt.DEFAULT_ORDER="XYZ";var Ks=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Hp=0,Mu=new R,Bs=new Zt,ni=new Pe,wo=new R,Tr=new R,kp=new R,zp=new Zt,Tu=new R(1,0,0),Eu=new R(0,1,0),Su=new R(0,0,1),wu={type:"added"},Vp={type:"removed"},Ds={type:"childadded",child:null},Jl={type:"childremoved",child:null},it=class s extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=Rn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new R,t=new Pt,n=new Zt,i=new R(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Pe},normalMatrix:{value:new Fe}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ks,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.premultiply(Bs),this}rotateX(e){return this.rotateOnAxis(Tu,e)}rotateY(e){return this.rotateOnAxis(Eu,e)}rotateZ(e){return this.rotateOnAxis(Su,e)}translateOnAxis(e,t){return Mu.copy(e).applyQuaternion(this.quaternion),this.position.add(Mu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tu,e)}translateY(e){return this.translateOnAxis(Eu,e)}translateZ(e){return this.translateOnAxis(Su,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wo.copy(e):wo.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(Tr,wo,this.up):ni.lookAt(wo,Tr,this.up),this.quaternion.setFromRotationMatrix(ni),i&&(ni.extractRotation(i.matrixWorld),Bs.setFromRotationMatrix(ni),this.quaternion.premultiply(Bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wu),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Vp),Jl.child=e,this.dispatchEvent(Jl),Jl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wu),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,e,kp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,zp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(l=>({boxInitialized:l.boxInitialized,boxMin:l.box.min.toArray(),boxMax:l.box.max.toArray(),sphereInitialized:l.sphereInitialized,sphereRadius:l.sphere.radius,sphereCenter:l.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let c=0,h=a.length;c<h;c++){let u=a[c];r(e.shapes,u)}else r(e.shapes,a)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,c=this.material.length;a<c;a++)l.push(r(e.materials,this.material[a]));i.material=l}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let l=0;l<this.children.length;l++)i.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];i.animations.push(r(e.animations,a))}}if(t){let l=o(e.geometries),a=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);l.length>0&&(n.geometries=l),a.length>0&&(n.materials=a),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(l){let a=[];for(let c in l){let h=l[c];delete h.metadata,a.push(h)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};it.DEFAULT_UP=new R(0,1,0);it.DEFAULT_MATRIX_AUTO_UPDATE=!0;it.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wn=new R,ii=new R,Ql=new R,si=new R,Ns=new R,Us=new R,Au=new R,ec=new R,tc=new R,nc=new R,ic=new nt,sc=new nt,rc=new nt,oi=class s{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),wn.subVectors(e,t),i.cross(wn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){wn.subVectors(i,t),ii.subVectors(n,t),Ql.subVectors(e,t);let o=wn.dot(wn),l=wn.dot(ii),a=wn.dot(Ql),c=ii.dot(ii),h=ii.dot(Ql),u=o*c-l*l;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*a-l*h)*d,g=(o*h-l*a)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(e,t,n,i,r,o,l,a){return this.getBarycoord(e,t,n,i,si)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,si.x),a.addScaledVector(o,si.y),a.addScaledVector(l,si.z),a)}static getInterpolatedAttribute(e,t,n,i,r,o){return ic.setScalar(0),sc.setScalar(0),rc.setScalar(0),ic.fromBufferAttribute(e,t),sc.fromBufferAttribute(e,n),rc.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(ic,r.x),o.addScaledVector(sc,r.y),o.addScaledVector(rc,r.z),o}static isFrontFacing(e,t,n,i){return wn.subVectors(n,t),ii.subVectors(e,t),wn.cross(ii).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wn.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),wn.cross(ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,l;Ns.subVectors(i,n),Us.subVectors(r,n),ec.subVectors(e,n);let a=Ns.dot(ec),c=Us.dot(ec);if(a<=0&&c<=0)return t.copy(n);tc.subVectors(e,i);let h=Ns.dot(tc),u=Us.dot(tc);if(h>=0&&u<=h)return t.copy(i);let d=a*u-h*c;if(d<=0&&a>=0&&h<=0)return o=a/(a-h),t.copy(n).addScaledVector(Ns,o);nc.subVectors(e,r);let f=Ns.dot(nc),g=Us.dot(nc);if(g>=0&&f<=g)return t.copy(r);let y=f*c-a*g;if(y<=0&&c>=0&&g<=0)return l=c/(c-g),t.copy(n).addScaledVector(Us,l);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Au.subVectors(r,i),l=(u-h)/(u-h+(f-g)),t.copy(i).addScaledVector(Au,l);let p=1/(m+y+d);return o=y*p,l=d*p,t.copy(n).addScaledVector(Ns,o).addScaledVector(Us,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},zd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},Ao={h:0,s:0,l:0};function oc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var ne=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=je){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,We.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=We.workingColorSpace){return this.r=e,this.g=t,this.b=n,We.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=We.workingColorSpace){if(e=Kc(e,1),t=ze(t,0,1),n=ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=oc(o,r,e+1/3),this.g=oc(o,r,e),this.b=oc(o,r,e-1/3)}return We.toWorkingColorSpace(this,i),this}setStyle(e,t=je){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],l=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=je){let n=zd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ci(e.r),this.g=ci(e.g),this.b=ci(e.b),this}copyLinearToSRGB(e){return this.r=Xs(e.r),this.g=Xs(e.g),this.b=Xs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=je){return We.fromWorkingColorSpace(qt.copy(this),e),Math.round(ze(qt.r*255,0,255))*65536+Math.round(ze(qt.g*255,0,255))*256+Math.round(ze(qt.b*255,0,255))}getHexString(e=je){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=We.workingColorSpace){We.fromWorkingColorSpace(qt.copy(this),t);let n=qt.r,i=qt.g,r=qt.b,o=Math.max(n,i,r),l=Math.min(n,i,r),a,c,h=(l+o)/2;if(l===o)a=0,c=0;else{let u=o-l;switch(c=h<=.5?u/(o+l):u/(2-o-l),o){case n:a=(i-r)/u+(i<r?6:0);break;case i:a=(r-n)/u+2;break;case r:a=(n-i)/u+4;break}a/=6}return e.h=a,e.s=c,e.l=h,e}getRGB(e,t=We.workingColorSpace){return We.fromWorkingColorSpace(qt.copy(this),t),e.r=qt.r,e.g=qt.g,e.b=qt.b,e}getStyle(e=je){We.fromWorkingColorSpace(qt.copy(this),e);let t=qt.r,n=qt.g,i=qt.b;return e!==je?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ai),this.setHSL(Ai.h+e,Ai.s+t,Ai.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ai),e.getHSL(Ao);let n=Br(Ai.h,Ao.h,t),i=Br(Ai.s,Ao.s,t),r=Br(Ai.l,Ao.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qt=new ne;ne.NAMES=zd;var Gp=0,sn=class extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=Rn(),this.name="",this.type="Material",this.blending=Qi,this.side=Cn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$o,this.blendDst=Ko,this.blendEquation=Ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ji,this.stencilZFail=Ji,this.stencilZPass=Ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Qi&&(n.blending=this.blending),this.side!==Cn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==$o&&(n.blendSrc=this.blendSrc),this.blendDst!==Ko&&(n.blendDst=this.blendDst),this.blendEquation!==Ci&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==es&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Tc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ji&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ji&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ji&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let l in r){let a=r[l];delete a.metadata,o.push(a)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ft=class extends sn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pt,this.combine=Dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ai=Wp();function Wp(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let a=0;a<256;++a){let c=a-127;c<-27?(n[a]=0,n[a|256]=32768,i[a]=24,i[a|256]=24):c<-14?(n[a]=1024>>-c-14,n[a|256]=1024>>-c-14|32768,i[a]=-c-1,i[a|256]=-c-1):c<=15?(n[a]=c+15<<10,n[a|256]=c+15<<10|32768,i[a]=13,i[a|256]=13):c<128?(n[a]=31744,n[a|256]=64512,i[a]=24,i[a|256]=24):(n[a]=31744,n[a|256]=64512,i[a]=13,i[a|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),l=new Uint32Array(64);for(let a=1;a<1024;++a){let c=a<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[a]=c|h}for(let a=1024;a<2048;++a)r[a]=939524096+(a-1024<<13);for(let a=1;a<31;++a)o[a]=a<<23;o[31]=1199570944,o[32]=2147483648;for(let a=33;a<63;++a)o[a]=2147483648+(a-32<<23);o[63]=3347054592;for(let a=1;a<64;++a)a!==32&&(l[a]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:l}}function Xp(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=ze(s,-65504,65504),ai.floatView[0]=s;let e=ai.uint32View[0],t=e>>23&511;return ai.baseTable[t]+((e&8388607)>>ai.shiftTable[t])}function qp(s){let e=s>>10;return ai.uint32View[0]=ai.mantissaTable[ai.offsetTable[e]+(s&1023)]+ai.exponentTable[e],ai.floatView[0]}var Pi=class{static toHalfFloat(e){return Xp(e)}static fromHalfFloat(e){return qp(e)}},At=new R,Ro=new ae,Yp=0,Ge=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=jo,this.updateRanges=[],this.gpuType=Kt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ro.fromBufferAttribute(this,t),Ro.applyMatrix3(e),this.setXY(t,Ro.x,Ro.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=An(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=An(t,this.array)),t}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=An(t,this.array)),t}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=An(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=An(t,this.array)),t}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),i=dt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),i=dt(i,this.array),r=dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==jo&&(e.usage=this.usage),e}};var Fr=class extends Ge{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Or=class extends Ge{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ke=class extends Ge{constructor(e,t,n){super(new Float32Array(e),t,n)}},Zp=0,yn=new Pe,ac=new it,Fs=new R,fn=new nn,Er=new nn,Ut=new R,at=class s extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=Rn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(jc(e)?Or:Fr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Fe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return yn.makeRotationFromQuaternion(e),this.applyMatrix4(yn),this}rotateX(e){return yn.makeRotationX(e),this.applyMatrix4(yn),this}rotateY(e){return yn.makeRotationY(e),this.applyMatrix4(yn),this}rotateZ(e){return yn.makeRotationZ(e),this.applyMatrix4(yn),this}translate(e,t,n){return yn.makeTranslation(e,t,n),this.applyMatrix4(yn),this}scale(e,t,n){return yn.makeScale(e,t,n),this.applyMatrix4(yn),this}lookAt(e){return ac.lookAt(e),ac.updateMatrix(),this.applyMatrix4(ac.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fs).negate(),this.translate(Fs.x,Fs.y,Fs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ke(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $t);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){let n=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let l=t[r];Er.setFromBufferAttribute(l),this.morphTargetsRelative?(Ut.addVectors(fn.min,Er.min),fn.expandByPoint(Ut),Ut.addVectors(fn.max,Er.max),fn.expandByPoint(Ut)):(fn.expandByPoint(Er.min),fn.expandByPoint(Er.max))}fn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Ut.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Ut));if(t)for(let r=0,o=t.length;r<o;r++){let l=t[r],a=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)Ut.fromBufferAttribute(l,c),a&&(Fs.fromBufferAttribute(e,c),Ut.add(Fs)),i=Math.max(i,n.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ge(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),l=[],a=[];for(let C=0;C<n.count;C++)l[C]=new R,a[C]=new R;let c=new R,h=new R,u=new R,d=new ae,f=new ae,g=new ae,y=new R,m=new R;function p(C,M,b){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,b),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,M),g.fromBufferAttribute(r,b),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let L=1/(f.x*g.y-g.x*f.y);isFinite(L)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(L),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(L),l[C].add(y),l[M].add(y),l[b].add(y),a[C].add(m),a[M].add(m),a[b].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let C=0,M=_.length;C<M;++C){let b=_[C],L=b.start,N=b.count;for(let U=L,D=L+N;U<D;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let T=new R,x=new R,w=new R,A=new R;function S(C){w.fromBufferAttribute(i,C),A.copy(w);let M=l[C];T.copy(M),T.sub(w.multiplyScalar(w.dot(M))).normalize(),x.crossVectors(A,M);let L=x.dot(a[C])<0?-1:1;o.setXYZW(C,T.x,T.y,T.z,L)}for(let C=0,M=_.length;C<M;++C){let b=_[C],L=b.start,N=b.count;for(let U=L,D=L+N;U<D;U+=3)S(e.getX(U+0)),S(e.getX(U+1)),S(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ge(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new R,r=new R,o=new R,l=new R,a=new R,c=new R,h=new R,u=new R;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),y=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),l.fromBufferAttribute(n,g),a.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),l.add(h),a.add(h),c.add(h),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(y,a.x,a.y,a.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ut.fromBufferAttribute(e,t),Ut.normalize(),e.setXYZ(t,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function e(l,a){let c=l.array,h=l.itemSize,u=l.normalized,d=new c.constructor(a.length*h),f=0,g=0;for(let y=0,m=a.length;y<m;y++){l.isInterleavedBufferAttribute?f=a[y]*l.data.stride+l.offset:f=a[y]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Ge(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let l in i){let a=i[l],c=e(a,n);t.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let a=[],c=r[l];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);a.push(f)}t.morphAttributes[l]=a}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let c=o[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(e[c]=a[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let a in n){let c=n[a];e.data.attributes[a]=c.toJSON(e.data)}let i={},r=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[a]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere={center:l.center.toArray(),radius:l.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ru=new Pe,Ki=new Ii,Co=new $t,Cu=new R,Io=new R,Po=new R,Lo=new R,lc=new R,Bo=new R,Iu=new R,Do=new R,fe=class extends it{constructor(e=new at,t=new ft){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let l=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let l=this.morphTargetInfluences;if(r&&l){Bo.set(0,0,0);for(let a=0,c=r.length;a<c;a++){let h=l[a],u=r[a];h!==0&&(lc.fromBufferAttribute(u,e),o?Bo.addScaledVector(lc,h):Bo.addScaledVector(lc.sub(t),h))}t.add(Bo)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Co.copy(n.boundingSphere),Co.applyMatrix4(r),Ki.copy(e.ray).recast(e.near),!(Co.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(Co,Cu)===null||Ki.origin.distanceToSquared(Cu)>(e.far-e.near)**2))&&(Ru.copy(r).invert(),Ki.copy(e.ray).applyMatrix4(Ru),!(n.boundingBox!==null&&Ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ki)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,l=r.index,a=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(l!==null)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let m=d[g],p=o[m.materialIndex],_=Math.max(m.start,f.start),T=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=_,w=T;x<w;x+=3){let A=l.getX(x),S=l.getX(x+1),C=l.getX(x+2);i=No(this,p,e,n,c,h,u,A,S,C),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let _=l.getX(m),T=l.getX(m+1),x=l.getX(m+2);i=No(this,o,e,n,c,h,u,_,T,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(a!==void 0)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let m=d[g],p=o[m.materialIndex],_=Math.max(m.start,f.start),T=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=_,w=T;x<w;x+=3){let A=x,S=x+1,C=x+2;i=No(this,p,e,n,c,h,u,A,S,C),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let _=m,T=m+1,x=m+2;i=No(this,o,e,n,c,h,u,_,T,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function $p(s,e,t,n,i,r,o,l){let a;if(e.side===Ft?a=n.intersectTriangle(o,r,i,!0,l):a=n.intersectTriangle(i,r,o,e.side===Cn,l),a===null)return null;Do.copy(l),Do.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Do);return c<t.near||c>t.far?null:{distance:c,point:Do.clone(),object:s}}function No(s,e,t,n,i,r,o,l,a,c){s.getVertexPosition(l,Io),s.getVertexPosition(a,Po),s.getVertexPosition(c,Lo);let h=$p(s,e,t,n,Io,Po,Lo,Iu);if(h){let u=new R;oi.getBarycoord(Iu,Io,Po,Lo,u),i&&(h.uv=oi.getInterpolatedAttribute(i,l,a,c,u,new ae)),r&&(h.uv1=oi.getInterpolatedAttribute(r,l,a,c,u,new ae)),o&&(h.normal=oi.getInterpolatedAttribute(o,l,a,c,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:l,b:a,c,normal:new R,materialIndex:0};oi.getNormal(Io,Po,Lo,d.normal),h.face=d,h.barycoord=u}return h}var an=class s extends at{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let l=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let a=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(a),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(u,2));function g(y,m,p,_,T,x,w,A,S,C,M){let b=x/S,L=w/C,N=x/2,U=w/2,D=A/2,V=S+1,H=C+1,J=0,G=0,K=new R;for(let se=0;se<H;se++){let ee=se*L-U;for(let ge=0;ge<V;ge++){let _e=ge*b-N;K[y]=_e*_,K[m]=ee*T,K[p]=D,c.push(K.x,K.y,K.z),K[y]=0,K[m]=0,K[p]=A>0?1:-1,h.push(K.x,K.y,K.z),u.push(ge/S),u.push(1-se/C),J+=1}}for(let se=0;se<C;se++)for(let ee=0;ee<S;ee++){let ge=d+ee+V*se,_e=d+ee+V*(se+1),$=d+(ee+1)+V*(se+1),te=d+(ee+1)+V*se;a.push(ge,_e,te),a.push(_e,$,te),G+=6}l.addGroup(f,G,M),f+=G,d+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function gs(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function jt(s){let e={};for(let t=0;t<s.length;t++){let n=gs(s[t]);for(let i in n)e[i]=n[i]}return e}function Kp(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Jc(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:We.workingColorSpace}var xi={clone:gs,merge:jt},jp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,st=class extends sn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jp,this.fragmentShader=Jp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gs(e.uniforms),this.uniformsGroups=Kp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ss=class extends it{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=kn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ri=new R,Pu=new ae,Lu=new ae,Rt=class extends ss{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=is*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Lr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return is*2*Math.atan(Math.tan(Lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z)}getViewSize(e,t){return this.getViewBounds(e,Pu,Lu),t.subVectors(Lu,Pu)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Lr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/a,t-=o.offsetY*n/c,i*=o.width/a,n*=o.height/c}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Os=-90,Hs=1,ta=class extends it{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Rt(Os,Hs,e,t);i.layers=this.layers,this.add(i);let r=new Rt(Os,Hs,e,t);r.layers=this.layers,this.add(r);let o=new Rt(Os,Hs,e,t);o.layers=this.layers,this.add(o);let l=new Rt(Os,Hs,e,t);l.layers=this.layers,this.add(l);let a=new Rt(Os,Hs,e,t);a.layers=this.layers,this.add(a);let c=new Rt(Os,Hs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,l,a]=t;for(let c of t)this.remove(c);if(e===kn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===Nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,a,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,l),e.setRenderTarget(n,3,i),e.render(t,a),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Hr=class extends Et{constructor(e=[],t=fs,n,i,r,o,l,a,c,h){super(e,t,n,i,r,o,l,a,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},na=class extends Yt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Hr(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Tt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new an(5,5,5),r=new st({name:"CubemapFromEquirect",uniforms:gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ft,blending:Dn});r.uniforms.tEquirect.value=t;let o=new fe(i,r),l=t.minFilter;return t.minFilter===xn&&(t.minFilter=Tt),new ta(1,10,this).update(e,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Ue=class extends it{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qp={type:"move"},js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,l=this._targetRay,a=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1));l!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(l.matrix.fromArray(i.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,i.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(i.linearVelocity)):l.hasLinearVelocity=!1,i.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(i.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Qp)))}return l!==null&&(l.visible=i!==null),a!==null&&(a.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ue;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},kr=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ne(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Js=class extends it{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pt,this.environmentIntensity=1,this.environmentRotation=new Pt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},rs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=jo,this.updateRanges=[],this.version=0,this.uuid=Rn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},en=new R,Li=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=An(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=An(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=An(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=An(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=An(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),i=dt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),i=dt(i,this.array),r=dt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Ge(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Pn=class extends sn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ne(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ks,Sr=new R,zs=new R,Vs=new R,Gs=new ae,wr=new ae,Vd=new Pe,Uo=new R,Ar=new R,Fo=new R,Bu=new ae,cc=new ae,Du=new ae,zn=class extends it{constructor(e=new Pn){if(super(),this.isSprite=!0,this.type="Sprite",ks===void 0){ks=new at;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new rs(t,5);ks.setIndex([0,1,2,0,2,3]),ks.setAttribute("position",new Li(n,3,0,!1)),ks.setAttribute("uv",new Li(n,2,3,!1))}this.geometry=ks,this.material=e,this.center=new ae(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),zs.setFromMatrixScale(this.matrixWorld),Vd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Vs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&zs.multiplyScalar(-Vs.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;Oo(Uo.set(-.5,-.5,0),Vs,o,zs,i,r),Oo(Ar.set(.5,-.5,0),Vs,o,zs,i,r),Oo(Fo.set(.5,.5,0),Vs,o,zs,i,r),Bu.set(0,0),cc.set(1,0),Du.set(1,1);let l=e.ray.intersectTriangle(Uo,Ar,Fo,!1,Sr);if(l===null&&(Oo(Ar.set(-.5,.5,0),Vs,o,zs,i,r),cc.set(0,1),l=e.ray.intersectTriangle(Uo,Fo,Ar,!1,Sr),l===null))return;let a=e.ray.origin.distanceTo(Sr);a<e.near||a>e.far||t.push({distance:a,point:Sr.clone(),uv:oi.getInterpolation(Sr,Uo,Ar,Fo,Bu,cc,Du,new ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Oo(s,e,t,n,i,r){Gs.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(wr.x=r*Gs.x-i*Gs.y,wr.y=i*Gs.x+r*Gs.y):wr.copy(Gs),s.copy(e),s.x+=wr.x,s.y+=wr.y,s.applyMatrix4(Vd)}var Nu=new R,Uu=new nt,Fu=new nt,em=new R,Ou=new Pe,Ho=new R,hc=new $t,Hu=new Pe,uc=new Ii,os=class extends fe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=xc,this.bindMatrix=new Pe,this.bindMatrixInverse=new Pe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new nn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ho),this.boundingBox.expandByPoint(Ho)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new $t),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ho),this.boundingSphere.expandByPoint(Ho)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hc.copy(this.boundingSphere),hc.applyMatrix4(i),e.ray.intersectsSphere(hc)!==!1&&(Hu.copy(i).invert(),uc.copy(e.ray).applyMatrix4(Hu),!(this.boundingBox!==null&&uc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,uc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new nt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===xc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Sd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Uu.fromBufferAttribute(i.attributes.skinIndex,e),Fu.fromBufferAttribute(i.attributes.skinWeight,e),Nu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Fu.getComponent(r);if(o!==0){let l=Uu.getComponent(r);Ou.multiplyMatrices(n.bones[l].matrixWorld,n.boneInverses[l]),t.addScaledVector(em.copy(Nu).applyMatrix4(Ou),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Bi=class extends it{constructor(){super(),this.isBone=!0,this.type="Bone"}},Qs=class extends Et{constructor(e=null,t=1,n=1,i,r,o,l,a,c=Ht,h=Ht,u,d){super(null,o,l,a,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ku=new Pe,tm=new Pe,as=class s{constructor(e=[],t=[]){this.uuid=Rn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Pe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Pe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let l=e[r]?e[r].matrixWorld:tm;ku.multiplyMatrices(l,t[r]),ku.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Qs(t,e,e,pn,Kt);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Bi),this.bones.push(o),this.boneInverses.push(new Pe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let l=n[i];e.boneInverses.push(l.toArray())}return e}},Ln=class extends Ge{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ws=new Pe,zu=new Pe,ko=[],Vu=new nn,nm=new Pe,Rr=new fe,Cr=new $t,ui=class extends fe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ln(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,nm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new nn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ws),Vu.copy(e.boundingBox).applyMatrix4(Ws),this.boundingBox.union(Vu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new $t),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ws),Cr.copy(e.boundingSphere).applyMatrix4(Ws),this.boundingSphere.union(Cr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let l=0;l<n.length;l++)n[l]=i[o+l]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Rr.geometry=this.geometry,Rr.material=this.material,Rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cr.copy(this.boundingSphere),Cr.applyMatrix4(n),e.ray.intersectsSphere(Cr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ws),zu.multiplyMatrices(n,Ws),Rr.matrixWorld=zu,Rr.raycast(e,ko);for(let o=0,l=ko.length;o<l;o++){let a=ko[o];a.instanceId=r,a.object=this,t.push(a)}ko.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ln(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qs(new Float32Array(i*this.count),i,this.count,Da,Kt));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let l=this.geometry.morphTargetsRelative?1:1-o,a=i*e;r[a]=l,r.set(n,a+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},dc=new R,im=new R,sm=new Fe,Hn=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=dc.subVectors(n,t).cross(im.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(dc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||sm.getNormalMatrix(e),i=this.coplanarPoint(dc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ji=new $t,zo=new R,er=class{constructor(e=new Hn,t=new Hn,n=new Hn,i=new Hn,r=new Hn,o=new Hn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(i),l[4].copy(r),l[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=kn){let n=this.planes,i=e.elements,r=i[0],o=i[1],l=i[2],a=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],y=i[10],m=i[11],p=i[12],_=i[13],T=i[14],x=i[15];if(n[0].setComponents(a-r,d-c,m-f,x-p).normalize(),n[1].setComponents(a+r,d+c,m+f,x+p).normalize(),n[2].setComponents(a+o,d+h,m+g,x+_).normalize(),n[3].setComponents(a-o,d-h,m-g,x-_).normalize(),n[4].setComponents(a-l,d-u,m-y,x-T).normalize(),t===kn)n[5].setComponents(a+l,d+u,m+y,x+T).normalize();else if(t===Nr)n[5].setComponents(l,u,y,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(e){return ji.center.set(0,0,0),ji.radius=.7071067811865476,ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(zo.x=i.normal.x>0?e.max.x:e.min.x,zo.y=i.normal.y>0?e.max.y:e.min.y,zo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(zo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var tr=class extends sn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ia=new R,sa=new R,Gu=new Pe,Ir=new Ii,Vo=new $t,fc=new R,Wu=new R,ls=class extends it{constructor(e=new at,t=new tr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)ia.fromBufferAttribute(t,i-1),sa.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=ia.distanceTo(sa);e.setAttribute("lineDistance",new Ke(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vo.copy(n.boundingSphere),Vo.applyMatrix4(i),Vo.radius+=r,e.ray.intersectsSphere(Vo)===!1)return;Gu.copy(i).invert(),Ir.copy(e.ray).applyMatrix4(Gu);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),a=l*l,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let y=f,m=g-1;y<m;y+=c){let p=h.getX(y),_=h.getX(y+1),T=Go(this,e,Ir,a,p,_,y);T&&t.push(T)}if(this.isLineLoop){let y=h.getX(g-1),m=h.getX(f),p=Go(this,e,Ir,a,y,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let y=f,m=g-1;y<m;y+=c){let p=Go(this,e,Ir,a,y,y+1,y);p&&t.push(p)}if(this.isLineLoop){let y=Go(this,e,Ir,a,g-1,f,g-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let l=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Go(s,e,t,n,i,r,o){let l=s.geometry.attributes.position;if(ia.fromBufferAttribute(l,i),sa.fromBufferAttribute(l,r),t.distanceSqToSegment(ia,sa,fc,Wu)>n)return;fc.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(fc);if(!(c<e.near||c>e.far))return{distance:c,point:Wu.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var Xu=new R,qu=new R,zr=class extends ls{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Xu.fromBufferAttribute(t,i),qu.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Xu.distanceTo(qu);e.setAttribute("lineDistance",new Ke(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Vr=class extends ls{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},nr=class extends sn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Yu=new Pe,Ec=new Ii,Wo=new $t,Xo=new R,di=class extends it{constructor(e=new at,t=new nr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wo.copy(n.boundingSphere),Wo.applyMatrix4(i),Wo.radius+=r,e.ray.intersectsSphere(Wo)===!1)return;Yu.copy(i).invert(),Ec.copy(e.ray).applyMatrix4(Yu);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),a=l*l,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,y=f;g<y;g++){let m=c.getX(g);Xo.fromBufferAttribute(u,m),Zu(Xo,m,a,i,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,y=f;g<y;g++)Xo.fromBufferAttribute(u,g),Zu(Xo,g,a,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let l=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Zu(s,e,t,n,i,r,o){let l=Ec.distanceSqToPoint(s);if(l<t){let a=new R;Ec.closestPointToPoint(s,a),a.applyMatrix4(n);let c=i.ray.origin.distanceTo(a);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:a,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ln=class extends Et{constructor(e,t,n,i,r,o,l,a,c){super(e,t,n,i,r,o,l,a,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Gr=class extends Et{constructor(e,t,n=Ui,i,r,o,l=Ht,a=Ht,c,h=Ys){if(h!==Ys&&h!==ar)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,i,r,o,l,a,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $s(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ra=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let l=0,a=r-1,c;for(;l<=a;)if(i=Math.floor(l+(a-l)/2),c=n[i]-o,c<0)l=i+1;else if(c>0)a=i-1;else{a=i;break}if(i=a,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),l=this.getPoint(r),a=t||(o.isVector2?new ae:new R);return a.copy(l).sub(o).normalize(),a}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new R,i=[],r=[],o=[],l=new R,a=new Pe;for(let f=0;f<=e;f++){let g=f/e;i[f]=this.getTangentAt(g,new R)}r[0]=new R,o[0]=new R;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),l.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],l),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),l.crossVectors(i[f-1],i[f]),l.length()>Number.EPSILON){l.normalize();let g=Math.acos(ze(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(a.makeRotationAxis(l,g))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(ze(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(l.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(a.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function Qc(){let s=0,e=0,t=0,n=0;function i(r,o,l,a){s=r,e=l,t=-3*r+3*o-2*l-a,n=2*r-2*o+l+a}return{initCatmullRom:function(r,o,l,a,c){i(o,l,c*(l-r),c*(a-o))},initNonuniformCatmullRom:function(r,o,l,a,c,h,u){let d=(o-r)/c-(l-r)/(c+h)+(l-o)/h,f=(l-o)/h-(a-o)/(h+u)+(a-l)/u;d*=h,f*=h,i(o,l,d,f)},calc:function(r){let o=r*r,l=o*r;return s+e*r+t*o+n*l}}}var qo=new R,pc=new Qc,mc=new Qc,gc=new Qc,Wr=class extends ra{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new R){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,l=Math.floor(o),a=o-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:a===0&&l===r-1&&(l=r-2,a=1);let c,h;this.closed||l>0?c=i[(l-1)%r]:(qo.subVectors(i[0],i[1]).add(i[0]),c=qo);let u=i[l%r],d=i[(l+1)%r];if(this.closed||l+2<r?h=i[(l+2)%r]:(qo.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=qo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),pc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,y,m),mc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,y,m),gc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(pc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),mc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),gc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(pc.calc(a),mc.calc(a),gc.calc(a)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new R().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var cs=class s extends at{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],l=[],a=[],c=new R,h=new ae;o.push(0,0,0),l.push(0,0,1),a.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),l.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,a.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ke(o,3)),this.setAttribute("normal",new Ke(l,3)),this.setAttribute("uv",new Ke(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},vt=class s extends at{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,l=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:a};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,y=[],m=n/2,p=0;_(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new Ke(u,3)),this.setAttribute("normal",new Ke(d,3)),this.setAttribute("uv",new Ke(f,2));function _(){let x=new R,w=new R,A=0,S=(t-e)/n;for(let C=0;C<=r;C++){let M=[],b=C/r,L=b*(t-e)+e;for(let N=0;N<=i;N++){let U=N/i,D=U*a+l,V=Math.sin(D),H=Math.cos(D);w.x=L*V,w.y=-b*n+m,w.z=L*H,u.push(w.x,w.y,w.z),x.set(V,S,H).normalize(),d.push(x.x,x.y,x.z),f.push(U,1-b),M.push(g++)}y.push(M)}for(let C=0;C<i;C++)for(let M=0;M<r;M++){let b=y[M][C],L=y[M+1][C],N=y[M+1][C+1],U=y[M][C+1];(e>0||M!==0)&&(h.push(b,L,U),A+=3),(t>0||M!==r-1)&&(h.push(L,N,U),A+=3)}c.addGroup(p,A,0),p+=A}function T(x){let w=g,A=new ae,S=new R,C=0,M=x===!0?e:t,b=x===!0?1:-1;for(let N=1;N<=i;N++)u.push(0,m*b,0),d.push(0,b,0),f.push(.5,.5),g++;let L=g;for(let N=0;N<=i;N++){let D=N/i*a+l,V=Math.cos(D),H=Math.sin(D);S.x=M*H,S.y=m*b,S.z=M*V,u.push(S.x,S.y,S.z),d.push(0,b,0),A.x=V*.5+.5,A.y=H*.5*b+.5,f.push(A.x,A.y),g++}for(let N=0;N<i;N++){let U=w+N,D=L+N;x===!0?h.push(D,D+1,U):h.push(D+1,D,U),C+=3}c.addGroup(p,C,x===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Vn=class s extends vt{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,l=Math.PI*2){super(0,e,t,n,i,r,o,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:l}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var kt=class s extends at{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,l=Math.floor(n),a=Math.floor(i),c=l+1,h=a+1,u=e/l,d=t/a,f=[],g=[],y=[],m=[];for(let p=0;p<h;p++){let _=p*d-o;for(let T=0;T<c;T++){let x=T*u-r;g.push(x,-_,0),y.push(0,0,1),m.push(T/l),m.push(1-p/a)}}for(let p=0;p<a;p++)for(let _=0;_<l;_++){let T=_+c*p,x=_+c*(p+1),w=_+1+c*(p+1),A=_+1+c*p;f.push(T,x,A),f.push(x,w,A)}this.setIndex(f),this.setAttribute("position",new Ke(g,3)),this.setAttribute("normal",new Ke(y,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},hs=class s extends at{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let l=[],a=[],c=[],h=[],u=e,d=(t-e)/i,f=new R,g=new ae;for(let y=0;y<=i;y++){for(let m=0;m<=n;m++){let p=r+m/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),a.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let y=0;y<i;y++){let m=y*(n+1);for(let p=0;p<n;p++){let _=p+m,T=_,x=_+n+1,w=_+n+2,A=_+1;l.push(T,x,A),l.push(x,w,A)}}this.setIndex(l),this.setAttribute("position",new Ke(a,3)),this.setAttribute("normal",new Ke(c,3)),this.setAttribute("uv",new Ke(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var cn=class s extends at{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let a=Math.min(o+l,Math.PI),c=0,h=[],u=new R,d=new R,f=[],g=[],y=[],m=[];for(let p=0;p<=n;p++){let _=[],T=p/n,x=0;p===0&&o===0?x=.5/t:p===n&&a===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){let A=w/t;u.x=-e*Math.cos(i+A*r)*Math.sin(o+T*l),u.y=e*Math.cos(o+T*l),u.z=e*Math.sin(i+A*r)*Math.sin(o+T*l),g.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),m.push(A+x,1-T),_.push(c++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){let T=h[p][_+1],x=h[p][_],w=h[p+1][_],A=h[p+1][_+1];(p!==0||o>0)&&f.push(T,x,A),(p!==n-1||a<Math.PI)&&f.push(x,w,A)}this.setIndex(f),this.setAttribute("position",new Ke(g,3)),this.setAttribute("normal",new Ke(y,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Xr=class s extends at{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],a=[],c=[],h=new R,u=new R,d=new R;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){let y=g/i*r,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(y),u.y=(e+t*Math.cos(m))*Math.sin(y),u.z=t*Math.sin(m),l.push(u.x,u.y,u.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),d.subVectors(u,h).normalize(),a.push(d.x,d.y,d.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){let y=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,_=(i+1)*f+g;o.push(y,m,_),o.push(m,p,_)}this.setIndex(o),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(a,3)),this.setAttribute("uv",new Ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var qr=class extends st{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},qe=class extends sn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qc,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ct=class extends qe{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ae(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ze(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var oa=class extends sn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ad,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},aa=class extends sn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Yo(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function rm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function om(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function $u(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let l=t[r]*e;for(let a=0;a!==e;++a)i[o++]=s[l+a]}return i}function Gd(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var fi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let l=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let a=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let l=n+o>>>1;e<t[l]?o=l:n=l+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},la=class extends fi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_c,endingEnd:_c}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,l=i[r],a=i[o];if(l===void 0)switch(this.getSettings_().endingStart){case bc:r=e,l=2*t-n;break;case Mc:r=i.length-2,l=t+i[r]-i[r+1];break;default:r=e,l=n}if(a===void 0)switch(this.getSettings_().endingEnd){case bc:o=e,a=2*n-t;break;case Mc:o=1,a=n+i[1]-i[0];break;default:o=e-1,a=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(a-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),y=g*g,m=y*g,p=-d*m+2*d*y-d*g,_=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*g+1,T=(-1-f)*m+(1.5+f)*y+.5*g,x=f*m-f*y;for(let w=0;w!==l;++w)r[w]=p*o[h+w]+_*o[c+w]+T*o[a+w]+x*o[u+w];return r}},ca=class extends fi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==l;++d)r[d]=o[c+d]*u+o[a+d]*h;return r}},ha=class extends fi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},hn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Yo(t,this.TimeBufferType),this.values=Yo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Yo(e.times,Array),values:Yo(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ha(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ca(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new la(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ts:t=this.InterpolantFactoryMethodDiscrete;break;case ns:t=this.InterpolantFactoryMethodLinear;break;case Zo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ts;case this.InterpolantFactoryMethodLinear:return ns;case this.InterpolantFactoryMethodSmooth:return Zo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let l=0;l!==r;l++){let a=n[l];if(typeof a=="number"&&isNaN(a)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,l,a),e=!1;break}if(o!==null&&o>a){console.error("THREE.KeyframeTrack: Out of order keys.",this,l,a,o),e=!1;break}o=a}if(i!==void 0&&rm(i))for(let l=0,a=i.length;l!==a;++l){let c=i[l];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Zo,r=e.length-1,o=1;for(let l=1;l<r;++l){let a=!1,c=e[l],h=e[l+1];if(c!==h&&(l!==1||c!==e[0]))if(i)a=!0;else{let u=l*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let y=t[u+g];if(y!==t[d+g]||y!==t[f+g]){a=!0;break}}}if(a){if(l!==o){e[o]=e[l];let u=l*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let l=r*n,a=o*n,c=0;c!==n;++c)t[a+c]=t[l+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};hn.prototype.ValueTypeName="";hn.prototype.TimeBufferType=Float32Array;hn.prototype.ValueBufferType=Float32Array;hn.prototype.DefaultInterpolation=ns;var pi=class extends hn{constructor(e,t,n){super(e,t,n)}};pi.prototype.ValueTypeName="bool";pi.prototype.ValueBufferType=Array;pi.prototype.DefaultInterpolation=ts;pi.prototype.InterpolantFactoryMethodLinear=void 0;pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Yr=class extends hn{constructor(e,t,n,i){super(e,t,n,i)}};Yr.prototype.ValueTypeName="color";var Gn=class extends hn{constructor(e,t,n,i){super(e,t,n,i)}};Gn.prototype.ValueTypeName="number";var ua=class extends fi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(n-t)/(i-t),c=e*l;for(let h=c+l;c!==h;c+=4)Zt.slerpFlat(r,0,o,c-l,o,c,a);return r}},Wn=class extends hn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new ua(this.times,this.values,this.getValueSize(),e)}};Wn.prototype.ValueTypeName="quaternion";Wn.prototype.InterpolantFactoryMethodSmooth=void 0;var mi=class extends hn{constructor(e,t,n){super(e,t,n)}};mi.prototype.ValueTypeName="string";mi.prototype.ValueBufferType=Array;mi.prototype.DefaultInterpolation=ts;mi.prototype.InterpolantFactoryMethodLinear=void 0;mi.prototype.InterpolantFactoryMethodSmooth=void 0;var Xn=class extends hn{constructor(e,t,n,i){super(e,t,n,i)}};Xn.prototype.ValueTypeName="vector";var Zr=class{constructor(e="",t=-1,n=[],i=wd){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Rn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,l=n.length;o!==l;++o)t.push(lm(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(hn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let l=0;l<r;l++){let a=[],c=[];a.push((l+r-1)%r,l,(l+1)%r),c.push(0,1,0);let h=om(a);a=$u(a,1,h),c=$u(c,1,h),!i&&a[0]===0&&(a.push(r),c.push(c[0])),o.push(new Gn(".morphTargetInfluences["+t[l].name+"]",a,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let l=0,a=e.length;l<a;l++){let c=e[l],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let o=[];for(let l in i)o.push(this.CreateFromMorphTargetSequence(l,i[l],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,g,y){if(f.length!==0){let m=[],p=[];Gd(f,m,p,g),m.length!==0&&y.push(new u(d,m,p))}},i=[],r=e.name||"default",o=e.fps||30,l=e.blendMode,a=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let y=0;y<d[g].morphTargets.length;y++)f[d[g].morphTargets[y]]=-1;for(let y in f){let m=[],p=[];for(let _=0;_!==d[g].morphTargets.length;++_){let T=d[g];m.push(T.time),p.push(T.morphTarget===y?1:0)}i.push(new Gn(".morphTargetInfluence["+y+"]",m,p))}a=f.length*o}else{let f=".bones["+t[u].name+"]";n(Xn,f+".position",d,"pos",i),n(Wn,f+".quaternion",d,"rot",i),n(Xn,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,a,i,l)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function am(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Gn;case"vector":case"vector2":case"vector3":case"vector4":return Xn;case"color":return Yr;case"quaternion":return Wn;case"bool":case"boolean":return pi;case"string":return mi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function lm(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=am(s.type);if(s.times===void 0){let t=[],n=[];Gd(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var li={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},da=class{constructor(e,t,n){let i=this,r=!1,o=0,l=0,a,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){l++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,l),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,l),o===l&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},Wd=new da,Bn=class{constructor(e){this.manager=e!==void 0?e:Wd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Bn.DEFAULT_MATERIAL_NAME="__DEFAULT";var ri={},Sc=class extends Error{constructor(e,t){super(e),this.response=t}},us=class extends Bn{constructor(e){super(e),this.mimeType="",this.responseType=""}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=li.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ri[e]!==void 0){ri[e].push({onLoad:t,onProgress:n,onError:i});return}ri[e]=[],ri[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),l=this.mimeType,a=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=ri[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,y=0,m=new ReadableStream({start(p){_();function _(){u.read().then(({done:T,value:x})=>{if(T)p.close();else{y+=x.byteLength;let w=new ProgressEvent("progress",{lengthComputable:g,loaded:y,total:f});for(let A=0,S=h.length;A<S;A++){let C=h[A];C.onProgress&&C.onProgress(w)}p.enqueue(x),_()}},T=>{p.error(T)})}}});return new Response(m)}else throw new Sc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(a){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,l));case"json":return c.json();default:if(l==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(l),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{li.add(e,c);let h=ri[e];delete ri[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=ri[e];if(h===void 0)throw this.manager.itemError(e),c;delete ri[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var fa=class extends Bn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=li.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let l=Zs("img");function a(){h(),li.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){l.removeEventListener("load",a,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",a,!1),l.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),r.manager.itemStart(e),l.src=e,l}};var $r=class extends Bn{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new Qs,l=new us(this.manager);return l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setPath(this.path),l.setWithCredentials(r.withCredentials),l.load(e,function(a){let c;try{c=r.parse(a)}catch(h){if(i!==void 0)i(h);else{console.error(h);return}}c.image!==void 0?o.image=c.image:c.data!==void 0&&(o.image.width=c.width,o.image.height=c.height,o.image.data=c.data),o.wrapS=c.wrapS!==void 0?c.wrapS:tn,o.wrapT=c.wrapT!==void 0?c.wrapT:tn,o.magFilter=c.magFilter!==void 0?c.magFilter:Tt,o.minFilter=c.minFilter!==void 0?c.minFilter:Tt,o.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(o.colorSpace=c.colorSpace),c.flipY!==void 0&&(o.flipY=c.flipY),c.format!==void 0&&(o.format=c.format),c.type!==void 0&&(o.type=c.type),c.mipmaps!==void 0&&(o.mipmaps=c.mipmaps,o.minFilter=xn),c.mipmapCount===1&&(o.minFilter=Tt),c.generateMipmaps!==void 0&&(o.generateMipmaps=c.generateMipmaps),o.needsUpdate=!0,t&&t(o,c)},n,i),o}},qn=class extends Bn{constructor(e){super(e)}load(e,t,n,i){let r=new Et,o=new fa(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(l){r.image=l,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Yn=class extends it{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ne(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Kr=class extends Yn{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(it.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},vc=new Pe,Ku=new R,ju=new R,jr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new er,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ku.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ku),ju.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ju),t.updateMatrixWorld(),vc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(vc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},wc=class extends jr{constructor(){super(new Rt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=is*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ds=class extends Yn{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(it.DEFAULT_UP),this.updateMatrix(),this.target=new it,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new wc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Ju=new Pe,Pr=new R,yc=new R,Ac=class extends jr{constructor(){super(new Rt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ae(4,2),this._viewportCount=6,this._viewports=[new nt(2,1,1,1),new nt(0,1,1,1),new nt(3,1,1,1),new nt(1,1,1,1),new nt(3,0,1,1),new nt(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Pr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Pr),yc.copy(n.position),yc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(yc),n.updateMatrixWorld(),i.makeTranslation(-Pr.x,-Pr.y,-Pr.z),Ju.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ju)}},Di=class extends Yn{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Ac}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},gi=class extends ss{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,l=i+t,a=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,l-=h*this.view.offsetY,a=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,a,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Rc=class extends jr{constructor(){super(new gi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ni=class extends Yn{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(it.DEFAULT_UP),this.updateMatrix(),this.target=new it,this.shadow=new Rc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var vi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Jr=class extends Bn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=li.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let l={};l.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",l.headers=this.requestHeader;let a=fetch(e,l).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return li.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),li.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});li.add(e,a),r.manager.itemStart(e)}};var pa=class extends Rt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}},Qr=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Qu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Qu();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Qu(){return performance.now()}var eh="\\[\\]\\.:\\/",cm=new RegExp("["+eh+"]","g"),th="[^"+eh+"]",hm="[^"+eh.replace("\\.","")+"]",um=/((?:WC+[\/:])*)/.source.replace("WC",th),dm=/(WCOD+)?/.source.replace("WCOD",hm),fm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",th),pm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",th),mm=new RegExp("^"+um+dm+fm+pm+"$"),gm=["material","materials","bones","map"],Cc=class{constructor(e,t,n){let i=n||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},mt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(cm,"")}static parseTrackName(e){let t=mm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);gm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===t||l.uuid===t)return l;let a=n(l.children);if(a)return a}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mt.Composite=Cc;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Cx=new Float32Array(1);var ed=new Pe,eo=class{constructor(e,t,n=0,i=1/0){this.ray=new Ii(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Ks,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ed.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ed),this}intersectObject(e,t=!0,n=[]){return Ic(e,this,n,t),n.sort(td),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Ic(e[i],this,n,t);return n.sort(td),n}};function td(s,e){return s.distance-e.distance}function Ic(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,l=r.length;o<l;o++)Ic(r[o],e,t,!0)}}function nh(s,e,t,n){let i=vm(n);switch(t){case Hc:return s*e;case zc:return s*e;case Vc:return s*e*2;case Da:return s*e/i.components*i.byteLength;case Na:return s*e/i.components*i.byteLength;case Gc:return s*e*2/i.components*i.byteLength;case Ua:return s*e*2/i.components*i.byteLength;case kc:return s*e*3/i.components*i.byteLength;case pn:return s*e*4/i.components*i.byteLength;case Fa:return s*e*4/i.components*i.byteLength;case io:case so:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ro:case oo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ha:case za:return Math.max(s,16)*Math.max(e,8)/4;case Oa:case ka:return Math.max(s,8)*Math.max(e,8)/2;case Va:case Ga:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Wa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Xa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case qa:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Ya:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Za:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case $a:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Ka:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case ja:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Ja:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Qa:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case el:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case tl:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case nl:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case il:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case sl:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case ao:case rl:case ol:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Wc:case al:return Math.ceil(s/4)*Math.ceil(e/4)*8;case ll:case cl:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function vm(s){switch(s){case $n:case Uc:return{byteLength:1,components:1};case rr:case Fc:case zt:return{byteLength:2,components:1};case La:case Ba:return{byteLength:2,components:4};case Ui:case Pa:case Kt:return{byteLength:4,components:1};case Oc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"175"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="175");function mf(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function xm(s){let e=new WeakMap;function t(l,a){let c=l.array,h=l.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(a,d),s.bufferData(a,c,h),l.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)l.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,a,c){let h=a.array,u=a.updateRanges;if(s.bindBuffer(c,l),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],y=u[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++d,u[d]=y)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let y=u[f];s.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}a.clearUpdateRanges()}a.onUploadCallback()}function i(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let a=e.get(l);a&&(s.deleteBuffer(a.buffer),e.delete(l))}function o(l,a){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=e.get(l);if(c===void 0)e.set(l,t(l,a));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,a),c.version=l.version}}return{get:i,remove:r,update:o}}var _m=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bm=`#ifdef USE_ALPHAHASH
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
#endif`,Mm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Em=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wm=`#ifdef USE_AOMAP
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
#endif`,Am=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rm=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Cm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Im=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bm=`#ifdef USE_IRIDESCENCE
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
#endif`,Dm=`#ifdef USE_BUMPMAP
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
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,km=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Vm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Gm=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Wm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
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
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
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
#endif`,Xm=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,qm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ym=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$m=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Km="gl_FragColor = linearToOutputTexel( gl_FragColor );",jm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jm=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Qm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,eg=`#ifdef USE_ENVMAP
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
#endif`,tg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ng=`#ifdef USE_ENVMAP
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
#endif`,ig=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,og=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ag=`#ifdef USE_GRADIENTMAP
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
}`,lg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ug=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,dg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,fg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,yg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,xg=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,_g=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,bg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Eg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ag=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cg=`#if defined( USE_POINTS_UV )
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
#endif`,Ig=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Dg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ng=`#ifdef USE_MORPHTARGETS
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
#endif`,Ug=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Og=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Vg=`#ifdef USE_NORMALMAP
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
#endif`,Gg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,$g=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,e0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,t0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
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
		return mix( 1.0, shadow, shadowIntensity );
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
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
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,n0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,i0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,s0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,r0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,o0=`#ifdef USE_SKINNING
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
#endif`,a0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,l0=`#ifdef USE_SKINNING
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
#endif`,c0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,h0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,u0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,d0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,f0=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,p0=`#ifdef USE_TRANSMISSION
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
#endif`,m0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,x0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_0=`uniform sampler2D t2D;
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
}`,b0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S0=`#include <common>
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
}`,w0=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,A0=`#define DISTANCE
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
}`,R0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,C0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,I0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P0=`uniform float scale;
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
}`,L0=`uniform vec3 diffuse;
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
}`,B0=`#include <common>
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
}`,D0=`uniform vec3 diffuse;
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
}`,N0=`#define LAMBERT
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
}`,U0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,F0=`#define MATCAP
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
}`,O0=`#define MATCAP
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
}`,H0=`#define NORMAL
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
}`,k0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,z0=`#define PHONG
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
}`,V0=`#define PHONG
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
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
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
}`,G0=`#define STANDARD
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
}`,W0=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,X0=`#define TOON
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
}`,q0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Y0=`uniform float size;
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
}`,Z0=`uniform vec3 diffuse;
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
}`,$0=`#include <common>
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
}`,K0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,j0=`uniform float rotation;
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
}`,J0=`uniform vec3 diffuse;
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
}`,Ve={alphahash_fragment:_m,alphahash_pars_fragment:bm,alphamap_fragment:Mm,alphamap_pars_fragment:Tm,alphatest_fragment:Em,alphatest_pars_fragment:Sm,aomap_fragment:wm,aomap_pars_fragment:Am,batching_pars_vertex:Rm,batching_vertex:Cm,begin_vertex:Im,beginnormal_vertex:Pm,bsdfs:Lm,iridescence_fragment:Bm,bumpmap_pars_fragment:Dm,clipping_planes_fragment:Nm,clipping_planes_pars_fragment:Um,clipping_planes_pars_vertex:Fm,clipping_planes_vertex:Om,color_fragment:Hm,color_pars_fragment:km,color_pars_vertex:zm,color_vertex:Vm,common:Gm,cube_uv_reflection_fragment:Wm,defaultnormal_vertex:Xm,displacementmap_pars_vertex:qm,displacementmap_vertex:Ym,emissivemap_fragment:Zm,emissivemap_pars_fragment:$m,colorspace_fragment:Km,colorspace_pars_fragment:jm,envmap_fragment:Jm,envmap_common_pars_fragment:Qm,envmap_pars_fragment:eg,envmap_pars_vertex:tg,envmap_physical_pars_fragment:dg,envmap_vertex:ng,fog_vertex:ig,fog_pars_vertex:sg,fog_fragment:rg,fog_pars_fragment:og,gradientmap_pars_fragment:ag,lightmap_pars_fragment:lg,lights_lambert_fragment:cg,lights_lambert_pars_fragment:hg,lights_pars_begin:ug,lights_toon_fragment:fg,lights_toon_pars_fragment:pg,lights_phong_fragment:mg,lights_phong_pars_fragment:gg,lights_physical_fragment:vg,lights_physical_pars_fragment:yg,lights_fragment_begin:xg,lights_fragment_maps:_g,lights_fragment_end:bg,logdepthbuf_fragment:Mg,logdepthbuf_pars_fragment:Tg,logdepthbuf_pars_vertex:Eg,logdepthbuf_vertex:Sg,map_fragment:wg,map_pars_fragment:Ag,map_particle_fragment:Rg,map_particle_pars_fragment:Cg,metalnessmap_fragment:Ig,metalnessmap_pars_fragment:Pg,morphinstance_vertex:Lg,morphcolor_vertex:Bg,morphnormal_vertex:Dg,morphtarget_pars_vertex:Ng,morphtarget_vertex:Ug,normal_fragment_begin:Fg,normal_fragment_maps:Og,normal_pars_fragment:Hg,normal_pars_vertex:kg,normal_vertex:zg,normalmap_pars_fragment:Vg,clearcoat_normal_fragment_begin:Gg,clearcoat_normal_fragment_maps:Wg,clearcoat_pars_fragment:Xg,iridescence_pars_fragment:qg,opaque_fragment:Yg,packing:Zg,premultiplied_alpha_fragment:$g,project_vertex:Kg,dithering_fragment:jg,dithering_pars_fragment:Jg,roughnessmap_fragment:Qg,roughnessmap_pars_fragment:e0,shadowmap_pars_fragment:t0,shadowmap_pars_vertex:n0,shadowmap_vertex:i0,shadowmask_pars_fragment:s0,skinbase_vertex:r0,skinning_pars_vertex:o0,skinning_vertex:a0,skinnormal_vertex:l0,specularmap_fragment:c0,specularmap_pars_fragment:h0,tonemapping_fragment:u0,tonemapping_pars_fragment:d0,transmission_fragment:f0,transmission_pars_fragment:p0,uv_pars_fragment:m0,uv_pars_vertex:g0,uv_vertex:v0,worldpos_vertex:y0,background_vert:x0,background_frag:_0,backgroundCube_vert:b0,backgroundCube_frag:M0,cube_vert:T0,cube_frag:E0,depth_vert:S0,depth_frag:w0,distanceRGBA_vert:A0,distanceRGBA_frag:R0,equirect_vert:C0,equirect_frag:I0,linedashed_vert:P0,linedashed_frag:L0,meshbasic_vert:B0,meshbasic_frag:D0,meshlambert_vert:N0,meshlambert_frag:U0,meshmatcap_vert:F0,meshmatcap_frag:O0,meshnormal_vert:H0,meshnormal_frag:k0,meshphong_vert:z0,meshphong_frag:V0,meshphysical_vert:G0,meshphysical_frag:W0,meshtoon_vert:X0,meshtoon_frag:q0,points_vert:Y0,points_frag:Z0,shadow_vert:$0,shadow_frag:K0,sprite_vert:j0,sprite_frag:J0},le={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},Kn={basic:{uniforms:jt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:jt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new ne(0)}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:jt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:jt([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:jt([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new ne(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:jt([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:jt([le.points,le.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:jt([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:jt([le.common,le.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:jt([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:jt([le.sprite,le.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distanceRGBA:{uniforms:jt([le.common,le.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distanceRGBA_vert,fragmentShader:Ve.distanceRGBA_frag},shadow:{uniforms:jt([le.lights,le.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};Kn.physical={uniforms:jt([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};var hl={r:0,b:0,g:0},vs=new Pt,Q0=new Pe;function ev(s,e,t,n,i,r,o){let l=new ne(0),a=r===!0?0:1,c,h,u=null,d=0,f=null;function g(T){let x=T.isScene===!0?T.background:null;return x&&x.isTexture&&(x=(T.backgroundBlurriness>0?t:e).get(x)),x}function y(T){let x=!1,w=g(T);w===null?p(l,a):w&&w.isColor&&(p(w,1),x=!0);let A=s.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(T,x){let w=g(x);w&&(w.isCubeTexture||w.mapping===no)?(h===void 0&&(h=new fe(new an(1,1,1),new st({name:"BackgroundCubeMaterial",uniforms:gs(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:Ft,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,S,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),vs.copy(x.backgroundRotation),vs.x*=-1,vs.y*=-1,vs.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Q0.makeRotationFromEuler(vs)),h.material.toneMapped=We.getTransfer(w.colorSpace)!==ot,(u!==w||d!==w.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=w,d=w.version,f=s.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new fe(new kt(2,2),new st({name:"BackgroundMaterial",uniforms:gs(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=We.getTransfer(w.colorSpace)!==ot,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||d!==w.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=w,d=w.version,f=s.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function p(T,x){T.getRGB(hl,Jc(s)),n.buffers.color.setClear(hl.r,hl.g,hl.b,x,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return l},setClearColor:function(T,x=1){l.set(T),a=x,p(l,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,p(l,a)},render:y,addToRenderList:m,dispose:_}}function tv(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function l(b,L,N,U,D){let V=!1,H=u(U,N,L);r!==H&&(r=H,c(r.object)),V=f(b,U,N,D),V&&g(b,U,N,D),D!==null&&e.update(D,s.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,x(b,L,N,U),D!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function a(){return s.createVertexArray()}function c(b){return s.bindVertexArray(b)}function h(b){return s.deleteVertexArray(b)}function u(b,L,N){let U=N.wireframe===!0,D=n[b.id];D===void 0&&(D={},n[b.id]=D);let V=D[L.id];V===void 0&&(V={},D[L.id]=V);let H=V[U];return H===void 0&&(H=d(a()),V[U]=H),H}function d(b){let L=[],N=[],U=[];for(let D=0;D<t;D++)L[D]=0,N[D]=0,U[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:N,attributeDivisors:U,object:b,attributes:{},index:null}}function f(b,L,N,U){let D=r.attributes,V=L.attributes,H=0,J=N.getAttributes();for(let G in J)if(J[G].location>=0){let se=D[G],ee=V[G];if(ee===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(ee=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(ee=b.instanceColor)),se===void 0||se.attribute!==ee||ee&&se.data!==ee.data)return!0;H++}return r.attributesNum!==H||r.index!==U}function g(b,L,N,U){let D={},V=L.attributes,H=0,J=N.getAttributes();for(let G in J)if(J[G].location>=0){let se=V[G];se===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(se=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(se=b.instanceColor));let ee={};ee.attribute=se,se&&se.data&&(ee.data=se.data),D[G]=ee,H++}r.attributes=D,r.attributesNum=H,r.index=U}function y(){let b=r.newAttributes;for(let L=0,N=b.length;L<N;L++)b[L]=0}function m(b){p(b,0)}function p(b,L){let N=r.newAttributes,U=r.enabledAttributes,D=r.attributeDivisors;N[b]=1,U[b]===0&&(s.enableVertexAttribArray(b),U[b]=1),D[b]!==L&&(s.vertexAttribDivisor(b,L),D[b]=L)}function _(){let b=r.newAttributes,L=r.enabledAttributes;for(let N=0,U=L.length;N<U;N++)L[N]!==b[N]&&(s.disableVertexAttribArray(N),L[N]=0)}function T(b,L,N,U,D,V,H){H===!0?s.vertexAttribIPointer(b,L,N,D,V):s.vertexAttribPointer(b,L,N,U,D,V)}function x(b,L,N,U){y();let D=U.attributes,V=N.getAttributes(),H=L.defaultAttributeValues;for(let J in V){let G=V[J];if(G.location>=0){let K=D[J];if(K===void 0&&(J==="instanceMatrix"&&b.instanceMatrix&&(K=b.instanceMatrix),J==="instanceColor"&&b.instanceColor&&(K=b.instanceColor)),K!==void 0){let se=K.normalized,ee=K.itemSize,ge=e.get(K);if(ge===void 0)continue;let _e=ge.buffer,$=ge.type,te=ge.bytesPerElement,pe=$===s.INT||$===s.UNSIGNED_INT||K.gpuType===Pa;if(K.isInterleavedBufferAttribute){let oe=K.data,Se=oe.stride,Oe=K.offset;if(oe.isInstancedInterleavedBuffer){for(let we=0;we<G.locationSize;we++)p(G.location+we,oe.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let we=0;we<G.locationSize;we++)m(G.location+we);s.bindBuffer(s.ARRAY_BUFFER,_e);for(let we=0;we<G.locationSize;we++)T(G.location+we,ee/G.locationSize,$,se,Se*te,(Oe+ee/G.locationSize*we)*te,pe)}else{if(K.isInstancedBufferAttribute){for(let oe=0;oe<G.locationSize;oe++)p(G.location+oe,K.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let oe=0;oe<G.locationSize;oe++)m(G.location+oe);s.bindBuffer(s.ARRAY_BUFFER,_e);for(let oe=0;oe<G.locationSize;oe++)T(G.location+oe,ee/G.locationSize,$,se,ee*te,ee/G.locationSize*oe*te,pe)}}else if(H!==void 0){let se=H[J];if(se!==void 0)switch(se.length){case 2:s.vertexAttrib2fv(G.location,se);break;case 3:s.vertexAttrib3fv(G.location,se);break;case 4:s.vertexAttrib4fv(G.location,se);break;default:s.vertexAttrib1fv(G.location,se)}}}}_()}function w(){C();for(let b in n){let L=n[b];for(let N in L){let U=L[N];for(let D in U)h(U[D].object),delete U[D];delete L[N]}delete n[b]}}function A(b){if(n[b.id]===void 0)return;let L=n[b.id];for(let N in L){let U=L[N];for(let D in U)h(U[D].object),delete U[D];delete L[N]}delete n[b.id]}function S(b){for(let L in n){let N=n[L];if(N[b.id]===void 0)continue;let U=N[b.id];for(let D in U)h(U[D].object),delete U[D];delete N[b.id]}}function C(){M(),o=!0,r!==i&&(r=i,c(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:l,reset:C,resetDefaultState:M,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfProgram:S,initAttributes:y,enableAttribute:m,disableUnusedAttributes:_}}function nv(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function l(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function a(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let y=0;y<u;y++)g+=h[y]*d[y];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=l,this.renderMultiDrawInstances=a}function iv(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(S){return!(S!==pn&&n.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(S){let C=S===zt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==$n&&n.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Kt&&!C)}function a(S){if(S==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=a(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),T=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:T,maxFragmentUniforms:x,vertexTextures:w,maxSamples:A}}function sv(s){let e=this,t=null,n=0,i=!1,r=!1,o=new Hn,l=new Fe,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,T=_*4,x=p.clippingState||null;a.value=x,x=h(g,d,T,f);for(let w=0;w!==T;++w)x[w]=t[w];p.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){a.value!==t&&(a.value=t,a.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=a.value,g!==!0||m===null){let p=f+y*4,_=d.matrixWorldInverse;l.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,x=f;T!==y;++T,x+=4)o.copy(u[T]).applyMatrix4(_,l),o.normal.toArray(m,x),m[x+3]=o.constant}a.value=m,a.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function rv(s){let e=new WeakMap;function t(o,l){return l===Ra?o.mapping=fs:l===Ca&&(o.mapping=ps),o}function n(o){if(o&&o.isTexture){let l=o.mapping;if(l===Ra||l===Ca)if(e.has(o)){let a=e.get(o).texture;return t(a,o.mapping)}else{let a=o.image;if(a&&a.height>0){let c=new na(a.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let l=o.target;l.removeEventListener("dispose",i);let a=e.get(l);a!==void 0&&(e.delete(l),a.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var hr=4,Xd=[.125,.215,.35,.446,.526,.582],_s=20,ih=new gi,qd=new ne,sh=null,rh=0,oh=0,ah=!1,xs=(1+Math.sqrt(5))/2,cr=1/xs,Yd=[new R(-xs,cr,0),new R(xs,cr,0),new R(-cr,0,xs),new R(cr,0,xs),new R(0,xs,-cr),new R(0,xs,cr),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],ov=new R,bs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:l=ov}=r;sh=this._renderer.getRenderTarget(),rh=this._renderer.getActiveCubeFace(),oh=this._renderer.getActiveMipmapLevel(),ah=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,n,i,a,l),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$d(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(sh,rh,oh),this._renderer.xr.enabled=ah,e.scissorTest=!1,ul(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===fs||e.mapping===ps?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),sh=this._renderer.getRenderTarget(),rh=this._renderer.getActiveCubeFace(),oh=this._renderer.getActiveMipmapLevel(),ah=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Tt,minFilter:Tt,generateMipmaps:!1,type:zt,format:pn,colorSpace:It,depthBuffer:!1},i=Zd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=av(r)),this._blurMaterial=lv(r,e,t)}return i}_compileMaterial(e){let t=new fe(this._lodPlanes[0],e);this._renderer.compile(t,ih)}_sceneToCubeUV(e,t,n,i,r){let a=new Rt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(qd),u.toneMapping=yi,u.autoClear=!1;let g=new ft({name:"PMREM.Background",side:Ft,depthWrite:!1,depthTest:!1}),y=new fe(new an,g),m=!1,p=e.background;p?p.isColor&&(g.color.copy(p),e.background=null,m=!0):(g.color.copy(qd),m=!0);for(let _=0;_<6;_++){let T=_%3;T===0?(a.up.set(0,c[_],0),a.position.set(r.x,r.y,r.z),a.lookAt(r.x+h[_],r.y,r.z)):T===1?(a.up.set(0,0,c[_]),a.position.set(r.x,r.y,r.z),a.lookAt(r.x,r.y+h[_],r.z)):(a.up.set(0,c[_],0),a.position.set(r.x,r.y,r.z),a.lookAt(r.x,r.y,r.z+h[_]));let x=this._cubeSize;ul(i,T*x,_>2?x:0,x,x),u.setRenderTarget(i),m&&u.render(y,a),u.render(e,a)}y.geometry.dispose(),y.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===fs||e.mapping===ps;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$d());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new fe(this._lodPlanes[0],r),l=r.uniforms;l.envMap.value=e;let a=this._cubeSize;ul(t,0,0,3*a,2*a),n.setRenderTarget(t),n.render(o,ih)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),l=Yd[(i-r-1)%Yd.length];this._blur(e,r-1,r,o,l)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,l){let a=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new fe(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*_s-1),y=r/g,m=isFinite(r)?1+Math.floor(h*y):_s;m>_s&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${_s}`);let p=[],_=0;for(let S=0;S<_s;++S){let C=S/y,M=Math.exp(-C*C/2);p.push(M),S===0?_+=M:S<m&&(_+=2*M)}for(let S=0;S<p.length;S++)p[S]=p[S]/_;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",l&&(d.poleAxis.value=l);let{_lodMax:T}=this;d.dTheta.value=g,d.mipInt.value=T-n;let x=this._sizeLods[i],w=3*x*(i>T-hr?i-T+hr:0),A=4*(this._cubeSize-x);ul(t,w,A,3*x,2*x),a.setRenderTarget(t),a.render(u,ih)}};function av(s){let e=[],t=[],n=[],i=s,r=s-hr+1+Xd.length;for(let o=0;o<r;o++){let l=Math.pow(2,i);t.push(l);let a=1/l;o>s-hr?a=Xd[o-s+hr-1]:o===0&&(a=0),n.push(a);let c=1/(l-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,y=3,m=2,p=1,_=new Float32Array(y*g*f),T=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let A=0;A<f;A++){let S=A%3*2/3-1,C=A>2?0:-1,M=[S,C,0,S+2/3,C,0,S+2/3,C+1,0,S,C,0,S+2/3,C+1,0,S,C+1,0];_.set(M,y*g*A),T.set(d,m*g*A);let b=[A,A,A,A,A,A];x.set(b,p*g*A)}let w=new at;w.setAttribute("position",new Ge(_,y)),w.setAttribute("uv",new Ge(T,m)),w.setAttribute("faceIndex",new Ge(x,p)),e.push(w),i>hr&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Zd(s,e,t){let n=new Yt(s,e,t);return n.texture.mapping=no,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ul(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function lv(s,e,t){let n=new Float32Array(_s),i=new R(0,1,0);return new st({name:"SphericalGaussianBlur",defines:{n:_s,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:vh(),fragmentShader:`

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

			}
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function $d(){return new st({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function Kd(){return new st({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function vh(){return`

		precision mediump float;
		precision mediump int;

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
	`}function cv(s){let e=new WeakMap,t=null;function n(l){if(l&&l.isTexture){let a=l.mapping,c=a===Ra||a===Ca,h=a===fs||a===ps;if(c||h){let u=e.get(l),d=u!==void 0?u.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==d)return t===null&&(t=new bs(s)),u=c?t.fromEquirectangular(l,u):t.fromCubemap(l,u),u.texture.pmremVersion=l.pmremVersion,e.set(l,u),u.texture;if(u!==void 0)return u.texture;{let f=l.image;return c&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new bs(s)),u=c?t.fromEquirectangular(l):t.fromCubemap(l),u.texture.pmremVersion=l.pmremVersion,e.set(l,u),l.addEventListener("dispose",r),u.texture):null}}}return l}function i(l){let a=0,c=6;for(let h=0;h<c;h++)l[h]!==void 0&&a++;return a===c}function r(l){let a=l.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function hv(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&co("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function uv(s,e,t,n){let i={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete i[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function l(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function a(u){let d=u.attributes;for(let f in d)e.update(d[f],s.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,g=u.attributes.position,y=0;if(f!==null){let _=f.array;y=f.version;for(let T=0,x=_.length;T<x;T+=3){let w=_[T+0],A=_[T+1],S=_[T+2];d.push(w,A,A,S,S,w)}}else if(g!==void 0){let _=g.array;y=g.version;for(let T=0,x=_.length/3-1;T<x;T+=3){let w=T+0,A=T+1,S=T+2;d.push(w,A,A,S,S,w)}}else return;let m=new(jc(d)?Or:Fr)(d,1);m.version=y;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:l,update:a,getWireframeAttribute:h}}function dv(s,e,t){let n;function i(d){n=d}let r,o;function l(d){r=d.type,o=d.bytesPerElement}function a(d,f){s.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,d*o,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,y){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,y,0,g);let p=0;for(let _=0;_<g;_++)p+=f[_]*y[_];t.update(p,n,1)}}this.setMode=i,this.setIndex=l,this.render=a,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function fv(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=l*(r/3);break;case s.LINES:t.lines+=l*(r/2);break;case s.LINE_STRIP:t.lines+=l*(r-1);break;case s.LINE_LOOP:t.lines+=l*r;break;case s.POINTS:t.points+=l*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function pv(s,e,t){let n=new WeakMap,i=new nt;function r(o,l,a){let c=o.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(l);if(d===void 0||d.count!==u){let M=function(){S.dispose(),n.delete(l),l.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=l.morphAttributes.position!==void 0,g=l.morphAttributes.normal!==void 0,y=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],p=l.morphAttributes.normal||[],_=l.morphAttributes.color||[],T=0;f===!0&&(T=1),g===!0&&(T=2),y===!0&&(T=3);let x=l.attributes.position.count*T,w=1;x>e.maxTextureSize&&(w=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let A=new Float32Array(x*w*4*u),S=new Ur(A,x,w,u);S.type=Kt,S.needsUpdate=!0;let C=T*4;for(let b=0;b<u;b++){let L=m[b],N=p[b],U=_[b],D=x*w*4*b;for(let V=0;V<L.count;V++){let H=V*C;f===!0&&(i.fromBufferAttribute(L,V),A[D+H+0]=i.x,A[D+H+1]=i.y,A[D+H+2]=i.z,A[D+H+3]=0),g===!0&&(i.fromBufferAttribute(N,V),A[D+H+4]=i.x,A[D+H+5]=i.y,A[D+H+6]=i.z,A[D+H+7]=0),y===!0&&(i.fromBufferAttribute(U,V),A[D+H+8]=i.x,A[D+H+9]=i.y,A[D+H+10]=i.z,A[D+H+11]=U.itemSize===4?i.w:1)}}d={count:u,texture:S,size:new ae(x,w)},n.set(l,d),l.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let g=l.morphTargetsRelative?1:1-f;a.getUniforms().setValue(s,"morphTargetBaseInfluence",g),a.getUniforms().setValue(s,"morphTargetInfluences",c)}a.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),a.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function mv(s,e,t,n){let i=new WeakMap;function r(a){let c=n.render.frame,h=a.geometry,u=e.get(a,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),a.isInstancedMesh&&(a.hasEventListener("dispose",l)===!1&&a.addEventListener("dispose",l),i.get(a)!==c&&(t.update(a.instanceMatrix,s.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,s.ARRAY_BUFFER),i.set(a,c))),a.isSkinnedMesh){let d=a.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function l(a){let c=a.target;c.removeEventListener("dispose",l),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var gf=new Et,jd=new Gr(1,1),vf=new Ur,yf=new ea,xf=new Hr,Jd=[],Qd=[],ef=new Float32Array(16),tf=new Float32Array(9),nf=new Float32Array(4);function dr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Jd[i];if(r===void 0&&(r=new Float32Array(i),Jd[i]=r),e!==0){n.toArray(r,0);for(let o=1,l=0;o!==e;++o)l+=t,s[o].toArray(r,l)}return r}function Bt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Dt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function pl(s,e){let t=Qd[e];t===void 0&&(t=new Int32Array(e),Qd[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function gv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function vv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;s.uniform2fv(this.addr,e),Dt(t,e)}}function yv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;s.uniform3fv(this.addr,e),Dt(t,e)}}function xv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;s.uniform4fv(this.addr,e),Dt(t,e)}}function _v(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(Bt(t,n))return;nf.set(n),s.uniformMatrix2fv(this.addr,!1,nf),Dt(t,n)}}function bv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(Bt(t,n))return;tf.set(n),s.uniformMatrix3fv(this.addr,!1,tf),Dt(t,n)}}function Mv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(Bt(t,n))return;ef.set(n),s.uniformMatrix4fv(this.addr,!1,ef),Dt(t,n)}}function Tv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Ev(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;s.uniform2iv(this.addr,e),Dt(t,e)}}function Sv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;s.uniform3iv(this.addr,e),Dt(t,e)}}function wv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;s.uniform4iv(this.addr,e),Dt(t,e)}}function Av(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Rv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;s.uniform2uiv(this.addr,e),Dt(t,e)}}function Cv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;s.uniform3uiv(this.addr,e),Dt(t,e)}}function Iv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;s.uniform4uiv(this.addr,e),Dt(t,e)}}function Pv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(jd.compareFunction=Yc,r=jd):r=gf,t.setTexture2D(e||r,i)}function Lv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||yf,i)}function Bv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||xf,i)}function Dv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||vf,i)}function Nv(s){switch(s){case 5126:return gv;case 35664:return vv;case 35665:return yv;case 35666:return xv;case 35674:return _v;case 35675:return bv;case 35676:return Mv;case 5124:case 35670:return Tv;case 35667:case 35671:return Ev;case 35668:case 35672:return Sv;case 35669:case 35673:return wv;case 5125:return Av;case 36294:return Rv;case 36295:return Cv;case 36296:return Iv;case 35678:case 36198:case 36298:case 36306:case 35682:return Pv;case 35679:case 36299:case 36307:return Lv;case 35680:case 36300:case 36308:case 36293:return Bv;case 36289:case 36303:case 36311:case 36292:return Dv}}function Uv(s,e){s.uniform1fv(this.addr,e)}function Fv(s,e){let t=dr(e,this.size,2);s.uniform2fv(this.addr,t)}function Ov(s,e){let t=dr(e,this.size,3);s.uniform3fv(this.addr,t)}function Hv(s,e){let t=dr(e,this.size,4);s.uniform4fv(this.addr,t)}function kv(s,e){let t=dr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function zv(s,e){let t=dr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Vv(s,e){let t=dr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Gv(s,e){s.uniform1iv(this.addr,e)}function Wv(s,e){s.uniform2iv(this.addr,e)}function Xv(s,e){s.uniform3iv(this.addr,e)}function qv(s,e){s.uniform4iv(this.addr,e)}function Yv(s,e){s.uniform1uiv(this.addr,e)}function Zv(s,e){s.uniform2uiv(this.addr,e)}function $v(s,e){s.uniform3uiv(this.addr,e)}function Kv(s,e){s.uniform4uiv(this.addr,e)}function jv(s,e,t){let n=this.cache,i=e.length,r=pl(t,i);Bt(n,r)||(s.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||gf,r[o])}function Jv(s,e,t){let n=this.cache,i=e.length,r=pl(t,i);Bt(n,r)||(s.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||yf,r[o])}function Qv(s,e,t){let n=this.cache,i=e.length,r=pl(t,i);Bt(n,r)||(s.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||xf,r[o])}function ey(s,e,t){let n=this.cache,i=e.length,r=pl(t,i);Bt(n,r)||(s.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||vf,r[o])}function ty(s){switch(s){case 5126:return Uv;case 35664:return Fv;case 35665:return Ov;case 35666:return Hv;case 35674:return kv;case 35675:return zv;case 35676:return Vv;case 5124:case 35670:return Gv;case 35667:case 35671:return Wv;case 35668:case 35672:return Xv;case 35669:case 35673:return qv;case 5125:return Yv;case 36294:return Zv;case 36295:return $v;case 36296:return Kv;case 35678:case 36198:case 36298:case 36306:case 35682:return jv;case 35679:case 36299:case 36307:return Jv;case 35680:case 36300:case 36308:case 36293:return Qv;case 36289:case 36303:case 36311:case 36292:return ey}}var ch=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Nv(t.type)}},hh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ty(t.type)}},uh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let l=i[r];l.setValue(e,t[l.id],n)}}},lh=/(\w+)(\])?(\[|\.)?/g;function sf(s,e){s.seq.push(e),s.map[e.id]=e}function ny(s,e,t){let n=s.name,i=n.length;for(lh.lastIndex=0;;){let r=lh.exec(n),o=lh.lastIndex,l=r[1],a=r[2]==="]",c=r[3];if(a&&(l=l|0),c===void 0||c==="["&&o+2===i){sf(t,c===void 0?new ch(l,s,e):new hh(l,s,e));break}else{let u=t.map[l];u===void 0&&(u=new uh(l),sf(t,u)),t=u}}}var ur=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);ny(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let l=t[r],a=n[l.id];a.needsUpdate!==!1&&l.setValue(e,a.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function rf(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var iy=37297,sy=0;function ry(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let l=o+1;n.push(`${l===e?">":" "} ${l}: ${t[o]}`)}return n.join(`
`)}var of=new Fe;function oy(s){We._getMatrix(of,We.workingColorSpace,s);let e=`mat3( ${of.elements.map(t=>t.toFixed(4))} )`;switch(We.getTransfer(s)){case Dr:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function af(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+ry(s.getShaderSource(e),o)}else return i}function ay(s,e){let t=oy(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ly(s,e){let t;switch(e){case Ma:t="Linear";break;case Ta:t="Reinhard";break;case Ea:t="Cineon";break;case ir:t="ACESFilmic";break;case wa:t="AgX";break;case Aa:t="Neutral";break;case Sa:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var dl=new R;function cy(){We.getLuminanceCoefficients(dl);let s=dl.x.toFixed(4),e=dl.y.toFixed(4),t=dl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hy(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ho).join(`
`)}function uy(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function dy(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,l=1;r.type===s.FLOAT_MAT2&&(l=2),r.type===s.FLOAT_MAT3&&(l=3),r.type===s.FLOAT_MAT4&&(l=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:l}}return t}function ho(s){return s!==""}function lf(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function cf(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var fy=/^[ \t]*#include +<([\w\d./]+)>/gm;function dh(s){return s.replace(fy,my)}var py=new Map;function my(s,e){let t=Ve[e];if(t===void 0){let n=py.get(e);if(n!==void 0)t=Ve[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return dh(t)}var gy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hf(s){return s.replace(gy,vy)}function vy(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function uf(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function yy(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===to?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===sd?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Zn&&(e="SHADOWMAP_TYPE_VSM"),e}function xy(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case fs:case ps:e="ENVMAP_TYPE_CUBE";break;case no:e="ENVMAP_TYPE_CUBE_UV";break}return e}function _y(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case ps:e="ENVMAP_MODE_REFRACTION";break}return e}function by(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Dc:e="ENVMAP_BLENDING_MULTIPLY";break;case Td:e="ENVMAP_BLENDING_MIX";break;case Ed:e="ENVMAP_BLENDING_ADD";break}return e}function My(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Ty(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,l=t.fragmentShader,a=yy(t),c=xy(t),h=_y(t),u=by(t),d=My(t),f=hy(t),g=uy(r),y=i.createProgram(),m,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ho).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ho).join(`
`),p.length>0&&(p+=`
`)):(m=[uf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ho).join(`
`),p=[uf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==yi?"#define TONE_MAPPING":"",t.toneMapping!==yi?Ve.tonemapping_pars_fragment:"",t.toneMapping!==yi?ly("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,ay("linearToOutputTexel",t.outputColorSpace),cy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ho).join(`
`)),o=dh(o),o=lf(o,t),o=cf(o,t),l=dh(l),l=lf(l,t),l=cf(l,t),o=hf(o),l=hf(l),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===$c?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$c?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let T=_+m+o,x=_+p+l,w=rf(i,i.VERTEX_SHADER,T),A=rf(i,i.FRAGMENT_SHADER,x);i.attachShader(y,w),i.attachShader(y,A),t.index0AttributeName!==void 0?i.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(y,0,"position"),i.linkProgram(y);function S(L){if(s.debug.checkShaderErrors){let N=i.getProgramInfoLog(y).trim(),U=i.getShaderInfoLog(w).trim(),D=i.getShaderInfoLog(A).trim(),V=!0,H=!0;if(i.getProgramParameter(y,i.LINK_STATUS)===!1)if(V=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,y,w,A);else{let J=af(i,w,"vertex"),G=af(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(y,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+N+`
`+J+`
`+G)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(U===""||D==="")&&(H=!1);H&&(L.diagnostics={runnable:V,programLog:N,vertexShader:{log:U,prefix:m},fragmentShader:{log:D,prefix:p}})}i.deleteShader(w),i.deleteShader(A),C=new ur(i,y),M=dy(i,y)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(y,iy)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=sy++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=w,this.fragmentShader=A,this}var Ey=0,fh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ph(e),t.set(e,n)),n}},ph=class{constructor(e){this.id=Ey++,this.code=e,this.usedTimes=0}};function Sy(s,e,t,n,i,r,o){let l=new Ks,a=new fh,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,b,L,N,U){let D=N.fog,V=U.geometry,H=M.isMeshStandardMaterial?N.environment:null,J=(M.isMeshStandardMaterial?t:e).get(M.envMap||H),G=J&&J.mapping===no?J.image.height:null,K=g[M.type];M.precision!==null&&(f=i.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let se=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ee=se!==void 0?se.length:0,ge=0;V.morphAttributes.position!==void 0&&(ge=1),V.morphAttributes.normal!==void 0&&(ge=2),V.morphAttributes.color!==void 0&&(ge=3);let _e,$,te,pe;if(K){let ut=Kn[K];_e=ut.vertexShader,$=ut.fragmentShader}else _e=M.vertexShader,$=M.fragmentShader,a.update(M),te=a.getVertexShaderID(M),pe=a.getFragmentShaderID(M);let oe=s.getRenderTarget(),Se=s.state.buffers.depth.getReversed(),Oe=U.isInstancedMesh===!0,we=U.isBatchedMesh===!0,rt=!!M.map,Xe=!!M.matcap,Y=!!J,B=!!M.aoMap,Jt=!!M.lightMap,Ze=!!M.bumpMap,$e=!!M.normalMap,ve=!!M.displacementMap,pt=!!M.emissiveMap,Re=!!M.metalnessMap,I=!!M.roughnessMap,v=M.anisotropy>0,P=M.clearcoat>0,F=M.dispersion>0,W=M.iridescence>0,X=M.sheen>0,be=M.transmission>0,ce=v&&!!M.anisotropyMap,xe=P&&!!M.clearcoatMap,Qe=P&&!!M.clearcoatNormalMap,re=P&&!!M.clearcoatRoughnessMap,Me=W&&!!M.iridescenceMap,Le=W&&!!M.iridescenceThicknessMap,De=X&&!!M.sheenColorMap,Te=X&&!!M.sheenRoughnessMap,Je=!!M.specularMap,ke=!!M.specularColorMap,gt=!!M.specularIntensityMap,O=be&&!!M.transmissionMap,ue=be&&!!M.thicknessMap,j=!!M.gradientMap,Q=!!M.alphaMap,me=M.alphaTest>0,de=!!M.alphaHash,He=!!M.extensions,bt=yi;M.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(bt=s.toneMapping);let Wt={shaderID:K,shaderType:M.type,shaderName:M.name,vertexShader:_e,fragmentShader:$,defines:M.defines,customVertexShaderID:te,customFragmentShaderID:pe,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:we,batchingColor:we&&U._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&U.instanceColor!==null,instancingMorph:Oe&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:oe===null?s.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:It,alphaToCoverage:!!M.alphaToCoverage,map:rt,matcap:Xe,envMap:Y,envMapMode:Y&&J.mapping,envMapCubeUVHeight:G,aoMap:B,lightMap:Jt,bumpMap:Ze,normalMap:$e,displacementMap:d&&ve,emissiveMap:pt,normalMapObjectSpace:$e&&M.normalMapType===Cd,normalMapTangentSpace:$e&&M.normalMapType===qc,metalnessMap:Re,roughnessMap:I,anisotropy:v,anisotropyMap:ce,clearcoat:P,clearcoatMap:xe,clearcoatNormalMap:Qe,clearcoatRoughnessMap:re,dispersion:F,iridescence:W,iridescenceMap:Me,iridescenceThicknessMap:Le,sheen:X,sheenColorMap:De,sheenRoughnessMap:Te,specularMap:Je,specularColorMap:ke,specularIntensityMap:gt,transmission:be,transmissionMap:O,thicknessMap:ue,gradientMap:j,opaque:M.transparent===!1&&M.blending===Qi&&M.alphaToCoverage===!1,alphaMap:Q,alphaTest:me,alphaHash:de,combine:M.combine,mapUv:rt&&y(M.map.channel),aoMapUv:B&&y(M.aoMap.channel),lightMapUv:Jt&&y(M.lightMap.channel),bumpMapUv:Ze&&y(M.bumpMap.channel),normalMapUv:$e&&y(M.normalMap.channel),displacementMapUv:ve&&y(M.displacementMap.channel),emissiveMapUv:pt&&y(M.emissiveMap.channel),metalnessMapUv:Re&&y(M.metalnessMap.channel),roughnessMapUv:I&&y(M.roughnessMap.channel),anisotropyMapUv:ce&&y(M.anisotropyMap.channel),clearcoatMapUv:xe&&y(M.clearcoatMap.channel),clearcoatNormalMapUv:Qe&&y(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&y(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&y(M.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&y(M.iridescenceThicknessMap.channel),sheenColorMapUv:De&&y(M.sheenColorMap.channel),sheenRoughnessMapUv:Te&&y(M.sheenRoughnessMap.channel),specularMapUv:Je&&y(M.specularMap.channel),specularColorMapUv:ke&&y(M.specularColorMap.channel),specularIntensityMapUv:gt&&y(M.specularIntensityMap.channel),transmissionMapUv:O&&y(M.transmissionMap.channel),thicknessMapUv:ue&&y(M.thicknessMap.channel),alphaMapUv:Q&&y(M.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&($e||v),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!V.attributes.uv&&(rt||Q),fog:!!D,useFog:M.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Se,skinning:U.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:ge,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:bt,decodeVideoTexture:rt&&M.map.isVideoTexture===!0&&We.getTransfer(M.map.colorSpace)===ot,decodeVideoTextureEmissive:pt&&M.emissiveMap.isVideoTexture===!0&&We.getTransfer(M.emissiveMap.colorSpace)===ot,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===xt,flipSided:M.side===Ft,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:He&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&M.extensions.multiDraw===!0||we)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Wt.vertexUv1s=c.has(1),Wt.vertexUv2s=c.has(2),Wt.vertexUv3s=c.has(3),c.clear(),Wt}function p(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let L in M.defines)b.push(L),b.push(M.defines[L]);return M.isRawShaderMaterial===!1&&(_(b,M),T(b,M),b.push(s.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function _(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function T(M,b){l.disableAll(),b.supportsVertexTextures&&l.enable(0),b.instancing&&l.enable(1),b.instancingColor&&l.enable(2),b.instancingMorph&&l.enable(3),b.matcap&&l.enable(4),b.envMap&&l.enable(5),b.normalMapObjectSpace&&l.enable(6),b.normalMapTangentSpace&&l.enable(7),b.clearcoat&&l.enable(8),b.iridescence&&l.enable(9),b.alphaTest&&l.enable(10),b.vertexColors&&l.enable(11),b.vertexAlphas&&l.enable(12),b.vertexUv1s&&l.enable(13),b.vertexUv2s&&l.enable(14),b.vertexUv3s&&l.enable(15),b.vertexTangents&&l.enable(16),b.anisotropy&&l.enable(17),b.alphaHash&&l.enable(18),b.batching&&l.enable(19),b.dispersion&&l.enable(20),b.batchingColor&&l.enable(21),M.push(l.mask),l.disableAll(),b.fog&&l.enable(0),b.useFog&&l.enable(1),b.flatShading&&l.enable(2),b.logarithmicDepthBuffer&&l.enable(3),b.reverseDepthBuffer&&l.enable(4),b.skinning&&l.enable(5),b.morphTargets&&l.enable(6),b.morphNormals&&l.enable(7),b.morphColors&&l.enable(8),b.premultipliedAlpha&&l.enable(9),b.shadowMapEnabled&&l.enable(10),b.doubleSided&&l.enable(11),b.flipSided&&l.enable(12),b.useDepthPacking&&l.enable(13),b.dithering&&l.enable(14),b.transmission&&l.enable(15),b.sheen&&l.enable(16),b.opaque&&l.enable(17),b.pointsUvs&&l.enable(18),b.decodeVideoTexture&&l.enable(19),b.decodeVideoTextureEmissive&&l.enable(20),b.alphaToCoverage&&l.enable(21),M.push(l.mask)}function x(M){let b=g[M.type],L;if(b){let N=Kn[b];L=xi.clone(N.uniforms)}else L=M.uniforms;return L}function w(M,b){let L;for(let N=0,U=h.length;N<U;N++){let D=h[N];if(D.cacheKey===b){L=D,++L.usedTimes;break}}return L===void 0&&(L=new Ty(s,b,M,r),h.push(L)),L}function A(M){if(--M.usedTimes===0){let b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function S(M){a.remove(M)}function C(){a.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:w,releaseProgram:A,releaseShaderCache:S,programs:h,dispose:C}}function wy(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let l=s.get(o);return l===void 0&&(l={},s.set(o,l)),l}function n(o){s.delete(o)}function i(o,l,a){s.get(o)[l]=a}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Ay(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function df(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function ff(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,d,f,g,y,m){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:y,group:m},s[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=y,p.group=m),e++,p}function l(u,d,f,g,y,m){let p=o(u,d,f,g,y,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function a(u,d,f,g,y,m){let p=o(u,d,f,g,y,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||Ay),n.length>1&&n.sort(d||df),i.length>1&&i.sort(d||df)}function h(){for(let u=e,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:a,finish:h,sort:c}}function Ry(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new ff,s.set(n,[o])):i>=r.length?(o=new ff,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Cy(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new ne};break;case"SpotLight":t={position:new R,direction:new R,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":t={color:new ne,position:new R,halfWidth:new R,halfHeight:new R};break}return s[e.id]=t,t}}}function Iy(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Py=0;function Ly(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function By(s){let e=new Cy,t=Iy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);let i=new R,r=new Pe,o=new Pe;function l(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,y=0,m=0,p=0,_=0,T=0,x=0,w=0,A=0,S=0;c.sort(Ly);for(let M=0,b=c.length;M<b;M++){let L=c[M],N=L.color,U=L.intensity,D=L.distance,V=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=N.r*U,u+=N.g*U,d+=N.b*U;else if(L.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(L.sh.coefficients[H],U);S++}else if(L.isDirectionalLight){let H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let J=L.shadow,G=t.get(L);G.shadowIntensity=J.intensity,G.shadowBias=J.bias,G.shadowNormalBias=J.normalBias,G.shadowRadius=J.radius,G.shadowMapSize=J.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=V,n.directionalShadowMatrix[f]=L.shadow.matrix,_++}n.directional[f]=H,f++}else if(L.isSpotLight){let H=e.get(L);H.position.setFromMatrixPosition(L.matrixWorld),H.color.copy(N).multiplyScalar(U),H.distance=D,H.coneCos=Math.cos(L.angle),H.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),H.decay=L.decay,n.spot[y]=H;let J=L.shadow;if(L.map&&(n.spotLightMap[w]=L.map,w++,J.updateMatrices(L),L.castShadow&&A++),n.spotLightMatrix[y]=J.matrix,L.castShadow){let G=t.get(L);G.shadowIntensity=J.intensity,G.shadowBias=J.bias,G.shadowNormalBias=J.normalBias,G.shadowRadius=J.radius,G.shadowMapSize=J.mapSize,n.spotShadow[y]=G,n.spotShadowMap[y]=V,x++}y++}else if(L.isRectAreaLight){let H=e.get(L);H.color.copy(N).multiplyScalar(U),H.halfWidth.set(L.width*.5,0,0),H.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=H,m++}else if(L.isPointLight){let H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),H.distance=L.distance,H.decay=L.decay,L.castShadow){let J=L.shadow,G=t.get(L);G.shadowIntensity=J.intensity,G.shadowBias=J.bias,G.shadowNormalBias=J.normalBias,G.shadowRadius=J.radius,G.shadowMapSize=J.mapSize,G.shadowCameraNear=J.camera.near,G.shadowCameraFar=J.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=L.shadow.matrix,T++}n.point[g]=H,g++}else if(L.isHemisphereLight){let H=e.get(L);H.skyColor.copy(L.color).multiplyScalar(U),H.groundColor.copy(L.groundColor).multiplyScalar(U),n.hemi[p]=H,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=le.LTC_FLOAT_1,n.rectAreaLTC2=le.LTC_FLOAT_2):(n.rectAreaLTC1=le.LTC_HALF_1,n.rectAreaLTC2=le.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let C=n.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==y||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==_||C.numPointShadows!==T||C.numSpotShadows!==x||C.numSpotMaps!==w||C.numLightProbes!==S)&&(n.directional.length=f,n.spot.length=y,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=x+w-A,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=S,C.directionalLength=f,C.pointLength=g,C.spotLength=y,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=_,C.numPointShadows=T,C.numSpotShadows=x,C.numSpotMaps=w,C.numLightProbes=S,n.version=Py++)}function a(c,h){let u=0,d=0,f=0,g=0,y=0,m=h.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){let T=c[p];if(T.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(T.matrixWorld),i.setFromMatrixPosition(T.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),u++}else if(T.isSpotLight){let x=n.spot[f];x.position.setFromMatrixPosition(T.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(T.matrixWorld),i.setFromMatrixPosition(T.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),f++}else if(T.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(T.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(T.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(T.width*.5,0,0),x.halfHeight.set(0,T.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(T.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(T.matrixWorld),x.position.applyMatrix4(m),d++}else if(T.isHemisphereLight){let x=n.hemi[y];x.direction.setFromMatrixPosition(T.matrixWorld),x.direction.transformDirection(m),y++}}}return{setup:l,setupView:a,state:n}}function pf(s){let e=new By(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function l(){e.setup(t)}function a(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:l,setupLightsView:a,pushLight:r,pushShadow:o}}function Dy(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),l;return o===void 0?(l=new pf(s),e.set(i,[l])):r>=o.length?(l=new pf(s),o.push(l)):l=o[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ny=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Uy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Fy(s,e,t){let n=new er,i=new ae,r=new ae,o=new nt,l=new oa({depthPacking:Rd}),a=new aa,c={},h=t.maxTextureSize,u={[Cn]:Ft,[Ft]:Cn,[xt]:xt},d=new st({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:Ny,fragmentShader:Uy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new at;g.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new fe(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=to;let p=this.type;this.render=function(A,S,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let M=s.getRenderTarget(),b=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),N=s.state;N.setBlending(Dn),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let U=p!==Zn&&this.type===Zn,D=p===Zn&&this.type!==Zn;for(let V=0,H=A.length;V<H;V++){let J=A[V],G=J.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let K=G.getFrameExtents();if(i.multiply(K),r.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/K.x),i.x=r.x*K.x,G.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/K.y),i.y=r.y*K.y,G.mapSize.y=r.y)),G.map===null||U===!0||D===!0){let ee=this.type!==Zn?{minFilter:Ht,magFilter:Ht}:{};G.map!==null&&G.map.dispose(),G.map=new Yt(i.x,i.y,ee),G.map.texture.name=J.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();let se=G.getViewportCount();for(let ee=0;ee<se;ee++){let ge=G.getViewport(ee);o.set(r.x*ge.x,r.y*ge.y,r.x*ge.z,r.y*ge.w),N.viewport(o),G.updateMatrices(J,ee),n=G.getFrustum(),x(S,C,G.camera,J,this.type)}G.isPointLightShadow!==!0&&this.type===Zn&&_(G,C),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(M,b,L)};function _(A,S){let C=e.update(y);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Yt(i.x,i.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(S,null,C,d,y,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(S,null,C,f,y,null)}function T(A,S,C,M){let b=null,L=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)b=L;else if(b=C.isPointLight===!0?a:l,s.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let N=b.uuid,U=S.uuid,D=c[N];D===void 0&&(D={},c[N]=D);let V=D[U];V===void 0&&(V=b.clone(),D[U]=V,S.addEventListener("dispose",w)),b=V}if(b.visible=S.visible,b.wireframe=S.wireframe,M===Zn?b.side=S.shadowSide!==null?S.shadowSide:S.side:b.side=S.shadowSide!==null?S.shadowSide:u[S.side],b.alphaMap=S.alphaMap,b.alphaTest=S.alphaTest,b.map=S.map,b.clipShadows=S.clipShadows,b.clippingPlanes=S.clippingPlanes,b.clipIntersection=S.clipIntersection,b.displacementMap=S.displacementMap,b.displacementScale=S.displacementScale,b.displacementBias=S.displacementBias,b.wireframeLinewidth=S.wireframeLinewidth,b.linewidth=S.linewidth,C.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let N=s.properties.get(b);N.light=C}return b}function x(A,S,C,M,b){if(A.visible===!1)return;if(A.layers.test(S.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&b===Zn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,A.matrixWorld);let U=e.update(A),D=A.material;if(Array.isArray(D)){let V=U.groups;for(let H=0,J=V.length;H<J;H++){let G=V[H],K=D[G.materialIndex];if(K&&K.visible){let se=T(A,K,M,b);A.onBeforeShadow(s,A,S,C,U,se,G),s.renderBufferDirect(C,null,U,se,A,G),A.onAfterShadow(s,A,S,C,U,se,G)}}}else if(D.visible){let V=T(A,D,M,b);A.onBeforeShadow(s,A,S,C,U,V,null),s.renderBufferDirect(C,null,U,V,A,null),A.onAfterShadow(s,A,S,C,U,V,null)}}let N=A.children;for(let U=0,D=N.length;U<D;U++)x(N[U],S,C,M,b)}function w(A){A.target.removeEventListener("dispose",w);for(let C in c){let M=c[C],b=A.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var Oy={[ma]:ga,[va]:_a,[ya]:ba,[es]:xa,[ga]:ma,[_a]:va,[ba]:ya,[xa]:es};function Hy(s,e){function t(){let O=!1,ue=new nt,j=null,Q=new nt(0,0,0,0);return{setMask:function(me){j!==me&&!O&&(s.colorMask(me,me,me,me),j=me)},setLocked:function(me){O=me},setClear:function(me,de,He,bt,Wt){Wt===!0&&(me*=bt,de*=bt,He*=bt),ue.set(me,de,He,bt),Q.equals(ue)===!1&&(s.clearColor(me,de,He,bt),Q.copy(ue))},reset:function(){O=!1,j=null,Q.set(-1,0,0,0)}}}function n(){let O=!1,ue=!1,j=null,Q=null,me=null;return{setReversed:function(de){if(ue!==de){let He=e.get("EXT_clip_control");de?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),ue=de;let bt=me;me=null,this.setClear(bt)}},getReversed:function(){return ue},setTest:function(de){de?oe(s.DEPTH_TEST):Se(s.DEPTH_TEST)},setMask:function(de){j!==de&&!O&&(s.depthMask(de),j=de)},setFunc:function(de){if(ue&&(de=Oy[de]),Q!==de){switch(de){case ma:s.depthFunc(s.NEVER);break;case ga:s.depthFunc(s.ALWAYS);break;case va:s.depthFunc(s.LESS);break;case es:s.depthFunc(s.LEQUAL);break;case ya:s.depthFunc(s.EQUAL);break;case xa:s.depthFunc(s.GEQUAL);break;case _a:s.depthFunc(s.GREATER);break;case ba:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Q=de}},setLocked:function(de){O=de},setClear:function(de){me!==de&&(ue&&(de=1-de),s.clearDepth(de),me=de)},reset:function(){O=!1,j=null,Q=null,me=null,ue=!1}}}function i(){let O=!1,ue=null,j=null,Q=null,me=null,de=null,He=null,bt=null,Wt=null;return{setTest:function(ut){O||(ut?oe(s.STENCIL_TEST):Se(s.STENCIL_TEST))},setMask:function(ut){ue!==ut&&!O&&(s.stencilMask(ut),ue=ut)},setFunc:function(ut,Mn,Qn){(j!==ut||Q!==Mn||me!==Qn)&&(s.stencilFunc(ut,Mn,Qn),j=ut,Q=Mn,me=Qn)},setOp:function(ut,Mn,Qn){(de!==ut||He!==Mn||bt!==Qn)&&(s.stencilOp(ut,Mn,Qn),de=ut,He=Mn,bt=Qn)},setLocked:function(ut){O=ut},setClear:function(ut){Wt!==ut&&(s.clearStencil(ut),Wt=ut)},reset:function(){O=!1,ue=null,j=null,Q=null,me=null,de=null,He=null,bt=null,Wt=null}}}let r=new t,o=new n,l=new i,a=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,y=!1,m=null,p=null,_=null,T=null,x=null,w=null,A=null,S=new ne(0,0,0),C=0,M=!1,b=null,L=null,N=null,U=null,D=null,V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,J=0,G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(G)[1]),H=J>=1):G.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),H=J>=2);let K=null,se={},ee=s.getParameter(s.SCISSOR_BOX),ge=s.getParameter(s.VIEWPORT),_e=new nt().fromArray(ee),$=new nt().fromArray(ge);function te(O,ue,j,Q){let me=new Uint8Array(4),de=s.createTexture();s.bindTexture(O,de),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let He=0;He<j;He++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(ue,0,s.RGBA,1,1,Q,0,s.RGBA,s.UNSIGNED_BYTE,me):s.texImage2D(ue+He,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,me);return de}let pe={};pe[s.TEXTURE_2D]=te(s.TEXTURE_2D,s.TEXTURE_2D,1),pe[s.TEXTURE_CUBE_MAP]=te(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[s.TEXTURE_2D_ARRAY]=te(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),pe[s.TEXTURE_3D]=te(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),oe(s.DEPTH_TEST),o.setFunc(es),Ze(!1),$e(Pc),oe(s.CULL_FACE),B(Dn);function oe(O){h[O]!==!0&&(s.enable(O),h[O]=!0)}function Se(O){h[O]!==!1&&(s.disable(O),h[O]=!1)}function Oe(O,ue){return u[O]!==ue?(s.bindFramebuffer(O,ue),u[O]=ue,O===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ue),O===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ue),!0):!1}function we(O,ue){let j=f,Q=!1;if(O){j=d.get(ue),j===void 0&&(j=[],d.set(ue,j));let me=O.textures;if(j.length!==me.length||j[0]!==s.COLOR_ATTACHMENT0){for(let de=0,He=me.length;de<He;de++)j[de]=s.COLOR_ATTACHMENT0+de;j.length=me.length,Q=!0}}else j[0]!==s.BACK&&(j[0]=s.BACK,Q=!0);Q&&s.drawBuffers(j)}function rt(O){return g!==O?(s.useProgram(O),g=O,!0):!1}let Xe={[Ci]:s.FUNC_ADD,[od]:s.FUNC_SUBTRACT,[ad]:s.FUNC_REVERSE_SUBTRACT};Xe[ld]=s.MIN,Xe[cd]=s.MAX;let Y={[hd]:s.ZERO,[ud]:s.ONE,[dd]:s.SRC_COLOR,[$o]:s.SRC_ALPHA,[yd]:s.SRC_ALPHA_SATURATE,[gd]:s.DST_COLOR,[pd]:s.DST_ALPHA,[fd]:s.ONE_MINUS_SRC_COLOR,[Ko]:s.ONE_MINUS_SRC_ALPHA,[vd]:s.ONE_MINUS_DST_COLOR,[md]:s.ONE_MINUS_DST_ALPHA,[xd]:s.CONSTANT_COLOR,[_d]:s.ONE_MINUS_CONSTANT_COLOR,[bd]:s.CONSTANT_ALPHA,[Md]:s.ONE_MINUS_CONSTANT_ALPHA};function B(O,ue,j,Q,me,de,He,bt,Wt,ut){if(O===Dn){y===!0&&(Se(s.BLEND),y=!1);return}if(y===!1&&(oe(s.BLEND),y=!0),O!==rd){if(O!==m||ut!==M){if((p!==Ci||x!==Ci)&&(s.blendEquation(s.FUNC_ADD),p=Ci,x=Ci),ut)switch(O){case Qi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Lt:s.blendFunc(s.ONE,s.ONE);break;case Lc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Bc:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Qi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Lt:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Lc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Bc:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}_=null,T=null,w=null,A=null,S.set(0,0,0),C=0,m=O,M=ut}return}me=me||ue,de=de||j,He=He||Q,(ue!==p||me!==x)&&(s.blendEquationSeparate(Xe[ue],Xe[me]),p=ue,x=me),(j!==_||Q!==T||de!==w||He!==A)&&(s.blendFuncSeparate(Y[j],Y[Q],Y[de],Y[He]),_=j,T=Q,w=de,A=He),(bt.equals(S)===!1||Wt!==C)&&(s.blendColor(bt.r,bt.g,bt.b,Wt),S.copy(bt),C=Wt),m=O,M=!1}function Jt(O,ue){O.side===xt?Se(s.CULL_FACE):oe(s.CULL_FACE);let j=O.side===Ft;ue&&(j=!j),Ze(j),O.blending===Qi&&O.transparent===!1?B(Dn):B(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let Q=O.stencilWrite;l.setTest(Q),Q&&(l.setMask(O.stencilWriteMask),l.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),l.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),pt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?oe(s.SAMPLE_ALPHA_TO_COVERAGE):Se(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ze(O){b!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),b=O)}function $e(O){O!==nd?(oe(s.CULL_FACE),O!==L&&(O===Pc?s.cullFace(s.BACK):O===id?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Se(s.CULL_FACE),L=O}function ve(O){O!==N&&(H&&s.lineWidth(O),N=O)}function pt(O,ue,j){O?(oe(s.POLYGON_OFFSET_FILL),(U!==ue||D!==j)&&(s.polygonOffset(ue,j),U=ue,D=j)):Se(s.POLYGON_OFFSET_FILL)}function Re(O){O?oe(s.SCISSOR_TEST):Se(s.SCISSOR_TEST)}function I(O){O===void 0&&(O=s.TEXTURE0+V-1),K!==O&&(s.activeTexture(O),K=O)}function v(O,ue,j){j===void 0&&(K===null?j=s.TEXTURE0+V-1:j=K);let Q=se[j];Q===void 0&&(Q={type:void 0,texture:void 0},se[j]=Q),(Q.type!==O||Q.texture!==ue)&&(K!==j&&(s.activeTexture(j),K=j),s.bindTexture(O,ue||pe[O]),Q.type=O,Q.texture=ue)}function P(){let O=se[K];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function F(){try{s.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function W(){try{s.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function X(){try{s.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function be(){try{s.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ce(){try{s.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function xe(){try{s.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Qe(){try{s.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function re(){try{s.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Me(){try{s.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Le(){try{s.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function De(O){_e.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),_e.copy(O))}function Te(O){$.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),$.copy(O))}function Je(O,ue){let j=c.get(ue);j===void 0&&(j=new WeakMap,c.set(ue,j));let Q=j.get(O);Q===void 0&&(Q=s.getUniformBlockIndex(ue,O.name),j.set(O,Q))}function ke(O,ue){let Q=c.get(ue).get(O);a.get(ue)!==Q&&(s.uniformBlockBinding(ue,Q,O.__bindingPointIndex),a.set(ue,Q))}function gt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},K=null,se={},u={},d=new WeakMap,f=[],g=null,y=!1,m=null,p=null,_=null,T=null,x=null,w=null,A=null,S=new ne(0,0,0),C=0,M=!1,b=null,L=null,N=null,U=null,D=null,_e.set(0,0,s.canvas.width,s.canvas.height),$.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:oe,disable:Se,bindFramebuffer:Oe,drawBuffers:we,useProgram:rt,setBlending:B,setMaterial:Jt,setFlipSided:Ze,setCullFace:$e,setLineWidth:ve,setPolygonOffset:pt,setScissorTest:Re,activeTexture:I,bindTexture:v,unbindTexture:P,compressedTexImage2D:F,compressedTexImage3D:W,texImage2D:Me,texImage3D:Le,updateUBOMapping:Je,uniformBlockBinding:ke,texStorage2D:Qe,texStorage3D:re,texSubImage2D:X,texSubImage3D:be,compressedTexSubImage2D:ce,compressedTexSubImage3D:xe,scissor:De,viewport:Te,reset:gt}}function ky(s,e,t,n,i,r,o){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ae,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,v){return f?new OffscreenCanvas(I,v):Zs("canvas")}function y(I,v,P){let F=1,W=Re(I);if((W.width>P||W.height>P)&&(F=P/Math.max(W.width,W.height)),F<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let X=Math.floor(F*W.width),be=Math.floor(F*W.height);u===void 0&&(u=g(X,be));let ce=v?g(X,be):u;return ce.width=X,ce.height=be,ce.getContext("2d").drawImage(I,0,0,X,be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+W.width+"x"+W.height+") to ("+X+"x"+be+")."),ce}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+W.width+"x"+W.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){s.generateMipmap(I)}function _(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(I,v,P,F,W=!1){if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let X=v;if(v===s.RED&&(P===s.FLOAT&&(X=s.R32F),P===s.HALF_FLOAT&&(X=s.R16F),P===s.UNSIGNED_BYTE&&(X=s.R8)),v===s.RED_INTEGER&&(P===s.UNSIGNED_BYTE&&(X=s.R8UI),P===s.UNSIGNED_SHORT&&(X=s.R16UI),P===s.UNSIGNED_INT&&(X=s.R32UI),P===s.BYTE&&(X=s.R8I),P===s.SHORT&&(X=s.R16I),P===s.INT&&(X=s.R32I)),v===s.RG&&(P===s.FLOAT&&(X=s.RG32F),P===s.HALF_FLOAT&&(X=s.RG16F),P===s.UNSIGNED_BYTE&&(X=s.RG8)),v===s.RG_INTEGER&&(P===s.UNSIGNED_BYTE&&(X=s.RG8UI),P===s.UNSIGNED_SHORT&&(X=s.RG16UI),P===s.UNSIGNED_INT&&(X=s.RG32UI),P===s.BYTE&&(X=s.RG8I),P===s.SHORT&&(X=s.RG16I),P===s.INT&&(X=s.RG32I)),v===s.RGB_INTEGER&&(P===s.UNSIGNED_BYTE&&(X=s.RGB8UI),P===s.UNSIGNED_SHORT&&(X=s.RGB16UI),P===s.UNSIGNED_INT&&(X=s.RGB32UI),P===s.BYTE&&(X=s.RGB8I),P===s.SHORT&&(X=s.RGB16I),P===s.INT&&(X=s.RGB32I)),v===s.RGBA_INTEGER&&(P===s.UNSIGNED_BYTE&&(X=s.RGBA8UI),P===s.UNSIGNED_SHORT&&(X=s.RGBA16UI),P===s.UNSIGNED_INT&&(X=s.RGBA32UI),P===s.BYTE&&(X=s.RGBA8I),P===s.SHORT&&(X=s.RGBA16I),P===s.INT&&(X=s.RGBA32I)),v===s.RGB&&P===s.UNSIGNED_INT_5_9_9_9_REV&&(X=s.RGB9_E5),v===s.RGBA){let be=W?Dr:We.getTransfer(F);P===s.FLOAT&&(X=s.RGBA32F),P===s.HALF_FLOAT&&(X=s.RGBA16F),P===s.UNSIGNED_BYTE&&(X=be===ot?s.SRGB8_ALPHA8:s.RGBA8),P===s.UNSIGNED_SHORT_4_4_4_4&&(X=s.RGBA4),P===s.UNSIGNED_SHORT_5_5_5_1&&(X=s.RGB5_A1)}return(X===s.R16F||X===s.R32F||X===s.RG16F||X===s.RG32F||X===s.RGBA16F||X===s.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function x(I,v){let P;return I?v===null||v===Ui||v===or?P=s.DEPTH24_STENCIL8:v===Kt?P=s.DEPTH32F_STENCIL8:v===rr&&(P=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Ui||v===or?P=s.DEPTH_COMPONENT24:v===Kt?P=s.DEPTH_COMPONENT32F:v===rr&&(P=s.DEPTH_COMPONENT16),P}function w(I,v){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ht&&I.minFilter!==Tt?Math.log2(Math.max(v.width,v.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?v.mipmaps.length:1}function A(I){let v=I.target;v.removeEventListener("dispose",A),C(v),v.isVideoTexture&&h.delete(v)}function S(I){let v=I.target;v.removeEventListener("dispose",S),b(v)}function C(I){let v=n.get(I);if(v.__webglInit===void 0)return;let P=I.source,F=d.get(P);if(F){let W=F[v.__cacheKey];W.usedTimes--,W.usedTimes===0&&M(I),Object.keys(F).length===0&&d.delete(P)}n.remove(I)}function M(I){let v=n.get(I);s.deleteTexture(v.__webglTexture);let P=I.source,F=d.get(P);delete F[v.__cacheKey],o.memory.textures--}function b(I){let v=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let F=0;F<6;F++){if(Array.isArray(v.__webglFramebuffer[F]))for(let W=0;W<v.__webglFramebuffer[F].length;W++)s.deleteFramebuffer(v.__webglFramebuffer[F][W]);else s.deleteFramebuffer(v.__webglFramebuffer[F]);v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer[F])}else{if(Array.isArray(v.__webglFramebuffer))for(let F=0;F<v.__webglFramebuffer.length;F++)s.deleteFramebuffer(v.__webglFramebuffer[F]);else s.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&s.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let F=0;F<v.__webglColorRenderbuffer.length;F++)v.__webglColorRenderbuffer[F]&&s.deleteRenderbuffer(v.__webglColorRenderbuffer[F]);v.__webglDepthRenderbuffer&&s.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let P=I.textures;for(let F=0,W=P.length;F<W;F++){let X=n.get(P[F]);X.__webglTexture&&(s.deleteTexture(X.__webglTexture),o.memory.textures--),n.remove(P[F])}n.remove(I)}let L=0;function N(){L=0}function U(){let I=L;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),L+=1,I}function D(I){let v=[];return v.push(I.wrapS),v.push(I.wrapT),v.push(I.wrapR||0),v.push(I.magFilter),v.push(I.minFilter),v.push(I.anisotropy),v.push(I.internalFormat),v.push(I.format),v.push(I.type),v.push(I.generateMipmaps),v.push(I.premultiplyAlpha),v.push(I.flipY),v.push(I.unpackAlignment),v.push(I.colorSpace),v.join()}function V(I,v){let P=n.get(I);if(I.isVideoTexture&&ve(I),I.isRenderTargetTexture===!1&&I.version>0&&P.__version!==I.version){let F=I.image;if(F===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(F.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(P,I,v);return}}t.bindTexture(s.TEXTURE_2D,P.__webglTexture,s.TEXTURE0+v)}function H(I,v){let P=n.get(I);if(I.version>0&&P.__version!==I.version){$(P,I,v);return}t.bindTexture(s.TEXTURE_2D_ARRAY,P.__webglTexture,s.TEXTURE0+v)}function J(I,v){let P=n.get(I);if(I.version>0&&P.__version!==I.version){$(P,I,v);return}t.bindTexture(s.TEXTURE_3D,P.__webglTexture,s.TEXTURE0+v)}function G(I,v){let P=n.get(I);if(I.version>0&&P.__version!==I.version){te(P,I,v);return}t.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+v)}let K={[In]:s.REPEAT,[tn]:s.CLAMP_TO_EDGE,[qs]:s.MIRRORED_REPEAT},se={[Ht]:s.NEAREST,[Ia]:s.NEAREST_MIPMAP_NEAREST,[ms]:s.NEAREST_MIPMAP_LINEAR,[Tt]:s.LINEAR,[sr]:s.LINEAR_MIPMAP_NEAREST,[xn]:s.LINEAR_MIPMAP_LINEAR},ee={[Id]:s.NEVER,[Ud]:s.ALWAYS,[Pd]:s.LESS,[Yc]:s.LEQUAL,[Ld]:s.EQUAL,[Nd]:s.GEQUAL,[Bd]:s.GREATER,[Dd]:s.NOTEQUAL};function ge(I,v){if(v.type===Kt&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Tt||v.magFilter===sr||v.magFilter===ms||v.magFilter===xn||v.minFilter===Tt||v.minFilter===sr||v.minFilter===ms||v.minFilter===xn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,K[v.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,K[v.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,K[v.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,se[v.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,se[v.minFilter]),v.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,ee[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Ht||v.minFilter!==ms&&v.minFilter!==xn||v.type===Kt&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let P=e.get("EXT_texture_filter_anisotropic");s.texParameterf(I,P.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,i.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function _e(I,v){let P=!1;I.__webglInit===void 0&&(I.__webglInit=!0,v.addEventListener("dispose",A));let F=v.source,W=d.get(F);W===void 0&&(W={},d.set(F,W));let X=D(v);if(X!==I.__cacheKey){W[X]===void 0&&(W[X]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,P=!0),W[X].usedTimes++;let be=W[I.__cacheKey];be!==void 0&&(W[I.__cacheKey].usedTimes--,be.usedTimes===0&&M(v)),I.__cacheKey=X,I.__webglTexture=W[X].texture}return P}function $(I,v,P){let F=s.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(F=s.TEXTURE_2D_ARRAY),v.isData3DTexture&&(F=s.TEXTURE_3D);let W=_e(I,v),X=v.source;t.bindTexture(F,I.__webglTexture,s.TEXTURE0+P);let be=n.get(X);if(X.version!==be.__version||W===!0){t.activeTexture(s.TEXTURE0+P);let ce=We.getPrimaries(We.workingColorSpace),xe=v.colorSpace===Nn?null:We.getPrimaries(v.colorSpace),Qe=v.colorSpace===Nn||ce===xe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe);let re=y(v.image,!1,i.maxTextureSize);re=pt(v,re);let Me=r.convert(v.format,v.colorSpace),Le=r.convert(v.type),De=T(v.internalFormat,Me,Le,v.colorSpace,v.isVideoTexture);ge(F,v);let Te,Je=v.mipmaps,ke=v.isVideoTexture!==!0,gt=be.__version===void 0||W===!0,O=X.dataReady,ue=w(v,re);if(v.isDepthTexture)De=x(v.format===ar,v.type),gt&&(ke?t.texStorage2D(s.TEXTURE_2D,1,De,re.width,re.height):t.texImage2D(s.TEXTURE_2D,0,De,re.width,re.height,0,Me,Le,null));else if(v.isDataTexture)if(Je.length>0){ke&&gt&&t.texStorage2D(s.TEXTURE_2D,ue,De,Je[0].width,Je[0].height);for(let j=0,Q=Je.length;j<Q;j++)Te=Je[j],ke?O&&t.texSubImage2D(s.TEXTURE_2D,j,0,0,Te.width,Te.height,Me,Le,Te.data):t.texImage2D(s.TEXTURE_2D,j,De,Te.width,Te.height,0,Me,Le,Te.data);v.generateMipmaps=!1}else ke?(gt&&t.texStorage2D(s.TEXTURE_2D,ue,De,re.width,re.height),O&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,re.width,re.height,Me,Le,re.data)):t.texImage2D(s.TEXTURE_2D,0,De,re.width,re.height,0,Me,Le,re.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ke&&gt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ue,De,Je[0].width,Je[0].height,re.depth);for(let j=0,Q=Je.length;j<Q;j++)if(Te=Je[j],v.format!==pn)if(Me!==null)if(ke){if(O)if(v.layerUpdates.size>0){let me=nh(Te.width,Te.height,v.format,v.type);for(let de of v.layerUpdates){let He=Te.data.subarray(de*me/Te.data.BYTES_PER_ELEMENT,(de+1)*me/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,de,Te.width,Te.height,1,Me,He)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,Te.width,Te.height,re.depth,Me,Te.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,j,De,Te.width,Te.height,re.depth,0,Te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ke?O&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,Te.width,Te.height,re.depth,Me,Le,Te.data):t.texImage3D(s.TEXTURE_2D_ARRAY,j,De,Te.width,Te.height,re.depth,0,Me,Le,Te.data)}else{ke&&gt&&t.texStorage2D(s.TEXTURE_2D,ue,De,Je[0].width,Je[0].height);for(let j=0,Q=Je.length;j<Q;j++)Te=Je[j],v.format!==pn?Me!==null?ke?O&&t.compressedTexSubImage2D(s.TEXTURE_2D,j,0,0,Te.width,Te.height,Me,Te.data):t.compressedTexImage2D(s.TEXTURE_2D,j,De,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ke?O&&t.texSubImage2D(s.TEXTURE_2D,j,0,0,Te.width,Te.height,Me,Le,Te.data):t.texImage2D(s.TEXTURE_2D,j,De,Te.width,Te.height,0,Me,Le,Te.data)}else if(v.isDataArrayTexture)if(ke){if(gt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ue,De,re.width,re.height,re.depth),O)if(v.layerUpdates.size>0){let j=nh(re.width,re.height,v.format,v.type);for(let Q of v.layerUpdates){let me=re.data.subarray(Q*j/re.data.BYTES_PER_ELEMENT,(Q+1)*j/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Q,re.width,re.height,1,Me,Le,me)}v.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,Me,Le,re.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,De,re.width,re.height,re.depth,0,Me,Le,re.data);else if(v.isData3DTexture)ke?(gt&&t.texStorage3D(s.TEXTURE_3D,ue,De,re.width,re.height,re.depth),O&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,Me,Le,re.data)):t.texImage3D(s.TEXTURE_3D,0,De,re.width,re.height,re.depth,0,Me,Le,re.data);else if(v.isFramebufferTexture){if(gt)if(ke)t.texStorage2D(s.TEXTURE_2D,ue,De,re.width,re.height);else{let j=re.width,Q=re.height;for(let me=0;me<ue;me++)t.texImage2D(s.TEXTURE_2D,me,De,j,Q,0,Me,Le,null),j>>=1,Q>>=1}}else if(Je.length>0){if(ke&&gt){let j=Re(Je[0]);t.texStorage2D(s.TEXTURE_2D,ue,De,j.width,j.height)}for(let j=0,Q=Je.length;j<Q;j++)Te=Je[j],ke?O&&t.texSubImage2D(s.TEXTURE_2D,j,0,0,Me,Le,Te):t.texImage2D(s.TEXTURE_2D,j,De,Me,Le,Te);v.generateMipmaps=!1}else if(ke){if(gt){let j=Re(re);t.texStorage2D(s.TEXTURE_2D,ue,De,j.width,j.height)}O&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Me,Le,re)}else t.texImage2D(s.TEXTURE_2D,0,De,Me,Le,re);m(v)&&p(F),be.__version=X.version,v.onUpdate&&v.onUpdate(v)}I.__version=v.version}function te(I,v,P){if(v.image.length!==6)return;let F=_e(I,v),W=v.source;t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+P);let X=n.get(W);if(W.version!==X.__version||F===!0){t.activeTexture(s.TEXTURE0+P);let be=We.getPrimaries(We.workingColorSpace),ce=v.colorSpace===Nn?null:We.getPrimaries(v.colorSpace),xe=v.colorSpace===Nn||be===ce?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let Qe=v.isCompressedTexture||v.image[0].isCompressedTexture,re=v.image[0]&&v.image[0].isDataTexture,Me=[];for(let Q=0;Q<6;Q++)!Qe&&!re?Me[Q]=y(v.image[Q],!0,i.maxCubemapSize):Me[Q]=re?v.image[Q].image:v.image[Q],Me[Q]=pt(v,Me[Q]);let Le=Me[0],De=r.convert(v.format,v.colorSpace),Te=r.convert(v.type),Je=T(v.internalFormat,De,Te,v.colorSpace),ke=v.isVideoTexture!==!0,gt=X.__version===void 0||F===!0,O=W.dataReady,ue=w(v,Le);ge(s.TEXTURE_CUBE_MAP,v);let j;if(Qe){ke&&gt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ue,Je,Le.width,Le.height);for(let Q=0;Q<6;Q++){j=Me[Q].mipmaps;for(let me=0;me<j.length;me++){let de=j[me];v.format!==pn?De!==null?ke?O&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me,0,0,de.width,de.height,De,de.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me,Je,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me,0,0,de.width,de.height,De,Te,de.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me,Je,de.width,de.height,0,De,Te,de.data)}}}else{if(j=v.mipmaps,ke&&gt){j.length>0&&ue++;let Q=Re(Me[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ue,Je,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(re){ke?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Me[Q].width,Me[Q].height,De,Te,Me[Q].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Je,Me[Q].width,Me[Q].height,0,De,Te,Me[Q].data);for(let me=0;me<j.length;me++){let He=j[me].image[Q].image;ke?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me+1,0,0,He.width,He.height,De,Te,He.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me+1,Je,He.width,He.height,0,De,Te,He.data)}}else{ke?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,De,Te,Me[Q]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Je,De,Te,Me[Q]);for(let me=0;me<j.length;me++){let de=j[me];ke?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me+1,0,0,De,Te,de.image[Q]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me+1,Je,De,Te,de.image[Q])}}}m(v)&&p(s.TEXTURE_CUBE_MAP),X.__version=W.version,v.onUpdate&&v.onUpdate(v)}I.__version=v.version}function pe(I,v,P,F,W,X){let be=r.convert(P.format,P.colorSpace),ce=r.convert(P.type),xe=T(P.internalFormat,be,ce,P.colorSpace),Qe=n.get(v),re=n.get(P);if(re.__renderTarget=v,!Qe.__hasExternalTextures){let Me=Math.max(1,v.width>>X),Le=Math.max(1,v.height>>X);W===s.TEXTURE_3D||W===s.TEXTURE_2D_ARRAY?t.texImage3D(W,X,xe,Me,Le,v.depth,0,be,ce,null):t.texImage2D(W,X,xe,Me,Le,0,be,ce,null)}t.bindFramebuffer(s.FRAMEBUFFER,I),$e(v)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,F,W,re.__webglTexture,0,Ze(v)):(W===s.TEXTURE_2D||W>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&W<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,F,W,re.__webglTexture,X),t.bindFramebuffer(s.FRAMEBUFFER,null)}function oe(I,v,P){if(s.bindRenderbuffer(s.RENDERBUFFER,I),v.depthBuffer){let F=v.depthTexture,W=F&&F.isDepthTexture?F.type:null,X=x(v.stencilBuffer,W),be=v.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ce=Ze(v);$e(v)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ce,X,v.width,v.height):P?s.renderbufferStorageMultisample(s.RENDERBUFFER,ce,X,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,X,v.width,v.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,be,s.RENDERBUFFER,I)}else{let F=v.textures;for(let W=0;W<F.length;W++){let X=F[W],be=r.convert(X.format,X.colorSpace),ce=r.convert(X.type),xe=T(X.internalFormat,be,ce,X.colorSpace),Qe=Ze(v);P&&$e(v)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Qe,xe,v.width,v.height):$e(v)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Qe,xe,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,xe,v.width,v.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Se(I,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,I),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let F=n.get(v.depthTexture);F.__renderTarget=v,(!F.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),V(v.depthTexture,0);let W=F.__webglTexture,X=Ze(v);if(v.depthTexture.format===Ys)$e(v)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,W,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,W,0);else if(v.depthTexture.format===ar)$e(v)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,W,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,W,0);else throw new Error("Unknown depthTexture format")}function Oe(I){let v=n.get(I),P=I.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==I.depthTexture){let F=I.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),F){let W=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,F.removeEventListener("dispose",W)};F.addEventListener("dispose",W),v.__depthDisposeCallback=W}v.__boundDepthTexture=F}if(I.depthTexture&&!v.__autoAllocateDepthBuffer){if(P)throw new Error("target.depthTexture not supported in Cube render targets");Se(v.__webglFramebuffer,I)}else if(P){v.__webglDepthbuffer=[];for(let F=0;F<6;F++)if(t.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[F]),v.__webglDepthbuffer[F]===void 0)v.__webglDepthbuffer[F]=s.createRenderbuffer(),oe(v.__webglDepthbuffer[F],I,!1);else{let W=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,X=v.__webglDepthbuffer[F];s.bindRenderbuffer(s.RENDERBUFFER,X),s.framebufferRenderbuffer(s.FRAMEBUFFER,W,s.RENDERBUFFER,X)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=s.createRenderbuffer(),oe(v.__webglDepthbuffer,I,!1);else{let F=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,W=v.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,W),s.framebufferRenderbuffer(s.FRAMEBUFFER,F,s.RENDERBUFFER,W)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function we(I,v,P){let F=n.get(I);v!==void 0&&pe(F.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),P!==void 0&&Oe(I)}function rt(I){let v=I.texture,P=n.get(I),F=n.get(v);I.addEventListener("dispose",S);let W=I.textures,X=I.isWebGLCubeRenderTarget===!0,be=W.length>1;if(be||(F.__webglTexture===void 0&&(F.__webglTexture=s.createTexture()),F.__version=v.version,o.memory.textures++),X){P.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(v.mipmaps&&v.mipmaps.length>0){P.__webglFramebuffer[ce]=[];for(let xe=0;xe<v.mipmaps.length;xe++)P.__webglFramebuffer[ce][xe]=s.createFramebuffer()}else P.__webglFramebuffer[ce]=s.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){P.__webglFramebuffer=[];for(let ce=0;ce<v.mipmaps.length;ce++)P.__webglFramebuffer[ce]=s.createFramebuffer()}else P.__webglFramebuffer=s.createFramebuffer();if(be)for(let ce=0,xe=W.length;ce<xe;ce++){let Qe=n.get(W[ce]);Qe.__webglTexture===void 0&&(Qe.__webglTexture=s.createTexture(),o.memory.textures++)}if(I.samples>0&&$e(I)===!1){P.__webglMultisampledFramebuffer=s.createFramebuffer(),P.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let ce=0;ce<W.length;ce++){let xe=W[ce];P.__webglColorRenderbuffer[ce]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,P.__webglColorRenderbuffer[ce]);let Qe=r.convert(xe.format,xe.colorSpace),re=r.convert(xe.type),Me=T(xe.internalFormat,Qe,re,xe.colorSpace,I.isXRRenderTarget===!0),Le=Ze(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,Le,Me,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.RENDERBUFFER,P.__webglColorRenderbuffer[ce])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(P.__webglDepthRenderbuffer=s.createRenderbuffer(),oe(P.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(X){t.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture),ge(s.TEXTURE_CUBE_MAP,v);for(let ce=0;ce<6;ce++)if(v.mipmaps&&v.mipmaps.length>0)for(let xe=0;xe<v.mipmaps.length;xe++)pe(P.__webglFramebuffer[ce][xe],I,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,xe);else pe(P.__webglFramebuffer[ce],I,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);m(v)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(be){for(let ce=0,xe=W.length;ce<xe;ce++){let Qe=W[ce],re=n.get(Qe);t.bindTexture(s.TEXTURE_2D,re.__webglTexture),ge(s.TEXTURE_2D,Qe),pe(P.__webglFramebuffer,I,Qe,s.COLOR_ATTACHMENT0+ce,s.TEXTURE_2D,0),m(Qe)&&p(s.TEXTURE_2D)}t.unbindTexture()}else{let ce=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ce=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ce,F.__webglTexture),ge(ce,v),v.mipmaps&&v.mipmaps.length>0)for(let xe=0;xe<v.mipmaps.length;xe++)pe(P.__webglFramebuffer[xe],I,v,s.COLOR_ATTACHMENT0,ce,xe);else pe(P.__webglFramebuffer,I,v,s.COLOR_ATTACHMENT0,ce,0);m(v)&&p(ce),t.unbindTexture()}I.depthBuffer&&Oe(I)}function Xe(I){let v=I.textures;for(let P=0,F=v.length;P<F;P++){let W=v[P];if(m(W)){let X=_(I),be=n.get(W).__webglTexture;t.bindTexture(X,be),p(X),t.unbindTexture()}}}let Y=[],B=[];function Jt(I){if(I.samples>0){if($e(I)===!1){let v=I.textures,P=I.width,F=I.height,W=s.COLOR_BUFFER_BIT,X=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,be=n.get(I),ce=v.length>1;if(ce)for(let xe=0;xe<v.length;xe++)t.bindFramebuffer(s.FRAMEBUFFER,be.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,be.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let xe=0;xe<v.length;xe++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(W|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(W|=s.STENCIL_BUFFER_BIT)),ce){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,be.__webglColorRenderbuffer[xe]);let Qe=n.get(v[xe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Qe,0)}s.blitFramebuffer(0,0,P,F,0,0,P,F,W,s.NEAREST),a===!0&&(Y.length=0,B.length=0,Y.push(s.COLOR_ATTACHMENT0+xe),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Y.push(X),B.push(X),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,B)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Y))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ce)for(let xe=0;xe<v.length;xe++){t.bindFramebuffer(s.FRAMEBUFFER,be.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xe,s.RENDERBUFFER,be.__webglColorRenderbuffer[xe]);let Qe=n.get(v[xe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,be.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xe,s.TEXTURE_2D,Qe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&a){let v=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[v])}}}function Ze(I){return Math.min(i.maxSamples,I.samples)}function $e(I){let v=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function ve(I){let v=o.render.frame;h.get(I)!==v&&(h.set(I,v),I.update())}function pt(I,v){let P=I.colorSpace,F=I.format,W=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||P!==It&&P!==Nn&&(We.getTransfer(P)===ot?(F!==pn||W!==$n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",P)),v}function Re(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=N,this.setTexture2D=V,this.setTexture2DArray=H,this.setTexture3D=J,this.setTextureCube=G,this.rebindTextures=we,this.setupRenderTarget=rt,this.updateRenderTargetMipmap=Xe,this.updateMultisampleRenderTarget=Jt,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=$e}function zy(s,e){function t(n,i=Nn){let r,o=We.getTransfer(i);if(n===$n)return s.UNSIGNED_BYTE;if(n===La)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ba)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Oc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Uc)return s.BYTE;if(n===Fc)return s.SHORT;if(n===rr)return s.UNSIGNED_SHORT;if(n===Pa)return s.INT;if(n===Ui)return s.UNSIGNED_INT;if(n===Kt)return s.FLOAT;if(n===zt)return s.HALF_FLOAT;if(n===Hc)return s.ALPHA;if(n===kc)return s.RGB;if(n===pn)return s.RGBA;if(n===zc)return s.LUMINANCE;if(n===Vc)return s.LUMINANCE_ALPHA;if(n===Ys)return s.DEPTH_COMPONENT;if(n===ar)return s.DEPTH_STENCIL;if(n===Da)return s.RED;if(n===Na)return s.RED_INTEGER;if(n===Gc)return s.RG;if(n===Ua)return s.RG_INTEGER;if(n===Fa)return s.RGBA_INTEGER;if(n===io||n===so||n===ro||n===oo)if(o===ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===io)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===io)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===oo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Oa||n===Ha||n===ka||n===za)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Oa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ha)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ka)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===za)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Va||n===Ga||n===Wa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Va||n===Ga)return o===ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Xa||n===qa||n===Ya||n===Za||n===$a||n===Ka||n===ja||n===Ja||n===Qa||n===el||n===tl||n===nl||n===il||n===sl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Xa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===qa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ya)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Za)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$a)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ka)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ja)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ja)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Qa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===el)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===tl)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nl)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===il)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sl)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ao||n===rl||n===ol)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ao)return o===ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===rl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ol)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wc||n===al||n===ll||n===cl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ao)return r.COMPRESSED_RED_RGTC1_EXT;if(n===al)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ll)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===cl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===or?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var Vy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gy=`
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

}`,mh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new Et,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new st({vertexShader:Vy,fragmentShader:Gy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new fe(new kt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gh=class extends hi{constructor(e,t){super();let n=this,i=null,r=1,o=null,l="local-floor",a=1,c=null,h=null,u=null,d=null,f=null,g=null,y=new mh,m=t.getContextAttributes(),p=null,_=null,T=[],x=[],w=new ae,A=null,S=new Rt;S.viewport=new nt;let C=new Rt;C.viewport=new nt;let M=[S,C],b=new pa,L=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let te=T[$];return te===void 0&&(te=new js,T[$]=te),te.getTargetRaySpace()},this.getControllerGrip=function($){let te=T[$];return te===void 0&&(te=new js,T[$]=te),te.getGripSpace()},this.getHand=function($){let te=T[$];return te===void 0&&(te=new js,T[$]=te),te.getHandSpace()};function U($){let te=x.indexOf($.inputSource);if(te===-1)return;let pe=T[te];pe!==void 0&&(pe.update($.inputSource,$.frame,c||o),pe.dispatchEvent({type:$.type,data:$.inputSource}))}function D(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",D),i.removeEventListener("inputsourceschange",V);for(let $=0;$<T.length;$++){let te=x[$];te!==null&&(x[$]=null,T[$].disconnect(te))}L=null,N=null,y.reset(),e.setRenderTarget(p),f=null,d=null,u=null,i=null,_=null,_e.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){l=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",D),i.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(w),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,oe=null,Se=null;m.depth&&(Se=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=m.stencil?ar:Ys,oe=m.stencil?or:Ui);let Oe={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:r};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(Oe),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Yt(d.textureWidth,d.textureHeight,{format:pn,type:$n,depthTexture:new Gr(d.textureWidth,d.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let pe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,pe),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Yt(f.framebufferWidth,f.framebufferHeight,{format:pn,type:$n,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(a),c=null,o=await i.requestReferenceSpace(l),_e.setContext(i),_e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function V($){for(let te=0;te<$.removed.length;te++){let pe=$.removed[te],oe=x.indexOf(pe);oe>=0&&(x[oe]=null,T[oe].disconnect(pe))}for(let te=0;te<$.added.length;te++){let pe=$.added[te],oe=x.indexOf(pe);if(oe===-1){for(let Oe=0;Oe<T.length;Oe++)if(Oe>=x.length){x.push(pe),oe=Oe;break}else if(x[Oe]===null){x[Oe]=pe,oe=Oe;break}if(oe===-1)break}let Se=T[oe];Se&&Se.connect(pe)}}let H=new R,J=new R;function G($,te,pe){H.setFromMatrixPosition(te.matrixWorld),J.setFromMatrixPosition(pe.matrixWorld);let oe=H.distanceTo(J),Se=te.projectionMatrix.elements,Oe=pe.projectionMatrix.elements,we=Se[14]/(Se[10]-1),rt=Se[14]/(Se[10]+1),Xe=(Se[9]+1)/Se[5],Y=(Se[9]-1)/Se[5],B=(Se[8]-1)/Se[0],Jt=(Oe[8]+1)/Oe[0],Ze=we*B,$e=we*Jt,ve=oe/(-B+Jt),pt=ve*-B;if(te.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(pt),$.translateZ(ve),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Se[10]===-1)$.projectionMatrix.copy(te.projectionMatrix),$.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let Re=we+ve,I=rt+ve,v=Ze-pt,P=$e+(oe-pt),F=Xe*rt/I*Re,W=Y*rt/I*Re;$.projectionMatrix.makePerspective(v,P,F,W,Re,I),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function K($,te){te===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(te.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let te=$.near,pe=$.far;y.texture!==null&&(y.depthNear>0&&(te=y.depthNear),y.depthFar>0&&(pe=y.depthFar)),b.near=C.near=S.near=te,b.far=C.far=S.far=pe,(L!==b.near||N!==b.far)&&(i.updateRenderState({depthNear:b.near,depthFar:b.far}),L=b.near,N=b.far),S.layers.mask=$.layers.mask|2,C.layers.mask=$.layers.mask|4,b.layers.mask=S.layers.mask|C.layers.mask;let oe=$.parent,Se=b.cameras;K(b,oe);for(let Oe=0;Oe<Se.length;Oe++)K(Se[Oe],oe);Se.length===2?G(b,S,C):b.projectionMatrix.copy(S.projectionMatrix),se($,b,oe)};function se($,te,pe){pe===null?$.matrix.copy(te.matrixWorld):($.matrix.copy(pe.matrixWorld),$.matrix.invert(),$.matrix.multiply(te.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(te.projectionMatrix),$.projectionMatrixInverse.copy(te.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=is*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&f===null))return a},this.setFoveation=function($){a=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(b)};let ee=null;function ge($,te){if(h=te.getViewerPose(c||o),g=te,h!==null){let pe=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let oe=!1;pe.length!==b.cameras.length&&(b.cameras.length=0,oe=!0);for(let we=0;we<pe.length;we++){let rt=pe[we],Xe=null;if(f!==null)Xe=f.getViewport(rt);else{let B=u.getViewSubImage(d,rt);Xe=B.viewport,we===0&&(e.setRenderTargetTextures(_,B.colorTexture,B.depthStencilTexture),e.setRenderTarget(_))}let Y=M[we];Y===void 0&&(Y=new Rt,Y.layers.enable(we),Y.viewport=new nt,M[we]=Y),Y.matrix.fromArray(rt.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(rt.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),we===0&&(b.matrix.copy(Y.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),oe===!0&&b.cameras.push(Y)}let Se=i.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&u){let we=u.getDepthInformation(pe[0]);we&&we.isValid&&we.texture&&y.init(e,we,i.renderState)}}for(let pe=0;pe<T.length;pe++){let oe=x[pe],Se=T[pe];oe!==null&&Se!==void 0&&Se.update(oe,te,c||o)}ee&&ee($,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),g=null}let _e=new mf;_e.setAnimationLoop(ge),this.setAnimationLoop=function($){ee=$},this.dispose=function(){}}},ys=new Pt,Wy=new Pe;function Xy(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Jc(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,_,T,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&l(m,p)):p.isPointsMaterial?a(m,p,_,T):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ft&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ft&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=e.get(p),T=_.envMap,x=_.envMapRotation;T&&(m.envMap.value=T,ys.copy(x),ys.x*=-1,ys.y*=-1,ys.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),m.envMapRotation.value.setFromMatrix4(Wy.makeRotationFromEuler(ys)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function l(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function a(m,p,_,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=T*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ft&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function qy(s,e,t,n){let i={},r={},o=[],l=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function a(_,T){let x=T.program;n.uniformBlockBinding(_,x)}function c(_,T){let x=i[_.id];x===void 0&&(g(_),x=h(_),i[_.id]=x,_.addEventListener("dispose",m));let w=T.program;n.updateUBOMapping(_,w);let A=e.render.frame;r[_.id]!==A&&(d(_),r[_.id]=A)}function h(_){let T=u();_.__bindingPointIndex=T;let x=s.createBuffer(),w=_.__size,A=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,w,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,T,x),x}function u(){for(let _=0;_<l;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let T=i[_.id],x=_.uniforms,w=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,T);for(let A=0,S=x.length;A<S;A++){let C=Array.isArray(x[A])?x[A]:[x[A]];for(let M=0,b=C.length;M<b;M++){let L=C[M];if(f(L,A,M,w)===!0){let N=L.__offset,U=Array.isArray(L.value)?L.value:[L.value],D=0;for(let V=0;V<U.length;V++){let H=U[V],J=y(H);typeof H=="number"||typeof H=="boolean"?(L.__data[0]=H,s.bufferSubData(s.UNIFORM_BUFFER,N+D,L.__data)):H.isMatrix3?(L.__data[0]=H.elements[0],L.__data[1]=H.elements[1],L.__data[2]=H.elements[2],L.__data[3]=0,L.__data[4]=H.elements[3],L.__data[5]=H.elements[4],L.__data[6]=H.elements[5],L.__data[7]=0,L.__data[8]=H.elements[6],L.__data[9]=H.elements[7],L.__data[10]=H.elements[8],L.__data[11]=0):(H.toArray(L.__data,D),D+=J.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,N,L.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(_,T,x,w){let A=_.value,S=T+"_"+x;if(w[S]===void 0)return typeof A=="number"||typeof A=="boolean"?w[S]=A:w[S]=A.clone(),!0;{let C=w[S];if(typeof A=="number"||typeof A=="boolean"){if(C!==A)return w[S]=A,!0}else if(C.equals(A)===!1)return C.copy(A),!0}return!1}function g(_){let T=_.uniforms,x=0,w=16;for(let S=0,C=T.length;S<C;S++){let M=Array.isArray(T[S])?T[S]:[T[S]];for(let b=0,L=M.length;b<L;b++){let N=M[b],U=Array.isArray(N.value)?N.value:[N.value];for(let D=0,V=U.length;D<V;D++){let H=U[D],J=y(H),G=x%w,K=G%J.boundary,se=G+K;x+=K,se!==0&&w-se<J.storage&&(x+=w-se),N.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=x,x+=J.storage}}}let A=x%w;return A>0&&(x+=w-A),_.__size=x,_.__cache={},this}function y(_){let T={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(T.boundary=4,T.storage=4):_.isVector2?(T.boundary=8,T.storage=8):_.isVector3||_.isColor?(T.boundary=16,T.storage=12):_.isVector4?(T.boundary=16,T.storage=16):_.isMatrix3?(T.boundary=48,T.storage=48):_.isMatrix4?(T.boundary=64,T.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),T}function m(_){let T=_.target;T.removeEventListener("dispose",m);let x=o.indexOf(T.__bindingPointIndex);o.splice(x,1),s.deleteBuffer(i[T.id]),delete i[T.id],delete r[T.id]}function p(){for(let _ in i)s.deleteBuffer(i[_]);o=[],i={},r={}}return{bind:a,update:c,dispose:p}}var fl=class{constructor(e={}){let{canvas:t=Fd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),y=new Int32Array(4),m=null,p=null,_=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,w=!1;this._outputColorSpace=je;let A=0,S=0,C=null,M=-1,b=null,L=new nt,N=new nt,U=null,D=new ne(0),V=0,H=t.width,J=t.height,G=1,K=null,se=null,ee=new nt(0,0,H,J),ge=new nt(0,0,H,J),_e=!1,$=new er,te=!1,pe=!1,oe=new Pe,Se=new Pe,Oe=new R,we=new nt,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xe=!1;function Y(){return C===null?G:1}let B=n;function Jt(E,k){return t.getContext(E,k)}try{let E={alpha:!0,depth:i,stencil:r,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"175"}`),t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",me,!1),t.addEventListener("webglcontextcreationerror",de,!1),B===null){let k="webgl2";if(B=Jt(k,E),B===null)throw Jt(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Ze,$e,ve,pt,Re,I,v,P,F,W,X,be,ce,xe,Qe,re,Me,Le,De,Te,Je,ke,gt,O;function ue(){Ze=new hv(B),Ze.init(),ke=new zy(B,Ze),$e=new iv(B,Ze,e,ke),ve=new Hy(B,Ze),$e.reverseDepthBuffer&&d&&ve.buffers.depth.setReversed(!0),pt=new fv(B),Re=new wy,I=new ky(B,Ze,ve,Re,$e,ke,pt),v=new rv(x),P=new cv(x),F=new xm(B),gt=new tv(B,F),W=new uv(B,F,pt,gt),X=new mv(B,W,F,pt),De=new pv(B,$e,I),re=new sv(Re),be=new Sy(x,v,P,Ze,$e,gt,re),ce=new Xy(x,Re),xe=new Ry,Qe=new Dy(Ze),Le=new ev(x,v,P,ve,X,f,a),Me=new Fy(x,X,$e),O=new qy(B,pt,$e,ve),Te=new nv(B,Ze,pt),Je=new dv(B,Ze,pt),pt.programs=be.programs,x.capabilities=$e,x.extensions=Ze,x.properties=Re,x.renderLists=xe,x.shadowMap=Me,x.state=ve,x.info=pt}ue();let j=new gh(x,B);this.xr=j,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let E=Ze.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Ze.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(E){E!==void 0&&(G=E,this.setSize(H,J,!1))},this.getSize=function(E){return E.set(H,J)},this.setSize=function(E,k,q=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=E,J=k,t.width=Math.floor(E*G),t.height=Math.floor(k*G),q===!0&&(t.style.width=E+"px",t.style.height=k+"px"),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(H*G,J*G).floor()},this.setDrawingBufferSize=function(E,k,q){H=E,J=k,G=q,t.width=Math.floor(E*q),t.height=Math.floor(k*q),this.setViewport(0,0,E,k)},this.getCurrentViewport=function(E){return E.copy(L)},this.getViewport=function(E){return E.copy(ee)},this.setViewport=function(E,k,q,Z){E.isVector4?ee.set(E.x,E.y,E.z,E.w):ee.set(E,k,q,Z),ve.viewport(L.copy(ee).multiplyScalar(G).round())},this.getScissor=function(E){return E.copy(ge)},this.setScissor=function(E,k,q,Z){E.isVector4?ge.set(E.x,E.y,E.z,E.w):ge.set(E,k,q,Z),ve.scissor(N.copy(ge).multiplyScalar(G).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(E){ve.setScissorTest(_e=E)},this.setOpaqueSort=function(E){K=E},this.setTransparentSort=function(E){se=E},this.getClearColor=function(E){return E.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(E=!0,k=!0,q=!0){let Z=0;if(E){let z=!1;if(C!==null){let ie=C.texture.format;z=ie===Fa||ie===Ua||ie===Na}if(z){let ie=C.texture.type,he=ie===$n||ie===Ui||ie===rr||ie===or||ie===La||ie===Ba,ye=Le.getClearColor(),Ee=Le.getClearAlpha(),Ne=ye.r,Be=ye.g,Ce=ye.b;he?(g[0]=Ne,g[1]=Be,g[2]=Ce,g[3]=Ee,B.clearBufferuiv(B.COLOR,0,g)):(y[0]=Ne,y[1]=Be,y[2]=Ce,y[3]=Ee,B.clearBufferiv(B.COLOR,0,y))}else Z|=B.COLOR_BUFFER_BIT}k&&(Z|=B.DEPTH_BUFFER_BIT),q&&(Z|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",me,!1),t.removeEventListener("webglcontextcreationerror",de,!1),Le.dispose(),xe.dispose(),Qe.dispose(),Re.dispose(),v.dispose(),P.dispose(),X.dispose(),gt.dispose(),O.dispose(),be.dispose(),j.dispose(),j.removeEventListener("sessionstart",lu),j.removeEventListener("sessionend",cu),qi.stop()};function Q(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function me(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let E=pt.autoReset,k=Me.enabled,q=Me.autoUpdate,Z=Me.needsUpdate,z=Me.type;ue(),pt.autoReset=E,Me.enabled=k,Me.autoUpdate=q,Me.needsUpdate=Z,Me.type=z}function de(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function He(E){let k=E.target;k.removeEventListener("dispose",He),bt(k)}function bt(E){Wt(E),Re.remove(E)}function Wt(E){let k=Re.get(E).programs;k!==void 0&&(k.forEach(function(q){be.releaseProgram(q)}),E.isShaderMaterial&&be.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,q,Z,z,ie){k===null&&(k=rt);let he=z.isMesh&&z.matrixWorld.determinant()<0,ye=up(E,k,q,Z,z);ve.setMaterial(Z,he);let Ee=q.index,Ne=1;if(Z.wireframe===!0){if(Ee=W.getWireframeAttribute(q),Ee===void 0)return;Ne=2}let Be=q.drawRange,Ce=q.attributes.position,et=Be.start*Ne,lt=(Be.start+Be.count)*Ne;ie!==null&&(et=Math.max(et,ie.start*Ne),lt=Math.min(lt,(ie.start+ie.count)*Ne)),Ee!==null?(et=Math.max(et,0),lt=Math.min(lt,Ee.count)):Ce!=null&&(et=Math.max(et,0),lt=Math.min(lt,Ce.count));let wt=lt-et;if(wt<0||wt===1/0)return;gt.setup(z,Z,ye,q,Ee);let Mt,tt=Te;if(Ee!==null&&(Mt=F.get(Ee),tt=Je,tt.setIndex(Mt)),z.isMesh)Z.wireframe===!0?(ve.setLineWidth(Z.wireframeLinewidth*Y()),tt.setMode(B.LINES)):tt.setMode(B.TRIANGLES);else if(z.isLine){let Ie=Z.linewidth;Ie===void 0&&(Ie=1),ve.setLineWidth(Ie*Y()),z.isLineSegments?tt.setMode(B.LINES):z.isLineLoop?tt.setMode(B.LINE_LOOP):tt.setMode(B.LINE_STRIP)}else z.isPoints?tt.setMode(B.POINTS):z.isSprite&&tt.setMode(B.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)co("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),tt.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Ze.get("WEBGL_multi_draw"))tt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ie=z._multiDrawStarts,Ot=z._multiDrawCounts,ct=z._multiDrawCount,Tn=Ee?F.get(Ee).bytesPerElement:1,As=Re.get(Z).currentProgram.getUniforms();for(let un=0;un<ct;un++)As.setValue(B,"_gl_DrawID",un),tt.render(Ie[un]/Tn,Ot[un])}else if(z.isInstancedMesh)tt.renderInstances(et,wt,z.count);else if(q.isInstancedBufferGeometry){let Ie=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ot=Math.min(q.instanceCount,Ie);tt.renderInstances(et,wt,Ot)}else tt.render(et,wt)};function ut(E,k,q){E.transparent===!0&&E.side===xt&&E.forceSinglePass===!1?(E.side=Ft,E.needsUpdate=!0,xo(E,k,q),E.side=Cn,E.needsUpdate=!0,xo(E,k,q),E.side=xt):xo(E,k,q)}this.compile=function(E,k,q=null){q===null&&(q=E),p=Qe.get(q),p.init(k),T.push(p),q.traverseVisible(function(z){z.isLight&&z.layers.test(k.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),E!==q&&E.traverseVisible(function(z){z.isLight&&z.layers.test(k.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();let Z=new Set;return E.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ie=z.material;if(ie)if(Array.isArray(ie))for(let he=0;he<ie.length;he++){let ye=ie[he];ut(ye,q,z),Z.add(ye)}else ut(ie,q,z),Z.add(ie)}),p=T.pop(),Z},this.compileAsync=function(E,k,q=null){let Z=this.compile(E,k,q);return new Promise(z=>{function ie(){if(Z.forEach(function(he){Re.get(he).currentProgram.isReady()&&Z.delete(he)}),Z.size===0){z(E);return}setTimeout(ie,10)}Ze.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let Mn=null;function Qn(E){Mn&&Mn(E)}function lu(){qi.stop()}function cu(){qi.start()}let qi=new mf;qi.setAnimationLoop(Qn),typeof self<"u"&&qi.setContext(self),this.setAnimationLoop=function(E){Mn=E,j.setAnimationLoop(E),E===null?qi.stop():qi.start()},j.addEventListener("sessionstart",lu),j.addEventListener("sessionend",cu),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(k),k=j.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,k,C),p=Qe.get(E,T.length),p.init(k),T.push(p),Se.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),$.setFromProjectionMatrix(Se),pe=this.localClippingEnabled,te=re.init(this.clippingPlanes,pe),m=xe.get(E,_.length),m.init(),_.push(m),j.enabled===!0&&j.isPresenting===!0){let ie=x.xr.getDepthSensingMesh();ie!==null&&Vl(ie,k,-1/0,x.sortObjects)}Vl(E,k,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(K,se),Xe=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,Xe&&Le.addToRenderList(m,E),this.info.render.frame++,te===!0&&re.beginShadows();let q=p.state.shadowsArray;Me.render(q,E,k),te===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=m.opaque,z=m.transmissive;if(p.setupLights(),k.isArrayCamera){let ie=k.cameras;if(z.length>0)for(let he=0,ye=ie.length;he<ye;he++){let Ee=ie[he];uu(Z,z,E,Ee)}Xe&&Le.render(E);for(let he=0,ye=ie.length;he<ye;he++){let Ee=ie[he];hu(m,E,Ee,Ee.viewport)}}else z.length>0&&uu(Z,z,E,k),Xe&&Le.render(E),hu(m,E,k);C!==null&&S===0&&(I.updateMultisampleRenderTarget(C),I.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(x,E,k),gt.resetDefaultState(),M=-1,b=null,T.pop(),T.length>0?(p=T[T.length-1],te===!0&&re.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Vl(E,k,q,Z){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||$.intersectsSprite(E)){Z&&we.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Se);let he=X.update(E),ye=E.material;ye.visible&&m.push(E,he,ye,q,we.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||$.intersectsObject(E))){let he=X.update(E),ye=E.material;if(Z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),we.copy(E.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),we.copy(he.boundingSphere.center)),we.applyMatrix4(E.matrixWorld).applyMatrix4(Se)),Array.isArray(ye)){let Ee=he.groups;for(let Ne=0,Be=Ee.length;Ne<Be;Ne++){let Ce=Ee[Ne],et=ye[Ce.materialIndex];et&&et.visible&&m.push(E,he,et,q,we.z,Ce)}}else ye.visible&&m.push(E,he,ye,q,we.z,null)}}let ie=E.children;for(let he=0,ye=ie.length;he<ye;he++)Vl(ie[he],k,q,Z)}function hu(E,k,q,Z){let z=E.opaque,ie=E.transmissive,he=E.transparent;p.setupLightsView(q),te===!0&&re.setGlobalState(x.clippingPlanes,q),Z&&ve.viewport(L.copy(Z)),z.length>0&&yo(z,k,q),ie.length>0&&yo(ie,k,q),he.length>0&&yo(he,k,q),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function uu(E,k,q,Z){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Z.id]===void 0&&(p.state.transmissionRenderTarget[Z.id]=new Yt(1,1,{generateMipmaps:!0,type:Ze.has("EXT_color_buffer_half_float")||Ze.has("EXT_color_buffer_float")?zt:$n,minFilter:xn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:We.workingColorSpace}));let ie=p.state.transmissionRenderTarget[Z.id],he=Z.viewport||L;ie.setSize(he.z*x.transmissionResolutionScale,he.w*x.transmissionResolutionScale);let ye=x.getRenderTarget();x.setRenderTarget(ie),x.getClearColor(D),V=x.getClearAlpha(),V<1&&x.setClearColor(16777215,.5),x.clear(),Xe&&Le.render(q);let Ee=x.toneMapping;x.toneMapping=yi;let Ne=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),p.setupLightsView(Z),te===!0&&re.setGlobalState(x.clippingPlanes,Z),yo(E,q,Z),I.updateMultisampleRenderTarget(ie),I.updateRenderTargetMipmap(ie),Ze.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let Ce=0,et=k.length;Ce<et;Ce++){let lt=k[Ce],wt=lt.object,Mt=lt.geometry,tt=lt.material,Ie=lt.group;if(tt.side===xt&&wt.layers.test(Z.layers)){let Ot=tt.side;tt.side=Ft,tt.needsUpdate=!0,du(wt,q,Z,Mt,tt,Ie),tt.side=Ot,tt.needsUpdate=!0,Be=!0}}Be===!0&&(I.updateMultisampleRenderTarget(ie),I.updateRenderTargetMipmap(ie))}x.setRenderTarget(ye),x.setClearColor(D,V),Ne!==void 0&&(Z.viewport=Ne),x.toneMapping=Ee}function yo(E,k,q){let Z=k.isScene===!0?k.overrideMaterial:null;for(let z=0,ie=E.length;z<ie;z++){let he=E[z],ye=he.object,Ee=he.geometry,Ne=he.group,Be=he.material;Be.allowOverride===!0&&Z!==null&&(Be=Z),ye.layers.test(q.layers)&&du(ye,k,q,Ee,Be,Ne)}}function du(E,k,q,Z,z,ie){E.onBeforeRender(x,k,q,Z,z,ie),E.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),z.onBeforeRender(x,k,q,Z,E,ie),z.transparent===!0&&z.side===xt&&z.forceSinglePass===!1?(z.side=Ft,z.needsUpdate=!0,x.renderBufferDirect(q,k,Z,z,E,ie),z.side=Cn,z.needsUpdate=!0,x.renderBufferDirect(q,k,Z,z,E,ie),z.side=xt):x.renderBufferDirect(q,k,Z,z,E,ie),E.onAfterRender(x,k,q,Z,z,ie)}function xo(E,k,q){k.isScene!==!0&&(k=rt);let Z=Re.get(E),z=p.state.lights,ie=p.state.shadowsArray,he=z.state.version,ye=be.getParameters(E,z.state,ie,k,q),Ee=be.getProgramCacheKey(ye),Ne=Z.programs;Z.environment=E.isMeshStandardMaterial?k.environment:null,Z.fog=k.fog,Z.envMap=(E.isMeshStandardMaterial?P:v).get(E.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,Ne===void 0&&(E.addEventListener("dispose",He),Ne=new Map,Z.programs=Ne);let Be=Ne.get(Ee);if(Be!==void 0){if(Z.currentProgram===Be&&Z.lightsStateVersion===he)return pu(E,ye),Be}else ye.uniforms=be.getUniforms(E),E.onBeforeCompile(ye,x),Be=be.acquireProgram(ye,Ee),Ne.set(Ee,Be),Z.uniforms=ye.uniforms;let Ce=Z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ce.clippingPlanes=re.uniform),pu(E,ye),Z.needsLights=fp(E),Z.lightsStateVersion=he,Z.needsLights&&(Ce.ambientLightColor.value=z.state.ambient,Ce.lightProbe.value=z.state.probe,Ce.directionalLights.value=z.state.directional,Ce.directionalLightShadows.value=z.state.directionalShadow,Ce.spotLights.value=z.state.spot,Ce.spotLightShadows.value=z.state.spotShadow,Ce.rectAreaLights.value=z.state.rectArea,Ce.ltc_1.value=z.state.rectAreaLTC1,Ce.ltc_2.value=z.state.rectAreaLTC2,Ce.pointLights.value=z.state.point,Ce.pointLightShadows.value=z.state.pointShadow,Ce.hemisphereLights.value=z.state.hemi,Ce.directionalShadowMap.value=z.state.directionalShadowMap,Ce.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ce.spotShadowMap.value=z.state.spotShadowMap,Ce.spotLightMatrix.value=z.state.spotLightMatrix,Ce.spotLightMap.value=z.state.spotLightMap,Ce.pointShadowMap.value=z.state.pointShadowMap,Ce.pointShadowMatrix.value=z.state.pointShadowMatrix),Z.currentProgram=Be,Z.uniformsList=null,Be}function fu(E){if(E.uniformsList===null){let k=E.currentProgram.getUniforms();E.uniformsList=ur.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function pu(E,k){let q=Re.get(E);q.outputColorSpace=k.outputColorSpace,q.batching=k.batching,q.batchingColor=k.batchingColor,q.instancing=k.instancing,q.instancingColor=k.instancingColor,q.instancingMorph=k.instancingMorph,q.skinning=k.skinning,q.morphTargets=k.morphTargets,q.morphNormals=k.morphNormals,q.morphColors=k.morphColors,q.morphTargetsCount=k.morphTargetsCount,q.numClippingPlanes=k.numClippingPlanes,q.numIntersection=k.numClipIntersection,q.vertexAlphas=k.vertexAlphas,q.vertexTangents=k.vertexTangents,q.toneMapping=k.toneMapping}function up(E,k,q,Z,z){k.isScene!==!0&&(k=rt),I.resetTextureUnits();let ie=k.fog,he=Z.isMeshStandardMaterial?k.environment:null,ye=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:It,Ee=(Z.isMeshStandardMaterial?P:v).get(Z.envMap||he),Ne=Z.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Be=!!q.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ce=!!q.morphAttributes.position,et=!!q.morphAttributes.normal,lt=!!q.morphAttributes.color,wt=yi;Z.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(wt=x.toneMapping);let Mt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,tt=Mt!==void 0?Mt.length:0,Ie=Re.get(Z),Ot=p.state.lights;if(te===!0&&(pe===!0||E!==b)){let Qt=E===b&&Z.id===M;re.setState(Z,E,Qt)}let ct=!1;Z.version===Ie.__version?(Ie.needsLights&&Ie.lightsStateVersion!==Ot.state.version||Ie.outputColorSpace!==ye||z.isBatchedMesh&&Ie.batching===!1||!z.isBatchedMesh&&Ie.batching===!0||z.isBatchedMesh&&Ie.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ie.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ie.instancing===!1||!z.isInstancedMesh&&Ie.instancing===!0||z.isSkinnedMesh&&Ie.skinning===!1||!z.isSkinnedMesh&&Ie.skinning===!0||z.isInstancedMesh&&Ie.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ie.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ie.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ie.instancingMorph===!1&&z.morphTexture!==null||Ie.envMap!==Ee||Z.fog===!0&&Ie.fog!==ie||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==re.numPlanes||Ie.numIntersection!==re.numIntersection)||Ie.vertexAlphas!==Ne||Ie.vertexTangents!==Be||Ie.morphTargets!==Ce||Ie.morphNormals!==et||Ie.morphColors!==lt||Ie.toneMapping!==wt||Ie.morphTargetsCount!==tt)&&(ct=!0):(ct=!0,Ie.__version=Z.version);let Tn=Ie.currentProgram;ct===!0&&(Tn=xo(Z,k,z));let As=!1,un=!1,_r=!1,_t=Tn.getUniforms(),gn=Ie.uniforms;if(ve.useProgram(Tn.program)&&(As=!0,un=!0,_r=!0),Z.id!==M&&(M=Z.id,un=!0),As||b!==E){ve.buffers.depth.getReversed()?(oe.copy(E.projectionMatrix),Hd(oe),kd(oe),_t.setValue(B,"projectionMatrix",oe)):_t.setValue(B,"projectionMatrix",E.projectionMatrix),_t.setValue(B,"viewMatrix",E.matrixWorldInverse);let on=_t.map.cameraPosition;on!==void 0&&on.setValue(B,Oe.setFromMatrixPosition(E.matrixWorld)),$e.logarithmicDepthBuffer&&_t.setValue(B,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&_t.setValue(B,"isOrthographic",E.isOrthographicCamera===!0),b!==E&&(b=E,un=!0,_r=!0)}if(z.isSkinnedMesh){_t.setOptional(B,z,"bindMatrix"),_t.setOptional(B,z,"bindMatrixInverse");let Qt=z.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),_t.setValue(B,"boneTexture",Qt.boneTexture,I))}z.isBatchedMesh&&(_t.setOptional(B,z,"batchingTexture"),_t.setValue(B,"batchingTexture",z._matricesTexture,I),_t.setOptional(B,z,"batchingIdTexture"),_t.setValue(B,"batchingIdTexture",z._indirectTexture,I),_t.setOptional(B,z,"batchingColorTexture"),z._colorsTexture!==null&&_t.setValue(B,"batchingColorTexture",z._colorsTexture,I));let vn=q.morphAttributes;if((vn.position!==void 0||vn.normal!==void 0||vn.color!==void 0)&&De.update(z,q,Tn),(un||Ie.receiveShadow!==z.receiveShadow)&&(Ie.receiveShadow=z.receiveShadow,_t.setValue(B,"receiveShadow",z.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(gn.envMap.value=Ee,gn.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&k.environment!==null&&(gn.envMapIntensity.value=k.environmentIntensity),un&&(_t.setValue(B,"toneMappingExposure",x.toneMappingExposure),Ie.needsLights&&dp(gn,_r),ie&&Z.fog===!0&&ce.refreshFogUniforms(gn,ie),ce.refreshMaterialUniforms(gn,Z,G,J,p.state.transmissionRenderTarget[E.id]),ur.upload(B,fu(Ie),gn,I)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(ur.upload(B,fu(Ie),gn,I),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&_t.setValue(B,"center",z.center),_t.setValue(B,"modelViewMatrix",z.modelViewMatrix),_t.setValue(B,"normalMatrix",z.normalMatrix),_t.setValue(B,"modelMatrix",z.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let Qt=Z.uniformsGroups;for(let on=0,Gl=Qt.length;on<Gl;on++){let Yi=Qt[on];O.update(Yi,Tn),O.bind(Yi,Tn)}}return Tn}function dp(E,k){E.ambientLightColor.needsUpdate=k,E.lightProbe.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function fp(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,k,q){let Z=Re.get(E);Z.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Re.get(E.texture).__webglTexture=k,Re.get(E.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:q,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,k){let q=Re.get(E);q.__webglFramebuffer=k,q.__useDefaultFramebuffer=k===void 0};let pp=B.createFramebuffer();this.setRenderTarget=function(E,k=0,q=0){C=E,A=k,S=q;let Z=!0,z=null,ie=!1,he=!1;if(E){let Ee=Re.get(E);if(Ee.__useDefaultFramebuffer!==void 0)ve.bindFramebuffer(B.FRAMEBUFFER,null),Z=!1;else if(Ee.__webglFramebuffer===void 0)I.setupRenderTarget(E);else if(Ee.__hasExternalTextures)I.rebindTextures(E,Re.get(E.texture).__webglTexture,Re.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ce=E.depthTexture;if(Ee.__boundDepthTexture!==Ce){if(Ce!==null&&Re.has(Ce)&&(E.width!==Ce.image.width||E.height!==Ce.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(E)}}let Ne=E.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(he=!0);let Be=Re.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Be[k])?z=Be[k][q]:z=Be[k],ie=!0):E.samples>0&&I.useMultisampledRTT(E)===!1?z=Re.get(E).__webglMultisampledFramebuffer:Array.isArray(Be)?z=Be[q]:z=Be,L.copy(E.viewport),N.copy(E.scissor),U=E.scissorTest}else L.copy(ee).multiplyScalar(G).floor(),N.copy(ge).multiplyScalar(G).floor(),U=_e;if(q!==0&&(z=pp),ve.bindFramebuffer(B.FRAMEBUFFER,z)&&Z&&ve.drawBuffers(E,z),ve.viewport(L),ve.scissor(N),ve.setScissorTest(U),ie){let Ee=Re.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ee.__webglTexture,q)}else if(he){let Ee=Re.get(E.texture),Ne=k;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ee.__webglTexture,q,Ne)}else if(E!==null&&q!==0){let Ee=Re.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ee.__webglTexture,q)}M=-1},this.readRenderTargetPixels=function(E,k,q,Z,z,ie,he){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=Re.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&he!==void 0&&(ye=ye[he]),ye){ve.bindFramebuffer(B.FRAMEBUFFER,ye);try{let Ee=E.texture,Ne=Ee.format,Be=Ee.type;if(!$e.textureFormatReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$e.textureTypeReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-Z&&q>=0&&q<=E.height-z&&B.readPixels(k,q,Z,z,ke.convert(Ne),ke.convert(Be),ie)}finally{let Ee=C!==null?Re.get(C).__webglFramebuffer:null;ve.bindFramebuffer(B.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(E,k,q,Z,z,ie,he){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Re.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&he!==void 0&&(ye=ye[he]),ye)if(k>=0&&k<=E.width-Z&&q>=0&&q<=E.height-z){ve.bindFramebuffer(B.FRAMEBUFFER,ye);let Ee=E.texture,Ne=Ee.format,Be=Ee.type;if(!$e.textureFormatReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$e.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ce=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Ce),B.bufferData(B.PIXEL_PACK_BUFFER,ie.byteLength,B.STREAM_READ),B.readPixels(k,q,Z,z,ke.convert(Ne),ke.convert(Be),0);let et=C!==null?Re.get(C).__webglFramebuffer:null;ve.bindFramebuffer(B.FRAMEBUFFER,et);let lt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Od(B,lt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Ce),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ie),B.deleteBuffer(Ce),B.deleteSync(lt),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,k=null,q=0){let Z=Math.pow(2,-q),z=Math.floor(E.image.width*Z),ie=Math.floor(E.image.height*Z),he=k!==null?k.x:0,ye=k!==null?k.y:0;I.setTexture2D(E,0),B.copyTexSubImage2D(B.TEXTURE_2D,q,0,0,he,ye,z,ie),ve.unbindTexture()};let mp=B.createFramebuffer(),gp=B.createFramebuffer();this.copyTextureToTexture=function(E,k,q=null,Z=null,z=0,ie=null){ie===null&&(z!==0?(co("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ie=z,z=0):ie=0);let he,ye,Ee,Ne,Be,Ce,et,lt,wt,Mt=E.isCompressedTexture?E.mipmaps[ie]:E.image;if(q!==null)he=q.max.x-q.min.x,ye=q.max.y-q.min.y,Ee=q.isBox3?q.max.z-q.min.z:1,Ne=q.min.x,Be=q.min.y,Ce=q.isBox3?q.min.z:0;else{let vn=Math.pow(2,-z);he=Math.floor(Mt.width*vn),ye=Math.floor(Mt.height*vn),E.isDataArrayTexture?Ee=Mt.depth:E.isData3DTexture?Ee=Math.floor(Mt.depth*vn):Ee=1,Ne=0,Be=0,Ce=0}Z!==null?(et=Z.x,lt=Z.y,wt=Z.z):(et=0,lt=0,wt=0);let tt=ke.convert(k.format),Ie=ke.convert(k.type),Ot;k.isData3DTexture?(I.setTexture3D(k,0),Ot=B.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(I.setTexture2DArray(k,0),Ot=B.TEXTURE_2D_ARRAY):(I.setTexture2D(k,0),Ot=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,k.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,k.unpackAlignment);let ct=B.getParameter(B.UNPACK_ROW_LENGTH),Tn=B.getParameter(B.UNPACK_IMAGE_HEIGHT),As=B.getParameter(B.UNPACK_SKIP_PIXELS),un=B.getParameter(B.UNPACK_SKIP_ROWS),_r=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Mt.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Mt.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Ne),B.pixelStorei(B.UNPACK_SKIP_ROWS,Be),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ce);let _t=E.isDataArrayTexture||E.isData3DTexture,gn=k.isDataArrayTexture||k.isData3DTexture;if(E.isDepthTexture){let vn=Re.get(E),Qt=Re.get(k),on=Re.get(vn.__renderTarget),Gl=Re.get(Qt.__renderTarget);ve.bindFramebuffer(B.READ_FRAMEBUFFER,on.__webglFramebuffer),ve.bindFramebuffer(B.DRAW_FRAMEBUFFER,Gl.__webglFramebuffer);for(let Yi=0;Yi<Ee;Yi++)_t&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Re.get(E).__webglTexture,z,Ce+Yi),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Re.get(k).__webglTexture,ie,wt+Yi)),B.blitFramebuffer(Ne,Be,he,ye,et,lt,he,ye,B.DEPTH_BUFFER_BIT,B.NEAREST);ve.bindFramebuffer(B.READ_FRAMEBUFFER,null),ve.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(z!==0||E.isRenderTargetTexture||Re.has(E)){let vn=Re.get(E),Qt=Re.get(k);ve.bindFramebuffer(B.READ_FRAMEBUFFER,mp),ve.bindFramebuffer(B.DRAW_FRAMEBUFFER,gp);for(let on=0;on<Ee;on++)_t?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,vn.__webglTexture,z,Ce+on):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,vn.__webglTexture,z),gn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Qt.__webglTexture,ie,wt+on):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Qt.__webglTexture,ie),z!==0?B.blitFramebuffer(Ne,Be,he,ye,et,lt,he,ye,B.COLOR_BUFFER_BIT,B.NEAREST):gn?B.copyTexSubImage3D(Ot,ie,et,lt,wt+on,Ne,Be,he,ye):B.copyTexSubImage2D(Ot,ie,et,lt,Ne,Be,he,ye);ve.bindFramebuffer(B.READ_FRAMEBUFFER,null),ve.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else gn?E.isDataTexture||E.isData3DTexture?B.texSubImage3D(Ot,ie,et,lt,wt,he,ye,Ee,tt,Ie,Mt.data):k.isCompressedArrayTexture?B.compressedTexSubImage3D(Ot,ie,et,lt,wt,he,ye,Ee,tt,Mt.data):B.texSubImage3D(Ot,ie,et,lt,wt,he,ye,Ee,tt,Ie,Mt):E.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ie,et,lt,he,ye,tt,Ie,Mt.data):E.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ie,et,lt,Mt.width,Mt.height,tt,Mt.data):B.texSubImage2D(B.TEXTURE_2D,ie,et,lt,he,ye,tt,Ie,Mt);B.pixelStorei(B.UNPACK_ROW_LENGTH,ct),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Tn),B.pixelStorei(B.UNPACK_SKIP_PIXELS,As),B.pixelStorei(B.UNPACK_SKIP_ROWS,un),B.pixelStorei(B.UNPACK_SKIP_IMAGES,_r),ie===0&&k.generateMipmaps&&B.generateMipmap(Ot),ve.unbindTexture()},this.copyTextureToTexture3D=function(E,k,q=null,Z=null,z=0){return co('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,k,q,Z,z)},this.initRenderTarget=function(E){Re.get(E).__webglFramebuffer===void 0&&I.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?I.setTextureCube(E,0):E.isData3DTexture?I.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?I.setTexture2DArray(E,0):I.setTexture2D(E,0),ve.unbindTexture()},this.resetState=function(){A=0,S=0,C=null,ve.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=We._getDrawingBufferColorSpace(e),t.unpackColorSpace=We._getUnpackColorSpace()}};function _f(s,e=12e3){window.setInterval(s,e),window.addEventListener("pagehide",s)}function yh(s){let e=s??(typeof document<"u"?document.baseURI:"/");try{let n=new URL(e,"https://localhost/").pathname;return n.endsWith("/")?n:(n.split("/").pop()??"").includes(".")?n.replace(/[^/]*$/,"")||"/":`${n}/`}catch{return"/"}}function Yy(s,e){let t=o=>o.trim().replace(/^v/i,"").split("-")[0].split(".").map(l=>{let a=Number(l);return Number.isFinite(a)&&a>=0?a:0}),n=t(s),i=t(e),r=Math.max(n.length,i.length);for(let o=0;o<r;o++){let l=(n[o]??0)-(i[o]??0);if(l!==0)return l>0}return!1}async function bf(s,e,t,n={}){let i=n.fetchFn??fetch;try{let r=s.endsWith("/")?s:`${s}/`,o=await i(`${r}version.json?t=${Date.now()}`,{cache:"no-store"});if(!o.ok)return{status:"error"};let l=await o.json();return typeof l.version!="string"||!l.version.trim()?{status:"error"}:Yy(l.version,e)?{status:"update",version:l.version.trim()}:(t?.(),{status:"current"})}catch{return{status:"error"}}}async function xh(s,e={}){let t=e.fetchFn??fetch,n=e.navigateFn??(h=>location.replace(h)),i=e.pathname??(typeof location<"u"?location.pathname:"/"),r=yh(e.baseUri),o=encodeURIComponent(s),l=encodeURIComponent(s.split("-")[0]),a=e.timeoutMs??4e3,c;try{let h=Promise.allSettled([t(r,{cache:"reload"}),t(`${r}dist/bundle.js?v=${l}`,{cache:"reload"})]),u=await Promise.race([h.then(f=>({timedOut:!1,results:f})),new Promise(f=>{c=setTimeout(()=>f({timedOut:!0}),a)})]);return u.timedOut||!u.results.every(f=>f.status==="fulfilled"&&f.value.ok)?!1:(n(`${i}?v=${o}`),!0)}catch{return!1}finally{c!==void 0&&clearTimeout(c)}}async function _h(s,e={}){return xh(`${s}-${Date.now()}`,e)}function Mf(s={}){let e=s.bgmVolume??.5,t=s.sfxVolume??.8,n=s.muteStorageKey??"saplight_mute_v1",i=!1;try{i=window.localStorage.getItem(n)==="1"}catch{i=!1}let r=null,o=null,l=null,a=null,c=null,h=new Map,u=()=>{if(r)return r;let d=window.AudioContext||window.webkitAudioContext;return d?(r=new d,o=r.createGain(),o.gain.value=i?0:1,o.connect(r.destination),l=r.createGain(),l.gain.value=e,l.connect(o),a=r.createGain(),a.gain.value=t,a.connect(o),r):null};return{get context(){return r},get bgmGain(){return l},get sfxGain(){return a},async unlock(){let d=u();if(d&&d.state==="suspended")try{await d.resume()}catch(f){console.warn("[audio] Failed to resume AudioContext:",f)}},async load(d){let f=u();f&&await Promise.all(Object.entries(d).map(async([g,y])=>{try{let m=await fetch(y);if(!m.ok)throw new Error(`HTTP ${m.status}`);let p=await m.arrayBuffer(),_=await f.decodeAudioData(p);h.set(g,_)}catch(m){console.warn(`[audio] Failed to load "${g}" (${y}):`,m)}}))},playBgm(d,f={}){let g=u(),y=l,m=h.get(d);if(!g||!y||!m)return;if(c){try{c.stop()}catch{}c.disconnect(),c=null}let p=g.createBufferSource();p.buffer=m,p.loop=f.loop??!0;let _=g.createGain(),T=f.volume??1,x=(f.fadeMs??0)/1e3;x>0?(_.gain.setValueAtTime(1e-4,g.currentTime),_.gain.linearRampToValueAtTime(T,g.currentTime+x)):_.gain.value=T,p.connect(_),_.connect(y),p.start(0),c=p},isMuted(){return i},toggleMute(){i=!i;try{window.localStorage.setItem(n,i?"1":"0")}catch{}return r&&o&&o.gain.setTargetAtTime(i?0:1,r.currentTime,.04),i}}}var ml=class{manager;loaded=!1;bgmStarted=!1;proceduralStarted=!1;suspended=!1;lastRaspTime=0;lastStreamProximity=-1;ambientNodes=null;timers=new Set;schedulersActive=!1;constructor(){this.manager=Mf({bgmVolume:.5,sfxVolume:.78,muteStorageKey:"saplight_mute_v1"})}async initAndUnlock(){await this.manager.unlock(),this.loaded||(this.loaded=!0,await this.manager.load({ambience:"assets/audio/night_forest_ambience.mp3"})),this.bgmStarted||(this.bgmStarted=!0,this.manager.playBgm("ambience",{loop:!0,volume:.22,fadeMs:1600})),this.proceduralStarted||this.startProceduralSoundscape()}isMuted(){return this.manager.isMuted()}toggleMute(){return this.manager.toggleMute()}suspend(){this.suspended=!0,this.clearTimers();let e=this.manager.context;e&&e.state==="running"&&e.suspend()}resume(){this.suspended=!1;let e=this.manager.context;e&&e.state==="suspended"&&!this.manager.isMuted()&&e.resume(),this.proceduralStarted&&!this.schedulersActive&&this.startEventSchedulers()}setStreamProximity(e){let t=this.manager.context,n=this.ambientNodes?.streamGain;if(!t||!n)return;let i=Math.max(0,Math.min(1,e));if(Math.abs(i-this.lastStreamProximity)<.03)return;this.lastStreamProximity=i;let r=.045+i*.165;n.gain.setTargetAtTime(r,t.currentTime,.25)}scheduleTimer(e,t){if(this.suspended)return;let n=window.setTimeout(()=>{this.timers.delete(n),this.suspended||t()},e);this.timers.add(n)}clearTimers(){this.schedulersActive=!1;for(let e of this.timers)window.clearTimeout(e);this.timers.clear()}startProceduralSoundscape(){let e=this.manager.context,t=this.manager.bgmGain;if(!e||!t||this.proceduralStarted)return;this.proceduralStarted=!0;let n=e.currentTime,i=e.createGain();i.gain.setValueAtTime(1e-4,n),i.gain.linearRampToValueAtTime(.86,n+2.2),i.connect(t);let r=[],o=6,l=e.sampleRate,a=Math.floor(l*o),c=e.createBuffer(2,a,l);for(let ge=0;ge<2;ge++){let _e=c.getChannelData(ge),$=0,te=0,pe=0,oe=0,Se=0,Oe=0,we=0;for(let Xe=0;Xe<a;Xe++){let Y=Math.random()*2-1;$=.99886*$+Y*.0555179,te=.99332*te+Y*.0750759,pe=.969*pe+Y*.153852,oe=.8665*oe+Y*.3104856,Se=.55*Se+Y*.5329522,Oe=-.7616*Oe-Y*.016898;let B=($+te+pe+oe+Se+Oe+we+Y*.5362)*.05;we=Y*.115926,_e[Xe]=B}let rt=Math.floor(l*.12);for(let Xe=0;Xe<rt;Xe++){let Y=Xe/rt,B=a-rt+Xe;_e[Xe]=_e[Xe]*Y+_e[B]*(1-Y)}}let h=e.createBufferSource();h.buffer=c,h.loop=!0;let u=e.createBiquadFilter();u.type="bandpass",u.frequency.setValueAtTime(340,n),u.Q.setValueAtTime(.68,n);let d=e.createBiquadFilter();d.type="bandpass",d.frequency.setValueAtTime(1480,n),d.Q.setValueAtTime(.85,n);let f=e.createBiquadFilter();f.type="lowpass",f.frequency.setValueAtTime(3600,n);let g=e.createGain();g.gain.setValueAtTime(.38,n);let y=e.createGain();y.gain.setValueAtTime(.22,n);let m=e.createGain();m.gain.setValueAtTime(.2,n);let p=e.createStereoPanner();p.pan.setValueAtTime(0,n);let _=e.createOscillator();_.type="sine",_.frequency.setValueAtTime(.058,n);let T=e.createGain();T.gain.setValueAtTime(.085,n);let x=e.createOscillator();x.type="sine",x.frequency.setValueAtTime(.091,n);let w=e.createGain();w.gain.setValueAtTime(.05,n);let A=e.createOscillator();A.type="sine",A.frequency.setValueAtTime(.072,n);let S=e.createGain();S.gain.setValueAtTime(480,n);let C=e.createOscillator();C.type="sine",C.frequency.setValueAtTime(.043,n);let M=e.createGain();M.gain.setValueAtTime(.32,n),h.connect(u),h.connect(d),u.connect(g),d.connect(f),f.connect(y),g.connect(m),y.connect(m),m.connect(p),p.connect(i),_.connect(T),T.connect(m.gain),x.connect(w),w.connect(m.gain),A.connect(S),S.connect(d.frequency),C.connect(M),M.connect(p.pan);let b=e.createBufferSource();b.buffer=c,b.loop=!0;let L=e.createBiquadFilter();L.type="bandpass",L.frequency.setValueAtTime(760,n),L.Q.setValueAtTime(.95,n);let N=e.createOscillator();N.type="sine",N.frequency.setValueAtTime(.42,n);let U=e.createGain();U.gain.setValueAtTime(190,n),N.connect(U),U.connect(L.frequency);let D=e.createGain();D.gain.setValueAtTime(.06,n),b.connect(L),L.connect(D),D.connect(i);let V=e.createOscillator(),H=e.createOscillator();V.type="sine",H.type="sine",V.frequency.setValueAtTime(4320,n),H.frequency.setValueAtTime(4346,n);let J=e.createOscillator();J.type="sine",J.frequency.setValueAtTime(.16,n);let G=e.createGain();G.gain.setValueAtTime(.008,n);let K=e.createBiquadFilter();K.type="bandpass",K.frequency.setValueAtTime(4350,n),K.Q.setValueAtTime(3.2,n);let se=e.createGain();se.gain.setValueAtTime(.014,n),V.connect(K),H.connect(K),K.connect(se),J.connect(G),G.connect(se.gain),se.connect(i);let ee=[h,b,N,_,x,A,C,V,H,J];for(let ge of ee)ge.start(n),r.push(ge);this.ambientNodes={master:i,streamGain:D,sources:r,panner:p},this.startEventSchedulers()}startEventSchedulers(){if(this.schedulersActive)return;this.schedulersActive=!0;let e=()=>{this.canPlayAmbientEvent()&&this.playDistantCricketChirp(),this.scheduleTimer(2100+Math.random()*3600,e)};this.scheduleTimer(900+Math.random()*1400,e);let t=()=>{this.canPlayAmbientEvent()&&(Math.random()<.62?this.playScopsOwlCall():this.playNightjarCall()),this.scheduleTimer(8500+Math.random()*9500,t)};this.scheduleTimer(3200+Math.random()*2400,t);let n=()=>{this.canPlayAmbientEvent()&&this.playDistantFrogCroak(),this.scheduleTimer(6200+Math.random()*8800,n)};this.scheduleTimer(5200+Math.random()*2600,n)}canPlayAmbientEvent(){let e=this.manager.context;return!!(e&&this.ambientNodes&&e.state==="running"&&!this.manager.isMuted()&&!this.suspended)}playDistantCricketChirp(){let e=this.manager.context,t=this.ambientNodes?.master;if(!e||!t)return;let n=e.currentTime,i=4050+Math.random()*1050,r=3+Math.floor(Math.random()*3),o=.085+Math.random()*.03,l=.014+Math.random()*.014,a=e.createStereoPanner();a.pan.setValueAtTime((Math.random()*2-1)*.78,n);let c=e.createBiquadFilter();c.type="bandpass",c.frequency.setValueAtTime(i,n),c.Q.setValueAtTime(4,n),c.connect(a),a.connect(t);for(let h=0;h<r;h++){let u=n+h*o,d=e.createOscillator();d.type="sine",d.frequency.setValueAtTime(i,u),d.frequency.exponentialRampToValueAtTime(i*1.018,u+.045);let f=e.createGain();f.gain.setValueAtTime(1e-4,u),f.gain.linearRampToValueAtTime(l,u+.012),f.gain.exponentialRampToValueAtTime(1e-4,u+.062),d.connect(f),f.connect(c),d.start(u),d.stop(u+.068)}}playScopsOwlCall(){let e=this.manager.context,t=this.ambientNodes?.master;if(!e||!t)return;let n=e.currentTime,i=560+Math.random()*85,r=e.createStereoPanner();r.pan.setValueAtTime((Math.random()*2-1)*.72,n);let o=e.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(1050,n),o.connect(r),r.connect(t);let l=(a,c,h,u)=>{let d=e.createOscillator();d.type="sine",d.frequency.setValueAtTime(c*.96,a),d.frequency.exponentialRampToValueAtTime(c*1.04,a+h*.35),d.frequency.exponentialRampToValueAtTime(c*.92,a+h);let f=e.createGain();f.gain.setValueAtTime(1e-4,a),f.gain.linearRampToValueAtTime(u,a+h*.25),f.gain.exponentialRampToValueAtTime(1e-4,a+h),d.connect(f),f.connect(o),d.start(a),d.stop(a+h+.04)};l(n,i,.34,.044),l(n+.36,i,.34,.013),l(n+.62,i*.88,.48,.04)}playNightjarCall(){let e=this.manager.context,t=this.ambientNodes?.master;if(!e||!t)return;let n=e.currentTime,i=e.createStereoPanner();i.pan.setValueAtTime((Math.random()*2-1)*.78,n);let r=e.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(2400,n),r.connect(i),i.connect(t);let o=2+(Math.random()<.45?1:0),l=1480+Math.random()*260;for(let a=0;a<o;a++){let c=n+a*.42,h=e.createOscillator();h.type="sine",h.frequency.setValueAtTime(l,c),h.frequency.exponentialRampToValueAtTime(l*1.18,c+.09),h.frequency.exponentialRampToValueAtTime(l*.86,c+.22);let u=e.createGain();u.gain.setValueAtTime(1e-4,c),u.gain.linearRampToValueAtTime(.02,c+.04),u.gain.exponentialRampToValueAtTime(1e-4,c+.24),h.connect(u),u.connect(r),h.start(c),h.stop(c+.26)}}playDistantFrogCroak(){let e=this.manager.context,t=this.ambientNodes?.master;if(!e||!t)return;let n=e.currentTime,i=e.createStereoPanner();if(i.pan.setValueAtTime((Math.random()*2-1)*.82,n),i.connect(t),Math.random()<.58){let r=e.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(720+Math.random()*180,n),r.Q.setValueAtTime(3.2,n),r.connect(i);let o=2+(Math.random()<.35?1:0),l=210+Math.random()*55;for(let a=0;a<o;a++){let c=n+a*.24,h=e.createOscillator();h.type="sawtooth",h.frequency.setValueAtTime(l,c),h.frequency.exponentialRampToValueAtTime(l*1.24,c+.07),h.frequency.exponentialRampToValueAtTime(l*.92,c+.14);let u=e.createGain();u.gain.setValueAtTime(1e-4,c),u.gain.linearRampToValueAtTime(.03,c+.025),u.gain.exponentialRampToValueAtTime(1e-4,c+.15),h.connect(u),u.connect(r),h.start(c),h.stop(c+.16)}}else{let r=1620+Math.random()*260,o=e.createOscillator();o.type="sine",o.frequency.setValueAtTime(r,n),o.frequency.exponentialRampToValueAtTime(r*1.16,n+.055);let l=e.createGain();l.gain.setValueAtTime(1e-4,n),l.gain.linearRampToValueAtTime(.018,n+.014),l.gain.exponentialRampToValueAtTime(1e-4,n+.11),o.connect(l),l.connect(i),o.start(n),o.stop(n+.12)}}playFootstep(e){let t=this.manager.context,n=this.manager.sfxGain;if(!t||!n||this.manager.isMuted())return;let i=t.currentTime;if(e==="wood"){let r=t.createOscillator();r.type="triangle";let o=115+Math.random()*26;r.frequency.setValueAtTime(o*1.25,i),r.frequency.exponentialRampToValueAtTime(o*.65,i+.085);let l=t.createGain();l.gain.setValueAtTime(.001,i),l.gain.linearRampToValueAtTime(.22,i+.008),l.gain.exponentialRampToValueAtTime(.001,i+.11);let a=t.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(420,i),r.connect(a),a.connect(l),l.connect(n),r.start(i),r.stop(i+.12)}else{let o=Math.floor(t.sampleRate*.095),l=t.createBuffer(1,o,t.sampleRate),a=l.getChannelData(0);for(let d=0;d<o;d++){let f=d/o,g=Math.sin(f*Math.PI)*Math.exp(-f*2.2);a[d]=(Math.random()*2-1)*g}let c=t.createBufferSource();c.buffer=l;let h=t.createBiquadFilter();h.type="bandpass",h.frequency.setValueAtTime(880+Math.random()*280,i),h.Q.setValueAtTime(1.1,i);let u=t.createGain();u.gain.setValueAtTime(.14,i),u.gain.exponentialRampToValueAtTime(.001,i+.095),c.connect(h),h.connect(u),u.connect(n),c.start(i)}}playFlashlightClick(){let e=this.manager.context,t=this.manager.sfxGain;if(!e||!t||this.manager.isMuted())return;let n=e.currentTime,i=Math.floor(e.sampleRate*.035),r=e.createBuffer(1,i,e.sampleRate),o=r.getChannelData(0);for(let d=0;d<i;d++)o[d]=(Math.random()*2-1)*Math.exp(-d/(e.sampleRate*.0045));let l=e.createBufferSource();l.buffer=r;let a=e.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(2400,n),a.Q.setValueAtTime(2.4,n);let c=e.createGain();c.gain.setValueAtTime(.42,n),c.gain.exponentialRampToValueAtTime(.001,n+.032),l.connect(a),a.connect(c),c.connect(t),l.start(n);let h=e.createOscillator();h.type="triangle",h.frequency.setValueAtTime(1650,n),h.frequency.exponentialRampToValueAtTime(420,n+.022);let u=e.createGain();u.gain.setValueAtTime(.16,n),u.gain.exponentialRampToValueAtTime(.001,n+.024),h.connect(u),u.connect(t),h.start(n),h.stop(n+.026)}playAlertRasp(){let e=this.manager.context,t=this.manager.sfxGain;if(!e||!t||this.manager.isMuted())return;let n=e.currentTime;if(n-this.lastRaspTime<1.1)return;this.lastRaspTime=n;let i=.24,r=Math.floor(e.sampleRate*i),o=e.createBuffer(1,r,e.sampleRate),l=o.getChannelData(0);for(let u=0;u<r;u++){let d=u/e.sampleRate,f=.55+.45*Math.sin(d*Math.PI*2*42),g=Math.sin(d/i*Math.PI)*f;l[u]=(Math.random()*2-1)*g}let a=e.createBufferSource();a.buffer=o;let c=e.createBiquadFilter();c.type="bandpass",c.frequency.setValueAtTime(3400,n),c.frequency.exponentialRampToValueAtTime(1850,n+i),c.Q.setValueAtTime(3.8,n);let h=e.createGain();h.gain.setValueAtTime(.28,n),h.gain.exponentialRampToValueAtTime(.001,n+i),a.connect(c),c.connect(h),h.connect(t),a.start(n)}playWingBuzz(){let e=this.manager.context,t=this.manager.sfxGain;if(!e||!t||this.manager.isMuted())return;let n=e.currentTime,i=1.65,r=e.createOscillator(),o=e.createOscillator();r.type="sawtooth",o.type="triangle",r.frequency.setValueAtTime(92,n),r.frequency.exponentialRampToValueAtTime(132,n+.42),r.frequency.exponentialRampToValueAtTime(74,n+i),o.frequency.setValueAtTime(184,n),o.frequency.exponentialRampToValueAtTime(246,n+.42),o.frequency.exponentialRampToValueAtTime(140,n+i);let l=e.createOscillator();l.frequency.setValueAtTime(36,n);let a=e.createGain();a.gain.setValueAtTime(.22,n);let c=e.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(480,n),c.frequency.exponentialRampToValueAtTime(210,n+i);let h=e.createGain();h.gain.setValueAtTime(.001,n),h.gain.linearRampToValueAtTime(.46,n+.08),h.gain.setValueAtTime(.38,n+.65),h.gain.exponentialRampToValueAtTime(.001,n+i),l.connect(a),a.connect(h.gain),r.connect(c),o.connect(c),c.connect(h),h.connect(t),r.start(n),o.start(n),l.start(n),r.stop(n+i+.05),o.stop(n+i+.05),l.stop(n+i+.05)}playCaptureChime(){let e=this.manager.context,t=this.manager.sfxGain;if(!e||!t||this.manager.isMuted())return;let n=e.currentTime;[392,493.88,587.33,783.99].forEach((r,o)=>{let l=n+o*.14,a=e.createOscillator();a.type="sine",a.frequency.setValueAtTime(r,l);let c=e.createOscillator();c.type="triangle",c.frequency.setValueAtTime(r*2,l);let h=e.createGain();h.gain.setValueAtTime(.001,l),h.gain.linearRampToValueAtTime(.16,l+.06),h.gain.exponentialRampToValueAtTime(8e-4,l+1.45);let u=e.createGain();u.gain.setValueAtTime(.001,l),u.gain.linearRampToValueAtTime(.035,l+.05),u.gain.exponentialRampToValueAtTime(5e-4,l+.8),a.connect(h),c.connect(u),u.connect(h),h.connect(t),a.start(l),c.start(l),a.stop(l+1.5),c.stop(l+.9)})}playCameraShutter(){let e=this.manager.context,t=this.manager.sfxGain;if(!e||!t||this.manager.isMuted())return;let n=e.currentTime;[0,.055].forEach((i,r)=>{let o=n+i,l=Math.floor(e.sampleRate*.024),a=e.createBuffer(1,l,e.sampleRate),c=a.getChannelData(0);for(let f=0;f<l;f++)c[f]=(Math.random()*2-1)*Math.exp(-f/(e.sampleRate*.004));let h=e.createBufferSource();h.buffer=a;let u=e.createBiquadFilter();u.type="highpass",u.frequency.setValueAtTime(r===0?1800:1200,o);let d=e.createGain();d.gain.setValueAtTime(.32,o),d.gain.exponentialRampToValueAtTime(.001,o+.024),h.connect(u),u.connect(d),d.connect(t),h.start(o)})}playFireflyShimmer(){let e=this.manager.context,t=this.manager.sfxGain;if(!e||!t||this.manager.isMuted())return;let n=e.currentTime,i=e.createOscillator();i.type="sine",i.frequency.setValueAtTime(1046.5,n),i.frequency.exponentialRampToValueAtTime(1318.5,n+.18);let r=e.createGain();r.gain.setValueAtTime(.001,n),r.gain.linearRampToValueAtTime(.08,n+.03),r.gain.exponentialRampToValueAtTime(5e-4,n+.55),i.connect(r),r.connect(t),i.start(n),i.stop(n+.58)}};var St=["ash","oak","log","hollow","lamp"],ht=["broken_horn","amber_rhino","moss_stag","lantern_rhino","crimson_edge","iron_jaw","old_king"],Fi=["banana","pineapple","rice_wine"],Tf=["capture","house","release"];var Nt={ash:{id:"ash",nameZh:"\u5149\u81D8\u6A39",tag:"sap"},oak:{id:"oak",nameZh:"\u8001\u9752\u525B\u6ADF",tag:"bark"},log:{id:"log",nameZh:"\u82D4\u861A\u5012\u6728",tag:"moss"},hollow:{id:"hollow",nameZh:"\u6EAA\u908A\u6A39\u6D1E",tag:"hollow"},lamp:{id:"lamp",nameZh:"\u6797\u9053\u8001\u6A1F\u30FB\u8DEF\u71C8",tag:"lamp"}},rn={broken_horn:{id:"broken_horn",nameZh:"\u65B7\u89D2",nameEn:"Broken-Horn",scientificName:"\u53F0\u7063\u7368\u89D2\u4ED9 \xB7 Allomyrina dichotoma",rarity:"common",baseSizeMm:64,modelPath:"assets/models/beetle_broken_horn.glb",scale:.34,tintHex:16777215,emissiveHex:0,emissiveIntensity:0,preferredHabitats:["sap","bark"],preferredBait:"banana",lightSensitivity:.42,skittishness:.92,aggression:.78,defaultTree:"ash",defaultNote:"\u6DF1\u6817\u8272\u6CB9\u4EAE\u9798\u7FC5\uFF0CY \u5B57\u7284\u89D2\u53F3\u5C16\u660E\u986F\u65B7\u88C2\u3002\u5C0D\u5F37\u767D\u5149\u5341\u5206\u654F\u611F\u3002"},amber_rhino:{id:"amber_rhino",nameZh:"\u7425\u73C0\u80CC",nameEn:"Amber-Back",scientificName:"\u53F0\u7063\u7368\u89D2\u4ED9 \xB7 Allomyrina dichotoma",rarity:"common",baseSizeMm:58,modelPath:"assets/models/rhino_intact.glb",scale:.31,tintHex:16042134,emissiveHex:2494980,emissiveIntensity:.08,preferredHabitats:["sap","hollow"],preferredBait:"banana",lightSensitivity:.34,skittishness:.76,aggression:.52,defaultTree:"hollow",defaultNote:"\u80CC\u7532\u5728\u624B\u96FB\u7B52\u9918\u5149\u4E0B\u5448\u73FE\u6EAB\u6F64\u7425\u73C0\u7D05\u8910\u8272\uFF0C\u500B\u6027\u6C89\u7A69\uFF0C\u5E38\u5B88\u5728\u6F6E\u6FD5\u6A39\u6D1E\u65C1\u3002"},moss_stag:{id:"moss_stag",nameZh:"\u82D4\u5F71",nameEn:"Moss-Shadow",scientificName:"\u53F0\u7063\u5E73\u982D\u5927\u936C \xB7 Dorcus rectus",rarity:"common",baseSizeMm:46,modelPath:"assets/models/stag_intact.glb",scale:.28,tintHex:11978424,emissiveHex:398348,emissiveIntensity:.06,preferredHabitats:["moss","hollow"],preferredBait:"pineapple",lightSensitivity:.38,skittishness:.88,aggression:.48,defaultTree:"log",defaultNote:"\u504F\u611B\u8986\u6EFF\u9752\u82D4\u7684\u8150\u673D\u5012\u6728\u8207\u6FD5\u6DBC\u6A39\u6839\uFF0C\u9047\u5149\u6703\u6084\u6084\u5F80\u80CC\u9670\u9762\u79FB\u52D5\u3002"},lantern_rhino:{id:"lantern_rhino",nameZh:"\u71C8\u4E0B\u5BA2",nameEn:"Lantern-Guest",scientificName:"\u53F0\u7063\u7368\u89D2\u4ED9 \xB7 Allomyrina dichotoma",rarity:"common",baseSizeMm:61,modelPath:"assets/models/rhino_intact.glb",scale:.32,tintHex:14205618,emissiveHex:1050628,emissiveIntensity:.04,preferredHabitats:["lamp","sap"],preferredBait:"banana",lightSensitivity:.26,skittishness:.68,aggression:.62,defaultTree:"lamp",defaultNote:"\u7FD2\u6163\u6797\u9053\u6C34\u9280\u71C8\u6696\u5149\u7684\u5E38\u5BA2\uFF0C\u8F03\u4E0D\u6613\u53D7\u624B\u96FB\u7B52\u9A5A\u52D5\uFF0C\u662F\u65B0\u624B\u89C0\u5BDF\u7684\u597D\u5925\u4F34\u3002"},crimson_edge:{id:"crimson_edge",nameZh:"\u7D05\u7DE3",nameEn:"Crimson-Edge",scientificName:"\u53F0\u7063\u6241\u936C\u5F62\u87F2 \xB7 Dorcus titanus",rarity:"notable",baseSizeMm:68,modelPath:"assets/models/beetle_crimson_edge.glb",scale:.32,tintHex:16777215,emissiveHex:2753544,emissiveIntensity:.1,preferredHabitats:["bark","sap"],preferredBait:"pineapple",lightSensitivity:.36,skittishness:1.18,aggression:.84,defaultTree:"oak",defaultNote:"\u6F06\u9ED1\u4FEE\u9577\u7532\u6BBC\u6CBF\u9798\u7FC5\u908A\u7DE3\u6CDB\u8457\u6697\u7D05\u7D0B\u7406\uFF0C\u92F8\u9F52\u5927\u984E\u8B66\u89BA\u6027\u6975\u9AD8\u3002"},iron_jaw:{id:"iron_jaw",nameZh:"\u9435\u984E",nameEn:"Iron-Jaw",scientificName:"\u53F0\u7063\u5927\u936C\u5F62\u87F2 \xB7 Dorcus grandis",rarity:"notable",baseSizeMm:71,modelPath:"assets/models/stag_intact.glb",scale:.33,tintHex:11187396,emissiveHex:659482,emissiveIntensity:.06,preferredHabitats:["hollow","bark"],preferredBait:"pineapple",lightSensitivity:.44,skittishness:1.08,aggression:.88,defaultTree:null,defaultNote:"\u9727\u85CD\u91D1\u5C6C\u5149\u6FA4\u7684\u539A\u5BE6\u5927\u984E\uFF0C\u7368\u5360\u6C23\u5473\u6FC3\u90C1\u7684\u8001\u6A39\u6D1E\uFF0C\u767C\u9175\u9CF3\u68A8\u6700\u80FD\u5F15\u7260\u73FE\u8EAB\u3002"},old_king:{id:"old_king",nameZh:"\u8001\u5C71\u738B",nameEn:"Old Mountain King",scientificName:"\u53F0\u7063\u9577\u89D2\u7368\u89D2\u4ED9 \xB7 Allomyrina dichotoma (\u5DE8\u578B\u500B\u9AD4)",rarity:"apex",baseSizeMm:82,modelPath:"assets/models/rhino_intact.glb",scale:.38,tintHex:15120498,emissiveHex:3808262,emissiveIntensity:.12,preferredHabitats:["sap","bark","lamp"],preferredBait:"rice_wine",lightSensitivity:.48,skittishness:1.28,aggression:.96,defaultTree:null,defaultNote:"\u9752\u6ADF\u93AE\u53E3\u8033\u76F8\u50B3\u7684\u6797\u9593\u9738\u4E3B\uFF0C\u5DE8\u89D2\u633A\u62D4\u5982\u677E\u679D\u3002\u552F\u6709\u963F\u73E0\u59E8\u79D8\u91C0\u7C73\u9152\u871C\u80FD\u5438\u5F15\u7260\u4E0B\u5C71\u3002"}},Zy={banana:1.4,pineapple:2.3,rice_wine:3.4},$y=["\u9798\u7FC5\u5DE6\u5074\u7D30\u9577\u820A\u522E\u75D5","\u524D\u80F8\u80CC\u677F\u5FAE\u6DFA\u78D5\u75D5","\u4E2D\u8DB3\u8DD7\u7BC0\u7565\u986F\u78E8\u640D","\u89D2\u57FA\u6B98\u7559\u6A39\u76AE\u640F\u9B25\u5370"],Ky=14400*1e3,bh=18,gl=3,jy=/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/;function Mh(s){return typeof s=="string"&&jy.test(s)?s:null}function vl(s){return typeof s=="string"&&St.includes(s)}function Jy(s){return typeof s=="string"&&ht.includes(s)}function Qy(s){let e=rn[s];return{id:s,nameZh:e.nameZh,nameEn:e.nameEn,scientificName:e.scientificName,rarity:e.rarity,sizeMm:e.baseSizeMm,location:"wild",treeId:e.defaultTree,previousTreeId:null,wariness:0,affinity:10,vitality:100,fledCount:0,captured:!1,capturedNight:null,releasedCount:0,housedAtNight:null,lastFedNight:null,bondNight:null,bondActions:[],everSpotted:!1,spottedThisNight:!1,observedSubmitted:!1,photoSubmitted:!1,captureSubmitted:!1,scars:s==="broken_horn"?["\u53F3\u982D\u89D2\u5C16\u7AEF\u659C\u65B7"]:[],snapshotDataUrl:null,lastNote:e.defaultNote}}function ex(s=Date.now()){let e={};for(let t of ht)e[t]=Qy(t);return{schemaVersion:3,nightCount:1,moonPhaseIndex:0,lastPlayedAt:s,chewMarks:{ash:!1,oak:!1,log:!1,hollow:!1,lamp:!1},clawScars:{ash:0,oak:0,log:0,hollow:0,lamp:0},baits:{},terrarium:{capacity:gl,slots:[]},economy:{stipend:30,totalEarned:30,submissionsCount:0,claimedClawScarCount:0,baitInventory:{banana:1,pineapple:0,rice_wine:0}},ecologyLog:[{night:1,text:"\u590F\u591C\u5FAE\u6DBC\uFF0C\u5C71\u5F91\u5169\u5074\u7684\u5149\u81D8\u6A39\u8207\u8001\u9752\u525B\u6ADF\u6EF2\u51FA\u6DE1\u751C\u6A39\u6DB2\uFF0C\u6797\u9593\u5E38\u5BA2\u5DF2\u9678\u7E8C\u7526\u9192\u3002"}],beetles:e}}function yl(s,e=Date.now()){let t=ex(e);if(!s||typeof s!="object")return t;let n=s,i=n.chewMarks&&typeof n.chewMarks=="object"?n.chewMarks:{},r={...t.chewMarks};for(let w of St)r[w]=!!i[w];let o=n.clawScars&&typeof n.clawScars=="object"?n.clawScars:{},l={...t.clawScars};for(let w of St){let A=o[w];l[w]=typeof A=="number"&&Number.isFinite(A)?Math.max(0,Math.floor(A)):0}let a={};if(n.baits&&typeof n.baits=="object"){let w=n.baits;for(let A of St){let S=w[A];S&&typeof S=="object"&&typeof S.baitId=="string"&&Fi.includes(S.baitId)&&typeof S.nightsLeft=="number"&&Number.isFinite(S.nightsLeft)&&S.nightsLeft>=1&&(a[A]={baitId:S.baitId,nightsLeft:Math.floor(S.nightsLeft)})}}let c=typeof n.nightCount=="number"&&Number.isFinite(n.nightCount)&&n.nightCount>=1?Math.floor(n.nightCount):1,h=w=>typeof w=="number"&&Number.isFinite(w)&&w>=1&&Math.floor(w)<=c?Math.floor(w):null,u=n.beetles&&typeof n.beetles=="object"?n.beetles:{},d={};for(let w of ht){let A=t.beetles[w],S=u[w];if(!S||typeof S!="object"){d[w]=A;continue}let C=S.location==="terrarium"?"terrarium":"wild",M=C==="terrarium"||S.treeId===null?null:vl(S.treeId)?S.treeId:A.treeId,b=Array.isArray(S.scars)?S.scars.filter(D=>typeof D=="string").slice(0,6):A.scars,L=Mh(S.snapshotDataUrl),N=!!S.captured,U=!!S.observedSubmitted;d[w]={...A,treeId:M,previousTreeId:vl(S.previousTreeId)?S.previousTreeId:null,location:C,wariness:tx(S.wariness,0),affinity:Ef(S.affinity,0,100,A.affinity),vitality:Ef(S.vitality,0,100,100),fledCount:bi(S.fledCount,0),captured:N,capturedNight:h(S.capturedNight),releasedCount:bi(S.releasedCount,0),housedAtNight:h(S.housedAtNight),lastFedNight:h(S.lastFedNight),bondNight:h(S.bondNight),bondActions:Array.isArray(S.bondActions)?Tf.filter(D=>S.bondActions.includes(D)):[],everSpotted:!!(S.everSpotted||S.spottedThisNight||N||U||L),spottedThisNight:!1,observedSubmitted:U,photoSubmitted:!!S.photoSubmitted,captureSubmitted:!!S.captureSubmitted,scars:b,snapshotDataUrl:L,lastNote:typeof S.lastNote=="string"&&S.lastNote.trim()?S.lastNote:A.lastNote}}let f=n.terrarium&&typeof n.terrarium=="object"?n.terrarium:{},g=[];if(Array.isArray(f.slots))for(let w of f.slots)Jy(w)&&!g.includes(w)&&g.length<gl&&d[w].location==="terrarium"&&g.push(w);for(let w of ht)d[w].location==="terrarium"&&!g.includes(w)&&(g.length<gl?g.push(w):(d[w].location="wild",d[w].treeId=null));let y=new Set;for(let w of ht){let A=d[w];if(A.location==="wild"&&A.treeId){if(y.has(A.treeId)){let S=St.find(C=>!y.has(C))??null;A.treeId=S}A.treeId&&y.add(A.treeId)}}let m=Object.values(l).reduce((w,A)=>w+A,0),p=n.economy&&typeof n.economy=="object"?n.economy:{},_=p.baitInventory&&typeof p.baitInventory=="object"?p.baitInventory:{},T={stipend:bi(p.stipend,t.economy.stipend),totalEarned:bi(p.totalEarned,t.economy.totalEarned),submissionsCount:bi(p.submissionsCount,0),claimedClawScarCount:Math.min(m,bi(p.claimedClawScarCount,0)),baitInventory:{banana:bi(_.banana,t.economy.baitInventory.banana),pineapple:bi(_.pineapple,0),rice_wine:bi(_.rice_wine,0)}},x=Array.isArray(n.ecologyLog)?n.ecologyLog.filter(w=>!!(w&&typeof w=="object"&&typeof w.night=="number"&&typeof w.text=="string")).slice(-bh):t.ecologyLog;return{schemaVersion:3,nightCount:c,moonPhaseIndex:typeof n.moonPhaseIndex=="number"&&Number.isFinite(n.moonPhaseIndex)?Math.max(0,Math.floor(n.moonPhaseIndex)):0,lastPlayedAt:typeof n.lastPlayedAt=="number"&&Number.isFinite(n.lastPlayedAt)?n.lastPlayedAt:e,chewMarks:r,clawScars:l,baits:a,terrarium:{capacity:gl,slots:g},economy:T,ecologyLog:x,beetles:d}}function tx(s,e){return typeof s=="number"&&Number.isFinite(s)?Math.max(0,Math.min(1,s)):e}function Ef(s,e,t,n){return typeof s=="number"&&Number.isFinite(s)?Math.max(e,Math.min(t,s)):n}function bi(s,e){return typeof s=="number"&&Number.isFinite(s)?Math.max(0,Math.floor(s)):e}function wf(s,e){return!Number.isFinite(s.lastPlayedAt)||!Number.isFinite(e)?!1:e-s.lastPlayedAt>=Ky}function Sf(s,e,t,n){let i=rn[s.id],r=Nt[e].tag,o=1+n()*.9;i.preferredHabitats.includes(r)&&(o+=2.2),s.previousTreeId===e&&s.fledCount>0&&(o-=1.8);let l=t.baits[e];if(l&&l.nightsLeft>0){let a=Zy[l.baitId];i.preferredBait===l.baitId&&(a+=2.2),i.rarity==="apex"&&l.baitId==="rice_wine"&&(a+=3.5),i.rarity==="notable"&&l.baitId!=="banana"&&(a+=1.4),o+=a}return o+=Math.min(1,s.affinity/120),i.rarity==="apex"&&(!l||l.baitId!=="rice_wine")&&(o-=1.6),i.rarity==="notable"&&!l&&(o-=.5),o}function Th(s,e={}){let t=e.rng??Math.random,n=e.nowMs??Date.now(),i=[];s.lastPlayedAt=n;let r=s.nightCount,o=ht.filter(m=>s.beetles[m].location==="wild");for(let m of ht){let p=s.beetles[m];p.spottedThisNight=!1,p.location==="wild"&&p.treeId&&(p.previousTreeId=p.treeId),p.location==="terrarium"&&(p.vitality=Math.max(45,p.vitality-6))}let l=new Map,a=new Map;for(let m of St)a.set(m,[]);for(let m of o){let p=s.beetles[m],_=St[0],T=-1/0;for(let x of St){let w=Sf(p,x,s,t);w>T&&(T=w,_=x)}l.set(m,_),a.get(_).push(m)}let c=new Map,h=[],u=!1;for(let m of St){let p=a.get(m);if(p.length===0)continue;if(p.length===1){c.set(m,p[0]);continue}let _=new Map;for(let S of p)_.set(S,s.beetles[S].sizeMm*.04+rn[S].aggression*2+t()*.9);p.sort((S,C)=>(_.get(C)??0)-(_.get(S)??0));let T=p[0],x=p[1];c.set(m,T);for(let S=1;S<p.length;S++)h.push(p[S]);let w=rn[T].aggression,A=rn[x].aggression;if(!u&&w>=.65&&A>=.65){s.clawScars[m]=(s.clawScars[m]??0)+1;let S=s.beetles[T],C=s.beetles[x],M="";if(t()<.18){let b=$y.find(L=>!C.scars.includes(L));b&&(C.scars.push(b),M=`\uFF0C${C.nameZh}\u4E5F\u56E0\u6B64\u6DFB\u4E86\u4E00\u9053\u300C${b}\u300D`)}i.push({night:r,treeId:m,beetleIds:[T,x],text:`${S.nameZh}\u8207${C.nameZh}\u5728${Nt[m].nameZh}\u722D\u596A\u6A39\u6DB2\uFF0C\u6A39\u76AE\u7559\u4E0B\u65B0\u6293\u75D5${M}\u3002`}),u=!0}}for(let m of h){let p=St.filter(x=>!c.has(x));if(p.length===0)break;let _=p[0],T=-1/0;for(let x of p){let w=Sf(s.beetles[m],x,s,t);w>T&&(T=w,_=x)}c.set(_,m)}let d=new Map;for(let[m,p]of c.entries())d.set(p,m);let f=null;for(let m of o){let p=s.beetles[m],_=d.get(m)??null;if(p.treeId=_,_){let T=s.baits[_];T&&T.nightsLeft>0?(p.wariness=Math.max(0,p.wariness-.14),p.affinity=Math.min(100,p.affinity+10),!f&&(rn[m].rarity!=="common"||t()<.7)&&(f={night:r,treeId:_,beetleIds:[m],text:`\u5FAE\u751C\u7684\u8A98\u990C\u5F15\u4F86\u4E86${p.nameZh}\u505C\u99D0\u5728${Nt[_].nameZh}\uFF0C\u7260\u5C0D\u9019\u88E1\u7684\u6212\u5FC3\u4F3C\u4E4E\u6DE1\u4E86\u4E9B\u3002`})):p.fledCount>0&&(p.wariness=Math.max(.05,p.wariness-.04))}}f&&i.push(f);for(let[m,p]of c.entries()){s.chewMarks[m]=!0;let _=s.beetles[p];_.captured&&_.releasedCount>0&&(_.lastNote=`\u7B2C ${r} \u591C\u653E\u6B78\u5F8C\uFF0C\u53C8\u88AB\u770B\u898B\u5B89\u7136\u505C\u5728${Nt[m].nameZh}\u555C\u98F2\u6A39\u6DB2\u3002`)}let g=[];for(let m of St){let p=s.baits[m];p&&(p.nightsLeft-=1,p.nightsLeft<=0&&(delete s.baits[m],g.push(Nt[m].nameZh)))}if(g.length>0&&i.length<3&&i.push({night:r,text:`${g.join("\u3001")}\u4E0A\u7684\u5929\u7136\u8A98\u990C\u5DF2\u98A8\u4E7E\uFF0C\u82E5\u60F3\u7E8C\u7559\u5E38\u5BA2\u53EF\u518D\u88DC\u4E0A\u4E00\u5C64\u3002`}),i.length===0){let m=Array.from(c.entries())[0];if(m){let[p,_]=m;i.push({night:r,treeId:p,beetleIds:[_],text:e.isOffline?`\u4F60\u4E0D\u5728\u7684\u9019\u6BB5\u6642\u9593\uFF0C${s.beetles[_].nameZh}\u5B89\u7136\u79FB\u5F80${Nt[p].nameZh}\u8993\u98DF\u3002`:`\u5FAE\u98A8\u62C2\u904E\u6797\u9053\uFF0C${s.beetles[_].nameZh}\u6084\u7136\u505C\u843D\u5728${Nt[p].nameZh}\u7684\u6A39\u6DB2\u65C1\u3002`})}else i.push({night:r,text:"\u591C\u8272\u975C\u8B10\uFF0C\u5C71\u5F91\u4E0A\u7684\u6A39\u6DB2\u4ECD\u9583\u8457\u5FAE\u5149\uFF0C\u7B49\u5F85\u4E0B\u4E00\u4F4D\u8A2A\u5BA2\u5230\u4F86\u3002"})}let y=i.slice(0,3);return s.ecologyLog.push(...y),s.ecologyLog.length>bh&&s.ecologyLog.splice(0,s.ecologyLog.length-bh),y}function fr(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},l=s[0].morphTargetsRelative,a=new at,c=0;for(let h=0;h<s.length;++h){let u=s[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;a.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=s[d].attributes.position.count}a.setIndex(u)}for(let h in r){let u=Af(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;a.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;a.morphAttributes=a.morphAttributes||{},a.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let y=0;y<o[h].length;++y)f.push(o[h][y][d]);let g=Af(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;a.morphAttributes[h].push(g)}}return a}function Af(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),l=new Ge(o,t,n),a=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=a/t;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<t;g++){let y=h.getComponent(d,g);l.setComponent(d+u,g,y)}}else o.set(h.array,a);a+=h.count*t}return i!==void 0&&(l.gpuType=i),l}function Eh(s,e){if(e===Xc)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===lr||e===lo){let t=s.getIndex();if(t===null){let o=[],l=s.getAttribute("position");if(l!==void 0){for(let a=0;a<l.count;a++)o.push(a);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===lr)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Rf=Math.SQRT2,Cf=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]],nx=.3,xl=class{open;canStand;canFit;constructor(e,t,n,i){this.canStand=e,this.canFit=t,this.open=new Uint8Array(15252);for(let a=0;a<this.open.length;a++)this.open[a]=e(this.cellX(a),this.cellZ(a))?1:0;let r=this.nearestOpenCell(n,i),o=new Uint8Array(this.open.length),l=r<0?[]:[r];for(r>=0&&(o[r]=1);l.length>0;){let a=l.pop(),c=a%123,h=Math.floor(a/123);for(let[u,d]of Cf){let f=c+u,g=h+d;if(u!==0&&d!==0||f<0||g<0||f>=123||g>=124)continue;let y=g*123+f;!this.open[y]||o[y]||(o[y]=1,l.push(y))}}this.open.set(o)}isConnected(e,t){let n=Math.round((e- -12.2)/.2),i=Math.round((t- -12.8)/.2);for(let r=Math.max(0,i-2);r<=Math.min(123,i+2);r++)for(let o=Math.max(0,n-2);o<=Math.min(122,n+2);o++){let l=r*123+o;if(this.open[l]&&Math.hypot(this.cellX(l)-e,this.cellZ(l)-t)<=nx)return!0}return!1}nearestConnected(e,t){let n=this.nearestOpenCell(e,t);return n<0?{x:e,z:t}:{x:this.cellX(n),z:this.cellZ(n)}}cellX(e){return-12.2+e%123*.2}cellZ(e){return-12.8+Math.floor(e/123)*.2}nearestOpenCell(e,t){let n=-1,i=1/0;for(let r=0;r<this.open.length;r++){if(!this.open[r])continue;let o=(this.cellX(r)-e)**2+(this.cellZ(r)-t)**2;o<i&&(i=o,n=r)}return n}findPath(e,t,n,i){let r=this.nearestOpenCell(e,t);if(r<0)return[];let o=x=>{let w=Math.abs(this.cellX(x)-n),A=Math.abs(this.cellZ(x)-i);return Math.max(w,A)+(Rf-1)*Math.min(w,A)},l=new Float64Array(this.open.length).fill(1/0),a=new Int32Array(this.open.length).fill(-1),c=new Uint8Array(this.open.length),h=[],u=(x,w)=>{h.push([x,w]);let A=h.length-1;for(;A>0;){let S=A-1>>1;if(h[S][0]<=h[A][0])break;[h[S],h[A]]=[h[A],h[S]],A=S}},d=()=>{let x=h[0][1],w=h.pop();if(h.length>0){h[0]=w;let A=0;for(;;){let S=A*2+1,C=S+1,M=A;if(S<h.length&&h[S][0]<h[M][0]&&(M=S),C<h.length&&h[C][0]<h[M][0]&&(M=C),M===A)break;[h[A],h[M]]=[h[M],h[A]],A=M}}return x};l[r]=0,u(o(r),r);let f=r,g=o(r);for(;h.length>0;){let x=d();if(c[x])continue;c[x]=1;let w=o(x);if(w<g&&(g=w,f=x),w<.2*.75)break;let A=x%123,S=Math.floor(x/123);for(let[C,M]of Cf){let b=A+C,L=S+M;if(b<0||L<0||b>=123||L>=124)continue;let N=L*123+b;if(!this.open[N]||c[N]||C!==0&&M!==0&&(!this.open[S*123+b]||!this.open[L*123+A]))continue;let U=l[x]+(C!==0&&M!==0?Rf:1)*.2;U<l[N]&&(l[N]=U,a[N]=x,u(U+o(N),N))}}let y=[];for(let x=f;x>=0;x=a[x])y.push({x:this.cellX(x),z:this.cellZ(x)});y.reverse();let m=y[y.length-1];this.isConnected(n,i)&&this.isClear(m.x,m.z,n,i,this.canFit)&&y.push({x:n,z:i});let p=[],_={x:e,z:t},T=0;for(;T<y.length;){let x=y.length-1;for(;x>T&&!this.isClear(_.x,_.z,y[x].x,y[x].z);)x--;p.push(y[x]),_=y[x],T=x+1}return p}isClear(e,t,n,i,r=this.canStand){let o=Math.max(1,Math.ceil(Math.hypot(n-e,i-t)/.08));for(let l=1;l<=o;l++){let a=l/o;if(!r(e+(n-e)*a,t+(i-t)*a))return!1}return!0}};function Un(s){return-5+Math.sin(s*.22+.3)*.95-s*.055}function Oi(s){return 1.35+Math.sin(s*.45)*.18}var Jn=.4,Hi=Un(Jn),jn=1.25,Vt=2.15,Ms=.22,Bf=-.14,If=.42,Pf=[[-6.8,2.2,1.18,0],[-4.2,-2.5,.95,1],[2.9,-2.35,.82,0],[6.4,2.8,1.22,1],[5.2,-2.45,.96,2],[-9,-8.8,1.18,0],[8,-9.8,1.05,1],[-3.1,8.6,.9,2],[-7.8,-3.1,.98,2],[5.2,-6.5,.72,0],[1.75,-2.25,.56,1],[-12.6,-4.2,1.35,0],[12.6,-6.9,1.35,1]];function Lf(s,e,t=.5){return Math.abs(e-Un(s))<Oi(s)+t}function Df(s,e){return Math.abs(e-Un(s))}function Nf(s,e){return Math.abs(s-Jn)<=jn-.12&&Math.abs(e-Hi)<=Vt+.15}function Gt(s,e){let t=Math.abs(e-Un(s)),n=Oi(s),i=Ae.smoothstep(t,n+.4,n+2.4),r=Math.hypot(s*.92,(e+.5)*.88),o=Math.max(0,r-11.2)*.32*i,l=Math.sin(s*.32)*Math.cos(e*.28)*.09*Math.min(1,r/6.5),a=0;if(t<n+1.15){let c=Ae.clamp((t-n*.55)/(n*.45+1.15),0,1);a=-.46*(1-c*c*(3-2*c))}return o+l+a}function pr(s,e){if(Nf(s,e)){let t=Math.abs(e-Hi),n=Math.cos(t/Vt*(Math.PI*.48))*.14,i=Ae.smoothstep(Vt+.15-t,0,.55),r=Math.max(0,Gt(s,e));return Ae.lerp(r,Ms+n,i)}return Gt(s,e)}function Uf(s,e){let t=Gt(s,e);Math.abs(e-Un(s))<Oi(s)+.35&&(t=Math.max(t,Bf));let n=Math.abs(e-Hi);if(Math.abs(s-Jn)<jn+.45&&n<Vt+.6){let i=Math.cos(Math.min(n,Vt)/Vt*(Math.PI*.48))*.14;t=Math.max(t,Ms+i+.04)}return t}function ix(){let s=[-5.4,Gt(-5.4,4.6),4.6],e=[6.3,Gt(6.3,.2),.2],t=[-2.2,Gt(-2.2,-9.2),-9.2],n=[-6.9,Gt(-6.9,-8.75),-8.75],i=[4.9,Gt(4.9,-8.5),-8.5];return{ash:{id:"ash",nameZh:"\u5149\u81D8\u6A39",nameEn:"Formosan Ash",habitatTag:"sap",position:s,rotY:.25,trunkRadius:.43,colliderRadius:.95,interactRadius:3.7,standSpot:[s[0]+.95,s[1],s[2]+2.05],labelAnchor:[s[0]+.1,s[1]+2.7,s[2]+.35],perchPosition:[s[0]+.19,s[1]+1.56,s[2]+.44],perchNormal:[.36,.04,.93],perchUp:[0,1,0],macroDistance:.62},oak:{id:"oak",nameZh:"\u8001\u9752\u525B\u6ADF",nameEn:"Ring-cupped Oak",habitatTag:"bark",position:e,rotY:-.45,trunkRadius:.65,colliderRadius:1.25,interactRadius:3.9,standSpot:[e[0]-1.15,e[1],e[2]+2.15],labelAnchor:[e[0]-.1,e[1]+2.8,e[2]+.55],perchPosition:[e[0]-.47,e[1]+1.54,e[2]+.93],perchNormal:[-.42,.05,.9],perchUp:[0,1,0],macroDistance:.64},log:{id:"log",nameZh:"\u82D4\u861A\u5012\u6728",nameEn:"Mossy Fallen Log",habitatTag:"moss",position:t,rotY:.18,trunkRadius:.44,colliderRadius:1.15,interactRadius:3.7,standSpot:[t[0]+.25,t[1],t[2]+2.05],labelAnchor:[t[0],t[1]+1.75,t[2]+.3],perchPosition:[t[0],t[1]+.92,t[2]+.43],perchNormal:[.02,.78,.62],perchUp:[.98,.05,-.18],macroDistance:.7},hollow:{id:"hollow",nameZh:"\u6EAA\u908A\u6A39\u6D1E",nameEn:"Streamside Hollow",habitatTag:"hollow",position:n,rotY:.6,trunkRadius:.52,colliderRadius:1.05,interactRadius:3.8,standSpot:[n[0]+1.55,n[1],n[2]+.55],labelAnchor:[n[0]+.2,n[1]+2.55,n[2]+.4],perchPosition:[n[0]+.27,n[1]+1.62,n[2]+.45],perchNormal:[.51,.04,.86],perchUp:[0,1,0],macroDistance:.62},lamp:{id:"lamp",nameZh:"\u6797\u9053\u8001\u6A1F",nameEn:"Lamplit Camphor",habitatTag:"lamp",position:i,rotY:-.75,trunkRadius:.48,colliderRadius:1.02,interactRadius:3.85,standSpot:[i[0]-.68,i[1],i[2]+1.75],labelAnchor:[i[0]-.15,i[1]+2.65,i[2]+.35],perchPosition:[i[0]-.23,i[1]+1.55,i[2]+.44],perchNormal:[-.46,.04,.89],perchUp:[0,1,0],macroDistance:.62}}}var yt=ix(),ki=[yt.ash,yt.oak,yt.log,yt.hollow,yt.lamp],_l=class{scene;walkables=[];treeHitMeshes=[];streetlampLight;texturesToWarm=[];obstacles=[];walkGrid;streamMat;lampHaloSprite;trailheadHaloSprite;proximityRings;canopyMaterials=[];canopyOpacity=.9;treeTrunks={};treeTrunkMats={};treeTrunkOpacities={};treeCanopies={};treeCanopyMats={};treeCanopyOpacities={};tmpCamToPlayer=new R;tmpCamToObj=new R;tmpClosestPt=new R;chewMarkGroups={ash:new Ue,oak:new Ue,log:new Ue,hollow:new Ue,lamp:new Ue};baitVisualGroups={ash:new Ue,oak:new Ue,log:new Ue,hollow:new Ue,lamp:new Ue};clawScarGroups={ash:new Ue,oak:new Ue,log:new Ue,hollow:new Ue,lamp:new Ue};northLampHalo=null;constructor(e){this.scene=e;for(let i of ki)this.obstacles.push({x:i.position[0],z:i.position[2],r:i.colliderRadius});this.obstacles.push({x:-3.35,z:-9,r:.72}),this.obstacles.push({x:-1.05,z:-9.4,r:.72});for(let i of[-1,1])for(let r of[-1,1])this.obstacles.push({x:Jn+i*(jn-.1),z:Hi+r*(Vt-.12),r:.3});this.buildTerrain(),this.buildWindingTrail(),this.streamMat=this.buildMountainStream(),this.buildWoodenBridge();let t=this.buildStreetlamp();this.streetlampLight=t.light,this.lampHaloSprite=t.halo,this.northLampHalo=this.buildNorthCamphorLamp(),this.trailheadHaloSprite=this.buildTrailheadLantern(),this.buildCanopySilhouettesAndProps(),this.proximityRings=this.buildProximityRings();let n=i=>(r,o)=>{let l=this.resolveColliders(r,o,r,o,i);return Math.hypot(l.x-r,l.z-o)<.001};this.walkGrid=new xl(n(.46),n(If),0,9.6)}resolveMovement(e,t,n,i){let{x:r,z:o}=this.resolveColliders(e,t,n,i,If);return this.walkGrid.isConnected(r,o)||({x:r,z:o}=this.walkGrid.isConnected(e,t)?{x:e,z:t}:this.walkGrid.nearestConnected(e,t)),{x:r,z:o,surface:Nf(r,o)?"wood":"gravel"}}resolveColliders(e,t,n,i,r){let o=Ae.clamp(n,-11.8,11.8),l=Ae.clamp(i,-12.2,11.6),h=Math.hypot(o/12.2,(l+.3)/12.4);if(h>1&&(o/=h,l=(l+.3)/h-.3),Math.abs(o-Jn)<=jn-.18&&Math.abs(l-Hi)<=Vt+.4){let d=Un(o);Math.abs(l-d)<Oi(o)+.35&&(o=Ae.clamp(o,Jn-(jn-.44),Jn+(jn-.44)))}else{let d=Un(o),f=Oi(o)+.35+r*.85,g=l-d;if(Math.abs(g)<f){let y=Un(e),m=t>=y?1:-1;l=d+m*f}}for(let d of this.obstacles){let f=o-d.x,g=l-d.z,y=Math.hypot(f,g),m=d.r+r;if(y<m&&y>1e-4){let p=(m-y)/y;o+=f*p,l+=g*p}}return{x:o,z:l}}findPath(e,t,n,i){return this.walkGrid.findPath(e,t,n,i)}createSoftGlowTexture(e,t){let n=document.createElement("canvas");n.width=128,n.height=128;let i=n.getContext("2d"),r=i.createRadialGradient(64,64,2,64,64,62);r.addColorStop(0,e),r.addColorStop(.32,t),r.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=r,i.fillRect(0,0,128,128);let o=new ln(n);return o.colorSpace=je,this.texturesToWarm.push(o),o}configurePbrTex(e,t,n,i,r){let o=e.load(t);return o.colorSpace=r?je:Nn,o.wrapS=In,o.wrapT=In,o.repeat.set(n,i),o.anisotropy=4,this.texturesToWarm.push(o),o}buildTerrain(){let e=new qn,t=this.configurePbrTex(e,"assets/textures/forest_ground_diff.webp",12,12,!0),n=this.configurePbrTex(e,"assets/textures/forest_ground_nor.webp",12,12,!1),i=this.configurePbrTex(e,"assets/textures/forest_ground_rough.webp",12,12,!1),r=new kt(48,48,72,72);r.rotateX(-Math.PI/2);let o=r.attributes.position,l=new Float32Array(o.count*3);for(let h=0;h<o.count;h++){let u=o.getX(h),d=o.getZ(h),f=Gt(u,d);o.setY(h,f);let g=Math.abs(d-Un(u)),y=Ae.clamp(1-g/(Oi(u)+.8),0,1),m=Ae.clamp((Math.hypot(u,d)-10)/10,0,1),p=Ae.lerp(.36,.16,y)*(1-m*.45),_=Ae.lerp(.46,.24,y)*(1-m*.42),T=Ae.lerp(.42,.3,y)*(1-m*.38);l[h*3]=p,l[h*3+1]=_,l[h*3+2]=T}r.setAttribute("color",new Ge(l,3)),r.computeVertexNormals();let a=new qe({map:t,normalMap:n,normalScale:new ae(1.05,1.05),roughnessMap:i,roughness:.94,metalness:0,vertexColors:!0}),c=new fe(r,a);c.name="HillsideGround",c.receiveShadow=!0,this.scene.add(c),this.walkables.push(c)}buildWindingTrail(){let e=[new R(0,0,11.4),new R(-1.4,0,8.2),new R(-3.4,0,5.6),new R(-1.2,0,2.4),new R(2.3,0,.6),new R(1.5,0,-2.3),new R(Jn,0,Hi+1.9),new R(Jn,0,Hi-1.9),new R(-1.5,0,-7.8),new R(-2.6,0,-10.2)],t=new Wr(e,!1,"catmullrom",.45),n=96,i=1.05,r=[],o=[],l=[];for(let T=0;T<=n;T++){let x=T/n,w=t.getPoint(x),A=t.getTangent(x),S=new R(-A.z,0,A.x).normalize(),M=Math.abs(w.z-Un(w.x))<Oi(w.x)*.85?-.18:.032,b=w.x-S.x*i,L=w.z-S.z*i,N=w.x+S.x*i,U=w.z+S.z*i;if(r.push(b,Gt(b,L)+M,L),r.push(N,Gt(N,U)+M,U),o.push(0,x),o.push(1,x),T<n){let D=T*2,V=D+1,H=D+2,J=D+3;l.push(D,V,H,V,J,H)}}let a=new at;a.setAttribute("position",new Ke(r,3)),a.setAttribute("uv",new Ke(o,2)),a.setIndex(l),a.computeVertexNormals();let c=new qn,h=this.configurePbrTex(c,"assets/textures/trail_mud_diff.webp",1,11,!0),u=this.configurePbrTex(c,"assets/textures/trail_mud_nor.webp",1,11,!1),d=this.configurePbrTex(c,"assets/textures/trail_mud_rough.webp",1,11,!1),f=document.createElement("canvas");f.width=64,f.height=128;let g=f.getContext("2d"),y=g.createImageData(64,128);for(let T=0;T<128;T++){let x=T/127,w=Ae.smoothstep(x,0,.08)*Ae.smoothstep(1-x,0,.08);for(let A=0;A<64;A++){let S=A/63,C=Ae.smoothstep(S,0,.24)*Ae.smoothstep(1-S,0,.24),M=Math.round(230*C*w),b=(T*64+A)*4;y.data[b]=M,y.data[b+1]=M,y.data[b+2]=M,y.data[b+3]=255}}g.putImageData(y,0,0);let m=new ln(f);m.wrapS=tn,m.wrapT=tn,m.repeat.set(1,1);let p=new qe({map:h,normalMap:u,normalScale:new ae(.85,.85),roughnessMap:d,alphaMap:m,transparent:!0,depthWrite:!1,color:new ne(10127725),roughness:.94,metalness:0,polygonOffset:!0,polygonOffsetFactor:-1}),_=new fe(a,p);_.name="WindingTrail",_.receiveShadow=!0,this.scene.add(_),this.walkables.push(_)}buildMountainStream(){let n=[],i=[],r=[];for(let h=0;h<=96;h++){let u=h/96,d=Ae.lerp(-28,28,u),f=Un(d),g=Oi(d)+.35;for(let y=0;y<=10;y++){let m=y/10,p=f+(m-.5)*2*g;n.push(d,Bf,p),i.push(u*10,m)}}let o=11;for(let h=0;h<96;h++)for(let u=0;u<10;u++){let d=h*o+u,f=d+1,g=d+o,y=g+1;r.push(d,f,g,f,y,g)}let l=new at;l.setAttribute("position",new Ke(n,3)),l.setAttribute("uv",new Ke(i,2)),l.setIndex(r),l.computeVertexNormals();let a=new st({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uDeepColor:{value:new ne(599092)},uShallowColor:{value:new ne(1790562)},uMoonColor:{value:new ne(10216181)}},vertexShader:`
        varying vec2 vUv;
        varying vec3 vWorldPos;
        void main() {
          vUv = uv;
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform vec3 uDeepColor;
        uniform vec3 uShallowColor;
        uniform vec3 uMoonColor;
        varying vec2 vUv;
        varying vec3 vWorldPos;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
        }
        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
            mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
            f.y
          );
        }

        void main() {
          // Flowing mountain stream ripples moving gently downstream
          vec2 flow1 = vec2(vUv.x * 2.4 - uTime * 0.52, vUv.y * 5.2);
          vec2 flow2 = vec2(vUv.x * 4.1 - uTime * 0.85, vUv.y * 8.4 + 2.3);
          float n1 = noise(flow1);
          float n2 = noise(flow2);
          float ripple = n1 * 0.6 + n2 * 0.4;

          // Edge fade + delicate glowing shoreline foam
          float edgeDist = min(vUv.y, 1.0 - vUv.y);
          float edgeAlpha = smoothstep(0.0, 0.16, edgeDist);
          float shoreFoam = smoothstep(0.24, 0.05, edgeDist) * smoothstep(0.45, 0.82, ripple);

          // Shimmering moonlight specular streaks
          float shimmer = pow(smoothstep(0.56, 0.92, ripple), 2.4);
          vec3 col = mix(uDeepColor, uShallowColor, 0.35 + ripple * 0.45);
          col += uMoonColor * (shimmer * 0.62 + shoreFoam * 0.28);

          // Soft distance fade near both upstream/downstream ends so stream never hard-cuts
          float endFade = smoothstep(0.0, 1.0, vUv.x) * smoothstep(10.0, 9.0, vUv.x);
          float alpha = edgeAlpha * endFade * (0.76 + shimmer * 0.2);
          gl_FragColor = vec4(col, alpha);
        }
      `}),c=new fe(l,a);return c.renderOrder=1,this.scene.add(c),a}mergeStaticParts(e){let t=[],n=new Pe,i=new Zt,r=new Pt,o=new R,l=new R;for(let c of e){let h=c.geo.index?c.geo.toNonIndexed():c.geo.clone();h.attributes.normal||h.computeVertexNormals();for(let u of Object.keys(h.attributes))u!=="position"&&u!=="normal"&&u!=="uv"&&h.deleteAttribute(u);if(!h.attributes.uv){let u=h.attributes.position.count;h.setAttribute("uv",new Ge(new Float32Array(u*2),2))}o.set(...c.pos??[0,0,0]),r.set(...c.rot??[0,0,0]),i.setFromEuler(r),l.set(...c.scale??[1,1,1]),n.compose(o,i,l),h.applyMatrix4(n),t.push(h)}let a=fr(t,!1);for(let c of t)c.dispose();for(let c of e)c.geo.dispose();if(!a)throw new Error("mergeGeometries failed for static habitat parts");return a}buildWoodenBridge(){let e=new Ue;e.position.set(Jn,0,Hi);let t=new qe({color:6047542,roughness:.88,metalness:.02}),n=new qe({color:4141350,roughness:.92}),i=new qe({color:9139542,roughness:.95}),r=[];for(let g of[-.95,.95])r.push({geo:new an(.16,.16,Vt*2.08),pos:[g,Ms-.04,0]});let o=[],l=14;for(let g=0;g<l;g++){let y=g/(l-1),m=Ae.lerp(-Vt,Vt,y),p=Math.cos(m/Vt*(Math.PI*.48))*.14;o.push({geo:new an(jn*1.92,.075,.27),pos:[(g%2===0?1:-1)*.015,Ms+p,m],rot:[0,(g%3-1)*.012,0]})}let a=[],c=[-Vt+.12,0,Vt-.12];for(let g of[-jn+.1,jn-.1]){for(let y of c){let m=Math.cos(y/Vt*(Math.PI*.48))*.14;r.push({geo:new vt(.065,.075,1.05,8),pos:[g,Ms+m+.42,y]})}a.push({geo:new vt(.036,.036,Vt*1.96,8),pos:[g,Ms+.92,0],rot:[Math.PI/2,0,0]})}let h=new fe(this.mergeStaticParts(r),n);h.castShadow=!0,h.receiveShadow=!0,e.add(h);let u=new fe(this.mergeStaticParts(o),t);u.castShadow=!0,u.receiveShadow=!0,e.add(u);let d=new fe(this.mergeStaticParts(a),i);e.add(d);let f=new fe(new kt(jn*1.9,Vt*2.1),new ft({visible:!1}));f.rotation.x=-Math.PI/2,f.position.set(0,Ms+.12,0),e.add(f),this.walkables.push(f),this.scene.add(e)}buildStreetlamp(){let n=Gt(3.65,1.65);this.obstacles.push({x:3.65,z:1.65,r:.52});let i=new Ue;i.position.set(3.65,n,1.65);let r=new qe({color:2239538,roughness:.55,metalness:.65,side:xt}),o=[-.46,4.46,.12],l=[0,-.25,Math.PI*.36],a=1.15,c=new R(0,a*.5,0).applyEuler(new Pt(...l)).add(new R(...o)),h=.18,u=.14,d=c.y-u*.5,f=c.y-u-h*.5+.02,g=f-.1,y=new fe(this.mergeStaticParts([{geo:new vt(.14,.19,.45,10),pos:[0,.22,0]},{geo:new vt(.055,.085,4.35,10),pos:[0,2.25,0]},{geo:new vt(.032,.038,a,8),pos:o,rot:l},{geo:new vt(.032,.048,u,8),pos:[c.x,d,c.z]},{geo:new Vn(.34,h,16,1,!0),pos:[c.x,f,c.z]}]),r);y.castShadow=!0,i.add(y);let m=new ft({color:new ne(16765578).multiplyScalar(1.65)}),p=new fe(new cn(.11,12,10),m);p.position.set(c.x,g,c.z),i.add(p);let _=new Pn({map:this.createSoftGlowTexture("rgba(255, 224, 152, 0.78)","rgba(235, 158, 72, 0.24)"),transparent:!0,depthWrite:!1,blending:Lt}),T=new zn(_);T.position.set(c.x,g-.04,c.z),T.scale.set(2.9,2.9,1),i.add(T);let x=new Di(16758888,11.5,13.5,1.6);return x.position.set(3.65+c.x,n+g-.22,1.65+c.z),this.scene.add(x),this.scene.add(i),{light:x,halo:T}}buildTrailheadLantern(){let n=Gt(1.55,9.45);this.obstacles.push({x:1.55,z:9.45,r:.34});let i=new Ue;i.position.set(1.55,n,9.45);let r=new qe({color:4929578,roughness:.88}),o=new fe(this.mergeStaticParts([{geo:new vt(.065,.085,2.15,8),pos:[0,1.07,0]},{geo:new an(.55,.07,.07),pos:[-.24,1.98,0]},{geo:new Vn(.16,.09,10),pos:[-.46,1.9,0]}]),r);o.castShadow=!0,i.add(o);let l=new ft({color:new ne(16763514).multiplyScalar(1.4)}),a=new fe(new vt(.11,.09,.28,10),l);a.position.set(-.46,1.72,0),i.add(a);let c=new Pn({map:this.createSoftGlowTexture("rgba(255, 212, 130, 0.72)","rgba(232, 148, 62, 0.20)"),transparent:!0,depthWrite:!1,blending:Lt}),h=new zn(c);return h.position.set(-.46,1.72,0),h.scale.set(1.85,1.85,1),i.add(h),this.scene.add(i),h}buildCanopySilhouettesAndProps(){let t=new it,i=new qn().load("assets/textures/trees_atlas.webp");i.colorSpace=je,i.anisotropy=4,this.texturesToWarm.push(i);let r=new kt(1,1);r.translate(0,.5,0);let o=new Float32Array(42),l=new Float32Array(42);for(let h=0;h<42;h++)o[h]=h%8,l[h]=h%2===0?1:-1;r.setAttribute("aTile",new Ln(o,1)),r.setAttribute("aFlip",new Ln(l,1));let a=new qe({map:i,alphaTest:.36,side:xt,roughness:.9,metalness:0,color:new ne(5009524),emissive:new ne(860713),emissiveIntensity:.42});a.onBeforeCompile=h=>{h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
          attribute float aTile;
          attribute float aFlip;
          varying vec2 vAtlasUv;
          varying float vLocalY;`).replace("#include <beginnormal_vertex>","vec3 objectNormal = vec3(0.0, 0.35, 0.937);").replace("#include <begin_vertex>",`vec3 transformed = vec3(position);
          float col = mod(aTile, 4.0);
          float row = floor(aTile / 4.0);
          float vBase = (1.0 - row) * 0.5;
          vLocalY = uv.y;
          vAtlasUv = vec2((col + (aFlip > 0.0 ? uv.x : (1.0 - uv.x))) * 0.25, vBase + uv.y * 0.5);`).replace("#include <project_vertex>",`vec4 instWorld = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
          float scaleX = length(instanceMatrix[0].xyz);
          float scaleY = length(instanceMatrix[1].xyz);
          vec3 camToTree = vec3(cameraPosition.x - instWorld.x, 0.0, cameraPosition.z - instWorld.z);
          vec3 fwd = normalize(camToTree + vec3(0.0001, 0.0, 0.0));
          vec3 right = vec3(fwd.z, 0.0, -fwd.x);
          vec3 worldPos = instWorld.xyz + right * (transformed.x * scaleX) + vec3(0.0, transformed.y * scaleY, 0.0);
          vec4 mvPosition = viewMatrix * vec4(worldPos, 1.0);
          gl_Position = projectionMatrix * mvPosition;`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
          varying vec2 vAtlasUv;
          varying float vLocalY;`).replace("#include <map_fragment>",`#ifdef USE_MAP
            vec4 sampledDiffuseColor = texture2D(map, vAtlasUv);
            diffuseColor *= sampledDiffuseColor;
          #endif
          diffuseColor.a *= smoothstep(0.0, 0.12, vLocalY);`)},a.customProgramCacheKey=()=>"saplight-tree-billboard-v3";let c=new ui(r,a,42);c.frustumCulled=!1,c.name="BackgroundForestBillboards";for(let h=0;h<42;h++){let u=h/42*Math.PI*2+h%2*.07,d=Math.sin(u),f=d>.35?6.8*d:0,g=13.8+h%5*2.1+f,y=Math.cos(u)*g,m=-.5+Math.sin(u)*g,p=Gt(y,m)-1.05,_=h%8>=4,T=(_?7.8:9.2)+h%4*1.4,x=T*(_?1.12:.88);t.position.set(y,p,m),t.rotation.set(0,0,0),t.scale.set(x,T,1),t.updateMatrix(),c.setMatrixAt(h,t.matrix)}c.instanceMatrix.needsUpdate=!0,this.scene.add(c);for(let[h,u,d]of Pf)Lf(h,u,.25)||this.obstacles.push({x:h,z:u,r:.6*d})}buildNorthCamphorLamp(){let n=Gt(3,-6.8);this.obstacles.push({x:3,z:-6.8,r:.28});let i=new Ue;i.position.set(3,n,-6.8);let r=new qe({color:2107952,roughness:.55,metalness:.62,side:xt}),o=[.36,3.52,-.22],l=[0,.48,-Math.PI*.38],a=.92,c=new R(0,a*.5,0).applyEuler(new Pt(...l)).add(new R(...o)),h=.15,u=.13,d=c.y-u*.5,f=c.y-u-h*.5+.02,g=f-.09,y=new fe(this.mergeStaticParts([{geo:new vt(.11,.15,.36,10),pos:[0,.18,0]},{geo:new vt(.045,.068,3.45,10),pos:[0,1.8,0]},{geo:new vt(.028,.032,a,8),pos:o,rot:l},{geo:new vt(.026,.042,u,8),pos:[c.x,d,c.z]},{geo:new Vn(.28,h,14,1,!0),pos:[c.x,f,c.z]}]),r);y.castShadow=!0,i.add(y);let m=new fe(new cn(.095,12,10),new ft({color:new ne(16769188).multiplyScalar(1.55)}));m.position.set(c.x,g,c.z),i.add(m);let p=new zn(new Pn({map:this.createSoftGlowTexture("rgba(255, 232, 172, 0.72)","rgba(232, 168, 86, 0.22)"),transparent:!0,depthWrite:!1,blending:Lt}));p.position.set(c.x,g-.02,c.z),p.scale.set(2.5,2.5,1),i.add(p);let _=new Di(16763782,9.5,11.5,1.55);return _.position.set(3+c.x,n+g-.23,-6.8+c.z),this.scene.add(_),this.scene.add(i),p}async loadRealProps(e){let t=new it;try{let n=await e.loadAsync("assets/models/rocks_moss.glb"),i=[];n.scene.traverse(o=>{o instanceof fe&&i.push(o)});let r=[...Pf];i.forEach((o,l)=>{let a=r.filter(u=>u[3]%i.length===l);if(a.length===0)return;let c=o.material.clone();c.color.setHex(6189170),c.roughness=.92;let h=new ui(o.geometry,c,a.length);h.castShadow=!0,h.receiveShadow=!0,a.forEach(([u,d,f],g)=>{t.position.set(u,Gt(u,d)-.08*f,d),t.rotation.set(.08,u*1.7+d,-.05),t.scale.set(f*1.1,f*.92,f),t.updateMatrix(),h.setMatrixAt(g,t.matrix)}),h.instanceMatrix.needsUpdate=!0,this.scene.add(h)})}catch{}try{let n=await e.loadAsync("assets/models/fern_02.glb"),i=[];n.scene.traverse(o=>{o instanceof fe&&i.push(o)});let r=[[-6.5,5.8,1.35],[-4.1,3.3,1.15],[-2.8,7.6,1.25],[2.4,8.1,1.3],[6.2,.9,1.35],[4.1,-1.8,1.2],[-3.2,-3.4,1.15],[3.2,-2.1,1.1],[-3.8,-8.5,1.4],[-.4,-9.8,1.2],[2.4,-8.1,1.3],[-5.2,-1.2,1.35],[-1.8,6.2,1],[1.9,4.9,1.05],[5.8,-2.5,1.2],[-6.4,-9.6,1.3],[-4.5,8.8,1.25],[4.7,4.5,1.15]].filter(([o,l])=>!Lf(o,l,.5));i.forEach((o,l)=>{let a=r.filter((u,d)=>d%i.length===l);if(a.length===0)return;let c=o.material.clone();c.side=xt,c.color.setHex(5270364),c.roughness=.84;let h=new ui(o.geometry,c,a.length);h.receiveShadow=!0,a.forEach(([u,d,f],g)=>{t.position.set(u,Gt(u,d)-.02,d),t.rotation.set(0,u*2.1+d*1.3,0);let y=f*(l===0?1.15:1.55);t.scale.set(y,y,y),t.updateMatrix(),h.setMatrixAt(g,t.matrix)}),h.instanceMatrix.needsUpdate=!0,this.scene.add(h)})}catch{}}buildLeafCanopyCluster(e,t,n,i){let r=new Ue;r.name="OrganicCanopyGroup";let o=9,l=[];for(let c=0;c<o;c++){let h=c/o*Math.PI*2+i*.7,u=c%3;l.push({geo:new kt(e*2.1,e*1.8),pos:[Math.cos(h)*e*(u===0?.2:.48),t+(u-1)*e*.34,Math.sin(h)*e*(u===0?.2:.48)],rot:[u===0?-Math.PI*.38:-.25+c%2*.3,h+Math.PI*.5,Math.sin(c*1.7+i)*.25]})}let a=new fe(this.mergeStaticParts(l),n);return a.name=`CanopyCluster_${i}`,a.castShadow=!1,a.receiveShadow=!0,r.add(a),r}buildProximityRings(){let e={};for(let t of ki){let n=new hs(t.colliderRadius+.25,t.colliderRadius+.42,36);n.rotateX(-Math.PI/2);let i=new ft({color:15381604,transparent:!0,opacity:.16,depthWrite:!1,blending:Lt}),r=new fe(n,i);r.position.set(t.position[0],t.position[1]+.05,t.position[2]),r.renderOrder=2,this.scene.add(r),e[t.id]=r}return e}createSapTexture(){let e=document.createElement("canvas");e.width=128,e.height=256;let t=e.getContext("2d");t.clearRect(0,0,128,256);let n=t.createRadialGradient(64,72,3,64,82,34);n.addColorStop(0,"rgba(92, 36, 4, 0.92)"),n.addColorStop(.55,"rgba(64, 24, 3, 0.68)"),n.addColorStop(1,"rgba(38, 14, 2, 0.0)"),t.fillStyle=n,t.beginPath(),t.ellipse(64,78,26,36,.08,0,Math.PI*2),t.fill();let i=[[63,44,9.5,168,.94],[45,76,5.5,122,.84],[81,66,6.2,134,.86],[54,118,4.5,96,.78],[72,108,4.2,104,.76]];for(let[o,l,a,c,h]of i){let u=t.createLinearGradient(o,l,o,l+c);u.addColorStop(0,`rgba(68, 26, 3, ${h*.55})`),u.addColorStop(.3,`rgba(98, 40, 5, ${h*.92})`),u.addColorStop(.84,`rgba(116, 48, 6, ${h})`),u.addColorStop(1,"rgba(62, 22, 2, 0.0)"),t.fillStyle=u,t.beginPath(),t.moveTo(o-a*.45,l),t.bezierCurveTo(o-a*.8,l+c*.3,o-a*.3,l+c*.72,o-a*.65,l+c*.9),t.arc(o,l+c*.92,a*.65,Math.PI,0,!0),t.bezierCurveTo(o+a*.35,l+c*.7,o+a*.75,l+c*.34,o+a*.45,l),t.closePath(),t.fill(),t.fillStyle=`rgba(218, 138, 46, ${h*.24})`,t.beginPath(),t.ellipse(o-a*.14,l+c*.86,a*.22,a*.38,.1,0,Math.PI*2),t.fill()}let r=new ln(e);return r.colorSpace=je,this.texturesToWarm.push(r),r}createChewScarTexture(){let e=document.createElement("canvas");e.width=128,e.height=128;let t=e.getContext("2d");t.clearRect(0,0,128,128);let n=t.createRadialGradient(64,64,8,64,64,52);n.addColorStop(0,"rgba(54, 34, 18, 0.78)"),n.addColorStop(.55,"rgba(42, 26, 14, 0.46)"),n.addColorStop(1,"rgba(28, 18, 10, 0.0)"),t.fillStyle=n,t.beginPath(),t.ellipse(64,64,46,38,-.15,0,Math.PI*2),t.fill();let i=[[44,52,22,4.2,-.22],[66,46,26,4.8,.14],[56,66,28,5,-.08],[74,72,20,3.8,.24],[48,78,18,3.4,-.18]];for(let[o,l,a,c,h]of i){t.save(),t.translate(o,l),t.rotate(h);let u=t.createLinearGradient(-a*.5,0,a*.5,0);u.addColorStop(0,"rgba(92, 68, 42, 0.0)"),u.addColorStop(.25,"rgba(128, 98, 64, 0.76)"),u.addColorStop(.55,"rgba(146, 114, 76, 0.84)"),u.addColorStop(.85,"rgba(104, 76, 48, 0.62)"),u.addColorStop(1,"rgba(72, 50, 30, 0.0)"),t.fillStyle=u,t.beginPath(),t.ellipse(0,0,a*.55,c*.5,0,0,Math.PI*2),t.fill(),t.restore()}let r=new ln(e);return r.colorSpace=je,this.texturesToWarm.push(r),r}createTrunkHuggingPatch(e,t,n,i=.004){let r=new kt(e,t,12,16),o=r.attributes.position;for(let l=0;l<o.count;l++){let a=o.getX(l),c=o.getY(l),h=-(a*a)/(2*n),u=Math.sin(a*26+c*14)*.0018;o.setZ(l,h+i+u)}return r.computeVertexNormals(),r}createClawScarTexture(){let e=document.createElement("canvas");e.width=128,e.height=128;let t=e.getContext("2d");t.clearRect(0,0,128,128),t.strokeStyle="rgba(202, 168, 122, 0.78)",t.lineCap="round";let n=[[28,24,92,92,3.2],[42,18,102,76,2.6],[20,44,78,104,2.4]];for(let[r,o,l,a,c]of n)t.lineWidth=c,t.beginPath(),t.moveTo(r,o),t.lineTo(l,a),t.stroke();let i=new ln(e);return i.colorSpace=je,this.texturesToWarm.push(i),i}createBaitTexture(){let e=document.createElement("canvas");e.width=128,e.height=128;let t=e.getContext("2d");t.clearRect(0,0,128,128);let n=t.createRadialGradient(64,62,6,64,62,52);n.addColorStop(0,"rgba(255, 212, 108, 0.96)"),n.addColorStop(.55,"rgba(218, 142, 42, 0.85)"),n.addColorStop(1,"rgba(130, 68, 14, 0.0)"),t.fillStyle=n,t.beginPath(),t.ellipse(64,62,44,34,-.1,0,Math.PI*2),t.fill();let i=new ln(e);return i.colorSpace=je,this.texturesToWarm.push(i),i}buildProceduralTrunkHabitat(e,t,n){let i=new Ue;i.name=`Habitat_${e}`;let r=yt[e],o=[{geo:new vt(r.trunkRadius*.72,r.trunkRadius*1.15,5.1,14),pos:[0,2.45,0]}];for(let h=0;h<4;h++){let u=h/4*Math.PI*2+.4;o.push({geo:new Vn(r.trunkRadius*.34,1.35,8),pos:[Math.cos(u)*r.trunkRadius*.95,.25,Math.sin(u)*r.trunkRadius*.95],rot:[Math.sin(u)*.65,0,-Math.cos(u)*.65]})}if(e==="hollow"){o.push({geo:new Xr(.22,.068,8,16),pos:[.05,1.06,r.trunkRadius*1.085],scale:[.88,1.28,.85]});let h=new fe(new cs(.21,14),new ft({color:263945}));h.position.set(.05,1.06,r.trunkRadius*1.078),h.scale.set(.84,1.24,1),i.add(h)}let l=new fe(this.mergeStaticParts(o),t);l.name=`TrunkMesh_${e}`,l.castShadow=!0,l.receiveShadow=!0,i.add(l);let a=n.clone();a.onBeforeCompile=n.onBeforeCompile,a.customProgramCacheKey=n.customProgramCacheKey,this.canopyMaterials.push(a),this.treeCanopyMats[e]=a,this.treeCanopyOpacities[e]=this.canopyOpacity;let c=this.buildLeafCanopyCluster(e==="lamp"?2.55:2.35,4.6,a,e==="lamp"?5:7);return this.treeCanopies[e]=c,i.add(c),i}async loadTrees(e){let t=[["ash","assets/models/tree_ash.glb"],["oak","assets/models/tree_oak.glb"],["log","assets/models/tree_log.glb"],["hollow",null],["lamp",null]],n=this.createSapTexture(),i=this.createChewScarTexture(),r=this.createClawScarTexture(),o=this.createBaitTexture(),l=new Ct({map:n,color:16777215,emissive:2756610,emissiveIntensity:.14,roughness:.05,metalness:.02,clearcoat:1,clearcoatRoughness:.03,transparent:!0,opacity:.92,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),a=new qe({map:i,color:14207152,roughness:.92,metalness:0,transparent:!0,opacity:.84,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),c=new qe({map:r,roughness:.88,metalness:0,transparent:!0,opacity:.9,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),h=new Ct({map:o,color:16777215,emissive:12744734,emissiveIntensity:.25,roughness:.1,clearcoat:1,transparent:!0,opacity:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}),u=new ft({visible:!1}),d=new qn,f=d.load("assets/textures/foliage_cluster.webp");f.colorSpace=je,this.texturesToWarm.push(f);let g=new qe({map:f,alphaTest:.22,transparent:!0,opacity:this.canopyOpacity,depthWrite:!0,side:xt,roughness:.88,metalness:0,color:new ne(5667438)});g.onBeforeCompile=_=>{_.fragmentShader=_.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
        #ifdef USE_MAP
          float edgeU = smoothstep(0.0, 0.1, vMapUv.x) * smoothstep(1.0, 0.9, vMapUv.x);
          float edgeV = smoothstep(0.0, 0.1, vMapUv.y) * smoothstep(1.0, 0.9, vMapUv.y);
          diffuseColor.a *= edgeU * edgeV;
        #endif`)},g.customProgramCacheKey=()=>"saplight-canopy-edgefade-v1";let y=new qe({map:this.configurePbrTex(d,"assets/textures/bark_oak_diff.webp",2,3,!0),normalMap:this.configurePbrTex(d,"assets/textures/bark_oak_nor.webp",2,3,!1),normalScale:new ae(1.15,1.15),roughnessMap:this.configurePbrTex(d,"assets/textures/bark_oak_rough.webp",2,3,!1),color:new ne(8945010),roughness:.92,metalness:0}),m=new qe({map:this.configurePbrTex(d,"assets/textures/bark_ash_diff.webp",2,3,!0),normalMap:this.configurePbrTex(d,"assets/textures/bark_ash_nor.webp",2,3,!1),normalScale:new ae(.95,.95),roughnessMap:this.configurePbrTex(d,"assets/textures/bark_ash_rough.webp",2,3,!1),color:new ne(8160382),roughness:.88,metalness:0}),p=new qe({map:this.configurePbrTex(d,"assets/textures/bark_camphor_diff.webp",2,3,!0),normalMap:this.configurePbrTex(d,"assets/textures/bark_camphor_nor.webp",2,3,!1),normalScale:new ae(1.1,1.1),roughnessMap:this.configurePbrTex(d,"assets/textures/bark_camphor_rough.webp",2,3,!1),color:new ne(9076336),roughness:.92,metalness:0});await Promise.all([this.loadRealProps(e),...t.map(async([_,T])=>{let x=yt[_],w;if(T){let ge=await e.loadAsync(T);if(_==="ash"||_==="oak"){let _e=[],$=[];ge.scene.traverse(we=>{if(we instanceof fe){if(we.name.toLowerCase().includes("canopy")){_e.push(we);return}$.push(we)}});for(let we of _e)we.removeFromParent();ge.scene.updateMatrixWorld(!0);let te=$.map(we=>{let rt=we.geometry.clone();return rt.applyMatrix4(we.matrixWorld),{geo:rt}});w=new Ue,w.name=`MergedTree_${_}`;let pe=(_==="ash"?m:y).clone(),oe=new fe(this.mergeStaticParts(te),pe);oe.castShadow=!0,oe.receiveShadow=!0,w.add(oe),this.treeTrunks[_]=oe,this.treeTrunkMats[_]=pe,this.treeTrunkOpacities[_]=1;let Se=g.clone();Se.onBeforeCompile=g.onBeforeCompile,Se.customProgramCacheKey=g.customProgramCacheKey,this.canopyMaterials.push(Se),this.treeCanopyMats[_]=Se,this.treeCanopyOpacities[_]=this.canopyOpacity;let Oe=_==="ash"?this.buildLeafCanopyCluster(2.3,4.6,Se,1):this.buildLeafCanopyCluster(2.9,4.9,Se,3);this.treeCanopies[_]=Oe,w.add(Oe)}else{w=ge.scene;let _e=[];w.traverse($=>{if($ instanceof fe){if($.name.toLowerCase().includes("canopy")){_e.push($);return}$.castShadow=!0,$.receiveShadow=!0;let te=$.material.clone();te.normalMap=y.normalMap,te.normalScale=new ae(.75,.75),$.material=te}});for(let $ of _e)$.removeFromParent()}}else{let ge=(_==="lamp"?p:y).clone();w=this.buildProceduralTrunkHabitat(_,ge,g);let _e=w.getObjectByName(`TrunkMesh_${_}`);_e&&(this.treeTrunks[_]=_e,this.treeTrunkMats[_]=ge,this.treeTrunkOpacities[_]=1)}w.position.set(x.position[0],x.position[1],x.position[2]),w.rotation.y=x.rotY,this.scene.add(w);let A=new fe(new vt(x.colliderRadius*1.15,x.colliderRadius*1.25,_==="log"?1.8:3.8,12),u);A.position.set(x.position[0],x.position[1]+(_==="log"?.9:1.9),x.position[2]),A.userData={treeId:_},this.scene.add(A),this.treeHitMeshes.push(A);let S=new Ue,C=new R(...x.perchPosition),M=new R(...x.perchNormal).normalize(),b=new R(...x.perchUp).normalize(),L=new R().crossVectors(b,M).normalize(),N=new R().crossVectors(M,L).normalize(),U=new Pe().makeBasis(L,N,M);S.position.copy(C).addScaledVector(M,.002),S.quaternion.setFromRotationMatrix(U);let D=new fe(this.mergeStaticParts([{geo:this.createTrunkHuggingPatch(.24,.42,x.trunkRadius,.005),pos:[0,.14,0]},{geo:this.createTrunkHuggingPatch(.14,.28,x.trunkRadius,.004),pos:[-.085,.08,-.008],rot:[0,0,.08]}]),l);S.add(D),this.scene.add(S);let V=this.chewMarkGroups[_];V.position.copy(C).addScaledVector(M,.003),V.quaternion.setFromRotationMatrix(U);let H=new fe(this.createTrunkHuggingPatch(.2,.18,x.trunkRadius,.006),a);H.position.set(.01,.19,0),V.add(H),V.visible=!1,this.scene.add(V);let J=this.clawScarGroups[_];J.position.copy(C).addScaledVector(M,.004),J.quaternion.setFromRotationMatrix(U);let G=new fe(this.createTrunkHuggingPatch(.24,.24,x.trunkRadius,.007),c);G.position.set(-.07,-.05,0),J.add(G),J.visible=!1,this.scene.add(J);let K=this.baitVisualGroups[_];K.position.copy(C).addScaledVector(M,.004),K.quaternion.setFromRotationMatrix(U);let se=new fe(this.createTrunkHuggingPatch(.18,.14,x.trunkRadius,.008),h);se.position.set(.15,-.22,0),K.add(se);let ee=new zn(new Pn({map:this.createSoftGlowTexture("rgba(255, 214, 112, 0.44)","rgba(232, 152, 48, 0.12)"),transparent:!0,depthWrite:!1,blending:Lt}));ee.position.set(.15,-.22,.03),ee.scale.set(.36,.36,1),K.add(ee),K.visible=!1,this.scene.add(K)})])}setChewMarks(e){for(let t of St)this.chewMarkGroups[t].visible=!!e[t]}updateClawScarVisuals(e){for(let t of St)this.clawScarGroups[t].visible=(e[t]??0)>0}updateBaitVisuals(e){let t={banana:14458930,pineapple:15107112,rice_wine:16765562};for(let n of St){let i=e[n],r=this.baitVisualGroups[n];if(r.visible=!!(i&&i.nightsLeft>0),i){let o=r.children[0];o&&o.material instanceof Ct&&o.material.emissive.setHex(t[i.baitId])}}}update(e,t,n,i=!1,r=1/60,o,l){this.streamMat.uniforms.uTime.value=e;let a=i?.18:n?.72:.9;this.canopyOpacity=Ae.lerp(this.canopyOpacity,a,1-Math.exp(-r*(i?7.5:3.2)));let c=!!(o&&l&&!n&&!i),h=0;c&&o&&l&&(this.tmpCamToPlayer.subVectors(l,o),this.tmpCamToPlayer.y+=.95,h=Math.max(.001,this.tmpCamToPlayer.lengthSq()));let u=1-Math.exp(-r*8);for(let f of St){let g=this.treeCanopyMats[f];if(g){let m=a;if(c&&o&&l){let T=yt[f];this.tmpCamToObj.set(T.position[0]-o.x,T.position[1]+4.4-o.y,T.position[2]-o.z);let x=Ae.clamp(this.tmpCamToObj.dot(this.tmpCamToPlayer)/h,.05,.95);this.tmpClosestPt.copy(o).addScaledVector(this.tmpCamToPlayer,x),Math.hypot(T.position[0]-this.tmpClosestPt.x,T.position[2]-this.tmpClosestPt.z)<3.2&&x>.05&&x<.95&&(m=Math.min(m,.14))}let p=this.treeCanopyOpacities[f]??a,_=Ae.lerp(p,m,u);this.treeCanopyOpacities[f]=_,g.opacity=_,g.alphaTest=.22*(_/.9),g.depthWrite=_>.55}let y=this.treeTrunkMats[f];if(y){let m=1;if(c&&o&&l){let x=yt[f];this.tmpCamToObj.set(x.position[0]-o.x,x.position[1]+1.8-o.y,x.position[2]-o.z);let w=this.tmpCamToObj.dot(this.tmpCamToPlayer)/h;w>.05&&w<.92&&(this.tmpClosestPt.copy(o).addScaledVector(this.tmpCamToPlayer,w),Math.hypot(x.position[0]-this.tmpClosestPt.x,x.position[2]-this.tmpClosestPt.z)<1.8&&(m=.22))}let p=this.treeTrunkOpacities[f]??1,_=Ae.lerp(p,m,u);this.treeTrunkOpacities[f]=_;let T=_<.985;y.transparent!==T&&(y.transparent=T,y.needsUpdate=!0),y.opacity=T?_:1,y.depthWrite=_>.85}}let d=.96+.04*Math.sin(e*2.1);this.lampHaloSprite.scale.set(2.9*d,2.9*d,1),this.northLampHalo&&this.northLampHalo.scale.set(2.5*d,2.5*d,1),this.trailheadHaloSprite.scale.set(1.85*d,1.85*d,1);for(let f of ki){let g=this.proximityRings[f.id],y=g.material;if(n)y.opacity=0;else if(t===f.id){y.opacity=.42+.18*Math.sin(e*3.4);let m=1+.04*Math.sin(e*3.4);g.scale.set(m,m,1)}else y.opacity=.12+.04*Math.sin(e*1.6+f.position[0]),g.scale.set(1,1,1)}}};var bl=56,Ml=class{scene;loader;callbacks;runtimes=new Map;hitMeshes=[];trailGeo;trailPositions=new Float32Array(bl*3);trailAlphas=new Float32Array(bl);trailWriteIdx=0;trailEmitAccum=0;captureTarget=null;captureProgress=0;holdingCapture=!1;moonWarinessBonus=0;entryGraceTimer=0;constructor(e,t,n){this.scene=e,this.loader=t,this.callbacks=n,this.trailGeo=new at,this.trailGeo.setAttribute("position",new Ge(this.trailPositions,3)),this.trailGeo.setAttribute("aAlpha",new Ge(this.trailAlphas,1));let i=new st({transparent:!0,depthWrite:!1,blending:Lt,vertexShader:`
        attribute float aAlpha;
        varying float vAlpha;
        void main() {
          vAlpha = aAlpha;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = clamp(42.0 * aAlpha / max(-mv.z, 0.8), 3.0, 44.0);
          gl_Position = projectionMatrix * mv;
        }
      `,fragmentShader:`
        varying float vAlpha;
        void main() {
          float d = length(gl_PointCoord - 0.5) * 2.0;
          float glow = smoothstep(1.0, 0.0, d);
          float a = glow * glow * vAlpha;
          if (a < 0.01) discard;
          gl_FragColor = vec4(1.65, 1.18, 0.52, a);
        }
      `}),r=new di(this.trailGeo,i);r.frustumCulled=!1,r.renderOrder=5,this.scene.add(r)}createWingGlowSprite(){let e=document.createElement("canvas");e.width=64,e.height=64;let t=e.getContext("2d"),n=t.createRadialGradient(32,32,2,32,32,30);n.addColorStop(0,"rgba(255, 224, 140, 0.95)"),n.addColorStop(.45,"rgba(235, 162, 68, 0.42)"),n.addColorStop(1,"rgba(235, 162, 68, 0.0)"),t.fillStyle=n,t.fillRect(0,0,64,64);let i=new ln(e);i.colorSpace=je;let r=new Pn({map:i,transparent:!0,depthWrite:!1,blending:Lt}),o=new zn(r);return o.scale.set(.85,.85,1),o.visible=!1,o}startEntryGrace(e=3){this.entryGraceTimer=Math.max(this.entryGraceTimer,e)}async loadBeetles(e){let t=Array.from(new Set(ht.map(a=>rn[a].modelPath))),n=new Map;await Promise.all(t.map(async a=>{let c=await this.loader.loadAsync(a);n.set(a,c.scene)}));let i=new cn(.32,12,10),r=new ft({visible:!1}),o=new kt(.19,.095);o.translate(.095,0,0);let l=new ft({color:new ne(16176266).multiplyScalar(1.35),transparent:!0,opacity:.72,side:xt,depthWrite:!1});for(let a of ht){let c=rn[a],h=n.get(c.modelPath),u=new Ue;u.name=`Beetle_${a}`;let d=h.clone(!0);d.scale.setScalar(c.scale),d.rotation.x=Math.PI/2,d.updateMatrixWorld(!0);let g=-new nn().setFromObject(d).min.z-.008;d.position.z=g,u.add(d);let y=[],m=[],p=new ne(c.tintHex);d.traverse(L=>{if(L instanceof fe){L.castShadow=!1,L.receiveShadow=!0;let N=L.material,U=!!L.geometry.attributes.color;if(N){let D=N.name==="CrimsonRim"||a==="crimson_edge",V=N.name==="BrokenTip",H=new Ct({color:U?p.clone():N.color.clone().multiply(p),map:N.map??null,roughnessMap:N.roughnessMap??null,normalMap:N.normalMap??null,vertexColors:U,roughness:V?.68:U?.32:.28,metalness:c.rarity==="apex"?.2:.08,clearcoat:V?.08:c.rarity==="apex"?.92:.8,clearcoatRoughness:V?.55:.12,emissive:new ne(c.emissiveHex),emissiveIntensity:c.emissiveIntensity});L.material=H,D&&N.name==="CrimsonRim"?m.push(H):V||y.push(H)}}});let _=this.createWingGlowSprite();_.position.set(0,0,g+.08),u.add(_);let T=new fe(i,r);T.position.set(0,.02,g+.06),T.userData={beetleId:a},u.add(T),this.hitMeshes.push(T);let x=d.getObjectByName("HeadGroup")??null,w=d.getObjectByName("LegsGroup")??null,A=d.getObjectByName("LeftElytron")??null,S=d.getObjectByName("RightElytron")??null,C=d.getObjectByName("LeftWing")??null,M=d.getObjectByName("RightWing")??null;if(!C&&!M){let L=new fe(o,l);L.position.set(-.015,-.01,g+.095),L.scale.x=-1,u.add(L);let N=new fe(o,l);N.position.set(.015,-.01,g+.095),u.add(N),C=L,M=N}C&&(C.visible=!1),M&&(M.visible=!1);let b={id:a,root:u,modelRoot:d,headGroup:x,legsGroup:w,leftElytron:A,rightElytron:S,leftWing:C,rightWing:M,wingGlowSprite:_,hitSphere:T,shellMaterials:y,crimsonMaterials:m,behavior:"FEEDING",alertness:0,lightSensitivity:c.lightSensitivity,skittishness:c.skittishness,baseHeadRotX:x?x.rotation.x:0,baseModelRotX:Math.PI/2,baseModelPosZ:g,baseEmissiveHex:c.emissiveHex,baseEmissiveIntensity:c.emissiveIntensity,fleeTimer:0,fleeDuration:2.35,fleeStartPos:new R,fleeEndPos:new R,fleeTargetTree:e[a].treeId??"ash",animTime:Math.random()*10};this.runtimes.set(a,b),this.scene.add(u)}this.syncFromSave(e)}setMoonWarinessBonus(e){this.moonWarinessBonus=e}getBeetleAtTree(e,t){for(let n of ht){let i=t[n],r=this.runtimes.get(n);if(i.location==="wild"&&i.treeId===e&&r&&r.behavior!=="FLED")return n}return null}placeOnTree(e,t){let n=this.runtimes.get(e);if(!n)return;let i=yt[t],r=new R(...i.perchPosition),o=new R(...i.perchNormal).normalize(),l=new R(...i.perchUp).normalize(),a=new R().crossVectors(l,o).normalize(),c=new R().crossVectors(o,a).normalize(),h=new Pe().makeBasis(a,c,o);n.root.visible=!0,n.root.position.copy(r),n.root.quaternion.setFromRotationMatrix(h),n.root.rotateZ(e.length%2===0?-.07:.09),n.modelRoot.rotation.set(n.baseModelRotX,0,0),n.modelRoot.position.z=n.baseModelPosZ,n.behavior="FEEDING",n.alertness=0,n.fleeTimer=0,n.wingGlowSprite.visible=!1,n.leftWing&&(n.leftWing.visible=!1),n.rightWing&&(n.rightWing.visible=!1),n.leftElytron&&n.leftElytron.rotation.set(0,0,0),n.rightElytron&&n.rightElytron.rotation.set(0,0,0)}syncFromSave(e){for(let t of ht){let n=e[t],i=this.runtimes.get(t);i&&(n.location==="wild"&&n.treeId?(this.placeOnTree(t,n.treeId),i.alertness=Math.min(.28,n.wariness*.22)):(i.root.visible=!1,i.behavior="FEEDING",i.alertness=0,i.fleeTimer=0,i.wingGlowSprite.visible=!1,i.leftWing&&(i.leftWing.visible=!1),i.rightWing&&(i.rightWing.visible=!1)))}this.captureTarget=null,this.captureProgress=0,this.holdingCapture=!1}syncSingle(e,t){let n=this.runtimes.get(e);n&&(t.location==="wild"&&t.treeId?(this.placeOnTree(e,t.treeId),n.alertness=Math.min(.28,t.wariness*.22)):(n.root.visible=!1,n.behavior="FEEDING",n.alertness=0,n.fleeTimer=0,n.wingGlowSprite.visible=!1,n.leftWing&&(n.leftWing.visible=!1),n.rightWing&&(n.rightWing.visible=!1)),this.captureTarget===e&&(this.captureTarget=null,this.captureProgress=0,this.holdingCapture=!1))}getWorldPosition(e){let t=this.runtimes.get(e);return t?t.root.position.clone():new R}getBehavior(e){return this.runtimes.get(e)?.behavior??"FEEDING"}getAlertness(e){return this.runtimes.get(e)?.alertness??0}setCaptureTarget(e){this.captureTarget=e,this.captureProgress=0,this.holdingCapture=!1}resetAlertness(e){let t=this.runtimes.get(e);t&&(t.alertness=0,t.behavior="FEEDING")}setHoldingCapture(e){this.holdingCapture=e}getCaptureProgress(){return this.captureProgress}pickUnoccupiedTree(e,t,n){let i=new Set;for(let l of ht){if(l===t)continue;let a=n[l];a.location==="wild"&&a.treeId&&i.add(a.treeId)}let o=St.filter(l=>l!==e).filter(l=>!i.has(l));return o.length>0?o[Math.floor(Math.random()*o.length)]:null}triggerFlee(e,t){if(e.behavior==="FLED")return;let n=t[e.id].treeId??"ash",i=this.pickUnoccupiedTree(n,e.id,t);if(e.behavior="FLED",e.alertness=1,e.fleeTimer=0,e.fleeStartPos.copy(e.root.position),e.fleeTargetTree=i,i)e.fleeEndPos.set(...yt[i].perchPosition);else{let r=e.id.length%2===0?1:-1;e.fleeEndPos.set(e.fleeStartPos.x+r*11.5,e.fleeStartPos.y+6.5,Math.min(-15.5,e.fleeStartPos.z-9.5))}e.wingGlowSprite.visible=!0,e.leftWing&&(e.leftWing.visible=!0),e.rightWing&&(e.rightWing.visible=!0),this.captureTarget===e.id&&(this.captureProgress=0,this.holdingCapture=!1),this.callbacks.onFled(e.id,n,i,e.fleeStartPos.clone())}update(e,t,n,i,r,o=null){r&&this.entryGraceTimer>0&&(this.entryGraceTimer=Math.max(0,this.entryGraceTimer-e));for(let a=0;a<bl;a++)this.trailAlphas[a]=Math.max(0,this.trailAlphas[a]-e*.62);let l=new R;for(let a of this.runtimes.values()){let c=n[a.id];if(!a.root.visible||c.location!=="wild"||!c.treeId&&a.behavior!=="FLED")continue;if(a.animTime+=e,a.behavior==="FLED"){a.fleeTimer+=e;let T=Math.min(1,a.fleeTimer/a.fleeDuration),x=T<.5?2*T*T:1-Math.pow(-2*T+2,2)/2,w=new R().lerpVectors(a.fleeStartPos,a.fleeEndPos,x);w.y+=Math.sin(x*Math.PI)*4.35;let A=a.id.length%2===0?1:-1;w.x+=Math.sin(x*Math.PI)*1.15*A;let S=Math.min(1,x+.02),C=new R().lerpVectors(a.fleeStartPos,a.fleeEndPos,S);C.y+=Math.sin(S*Math.PI)*4.35,C.x+=Math.sin(S*Math.PI)*1.15*A,a.root.position.copy(w),a.root.lookAt(C),a.leftElytron&&(a.leftElytron.rotation.z=-.62,a.leftElytron.rotation.x=.28),a.rightElytron&&(a.rightElytron.rotation.z=.62,a.rightElytron.rotation.x=.28);let M=Math.sin(a.animTime*95)*.58;a.leftWing&&(a.leftWing.rotation.z=-.95+M),a.rightWing&&(a.rightWing.rotation.z=.95-M);let b=1.05+.4*Math.sin(a.animTime*42);if(a.wingGlowSprite.scale.set(1.55*b,1.55*b,1),this.trailEmitAccum+=e,this.trailEmitAccum>=.024){this.trailEmitAccum=0;let L=this.trailWriteIdx%bl;this.trailPositions[L*3]=w.x+(Math.random()-.5)*.14,this.trailPositions[L*3+1]=w.y+(Math.random()-.5)*.14,this.trailPositions[L*3+2]=w.z+(Math.random()-.5)*.14,this.trailAlphas[L]=1,this.trailWriteIdx++}this.callbacks.onFleeFlightProgress?.(a.id,w),T>=1&&(a.fleeTargetTree?this.placeOnTree(a.id,a.fleeTargetTree):(a.root.visible=!1,a.behavior="FEEDING",a.alertness=0,a.fleeTimer=0,a.wingGlowSprite.visible=!1,a.leftWing&&(a.leftWing.visible=!1),a.rightWing&&(a.rightWing.visible=!1)),this.callbacks.onFleeLanded?.(a.id,a.fleeTargetTree));continue}let h=0,u=1;if(r){l.subVectors(a.root.position,t.origin);let T=l.length(),w=l.clone().normalize().dot(t.direction),A=i===c.treeId;if(A?w>.82&&T<3:w>.9&&T<3.2){if(!c.spottedThisNight&&A){let M=c.everSpotted;c.spottedThisNight=!0,c.everSpotted=!0,this.callbacks.onSpotted(a.id,M)}!(o===a.id)&&this.entryGraceTimer<=0&&t.mode==="white"&&A&&w>.86&&(h=Ae.clamp((w-.86)/(.985-.86),0,1),u=Ae.lerp(1,.35,Ae.clamp((T-.9)/2,0,1)))}}let d=1+c.wariness*.65+this.moonWarinessBonus,f=a.behavior;if(h>.05){let T=(.3+.7*h)*u;a.alertness=Math.min(1,a.alertness+e*a.lightSensitivity*T*d)}else{let T=t.mode==="red"?.56:.24;a.alertness=Math.max(0,a.alertness-e*T)}if(r&&this.captureTarget===a.id&&(this.holdingCapture?a.behavior==="FEEDING"?(this.captureProgress=Math.min(1,this.captureProgress+e*.34),t.mode==="white"&&(a.alertness=Math.min(1,a.alertness+e*.32*a.skittishness)),this.captureProgress>=1&&(this.holdingCapture=!1,this.captureProgress=1,this.callbacks.onCaptured(a.id))):a.behavior==="ALERT"&&(a.alertness=Math.min(1,a.alertness+e*.98*a.skittishness),this.captureProgress=Math.max(0,this.captureProgress-e*.4)):this.captureProgress=Math.max(0,this.captureProgress-e*.22)),a.alertness>=.98){this.triggerFlee(a,n);continue}else a.alertness>=.42?(a.behavior="ALERT",f!=="ALERT"&&this.callbacks.onAlertStart(a.id)):a.alertness<=.3&&(a.behavior="FEEDING");let g=a.behavior==="ALERT",y=Ae.clamp((a.alertness-.1)/.32,0,1),m=g?a.baseModelRotX-.16+Math.sin(a.animTime*24)*.014:a.baseModelRotX+.03*Math.sin(a.animTime*2.1)+y*-.08,p=g?0:Math.sin(a.animTime*1.4)*.035;a.modelRoot.rotation.x=Ae.lerp(a.modelRoot.rotation.x,m,1-Math.exp(-e*(g?12:5))),a.modelRoot.rotation.z=Ae.lerp(a.modelRoot.rotation.z,p,1-Math.exp(-e*4)),a.modelRoot.position.z=a.baseModelPosZ+(g?.022:0);let _=g?.065+.045*(.5+.5*Math.sin(a.animTime*8)):0;for(let T of a.shellMaterials)_>0?(T.emissive.setHex(10109460),T.emissiveIntensity=_):(T.emissive.setHex(a.baseEmissiveHex),T.emissiveIntensity=a.baseEmissiveIntensity);for(let T of a.crimsonMaterials)T.emissive.setHex(2753544),T.emissiveIntensity=g?.15:.1}this.trailGeo.attributes.position.needsUpdate=!0,this.trailGeo.attributes.aAlpha.needsUpdate=!0}};async function Sh(s){let e=new Blob([s],{type:"image/webp"}),t=await createImageBitmap(e,{premultiplyAlpha:"none",colorSpaceConversion:"none"}),n=new Et(t);return n.flipY=!1,n.colorSpace=je,n.anisotropy=4,n.needsUpdate=!0,n}function sx(){let s=document.createElement("canvas");s.width=1024,s.height=1024;let e=s.getContext("2d");e.fillStyle="#3f4c3a",e.fillRect(0,0,1024,1024);let t=e.createLinearGradient(0,0,0,512);t.addColorStop(0,"#5d6b4e"),t.addColorStop(.65,"#4b5940"),t.addColorStop(1,"#3a4632"),e.fillStyle=t,e.fillRect(0,0,1024,512),e.fillStyle="rgba(255,255,245,0.028)";for(let o=0;o<512;o+=6)e.fillRect(0,o,1024,1);e.fillStyle="#384330",e.fillRect(246,0,20,480),e.fillStyle="#6c7a5b",e.fillRect(140,175,74,56),e.fillRect(298,175,74,56),e.fillStyle="#c89b52",e.fillRect(236,445,40,14),e.fillRect(748,220,40,10),e.fillStyle="#2d241c",e.fillRect(160,0,26,420),e.fillRect(326,0,26,420),e.fillRect(670,0,26,420),e.fillRect(838,0,26,420);let n=e.createLinearGradient(0,512,0,768);n.addColorStop(0,"#2c3336"),n.addColorStop(1,"#21272a"),e.fillStyle=n,e.fillRect(0,512,1024,256),e.fillStyle="#4a3525",e.fillRect(0,512,1024,26),e.fillStyle="#c49d56",e.fillRect(244,515,24,20);let i=(o,l)=>{e.fillStyle=l,e.fillRect(o*128,768,128,128)};i(0,"#36412f"),i(1,"#36412f"),i(2,"#1d2326"),e.fillStyle="#c6bba5",e.fillRect(384,768,128,128),e.fillStyle="#7a4f30",e.fillRect(384,768,128,28),e.fillStyle="#4b5940",e.fillRect(384,804,128,14),e.fillStyle="#4e3727",e.fillRect(512,768,256,128),e.fillStyle="#664833",e.fillRect(512,796,256,40),e.fillStyle="#1b1d1f",e.fillRect(768,768,128,128);let r=new ln(s);return r.flipY=!1,r.colorSpace=je,r.anisotropy=4,r.needsUpdate=!0,r}var Tl=class s{root=new Ue;flashlightMount=new it;torchLensMat;bones=[];restQuat=[];restPos=[];human;faceMesh;blinkIdx;hairBoneRoots=[];elapsed=0;walkCycle=0;moveBlend=0;blinkTimer=2.6;blinkAmount=0;headLookYaw=0;tmpQ=new Zt;tmpE=new Pt(0,0,0,"YXZ");constructor(e,t,n,i,r,o){this.bones=t,this.human=n,this.faceMesh=r,this.torchLensMat=o,this.blinkIdx=r.morphTargetDictionary?.blink??-1;for(let l of t)this.restQuat.push(l.quaternion.clone()),this.restPos.push(l.position.clone());i.forEach((l,a)=>{let c=t[l.root];c&&this.hairBoneRoots.push({bone:c,rest:c.quaternion.clone(),phase:a*1.1})}),this.root.add(e)}static attachAccessories(e,t,n){let i=e[t.head];if(i){let a=new Ue;a.name="ExplorerHat";let c=new qe({color:3885368,roughness:.9,metalness:0}),h=new qe({color:9264688,roughness:.72}),u=new vt(.155,.215,.018,22,1,!1);u.rotateX(-.04),u.translate(0,.175,-.004);let d=new vt(.108,.125,.125,20);d.translate(0,.237,-.004);let f=fr([u.toNonIndexed(),d.toNonIndexed()],!1);u.dispose(),d.dispose();let g=new fe(f,c);g.castShadow=!0,a.add(g);let y=new fe(new vt(.124,.127,.022,20),h);y.position.set(0,.191,-.004),a.add(y),i.add(a)}let r=e[t.upperChest]??e[t.chest];if(r){let a=new Ue;a.name="ExplorerBackpack",a.position.set(0,-.05,-.175);let c=new qe({color:6048824,roughness:.92}),h=new qe({color:3877406,roughness:.75}),u=new qe({color:3033671,roughness:.88}),d=new an(.27,.36,.15),f=new an(.19,.13,.06);f.translate(0,-.06,-.095);let g=fr([d.toNonIndexed(),f.toNonIndexed()],!1);d.dispose(),f.dispose();let y=new fe(g,c);y.castShadow=!0,y.receiveShadow=!0,a.add(y);let m=new fe(new an(.28,.09,.165),h);m.position.set(0,.155,-.005),a.add(m);let p=new fe(new vt(.055,.055,.3,12),u);p.rotation.z=Math.PI/2,p.position.set(0,-.21,-.02),a.add(p);let _=new fe(new cn(.024,10,8),new qe({color:16762998,emissive:16752440,emissiveIntensity:.55,roughness:.3}));_.position.set(.12,-.11,-.095),a.add(_),r.add(a)}let o=new qe({color:16054783,emissive:16054783,emissiveIntensity:1.5,roughness:.15}),l=e[t.rightHand];if(l){let a=new Ue;a.name="ExplorerFlashlight",a.position.set(-.078,-.03,.012),a.rotation.set(Math.PI/2,0,0);let c=new qe({color:2501682,roughness:.38,metalness:.78}),h=new vt(.019,.017,.145,12),u=new vt(.032,.022,.052,14);u.translate(0,.09,0);let d=fr([h.toNonIndexed(),u.toNonIndexed()],!1);h.dispose(),u.dispose();let f=new fe(d,c);a.add(f);let g=new fe(new cs(.028,14),o);g.rotation.x=-Math.PI/2,g.position.y=.118,a.add(g),n.position.set(0,.128,0),a.add(n),l.add(a)}return o}static async load(e="assets/models/explorer_vroid.bin"){let t=await fetch(e);if(!t.ok)throw new Error(`Failed to fetch explorer model: HTTP ${t.status}`);let n=await t.arrayBuffer(),i=new DataView(n),r=String.fromCharCode(i.getUint8(0),i.getUint8(1),i.getUint8(2),i.getUint8(3));if(r!=="PBM1")throw new Error(`Invalid explorer PBM1 header: ${r}`);let o=i.getUint32(4,!0),l=JSON.parse(new TextDecoder().decode(new Uint8Array(n,8,o))),a=8+o,c={};for(let D of["skin","cloth","face","hair"]){let V=l.meshes[D],H=new at,J=new Int16Array(n,a+V.pos[0],V.nv*3),G=new Float32Array(J.length);for(let ee=0;ee<G.length;ee++)G[ee]=J[ee]/32767*l.Q;H.setAttribute("position",new Ge(G,3));let K=new Int8Array(n,a+V.nor[0],V.nv*3),se=new Float32Array(K.length);for(let ee=0;ee<se.length;ee++)se[ee]=K[ee]/127;if(H.setAttribute("normal",new Ge(se,3)),H.setAttribute("uv",new Ge(new Uint16Array(n,a+V.uv[0],V.nv*2),2,!0)),H.setAttribute("skinIndex",new Ge(new Uint8Array(n,a+V.joi[0],V.nv*4),4)),H.setAttribute("skinWeight",new Ge(new Uint8Array(n,a+V.wei[0],V.nv*4),4,!0)),H.setIndex(new Ge(new Uint16Array(n,a+V.idx[0],V.nf*3),1)),V.morphs){let ee=Object.keys(V.morphs);H.morphTargetsRelative=!0,H.morphAttributes.position=ee.map(ge=>{let _e=new Int16Array(n,a+V.morphs[ge][0],V.nv*3),$=new Float32Array(_e.length);for(let te=0;te<$.length;te++)$[te]=_e[te]/32767*l.MQ;return new Ge($,3)})}H.boundingSphere=new $t(new R(0,1,0),2.2),c[D]=H}let h=D=>new Uint8Array(n,a+D[0],D[1]),[u,d,f]=await Promise.all([Sh(h(l.tex.skin)),Sh(h(l.tex.face)),Sh(h(l.tex.hair))]),g=sx(),y=l.joints.map(D=>{let V=new Bi;return V.name=D.n,V.position.set(D.t[0],D.t[1],D.t[2]),V}),m=[];l.joints.forEach((D,V)=>{D.p>=0&&y[D.p]?y[D.p].add(y[V]):m.push(y[V])});let p=new Ue;for(let D of m)p.add(D);p.updateMatrixWorld(!0);let _=new as(y),T=new qe({map:u,roughness:.78,metalness:0,envMapIntensity:.72}),x=new qe({map:g,roughness:.88,metalness:.02,envMapIntensity:.68}),w=new qe({map:d,roughness:.76,metalness:0,transparent:!0,alphaTest:.25,envMapIntensity:.7}),A=new qe({map:f,color:new ne(3813933),roughness:.56,metalness:.04,side:xt,alphaTest:.28,envMapIntensity:.85}),S=(D,V,H,J=!0)=>{let G=new os(D,V);return G.name=H,G.castShadow=J,G.receiveShadow=!0,G.frustumCulled=!1,G.bind(_),G},C=S(c.skin,T,"ExplorerSkin",!0),M=S(c.cloth,x,"ExplorerCloth",!0),b=S(c.face,w,"ExplorerFace",!1);l.meshes.face.morphs&&(b.morphTargetDictionary={},b.morphTargetInfluences=[],Object.keys(l.meshes.face.morphs).forEach((D,V)=>{b.morphTargetDictionary[D]=V,b.morphTargetInfluences.push(0)}));let L=S(c.hair,A,"ExplorerHair",!1);p.add(C,M,b,L);let N=new s(p,y,l.human,l.springs,b,new qe),U=s.attachAccessories(y,l.human,N.flashlightMount);return N.torchLensMat=U,N.update(.016,0,2.55,0),N}setBoneOffset(e,t,n,i){let r=this.human[e];if(r===void 0)return;let o=this.bones[r];o&&(this.tmpE.set(t,n,i,"YXZ"),this.tmpQ.setFromEuler(this.tmpE),o.quaternion.copy(this.restQuat[r]).multiply(this.tmpQ))}setVisible(e){this.root.visible=e}setTorchColorTint(e){this.torchLensMat.emissive.copy(e),this.torchLensMat.color.copy(e)}getFlashlightWorldPosition(e){return this.root.updateWorldMatrix(!0,!0),this.flashlightMount.getWorldPosition(e)}update(e,t,n,i){this.elapsed+=e;let r=Ae.clamp(t/Math.max(.1,n),0,1);this.moveBlend=Ae.lerp(this.moveBlend,r,1-Math.exp(-e*10)),t>.04&&(this.walkCycle+=e*(2.6+r*4.4));let o=Math.sin(this.walkCycle),l=Math.cos(this.walkCycle),a=this.moveBlend,c=Math.sin(this.elapsed*2.1),h=this.human.hips;if(h!==void 0){let _=Math.abs(o)*.036*a+c*.006;this.bones[h].position.y=this.restPos[h].y+_,this.setBoneOffset("hips",.03*a,o*.08*a,-l*.03*a)}this.setBoneOffset("spine",.05*a+c*.015,-o*.06*a,0),this.setBoneOffset("chest",.03*a+c*.018,-o*.04*a,0);let u=Ae.clamp(i,-.55,.55);this.headLookYaw=Ae.lerp(this.headLookYaw,u,1-Math.exp(-e*4.2)),this.setBoneOffset("head",-.05*a+c*.01,this.headLookYaw,0);let d=.52*a,f=-o*d,g=o*d,y=Math.max(0,l*.68+.14)*a+.05,m=Math.max(0,-l*.68+.14)*a+.05;this.setBoneOffset("leftUpperLeg",f,0,.025),this.setBoneOffset("leftLowerLeg",y,0,0),this.setBoneOffset("leftFoot",-f*.25-y*.35,0,0),this.setBoneOffset("rightUpperLeg",g,0,-.025),this.setBoneOffset("rightLowerLeg",m,0,0),this.setBoneOffset("rightFoot",-g*.25-m*.35,0,0),this.setBoneOffset("leftUpperArm",o*.36*a,0,-1.42+c*.012),this.setBoneOffset("leftLowerArm",-.18-Math.max(0,-o)*.22*a,0,0);let p=Math.sin(this.walkCycle*2)*.02*a;this.setBoneOffset("rightUpperArm",-.14+p,0,1.36),this.setBoneOffset("rightLowerArm",0,.52-p,0),this.setBoneOffset("rightHand",0,-.72,0);for(let _ of["Index","Middle","Ring","Little"])this.setBoneOffset(`right${_}Proximal`,0,0,.9),this.setBoneOffset(`right${_}Intermediate`,0,0,1.2),this.setBoneOffset(`right${_}Distal`,0,0,.55);this.setBoneOffset("rightThumbProximal",0,0,.45),this.setBoneOffset("rightThumbIntermediate",0,-.35,.35);for(let _ of this.hairBoneRoots){let T=Math.sin(this.elapsed*2.8+_.phase)*(.04+.06*a);this.tmpE.set(T*.6,0,T*.35,"YXZ"),this.tmpQ.setFromEuler(this.tmpE),_.bone.quaternion.copy(_.rest).multiply(this.tmpQ)}if(this.blinkIdx>=0&&this.faceMesh.morphTargetInfluences){this.blinkTimer-=e,this.blinkTimer<=0&&(this.blinkTimer=2.8+Math.random()*2.4);let T=this.blinkTimer<.16?Math.sin(this.blinkTimer/.16*Math.PI):0;this.blinkAmount=Ae.lerp(this.blinkAmount,T,1-Math.exp(-e*26)),this.faceMesh.morphTargetInfluences[this.blinkIdx]=this.blinkAmount}}};var Ff=.01,El=class{explorerGroup=new Ue;scene;camera;map;callbacks;explorerRig=null;contactShadow;walkRing;walkRingFade=0;pos=new R(0,0,9.6);vel=new ae(0,0);facingYaw=Math.PI;surface="gravel";walkCycle=0;stepAccum=0;moveInput=new ae(0,0);walkQueue=[];pendingInteractTree=null;walkBestDist=1/0;walkStallTime=0;mode="exploration";titleOrbit=!0;camPosCurrent=new R(2.8,6.8,15.6);camLookCurrent=new R(0,1,7.6);activeTreeId=null;nearbyTreeId=null;macroTargetPos=new R;macroTargetLook=new R;macroYawOffset=0;macroPitchOffset=0;targetMacroYaw=0;targetMacroPitch=0;handApproach=0;macroBlend=0;fleeWatchTimer=0;fleeWatchDuration=2.6;fleeFocusPos=new R;beamOrigin=new R;beamDir=new R(0,-.15,-1);elapsed=0;aspect=.56;constructor(e,t,n,i){this.scene=e,this.camera=t,this.map=n,this.callbacks=i,this.pos.y=pr(this.pos.x,this.pos.z),this.explorerGroup.position.copy(this.pos),this.explorerGroup.rotation.y=this.facingYaw,this.scene.add(this.explorerGroup),this.contactShadow=this.buildContactShadow(),this.explorerGroup.add(this.contactShadow),this.walkRing=this.buildWalkTargetRing(),this.scene.add(this.walkRing)}buildContactShadow(){let e=new kt(1.15,1.15);e.rotateX(-Math.PI/2);let t=new st({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,uniforms:{uOpacity:{value:.46}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform float uOpacity;
        varying vec2 vUv;
        void main() {
          float d = length(vUv - 0.5) * 2.0;
          float alpha = (1.0 - smoothstep(0.15, 1.0, d)) * uOpacity;
          gl_FragColor = vec4(0.02, 0.04, 0.07, alpha);
        }
      `}),n=new fe(e,t);return n.position.y=.03,n}buildWalkTargetRing(){let e=new hs(.24,.36,28);e.rotateX(-Math.PI/2);let t=new ft({color:15780222,transparent:!0,opacity:0,depthWrite:!1,blending:Lt}),n=new fe(e,t);return n.renderOrder=3,n}async loadExplorer(e){let t=await Tl.load("assets/models/explorer_vroid.bin");this.explorerRig=t,this.explorerGroup.add(t.root)}setAspect(e){this.aspect=e}setTitleMode(e){this.titleOrbit=e,e||(this.mode="exploration")}getMode(){return this.mode}isInMacro(){return this.mode==="macro"}getActiveTree(){return this.activeTreeId}getNearbyTree(){return this.nearbyTreeId}getExplorerPosition(){return this.pos}getPlayerDebug(){return{x:Math.round(this.pos.x*100)/100,y:Math.round(this.pos.y*100)/100,z:Math.round(this.pos.z*100)/100,yaw:Math.round(this.facingYaw*100)/100,moving:this.vel.lengthSq()>.04,surface:this.surface}}isWalking(){return this.walkQueue.length>0}setMoveInput(e,t){this.moveInput.set(e,t),this.moveInput.lengthSq()>Ff&&(this.walkQueue.length=0,this.pendingInteractTree=null)}setWalkDestination(e,t,n=null){if(this.mode!=="exploration")return;this.walkQueue.length=0,this.pendingInteractTree=n;for(let r of this.map.findPath(this.pos.x,this.pos.z,e,t))this.walkQueue.push(new ae(r.x,r.z));this.walkBestDist=1/0,this.walkStallTime=0;let i=this.walkQueue[this.walkQueue.length-1];i&&(this.walkRing.position.set(i.x,pr(i.x,i.y)+.06,i.y),this.walkRingFade=1)}walkToTree(e){let t=yt[e];this.setWalkDestination(t.standSpot[0],t.standSpot[2],e)}teleportNearTree(e){let t=yt[e];this.walkQueue.length=0,this.pendingInteractTree=null,this.pos.set(t.standSpot[0],pr(t.standSpot[0],t.standSpot[2]),t.standSpot[2]),this.facingYaw=Math.atan2(t.position[0]-this.pos.x,t.position[2]-this.pos.z),this.explorerGroup.position.copy(this.pos),this.explorerGroup.rotation.y=this.facingYaw,this.updateNearbyTree()}enterMacro(e,t){this.activeTreeId=e,this.mode="macro",this.walkQueue.length=0,this.pendingInteractTree=null,this.vel.set(0,0);let n=yt[e];this.facingYaw=Math.atan2(n.position[0]-this.pos.x,n.position[2]-this.pos.z);let i=new R(...n.perchNormal).normalize(),r=new R(...n.perchUp).normalize(),o=new R().crossVectors(r,i).normalize(),l=e==="log"?.04:.16;this.macroTargetLook.copy(t).addScaledVector(r,.03),this.macroTargetPos.copy(t).addScaledVector(i,n.macroDistance).addScaledVector(o,l).addScaledVector(r,.13),this.targetMacroYaw=0,this.targetMacroPitch=0,this.macroYawOffset=0,this.macroPitchOffset=0,this.handApproach=0}exitMacro(){this.mode==="macro"&&(this.mode="exploration",this.activeTreeId=null,this.handApproach=0)}startFleeWatch(e,t=2.65){this.mode="flee_watch",this.activeTreeId=null,this.handApproach=0,this.fleeWatchTimer=0,this.fleeWatchDuration=t,this.fleeFocusPos.copy(e)}updateFleeWatchTarget(e){this.mode==="flee_watch"&&this.fleeFocusPos.copy(e)}panMacro(e,t){this.mode==="macro"&&(this.targetMacroYaw=Ae.clamp(this.targetMacroYaw-e*.92,-.34,.34),this.targetMacroPitch=Ae.clamp(this.targetMacroPitch-t*.78,-.24,.24))}resetMacroView(){this.targetMacroYaw=0,this.targetMacroPitch=0,this.handApproach=0}setHandApproach(e){this.handApproach=Ae.clamp(e,0,1)}setTorchColorTint(e){this.explorerRig?.setTorchColorTint(e)}getFlashlightPose(){return{origin:this.beamOrigin,direction:this.beamDir}}updateNearbyTree(){let e=null,t=1/0;for(let n of ki){let i=Math.hypot(this.pos.x-n.position[0],this.pos.z-n.position[2]);i<=n.interactRadius&&i<t&&(t=i,e=n.id)}this.nearbyTreeId=e}update(e){this.elapsed+=e;let t=2.55,n=0,i=0;if(!this.titleOrbit&&this.mode==="exploration"){if(this.moveInput.lengthSq()>Ff){let h=new R;this.camera.getWorldDirection(h),h.y=0,h.lengthSq()<1e-4&&h.set(0,0,-1),h.normalize();let u=new R(-h.z,0,h.x),d=Math.min(1,this.moveInput.length()),f=this.moveInput.x,g=this.moveInput.y;n=(u.x*f-h.x*g)*t*d,i=(u.z*f-h.z*g)*t*d}else if(this.walkQueue.length>0){let h=this.walkQueue[0],u=h.x-this.pos.x,d=h.y-this.pos.z,f=Math.hypot(u,d),g=this.walkQueue.length===1;if(f<this.walkBestDist-.02?(this.walkBestDist=f,this.walkStallTime=0):this.walkStallTime+=e,f<(g?.15:.22)){if(this.walkQueue.shift(),this.walkBestDist=1/0,this.walkStallTime=0,this.walkQueue.length===0&&this.pendingInteractTree){let y=this.pendingInteractTree;this.pendingInteractTree=null;let m=yt[y];Math.hypot(this.pos.x-m.position[0],this.pos.z-m.position[2])<=m.interactRadius&&this.callbacks.onArriveAtTree?.(y)}}else if(this.walkStallTime>1.5)this.walkQueue.length=0,this.pendingInteractTree=null;else{let y=g?Math.min(1,Math.max(.25,f/.85)):1;n=u/f*t*y,i=d/f*t*y}}}let r=1-Math.exp(-e*11);this.vel.x=Ae.lerp(this.vel.x,n,r),this.vel.y=Ae.lerp(this.vel.y,i,r);let o=this.vel.length();if(o>.03){let h=this.pos.x+this.vel.x*e,u=this.pos.z+this.vel.y*e,d=this.map.resolveMovement(this.pos.x,this.pos.z,h,u);this.pos.x=d.x,this.pos.z=d.z,this.surface=d.surface,this.pos.y=pr(this.pos.x,this.pos.z);let g=Math.atan2(this.vel.x,this.vel.y)-this.facingYaw;for(;g>Math.PI;)g-=Math.PI*2;for(;g<-Math.PI;)g+=Math.PI*2;this.facingYaw+=g*(1-Math.exp(-e*12)),this.walkCycle+=e*o*3.8,this.stepAccum+=e*o,this.stepAccum>=.92&&(this.stepAccum=0,this.callbacks.onStep(this.surface))}else this.pos.y=pr(this.pos.x,this.pos.z);this.explorerGroup.position.copy(this.pos),this.explorerGroup.rotation.y=this.facingYaw;let l=0;if(this.nearbyTreeId){let h=yt[this.nearbyTreeId];for(l=Math.atan2(h.position[0]-this.pos.x,h.position[2]-this.pos.z)-this.facingYaw;l>Math.PI;)l-=Math.PI*2;for(;l<-Math.PI;)l+=Math.PI*2}if(this.explorerRig?.update(e,o,t,l),this.walkRingFade>0){this.walkRingFade=Math.max(0,this.walkRingFade-e*1.15);let h=this.walkRing.material;h.opacity=this.walkRingFade*.58;let u=1+(1-this.walkRingFade)*.45;this.walkRing.scale.set(u,u,1)}this.updateNearbyTree();let a=this.mode==="macro"?1:0;this.macroBlend=Ae.lerp(this.macroBlend,a,1-Math.exp(-e*5.2)),this.explorerRig?.setVisible(this.macroBlend<.72),this.contactShadow.visible=this.macroBlend<.72;let c=1-Math.exp(-e*4.4);if(this.titleOrbit){let h=Math.sin(this.elapsed*.24)*1.1;this.camPosCurrent.set(2.2+h,5.4+Math.sin(this.elapsed*.35)*.16,12.6),this.camLookCurrent.set(-.4+h*.3,1.35,2.2),this.camera.position.copy(this.camPosCurrent),this.camera.lookAt(this.camLookCurrent)}else if(this.mode==="macro"){let h=1-Math.exp(-e*9);this.camPosCurrent.lerp(this.macroTargetPos,1-Math.exp(-e*5)),this.camLookCurrent.lerp(this.macroTargetLook,1-Math.exp(-e*5.4)),this.macroYawOffset=Ae.lerp(this.macroYawOffset,this.targetMacroYaw,h),this.macroPitchOffset=Ae.lerp(this.macroPitchOffset,this.targetMacroPitch,h);let u=Math.sin(this.elapsed*1.4)*.004,d=Math.cos(this.elapsed*.9)*.003,f=new R().subVectors(this.camLookCurrent,this.camPosCurrent).normalize().multiplyScalar(this.handApproach*.11);this.camera.position.copy(this.camPosCurrent).add(f),this.camera.position.x+=d,this.camera.position.y+=u;let g=new R().subVectors(this.camLookCurrent,this.camera.position).normalize(),y=new Pt(this.macroPitchOffset,this.macroYawOffset,0,"YXZ");g.applyEuler(y);let m=this.camera.position.clone().add(g);this.camera.lookAt(m)}else if(this.mode==="flee_watch"){this.fleeWatchTimer+=e;let h=new R().lerpVectors(this.pos,this.fleeFocusPos,.58),u=this.aspect<.78?1.18:1,d=new R(h.x+2.8*u,h.y+8.6*u,h.z+8.4*u),f=new R(h.x,h.y+1.2,h.z);this.camPosCurrent.lerp(d,1-Math.exp(-e*3.8)),this.camLookCurrent.lerp(f,1-Math.exp(-e*4.6)),this.camera.position.copy(this.camPosCurrent),this.camera.lookAt(this.camLookCurrent),this.fleeWatchTimer>=this.fleeWatchDuration&&(this.mode="exploration")}else{let h=Math.sin(this.facingYaw),u=Math.cos(this.facingYaw),d=this.aspect<.78?1.12:.94,f=new R(this.pos.x+1.35*d+h*.65,this.pos.y+7.4*d,this.pos.z+7.1*d+u*.55),g=new R(this.pos.x+h*1.45,this.pos.y+.95,this.pos.z+u*1.45);this.camPosCurrent.lerp(f,c),this.camLookCurrent.lerp(g,c),this.camera.position.copy(this.camPosCurrent),this.camera.lookAt(this.camLookCurrent)}if(this.macroBlend>.5){let h=new R(1,0,0).applyQuaternion(this.camera.quaternion),u=new R(0,1,0).applyQuaternion(this.camera.quaternion),d=new R(0,0,-1).applyQuaternion(this.camera.quaternion);this.beamOrigin.copy(this.camera.position).addScaledVector(h,.22).addScaledVector(u,.14).addScaledVector(d,.08),this.beamDir.copy(d).normalize()}else{let h=Math.sin(this.facingYaw),u=Math.cos(this.facingYaw);this.explorerRig?this.explorerRig.getFlashlightWorldPosition(this.beamOrigin):this.beamOrigin.set(this.pos.x+h*.35,this.pos.y+1.05,this.pos.z+u*.35),this.beamDir.set(h,-.08,u).normalize()}}};var _n={banana:{id:"banana",nameZh:"\u719F\u900F\u8549\u6CE5",price:30,nights:2,desc:"\u963F\u73E0\u59E8\u6311\u51FA\u7684\u719F\u6210\u65D7\u5C71\u9999\u8549\uFF0C\u9999\u6C23\u6EAB\u6F64\uFF0C\u7368\u89D2\u4ED9\u6700\u611B\u3002"},pineapple:{id:"pineapple",nameZh:"\u9ED1\u7CD6\u767C\u9175\u9CF3\u68A8",price:60,nights:2,desc:"\u571F\u9CF3\u68A8\u62CC\u9ED1\u7CD6\u975C\u7F6E\u5169\u65E5\uFF0C\u9178\u751C\u6FC3\u70C8\uFF0C\u7279\u5225\u5438\u5F15\u936C\u5F62\u87F2\u3002"},rice_wine:{id:"rice_wine",nameZh:"\u963F\u73E0\u59E8\u79D8\u91C0\u7C73\u9152\u871C",price:100,nights:3,desc:"\u6DE1\u6DE1\u9152\u9999\u6DF7\u5165\u9F8D\u773C\u871C\uFF0C\u9023\u6DF1\u5C71\u9738\u4E3B\u8001\u5C71\u738B\u4E5F\u96E3\u4EE5\u6297\u62D2\u3002"}};function mr(s){let e=[];for(let r of ht){let o=s.beetles[r],l=rn[r],a=l.rarity==="apex"?60:l.rarity==="notable"?30:0;(o.everSpotted||o.spottedThisNight||o.captured||o.snapshotDataUrl)&&(o.observedSubmitted||e.push({label:`\u521D\u6B21\u76EE\u64CA\uFF1A${o.nameZh}`,points:20})),o.snapshotDataUrl&&!o.photoSubmitted&&e.push({label:`\u5FAE\u8DDD\u751F\u614B\u7167\uFF1A${o.nameZh}`,points:40+a}),o.captured&&!o.captureSubmitted&&e.push({label:`\u5B8C\u6574\u89C0\u5BDF\u8A18\u9304\uFF1A${o.nameZh}`,points:50})}let t=Object.values(s.clawScars).reduce((r,o)=>r+o,0),n=Math.max(0,t-s.economy.claimedClawScarCount);return n>0&&e.push({label:`\u5730\u76E4\u65B0\u6293\u75D5\uFF08${n} \u8655\uFF09`,points:n*15}),{total:e.reduce((r,o)=>r+o.points,0),items:e}}function Of(s){let e=mr(s);if(e.total<=0)return{earned:0,items:[],comment:"\u5C0F\u9673\u7814\u7A76\u54E1\uFF1A\u300C\u9019\u6279\u7D00\u9304\u90FD\u5DF2\u7D93\u6B78\u6A94\u56C9\uFF0C\u4ECA\u665A\u518D\u5E6B\u6211\u53BB\u770B\u770B\u7260\u5011\u5427\uFF01\u300D"};for(let n of ht){let i=s.beetles[n];(i.everSpotted||i.spottedThisNight||i.captured||i.snapshotDataUrl)&&!i.observedSubmitted&&(i.observedSubmitted=!0),i.snapshotDataUrl&&!i.photoSubmitted&&(i.photoSubmitted=!0),i.captured&&!i.captureSubmitted&&(i.captureSubmitted=!0)}let t=Object.values(s.clawScars).reduce((n,i)=>n+i,0);return s.economy.claimedClawScarCount=t,s.economy.stipend+=e.total,s.economy.totalEarned+=e.total,s.economy.submissionsCount+=1,{earned:e.total,items:e.items,comment:`\u5C0F\u9673\u7814\u7A76\u54E1\uFF1A\u300C\u592A\u6E05\u695A\u4E86\uFF01\u9019 ${e.items.length} \u4EFD\u8CC7\u6599\u5C0D\u65CF\u7FA4\u8FFD\u8E64\u8D85\u6709\u5E6B\u52A9\uFF0C\u9019\u662F ${e.total} \u9EDE\u7814\u7A76\u6D25\u8CBC\uFF01\u300D`}}function Hf(s,e){let t=_n[e];return!t||s.economy.stipend<t.price?!1:(s.economy.stipend-=t.price,s.economy.baitInventory[e]=(s.economy.baitInventory[e]??0)+1,!0)}function kf(s,e,t){if(!vl(e))return!1;let n=_n[t];if(!n)return!1;let i=s.economy.baitInventory[t]??0;if(i<=0)return!1;let r=s.baits[e];return r&&r.baitId===t&&r.nightsLeft>=n.nights?!1:(s.economy.baitInventory[t]=i-1,s.baits[e]={baitId:t,nightsLeft:n.nights},s.ecologyLog.push({night:s.nightCount,treeId:e,text:`\u4F60\u5728${Nt[e].nameZh}\u5857\u62B9\u4E86\u300C${n.nameZh}\u300D\uFF0C\u6DE1\u6DE1\u9999\u6C23\u6B63\u96A8\u591C\u98A8\u6563\u958B\u3002`}),s.ecologyLog.length>18&&s.ecologyLog.splice(0,s.ecologyLog.length-18),!0)}var zf=7,rx=130,Sl=class{canvas;callbacks;keys=new Set;activePointerId=null;downX=0;downY=0;lastX=0;lastY=0;maxDrift=0;startedInMacro=!1;joystickActive=!1;holdTimer=null;joyMaxRadius=56;touchMoveVec=new ae(0,0);constructor(e,t){this.canvas=e,this.callbacks=t,this.bindPointer(),this.bindKeyboard()}clearHoldTimer(){this.holdTimer!==null&&(window.clearTimeout(this.holdTimer),this.holdTimer=null)}resetPointerState(){this.clearHoldTimer(),this.activePointerId=null,this.joystickActive=!1,this.touchMoveVec.set(0,0),this.callbacks.onJoystickVisual(!1,0,0,0,0),this.emitCombinedMove()}syncContext(){this.activePointerId!==null&&(!this.callbacks.isPlaying()||this.callbacks.isModalOpen()||this.callbacks.isMacro()!==this.startedInMacro)&&this.resetPointerState()}bindPointer(){this.canvas.addEventListener("pointerdown",n=>{if(!(!this.callbacks.isPlaying()||this.callbacks.isModalOpen())&&this.activePointerId===null){if(this.clearHoldTimer(),this.activePointerId=n.pointerId,this.downX=n.clientX,this.downY=n.clientY,this.lastX=n.clientX,this.lastY=n.clientY,this.maxDrift=0,this.startedInMacro=this.callbacks.isMacro(),this.joystickActive=!1,!this.callbacks.isMacro()){let i=n.pointerId;this.holdTimer=window.setTimeout(()=>{if(this.holdTimer=null,this.activePointerId===i){if(!this.callbacks.isPlaying()||this.callbacks.isModalOpen()||this.callbacks.isMacro()){this.resetPointerState();return}this.joystickActive||(this.joystickActive=!0,this.callbacks.onJoystickVisual(!0,this.downX,this.downY,0,0))}},rx)}try{this.canvas.setPointerCapture(n.pointerId)}catch{}}}),this.canvas.addEventListener("pointermove",n=>{if(this.activePointerId!==n.pointerId)return;if(!this.callbacks.isPlaying()||this.callbacks.isModalOpen()){this.resetPointerState();return}let i=n.clientX-this.lastX,r=n.clientY-this.lastY;if(this.lastX=n.clientX,this.lastY=n.clientY,this.maxDrift=Math.max(this.maxDrift,Math.hypot(n.clientX-this.downX,n.clientY-this.downY)),this.callbacks.isMacro()){this.clearHoldTimer();let c=Math.min(window.innerWidth,window.innerHeight)||400;this.callbacks.onPanMacro(i/c,r/c);return}let o=n.clientX-this.downX,l=n.clientY-this.downY,a=Math.hypot(o,l);if(a>=zf||this.joystickActive){this.clearHoldTimer(),this.joystickActive=!0;let c=Math.min(a,this.joyMaxRadius),h=Math.atan2(l,o),u=a>0?Math.cos(h)*c:0,d=a>0?Math.sin(h)*c:0;this.touchMoveVec.set(u/this.joyMaxRadius,d/this.joyMaxRadius),this.callbacks.onJoystickVisual(!0,this.downX,this.downY,u,d),this.emitCombinedMove()}});let e=n=>{if(this.activePointerId!==n.pointerId)return;this.clearHoldTimer(),this.activePointerId=null,this.maxDrift=Math.max(this.maxDrift,Math.hypot(n.clientX-this.downX,n.clientY-this.downY));let i=!this.joystickActive&&this.maxDrift<zf;if(this.joystickActive=!1,this.touchMoveVec.set(0,0),this.callbacks.onJoystickVisual(!1,0,0,0,0),this.emitCombinedMove(),i&&this.callbacks.isPlaying()&&!this.callbacks.isModalOpen()){let r=this.canvas.getBoundingClientRect(),o=(n.clientX-r.left)/Math.max(1,r.width)*2-1,l=-((n.clientY-r.top)/Math.max(1,r.height))*2+1;this.callbacks.onTapGround(o,l)}};this.canvas.addEventListener("pointerup",e);let t=n=>{this.activePointerId===n.pointerId&&this.resetPointerState()};this.canvas.addEventListener("pointercancel",t),this.canvas.addEventListener("lostpointercapture",t)}bindKeyboard(){window.addEventListener("keydown",e=>{if(!this.callbacks.isPlaying()||this.callbacks.isModalOpen())return;let t=e.code;t==="KeyW"||t==="KeyA"||t==="KeyS"||t==="KeyD"||t==="ArrowUp"||t==="ArrowDown"||t==="ArrowLeft"||t==="ArrowRight"?(this.keys.add(t),this.emitCombinedMove()):t==="KeyL"||t==="Space"?(e.preventDefault(),this.callbacks.onToggleLight()):t==="Escape"&&this.callbacks.isMacro()&&this.callbacks.onExitMacro()}),window.addEventListener("keyup",e=>{this.keys.delete(e.code)&&this.emitCombinedMove()}),window.addEventListener("blur",()=>{this.keys.size>0&&this.keys.clear(),this.resetPointerState()})}emitCombinedMove(){let e=0,t=0;if((this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(e-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(e+=1),(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(t-=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(t+=1),e!==0||t!==0){let n=Math.hypot(e,t);this.callbacks.onMoveVector(e/n,t/n)}else this.callbacks.onMoveVector(this.touchMoveVec.x,this.touchMoveVec.y)}},wl=class{ownerId=null;ownerType;press(e){return this.ownerId!==null&&this.ownerId!==e.pointerId&&(!e.isPrimary||!e.pointerType||e.pointerType!==this.ownerType)?!1:(this.ownerId=e.pointerId,this.ownerType=e.pointerType,!0)}release(e){return this.ownerId!==e?!1:(this.ownerId=null,!0)}reset(){this.ownerId=null}};var Al=class extends Bn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Lh(t)}),this.register(function(t){return new Bh(t)}),this.register(function(t){return new Vh(t)}),this.register(function(t){return new Gh(t)}),this.register(function(t){return new Wh(t)}),this.register(function(t){return new Nh(t)}),this.register(function(t){return new Uh(t)}),this.register(function(t){return new Fh(t)}),this.register(function(t){return new Oh(t)}),this.register(function(t){return new Ph(t)}),this.register(function(t){return new Hh(t)}),this.register(function(t){return new Dh(t)}),this.register(function(t){return new zh(t)}),this.register(function(t){return new kh(t)}),this.register(function(t){return new Ch(t)}),this.register(function(t){return new Xh(t)}),this.register(function(t){return new qh(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=vi.extractUrlBase(e);o=vi.resolveURL(c,this.path)}else o=vi.extractUrlBase(e);this.manager.itemStart(e);let l=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},a=new us(this.manager);a.setPath(this.path),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},l)}catch(h){l(h)}},n,l)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},l={},a=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(a.decode(new Uint8Array(e,0,4))===qf){try{o[Ye.KHR_BINARY_GLTF]=new Yh(e)}catch(u){i&&i(u);return}r=JSON.parse(o[Ye.KHR_BINARY_GLTF].content)}else r=JSON.parse(a.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new eu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),l[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case Ye.KHR_MATERIALS_UNLIT:o[u]=new Ih;break;case Ye.KHR_DRACO_MESH_COMPRESSION:o[u]=new Zh(r,this.dracoLoader);break;case Ye.KHR_TEXTURE_TRANSFORM:o[u]=new $h;break;case Ye.KHR_MESH_QUANTIZATION:o[u]=new Kh;break;default:d.indexOf(u)>=0&&l[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(l),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function ox(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var Ye={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Ch=class{constructor(e){this.parser=e,this.name=Ye.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,a=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new ne(16777215);a.color!==void 0&&h.setRGB(a.color[0],a.color[1],a.color[2],It);let u=a.range!==void 0?a.range:0;switch(a.type){case"directional":c=new Ni(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Di(h),c.distance=u;break;case"spot":c=new ds(h),c.distance=u,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle!==void 0?a.spot.innerConeAngle:0,a.spot.outerConeAngle=a.spot.outerConeAngle!==void 0?a.spot.outerConeAngle:Math.PI/4,c.angle=a.spot.outerConeAngle,c.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+a.type)}return c.position.set(0,0,0),Mi(c,a),a.intensity!==void 0&&(c.intensity=a.intensity),c.name=t.createUniqueName(a.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],l=(r.extensions&&r.extensions[this.name]||{}).light;return l===void 0?null:this._loadLight(l).then(function(a){return n._getNodeRef(t.cache,l,a)})}},Ih=class{constructor(){this.name=Ye.KHR_MATERIALS_UNLIT}getMaterialType(){return ft}extendParams(e,t,n){let i=[];e.color=new ne(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],It),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,je))}return Promise.all(i)}},Ph=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Lh=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ct}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let l=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ae(l,l)}return Promise.all(r)}},Bh=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ct}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Dh=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ct}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Nh=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ct}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new ne(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let l=o.sheenColorFactor;t.sheenColor.setRGB(l[0],l[1],l[2],It)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,je)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Uh=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ct}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Fh=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ct}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let l=o.attenuationColor||[1,1,1];return t.attenuationColor=new ne().setRGB(l[0],l[1],l[2],It),Promise.all(r)}},Oh=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ct}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Hh=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ct}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let l=o.specularColorFactor||[1,1,1];return t.specularColor=new ne().setRGB(l[0],l[1],l[2],It),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,je)),Promise.all(r)}},kh=class{constructor(e){this.parser=e,this.name=Ye.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ct}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},zh=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ct}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Vh=class{constructor(e){this.parser=e,this.name=Ye.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Gh=class{constructor(e){this.parser=e,this.name=Ye.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],l=i.images[o.source],a=n.textureLoader;if(l.uri){let c=n.options.manager.getHandler(l.uri);c!==null&&(a=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,a);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Wh=class{constructor(e){this.parser=e,this.name=Ye.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],l=i.images[o.source],a=n.textureLoader;if(l.uri){let c=n.options.manager.getHandler(l.uri);c!==null&&(a=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,a);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Xh=class{constructor(e){this.name=Ye.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(l){let a=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(l,a,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},qh=class{constructor(e){this.name=Ye.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==bn.TRIANGLES&&c.mode!==bn.TRIANGLE_STRIP&&c.mode!==bn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,l=[],a={};for(let c in o)l.push(this.parser.getDependency("accessor",o[c]).then(h=>(a[c]=h,a[c])));return l.length<1?null:(l.push(this.parser.createNodeMesh(e)),Promise.all(l).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let g of u){let y=new Pe,m=new R,p=new Zt,_=new R(1,1,1),T=new ui(g.geometry,g.material,d);for(let x=0;x<d;x++)a.TRANSLATION&&m.fromBufferAttribute(a.TRANSLATION,x),a.ROTATION&&p.fromBufferAttribute(a.ROTATION,x),a.SCALE&&_.fromBufferAttribute(a.SCALE,x),T.setMatrixAt(x,y.compose(m,p,_));for(let x in a)if(x==="_COLOR_0"){let w=a[x];T.instanceColor=new Ln(w.array,w.itemSize,w.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,a[x]);it.prototype.copy.call(T,g),this.parser.assignFinalMaterial(T),f.push(T)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},qf="glTF",uo=12,Vf={JSON:1313821514,BIN:5130562},Yh=class{constructor(e){this.name=Ye.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,uo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==qf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-uo,r=new DataView(e,uo),o=0;for(;o<i;){let l=r.getUint32(o,!0);o+=4;let a=r.getUint32(o,!0);if(o+=4,a===Vf.JSON){let c=new Uint8Array(e,uo+o,l);this.content=n.decode(c)}else if(a===Vf.BIN){let c=uo+o;this.body=e.slice(c,c+l)}o+=l}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Zh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ye.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,l={},a={},c={};for(let h in o){let u=Jh[h]||h.toLowerCase();l[u]=o[h]}for(let h in e.attributes){let u=Jh[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=gr[d.componentType];c[u]=f.name,a[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let g in f.attributes){let y=f.attributes[g],m=a[g];m!==void 0&&(y.normalized=m)}u(f)},l,c,It,d)})})}},$h=class{constructor(){this.name=Ye.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Kh=class{constructor(){this.name=Ye.KHR_MESH_QUANTIZATION}},Rl=class extends fi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=l*2,c=l*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,g=e*c,y=g-c,m=-2*f+3*d,p=f-d,_=1-m,T=p-d+u;for(let x=0;x!==l;x++){let w=o[y+x+l],A=o[y+x+a]*h,S=o[g+x+l],C=o[g+x]*h;r[x]=_*w+T*A+m*S+p*C}return r}},ax=new Zt,jh=class extends Rl{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return ax.fromArray(r).normalize().toArray(r),r}},bn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},gr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Gf={9728:Ht,9729:Tt,9984:Ia,9985:sr,9986:ms,9987:xn},Wf={33071:tn,33648:qs,10497:In},wh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Jh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},zi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},lx={CUBICSPLINE:void 0,LINEAR:ns,STEP:ts},Ah={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function cx(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new qe({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Cn})),s.DefaultMaterial}function Ts(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Mi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function hx(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],l=[],a=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;l.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;a.push(d)}}return Promise.all([Promise.all(o),Promise.all(l),Promise.all(a)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function ux(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function dx(s){let e,t=s.extensions&&s.extensions[Ye.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Rh(t.attributes):e=s.indices+":"+Rh(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Rh(s.targets[n]);return e}function Rh(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Qh(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function fx(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var px=new Pe,eu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new ox,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let l=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(l)===!0;let a=l.match(/Version\/(\d+)/);i=n&&a?parseInt(a[1],10):-1,r=l.indexOf("Firefox")>-1,o=r?l.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new qn(this.options.manager):this.textureLoader=new Jr(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new us(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let l={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Ts(r,l,i),Mi(l,i),Promise.all(n._invokeAll(function(a){return a.afterRoot&&a.afterRoot(l)})).then(function(){for(let a of l.scenes)a.updateMatrixWorld();e(l)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let l=0,a=o.length;l<a;l++)e[o[l]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,l)=>{let a=this.associations.get(o);a!=null&&this.associations.set(l,a);for(let[c,h]of o.children.entries())r(h,l.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ye.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(vi.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=wh[i.type],l=gr[i.componentType],a=i.normalized===!0,c=new l(i.count*o);return Promise.resolve(new Ge(c,o,a))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let l=o[0],a=wh[i.type],c=gr[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*a,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,y,m;if(f&&f!==u){let p=Math.floor(d/f),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,T=t.cache.get(_);T||(y=new c(l,p*f,i.count*f/h),T=new rs(y,f/h),t.cache.add(_,T)),m=new Li(T,a,d%f/h,g)}else l===null?y=new c(i.count*a):y=new c(l,d,i.count*a),m=new Ge(y,a,g);if(i.sparse!==void 0){let p=wh.SCALAR,_=gr[i.sparse.indices.componentType],T=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,w=new _(o[1],T,i.sparse.count*p),A=new c(o[2],x,i.sparse.count*a);l!==null&&(m=new Ge(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let S=0,C=w.length;S<C;S++){let M=w[S];if(m.setX(M,A[S*a]),a>=2&&m.setY(M,A[S*a+1]),a>=3&&m.setZ(M,A[S*a+2]),a>=4&&m.setW(M,A[S*a+3]),a>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],l=this.textureLoader;if(o.uri){let a=n.manager.getHandler(o.uri);a!==null&&(l=a)}return this.loadTextureImage(e,r,l)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],l=r.images[t],a=(l.uri||l.bufferView)+":"+o.sampler;if(this.textureCache[a])return this.textureCache[a];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||l.name||"",h.name===""&&typeof l.uri=="string"&&l.uri.startsWith("data:image/")===!1&&(h.name=l.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=Gf[d.magFilter]||Tt,h.minFilter=Gf[d.minFilter]||xn,h.wrapS=Wf[d.wrapS]||In,h.wrapT=Wf[d.wrapT]||In,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ht&&h.minFilter!==Tt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[a]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],l=self.URL||self.webkitURL,a=o.uri||"",c=!1;if(o.bufferView!==void 0)a=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:o.mimeType});return a=l.createObjectURL(d),a});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(a).then(function(u){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(y){let m=new Et(y);m.needsUpdate=!0,d(m)}),t.load(vi.resolveURL(u,r.path),g,void 0,f)})}).then(function(u){return c===!0&&l.revokeObjectURL(a),Mi(u,o),u.userData.mimeType=o.mimeType||fx(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",a),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Ye.KHR_TEXTURE_TRANSFORM]){let l=n.extensions!==void 0?n.extensions[Ye.KHR_TEXTURE_TRANSFORM]:void 0;if(l){let a=r.associations.get(o);o=r.extensions[Ye.KHR_TEXTURE_TRANSFORM].extendTexture(o,l),r.associations.set(o,a)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let l="PointsMaterial:"+n.uuid,a=this.cache.get(l);a||(a=new nr,sn.prototype.copy.call(a,n),a.color.copy(n.color),a.map=n.map,a.sizeAttenuation=!1,this.cache.add(l,a)),n=a}else if(e.isLine){let l="LineBasicMaterial:"+n.uuid,a=this.cache.get(l);a||(a=new tr,sn.prototype.copy.call(a,n),a.color.copy(n.color),a.map=n.map,this.cache.add(l,a)),n=a}if(i||r||o){let l="ClonedMaterial:"+n.uuid+":";i&&(l+="derivative-tangents:"),r&&(l+="vertex-colors:"),o&&(l+="flat-shading:");let a=this.cache.get(l);a||(a=n.clone(),r&&(a.vertexColors=!0),o&&(a.flatShading=!0),i&&(a.normalScale&&(a.normalScale.y*=-1),a.clearcoatNormalScale&&(a.clearcoatNormalScale.y*=-1)),this.cache.add(l,a),this.associations.set(a,this.associations.get(n))),n=a}e.material=n}getMaterialType(){return qe}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,l={},a=r.extensions||{},c=[];if(a[Ye.KHR_MATERIALS_UNLIT]){let u=i[Ye.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(l,r,t))}else{let u=r.pbrMetallicRoughness||{};if(l.color=new ne(1,1,1),l.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;l.color.setRGB(d[0],d[1],d[2],It),l.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(l,"map",u.baseColorTexture,je)),l.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,l.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(l,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(l,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,l)})))}r.doubleSided===!0&&(l.side=xt);let h=r.alphaMode||Ah.OPAQUE;if(h===Ah.BLEND?(l.transparent=!0,l.depthWrite=!1):(l.transparent=!1,h===Ah.MASK&&(l.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==ft&&(c.push(t.assignTexture(l,"normalMap",r.normalTexture)),l.normalScale=new ae(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;l.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==ft&&(c.push(t.assignTexture(l,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(l.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==ft){let u=r.emissiveFactor;l.emissive=new ne().setRGB(u[0],u[1],u[2],It)}return r.emissiveTexture!==void 0&&o!==ft&&c.push(t.assignTexture(l,"emissiveMap",r.emissiveTexture,je)),Promise.all(c).then(function(){let u=new o(l);return r.name&&(u.name=r.name),Mi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Ts(i,u,r),u})}createUniqueName(e){let t=mt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(l){return n[Ye.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(l,t).then(function(a){return Xf(a,l,t)})}let o=[];for(let l=0,a=e.length;l<a;l++){let c=e[l],h=dx(c),u=i[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[Ye.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Xf(new at,c,t),i[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,l=[];for(let a=0,c=o.length;a<c;a++){let h=o[a].material===void 0?cx(this.cache):this.getDependency("material",o[a].material);l.push(h)}return l.push(t.loadGeometries(o)),Promise.all(l).then(function(a){let c=a.slice(0,a.length-1),h=a[a.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let y=h[f],m=o[f],p,_=c[f];if(m.mode===bn.TRIANGLES||m.mode===bn.TRIANGLE_STRIP||m.mode===bn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new os(y,_):new fe(y,_),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===bn.TRIANGLE_STRIP?p.geometry=Eh(p.geometry,lo):m.mode===bn.TRIANGLE_FAN&&(p.geometry=Eh(p.geometry,lr));else if(m.mode===bn.LINES)p=new zr(y,_);else if(m.mode===bn.LINE_STRIP)p=new ls(y,_);else if(m.mode===bn.LINE_LOOP)p=new Vr(y,_);else if(m.mode===bn.POINTS)p=new di(y,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&ux(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Mi(p,r),m.extensions&&Ts(i,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Ts(i,u[0],r),u[0];let d=new Ue;r.extensions&&Ts(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Rt(Ae.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new gi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Mi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,l=[],a=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){l.push(u);let d=new Pe;r!==null&&d.fromArray(r.array,c*16),a.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new as(l,a)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],l=[],a=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],g=i.samplers[f.sampler],y=f.target,m=y.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,_=i.parameters!==void 0?i.parameters[g.output]:g.output;y.node!==void 0&&(o.push(this.getDependency("node",m)),l.push(this.getDependency("accessor",p)),a.push(this.getDependency("accessor",_)),c.push(g),h.push(y))}return Promise.all([Promise.all(o),Promise.all(l),Promise.all(a),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],y=u[3],m=u[4],p=[];for(let _=0,T=d.length;_<T;_++){let x=d[_],w=f[_],A=g[_],S=y[_],C=m[_];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();let M=n._createAnimationTracks(x,w,A,S,C);if(M)for(let b=0;b<M.length;b++)p.push(M[b])}return new Zr(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(l){if(l.isMesh)for(let a=0,c=i.weights.length;a<c;a++)l.morphTargetInfluences[a]=i.weights[a]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],l=i.children||[];for(let c=0,h=l.length;c<h;c++)o.push(n.getDependency("node",l[c]));let a=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),a]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,px)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",l=[],a=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return a&&l.push(a),r.camera!==void 0&&l.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){l.push(c)}),this.nodeCache[e]=Promise.all(l).then(function(c){let h;if(r.isBone===!0?h=new Bi:c.length>1?h=new Ue:c.length===1?h=c[0]:h=new it,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Mi(h,r),r.extensions&&Ts(n,h,r),r.matrix!==void 0){let u=new Pe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Ue;n.name&&(r.name=i.createUniqueName(n.name)),Mi(r,n),n.extensions&&Ts(t,r,n);let o=n.nodes||[],l=[];for(let a=0,c=o.length;a<c;a++)l.push(i.getDependency("node",o[a]));return Promise.all(l).then(function(a){for(let h=0,u=a.length;h<u;h++)r.add(a[h]);let c=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof sn||d instanceof Et)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],l=e.name?e.name:e.uuid,a=[];zi[r.path]===zi.weights?e.traverse(function(d){d.morphTargetInfluences&&a.push(d.name?d.name:d.uuid)}):a.push(l);let c;switch(zi[r.path]){case zi.weights:c=Gn;break;case zi.rotation:c=Wn;break;case zi.translation:case zi.scale:c=Xn;break;default:switch(n.itemSize){case 1:c=Gn;break;case 2:case 3:default:c=Xn;break}break}let h=i.interpolation!==void 0?lx[i.interpolation]:ns,u=this._getArrayFromAccessor(n);for(let d=0,f=a.length;d<f;d++){let g=new c(a[d]+"."+zi[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Qh(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Wn?jh:Rl;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function mx(s,e,t){let n=e.attributes,i=new nn;if(n.POSITION!==void 0){let l=t.json.accessors[n.POSITION],a=l.min,c=l.max;if(a!==void 0&&c!==void 0){if(i.set(new R(a[0],a[1],a[2]),new R(c[0],c[1],c[2])),l.normalized){let h=Qh(gr[l.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let l=new R,a=new R;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(a.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),a.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),a.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let y=Qh(gr[d.componentType]);a.multiplyScalar(y)}l.max(a)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(l)}s.boundingBox=i;let o=new $t;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Xf(s,e,t){let n=e.attributes,i=[];function r(o,l){return t.getDependency("accessor",o).then(function(a){s.setAttribute(l,a)})}for(let o in n){let l=Jh[o]||o.toLowerCase();l in s.attributes||i.push(r(n[o],l))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(l){s.setIndex(l)});i.push(o)}return We.workingColorSpace!==It&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${We.workingColorSpace}" not supported.`),Mi(s,e),mx(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?hx(s,e.targets,t):s})}var Cl=class extends $r{constructor(e){super(e),this.type=zt}parse(e){let o=function(C,M){switch(C){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(M||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(M||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(M||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(M||""))}},u=function(C,M,b){M=M||1024;let N=C.pos,U=-1,D=0,V="",H=String.fromCharCode.apply(null,new Uint16Array(C.subarray(N,N+128)));for(;0>(U=H.indexOf(`
`))&&D<M&&N<C.byteLength;)V+=H,D+=H.length,N+=128,H+=String.fromCharCode.apply(null,new Uint16Array(C.subarray(N,N+128)));return-1<U?(b!==!1&&(C.pos+=D+U+1),V+H.slice(0,U)):!1},d=function(C){let M=/^#\?(\S+)/,b=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,L=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,N=/^\s*FORMAT=(\S+)\s*$/,U=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,D={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},V,H;for((C.pos>=C.byteLength||!(V=u(C)))&&o(1,"no header found"),(H=V.match(M))||o(3,"bad initial token"),D.valid|=1,D.programtype=H[1],D.string+=V+`
`;V=u(C),V!==!1;){if(D.string+=V+`
`,V.charAt(0)==="#"){D.comments+=V+`
`;continue}if((H=V.match(b))&&(D.gamma=parseFloat(H[1])),(H=V.match(L))&&(D.exposure=parseFloat(H[1])),(H=V.match(N))&&(D.valid|=2,D.format=H[1]),(H=V.match(U))&&(D.valid|=4,D.height=parseInt(H[1],10),D.width=parseInt(H[2],10)),D.valid&2&&D.valid&4)break}return D.valid&2||o(3,"missing format specifier"),D.valid&4||o(3,"missing image size specifier"),D},f=function(C,M,b){let L=M;if(L<8||L>32767||C[0]!==2||C[1]!==2||C[2]&128)return new Uint8Array(C);L!==(C[2]<<8|C[3])&&o(3,"wrong scanline width");let N=new Uint8Array(4*M*b);N.length||o(4,"unable to allocate buffer space");let U=0,D=0,V=4*L,H=new Uint8Array(4),J=new Uint8Array(V),G=b;for(;G>0&&D<C.byteLength;){D+4>C.byteLength&&o(1),H[0]=C[D++],H[1]=C[D++],H[2]=C[D++],H[3]=C[D++],(H[0]!=2||H[1]!=2||(H[2]<<8|H[3])!=L)&&o(3,"bad rgbe scanline format");let K=0,se;for(;K<V&&D<C.byteLength;){se=C[D++];let ge=se>128;if(ge&&(se-=128),(se===0||K+se>V)&&o(3,"bad scanline data"),ge){let _e=C[D++];for(let $=0;$<se;$++)J[K++]=_e}else J.set(C.subarray(D,D+se),K),K+=se,D+=se}let ee=L;for(let ge=0;ge<ee;ge++){let _e=0;N[U]=J[ge+_e],_e+=L,N[U+1]=J[ge+_e],_e+=L,N[U+2]=J[ge+_e],_e+=L,N[U+3]=J[ge+_e],U+=4}G--}return N},g=function(C,M,b,L){let N=C[M+3],U=Math.pow(2,N-128)/255;b[L+0]=C[M+0]*U,b[L+1]=C[M+1]*U,b[L+2]=C[M+2]*U,b[L+3]=1},y=function(C,M,b,L){let N=C[M+3],U=Math.pow(2,N-128)/255;b[L+0]=Pi.toHalfFloat(Math.min(C[M+0]*U,65504)),b[L+1]=Pi.toHalfFloat(Math.min(C[M+1]*U,65504)),b[L+2]=Pi.toHalfFloat(Math.min(C[M+2]*U,65504)),b[L+3]=Pi.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;let p=d(m),_=p.width,T=p.height,x=f(m.subarray(m.pos),_,T),w,A,S;switch(this.type){case Kt:S=x.length/4;let C=new Float32Array(S*4);for(let b=0;b<S;b++)g(x,b*4,C,b*4);w=C,A=Kt;break;case zt:S=x.length/4;let M=new Uint16Array(S*4);for(let b=0;b<S;b++)y(x,b*4,M,b*4);w=M,A=zt;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:_,height:T,data:w,header:p.string,gamma:p.gamma,exposure:p.exposure,type:A}}setDataType(e){return this.type=e,this}load(e,t,n,i){function r(o,l){switch(o.type){case Kt:case zt:o.colorSpace=It,o.minFilter=Tt,o.magFilter=Tt,o.generateMipmaps=!1,o.flipY=!0;break}t&&t(o,l)}return super.load(e,r,n,i)}};var vr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var mn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},gx=new gi(-1,1,1,-1,0,1),tu=class extends at{constructor(){super(),this.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ke([0,2,0,0,2,0],2))}},vx=new tu,Vi=class{constructor(e){this._mesh=new fe(vx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,gx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Il=class extends mn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof st?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=xi.clone(e.uniforms),this.material=new st({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Vi(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var fo=class extends mn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,l;this.inverse?(o=0,l=1):(o=1,l=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(l),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},Pl=class extends mn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Ll=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ae);this._width=n.width,this._height=n.height,t=new Yt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:zt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Il(vr),this.copyPass.material.blending=Dn,this.clock=new Qr}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let l=this.renderer.getContext(),a=this.renderer.state.buffers.stencil;a.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),a.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}fo!==void 0&&(o instanceof fo?n=!0:o instanceof Pl&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ae);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Bl=class extends mn{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ne}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=i}};var Yf={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ne(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var yr=class s extends mn{constructor(e,t=1,n,i){super(),this.strength=t,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new ae(e.x,e.y):new ae(256,256),this.clearColor=new ne(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Yt(r,o,{type:zt}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Yt(r,o,{type:zt});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new Yt(r,o,{type:zt});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let l=Yf;this.highPassUniforms=xi.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new st({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];let a=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(a[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ae(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=xi.clone(vr.uniforms),this.blendMaterial=new st({uniforms:this.copyUniforms,vertexShader:vr.vertexShader,fragmentShader:vr.fragmentShader,blending:Lt,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ne,this._oldClearAlpha=1,this._basic=new ft,this._fsQuad=new Vi(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new ae(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let l=this.renderTargetBright;for(let a=0;a<this.nMips;a++)this._fsQuad.material=this.separableBlurMaterials[a],this.separableBlurMaterials[a].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[a].uniforms.direction.value=s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[a]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[a].uniforms.colorTexture.value=this.renderTargetsHorizontal[a].texture,this.separableBlurMaterials[a].uniforms.direction.value=s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[a]),e.clear(),this._fsQuad.render(e),l=this.renderTargetsVertical[a];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new st({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ae(.5,.5)},direction:{value:new ae(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(e){return new st({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};yr.BlurDirectionX=new ae(1,0);yr.BlurDirectionY=new ae(0,1);var po={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Dl=class extends mn{constructor(){super(),this.uniforms=xi.clone(po.uniforms),this.material=new qr({name:po.name,uniforms:this.uniforms,vertexShader:po.vertexShader,fragmentShader:po.fragmentShader}),this._fsQuad=new Vi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},We.getTransfer(this._outputColorSpace)===ot&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ma?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ta?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ea?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ir?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===wa?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Aa?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Sa&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Fn=[{name:"\u5F26\u6708",key:"crescent",lightIntensity:2.05,warinessBonus:0,tintHex:10406120},{name:"\u76C8\u51F8\u6708",key:"gibbous",lightIntensity:2.35,warinessBonus:.08,tintHex:11589874},{name:"\u6EFF\u6708",key:"full",lightIntensity:2.65,warinessBonus:.16,tintHex:13165823},{name:"\u6B98\u6708",key:"waning",lightIntensity:1.85,warinessBonus:.04,tintHex:9353436}],Nl=class{canvas;renderer;scene;camera;composer;bloomPass;gltfLoader=new Al;map;moonLight;hemiLight;rimLight;flashlight;flashlightTarget;flashlightConeMat;flashlightConeMesh;coneSurfaceY;coneVertex=new R;mistMat;mistLayers=[];macroMistFade=1;fireflyGeo;fireflyMat;fireflies=[];lightMode="white";lightBlend=0;whiteColor=new ne(16054783);redColor=new ne(15087150);tempColor=new ne;elapsed=0;cachedRectWidth=1;cachedRectHeight=1;raycaster=new eo;fallbackEnvRt=null;constructor(e){this.canvas=e,this.renderer=new fl({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),this.renderer.outputColorSpace=je,this.renderer.toneMapping=ir,this.renderer.toneMappingExposure=.92,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=to,this.renderer.info.autoReset=!1,this.scene=new Js,this.scene.background=new ne(331802),this.scene.fog=new kr(464674,.048);let t=Math.max(1,window.innerWidth),n=Math.max(1,window.innerHeight);this.camera=new Rt(this.computeFov(t,n),t/n,.08,95),this.buildNightEnvironment(),this.loadPolyHavenHdri(),this.hemiLight=new Kr(3829394,925468,.52),this.scene.add(this.hemiLight),this.moonLight=new Ni(8960224,1.32),this.moonLight.position.set(10,18,8),this.moonLight.castShadow=!0,this.moonLight.shadow.mapSize.set(1024,1024),this.moonLight.shadow.camera.near=2,this.moonLight.shadow.camera.far=42,this.moonLight.shadow.camera.left=-16,this.moonLight.shadow.camera.right=16,this.moonLight.shadow.camera.top=16,this.moonLight.shadow.camera.bottom=-16,this.moonLight.shadow.bias=-6e-4,this.scene.add(this.moonLight),this.scene.add(this.moonLight.target),this.rimLight=new Ni(2649716,.52),this.rimLight.position.set(-10,7,-12),this.scene.add(this.rimLight),this.flashlight=new ds(16054783,12,17.5,Math.PI/5,.74,1.45),this.flashlight.castShadow=!1,this.flashlightTarget=new it,this.scene.add(this.flashlight),this.scene.add(this.flashlightTarget),this.flashlight.target=this.flashlightTarget;let i=new Vn(1.65,6.4,28,8,!0);i.translate(0,-3.2,0),i.rotateX(-Math.PI/2),this.coneSurfaceY=new Ge(new Float32Array(i.attributes.position.count),1),this.coneSurfaceY.setUsage(Zc),i.setAttribute("aSurfaceY",this.coneSurfaceY),this.flashlightConeMat=new st({transparent:!0,depthWrite:!1,blending:Lt,side:xt,uniforms:{uColor:{value:new ne(14676735)},uOpacity:{value:.14},uTime:{value:0},uEdgePower:{value:1.55}},vertexShader:`
        attribute float aSurfaceY;
        varying vec2 vUv;
        varying vec3 vNormalView;
        varying vec3 vViewPos;
        varying float vGroundGap;
        void main() {
          vUv = uv;
          vGroundGap = (modelMatrix * vec4(position, 1.0)).y - aSurfaceY;
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vViewPos = -mvPos.xyz;
          vNormalView = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * mvPos;
        }
      `,fragmentShader:`
        uniform vec3 uColor;
        uniform float uOpacity;
        uniform float uTime;
        uniform float uEdgePower;
        varying vec2 vUv;
        varying vec3 vNormalView;
        varying vec3 vViewPos;
        varying float vGroundGap;
        void main() {
          float ndotv = abs(dot(normalize(vNormalView), normalize(vViewPos)));
          float outerFade = pow(ndotv, uEdgePower);
          float core = pow(ndotv, 3.4) * 0.48;
          float distFade = smoothstep(0.0, 0.14, vUv.y) * smoothstep(1.0, 0.08, vUv.y);
          float mistDrift = 0.86 + 0.14 * sin(vUv.y * 10.0 - uTime * 0.75 + vUv.x * 6.2831);
          // Dissolve before the cone dips into the terrain, otherwise the depth test cuts a hard line on the grass
          float groundFade = smoothstep(0.0, 0.6, vGroundGap);
          float alpha = (outerFade + core) * distFade * mistDrift * groundFade * uOpacity;
          gl_FragColor = vec4(uColor, alpha);
        }
      `}),this.flashlightConeMesh=new fe(i,this.flashlightConeMat),this.flashlightConeMesh.renderOrder=3,this.scene.add(this.flashlightConeMesh),this.buildSkyAndMoon(),this.map=new _l(this.scene),this.mistMat=this.buildDriftingMist();let r=this.buildFireflies();this.fireflyGeo=r.geo,this.fireflyMat=r.mat,this.composer=new Ll(this.renderer),this.composer.addPass(new Bl(this.scene,this.camera)),this.bloomPass=new yr(new ae(t,n),.26,.44,.92),this.composer.addPass(this.bloomPass),this.composer.addPass(new Dl),this.resize(t,n)}computeFov(e,t){let n=e/Math.max(1,t);return n<.72?54:n<1.1?48:44}buildNightEnvironment(){let e=new Js,t=new cn(10,16,12),n=new st({side:Ft,vertexShader:`
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        varying vec3 vDir;
        void main() {
          float y = vDir.y;
          vec3 zenith = vec3(0.08, 0.17, 0.32);
          vec3 horizon = vec3(0.15, 0.34, 0.39);
          vec3 ground = vec3(0.05, 0.10, 0.09);
          vec3 col = y >= 0.0
            ? mix(horizon, zenith, pow(clamp(y, 0.0, 1.0), 0.55))
            : mix(horizon, ground, pow(clamp(-y, 0.0, 1.0), 0.5));
          float moonGlow = pow(max(dot(vDir, normalize(vec3(0.35, 0.58, -0.72))), 0.0), 12.0);
          col += vec3(0.55, 0.75, 0.92) * moonGlow * 1.4;
          gl_FragColor = vec4(col, 1.0);
        }
      `});e.add(new fe(t,n));let i=new bs(this.renderer),r=i.fromScene(e,.04);this.fallbackEnvRt=r,this.scene.environment=r.texture,this.scene.environmentIntensity=.22,i.dispose(),t.dispose(),n.dispose()}loadPolyHavenHdri(){new Cl().load("assets/env/moonlit_golf_1k.hdr",t=>{let n=new bs(this.renderer);n.compileEquirectangularShader();let i=n.fromEquirectangular(t);this.scene.environment=i.texture,this.scene.environmentIntensity=.16,this.fallbackEnvRt&&(this.fallbackEnvRt.dispose(),this.fallbackEnvRt=null),t.dispose(),n.dispose()},void 0,()=>{})}buildSkyAndMoon(){let e=new cn(62,24,16),t=new st({side:Ft,depthWrite:!1,fog:!1,uniforms:{uZenith:{value:new ne(331292)},uMid:{value:new ne(730166)},uHorizon:{value:new ne(1326152)},uGround:{value:new ne(463641)}},vertexShader:`
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform vec3 uZenith;
        uniform vec3 uMid;
        uniform vec3 uHorizon;
        uniform vec3 uGround;
        varying vec3 vDir;
        void main() {
          float h = clamp(vDir.y, -1.0, 1.0);
          vec3 col;
          if (h >= 0.0) {
            vec3 low = mix(uHorizon, uMid, smoothstep(0.0, 0.28, h));
            col = mix(low, uZenith, smoothstep(0.22, 0.85, h));
          } else {
            col = mix(uHorizon, uGround, smoothstep(0.0, 0.35, -h));
          }
          gl_FragColor = vec4(col, 1.0);
        }
      `});this.scene.add(new fe(e,t));let n=new fe(new cn(1.8,20,16),new ft({color:new ne(14348543).multiplyScalar(1.35),fog:!1}));n.position.set(11,20,-34),this.scene.add(n)}buildDriftingMist(){let e=new st({transparent:!0,depthWrite:!1,side:xt,uniforms:{uTime:{value:0},uColorLow:{value:new ne(2645612)},uColorHigh:{value:new ne(7646908)},uMacroFade:{value:1},uLightPos:{value:new R},uLightDir:{value:new R(0,0,-1)},uLightColor:{value:new ne(16054783)}},vertexShader:`
        varying vec2 vUv;
        varying vec3 vWorldPos;
        varying float vCamDist;
        void main() {
          vUv = uv;
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          vec4 mv = viewMatrix * wp;
          vCamDist = -mv.z;
          gl_Position = projectionMatrix * mv;
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform vec3 uColorLow;
        uniform vec3 uColorHigh;
        uniform float uMacroFade;
        uniform vec3 uLightPos;
        uniform vec3 uLightDir;
        uniform vec3 uLightColor;
        varying vec2 vUv;
        varying vec3 vWorldPos;
        varying float vCamDist;

        float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
            mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
            f.y
          );
        }
        float fbm(vec2 p) {
          float v = 0.0;
          float a = 0.52;
          mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
          for (int i = 0; i < 3; i++) {
            v += a * noise(p);
            p = rot * p * 2.03 + vec2(1.7, 9.2);
            a *= 0.48;
          }
          return v;
        }

        void main() {
          vec2 baseUv = vUv * vec2(3.0, 1.4);
          vec2 flow1 = vec2(uTime * 0.036, -uTime * 0.006);
          vec2 flow2 = vec2(-uTime * 0.02, uTime * 0.012);
          float warp = fbm(baseUv * 0.9 + flow2);
          float billow = fbm(baseUv + flow1 + vec2(warp * 0.55, warp * 0.25));
          float cloud = smoothstep(0.28, 0.82, billow);

          float edgeX = smoothstep(0.0, 0.26, vUv.x) * smoothstep(1.0, 0.74, vUv.x);
          float edgeY = smoothstep(0.0, 0.30, vUv.y) * smoothstep(1.0, 0.44, vUv.y);
          float nearFade = smoothstep(1.2, 3.2, vCamDist);

          vec3 toFrag = vWorldPos - uLightPos;
          float dLight = length(toFrag);
          vec3 toDir = toFrag / max(dLight, 0.001);
          float spotCos = dot(toDir, normalize(uLightDir));
          float spotScatter = smoothstep(0.74, 0.96, spotCos) * exp(-dLight * 0.16);

          vec3 baseCol = mix(uColorLow, uColorHigh, clamp(vUv.y * 0.85 + cloud * 0.35, 0.0, 1.0));
          vec3 col = baseCol + uLightColor * spotScatter * 0.38;
          float alpha = cloud * edgeX * edgeY * nearFade * uMacroFade * (0.16 + spotScatter * 0.08);
          if (alpha < 0.004) discard;
          gl_FragColor = vec4(col, alpha);
        }
      `}),t=[{w:26,h:4.2,x:0,y:1.5,z:-12.4,ry:.04,ampX:1.2,ampY:.14,speed:.13,phase:.3},{w:22,h:3.2,x:-1.2,y:1.1,z:-6.2,ry:-.06,ampX:1.1,ampY:.12,speed:.18,phase:1.8},{w:18,h:2.6,x:2.5,y:.95,z:-4.4,ry:.12,ampX:.95,ampY:.1,speed:.21,phase:3.1},{w:16,h:2.5,x:-5.4,y:1.15,z:2.2,ry:.24,ampX:.85,ampY:.1,speed:.19,phase:4.5},{w:16,h:2.4,x:5.8,y:1.1,z:3.2,ry:-.22,ampX:.85,ampY:.09,speed:.17,phase:2.1},{w:20,h:2.2,x:0,y:.85,z:7.4,ry:.05,ampX:.9,ampY:.08,speed:.22,phase:5.4}];for(let n of t){let i=new fe(new kt(n.w,n.h),e);i.position.set(n.x,n.y,n.z),i.rotation.y=n.ry,i.renderOrder=2,this.scene.add(i),this.mistLayers.push({mesh:i,baseX:n.x,baseY:n.y,baseZ:n.z,driftAmpX:n.ampX,driftAmpY:n.ampY,driftSpeed:n.speed,phase:n.phase})}return e}buildFireflies(){let t=new Float32Array(168),n=new Float32Array(56);for(let l=0;l<56;l++){let a=(Math.random()-.5)*21,c=.55+Math.random()*2.85,h=-11.5+Math.random()*21.5;this.fireflies.push({basePos:new R(a,c,h),pos:new R(a,c,h),phase:Math.random()*Math.PI*2,speed:.35+Math.random()*.45,radius:.35+Math.random()*.55,pulse:0}),t[l*3]=a,t[l*3+1]=c,t[l*3+2]=h,n[l]=1}let i=new at;i.setAttribute("position",new Ge(t,3)),i.setAttribute("aGlow",new Ge(n,1));let r=new st({transparent:!0,depthWrite:!1,blending:Lt,uniforms:{uPixelRatio:{value:this.renderer.getPixelRatio()}},vertexShader:`
        attribute float aGlow;
        uniform float uPixelRatio;
        varying float vGlow;
        void main() {
          vGlow = aGlow;
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = clamp((42.0 * (0.7 + 0.65 * aGlow)) * uPixelRatio / max(-mvPos.z, 0.8), 4.0, 40.0);
          gl_Position = projectionMatrix * mvPos;
        }
      `,fragmentShader:`
        varying float vGlow;
        void main() {
          float d = length(gl_PointCoord - 0.5) * 2.0;
          float core = smoothstep(0.45, 0.0, d);
          float halo = pow(max(1.0 - d, 0.0), 2.4);
          vec3 col = mix(vec3(0.96, 0.74, 0.22), vec3(1.5, 1.4, 0.74), core);
          float alpha = (halo * 0.75 + core * 0.9) * clamp(vGlow, 0.12, 1.6);
          if (alpha < 0.01) discard;
          gl_FragColor = vec4(col * (0.9 + 0.55 * vGlow), alpha);
        }
      `}),o=new di(i,r);return o.renderOrder=4,this.scene.add(o),{geo:i,mat:r}}getTexturesToWarm(){return this.map.texturesToWarm}applyMoonPhase(e){this.moonLight.intensity=e.lightIntensity,this.moonLight.color.setHex(e.tintHex)}setLightMode(e){this.lightMode=e}getLightMode(){return this.lightMode}getCurrentLightColor(){return this.tempColor}raycastTap(e,t){this.raycaster.setFromCamera(new ae(e,t),this.camera);let n=this.raycaster.intersectObjects(this.map.treeHitMeshes,!1);if(n.length>0){let r=n[0].object.userData.treeId;if(r)return{treeId:r,groundPoint:null}}let i=this.raycaster.intersectObjects(this.map.walkables,!1);return i.length>0?{treeId:null,groundPoint:i[0].point.clone()}:{treeId:null,groundPoint:null}}projectToScreen(e){let t=e.clone().project(this.camera),n=t.z>=-1&&t.z<=1;return{x:(t.x*.5+.5)*this.cachedRectWidth,y:(-t.y*.5+.5)*this.cachedRectHeight,visible:n}}resize(e,t){let n=Math.max(1,e),i=Math.max(1,t);this.cachedRectWidth=n,this.cachedRectHeight=i,this.camera.aspect=n/i,this.camera.fov=this.computeFov(n,i),this.camera.updateProjectionMatrix(),this.renderer.setSize(n,i,!1),this.composer.setSize(n,i),this.bloomPass.setSize(Math.floor(n*.5),Math.floor(i*.5)),this.fireflyMat.uniforms.uPixelRatio.value=this.renderer.getPixelRatio()}updateConeSurfaceHeights(){this.flashlightConeMesh.updateMatrixWorld(!0);let e=this.flashlightConeMesh.geometry.attributes.position;for(let t=0;t<e.count;t++)this.coneVertex.fromBufferAttribute(e,t).applyMatrix4(this.flashlightConeMesh.matrixWorld),this.coneSurfaceY.setX(t,Uf(this.coneVertex.x,this.coneVertex.z));this.coneSurfaceY.needsUpdate=!0}getBeamSurfaceRange(){let e=this.coneSurfaceY.array;return[Math.min(...e),Math.max(...e)]}update(e,t,n,i,r,o=!1){this.elapsed+=e,this.mistMat.uniforms.uTime.value=this.elapsed,this.moonLight.position.set(t.x+10,18,t.z+8),this.moonLight.target.position.copy(t);let l=i?.25:1;this.macroMistFade=Ae.lerp(this.macroMistFade,l,1-Math.exp(-e*4.5)),this.mistMat.uniforms.uMacroFade.value=this.macroMistFade;for(let m of this.mistLayers){let p=this.elapsed*m.driftSpeed+m.phase;m.mesh.position.x=m.baseX+Math.sin(p)*m.driftAmpX,m.mesh.position.y=m.baseY+Math.cos(p*.72)*m.driftAmpY,m.mesh.position.z=m.baseZ+Math.sin(p*.45+1.1)*.26}this.map.update(this.elapsed,r,i,o,e,this.camera.position,t);let a=this.lightMode==="red"?1:0;this.lightBlend=Ae.lerp(this.lightBlend,a,1-Math.exp(-e*16)),this.tempColor.copy(this.whiteColor).lerp(this.redColor,this.lightBlend),this.flashlight.color.copy(this.tempColor);let c=i?.3:.16;this.scene.environmentIntensity=Ae.lerp(this.scene.environmentIntensity,c,1-Math.exp(-e*4.5));let h=i?4.2:13.5,u=i?3.4:8.5;this.flashlight.intensity=Ae.lerp(h,u,this.lightBlend),this.flashlight.distance=Ae.lerp(17.5,13,this.lightBlend),this.flashlight.angle=Ae.lerp(Math.PI/5,Math.PI/4.4,this.lightBlend),this.flashlight.penumbra=Ae.lerp(.76,.92,this.lightBlend),this.flashlight.position.copy(n.origin),this.flashlightTarget.position.copy(n.origin).addScaledVector(n.direction,6.5),this.mistMat.uniforms.uLightPos.value.copy(n.origin),this.mistMat.uniforms.uLightDir.value.copy(n.direction),this.mistMat.uniforms.uLightColor.value.copy(this.tempColor),this.flashlightConeMesh.position.copy(n.origin),this.flashlightConeMesh.lookAt(this.flashlightTarget.position);let d=Ae.lerp(1,1.12,this.lightBlend),f=Ae.lerp(1,.8,this.lightBlend);this.flashlightConeMesh.scale.set(d,d,f),i||this.updateConeSurfaceHeights(),this.flashlightConeMat.uniforms.uColor.value.copy(this.tempColor),this.flashlightConeMat.uniforms.uTime.value=this.elapsed,this.flashlightConeMat.uniforms.uEdgePower.value=Ae.lerp(1.55,2.05,this.lightBlend),this.flashlightConeMat.uniforms.uOpacity.value=i?0:Ae.lerp(.145,.095,this.lightBlend);let g=this.fireflyGeo.attributes.position,y=this.fireflyGeo.attributes.aGlow;for(let m=0;m<this.fireflies.length;m++){let p=this.fireflies[m],_=this.elapsed*p.speed+p.phase;p.pos.set(p.basePos.x+Math.sin(_)*p.radius,p.basePos.y+Math.sin(_*1.45+1.2)*(p.radius*.45),p.basePos.z+Math.cos(_*.85)*p.radius),p.pulse=Math.max(0,p.pulse-e*1.4);let T=.45+.55*(.5+.5*Math.sin(this.elapsed*2.1+p.phase*2))+p.pulse*.9;g.setXYZ(m,p.pos.x,p.pos.y,p.pos.z),y.setX(m,T)}g.needsUpdate=!0,y.needsUpdate=!0}render(){this.renderer.info.reset(),this.composer.render()}captureThumbnail(){this.renderer.info.reset(),this.composer.render();let e=document.createElement("canvas"),t=160;e.width=t,e.height=t;let n=e.getContext("2d");if(!n)return"";let i=this.canvas.width,r=this.canvas.height,o=Math.min(i,r),l=(i-o)*.5,a=(r-o)*.5;return n.drawImage(this.canvas,l,a,o,o,0,0,t,t),e.toDataURL("image/jpeg",.65)}};async function Zf({renderer:s,scene:e,camera:t,composer:n,textures:i=[]}){let r=[],o=new Set;e.traverseVisible(c=>{c instanceof Yn&&o.add(c)});let l=s.getRenderTarget(),a=n!==void 0&&n.passes.filter(c=>c.enabled).length>1;try{e.traverse(c=>{if(c instanceof Yn){c.visible&&!o.has(c)&&(r.push({obj:c,visible:c.visible,frustumCulled:c.frustumCulled}),c.visible=!1);return}c instanceof ss||(!c.visible||c.frustumCulled)&&(r.push({obj:c,visible:c.visible,frustumCulled:c.frustumCulled}),c.visible=!0,c.frustumCulled=!1)});for(let c of i)s.initTexture(c);a&&n&&s.setRenderTarget(n.readBuffer),await s.compileAsync(e,t),a&&s.setRenderTarget(l),n?n.render():s.render(e,t),await new Promise(c=>requestAnimationFrame(()=>c()))}finally{a&&s.setRenderTarget(l);for(let c of r)c.obj.visible=c.visible,c.obj.frustumCulled=c.frustumCulled}}function nu(s,e,t){let n=s.beetles[e];return n.bondNight!==s.nightCount&&(n.bondNight=s.nightCount,n.bondActions=[]),n.bondActions.includes(t)?!1:(n.bondActions.push(t),!0)}function $f(s,e){let t=s.beetles[e];t.captured=!0,t.everSpotted=!0,t.capturedNight=t.capturedNight??s.nightCount,nu(s,e,"capture")&&(t.affinity=Math.min(100,t.affinity+12),t.wariness=Math.max(0,t.wariness-.1))}function Kf(s,e){let t=s.beetles[e];return!t||t.location==="terrarium"||s.terrarium.slots.length>=s.terrarium.capacity?!1:(t.treeId&&(t.previousTreeId=t.treeId),t.treeId=null,t.location="terrarium",t.captured=!0,t.capturedNight=t.capturedNight??s.nightCount,t.housedAtNight=s.nightCount,t.vitality=Math.max(85,t.vitality),nu(s,e,"house")&&(t.affinity=Math.min(100,t.affinity+8)),t.lastNote=`\u7B2C ${s.nightCount} \u591C\u8D77\u66AB\u5C45\u65BC\u5F8C\u9662\u5FAE\u98FC\u990A\u7BB1\uFF0C\u5728\u6696\u9EC3\u684C\u71C8\u8207\u82D4\u861A\u6C89\u6728\u9593\u5B89\u5FC3\u6B47\u606F\u3002`,s.terrarium.slots.includes(e)||s.terrarium.slots.push(e),s.ecologyLog.push({night:s.nightCount,beetleIds:[e],text:`\u5C07\u300C${t.nameZh}\u300D\u6EAB\u67D4\u63A5\u56DE\u5F8C\u9662\u5FAE\u98FC\u990A\u7BB1\uFF0C\u6E96\u5099\u597D\u6FD5\u6F64\u82D4\u861A\u8207\u679C\u51CD\u3002`}),Qf(s),!0)}var mo=10,yx=8,xx=4;function jf(s,e){let t=s.beetles[e];if(!t||t.location!=="terrarium")return{ok:!1,cost:0,affinityGain:0,alreadyFed:!1};if(t.lastFedNight===s.nightCount)return{ok:!1,cost:0,affinityGain:0,alreadyFed:!0};let n=s.economy.stipend>=mo,i=n?mo:0,r=n?yx:xx;return i>0&&(s.economy.stipend-=i),t.vitality=100,t.affinity=Math.min(100,t.affinity+r),t.lastFedNight=s.nightCount,{ok:!0,cost:i,affinityGain:r,alreadyFed:!1}}function _x(s,e){let t=new Set;for(let n of ht){let i=s.beetles[n];i.location==="wild"&&i.treeId&&t.add(i.treeId)}return e&&!t.has(e)?e:St.find(n=>!t.has(n))??null}function Jf(s,e,t){let n=s.beetles[e];if(!n||n.location!=="terrarium")return{ok:!1,treeId:null};let i=_x(s,t??n.previousTreeId??void 0);n.location="wild",n.treeId=i,n.housedAtNight=null,n.releasedCount+=1;let r=nu(s,e,"release");return r&&(n.affinity=Math.min(100,n.affinity+15),n.wariness=Math.max(0,n.wariness-.15)),n.lastNote=i?`\u7B2C ${s.nightCount} \u591C\u6EAB\u67D4\u653E\u6B78\u81F3${Nt[i].nameZh}\uFF0C\u7260\u7DE9\u7DE9\u632F\u7FC5\u722C\u4E0A\u719F\u6089\u7684\u6A39\u76AE\u3002`:`\u7B2C ${s.nightCount} \u591C\u6EAB\u67D4\u653E\u6B78\u5C71\u6797\uFF0C\u7260\u5DF2\u6084\u6084\u56DE\u5230\u591C\u8272\u6DF1\u8655\u3002`,s.terrarium.slots=s.terrarium.slots.filter(o=>o!==e),s.ecologyLog.push({night:s.nightCount,treeId:i??void 0,beetleIds:[e],text:`\u5C07\u300C${n.nameZh}\u300D\u6EAB\u67D4\u653E\u6B78\u5C71\u6797\uFF08\u7D2F\u8A08\u653E\u6B78 ${n.releasedCount} \u6B21\uFF09${r?"\uFF0C\u89AA\u8FD1\u5EA6\u63D0\u5347\u4E86":""}\u3002`}),Qf(s),{ok:!0,treeId:i}}function Qf(s){s.ecologyLog.length>18&&s.ecologyLog.splice(0,s.ecologyLog.length-18)}var ep=3,Wi=0,On="saplight_night_beetles_v1",Ss="saplight_old_save_seen",tp="saplight_active_slot",iu="saplight_open_page";function Gi(s){return`${On}_slot${s}`}function bx(){let s=window.localStorage.getItem(On);return s===null||window.localStorage.getItem(Ss)!==xr(s)?!1:(window.localStorage.removeItem(On),!0)}function np(s,e){try{window.localStorage.setItem(s,e)}catch(t){if(!bx())throw t;window.localStorage.setItem(s,e)}}function ru(s,e){if(!vo(s))return!1;try{return np(Gi(s),JSON.stringify(e)),!0}catch(t){return console.warn("[storage] Failed to save:",t),!1}}var vo=s=>Number.isInteger(s)&&s>=1&&s<=ep;function ip(){try{let s=window.localStorage.getItem(tp);return s===null?1:s!==""&&vo(Number(s))?Number(s):null}catch{return null}}function sp(s){if(!vo(s))return!1;try{return np(tp,String(s)),!0}catch{return!1}}function Ol(s){if(!vo(s))return!1;try{let{localStorage:e}=window;return s===1&&e.getItem(Ss)===null&&!ou(xr(e.getItem(On)))?!1:(window.localStorage.removeItem(Gi(s)),!0)}catch{return!1}}function su(s,e,t){return{slot:s,active:e,status:"ok",night:t.nightCount,seen:ht.filter(n=>t.beetles[n].everSpotted).length,lastPlayedAt:t.lastPlayedAt}}var Es=s=>!!s&&typeof s=="object"&&!Array.isArray(s);function Ul(s,e){return e===null?s!==void 0:Array.isArray(e)?Array.isArray(s):Es(e)?Es(s)&&Object.keys(e).every(t=>Ul(s[t],e[t])):typeof s==typeof e}var Mx=["everSpotted","lastFedNight","bondNight","bondActions"],Tx=["treeId","previousTreeId","wariness","fledCount","captured","capturedNight","lastNote"];function Ex(s,e){if(!Es(s)||!Es(s.beetles)||!Es(s.chewMarks)||typeof s.nightCount!="number"||s.nightCount<1)return!1;let t=s.beetles;if(s.schemaVersion===2){let n=ht.filter(i=>i in t);return n.length>0&&typeof s.moonPhaseIndex=="number"&&n.every(i=>{let r=t[i];return Es(r)&&Tx.every(o=>o in r)&&Ul({...e.beetles[i],...r},e.beetles[i])})}return s.schemaVersion===3&&Ul({...s,beetles:{}},{...e,beetles:{}})&&ht.every(n=>{let i=t[n],r=Object.fromEntries(Mx.map(o=>[o,e.beetles[n][o]]));return Es(i)&&Ul({...r,...i},e.beetles[n])})}function rp(s,e){if(s===null)return{status:"empty",save:yl(null,e)};let t=JSON.parse(s),n=yl(t,e);if(!Ex(t,n))throw new Error("not a whole save");return{status:"ok",save:n}}function Hl(s,e=Date.now()){try{let t=window.localStorage.getItem(Gi(s));return t===null&&s===1&&window.localStorage.getItem(Ss)===null&&(t=window.localStorage.getItem(On)),rp(t,e)}catch{return{status:"damaged",save:yl(null,e)}}}function xr(s){let e=(s??"").replace(/"(lastPlayedAt|spottedThisNight)":[^,}]*/g,""),t=0;for(let n=0;n<e.length;n++)t=t*31+e.charCodeAt(n)|0;return`${e.length}:${t}`}function op(){try{let s=window.localStorage;if(s.getItem(Ss)!==null)return;let e=s.getItem(On),t=s.getItem(Gi(1));t===null&&e!==null&&(Sx(e),t=e),s.setItem(Ss,xr(t))}catch{}}function Sx(s){let e=window.localStorage;try{e.setItem(Gi(1),s)}catch{e.setItem(On,s+" ".repeat(Gi(1).length-On.length)),e.removeItem(On);try{e.setItem(Gi(1),s)}catch(t){throw e.setItem(On,s),t}}}function ap(){try{let s=window.localStorage.getItem(Ss),e=window.localStorage.getItem(On);return s===null||e===null||xr(e)===s?null:e}catch{return null}}function lp(s){let e=ap();if(e===null||!vo(s)||Hl(s).status!=="empty")return!1;try{window.localStorage.setItem(Gi(s),e)}catch{return!1}return ou(xr(e))?!0:(Ol(s),!1)}function cp(){return ou(hp)}function ou(s){try{return window.localStorage.setItem(Ss,s),!0}catch{return!1}}var hp="";function kl(s,e){let t=Array.from({length:ep},(n,i)=>{let r=i+1,o=r===s;if(o&&e)return su(r,!0,e);let{status:l,save:a}=o?{status:"damaged",save:null}:Hl(r);return l==="ok"&&a?su(r,o,a):{slot:r,active:o,status:l,night:0,seen:0,lastPlayedAt:0}});try{let n=ap(),i=rp(n,0);i.status==="ok"&&(t.push(su(Wi,!1,i.save)),hp=xr(n))}catch{}return t}var Fl=class{registered;mine=`${Date.now()}-${Math.random().toFixed(12)}`;constructor(){let e=!1;try{window.localStorage.setItem(iu,this.mine),e=window.localStorage.getItem(iu)===this.mine}catch{}this.registered=e}held(){try{return this.registered&&window.localStorage.getItem(iu)===this.mine}catch{return!1}}},go=class s{static MIN_GAP_MS=500;static WINDOW_MS=5e3;slot=null;at=0;press(e,t){return this.isArmed(e,t)?t-this.at<s.MIN_GAP_MS?!1:(this.reset(),!0):(this.slot=e,this.at=t,!1)}isArmed(e,t){return this.slot===e&&t-this.at<s.WINDOW_MS}reset(){this.slot=null}};function Xi(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function wx(s){let e=new Date(s),t=n=>String(n).padStart(2,"0");return`${e.getMonth()+1}/${e.getDate()} ${t(e.getHours())}:${t(e.getMinutes())}`}var Ax=2*Math.PI*75,au={common:"\u5E38\u898B",notable:"\u6797\u5730\u660E\u661F",apex:"\u9738\u4E3B"},zl=class{handlers;version;titleScreen=document.getElementById("title-screen");startBtn=document.getElementById("btn-start");titleVersionEl=document.getElementById("title-version");titleUpdateBtn=document.getElementById("btn-title-update");titleSlotsBtn=document.getElementById("btn-title-slots");journalSlotsBtn=document.getElementById("btn-journal-saves");slotsBackdrop=document.getElementById("save-slots-backdrop");slotsList=document.getElementById("save-slots-list");slotsCloseBtn=document.getElementById("btn-save-slots-close");blockBackdrop=document.getElementById("page-block");blockText=document.getElementById("page-block-text");blockBtn=document.getElementById("btn-page-block");topBar=document.getElementById("top-bar");bottomBar=document.getElementById("bottom-thumb-bar");worldLabels=document.getElementById("world-labels");lightModeTint=document.getElementById("light-mode-tint");macroVignette=document.getElementById("macro-vignette");exitMacroBtn=document.getElementById("btn-exit-macro");snapshotBtn=document.getElementById("btn-snapshot");baitQuickBtn=document.getElementById("btn-bait-quick");snapshotFlash=document.getElementById("snapshot-flash");lightBtn=document.getElementById("btn-light-toggle");lightLabel=document.getElementById("light-toggle-label");captureBtn=document.getElementById("btn-capture-hold");captureRingWrap=document.getElementById("capture-ring-wrap");captureRingProgress=document.getElementById("capture-ring-progress");macroTag=document.getElementById("macro-species-tag");macroName=document.getElementById("macro-species-name");macroState=document.getElementById("macro-species-state");macroAlertBar=document.getElementById("macro-alert-bar");macroAlertFill=document.getElementById("macro-alert-fill");toastEl=document.getElementById("field-toast");hintEl=document.getElementById("gentle-hint");nextNightBtn=document.getElementById("btn-next-night");townBtn=document.getElementById("btn-town");townDot=document.getElementById("town-pending-dot");townBackdrop=document.getElementById("town-backdrop");townSheet=this.townBackdrop.querySelector(".modal-sheet");townCloseBtn=document.getElementById("btn-town-close");townStipendEl=document.getElementById("town-stipend");townBody=document.getElementById("town-body");townTabs=Array.from(document.querySelectorAll(".town-tab"));journalBtn=document.getElementById("btn-journal");journalBackdrop=document.getElementById("journal-backdrop");journalDrawer=document.getElementById("journal-drawer");journalCloseBtn=document.getElementById("btn-journal-close");journalSlots=document.getElementById("journal-slots");journalEcoLog=document.getElementById("journal-eco-log");journalNightLabel=document.getElementById("journal-night-label");journalUpdateBtn=document.getElementById("btn-journal-update");journalNewBanner=document.getElementById("btn-journal-new-update");captureChoiceBackdrop=document.getElementById("capture-choice-backdrop");captureChoiceTitle=document.getElementById("capture-choice-title");captureChoiceDesc=document.getElementById("capture-choice-desc");captureHouseBtn=document.getElementById("btn-choice-house");captureReleaseBtn=document.getElementById("btn-choice-release");baitPickerBackdrop=document.getElementById("bait-picker-backdrop");baitPickerTitle=document.getElementById("bait-picker-title");baitPickerDesc=document.getElementById("bait-picker-desc");baitPickerList=document.getElementById("bait-picker-list");baitPickerCloseBtn=document.getElementById("btn-bait-picker-close");muteBtn=document.getElementById("btn-mute");iconSoundOn=document.getElementById("icon-sound-on");iconSoundOff=document.getElementById("icon-sound-off");nightCurtain=document.getElementById("night-curtain");nightCurtainTitle=document.getElementById("night-curtain-title");nightCurtainSub=document.getElementById("night-curtain-sub");nightContinueBtn=document.getElementById("btn-night-continue");nightCurtainEvents=document.getElementById("night-curtain-events");joyBase=document.getElementById("virtual-joystick");joyKnob=document.getElementById("virtual-joystick-knob");labelButtons=new Map;toastTimeout=null;hintTimeout=null;isPlaying=!1;activeTownTab="terrarium";activeBaitTreeId=null;pendingCaptureId=null;latestSave=null;transitionBlocked=!1;modalGuardUntil=0;captureHold=new wl;clearConfirm=new go;slotViews=[];slotsOpenedAt=0;slotsTimer=null;constructor(e,t){this.version=e,this.handlers=t,this.titleVersionEl.textContent=`v${e}`,this.journalUpdateBtn.textContent=`v${e} \xB7 \u6AA2\u67E5\uFF0F\u66F4\u65B0`,this.syncInert(),this.buildTreeLabels(),this.bindEvents()}buildTreeLabels(){this.worldLabels.innerHTML="";for(let e of ki){let t=document.createElement("button");t.type="button",t.className="tree-label",t.dataset.treeId=e.id,t.innerHTML=`<span class="node-dot"></span><span class="tree-title">${e.nameZh}</span><span class="tree-prompt">\u8D70\u8FD1\u89C0\u5BDF</span>`,t.addEventListener("click",n=>{n.stopPropagation(),this.handlers.onTapTreeMarker(e.id)}),this.worldLabels.appendChild(t),this.labelButtons.set(e.id,t)}}closeBackdrop(e){e.classList.contains("open")&&(this.modalGuardUntil=performance.now()+360),e.classList.remove("open"),this.syncInert()}bindEvents(){document.addEventListener("click",i=>{this.isAnyModalOpen()||performance.now()>=this.modalGuardUntil||(i.stopPropagation(),i.preventDefault())},!0),this.startBtn.addEventListener("click",()=>{this.startBtn.dataset.gate!=="loading"&&this.handlers.onStart()}),this.titleSlotsBtn.addEventListener("click",()=>this.openSaveSlots()),this.journalSlotsBtn.addEventListener("click",()=>this.openSaveSlots()),this.slotsCloseBtn.addEventListener("click",()=>this.closeSaveSlots()),this.slotsBackdrop.addEventListener("click",i=>{i.target===this.slotsBackdrop&&this.closeSaveSlots()}),this.titleUpdateBtn.addEventListener("click",()=>this.handlers.onApplyUpdate()),this.journalNewBanner.addEventListener("click",()=>this.handlers.onApplyUpdate()),this.journalUpdateBtn.addEventListener("click",()=>this.handlers.onManualCheckUpdate()),this.lightBtn.addEventListener("click",()=>{this.transitionBlocked||this.handlers.onToggleLight()}),this.exitMacroBtn.addEventListener("click",()=>{this.transitionBlocked||this.handlers.onExitMacro()}),this.snapshotBtn.addEventListener("click",()=>{this.transitionBlocked||this.handlers.onTakeSnapshot()}),this.baitQuickBtn.addEventListener("click",()=>{this.transitionBlocked||this.activeBaitTreeId&&this.handlers.onApplyBaitQuick(this.activeBaitTreeId)}),this.nextNightBtn.addEventListener("click",()=>{this.transitionBlocked||this.handlers.onNextNight()}),this.muteBtn.addEventListener("click",()=>this.handlers.onToggleMute()),this.townBtn.addEventListener("click",()=>{this.transitionBlocked||this.openTown()}),this.townCloseBtn.addEventListener("click",()=>this.closeTown()),this.townBackdrop.addEventListener("click",i=>{i.target===this.townBackdrop&&this.closeTown()});for(let i of this.townTabs)i.addEventListener("click",()=>{let r=i.dataset.tab;this.activeTownTab=r,this.updateTownTabHighlight(),this.latestSave&&this.renderTown(this.latestSave)});this.journalBtn.addEventListener("click",()=>{this.transitionBlocked||this.openJournal()}),this.journalCloseBtn.addEventListener("click",()=>this.closeJournal()),this.journalBackdrop.addEventListener("click",i=>{i.target===this.journalBackdrop&&this.closeJournal()}),this.captureHouseBtn.addEventListener("click",i=>{i.stopPropagation();let r=this.pendingCaptureId;r&&(this.pendingCaptureId=null,this.handlers.onHouseCaptured(r))}),this.captureReleaseBtn.addEventListener("click",i=>{i.stopPropagation();let r=this.pendingCaptureId;r&&(this.pendingCaptureId=null,this.handlers.onReleaseAfterCapture(r))}),this.baitPickerCloseBtn.addEventListener("click",()=>this.closeBaitPicker()),this.baitPickerBackdrop.addEventListener("click",i=>{i.target===this.baitPickerBackdrop&&this.closeBaitPicker()});let e=i=>{i.preventDefault(),!(this.isModalInputGuarded()||!this.captureHold.press(i))&&(this.captureBtn.classList.add("holding"),this.handlers.onHoldCaptureChange(!0))},t=()=>{this.captureBtn.classList.remove("holding"),this.handlers.onHoldCaptureChange(!1)},n=i=>{this.captureHold.release(i.pointerId)&&t()};this.captureBtn.addEventListener("pointerdown",e),window.addEventListener("pointerup",n),window.addEventListener("pointercancel",n),this.captureBtn.addEventListener("pointerleave",i=>{i.buttons===0&&n(i)}),window.addEventListener("blur",()=>{this.captureHold.reset(),t()})}updateTownTabHighlight(){for(let e of this.townTabs)e.classList.toggle("active",e.dataset.tab===this.activeTownTab)}isJournalOpen(){return this.journalBackdrop.classList.contains("open")}isAnyModalOpen(){return this.journalBackdrop.classList.contains("open")||this.townBackdrop.classList.contains("open")||this.captureChoiceBackdrop.classList.contains("open")||this.baitPickerBackdrop.classList.contains("open")||this.slotsBackdrop.classList.contains("open")||this.isBlocked()}isModalInputGuarded(){return this.isAnyModalOpen()||performance.now()<this.modalGuardUntil}openBaitPicker(e,t){this.clearToast(),this.baitPickerTitle.textContent=`\u5728${Nt[e].nameZh}\u5857\u62B9\u8A98\u990C`;let n=t.baits[e];this.baitPickerDesc.textContent=n?`\u76EE\u524D\u6A39\u4E0A\u5DF2\u6709\u300C${_n[n.baitId].nameZh}\u300D\uFF08\u5269 ${n.nightsLeft} \u665A\uFF09\u3002\u9078\u64C7\u5176\u4ED6\u8A98\u990C\u5C07\u8986\u84CB\u539F\u6709\u9999\u6C23\u3002`:"\u9078\u64C7\u4E00\u7A2E\u963F\u73E0\u59E8\u7684\u5929\u7136\u8A98\u990C\uFF0C\u6EAB\u67D4\u5438\u5F15\u559C\u597D\u7684\u7532\u87F2\u524D\u4F86\u3002",this.baitPickerList.innerHTML="";for(let i of Fi){let r=t.economy.baitInventory[i]??0;if(r<=0)continue;let o=_n[i],l=!!(n&&n.baitId===i&&n.nightsLeft>=o.nights),a=document.createElement("button");a.type="button",a.className=`mini-btn wide${i==="rice_wine"?" accent":""}`,a.disabled=l,a.textContent=l?`${o.nameZh}\uFF08\u5DF2\u5857\u6EFF ${o.nights} \u665A\uFF09`:`${o.nameZh}\uFF08\u6301\u6709 ${r} \xB7 ${o.nights} \u665A\uFF09`,a.addEventListener("click",()=>{this.transitionBlocked||(this.closeBaitPicker(),this.handlers.onSelectBait(e,i))}),this.baitPickerList.appendChild(a)}this.openBackdrop(this.baitPickerBackdrop)}closeBaitPicker(){this.closeBackdrop(this.baitPickerBackdrop),this.baitPickerList.innerHTML=""}showUpdateBanner(e){let t=`\u6709\u65B0\u7248 v${e}\uFF0C\u9EDE\u9019\u88E1\u66F4\u65B0`;this.titleUpdateBtn.textContent=t,this.titleUpdateBtn.classList.add("visible"),this.journalNewBanner.textContent=t,this.journalNewBanner.classList.add("visible")}hideUpdateBanner(){this.titleUpdateBtn.classList.remove("visible"),this.journalNewBanner.classList.remove("visible")}setTransitionBlocked(e){this.transitionBlocked=e,this.syncInert()}syncInert(){let e=o=>o.classList.contains("open"),t=[this.baitPickerBackdrop,this.captureChoiceBackdrop,this.townBackdrop,this.journalBackdrop,this.slotsBackdrop],n=this.isBlocked(),i=this.transitionBlocked||n,r=i||t.some(e);for(let o of[this.topBar,this.bottomBar,this.worldLabels,this.baitQuickBtn,this.exitMacroBtn,this.snapshotBtn])o.toggleAttribute("inert",r);this.titleScreen.toggleAttribute("inert",r||this.isPlaying);for(let o of t)o.toggleAttribute("inert",i||!e(o));this.nightCurtain.toggleAttribute("inert",n),this.blockBackdrop.toggleAttribute("inert",!n)}openBackdrop(e){e.classList.add("open"),this.syncInert()}isBlocked(){return this.blockBackdrop.classList.contains("open")}showBlock(e,t="",n=()=>{}){this.clearToast(),this.blockText.textContent=e,this.blockBtn.textContent=t,this.blockBtn.hidden=!t,this.blockBtn.onclick=n,this.openBackdrop(this.blockBackdrop)}hideBlock(){this.closeBackdrop(this.blockBackdrop)}updatePendingBadge(e){this.townDot.classList.toggle("visible",e>0)}updateBaitControl(e,t){this.activeBaitTreeId=t;let n=Fi.reduce((r,o)=>r+(e.economy.baitInventory[o]??0),0),i=this.isPlaying&&t!==null&&n>0;if(this.baitQuickBtn.classList.toggle("visible",i),i&&t){let r=e.baits[t];this.baitQuickBtn.textContent=r?`\u7E8C\u88DC\u8A98\u990C\uFF08\u5269${r.nightsLeft}\u665A\uFF09`:`\u5857\u62B9\u8A98\u990C\uFF08${n}\uFF09`}}markReady(){this.startBtn.dataset.gate="ready",this.startBtn.textContent="\u5165\u6797\u63A2\u7D22"}markLoadError(e){this.startBtn.dataset.gate="loading",this.startBtn.textContent="\u8F09\u5165\u5931\u6557\uFF0C\u8ACB\u91CD\u6574",this.showToast(e,1e4)}enterPlaying(){this.isPlaying=!0,this.titleScreen.classList.add("hidden"),this.syncInert(),this.topBar.classList.add("visible"),this.bottomBar.classList.add("visible"),this.worldLabels.classList.add("active");let e=window.matchMedia("(pointer: coarse)").matches;this.hintEl.textContent=e?"\u62D6\u66F3\u79FB\u52D5\u6216\u9EDE\u64CA\u5C0F\u5F91\u524D\u884C \xB7 \u9760\u8FD1\u6A39\u6728\u9EDE\u64CA\u89C0\u5BDF":"WASD \u79FB\u52D5\u6216\u9EDE\u64CA\u6797\u9593\u5C0F\u5F91 \xB7 \u9760\u8FD1\u6A39\u6728\u9EDE\u64CA\u89C0\u5BDF",this.hintEl.classList.add("visible"),this.hintTimeout&&window.clearTimeout(this.hintTimeout),this.hintTimeout=window.setTimeout(()=>{this.hintEl.classList.remove("visible")},5e3)}setJoystickVisual(e,t,n,i,r){if(!e){this.joyBase.classList.remove("active");return}this.joyBase.classList.add("active"),this.joyBase.style.left=`${t}px`,this.joyBase.style.top=`${n}px`,this.joyKnob.style.transform=`translate(${i}px, ${r}px)`}setLightMode(e){let t=e==="red";this.lightBtn.classList.toggle("red-mode",t),this.lightModeTint.classList.toggle("red-mode",t),this.lightLabel.textContent=t?"\u7D05\u5149":"\u767D\u5149"}setMuted(e){this.iconSoundOn.style.display=e?"none":"block",this.iconSoundOff.style.display=e?"block":"none"}setMacroMode(e,t,n=!1,i=!1,r){this.macroVignette.classList.toggle("active",e),this.exitMacroBtn.classList.toggle("visible",e),this.snapshotBtn.classList.toggle("visible",e&&n),this.baitQuickBtn.classList.toggle("macro-pos",e),this.worldLabels.classList.toggle("hidden",e),this.bottomBar.classList.toggle("macro-layout",e),this.macroTag.classList.toggle("visible",e),this.toastEl.classList.toggle("macro-active",e),this.captureBtn.classList.toggle("visible",e&&n&&!i),this.macroAlertBar.classList.toggle("hidden",!n||i),e?(this.hintTimeout&&(window.clearTimeout(this.hintTimeout),this.hintTimeout=null),this.hintEl.classList.remove("visible"),this.clearToast(),this.joyBase.classList.remove("active"),t&&(this.macroName.textContent=t),n||(this.macroState.textContent=r??"\u6A39\u76AE\u4E0A\u5FAE\u5149\u6D41\u52D5\uFF0C\u6B64\u523B\u672A\u898B\u7532\u87F2\u68F2\u606F",this.macroState.classList.remove("state-alert","state-calm"),this.captureRingWrap.classList.remove("visible","alert"))):(this.captureBtn.classList.remove("holding"),this.captureRingWrap.classList.remove("visible","alert"))}updateMacroHUD(e,t,n,i,r=0,o="white"){if(i){this.macroState.textContent="\u5DF2\u8A18\u9304\u904E\u7684\u670B\u53CB \xB7 \u975C\u975C\u89C0\u5BDF\u4E2D",this.macroState.classList.remove("state-alert","state-calm"),this.macroAlertBar.classList.add("hidden"),this.captureRingWrap.classList.remove("visible");return}this.macroAlertBar.classList.remove("hidden");let l=Math.max(0,Math.min(1,r));this.macroAlertFill.style.width=`${Math.round(l*100)}%`,this.macroAlertFill.classList.toggle("calming",o==="red"),t==="ALERT"?(this.macroState.textContent=o==="red"?"\u7D05\u5149\u5B89\u64AB\u4E2D\uFF0C\u8B66\u6212\u6B63\u5728\u6D88\u9000\u2026":"\u8B66\u6212\u4E2D\uFF01\u5207\u63DB\u7D05\u5149\u6216\u79FB\u958B\u5149\u675F",this.macroState.classList.toggle("state-alert",o!=="red"),this.macroState.classList.toggle("state-calm",o==="red")):t==="FEEDING"&&(n>.02?(this.macroState.textContent="\u96D9\u624B\u7DE9\u6162\u9760\u8FD1\u4E2D\u2026",this.macroState.classList.remove("state-alert","state-calm")):o==="red"&&l>.06?(this.macroState.textContent="\u7D05\u5149\u67D4\u548C\u5B89\u64AB\u4E2D\uFF0C\u6B63\u5728\u5E73\u975C\u4E0B\u4F86",this.macroState.classList.remove("state-alert"),this.macroState.classList.add("state-calm")):o==="white"&&l>.14?(this.macroState.textContent="\u767D\u5149\u904E\u4EAE\uFF0C\u7532\u87F2\u958B\u59CB\u4E0D\u5B89\u2026",this.macroState.classList.add("state-alert"),this.macroState.classList.remove("state-calm")):o==="red"?(this.macroState.textContent="\u7D05\u5149\u67D4\u548C\u89C0\u5BDF\u4E2D \xB7 \u5B89\u5FC3\u5438\u98DF",this.macroState.classList.remove("state-alert"),this.macroState.classList.add("state-calm")):(this.macroState.textContent="\u6B63\u5728\u5438\u98DF\u6A39\u6DB2\uFF08\u767D\u5149\u76F4\u5C04\u6703\u9A5A\u52D5\u7260\uFF09",this.macroState.classList.remove("state-alert","state-calm")));let a=n>.01||t==="ALERT";this.captureRingWrap.classList.toggle("visible",a&&e.visible),this.captureRingWrap.classList.toggle("alert",t==="ALERT"),e.visible&&(this.captureRingWrap.style.left=`${e.x}px`,this.captureRingWrap.style.top=`${e.y}px`);let c=Ax*(1-Math.max(0,Math.min(1,n)));this.captureRingProgress.style.strokeDashoffset=`${c}`}updateTreeLabels(e,t,n,i){if(!this.isPlaying||!n){for(let a of this.labelButtons.values())a.style.display="none";return}let r=window.innerWidth,o=window.innerHeight,l=new R;for(let a of ki){let c=this.labelButtons.get(a.id);if(!c)continue;l.set(...a.labelAnchor);let h=e.projectToScreen(l),u=h.visible&&h.x>42&&h.x<r-42&&h.y>106&&h.y<o-122;c.style.display=u?"flex":"none",u&&(c.style.left=`${h.x}px`,c.style.top=`${h.y}px`);let d=a.id===t;c.classList.toggle("nearby",d);let f=!!i.baits[a.id];c.classList.toggle("baited",f);let g=c.querySelector(".tree-prompt");g&&(g.textContent=d?f?"\u9999\u990C\u4E2D \xB7 \u9EDE\u64CA\u89C0\u5BDF":"\u9EDE\u64CA\u9760\u8FD1\u89C0\u5BDF":f?"\u9999\u990C\u6563\u767C\u4E2D":"\u6B65\u884C\u524D\u5F80")}}clearToast(){this.toastTimeout&&(window.clearTimeout(this.toastTimeout),this.toastTimeout=null),this.toastEl.classList.remove("show")}showToast(e,t=3400){this.hintEl.classList.remove("visible"),this.toastEl.textContent=e,this.toastEl.classList.add("show"),this.toastTimeout&&window.clearTimeout(this.toastTimeout),this.toastTimeout=window.setTimeout(()=>{this.toastEl.classList.remove("show"),this.toastTimeout=null},t)}triggerSnapshotFlash(){this.snapshotFlash.classList.add("flash"),requestAnimationFrame(()=>{requestAnimationFrame(()=>{this.snapshotFlash.classList.remove("flash")})})}async playNightTransition(e){this.nightCurtainTitle.textContent="\u591C\u8272\u8F49\u63DB\u4E2D",this.nightCurtainSub.textContent="\u5C71\u98A8\u5439\u904E\u6A39\u68A2\u2026",this.nightCurtainEvents.textContent="",this.nightCurtain.classList.add("visible"),await new Promise(n=>window.setTimeout(n,700));let t=e();this.nightCurtainTitle.textContent=`\u7B2C ${t.nightCount} \u591C`,this.nightCurtainSub.textContent=`\u5C71\u5D50\u518D\u8D77 \xB7 \u4ECA\u591C${t.moonName}`,this.nightCurtainEvents.replaceChildren(...t.summaryText.split(`
`).map(n=>{let i=document.createElement("p");return i.textContent=n,i})),await new Promise(n=>window.setTimeout(n,500)),this.nightContinueBtn.hidden=!1,this.nightContinueBtn.focus({preventScroll:!0}),await new Promise(n=>this.nightCurtain.addEventListener("click",()=>n(),{once:!0})),this.nightContinueBtn.hidden=!0,this.nightCurtain.classList.remove("visible"),await new Promise(n=>window.setTimeout(n,650))}openCaptureChoice(e,t){this.pendingCaptureId=e.id,this.captureChoiceTitle.textContent=`\u8F15\u8F15\u6367\u8D77\u4E86\u300C${e.nameZh}\u300D`,this.captureChoiceDesc.textContent=`${e.sizeMm} mm \xB7 ${au[e.rarity]}\u3002\u8981\u5E36\u56DE\u5F8C\u9662\u5FAE\u98FC\u990A\u7BB1\u7167\u8B77\u4E00\u9663\u5B50\uFF0C\u9084\u662F\u6EAB\u67D4\u8A18\u4E0B\u5F8C\u7559\u5728\u6A39\u5E79\uFF1F`,this.captureHouseBtn.disabled=!t,this.captureHouseBtn.textContent=t?"\u5E36\u56DE\u5F8C\u9662\u98FC\u990A\u7BB1":"\u98FC\u990A\u7BB1\u5DF2\u6EFF\uFF083/3\uFF09",this.openBackdrop(this.captureChoiceBackdrop)}closeCaptureChoice(){this.pendingCaptureId=null,this.closeBackdrop(this.captureChoiceBackdrop)}openTown(e){this.transitionBlocked||(this.clearToast(),e&&(this.activeTownTab=e),this.updateTownTabHighlight(),this.latestSave&&this.renderTown(this.latestSave),this.townSheet.scrollTop=0,this.openBackdrop(this.townBackdrop))}closeTown(){this.closeBackdrop(this.townBackdrop)}renderTown(e){if(this.latestSave=e,this.townStipendEl.textContent=`${e.economy.stipend} \u9EDE`,this.townBody.innerHTML="",this.activeTownTab==="terrarium"){let n=document.createElement("div");if(n.className="panel-subnote",n.textContent=`\u5F8C\u9662\u5FAE\u98FC\u990A\u7BB1 \xB7 ${e.terrarium.slots.length} / ${e.terrarium.capacity} \u69FD\uFF08\u6EAB\u6F64\u6696\u71C8\u30FB\u82D4\u861A\u6C89\u6728\uFF09`,this.townBody.appendChild(n),e.terrarium.slots.length===0){let i=document.createElement("div");i.className="empty-card",i.textContent="\u73BB\u7483\u751F\u614B\u76D2\u6B63\u975C\u975C\u7B49\u5F85\u7B2C\u4E00\u4F4D\u5BA2\u4EBA\u3002\u5728\u5FAE\u8DDD\u89C0\u5BDF\u4E2D\u9577\u6309\u8F15\u67D4\u6355\u6349\u5F8C\uFF0C\u5373\u53EF\u5E36\u56DE\u7167\u8B77\u4E26\u653E\u6B78\u3002",this.townBody.appendChild(i);return}for(let i of e.terrarium.slots){let r=e.beetles[i],o=r.lastFedNight===e.nightCount,l=o?"\u4ECA\u665A\u5DF2\u7167\u8B77":e.economy.stipend>=mo?`\u9935\u98DF\u679C\u51CD\uFF08${mo} \u9EDE\uFF09`:"\u5C71\u6797\u679C\u9732\uFF08\u514D\u8CBB\uFF09",a=document.createElement("div");a.className="town-card",a.innerHTML=`
          <div class="town-card-head">
            <span class="slot-name">${r.nameZh}</span>
            <span class="slot-badge done">${au[r.rarity]} \xB7 ${r.sizeMm}mm</span>
          </div>
          <div class="town-card-meta">\u6D3B\u529B ${r.vitality} \xB7 \u89AA\u8FD1\u5EA6 ${r.affinity} \xB7 \u653E\u6B78 ${r.releasedCount} \u6B21</div>
          <div class="town-card-actions">
            <button type="button" class="mini-btn" data-action="feed"${o?" disabled":""}>${l}</button>
            <button type="button" class="mini-btn accent" data-action="release">\u653E\u6B78\u5C71\u6797</button>
          </div>
        `,a.querySelector('[data-action="feed"]')?.addEventListener("click",()=>this.handlers.onFeedBeetle(i)),a.querySelector('[data-action="release"]')?.addEventListener("click",()=>this.handlers.onReleaseTerrariumBeetle(i)),this.townBody.appendChild(a)}return}if(this.activeTownTab==="chen"){let n=mr(e),i=document.createElement("div");i.className="panel-subnote",i.textContent="\u5C0F\u9673\u7814\u7A76\u54E1\uFF1A\u300C\u5FAE\u8DDD\u751F\u614B\u7167\u3001\u521D\u6B21\u76EE\u64CA\u8207\u5730\u76E4\u65B0\u6293\u75D5\u90FD\u53EF\u4EE5\u5E36\u4F86\u63DB\u7814\u7A76\u6D25\u8CBC\uFF01\u300D",this.townBody.appendChild(i);let r=document.createElement("div");if(r.className="town-card",n.total>0){let o=n.items.map(l=>`<div class="claim-row"><span>${Xi(l.label)}</span><span>+${l.points} \u9EDE</span></div>`).join("");r.innerHTML=`${o}<button type="button" class="mini-btn accent wide" id="btn-claim-stipend">\u63D0\u4EA4\u4E26\u9818\u53D6 ${n.total} \u9EDE\u6D25\u8CBC</button>`,r.querySelector("#btn-claim-stipend")?.addEventListener("click",()=>this.handlers.onClaimStipend())}else r.innerHTML='<div class="empty-inline">\u76EE\u524D\u6C92\u6709\u672A\u63D0\u4EA4\u7684\u65B0\u767C\u73FE\u3002\u53BB\u6797\u9593\u62CD\u4E0B\u7532\u87F2\u8EAB\u5F71\u6216\u89C0\u5BDF\u4E0B\u4E00\u591C\u7684\u6293\u75D5\u5427\uFF01</div>';this.townBody.appendChild(r);return}let t=document.createElement("div");t.className="panel-subnote",t.textContent="\u963F\u73E0\u59E8\u96DC\u8CA8\u5E97\uFF1A\u300C\u5929\u7136\u767C\u9175\u7684\u679C\u871C\u4E0D\u50B7\u751F\u614B\uFF0C\u5857\u5728\u6A39\u5E79\u4E0A\u80FD\u6EAB\u67D4\u5F15\u4F86\u8001\u670B\u53CB\u5594\u3002\u300D",this.townBody.appendChild(t);for(let n of Fi){let i=_n[n],r=e.economy.baitInventory[n]??0,o=e.economy.stipend>=i.price,l=document.createElement("div");l.className="town-card",l.innerHTML=`
        <div class="town-card-head">
          <span class="slot-name">${i.nameZh}</span>
          <span class="slot-badge">${i.nights} \u665A \xB7 \u6301\u6709 ${r}</span>
        </div>
        <div class="town-card-meta">${i.desc}</div>
        <div class="town-card-actions">
          <button type="button" class="mini-btn accent"${o?"":" disabled"}>\u8CFC\u8CB7\uFF08${i.price} \u9EDE\uFF09</button>
        </div>
      `,l.querySelector("button")?.addEventListener("click",()=>this.handlers.onBuyBait(n)),this.townBody.appendChild(l)}}renderJournal(e){this.latestSave=e;let t=Fn[e.moonPhaseIndex%Fn.length];this.journalNightLabel.textContent=`\u7B2C ${e.nightCount} \u591C \xB7 ${t.name}`,this.journalSlots.innerHTML="";for(let n of ht){let i=e.beetles[n],r=rn[n],o=document.createElement("div");o.className=`journal-slot${i.captured?" captured":""}`;let l=Mh(i.snapshotDataUrl),a=l?`<img src="${l}" alt="${Xi(i.nameZh)}" />`:r.modelPath.includes("stag")||n==="crimson_edge"?'<svg viewBox="0 0 64 64"><path d="M24 10 C20 18 22 24 27 26 M40 10 C44 18 42 24 37 26 M24 28 C20 36 22 48 27 54 L37 54 C42 48 44 36 40 28 Z"/></svg>':'<svg viewBox="0 0 64 64"><path d="M32 10 L26 22 M32 10 L35 16 M32 22 C22 26 20 42 24 52 C28 56 36 56 40 52 C44 42 42 26 32 22 Z"/></svg>',c=i.location==="terrarium"?"\u98FC\u990A\u7BB1\u4E2D":i.captured?`\u5DF2\u8A18\u9304 \xB7 \u89AA\u8FD1 ${i.affinity}`:i.fledCount>0?"\u66FE\u53D7\u9A5A\u98DB\u96E2":i.treeId?Nt[i.treeId].nameZh:"\u96B1\u853D\u4E2D",h=i.scars.length>0?`<div class="slot-scar">\u5370\u8A18\uFF1A${Xi(i.scars.join("\u3001"))}</div>`:"";o.innerHTML=`
        <div class="slot-thumb">${a}</div>
        <div class="slot-info">
          <div class="slot-name-row">
            <span class="slot-name">${Xi(i.nameZh)} <small class="rarity-chip ${i.rarity}">${au[i.rarity]}</small></span>
            <span class="slot-badge${i.captured||i.location==="terrarium"?" done":""}">${Xi(c)}</span>
          </div>
          <div class="slot-sci">${Xi(i.scientificName)} \xB7 ${i.sizeMm}mm</div>
          ${h}
          <p class="slot-note">${Xi(i.lastNote)}</p>
        </div>
      `,this.journalSlots.appendChild(o)}this.journalEcoLog.innerHTML=e.ecologyLog.slice(-6).reverse().map(n=>`<div class="eco-row"><span class="eco-night">\u7B2C${n.night}\u591C</span><span>${Xi(n.text)}</span></div>`).join("")}openJournal(){this.transitionBlocked||(this.clearToast(),this.journalDrawer.scrollTop=0,this.openBackdrop(this.journalBackdrop))}closeJournal(){this.closeBackdrop(this.journalBackdrop)}openSaveSlots(){this.transitionBlocked||(this.clearToast(),this.clearConfirm.reset(),this.handlers.onOpenSaveSlots(),this.closeBackdrop(this.journalBackdrop),this.slotsOpenedAt=performance.now(),this.openBackdrop(this.slotsBackdrop))}closeSaveSlots(){performance.now()-this.slotsOpenedAt<360||this.closeBackdrop(this.slotsBackdrop)}renderSaveSlots(e){this.slotViews=e;let t=performance.now();this.slotsList.innerHTML="",this.titleSlotsBtn.textContent="\u9032\u5EA6\u6A94 \xB7 \u8B80\u4E0D\u5230";for(let n of e){let i=document.createElement("div");i.className=n.active?"town-card slot-card active":"town-card slot-card",i.dataset.slot=String(n.slot);let r=document.createElement("div");r.className="town-card-head";let o=document.createElement("strong"),l=n.slot===Wi;if(o.textContent=l?"\u820A\u7248\u5F8C\u4F86\u5B58\u7684\u9032\u5EA6":`\u9032\u5EA6\u6A94 ${n.slot}`,r.appendChild(o),n.active){let d=document.createElement("span");d.className="slot-tag",d.textContent="\u4F7F\u7528\u4E2D",r.appendChild(d),this.titleSlotsBtn.textContent=`\u9032\u5EA6\u6A94 ${n.slot} \xB7 ${n.status==="damaged"?"\u8B80\u4E0D\u5230":`\u7B2C ${n.night} \u591C`}`}let a=this.clearConfirm.isArmed(n.slot,t),c=document.createElement("div");c.className="town-card-meta",c.textContent=n.status==="empty"?"\u7A7A\u7684":n.status==="damaged"?"\u5167\u5BB9\u640D\u58DE\uFF0C\u8B80\u4E0D\u5230":a?l?"\u7565\u904E\u5F8C\u9019\u88E1\u5C31\u770B\u4E0D\u5230\u4E86":"\u6E05\u6389\u5C31\u6551\u4E0D\u56DE\u4F86":`\u7B2C ${n.night} \u591C \xB7 \u9047\u898B ${n.seen}\uFF0F${ht.length} \u96BB \xB7 ${wx(n.lastPlayedAt)}`;let h=document.createElement("div");h.className="town-card-actions";let u=(d,f,g,y)=>{let m=document.createElement("button");m.type="button",m.className=g?"mini-btn accent":"mini-btn",m.dataset.role=d,m.textContent=f,m.addEventListener("click",()=>{performance.now()-this.slotsOpenedAt>=360&&y()}),h.appendChild(m)};if(!n.active&&n.status!=="damaged"&&u("select",l?"\u653E\u9032\u7A7A\u683C":n.status==="empty"?"\u958B\u65B0\u9032\u5EA6":"\u63DB\u5230\u9019\u500B\u9032\u5EA6",!0,()=>this.handlers.onSelectSlot(n.slot)),n.active&&n.status==="damaged"&&u("select","\u518D\u8B80\u4E00\u6B21",!0,()=>this.handlers.onSelectSlot(n.slot)),n.status!=="empty"){let d=l?"\u7565\u904E":n.active?"\u5F9E\u982D\u958B\u59CB":"\u522A\u9664";u("clear",a?`\u518D\u6309\u4E00\u6B21${d}`:d,a,()=>this.pressClear(n.slot))}i.append(r,c,h),this.slotsList.appendChild(i)}}pressClear(e){let t=this.clearConfirm.press(e,performance.now());if(this.slotsTimer!==null&&window.clearTimeout(this.slotsTimer),this.slotsTimer=null,t){this.handlers.onClearSlot(e);return}this.renderSaveSlots(this.slotViews),this.slotsTimer=window.setTimeout(()=>this.renderSaveSlots(this.slotViews),go.WINDOW_MS+50)}};var ws="0.2.3";async function Rx(){let s=document.getElementById("game-canvas"),e=new ml,t=new Nl(s),n=Date.now(),i=new Fl;i.registered&&op();let r=ip(),o=Hl(r??0,n),l=r===null||o.status==="damaged",a=o.save,c=0,h=!1;wf(a,n)?(a.nightCount+=1,a.moonPhaseIndex=(a.moonPhaseIndex+1)%Fn.length,c=Th(a,{nowMs:n,isOffline:!0}).length,h=!(r!==null&&!l&&i.held()&&ru(r,a))):a.lastPlayedAt=n;let u="title",d=!1,f=null,g=null,y=null,m=null,p=!1,_=null,T=0,x=0,w=!1,A=()=>{let v=Date.now();v-x<6e3||(x=v,Y.showToast("\u88DD\u7F6E\u5132\u5B58\u7A7A\u9593\u5DF2\u6EFF\u6216\u53D7\u9650\uFF0C\u672C\u6B21\u9032\u5EA6\u53EF\u80FD\u7121\u6CD5\u4FDD\u5B58",4200))},S=()=>{if(N(),r===null||l||w||!i.held())return!1;let v=ru(r,a);return v||A(),v},C=()=>{a.lastPlayedAt=Date.now(),S()},M=()=>Y.renderSaveSlots(kl(r,l?null:a)),b=v=>{w=!0;let P=()=>window.location.replace(v);Y.showBlock("\u6B63\u5728\u91CD\u65B0\u8F09\u5165\u2026","\u6C92\u53CD\u61C9\u5C31\u9EDE\u9019\u88E1",P),P()},L=async()=>{Y.showBlock("\u6B63\u5728\u91CD\u65B0\u8F09\u5165\u2026");let v="";await _h(ws,{navigateFn:P=>v=P})?b(v):Y.showBlock("\u76EE\u524D\u7121\u6CD5\u9023\u7DDA\uFF0C\u9023\u4E0A\u7DB2\u8DEF\u5F8C\u518D\u8A66\u3002","\u6539\u5728\u9019\u88E1\u73A9",()=>void L())},N=()=>{w||!i.registered||i.held()||Y.isBlocked()||Y.showBlock("\u904A\u6232\u5DF2\u7D93\u5728\u5225\u7684\u5730\u65B9\u6253\u958B\u3002\u9019\u88E1\u5148\u66AB\u505C\uFF0C\u514D\u5F97\u5169\u908A\u7684\u9032\u5EA6\u4E92\u76F8\u84CB\u6389\u3002","\u6539\u5728\u9019\u88E1\u73A9",()=>void L())},U=async(v,P)=>{if(Y.isBlocked())return;Y.showBlock(v);let F="",W=await _h(ws,{navigateFn:be=>F=be}),X=i.held();if(X&&W&&P()){b(F);return}Y.hideBlock(),(X||!i.registered)&&Y.showToast(W?"\u88DD\u7F6E\u5B58\u4E0D\u9032\u8CC7\u6599\uFF0C\u9032\u5EA6\u7DAD\u6301\u539F\u6A23":"\u76EE\u524D\u7121\u6CD5\u9023\u7DDA\uFF0C\u9023\u4E0A\u7DB2\u8DEF\u5F8C\u518D\u8A66",4200),N(),M()},D=v=>{let P=v===Wi,F=P?kl(r,a).find(W=>W.status==="empty")?.slot:v;if(!F){Y.showToast("\u4E09\u683C\u90FD\u6709\u9032\u5EA6\uFF0C\u5148\u522A\u6389\u4E00\u683C\u624D\u653E\u5F97\u4E0B",4200);return}U(v===r?"\u6B63\u5728\u91CD\u65B0\u8B80\u53D6\u2026":`\u6B63\u5728\u6253\u958B\u9032\u5EA6\u6A94 ${F}\u2026`,()=>(a.lastPlayedAt=Date.now(),!l&&!S()?!1:(!P||lp(F))&&sp(F)))},V=v=>{if(N(),!Y.isBlocked()){if(!i.registered||v===Wi&&!cp()){Y.showToast("\u88DD\u7F6E\u5B58\u4E0D\u9032\u8CC7\u6599\uFF0C\u9032\u5EA6\u7DAD\u6301\u539F\u6A23",4200);return}if(v===Wi){M();return}if(v===r){U("\u6B63\u5728\u5F9E\u982D\u958B\u59CB\u2026",()=>Ol(v));return}Y.showToast(Ol(v)?`\u5DF2\u522A\u9664\u9032\u5EA6\u6A94 ${v}`:"\u88DD\u7F6E\u62D2\u7D55\u522A\u9664\uFF0C\u8ACB\u7A0D\u5F8C\u518D\u8A66",2800),M()}},H=()=>{u="playing",K.setTitleMode(!1),Y.enterPlaying(),e.initAndUnlock().then(()=>{e.playFlashlightClick()}),h?(A(),h=!1):c>0&&(Y.showToast(`\u4F60\u96E2\u958B\u671F\u9593\u6797\u9593\u6709\u4E86 ${c} \u5247\u65B0\u52D5\u614B\uFF0C\u53EF\u5728\u65E5\u8A8C\u67E5\u770B`,4200),c=0),J()},J=()=>{t.map.setChewMarks(a.chewMarks),t.map.updateClawScarVisuals(a.clawScars),t.map.updateBaitVisuals(a.baits),Y.renderJournal(a),Y.renderTown(a),Y.updatePendingBadge(mr(a).total),Y.updateBaitControl(a,K.getNearbyTree()??g)},G=async(v=!1)=>{let P=Date.now();if(!v&&P-T<6e4)return;T=P;let F=yh(),W=await bf(F,ws);W.status==="update"?(_=W.version,Y.showUpdateBanner(W.version),v&&Y.showToast(`\u767C\u73FE\u65B0\u7248 v${W.version}\uFF0C\u9EDE\u64CA\u66F4\u65B0\u6309\u9215\u5373\u53EF\u8F09\u5165`,3600)):W.status==="current"?(_=null,Y.hideUpdateBanner(),v&&Y.showToast(`\u76EE\u524D\u5DF2\u662F\u6700\u65B0\u7248\u672C v${ws}`,2600)):(_=null,Y.hideUpdateBanner(),v&&Y.showToast("\u76EE\u524D\u7121\u6CD5\u9023\u7DDA\u6AA2\u67E5\u66F4\u65B0\uFF0C\u8ACB\u78BA\u8A8D\u7DB2\u8DEF\u5F8C\u518D\u8A66",3e3))},K=new El(t.scene,t.camera,t.map,{onStep:v=>{e.playFootstep(v)},onArriveAtTree:v=>{u==="playing"&&K.getMode()==="exploration"&&ge(v)}});K.setAspect(window.innerWidth/Math.max(1,window.innerHeight));let se=()=>{let v=Fn[a.moonPhaseIndex%Fn.length];t.applyMoonPhase(v),ee.setMoonWarinessBonus(v.warinessBonus)},ee=new Ml(t.scene,t.gltfLoader,{onAlertStart:v=>{e.playAlertRasp(),f===v&&navigator.vibrate?.(18)},onFled:(v,P,F,W)=>{e.playWingBuzz(),navigator.vibrate?.([20,40,30]);let X=a.beetles[v];X.previousTreeId=P,X.treeId=F,X.fledCount+=1,X.wariness=Math.min(1,X.wariness+.16),X.spottedThisNight=!1,X.lastNote=F?`\u7B2C ${a.nightCount} \u591C\u53D7\u9A5A\u632F\u7FC5\u98DB\u96E2\u4E86${yt[P].nameZh}\uFF0C\u5F80${yt[F].nameZh}\u65B9\u5411\u98DB\u53BB\u3002`:`\u7B2C ${a.nightCount} \u591C\u53D7\u9A5A\u98DB\u96E2\u4E86${yt[P].nameZh}\uFF0C\u96B1\u5165\u591C\u6797\u6DF1\u8655\u3002`,a.chewMarks[P]=!0,f=null,g=null,y=null,m=v,ee.setCaptureTarget(null),Y.closeCaptureChoice(),K.startFleeWatch(W,2.7),Y.setMacroMode(!1),Y.showToast(F?`${X.nameZh}\u53D7\u9A5A\u632F\u7FC5\u8D77\u98DB\uFF01\u6B63\u98DB\u5F80${yt[F].nameZh}\u65B9\u5411\u2026`:`${X.nameZh}\u53D7\u9A5A\u98DB\u5165\u591C\u6797\u6DF1\u8655\uFF0C\u660E\u665A\u518D\u5FAA\u9999\u6C23\u5C0B\u8A2A\u5427`,4200),J(),C()},onFleeFlightProgress:(v,P)=>{m===v&&K.updateFleeWatchTarget(P)},onFleeLanded:(v,P)=>{m===v&&(m=null,Y.showToast(P?`${a.beetles[v].nameZh}\u505C\u843D\u5728\u4E86${yt[P].nameZh}\u4E0A\uFF0C\u6CBF\u8457\u6797\u9593\u5C0F\u5F91\u53BB\u5C0B\u8A2A\u5427`:`${a.beetles[v].nameZh}\u5DF2\u96B1\u5165\u6797\u9593\u6DF1\u8655\uFF0C\u660E\u665A\u4E5F\u8A31\u6703\u56DE\u4F86`,3800))},onCaptured:v=>{e.playCaptureChime(),navigator.vibrate?.(25),ee.setCaptureTarget(null),ee.resetAlertness(v),y=v,$f(a,v);let P=a.beetles[v];P.lastNote=`\u7B2C ${a.nightCount} \u591C\u65BC${Nt[P.treeId??"ash"].nameZh}\u4EE5\u67D4\u548C\u5FAE\u5149\u8F15\u5DE7\u8A18\u9304\u3002${rn[v].defaultNote}`,P.snapshotDataUrl||(P.snapshotDataUrl=t.captureThumbnail()),Y.setMacroMode(!0,P.nameZh,!0,!0),Y.openCaptureChoice(P,a.terrarium.slots.length<a.terrarium.capacity),J(),C()},onSpotted:(v,P)=>{let F=a.beetles[v],W=Nt[F.treeId??"ash"].nameZh;F.fledCount>0?Y.showToast(`${F.nameZh}\u5C31\u5728\u9019\u88E1\u2026\u4ECA\u665A\u7260\u6BD4\u5148\u524D\u66F4\u8B66\u89BA\u4E86`,3400):F.releasedCount>0?Y.showToast(`\u5728${W}\u91CD\u9022\u4E86\u66FE\u7D93\u653E\u6B78\u7684\u300C${F.nameZh}\u300D`,3400):P?a.nightCount>1&&Y.showToast(`\u5728${W}\u518D\u6B21\u9047\u898B\u4E86${F.nameZh}`,3200):Y.showToast(`\u5728${W}\u521D\u6B21\u9047\u898B\u4E86\u300C${F.nameZh}\u300D`,3200),J()}}),ge=v=>{if(u!=="playing")return;Y.clearToast(),g=v,y=null;let P=ee.getBeetleAtTree(v,a.beetles);if(P){let F=a.beetles[P];f=P;let W=ee.getWorldPosition(P);K.enterMacro(v,W),ee.setCaptureTarget(P),ee.startEntryGrace(3),Y.setMacroMode(!0,F.nameZh,!0,!1)}else{f=null;let F=yt[v],W=v==="hollow"?new R(F.perchPosition[0],F.position[1]+1.24,F.perchPosition[2]):new R(...F.perchPosition);K.enterMacro(v,W),ee.setCaptureTarget(null);let X=a.baits[v],be=X?`\u6A39\u76AE\u9084\u5E36\u8457\u300C${_n[X.baitId].nameZh}\u300D\u7684\u9999\u6C23\uFF08\u5269 ${X.nightsLeft} \u665A\uFF09`:a.clawScars[v]>0?"\u6A39\u76AE\u7559\u8457\u65B0\u9BAE\u7684\u5730\u76E4\u722D\u596A\u6293\u75D5\uFF0C\u4ECA\u665A\u53EF\u80FD\u6709\u8A2A\u5BA2\u4F86\u904E":a.chewMarks[v]?"\u6A39\u76AE\u7559\u8457\u5543\u98DF\u904E\u7684\u6A39\u6DB2\u75D5\u8DE1\uFF0C\u7532\u87F2\u5DF2\u98DB\u5F80\u5225\u8655\u2026":"\u6A39\u76AE\u4E0A\u5FAE\u5149\u6D41\u52D5\uFF0C\u6B64\u523B\u672A\u898B\u7532\u87F2\u68F2\u606F";Y.setMacroMode(!0,F.nameZh,!1,!1,be)}Y.updateBaitControl(a,v)},_e=()=>{K.isInMacro()&&(Y.clearToast(),Y.closeCaptureChoice(),f=null,g=null,y=null,ee.setCaptureTarget(null),K.exitMacro(),Y.setMacroMode(!1),Y.updateBaitControl(a,K.getNearbyTree()))},$=v=>{if(u!=="playing"||K.getMode()!=="exploration")return;Y.clearToast();let P=yt[v],F=K.getExplorerPosition();Math.hypot(F.x-P.position[0],F.z-P.position[2])<=P.interactRadius?ge(v):(K.walkToTree(v),Y.showToast(`\u6CBF\u8457\u5C0F\u5F91\u524D\u5F80${P.nameZh}\u2026`,2200))},te=()=>{if(u!=="playing")return;let v=t.getLightMode()==="white"?"red":"white";t.setLightMode(v),Y.setLightMode(v),e.playFlashlightClick(),navigator.vibrate?.(10)},pe=()=>{p||u!=="playing"||(p=!0,Y.setTransitionBlocked(!0),Y.clearToast(),Y.closeTown(),Y.closeJournal(),Y.closeBaitPicker(),_e(),Y.playNightTransition(()=>{let v=a.nightCount+1,P=(a.moonPhaseIndex+1)%Fn.length,F=Fn[P];a.nightCount=v,a.moonPhaseIndex=P;let W=Th(a,{nowMs:Date.now()});return se(),ee.syncFromSave(a.beetles),J(),C(),{nightCount:v,moonName:F.name,summaryText:W.map(X=>X.text).join(`
`)}}).finally(()=>{Y.setTransitionBlocked(!1),p=!1}))},oe=(v,P)=>{let F=Fi.filter(X=>(a.economy.baitInventory[X]??0)>0);if(!P){if(F.length===0)return Y.showToast("\u76EE\u524D\u6C92\u6709\u8A98\u990C\uFF0C\u53EF\u5230\u300C\u64DA\u9EDE \u2192 \u963F\u73E0\u59E8\u96DC\u8CA8\u300D\u8CFC\u8CB7",2800),!1;if(F.length>=2||a.baits[v])return Y.openBaitPicker(v,a),!1;P=F[0]}let W=kf(a,v,P);if(W)e.playCaptureChime(),Y.showToast(`\u5DF2\u5728${Nt[v].nameZh}\u5857\u4E0A\u300C${_n[P].nameZh}\u300D\uFF0C\u660E\u665A\u9999\u6C23\u5C07\u5F15\u4F86\u5E38\u5BA2`,3200),J(),C();else{let X=a.baits[v];X&&X.baitId===P&&X.nightsLeft>=_n[P].nights&&Y.showToast(`\u9019\u68F5\u6A39\u7684\u300C${_n[P].nameZh}\u300D\u9084\u5F88\u65B0\u9BAE\uFF0C\u4E0D\u9700\u8981\u91CD\u8907\u5857\u62B9`,2600)}return W},Se=()=>{let v=Of(a);return v.earned>0&&e.playCaptureChime(),Y.showToast(v.comment,3800),J(),C(),v.earned},Oe=v=>{let P=Hf(a,v);return P?(e.playFlashlightClick(),Y.showToast(`\u5DF2\u5411\u963F\u73E0\u59E8\u8CFC\u5F97\u300C${_n[v].nameZh}\u300D\u4E00\u4EFD`,2600),J(),C()):Y.showToast("\u7814\u7A76\u6D25\u8CBC\u4E0D\u8DB3\uFF0C\u5148\u62CD\u5FAE\u8DDD\u7167\u6216\u89C0\u5BDF\u7D00\u9304\u4EA4\u7D66\u5C0F\u9673\u7814\u7A76\u54E1\u5427",3e3),P},we=v=>{let P=Kf(a,v);return P?(e.playCaptureChime(),ee.syncFromSave(a.beetles),_e(),Y.showToast(`\u5DF2\u5C07\u300C${a.beetles[v].nameZh}\u300D\u5B89\u7F6E\u65BC\u5F8C\u9662\u5FAE\u98FC\u990A\u7BB1`,3400),J(),C()):Y.showToast("\u5F8C\u9662\u5FAE\u98FC\u990A\u7BB1\u5DF2\u6EFF\uFF08\u6700\u591A 3 \u96BB\uFF09\uFF0C\u53EF\u5148\u6EAB\u67D4\u653E\u6B78\u4E00\u96BB\u56DE\u5C71\u6797",3400),P},rt=v=>{let P=jf(a,v),F=a.beetles[v].nameZh;return P.ok?(e.playCaptureChime(),Y.showToast(P.cost>0?`\u5DF2\u9935\u98DF\u300C${F}\u300D\u9ED1\u7CD6\u679C\u51CD\uFF08-${P.cost} \u9EDE\uFF09\uFF0C\u89AA\u8FD1\u5EA6 +${P.affinityGain}\uFF01`:`\u5DF2\u7528\u5C71\u6797\u679C\u9732\u7167\u8B77\u300C${F}\u300D\uFF08\u514D\u8CBB\uFF09\uFF0C\u89AA\u8FD1\u5EA6 +${P.affinityGain}\uFF01`,2800),J(),C()):P.alreadyFed&&Y.showToast(`\u4ECA\u665A\u5DF2\u7D93\u7167\u8B77\u904E\u300C${F}\u300D\u4E86\uFF0C\u660E\u665A\u518D\u4F86\u5427`,2400),P.ok},Xe=(v,P)=>{let F=Jf(a,v,P);return F.ok&&(F.treeId&&F.treeId===g&&_e(),e.playWingBuzz(),ee.syncSingle(v,a.beetles[v]),Y.showToast(F.treeId?`\u5DF2\u5C07\u300C${a.beetles[v].nameZh}\u300D\u653E\u6B78\u81F3${Nt[F.treeId].nameZh}`:`\u5DF2\u5C07\u300C${a.beetles[v].nameZh}\u300D\u6EAB\u67D4\u653E\u6B78\u5C71\u6797`,3400),J(),C()),F.ok},Y=new zl(ws,{onStart:()=>{i.registered?l?(Y.openSaveSlots(),Y.showToast(r===null?"\u8B80\u4E0D\u5230\u4E0A\u6B21\u73A9\u7684\u662F\u54EA\u4E00\u683C\uFF0C\u8ACB\u9078\u4E00\u683C":`\u9032\u5EA6\u6A94 ${r} \u8B80\u4E0D\u5230\uFF0C\u5148\u91CD\u8B80\u6216\u63DB\u4E00\u683C`,4200)):H():Y.showBlock("\u9019\u53F0\u88DD\u7F6E\u73FE\u5728\u4E0D\u8B93\u904A\u6232\u5B58\u9032\u5EA6\uFF0C\u9019\u6B21\u73A9\u7684\u4E0D\u6703\u7559\u4E0B\u4F86\u3002","\u4E0D\u5B58\u6A94\uFF0C\u5148\u73A9",()=>{Y.hideBlock(),H()})},onTapTreeMarker:v=>$(v),onToggleLight:()=>te(),onHoldCaptureChange:v=>{u!=="playing"||!f||ee.setHoldingCapture(v)},onExitMacro:()=>_e(),onTakeSnapshot:()=>{if(!f)return;e.playCameraShutter(),Y.triggerSnapshotFlash();let v=t.captureThumbnail(),P=a.beetles[f];P.snapshotDataUrl=v,P.spottedThisNight=!0,P.everSpotted=!0,Y.showToast(`\u5DF2\u62CD\u4E0B\u300C${P.nameZh}\u300D\u7684\u591C\u6797\u8EAB\u5F71\uFF08\u53EF\u5411\u5C0F\u9673\u9818\u53D6\u6D25\u8CBC\uFF09`,2800),J(),C()},onApplyBaitQuick:v=>{oe(v)},onSelectBait:(v,P)=>{oe(v,P)},onNextNight:()=>pe(),onToggleMute:()=>{let v=e.toggleMute();Y.setMuted(v)},onClaimStipend:()=>{Se()},onBuyBait:v=>{Oe(v)},onHouseCaptured:v=>{we(v)||Y.closeCaptureChoice()},onReleaseAfterCapture:v=>{Y.closeCaptureChoice(),K.resetMacroView(),Y.showToast(`\u5DF2\u5C07\u300C${a.beetles[v].nameZh}\u300D\u7559\u5728\u539F\u8655\uFF0C\u8A18\u4E0B\u9019\u6BB5\u76F8\u9047`,2800),J(),C()},onFeedBeetle:v=>{rt(v)},onReleaseTerrariumBeetle:v=>{Xe(v)},onApplyUpdate:()=>{xh(_??ws).then(v=>{v||Y.showToast("\u76EE\u524D\u7121\u6CD5\u9023\u7DDA\u4E0B\u8F09\u65B0\u7248\uFF0C\u8ACB\u78BA\u8A8D\u7DB2\u8DEF\u5F8C\u518D\u8A66",3200)})},onManualCheckUpdate:()=>{G(!0)},onOpenSaveSlots:()=>M(),onSelectSlot:v=>D(v),onClearSlot:v=>V(v)});M(),addEventListener("storage",()=>N());let B=new Sl(s,{isPlaying:()=>u==="playing",isModalOpen:()=>Y.isModalInputGuarded()||p,isMacro:()=>K.isInMacro(),onMoveVector:(v,P)=>K.setMoveInput(v,P),onTapGround:(v,P)=>{if(K.getMode()!=="exploration")return;let F=t.raycastTap(v,P);F.treeId?$(F.treeId):F.groundPoint&&K.setWalkDestination(F.groundPoint.x,F.groundPoint.z)},onPanMacro:(v,P)=>K.panMacro(v,P),onToggleLight:()=>te(),onExitMacro:()=>_e(),onJoystickVisual:(v,P,F,W,X)=>Y.setJoystickVisual(v,P,F,W,X)});try{await Promise.all([t.map.loadTrees(t.gltfLoader),ee.loadBeetles(a.beetles),K.loadExplorer(t.gltfLoader)])}catch(v){console.error("Failed to load saplight 3D assets",v),Y.markLoadError("\u5C71\u6797\u8CC7\u6E90\u8F09\u5165\u5931\u6557\uFF0C\u8ACB\u78BA\u8A8D\u7DB2\u8DEF\u9023\u7DDA\u5F8C\u91CD\u65B0\u6574\u7406\u9801\u9762\u3002");return}se(),ee.syncFromSave(a.beetles),J(),Y.setMuted(e.isMuted()),await Zf({renderer:t.renderer,scene:t.scene,camera:t.camera,composer:t.composer,textures:t.getTexturesToWarm()}),Y.markReady(),kl(r,null).some(v=>v.slot===Wi)&&Y.showToast("\u820A\u7248\u5F8C\u4F86\u53C8\u5B58\u4E86\u4E00\u4EFD\u9032\u5EA6\uFF0C\u653E\u5728\u300C\u9032\u5EA6\u6A94\u300D\u88E1",6e3),G(!1),addEventListener("pageshow",()=>{N(),G(!1)}),_f(S);let Jt=null,Ze=v=>{B.syncContext();let P=u==="playing"&&!Y.isAnyModalOpen()&&!p;K.setHandApproach(ee.getCaptureProgress()),(P||u==="title")&&K.update(v);let F=K.getNearbyTree();F!==Jt&&(Jt=F,Y.updateBaitControl(a,K.isInMacro()?g:F));let W=K.getExplorerPosition(),X=K.getFlashlightPose();t.update(v,W,X,K.isInMacro(),F,K.getMode()==="flee_watch"),K.setTorchColorTint(t.getCurrentLightColor());let be=Df(W.x,W.z);e.setStreamProximity(1-Ae.clamp((be-1.2)/9.5,0,1)),ee.update(v,{origin:X.origin,direction:X.direction,mode:t.getLightMode()},a.beetles,g,P,y),ve()},$e=()=>ht.filter(v=>a.beetles[v].captured).length,ve=()=>{if(!window.game)return;let v=Fn[a.moonPhaseIndex%Fn.length],P={};for(let F of ht){let W=a.beetles[F];P[F]={location:W.location,treeId:W.treeId,behavior:ee.getBehavior(F),alertness:Math.round(ee.getAlertness(F)*100)/100,wariness:Math.round(W.wariness*100)/100,affinity:W.affinity,vitality:W.vitality,captured:W.captured,rarity:W.rarity,scars:[...W.scars]}}window.game.state={version:ws,screen:u,score:$e(),lives:ht.length,nightCount:a.nightCount,moonPhase:v.name,cameraMode:K.getMode(),activeNode:K.getActiveTree(),nearbyNode:K.getNearbyTree(),lightMode:t.getLightMode(),macroBeetle:f,captureProgress:Math.round(ee.getCaptureProgress()*100)/100,stipend:a.economy.stipend,pendingStipend:mr(a).total,terrariumSlots:[...a.terrarium.slots],baits:{...a.baits},baitInventory:{...a.economy.baitInventory},ecologyLogCount:a.ecologyLog.length,beetles:P,player:K.getPlayerDebug(),beamSurface:t.getBeamSurfaceRange()}};window.game={state:{},sim:v=>{let P=Math.max(1,Math.round(v*60)),F=1/60;for(let W=0;W<P;W++)Ze(F);t.render()},pause:()=>{d=!0},resume:()=>{d=!1},walkToNode:v=>{_e(),K.walkToTree(v),ve()},teleportNearNode:v=>{_e(),K.teleportNearTree(v),ve()},enterMacroForNode:v=>{K.teleportNearTree(v),ge(v),ve()},enterMacro:v=>{let P=a.beetles[v].treeId;P&&(K.teleportNearTree(P),ge(P),ve())},exitMacro:()=>{_e(),ve()},setLightMode:v=>{t.setLightMode(v),Y.setLightMode(v),ve()},setHoldingCapture:v=>{ee.setHoldingCapture(v)},nextNight:()=>pe(),buyBait:v=>{let P=Oe(v);return ve(),P},applyBait:(v,P)=>{let F=oe(v,P);return ve(),F},claimStipend:()=>{let v=Se();return ve(),v},houseBeetle:v=>{let P=we(v);return ve(),P},feedBeetle:v=>{let P=rt(v);return ve(),P},releaseBeetle:(v,P)=>{let F=Xe(v,P);return ve(),F},openTown:v=>Y.openTown(v),closeTown:()=>Y.closeTown(),openJournal:()=>Y.openJournal(),closeJournal:()=>Y.closeJournal(),getDiagnostics:()=>({calls:t.renderer.info.render.calls,triangles:t.renderer.info.render.triangles,geometries:t.renderer.info.memory.geometries,textures:t.renderer.info.memory.textures})},ve(),window.__THREE_GAME_DIAGNOSTICS__={renderer:t.renderer.info,get state(){return window.game?.state}};let pt=()=>{t.resize(window.innerWidth,window.innerHeight),K.setAspect(window.innerWidth/Math.max(1,window.innerHeight))};window.addEventListener("resize",pt),s.addEventListener("webglcontextlost",v=>{v.preventDefault(),d=!0}),s.addEventListener("webglcontextrestored",()=>{d=!1}),document.addEventListener("visibilitychange",()=>{document.hidden?(d=!0,e.suspend(),C()):(d=!1,e.resume(),N(),G(!1))});let Re=performance.now(),I=v=>{requestAnimationFrame(I);let P=Math.max(0,(v-Re)/1e3);if(Re=v,d)return;let F=Math.min(P,.05);if(Ze(F),t.render(),u==="playing"&&(Y.updateTreeLabels(t,K.getNearbyTree(),K.getMode()==="exploration",a),f&&K.isInMacro())){let W=ee.getWorldPosition(f),X=t.projectToScreen(W),ce=a.beetles[f].location==="wild"&&y===f;Y.updateMacroHUD(X,ee.getBehavior(f),ee.getCaptureProgress(),ce,ee.getAlertness(f),t.getLightMode())}};requestAnimationFrame(I)}Rx();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
