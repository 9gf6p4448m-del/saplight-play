var Ou=0,yc=1,Hu=2;var Zr=1,ku=2,Yn=3,Cn=0,Ft=1,yt=2,Dn=0,Ki=1,Lt=2,xc=3,_c=4,zu=5,Ri=100,Vu=101,Gu=102,Wu=103,Xu=104,qu=200,Yu=201,Zu=202,$u=203,zo=204,Vo=205,Ku=206,Ju=207,ju=208,Qu=209,ed=210,td=211,nd=212,id=213,sd=214,aa=0,la=1,ca=2,Ji=3,ha=4,ua=5,da=6,fa=7,Mc=0,rd=1,od=2,vi=0,pa=1,ma=2,ga=3,Js=4,va=5,ya=6,xa=7,oc="attached",ad="detached",bc=300,hs=301,us=302,_a=303,Ma=304,$r=306,In=1e3,en=1001,ks=1002,Ht=1003,ba=1004;var ds=1005;var Tt=1006,js=1007;var xn=1008;var Zn=1009,Tc=1010,Ec=1011,Qs=1012,Ta=1013,Ni=1014,Kt=1015,zt=1016,Ea=1017,Sa=1018,er=1020,Sc=35902,wc=1021,Ac=1022,fn=1023,Rc=1024,Cc=1025,zs=1026,tr=1027,wa=1028,Aa=1029,Ic=1030,Ra=1031;var Ca=1033,Kr=33776,Jr=33777,jr=33778,Qr=33779,Ia=35840,Pa=35841,La=35842,Ba=35843,Da=36196,Na=37492,Ua=37496,Fa=37808,Oa=37809,Ha=37810,ka=37811,za=37812,Va=37813,Ga=37814,Wa=37815,Xa=37816,qa=37817,Ya=37818,Za=37819,$a=37820,Ka=37821,eo=36492,Ja=36494,ja=36495,Pc=36283,Qa=36284,el=36285,tl=36286;var ji=2300,Qi=2301,ko=2302,ac=2400,lc=2401,cc=2402,ld=2500;var Lc=0,to=1,nr=2,cd=3200,hd=3201;var Bc=0,ud=1,Nn="",Ke="srgb",It="srgb-linear",Ar="linear",ot="srgb";var $i=7680;var hc=519,dd=512,fd=513,pd=514,Dc=515,md=516,gd=517,vd=518,yd=519,Go=35044,Nc=35048;var Uc="300 es",Hn=2e3,Rr=2001;var ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Jh=1234567,Sr=Math.PI/180,es=180/Math.PI;function Rn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xt[s&255]+Xt[s>>8&255]+Xt[s>>16&255]+Xt[s>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[t&63|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[n&255]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]).toLowerCase()}function Ge(s,e,t){return Math.max(e,Math.min(t,s))}function Fc(s,e){return(s%e+e)%e}function Xf(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function qf(s,e,t){return s!==e?(t-s)/(e-s):0}function wr(s,e,t){return(1-t)*s+t*e}function Yf(s,e,t,n){return wr(s,e,1-Math.exp(-t*n))}function Zf(s,e=1){return e-Math.abs(Fc(s,e*2)-e)}function $f(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Kf(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Jf(s,e){return s+Math.floor(Math.random()*(e-s+1))}function jf(s,e){return s+Math.random()*(e-s)}function Qf(s){return s*(.5-Math.random())}function ep(s){s!==void 0&&(Jh=s);let e=Jh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function tp(s){return s*Sr}function np(s){return s*es}function ip(s){return(s&s-1)===0&&s!==0}function sp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function rp(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function op(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*h,l*u,l*d,a*c);break;case"YZY":s.set(l*d,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*d,a*h,a*c);break;case"XZX":s.set(a*h,l*g,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*g,a*c);break;case"ZYZ":s.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function An(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ut(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var we={DEG2RAD:Sr,RAD2DEG:es,generateUUID:Rn,clamp:Ge,euclideanModulo:Fc,mapLinear:Xf,inverseLerp:qf,lerp:wr,damp:Yf,pingpong:Zf,smoothstep:$f,smootherstep:Kf,randInt:Jf,randFloat:jf,randFloatSpread:Qf,seededRandom:ep,degToRad:tp,radToDeg:np,isPowerOfTwo:ip,ceilPowerOfTwo:sp,floorPowerOfTwo:rp,setQuaternionFromProperEuler:op,normalize:ut,denormalize:An},ce=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ge(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ge(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ke=class s{constructor(e,t,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=i[0],m=i[3],p=i[6],x=i[1],M=i[4],y=i[7],T=i[2],A=i[5],S=i[8];return r[0]=o*v+a*x+l*T,r[3]=o*m+a*M+l*A,r[6]=o*p+a*y+l*S,r[1]=c*v+h*x+u*T,r[4]=c*m+h*M+u*A,r[7]=c*p+h*y+u*S,r[2]=d*v+f*x+g*T,r[5]=d*m+f*M+g*A,r[8]=d*p+f*y+g*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=t*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(i*c-h*n)*v,e[2]=(a*n-i*o)*v,e[3]=d*v,e[4]=(h*t-i*l)*v,e[5]=(i*r-a*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Pl.makeScale(e,t)),this}rotate(e){return this.premultiply(Pl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Pl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Pl=new ke;function Oc(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Vs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function xd(){let s=Vs("canvas");return s.style.display="block",s}var jh={};function no(s){s in jh||(jh[s]=!0,console.warn(s))}function _d(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Md(s){let e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function bd(s){let e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Qh=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eu=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ap(){let s={enabled:!0,workingColorSpace:It,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ot&&(i.r=li(i.r),i.g=li(i.g),i.b=li(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ot&&(i.r=Hs(i.r),i.g=Hs(i.g),i.b=Hs(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Nn?Ar:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[It]:{primaries:e,whitePoint:n,transfer:Ar,toXYZ:Qh,fromXYZ:eu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ke},outputColorSpaceConfig:{drawingBufferColorSpace:Ke}},[Ke]:{primaries:e,whitePoint:n,transfer:ot,toXYZ:Qh,fromXYZ:eu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ke}}}),s}var qe=ap();function li(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Hs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var bs,Wo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{bs===void 0&&(bs=Vs("canvas")),bs.width=e.width,bs.height=e.height;let i=bs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=bs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Vs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=li(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(li(t[n]/255)*255):t[n]=li(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},lp=0,Gs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=Rn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Ll(i[o].image)):r.push(Ll(i[o]))}else r=Ll(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ll(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Wo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var cp=0,Et=class s extends ci{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=en,i=en,r=Tt,o=xn,a=fn,l=Zn,c=s.DEFAULT_ANISOTROPY,h=Nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=Rn(),this.name="",this.source=new Gs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case In:e.x=e.x-Math.floor(e.x);break;case en:e.x=e.x<0?0:1;break;case ks:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case In:e.y=e.y-Math.floor(e.y);break;case en:e.y=e.y<0?0:1;break;case ks:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Et.DEFAULT_IMAGE=null;Et.DEFAULT_MAPPING=bc;Et.DEFAULT_ANISOTROPY=1;var it=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,y=(f+1)/2,T=(p+1)/2,A=(h+d)/4,S=(u+v)/4,C=(g+m)/4;return M>y&&M>T?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=A/n,r=S/n):y>T?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=A/i,r=C/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=S/r,i=C/r),this.set(n,i,r,t),this}let x=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-v)/x,this.z=(d-h)/x,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this.z=Ge(this.z,e.z,t.z),this.w=Ge(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this.z=Ge(this.z,e,t),this.w=Ge(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ge(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xo=class extends ci{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Et(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Gs(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yt=class extends Xo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Cr=class extends Et{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=en,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var qo=class extends Et{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=en,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(u!==v||l!==d||c!==f||h!==g){let m=1-a,p=l*d+c*f+h*g+u*v,x=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let T=Math.sqrt(M),A=Math.atan2(T,p*x);m=Math.sin(m*A)/T,a=Math.sin(a*A)/T}let y=a*x;if(l=l*m+d*y,c=c*m+f*y,h=h*m+g*y,u=u*m+v*y,m===1-a){let T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-a*f,e[t+2]=c*g+h*f+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),d=l(n/2),f=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ge(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(tu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(tu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this.z=Ge(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this.z=Ge(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ge(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Bl.copy(this).projectOnVector(e),this.sub(Bl)}reflect(e){return this.sub(Bl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ge(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bl=new R,tu=new Zt,tn=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(En.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(En.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=En.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,En):En.fromBufferAttribute(r,o),En.applyMatrix4(e.matrixWorld),this.expandByPoint(En);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),uo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),uo.copy(n.boundingBox)),uo.applyMatrix4(e.matrixWorld),this.union(uo)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,En),En.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pr),fo.subVectors(this.max,pr),Ts.subVectors(e.a,pr),Es.subVectors(e.b,pr),Ss.subVectors(e.c,pr),bi.subVectors(Es,Ts),Ti.subVectors(Ss,Es),Xi.subVectors(Ts,Ss);let t=[0,-bi.z,bi.y,0,-Ti.z,Ti.y,0,-Xi.z,Xi.y,bi.z,0,-bi.x,Ti.z,0,-Ti.x,Xi.z,0,-Xi.x,-bi.y,bi.x,0,-Ti.y,Ti.x,0,-Xi.y,Xi.x,0];return!Dl(t,Ts,Es,Ss,fo)||(t=[1,0,0,0,1,0,0,0,1],!Dl(t,Ts,Es,Ss,fo))?!1:(po.crossVectors(bi,Ti),t=[po.x,po.y,po.z],Dl(t,Ts,Es,Ss,fo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,En).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(En).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Qn=[new R,new R,new R,new R,new R,new R,new R,new R],En=new R,uo=new tn,Ts=new R,Es=new R,Ss=new R,bi=new R,Ti=new R,Xi=new R,pr=new R,fo=new R,po=new R,qi=new R;function Dl(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){qi.fromArray(s,r);let a=i.x*Math.abs(qi.x)+i.y*Math.abs(qi.y)+i.z*Math.abs(qi.z),l=e.dot(qi),c=t.dot(qi),h=n.dot(qi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var hp=new tn,mr=new R,Nl=new R,$t=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):hp.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mr.subVectors(e,this.center);let t=mr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(mr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Nl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mr.copy(e.center).add(Nl)),this.expandByPoint(mr.copy(e.center).sub(Nl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ei=new R,Ul=new R,mo=new R,Ei=new R,Fl=new R,go=new R,Ol=new R,Ci=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ei.copy(this.origin).addScaledVector(this.direction,t),ei.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Ul.copy(e).add(t).multiplyScalar(.5),mo.copy(t).sub(e).normalize(),Ei.copy(this.origin).sub(Ul);let r=e.distanceTo(t)*.5,o=-this.direction.dot(mo),a=Ei.dot(this.direction),l=-Ei.dot(mo),c=Ei.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ul).addScaledVector(mo,d),f}intersectSphere(e,t){ei.subVectors(e.center,this.origin);let n=ei.dot(this.direction),i=ei.dot(ei)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ei)!==null}intersectTriangle(e,t,n,i,r){Fl.subVectors(t,e),go.subVectors(n,e),Ol.crossVectors(Fl,go);let o=this.direction.dot(Ol),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ei.subVectors(this.origin,e);let l=a*this.direction.dot(go.crossVectors(Ei,go));if(l<0)return null;let c=a*this.direction.dot(Fl.cross(Ei));if(c<0||l+c>o)return null;let h=-a*Ei.dot(Ol);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},De=class s{constructor(e,t,n,i,r,o,a,l,c,h,u,d,f,g,v,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,h,u,d,f,g,v,m)}set(e,t,n,i,r,o,a,l,c,h,u,d,f,g,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/ws.setFromMatrixColumn(e,0).length(),r=1/ws.setFromMatrixColumn(e,1).length(),o=1/ws.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,g=a*h,v=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-v*c,t[9]=-a*l,t[2]=v-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,g=c*h,v=c*u;t[0]=d+v*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=v+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,g=c*h,v=c*u;t[0]=d-v*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=v-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,g=a*h,v=a*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,g=a*l,v=a*c;t[0]=l*h,t[4]=v-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-v*u}else if(e.order==="XZY"){let d=o*l,f=o*c,g=a*l,v=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(up,e,dp)}lookAt(e,t,n){let i=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),Si.crossVectors(n,un),Si.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),Si.crossVectors(n,un)),Si.normalize(),vo.crossVectors(un,Si),i[0]=Si.x,i[4]=vo.x,i[8]=un.x,i[1]=Si.y,i[5]=vo.y,i[9]=un.y,i[2]=Si.z,i[6]=vo.z,i[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],x=n[3],M=n[7],y=n[11],T=n[15],A=i[0],S=i[4],C=i[8],b=i[12],_=i[1],P=i[5],U=i[9],N=i[13],D=i[2],z=i[6],O=i[10],j=i[14],X=i[3],V=i[7],re=i[11],le=i[15];return r[0]=o*A+a*_+l*D+c*X,r[4]=o*S+a*P+l*z+c*V,r[8]=o*C+a*U+l*O+c*re,r[12]=o*b+a*N+l*j+c*le,r[1]=h*A+u*_+d*D+f*X,r[5]=h*S+u*P+d*z+f*V,r[9]=h*C+u*U+d*O+f*re,r[13]=h*b+u*N+d*j+f*le,r[2]=g*A+v*_+m*D+p*X,r[6]=g*S+v*P+m*z+p*V,r[10]=g*C+v*U+m*O+p*re,r[14]=g*b+v*N+m*j+p*le,r[3]=x*A+M*_+y*D+T*X,r[7]=x*S+M*P+y*z+T*V,r[11]=x*C+M*U+y*O+T*re,r[15]=x*b+M*N+y*j+T*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+r*l*u-i*c*u-r*a*d+n*c*d+i*a*f-n*l*f)+v*(+t*l*f-t*c*d+r*o*d-i*o*f+i*c*h-r*l*h)+m*(+t*c*u-t*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+p*(-i*a*h-t*l*u+t*a*d+i*o*u-n*o*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],v=e[13],m=e[14],p=e[15],x=u*m*c-v*d*c+v*l*f-a*m*f-u*l*p+a*d*p,M=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,y=h*v*c-g*u*c+g*a*f-o*v*f-h*a*p+o*u*p,T=g*u*l-h*v*l-g*a*d+o*v*d+h*a*m-o*u*m,A=t*x+n*M+i*y+r*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/A;return e[0]=x*S,e[1]=(v*d*r-u*m*r-v*i*f+n*m*f+u*i*p-n*d*p)*S,e[2]=(a*m*r-v*l*r+v*i*c-n*m*c-a*i*p+n*l*p)*S,e[3]=(u*l*r-a*d*r-u*i*c+n*d*c+a*i*f-n*l*f)*S,e[4]=M*S,e[5]=(h*m*r-g*d*r+g*i*f-t*m*f-h*i*p+t*d*p)*S,e[6]=(g*l*r-o*m*r-g*i*c+t*m*c+o*i*p-t*l*p)*S,e[7]=(o*d*r-h*l*r+h*i*c-t*d*c-o*i*f+t*l*f)*S,e[8]=y*S,e[9]=(g*u*r-h*v*r-g*n*f+t*v*f+h*n*p-t*u*p)*S,e[10]=(o*v*r-g*a*r+g*n*c-t*v*c-o*n*p+t*a*p)*S,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*f-t*a*f)*S,e[12]=T*S,e[13]=(h*v*i-g*u*i+g*n*d-t*v*d-h*n*m+t*u*m)*S,e[14]=(g*a*i-o*v*i-g*n*l+t*v*l+o*n*m-t*a*m)*S,e[15]=(o*u*i-h*a*i+h*n*l-t*u*l-o*n*d+t*a*d)*S,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,v=o*h,m=o*u,p=a*u,x=l*c,M=l*h,y=l*u,T=n.x,A=n.y,S=n.z;return i[0]=(1-(v+p))*T,i[1]=(f+y)*T,i[2]=(g-M)*T,i[3]=0,i[4]=(f-y)*A,i[5]=(1-(d+p))*A,i[6]=(m+x)*A,i[7]=0,i[8]=(g+M)*S,i[9]=(m-x)*S,i[10]=(1-(d+v))*S,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=ws.set(i[0],i[1],i[2]).length(),o=ws.set(i[4],i[5],i[6]).length(),a=ws.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Sn.copy(this);let c=1/r,h=1/o,u=1/a;return Sn.elements[0]*=c,Sn.elements[1]*=c,Sn.elements[2]*=c,Sn.elements[4]*=h,Sn.elements[5]*=h,Sn.elements[6]*=h,Sn.elements[8]*=u,Sn.elements[9]*=u,Sn.elements[10]*=u,t.setFromRotationMatrix(Sn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Hn){let l=this.elements,c=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),f,g;if(a===Hn)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Rr)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Hn){let l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(o-r),d=(t+e)*c,f=(n+i)*h,g,v;if(a===Hn)g=(o+r)*u,v=-2*u;else if(a===Rr)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ws=new R,Sn=new De,up=new R(0,0,0),dp=new R(1,1,1),Si=new R,vo=new R,un=new R,nu=new De,iu=new Zt,Pt=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ge(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ge(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return nu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return iu.setFromEuler(this),this.setFromQuaternion(iu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pt.DEFAULT_ORDER="XYZ";var Ws=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},fp=0,su=new R,As=new Zt,ti=new De,yo=new R,gr=new R,pp=new R,mp=new Zt,ru=new R(1,0,0),ou=new R(0,1,0),au=new R(0,0,1),lu={type:"added"},gp={type:"removed"},Rs={type:"childadded",child:null},Hl={type:"childremoved",child:null},st=class s extends ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=Rn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new R,t=new Pt,n=new Zt,i=new R(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new De},normalMatrix:{value:new ke}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ws,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return As.setFromAxisAngle(e,t),this.quaternion.multiply(As),this}rotateOnWorldAxis(e,t){return As.setFromAxisAngle(e,t),this.quaternion.premultiply(As),this}rotateX(e){return this.rotateOnAxis(ru,e)}rotateY(e){return this.rotateOnAxis(ou,e)}rotateZ(e){return this.rotateOnAxis(au,e)}translateOnAxis(e,t){return su.copy(e).applyQuaternion(this.quaternion),this.position.add(su.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ru,e)}translateY(e){return this.translateOnAxis(ou,e)}translateZ(e){return this.translateOnAxis(au,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?yo.copy(e):yo.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(gr,yo,this.up):ti.lookAt(yo,gr,this.up),this.quaternion.setFromRotationMatrix(ti),i&&(ti.extractRotation(i.matrixWorld),As.setFromRotationMatrix(ti),this.quaternion.premultiply(As.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lu),Rs.child=e,this.dispatchEvent(Rs),Rs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gp),Hl.child=e,this.dispatchEvent(Hl),Hl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lu),Rs.child=e,this.dispatchEvent(Rs),Rs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,e,pp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,mp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};st.DEFAULT_UP=new R(0,1,0);st.DEFAULT_MATRIX_AUTO_UPDATE=!0;st.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wn=new R,ni=new R,kl=new R,ii=new R,Cs=new R,Is=new R,cu=new R,zl=new R,Vl=new R,Gl=new R,Wl=new it,Xl=new it,ql=new it,ri=class s{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),wn.subVectors(e,t),i.cross(wn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){wn.subVectors(i,t),ni.subVectors(n,t),kl.subVectors(e,t);let o=wn.dot(wn),a=wn.dot(ni),l=wn.dot(kl),c=ni.dot(ni),h=ni.dot(kl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ii.x),l.addScaledVector(o,ii.y),l.addScaledVector(a,ii.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return Wl.setScalar(0),Xl.setScalar(0),ql.setScalar(0),Wl.fromBufferAttribute(e,t),Xl.fromBufferAttribute(e,n),ql.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Wl,r.x),o.addScaledVector(Xl,r.y),o.addScaledVector(ql,r.z),o}static isFrontFacing(e,t,n,i){return wn.subVectors(n,t),ni.subVectors(e,t),wn.cross(ni).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wn.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),wn.cross(ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Cs.subVectors(i,n),Is.subVectors(r,n),zl.subVectors(e,n);let l=Cs.dot(zl),c=Is.dot(zl);if(l<=0&&c<=0)return t.copy(n);Vl.subVectors(e,i);let h=Cs.dot(Vl),u=Is.dot(Vl);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Cs,o);Gl.subVectors(e,r);let f=Cs.dot(Gl),g=Is.dot(Gl);if(g>=0&&f<=g)return t.copy(r);let v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Is,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return cu.subVectors(r,i),a=(u-h)/(u-h+(f-g)),t.copy(i).addScaledVector(cu,a);let p=1/(m+v+d);return o=v*p,a=d*p,t.copy(n).addScaledVector(Cs,o).addScaledVector(Is,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Td={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},xo={h:0,s:0,l:0};function Yl(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var ie=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ke){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qe.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,qe.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=qe.workingColorSpace){if(e=Fc(e,1),t=Ge(t,0,1),n=Ge(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Yl(o,r,e+1/3),this.g=Yl(o,r,e),this.b=Yl(o,r,e-1/3)}return qe.toWorkingColorSpace(this,i),this}setStyle(e,t=Ke){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ke){let n=Td[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=li(e.r),this.g=li(e.g),this.b=li(e.b),this}copyLinearToSRGB(e){return this.r=Hs(e.r),this.g=Hs(e.g),this.b=Hs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ke){return qe.fromWorkingColorSpace(qt.copy(this),e),Math.round(Ge(qt.r*255,0,255))*65536+Math.round(Ge(qt.g*255,0,255))*256+Math.round(Ge(qt.b*255,0,255))}getHexString(e=Ke){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.fromWorkingColorSpace(qt.copy(this),t);let n=qt.r,i=qt.g,r=qt.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=qe.workingColorSpace){return qe.fromWorkingColorSpace(qt.copy(this),t),e.r=qt.r,e.g=qt.g,e.b=qt.b,e}getStyle(e=Ke){qe.fromWorkingColorSpace(qt.copy(this),e);let t=qt.r,n=qt.g,i=qt.b;return e!==Ke?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(wi),this.setHSL(wi.h+e,wi.s+t,wi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(wi),e.getHSL(xo);let n=wr(wi.h,xo.h,t),i=wr(wi.s,xo.s,t),r=wr(wi.l,xo.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qt=new ie;ie.NAMES=Td;var vp=0,nn=class extends ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=Rn(),this.name="",this.type="Material",this.blending=Ki,this.side=Cn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zo,this.blendDst=Vo,this.blendEquation=Ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=Ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$i,this.stencilZFail=$i,this.stencilZPass=$i,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ki&&(n.blending=this.blending),this.side!==Cn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==zo&&(n.blendSrc=this.blendSrc),this.blendDst!==Vo&&(n.blendDst=this.blendDst),this.blendEquation!==Ri&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ji&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$i&&(n.stencilFail=this.stencilFail),this.stencilZFail!==$i&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==$i&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},dt=class extends nn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pt,this.combine=Mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},oi=yp();function yp(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function xp(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=Ge(s,-65504,65504),oi.floatView[0]=s;let e=oi.uint32View[0],t=e>>23&511;return oi.baseTable[t]+((e&8388607)>>oi.shiftTable[t])}function _p(s){let e=s>>10;return oi.uint32View[0]=oi.mantissaTable[oi.offsetTable[e]+(s&1023)]+oi.exponentTable[e],oi.floatView[0]}var Ii=class{static toHalfFloat(e){return xp(e)}static fromHalfFloat(e){return _p(e)}},At=new R,_o=new ce,Mp=0,Xe=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Go,this.updateRanges=[],this.gpuType=Kt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_o.fromBufferAttribute(this,t),_o.applyMatrix3(e),this.setXY(t,_o.x,_o.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=An(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ut(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=An(t,this.array)),t}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=An(t,this.array)),t}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=An(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=An(t,this.array)),t}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),i=ut(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),i=ut(i,this.array),r=ut(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Go&&(e.usage=this.usage),e}};var Ir=class extends Xe{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Pr=class extends Xe{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var $e=class extends Xe{constructor(e,t,n){super(new Float32Array(e),t,n)}},bp=0,yn=new De,Zl=new st,Ps=new R,dn=new tn,vr=new tn,Ut=new R,at=class s extends ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=Rn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Oc(e)?Pr:Ir)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return yn.makeRotationFromQuaternion(e),this.applyMatrix4(yn),this}rotateX(e){return yn.makeRotationX(e),this.applyMatrix4(yn),this}rotateY(e){return yn.makeRotationY(e),this.applyMatrix4(yn),this}rotateZ(e){return yn.makeRotationZ(e),this.applyMatrix4(yn),this}translate(e,t,n){return yn.makeTranslation(e,t,n),this.applyMatrix4(yn),this}scale(e,t,n){return yn.makeScale(e,t,n),this.applyMatrix4(yn),this}lookAt(e){return Zl.lookAt(e),Zl.updateMatrix(),this.applyMatrix4(Zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $e(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $t);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];vr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ut.addVectors(dn.min,vr.min),dn.expandByPoint(Ut),Ut.addVectors(dn.max,vr.max),dn.expandByPoint(Ut)):(dn.expandByPoint(vr.min),dn.expandByPoint(vr.max))}dn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Ut.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Ut));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ut.fromBufferAttribute(a,c),l&&(Ps.fromBufferAttribute(e,c),Ut.add(Ps)),i=Math.max(i,n.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new R,l[C]=new R;let c=new R,h=new R,u=new R,d=new ce,f=new ce,g=new ce,v=new R,m=new R;function p(C,b,_){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,_),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,b),g.fromBufferAttribute(r,_),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(P),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(P),a[C].add(v),a[b].add(v),a[_].add(v),l[C].add(m),l[b].add(m),l[_].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let C=0,b=x.length;C<b;++C){let _=x[C],P=_.start,U=_.count;for(let N=P,D=P+U;N<D;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let M=new R,y=new R,T=new R,A=new R;function S(C){T.fromBufferAttribute(i,C),A.copy(T);let b=a[C];M.copy(b),M.sub(T.multiplyScalar(T.dot(b))).normalize(),y.crossVectors(A,b);let P=y.dot(l[C])<0?-1:1;o.setXYZW(C,M.x,M.y,M.z,P)}for(let C=0,b=x.length;C<b;++C){let _=x[C],P=_.start,U=_.count;for(let N=P,D=P+U;N<D;N+=3)S(e.getX(N+0)),S(e.getX(N+1)),S(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Xe(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new R,r=new R,o=new R,a=new R,l=new R,c=new R,h=new R,u=new R;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ut.fromBufferAttribute(e,t),Ut.normalize(),e.setXYZ(t,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Xe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},hu=new De,Yi=new Ci,Mo=new $t,uu=new R,bo=new R,To=new R,Eo=new R,$l=new R,So=new R,du=new R,wo=new R,ge=class extends st{constructor(e=new at,t=new dt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){So.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&($l.fromBufferAttribute(u,e),o?So.addScaledVector($l,h):So.addScaledVector($l.sub(t),h))}t.add(So)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Mo.copy(n.boundingSphere),Mo.applyMatrix4(r),Yi.copy(e.ray).recast(e.near),!(Mo.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(Mo,uu)===null||Yi.origin.distanceToSquared(uu)>(e.far-e.near)**2))&&(hu.copy(r).invert(),Yi.copy(e.ray).applyMatrix4(hu),!(n.boundingBox!==null&&Yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Yi)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=o[m.materialIndex],x=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=x,T=M;y<T;y+=3){let A=a.getX(y),S=a.getX(y+1),C=a.getX(y+2);i=Ao(this,p,e,n,c,h,u,A,S,C),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let x=a.getX(m),M=a.getX(m+1),y=a.getX(m+2);i=Ao(this,o,e,n,c,h,u,x,M,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=o[m.materialIndex],x=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=x,T=M;y<T;y+=3){let A=y,S=y+1,C=y+2;i=Ao(this,p,e,n,c,h,u,A,S,C),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let x=m,M=m+1,y=m+2;i=Ao(this,o,e,n,c,h,u,x,M,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function Tp(s,e,t,n,i,r,o,a){let l;if(e.side===Ft?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===Cn,a),l===null)return null;wo.copy(a),wo.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(wo);return c<t.near||c>t.far?null:{distance:c,point:wo.clone(),object:s}}function Ao(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,bo),s.getVertexPosition(l,To),s.getVertexPosition(c,Eo);let h=Tp(s,e,t,n,bo,To,Eo,du);if(h){let u=new R;ri.getBarycoord(du,bo,To,Eo,u),i&&(h.uv=ri.getInterpolatedAttribute(i,a,l,c,u,new ce)),r&&(h.uv1=ri.getInterpolatedAttribute(r,a,l,c,u,new ce)),o&&(h.normal=ri.getInterpolatedAttribute(o,a,l,c,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new R,materialIndex:0};ri.getNormal(bo,To,Eo,d.normal),h.face=d,h.barycoord=u}return h}var on=class s extends at{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new $e(c,3)),this.setAttribute("normal",new $e(h,3)),this.setAttribute("uv",new $e(u,2));function g(v,m,p,x,M,y,T,A,S,C,b){let _=y/S,P=T/C,U=y/2,N=T/2,D=A/2,z=S+1,O=C+1,j=0,X=0,V=new R;for(let re=0;re<O;re++){let le=re*P-N;for(let xe=0;xe<z;xe++){let Ae=xe*_-U;V[v]=Ae*x,V[m]=le*M,V[p]=D,c.push(V.x,V.y,V.z),V[v]=0,V[m]=0,V[p]=A>0?1:-1,h.push(V.x,V.y,V.z),u.push(xe/S),u.push(1-re/C),j+=1}}for(let re=0;re<C;re++)for(let le=0;le<S;le++){let xe=d+le+z*re,Ae=d+le+z*(re+1),G=d+(le+1)+z*(re+1),ne=d+(le+1)+z*re;l.push(xe,Ae,ne),l.push(Ae,G,ne),X+=6}a.addGroup(f,X,b),f+=X,d+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function fs(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Jt(s){let e={};for(let t=0;t<s.length;t++){let n=fs(s[t]);for(let i in n)e[i]=n[i]}return e}function Ep(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Hc(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qe.workingColorSpace}var yi={clone:fs,merge:Jt},Sp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rt=class extends nn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sp,this.fragmentShader=wp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fs(e.uniforms),this.uniformsGroups=Ep(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ts=class extends st{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=Hn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ai=new R,fu=new ce,pu=new ce,Rt=class extends ts{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=es*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Sr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return es*2*Math.atan(Math.tan(Sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ai.x,Ai.y).multiplyScalar(-e/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ai.x,Ai.y).multiplyScalar(-e/Ai.z)}getViewSize(e,t){return this.getViewBounds(e,fu,pu),t.subVectors(pu,fu)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Sr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ls=-90,Bs=1,Yo=class extends st{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Rt(Ls,Bs,e,t);i.layers=this.layers,this.add(i);let r=new Rt(Ls,Bs,e,t);r.layers=this.layers,this.add(r);let o=new Rt(Ls,Bs,e,t);o.layers=this.layers,this.add(o);let a=new Rt(Ls,Bs,e,t);a.layers=this.layers,this.add(a);let l=new Rt(Ls,Bs,e,t);l.layers=this.layers,this.add(l);let c=new Rt(Ls,Bs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Rr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Lr=class extends Et{constructor(e=[],t=hs,n,i,r,o,a,l,c,h){super(e,t,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Zo=class extends Yt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Lr(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Tt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new on(5,5,5),r=new rt({name:"CubemapFromEquirect",uniforms:fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ft,blending:Dn});r.uniforms.tEquirect.value=t;let o=new ge(i,r),a=t.minFilter;return t.minFilter===xn&&(t.minFilter=Tt),new Yo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},He=class extends st{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ap={type:"move"},Xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new He,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new He,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new He,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ap)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new He;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Br=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ie(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var qs=class extends st{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pt,this.environmentIntensity=1,this.environmentRotation=new Pt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ns=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Go,this.updateRanges=[],this.version=0,this.uuid=Rn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Qt=new R,Pi=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=An(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ut(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=An(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=An(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=An(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=An(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),i=ut(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),i=ut(i,this.array),r=ut(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Xe(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Pn=class extends nn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ds,yr=new R,Ns=new R,Us=new R,Fs=new ce,xr=new ce,Ed=new De,Ro=new R,_r=new R,Co=new R,mu=new ce,Kl=new ce,gu=new ce,kn=class extends st{constructor(e=new Pn){if(super(),this.isSprite=!0,this.type="Sprite",Ds===void 0){Ds=new at;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ns(t,5);Ds.setIndex([0,1,2,0,2,3]),Ds.setAttribute("position",new Pi(n,3,0,!1)),Ds.setAttribute("uv",new Pi(n,2,3,!1))}this.geometry=Ds,this.material=e,this.center=new ce(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ns.setFromMatrixScale(this.matrixWorld),Ed.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Us.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ns.multiplyScalar(-Us.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;Io(Ro.set(-.5,-.5,0),Us,o,Ns,i,r),Io(_r.set(.5,-.5,0),Us,o,Ns,i,r),Io(Co.set(.5,.5,0),Us,o,Ns,i,r),mu.set(0,0),Kl.set(1,0),gu.set(1,1);let a=e.ray.intersectTriangle(Ro,_r,Co,!1,yr);if(a===null&&(Io(_r.set(-.5,.5,0),Us,o,Ns,i,r),Kl.set(0,1),a=e.ray.intersectTriangle(Ro,Co,_r,!1,yr),a===null))return;let l=e.ray.origin.distanceTo(yr);l<e.near||l>e.far||t.push({distance:l,point:yr.clone(),uv:ri.getInterpolation(yr,Ro,_r,Co,mu,Kl,gu,new ce),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Io(s,e,t,n,i,r){Fs.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(xr.x=r*Fs.x-i*Fs.y,xr.y=i*Fs.x+r*Fs.y):xr.copy(Fs),s.copy(e),s.x+=xr.x,s.y+=xr.y,s.applyMatrix4(Ed)}var vu=new R,yu=new it,xu=new it,Rp=new R,_u=new De,Po=new R,Jl=new $t,Mu=new De,jl=new Ci,is=class extends ge{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=oc,this.bindMatrix=new De,this.bindMatrixInverse=new De,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new tn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Po),this.boundingBox.expandByPoint(Po)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new $t),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Po),this.boundingSphere.expandByPoint(Po)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jl.copy(this.boundingSphere),Jl.applyMatrix4(i),e.ray.intersectsSphere(Jl)!==!1&&(Mu.copy(i).invert(),jl.copy(e.ray).applyMatrix4(Mu),!(this.boundingBox!==null&&jl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,jl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new it,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===oc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ad?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;yu.fromBufferAttribute(i.attributes.skinIndex,e),xu.fromBufferAttribute(i.attributes.skinWeight,e),vu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=xu.getComponent(r);if(o!==0){let a=yu.getComponent(r);_u.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Rp.copy(vu).applyMatrix4(_u),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Li=class extends st{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ys=class extends Et{constructor(e=null,t=1,n=1,i,r,o,a,l,c=Ht,h=Ht,u,d){super(null,o,a,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bu=new De,Cp=new De,ss=class s{constructor(e=[],t=[]){this.uuid=Rn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new De)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new De;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Cp;bu.multiplyMatrices(a,t[r]),bu.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ys(t,e,e,fn,Kt);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Li),this.bones.push(o),this.boneInverses.push(new De().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Ln=class extends Xe{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Os=new De,Tu=new De,Lo=[],Eu=new tn,Ip=new De,Mr=new ge,br=new $t,hi=class extends ge{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ln(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Ip)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new tn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Os),Eu.copy(e.boundingBox).applyMatrix4(Os),this.boundingBox.union(Eu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new $t),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Os),br.copy(e.boundingSphere).applyMatrix4(Os),this.boundingSphere.union(br)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Mr.geometry=this.geometry,Mr.material=this.material,Mr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),br.copy(this.boundingSphere),br.applyMatrix4(n),e.ray.intersectsSphere(br)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Os),Tu.multiplyMatrices(n,Os),Mr.matrixWorld=Tu,Mr.raycast(e,Lo);for(let o=0,a=Lo.length;o<a;o++){let l=Lo[o];l.instanceId=r,l.object=this,t.push(l)}Lo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ln(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ys(new Float32Array(i*this.count),i,this.count,wa,Kt));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ql=new R,Pp=new R,Lp=new ke,On=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Ql.subVectors(n,t).cross(Pp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ql),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Lp.getNormalMatrix(e),i=this.coplanarPoint(Ql).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zi=new $t,Bo=new R,Zs=class{constructor(e=new On,t=new On,n=new On,i=new On,r=new On,o=new On){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Hn){let n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],v=i[10],m=i[11],p=i[12],x=i[13],M=i[14],y=i[15];if(n[0].setComponents(l-r,d-c,m-f,y-p).normalize(),n[1].setComponents(l+r,d+c,m+f,y+p).normalize(),n[2].setComponents(l+o,d+h,m+g,y+x).normalize(),n[3].setComponents(l-o,d-h,m-g,y-x).normalize(),n[4].setComponents(l-a,d-u,m-v,y-M).normalize(),t===Hn)n[5].setComponents(l+a,d+u,m+v,y+M).normalize();else if(t===Rr)n[5].setComponents(a,u,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(e){return Zi.center.set(0,0,0),Zi.radius=.7071067811865476,Zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Bo.x=i.normal.x>0?e.max.x:e.min.x,Bo.y=i.normal.y>0?e.max.y:e.min.y,Bo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Bo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var $s=class extends nn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},$o=new R,Ko=new R,Su=new De,Tr=new Ci,Do=new $t,ec=new R,wu=new R,rs=class extends st{constructor(e=new at,t=new $s){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)$o.fromBufferAttribute(t,i-1),Ko.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=$o.distanceTo(Ko);e.setAttribute("lineDistance",new $e(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Do.copy(n.boundingSphere),Do.applyMatrix4(i),Do.radius+=r,e.ray.intersectsSphere(Do)===!1)return;Su.copy(i).invert(),Tr.copy(e.ray).applyMatrix4(Su);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=c){let p=h.getX(v),x=h.getX(v+1),M=No(this,e,Tr,l,p,x,v);M&&t.push(M)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(f),p=No(this,e,Tr,l,v,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=c){let p=No(this,e,Tr,l,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){let v=No(this,e,Tr,l,g-1,f,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function No(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if($o.fromBufferAttribute(a,i),Ko.fromBufferAttribute(a,r),t.distanceSqToSegment($o,Ko,ec,wu)>n)return;ec.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(ec);if(!(c<e.near||c>e.far))return{distance:c,point:wu.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var Au=new R,Ru=new R,Dr=class extends rs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Au.fromBufferAttribute(t,i),Ru.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Au.distanceTo(Ru);e.setAttribute("lineDistance",new $e(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Nr=class extends rs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ks=class extends nn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Cu=new De,uc=new Ci,Uo=new $t,Fo=new R,ui=class extends st{constructor(e=new at,t=new Ks){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Uo.copy(n.boundingSphere),Uo.applyMatrix4(i),Uo.radius+=r,e.ray.intersectsSphere(Uo)===!1)return;Cu.copy(i).invert(),uc.copy(e.ray).applyMatrix4(Cu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,v=f;g<v;g++){let m=c.getX(g);Fo.fromBufferAttribute(u,m),Iu(Fo,m,l,i,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,v=f;g<v;g++)Fo.fromBufferAttribute(u,g),Iu(Fo,g,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Iu(s,e,t,n,i,r,o){let a=uc.distanceSqToPoint(s);if(a<t){let l=new R;uc.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var an=class extends Et{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ur=class extends Et{constructor(e,t,n=Ni,i,r,o,a=Ht,l=Ht,c,h=zs){if(h!==zs&&h!==tr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Gs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Jo=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new ce:new R);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new R,i=[],r=[],o=[],a=new R,l=new De;for(let f=0;f<=e;f++){let g=f/e;i[f]=this.getTangentAt(g,new R)}r[0]=new R,o[0]=new R;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ge(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(Ge(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function kc(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var Oo=new R,tc=new kc,nc=new kc,ic=new kc,Fr=class extends Jo{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new R){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(Oo.subVectors(i[0],i[1]).add(i[0]),c=Oo);let u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Oo.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Oo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),tc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,v,m),nc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,v,m),ic.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(tc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),nc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),ic.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(tc.calc(l),nc.calc(l),ic.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new R().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var os=class s extends at{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new R,h=new ce;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new $e(o,3)),this.setAttribute("normal",new $e(a,3)),this.setAttribute("uv",new $e(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},mt=class s extends at{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,v=[],m=n/2,p=0;x(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new $e(u,3)),this.setAttribute("normal",new $e(d,3)),this.setAttribute("uv",new $e(f,2));function x(){let y=new R,T=new R,A=0,S=(t-e)/n;for(let C=0;C<=r;C++){let b=[],_=C/r,P=_*(t-e)+e;for(let U=0;U<=i;U++){let N=U/i,D=N*l+a,z=Math.sin(D),O=Math.cos(D);T.x=P*z,T.y=-_*n+m,T.z=P*O,u.push(T.x,T.y,T.z),y.set(z,S,O).normalize(),d.push(y.x,y.y,y.z),f.push(N,1-_),b.push(g++)}v.push(b)}for(let C=0;C<i;C++)for(let b=0;b<r;b++){let _=v[b][C],P=v[b+1][C],U=v[b+1][C+1],N=v[b][C+1];(e>0||b!==0)&&(h.push(_,P,N),A+=3),(t>0||b!==r-1)&&(h.push(P,U,N),A+=3)}c.addGroup(p,A,0),p+=A}function M(y){let T=g,A=new ce,S=new R,C=0,b=y===!0?e:t,_=y===!0?1:-1;for(let U=1;U<=i;U++)u.push(0,m*_,0),d.push(0,_,0),f.push(.5,.5),g++;let P=g;for(let U=0;U<=i;U++){let D=U/i*l+a,z=Math.cos(D),O=Math.sin(D);S.x=b*O,S.y=m*_,S.z=b*z,u.push(S.x,S.y,S.z),d.push(0,_,0),A.x=z*.5+.5,A.y=O*.5*_+.5,f.push(A.x,A.y),g++}for(let U=0;U<i;U++){let N=T+U,D=P+U;y===!0?h.push(D,D+1,N):h.push(D+1,D,N),C+=3}c.addGroup(p,C,y===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},zn=class s extends mt{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var kt=class s extends at{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,d=t/l,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let x=p*d-o;for(let M=0;M<c;M++){let y=M*u-r;g.push(y,-x,0),v.push(0,0,1),m.push(M/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<a;x++){let M=x+c*p,y=x+c*(p+1),T=x+1+c*(p+1),A=x+1+c*p;f.push(M,y,A),f.push(y,T,A)}this.setIndex(f),this.setAttribute("position",new $e(g,3)),this.setAttribute("normal",new $e(v,3)),this.setAttribute("uv",new $e(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},as=class s extends at{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],h=[],u=e,d=(t-e)/i,f=new R,g=new ce;for(let v=0;v<=i;v++){for(let m=0;m<=n;m++){let p=r+m/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<i;v++){let m=v*(n+1);for(let p=0;p<n;p++){let x=p+m,M=x,y=x+n+1,T=x+n+2,A=x+1;a.push(M,y,A),a.push(y,T,A)}}this.setIndex(a),this.setAttribute("position",new $e(l,3)),this.setAttribute("normal",new $e(c,3)),this.setAttribute("uv",new $e(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var ln=class s extends at{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new R,d=new R,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let x=[],M=p/n,y=0;p===0&&o===0?y=.5/t:p===n&&l===Math.PI&&(y=-.5/t);for(let T=0;T<=t;T++){let A=T/t;u.x=-e*Math.cos(i+A*r)*Math.sin(o+M*a),u.y=e*Math.cos(o+M*a),u.z=e*Math.sin(i+A*r)*Math.sin(o+M*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(A+y,1-M),x.push(c++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){let M=h[p][x+1],y=h[p][x],T=h[p+1][x],A=h[p+1][x+1];(p!==0||o>0)&&f.push(M,y,A),(p!==n-1||l<Math.PI)&&f.push(y,T,A)}this.setIndex(f),this.setAttribute("position",new $e(g,3)),this.setAttribute("normal",new $e(v,3)),this.setAttribute("uv",new $e(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Or=class s extends at{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],h=new R,u=new R,d=new R;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){let v=g/i*r,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){let v=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,x=(i+1)*f+g;o.push(v,m,x),o.push(m,p,x)}this.setIndex(o),this.setAttribute("position",new $e(a,3)),this.setAttribute("normal",new $e(l,3)),this.setAttribute("uv",new $e(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Hr=class extends rt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ye=class extends nn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bc,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ct=class extends Ye{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ce(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ge(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var jo=class extends nn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qo=class extends nn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ho(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Bp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Dp(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Pu(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function Sd(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var di=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ea=class extends di{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ac,endingEnd:ac}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case lc:r=e,a=2*t-n;break;case cc:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case lc:o=e,l=2*n-t;break;case cc:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),v=g*g,m=v*g,p=-d*m+2*d*v-d*g,x=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,M=(-1-f)*m+(1.5+f)*v+.5*g,y=f*m-f*v;for(let T=0;T!==a;++T)r[T]=p*o[h+T]+x*o[c+T]+M*o[l+T]+y*o[u+T];return r}},ta=class extends di{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},na=class extends di{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},cn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ho(t,this.TimeBufferType),this.values=Ho(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ho(e.times,Array),values:Ho(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new na(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ta(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ea(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ji:t=this.InterpolantFactoryMethodDiscrete;break;case Qi:t=this.InterpolantFactoryMethodLinear;break;case ko:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ji;case this.InterpolantFactoryMethodLinear:return Qi;case this.InterpolantFactoryMethodSmooth:return ko}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&Bp(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ko,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let v=t[u+g];if(v!==t[d+g]||v!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};cn.prototype.ValueTypeName="";cn.prototype.TimeBufferType=Float32Array;cn.prototype.ValueBufferType=Float32Array;cn.prototype.DefaultInterpolation=Qi;var fi=class extends cn{constructor(e,t,n){super(e,t,n)}};fi.prototype.ValueTypeName="bool";fi.prototype.ValueBufferType=Array;fi.prototype.DefaultInterpolation=ji;fi.prototype.InterpolantFactoryMethodLinear=void 0;fi.prototype.InterpolantFactoryMethodSmooth=void 0;var kr=class extends cn{constructor(e,t,n,i){super(e,t,n,i)}};kr.prototype.ValueTypeName="color";var Vn=class extends cn{constructor(e,t,n,i){super(e,t,n,i)}};Vn.prototype.ValueTypeName="number";var ia=class extends di{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let h=c+a;c!==h;c+=4)Zt.slerpFlat(r,0,o,c-a,o,c,l);return r}},Gn=class extends cn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new ia(this.times,this.values,this.getValueSize(),e)}};Gn.prototype.ValueTypeName="quaternion";Gn.prototype.InterpolantFactoryMethodSmooth=void 0;var pi=class extends cn{constructor(e,t,n){super(e,t,n)}};pi.prototype.ValueTypeName="string";pi.prototype.ValueBufferType=Array;pi.prototype.DefaultInterpolation=ji;pi.prototype.InterpolantFactoryMethodLinear=void 0;pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Wn=class extends cn{constructor(e,t,n,i){super(e,t,n,i)}};Wn.prototype.ValueTypeName="vector";var zr=class{constructor(e="",t=-1,n=[],i=ld){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Rn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Up(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(cn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=Dp(l);l=Pu(l,1,h),c=Pu(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Vn(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,g,v){if(f.length!==0){let m=[],p=[];Sd(f,m,p,g),m.length!==0&&v.push(new u(d,m,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let v=0;v<d[g].morphTargets.length;v++)f[d[g].morphTargets[v]]=-1;for(let v in f){let m=[],p=[];for(let x=0;x!==d[g].morphTargets.length;++x){let M=d[g];m.push(M.time),p.push(M.morphTarget===v?1:0)}i.push(new Vn(".morphTargetInfluence["+v+"]",m,p))}l=f.length*o}else{let f=".bones["+t[u].name+"]";n(Wn,f+".position",d,"pos",i),n(Gn,f+".quaternion",d,"rot",i),n(Wn,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Np(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Vn;case"vector":case"vector2":case"vector3":case"vector4":return Wn;case"color":return kr;case"quaternion":return Gn;case"bool":case"boolean":return fi;case"string":return pi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Up(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Np(s.type);if(s.times===void 0){let t=[],n=[];Sd(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var ai={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},sa=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},wd=new sa,Bn=class{constructor(e){this.manager=e!==void 0?e:wd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Bn.DEFAULT_MATERIAL_NAME="__DEFAULT";var si={},dc=class extends Error{constructor(e,t){super(e),this.response=t}},ls=class extends Bn{constructor(e){super(e),this.mimeType="",this.responseType=""}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ai.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(si[e]!==void 0){si[e].push({onLoad:t,onProgress:n,onError:i});return}si[e]=[],si[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=si[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,v=0,m=new ReadableStream({start(p){x();function x(){u.read().then(({done:M,value:y})=>{if(M)p.close();else{v+=y.byteLength;let T=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:f});for(let A=0,S=h.length;A<S;A++){let C=h[A];C.onProgress&&C.onProgress(T)}p.enqueue(y),x()}},M=>{p.error(M)})}}});return new Response(m)}else throw new dc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{ai.add(e,c);let h=si[e];delete si[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=si[e];if(h===void 0)throw this.manager.itemError(e),c;delete si[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var ra=class extends Bn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ai.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=Vs("img");function l(){h(),ai.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var Vr=class extends Bn{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new Ys,a=new ls(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(e,function(l){let c;try{c=r.parse(l)}catch(h){if(i!==void 0)i(h);else{console.error(h);return}}c.image!==void 0?o.image=c.image:c.data!==void 0&&(o.image.width=c.width,o.image.height=c.height,o.image.data=c.data),o.wrapS=c.wrapS!==void 0?c.wrapS:en,o.wrapT=c.wrapT!==void 0?c.wrapT:en,o.magFilter=c.magFilter!==void 0?c.magFilter:Tt,o.minFilter=c.minFilter!==void 0?c.minFilter:Tt,o.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(o.colorSpace=c.colorSpace),c.flipY!==void 0&&(o.flipY=c.flipY),c.format!==void 0&&(o.format=c.format),c.type!==void 0&&(o.type=c.type),c.mipmaps!==void 0&&(o.mipmaps=c.mipmaps,o.minFilter=xn),c.mipmapCount===1&&(o.minFilter=Tt),c.generateMipmaps!==void 0&&(o.generateMipmaps=c.generateMipmaps),o.needsUpdate=!0,t&&t(o,c)},n,i),o}},Xn=class extends Bn{constructor(e){super(e)}load(e,t,n,i){let r=new Et,o=new ra(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},qn=class extends st{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ie(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Gr=class extends qn{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(st.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},sc=new De,Lu=new R,Bu=new R,Wr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zs,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new it(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Lu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Lu),Bu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Bu),t.updateMatrixWorld(),sc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(sc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},fc=class extends Wr{constructor(){super(new Rt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=es*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},cs=class extends qn{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(st.DEFAULT_UP),this.updateMatrix(),this.target=new st,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new fc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Du=new De,Er=new R,rc=new R,pc=class extends Wr{constructor(){super(new Rt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ce(4,2),this._viewportCount=6,this._viewports=[new it(2,1,1,1),new it(0,1,1,1),new it(3,1,1,1),new it(1,1,1,1),new it(3,0,1,1),new it(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Er.setFromMatrixPosition(e.matrixWorld),n.position.copy(Er),rc.copy(n.position),rc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(rc),n.updateMatrixWorld(),i.makeTranslation(-Er.x,-Er.y,-Er.z),Du.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Du)}},Bi=class extends qn{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new pc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},mi=class extends ts{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},mc=class extends Wr{constructor(){super(new mi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Di=class extends qn{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(st.DEFAULT_UP),this.updateMatrix(),this.target=new st,this.shadow=new mc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var gi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Xr=class extends Bn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ai.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ai.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),ai.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});ai.add(e,l),r.manager.itemStart(e)}};var oa=class extends Rt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}},qr=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Nu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Nu();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Nu(){return performance.now()}var zc="\\[\\]\\.:\\/",Fp=new RegExp("["+zc+"]","g"),Vc="[^"+zc+"]",Op="[^"+zc.replace("\\.","")+"]",Hp=/((?:WC+[\/:])*)/.source.replace("WC",Vc),kp=/(WCOD+)?/.source.replace("WCOD",Op),zp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vc),Vp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vc),Gp=new RegExp("^"+Hp+kp+zp+Vp+"$"),Wp=["material","materials","bones","map"],gc=class{constructor(e,t,n){let i=n||ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ft=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Fp,"")}static parseTrackName(e){let t=Gp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Wp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ft.Composite=gc;ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ft.prototype.GetterByBindingType=[ft.prototype._getValue_direct,ft.prototype._getValue_array,ft.prototype._getValue_arrayElement,ft.prototype._getValue_toArray];ft.prototype.SetterByBindingTypeAndVersioning=[[ft.prototype._setValue_direct,ft.prototype._setValue_direct_setNeedsUpdate,ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_array,ft.prototype._setValue_array_setNeedsUpdate,ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_arrayElement,ft.prototype._setValue_arrayElement_setNeedsUpdate,ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_fromArray,ft.prototype._setValue_fromArray_setNeedsUpdate,ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Jy=new Float32Array(1);var Uu=new De,Yr=class{constructor(e,t,n=0,i=1/0){this.ray=new Ci(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Ws,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Uu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Uu),this}intersectObject(e,t=!0,n=[]){return vc(e,this,n,t),n.sort(Fu),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)vc(e[i],this,n,t);return n.sort(Fu),n}};function Fu(s,e){return s.distance-e.distance}function vc(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)vc(r[o],e,t,!0)}}function Gc(s,e,t,n){let i=Xp(n);switch(t){case wc:return s*e;case Rc:return s*e;case Cc:return s*e*2;case wa:return s*e/i.components*i.byteLength;case Aa:return s*e/i.components*i.byteLength;case Ic:return s*e*2/i.components*i.byteLength;case Ra:return s*e*2/i.components*i.byteLength;case Ac:return s*e*3/i.components*i.byteLength;case fn:return s*e*4/i.components*i.byteLength;case Ca:return s*e*4/i.components*i.byteLength;case Kr:case Jr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case jr:case Qr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Pa:case Ba:return Math.max(s,16)*Math.max(e,8)/4;case Ia:case La:return Math.max(s,8)*Math.max(e,8)/2;case Da:case Na:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ua:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Fa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Oa:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Ha:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case ka:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case za:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Va:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ga:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Wa:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Xa:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case qa:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Ya:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Za:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case $a:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Ka:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case eo:case Ja:case ja:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Pc:case Qa:return Math.ceil(s/4)*Math.ceil(e/4)*8;case el:case tl:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Xp(s){switch(s){case Zn:case Tc:return{byteLength:1,components:1};case Qs:case Ec:case zt:return{byteLength:2,components:1};case Ea:case Sa:return{byteLength:2,components:4};case Ni:case Ta:case Kt:return{byteLength:4,components:1};case Sc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"175"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="175");function Kd(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Yp(s){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let v=u[f];s.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var Zp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$p=`#ifdef USE_ALPHAHASH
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
#endif`,Kp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,em=`#ifdef USE_AOMAP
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
#endif`,tm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nm=`#ifdef USE_BATCHING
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
#endif`,im=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,om=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,am=`#ifdef USE_IRIDESCENCE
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
#endif`,lm=`#ifdef USE_BUMPMAP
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
#endif`,cm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,pm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,mm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,gm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,vm=`#define PI 3.141592653589793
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
} // validated`,ym=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,xm=`vec3 transformedNormal = objectNormal;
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
#endif`,_m=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Em="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wm=`#ifdef USE_ENVMAP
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
#endif`,Am=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Rm=`#ifdef USE_ENVMAP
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
#endif`,Cm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Im=`#ifdef USE_ENVMAP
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
#endif`,Pm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nm=`#ifdef USE_GRADIENTMAP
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
}`,Um=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hm=`uniform bool receiveShadow;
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
#endif`,km=`#ifdef USE_ENVMAP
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
#endif`,zm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xm=`PhysicalMaterial material;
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
#endif`,qm=`struct PhysicalMaterial {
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
}`,Ym=`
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
#endif`,Zm=`#if defined( RE_IndirectDiffuse )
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
#endif`,$m=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Km=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,eg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ng=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ig=`#if defined( USE_POINTS_UV )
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
#endif`,sg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,og=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ag=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,lg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cg=`#ifdef USE_MORPHTARGETS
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
#endif`,hg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ug=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,gg=`#ifdef USE_NORMALMAP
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
#endif`,vg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_g=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Eg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ag=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ig=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lg=`float getShadowMask() {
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
}`,Bg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dg=`#ifdef USE_SKINNING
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
#endif`,Ng=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ug=`#ifdef USE_SKINNING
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
#endif`,Fg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Og=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zg=`#ifdef USE_TRANSMISSION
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
#endif`,Vg=`#ifdef USE_TRANSMISSION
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
#endif`,Gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Yg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zg=`uniform sampler2D t2D;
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
}`,$g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qg=`#include <common>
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
}`,e0=`#if DEPTH_PACKING == 3200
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
}`,t0=`#define DISTANCE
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
}`,n0=`#define DISTANCE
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
}`,i0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,s0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r0=`uniform float scale;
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
}`,o0=`uniform vec3 diffuse;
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
}`,a0=`#include <common>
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
}`,l0=`uniform vec3 diffuse;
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
}`,c0=`#define LAMBERT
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
}`,h0=`#define LAMBERT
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
}`,u0=`#define MATCAP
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
}`,d0=`#define MATCAP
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
}`,f0=`#define NORMAL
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
}`,p0=`#define NORMAL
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
}`,m0=`#define PHONG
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
}`,g0=`#define PHONG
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
}`,v0=`#define STANDARD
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
}`,y0=`#define STANDARD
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
}`,x0=`#define TOON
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
}`,_0=`#define TOON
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
}`,M0=`uniform float size;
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
}`,b0=`uniform vec3 diffuse;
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
}`,T0=`#include <common>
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
}`,E0=`uniform vec3 color;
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
}`,S0=`uniform float rotation;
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
}`,w0=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:Zp,alphahash_pars_fragment:$p,alphamap_fragment:Kp,alphamap_pars_fragment:Jp,alphatest_fragment:jp,alphatest_pars_fragment:Qp,aomap_fragment:em,aomap_pars_fragment:tm,batching_pars_vertex:nm,batching_vertex:im,begin_vertex:sm,beginnormal_vertex:rm,bsdfs:om,iridescence_fragment:am,bumpmap_pars_fragment:lm,clipping_planes_fragment:cm,clipping_planes_pars_fragment:hm,clipping_planes_pars_vertex:um,clipping_planes_vertex:dm,color_fragment:fm,color_pars_fragment:pm,color_pars_vertex:mm,color_vertex:gm,common:vm,cube_uv_reflection_fragment:ym,defaultnormal_vertex:xm,displacementmap_pars_vertex:_m,displacementmap_vertex:Mm,emissivemap_fragment:bm,emissivemap_pars_fragment:Tm,colorspace_fragment:Em,colorspace_pars_fragment:Sm,envmap_fragment:wm,envmap_common_pars_fragment:Am,envmap_pars_fragment:Rm,envmap_pars_vertex:Cm,envmap_physical_pars_fragment:km,envmap_vertex:Im,fog_vertex:Pm,fog_pars_vertex:Lm,fog_fragment:Bm,fog_pars_fragment:Dm,gradientmap_pars_fragment:Nm,lightmap_pars_fragment:Um,lights_lambert_fragment:Fm,lights_lambert_pars_fragment:Om,lights_pars_begin:Hm,lights_toon_fragment:zm,lights_toon_pars_fragment:Vm,lights_phong_fragment:Gm,lights_phong_pars_fragment:Wm,lights_physical_fragment:Xm,lights_physical_pars_fragment:qm,lights_fragment_begin:Ym,lights_fragment_maps:Zm,lights_fragment_end:$m,logdepthbuf_fragment:Km,logdepthbuf_pars_fragment:Jm,logdepthbuf_pars_vertex:jm,logdepthbuf_vertex:Qm,map_fragment:eg,map_pars_fragment:tg,map_particle_fragment:ng,map_particle_pars_fragment:ig,metalnessmap_fragment:sg,metalnessmap_pars_fragment:rg,morphinstance_vertex:og,morphcolor_vertex:ag,morphnormal_vertex:lg,morphtarget_pars_vertex:cg,morphtarget_vertex:hg,normal_fragment_begin:ug,normal_fragment_maps:dg,normal_pars_fragment:fg,normal_pars_vertex:pg,normal_vertex:mg,normalmap_pars_fragment:gg,clearcoat_normal_fragment_begin:vg,clearcoat_normal_fragment_maps:yg,clearcoat_pars_fragment:xg,iridescence_pars_fragment:_g,opaque_fragment:Mg,packing:bg,premultiplied_alpha_fragment:Tg,project_vertex:Eg,dithering_fragment:Sg,dithering_pars_fragment:wg,roughnessmap_fragment:Ag,roughnessmap_pars_fragment:Rg,shadowmap_pars_fragment:Cg,shadowmap_pars_vertex:Ig,shadowmap_vertex:Pg,shadowmask_pars_fragment:Lg,skinbase_vertex:Bg,skinning_pars_vertex:Dg,skinning_vertex:Ng,skinnormal_vertex:Ug,specularmap_fragment:Fg,specularmap_pars_fragment:Og,tonemapping_fragment:Hg,tonemapping_pars_fragment:kg,transmission_fragment:zg,transmission_pars_fragment:Vg,uv_pars_fragment:Gg,uv_pars_vertex:Wg,uv_vertex:Xg,worldpos_vertex:qg,background_vert:Yg,background_frag:Zg,backgroundCube_vert:$g,backgroundCube_frag:Kg,cube_vert:Jg,cube_frag:jg,depth_vert:Qg,depth_frag:e0,distanceRGBA_vert:t0,distanceRGBA_frag:n0,equirect_vert:i0,equirect_frag:s0,linedashed_vert:r0,linedashed_frag:o0,meshbasic_vert:a0,meshbasic_frag:l0,meshlambert_vert:c0,meshlambert_frag:h0,meshmatcap_vert:u0,meshmatcap_frag:d0,meshnormal_vert:f0,meshnormal_frag:p0,meshphong_vert:m0,meshphong_frag:g0,meshphysical_vert:v0,meshphysical_frag:y0,meshtoon_vert:x0,meshtoon_frag:_0,points_vert:M0,points_frag:b0,shadow_vert:T0,shadow_frag:E0,sprite_vert:S0,sprite_frag:w0},he={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},$n={basic:{uniforms:Jt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:Jt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new ie(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:Jt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:Jt([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:Jt([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new ie(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:Jt([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:Jt([he.points,he.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:Jt([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:Jt([he.common,he.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:Jt([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:Jt([he.sprite,he.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:Jt([he.common,he.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:Jt([he.lights,he.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};$n.physical={uniforms:Jt([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var nl={r:0,b:0,g:0},ps=new Pt,A0=new De;function R0(s,e,t,n,i,r,o){let a=new ie(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?t:e).get(y)),y}function v(M){let y=!1,T=g(M);T===null?p(a,l):T&&T.isColor&&(p(T,1),y=!0);let A=s.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(M,y){let T=g(y);T&&(T.isCubeTexture||T.mapping===$r)?(h===void 0&&(h=new ge(new on(1,1,1),new rt({name:"BackgroundCubeMaterial",uniforms:fs($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:Ft,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,S,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ps.copy(y.backgroundRotation),ps.x*=-1,ps.y*=-1,ps.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ps.y*=-1,ps.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(A0.makeRotationFromEuler(ps)),h.material.toneMapped=qe.getTransfer(T.colorSpace)!==ot,(u!==T||d!==T.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=T,d=T.version,f=s.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new ge(new kt(2,2),new rt({name:"BackgroundMaterial",uniforms:fs($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=qe.getTransfer(T.colorSpace)!==ot,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=T,d=T.version,f=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,y){M.getRGB(nl,Hc(s)),n.buffers.color.setClear(nl.r,nl.g,nl.b,y,o)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,y=1){a.set(M),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:v,addToRenderList:m,dispose:x}}function C0(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(_,P,U,N,D){let z=!1,O=u(N,U,P);r!==O&&(r=O,c(r.object)),z=f(_,N,U,D),z&&g(_,N,U,D),D!==null&&e.update(D,s.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,y(_,P,U,N),D!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return s.createVertexArray()}function c(_){return s.bindVertexArray(_)}function h(_){return s.deleteVertexArray(_)}function u(_,P,U){let N=U.wireframe===!0,D=n[_.id];D===void 0&&(D={},n[_.id]=D);let z=D[P.id];z===void 0&&(z={},D[P.id]=z);let O=z[N];return O===void 0&&(O=d(l()),z[N]=O),O}function d(_){let P=[],U=[],N=[];for(let D=0;D<t;D++)P[D]=0,U[D]=0,N[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:U,attributeDivisors:N,object:_,attributes:{},index:null}}function f(_,P,U,N){let D=r.attributes,z=P.attributes,O=0,j=U.getAttributes();for(let X in j)if(j[X].location>=0){let re=D[X],le=z[X];if(le===void 0&&(X==="instanceMatrix"&&_.instanceMatrix&&(le=_.instanceMatrix),X==="instanceColor"&&_.instanceColor&&(le=_.instanceColor)),re===void 0||re.attribute!==le||le&&re.data!==le.data)return!0;O++}return r.attributesNum!==O||r.index!==N}function g(_,P,U,N){let D={},z=P.attributes,O=0,j=U.getAttributes();for(let X in j)if(j[X].location>=0){let re=z[X];re===void 0&&(X==="instanceMatrix"&&_.instanceMatrix&&(re=_.instanceMatrix),X==="instanceColor"&&_.instanceColor&&(re=_.instanceColor));let le={};le.attribute=re,re&&re.data&&(le.data=re.data),D[X]=le,O++}r.attributes=D,r.attributesNum=O,r.index=N}function v(){let _=r.newAttributes;for(let P=0,U=_.length;P<U;P++)_[P]=0}function m(_){p(_,0)}function p(_,P){let U=r.newAttributes,N=r.enabledAttributes,D=r.attributeDivisors;U[_]=1,N[_]===0&&(s.enableVertexAttribArray(_),N[_]=1),D[_]!==P&&(s.vertexAttribDivisor(_,P),D[_]=P)}function x(){let _=r.newAttributes,P=r.enabledAttributes;for(let U=0,N=P.length;U<N;U++)P[U]!==_[U]&&(s.disableVertexAttribArray(U),P[U]=0)}function M(_,P,U,N,D,z,O){O===!0?s.vertexAttribIPointer(_,P,U,D,z):s.vertexAttribPointer(_,P,U,N,D,z)}function y(_,P,U,N){v();let D=N.attributes,z=U.getAttributes(),O=P.defaultAttributeValues;for(let j in z){let X=z[j];if(X.location>=0){let V=D[j];if(V===void 0&&(j==="instanceMatrix"&&_.instanceMatrix&&(V=_.instanceMatrix),j==="instanceColor"&&_.instanceColor&&(V=_.instanceColor)),V!==void 0){let re=V.normalized,le=V.itemSize,xe=e.get(V);if(xe===void 0)continue;let Ae=xe.buffer,G=xe.type,ne=xe.bytesPerElement,ve=G===s.INT||G===s.UNSIGNED_INT||V.gpuType===Ta;if(V.isInterleavedBufferAttribute){let ae=V.data,L=ae.stride,Z=V.offset;if(ae.isInstancedInterleavedBuffer){for(let $=0;$<X.locationSize;$++)p(X.location+$,ae.meshPerAttribute);_.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let $=0;$<X.locationSize;$++)m(X.location+$);s.bindBuffer(s.ARRAY_BUFFER,Ae);for(let $=0;$<X.locationSize;$++)M(X.location+$,le/X.locationSize,G,re,L*ne,(Z+le/X.locationSize*$)*ne,ve)}else{if(V.isInstancedBufferAttribute){for(let ae=0;ae<X.locationSize;ae++)p(X.location+ae,V.meshPerAttribute);_.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let ae=0;ae<X.locationSize;ae++)m(X.location+ae);s.bindBuffer(s.ARRAY_BUFFER,Ae);for(let ae=0;ae<X.locationSize;ae++)M(X.location+ae,le/X.locationSize,G,re,le*ne,le/X.locationSize*ae*ne,ve)}}else if(O!==void 0){let re=O[j];if(re!==void 0)switch(re.length){case 2:s.vertexAttrib2fv(X.location,re);break;case 3:s.vertexAttrib3fv(X.location,re);break;case 4:s.vertexAttrib4fv(X.location,re);break;default:s.vertexAttrib1fv(X.location,re)}}}}x()}function T(){C();for(let _ in n){let P=n[_];for(let U in P){let N=P[U];for(let D in N)h(N[D].object),delete N[D];delete P[U]}delete n[_]}}function A(_){if(n[_.id]===void 0)return;let P=n[_.id];for(let U in P){let N=P[U];for(let D in N)h(N[D].object),delete N[D];delete P[U]}delete n[_.id]}function S(_){for(let P in n){let U=n[P];if(U[_.id]===void 0)continue;let N=U[_.id];for(let D in N)h(N[D].object),delete N[D];delete U[_.id]}}function C(){b(),o=!0,r!==i&&(r=i,c(r.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:S,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function I0(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function P0(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(S){return!(S!==fn&&n.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let C=S===zt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==Zn&&n.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Kt&&!C)}function l(S){if(S==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:T,maxSamples:A}}function L0(s){let e=this,t=null,n=0,i=!1,r=!1,o=new On,a=new ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{let x=r?0:n,M=x*4,y=p.clippingState||null;l.value=y,y=h(g,d,M,f);for(let T=0;T!==M;++T)y[T]=t[T];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=f+v*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,y=f;M!==v;++M,y+=4)o.copy(u[M]).applyMatrix4(x,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function B0(s){let e=new WeakMap;function t(o,a){return a===_a?o.mapping=hs:a===Ma&&(o.mapping=us),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===_a||a===Ma)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Zo(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var sr=4,Ad=[.125,.215,.35,.446,.526,.582],vs=20,Wc=new mi,Rd=new ie,Xc=null,qc=0,Yc=0,Zc=!1,gs=(1+Math.sqrt(5))/2,ir=1/gs,Cd=[new R(-gs,ir,0),new R(gs,ir,0),new R(-ir,0,gs),new R(ir,0,gs),new R(0,gs,-ir),new R(0,gs,ir),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],D0=new R,ys=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=D0}=r;Xc=this._renderer.getRenderTarget(),qc=this._renderer.getActiveCubeFace(),Yc=this._renderer.getActiveMipmapLevel(),Zc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ld(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xc,qc,Yc),this._renderer.xr.enabled=Zc,e.scissorTest=!1,il(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===hs||e.mapping===us?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xc=this._renderer.getRenderTarget(),qc=this._renderer.getActiveCubeFace(),Yc=this._renderer.getActiveMipmapLevel(),Zc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Tt,minFilter:Tt,generateMipmaps:!1,type:zt,format:fn,colorSpace:It,depthBuffer:!1},i=Id(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Id(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=N0(r)),this._blurMaterial=U0(r,e,t)}return i}_compileMaterial(e){let t=new ge(this._lodPlanes[0],e);this._renderer.compile(t,Wc)}_sceneToCubeUV(e,t,n,i,r){let l=new Rt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Rd),u.toneMapping=vi,u.autoClear=!1;let g=new dt({name:"PMREM.Background",side:Ft,depthWrite:!1,depthTest:!1}),v=new ge(new on,g),m=!1,p=e.background;p?p.isColor&&(g.color.copy(p),e.background=null,m=!0):(g.color.copy(Rd),m=!0);for(let x=0;x<6;x++){let M=x%3;M===0?(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[x],r.y,r.z)):M===1?(l.up.set(0,0,c[x]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[x],r.z)):(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[x]));let y=this._cubeSize;il(i,M*y,x>2?y:0,y,y),u.setRenderTarget(i),m&&u.render(v,l),u.render(e,l)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===hs||e.mapping===us;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ld()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pd());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new ge(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;il(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Wc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Cd[(i-r-1)%Cd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ge(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*vs-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):vs;m>vs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${vs}`);let p=[],x=0;for(let S=0;S<vs;++S){let C=S/v,b=Math.exp(-C*C/2);p.push(b),S===0?x+=b:S<m&&(x+=2*b)}for(let S=0;S<p.length;S++)p[S]=p[S]/x;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-n;let y=this._sizeLods[i],T=3*y*(i>M-sr?i-M+sr:0),A=4*(this._cubeSize-y);il(t,T,A,3*y,2*y),l.setRenderTarget(t),l.render(u,Wc)}};function N0(s){let e=[],t=[],n=[],i=s,r=s-sr+1+Ad.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>s-sr?l=Ad[o-s+sr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,x=new Float32Array(v*g*f),M=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let A=0;A<f;A++){let S=A%3*2/3-1,C=A>2?0:-1,b=[S,C,0,S+2/3,C,0,S+2/3,C+1,0,S,C,0,S+2/3,C+1,0,S,C+1,0];x.set(b,v*g*A),M.set(d,m*g*A);let _=[A,A,A,A,A,A];y.set(_,p*g*A)}let T=new at;T.setAttribute("position",new Xe(x,v)),T.setAttribute("uv",new Xe(M,m)),T.setAttribute("faceIndex",new Xe(y,p)),e.push(T),i>sr&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Id(s,e,t){let n=new Yt(s,e,t);return n.texture.mapping=$r,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function il(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function U0(s,e,t){let n=new Float32Array(vs),i=new R(0,1,0);return new rt({name:"SphericalGaussianBlur",defines:{n:vs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:sh(),fragmentShader:`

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
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function Pd(){return new rt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sh(),fragmentShader:`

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
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function Ld(){return new rt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function sh(){return`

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
	`}function F0(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===_a||l===Ma,h=l===hs||l===us;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new ys(s)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new ys(s)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function O0(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&no("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function H0(s,e,t,n){let i={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete i[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)e.update(d[f],s.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,g=u.attributes.position,v=0;if(f!==null){let x=f.array;v=f.version;for(let M=0,y=x.length;M<y;M+=3){let T=x[M+0],A=x[M+1],S=x[M+2];d.push(T,A,A,S,S,T)}}else if(g!==void 0){let x=g.array;v=g.version;for(let M=0,y=x.length/3-1;M<y;M+=3){let T=M+0,A=M+1,S=M+2;d.push(T,A,A,S,S,T)}}else return;let m=new(Oc(d)?Pr:Ir)(d,1);m.version=v;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function k0(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,d*o,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,g);let p=0;for(let x=0;x<g;x++)p+=f[x]*v[x];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function z0(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function V0(s,e,t){let n=new WeakMap,i=new it;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let b=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],M=0;f===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let y=a.attributes.position.count*M,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let A=new Float32Array(y*T*4*u),S=new Cr(A,y,T,u);S.type=Kt,S.needsUpdate=!0;let C=M*4;for(let _=0;_<u;_++){let P=m[_],U=p[_],N=x[_],D=y*T*4*_;for(let z=0;z<P.count;z++){let O=z*C;f===!0&&(i.fromBufferAttribute(P,z),A[D+O+0]=i.x,A[D+O+1]=i.y,A[D+O+2]=i.z,A[D+O+3]=0),g===!0&&(i.fromBufferAttribute(U,z),A[D+O+4]=i.x,A[D+O+5]=i.y,A[D+O+6]=i.z,A[D+O+7]=0),v===!0&&(i.fromBufferAttribute(N,z),A[D+O+8]=i.x,A[D+O+9]=i.y,A[D+O+10]=i.z,A[D+O+11]=N.itemSize===4?i.w:1)}}d={count:u,texture:S,size:new ce(y,T)},n.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function G0(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Jd=new Et,Bd=new Ur(1,1),jd=new Cr,Qd=new qo,ef=new Lr,Dd=[],Nd=[],Ud=new Float32Array(16),Fd=new Float32Array(9),Od=new Float32Array(4);function or(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Dd[i];if(r===void 0&&(r=new Float32Array(i),Dd[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Bt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Dt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function ol(s,e){let t=Nd[e];t===void 0&&(t=new Int32Array(e),Nd[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function W0(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function X0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;s.uniform2fv(this.addr,e),Dt(t,e)}}function q0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;s.uniform3fv(this.addr,e),Dt(t,e)}}function Y0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;s.uniform4fv(this.addr,e),Dt(t,e)}}function Z0(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(Bt(t,n))return;Od.set(n),s.uniformMatrix2fv(this.addr,!1,Od),Dt(t,n)}}function $0(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(Bt(t,n))return;Fd.set(n),s.uniformMatrix3fv(this.addr,!1,Fd),Dt(t,n)}}function K0(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(Bt(t,n))return;Ud.set(n),s.uniformMatrix4fv(this.addr,!1,Ud),Dt(t,n)}}function J0(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function j0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;s.uniform2iv(this.addr,e),Dt(t,e)}}function Q0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;s.uniform3iv(this.addr,e),Dt(t,e)}}function ev(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;s.uniform4iv(this.addr,e),Dt(t,e)}}function tv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function nv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;s.uniform2uiv(this.addr,e),Dt(t,e)}}function iv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;s.uniform3uiv(this.addr,e),Dt(t,e)}}function sv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;s.uniform4uiv(this.addr,e),Dt(t,e)}}function rv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Bd.compareFunction=Dc,r=Bd):r=Jd,t.setTexture2D(e||r,i)}function ov(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Qd,i)}function av(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||ef,i)}function lv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||jd,i)}function cv(s){switch(s){case 5126:return W0;case 35664:return X0;case 35665:return q0;case 35666:return Y0;case 35674:return Z0;case 35675:return $0;case 35676:return K0;case 5124:case 35670:return J0;case 35667:case 35671:return j0;case 35668:case 35672:return Q0;case 35669:case 35673:return ev;case 5125:return tv;case 36294:return nv;case 36295:return iv;case 36296:return sv;case 35678:case 36198:case 36298:case 36306:case 35682:return rv;case 35679:case 36299:case 36307:return ov;case 35680:case 36300:case 36308:case 36293:return av;case 36289:case 36303:case 36311:case 36292:return lv}}function hv(s,e){s.uniform1fv(this.addr,e)}function uv(s,e){let t=or(e,this.size,2);s.uniform2fv(this.addr,t)}function dv(s,e){let t=or(e,this.size,3);s.uniform3fv(this.addr,t)}function fv(s,e){let t=or(e,this.size,4);s.uniform4fv(this.addr,t)}function pv(s,e){let t=or(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function mv(s,e){let t=or(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function gv(s,e){let t=or(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function vv(s,e){s.uniform1iv(this.addr,e)}function yv(s,e){s.uniform2iv(this.addr,e)}function xv(s,e){s.uniform3iv(this.addr,e)}function _v(s,e){s.uniform4iv(this.addr,e)}function Mv(s,e){s.uniform1uiv(this.addr,e)}function bv(s,e){s.uniform2uiv(this.addr,e)}function Tv(s,e){s.uniform3uiv(this.addr,e)}function Ev(s,e){s.uniform4uiv(this.addr,e)}function Sv(s,e,t){let n=this.cache,i=e.length,r=ol(t,i);Bt(n,r)||(s.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Jd,r[o])}function wv(s,e,t){let n=this.cache,i=e.length,r=ol(t,i);Bt(n,r)||(s.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Qd,r[o])}function Av(s,e,t){let n=this.cache,i=e.length,r=ol(t,i);Bt(n,r)||(s.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||ef,r[o])}function Rv(s,e,t){let n=this.cache,i=e.length,r=ol(t,i);Bt(n,r)||(s.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||jd,r[o])}function Cv(s){switch(s){case 5126:return hv;case 35664:return uv;case 35665:return dv;case 35666:return fv;case 35674:return pv;case 35675:return mv;case 35676:return gv;case 5124:case 35670:return vv;case 35667:case 35671:return yv;case 35668:case 35672:return xv;case 35669:case 35673:return _v;case 5125:return Mv;case 36294:return bv;case 36295:return Tv;case 36296:return Ev;case 35678:case 36198:case 36298:case 36306:case 35682:return Sv;case 35679:case 36299:case 36307:return wv;case 35680:case 36300:case 36308:case 36293:return Av;case 36289:case 36303:case 36311:case 36292:return Rv}}var Kc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=cv(t.type)}},Jc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Cv(t.type)}},jc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},$c=/(\w+)(\])?(\[|\.)?/g;function Hd(s,e){s.seq.push(e),s.map[e.id]=e}function Iv(s,e,t){let n=s.name,i=n.length;for($c.lastIndex=0;;){let r=$c.exec(n),o=$c.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Hd(t,c===void 0?new Kc(a,s,e):new Jc(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new jc(a),Hd(t,u)),t=u}}}var rr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);Iv(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function kd(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Pv=37297,Lv=0;function Bv(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var zd=new ke;function Dv(s){qe._getMatrix(zd,qe.workingColorSpace,s);let e=`mat3( ${zd.elements.map(t=>t.toFixed(4))} )`;switch(qe.getTransfer(s)){case Ar:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Vd(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+Bv(s.getShaderSource(e),o)}else return i}function Nv(s,e){let t=Dv(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Uv(s,e){let t;switch(e){case pa:t="Linear";break;case ma:t="Reinhard";break;case ga:t="Cineon";break;case Js:t="ACESFilmic";break;case ya:t="AgX";break;case xa:t="Neutral";break;case va:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var sl=new R;function Fv(){qe.getLuminanceCoefficients(sl);let s=sl.x.toFixed(4),e=sl.y.toFixed(4),t=sl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ov(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(io).join(`
`)}function Hv(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function kv(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function io(s){return s!==""}function Gd(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Wd(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var zv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qc(s){return s.replace(zv,Gv)}var Vv=new Map;function Gv(s,e){let t=We[e];if(t===void 0){let n=Vv.get(e);if(n!==void 0)t=We[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Qc(t)}var Wv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xd(s){return s.replace(Wv,Xv)}function Xv(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function qd(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function qv(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Zr?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===ku?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Yn&&(e="SHADOWMAP_TYPE_VSM"),e}function Yv(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case hs:case us:e="ENVMAP_TYPE_CUBE";break;case $r:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Zv(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case us:e="ENVMAP_MODE_REFRACTION";break}return e}function $v(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Mc:e="ENVMAP_BLENDING_MULTIPLY";break;case rd:e="ENVMAP_BLENDING_MIX";break;case od:e="ENVMAP_BLENDING_ADD";break}return e}function Kv(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Jv(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=qv(t),c=Yv(t),h=Zv(t),u=$v(t),d=Kv(t),f=Ov(t),g=Hv(r),v=i.createProgram(),m,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(io).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(io).join(`
`),p.length>0&&(p+=`
`)):(m=[qd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(io).join(`
`),p=[qd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vi?"#define TONE_MAPPING":"",t.toneMapping!==vi?We.tonemapping_pars_fragment:"",t.toneMapping!==vi?Uv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,Nv("linearToOutputTexel",t.outputColorSpace),Fv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(io).join(`
`)),o=Qc(o),o=Gd(o,t),o=Wd(o,t),a=Qc(a),a=Gd(a,t),a=Wd(a,t),o=Xd(o),a=Xd(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Uc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Uc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=x+m+o,y=x+p+a,T=kd(i,i.VERTEX_SHADER,M),A=kd(i,i.FRAGMENT_SHADER,y);i.attachShader(v,T),i.attachShader(v,A),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function S(P){if(s.debug.checkShaderErrors){let U=i.getProgramInfoLog(v).trim(),N=i.getShaderInfoLog(T).trim(),D=i.getShaderInfoLog(A).trim(),z=!0,O=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,T,A);else{let j=Vd(i,T,"vertex"),X=Vd(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+U+`
`+j+`
`+X)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(N===""||D==="")&&(O=!1);O&&(P.diagnostics={runnable:z,programLog:U,vertexShader:{log:N,prefix:m},fragmentShader:{log:D,prefix:p}})}i.deleteShader(T),i.deleteShader(A),C=new rr(i,v),b=kv(i,v)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=i.getProgramParameter(v,Pv)),_},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Lv++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=A,this}var jv=0,eh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new th(e),t.set(e,n)),n}},th=class{constructor(e){this.id=jv++,this.code=e,this.usedTimes=0}};function Qv(s,e,t,n,i,r,o){let a=new Ws,l=new eh,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,_,P,U,N){let D=U.fog,z=N.geometry,O=b.isMeshStandardMaterial?U.environment:null,j=(b.isMeshStandardMaterial?t:e).get(b.envMap||O),X=j&&j.mapping===$r?j.image.height:null,V=g[b.type];b.precision!==null&&(f=i.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let re=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,le=re!==void 0?re.length:0,xe=0;z.morphAttributes.position!==void 0&&(xe=1),z.morphAttributes.normal!==void 0&&(xe=2),z.morphAttributes.color!==void 0&&(xe=3);let Ae,G,ne,ve;if(V){let ht=$n[V];Ae=ht.vertexShader,G=ht.fragmentShader}else Ae=b.vertexShader,G=b.fragmentShader,l.update(b),ne=l.getVertexShaderID(b),ve=l.getFragmentShaderID(b);let ae=s.getRenderTarget(),L=s.state.buffers.depth.getReversed(),Z=N.isInstancedMesh===!0,$=N.isBatchedMesh===!0,me=!!b.map,Me=!!b.matcap,Le=!!j,B=!!b.aoMap,mn=!!b.lightMap,Qe=!!b.bumpMap,Je=!!b.normalMap,Ie=!!b.displacementMap,vt=!!b.emissiveMap,Ce=!!b.metalnessMap,I=!!b.roughnessMap,E=b.anisotropy>0,W=b.clearcoat>0,Q=b.dispersion>0,te=b.iridescence>0,J=b.sheen>0,Re=b.transmission>0,de=E&&!!b.anisotropyMap,be=W&&!!b.clearcoatMap,et=W&&!!b.clearcoatNormalMap,oe=W&&!!b.clearcoatRoughnessMap,Te=te&&!!b.iridescenceMap,Ne=te&&!!b.iridescenceThicknessMap,Fe=J&&!!b.sheenColorMap,Ee=J&&!!b.sheenRoughnessMap,je=!!b.specularMap,Ve=!!b.specularColorMap,pt=!!b.specularIntensityMap,F=Re&&!!b.transmissionMap,fe=Re&&!!b.thicknessMap,K=!!b.gradientMap,ee=!!b.alphaMap,ye=b.alphaTest>0,pe=!!b.alphaHash,ze=!!b.extensions,Mt=vi;b.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(Mt=s.toneMapping);let Wt={shaderID:V,shaderType:b.type,shaderName:b.name,vertexShader:Ae,fragmentShader:G,defines:b.defines,customVertexShaderID:ne,customFragmentShaderID:ve,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:$,batchingColor:$&&N._colorsTexture!==null,instancing:Z,instancingColor:Z&&N.instanceColor!==null,instancingMorph:Z&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ae===null?s.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:It,alphaToCoverage:!!b.alphaToCoverage,map:me,matcap:Me,envMap:Le,envMapMode:Le&&j.mapping,envMapCubeUVHeight:X,aoMap:B,lightMap:mn,bumpMap:Qe,normalMap:Je,displacementMap:d&&Ie,emissiveMap:vt,normalMapObjectSpace:Je&&b.normalMapType===ud,normalMapTangentSpace:Je&&b.normalMapType===Bc,metalnessMap:Ce,roughnessMap:I,anisotropy:E,anisotropyMap:de,clearcoat:W,clearcoatMap:be,clearcoatNormalMap:et,clearcoatRoughnessMap:oe,dispersion:Q,iridescence:te,iridescenceMap:Te,iridescenceThicknessMap:Ne,sheen:J,sheenColorMap:Fe,sheenRoughnessMap:Ee,specularMap:je,specularColorMap:Ve,specularIntensityMap:pt,transmission:Re,transmissionMap:F,thicknessMap:fe,gradientMap:K,opaque:b.transparent===!1&&b.blending===Ki&&b.alphaToCoverage===!1,alphaMap:ee,alphaTest:ye,alphaHash:pe,combine:b.combine,mapUv:me&&v(b.map.channel),aoMapUv:B&&v(b.aoMap.channel),lightMapUv:mn&&v(b.lightMap.channel),bumpMapUv:Qe&&v(b.bumpMap.channel),normalMapUv:Je&&v(b.normalMap.channel),displacementMapUv:Ie&&v(b.displacementMap.channel),emissiveMapUv:vt&&v(b.emissiveMap.channel),metalnessMapUv:Ce&&v(b.metalnessMap.channel),roughnessMapUv:I&&v(b.roughnessMap.channel),anisotropyMapUv:de&&v(b.anisotropyMap.channel),clearcoatMapUv:be&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:et&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ne&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Fe&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&v(b.sheenRoughnessMap.channel),specularMapUv:je&&v(b.specularMap.channel),specularColorMapUv:Ve&&v(b.specularColorMap.channel),specularIntensityMapUv:pt&&v(b.specularIntensityMap.channel),transmissionMapUv:F&&v(b.transmissionMap.channel),thicknessMapUv:fe&&v(b.thicknessMap.channel),alphaMapUv:ee&&v(b.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Je||E),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!z.attributes.uv&&(me||ee),fog:!!D,useFog:b.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:L,skinning:N.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:xe,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:Mt,decodeVideoTexture:me&&b.map.isVideoTexture===!0&&qe.getTransfer(b.map.colorSpace)===ot,decodeVideoTextureEmissive:vt&&b.emissiveMap.isVideoTexture===!0&&qe.getTransfer(b.emissiveMap.colorSpace)===ot,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===yt,flipSided:b.side===Ft,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ze&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&b.extensions.multiDraw===!0||$)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Wt.vertexUv1s=c.has(1),Wt.vertexUv2s=c.has(2),Wt.vertexUv3s=c.has(3),c.clear(),Wt}function p(b){let _=[];if(b.shaderID?_.push(b.shaderID):(_.push(b.customVertexShaderID),_.push(b.customFragmentShaderID)),b.defines!==void 0)for(let P in b.defines)_.push(P),_.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(x(_,b),M(_,b),_.push(s.outputColorSpace)),_.push(b.customProgramCacheKey),_.join()}function x(b,_){b.push(_.precision),b.push(_.outputColorSpace),b.push(_.envMapMode),b.push(_.envMapCubeUVHeight),b.push(_.mapUv),b.push(_.alphaMapUv),b.push(_.lightMapUv),b.push(_.aoMapUv),b.push(_.bumpMapUv),b.push(_.normalMapUv),b.push(_.displacementMapUv),b.push(_.emissiveMapUv),b.push(_.metalnessMapUv),b.push(_.roughnessMapUv),b.push(_.anisotropyMapUv),b.push(_.clearcoatMapUv),b.push(_.clearcoatNormalMapUv),b.push(_.clearcoatRoughnessMapUv),b.push(_.iridescenceMapUv),b.push(_.iridescenceThicknessMapUv),b.push(_.sheenColorMapUv),b.push(_.sheenRoughnessMapUv),b.push(_.specularMapUv),b.push(_.specularColorMapUv),b.push(_.specularIntensityMapUv),b.push(_.transmissionMapUv),b.push(_.thicknessMapUv),b.push(_.combine),b.push(_.fogExp2),b.push(_.sizeAttenuation),b.push(_.morphTargetsCount),b.push(_.morphAttributeCount),b.push(_.numDirLights),b.push(_.numPointLights),b.push(_.numSpotLights),b.push(_.numSpotLightMaps),b.push(_.numHemiLights),b.push(_.numRectAreaLights),b.push(_.numDirLightShadows),b.push(_.numPointLightShadows),b.push(_.numSpotLightShadows),b.push(_.numSpotLightShadowsWithMaps),b.push(_.numLightProbes),b.push(_.shadowMapType),b.push(_.toneMapping),b.push(_.numClippingPlanes),b.push(_.numClipIntersection),b.push(_.depthPacking)}function M(b,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let _=g[b.type],P;if(_){let U=$n[_];P=yi.clone(U.uniforms)}else P=b.uniforms;return P}function T(b,_){let P;for(let U=0,N=h.length;U<N;U++){let D=h[U];if(D.cacheKey===_){P=D,++P.usedTimes;break}}return P===void 0&&(P=new Jv(s,_,b,r),h.push(P)),P}function A(b){if(--b.usedTimes===0){let _=h.indexOf(b);h[_]=h[h.length-1],h.pop(),b.destroy()}}function S(b){l.remove(b)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:T,releaseProgram:A,releaseShaderCache:S,programs:h,dispose:C}}function ey(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function ty(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Yd(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Zd(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,d,f,g,v,m){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},s[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),e++,p}function a(u,d,f,g,v,m){let p=o(u,d,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function l(u,d,f,g,v,m){let p=o(u,d,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||ty),n.length>1&&n.sort(d||Yd),i.length>1&&i.sort(d||Yd)}function h(){for(let u=e,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function ny(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Zd,s.set(n,[o])):i>=r.length?(o=new Zd,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function iy(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new ie};break;case"SpotLight":t={position:new R,direction:new R,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":t={color:new ie,position:new R,halfWidth:new R,halfHeight:new R};break}return s[e.id]=t,t}}}function sy(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var ry=0;function oy(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function ay(s){let e=new iy,t=sy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);let i=new R,r=new De,o=new De;function a(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,x=0,M=0,y=0,T=0,A=0,S=0;c.sort(oy);for(let b=0,_=c.length;b<_;b++){let P=c[b],U=P.color,N=P.intensity,D=P.distance,z=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=U.r*N,u+=U.g*N,d+=U.b*N;else if(P.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(P.sh.coefficients[O],N);S++}else if(P.isDirectionalLight){let O=e.get(P);if(O.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let j=P.shadow,X=t.get(P);X.shadowIntensity=j.intensity,X.shadowBias=j.bias,X.shadowNormalBias=j.normalBias,X.shadowRadius=j.radius,X.shadowMapSize=j.mapSize,n.directionalShadow[f]=X,n.directionalShadowMap[f]=z,n.directionalShadowMatrix[f]=P.shadow.matrix,x++}n.directional[f]=O,f++}else if(P.isSpotLight){let O=e.get(P);O.position.setFromMatrixPosition(P.matrixWorld),O.color.copy(U).multiplyScalar(N),O.distance=D,O.coneCos=Math.cos(P.angle),O.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),O.decay=P.decay,n.spot[v]=O;let j=P.shadow;if(P.map&&(n.spotLightMap[T]=P.map,T++,j.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[v]=j.matrix,P.castShadow){let X=t.get(P);X.shadowIntensity=j.intensity,X.shadowBias=j.bias,X.shadowNormalBias=j.normalBias,X.shadowRadius=j.radius,X.shadowMapSize=j.mapSize,n.spotShadow[v]=X,n.spotShadowMap[v]=z,y++}v++}else if(P.isRectAreaLight){let O=e.get(P);O.color.copy(U).multiplyScalar(N),O.halfWidth.set(P.width*.5,0,0),O.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=O,m++}else if(P.isPointLight){let O=e.get(P);if(O.color.copy(P.color).multiplyScalar(P.intensity),O.distance=P.distance,O.decay=P.decay,P.castShadow){let j=P.shadow,X=t.get(P);X.shadowIntensity=j.intensity,X.shadowBias=j.bias,X.shadowNormalBias=j.normalBias,X.shadowRadius=j.radius,X.shadowMapSize=j.mapSize,X.shadowCameraNear=j.camera.near,X.shadowCameraFar=j.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=P.shadow.matrix,M++}n.point[g]=O,g++}else if(P.isHemisphereLight){let O=e.get(P);O.skyColor.copy(P.color).multiplyScalar(N),O.groundColor.copy(P.groundColor).multiplyScalar(N),n.hemi[p]=O,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=he.LTC_FLOAT_1,n.rectAreaLTC2=he.LTC_FLOAT_2):(n.rectAreaLTC1=he.LTC_HALF_1,n.rectAreaLTC2=he.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let C=n.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==x||C.numPointShadows!==M||C.numSpotShadows!==y||C.numSpotMaps!==T||C.numLightProbes!==S)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+T-A,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=S,C.directionalLength=f,C.pointLength=g,C.spotLength=v,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=x,C.numPointShadows=M,C.numSpotShadows=y,C.numSpotMaps=T,C.numLightProbes=S,n.version=ry++)}function l(c,h){let u=0,d=0,f=0,g=0,v=0,m=h.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){let M=c[p];if(M.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),u++}else if(M.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),f++}else if(M.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:n}}function $d(s){let e=new ay(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function ly(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new $d(s),e.set(i,[a])):r>=o.length?(a=new $d(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var cy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hy=`uniform sampler2D shadow_pass;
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
}`;function uy(s,e,t){let n=new Zs,i=new ce,r=new ce,o=new it,a=new jo({depthPacking:hd}),l=new Qo,c={},h=t.maxTextureSize,u={[Cn]:Ft,[Ft]:Cn,[yt]:yt},d=new rt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:cy,fragmentShader:hy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new at;g.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ge(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zr;let p=this.type;this.render=function(A,S,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let b=s.getRenderTarget(),_=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),U=s.state;U.setBlending(Dn),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let N=p!==Yn&&this.type===Yn,D=p===Yn&&this.type!==Yn;for(let z=0,O=A.length;z<O;z++){let j=A[z],X=j.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;i.copy(X.mapSize);let V=X.getFrameExtents();if(i.multiply(V),r.copy(X.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/V.x),i.x=r.x*V.x,X.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/V.y),i.y=r.y*V.y,X.mapSize.y=r.y)),X.map===null||N===!0||D===!0){let le=this.type!==Yn?{minFilter:Ht,magFilter:Ht}:{};X.map!==null&&X.map.dispose(),X.map=new Yt(i.x,i.y,le),X.map.texture.name=j.name+".shadowMap",X.camera.updateProjectionMatrix()}s.setRenderTarget(X.map),s.clear();let re=X.getViewportCount();for(let le=0;le<re;le++){let xe=X.getViewport(le);o.set(r.x*xe.x,r.y*xe.y,r.x*xe.z,r.y*xe.w),U.viewport(o),X.updateMatrices(j,le),n=X.getFrustum(),y(S,C,X.camera,j,this.type)}X.isPointLightShadow!==!0&&this.type===Yn&&x(X,C),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(b,_,P)};function x(A,S){let C=e.update(v);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Yt(i.x,i.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(S,null,C,d,v,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(S,null,C,f,v,null)}function M(A,S,C,b){let _=null,P=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)_=P;else if(_=C.isPointLight===!0?l:a,s.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let U=_.uuid,N=S.uuid,D=c[U];D===void 0&&(D={},c[U]=D);let z=D[N];z===void 0&&(z=_.clone(),D[N]=z,S.addEventListener("dispose",T)),_=z}if(_.visible=S.visible,_.wireframe=S.wireframe,b===Yn?_.side=S.shadowSide!==null?S.shadowSide:S.side:_.side=S.shadowSide!==null?S.shadowSide:u[S.side],_.alphaMap=S.alphaMap,_.alphaTest=S.alphaTest,_.map=S.map,_.clipShadows=S.clipShadows,_.clippingPlanes=S.clippingPlanes,_.clipIntersection=S.clipIntersection,_.displacementMap=S.displacementMap,_.displacementScale=S.displacementScale,_.displacementBias=S.displacementBias,_.wireframeLinewidth=S.wireframeLinewidth,_.linewidth=S.linewidth,C.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let U=s.properties.get(_);U.light=C}return _}function y(A,S,C,b,_){if(A.visible===!1)return;if(A.layers.test(S.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&_===Yn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,A.matrixWorld);let N=e.update(A),D=A.material;if(Array.isArray(D)){let z=N.groups;for(let O=0,j=z.length;O<j;O++){let X=z[O],V=D[X.materialIndex];if(V&&V.visible){let re=M(A,V,b,_);A.onBeforeShadow(s,A,S,C,N,re,X),s.renderBufferDirect(C,null,N,re,A,X),A.onAfterShadow(s,A,S,C,N,re,X)}}}else if(D.visible){let z=M(A,D,b,_);A.onBeforeShadow(s,A,S,C,N,z,null),s.renderBufferDirect(C,null,N,z,A,null),A.onAfterShadow(s,A,S,C,N,z,null)}}let U=A.children;for(let N=0,D=U.length;N<D;N++)y(U[N],S,C,b,_)}function T(A){A.target.removeEventListener("dispose",T);for(let C in c){let b=c[C],_=A.target.uuid;_ in b&&(b[_].dispose(),delete b[_])}}}var dy={[aa]:la,[ca]:da,[ha]:fa,[Ji]:ua,[la]:aa,[da]:ca,[fa]:ha,[ua]:Ji};function fy(s,e){function t(){let F=!1,fe=new it,K=null,ee=new it(0,0,0,0);return{setMask:function(ye){K!==ye&&!F&&(s.colorMask(ye,ye,ye,ye),K=ye)},setLocked:function(ye){F=ye},setClear:function(ye,pe,ze,Mt,Wt){Wt===!0&&(ye*=Mt,pe*=Mt,ze*=Mt),fe.set(ye,pe,ze,Mt),ee.equals(fe)===!1&&(s.clearColor(ye,pe,ze,Mt),ee.copy(fe))},reset:function(){F=!1,K=null,ee.set(-1,0,0,0)}}}function n(){let F=!1,fe=!1,K=null,ee=null,ye=null;return{setReversed:function(pe){if(fe!==pe){let ze=e.get("EXT_clip_control");pe?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),fe=pe;let Mt=ye;ye=null,this.setClear(Mt)}},getReversed:function(){return fe},setTest:function(pe){pe?ae(s.DEPTH_TEST):L(s.DEPTH_TEST)},setMask:function(pe){K!==pe&&!F&&(s.depthMask(pe),K=pe)},setFunc:function(pe){if(fe&&(pe=dy[pe]),ee!==pe){switch(pe){case aa:s.depthFunc(s.NEVER);break;case la:s.depthFunc(s.ALWAYS);break;case ca:s.depthFunc(s.LESS);break;case Ji:s.depthFunc(s.LEQUAL);break;case ha:s.depthFunc(s.EQUAL);break;case ua:s.depthFunc(s.GEQUAL);break;case da:s.depthFunc(s.GREATER);break;case fa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ee=pe}},setLocked:function(pe){F=pe},setClear:function(pe){ye!==pe&&(fe&&(pe=1-pe),s.clearDepth(pe),ye=pe)},reset:function(){F=!1,K=null,ee=null,ye=null,fe=!1}}}function i(){let F=!1,fe=null,K=null,ee=null,ye=null,pe=null,ze=null,Mt=null,Wt=null;return{setTest:function(ht){F||(ht?ae(s.STENCIL_TEST):L(s.STENCIL_TEST))},setMask:function(ht){fe!==ht&&!F&&(s.stencilMask(ht),fe=ht)},setFunc:function(ht,bn,jn){(K!==ht||ee!==bn||ye!==jn)&&(s.stencilFunc(ht,bn,jn),K=ht,ee=bn,ye=jn)},setOp:function(ht,bn,jn){(pe!==ht||ze!==bn||Mt!==jn)&&(s.stencilOp(ht,bn,jn),pe=ht,ze=bn,Mt=jn)},setLocked:function(ht){F=ht},setClear:function(ht){Wt!==ht&&(s.clearStencil(ht),Wt=ht)},reset:function(){F=!1,fe=null,K=null,ee=null,ye=null,pe=null,ze=null,Mt=null,Wt=null}}}let r=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,x=null,M=null,y=null,T=null,A=null,S=new ie(0,0,0),C=0,b=!1,_=null,P=null,U=null,N=null,D=null,z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,j=0,X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(X)[1]),O=j>=1):X.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),O=j>=2);let V=null,re={},le=s.getParameter(s.SCISSOR_BOX),xe=s.getParameter(s.VIEWPORT),Ae=new it().fromArray(le),G=new it().fromArray(xe);function ne(F,fe,K,ee){let ye=new Uint8Array(4),pe=s.createTexture();s.bindTexture(F,pe),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ze=0;ze<K;ze++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(fe,0,s.RGBA,1,1,ee,0,s.RGBA,s.UNSIGNED_BYTE,ye):s.texImage2D(fe+ze,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ye);return pe}let ve={};ve[s.TEXTURE_2D]=ne(s.TEXTURE_2D,s.TEXTURE_2D,1),ve[s.TEXTURE_CUBE_MAP]=ne(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[s.TEXTURE_2D_ARRAY]=ne(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ve[s.TEXTURE_3D]=ne(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ae(s.DEPTH_TEST),o.setFunc(Ji),Qe(!1),Je(yc),ae(s.CULL_FACE),B(Dn);function ae(F){h[F]!==!0&&(s.enable(F),h[F]=!0)}function L(F){h[F]!==!1&&(s.disable(F),h[F]=!1)}function Z(F,fe){return u[F]!==fe?(s.bindFramebuffer(F,fe),u[F]=fe,F===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=fe),F===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=fe),!0):!1}function $(F,fe){let K=f,ee=!1;if(F){K=d.get(fe),K===void 0&&(K=[],d.set(fe,K));let ye=F.textures;if(K.length!==ye.length||K[0]!==s.COLOR_ATTACHMENT0){for(let pe=0,ze=ye.length;pe<ze;pe++)K[pe]=s.COLOR_ATTACHMENT0+pe;K.length=ye.length,ee=!0}}else K[0]!==s.BACK&&(K[0]=s.BACK,ee=!0);ee&&s.drawBuffers(K)}function me(F){return g!==F?(s.useProgram(F),g=F,!0):!1}let Me={[Ri]:s.FUNC_ADD,[Vu]:s.FUNC_SUBTRACT,[Gu]:s.FUNC_REVERSE_SUBTRACT};Me[Wu]=s.MIN,Me[Xu]=s.MAX;let Le={[qu]:s.ZERO,[Yu]:s.ONE,[Zu]:s.SRC_COLOR,[zo]:s.SRC_ALPHA,[ed]:s.SRC_ALPHA_SATURATE,[ju]:s.DST_COLOR,[Ku]:s.DST_ALPHA,[$u]:s.ONE_MINUS_SRC_COLOR,[Vo]:s.ONE_MINUS_SRC_ALPHA,[Qu]:s.ONE_MINUS_DST_COLOR,[Ju]:s.ONE_MINUS_DST_ALPHA,[td]:s.CONSTANT_COLOR,[nd]:s.ONE_MINUS_CONSTANT_COLOR,[id]:s.CONSTANT_ALPHA,[sd]:s.ONE_MINUS_CONSTANT_ALPHA};function B(F,fe,K,ee,ye,pe,ze,Mt,Wt,ht){if(F===Dn){v===!0&&(L(s.BLEND),v=!1);return}if(v===!1&&(ae(s.BLEND),v=!0),F!==zu){if(F!==m||ht!==b){if((p!==Ri||y!==Ri)&&(s.blendEquation(s.FUNC_ADD),p=Ri,y=Ri),ht)switch(F){case Ki:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Lt:s.blendFunc(s.ONE,s.ONE);break;case xc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case _c:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Ki:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Lt:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case xc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case _c:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}x=null,M=null,T=null,A=null,S.set(0,0,0),C=0,m=F,b=ht}return}ye=ye||fe,pe=pe||K,ze=ze||ee,(fe!==p||ye!==y)&&(s.blendEquationSeparate(Me[fe],Me[ye]),p=fe,y=ye),(K!==x||ee!==M||pe!==T||ze!==A)&&(s.blendFuncSeparate(Le[K],Le[ee],Le[pe],Le[ze]),x=K,M=ee,T=pe,A=ze),(Mt.equals(S)===!1||Wt!==C)&&(s.blendColor(Mt.r,Mt.g,Mt.b,Wt),S.copy(Mt),C=Wt),m=F,b=!1}function mn(F,fe){F.side===yt?L(s.CULL_FACE):ae(s.CULL_FACE);let K=F.side===Ft;fe&&(K=!K),Qe(K),F.blending===Ki&&F.transparent===!1?B(Dn):B(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let ee=F.stencilWrite;a.setTest(ee),ee&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),vt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ae(s.SAMPLE_ALPHA_TO_COVERAGE):L(s.SAMPLE_ALPHA_TO_COVERAGE)}function Qe(F){_!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),_=F)}function Je(F){F!==Ou?(ae(s.CULL_FACE),F!==P&&(F===yc?s.cullFace(s.BACK):F===Hu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):L(s.CULL_FACE),P=F}function Ie(F){F!==U&&(O&&s.lineWidth(F),U=F)}function vt(F,fe,K){F?(ae(s.POLYGON_OFFSET_FILL),(N!==fe||D!==K)&&(s.polygonOffset(fe,K),N=fe,D=K)):L(s.POLYGON_OFFSET_FILL)}function Ce(F){F?ae(s.SCISSOR_TEST):L(s.SCISSOR_TEST)}function I(F){F===void 0&&(F=s.TEXTURE0+z-1),V!==F&&(s.activeTexture(F),V=F)}function E(F,fe,K){K===void 0&&(V===null?K=s.TEXTURE0+z-1:K=V);let ee=re[K];ee===void 0&&(ee={type:void 0,texture:void 0},re[K]=ee),(ee.type!==F||ee.texture!==fe)&&(V!==K&&(s.activeTexture(K),V=K),s.bindTexture(F,fe||ve[F]),ee.type=F,ee.texture=fe)}function W(){let F=re[V];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Q(){try{s.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function te(){try{s.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function J(){try{s.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Re(){try{s.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function de(){try{s.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function be(){try{s.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function et(){try{s.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function oe(){try{s.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Te(){try{s.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ne(){try{s.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Fe(F){Ae.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),Ae.copy(F))}function Ee(F){G.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),G.copy(F))}function je(F,fe){let K=c.get(fe);K===void 0&&(K=new WeakMap,c.set(fe,K));let ee=K.get(F);ee===void 0&&(ee=s.getUniformBlockIndex(fe,F.name),K.set(F,ee))}function Ve(F,fe){let ee=c.get(fe).get(F);l.get(fe)!==ee&&(s.uniformBlockBinding(fe,ee,F.__bindingPointIndex),l.set(fe,ee))}function pt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},V=null,re={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,x=null,M=null,y=null,T=null,A=null,S=new ie(0,0,0),C=0,b=!1,_=null,P=null,U=null,N=null,D=null,Ae.set(0,0,s.canvas.width,s.canvas.height),G.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ae,disable:L,bindFramebuffer:Z,drawBuffers:$,useProgram:me,setBlending:B,setMaterial:mn,setFlipSided:Qe,setCullFace:Je,setLineWidth:Ie,setPolygonOffset:vt,setScissorTest:Ce,activeTexture:I,bindTexture:E,unbindTexture:W,compressedTexImage2D:Q,compressedTexImage3D:te,texImage2D:Te,texImage3D:Ne,updateUBOMapping:je,uniformBlockBinding:Ve,texStorage2D:et,texStorage3D:oe,texSubImage2D:J,texSubImage3D:Re,compressedTexSubImage2D:de,compressedTexSubImage3D:be,scissor:Fe,viewport:Ee,reset:pt}}function py(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ce,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,E){return f?new OffscreenCanvas(I,E):Vs("canvas")}function v(I,E,W){let Q=1,te=Ce(I);if((te.width>W||te.height>W)&&(Q=W/Math.max(te.width,te.height)),Q<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let J=Math.floor(Q*te.width),Re=Math.floor(Q*te.height);u===void 0&&(u=g(J,Re));let de=E?g(J,Re):u;return de.width=J,de.height=Re,de.getContext("2d").drawImage(I,0,0,J,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+J+"x"+Re+")."),de}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){s.generateMipmap(I)}function x(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(I,E,W,Q,te=!1){if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let J=E;if(E===s.RED&&(W===s.FLOAT&&(J=s.R32F),W===s.HALF_FLOAT&&(J=s.R16F),W===s.UNSIGNED_BYTE&&(J=s.R8)),E===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(J=s.R8UI),W===s.UNSIGNED_SHORT&&(J=s.R16UI),W===s.UNSIGNED_INT&&(J=s.R32UI),W===s.BYTE&&(J=s.R8I),W===s.SHORT&&(J=s.R16I),W===s.INT&&(J=s.R32I)),E===s.RG&&(W===s.FLOAT&&(J=s.RG32F),W===s.HALF_FLOAT&&(J=s.RG16F),W===s.UNSIGNED_BYTE&&(J=s.RG8)),E===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(J=s.RG8UI),W===s.UNSIGNED_SHORT&&(J=s.RG16UI),W===s.UNSIGNED_INT&&(J=s.RG32UI),W===s.BYTE&&(J=s.RG8I),W===s.SHORT&&(J=s.RG16I),W===s.INT&&(J=s.RG32I)),E===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(J=s.RGB8UI),W===s.UNSIGNED_SHORT&&(J=s.RGB16UI),W===s.UNSIGNED_INT&&(J=s.RGB32UI),W===s.BYTE&&(J=s.RGB8I),W===s.SHORT&&(J=s.RGB16I),W===s.INT&&(J=s.RGB32I)),E===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),W===s.UNSIGNED_INT&&(J=s.RGBA32UI),W===s.BYTE&&(J=s.RGBA8I),W===s.SHORT&&(J=s.RGBA16I),W===s.INT&&(J=s.RGBA32I)),E===s.RGB&&W===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),E===s.RGBA){let Re=te?Ar:qe.getTransfer(Q);W===s.FLOAT&&(J=s.RGBA32F),W===s.HALF_FLOAT&&(J=s.RGBA16F),W===s.UNSIGNED_BYTE&&(J=Re===ot?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function y(I,E){let W;return I?E===null||E===Ni||E===er?W=s.DEPTH24_STENCIL8:E===Kt?W=s.DEPTH32F_STENCIL8:E===Qs&&(W=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ni||E===er?W=s.DEPTH_COMPONENT24:E===Kt?W=s.DEPTH_COMPONENT32F:E===Qs&&(W=s.DEPTH_COMPONENT16),W}function T(I,E){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ht&&I.minFilter!==Tt?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function A(I){let E=I.target;E.removeEventListener("dispose",A),C(E),E.isVideoTexture&&h.delete(E)}function S(I){let E=I.target;E.removeEventListener("dispose",S),_(E)}function C(I){let E=n.get(I);if(E.__webglInit===void 0)return;let W=I.source,Q=d.get(W);if(Q){let te=Q[E.__cacheKey];te.usedTimes--,te.usedTimes===0&&b(I),Object.keys(Q).length===0&&d.delete(W)}n.remove(I)}function b(I){let E=n.get(I);s.deleteTexture(E.__webglTexture);let W=I.source,Q=d.get(W);delete Q[E.__cacheKey],o.memory.textures--}function _(I){let E=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(E.__webglFramebuffer[Q]))for(let te=0;te<E.__webglFramebuffer[Q].length;te++)s.deleteFramebuffer(E.__webglFramebuffer[Q][te]);else s.deleteFramebuffer(E.__webglFramebuffer[Q]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[Q])}else{if(Array.isArray(E.__webglFramebuffer))for(let Q=0;Q<E.__webglFramebuffer.length;Q++)s.deleteFramebuffer(E.__webglFramebuffer[Q]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Q=0;Q<E.__webglColorRenderbuffer.length;Q++)E.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[Q]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let W=I.textures;for(let Q=0,te=W.length;Q<te;Q++){let J=n.get(W[Q]);J.__webglTexture&&(s.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(W[Q])}n.remove(I)}let P=0;function U(){P=0}function N(){let I=P;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),P+=1,I}function D(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function z(I,E){let W=n.get(I);if(I.isVideoTexture&&Ie(I),I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){let Q=I.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(W,I,E);return}}t.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+E)}function O(I,E){let W=n.get(I);if(I.version>0&&W.__version!==I.version){G(W,I,E);return}t.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+E)}function j(I,E){let W=n.get(I);if(I.version>0&&W.__version!==I.version){G(W,I,E);return}t.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+E)}function X(I,E){let W=n.get(I);if(I.version>0&&W.__version!==I.version){ne(W,I,E);return}t.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+E)}let V={[In]:s.REPEAT,[en]:s.CLAMP_TO_EDGE,[ks]:s.MIRRORED_REPEAT},re={[Ht]:s.NEAREST,[ba]:s.NEAREST_MIPMAP_NEAREST,[ds]:s.NEAREST_MIPMAP_LINEAR,[Tt]:s.LINEAR,[js]:s.LINEAR_MIPMAP_NEAREST,[xn]:s.LINEAR_MIPMAP_LINEAR},le={[dd]:s.NEVER,[yd]:s.ALWAYS,[fd]:s.LESS,[Dc]:s.LEQUAL,[pd]:s.EQUAL,[vd]:s.GEQUAL,[md]:s.GREATER,[gd]:s.NOTEQUAL};function xe(I,E){if(E.type===Kt&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Tt||E.magFilter===js||E.magFilter===ds||E.magFilter===xn||E.minFilter===Tt||E.minFilter===js||E.minFilter===ds||E.minFilter===xn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,V[E.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,V[E.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,V[E.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,re[E.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,re[E.minFilter]),E.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,le[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ht||E.minFilter!==ds&&E.minFilter!==xn||E.type===Kt&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");s.texParameterf(I,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Ae(I,E){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",A));let Q=E.source,te=d.get(Q);te===void 0&&(te={},d.set(Q,te));let J=D(E);if(J!==I.__cacheKey){te[J]===void 0&&(te[J]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,W=!0),te[J].usedTimes++;let Re=te[I.__cacheKey];Re!==void 0&&(te[I.__cacheKey].usedTimes--,Re.usedTimes===0&&b(E)),I.__cacheKey=J,I.__webglTexture=te[J].texture}return W}function G(I,E,W){let Q=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Q=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Q=s.TEXTURE_3D);let te=Ae(I,E),J=E.source;t.bindTexture(Q,I.__webglTexture,s.TEXTURE0+W);let Re=n.get(J);if(J.version!==Re.__version||te===!0){t.activeTexture(s.TEXTURE0+W);let de=qe.getPrimaries(qe.workingColorSpace),be=E.colorSpace===Nn?null:qe.getPrimaries(E.colorSpace),et=E.colorSpace===Nn||de===be?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let oe=v(E.image,!1,i.maxTextureSize);oe=vt(E,oe);let Te=r.convert(E.format,E.colorSpace),Ne=r.convert(E.type),Fe=M(E.internalFormat,Te,Ne,E.colorSpace,E.isVideoTexture);xe(Q,E);let Ee,je=E.mipmaps,Ve=E.isVideoTexture!==!0,pt=Re.__version===void 0||te===!0,F=J.dataReady,fe=T(E,oe);if(E.isDepthTexture)Fe=y(E.format===tr,E.type),pt&&(Ve?t.texStorage2D(s.TEXTURE_2D,1,Fe,oe.width,oe.height):t.texImage2D(s.TEXTURE_2D,0,Fe,oe.width,oe.height,0,Te,Ne,null));else if(E.isDataTexture)if(je.length>0){Ve&&pt&&t.texStorage2D(s.TEXTURE_2D,fe,Fe,je[0].width,je[0].height);for(let K=0,ee=je.length;K<ee;K++)Ee=je[K],Ve?F&&t.texSubImage2D(s.TEXTURE_2D,K,0,0,Ee.width,Ee.height,Te,Ne,Ee.data):t.texImage2D(s.TEXTURE_2D,K,Fe,Ee.width,Ee.height,0,Te,Ne,Ee.data);E.generateMipmaps=!1}else Ve?(pt&&t.texStorage2D(s.TEXTURE_2D,fe,Fe,oe.width,oe.height),F&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,oe.width,oe.height,Te,Ne,oe.data)):t.texImage2D(s.TEXTURE_2D,0,Fe,oe.width,oe.height,0,Te,Ne,oe.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Ve&&pt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,fe,Fe,je[0].width,je[0].height,oe.depth);for(let K=0,ee=je.length;K<ee;K++)if(Ee=je[K],E.format!==fn)if(Te!==null)if(Ve){if(F)if(E.layerUpdates.size>0){let ye=Gc(Ee.width,Ee.height,E.format,E.type);for(let pe of E.layerUpdates){let ze=Ee.data.subarray(pe*ye/Ee.data.BYTES_PER_ELEMENT,(pe+1)*ye/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,pe,Ee.width,Ee.height,1,Te,ze)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,Ee.width,Ee.height,oe.depth,Te,Ee.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,K,Fe,Ee.width,Ee.height,oe.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ve?F&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,Ee.width,Ee.height,oe.depth,Te,Ne,Ee.data):t.texImage3D(s.TEXTURE_2D_ARRAY,K,Fe,Ee.width,Ee.height,oe.depth,0,Te,Ne,Ee.data)}else{Ve&&pt&&t.texStorage2D(s.TEXTURE_2D,fe,Fe,je[0].width,je[0].height);for(let K=0,ee=je.length;K<ee;K++)Ee=je[K],E.format!==fn?Te!==null?Ve?F&&t.compressedTexSubImage2D(s.TEXTURE_2D,K,0,0,Ee.width,Ee.height,Te,Ee.data):t.compressedTexImage2D(s.TEXTURE_2D,K,Fe,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ve?F&&t.texSubImage2D(s.TEXTURE_2D,K,0,0,Ee.width,Ee.height,Te,Ne,Ee.data):t.texImage2D(s.TEXTURE_2D,K,Fe,Ee.width,Ee.height,0,Te,Ne,Ee.data)}else if(E.isDataArrayTexture)if(Ve){if(pt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,fe,Fe,oe.width,oe.height,oe.depth),F)if(E.layerUpdates.size>0){let K=Gc(oe.width,oe.height,E.format,E.type);for(let ee of E.layerUpdates){let ye=oe.data.subarray(ee*K/oe.data.BYTES_PER_ELEMENT,(ee+1)*K/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ee,oe.width,oe.height,1,Te,Ne,ye)}E.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,Te,Ne,oe.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Fe,oe.width,oe.height,oe.depth,0,Te,Ne,oe.data);else if(E.isData3DTexture)Ve?(pt&&t.texStorage3D(s.TEXTURE_3D,fe,Fe,oe.width,oe.height,oe.depth),F&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,Te,Ne,oe.data)):t.texImage3D(s.TEXTURE_3D,0,Fe,oe.width,oe.height,oe.depth,0,Te,Ne,oe.data);else if(E.isFramebufferTexture){if(pt)if(Ve)t.texStorage2D(s.TEXTURE_2D,fe,Fe,oe.width,oe.height);else{let K=oe.width,ee=oe.height;for(let ye=0;ye<fe;ye++)t.texImage2D(s.TEXTURE_2D,ye,Fe,K,ee,0,Te,Ne,null),K>>=1,ee>>=1}}else if(je.length>0){if(Ve&&pt){let K=Ce(je[0]);t.texStorage2D(s.TEXTURE_2D,fe,Fe,K.width,K.height)}for(let K=0,ee=je.length;K<ee;K++)Ee=je[K],Ve?F&&t.texSubImage2D(s.TEXTURE_2D,K,0,0,Te,Ne,Ee):t.texImage2D(s.TEXTURE_2D,K,Fe,Te,Ne,Ee);E.generateMipmaps=!1}else if(Ve){if(pt){let K=Ce(oe);t.texStorage2D(s.TEXTURE_2D,fe,Fe,K.width,K.height)}F&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Te,Ne,oe)}else t.texImage2D(s.TEXTURE_2D,0,Fe,Te,Ne,oe);m(E)&&p(Q),Re.__version=J.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function ne(I,E,W){if(E.image.length!==6)return;let Q=Ae(I,E),te=E.source;t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+W);let J=n.get(te);if(te.version!==J.__version||Q===!0){t.activeTexture(s.TEXTURE0+W);let Re=qe.getPrimaries(qe.workingColorSpace),de=E.colorSpace===Nn?null:qe.getPrimaries(E.colorSpace),be=E.colorSpace===Nn||Re===de?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let et=E.isCompressedTexture||E.image[0].isCompressedTexture,oe=E.image[0]&&E.image[0].isDataTexture,Te=[];for(let ee=0;ee<6;ee++)!et&&!oe?Te[ee]=v(E.image[ee],!0,i.maxCubemapSize):Te[ee]=oe?E.image[ee].image:E.image[ee],Te[ee]=vt(E,Te[ee]);let Ne=Te[0],Fe=r.convert(E.format,E.colorSpace),Ee=r.convert(E.type),je=M(E.internalFormat,Fe,Ee,E.colorSpace),Ve=E.isVideoTexture!==!0,pt=J.__version===void 0||Q===!0,F=te.dataReady,fe=T(E,Ne);xe(s.TEXTURE_CUBE_MAP,E);let K;if(et){Ve&&pt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,fe,je,Ne.width,Ne.height);for(let ee=0;ee<6;ee++){K=Te[ee].mipmaps;for(let ye=0;ye<K.length;ye++){let pe=K[ye];E.format!==fn?Fe!==null?Ve?F&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye,0,0,pe.width,pe.height,Fe,pe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye,je,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?F&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye,0,0,pe.width,pe.height,Fe,Ee,pe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye,je,pe.width,pe.height,0,Fe,Ee,pe.data)}}}else{if(K=E.mipmaps,Ve&&pt){K.length>0&&fe++;let ee=Ce(Te[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,fe,je,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(oe){Ve?F&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Te[ee].width,Te[ee].height,Fe,Ee,Te[ee].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,je,Te[ee].width,Te[ee].height,0,Fe,Ee,Te[ee].data);for(let ye=0;ye<K.length;ye++){let ze=K[ye].image[ee].image;Ve?F&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye+1,0,0,ze.width,ze.height,Fe,Ee,ze.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye+1,je,ze.width,ze.height,0,Fe,Ee,ze.data)}}else{Ve?F&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Fe,Ee,Te[ee]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,je,Fe,Ee,Te[ee]);for(let ye=0;ye<K.length;ye++){let pe=K[ye];Ve?F&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye+1,0,0,Fe,Ee,pe.image[ee]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye+1,je,Fe,Ee,pe.image[ee])}}}m(E)&&p(s.TEXTURE_CUBE_MAP),J.__version=te.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function ve(I,E,W,Q,te,J){let Re=r.convert(W.format,W.colorSpace),de=r.convert(W.type),be=M(W.internalFormat,Re,de,W.colorSpace),et=n.get(E),oe=n.get(W);if(oe.__renderTarget=E,!et.__hasExternalTextures){let Te=Math.max(1,E.width>>J),Ne=Math.max(1,E.height>>J);te===s.TEXTURE_3D||te===s.TEXTURE_2D_ARRAY?t.texImage3D(te,J,be,Te,Ne,E.depth,0,Re,de,null):t.texImage2D(te,J,be,Te,Ne,0,Re,de,null)}t.bindFramebuffer(s.FRAMEBUFFER,I),Je(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Q,te,oe.__webglTexture,0,Qe(E)):(te===s.TEXTURE_2D||te>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Q,te,oe.__webglTexture,J),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ae(I,E,W){if(s.bindRenderbuffer(s.RENDERBUFFER,I),E.depthBuffer){let Q=E.depthTexture,te=Q&&Q.isDepthTexture?Q.type:null,J=y(E.stencilBuffer,te),Re=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,de=Qe(E);Je(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,de,J,E.width,E.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,de,J,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,J,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Re,s.RENDERBUFFER,I)}else{let Q=E.textures;for(let te=0;te<Q.length;te++){let J=Q[te],Re=r.convert(J.format,J.colorSpace),de=r.convert(J.type),be=M(J.internalFormat,Re,de,J.colorSpace),et=Qe(E);W&&Je(E)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,et,be,E.width,E.height):Je(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,et,be,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,be,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function L(I,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=n.get(E.depthTexture);Q.__renderTarget=E,(!Q.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),z(E.depthTexture,0);let te=Q.__webglTexture,J=Qe(E);if(E.depthTexture.format===zs)Je(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,te,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,te,0);else if(E.depthTexture.format===tr)Je(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,te,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function Z(I){let E=n.get(I),W=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let Q=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Q){let te=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Q.removeEventListener("dispose",te)};Q.addEventListener("dispose",te),E.__depthDisposeCallback=te}E.__boundDepthTexture=Q}if(I.depthTexture&&!E.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");L(E.__webglFramebuffer,I)}else if(W){E.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[Q]),E.__webglDepthbuffer[Q]===void 0)E.__webglDepthbuffer[Q]=s.createRenderbuffer(),ae(E.__webglDepthbuffer[Q],I,!1);else{let te=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=E.__webglDepthbuffer[Q];s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,te,s.RENDERBUFFER,J)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),ae(E.__webglDepthbuffer,I,!1);else{let Q=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,te=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,te),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,te)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function $(I,E,W){let Q=n.get(I);E!==void 0&&ve(Q.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&Z(I)}function me(I){let E=I.texture,W=n.get(I),Q=n.get(E);I.addEventListener("dispose",S);let te=I.textures,J=I.isWebGLCubeRenderTarget===!0,Re=te.length>1;if(Re||(Q.__webglTexture===void 0&&(Q.__webglTexture=s.createTexture()),Q.__version=E.version,o.memory.textures++),J){W.__webglFramebuffer=[];for(let de=0;de<6;de++)if(E.mipmaps&&E.mipmaps.length>0){W.__webglFramebuffer[de]=[];for(let be=0;be<E.mipmaps.length;be++)W.__webglFramebuffer[de][be]=s.createFramebuffer()}else W.__webglFramebuffer[de]=s.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){W.__webglFramebuffer=[];for(let de=0;de<E.mipmaps.length;de++)W.__webglFramebuffer[de]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(Re)for(let de=0,be=te.length;de<be;de++){let et=n.get(te[de]);et.__webglTexture===void 0&&(et.__webglTexture=s.createTexture(),o.memory.textures++)}if(I.samples>0&&Je(I)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let de=0;de<te.length;de++){let be=te[de];W.__webglColorRenderbuffer[de]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[de]);let et=r.convert(be.format,be.colorSpace),oe=r.convert(be.type),Te=M(be.internalFormat,et,oe,be.colorSpace,I.isXRRenderTarget===!0),Ne=Qe(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ne,Te,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.RENDERBUFFER,W.__webglColorRenderbuffer[de])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),ae(W.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(J){t.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture),xe(s.TEXTURE_CUBE_MAP,E);for(let de=0;de<6;de++)if(E.mipmaps&&E.mipmaps.length>0)for(let be=0;be<E.mipmaps.length;be++)ve(W.__webglFramebuffer[de][be],I,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+de,be);else ve(W.__webglFramebuffer[de],I,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);m(E)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let de=0,be=te.length;de<be;de++){let et=te[de],oe=n.get(et);t.bindTexture(s.TEXTURE_2D,oe.__webglTexture),xe(s.TEXTURE_2D,et),ve(W.__webglFramebuffer,I,et,s.COLOR_ATTACHMENT0+de,s.TEXTURE_2D,0),m(et)&&p(s.TEXTURE_2D)}t.unbindTexture()}else{let de=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(de=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(de,Q.__webglTexture),xe(de,E),E.mipmaps&&E.mipmaps.length>0)for(let be=0;be<E.mipmaps.length;be++)ve(W.__webglFramebuffer[be],I,E,s.COLOR_ATTACHMENT0,de,be);else ve(W.__webglFramebuffer,I,E,s.COLOR_ATTACHMENT0,de,0);m(E)&&p(de),t.unbindTexture()}I.depthBuffer&&Z(I)}function Me(I){let E=I.textures;for(let W=0,Q=E.length;W<Q;W++){let te=E[W];if(m(te)){let J=x(I),Re=n.get(te).__webglTexture;t.bindTexture(J,Re),p(J),t.unbindTexture()}}}let Le=[],B=[];function mn(I){if(I.samples>0){if(Je(I)===!1){let E=I.textures,W=I.width,Q=I.height,te=s.COLOR_BUFFER_BIT,J=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Re=n.get(I),de=E.length>1;if(de)for(let be=0;be<E.length;be++)t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let be=0;be<E.length;be++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(te|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(te|=s.STENCIL_BUFFER_BIT)),de){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Re.__webglColorRenderbuffer[be]);let et=n.get(E[be]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,et,0)}s.blitFramebuffer(0,0,W,Q,0,0,W,Q,te,s.NEAREST),l===!0&&(Le.length=0,B.length=0,Le.push(s.COLOR_ATTACHMENT0+be),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Le.push(J),B.push(J),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,B)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Le))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),de)for(let be=0;be<E.length;be++){t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.RENDERBUFFER,Re.__webglColorRenderbuffer[be]);let et=n.get(E[be]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.TEXTURE_2D,et,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let E=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function Qe(I){return Math.min(i.maxSamples,I.samples)}function Je(I){let E=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ie(I){let E=o.render.frame;h.get(I)!==E&&(h.set(I,E),I.update())}function vt(I,E){let W=I.colorSpace,Q=I.format,te=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==It&&W!==Nn&&(qe.getTransfer(W)===ot?(Q!==fn||te!==Zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),E}function Ce(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=U,this.setTexture2D=z,this.setTexture2DArray=O,this.setTexture3D=j,this.setTextureCube=X,this.rebindTextures=$,this.setupRenderTarget=me,this.updateRenderTargetMipmap=Me,this.updateMultisampleRenderTarget=mn,this.setupDepthRenderbuffer=Z,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=Je}function my(s,e){function t(n,i=Nn){let r,o=qe.getTransfer(i);if(n===Zn)return s.UNSIGNED_BYTE;if(n===Ea)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Sa)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Sc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Tc)return s.BYTE;if(n===Ec)return s.SHORT;if(n===Qs)return s.UNSIGNED_SHORT;if(n===Ta)return s.INT;if(n===Ni)return s.UNSIGNED_INT;if(n===Kt)return s.FLOAT;if(n===zt)return s.HALF_FLOAT;if(n===wc)return s.ALPHA;if(n===Ac)return s.RGB;if(n===fn)return s.RGBA;if(n===Rc)return s.LUMINANCE;if(n===Cc)return s.LUMINANCE_ALPHA;if(n===zs)return s.DEPTH_COMPONENT;if(n===tr)return s.DEPTH_STENCIL;if(n===wa)return s.RED;if(n===Aa)return s.RED_INTEGER;if(n===Ic)return s.RG;if(n===Ra)return s.RG_INTEGER;if(n===Ca)return s.RGBA_INTEGER;if(n===Kr||n===Jr||n===jr||n===Qr)if(o===ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ia||n===Pa||n===La||n===Ba)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ia)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===La)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ba)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Da||n===Na||n===Ua)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Da||n===Na)return o===ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ua)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Fa||n===Oa||n===Ha||n===ka||n===za||n===Va||n===Ga||n===Wa||n===Xa||n===qa||n===Ya||n===Za||n===$a||n===Ka)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Oa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ha)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ka)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===za)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Va)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ga)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ya)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Za)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$a)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ka)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===eo||n===Ja||n===ja)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===eo)return o===ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ja)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ja)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pc||n===Qa||n===el||n===tl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===eo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Qa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===el)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===tl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===er?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var gy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vy=`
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

}`,nh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new Et,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new rt({vertexShader:gy,fragmentShader:vy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ge(new kt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ih=class extends ci{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,v=new nh,m=t.getContextAttributes(),p=null,x=null,M=[],y=[],T=new ce,A=null,S=new Rt;S.viewport=new it;let C=new Rt;C.viewport=new it;let b=[S,C],_=new oa,P=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let ne=M[G];return ne===void 0&&(ne=new Xs,M[G]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(G){let ne=M[G];return ne===void 0&&(ne=new Xs,M[G]=ne),ne.getGripSpace()},this.getHand=function(G){let ne=M[G];return ne===void 0&&(ne=new Xs,M[G]=ne),ne.getHandSpace()};function N(G){let ne=y.indexOf(G.inputSource);if(ne===-1)return;let ve=M[ne];ve!==void 0&&(ve.update(G.inputSource,G.frame,c||o),ve.dispatchEvent({type:G.type,data:G.inputSource}))}function D(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",D),i.removeEventListener("inputsourceschange",z);for(let G=0;G<M.length;G++){let ne=y[G];ne!==null&&(y[G]=null,M[G].disconnect(ne))}P=null,U=null,v.reset(),e.setRenderTarget(p),f=null,d=null,u=null,i=null,x=null,Ae.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(G){if(i=G,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",D),i.addEventListener("inputsourceschange",z),m.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(T),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,ae=null,L=null;m.depth&&(L=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=m.stencil?tr:zs,ae=m.stencil?er:Ni);let Z={colorFormat:t.RGBA8,depthFormat:L,scaleFactor:r};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(Z),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Yt(d.textureWidth,d.textureHeight,{format:fn,type:Zn,depthTexture:new Ur(d.textureWidth,d.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ve={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,ve),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Yt(f.framebufferWidth,f.framebufferHeight,{format:fn,type:Zn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Ae.setContext(i),Ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function z(G){for(let ne=0;ne<G.removed.length;ne++){let ve=G.removed[ne],ae=y.indexOf(ve);ae>=0&&(y[ae]=null,M[ae].disconnect(ve))}for(let ne=0;ne<G.added.length;ne++){let ve=G.added[ne],ae=y.indexOf(ve);if(ae===-1){for(let Z=0;Z<M.length;Z++)if(Z>=y.length){y.push(ve),ae=Z;break}else if(y[Z]===null){y[Z]=ve,ae=Z;break}if(ae===-1)break}let L=M[ae];L&&L.connect(ve)}}let O=new R,j=new R;function X(G,ne,ve){O.setFromMatrixPosition(ne.matrixWorld),j.setFromMatrixPosition(ve.matrixWorld);let ae=O.distanceTo(j),L=ne.projectionMatrix.elements,Z=ve.projectionMatrix.elements,$=L[14]/(L[10]-1),me=L[14]/(L[10]+1),Me=(L[9]+1)/L[5],Le=(L[9]-1)/L[5],B=(L[8]-1)/L[0],mn=(Z[8]+1)/Z[0],Qe=$*B,Je=$*mn,Ie=ae/(-B+mn),vt=Ie*-B;if(ne.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(vt),G.translateZ(Ie),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),L[10]===-1)G.projectionMatrix.copy(ne.projectionMatrix),G.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{let Ce=$+Ie,I=me+Ie,E=Qe-vt,W=Je+(ae-vt),Q=Me*me/I*Ce,te=Le*me/I*Ce;G.projectionMatrix.makePerspective(E,W,Q,te,Ce,I),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function V(G,ne){ne===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(ne.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(i===null)return;let ne=G.near,ve=G.far;v.texture!==null&&(v.depthNear>0&&(ne=v.depthNear),v.depthFar>0&&(ve=v.depthFar)),_.near=C.near=S.near=ne,_.far=C.far=S.far=ve,(P!==_.near||U!==_.far)&&(i.updateRenderState({depthNear:_.near,depthFar:_.far}),P=_.near,U=_.far),S.layers.mask=G.layers.mask|2,C.layers.mask=G.layers.mask|4,_.layers.mask=S.layers.mask|C.layers.mask;let ae=G.parent,L=_.cameras;V(_,ae);for(let Z=0;Z<L.length;Z++)V(L[Z],ae);L.length===2?X(_,S,C):_.projectionMatrix.copy(S.projectionMatrix),re(G,_,ae)};function re(G,ne,ve){ve===null?G.matrix.copy(ne.matrixWorld):(G.matrix.copy(ve.matrixWorld),G.matrix.invert(),G.matrix.multiply(ne.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(ne.projectionMatrix),G.projectionMatrixInverse.copy(ne.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=es*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(G){l=G,d!==null&&(d.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let le=null;function xe(G,ne){if(h=ne.getViewerPose(c||o),g=ne,h!==null){let ve=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let ae=!1;ve.length!==_.cameras.length&&(_.cameras.length=0,ae=!0);for(let $=0;$<ve.length;$++){let me=ve[$],Me=null;if(f!==null)Me=f.getViewport(me);else{let B=u.getViewSubImage(d,me);Me=B.viewport,$===0&&(e.setRenderTargetTextures(x,B.colorTexture,B.depthStencilTexture),e.setRenderTarget(x))}let Le=b[$];Le===void 0&&(Le=new Rt,Le.layers.enable($),Le.viewport=new it,b[$]=Le),Le.matrix.fromArray(me.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(me.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(Me.x,Me.y,Me.width,Me.height),$===0&&(_.matrix.copy(Le.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),ae===!0&&_.cameras.push(Le)}let L=i.enabledFeatures;if(L&&L.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&u){let $=u.getDepthInformation(ve[0]);$&&$.isValid&&$.texture&&v.init(e,$,i.renderState)}}for(let ve=0;ve<M.length;ve++){let ae=y[ve],L=M[ve];ae!==null&&L!==void 0&&L.update(ae,ne,c||o)}le&&le(G,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),g=null}let Ae=new Kd;Ae.setAnimationLoop(xe),this.setAnimationLoop=function(G){le=G},this.dispose=function(){}}},ms=new Pt,yy=new De;function xy(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Hc(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,x,M,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,x,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ft&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ft&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=e.get(p),M=x.envMap,y=x.envMapRotation;M&&(m.envMap.value=M,ms.copy(y),ms.x*=-1,ms.y*=-1,ms.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ms.y*=-1,ms.z*=-1),m.envMapRotation.value.setFromMatrix4(yy.makeRotationFromEuler(ms)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ft&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function _y(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,M){let y=M.program;n.uniformBlockBinding(x,y)}function c(x,M){let y=i[x.id];y===void 0&&(g(x),y=h(x),i[x.id]=y,x.addEventListener("dispose",m));let T=M.program;n.updateUBOMapping(x,T);let A=e.render.frame;r[x.id]!==A&&(d(x),r[x.id]=A)}function h(x){let M=u();x.__bindingPointIndex=M;let y=s.createBuffer(),T=x.__size,A=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,T,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,y),y}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let M=i[x.id],y=x.uniforms,T=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let A=0,S=y.length;A<S;A++){let C=Array.isArray(y[A])?y[A]:[y[A]];for(let b=0,_=C.length;b<_;b++){let P=C[b];if(f(P,A,b,T)===!0){let U=P.__offset,N=Array.isArray(P.value)?P.value:[P.value],D=0;for(let z=0;z<N.length;z++){let O=N[z],j=v(O);typeof O=="number"||typeof O=="boolean"?(P.__data[0]=O,s.bufferSubData(s.UNIFORM_BUFFER,U+D,P.__data)):O.isMatrix3?(P.__data[0]=O.elements[0],P.__data[1]=O.elements[1],P.__data[2]=O.elements[2],P.__data[3]=0,P.__data[4]=O.elements[3],P.__data[5]=O.elements[4],P.__data[6]=O.elements[5],P.__data[7]=0,P.__data[8]=O.elements[6],P.__data[9]=O.elements[7],P.__data[10]=O.elements[8],P.__data[11]=0):(O.toArray(P.__data,D),D+=j.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,U,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(x,M,y,T){let A=x.value,S=M+"_"+y;if(T[S]===void 0)return typeof A=="number"||typeof A=="boolean"?T[S]=A:T[S]=A.clone(),!0;{let C=T[S];if(typeof A=="number"||typeof A=="boolean"){if(C!==A)return T[S]=A,!0}else if(C.equals(A)===!1)return C.copy(A),!0}return!1}function g(x){let M=x.uniforms,y=0,T=16;for(let S=0,C=M.length;S<C;S++){let b=Array.isArray(M[S])?M[S]:[M[S]];for(let _=0,P=b.length;_<P;_++){let U=b[_],N=Array.isArray(U.value)?U.value:[U.value];for(let D=0,z=N.length;D<z;D++){let O=N[D],j=v(O),X=y%T,V=X%j.boundary,re=X+V;y+=V,re!==0&&T-re<j.storage&&(y+=T-re),U.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=y,y+=j.storage}}}let A=y%T;return A>0&&(y+=T-A),x.__size=y,x.__cache={},this}function v(x){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),M}function m(x){let M=x.target;M.removeEventListener("dispose",m);let y=o.indexOf(M.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function p(){for(let x in i)s.deleteBuffer(i[x]);o=[],i={},r={}}return{bind:l,update:c,dispose:p}}var rl=class{constructor(e={}){let{canvas:t=xd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,x=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,T=!1;this._outputColorSpace=Ke;let A=0,S=0,C=null,b=-1,_=null,P=new it,U=new it,N=null,D=new ie(0),z=0,O=t.width,j=t.height,X=1,V=null,re=null,le=new it(0,0,O,j),xe=new it(0,0,O,j),Ae=!1,G=new Zs,ne=!1,ve=!1,ae=new De,L=new De,Z=new R,$=new it,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function Le(){return C===null?X:1}let B=n;function mn(w,H){return t.getContext(w,H)}try{let w={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"175"}`),t.addEventListener("webglcontextlost",ee,!1),t.addEventListener("webglcontextrestored",ye,!1),t.addEventListener("webglcontextcreationerror",pe,!1),B===null){let H="webgl2";if(B=mn(H,w),B===null)throw mn(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Qe,Je,Ie,vt,Ce,I,E,W,Q,te,J,Re,de,be,et,oe,Te,Ne,Fe,Ee,je,Ve,pt,F;function fe(){Qe=new O0(B),Qe.init(),Ve=new my(B,Qe),Je=new P0(B,Qe,e,Ve),Ie=new fy(B,Qe),Je.reverseDepthBuffer&&d&&Ie.buffers.depth.setReversed(!0),vt=new z0(B),Ce=new ey,I=new py(B,Qe,Ie,Ce,Je,Ve,vt),E=new B0(y),W=new F0(y),Q=new Yp(B),pt=new C0(B,Q),te=new H0(B,Q,vt,pt),J=new G0(B,te,Q,vt),Fe=new V0(B,Je,I),oe=new L0(Ce),Re=new Qv(y,E,W,Qe,Je,pt,oe),de=new xy(y,Ce),be=new ny,et=new ly(Qe),Ne=new R0(y,E,W,Ie,J,f,l),Te=new uy(y,J,Je),F=new _y(B,vt,Je,Ie),Ee=new I0(B,Qe,vt),je=new k0(B,Qe,vt),vt.programs=Re.programs,y.capabilities=Je,y.extensions=Qe,y.properties=Ce,y.renderLists=be,y.shadowMap=Te,y.state=Ie,y.info=vt}fe();let K=new ih(y,B);this.xr=K,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let w=Qe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Qe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(w){w!==void 0&&(X=w,this.setSize(O,j,!1))},this.getSize=function(w){return w.set(O,j)},this.setSize=function(w,H,q=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=w,j=H,t.width=Math.floor(w*X),t.height=Math.floor(H*X),q===!0&&(t.style.width=w+"px",t.style.height=H+"px"),this.setViewport(0,0,w,H)},this.getDrawingBufferSize=function(w){return w.set(O*X,j*X).floor()},this.setDrawingBufferSize=function(w,H,q){O=w,j=H,X=q,t.width=Math.floor(w*q),t.height=Math.floor(H*q),this.setViewport(0,0,w,H)},this.getCurrentViewport=function(w){return w.copy(P)},this.getViewport=function(w){return w.copy(le)},this.setViewport=function(w,H,q,Y){w.isVector4?le.set(w.x,w.y,w.z,w.w):le.set(w,H,q,Y),Ie.viewport(P.copy(le).multiplyScalar(X).round())},this.getScissor=function(w){return w.copy(xe)},this.setScissor=function(w,H,q,Y){w.isVector4?xe.set(w.x,w.y,w.z,w.w):xe.set(w,H,q,Y),Ie.scissor(U.copy(xe).multiplyScalar(X).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(w){Ie.setScissorTest(Ae=w)},this.setOpaqueSort=function(w){V=w},this.setTransparentSort=function(w){re=w},this.getClearColor=function(w){return w.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(w=!0,H=!0,q=!0){let Y=0;if(w){let k=!1;if(C!==null){let se=C.texture.format;k=se===Ca||se===Ra||se===Aa}if(k){let se=C.texture.type,ue=se===Zn||se===Ni||se===Qs||se===er||se===Ea||se===Sa,_e=Ne.getClearColor(),Se=Ne.getClearAlpha(),Oe=_e.r,Ue=_e.g,Pe=_e.b;ue?(g[0]=Oe,g[1]=Ue,g[2]=Pe,g[3]=Se,B.clearBufferuiv(B.COLOR,0,g)):(v[0]=Oe,v[1]=Ue,v[2]=Pe,v[3]=Se,B.clearBufferiv(B.COLOR,0,v))}else Y|=B.COLOR_BUFFER_BIT}H&&(Y|=B.DEPTH_BUFFER_BIT),q&&(Y|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ee,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),Ne.dispose(),be.dispose(),et.dispose(),Ce.dispose(),E.dispose(),W.dispose(),J.dispose(),pt.dispose(),F.dispose(),Re.dispose(),K.dispose(),K.removeEventListener("sessionstart",Wh),K.removeEventListener("sessionend",Xh),Gi.stop()};function ee(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function ye(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let w=vt.autoReset,H=Te.enabled,q=Te.autoUpdate,Y=Te.needsUpdate,k=Te.type;fe(),vt.autoReset=w,Te.enabled=H,Te.autoUpdate=q,Te.needsUpdate=Y,Te.type=k}function pe(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ze(w){let H=w.target;H.removeEventListener("dispose",ze),Mt(H)}function Mt(w){Wt(w),Ce.remove(w)}function Wt(w){let H=Ce.get(w).programs;H!==void 0&&(H.forEach(function(q){Re.releaseProgram(q)}),w.isShaderMaterial&&Re.releaseShaderCache(w))}this.renderBufferDirect=function(w,H,q,Y,k,se){H===null&&(H=me);let ue=k.isMesh&&k.matrixWorld.determinant()<0,_e=Hf(w,H,q,Y,k);Ie.setMaterial(Y,ue);let Se=q.index,Oe=1;if(Y.wireframe===!0){if(Se=te.getWireframeAttribute(q),Se===void 0)return;Oe=2}let Ue=q.drawRange,Pe=q.attributes.position,tt=Ue.start*Oe,lt=(Ue.start+Ue.count)*Oe;se!==null&&(tt=Math.max(tt,se.start*Oe),lt=Math.min(lt,(se.start+se.count)*Oe)),Se!==null?(tt=Math.max(tt,0),lt=Math.min(lt,Se.count)):Pe!=null&&(tt=Math.max(tt,0),lt=Math.min(lt,Pe.count));let wt=lt-tt;if(wt<0||wt===1/0)return;pt.setup(k,Y,_e,q,Se);let bt,nt=Ee;if(Se!==null&&(bt=Q.get(Se),nt=je,nt.setIndex(bt)),k.isMesh)Y.wireframe===!0?(Ie.setLineWidth(Y.wireframeLinewidth*Le()),nt.setMode(B.LINES)):nt.setMode(B.TRIANGLES);else if(k.isLine){let Be=Y.linewidth;Be===void 0&&(Be=1),Ie.setLineWidth(Be*Le()),k.isLineSegments?nt.setMode(B.LINES):k.isLineLoop?nt.setMode(B.LINE_LOOP):nt.setMode(B.LINE_STRIP)}else k.isPoints?nt.setMode(B.POINTS):k.isSprite&&nt.setMode(B.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)no("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),nt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Qe.get("WEBGL_multi_draw"))nt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Be=k._multiDrawStarts,Ot=k._multiDrawCounts,ct=k._multiDrawCount,Tn=Se?Q.get(Se).bytesPerElement:1,Ms=Ce.get(Y).currentProgram.getUniforms();for(let hn=0;hn<ct;hn++)Ms.setValue(B,"_gl_DrawID",hn),nt.render(Be[hn]/Tn,Ot[hn])}else if(k.isInstancedMesh)nt.renderInstances(tt,wt,k.count);else if(q.isInstancedBufferGeometry){let Be=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ot=Math.min(q.instanceCount,Be);nt.renderInstances(tt,wt,Ot)}else nt.render(tt,wt)};function ht(w,H,q){w.transparent===!0&&w.side===yt&&w.forceSinglePass===!1?(w.side=Ft,w.needsUpdate=!0,ho(w,H,q),w.side=Cn,w.needsUpdate=!0,ho(w,H,q),w.side=yt):ho(w,H,q)}this.compile=function(w,H,q=null){q===null&&(q=w),p=et.get(q),p.init(H),M.push(p),q.traverseVisible(function(k){k.isLight&&k.layers.test(H.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),w!==q&&w.traverseVisible(function(k){k.isLight&&k.layers.test(H.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();let Y=new Set;return w.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let se=k.material;if(se)if(Array.isArray(se))for(let ue=0;ue<se.length;ue++){let _e=se[ue];ht(_e,q,k),Y.add(_e)}else ht(se,q,k),Y.add(se)}),p=M.pop(),Y},this.compileAsync=function(w,H,q=null){let Y=this.compile(w,H,q);return new Promise(k=>{function se(){if(Y.forEach(function(ue){Ce.get(ue).currentProgram.isReady()&&Y.delete(ue)}),Y.size===0){k(w);return}setTimeout(se,10)}Qe.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let bn=null;function jn(w){bn&&bn(w)}function Wh(){Gi.stop()}function Xh(){Gi.start()}let Gi=new Kd;Gi.setAnimationLoop(jn),typeof self<"u"&&Gi.setContext(self),this.setAnimationLoop=function(w){bn=w,K.setAnimationLoop(w),w===null?Gi.stop():Gi.start()},K.addEventListener("sessionstart",Wh),K.addEventListener("sessionend",Xh),this.render=function(w,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(H),H=K.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,H,C),p=et.get(w,M.length),p.init(H),M.push(p),L.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),G.setFromProjectionMatrix(L),ve=this.localClippingEnabled,ne=oe.init(this.clippingPlanes,ve),m=be.get(w,x.length),m.init(),x.push(m),K.enabled===!0&&K.isPresenting===!0){let se=y.xr.getDepthSensingMesh();se!==null&&Cl(se,H,-1/0,y.sortObjects)}Cl(w,H,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(V,re),Me=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Me&&Ne.addToRenderList(m,w),this.info.render.frame++,ne===!0&&oe.beginShadows();let q=p.state.shadowsArray;Te.render(q,w,H),ne===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=m.opaque,k=m.transmissive;if(p.setupLights(),H.isArrayCamera){let se=H.cameras;if(k.length>0)for(let ue=0,_e=se.length;ue<_e;ue++){let Se=se[ue];Yh(Y,k,w,Se)}Me&&Ne.render(w);for(let ue=0,_e=se.length;ue<_e;ue++){let Se=se[ue];qh(m,w,Se,Se.viewport)}}else k.length>0&&Yh(Y,k,w,H),Me&&Ne.render(w),qh(m,w,H);C!==null&&S===0&&(I.updateMultisampleRenderTarget(C),I.updateRenderTargetMipmap(C)),w.isScene===!0&&w.onAfterRender(y,w,H),pt.resetDefaultState(),b=-1,_=null,M.pop(),M.length>0?(p=M[M.length-1],ne===!0&&oe.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function Cl(w,H,q,Y){if(w.visible===!1)return;if(w.layers.test(H.layers)){if(w.isGroup)q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(H);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||G.intersectsSprite(w)){Y&&$.setFromMatrixPosition(w.matrixWorld).applyMatrix4(L);let ue=J.update(w),_e=w.material;_e.visible&&m.push(w,ue,_e,q,$.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||G.intersectsObject(w))){let ue=J.update(w),_e=w.material;if(Y&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),$.copy(w.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),$.copy(ue.boundingSphere.center)),$.applyMatrix4(w.matrixWorld).applyMatrix4(L)),Array.isArray(_e)){let Se=ue.groups;for(let Oe=0,Ue=Se.length;Oe<Ue;Oe++){let Pe=Se[Oe],tt=_e[Pe.materialIndex];tt&&tt.visible&&m.push(w,ue,tt,q,$.z,Pe)}}else _e.visible&&m.push(w,ue,_e,q,$.z,null)}}let se=w.children;for(let ue=0,_e=se.length;ue<_e;ue++)Cl(se[ue],H,q,Y)}function qh(w,H,q,Y){let k=w.opaque,se=w.transmissive,ue=w.transparent;p.setupLightsView(q),ne===!0&&oe.setGlobalState(y.clippingPlanes,q),Y&&Ie.viewport(P.copy(Y)),k.length>0&&co(k,H,q),se.length>0&&co(se,H,q),ue.length>0&&co(ue,H,q),Ie.buffers.depth.setTest(!0),Ie.buffers.depth.setMask(!0),Ie.buffers.color.setMask(!0),Ie.setPolygonOffset(!1)}function Yh(w,H,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new Yt(1,1,{generateMipmaps:!0,type:Qe.has("EXT_color_buffer_half_float")||Qe.has("EXT_color_buffer_float")?zt:Zn,minFilter:xn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qe.workingColorSpace}));let se=p.state.transmissionRenderTarget[Y.id],ue=Y.viewport||P;se.setSize(ue.z*y.transmissionResolutionScale,ue.w*y.transmissionResolutionScale);let _e=y.getRenderTarget();y.setRenderTarget(se),y.getClearColor(D),z=y.getClearAlpha(),z<1&&y.setClearColor(16777215,.5),y.clear(),Me&&Ne.render(q);let Se=y.toneMapping;y.toneMapping=vi;let Oe=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),ne===!0&&oe.setGlobalState(y.clippingPlanes,Y),co(w,q,Y),I.updateMultisampleRenderTarget(se),I.updateRenderTargetMipmap(se),Qe.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let Pe=0,tt=H.length;Pe<tt;Pe++){let lt=H[Pe],wt=lt.object,bt=lt.geometry,nt=lt.material,Be=lt.group;if(nt.side===yt&&wt.layers.test(Y.layers)){let Ot=nt.side;nt.side=Ft,nt.needsUpdate=!0,Zh(wt,q,Y,bt,nt,Be),nt.side=Ot,nt.needsUpdate=!0,Ue=!0}}Ue===!0&&(I.updateMultisampleRenderTarget(se),I.updateRenderTargetMipmap(se))}y.setRenderTarget(_e),y.setClearColor(D,z),Oe!==void 0&&(Y.viewport=Oe),y.toneMapping=Se}function co(w,H,q){let Y=H.isScene===!0?H.overrideMaterial:null;for(let k=0,se=w.length;k<se;k++){let ue=w[k],_e=ue.object,Se=ue.geometry,Oe=ue.group,Ue=ue.material;Ue.allowOverride===!0&&Y!==null&&(Ue=Y),_e.layers.test(q.layers)&&Zh(_e,H,q,Se,Ue,Oe)}}function Zh(w,H,q,Y,k,se){w.onBeforeRender(y,H,q,Y,k,se),w.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),k.onBeforeRender(y,H,q,Y,w,se),k.transparent===!0&&k.side===yt&&k.forceSinglePass===!1?(k.side=Ft,k.needsUpdate=!0,y.renderBufferDirect(q,H,Y,k,w,se),k.side=Cn,k.needsUpdate=!0,y.renderBufferDirect(q,H,Y,k,w,se),k.side=yt):y.renderBufferDirect(q,H,Y,k,w,se),w.onAfterRender(y,H,q,Y,k,se)}function ho(w,H,q){H.isScene!==!0&&(H=me);let Y=Ce.get(w),k=p.state.lights,se=p.state.shadowsArray,ue=k.state.version,_e=Re.getParameters(w,k.state,se,H,q),Se=Re.getProgramCacheKey(_e),Oe=Y.programs;Y.environment=w.isMeshStandardMaterial?H.environment:null,Y.fog=H.fog,Y.envMap=(w.isMeshStandardMaterial?W:E).get(w.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&w.envMap===null?H.environmentRotation:w.envMapRotation,Oe===void 0&&(w.addEventListener("dispose",ze),Oe=new Map,Y.programs=Oe);let Ue=Oe.get(Se);if(Ue!==void 0){if(Y.currentProgram===Ue&&Y.lightsStateVersion===ue)return Kh(w,_e),Ue}else _e.uniforms=Re.getUniforms(w),w.onBeforeCompile(_e,y),Ue=Re.acquireProgram(_e,Se),Oe.set(Se,Ue),Y.uniforms=_e.uniforms;let Pe=Y.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Pe.clippingPlanes=oe.uniform),Kh(w,_e),Y.needsLights=zf(w),Y.lightsStateVersion=ue,Y.needsLights&&(Pe.ambientLightColor.value=k.state.ambient,Pe.lightProbe.value=k.state.probe,Pe.directionalLights.value=k.state.directional,Pe.directionalLightShadows.value=k.state.directionalShadow,Pe.spotLights.value=k.state.spot,Pe.spotLightShadows.value=k.state.spotShadow,Pe.rectAreaLights.value=k.state.rectArea,Pe.ltc_1.value=k.state.rectAreaLTC1,Pe.ltc_2.value=k.state.rectAreaLTC2,Pe.pointLights.value=k.state.point,Pe.pointLightShadows.value=k.state.pointShadow,Pe.hemisphereLights.value=k.state.hemi,Pe.directionalShadowMap.value=k.state.directionalShadowMap,Pe.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Pe.spotShadowMap.value=k.state.spotShadowMap,Pe.spotLightMatrix.value=k.state.spotLightMatrix,Pe.spotLightMap.value=k.state.spotLightMap,Pe.pointShadowMap.value=k.state.pointShadowMap,Pe.pointShadowMatrix.value=k.state.pointShadowMatrix),Y.currentProgram=Ue,Y.uniformsList=null,Ue}function $h(w){if(w.uniformsList===null){let H=w.currentProgram.getUniforms();w.uniformsList=rr.seqWithValue(H.seq,w.uniforms)}return w.uniformsList}function Kh(w,H){let q=Ce.get(w);q.outputColorSpace=H.outputColorSpace,q.batching=H.batching,q.batchingColor=H.batchingColor,q.instancing=H.instancing,q.instancingColor=H.instancingColor,q.instancingMorph=H.instancingMorph,q.skinning=H.skinning,q.morphTargets=H.morphTargets,q.morphNormals=H.morphNormals,q.morphColors=H.morphColors,q.morphTargetsCount=H.morphTargetsCount,q.numClippingPlanes=H.numClippingPlanes,q.numIntersection=H.numClipIntersection,q.vertexAlphas=H.vertexAlphas,q.vertexTangents=H.vertexTangents,q.toneMapping=H.toneMapping}function Hf(w,H,q,Y,k){H.isScene!==!0&&(H=me),I.resetTextureUnits();let se=H.fog,ue=Y.isMeshStandardMaterial?H.environment:null,_e=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:It,Se=(Y.isMeshStandardMaterial?W:E).get(Y.envMap||ue),Oe=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Ue=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Pe=!!q.morphAttributes.position,tt=!!q.morphAttributes.normal,lt=!!q.morphAttributes.color,wt=vi;Y.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(wt=y.toneMapping);let bt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,nt=bt!==void 0?bt.length:0,Be=Ce.get(Y),Ot=p.state.lights;if(ne===!0&&(ve===!0||w!==_)){let jt=w===_&&Y.id===b;oe.setState(Y,w,jt)}let ct=!1;Y.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==Ot.state.version||Be.outputColorSpace!==_e||k.isBatchedMesh&&Be.batching===!1||!k.isBatchedMesh&&Be.batching===!0||k.isBatchedMesh&&Be.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Be.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Be.instancing===!1||!k.isInstancedMesh&&Be.instancing===!0||k.isSkinnedMesh&&Be.skinning===!1||!k.isSkinnedMesh&&Be.skinning===!0||k.isInstancedMesh&&Be.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Be.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Be.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Be.instancingMorph===!1&&k.morphTexture!==null||Be.envMap!==Se||Y.fog===!0&&Be.fog!==se||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==oe.numPlanes||Be.numIntersection!==oe.numIntersection)||Be.vertexAlphas!==Oe||Be.vertexTangents!==Ue||Be.morphTargets!==Pe||Be.morphNormals!==tt||Be.morphColors!==lt||Be.toneMapping!==wt||Be.morphTargetsCount!==nt)&&(ct=!0):(ct=!0,Be.__version=Y.version);let Tn=Be.currentProgram;ct===!0&&(Tn=ho(Y,H,k));let Ms=!1,hn=!1,fr=!1,_t=Tn.getUniforms(),gn=Be.uniforms;if(Ie.useProgram(Tn.program)&&(Ms=!0,hn=!0,fr=!0),Y.id!==b&&(b=Y.id,hn=!0),Ms||_!==w){Ie.buffers.depth.getReversed()?(ae.copy(w.projectionMatrix),Md(ae),bd(ae),_t.setValue(B,"projectionMatrix",ae)):_t.setValue(B,"projectionMatrix",w.projectionMatrix),_t.setValue(B,"viewMatrix",w.matrixWorldInverse);let rn=_t.map.cameraPosition;rn!==void 0&&rn.setValue(B,Z.setFromMatrixPosition(w.matrixWorld)),Je.logarithmicDepthBuffer&&_t.setValue(B,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&_t.setValue(B,"isOrthographic",w.isOrthographicCamera===!0),_!==w&&(_=w,hn=!0,fr=!0)}if(k.isSkinnedMesh){_t.setOptional(B,k,"bindMatrix"),_t.setOptional(B,k,"bindMatrixInverse");let jt=k.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),_t.setValue(B,"boneTexture",jt.boneTexture,I))}k.isBatchedMesh&&(_t.setOptional(B,k,"batchingTexture"),_t.setValue(B,"batchingTexture",k._matricesTexture,I),_t.setOptional(B,k,"batchingIdTexture"),_t.setValue(B,"batchingIdTexture",k._indirectTexture,I),_t.setOptional(B,k,"batchingColorTexture"),k._colorsTexture!==null&&_t.setValue(B,"batchingColorTexture",k._colorsTexture,I));let vn=q.morphAttributes;if((vn.position!==void 0||vn.normal!==void 0||vn.color!==void 0)&&Fe.update(k,q,Tn),(hn||Be.receiveShadow!==k.receiveShadow)&&(Be.receiveShadow=k.receiveShadow,_t.setValue(B,"receiveShadow",k.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(gn.envMap.value=Se,gn.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&H.environment!==null&&(gn.envMapIntensity.value=H.environmentIntensity),hn&&(_t.setValue(B,"toneMappingExposure",y.toneMappingExposure),Be.needsLights&&kf(gn,fr),se&&Y.fog===!0&&de.refreshFogUniforms(gn,se),de.refreshMaterialUniforms(gn,Y,X,j,p.state.transmissionRenderTarget[w.id]),rr.upload(B,$h(Be),gn,I)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(rr.upload(B,$h(Be),gn,I),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&_t.setValue(B,"center",k.center),_t.setValue(B,"modelViewMatrix",k.modelViewMatrix),_t.setValue(B,"normalMatrix",k.normalMatrix),_t.setValue(B,"modelMatrix",k.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let jt=Y.uniformsGroups;for(let rn=0,Il=jt.length;rn<Il;rn++){let Wi=jt[rn];F.update(Wi,Tn),F.bind(Wi,Tn)}}return Tn}function kf(w,H){w.ambientLightColor.needsUpdate=H,w.lightProbe.needsUpdate=H,w.directionalLights.needsUpdate=H,w.directionalLightShadows.needsUpdate=H,w.pointLights.needsUpdate=H,w.pointLightShadows.needsUpdate=H,w.spotLights.needsUpdate=H,w.spotLightShadows.needsUpdate=H,w.rectAreaLights.needsUpdate=H,w.hemisphereLights.needsUpdate=H}function zf(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(w,H,q){let Y=Ce.get(w);Y.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Ce.get(w.texture).__webglTexture=H,Ce.get(w.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,H){let q=Ce.get(w);q.__webglFramebuffer=H,q.__useDefaultFramebuffer=H===void 0};let Vf=B.createFramebuffer();this.setRenderTarget=function(w,H=0,q=0){C=w,A=H,S=q;let Y=!0,k=null,se=!1,ue=!1;if(w){let Se=Ce.get(w);if(Se.__useDefaultFramebuffer!==void 0)Ie.bindFramebuffer(B.FRAMEBUFFER,null),Y=!1;else if(Se.__webglFramebuffer===void 0)I.setupRenderTarget(w);else if(Se.__hasExternalTextures)I.rebindTextures(w,Ce.get(w.texture).__webglTexture,Ce.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Pe=w.depthTexture;if(Se.__boundDepthTexture!==Pe){if(Pe!==null&&Ce.has(Pe)&&(w.width!==Pe.image.width||w.height!==Pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(w)}}let Oe=w.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(ue=!0);let Ue=Ce.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ue[H])?k=Ue[H][q]:k=Ue[H],se=!0):w.samples>0&&I.useMultisampledRTT(w)===!1?k=Ce.get(w).__webglMultisampledFramebuffer:Array.isArray(Ue)?k=Ue[q]:k=Ue,P.copy(w.viewport),U.copy(w.scissor),N=w.scissorTest}else P.copy(le).multiplyScalar(X).floor(),U.copy(xe).multiplyScalar(X).floor(),N=Ae;if(q!==0&&(k=Vf),Ie.bindFramebuffer(B.FRAMEBUFFER,k)&&Y&&Ie.drawBuffers(w,k),Ie.viewport(P),Ie.scissor(U),Ie.setScissorTest(N),se){let Se=Ce.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+H,Se.__webglTexture,q)}else if(ue){let Se=Ce.get(w.texture),Oe=H;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Se.__webglTexture,q,Oe)}else if(w!==null&&q!==0){let Se=Ce.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Se.__webglTexture,q)}b=-1},this.readRenderTargetPixels=function(w,H,q,Y,k,se,ue){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Ce.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ue!==void 0&&(_e=_e[ue]),_e){Ie.bindFramebuffer(B.FRAMEBUFFER,_e);try{let Se=w.texture,Oe=Se.format,Ue=Se.type;if(!Je.textureFormatReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Je.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=w.width-Y&&q>=0&&q<=w.height-k&&B.readPixels(H,q,Y,k,Ve.convert(Oe),Ve.convert(Ue),se)}finally{let Se=C!==null?Ce.get(C).__webglFramebuffer:null;Ie.bindFramebuffer(B.FRAMEBUFFER,Se)}}},this.readRenderTargetPixelsAsync=async function(w,H,q,Y,k,se,ue){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Ce.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ue!==void 0&&(_e=_e[ue]),_e)if(H>=0&&H<=w.width-Y&&q>=0&&q<=w.height-k){Ie.bindFramebuffer(B.FRAMEBUFFER,_e);let Se=w.texture,Oe=Se.format,Ue=Se.type;if(!Je.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Je.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Pe=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Pe),B.bufferData(B.PIXEL_PACK_BUFFER,se.byteLength,B.STREAM_READ),B.readPixels(H,q,Y,k,Ve.convert(Oe),Ve.convert(Ue),0);let tt=C!==null?Ce.get(C).__webglFramebuffer:null;Ie.bindFramebuffer(B.FRAMEBUFFER,tt);let lt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await _d(B,lt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Pe),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,se),B.deleteBuffer(Pe),B.deleteSync(lt),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,H=null,q=0){let Y=Math.pow(2,-q),k=Math.floor(w.image.width*Y),se=Math.floor(w.image.height*Y),ue=H!==null?H.x:0,_e=H!==null?H.y:0;I.setTexture2D(w,0),B.copyTexSubImage2D(B.TEXTURE_2D,q,0,0,ue,_e,k,se),Ie.unbindTexture()};let Gf=B.createFramebuffer(),Wf=B.createFramebuffer();this.copyTextureToTexture=function(w,H,q=null,Y=null,k=0,se=null){se===null&&(k!==0?(no("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),se=k,k=0):se=0);let ue,_e,Se,Oe,Ue,Pe,tt,lt,wt,bt=w.isCompressedTexture?w.mipmaps[se]:w.image;if(q!==null)ue=q.max.x-q.min.x,_e=q.max.y-q.min.y,Se=q.isBox3?q.max.z-q.min.z:1,Oe=q.min.x,Ue=q.min.y,Pe=q.isBox3?q.min.z:0;else{let vn=Math.pow(2,-k);ue=Math.floor(bt.width*vn),_e=Math.floor(bt.height*vn),w.isDataArrayTexture?Se=bt.depth:w.isData3DTexture?Se=Math.floor(bt.depth*vn):Se=1,Oe=0,Ue=0,Pe=0}Y!==null?(tt=Y.x,lt=Y.y,wt=Y.z):(tt=0,lt=0,wt=0);let nt=Ve.convert(H.format),Be=Ve.convert(H.type),Ot;H.isData3DTexture?(I.setTexture3D(H,0),Ot=B.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(I.setTexture2DArray(H,0),Ot=B.TEXTURE_2D_ARRAY):(I.setTexture2D(H,0),Ot=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,H.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,H.unpackAlignment);let ct=B.getParameter(B.UNPACK_ROW_LENGTH),Tn=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Ms=B.getParameter(B.UNPACK_SKIP_PIXELS),hn=B.getParameter(B.UNPACK_SKIP_ROWS),fr=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,bt.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,bt.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Oe),B.pixelStorei(B.UNPACK_SKIP_ROWS,Ue),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Pe);let _t=w.isDataArrayTexture||w.isData3DTexture,gn=H.isDataArrayTexture||H.isData3DTexture;if(w.isDepthTexture){let vn=Ce.get(w),jt=Ce.get(H),rn=Ce.get(vn.__renderTarget),Il=Ce.get(jt.__renderTarget);Ie.bindFramebuffer(B.READ_FRAMEBUFFER,rn.__webglFramebuffer),Ie.bindFramebuffer(B.DRAW_FRAMEBUFFER,Il.__webglFramebuffer);for(let Wi=0;Wi<Se;Wi++)_t&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ce.get(w).__webglTexture,k,Pe+Wi),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ce.get(H).__webglTexture,se,wt+Wi)),B.blitFramebuffer(Oe,Ue,ue,_e,tt,lt,ue,_e,B.DEPTH_BUFFER_BIT,B.NEAREST);Ie.bindFramebuffer(B.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(k!==0||w.isRenderTargetTexture||Ce.has(w)){let vn=Ce.get(w),jt=Ce.get(H);Ie.bindFramebuffer(B.READ_FRAMEBUFFER,Gf),Ie.bindFramebuffer(B.DRAW_FRAMEBUFFER,Wf);for(let rn=0;rn<Se;rn++)_t?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,vn.__webglTexture,k,Pe+rn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,vn.__webglTexture,k),gn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,jt.__webglTexture,se,wt+rn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,jt.__webglTexture,se),k!==0?B.blitFramebuffer(Oe,Ue,ue,_e,tt,lt,ue,_e,B.COLOR_BUFFER_BIT,B.NEAREST):gn?B.copyTexSubImage3D(Ot,se,tt,lt,wt+rn,Oe,Ue,ue,_e):B.copyTexSubImage2D(Ot,se,tt,lt,Oe,Ue,ue,_e);Ie.bindFramebuffer(B.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else gn?w.isDataTexture||w.isData3DTexture?B.texSubImage3D(Ot,se,tt,lt,wt,ue,_e,Se,nt,Be,bt.data):H.isCompressedArrayTexture?B.compressedTexSubImage3D(Ot,se,tt,lt,wt,ue,_e,Se,nt,bt.data):B.texSubImage3D(Ot,se,tt,lt,wt,ue,_e,Se,nt,Be,bt):w.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,se,tt,lt,ue,_e,nt,Be,bt.data):w.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,se,tt,lt,bt.width,bt.height,nt,bt.data):B.texSubImage2D(B.TEXTURE_2D,se,tt,lt,ue,_e,nt,Be,bt);B.pixelStorei(B.UNPACK_ROW_LENGTH,ct),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Tn),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Ms),B.pixelStorei(B.UNPACK_SKIP_ROWS,hn),B.pixelStorei(B.UNPACK_SKIP_IMAGES,fr),se===0&&H.generateMipmaps&&B.generateMipmap(Ot),Ie.unbindTexture()},this.copyTextureToTexture3D=function(w,H,q=null,Y=null,k=0){return no('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,H,q,Y,k)},this.initRenderTarget=function(w){Ce.get(w).__webglFramebuffer===void 0&&I.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?I.setTextureCube(w,0):w.isData3DTexture?I.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?I.setTexture2DArray(w,0):I.setTexture2D(w,0),Ie.unbindTexture()},this.resetState=function(){A=0,S=0,C=null,Ie.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=qe._getUnpackColorSpace()}};async function tf(s,e){try{let t=window.localStorage.getItem(s);return t===null?e:JSON.parse(t)}catch(t){return console.warn(`[storage] Failed to load "${s}":`,t),e}}async function rh(s,e){try{return window.localStorage.setItem(s,JSON.stringify(e)),!0}catch(t){return console.warn(`[storage] Failed to save "${s}":`,t),!1}}function nf(s,e={}){let t=e.intervalMs??12e3,n=()=>{try{let r=s();for(let[o,a]of Object.entries(r))window.localStorage.setItem(o,JSON.stringify(a))}catch(r){console.warn("[storage] Auto-save failed:",r),e.onError?.(r)}},i=window.setInterval(n,t);return window.addEventListener("pagehide",n),()=>{window.clearInterval(i),window.removeEventListener("pagehide",n)}}function oh(s){let e=s??(typeof document<"u"?document.baseURI:"/");try{let n=new URL(e,"https://localhost/").pathname;return n.endsWith("/")?n:(n.split("/").pop()??"").includes(".")?n.replace(/[^/]*$/,"")||"/":`${n}/`}catch{return"/"}}function My(s,e){let t=o=>o.trim().replace(/^v/i,"").split("-")[0].split(".").map(a=>{let l=Number(a);return Number.isFinite(l)&&l>=0?l:0}),n=t(s),i=t(e),r=Math.max(n.length,i.length);for(let o=0;o<r;o++){let a=(n[o]??0)-(i[o]??0);if(a!==0)return a>0}return!1}async function sf(s,e,t,n={}){let i=n.fetchFn??fetch;try{let r=s.endsWith("/")?s:`${s}/`,o=await i(`${r}version.json?t=${Date.now()}`,{cache:"no-store"});if(!o.ok)return{status:"error"};let a=await o.json();return typeof a.version!="string"||!a.version.trim()?{status:"error"}:My(a.version,e)?{status:"update",version:a.version.trim()}:(t?.(),{status:"current"})}catch{return{status:"error"}}}async function rf(s,e={}){let t=e.fetchFn??fetch,n=e.navigateFn??(h=>location.replace(h)),i=e.pathname??(typeof location<"u"?location.pathname:"/"),r=oh(e.baseUri),o=encodeURIComponent(s),a=encodeURIComponent(s.split("-")[0]),l=e.timeoutMs??4e3,c;try{let h=Promise.allSettled([t(r,{cache:"reload"}),t(`${r}dist/bundle.js?v=${a}`,{cache:"reload"})]),u=await Promise.race([h.then(f=>({timedOut:!1,results:f})),new Promise(f=>{c=setTimeout(()=>f({timedOut:!0}),l)})]);return u.timedOut||!u.results.every(f=>f.status==="fulfilled"&&f.value.ok)?!1:(n(`${i}?v=${o}`),!0)}catch{return!1}finally{c!==void 0&&clearTimeout(c)}}function of(s={}){let e=s.bgmVolume??.5,t=s.sfxVolume??.8,n=s.muteStorageKey??"saplight_mute_v1",i=!1;try{i=window.localStorage.getItem(n)==="1"}catch{i=!1}let r=null,o=null,a=null,l=null,c=null,h=new Map,u=()=>{if(r)return r;let d=window.AudioContext||window.webkitAudioContext;return d?(r=new d,o=r.createGain(),o.gain.value=i?0:1,o.connect(r.destination),a=r.createGain(),a.gain.value=e,a.connect(o),l=r.createGain(),l.gain.value=t,l.connect(o),r):null};return{get context(){return r},get bgmGain(){return a},get sfxGain(){return l},async unlock(){let d=u();if(d&&d.state==="suspended")try{await d.resume()}catch(f){console.warn("[audio] Failed to resume AudioContext:",f)}},async load(d){let f=u();f&&await Promise.all(Object.entries(d).map(async([g,v])=>{try{let m=await fetch(v);if(!m.ok)throw new Error(`HTTP ${m.status}`);let p=await m.arrayBuffer(),x=await f.decodeAudioData(p);h.set(g,x)}catch(m){console.warn(`[audio] Failed to load "${g}" (${v}):`,m)}}))},playBgm(d,f={}){let g=u(),v=a,m=h.get(d);if(!g||!v||!m)return;if(c){try{c.stop()}catch{}c.disconnect(),c=null}let p=g.createBufferSource();p.buffer=m,p.loop=f.loop??!0;let x=g.createGain(),M=f.volume??1,y=(f.fadeMs??0)/1e3;y>0?(x.gain.setValueAtTime(1e-4,g.currentTime),x.gain.linearRampToValueAtTime(M,g.currentTime+y)):x.gain.value=M,p.connect(x),x.connect(v),p.start(0),c=p},isMuted(){return i},toggleMute(){i=!i;try{window.localStorage.setItem(n,i?"1":"0")}catch{}return r&&o&&o.gain.setTargetAtTime(i?0:1,r.currentTime,.04),i}}}var al=class{manager;loaded=!1;bgmStarted=!1;proceduralStarted=!1;suspended=!1;lastRaspTime=0;lastStreamProximity=-1;ambientNodes=null;timers=new Set;schedulersActive=!1;constructor(){this.manager=of({bgmVolume:.5,sfxVolume:.78,muteStorageKey:"saplight_mute_v1"})}async initAndUnlock(){await this.manager.unlock(),this.loaded||(this.loaded=!0,await this.manager.load({ambience:"assets/audio/night_forest_ambience.mp3"})),this.bgmStarted||(this.bgmStarted=!0,this.manager.playBgm("ambience",{loop:!0,volume:.22,fadeMs:1600})),this.proceduralStarted||this.startProceduralSoundscape()}isMuted(){return this.manager.isMuted()}toggleMute(){return this.manager.toggleMute()}suspend(){this.suspended=!0,this.clearTimers();let e=this.manager.context;e&&e.state==="running"&&e.suspend()}resume(){this.suspended=!1;let e=this.manager.context;e&&e.state==="suspended"&&!this.manager.isMuted()&&e.resume(),this.proceduralStarted&&!this.schedulersActive&&this.startEventSchedulers()}setStreamProximity(e){let t=this.manager.context,n=this.ambientNodes?.streamGain;if(!t||!n)return;let i=Math.max(0,Math.min(1,e));if(Math.abs(i-this.lastStreamProximity)<.03)return;this.lastStreamProximity=i;let r=.045+i*.165;n.gain.setTargetAtTime(r,t.currentTime,.25)}scheduleTimer(e,t){if(this.suspended)return;let n=window.setTimeout(()=>{this.timers.delete(n),this.suspended||t()},e);this.timers.add(n)}clearTimers(){this.schedulersActive=!1;for(let e of this.timers)window.clearTimeout(e);this.timers.clear()}startProceduralSoundscape(){let e=this.manager.context,t=this.manager.bgmGain;if(!e||!t||this.proceduralStarted)return;this.proceduralStarted=!0;let n=e.currentTime,i=e.createGain();i.gain.setValueAtTime(1e-4,n),i.gain.linearRampToValueAtTime(.86,n+2.2),i.connect(t);let r=[],o=6,a=e.sampleRate,l=Math.floor(a*o),c=e.createBuffer(2,l,a);for(let xe=0;xe<2;xe++){let Ae=c.getChannelData(xe),G=0,ne=0,ve=0,ae=0,L=0,Z=0,$=0;for(let Me=0;Me<l;Me++){let Le=Math.random()*2-1;G=.99886*G+Le*.0555179,ne=.99332*ne+Le*.0750759,ve=.969*ve+Le*.153852,ae=.8665*ae+Le*.3104856,L=.55*L+Le*.5329522,Z=-.7616*Z-Le*.016898;let B=(G+ne+ve+ae+L+Z+$+Le*.5362)*.05;$=Le*.115926,Ae[Me]=B}let me=Math.floor(a*.12);for(let Me=0;Me<me;Me++){let Le=Me/me,B=l-me+Me;Ae[Me]=Ae[Me]*Le+Ae[B]*(1-Le)}}let h=e.createBufferSource();h.buffer=c,h.loop=!0;let u=e.createBiquadFilter();u.type="bandpass",u.frequency.setValueAtTime(340,n),u.Q.setValueAtTime(.68,n);let d=e.createBiquadFilter();d.type="bandpass",d.frequency.setValueAtTime(1480,n),d.Q.setValueAtTime(.85,n);let f=e.createBiquadFilter();f.type="lowpass",f.frequency.setValueAtTime(3600,n);let g=e.createGain();g.gain.setValueAtTime(.38,n);let v=e.createGain();v.gain.setValueAtTime(.22,n);let m=e.createGain();m.gain.setValueAtTime(.2,n);let p=e.createStereoPanner();p.pan.setValueAtTime(0,n);let x=e.createOscillator();x.type="sine",x.frequency.setValueAtTime(.058,n);let M=e.createGain();M.gain.setValueAtTime(.085,n);let y=e.createOscillator();y.type="sine",y.frequency.setValueAtTime(.091,n);let T=e.createGain();T.gain.setValueAtTime(.05,n);let A=e.createOscillator();A.type="sine",A.frequency.setValueAtTime(.072,n);let S=e.createGain();S.gain.setValueAtTime(480,n);let C=e.createOscillator();C.type="sine",C.frequency.setValueAtTime(.043,n);let b=e.createGain();b.gain.setValueAtTime(.32,n),h.connect(u),h.connect(d),u.connect(g),d.connect(f),f.connect(v),g.connect(m),v.connect(m),m.connect(p),p.connect(i),x.connect(M),M.connect(m.gain),y.connect(T),T.connect(m.gain),A.connect(S),S.connect(d.frequency),C.connect(b),b.connect(p.pan);let _=e.createBufferSource();_.buffer=c,_.loop=!0;let P=e.createBiquadFilter();P.type="bandpass",P.frequency.setValueAtTime(760,n),P.Q.setValueAtTime(.95,n);let U=e.createOscillator();U.type="sine",U.frequency.setValueAtTime(.42,n);let N=e.createGain();N.gain.setValueAtTime(190,n),U.connect(N),N.connect(P.frequency);let D=e.createGain();D.gain.setValueAtTime(.06,n),_.connect(P),P.connect(D),D.connect(i);let z=e.createOscillator(),O=e.createOscillator();z.type="sine",O.type="sine",z.frequency.setValueAtTime(4320,n),O.frequency.setValueAtTime(4346,n);let j=e.createOscillator();j.type="sine",j.frequency.setValueAtTime(.16,n);let X=e.createGain();X.gain.setValueAtTime(.008,n);let V=e.createBiquadFilter();V.type="bandpass",V.frequency.setValueAtTime(4350,n),V.Q.setValueAtTime(3.2,n);let re=e.createGain();re.gain.setValueAtTime(.014,n),z.connect(V),O.connect(V),V.connect(re),j.connect(X),X.connect(re.gain),re.connect(i);let le=[h,_,U,x,y,A,C,z,O,j];for(let xe of le)xe.start(n),r.push(xe);this.ambientNodes={master:i,streamGain:D,sources:r,panner:p},this.startEventSchedulers()}startEventSchedulers(){if(this.schedulersActive)return;this.schedulersActive=!0;let e=()=>{this.canPlayAmbientEvent()&&this.playDistantCricketChirp(),this.scheduleTimer(2100+Math.random()*3600,e)};this.scheduleTimer(900+Math.random()*1400,e);let t=()=>{this.canPlayAmbientEvent()&&(Math.random()<.62?this.playScopsOwlCall():this.playNightjarCall()),this.scheduleTimer(8500+Math.random()*9500,t)};this.scheduleTimer(3200+Math.random()*2400,t);let n=()=>{this.canPlayAmbientEvent()&&this.playDistantFrogCroak(),this.scheduleTimer(6200+Math.random()*8800,n)};this.scheduleTimer(5200+Math.random()*2600,n)}canPlayAmbientEvent(){let e=this.manager.context;return!!(e&&this.ambientNodes&&e.state==="running"&&!this.manager.isMuted()&&!this.suspended)}playDistantCricketChirp(){let e=this.manager.context,t=this.ambientNodes?.master;if(!e||!t)return;let n=e.currentTime,i=4050+Math.random()*1050,r=3+Math.floor(Math.random()*3),o=.085+Math.random()*.03,a=.014+Math.random()*.014,l=e.createStereoPanner();l.pan.setValueAtTime((Math.random()*2-1)*.78,n);let c=e.createBiquadFilter();c.type="bandpass",c.frequency.setValueAtTime(i,n),c.Q.setValueAtTime(4,n),c.connect(l),l.connect(t);for(let h=0;h<r;h++){let u=n+h*o,d=e.createOscillator();d.type="sine",d.frequency.setValueAtTime(i,u),d.frequency.exponentialRampToValueAtTime(i*1.018,u+.045);let f=e.createGain();f.gain.setValueAtTime(1e-4,u),f.gain.linearRampToValueAtTime(a,u+.012),f.gain.exponentialRampToValueAtTime(1e-4,u+.062),d.connect(f),f.connect(c),d.start(u),d.stop(u+.068)}}playScopsOwlCall(){let e=this.manager.context,t=this.ambientNodes?.master;if(!e||!t)return;let n=e.currentTime,i=560+Math.random()*85,r=e.createStereoPanner();r.pan.setValueAtTime((Math.random()*2-1)*.72,n);let o=e.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(1050,n),o.connect(r),r.connect(t);let a=(l,c,h,u)=>{let d=e.createOscillator();d.type="sine",d.frequency.setValueAtTime(c*.96,l),d.frequency.exponentialRampToValueAtTime(c*1.04,l+h*.35),d.frequency.exponentialRampToValueAtTime(c*.92,l+h);let f=e.createGain();f.gain.setValueAtTime(1e-4,l),f.gain.linearRampToValueAtTime(u,l+h*.25),f.gain.exponentialRampToValueAtTime(1e-4,l+h),d.connect(f),f.connect(o),d.start(l),d.stop(l+h+.04)};a(n,i,.34,.044),a(n+.36,i,.34,.013),a(n+.62,i*.88,.48,.04)}playNightjarCall(){let e=this.manager.context,t=this.ambientNodes?.master;if(!e||!t)return;let n=e.currentTime,i=e.createStereoPanner();i.pan.setValueAtTime((Math.random()*2-1)*.78,n);let r=e.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(2400,n),r.connect(i),i.connect(t);let o=2+(Math.random()<.45?1:0),a=1480+Math.random()*260;for(let l=0;l<o;l++){let c=n+l*.42,h=e.createOscillator();h.type="sine",h.frequency.setValueAtTime(a,c),h.frequency.exponentialRampToValueAtTime(a*1.18,c+.09),h.frequency.exponentialRampToValueAtTime(a*.86,c+.22);let u=e.createGain();u.gain.setValueAtTime(1e-4,c),u.gain.linearRampToValueAtTime(.02,c+.04),u.gain.exponentialRampToValueAtTime(1e-4,c+.24),h.connect(u),u.connect(r),h.start(c),h.stop(c+.26)}}playDistantFrogCroak(){let e=this.manager.context,t=this.ambientNodes?.master;if(!e||!t)return;let n=e.currentTime,i=e.createStereoPanner();if(i.pan.setValueAtTime((Math.random()*2-1)*.82,n),i.connect(t),Math.random()<.58){let r=e.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(720+Math.random()*180,n),r.Q.setValueAtTime(3.2,n),r.connect(i);let o=2+(Math.random()<.35?1:0),a=210+Math.random()*55;for(let l=0;l<o;l++){let c=n+l*.24,h=e.createOscillator();h.type="sawtooth",h.frequency.setValueAtTime(a,c),h.frequency.exponentialRampToValueAtTime(a*1.24,c+.07),h.frequency.exponentialRampToValueAtTime(a*.92,c+.14);let u=e.createGain();u.gain.setValueAtTime(1e-4,c),u.gain.linearRampToValueAtTime(.03,c+.025),u.gain.exponentialRampToValueAtTime(1e-4,c+.15),h.connect(u),u.connect(r),h.start(c),h.stop(c+.16)}}else{let r=1620+Math.random()*260,o=e.createOscillator();o.type="sine",o.frequency.setValueAtTime(r,n),o.frequency.exponentialRampToValueAtTime(r*1.16,n+.055);let a=e.createGain();a.gain.setValueAtTime(1e-4,n),a.gain.linearRampToValueAtTime(.018,n+.014),a.gain.exponentialRampToValueAtTime(1e-4,n+.11),o.connect(a),a.connect(i),o.start(n),o.stop(n+.12)}}playFootstep(e){let t=this.manager.context,n=this.manager.sfxGain;if(!t||!n||this.manager.isMuted())return;let i=t.currentTime;if(e==="wood"){let r=t.createOscillator();r.type="triangle";let o=115+Math.random()*26;r.frequency.setValueAtTime(o*1.25,i),r.frequency.exponentialRampToValueAtTime(o*.65,i+.085);let a=t.createGain();a.gain.setValueAtTime(.001,i),a.gain.linearRampToValueAtTime(.22,i+.008),a.gain.exponentialRampToValueAtTime(.001,i+.11);let l=t.createBiquadFilter();l.type="lowpass",l.frequency.setValueAtTime(420,i),r.connect(l),l.connect(a),a.connect(n),r.start(i),r.stop(i+.12)}else{let o=Math.floor(t.sampleRate*.095),a=t.createBuffer(1,o,t.sampleRate),l=a.getChannelData(0);for(let d=0;d<o;d++){let f=d/o,g=Math.sin(f*Math.PI)*Math.exp(-f*2.2);l[d]=(Math.random()*2-1)*g}let c=t.createBufferSource();c.buffer=a;let h=t.createBiquadFilter();h.type="bandpass",h.frequency.setValueAtTime(880+Math.random()*280,i),h.Q.setValueAtTime(1.1,i);let u=t.createGain();u.gain.setValueAtTime(.14,i),u.gain.exponentialRampToValueAtTime(.001,i+.095),c.connect(h),h.connect(u),u.connect(n),c.start(i)}}playFlashlightClick(){let e=this.manager.context,t=this.manager.sfxGain;if(!e||!t||this.manager.isMuted())return;let n=e.currentTime,i=Math.floor(e.sampleRate*.035),r=e.createBuffer(1,i,e.sampleRate),o=r.getChannelData(0);for(let d=0;d<i;d++)o[d]=(Math.random()*2-1)*Math.exp(-d/(e.sampleRate*.0045));let a=e.createBufferSource();a.buffer=r;let l=e.createBiquadFilter();l.type="bandpass",l.frequency.setValueAtTime(2400,n),l.Q.setValueAtTime(2.4,n);let c=e.createGain();c.gain.setValueAtTime(.42,n),c.gain.exponentialRampToValueAtTime(.001,n+.032),a.connect(l),l.connect(c),c.connect(t),a.start(n);let h=e.createOscillator();h.type="triangle",h.frequency.setValueAtTime(1650,n),h.frequency.exponentialRampToValueAtTime(420,n+.022);let u=e.createGain();u.gain.setValueAtTime(.16,n),u.gain.exponentialRampToValueAtTime(.001,n+.024),h.connect(u),u.connect(t),h.start(n),h.stop(n+.026)}playAlertRasp(){let e=this.manager.context,t=this.manager.sfxGain;if(!e||!t||this.manager.isMuted())return;let n=e.currentTime;if(n-this.lastRaspTime<1.1)return;this.lastRaspTime=n;let i=.24,r=Math.floor(e.sampleRate*i),o=e.createBuffer(1,r,e.sampleRate),a=o.getChannelData(0);for(let u=0;u<r;u++){let d=u/e.sampleRate,f=.55+.45*Math.sin(d*Math.PI*2*42),g=Math.sin(d/i*Math.PI)*f;a[u]=(Math.random()*2-1)*g}let l=e.createBufferSource();l.buffer=o;let c=e.createBiquadFilter();c.type="bandpass",c.frequency.setValueAtTime(3400,n),c.frequency.exponentialRampToValueAtTime(1850,n+i),c.Q.setValueAtTime(3.8,n);let h=e.createGain();h.gain.setValueAtTime(.28,n),h.gain.exponentialRampToValueAtTime(.001,n+i),l.connect(c),c.connect(h),h.connect(t),l.start(n)}playWingBuzz(){let e=this.manager.context,t=this.manager.sfxGain;if(!e||!t||this.manager.isMuted())return;let n=e.currentTime,i=1.65,r=e.createOscillator(),o=e.createOscillator();r.type="sawtooth",o.type="triangle",r.frequency.setValueAtTime(92,n),r.frequency.exponentialRampToValueAtTime(132,n+.42),r.frequency.exponentialRampToValueAtTime(74,n+i),o.frequency.setValueAtTime(184,n),o.frequency.exponentialRampToValueAtTime(246,n+.42),o.frequency.exponentialRampToValueAtTime(140,n+i);let a=e.createOscillator();a.frequency.setValueAtTime(36,n);let l=e.createGain();l.gain.setValueAtTime(.22,n);let c=e.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(480,n),c.frequency.exponentialRampToValueAtTime(210,n+i);let h=e.createGain();h.gain.setValueAtTime(.001,n),h.gain.linearRampToValueAtTime(.46,n+.08),h.gain.setValueAtTime(.38,n+.65),h.gain.exponentialRampToValueAtTime(.001,n+i),a.connect(l),l.connect(h.gain),r.connect(c),o.connect(c),c.connect(h),h.connect(t),r.start(n),o.start(n),a.start(n),r.stop(n+i+.05),o.stop(n+i+.05),a.stop(n+i+.05)}playCaptureChime(){let e=this.manager.context,t=this.manager.sfxGain;if(!e||!t||this.manager.isMuted())return;let n=e.currentTime;[392,493.88,587.33,783.99].forEach((r,o)=>{let a=n+o*.14,l=e.createOscillator();l.type="sine",l.frequency.setValueAtTime(r,a);let c=e.createOscillator();c.type="triangle",c.frequency.setValueAtTime(r*2,a);let h=e.createGain();h.gain.setValueAtTime(.001,a),h.gain.linearRampToValueAtTime(.16,a+.06),h.gain.exponentialRampToValueAtTime(8e-4,a+1.45);let u=e.createGain();u.gain.setValueAtTime(.001,a),u.gain.linearRampToValueAtTime(.035,a+.05),u.gain.exponentialRampToValueAtTime(5e-4,a+.8),l.connect(h),c.connect(u),u.connect(h),h.connect(t),l.start(a),c.start(a),l.stop(a+1.5),c.stop(a+.9)})}playCameraShutter(){let e=this.manager.context,t=this.manager.sfxGain;if(!e||!t||this.manager.isMuted())return;let n=e.currentTime;[0,.055].forEach((i,r)=>{let o=n+i,a=Math.floor(e.sampleRate*.024),l=e.createBuffer(1,a,e.sampleRate),c=l.getChannelData(0);for(let f=0;f<a;f++)c[f]=(Math.random()*2-1)*Math.exp(-f/(e.sampleRate*.004));let h=e.createBufferSource();h.buffer=l;let u=e.createBiquadFilter();u.type="highpass",u.frequency.setValueAtTime(r===0?1800:1200,o);let d=e.createGain();d.gain.setValueAtTime(.32,o),d.gain.exponentialRampToValueAtTime(.001,o+.024),h.connect(u),u.connect(d),d.connect(t),h.start(o)})}playFireflyShimmer(){let e=this.manager.context,t=this.manager.sfxGain;if(!e||!t||this.manager.isMuted())return;let n=e.currentTime,i=e.createOscillator();i.type="sine",i.frequency.setValueAtTime(1046.5,n),i.frequency.exponentialRampToValueAtTime(1318.5,n+.18);let r=e.createGain();r.gain.setValueAtTime(.001,n),r.gain.linearRampToValueAtTime(.08,n+.03),r.gain.exponentialRampToValueAtTime(5e-4,n+.55),i.connect(r),r.connect(t),i.start(n),i.stop(n+.58)}};var St=["ash","oak","log","hollow","lamp"],xt=["broken_horn","amber_rhino","moss_stag","lantern_rhino","crimson_edge","iron_jaw","old_king"],Ui=["banana","pineapple","rice_wine"],af=["capture","house","release"];var Nt={ash:{id:"ash",nameZh:"\u5149\u81D8\u6A39",tag:"sap"},oak:{id:"oak",nameZh:"\u8001\u9752\u525B\u6ADF",tag:"bark"},log:{id:"log",nameZh:"\u82D4\u861A\u5012\u6728",tag:"moss"},hollow:{id:"hollow",nameZh:"\u6EAA\u908A\u6A39\u6D1E",tag:"hollow"},lamp:{id:"lamp",nameZh:"\u6797\u9053\u8001\u6A1F\u30FB\u8DEF\u71C8",tag:"lamp"}},sn={broken_horn:{id:"broken_horn",nameZh:"\u65B7\u89D2",nameEn:"Broken-Horn",scientificName:"\u53F0\u7063\u7368\u89D2\u4ED9 \xB7 Allomyrina dichotoma",rarity:"common",baseSizeMm:64,modelPath:"assets/models/beetle_broken_horn.glb",scale:.34,tintHex:16777215,emissiveHex:0,emissiveIntensity:0,preferredHabitats:["sap","bark"],preferredBait:"banana",lightSensitivity:.42,skittishness:.92,aggression:.78,defaultTree:"ash",defaultNote:"\u6DF1\u6817\u8272\u6CB9\u4EAE\u9798\u7FC5\uFF0CY \u5B57\u7284\u89D2\u53F3\u5C16\u660E\u986F\u65B7\u88C2\u3002\u5C0D\u5F37\u767D\u5149\u5341\u5206\u654F\u611F\u3002"},amber_rhino:{id:"amber_rhino",nameZh:"\u7425\u73C0\u80CC",nameEn:"Amber-Back",scientificName:"\u53F0\u7063\u7368\u89D2\u4ED9 \xB7 Allomyrina dichotoma",rarity:"common",baseSizeMm:58,modelPath:"assets/models/rhino_intact.glb",scale:.31,tintHex:16042134,emissiveHex:2494980,emissiveIntensity:.08,preferredHabitats:["sap","hollow"],preferredBait:"banana",lightSensitivity:.34,skittishness:.76,aggression:.52,defaultTree:"hollow",defaultNote:"\u80CC\u7532\u5728\u624B\u96FB\u7B52\u9918\u5149\u4E0B\u5448\u73FE\u6EAB\u6F64\u7425\u73C0\u7D05\u8910\u8272\uFF0C\u500B\u6027\u6C89\u7A69\uFF0C\u5E38\u5B88\u5728\u6F6E\u6FD5\u6A39\u6D1E\u65C1\u3002"},moss_stag:{id:"moss_stag",nameZh:"\u82D4\u5F71",nameEn:"Moss-Shadow",scientificName:"\u53F0\u7063\u5E73\u982D\u5927\u936C \xB7 Dorcus rectus",rarity:"common",baseSizeMm:46,modelPath:"assets/models/stag_intact.glb",scale:.28,tintHex:11978424,emissiveHex:398348,emissiveIntensity:.06,preferredHabitats:["moss","hollow"],preferredBait:"pineapple",lightSensitivity:.38,skittishness:.88,aggression:.48,defaultTree:"log",defaultNote:"\u504F\u611B\u8986\u6EFF\u9752\u82D4\u7684\u8150\u673D\u5012\u6728\u8207\u6FD5\u6DBC\u6A39\u6839\uFF0C\u9047\u5149\u6703\u6084\u6084\u5F80\u80CC\u9670\u9762\u79FB\u52D5\u3002"},lantern_rhino:{id:"lantern_rhino",nameZh:"\u71C8\u4E0B\u5BA2",nameEn:"Lantern-Guest",scientificName:"\u53F0\u7063\u7368\u89D2\u4ED9 \xB7 Allomyrina dichotoma",rarity:"common",baseSizeMm:61,modelPath:"assets/models/rhino_intact.glb",scale:.32,tintHex:14205618,emissiveHex:1050628,emissiveIntensity:.04,preferredHabitats:["lamp","sap"],preferredBait:"banana",lightSensitivity:.26,skittishness:.68,aggression:.62,defaultTree:"lamp",defaultNote:"\u7FD2\u6163\u6797\u9053\u6C34\u9280\u71C8\u6696\u5149\u7684\u5E38\u5BA2\uFF0C\u8F03\u4E0D\u6613\u53D7\u624B\u96FB\u7B52\u9A5A\u52D5\uFF0C\u662F\u65B0\u624B\u89C0\u5BDF\u7684\u597D\u5925\u4F34\u3002"},crimson_edge:{id:"crimson_edge",nameZh:"\u7D05\u7DE3",nameEn:"Crimson-Edge",scientificName:"\u53F0\u7063\u6241\u936C\u5F62\u87F2 \xB7 Dorcus titanus",rarity:"notable",baseSizeMm:68,modelPath:"assets/models/beetle_crimson_edge.glb",scale:.32,tintHex:16777215,emissiveHex:2753544,emissiveIntensity:.1,preferredHabitats:["bark","sap"],preferredBait:"pineapple",lightSensitivity:.36,skittishness:1.18,aggression:.84,defaultTree:"oak",defaultNote:"\u6F06\u9ED1\u4FEE\u9577\u7532\u6BBC\u6CBF\u9798\u7FC5\u908A\u7DE3\u6CDB\u8457\u6697\u7D05\u7D0B\u7406\uFF0C\u92F8\u9F52\u5927\u984E\u8B66\u89BA\u6027\u6975\u9AD8\u3002"},iron_jaw:{id:"iron_jaw",nameZh:"\u9435\u984E",nameEn:"Iron-Jaw",scientificName:"\u53F0\u7063\u5927\u936C\u5F62\u87F2 \xB7 Dorcus grandis",rarity:"notable",baseSizeMm:71,modelPath:"assets/models/stag_intact.glb",scale:.33,tintHex:11187396,emissiveHex:659482,emissiveIntensity:.06,preferredHabitats:["hollow","bark"],preferredBait:"pineapple",lightSensitivity:.44,skittishness:1.08,aggression:.88,defaultTree:null,defaultNote:"\u9727\u85CD\u91D1\u5C6C\u5149\u6FA4\u7684\u539A\u5BE6\u5927\u984E\uFF0C\u7368\u5360\u6C23\u5473\u6FC3\u90C1\u7684\u8001\u6A39\u6D1E\uFF0C\u767C\u9175\u9CF3\u68A8\u6700\u80FD\u5F15\u7260\u73FE\u8EAB\u3002"},old_king:{id:"old_king",nameZh:"\u8001\u5C71\u738B",nameEn:"Old Mountain King",scientificName:"\u53F0\u7063\u9577\u89D2\u7368\u89D2\u4ED9 \xB7 Allomyrina dichotoma (\u5DE8\u578B\u500B\u9AD4)",rarity:"apex",baseSizeMm:82,modelPath:"assets/models/rhino_intact.glb",scale:.38,tintHex:15120498,emissiveHex:3808262,emissiveIntensity:.12,preferredHabitats:["sap","bark","lamp"],preferredBait:"rice_wine",lightSensitivity:.48,skittishness:1.28,aggression:.96,defaultTree:null,defaultNote:"\u9752\u6ADF\u93AE\u53E3\u8033\u76F8\u50B3\u7684\u6797\u9593\u9738\u4E3B\uFF0C\u5DE8\u89D2\u633A\u62D4\u5982\u677E\u679D\u3002\u552F\u6709\u963F\u73E0\u59E8\u79D8\u91C0\u7C73\u9152\u871C\u80FD\u5438\u5F15\u7260\u4E0B\u5C71\u3002"}},by={banana:1.4,pineapple:2.3,rice_wine:3.4},Ty=["\u9798\u7FC5\u5DE6\u5074\u7D30\u9577\u820A\u522E\u75D5","\u524D\u80F8\u80CC\u677F\u5FAE\u6DFA\u78D5\u75D5","\u4E2D\u8DB3\u8DD7\u7BC0\u7565\u986F\u78E8\u640D","\u89D2\u57FA\u6B98\u7559\u6A39\u76AE\u640F\u9B25\u5370"],Ey=14400*1e3,ah=18,ll=3,Sy=/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/;function lh(s){return typeof s=="string"&&Sy.test(s)?s:null}function cl(s){return typeof s=="string"&&St.includes(s)}function wy(s){return typeof s=="string"&&xt.includes(s)}function Ay(s){let e=sn[s];return{id:s,nameZh:e.nameZh,nameEn:e.nameEn,scientificName:e.scientificName,rarity:e.rarity,sizeMm:e.baseSizeMm,location:"wild",treeId:e.defaultTree,previousTreeId:null,wariness:0,affinity:10,vitality:100,fledCount:0,captured:!1,capturedNight:null,releasedCount:0,housedAtNight:null,lastFedNight:null,bondNight:null,bondActions:[],everSpotted:!1,spottedThisNight:!1,observedSubmitted:!1,photoSubmitted:!1,captureSubmitted:!1,scars:s==="broken_horn"?["\u53F3\u982D\u89D2\u5C16\u7AEF\u659C\u65B7"]:[],snapshotDataUrl:null,lastNote:e.defaultNote}}function Ry(s=Date.now()){let e={};for(let t of xt)e[t]=Ay(t);return{schemaVersion:3,nightCount:1,moonPhaseIndex:0,lastPlayedAt:s,chewMarks:{ash:!1,oak:!1,log:!1,hollow:!1,lamp:!1},clawScars:{ash:0,oak:0,log:0,hollow:0,lamp:0},baits:{},terrarium:{capacity:ll,slots:[]},economy:{stipend:30,totalEarned:30,submissionsCount:0,claimedClawScarCount:0,baitInventory:{banana:1,pineapple:0,rice_wine:0}},ecologyLog:[{night:1,text:"\u590F\u591C\u5FAE\u6DBC\uFF0C\u5C71\u5F91\u5169\u5074\u7684\u5149\u81D8\u6A39\u8207\u8001\u9752\u525B\u6ADF\u6EF2\u51FA\u6DE1\u751C\u6A39\u6DB2\uFF0C\u6797\u9593\u5E38\u5BA2\u5DF2\u9678\u7E8C\u7526\u9192\u3002"}],beetles:e}}function hf(s,e=Date.now()){let t=Ry(e);if(!s||typeof s!="object")return t;let n=s,i=n.chewMarks&&typeof n.chewMarks=="object"?n.chewMarks:{},r={...t.chewMarks};for(let T of St)r[T]=!!i[T];let o=n.clawScars&&typeof n.clawScars=="object"?n.clawScars:{},a={...t.clawScars};for(let T of St){let A=o[T];a[T]=typeof A=="number"&&Number.isFinite(A)?Math.max(0,Math.floor(A)):0}let l={};if(n.baits&&typeof n.baits=="object"){let T=n.baits;for(let A of St){let S=T[A];S&&typeof S=="object"&&typeof S.baitId=="string"&&Ui.includes(S.baitId)&&typeof S.nightsLeft=="number"&&Number.isFinite(S.nightsLeft)&&S.nightsLeft>=1&&(l[A]={baitId:S.baitId,nightsLeft:Math.floor(S.nightsLeft)})}}let c=typeof n.nightCount=="number"&&Number.isFinite(n.nightCount)&&n.nightCount>=1?Math.floor(n.nightCount):1,h=T=>typeof T=="number"&&Number.isFinite(T)&&T>=1&&Math.floor(T)<=c?Math.floor(T):null,u=n.beetles&&typeof n.beetles=="object"?n.beetles:{},d={};for(let T of xt){let A=t.beetles[T],S=u[T];if(!S||typeof S!="object"){d[T]=A;continue}let C=S.location==="terrarium"?"terrarium":"wild",b=C==="terrarium"||S.treeId===null?null:cl(S.treeId)?S.treeId:A.treeId,_=Array.isArray(S.scars)?S.scars.filter(D=>typeof D=="string").slice(0,6):A.scars,P=lh(S.snapshotDataUrl),U=!!S.captured,N=!!S.observedSubmitted;d[T]={...A,treeId:b,previousTreeId:cl(S.previousTreeId)?S.previousTreeId:null,location:C,wariness:Cy(S.wariness,0),affinity:lf(S.affinity,0,100,A.affinity),vitality:lf(S.vitality,0,100,100),fledCount:_i(S.fledCount,0),captured:U,capturedNight:h(S.capturedNight),releasedCount:_i(S.releasedCount,0),housedAtNight:h(S.housedAtNight),lastFedNight:h(S.lastFedNight),bondNight:h(S.bondNight),bondActions:Array.isArray(S.bondActions)?af.filter(D=>S.bondActions.includes(D)):[],everSpotted:!!(S.everSpotted||S.spottedThisNight||U||N||P),spottedThisNight:!1,observedSubmitted:N,photoSubmitted:!!S.photoSubmitted,captureSubmitted:!!S.captureSubmitted,scars:_,snapshotDataUrl:P,lastNote:typeof S.lastNote=="string"&&S.lastNote.trim()?S.lastNote:A.lastNote}}let f=n.terrarium&&typeof n.terrarium=="object"?n.terrarium:{},g=[];if(Array.isArray(f.slots))for(let T of f.slots)wy(T)&&!g.includes(T)&&g.length<ll&&d[T].location==="terrarium"&&g.push(T);for(let T of xt)d[T].location==="terrarium"&&!g.includes(T)&&(g.length<ll?g.push(T):(d[T].location="wild",d[T].treeId=null));let v=new Set;for(let T of xt){let A=d[T];if(A.location==="wild"&&A.treeId){if(v.has(A.treeId)){let S=St.find(C=>!v.has(C))??null;A.treeId=S}A.treeId&&v.add(A.treeId)}}let m=Object.values(a).reduce((T,A)=>T+A,0),p=n.economy&&typeof n.economy=="object"?n.economy:{},x=p.baitInventory&&typeof p.baitInventory=="object"?p.baitInventory:{},M={stipend:_i(p.stipend,t.economy.stipend),totalEarned:_i(p.totalEarned,t.economy.totalEarned),submissionsCount:_i(p.submissionsCount,0),claimedClawScarCount:Math.min(m,_i(p.claimedClawScarCount,0)),baitInventory:{banana:_i(x.banana,t.economy.baitInventory.banana),pineapple:_i(x.pineapple,0),rice_wine:_i(x.rice_wine,0)}},y=Array.isArray(n.ecologyLog)?n.ecologyLog.filter(T=>!!(T&&typeof T=="object"&&typeof T.night=="number"&&typeof T.text=="string")).slice(-ah):t.ecologyLog;return{schemaVersion:3,nightCount:c,moonPhaseIndex:typeof n.moonPhaseIndex=="number"&&Number.isFinite(n.moonPhaseIndex)?Math.max(0,Math.floor(n.moonPhaseIndex)):0,lastPlayedAt:typeof n.lastPlayedAt=="number"&&Number.isFinite(n.lastPlayedAt)?n.lastPlayedAt:e,chewMarks:r,clawScars:a,baits:l,terrarium:{capacity:ll,slots:g},economy:M,ecologyLog:y,beetles:d}}function Cy(s,e){return typeof s=="number"&&Number.isFinite(s)?Math.max(0,Math.min(1,s)):e}function lf(s,e,t,n){return typeof s=="number"&&Number.isFinite(s)?Math.max(e,Math.min(t,s)):n}function _i(s,e){return typeof s=="number"&&Number.isFinite(s)?Math.max(0,Math.floor(s)):e}function uf(s,e){return!Number.isFinite(s.lastPlayedAt)||!Number.isFinite(e)?!1:e-s.lastPlayedAt>=Ey}function cf(s,e,t,n){let i=sn[s.id],r=Nt[e].tag,o=1+n()*.9;i.preferredHabitats.includes(r)&&(o+=2.2),s.previousTreeId===e&&s.fledCount>0&&(o-=1.8);let a=t.baits[e];if(a&&a.nightsLeft>0){let l=by[a.baitId];i.preferredBait===a.baitId&&(l+=2.2),i.rarity==="apex"&&a.baitId==="rice_wine"&&(l+=3.5),i.rarity==="notable"&&a.baitId!=="banana"&&(l+=1.4),o+=l}return o+=Math.min(1,s.affinity/120),i.rarity==="apex"&&(!a||a.baitId!=="rice_wine")&&(o-=1.6),i.rarity==="notable"&&!a&&(o-=.5),o}function ch(s,e={}){let t=e.rng??Math.random,n=e.nowMs??Date.now(),i=[];s.lastPlayedAt=n;let r=s.nightCount,o=xt.filter(m=>s.beetles[m].location==="wild");for(let m of xt){let p=s.beetles[m];p.spottedThisNight=!1,p.location==="wild"&&p.treeId&&(p.previousTreeId=p.treeId),p.location==="terrarium"&&(p.vitality=Math.max(45,p.vitality-6))}let a=new Map,l=new Map;for(let m of St)l.set(m,[]);for(let m of o){let p=s.beetles[m],x=St[0],M=-1/0;for(let y of St){let T=cf(p,y,s,t);T>M&&(M=T,x=y)}a.set(m,x),l.get(x).push(m)}let c=new Map,h=[],u=!1;for(let m of St){let p=l.get(m);if(p.length===0)continue;if(p.length===1){c.set(m,p[0]);continue}let x=new Map;for(let S of p)x.set(S,s.beetles[S].sizeMm*.04+sn[S].aggression*2+t()*.9);p.sort((S,C)=>(x.get(C)??0)-(x.get(S)??0));let M=p[0],y=p[1];c.set(m,M);for(let S=1;S<p.length;S++)h.push(p[S]);let T=sn[M].aggression,A=sn[y].aggression;if(!u&&T>=.65&&A>=.65){s.clawScars[m]=(s.clawScars[m]??0)+1;let S=s.beetles[M],C=s.beetles[y],b="";if(t()<.18){let _=Ty.find(P=>!C.scars.includes(P));_&&(C.scars.push(_),b=`\uFF0C${C.nameZh}\u4E5F\u56E0\u6B64\u6DFB\u4E86\u4E00\u9053\u300C${_}\u300D`)}i.push({night:r,treeId:m,beetleIds:[M,y],text:`${S.nameZh}\u8207${C.nameZh}\u5728${Nt[m].nameZh}\u722D\u596A\u6A39\u6DB2\uFF0C\u6A39\u76AE\u7559\u4E0B\u65B0\u6293\u75D5${b}\u3002`}),u=!0}}for(let m of h){let p=St.filter(y=>!c.has(y));if(p.length===0)break;let x=p[0],M=-1/0;for(let y of p){let T=cf(s.beetles[m],y,s,t);T>M&&(M=T,x=y)}c.set(x,m)}let d=new Map;for(let[m,p]of c.entries())d.set(p,m);let f=null;for(let m of o){let p=s.beetles[m],x=d.get(m)??null;if(p.treeId=x,x){let M=s.baits[x];M&&M.nightsLeft>0?(p.wariness=Math.max(0,p.wariness-.14),p.affinity=Math.min(100,p.affinity+10),!f&&(sn[m].rarity!=="common"||t()<.7)&&(f={night:r,treeId:x,beetleIds:[m],text:`\u5FAE\u751C\u7684\u8A98\u990C\u5F15\u4F86\u4E86${p.nameZh}\u505C\u99D0\u5728${Nt[x].nameZh}\uFF0C\u7260\u5C0D\u9019\u88E1\u7684\u6212\u5FC3\u4F3C\u4E4E\u6DE1\u4E86\u4E9B\u3002`})):p.fledCount>0&&(p.wariness=Math.max(.05,p.wariness-.04))}}f&&i.push(f);for(let[m,p]of c.entries()){s.chewMarks[m]=!0;let x=s.beetles[p];x.captured&&x.releasedCount>0&&(x.lastNote=`\u7B2C ${r} \u591C\u653E\u6B78\u5F8C\uFF0C\u53C8\u88AB\u770B\u898B\u5B89\u7136\u505C\u5728${Nt[m].nameZh}\u555C\u98F2\u6A39\u6DB2\u3002`)}let g=[];for(let m of St){let p=s.baits[m];p&&(p.nightsLeft-=1,p.nightsLeft<=0&&(delete s.baits[m],g.push(Nt[m].nameZh)))}if(g.length>0&&i.length<3&&i.push({night:r,text:`${g.join("\u3001")}\u4E0A\u7684\u5929\u7136\u8A98\u990C\u5DF2\u98A8\u4E7E\uFF0C\u82E5\u60F3\u7E8C\u7559\u5E38\u5BA2\u53EF\u518D\u88DC\u4E0A\u4E00\u5C64\u3002`}),i.length===0){let m=Array.from(c.entries())[0];if(m){let[p,x]=m;i.push({night:r,treeId:p,beetleIds:[x],text:e.isOffline?`\u4F60\u4E0D\u5728\u7684\u9019\u6BB5\u6642\u9593\uFF0C${s.beetles[x].nameZh}\u5B89\u7136\u79FB\u5F80${Nt[p].nameZh}\u8993\u98DF\u3002`:`\u5FAE\u98A8\u62C2\u904E\u6797\u9053\uFF0C${s.beetles[x].nameZh}\u6084\u7136\u505C\u843D\u5728${Nt[p].nameZh}\u7684\u6A39\u6DB2\u65C1\u3002`})}else i.push({night:r,text:"\u591C\u8272\u975C\u8B10\uFF0C\u5C71\u5F91\u4E0A\u7684\u6A39\u6DB2\u4ECD\u9583\u8457\u5FAE\u5149\uFF0C\u7B49\u5F85\u4E0B\u4E00\u4F4D\u8A2A\u5BA2\u5230\u4F86\u3002"})}let v=i.slice(0,3);return s.ecologyLog.push(...v),s.ecologyLog.length>ah&&s.ecologyLog.splice(0,s.ecologyLog.length-ah),v}function ar(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new at,c=0;for(let h=0;h<s.length;++h){let u=s[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=df(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let v=0;v<o[h].length;++v)f.push(o[h][v][d]);let g=df(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function df(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Xe(o,t,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<t;g++){let v=h.getComponent(d,g);a.setComponent(d+u,g,v)}}else o.set(h.array,l);l+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function hh(s,e){if(e===Lc)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===nr||e===to){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===nr)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var ff=Math.SQRT2,pf=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]],Iy=.3,hl=class{open;canStand;canFit;constructor(e,t,n,i){this.canStand=e,this.canFit=t,this.open=new Uint8Array(15252);for(let l=0;l<this.open.length;l++)this.open[l]=e(this.cellX(l),this.cellZ(l))?1:0;let r=this.nearestOpenCell(n,i),o=new Uint8Array(this.open.length),a=r<0?[]:[r];for(r>=0&&(o[r]=1);a.length>0;){let l=a.pop(),c=l%123,h=Math.floor(l/123);for(let[u,d]of pf){let f=c+u,g=h+d;if(u!==0&&d!==0||f<0||g<0||f>=123||g>=124)continue;let v=g*123+f;!this.open[v]||o[v]||(o[v]=1,a.push(v))}}this.open.set(o)}isConnected(e,t){let n=Math.round((e- -12.2)/.2),i=Math.round((t- -12.8)/.2);for(let r=Math.max(0,i-2);r<=Math.min(123,i+2);r++)for(let o=Math.max(0,n-2);o<=Math.min(122,n+2);o++){let a=r*123+o;if(this.open[a]&&Math.hypot(this.cellX(a)-e,this.cellZ(a)-t)<=Iy)return!0}return!1}nearestConnected(e,t){let n=this.nearestOpenCell(e,t);return n<0?{x:e,z:t}:{x:this.cellX(n),z:this.cellZ(n)}}cellX(e){return-12.2+e%123*.2}cellZ(e){return-12.8+Math.floor(e/123)*.2}nearestOpenCell(e,t){let n=-1,i=1/0;for(let r=0;r<this.open.length;r++){if(!this.open[r])continue;let o=(this.cellX(r)-e)**2+(this.cellZ(r)-t)**2;o<i&&(i=o,n=r)}return n}findPath(e,t,n,i){let r=this.nearestOpenCell(e,t);if(r<0)return[];let o=y=>{let T=Math.abs(this.cellX(y)-n),A=Math.abs(this.cellZ(y)-i);return Math.max(T,A)+(ff-1)*Math.min(T,A)},a=new Float64Array(this.open.length).fill(1/0),l=new Int32Array(this.open.length).fill(-1),c=new Uint8Array(this.open.length),h=[],u=(y,T)=>{h.push([y,T]);let A=h.length-1;for(;A>0;){let S=A-1>>1;if(h[S][0]<=h[A][0])break;[h[S],h[A]]=[h[A],h[S]],A=S}},d=()=>{let y=h[0][1],T=h.pop();if(h.length>0){h[0]=T;let A=0;for(;;){let S=A*2+1,C=S+1,b=A;if(S<h.length&&h[S][0]<h[b][0]&&(b=S),C<h.length&&h[C][0]<h[b][0]&&(b=C),b===A)break;[h[A],h[b]]=[h[b],h[A]],A=b}}return y};a[r]=0,u(o(r),r);let f=r,g=o(r);for(;h.length>0;){let y=d();if(c[y])continue;c[y]=1;let T=o(y);if(T<g&&(g=T,f=y),T<.2*.75)break;let A=y%123,S=Math.floor(y/123);for(let[C,b]of pf){let _=A+C,P=S+b;if(_<0||P<0||_>=123||P>=124)continue;let U=P*123+_;if(!this.open[U]||c[U]||C!==0&&b!==0&&(!this.open[S*123+_]||!this.open[P*123+A]))continue;let N=a[y]+(C!==0&&b!==0?ff:1)*.2;N<a[U]&&(a[U]=N,l[U]=y,u(N+o(U),U))}}let v=[];for(let y=f;y>=0;y=l[y])v.push({x:this.cellX(y),z:this.cellZ(y)});v.reverse();let m=v[v.length-1];this.isConnected(n,i)&&this.isClear(m.x,m.z,n,i,this.canFit)&&v.push({x:n,z:i});let p=[],x={x:e,z:t},M=0;for(;M<v.length;){let y=v.length-1;for(;y>M&&!this.isClear(x.x,x.z,v[y].x,v[y].z);)y--;p.push(v[y]),x=v[y],M=y+1}return p}isClear(e,t,n,i,r=this.canStand){let o=Math.max(1,Math.ceil(Math.hypot(n-e,i-t)/.08));for(let a=1;a<=o;a++){let l=a/o;if(!r(e+(n-e)*l,t+(i-t)*l))return!1}return!0}};function Un(s){return-5+Math.sin(s*.22+.3)*.95-s*.055}function Fi(s){return 1.35+Math.sin(s*.45)*.18}var Jn=.4,Oi=Un(Jn),Kn=1.25,Vt=2.15,xs=.22,yf=-.14,mf=.42,gf=[[-6.8,2.2,1.18,0],[-4.2,-2.5,.95,1],[2.9,-2.35,.82,0],[6.4,2.8,1.22,1],[5.2,-2.45,.96,2],[-9,-8.8,1.18,0],[8,-9.8,1.05,1],[-3.1,8.6,.9,2],[-7.8,-3.1,.98,2],[5.2,-6.5,.72,0],[1.75,-2.25,.56,1],[-12.6,-4.2,1.35,0],[12.6,-6.9,1.35,1]];function vf(s,e,t=.5){return Math.abs(e-Un(s))<Fi(s)+t}function xf(s,e){return Math.abs(e-Un(s))}function _f(s,e){return Math.abs(s-Jn)<=Kn-.12&&Math.abs(e-Oi)<=Vt+.15}function Gt(s,e){let t=Math.abs(e-Un(s)),n=Fi(s),i=we.smoothstep(t,n+.4,n+2.4),r=Math.hypot(s*.92,(e+.5)*.88),o=Math.max(0,r-11.2)*.32*i,a=Math.sin(s*.32)*Math.cos(e*.28)*.09*Math.min(1,r/6.5),l=0;if(t<n+1.15){let c=we.clamp((t-n*.55)/(n*.45+1.15),0,1);l=-.46*(1-c*c*(3-2*c))}return o+a+l}function lr(s,e){if(_f(s,e)){let t=Math.abs(e-Oi),n=Math.cos(t/Vt*(Math.PI*.48))*.14,i=we.smoothstep(Vt+.15-t,0,.55),r=Math.max(0,Gt(s,e));return we.lerp(r,xs+n,i)}return Gt(s,e)}function Mf(s,e){let t=Gt(s,e);Math.abs(e-Un(s))<Fi(s)+.35&&(t=Math.max(t,yf));let n=Math.abs(e-Oi);if(Math.abs(s-Jn)<Kn+.45&&n<Vt+.6){let i=Math.cos(Math.min(n,Vt)/Vt*(Math.PI*.48))*.14;t=Math.max(t,xs+i+.04)}return t}function Py(){let s=[-5.4,Gt(-5.4,4.6),4.6],e=[6.3,Gt(6.3,.2),.2],t=[-2.2,Gt(-2.2,-9.2),-9.2],n=[-6.9,Gt(-6.9,-8.75),-8.75],i=[4.9,Gt(4.9,-8.5),-8.5];return{ash:{id:"ash",nameZh:"\u5149\u81D8\u6A39",nameEn:"Formosan Ash",habitatTag:"sap",position:s,rotY:.25,trunkRadius:.43,colliderRadius:.95,interactRadius:3.7,standSpot:[s[0]+.95,s[1],s[2]+2.05],labelAnchor:[s[0]+.1,s[1]+2.7,s[2]+.35],perchPosition:[s[0]+.19,s[1]+1.56,s[2]+.44],perchNormal:[.36,.04,.93],perchUp:[0,1,0],macroDistance:.62},oak:{id:"oak",nameZh:"\u8001\u9752\u525B\u6ADF",nameEn:"Ring-cupped Oak",habitatTag:"bark",position:e,rotY:-.45,trunkRadius:.65,colliderRadius:1.25,interactRadius:3.9,standSpot:[e[0]-1.15,e[1],e[2]+2.15],labelAnchor:[e[0]-.1,e[1]+2.8,e[2]+.55],perchPosition:[e[0]-.47,e[1]+1.54,e[2]+.93],perchNormal:[-.42,.05,.9],perchUp:[0,1,0],macroDistance:.64},log:{id:"log",nameZh:"\u82D4\u861A\u5012\u6728",nameEn:"Mossy Fallen Log",habitatTag:"moss",position:t,rotY:.18,trunkRadius:.44,colliderRadius:1.15,interactRadius:3.7,standSpot:[t[0]+.25,t[1],t[2]+2.05],labelAnchor:[t[0],t[1]+1.75,t[2]+.3],perchPosition:[t[0],t[1]+.92,t[2]+.43],perchNormal:[.02,.78,.62],perchUp:[.98,.05,-.18],macroDistance:.7},hollow:{id:"hollow",nameZh:"\u6EAA\u908A\u6A39\u6D1E",nameEn:"Streamside Hollow",habitatTag:"hollow",position:n,rotY:.6,trunkRadius:.52,colliderRadius:1.05,interactRadius:3.8,standSpot:[n[0]+1.55,n[1],n[2]+.55],labelAnchor:[n[0]+.2,n[1]+2.55,n[2]+.4],perchPosition:[n[0]+.27,n[1]+1.62,n[2]+.45],perchNormal:[.51,.04,.86],perchUp:[0,1,0],macroDistance:.62},lamp:{id:"lamp",nameZh:"\u6797\u9053\u8001\u6A1F",nameEn:"Lamplit Camphor",habitatTag:"lamp",position:i,rotY:-.75,trunkRadius:.48,colliderRadius:1.02,interactRadius:3.85,standSpot:[i[0]-.68,i[1],i[2]+1.75],labelAnchor:[i[0]-.15,i[1]+2.65,i[2]+.35],perchPosition:[i[0]-.23,i[1]+1.55,i[2]+.44],perchNormal:[-.46,.04,.89],perchUp:[0,1,0],macroDistance:.62}}}var gt=Py(),Hi=[gt.ash,gt.oak,gt.log,gt.hollow,gt.lamp],ul=class{scene;walkables=[];treeHitMeshes=[];streetlampLight;texturesToWarm=[];obstacles=[];walkGrid;streamMat;lampHaloSprite;trailheadHaloSprite;proximityRings;canopyMaterials=[];canopyOpacity=.9;treeTrunks={};treeTrunkMats={};treeTrunkOpacities={};treeCanopies={};treeCanopyMats={};treeCanopyOpacities={};tmpCamToPlayer=new R;tmpCamToObj=new R;tmpClosestPt=new R;chewMarkGroups={ash:new He,oak:new He,log:new He,hollow:new He,lamp:new He};baitVisualGroups={ash:new He,oak:new He,log:new He,hollow:new He,lamp:new He};clawScarGroups={ash:new He,oak:new He,log:new He,hollow:new He,lamp:new He};northLampHalo=null;constructor(e){this.scene=e;for(let i of Hi)this.obstacles.push({x:i.position[0],z:i.position[2],r:i.colliderRadius});this.obstacles.push({x:-3.35,z:-9,r:.72}),this.obstacles.push({x:-1.05,z:-9.4,r:.72});for(let i of[-1,1])for(let r of[-1,1])this.obstacles.push({x:Jn+i*(Kn-.1),z:Oi+r*(Vt-.12),r:.3});this.buildTerrain(),this.buildWindingTrail(),this.streamMat=this.buildMountainStream(),this.buildWoodenBridge();let t=this.buildStreetlamp();this.streetlampLight=t.light,this.lampHaloSprite=t.halo,this.northLampHalo=this.buildNorthCamphorLamp(),this.trailheadHaloSprite=this.buildTrailheadLantern(),this.buildCanopySilhouettesAndProps(),this.proximityRings=this.buildProximityRings();let n=i=>(r,o)=>{let a=this.resolveColliders(r,o,r,o,i);return Math.hypot(a.x-r,a.z-o)<.001};this.walkGrid=new hl(n(.46),n(mf),0,9.6)}resolveMovement(e,t,n,i){let{x:r,z:o}=this.resolveColliders(e,t,n,i,mf);return this.walkGrid.isConnected(r,o)||({x:r,z:o}=this.walkGrid.isConnected(e,t)?{x:e,z:t}:this.walkGrid.nearestConnected(e,t)),{x:r,z:o,surface:_f(r,o)?"wood":"gravel"}}resolveColliders(e,t,n,i,r){let o=we.clamp(n,-11.8,11.8),a=we.clamp(i,-12.2,11.6),h=Math.hypot(o/12.2,(a+.3)/12.4);if(h>1&&(o/=h,a=(a+.3)/h-.3),Math.abs(o-Jn)<=Kn-.18&&Math.abs(a-Oi)<=Vt+.4){let d=Un(o);Math.abs(a-d)<Fi(o)+.35&&(o=we.clamp(o,Jn-(Kn-.44),Jn+(Kn-.44)))}else{let d=Un(o),f=Fi(o)+.35+r*.85,g=a-d;if(Math.abs(g)<f){let v=Un(e),m=t>=v?1:-1;a=d+m*f}}for(let d of this.obstacles){let f=o-d.x,g=a-d.z,v=Math.hypot(f,g),m=d.r+r;if(v<m&&v>1e-4){let p=(m-v)/v;o+=f*p,a+=g*p}}return{x:o,z:a}}findPath(e,t,n,i){return this.walkGrid.findPath(e,t,n,i)}createSoftGlowTexture(e,t){let n=document.createElement("canvas");n.width=128,n.height=128;let i=n.getContext("2d"),r=i.createRadialGradient(64,64,2,64,64,62);r.addColorStop(0,e),r.addColorStop(.32,t),r.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=r,i.fillRect(0,0,128,128);let o=new an(n);return o.colorSpace=Ke,this.texturesToWarm.push(o),o}configurePbrTex(e,t,n,i,r){let o=e.load(t);return o.colorSpace=r?Ke:Nn,o.wrapS=In,o.wrapT=In,o.repeat.set(n,i),o.anisotropy=4,this.texturesToWarm.push(o),o}buildTerrain(){let e=new Xn,t=this.configurePbrTex(e,"assets/textures/forest_ground_diff.webp",12,12,!0),n=this.configurePbrTex(e,"assets/textures/forest_ground_nor.webp",12,12,!1),i=this.configurePbrTex(e,"assets/textures/forest_ground_rough.webp",12,12,!1),r=new kt(48,48,72,72);r.rotateX(-Math.PI/2);let o=r.attributes.position,a=new Float32Array(o.count*3);for(let h=0;h<o.count;h++){let u=o.getX(h),d=o.getZ(h),f=Gt(u,d);o.setY(h,f);let g=Math.abs(d-Un(u)),v=we.clamp(1-g/(Fi(u)+.8),0,1),m=we.clamp((Math.hypot(u,d)-10)/10,0,1),p=we.lerp(.36,.16,v)*(1-m*.45),x=we.lerp(.46,.24,v)*(1-m*.42),M=we.lerp(.42,.3,v)*(1-m*.38);a[h*3]=p,a[h*3+1]=x,a[h*3+2]=M}r.setAttribute("color",new Xe(a,3)),r.computeVertexNormals();let l=new Ye({map:t,normalMap:n,normalScale:new ce(1.05,1.05),roughnessMap:i,roughness:.94,metalness:0,vertexColors:!0}),c=new ge(r,l);c.name="HillsideGround",c.receiveShadow=!0,this.scene.add(c),this.walkables.push(c)}buildWindingTrail(){let e=[new R(0,0,11.4),new R(-1.4,0,8.2),new R(-3.4,0,5.6),new R(-1.2,0,2.4),new R(2.3,0,.6),new R(1.5,0,-2.3),new R(Jn,0,Oi+1.9),new R(Jn,0,Oi-1.9),new R(-1.5,0,-7.8),new R(-2.6,0,-10.2)],t=new Fr(e,!1,"catmullrom",.45),n=96,i=1.05,r=[],o=[],a=[];for(let M=0;M<=n;M++){let y=M/n,T=t.getPoint(y),A=t.getTangent(y),S=new R(-A.z,0,A.x).normalize(),b=Math.abs(T.z-Un(T.x))<Fi(T.x)*.85?-.18:.032,_=T.x-S.x*i,P=T.z-S.z*i,U=T.x+S.x*i,N=T.z+S.z*i;if(r.push(_,Gt(_,P)+b,P),r.push(U,Gt(U,N)+b,N),o.push(0,y),o.push(1,y),M<n){let D=M*2,z=D+1,O=D+2,j=D+3;a.push(D,z,O,z,j,O)}}let l=new at;l.setAttribute("position",new $e(r,3)),l.setAttribute("uv",new $e(o,2)),l.setIndex(a),l.computeVertexNormals();let c=new Xn,h=this.configurePbrTex(c,"assets/textures/trail_mud_diff.webp",1,11,!0),u=this.configurePbrTex(c,"assets/textures/trail_mud_nor.webp",1,11,!1),d=this.configurePbrTex(c,"assets/textures/trail_mud_rough.webp",1,11,!1),f=document.createElement("canvas");f.width=64,f.height=128;let g=f.getContext("2d"),v=g.createImageData(64,128);for(let M=0;M<128;M++){let y=M/127,T=we.smoothstep(y,0,.08)*we.smoothstep(1-y,0,.08);for(let A=0;A<64;A++){let S=A/63,C=we.smoothstep(S,0,.24)*we.smoothstep(1-S,0,.24),b=Math.round(230*C*T),_=(M*64+A)*4;v.data[_]=b,v.data[_+1]=b,v.data[_+2]=b,v.data[_+3]=255}}g.putImageData(v,0,0);let m=new an(f);m.wrapS=en,m.wrapT=en,m.repeat.set(1,1);let p=new Ye({map:h,normalMap:u,normalScale:new ce(.85,.85),roughnessMap:d,alphaMap:m,transparent:!0,depthWrite:!1,color:new ie(10127725),roughness:.94,metalness:0,polygonOffset:!0,polygonOffsetFactor:-1}),x=new ge(l,p);x.name="WindingTrail",x.receiveShadow=!0,this.scene.add(x),this.walkables.push(x)}buildMountainStream(){let n=[],i=[],r=[];for(let h=0;h<=96;h++){let u=h/96,d=we.lerp(-28,28,u),f=Un(d),g=Fi(d)+.35;for(let v=0;v<=10;v++){let m=v/10,p=f+(m-.5)*2*g;n.push(d,yf,p),i.push(u*10,m)}}let o=11;for(let h=0;h<96;h++)for(let u=0;u<10;u++){let d=h*o+u,f=d+1,g=d+o,v=g+1;r.push(d,f,g,f,v,g)}let a=new at;a.setAttribute("position",new $e(n,3)),a.setAttribute("uv",new $e(i,2)),a.setIndex(r),a.computeVertexNormals();let l=new rt({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uDeepColor:{value:new ie(599092)},uShallowColor:{value:new ie(1790562)},uMoonColor:{value:new ie(10216181)}},vertexShader:`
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
      `}),c=new ge(a,l);return c.renderOrder=1,this.scene.add(c),l}mergeStaticParts(e){let t=[],n=new De,i=new Zt,r=new Pt,o=new R,a=new R;for(let c of e){let h=c.geo.index?c.geo.toNonIndexed():c.geo.clone();h.attributes.normal||h.computeVertexNormals();for(let u of Object.keys(h.attributes))u!=="position"&&u!=="normal"&&u!=="uv"&&h.deleteAttribute(u);if(!h.attributes.uv){let u=h.attributes.position.count;h.setAttribute("uv",new Xe(new Float32Array(u*2),2))}o.set(...c.pos??[0,0,0]),r.set(...c.rot??[0,0,0]),i.setFromEuler(r),a.set(...c.scale??[1,1,1]),n.compose(o,i,a),h.applyMatrix4(n),t.push(h)}let l=ar(t,!1);for(let c of t)c.dispose();for(let c of e)c.geo.dispose();if(!l)throw new Error("mergeGeometries failed for static habitat parts");return l}buildWoodenBridge(){let e=new He;e.position.set(Jn,0,Oi);let t=new Ye({color:6047542,roughness:.88,metalness:.02}),n=new Ye({color:4141350,roughness:.92}),i=new Ye({color:9139542,roughness:.95}),r=[];for(let g of[-.95,.95])r.push({geo:new on(.16,.16,Vt*2.08),pos:[g,xs-.04,0]});let o=[],a=14;for(let g=0;g<a;g++){let v=g/(a-1),m=we.lerp(-Vt,Vt,v),p=Math.cos(m/Vt*(Math.PI*.48))*.14;o.push({geo:new on(Kn*1.92,.075,.27),pos:[(g%2===0?1:-1)*.015,xs+p,m],rot:[0,(g%3-1)*.012,0]})}let l=[],c=[-Vt+.12,0,Vt-.12];for(let g of[-Kn+.1,Kn-.1]){for(let v of c){let m=Math.cos(v/Vt*(Math.PI*.48))*.14;r.push({geo:new mt(.065,.075,1.05,8),pos:[g,xs+m+.42,v]})}l.push({geo:new mt(.036,.036,Vt*1.96,8),pos:[g,xs+.92,0],rot:[Math.PI/2,0,0]})}let h=new ge(this.mergeStaticParts(r),n);h.castShadow=!0,h.receiveShadow=!0,e.add(h);let u=new ge(this.mergeStaticParts(o),t);u.castShadow=!0,u.receiveShadow=!0,e.add(u);let d=new ge(this.mergeStaticParts(l),i);e.add(d);let f=new ge(new kt(Kn*1.9,Vt*2.1),new dt({visible:!1}));f.rotation.x=-Math.PI/2,f.position.set(0,xs+.12,0),e.add(f),this.walkables.push(f),this.scene.add(e)}buildStreetlamp(){let n=Gt(3.65,1.65);this.obstacles.push({x:3.65,z:1.65,r:.52});let i=new He;i.position.set(3.65,n,1.65);let r=new Ye({color:2239538,roughness:.55,metalness:.65,side:yt}),o=[-.46,4.46,.12],a=[0,-.25,Math.PI*.36],l=1.15,c=new R(0,l*.5,0).applyEuler(new Pt(...a)).add(new R(...o)),h=.18,u=.14,d=c.y-u*.5,f=c.y-u-h*.5+.02,g=f-.1,v=new ge(this.mergeStaticParts([{geo:new mt(.14,.19,.45,10),pos:[0,.22,0]},{geo:new mt(.055,.085,4.35,10),pos:[0,2.25,0]},{geo:new mt(.032,.038,l,8),pos:o,rot:a},{geo:new mt(.032,.048,u,8),pos:[c.x,d,c.z]},{geo:new zn(.34,h,16,1,!0),pos:[c.x,f,c.z]}]),r);v.castShadow=!0,i.add(v);let m=new dt({color:new ie(16765578).multiplyScalar(1.65)}),p=new ge(new ln(.11,12,10),m);p.position.set(c.x,g,c.z),i.add(p);let x=new Pn({map:this.createSoftGlowTexture("rgba(255, 224, 152, 0.78)","rgba(235, 158, 72, 0.24)"),transparent:!0,depthWrite:!1,blending:Lt}),M=new kn(x);M.position.set(c.x,g-.04,c.z),M.scale.set(2.9,2.9,1),i.add(M);let y=new Bi(16758888,11.5,13.5,1.6);return y.position.set(3.65+c.x,n+g-.22,1.65+c.z),this.scene.add(y),this.scene.add(i),{light:y,halo:M}}buildTrailheadLantern(){let n=Gt(1.55,9.45);this.obstacles.push({x:1.55,z:9.45,r:.34});let i=new He;i.position.set(1.55,n,9.45);let r=new Ye({color:4929578,roughness:.88}),o=new ge(this.mergeStaticParts([{geo:new mt(.065,.085,2.15,8),pos:[0,1.07,0]},{geo:new on(.55,.07,.07),pos:[-.24,1.98,0]},{geo:new zn(.16,.09,10),pos:[-.46,1.9,0]}]),r);o.castShadow=!0,i.add(o);let a=new dt({color:new ie(16763514).multiplyScalar(1.4)}),l=new ge(new mt(.11,.09,.28,10),a);l.position.set(-.46,1.72,0),i.add(l);let c=new Pn({map:this.createSoftGlowTexture("rgba(255, 212, 130, 0.72)","rgba(232, 148, 62, 0.20)"),transparent:!0,depthWrite:!1,blending:Lt}),h=new kn(c);return h.position.set(-.46,1.72,0),h.scale.set(1.85,1.85,1),i.add(h),this.scene.add(i),h}buildCanopySilhouettesAndProps(){let t=new st,i=new Xn().load("assets/textures/trees_atlas.webp");i.colorSpace=Ke,i.anisotropy=4,this.texturesToWarm.push(i);let r=new kt(1,1);r.translate(0,.5,0);let o=new Float32Array(42),a=new Float32Array(42);for(let h=0;h<42;h++)o[h]=h%8,a[h]=h%2===0?1:-1;r.setAttribute("aTile",new Ln(o,1)),r.setAttribute("aFlip",new Ln(a,1));let l=new Ye({map:i,alphaTest:.36,side:yt,roughness:.9,metalness:0,color:new ie(5009524),emissive:new ie(860713),emissiveIntensity:.42});l.onBeforeCompile=h=>{h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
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
          diffuseColor.a *= smoothstep(0.0, 0.12, vLocalY);`)},l.customProgramCacheKey=()=>"saplight-tree-billboard-v3";let c=new hi(r,l,42);c.frustumCulled=!1,c.name="BackgroundForestBillboards";for(let h=0;h<42;h++){let u=h/42*Math.PI*2+h%2*.07,d=Math.sin(u),f=d>.35?6.8*d:0,g=13.8+h%5*2.1+f,v=Math.cos(u)*g,m=-.5+Math.sin(u)*g,p=Gt(v,m)-1.05,x=h%8>=4,M=(x?7.8:9.2)+h%4*1.4,y=M*(x?1.12:.88);t.position.set(v,p,m),t.rotation.set(0,0,0),t.scale.set(y,M,1),t.updateMatrix(),c.setMatrixAt(h,t.matrix)}c.instanceMatrix.needsUpdate=!0,this.scene.add(c);for(let[h,u,d]of gf)vf(h,u,.25)||this.obstacles.push({x:h,z:u,r:.6*d})}buildNorthCamphorLamp(){let n=Gt(3,-6.8);this.obstacles.push({x:3,z:-6.8,r:.28});let i=new He;i.position.set(3,n,-6.8);let r=new Ye({color:2107952,roughness:.55,metalness:.62,side:yt}),o=[.36,3.52,-.22],a=[0,.48,-Math.PI*.38],l=.92,c=new R(0,l*.5,0).applyEuler(new Pt(...a)).add(new R(...o)),h=.15,u=.13,d=c.y-u*.5,f=c.y-u-h*.5+.02,g=f-.09,v=new ge(this.mergeStaticParts([{geo:new mt(.11,.15,.36,10),pos:[0,.18,0]},{geo:new mt(.045,.068,3.45,10),pos:[0,1.8,0]},{geo:new mt(.028,.032,l,8),pos:o,rot:a},{geo:new mt(.026,.042,u,8),pos:[c.x,d,c.z]},{geo:new zn(.28,h,14,1,!0),pos:[c.x,f,c.z]}]),r);v.castShadow=!0,i.add(v);let m=new ge(new ln(.095,12,10),new dt({color:new ie(16769188).multiplyScalar(1.55)}));m.position.set(c.x,g,c.z),i.add(m);let p=new kn(new Pn({map:this.createSoftGlowTexture("rgba(255, 232, 172, 0.72)","rgba(232, 168, 86, 0.22)"),transparent:!0,depthWrite:!1,blending:Lt}));p.position.set(c.x,g-.02,c.z),p.scale.set(2.5,2.5,1),i.add(p);let x=new Bi(16763782,9.5,11.5,1.55);return x.position.set(3+c.x,n+g-.23,-6.8+c.z),this.scene.add(x),this.scene.add(i),p}async loadRealProps(e){let t=new st;try{let n=await e.loadAsync("assets/models/rocks_moss.glb"),i=[];n.scene.traverse(o=>{o instanceof ge&&i.push(o)});let r=[...gf];i.forEach((o,a)=>{let l=r.filter(u=>u[3]%i.length===a);if(l.length===0)return;let c=o.material.clone();c.color.setHex(6189170),c.roughness=.92;let h=new hi(o.geometry,c,l.length);h.castShadow=!0,h.receiveShadow=!0,l.forEach(([u,d,f],g)=>{t.position.set(u,Gt(u,d)-.08*f,d),t.rotation.set(.08,u*1.7+d,-.05),t.scale.set(f*1.1,f*.92,f),t.updateMatrix(),h.setMatrixAt(g,t.matrix)}),h.instanceMatrix.needsUpdate=!0,this.scene.add(h)})}catch{}try{let n=await e.loadAsync("assets/models/fern_02.glb"),i=[];n.scene.traverse(o=>{o instanceof ge&&i.push(o)});let r=[[-6.5,5.8,1.35],[-4.1,3.3,1.15],[-2.8,7.6,1.25],[2.4,8.1,1.3],[6.2,.9,1.35],[4.1,-1.8,1.2],[-3.2,-3.4,1.15],[3.2,-2.1,1.1],[-3.8,-8.5,1.4],[-.4,-9.8,1.2],[2.4,-8.1,1.3],[-5.2,-1.2,1.35],[-1.8,6.2,1],[1.9,4.9,1.05],[5.8,-2.5,1.2],[-6.4,-9.6,1.3],[-4.5,8.8,1.25],[4.7,4.5,1.15]].filter(([o,a])=>!vf(o,a,.5));i.forEach((o,a)=>{let l=r.filter((u,d)=>d%i.length===a);if(l.length===0)return;let c=o.material.clone();c.side=yt,c.color.setHex(5270364),c.roughness=.84;let h=new hi(o.geometry,c,l.length);h.receiveShadow=!0,l.forEach(([u,d,f],g)=>{t.position.set(u,Gt(u,d)-.02,d),t.rotation.set(0,u*2.1+d*1.3,0);let v=f*(a===0?1.15:1.55);t.scale.set(v,v,v),t.updateMatrix(),h.setMatrixAt(g,t.matrix)}),h.instanceMatrix.needsUpdate=!0,this.scene.add(h)})}catch{}}buildLeafCanopyCluster(e,t,n,i){let r=new He;r.name="OrganicCanopyGroup";let o=9,a=[];for(let c=0;c<o;c++){let h=c/o*Math.PI*2+i*.7,u=c%3;a.push({geo:new kt(e*2.1,e*1.8),pos:[Math.cos(h)*e*(u===0?.2:.48),t+(u-1)*e*.34,Math.sin(h)*e*(u===0?.2:.48)],rot:[u===0?-Math.PI*.38:-.25+c%2*.3,h+Math.PI*.5,Math.sin(c*1.7+i)*.25]})}let l=new ge(this.mergeStaticParts(a),n);return l.name=`CanopyCluster_${i}`,l.castShadow=!1,l.receiveShadow=!0,r.add(l),r}buildProximityRings(){let e={};for(let t of Hi){let n=new as(t.colliderRadius+.25,t.colliderRadius+.42,36);n.rotateX(-Math.PI/2);let i=new dt({color:15381604,transparent:!0,opacity:.16,depthWrite:!1,blending:Lt}),r=new ge(n,i);r.position.set(t.position[0],t.position[1]+.05,t.position[2]),r.renderOrder=2,this.scene.add(r),e[t.id]=r}return e}createSapTexture(){let e=document.createElement("canvas");e.width=128,e.height=256;let t=e.getContext("2d");t.clearRect(0,0,128,256);let n=t.createRadialGradient(64,72,3,64,82,34);n.addColorStop(0,"rgba(92, 36, 4, 0.92)"),n.addColorStop(.55,"rgba(64, 24, 3, 0.68)"),n.addColorStop(1,"rgba(38, 14, 2, 0.0)"),t.fillStyle=n,t.beginPath(),t.ellipse(64,78,26,36,.08,0,Math.PI*2),t.fill();let i=[[63,44,9.5,168,.94],[45,76,5.5,122,.84],[81,66,6.2,134,.86],[54,118,4.5,96,.78],[72,108,4.2,104,.76]];for(let[o,a,l,c,h]of i){let u=t.createLinearGradient(o,a,o,a+c);u.addColorStop(0,`rgba(68, 26, 3, ${h*.55})`),u.addColorStop(.3,`rgba(98, 40, 5, ${h*.92})`),u.addColorStop(.84,`rgba(116, 48, 6, ${h})`),u.addColorStop(1,"rgba(62, 22, 2, 0.0)"),t.fillStyle=u,t.beginPath(),t.moveTo(o-l*.45,a),t.bezierCurveTo(o-l*.8,a+c*.3,o-l*.3,a+c*.72,o-l*.65,a+c*.9),t.arc(o,a+c*.92,l*.65,Math.PI,0,!0),t.bezierCurveTo(o+l*.35,a+c*.7,o+l*.75,a+c*.34,o+l*.45,a),t.closePath(),t.fill(),t.fillStyle=`rgba(218, 138, 46, ${h*.24})`,t.beginPath(),t.ellipse(o-l*.14,a+c*.86,l*.22,l*.38,.1,0,Math.PI*2),t.fill()}let r=new an(e);return r.colorSpace=Ke,this.texturesToWarm.push(r),r}createChewScarTexture(){let e=document.createElement("canvas");e.width=128,e.height=128;let t=e.getContext("2d");t.clearRect(0,0,128,128);let n=t.createRadialGradient(64,64,8,64,64,52);n.addColorStop(0,"rgba(54, 34, 18, 0.78)"),n.addColorStop(.55,"rgba(42, 26, 14, 0.46)"),n.addColorStop(1,"rgba(28, 18, 10, 0.0)"),t.fillStyle=n,t.beginPath(),t.ellipse(64,64,46,38,-.15,0,Math.PI*2),t.fill();let i=[[44,52,22,4.2,-.22],[66,46,26,4.8,.14],[56,66,28,5,-.08],[74,72,20,3.8,.24],[48,78,18,3.4,-.18]];for(let[o,a,l,c,h]of i){t.save(),t.translate(o,a),t.rotate(h);let u=t.createLinearGradient(-l*.5,0,l*.5,0);u.addColorStop(0,"rgba(92, 68, 42, 0.0)"),u.addColorStop(.25,"rgba(128, 98, 64, 0.76)"),u.addColorStop(.55,"rgba(146, 114, 76, 0.84)"),u.addColorStop(.85,"rgba(104, 76, 48, 0.62)"),u.addColorStop(1,"rgba(72, 50, 30, 0.0)"),t.fillStyle=u,t.beginPath(),t.ellipse(0,0,l*.55,c*.5,0,0,Math.PI*2),t.fill(),t.restore()}let r=new an(e);return r.colorSpace=Ke,this.texturesToWarm.push(r),r}createTrunkHuggingPatch(e,t,n,i=.004){let r=new kt(e,t,12,16),o=r.attributes.position;for(let a=0;a<o.count;a++){let l=o.getX(a),c=o.getY(a),h=-(l*l)/(2*n),u=Math.sin(l*26+c*14)*.0018;o.setZ(a,h+i+u)}return r.computeVertexNormals(),r}createClawScarTexture(){let e=document.createElement("canvas");e.width=128,e.height=128;let t=e.getContext("2d");t.clearRect(0,0,128,128),t.strokeStyle="rgba(202, 168, 122, 0.78)",t.lineCap="round";let n=[[28,24,92,92,3.2],[42,18,102,76,2.6],[20,44,78,104,2.4]];for(let[r,o,a,l,c]of n)t.lineWidth=c,t.beginPath(),t.moveTo(r,o),t.lineTo(a,l),t.stroke();let i=new an(e);return i.colorSpace=Ke,this.texturesToWarm.push(i),i}createBaitTexture(){let e=document.createElement("canvas");e.width=128,e.height=128;let t=e.getContext("2d");t.clearRect(0,0,128,128);let n=t.createRadialGradient(64,62,6,64,62,52);n.addColorStop(0,"rgba(255, 212, 108, 0.96)"),n.addColorStop(.55,"rgba(218, 142, 42, 0.85)"),n.addColorStop(1,"rgba(130, 68, 14, 0.0)"),t.fillStyle=n,t.beginPath(),t.ellipse(64,62,44,34,-.1,0,Math.PI*2),t.fill();let i=new an(e);return i.colorSpace=Ke,this.texturesToWarm.push(i),i}buildProceduralTrunkHabitat(e,t,n){let i=new He;i.name=`Habitat_${e}`;let r=gt[e],o=[{geo:new mt(r.trunkRadius*.72,r.trunkRadius*1.15,5.1,14),pos:[0,2.45,0]}];for(let h=0;h<4;h++){let u=h/4*Math.PI*2+.4;o.push({geo:new zn(r.trunkRadius*.34,1.35,8),pos:[Math.cos(u)*r.trunkRadius*.95,.25,Math.sin(u)*r.trunkRadius*.95],rot:[Math.sin(u)*.65,0,-Math.cos(u)*.65]})}if(e==="hollow"){o.push({geo:new Or(.22,.068,8,16),pos:[.05,1.06,r.trunkRadius*1.085],scale:[.88,1.28,.85]});let h=new ge(new os(.21,14),new dt({color:263945}));h.position.set(.05,1.06,r.trunkRadius*1.078),h.scale.set(.84,1.24,1),i.add(h)}let a=new ge(this.mergeStaticParts(o),t);a.name=`TrunkMesh_${e}`,a.castShadow=!0,a.receiveShadow=!0,i.add(a);let l=n.clone();l.onBeforeCompile=n.onBeforeCompile,l.customProgramCacheKey=n.customProgramCacheKey,this.canopyMaterials.push(l),this.treeCanopyMats[e]=l,this.treeCanopyOpacities[e]=this.canopyOpacity;let c=this.buildLeafCanopyCluster(e==="lamp"?2.55:2.35,4.6,l,e==="lamp"?5:7);return this.treeCanopies[e]=c,i.add(c),i}async loadTrees(e){let t=[["ash","assets/models/tree_ash.glb"],["oak","assets/models/tree_oak.glb"],["log","assets/models/tree_log.glb"],["hollow",null],["lamp",null]],n=this.createSapTexture(),i=this.createChewScarTexture(),r=this.createClawScarTexture(),o=this.createBaitTexture(),a=new Ct({map:n,color:16777215,emissive:2756610,emissiveIntensity:.14,roughness:.05,metalness:.02,clearcoat:1,clearcoatRoughness:.03,transparent:!0,opacity:.92,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),l=new Ye({map:i,color:14207152,roughness:.92,metalness:0,transparent:!0,opacity:.84,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),c=new Ye({map:r,roughness:.88,metalness:0,transparent:!0,opacity:.9,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),h=new Ct({map:o,color:16777215,emissive:12744734,emissiveIntensity:.25,roughness:.1,clearcoat:1,transparent:!0,opacity:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}),u=new dt({visible:!1}),d=new Xn,f=d.load("assets/textures/foliage_cluster.webp");f.colorSpace=Ke,this.texturesToWarm.push(f);let g=new Ye({map:f,alphaTest:.22,transparent:!0,opacity:this.canopyOpacity,depthWrite:!0,side:yt,roughness:.88,metalness:0,color:new ie(5667438)});g.onBeforeCompile=x=>{x.fragmentShader=x.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
        #ifdef USE_MAP
          float edgeU = smoothstep(0.0, 0.1, vMapUv.x) * smoothstep(1.0, 0.9, vMapUv.x);
          float edgeV = smoothstep(0.0, 0.1, vMapUv.y) * smoothstep(1.0, 0.9, vMapUv.y);
          diffuseColor.a *= edgeU * edgeV;
        #endif`)},g.customProgramCacheKey=()=>"saplight-canopy-edgefade-v1";let v=new Ye({map:this.configurePbrTex(d,"assets/textures/bark_oak_diff.webp",2,3,!0),normalMap:this.configurePbrTex(d,"assets/textures/bark_oak_nor.webp",2,3,!1),normalScale:new ce(1.15,1.15),roughnessMap:this.configurePbrTex(d,"assets/textures/bark_oak_rough.webp",2,3,!1),color:new ie(8945010),roughness:.92,metalness:0}),m=new Ye({map:this.configurePbrTex(d,"assets/textures/bark_ash_diff.webp",2,3,!0),normalMap:this.configurePbrTex(d,"assets/textures/bark_ash_nor.webp",2,3,!1),normalScale:new ce(.95,.95),roughnessMap:this.configurePbrTex(d,"assets/textures/bark_ash_rough.webp",2,3,!1),color:new ie(8160382),roughness:.88,metalness:0}),p=new Ye({map:this.configurePbrTex(d,"assets/textures/bark_camphor_diff.webp",2,3,!0),normalMap:this.configurePbrTex(d,"assets/textures/bark_camphor_nor.webp",2,3,!1),normalScale:new ce(1.1,1.1),roughnessMap:this.configurePbrTex(d,"assets/textures/bark_camphor_rough.webp",2,3,!1),color:new ie(9076336),roughness:.92,metalness:0});await Promise.all([this.loadRealProps(e),...t.map(async([x,M])=>{let y=gt[x],T;if(M){let xe=await e.loadAsync(M);if(x==="ash"||x==="oak"){let Ae=[],G=[];xe.scene.traverse($=>{if($ instanceof ge){if($.name.toLowerCase().includes("canopy")){Ae.push($);return}G.push($)}});for(let $ of Ae)$.removeFromParent();xe.scene.updateMatrixWorld(!0);let ne=G.map($=>{let me=$.geometry.clone();return me.applyMatrix4($.matrixWorld),{geo:me}});T=new He,T.name=`MergedTree_${x}`;let ve=(x==="ash"?m:v).clone(),ae=new ge(this.mergeStaticParts(ne),ve);ae.castShadow=!0,ae.receiveShadow=!0,T.add(ae),this.treeTrunks[x]=ae,this.treeTrunkMats[x]=ve,this.treeTrunkOpacities[x]=1;let L=g.clone();L.onBeforeCompile=g.onBeforeCompile,L.customProgramCacheKey=g.customProgramCacheKey,this.canopyMaterials.push(L),this.treeCanopyMats[x]=L,this.treeCanopyOpacities[x]=this.canopyOpacity;let Z=x==="ash"?this.buildLeafCanopyCluster(2.3,4.6,L,1):this.buildLeafCanopyCluster(2.9,4.9,L,3);this.treeCanopies[x]=Z,T.add(Z)}else{T=xe.scene;let Ae=[];T.traverse(G=>{if(G instanceof ge){if(G.name.toLowerCase().includes("canopy")){Ae.push(G);return}G.castShadow=!0,G.receiveShadow=!0;let ne=G.material.clone();ne.normalMap=v.normalMap,ne.normalScale=new ce(.75,.75),G.material=ne}});for(let G of Ae)G.removeFromParent()}}else{let xe=(x==="lamp"?p:v).clone();T=this.buildProceduralTrunkHabitat(x,xe,g);let Ae=T.getObjectByName(`TrunkMesh_${x}`);Ae&&(this.treeTrunks[x]=Ae,this.treeTrunkMats[x]=xe,this.treeTrunkOpacities[x]=1)}T.position.set(y.position[0],y.position[1],y.position[2]),T.rotation.y=y.rotY,this.scene.add(T);let A=new ge(new mt(y.colliderRadius*1.15,y.colliderRadius*1.25,x==="log"?1.8:3.8,12),u);A.position.set(y.position[0],y.position[1]+(x==="log"?.9:1.9),y.position[2]),A.userData={treeId:x},this.scene.add(A),this.treeHitMeshes.push(A);let S=new He,C=new R(...y.perchPosition),b=new R(...y.perchNormal).normalize(),_=new R(...y.perchUp).normalize(),P=new R().crossVectors(_,b).normalize(),U=new R().crossVectors(b,P).normalize(),N=new De().makeBasis(P,U,b);S.position.copy(C).addScaledVector(b,.002),S.quaternion.setFromRotationMatrix(N);let D=new ge(this.mergeStaticParts([{geo:this.createTrunkHuggingPatch(.24,.42,y.trunkRadius,.005),pos:[0,.14,0]},{geo:this.createTrunkHuggingPatch(.14,.28,y.trunkRadius,.004),pos:[-.085,.08,-.008],rot:[0,0,.08]}]),a);S.add(D),this.scene.add(S);let z=this.chewMarkGroups[x];z.position.copy(C).addScaledVector(b,.003),z.quaternion.setFromRotationMatrix(N);let O=new ge(this.createTrunkHuggingPatch(.2,.18,y.trunkRadius,.006),l);O.position.set(.01,.19,0),z.add(O),z.visible=!1,this.scene.add(z);let j=this.clawScarGroups[x];j.position.copy(C).addScaledVector(b,.004),j.quaternion.setFromRotationMatrix(N);let X=new ge(this.createTrunkHuggingPatch(.24,.24,y.trunkRadius,.007),c);X.position.set(-.07,-.05,0),j.add(X),j.visible=!1,this.scene.add(j);let V=this.baitVisualGroups[x];V.position.copy(C).addScaledVector(b,.004),V.quaternion.setFromRotationMatrix(N);let re=new ge(this.createTrunkHuggingPatch(.18,.14,y.trunkRadius,.008),h);re.position.set(.15,-.22,0),V.add(re);let le=new kn(new Pn({map:this.createSoftGlowTexture("rgba(255, 214, 112, 0.44)","rgba(232, 152, 48, 0.12)"),transparent:!0,depthWrite:!1,blending:Lt}));le.position.set(.15,-.22,.03),le.scale.set(.36,.36,1),V.add(le),V.visible=!1,this.scene.add(V)})])}setChewMarks(e){for(let t of St)this.chewMarkGroups[t].visible=!!e[t]}updateClawScarVisuals(e){for(let t of St)this.clawScarGroups[t].visible=(e[t]??0)>0}updateBaitVisuals(e){let t={banana:14458930,pineapple:15107112,rice_wine:16765562};for(let n of St){let i=e[n],r=this.baitVisualGroups[n];if(r.visible=!!(i&&i.nightsLeft>0),i){let o=r.children[0];o&&o.material instanceof Ct&&o.material.emissive.setHex(t[i.baitId])}}}update(e,t,n,i=!1,r=1/60,o,a){this.streamMat.uniforms.uTime.value=e;let l=i?.18:n?.72:.9;this.canopyOpacity=we.lerp(this.canopyOpacity,l,1-Math.exp(-r*(i?7.5:3.2)));let c=!!(o&&a&&!n&&!i),h=0;c&&o&&a&&(this.tmpCamToPlayer.subVectors(a,o),this.tmpCamToPlayer.y+=.95,h=Math.max(.001,this.tmpCamToPlayer.lengthSq()));let u=1-Math.exp(-r*8);for(let f of St){let g=this.treeCanopyMats[f];if(g){let m=l;if(c&&o&&a){let M=gt[f];this.tmpCamToObj.set(M.position[0]-o.x,M.position[1]+4.4-o.y,M.position[2]-o.z);let y=we.clamp(this.tmpCamToObj.dot(this.tmpCamToPlayer)/h,.05,.95);this.tmpClosestPt.copy(o).addScaledVector(this.tmpCamToPlayer,y),Math.hypot(M.position[0]-this.tmpClosestPt.x,M.position[2]-this.tmpClosestPt.z)<3.2&&y>.05&&y<.95&&(m=Math.min(m,.14))}let p=this.treeCanopyOpacities[f]??l,x=we.lerp(p,m,u);this.treeCanopyOpacities[f]=x,g.opacity=x,g.alphaTest=.22*(x/.9),g.depthWrite=x>.55}let v=this.treeTrunkMats[f];if(v){let m=1;if(c&&o&&a){let y=gt[f];this.tmpCamToObj.set(y.position[0]-o.x,y.position[1]+1.8-o.y,y.position[2]-o.z);let T=this.tmpCamToObj.dot(this.tmpCamToPlayer)/h;T>.05&&T<.92&&(this.tmpClosestPt.copy(o).addScaledVector(this.tmpCamToPlayer,T),Math.hypot(y.position[0]-this.tmpClosestPt.x,y.position[2]-this.tmpClosestPt.z)<1.8&&(m=.22))}let p=this.treeTrunkOpacities[f]??1,x=we.lerp(p,m,u);this.treeTrunkOpacities[f]=x;let M=x<.985;v.transparent!==M&&(v.transparent=M,v.needsUpdate=!0),v.opacity=M?x:1,v.depthWrite=x>.85}}let d=.96+.04*Math.sin(e*2.1);this.lampHaloSprite.scale.set(2.9*d,2.9*d,1),this.northLampHalo&&this.northLampHalo.scale.set(2.5*d,2.5*d,1),this.trailheadHaloSprite.scale.set(1.85*d,1.85*d,1);for(let f of Hi){let g=this.proximityRings[f.id],v=g.material;if(n)v.opacity=0;else if(t===f.id){v.opacity=.42+.18*Math.sin(e*3.4);let m=1+.04*Math.sin(e*3.4);g.scale.set(m,m,1)}else v.opacity=.12+.04*Math.sin(e*1.6+f.position[0]),g.scale.set(1,1,1)}}};var dl=56,fl=class{scene;loader;callbacks;runtimes=new Map;hitMeshes=[];trailGeo;trailPositions=new Float32Array(dl*3);trailAlphas=new Float32Array(dl);trailWriteIdx=0;trailEmitAccum=0;captureTarget=null;captureProgress=0;holdingCapture=!1;moonWarinessBonus=0;entryGraceTimer=0;constructor(e,t,n){this.scene=e,this.loader=t,this.callbacks=n,this.trailGeo=new at,this.trailGeo.setAttribute("position",new Xe(this.trailPositions,3)),this.trailGeo.setAttribute("aAlpha",new Xe(this.trailAlphas,1));let i=new rt({transparent:!0,depthWrite:!1,blending:Lt,vertexShader:`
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
      `}),r=new ui(this.trailGeo,i);r.frustumCulled=!1,r.renderOrder=5,this.scene.add(r)}createWingGlowSprite(){let e=document.createElement("canvas");e.width=64,e.height=64;let t=e.getContext("2d"),n=t.createRadialGradient(32,32,2,32,32,30);n.addColorStop(0,"rgba(255, 224, 140, 0.95)"),n.addColorStop(.45,"rgba(235, 162, 68, 0.42)"),n.addColorStop(1,"rgba(235, 162, 68, 0.0)"),t.fillStyle=n,t.fillRect(0,0,64,64);let i=new an(e);i.colorSpace=Ke;let r=new Pn({map:i,transparent:!0,depthWrite:!1,blending:Lt}),o=new kn(r);return o.scale.set(.85,.85,1),o.visible=!1,o}startEntryGrace(e=3){this.entryGraceTimer=Math.max(this.entryGraceTimer,e)}async loadBeetles(e){let t=Array.from(new Set(xt.map(l=>sn[l].modelPath))),n=new Map;await Promise.all(t.map(async l=>{let c=await this.loader.loadAsync(l);n.set(l,c.scene)}));let i=new ln(.32,12,10),r=new dt({visible:!1}),o=new kt(.19,.095);o.translate(.095,0,0);let a=new dt({color:new ie(16176266).multiplyScalar(1.35),transparent:!0,opacity:.72,side:yt,depthWrite:!1});for(let l of xt){let c=sn[l],h=n.get(c.modelPath),u=new He;u.name=`Beetle_${l}`;let d=h.clone(!0);d.scale.setScalar(c.scale),d.rotation.x=Math.PI/2,d.updateMatrixWorld(!0);let g=-new tn().setFromObject(d).min.z-.008;d.position.z=g,u.add(d);let v=[],m=[],p=new ie(c.tintHex);d.traverse(P=>{if(P instanceof ge){P.castShadow=!1,P.receiveShadow=!0;let U=P.material,N=!!P.geometry.attributes.color;if(U){let D=U.name==="CrimsonRim"||l==="crimson_edge",z=U.name==="BrokenTip",O=new Ct({color:N?p.clone():U.color.clone().multiply(p),map:U.map??null,roughnessMap:U.roughnessMap??null,normalMap:U.normalMap??null,vertexColors:N,roughness:z?.68:N?.32:.28,metalness:c.rarity==="apex"?.2:.08,clearcoat:z?.08:c.rarity==="apex"?.92:.8,clearcoatRoughness:z?.55:.12,emissive:new ie(c.emissiveHex),emissiveIntensity:c.emissiveIntensity});P.material=O,D&&U.name==="CrimsonRim"?m.push(O):z||v.push(O)}}});let x=this.createWingGlowSprite();x.position.set(0,0,g+.08),u.add(x);let M=new ge(i,r);M.position.set(0,.02,g+.06),M.userData={beetleId:l},u.add(M),this.hitMeshes.push(M);let y=d.getObjectByName("HeadGroup")??null,T=d.getObjectByName("LegsGroup")??null,A=d.getObjectByName("LeftElytron")??null,S=d.getObjectByName("RightElytron")??null,C=d.getObjectByName("LeftWing")??null,b=d.getObjectByName("RightWing")??null;if(!C&&!b){let P=new ge(o,a);P.position.set(-.015,-.01,g+.095),P.scale.x=-1,u.add(P);let U=new ge(o,a);U.position.set(.015,-.01,g+.095),u.add(U),C=P,b=U}C&&(C.visible=!1),b&&(b.visible=!1);let _={id:l,root:u,modelRoot:d,headGroup:y,legsGroup:T,leftElytron:A,rightElytron:S,leftWing:C,rightWing:b,wingGlowSprite:x,hitSphere:M,shellMaterials:v,crimsonMaterials:m,behavior:"FEEDING",alertness:0,lightSensitivity:c.lightSensitivity,skittishness:c.skittishness,baseHeadRotX:y?y.rotation.x:0,baseModelRotX:Math.PI/2,baseModelPosZ:g,baseEmissiveHex:c.emissiveHex,baseEmissiveIntensity:c.emissiveIntensity,fleeTimer:0,fleeDuration:2.35,fleeStartPos:new R,fleeEndPos:new R,fleeTargetTree:e[l].treeId??"ash",animTime:Math.random()*10};this.runtimes.set(l,_),this.scene.add(u)}this.syncFromSave(e)}setMoonWarinessBonus(e){this.moonWarinessBonus=e}getBeetleAtTree(e,t){for(let n of xt){let i=t[n],r=this.runtimes.get(n);if(i.location==="wild"&&i.treeId===e&&r&&r.behavior!=="FLED")return n}return null}placeOnTree(e,t){let n=this.runtimes.get(e);if(!n)return;let i=gt[t],r=new R(...i.perchPosition),o=new R(...i.perchNormal).normalize(),a=new R(...i.perchUp).normalize(),l=new R().crossVectors(a,o).normalize(),c=new R().crossVectors(o,l).normalize(),h=new De().makeBasis(l,c,o);n.root.visible=!0,n.root.position.copy(r),n.root.quaternion.setFromRotationMatrix(h),n.root.rotateZ(e.length%2===0?-.07:.09),n.modelRoot.rotation.set(n.baseModelRotX,0,0),n.modelRoot.position.z=n.baseModelPosZ,n.behavior="FEEDING",n.alertness=0,n.fleeTimer=0,n.wingGlowSprite.visible=!1,n.leftWing&&(n.leftWing.visible=!1),n.rightWing&&(n.rightWing.visible=!1),n.leftElytron&&n.leftElytron.rotation.set(0,0,0),n.rightElytron&&n.rightElytron.rotation.set(0,0,0)}syncFromSave(e){for(let t of xt){let n=e[t],i=this.runtimes.get(t);i&&(n.location==="wild"&&n.treeId?(this.placeOnTree(t,n.treeId),i.alertness=Math.min(.28,n.wariness*.22)):(i.root.visible=!1,i.behavior="FEEDING",i.alertness=0,i.fleeTimer=0,i.wingGlowSprite.visible=!1,i.leftWing&&(i.leftWing.visible=!1),i.rightWing&&(i.rightWing.visible=!1)))}this.captureTarget=null,this.captureProgress=0,this.holdingCapture=!1}syncSingle(e,t){let n=this.runtimes.get(e);n&&(t.location==="wild"&&t.treeId?(this.placeOnTree(e,t.treeId),n.alertness=Math.min(.28,t.wariness*.22)):(n.root.visible=!1,n.behavior="FEEDING",n.alertness=0,n.fleeTimer=0,n.wingGlowSprite.visible=!1,n.leftWing&&(n.leftWing.visible=!1),n.rightWing&&(n.rightWing.visible=!1)),this.captureTarget===e&&(this.captureTarget=null,this.captureProgress=0,this.holdingCapture=!1))}getWorldPosition(e){let t=this.runtimes.get(e);return t?t.root.position.clone():new R}getBehavior(e){return this.runtimes.get(e)?.behavior??"FEEDING"}getAlertness(e){return this.runtimes.get(e)?.alertness??0}setCaptureTarget(e){this.captureTarget=e,this.captureProgress=0,this.holdingCapture=!1}resetAlertness(e){let t=this.runtimes.get(e);t&&(t.alertness=0,t.behavior="FEEDING")}setHoldingCapture(e){this.holdingCapture=e}getCaptureProgress(){return this.captureProgress}pickUnoccupiedTree(e,t,n){let i=new Set;for(let a of xt){if(a===t)continue;let l=n[a];l.location==="wild"&&l.treeId&&i.add(l.treeId)}let o=St.filter(a=>a!==e).filter(a=>!i.has(a));return o.length>0?o[Math.floor(Math.random()*o.length)]:null}triggerFlee(e,t){if(e.behavior==="FLED")return;let n=t[e.id].treeId??"ash",i=this.pickUnoccupiedTree(n,e.id,t);if(e.behavior="FLED",e.alertness=1,e.fleeTimer=0,e.fleeStartPos.copy(e.root.position),e.fleeTargetTree=i,i)e.fleeEndPos.set(...gt[i].perchPosition);else{let r=e.id.length%2===0?1:-1;e.fleeEndPos.set(e.fleeStartPos.x+r*11.5,e.fleeStartPos.y+6.5,Math.min(-15.5,e.fleeStartPos.z-9.5))}e.wingGlowSprite.visible=!0,e.leftWing&&(e.leftWing.visible=!0),e.rightWing&&(e.rightWing.visible=!0),this.captureTarget===e.id&&(this.captureProgress=0,this.holdingCapture=!1),this.callbacks.onFled(e.id,n,i,e.fleeStartPos.clone())}update(e,t,n,i,r,o=null){r&&this.entryGraceTimer>0&&(this.entryGraceTimer=Math.max(0,this.entryGraceTimer-e));for(let l=0;l<dl;l++)this.trailAlphas[l]=Math.max(0,this.trailAlphas[l]-e*.62);let a=new R;for(let l of this.runtimes.values()){let c=n[l.id];if(!l.root.visible||c.location!=="wild"||!c.treeId&&l.behavior!=="FLED")continue;if(l.animTime+=e,l.behavior==="FLED"){l.fleeTimer+=e;let M=Math.min(1,l.fleeTimer/l.fleeDuration),y=M<.5?2*M*M:1-Math.pow(-2*M+2,2)/2,T=new R().lerpVectors(l.fleeStartPos,l.fleeEndPos,y);T.y+=Math.sin(y*Math.PI)*4.35;let A=l.id.length%2===0?1:-1;T.x+=Math.sin(y*Math.PI)*1.15*A;let S=Math.min(1,y+.02),C=new R().lerpVectors(l.fleeStartPos,l.fleeEndPos,S);C.y+=Math.sin(S*Math.PI)*4.35,C.x+=Math.sin(S*Math.PI)*1.15*A,l.root.position.copy(T),l.root.lookAt(C),l.leftElytron&&(l.leftElytron.rotation.z=-.62,l.leftElytron.rotation.x=.28),l.rightElytron&&(l.rightElytron.rotation.z=.62,l.rightElytron.rotation.x=.28);let b=Math.sin(l.animTime*95)*.58;l.leftWing&&(l.leftWing.rotation.z=-.95+b),l.rightWing&&(l.rightWing.rotation.z=.95-b);let _=1.05+.4*Math.sin(l.animTime*42);if(l.wingGlowSprite.scale.set(1.55*_,1.55*_,1),this.trailEmitAccum+=e,this.trailEmitAccum>=.024){this.trailEmitAccum=0;let P=this.trailWriteIdx%dl;this.trailPositions[P*3]=T.x+(Math.random()-.5)*.14,this.trailPositions[P*3+1]=T.y+(Math.random()-.5)*.14,this.trailPositions[P*3+2]=T.z+(Math.random()-.5)*.14,this.trailAlphas[P]=1,this.trailWriteIdx++}this.callbacks.onFleeFlightProgress?.(l.id,T),M>=1&&(l.fleeTargetTree?this.placeOnTree(l.id,l.fleeTargetTree):(l.root.visible=!1,l.behavior="FEEDING",l.alertness=0,l.fleeTimer=0,l.wingGlowSprite.visible=!1,l.leftWing&&(l.leftWing.visible=!1),l.rightWing&&(l.rightWing.visible=!1)),this.callbacks.onFleeLanded?.(l.id,l.fleeTargetTree));continue}let h=0,u=1;if(r){a.subVectors(l.root.position,t.origin);let M=a.length(),T=a.clone().normalize().dot(t.direction),A=i===c.treeId;if(A?T>.82&&M<3:T>.9&&M<3.2){if(!c.spottedThisNight&&A){let b=c.everSpotted;c.spottedThisNight=!0,c.everSpotted=!0,this.callbacks.onSpotted(l.id,b)}!(o===l.id)&&this.entryGraceTimer<=0&&t.mode==="white"&&A&&T>.86&&(h=we.clamp((T-.86)/(.985-.86),0,1),u=we.lerp(1,.35,we.clamp((M-.9)/2,0,1)))}}let d=1+c.wariness*.65+this.moonWarinessBonus,f=l.behavior;if(h>.05){let M=(.3+.7*h)*u;l.alertness=Math.min(1,l.alertness+e*l.lightSensitivity*M*d)}else{let M=t.mode==="red"?.56:.24;l.alertness=Math.max(0,l.alertness-e*M)}if(r&&this.captureTarget===l.id&&(this.holdingCapture?l.behavior==="FEEDING"?(this.captureProgress=Math.min(1,this.captureProgress+e*.34),t.mode==="white"&&(l.alertness=Math.min(1,l.alertness+e*.32*l.skittishness)),this.captureProgress>=1&&(this.holdingCapture=!1,this.captureProgress=1,this.callbacks.onCaptured(l.id))):l.behavior==="ALERT"&&(l.alertness=Math.min(1,l.alertness+e*.98*l.skittishness),this.captureProgress=Math.max(0,this.captureProgress-e*.4)):this.captureProgress=Math.max(0,this.captureProgress-e*.22)),l.alertness>=.98){this.triggerFlee(l,n);continue}else l.alertness>=.42?(l.behavior="ALERT",f!=="ALERT"&&this.callbacks.onAlertStart(l.id)):l.alertness<=.3&&(l.behavior="FEEDING");let g=l.behavior==="ALERT",v=we.clamp((l.alertness-.1)/.32,0,1),m=g?l.baseModelRotX-.16+Math.sin(l.animTime*24)*.014:l.baseModelRotX+.03*Math.sin(l.animTime*2.1)+v*-.08,p=g?0:Math.sin(l.animTime*1.4)*.035;l.modelRoot.rotation.x=we.lerp(l.modelRoot.rotation.x,m,1-Math.exp(-e*(g?12:5))),l.modelRoot.rotation.z=we.lerp(l.modelRoot.rotation.z,p,1-Math.exp(-e*4)),l.modelRoot.position.z=l.baseModelPosZ+(g?.022:0);let x=g?.065+.045*(.5+.5*Math.sin(l.animTime*8)):0;for(let M of l.shellMaterials)x>0?(M.emissive.setHex(10109460),M.emissiveIntensity=x):(M.emissive.setHex(l.baseEmissiveHex),M.emissiveIntensity=l.baseEmissiveIntensity);for(let M of l.crimsonMaterials)M.emissive.setHex(2753544),M.emissiveIntensity=g?.15:.1}this.trailGeo.attributes.position.needsUpdate=!0,this.trailGeo.attributes.aAlpha.needsUpdate=!0}};async function uh(s){let e=new Blob([s],{type:"image/webp"}),t=await createImageBitmap(e,{premultiplyAlpha:"none",colorSpaceConversion:"none"}),n=new Et(t);return n.flipY=!1,n.colorSpace=Ke,n.anisotropy=4,n.needsUpdate=!0,n}function Ly(){let s=document.createElement("canvas");s.width=1024,s.height=1024;let e=s.getContext("2d");e.fillStyle="#3f4c3a",e.fillRect(0,0,1024,1024);let t=e.createLinearGradient(0,0,0,512);t.addColorStop(0,"#5d6b4e"),t.addColorStop(.65,"#4b5940"),t.addColorStop(1,"#3a4632"),e.fillStyle=t,e.fillRect(0,0,1024,512),e.fillStyle="rgba(255,255,245,0.028)";for(let o=0;o<512;o+=6)e.fillRect(0,o,1024,1);e.fillStyle="#384330",e.fillRect(246,0,20,480),e.fillStyle="#6c7a5b",e.fillRect(140,175,74,56),e.fillRect(298,175,74,56),e.fillStyle="#c89b52",e.fillRect(236,445,40,14),e.fillRect(748,220,40,10),e.fillStyle="#2d241c",e.fillRect(160,0,26,420),e.fillRect(326,0,26,420),e.fillRect(670,0,26,420),e.fillRect(838,0,26,420);let n=e.createLinearGradient(0,512,0,768);n.addColorStop(0,"#2c3336"),n.addColorStop(1,"#21272a"),e.fillStyle=n,e.fillRect(0,512,1024,256),e.fillStyle="#4a3525",e.fillRect(0,512,1024,26),e.fillStyle="#c49d56",e.fillRect(244,515,24,20);let i=(o,a)=>{e.fillStyle=a,e.fillRect(o*128,768,128,128)};i(0,"#36412f"),i(1,"#36412f"),i(2,"#1d2326"),e.fillStyle="#c6bba5",e.fillRect(384,768,128,128),e.fillStyle="#7a4f30",e.fillRect(384,768,128,28),e.fillStyle="#4b5940",e.fillRect(384,804,128,14),e.fillStyle="#4e3727",e.fillRect(512,768,256,128),e.fillStyle="#664833",e.fillRect(512,796,256,40),e.fillStyle="#1b1d1f",e.fillRect(768,768,128,128);let r=new an(s);return r.flipY=!1,r.colorSpace=Ke,r.anisotropy=4,r.needsUpdate=!0,r}var pl=class s{root=new He;flashlightMount=new st;torchLensMat;bones=[];restQuat=[];restPos=[];human;faceMesh;blinkIdx;hairBoneRoots=[];elapsed=0;walkCycle=0;moveBlend=0;blinkTimer=2.6;blinkAmount=0;headLookYaw=0;tmpQ=new Zt;tmpE=new Pt(0,0,0,"YXZ");constructor(e,t,n,i,r,o){this.bones=t,this.human=n,this.faceMesh=r,this.torchLensMat=o,this.blinkIdx=r.morphTargetDictionary?.blink??-1;for(let a of t)this.restQuat.push(a.quaternion.clone()),this.restPos.push(a.position.clone());i.forEach((a,l)=>{let c=t[a.root];c&&this.hairBoneRoots.push({bone:c,rest:c.quaternion.clone(),phase:l*1.1})}),this.root.add(e)}static attachAccessories(e,t,n){let i=e[t.head];if(i){let l=new He;l.name="ExplorerHat";let c=new Ye({color:3885368,roughness:.9,metalness:0}),h=new Ye({color:9264688,roughness:.72}),u=new mt(.155,.215,.018,22,1,!1);u.rotateX(-.04),u.translate(0,.175,-.004);let d=new mt(.108,.125,.125,20);d.translate(0,.237,-.004);let f=ar([u.toNonIndexed(),d.toNonIndexed()],!1);u.dispose(),d.dispose();let g=new ge(f,c);g.castShadow=!0,l.add(g);let v=new ge(new mt(.124,.127,.022,20),h);v.position.set(0,.191,-.004),l.add(v),i.add(l)}let r=e[t.upperChest]??e[t.chest];if(r){let l=new He;l.name="ExplorerBackpack",l.position.set(0,-.05,-.175);let c=new Ye({color:6048824,roughness:.92}),h=new Ye({color:3877406,roughness:.75}),u=new Ye({color:3033671,roughness:.88}),d=new on(.27,.36,.15),f=new on(.19,.13,.06);f.translate(0,-.06,-.095);let g=ar([d.toNonIndexed(),f.toNonIndexed()],!1);d.dispose(),f.dispose();let v=new ge(g,c);v.castShadow=!0,v.receiveShadow=!0,l.add(v);let m=new ge(new on(.28,.09,.165),h);m.position.set(0,.155,-.005),l.add(m);let p=new ge(new mt(.055,.055,.3,12),u);p.rotation.z=Math.PI/2,p.position.set(0,-.21,-.02),l.add(p);let x=new ge(new ln(.024,10,8),new Ye({color:16762998,emissive:16752440,emissiveIntensity:.55,roughness:.3}));x.position.set(.12,-.11,-.095),l.add(x),r.add(l)}let o=new Ye({color:16054783,emissive:16054783,emissiveIntensity:1.5,roughness:.15}),a=e[t.rightHand];if(a){let l=new He;l.name="ExplorerFlashlight",l.position.set(-.078,-.03,.012),l.rotation.set(Math.PI/2,0,0);let c=new Ye({color:2501682,roughness:.38,metalness:.78}),h=new mt(.019,.017,.145,12),u=new mt(.032,.022,.052,14);u.translate(0,.09,0);let d=ar([h.toNonIndexed(),u.toNonIndexed()],!1);h.dispose(),u.dispose();let f=new ge(d,c);l.add(f);let g=new ge(new os(.028,14),o);g.rotation.x=-Math.PI/2,g.position.y=.118,l.add(g),n.position.set(0,.128,0),l.add(n),a.add(l)}return o}static async load(e="assets/models/explorer_vroid.bin"){let t=await fetch(e);if(!t.ok)throw new Error(`Failed to fetch explorer model: HTTP ${t.status}`);let n=await t.arrayBuffer(),i=new DataView(n),r=String.fromCharCode(i.getUint8(0),i.getUint8(1),i.getUint8(2),i.getUint8(3));if(r!=="PBM1")throw new Error(`Invalid explorer PBM1 header: ${r}`);let o=i.getUint32(4,!0),a=JSON.parse(new TextDecoder().decode(new Uint8Array(n,8,o))),l=8+o,c={};for(let D of["skin","cloth","face","hair"]){let z=a.meshes[D],O=new at,j=new Int16Array(n,l+z.pos[0],z.nv*3),X=new Float32Array(j.length);for(let le=0;le<X.length;le++)X[le]=j[le]/32767*a.Q;O.setAttribute("position",new Xe(X,3));let V=new Int8Array(n,l+z.nor[0],z.nv*3),re=new Float32Array(V.length);for(let le=0;le<re.length;le++)re[le]=V[le]/127;if(O.setAttribute("normal",new Xe(re,3)),O.setAttribute("uv",new Xe(new Uint16Array(n,l+z.uv[0],z.nv*2),2,!0)),O.setAttribute("skinIndex",new Xe(new Uint8Array(n,l+z.joi[0],z.nv*4),4)),O.setAttribute("skinWeight",new Xe(new Uint8Array(n,l+z.wei[0],z.nv*4),4,!0)),O.setIndex(new Xe(new Uint16Array(n,l+z.idx[0],z.nf*3),1)),z.morphs){let le=Object.keys(z.morphs);O.morphTargetsRelative=!0,O.morphAttributes.position=le.map(xe=>{let Ae=new Int16Array(n,l+z.morphs[xe][0],z.nv*3),G=new Float32Array(Ae.length);for(let ne=0;ne<G.length;ne++)G[ne]=Ae[ne]/32767*a.MQ;return new Xe(G,3)})}O.boundingSphere=new $t(new R(0,1,0),2.2),c[D]=O}let h=D=>new Uint8Array(n,l+D[0],D[1]),[u,d,f]=await Promise.all([uh(h(a.tex.skin)),uh(h(a.tex.face)),uh(h(a.tex.hair))]),g=Ly(),v=a.joints.map(D=>{let z=new Li;return z.name=D.n,z.position.set(D.t[0],D.t[1],D.t[2]),z}),m=[];a.joints.forEach((D,z)=>{D.p>=0&&v[D.p]?v[D.p].add(v[z]):m.push(v[z])});let p=new He;for(let D of m)p.add(D);p.updateMatrixWorld(!0);let x=new ss(v),M=new Ye({map:u,roughness:.78,metalness:0,envMapIntensity:.72}),y=new Ye({map:g,roughness:.88,metalness:.02,envMapIntensity:.68}),T=new Ye({map:d,roughness:.76,metalness:0,transparent:!0,alphaTest:.25,envMapIntensity:.7}),A=new Ye({map:f,color:new ie(3813933),roughness:.56,metalness:.04,side:yt,alphaTest:.28,envMapIntensity:.85}),S=(D,z,O,j=!0)=>{let X=new is(D,z);return X.name=O,X.castShadow=j,X.receiveShadow=!0,X.frustumCulled=!1,X.bind(x),X},C=S(c.skin,M,"ExplorerSkin",!0),b=S(c.cloth,y,"ExplorerCloth",!0),_=S(c.face,T,"ExplorerFace",!1);a.meshes.face.morphs&&(_.morphTargetDictionary={},_.morphTargetInfluences=[],Object.keys(a.meshes.face.morphs).forEach((D,z)=>{_.morphTargetDictionary[D]=z,_.morphTargetInfluences.push(0)}));let P=S(c.hair,A,"ExplorerHair",!1);p.add(C,b,_,P);let U=new s(p,v,a.human,a.springs,_,new Ye),N=s.attachAccessories(v,a.human,U.flashlightMount);return U.torchLensMat=N,U.update(.016,0,2.55,0),U}setBoneOffset(e,t,n,i){let r=this.human[e];if(r===void 0)return;let o=this.bones[r];o&&(this.tmpE.set(t,n,i,"YXZ"),this.tmpQ.setFromEuler(this.tmpE),o.quaternion.copy(this.restQuat[r]).multiply(this.tmpQ))}setVisible(e){this.root.visible=e}setTorchColorTint(e){this.torchLensMat.emissive.copy(e),this.torchLensMat.color.copy(e)}getFlashlightWorldPosition(e){return this.root.updateWorldMatrix(!0,!0),this.flashlightMount.getWorldPosition(e)}update(e,t,n,i){this.elapsed+=e;let r=we.clamp(t/Math.max(.1,n),0,1);this.moveBlend=we.lerp(this.moveBlend,r,1-Math.exp(-e*10)),t>.04&&(this.walkCycle+=e*(2.6+r*4.4));let o=Math.sin(this.walkCycle),a=Math.cos(this.walkCycle),l=this.moveBlend,c=Math.sin(this.elapsed*2.1),h=this.human.hips;if(h!==void 0){let x=Math.abs(o)*.036*l+c*.006;this.bones[h].position.y=this.restPos[h].y+x,this.setBoneOffset("hips",.03*l,o*.08*l,-a*.03*l)}this.setBoneOffset("spine",.05*l+c*.015,-o*.06*l,0),this.setBoneOffset("chest",.03*l+c*.018,-o*.04*l,0);let u=we.clamp(i,-.55,.55);this.headLookYaw=we.lerp(this.headLookYaw,u,1-Math.exp(-e*4.2)),this.setBoneOffset("head",-.05*l+c*.01,this.headLookYaw,0);let d=.52*l,f=-o*d,g=o*d,v=Math.max(0,a*.68+.14)*l+.05,m=Math.max(0,-a*.68+.14)*l+.05;this.setBoneOffset("leftUpperLeg",f,0,.025),this.setBoneOffset("leftLowerLeg",v,0,0),this.setBoneOffset("leftFoot",-f*.25-v*.35,0,0),this.setBoneOffset("rightUpperLeg",g,0,-.025),this.setBoneOffset("rightLowerLeg",m,0,0),this.setBoneOffset("rightFoot",-g*.25-m*.35,0,0),this.setBoneOffset("leftUpperArm",o*.36*l,0,-1.42+c*.012),this.setBoneOffset("leftLowerArm",-.18-Math.max(0,-o)*.22*l,0,0);let p=Math.sin(this.walkCycle*2)*.02*l;this.setBoneOffset("rightUpperArm",-.14+p,0,1.36),this.setBoneOffset("rightLowerArm",0,.52-p,0),this.setBoneOffset("rightHand",0,-.72,0);for(let x of["Index","Middle","Ring","Little"])this.setBoneOffset(`right${x}Proximal`,0,0,.9),this.setBoneOffset(`right${x}Intermediate`,0,0,1.2),this.setBoneOffset(`right${x}Distal`,0,0,.55);this.setBoneOffset("rightThumbProximal",0,0,.45),this.setBoneOffset("rightThumbIntermediate",0,-.35,.35);for(let x of this.hairBoneRoots){let M=Math.sin(this.elapsed*2.8+x.phase)*(.04+.06*l);this.tmpE.set(M*.6,0,M*.35,"YXZ"),this.tmpQ.setFromEuler(this.tmpE),x.bone.quaternion.copy(x.rest).multiply(this.tmpQ)}if(this.blinkIdx>=0&&this.faceMesh.morphTargetInfluences){this.blinkTimer-=e,this.blinkTimer<=0&&(this.blinkTimer=2.8+Math.random()*2.4);let M=this.blinkTimer<.16?Math.sin(this.blinkTimer/.16*Math.PI):0;this.blinkAmount=we.lerp(this.blinkAmount,M,1-Math.exp(-e*26)),this.faceMesh.morphTargetInfluences[this.blinkIdx]=this.blinkAmount}}};var bf=.01,ml=class{explorerGroup=new He;scene;camera;map;callbacks;explorerRig=null;contactShadow;walkRing;walkRingFade=0;pos=new R(0,0,9.6);vel=new ce(0,0);facingYaw=Math.PI;surface="gravel";walkCycle=0;stepAccum=0;moveInput=new ce(0,0);walkQueue=[];pendingInteractTree=null;walkBestDist=1/0;walkStallTime=0;mode="exploration";titleOrbit=!0;camPosCurrent=new R(2.8,6.8,15.6);camLookCurrent=new R(0,1,7.6);activeTreeId=null;nearbyTreeId=null;macroTargetPos=new R;macroTargetLook=new R;macroYawOffset=0;macroPitchOffset=0;targetMacroYaw=0;targetMacroPitch=0;handApproach=0;macroBlend=0;fleeWatchTimer=0;fleeWatchDuration=2.6;fleeFocusPos=new R;beamOrigin=new R;beamDir=new R(0,-.15,-1);elapsed=0;aspect=.56;constructor(e,t,n,i){this.scene=e,this.camera=t,this.map=n,this.callbacks=i,this.pos.y=lr(this.pos.x,this.pos.z),this.explorerGroup.position.copy(this.pos),this.explorerGroup.rotation.y=this.facingYaw,this.scene.add(this.explorerGroup),this.contactShadow=this.buildContactShadow(),this.explorerGroup.add(this.contactShadow),this.walkRing=this.buildWalkTargetRing(),this.scene.add(this.walkRing)}buildContactShadow(){let e=new kt(1.15,1.15);e.rotateX(-Math.PI/2);let t=new rt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,uniforms:{uOpacity:{value:.46}},vertexShader:`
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
      `}),n=new ge(e,t);return n.position.y=.03,n}buildWalkTargetRing(){let e=new as(.24,.36,28);e.rotateX(-Math.PI/2);let t=new dt({color:15780222,transparent:!0,opacity:0,depthWrite:!1,blending:Lt}),n=new ge(e,t);return n.renderOrder=3,n}async loadExplorer(e){let t=await pl.load("assets/models/explorer_vroid.bin");this.explorerRig=t,this.explorerGroup.add(t.root)}setAspect(e){this.aspect=e}setTitleMode(e){this.titleOrbit=e,e||(this.mode="exploration")}getMode(){return this.mode}isInMacro(){return this.mode==="macro"}getActiveTree(){return this.activeTreeId}getNearbyTree(){return this.nearbyTreeId}getExplorerPosition(){return this.pos}getPlayerDebug(){return{x:Math.round(this.pos.x*100)/100,y:Math.round(this.pos.y*100)/100,z:Math.round(this.pos.z*100)/100,yaw:Math.round(this.facingYaw*100)/100,moving:this.vel.lengthSq()>.04,surface:this.surface}}isWalking(){return this.walkQueue.length>0}setMoveInput(e,t){this.moveInput.set(e,t),this.moveInput.lengthSq()>bf&&(this.walkQueue.length=0,this.pendingInteractTree=null)}setWalkDestination(e,t,n=null){if(this.mode!=="exploration")return;this.walkQueue.length=0,this.pendingInteractTree=n;for(let r of this.map.findPath(this.pos.x,this.pos.z,e,t))this.walkQueue.push(new ce(r.x,r.z));this.walkBestDist=1/0,this.walkStallTime=0;let i=this.walkQueue[this.walkQueue.length-1];i&&(this.walkRing.position.set(i.x,lr(i.x,i.y)+.06,i.y),this.walkRingFade=1)}walkToTree(e){let t=gt[e];this.setWalkDestination(t.standSpot[0],t.standSpot[2],e)}teleportNearTree(e){let t=gt[e];this.walkQueue.length=0,this.pendingInteractTree=null,this.pos.set(t.standSpot[0],lr(t.standSpot[0],t.standSpot[2]),t.standSpot[2]),this.facingYaw=Math.atan2(t.position[0]-this.pos.x,t.position[2]-this.pos.z),this.explorerGroup.position.copy(this.pos),this.explorerGroup.rotation.y=this.facingYaw,this.updateNearbyTree()}enterMacro(e,t){this.activeTreeId=e,this.mode="macro",this.walkQueue.length=0,this.pendingInteractTree=null,this.vel.set(0,0);let n=gt[e];this.facingYaw=Math.atan2(n.position[0]-this.pos.x,n.position[2]-this.pos.z);let i=new R(...n.perchNormal).normalize(),r=new R(...n.perchUp).normalize(),o=new R().crossVectors(r,i).normalize(),a=e==="log"?.04:.16;this.macroTargetLook.copy(t).addScaledVector(r,.03),this.macroTargetPos.copy(t).addScaledVector(i,n.macroDistance).addScaledVector(o,a).addScaledVector(r,.13),this.targetMacroYaw=0,this.targetMacroPitch=0,this.macroYawOffset=0,this.macroPitchOffset=0,this.handApproach=0}exitMacro(){this.mode==="macro"&&(this.mode="exploration",this.activeTreeId=null,this.handApproach=0)}startFleeWatch(e,t=2.65){this.mode="flee_watch",this.activeTreeId=null,this.handApproach=0,this.fleeWatchTimer=0,this.fleeWatchDuration=t,this.fleeFocusPos.copy(e)}updateFleeWatchTarget(e){this.mode==="flee_watch"&&this.fleeFocusPos.copy(e)}panMacro(e,t){this.mode==="macro"&&(this.targetMacroYaw=we.clamp(this.targetMacroYaw-e*.92,-.34,.34),this.targetMacroPitch=we.clamp(this.targetMacroPitch-t*.78,-.24,.24))}resetMacroView(){this.targetMacroYaw=0,this.targetMacroPitch=0,this.handApproach=0}setHandApproach(e){this.handApproach=we.clamp(e,0,1)}setTorchColorTint(e){this.explorerRig?.setTorchColorTint(e)}getFlashlightPose(){return{origin:this.beamOrigin,direction:this.beamDir}}updateNearbyTree(){let e=null,t=1/0;for(let n of Hi){let i=Math.hypot(this.pos.x-n.position[0],this.pos.z-n.position[2]);i<=n.interactRadius&&i<t&&(t=i,e=n.id)}this.nearbyTreeId=e}update(e){this.elapsed+=e;let t=2.55,n=0,i=0;if(!this.titleOrbit&&this.mode==="exploration"){if(this.moveInput.lengthSq()>bf){let h=new R;this.camera.getWorldDirection(h),h.y=0,h.lengthSq()<1e-4&&h.set(0,0,-1),h.normalize();let u=new R(-h.z,0,h.x),d=Math.min(1,this.moveInput.length()),f=this.moveInput.x,g=this.moveInput.y;n=(u.x*f-h.x*g)*t*d,i=(u.z*f-h.z*g)*t*d}else if(this.walkQueue.length>0){let h=this.walkQueue[0],u=h.x-this.pos.x,d=h.y-this.pos.z,f=Math.hypot(u,d),g=this.walkQueue.length===1;if(f<this.walkBestDist-.02?(this.walkBestDist=f,this.walkStallTime=0):this.walkStallTime+=e,f<(g?.15:.22)){if(this.walkQueue.shift(),this.walkBestDist=1/0,this.walkStallTime=0,this.walkQueue.length===0&&this.pendingInteractTree){let v=this.pendingInteractTree;this.pendingInteractTree=null;let m=gt[v];Math.hypot(this.pos.x-m.position[0],this.pos.z-m.position[2])<=m.interactRadius&&this.callbacks.onArriveAtTree?.(v)}}else if(this.walkStallTime>1.5)this.walkQueue.length=0,this.pendingInteractTree=null;else{let v=g?Math.min(1,Math.max(.25,f/.85)):1;n=u/f*t*v,i=d/f*t*v}}}let r=1-Math.exp(-e*11);this.vel.x=we.lerp(this.vel.x,n,r),this.vel.y=we.lerp(this.vel.y,i,r);let o=this.vel.length();if(o>.03){let h=this.pos.x+this.vel.x*e,u=this.pos.z+this.vel.y*e,d=this.map.resolveMovement(this.pos.x,this.pos.z,h,u);this.pos.x=d.x,this.pos.z=d.z,this.surface=d.surface,this.pos.y=lr(this.pos.x,this.pos.z);let g=Math.atan2(this.vel.x,this.vel.y)-this.facingYaw;for(;g>Math.PI;)g-=Math.PI*2;for(;g<-Math.PI;)g+=Math.PI*2;this.facingYaw+=g*(1-Math.exp(-e*12)),this.walkCycle+=e*o*3.8,this.stepAccum+=e*o,this.stepAccum>=.92&&(this.stepAccum=0,this.callbacks.onStep(this.surface))}else this.pos.y=lr(this.pos.x,this.pos.z);this.explorerGroup.position.copy(this.pos),this.explorerGroup.rotation.y=this.facingYaw;let a=0;if(this.nearbyTreeId){let h=gt[this.nearbyTreeId];for(a=Math.atan2(h.position[0]-this.pos.x,h.position[2]-this.pos.z)-this.facingYaw;a>Math.PI;)a-=Math.PI*2;for(;a<-Math.PI;)a+=Math.PI*2}if(this.explorerRig?.update(e,o,t,a),this.walkRingFade>0){this.walkRingFade=Math.max(0,this.walkRingFade-e*1.15);let h=this.walkRing.material;h.opacity=this.walkRingFade*.58;let u=1+(1-this.walkRingFade)*.45;this.walkRing.scale.set(u,u,1)}this.updateNearbyTree();let l=this.mode==="macro"?1:0;this.macroBlend=we.lerp(this.macroBlend,l,1-Math.exp(-e*5.2)),this.explorerRig?.setVisible(this.macroBlend<.72),this.contactShadow.visible=this.macroBlend<.72;let c=1-Math.exp(-e*4.4);if(this.titleOrbit){let h=Math.sin(this.elapsed*.24)*1.1;this.camPosCurrent.set(2.2+h,5.4+Math.sin(this.elapsed*.35)*.16,12.6),this.camLookCurrent.set(-.4+h*.3,1.35,2.2),this.camera.position.copy(this.camPosCurrent),this.camera.lookAt(this.camLookCurrent)}else if(this.mode==="macro"){let h=1-Math.exp(-e*9);this.camPosCurrent.lerp(this.macroTargetPos,1-Math.exp(-e*5)),this.camLookCurrent.lerp(this.macroTargetLook,1-Math.exp(-e*5.4)),this.macroYawOffset=we.lerp(this.macroYawOffset,this.targetMacroYaw,h),this.macroPitchOffset=we.lerp(this.macroPitchOffset,this.targetMacroPitch,h);let u=Math.sin(this.elapsed*1.4)*.004,d=Math.cos(this.elapsed*.9)*.003,f=new R().subVectors(this.camLookCurrent,this.camPosCurrent).normalize().multiplyScalar(this.handApproach*.11);this.camera.position.copy(this.camPosCurrent).add(f),this.camera.position.x+=d,this.camera.position.y+=u;let g=new R().subVectors(this.camLookCurrent,this.camera.position).normalize(),v=new Pt(this.macroPitchOffset,this.macroYawOffset,0,"YXZ");g.applyEuler(v);let m=this.camera.position.clone().add(g);this.camera.lookAt(m)}else if(this.mode==="flee_watch"){this.fleeWatchTimer+=e;let h=new R().lerpVectors(this.pos,this.fleeFocusPos,.58),u=this.aspect<.78?1.18:1,d=new R(h.x+2.8*u,h.y+8.6*u,h.z+8.4*u),f=new R(h.x,h.y+1.2,h.z);this.camPosCurrent.lerp(d,1-Math.exp(-e*3.8)),this.camLookCurrent.lerp(f,1-Math.exp(-e*4.6)),this.camera.position.copy(this.camPosCurrent),this.camera.lookAt(this.camLookCurrent),this.fleeWatchTimer>=this.fleeWatchDuration&&(this.mode="exploration")}else{let h=Math.sin(this.facingYaw),u=Math.cos(this.facingYaw),d=this.aspect<.78?1.12:.94,f=new R(this.pos.x+1.35*d+h*.65,this.pos.y+7.4*d,this.pos.z+7.1*d+u*.55),g=new R(this.pos.x+h*1.45,this.pos.y+.95,this.pos.z+u*1.45);this.camPosCurrent.lerp(f,c),this.camLookCurrent.lerp(g,c),this.camera.position.copy(this.camPosCurrent),this.camera.lookAt(this.camLookCurrent)}if(this.macroBlend>.5){let h=new R(1,0,0).applyQuaternion(this.camera.quaternion),u=new R(0,1,0).applyQuaternion(this.camera.quaternion),d=new R(0,0,-1).applyQuaternion(this.camera.quaternion);this.beamOrigin.copy(this.camera.position).addScaledVector(h,.22).addScaledVector(u,.14).addScaledVector(d,.08),this.beamDir.copy(d).normalize()}else{let h=Math.sin(this.facingYaw),u=Math.cos(this.facingYaw);this.explorerRig?this.explorerRig.getFlashlightWorldPosition(this.beamOrigin):this.beamOrigin.set(this.pos.x+h*.35,this.pos.y+1.05,this.pos.z+u*.35),this.beamDir.set(h,-.08,u).normalize()}}};var _n={banana:{id:"banana",nameZh:"\u719F\u900F\u8549\u6CE5",price:30,nights:2,desc:"\u963F\u73E0\u59E8\u6311\u51FA\u7684\u719F\u6210\u65D7\u5C71\u9999\u8549\uFF0C\u9999\u6C23\u6EAB\u6F64\uFF0C\u7368\u89D2\u4ED9\u6700\u611B\u3002"},pineapple:{id:"pineapple",nameZh:"\u9ED1\u7CD6\u767C\u9175\u9CF3\u68A8",price:60,nights:2,desc:"\u571F\u9CF3\u68A8\u62CC\u9ED1\u7CD6\u975C\u7F6E\u5169\u65E5\uFF0C\u9178\u751C\u6FC3\u70C8\uFF0C\u7279\u5225\u5438\u5F15\u936C\u5F62\u87F2\u3002"},rice_wine:{id:"rice_wine",nameZh:"\u963F\u73E0\u59E8\u79D8\u91C0\u7C73\u9152\u871C",price:100,nights:3,desc:"\u6DE1\u6DE1\u9152\u9999\u6DF7\u5165\u9F8D\u773C\u871C\uFF0C\u9023\u6DF1\u5C71\u9738\u4E3B\u8001\u5C71\u738B\u4E5F\u96E3\u4EE5\u6297\u62D2\u3002"}};function cr(s){let e=[];for(let r of xt){let o=s.beetles[r],a=sn[r],l=a.rarity==="apex"?60:a.rarity==="notable"?30:0;(o.everSpotted||o.spottedThisNight||o.captured||o.snapshotDataUrl)&&(o.observedSubmitted||e.push({label:`\u521D\u6B21\u76EE\u64CA\uFF1A${o.nameZh}`,points:20})),o.snapshotDataUrl&&!o.photoSubmitted&&e.push({label:`\u5FAE\u8DDD\u751F\u614B\u7167\uFF1A${o.nameZh}`,points:40+l}),o.captured&&!o.captureSubmitted&&e.push({label:`\u5B8C\u6574\u89C0\u5BDF\u8A18\u9304\uFF1A${o.nameZh}`,points:50})}let t=Object.values(s.clawScars).reduce((r,o)=>r+o,0),n=Math.max(0,t-s.economy.claimedClawScarCount);return n>0&&e.push({label:`\u5730\u76E4\u65B0\u6293\u75D5\uFF08${n} \u8655\uFF09`,points:n*15}),{total:e.reduce((r,o)=>r+o.points,0),items:e}}function Tf(s){let e=cr(s);if(e.total<=0)return{earned:0,items:[],comment:"\u5C0F\u9673\u7814\u7A76\u54E1\uFF1A\u300C\u9019\u6279\u7D00\u9304\u90FD\u5DF2\u7D93\u6B78\u6A94\u56C9\uFF0C\u4ECA\u665A\u518D\u5E6B\u6211\u53BB\u770B\u770B\u7260\u5011\u5427\uFF01\u300D"};for(let n of xt){let i=s.beetles[n];(i.everSpotted||i.spottedThisNight||i.captured||i.snapshotDataUrl)&&!i.observedSubmitted&&(i.observedSubmitted=!0),i.snapshotDataUrl&&!i.photoSubmitted&&(i.photoSubmitted=!0),i.captured&&!i.captureSubmitted&&(i.captureSubmitted=!0)}let t=Object.values(s.clawScars).reduce((n,i)=>n+i,0);return s.economy.claimedClawScarCount=t,s.economy.stipend+=e.total,s.economy.totalEarned+=e.total,s.economy.submissionsCount+=1,{earned:e.total,items:e.items,comment:`\u5C0F\u9673\u7814\u7A76\u54E1\uFF1A\u300C\u592A\u6E05\u695A\u4E86\uFF01\u9019 ${e.items.length} \u4EFD\u8CC7\u6599\u5C0D\u65CF\u7FA4\u8FFD\u8E64\u8D85\u6709\u5E6B\u52A9\uFF0C\u9019\u662F ${e.total} \u9EDE\u7814\u7A76\u6D25\u8CBC\uFF01\u300D`}}function Ef(s,e){let t=_n[e];return!t||s.economy.stipend<t.price?!1:(s.economy.stipend-=t.price,s.economy.baitInventory[e]=(s.economy.baitInventory[e]??0)+1,!0)}function Sf(s,e,t){if(!cl(e))return!1;let n=_n[t];if(!n)return!1;let i=s.economy.baitInventory[t]??0;if(i<=0)return!1;let r=s.baits[e];return r&&r.baitId===t&&r.nightsLeft>=n.nights?!1:(s.economy.baitInventory[t]=i-1,s.baits[e]={baitId:t,nightsLeft:n.nights},s.ecologyLog.push({night:s.nightCount,treeId:e,text:`\u4F60\u5728${Nt[e].nameZh}\u5857\u62B9\u4E86\u300C${n.nameZh}\u300D\uFF0C\u6DE1\u6DE1\u9999\u6C23\u6B63\u96A8\u591C\u98A8\u6563\u958B\u3002`}),s.ecologyLog.length>18&&s.ecologyLog.splice(0,s.ecologyLog.length-18),!0)}var wf=7,By=130,gl=class{canvas;callbacks;keys=new Set;activePointerId=null;downX=0;downY=0;lastX=0;lastY=0;maxDrift=0;startedInMacro=!1;joystickActive=!1;holdTimer=null;joyMaxRadius=56;touchMoveVec=new ce(0,0);constructor(e,t){this.canvas=e,this.callbacks=t,this.bindPointer(),this.bindKeyboard()}clearHoldTimer(){this.holdTimer!==null&&(window.clearTimeout(this.holdTimer),this.holdTimer=null)}resetPointerState(){this.clearHoldTimer(),this.activePointerId=null,this.joystickActive=!1,this.touchMoveVec.set(0,0),this.callbacks.onJoystickVisual(!1,0,0,0,0),this.emitCombinedMove()}syncContext(){this.activePointerId!==null&&(!this.callbacks.isPlaying()||this.callbacks.isModalOpen()||this.callbacks.isMacro()!==this.startedInMacro)&&this.resetPointerState()}bindPointer(){this.canvas.addEventListener("pointerdown",n=>{if(!(!this.callbacks.isPlaying()||this.callbacks.isModalOpen())&&this.activePointerId===null){if(this.clearHoldTimer(),this.activePointerId=n.pointerId,this.downX=n.clientX,this.downY=n.clientY,this.lastX=n.clientX,this.lastY=n.clientY,this.maxDrift=0,this.startedInMacro=this.callbacks.isMacro(),this.joystickActive=!1,!this.callbacks.isMacro()){let i=n.pointerId;this.holdTimer=window.setTimeout(()=>{if(this.holdTimer=null,this.activePointerId===i){if(!this.callbacks.isPlaying()||this.callbacks.isModalOpen()||this.callbacks.isMacro()){this.resetPointerState();return}this.joystickActive||(this.joystickActive=!0,this.callbacks.onJoystickVisual(!0,this.downX,this.downY,0,0))}},By)}try{this.canvas.setPointerCapture(n.pointerId)}catch{}}}),this.canvas.addEventListener("pointermove",n=>{if(this.activePointerId!==n.pointerId)return;if(!this.callbacks.isPlaying()||this.callbacks.isModalOpen()){this.resetPointerState();return}let i=n.clientX-this.lastX,r=n.clientY-this.lastY;if(this.lastX=n.clientX,this.lastY=n.clientY,this.maxDrift=Math.max(this.maxDrift,Math.hypot(n.clientX-this.downX,n.clientY-this.downY)),this.callbacks.isMacro()){this.clearHoldTimer();let c=Math.min(window.innerWidth,window.innerHeight)||400;this.callbacks.onPanMacro(i/c,r/c);return}let o=n.clientX-this.downX,a=n.clientY-this.downY,l=Math.hypot(o,a);if(l>=wf||this.joystickActive){this.clearHoldTimer(),this.joystickActive=!0;let c=Math.min(l,this.joyMaxRadius),h=Math.atan2(a,o),u=l>0?Math.cos(h)*c:0,d=l>0?Math.sin(h)*c:0;this.touchMoveVec.set(u/this.joyMaxRadius,d/this.joyMaxRadius),this.callbacks.onJoystickVisual(!0,this.downX,this.downY,u,d),this.emitCombinedMove()}});let e=n=>{if(this.activePointerId!==n.pointerId)return;this.clearHoldTimer(),this.activePointerId=null,this.maxDrift=Math.max(this.maxDrift,Math.hypot(n.clientX-this.downX,n.clientY-this.downY));let i=!this.joystickActive&&this.maxDrift<wf;if(this.joystickActive=!1,this.touchMoveVec.set(0,0),this.callbacks.onJoystickVisual(!1,0,0,0,0),this.emitCombinedMove(),i&&this.callbacks.isPlaying()&&!this.callbacks.isModalOpen()){let r=this.canvas.getBoundingClientRect(),o=(n.clientX-r.left)/Math.max(1,r.width)*2-1,a=-((n.clientY-r.top)/Math.max(1,r.height))*2+1;this.callbacks.onTapGround(o,a)}};this.canvas.addEventListener("pointerup",e);let t=n=>{this.activePointerId===n.pointerId&&this.resetPointerState()};this.canvas.addEventListener("pointercancel",t),this.canvas.addEventListener("lostpointercapture",t)}bindKeyboard(){window.addEventListener("keydown",e=>{if(!this.callbacks.isPlaying()||this.callbacks.isModalOpen())return;let t=e.code;t==="KeyW"||t==="KeyA"||t==="KeyS"||t==="KeyD"||t==="ArrowUp"||t==="ArrowDown"||t==="ArrowLeft"||t==="ArrowRight"?(this.keys.add(t),this.emitCombinedMove()):t==="KeyL"||t==="Space"?(e.preventDefault(),this.callbacks.onToggleLight()):t==="Escape"&&this.callbacks.isMacro()&&this.callbacks.onExitMacro()}),window.addEventListener("keyup",e=>{this.keys.delete(e.code)&&this.emitCombinedMove()}),window.addEventListener("blur",()=>{this.keys.size>0&&this.keys.clear(),this.resetPointerState()})}emitCombinedMove(){let e=0,t=0;if((this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(e-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(e+=1),(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(t-=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(t+=1),e!==0||t!==0){let n=Math.hypot(e,t);this.callbacks.onMoveVector(e/n,t/n)}else this.callbacks.onMoveVector(this.touchMoveVec.x,this.touchMoveVec.y)}},vl=class{ownerId=null;ownerType;press(e){return this.ownerId!==null&&this.ownerId!==e.pointerId&&(!e.isPrimary||!e.pointerType||e.pointerType!==this.ownerType)?!1:(this.ownerId=e.pointerId,this.ownerType=e.pointerType,!0)}release(e){return this.ownerId!==e?!1:(this.ownerId=null,!0)}reset(){this.ownerId=null}};var yl=class extends Bn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new yh(t)}),this.register(function(t){return new xh(t)}),this.register(function(t){return new Rh(t)}),this.register(function(t){return new Ch(t)}),this.register(function(t){return new Ih(t)}),this.register(function(t){return new Mh(t)}),this.register(function(t){return new bh(t)}),this.register(function(t){return new Th(t)}),this.register(function(t){return new Eh(t)}),this.register(function(t){return new vh(t)}),this.register(function(t){return new Sh(t)}),this.register(function(t){return new _h(t)}),this.register(function(t){return new Ah(t)}),this.register(function(t){return new wh(t)}),this.register(function(t){return new mh(t)}),this.register(function(t){return new Ph(t)}),this.register(function(t){return new Lh(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=gi.extractUrlBase(e);o=gi.resolveURL(c,this.path)}else o=gi.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new ls(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Pf){try{o[Ze.KHR_BINARY_GLTF]=new Bh(e)}catch(u){i&&i(u);return}r=JSON.parse(o[Ze.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new kh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case Ze.KHR_MATERIALS_UNLIT:o[u]=new gh;break;case Ze.KHR_DRACO_MESH_COMPRESSION:o[u]=new Dh(r,this.dracoLoader);break;case Ze.KHR_TEXTURE_TRANSFORM:o[u]=new Nh;break;case Ze.KHR_MESH_QUANTIZATION:o[u]=new Uh;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function Dy(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var Ze={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},mh=class{constructor(e){this.parser=e,this.name=Ze.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new ie(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],It);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Di(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Bi(h),c.distance=u;break;case"spot":c=new cs(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Mi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},gh=class{constructor(){this.name=Ze.KHR_MATERIALS_UNLIT}getMaterialType(){return dt}extendParams(e,t,n){let i=[];e.color=new ie(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],It),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Ke))}return Promise.all(i)}},vh=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},yh=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ct}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ce(a,a)}return Promise.all(r)}},xh=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ct}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},_h=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ct}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Mh=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ct}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new ie(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],It)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Ke)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},bh=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ct}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Th=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ct}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ie().setRGB(a[0],a[1],a[2],It),Promise.all(r)}},Eh=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ct}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Sh=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ct}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new ie().setRGB(a[0],a[1],a[2],It),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Ke)),Promise.all(r)}},wh=class{constructor(e){this.parser=e,this.name=Ze.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ct}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Ah=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ct}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Rh=class{constructor(e){this.parser=e,this.name=Ze.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Ch=class{constructor(e){this.parser=e,this.name=Ze.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Ih=class{constructor(e){this.parser=e,this.name=Ze.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Ph=class{constructor(e){this.name=Ze.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},Lh=class{constructor(e){this.name=Ze.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Mn.TRIANGLES&&c.mode!==Mn.TRIANGLE_STRIP&&c.mode!==Mn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let g of u){let v=new De,m=new R,p=new Zt,x=new R(1,1,1),M=new hi(g.geometry,g.material,d);for(let y=0;y<d;y++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,y),l.SCALE&&x.fromBufferAttribute(l.SCALE,y),M.setMatrixAt(y,v.compose(m,p,x));for(let y in l)if(y==="_COLOR_0"){let T=l[y];M.instanceColor=new Ln(T.array,T.itemSize,T.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,l[y]);st.prototype.copy.call(M,g),this.parser.assignFinalMaterial(M),f.push(M)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Pf="glTF",so=12,Af={JSON:1313821514,BIN:5130562},Bh=class{constructor(e){this.name=Ze.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,so),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Pf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-so,r=new DataView(e,so),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Af.JSON){let c=new Uint8Array(e,so+o,a);this.content=n.decode(c)}else if(l===Af.BIN){let c=so+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Dh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ze.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=Oh[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Oh[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=hr[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let g in f.attributes){let v=f.attributes[g],m=l[g];m!==void 0&&(v.normalized=m)}u(f)},a,c,It,d)})})}},Nh=class{constructor(){this.name=Ze.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Uh=class{constructor(){this.name=Ze.KHR_MESH_QUANTIZATION}},xl=class extends di{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,g=e*c,v=g-c,m=-2*f+3*d,p=f-d,x=1-m,M=p-d+u;for(let y=0;y!==a;y++){let T=o[v+y+a],A=o[v+y+l]*h,S=o[g+y+a],C=o[g+y]*h;r[y]=x*T+M*A+m*S+p*C}return r}},Ny=new Zt,Fh=class extends xl{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return Ny.fromArray(r).normalize().toArray(r),r}},Mn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},hr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Rf={9728:Ht,9729:Tt,9984:ba,9985:js,9986:ds,9987:xn},Cf={33071:en,33648:ks,10497:In},dh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Oh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ki={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Uy={CUBICSPLINE:void 0,LINEAR:Qi,STEP:ji},fh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Fy(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Ye({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Cn})),s.DefaultMaterial}function _s(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Mi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Oy(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function Hy(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function ky(s){let e,t=s.extensions&&s.extensions[Ze.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ph(t.attributes):e=s.indices+":"+ph(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+ph(s.targets[n]);return e}function ph(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Hh(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function zy(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Vy=new De,kh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Dy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new Xn(this.options.manager):this.textureLoader=new Xr(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ls(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return _s(r,a,i),Mi(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ze.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(gi.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=dh[i.type],a=hr[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Xe(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=dh[i.type],c=hr[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,v,m;if(f&&f!==u){let p=Math.floor(d/f),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,M=t.cache.get(x);M||(v=new c(a,p*f,i.count*f/h),M=new ns(v,f/h),t.cache.add(x,M)),m=new Pi(M,l,d%f/h,g)}else a===null?v=new c(i.count*l):v=new c(a,d,i.count*l),m=new Xe(v,l,g);if(i.sparse!==void 0){let p=dh.SCALAR,x=hr[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,T=new x(o[1],M,i.sparse.count*p),A=new c(o[2],y,i.sparse.count*l);a!==null&&(m=new Xe(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let S=0,C=T.length;S<C;S++){let b=T[S];if(m.setX(b,A[S*l]),l>=2&&m.setY(b,A[S*l+1]),l>=3&&m.setZ(b,A[S*l+2]),l>=4&&m.setW(b,A[S*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=Rf[d.magFilter]||Tt,h.minFilter=Rf[d.minFilter]||xn,h.wrapS=Cf[d.wrapS]||In,h.wrapT=Cf[d.wrapT]||In,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ht&&h.minFilter!==Tt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(v){let m=new Et(v);m.needsUpdate=!0,d(m)}),t.load(gi.resolveURL(u,r.path),g,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Mi(u,o),u.userData.mimeType=o.mimeType||zy(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Ze.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Ze.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[Ze.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Ks,nn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new $s,nn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Ye}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[Ze.KHR_MATERIALS_UNLIT]){let u=i[Ze.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new ie(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],It),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Ke)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=yt);let h=r.alphaMode||fh.OPAQUE;if(h===fh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===fh.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==dt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ce(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==dt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==dt){let u=r.emissiveFactor;a.emissive=new ie().setRGB(u[0],u[1],u[2],It)}return r.emissiveTexture!==void 0&&o!==dt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Ke)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Mi(u,r),t.associations.set(u,{materials:e}),r.extensions&&_s(i,u,r),u})}createUniqueName(e){let t=ft.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Ze.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return If(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=ky(c),u=i[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[Ze.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=If(new at,c,t),i[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?Fy(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let v=h[f],m=o[f],p,x=c[f];if(m.mode===Mn.TRIANGLES||m.mode===Mn.TRIANGLE_STRIP||m.mode===Mn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new is(v,x):new ge(v,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Mn.TRIANGLE_STRIP?p.geometry=hh(p.geometry,to):m.mode===Mn.TRIANGLE_FAN&&(p.geometry=hh(p.geometry,nr));else if(m.mode===Mn.LINES)p=new Dr(v,x);else if(m.mode===Mn.LINE_STRIP)p=new rs(v,x);else if(m.mode===Mn.LINE_LOOP)p=new Nr(v,x);else if(m.mode===Mn.POINTS)p=new ui(v,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Hy(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Mi(p,r),m.extensions&&_s(i,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&_s(i,u[0],r),u[0];let d=new He;r.extensions&&_s(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Rt(we.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new mi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Mi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let d=new De;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ss(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],g=i.samplers[f.sampler],v=f.target,m=v.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,x=i.parameters!==void 0?i.parameters[g.output]:g.output;v.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",x)),c.push(g),h.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],v=u[3],m=u[4],p=[];for(let x=0,M=d.length;x<M;x++){let y=d[x],T=f[x],A=g[x],S=v[x],C=m[x];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let b=n._createAnimationTracks(y,T,A,S,C);if(b)for(let _=0;_<b.length;_++)p.push(b[_])}return new zr(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Vy)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Li:c.length>1?h=new He:c.length===1?h=c[0]:h=new st,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Mi(h,r),r.extensions&&_s(n,h,r),r.matrix!==void 0){let u=new De;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new He;n.name&&(r.name=i.createUniqueName(n.name)),Mi(r,n),n.extensions&&_s(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof nn||d instanceof Et)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,l=[];ki[r.path]===ki.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(ki[r.path]){case ki.weights:c=Vn;break;case ki.rotation:c=Gn;break;case ki.translation:case ki.scale:c=Wn;break;default:switch(n.itemSize){case 1:c=Vn;break;case 2:case 3:default:c=Wn;break}break}let h=i.interpolation!==void 0?Uy[i.interpolation]:Qi,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){let g=new c(l[d]+"."+ki[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Hh(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Gn?Fh:xl;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Gy(s,e,t){let n=e.attributes,i=new tn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new R(l[0],l[1],l[2]),new R(c[0],c[1],c[2])),a.normalized){let h=Hh(hr[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new R,l=new R;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let v=Hh(hr[d.componentType]);l.multiplyScalar(v)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new $t;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function If(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=Oh[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return qe.workingColorSpace!==It&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${qe.workingColorSpace}" not supported.`),Mi(s,e),Gy(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Oy(s,e.targets,t):s})}var _l=class extends Vr{constructor(e){super(e),this.type=zt}parse(e){let o=function(C,b){switch(C){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(b||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(b||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(b||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(b||""))}},u=function(C,b,_){b=b||1024;let U=C.pos,N=-1,D=0,z="",O=String.fromCharCode.apply(null,new Uint16Array(C.subarray(U,U+128)));for(;0>(N=O.indexOf(`
`))&&D<b&&U<C.byteLength;)z+=O,D+=O.length,U+=128,O+=String.fromCharCode.apply(null,new Uint16Array(C.subarray(U,U+128)));return-1<N?(_!==!1&&(C.pos+=D+N+1),z+O.slice(0,N)):!1},d=function(C){let b=/^#\?(\S+)/,_=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,P=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,U=/^\s*FORMAT=(\S+)\s*$/,N=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,D={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},z,O;for((C.pos>=C.byteLength||!(z=u(C)))&&o(1,"no header found"),(O=z.match(b))||o(3,"bad initial token"),D.valid|=1,D.programtype=O[1],D.string+=z+`
`;z=u(C),z!==!1;){if(D.string+=z+`
`,z.charAt(0)==="#"){D.comments+=z+`
`;continue}if((O=z.match(_))&&(D.gamma=parseFloat(O[1])),(O=z.match(P))&&(D.exposure=parseFloat(O[1])),(O=z.match(U))&&(D.valid|=2,D.format=O[1]),(O=z.match(N))&&(D.valid|=4,D.height=parseInt(O[1],10),D.width=parseInt(O[2],10)),D.valid&2&&D.valid&4)break}return D.valid&2||o(3,"missing format specifier"),D.valid&4||o(3,"missing image size specifier"),D},f=function(C,b,_){let P=b;if(P<8||P>32767||C[0]!==2||C[1]!==2||C[2]&128)return new Uint8Array(C);P!==(C[2]<<8|C[3])&&o(3,"wrong scanline width");let U=new Uint8Array(4*b*_);U.length||o(4,"unable to allocate buffer space");let N=0,D=0,z=4*P,O=new Uint8Array(4),j=new Uint8Array(z),X=_;for(;X>0&&D<C.byteLength;){D+4>C.byteLength&&o(1),O[0]=C[D++],O[1]=C[D++],O[2]=C[D++],O[3]=C[D++],(O[0]!=2||O[1]!=2||(O[2]<<8|O[3])!=P)&&o(3,"bad rgbe scanline format");let V=0,re;for(;V<z&&D<C.byteLength;){re=C[D++];let xe=re>128;if(xe&&(re-=128),(re===0||V+re>z)&&o(3,"bad scanline data"),xe){let Ae=C[D++];for(let G=0;G<re;G++)j[V++]=Ae}else j.set(C.subarray(D,D+re),V),V+=re,D+=re}let le=P;for(let xe=0;xe<le;xe++){let Ae=0;U[N]=j[xe+Ae],Ae+=P,U[N+1]=j[xe+Ae],Ae+=P,U[N+2]=j[xe+Ae],Ae+=P,U[N+3]=j[xe+Ae],N+=4}X--}return U},g=function(C,b,_,P){let U=C[b+3],N=Math.pow(2,U-128)/255;_[P+0]=C[b+0]*N,_[P+1]=C[b+1]*N,_[P+2]=C[b+2]*N,_[P+3]=1},v=function(C,b,_,P){let U=C[b+3],N=Math.pow(2,U-128)/255;_[P+0]=Ii.toHalfFloat(Math.min(C[b+0]*N,65504)),_[P+1]=Ii.toHalfFloat(Math.min(C[b+1]*N,65504)),_[P+2]=Ii.toHalfFloat(Math.min(C[b+2]*N,65504)),_[P+3]=Ii.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;let p=d(m),x=p.width,M=p.height,y=f(m.subarray(m.pos),x,M),T,A,S;switch(this.type){case Kt:S=y.length/4;let C=new Float32Array(S*4);for(let _=0;_<S;_++)g(y,_*4,C,_*4);T=C,A=Kt;break;case zt:S=y.length/4;let b=new Uint16Array(S*4);for(let _=0;_<S;_++)v(y,_*4,b,_*4);T=b,A=zt;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:x,height:M,data:T,header:p.string,gamma:p.gamma,exposure:p.exposure,type:A}}setDataType(e){return this.type=e,this}load(e,t,n,i){function r(o,a){switch(o.type){case Kt:case zt:o.colorSpace=It,o.minFilter=Tt,o.magFilter=Tt,o.generateMipmaps=!1,o.flipY=!0;break}t&&t(o,a)}return super.load(e,r,n,i)}};var ur={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var pn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Wy=new mi(-1,1,1,-1,0,1),zh=class extends at{constructor(){super(),this.setAttribute("position",new $e([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new $e([0,2,0,0,2,0],2))}},Xy=new zh,zi=class{constructor(e){this._mesh=new ge(Xy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Wy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Ml=class extends pn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof rt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=yi.clone(e.uniforms),this.material=new rt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new zi(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ro=class extends pn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},bl=class extends pn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Tl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ce);this._width=n.width,this._height=n.height,t=new Yt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:zt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ml(ur),this.copyPass.material.blending=Dn,this.clock=new qr}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}ro!==void 0&&(o instanceof ro?n=!0:o instanceof bl&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ce);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var El=class extends pn{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ie}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=i}};var Lf={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ie(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var dr=class s extends pn{constructor(e,t=1,n,i){super(),this.strength=t,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new ce(e.x,e.y):new ce(256,256),this.clearColor=new ie(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Yt(r,o,{type:zt}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Yt(r,o,{type:zt});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new Yt(r,o,{type:zt});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=Lf;this.highPassUniforms=yi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new rt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ce(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=yi.clone(ur.uniforms),this.blendMaterial=new rt({uniforms:this.copyUniforms,vertexShader:ur.vertexShader,fragmentShader:ur.fragmentShader,blending:Lt,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ie,this._oldClearAlpha=1,this._basic=new dt,this._fsQuad=new zi(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new ce(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new rt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ce(.5,.5)},direction:{value:new ce(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new rt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};dr.BlurDirectionX=new ce(1,0);dr.BlurDirectionY=new ce(0,1);var oo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Sl=class extends pn{constructor(){super(),this.uniforms=yi.clone(oo.uniforms),this.material=new Hr({name:oo.name,uniforms:this.uniforms,vertexShader:oo.vertexShader,fragmentShader:oo.fragmentShader}),this._fsQuad=new zi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},qe.getTransfer(this._outputColorSpace)===ot&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===pa?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ma?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ga?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Js?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ya?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===xa?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===va&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Fn=[{name:"\u5F26\u6708",key:"crescent",lightIntensity:2.05,warinessBonus:0,tintHex:10406120},{name:"\u76C8\u51F8\u6708",key:"gibbous",lightIntensity:2.35,warinessBonus:.08,tintHex:11589874},{name:"\u6EFF\u6708",key:"full",lightIntensity:2.65,warinessBonus:.16,tintHex:13165823},{name:"\u6B98\u6708",key:"waning",lightIntensity:1.85,warinessBonus:.04,tintHex:9353436}],wl=class{canvas;renderer;scene;camera;composer;bloomPass;gltfLoader=new yl;map;moonLight;hemiLight;rimLight;flashlight;flashlightTarget;flashlightConeMat;flashlightConeMesh;coneSurfaceY;coneVertex=new R;mistMat;mistLayers=[];macroMistFade=1;fireflyGeo;fireflyMat;fireflies=[];lightMode="white";lightBlend=0;whiteColor=new ie(16054783);redColor=new ie(15087150);tempColor=new ie;elapsed=0;cachedRectWidth=1;cachedRectHeight=1;raycaster=new Yr;fallbackEnvRt=null;constructor(e){this.canvas=e,this.renderer=new rl({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),this.renderer.outputColorSpace=Ke,this.renderer.toneMapping=Js,this.renderer.toneMappingExposure=.92,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Zr,this.renderer.info.autoReset=!1,this.scene=new qs,this.scene.background=new ie(331802),this.scene.fog=new Br(464674,.048);let t=Math.max(1,window.innerWidth),n=Math.max(1,window.innerHeight);this.camera=new Rt(this.computeFov(t,n),t/n,.08,95),this.buildNightEnvironment(),this.loadPolyHavenHdri(),this.hemiLight=new Gr(3829394,925468,.52),this.scene.add(this.hemiLight),this.moonLight=new Di(8960224,1.32),this.moonLight.position.set(10,18,8),this.moonLight.castShadow=!0,this.moonLight.shadow.mapSize.set(1024,1024),this.moonLight.shadow.camera.near=2,this.moonLight.shadow.camera.far=42,this.moonLight.shadow.camera.left=-16,this.moonLight.shadow.camera.right=16,this.moonLight.shadow.camera.top=16,this.moonLight.shadow.camera.bottom=-16,this.moonLight.shadow.bias=-6e-4,this.scene.add(this.moonLight),this.scene.add(this.moonLight.target),this.rimLight=new Di(2649716,.52),this.rimLight.position.set(-10,7,-12),this.scene.add(this.rimLight),this.flashlight=new cs(16054783,12,17.5,Math.PI/5,.74,1.45),this.flashlight.castShadow=!1,this.flashlightTarget=new st,this.scene.add(this.flashlight),this.scene.add(this.flashlightTarget),this.flashlight.target=this.flashlightTarget;let i=new zn(1.65,6.4,28,8,!0);i.translate(0,-3.2,0),i.rotateX(-Math.PI/2),this.coneSurfaceY=new Xe(new Float32Array(i.attributes.position.count),1),this.coneSurfaceY.setUsage(Nc),i.setAttribute("aSurfaceY",this.coneSurfaceY),this.flashlightConeMat=new rt({transparent:!0,depthWrite:!1,blending:Lt,side:yt,uniforms:{uColor:{value:new ie(14676735)},uOpacity:{value:.14},uTime:{value:0},uEdgePower:{value:1.55}},vertexShader:`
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
      `}),this.flashlightConeMesh=new ge(i,this.flashlightConeMat),this.flashlightConeMesh.renderOrder=3,this.scene.add(this.flashlightConeMesh),this.buildSkyAndMoon(),this.map=new ul(this.scene),this.mistMat=this.buildDriftingMist();let r=this.buildFireflies();this.fireflyGeo=r.geo,this.fireflyMat=r.mat,this.composer=new Tl(this.renderer),this.composer.addPass(new El(this.scene,this.camera)),this.bloomPass=new dr(new ce(t,n),.26,.44,.92),this.composer.addPass(this.bloomPass),this.composer.addPass(new Sl),this.resize(t,n)}computeFov(e,t){let n=e/Math.max(1,t);return n<.72?54:n<1.1?48:44}buildNightEnvironment(){let e=new qs,t=new ln(10,16,12),n=new rt({side:Ft,vertexShader:`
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
      `});e.add(new ge(t,n));let i=new ys(this.renderer),r=i.fromScene(e,.04);this.fallbackEnvRt=r,this.scene.environment=r.texture,this.scene.environmentIntensity=.22,i.dispose(),t.dispose(),n.dispose()}loadPolyHavenHdri(){new _l().load("assets/env/moonlit_golf_1k.hdr",t=>{let n=new ys(this.renderer);n.compileEquirectangularShader();let i=n.fromEquirectangular(t);this.scene.environment=i.texture,this.scene.environmentIntensity=.16,this.fallbackEnvRt&&(this.fallbackEnvRt.dispose(),this.fallbackEnvRt=null),t.dispose(),n.dispose()},void 0,()=>{})}buildSkyAndMoon(){let e=new ln(62,24,16),t=new rt({side:Ft,depthWrite:!1,fog:!1,uniforms:{uZenith:{value:new ie(331292)},uMid:{value:new ie(730166)},uHorizon:{value:new ie(1326152)},uGround:{value:new ie(463641)}},vertexShader:`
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
      `});this.scene.add(new ge(e,t));let n=new ge(new ln(1.8,20,16),new dt({color:new ie(14348543).multiplyScalar(1.35),fog:!1}));n.position.set(11,20,-34),this.scene.add(n)}buildDriftingMist(){let e=new rt({transparent:!0,depthWrite:!1,side:yt,uniforms:{uTime:{value:0},uColorLow:{value:new ie(2645612)},uColorHigh:{value:new ie(7646908)},uMacroFade:{value:1},uLightPos:{value:new R},uLightDir:{value:new R(0,0,-1)},uLightColor:{value:new ie(16054783)}},vertexShader:`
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
      `}),t=[{w:26,h:4.2,x:0,y:1.5,z:-12.4,ry:.04,ampX:1.2,ampY:.14,speed:.13,phase:.3},{w:22,h:3.2,x:-1.2,y:1.1,z:-6.2,ry:-.06,ampX:1.1,ampY:.12,speed:.18,phase:1.8},{w:18,h:2.6,x:2.5,y:.95,z:-4.4,ry:.12,ampX:.95,ampY:.1,speed:.21,phase:3.1},{w:16,h:2.5,x:-5.4,y:1.15,z:2.2,ry:.24,ampX:.85,ampY:.1,speed:.19,phase:4.5},{w:16,h:2.4,x:5.8,y:1.1,z:3.2,ry:-.22,ampX:.85,ampY:.09,speed:.17,phase:2.1},{w:20,h:2.2,x:0,y:.85,z:7.4,ry:.05,ampX:.9,ampY:.08,speed:.22,phase:5.4}];for(let n of t){let i=new ge(new kt(n.w,n.h),e);i.position.set(n.x,n.y,n.z),i.rotation.y=n.ry,i.renderOrder=2,this.scene.add(i),this.mistLayers.push({mesh:i,baseX:n.x,baseY:n.y,baseZ:n.z,driftAmpX:n.ampX,driftAmpY:n.ampY,driftSpeed:n.speed,phase:n.phase})}return e}buildFireflies(){let t=new Float32Array(168),n=new Float32Array(56);for(let a=0;a<56;a++){let l=(Math.random()-.5)*21,c=.55+Math.random()*2.85,h=-11.5+Math.random()*21.5;this.fireflies.push({basePos:new R(l,c,h),pos:new R(l,c,h),phase:Math.random()*Math.PI*2,speed:.35+Math.random()*.45,radius:.35+Math.random()*.55,pulse:0}),t[a*3]=l,t[a*3+1]=c,t[a*3+2]=h,n[a]=1}let i=new at;i.setAttribute("position",new Xe(t,3)),i.setAttribute("aGlow",new Xe(n,1));let r=new rt({transparent:!0,depthWrite:!1,blending:Lt,uniforms:{uPixelRatio:{value:this.renderer.getPixelRatio()}},vertexShader:`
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
      `}),o=new ui(i,r);return o.renderOrder=4,this.scene.add(o),{geo:i,mat:r}}getTexturesToWarm(){return this.map.texturesToWarm}applyMoonPhase(e){this.moonLight.intensity=e.lightIntensity,this.moonLight.color.setHex(e.tintHex)}setLightMode(e){this.lightMode=e}getLightMode(){return this.lightMode}getCurrentLightColor(){return this.tempColor}raycastTap(e,t){this.raycaster.setFromCamera(new ce(e,t),this.camera);let n=this.raycaster.intersectObjects(this.map.treeHitMeshes,!1);if(n.length>0){let r=n[0].object.userData.treeId;if(r)return{treeId:r,groundPoint:null}}let i=this.raycaster.intersectObjects(this.map.walkables,!1);return i.length>0?{treeId:null,groundPoint:i[0].point.clone()}:{treeId:null,groundPoint:null}}projectToScreen(e){let t=e.clone().project(this.camera),n=t.z>=-1&&t.z<=1;return{x:(t.x*.5+.5)*this.cachedRectWidth,y:(-t.y*.5+.5)*this.cachedRectHeight,visible:n}}resize(e,t){let n=Math.max(1,e),i=Math.max(1,t);this.cachedRectWidth=n,this.cachedRectHeight=i,this.camera.aspect=n/i,this.camera.fov=this.computeFov(n,i),this.camera.updateProjectionMatrix(),this.renderer.setSize(n,i,!1),this.composer.setSize(n,i),this.bloomPass.setSize(Math.floor(n*.5),Math.floor(i*.5)),this.fireflyMat.uniforms.uPixelRatio.value=this.renderer.getPixelRatio()}updateConeSurfaceHeights(){this.flashlightConeMesh.updateMatrixWorld(!0);let e=this.flashlightConeMesh.geometry.attributes.position;for(let t=0;t<e.count;t++)this.coneVertex.fromBufferAttribute(e,t).applyMatrix4(this.flashlightConeMesh.matrixWorld),this.coneSurfaceY.setX(t,Mf(this.coneVertex.x,this.coneVertex.z));this.coneSurfaceY.needsUpdate=!0}getBeamSurfaceRange(){let e=this.coneSurfaceY.array;return[Math.min(...e),Math.max(...e)]}update(e,t,n,i,r,o=!1){this.elapsed+=e,this.mistMat.uniforms.uTime.value=this.elapsed,this.moonLight.position.set(t.x+10,18,t.z+8),this.moonLight.target.position.copy(t);let a=i?.25:1;this.macroMistFade=we.lerp(this.macroMistFade,a,1-Math.exp(-e*4.5)),this.mistMat.uniforms.uMacroFade.value=this.macroMistFade;for(let m of this.mistLayers){let p=this.elapsed*m.driftSpeed+m.phase;m.mesh.position.x=m.baseX+Math.sin(p)*m.driftAmpX,m.mesh.position.y=m.baseY+Math.cos(p*.72)*m.driftAmpY,m.mesh.position.z=m.baseZ+Math.sin(p*.45+1.1)*.26}this.map.update(this.elapsed,r,i,o,e,this.camera.position,t);let l=this.lightMode==="red"?1:0;this.lightBlend=we.lerp(this.lightBlend,l,1-Math.exp(-e*16)),this.tempColor.copy(this.whiteColor).lerp(this.redColor,this.lightBlend),this.flashlight.color.copy(this.tempColor);let c=i?.3:.16;this.scene.environmentIntensity=we.lerp(this.scene.environmentIntensity,c,1-Math.exp(-e*4.5));let h=i?4.2:13.5,u=i?3.4:8.5;this.flashlight.intensity=we.lerp(h,u,this.lightBlend),this.flashlight.distance=we.lerp(17.5,13,this.lightBlend),this.flashlight.angle=we.lerp(Math.PI/5,Math.PI/4.4,this.lightBlend),this.flashlight.penumbra=we.lerp(.76,.92,this.lightBlend),this.flashlight.position.copy(n.origin),this.flashlightTarget.position.copy(n.origin).addScaledVector(n.direction,6.5),this.mistMat.uniforms.uLightPos.value.copy(n.origin),this.mistMat.uniforms.uLightDir.value.copy(n.direction),this.mistMat.uniforms.uLightColor.value.copy(this.tempColor),this.flashlightConeMesh.position.copy(n.origin),this.flashlightConeMesh.lookAt(this.flashlightTarget.position);let d=we.lerp(1,1.12,this.lightBlend),f=we.lerp(1,.8,this.lightBlend);this.flashlightConeMesh.scale.set(d,d,f),i||this.updateConeSurfaceHeights(),this.flashlightConeMat.uniforms.uColor.value.copy(this.tempColor),this.flashlightConeMat.uniforms.uTime.value=this.elapsed,this.flashlightConeMat.uniforms.uEdgePower.value=we.lerp(1.55,2.05,this.lightBlend),this.flashlightConeMat.uniforms.uOpacity.value=i?0:we.lerp(.145,.095,this.lightBlend);let g=this.fireflyGeo.attributes.position,v=this.fireflyGeo.attributes.aGlow;for(let m=0;m<this.fireflies.length;m++){let p=this.fireflies[m],x=this.elapsed*p.speed+p.phase;p.pos.set(p.basePos.x+Math.sin(x)*p.radius,p.basePos.y+Math.sin(x*1.45+1.2)*(p.radius*.45),p.basePos.z+Math.cos(x*.85)*p.radius),p.pulse=Math.max(0,p.pulse-e*1.4);let M=.45+.55*(.5+.5*Math.sin(this.elapsed*2.1+p.phase*2))+p.pulse*.9;g.setXYZ(m,p.pos.x,p.pos.y,p.pos.z),v.setX(m,M)}g.needsUpdate=!0,v.needsUpdate=!0}render(){this.renderer.info.reset(),this.composer.render()}captureThumbnail(){this.renderer.info.reset(),this.composer.render();let e=document.createElement("canvas"),t=160;e.width=t,e.height=t;let n=e.getContext("2d");if(!n)return"";let i=this.canvas.width,r=this.canvas.height,o=Math.min(i,r),a=(i-o)*.5,l=(r-o)*.5;return n.drawImage(this.canvas,a,l,o,o,0,0,t,t),e.toDataURL("image/jpeg",.65)}};async function Bf({renderer:s,scene:e,camera:t,composer:n,textures:i=[]}){let r=[],o=new Set;e.traverseVisible(c=>{c instanceof qn&&o.add(c)});let a=s.getRenderTarget(),l=n!==void 0&&n.passes.filter(c=>c.enabled).length>1;try{e.traverse(c=>{if(c instanceof qn){c.visible&&!o.has(c)&&(r.push({obj:c,visible:c.visible,frustumCulled:c.frustumCulled}),c.visible=!1);return}c instanceof ts||(!c.visible||c.frustumCulled)&&(r.push({obj:c,visible:c.visible,frustumCulled:c.frustumCulled}),c.visible=!0,c.frustumCulled=!1)});for(let c of i)s.initTexture(c);l&&n&&s.setRenderTarget(n.readBuffer),await s.compileAsync(e,t),l&&s.setRenderTarget(a),n?n.render():s.render(e,t),await new Promise(c=>requestAnimationFrame(()=>c()))}finally{l&&s.setRenderTarget(a);for(let c of r)c.obj.visible=c.visible,c.obj.frustumCulled=c.frustumCulled}}function Vh(s,e,t){let n=s.beetles[e];return n.bondNight!==s.nightCount&&(n.bondNight=s.nightCount,n.bondActions=[]),n.bondActions.includes(t)?!1:(n.bondActions.push(t),!0)}function Df(s,e){let t=s.beetles[e];t.captured=!0,t.everSpotted=!0,t.capturedNight=t.capturedNight??s.nightCount,Vh(s,e,"capture")&&(t.affinity=Math.min(100,t.affinity+12),t.wariness=Math.max(0,t.wariness-.1))}function Nf(s,e){let t=s.beetles[e];return!t||t.location==="terrarium"||s.terrarium.slots.length>=s.terrarium.capacity?!1:(t.treeId&&(t.previousTreeId=t.treeId),t.treeId=null,t.location="terrarium",t.captured=!0,t.capturedNight=t.capturedNight??s.nightCount,t.housedAtNight=s.nightCount,t.vitality=Math.max(85,t.vitality),Vh(s,e,"house")&&(t.affinity=Math.min(100,t.affinity+8)),t.lastNote=`\u7B2C ${s.nightCount} \u591C\u8D77\u66AB\u5C45\u65BC\u5F8C\u9662\u5FAE\u98FC\u990A\u7BB1\uFF0C\u5728\u6696\u9EC3\u684C\u71C8\u8207\u82D4\u861A\u6C89\u6728\u9593\u5B89\u5FC3\u6B47\u606F\u3002`,s.terrarium.slots.includes(e)||s.terrarium.slots.push(e),s.ecologyLog.push({night:s.nightCount,beetleIds:[e],text:`\u5C07\u300C${t.nameZh}\u300D\u6EAB\u67D4\u63A5\u56DE\u5F8C\u9662\u5FAE\u98FC\u990A\u7BB1\uFF0C\u6E96\u5099\u597D\u6FD5\u6F64\u82D4\u861A\u8207\u679C\u51CD\u3002`}),Of(s),!0)}var ao=10,qy=8,Yy=4;function Uf(s,e){let t=s.beetles[e];if(!t||t.location!=="terrarium")return{ok:!1,cost:0,affinityGain:0,alreadyFed:!1};if(t.lastFedNight===s.nightCount)return{ok:!1,cost:0,affinityGain:0,alreadyFed:!0};let n=s.economy.stipend>=ao,i=n?ao:0,r=n?qy:Yy;return i>0&&(s.economy.stipend-=i),t.vitality=100,t.affinity=Math.min(100,t.affinity+r),t.lastFedNight=s.nightCount,{ok:!0,cost:i,affinityGain:r,alreadyFed:!1}}function Zy(s,e){let t=new Set;for(let n of xt){let i=s.beetles[n];i.location==="wild"&&i.treeId&&t.add(i.treeId)}return e&&!t.has(e)?e:St.find(n=>!t.has(n))??null}function Ff(s,e,t){let n=s.beetles[e];if(!n||n.location!=="terrarium")return{ok:!1,treeId:null};let i=Zy(s,t??n.previousTreeId??void 0);n.location="wild",n.treeId=i,n.housedAtNight=null,n.releasedCount+=1;let r=Vh(s,e,"release");return r&&(n.affinity=Math.min(100,n.affinity+15),n.wariness=Math.max(0,n.wariness-.15)),n.lastNote=i?`\u7B2C ${s.nightCount} \u591C\u6EAB\u67D4\u653E\u6B78\u81F3${Nt[i].nameZh}\uFF0C\u7260\u7DE9\u7DE9\u632F\u7FC5\u722C\u4E0A\u719F\u6089\u7684\u6A39\u76AE\u3002`:`\u7B2C ${s.nightCount} \u591C\u6EAB\u67D4\u653E\u6B78\u5C71\u6797\uFF0C\u7260\u5DF2\u6084\u6084\u56DE\u5230\u591C\u8272\u6DF1\u8655\u3002`,s.terrarium.slots=s.terrarium.slots.filter(o=>o!==e),s.ecologyLog.push({night:s.nightCount,treeId:i??void 0,beetleIds:[e],text:`\u5C07\u300C${n.nameZh}\u300D\u6EAB\u67D4\u653E\u6B78\u5C71\u6797\uFF08\u7D2F\u8A08\u653E\u6B78 ${n.releasedCount} \u6B21\uFF09${r?"\uFF0C\u89AA\u8FD1\u5EA6\u63D0\u5347\u4E86":""}\u3002`}),Of(s),{ok:!0,treeId:i}}function Of(s){s.ecologyLog.length>18&&s.ecologyLog.splice(0,s.ecologyLog.length-18)}function Vi(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}var $y=2*Math.PI*75,Gh={common:"\u5E38\u898B",notable:"\u6797\u5730\u660E\u661F",apex:"\u9738\u4E3B"},Al=class{handlers;version;titleScreen=document.getElementById("title-screen");startBtn=document.getElementById("btn-start");titleVersionEl=document.getElementById("title-version");titleUpdateBtn=document.getElementById("btn-title-update");topBar=document.getElementById("top-bar");bottomBar=document.getElementById("bottom-thumb-bar");worldLabels=document.getElementById("world-labels");lightModeTint=document.getElementById("light-mode-tint");macroVignette=document.getElementById("macro-vignette");exitMacroBtn=document.getElementById("btn-exit-macro");snapshotBtn=document.getElementById("btn-snapshot");baitQuickBtn=document.getElementById("btn-bait-quick");snapshotFlash=document.getElementById("snapshot-flash");lightBtn=document.getElementById("btn-light-toggle");lightLabel=document.getElementById("light-toggle-label");captureBtn=document.getElementById("btn-capture-hold");captureRingWrap=document.getElementById("capture-ring-wrap");captureRingProgress=document.getElementById("capture-ring-progress");macroTag=document.getElementById("macro-species-tag");macroName=document.getElementById("macro-species-name");macroState=document.getElementById("macro-species-state");macroAlertBar=document.getElementById("macro-alert-bar");macroAlertFill=document.getElementById("macro-alert-fill");toastEl=document.getElementById("field-toast");hintEl=document.getElementById("gentle-hint");nextNightBtn=document.getElementById("btn-next-night");townBtn=document.getElementById("btn-town");townDot=document.getElementById("town-pending-dot");townBackdrop=document.getElementById("town-backdrop");townSheet=this.townBackdrop.querySelector(".modal-sheet");townCloseBtn=document.getElementById("btn-town-close");townStipendEl=document.getElementById("town-stipend");townBody=document.getElementById("town-body");townTabs=Array.from(document.querySelectorAll(".town-tab"));journalBtn=document.getElementById("btn-journal");journalBackdrop=document.getElementById("journal-backdrop");journalDrawer=document.getElementById("journal-drawer");journalCloseBtn=document.getElementById("btn-journal-close");journalSlots=document.getElementById("journal-slots");journalEcoLog=document.getElementById("journal-eco-log");journalNightLabel=document.getElementById("journal-night-label");journalUpdateBtn=document.getElementById("btn-journal-update");journalNewBanner=document.getElementById("btn-journal-new-update");captureChoiceBackdrop=document.getElementById("capture-choice-backdrop");captureChoiceTitle=document.getElementById("capture-choice-title");captureChoiceDesc=document.getElementById("capture-choice-desc");captureHouseBtn=document.getElementById("btn-choice-house");captureReleaseBtn=document.getElementById("btn-choice-release");baitPickerBackdrop=document.getElementById("bait-picker-backdrop");baitPickerTitle=document.getElementById("bait-picker-title");baitPickerDesc=document.getElementById("bait-picker-desc");baitPickerList=document.getElementById("bait-picker-list");baitPickerCloseBtn=document.getElementById("btn-bait-picker-close");muteBtn=document.getElementById("btn-mute");iconSoundOn=document.getElementById("icon-sound-on");iconSoundOff=document.getElementById("icon-sound-off");nightCurtain=document.getElementById("night-curtain");nightCurtainTitle=document.getElementById("night-curtain-title");nightCurtainSub=document.getElementById("night-curtain-sub");nightCurtainEvents=document.getElementById("night-curtain-events");joyBase=document.getElementById("virtual-joystick");joyKnob=document.getElementById("virtual-joystick-knob");labelButtons=new Map;toastTimeout=null;hintTimeout=null;isPlaying=!1;activeTownTab="terrarium";activeBaitTreeId=null;pendingCaptureId=null;latestSave=null;transitionBlocked=!1;modalGuardUntil=0;captureHold=new vl;constructor(e,t){this.version=e,this.handlers=t,this.titleVersionEl.textContent=`v${e}`,this.journalUpdateBtn.textContent=`v${e} \xB7 \u6AA2\u67E5\uFF0F\u66F4\u65B0`,this.baitPickerBackdrop.setAttribute("inert",""),this.captureChoiceBackdrop.setAttribute("inert",""),this.townBackdrop.setAttribute("inert",""),this.journalBackdrop.setAttribute("inert",""),this.buildTreeLabels(),this.bindEvents()}buildTreeLabels(){this.worldLabels.innerHTML="";for(let e of Hi){let t=document.createElement("button");t.type="button",t.className="tree-label",t.dataset.treeId=e.id,t.innerHTML=`<span class="node-dot"></span><span class="tree-title">${e.nameZh}</span><span class="tree-prompt">\u8D70\u8FD1\u89C0\u5BDF</span>`,t.addEventListener("click",n=>{n.stopPropagation(),this.handlers.onTapTreeMarker(e.id)}),this.worldLabels.appendChild(t),this.labelButtons.set(e.id,t)}}closeBackdrop(e){e.classList.contains("open")&&(this.modalGuardUntil=performance.now()+360),e.classList.remove("open"),e.setAttribute("inert","")}bindEvents(){document.addEventListener("click",i=>{this.isAnyModalOpen()||performance.now()>=this.modalGuardUntil||(i.stopPropagation(),i.preventDefault())},!0),this.startBtn.addEventListener("click",()=>{this.startBtn.dataset.gate!=="loading"&&this.handlers.onStart()}),this.titleUpdateBtn.addEventListener("click",()=>this.handlers.onApplyUpdate()),this.journalNewBanner.addEventListener("click",()=>this.handlers.onApplyUpdate()),this.journalUpdateBtn.addEventListener("click",()=>this.handlers.onManualCheckUpdate()),this.lightBtn.addEventListener("click",()=>{this.transitionBlocked||this.handlers.onToggleLight()}),this.exitMacroBtn.addEventListener("click",()=>{this.transitionBlocked||this.handlers.onExitMacro()}),this.snapshotBtn.addEventListener("click",()=>{this.transitionBlocked||this.handlers.onTakeSnapshot()}),this.baitQuickBtn.addEventListener("click",()=>{this.transitionBlocked||this.activeBaitTreeId&&this.handlers.onApplyBaitQuick(this.activeBaitTreeId)}),this.nextNightBtn.addEventListener("click",()=>{this.transitionBlocked||this.handlers.onNextNight()}),this.muteBtn.addEventListener("click",()=>this.handlers.onToggleMute()),this.townBtn.addEventListener("click",()=>{this.transitionBlocked||this.openTown()}),this.townCloseBtn.addEventListener("click",()=>this.closeTown()),this.townBackdrop.addEventListener("click",i=>{i.target===this.townBackdrop&&this.closeTown()});for(let i of this.townTabs)i.addEventListener("click",()=>{let r=i.dataset.tab;this.activeTownTab=r,this.updateTownTabHighlight(),this.latestSave&&this.renderTown(this.latestSave)});this.journalBtn.addEventListener("click",()=>{this.transitionBlocked||this.openJournal()}),this.journalCloseBtn.addEventListener("click",()=>this.closeJournal()),this.journalBackdrop.addEventListener("click",i=>{i.target===this.journalBackdrop&&this.closeJournal()}),this.captureHouseBtn.addEventListener("click",i=>{i.stopPropagation();let r=this.pendingCaptureId;r&&(this.pendingCaptureId=null,this.handlers.onHouseCaptured(r))}),this.captureReleaseBtn.addEventListener("click",i=>{i.stopPropagation();let r=this.pendingCaptureId;r&&(this.pendingCaptureId=null,this.handlers.onReleaseAfterCapture(r))}),this.baitPickerCloseBtn.addEventListener("click",()=>this.closeBaitPicker()),this.baitPickerBackdrop.addEventListener("click",i=>{i.target===this.baitPickerBackdrop&&this.closeBaitPicker()});let e=i=>{i.preventDefault(),!(this.isModalInputGuarded()||!this.captureHold.press(i))&&(this.captureBtn.classList.add("holding"),this.handlers.onHoldCaptureChange(!0))},t=()=>{this.captureBtn.classList.remove("holding"),this.handlers.onHoldCaptureChange(!1)},n=i=>{this.captureHold.release(i.pointerId)&&t()};this.captureBtn.addEventListener("pointerdown",e),window.addEventListener("pointerup",n),window.addEventListener("pointercancel",n),this.captureBtn.addEventListener("pointerleave",i=>{i.buttons===0&&n(i)}),window.addEventListener("blur",()=>{this.captureHold.reset(),t()})}updateTownTabHighlight(){for(let e of this.townTabs)e.classList.toggle("active",e.dataset.tab===this.activeTownTab)}isJournalOpen(){return this.journalBackdrop.classList.contains("open")}isAnyModalOpen(){return this.journalBackdrop.classList.contains("open")||this.townBackdrop.classList.contains("open")||this.captureChoiceBackdrop.classList.contains("open")||this.baitPickerBackdrop.classList.contains("open")}isModalInputGuarded(){return this.isAnyModalOpen()||performance.now()<this.modalGuardUntil}openBaitPicker(e,t){this.clearToast(),this.baitPickerTitle.textContent=`\u5728${Nt[e].nameZh}\u5857\u62B9\u8A98\u990C`;let n=t.baits[e];this.baitPickerDesc.textContent=n?`\u76EE\u524D\u6A39\u4E0A\u5DF2\u6709\u300C${_n[n.baitId].nameZh}\u300D\uFF08\u5269 ${n.nightsLeft} \u665A\uFF09\u3002\u9078\u64C7\u5176\u4ED6\u8A98\u990C\u5C07\u8986\u84CB\u539F\u6709\u9999\u6C23\u3002`:"\u9078\u64C7\u4E00\u7A2E\u963F\u73E0\u59E8\u7684\u5929\u7136\u8A98\u990C\uFF0C\u6EAB\u67D4\u5438\u5F15\u559C\u597D\u7684\u7532\u87F2\u524D\u4F86\u3002",this.baitPickerList.innerHTML="";for(let i of Ui){let r=t.economy.baitInventory[i]??0;if(r<=0)continue;let o=_n[i],a=!!(n&&n.baitId===i&&n.nightsLeft>=o.nights),l=document.createElement("button");l.type="button",l.className=`mini-btn wide${i==="rice_wine"?" accent":""}`,l.disabled=a,l.textContent=a?`${o.nameZh}\uFF08\u5DF2\u5857\u6EFF ${o.nights} \u665A\uFF09`:`${o.nameZh}\uFF08\u6301\u6709 ${r} \xB7 ${o.nights} \u665A\uFF09`,l.addEventListener("click",()=>{this.transitionBlocked||(this.closeBaitPicker(),this.handlers.onSelectBait(e,i))}),this.baitPickerList.appendChild(l)}this.baitPickerBackdrop.removeAttribute("inert"),this.baitPickerBackdrop.classList.add("open")}closeBaitPicker(){this.closeBackdrop(this.baitPickerBackdrop),this.baitPickerList.innerHTML=""}showUpdateBanner(e){let t=`\u6709\u65B0\u7248 v${e}\uFF0C\u9EDE\u9019\u88E1\u66F4\u65B0`;this.titleUpdateBtn.textContent=t,this.titleUpdateBtn.classList.add("visible"),this.journalNewBanner.textContent=t,this.journalNewBanner.classList.add("visible")}hideUpdateBanner(){this.titleUpdateBtn.classList.remove("visible"),this.journalNewBanner.classList.remove("visible")}setTransitionBlocked(e){this.transitionBlocked=e;let t=[this.topBar,this.bottomBar,this.worldLabels,this.baitQuickBtn,this.exitMacroBtn,this.snapshotBtn];for(let i of t)e?i.setAttribute("inert",""):i.removeAttribute("inert");let n=[this.baitPickerBackdrop,this.captureChoiceBackdrop,this.townBackdrop,this.journalBackdrop];for(let i of n)e||!i.classList.contains("open")?i.setAttribute("inert",""):i.removeAttribute("inert")}updatePendingBadge(e){this.townDot.classList.toggle("visible",e>0)}updateBaitControl(e,t){this.activeBaitTreeId=t;let n=Ui.reduce((r,o)=>r+(e.economy.baitInventory[o]??0),0),i=this.isPlaying&&t!==null&&n>0;if(this.baitQuickBtn.classList.toggle("visible",i),i&&t){let r=e.baits[t];this.baitQuickBtn.textContent=r?`\u7E8C\u88DC\u8A98\u990C\uFF08\u5269${r.nightsLeft}\u665A\uFF09`:`\u5857\u62B9\u8A98\u990C\uFF08${n}\uFF09`}}markReady(){this.startBtn.dataset.gate="ready",this.startBtn.textContent="\u5165\u6797\u63A2\u7D22"}markLoadError(e){this.startBtn.dataset.gate="loading",this.startBtn.textContent="\u8F09\u5165\u5931\u6557\uFF0C\u8ACB\u91CD\u6574",this.showToast(e,1e4)}enterPlaying(){this.isPlaying=!0,this.titleScreen.classList.add("hidden"),this.titleScreen.setAttribute("inert",""),this.topBar.classList.add("visible"),this.bottomBar.classList.add("visible"),this.worldLabels.classList.add("active");let e=window.matchMedia("(pointer: coarse)").matches;this.hintEl.textContent=e?"\u62D6\u66F3\u79FB\u52D5\u6216\u9EDE\u64CA\u5C0F\u5F91\u524D\u884C \xB7 \u9760\u8FD1\u6A39\u6728\u9EDE\u64CA\u89C0\u5BDF":"WASD \u79FB\u52D5\u6216\u9EDE\u64CA\u6797\u9593\u5C0F\u5F91 \xB7 \u9760\u8FD1\u6A39\u6728\u9EDE\u64CA\u89C0\u5BDF",this.hintEl.classList.add("visible"),this.hintTimeout&&window.clearTimeout(this.hintTimeout),this.hintTimeout=window.setTimeout(()=>{this.hintEl.classList.remove("visible")},5e3)}setJoystickVisual(e,t,n,i,r){if(!e){this.joyBase.classList.remove("active");return}this.joyBase.classList.add("active"),this.joyBase.style.left=`${t}px`,this.joyBase.style.top=`${n}px`,this.joyKnob.style.transform=`translate(${i}px, ${r}px)`}setLightMode(e){let t=e==="red";this.lightBtn.classList.toggle("red-mode",t),this.lightModeTint.classList.toggle("red-mode",t),this.lightLabel.textContent=t?"\u7D05\u5149":"\u767D\u5149"}setMuted(e){this.iconSoundOn.style.display=e?"none":"block",this.iconSoundOff.style.display=e?"block":"none"}setMacroMode(e,t,n=!1,i=!1,r){this.macroVignette.classList.toggle("active",e),this.exitMacroBtn.classList.toggle("visible",e),this.snapshotBtn.classList.toggle("visible",e&&n),this.baitQuickBtn.classList.toggle("macro-pos",e),this.worldLabels.classList.toggle("hidden",e),this.bottomBar.classList.toggle("macro-layout",e),this.macroTag.classList.toggle("visible",e),this.toastEl.classList.toggle("macro-active",e),this.captureBtn.classList.toggle("visible",e&&n&&!i),this.macroAlertBar.classList.toggle("hidden",!n||i),e?(this.hintTimeout&&(window.clearTimeout(this.hintTimeout),this.hintTimeout=null),this.hintEl.classList.remove("visible"),this.clearToast(),this.joyBase.classList.remove("active"),t&&(this.macroName.textContent=t),n||(this.macroState.textContent=r??"\u6A39\u76AE\u4E0A\u5FAE\u5149\u6D41\u52D5\uFF0C\u6B64\u523B\u672A\u898B\u7532\u87F2\u68F2\u606F",this.macroState.classList.remove("state-alert","state-calm"),this.captureRingWrap.classList.remove("visible","alert"))):(this.captureBtn.classList.remove("holding"),this.captureRingWrap.classList.remove("visible","alert"))}updateMacroHUD(e,t,n,i,r=0,o="white"){if(i){this.macroState.textContent="\u5DF2\u8A18\u9304\u904E\u7684\u670B\u53CB \xB7 \u975C\u975C\u89C0\u5BDF\u4E2D",this.macroState.classList.remove("state-alert","state-calm"),this.macroAlertBar.classList.add("hidden"),this.captureRingWrap.classList.remove("visible");return}this.macroAlertBar.classList.remove("hidden");let a=Math.max(0,Math.min(1,r));this.macroAlertFill.style.width=`${Math.round(a*100)}%`,this.macroAlertFill.classList.toggle("calming",o==="red"),t==="ALERT"?(this.macroState.textContent=o==="red"?"\u7D05\u5149\u5B89\u64AB\u4E2D\uFF0C\u8B66\u6212\u6B63\u5728\u6D88\u9000\u2026":"\u8B66\u6212\u4E2D\uFF01\u5207\u63DB\u7D05\u5149\u6216\u79FB\u958B\u5149\u675F",this.macroState.classList.toggle("state-alert",o!=="red"),this.macroState.classList.toggle("state-calm",o==="red")):t==="FEEDING"&&(n>.02?(this.macroState.textContent="\u96D9\u624B\u7DE9\u6162\u9760\u8FD1\u4E2D\u2026",this.macroState.classList.remove("state-alert","state-calm")):o==="red"&&a>.06?(this.macroState.textContent="\u7D05\u5149\u67D4\u548C\u5B89\u64AB\u4E2D\uFF0C\u6B63\u5728\u5E73\u975C\u4E0B\u4F86",this.macroState.classList.remove("state-alert"),this.macroState.classList.add("state-calm")):o==="white"&&a>.14?(this.macroState.textContent="\u767D\u5149\u904E\u4EAE\uFF0C\u7532\u87F2\u958B\u59CB\u4E0D\u5B89\u2026",this.macroState.classList.add("state-alert"),this.macroState.classList.remove("state-calm")):o==="red"?(this.macroState.textContent="\u7D05\u5149\u67D4\u548C\u89C0\u5BDF\u4E2D \xB7 \u5B89\u5FC3\u5438\u98DF",this.macroState.classList.remove("state-alert"),this.macroState.classList.add("state-calm")):(this.macroState.textContent="\u6B63\u5728\u5438\u98DF\u6A39\u6DB2\uFF08\u767D\u5149\u76F4\u5C04\u6703\u9A5A\u52D5\u7260\uFF09",this.macroState.classList.remove("state-alert","state-calm")));let l=n>.01||t==="ALERT";this.captureRingWrap.classList.toggle("visible",l&&e.visible),this.captureRingWrap.classList.toggle("alert",t==="ALERT"),e.visible&&(this.captureRingWrap.style.left=`${e.x}px`,this.captureRingWrap.style.top=`${e.y}px`);let c=$y*(1-Math.max(0,Math.min(1,n)));this.captureRingProgress.style.strokeDashoffset=`${c}`}updateTreeLabels(e,t,n,i){if(!this.isPlaying||!n){for(let l of this.labelButtons.values())l.style.display="none";return}let r=window.innerWidth,o=window.innerHeight,a=new R;for(let l of Hi){let c=this.labelButtons.get(l.id);if(!c)continue;a.set(...l.labelAnchor);let h=e.projectToScreen(a),u=h.visible&&h.x>42&&h.x<r-42&&h.y>106&&h.y<o-122;c.style.display=u?"flex":"none",u&&(c.style.left=`${h.x}px`,c.style.top=`${h.y}px`);let d=l.id===t;c.classList.toggle("nearby",d);let f=!!i.baits[l.id];c.classList.toggle("baited",f);let g=c.querySelector(".tree-prompt");g&&(g.textContent=d?f?"\u9999\u990C\u4E2D \xB7 \u9EDE\u64CA\u89C0\u5BDF":"\u9EDE\u64CA\u9760\u8FD1\u89C0\u5BDF":f?"\u9999\u990C\u6563\u767C\u4E2D":"\u6B65\u884C\u524D\u5F80")}}clearToast(){this.toastTimeout&&(window.clearTimeout(this.toastTimeout),this.toastTimeout=null),this.toastEl.classList.remove("show")}showToast(e,t=3400){this.hintEl.classList.remove("visible"),this.toastEl.textContent=e,this.toastEl.classList.add("show"),this.toastTimeout&&window.clearTimeout(this.toastTimeout),this.toastTimeout=window.setTimeout(()=>{this.toastEl.classList.remove("show"),this.toastTimeout=null},t)}triggerSnapshotFlash(){this.snapshotFlash.classList.add("flash"),requestAnimationFrame(()=>{requestAnimationFrame(()=>{this.snapshotFlash.classList.remove("flash")})})}async playNightTransition(e){this.nightCurtainTitle.textContent="\u591C\u8272\u8F49\u63DB\u4E2D",this.nightCurtainSub.textContent="\u5C71\u98A8\u5439\u904E\u6A39\u68A2\u2026",this.nightCurtainEvents.textContent="",this.nightCurtain.classList.add("visible"),await new Promise(n=>window.setTimeout(n,700));let t=e();this.nightCurtainTitle.textContent=`\u7B2C ${t.nightCount} \u591C`,this.nightCurtainSub.textContent=`\u5C71\u5D50\u518D\u8D77 \xB7 \u4ECA\u591C${t.moonName}`,this.nightCurtainEvents.textContent=t.summaryText,await new Promise(n=>window.setTimeout(n,1150)),this.nightCurtain.classList.remove("visible"),await new Promise(n=>window.setTimeout(n,650))}openCaptureChoice(e,t){this.pendingCaptureId=e.id,this.captureChoiceTitle.textContent=`\u8F15\u8F15\u6367\u8D77\u4E86\u300C${e.nameZh}\u300D`,this.captureChoiceDesc.textContent=`${e.sizeMm} mm \xB7 ${Gh[e.rarity]}\u3002\u8981\u5E36\u56DE\u5F8C\u9662\u5FAE\u98FC\u990A\u7BB1\u7167\u8B77\u4E00\u9663\u5B50\uFF0C\u9084\u662F\u6EAB\u67D4\u8A18\u4E0B\u5F8C\u7559\u5728\u6A39\u5E79\uFF1F`,this.captureHouseBtn.disabled=!t,this.captureHouseBtn.textContent=t?"\u5E36\u56DE\u5F8C\u9662\u98FC\u990A\u7BB1":"\u98FC\u990A\u7BB1\u5DF2\u6EFF\uFF083/3\uFF09",this.captureChoiceBackdrop.removeAttribute("inert"),this.captureChoiceBackdrop.classList.add("open")}closeCaptureChoice(){this.pendingCaptureId=null,this.closeBackdrop(this.captureChoiceBackdrop)}openTown(e){this.transitionBlocked||(this.clearToast(),e&&(this.activeTownTab=e),this.updateTownTabHighlight(),this.latestSave&&this.renderTown(this.latestSave),this.townSheet.scrollTop=0,this.townBackdrop.removeAttribute("inert"),this.townBackdrop.classList.add("open"))}closeTown(){this.closeBackdrop(this.townBackdrop)}renderTown(e){if(this.latestSave=e,this.townStipendEl.textContent=`${e.economy.stipend} \u9EDE`,this.townBody.innerHTML="",this.activeTownTab==="terrarium"){let n=document.createElement("div");if(n.className="panel-subnote",n.textContent=`\u5F8C\u9662\u5FAE\u98FC\u990A\u7BB1 \xB7 ${e.terrarium.slots.length} / ${e.terrarium.capacity} \u69FD\uFF08\u6EAB\u6F64\u6696\u71C8\u30FB\u82D4\u861A\u6C89\u6728\uFF09`,this.townBody.appendChild(n),e.terrarium.slots.length===0){let i=document.createElement("div");i.className="empty-card",i.textContent="\u73BB\u7483\u751F\u614B\u76D2\u6B63\u975C\u975C\u7B49\u5F85\u7B2C\u4E00\u4F4D\u5BA2\u4EBA\u3002\u5728\u5FAE\u8DDD\u89C0\u5BDF\u4E2D\u9577\u6309\u8F15\u67D4\u6355\u6349\u5F8C\uFF0C\u5373\u53EF\u5E36\u56DE\u7167\u8B77\u4E26\u653E\u6B78\u3002",this.townBody.appendChild(i);return}for(let i of e.terrarium.slots){let r=e.beetles[i],o=r.lastFedNight===e.nightCount,a=o?"\u4ECA\u665A\u5DF2\u7167\u8B77":e.economy.stipend>=ao?`\u9935\u98DF\u679C\u51CD\uFF08${ao} \u9EDE\uFF09`:"\u5C71\u6797\u679C\u9732\uFF08\u514D\u8CBB\uFF09",l=document.createElement("div");l.className="town-card",l.innerHTML=`
          <div class="town-card-head">
            <span class="slot-name">${r.nameZh}</span>
            <span class="slot-badge done">${Gh[r.rarity]} \xB7 ${r.sizeMm}mm</span>
          </div>
          <div class="town-card-meta">\u6D3B\u529B ${r.vitality} \xB7 \u89AA\u8FD1\u5EA6 ${r.affinity} \xB7 \u653E\u6B78 ${r.releasedCount} \u6B21</div>
          <div class="town-card-actions">
            <button type="button" class="mini-btn" data-action="feed"${o?" disabled":""}>${a}</button>
            <button type="button" class="mini-btn accent" data-action="release">\u653E\u6B78\u5C71\u6797</button>
          </div>
        `,l.querySelector('[data-action="feed"]')?.addEventListener("click",()=>this.handlers.onFeedBeetle(i)),l.querySelector('[data-action="release"]')?.addEventListener("click",()=>this.handlers.onReleaseTerrariumBeetle(i)),this.townBody.appendChild(l)}return}if(this.activeTownTab==="chen"){let n=cr(e),i=document.createElement("div");i.className="panel-subnote",i.textContent="\u5C0F\u9673\u7814\u7A76\u54E1\uFF1A\u300C\u5FAE\u8DDD\u751F\u614B\u7167\u3001\u521D\u6B21\u76EE\u64CA\u8207\u5730\u76E4\u65B0\u6293\u75D5\u90FD\u53EF\u4EE5\u5E36\u4F86\u63DB\u7814\u7A76\u6D25\u8CBC\uFF01\u300D",this.townBody.appendChild(i);let r=document.createElement("div");if(r.className="town-card",n.total>0){let o=n.items.map(a=>`<div class="claim-row"><span>${Vi(a.label)}</span><span>+${a.points} \u9EDE</span></div>`).join("");r.innerHTML=`${o}<button type="button" class="mini-btn accent wide" id="btn-claim-stipend">\u63D0\u4EA4\u4E26\u9818\u53D6 ${n.total} \u9EDE\u6D25\u8CBC</button>`,r.querySelector("#btn-claim-stipend")?.addEventListener("click",()=>this.handlers.onClaimStipend())}else r.innerHTML='<div class="empty-inline">\u76EE\u524D\u6C92\u6709\u672A\u63D0\u4EA4\u7684\u65B0\u767C\u73FE\u3002\u53BB\u6797\u9593\u62CD\u4E0B\u7532\u87F2\u8EAB\u5F71\u6216\u89C0\u5BDF\u4E0B\u4E00\u591C\u7684\u6293\u75D5\u5427\uFF01</div>';this.townBody.appendChild(r);return}let t=document.createElement("div");t.className="panel-subnote",t.textContent="\u963F\u73E0\u59E8\u96DC\u8CA8\u5E97\uFF1A\u300C\u5929\u7136\u767C\u9175\u7684\u679C\u871C\u4E0D\u50B7\u751F\u614B\uFF0C\u5857\u5728\u6A39\u5E79\u4E0A\u80FD\u6EAB\u67D4\u5F15\u4F86\u8001\u670B\u53CB\u5594\u3002\u300D",this.townBody.appendChild(t);for(let n of Ui){let i=_n[n],r=e.economy.baitInventory[n]??0,o=e.economy.stipend>=i.price,a=document.createElement("div");a.className="town-card",a.innerHTML=`
        <div class="town-card-head">
          <span class="slot-name">${i.nameZh}</span>
          <span class="slot-badge">${i.nights} \u665A \xB7 \u6301\u6709 ${r}</span>
        </div>
        <div class="town-card-meta">${i.desc}</div>
        <div class="town-card-actions">
          <button type="button" class="mini-btn accent"${o?"":" disabled"}>\u8CFC\u8CB7\uFF08${i.price} \u9EDE\uFF09</button>
        </div>
      `,a.querySelector("button")?.addEventListener("click",()=>this.handlers.onBuyBait(n)),this.townBody.appendChild(a)}}renderJournal(e){this.latestSave=e;let t=Fn[e.moonPhaseIndex%Fn.length];this.journalNightLabel.textContent=`\u7B2C ${e.nightCount} \u591C \xB7 ${t.name}`,this.journalSlots.innerHTML="";for(let n of xt){let i=e.beetles[n],r=sn[n],o=document.createElement("div");o.className=`journal-slot${i.captured?" captured":""}`;let a=lh(i.snapshotDataUrl),l=a?`<img src="${a}" alt="${Vi(i.nameZh)}" />`:r.modelPath.includes("stag")||n==="crimson_edge"?'<svg viewBox="0 0 64 64"><path d="M24 10 C20 18 22 24 27 26 M40 10 C44 18 42 24 37 26 M24 28 C20 36 22 48 27 54 L37 54 C42 48 44 36 40 28 Z"/></svg>':'<svg viewBox="0 0 64 64"><path d="M32 10 L26 22 M32 10 L35 16 M32 22 C22 26 20 42 24 52 C28 56 36 56 40 52 C44 42 42 26 32 22 Z"/></svg>',c=i.location==="terrarium"?"\u98FC\u990A\u7BB1\u4E2D":i.captured?`\u5DF2\u8A18\u9304 \xB7 \u89AA\u8FD1 ${i.affinity}`:i.fledCount>0?"\u66FE\u53D7\u9A5A\u98DB\u96E2":i.treeId?Nt[i.treeId].nameZh:"\u96B1\u853D\u4E2D",h=i.scars.length>0?`<div class="slot-scar">\u5370\u8A18\uFF1A${Vi(i.scars.join("\u3001"))}</div>`:"";o.innerHTML=`
        <div class="slot-thumb">${l}</div>
        <div class="slot-info">
          <div class="slot-name-row">
            <span class="slot-name">${Vi(i.nameZh)} <small class="rarity-chip ${i.rarity}">${Gh[i.rarity]}</small></span>
            <span class="slot-badge${i.captured||i.location==="terrarium"?" done":""}">${Vi(c)}</span>
          </div>
          <div class="slot-sci">${Vi(i.scientificName)} \xB7 ${i.sizeMm}mm</div>
          ${h}
          <p class="slot-note">${Vi(i.lastNote)}</p>
        </div>
      `,this.journalSlots.appendChild(o)}this.journalEcoLog.innerHTML=e.ecologyLog.slice(-6).reverse().map(n=>`<div class="eco-row"><span class="eco-night">\u7B2C${n.night}\u591C</span><span>${Vi(n.text)}</span></div>`).join("")}openJournal(){this.transitionBlocked||(this.clearToast(),this.journalDrawer.scrollTop=0,this.journalBackdrop.removeAttribute("inert"),this.journalBackdrop.classList.add("open"))}closeJournal(){this.closeBackdrop(this.journalBackdrop)}};var lo="0.2.2",Rl="saplight_night_beetles_v1";async function Ky(){let s=document.getElementById("game-canvas"),e=new al,t=new wl(s),n=Date.now(),i=hf(await tf(Rl,null),n),r=0,o=!1;uf(i,n)?(i.nightCount+=1,i.moonPhaseIndex=(i.moonPhaseIndex+1)%Fn.length,r=ch(i,{nowMs:n,isOffline:!0}).length,o=!await rh(Rl,i)):i.lastPlayedAt=n;let a="title",l=!1,c=null,h=null,u=null,d=null,f=!1,g=null,v=0,m=0,p=()=>{let L=Date.now();L-m<6e3||(m=L,V.showToast("\u88DD\u7F6E\u5132\u5B58\u7A7A\u9593\u5DF2\u6EFF\u6216\u53D7\u9650\uFF0C\u672C\u6B21\u9032\u5EA6\u53EF\u80FD\u7121\u6CD5\u4FDD\u5B58",4200))},x=()=>{i.lastPlayedAt=Date.now(),rh(Rl,i).then(L=>{L||p()})},M=()=>{t.map.setChewMarks(i.chewMarks),t.map.updateClawScarVisuals(i.clawScars),t.map.updateBaitVisuals(i.baits),V.renderJournal(i),V.renderTown(i),V.updatePendingBadge(cr(i).total),V.updateBaitControl(i,T.getNearbyTree()??h)},y=async(L=!1)=>{let Z=Date.now();if(!L&&Z-v<6e4)return;v=Z;let $=oh(),me=await sf($,lo);me.status==="update"?(g=me.version,V.showUpdateBanner(me.version),L&&V.showToast(`\u767C\u73FE\u65B0\u7248 v${me.version}\uFF0C\u9EDE\u64CA\u66F4\u65B0\u6309\u9215\u5373\u53EF\u8F09\u5165`,3600)):me.status==="current"?(g=null,V.hideUpdateBanner(),L&&V.showToast(`\u76EE\u524D\u5DF2\u662F\u6700\u65B0\u7248\u672C v${lo}`,2600)):(g=null,V.hideUpdateBanner(),L&&V.showToast("\u76EE\u524D\u7121\u6CD5\u9023\u7DDA\u6AA2\u67E5\u66F4\u65B0\uFF0C\u8ACB\u78BA\u8A8D\u7DB2\u8DEF\u5F8C\u518D\u8A66",3e3))},T=new ml(t.scene,t.camera,t.map,{onStep:L=>{e.playFootstep(L)},onArriveAtTree:L=>{a==="playing"&&T.getMode()==="exploration"&&C(L)}});T.setAspect(window.innerWidth/Math.max(1,window.innerHeight));let A=()=>{let L=Fn[i.moonPhaseIndex%Fn.length];t.applyMoonPhase(L),S.setMoonWarinessBonus(L.warinessBonus)},S=new fl(t.scene,t.gltfLoader,{onAlertStart:L=>{e.playAlertRasp(),c===L&&navigator.vibrate?.(18)},onFled:(L,Z,$,me)=>{e.playWingBuzz(),navigator.vibrate?.([20,40,30]);let Me=i.beetles[L];Me.previousTreeId=Z,Me.treeId=$,Me.fledCount+=1,Me.wariness=Math.min(1,Me.wariness+.16),Me.spottedThisNight=!1,Me.lastNote=$?`\u7B2C ${i.nightCount} \u591C\u53D7\u9A5A\u632F\u7FC5\u98DB\u96E2\u4E86${gt[Z].nameZh}\uFF0C\u5F80${gt[$].nameZh}\u65B9\u5411\u98DB\u53BB\u3002`:`\u7B2C ${i.nightCount} \u591C\u53D7\u9A5A\u98DB\u96E2\u4E86${gt[Z].nameZh}\uFF0C\u96B1\u5165\u591C\u6797\u6DF1\u8655\u3002`,i.chewMarks[Z]=!0,c=null,h=null,u=null,d=L,S.setCaptureTarget(null),V.closeCaptureChoice(),T.startFleeWatch(me,2.7),V.setMacroMode(!1),V.showToast($?`${Me.nameZh}\u53D7\u9A5A\u632F\u7FC5\u8D77\u98DB\uFF01\u6B63\u98DB\u5F80${gt[$].nameZh}\u65B9\u5411\u2026`:`${Me.nameZh}\u53D7\u9A5A\u98DB\u5165\u591C\u6797\u6DF1\u8655\uFF0C\u660E\u665A\u518D\u5FAA\u9999\u6C23\u5C0B\u8A2A\u5427`,4200),M(),x()},onFleeFlightProgress:(L,Z)=>{d===L&&T.updateFleeWatchTarget(Z)},onFleeLanded:(L,Z)=>{d===L&&(d=null,V.showToast(Z?`${i.beetles[L].nameZh}\u505C\u843D\u5728\u4E86${gt[Z].nameZh}\u4E0A\uFF0C\u6CBF\u8457\u6797\u9593\u5C0F\u5F91\u53BB\u5C0B\u8A2A\u5427`:`${i.beetles[L].nameZh}\u5DF2\u96B1\u5165\u6797\u9593\u6DF1\u8655\uFF0C\u660E\u665A\u4E5F\u8A31\u6703\u56DE\u4F86`,3800))},onCaptured:L=>{e.playCaptureChime(),navigator.vibrate?.(25),S.setCaptureTarget(null),S.resetAlertness(L),u=L,Df(i,L);let Z=i.beetles[L];Z.lastNote=`\u7B2C ${i.nightCount} \u591C\u65BC${Nt[Z.treeId??"ash"].nameZh}\u4EE5\u67D4\u548C\u5FAE\u5149\u8F15\u5DE7\u8A18\u9304\u3002${sn[L].defaultNote}`,Z.snapshotDataUrl||(Z.snapshotDataUrl=t.captureThumbnail()),V.setMacroMode(!0,Z.nameZh,!0,!0),V.openCaptureChoice(Z,i.terrarium.slots.length<i.terrarium.capacity),M(),x()},onSpotted:(L,Z)=>{let $=i.beetles[L],me=Nt[$.treeId??"ash"].nameZh;$.fledCount>0?V.showToast(`${$.nameZh}\u5C31\u5728\u9019\u88E1\u2026\u4ECA\u665A\u7260\u6BD4\u5148\u524D\u66F4\u8B66\u89BA\u4E86`,3400):$.releasedCount>0?V.showToast(`\u5728${me}\u91CD\u9022\u4E86\u66FE\u7D93\u653E\u6B78\u7684\u300C${$.nameZh}\u300D`,3400):Z?i.nightCount>1&&V.showToast(`\u5728${me}\u518D\u6B21\u9047\u898B\u4E86${$.nameZh}`,3200):V.showToast(`\u5728${me}\u521D\u6B21\u9047\u898B\u4E86\u300C${$.nameZh}\u300D`,3200),M()}}),C=L=>{if(a!=="playing")return;V.clearToast(),h=L,u=null;let Z=S.getBeetleAtTree(L,i.beetles);if(Z){let $=i.beetles[Z];c=Z;let me=S.getWorldPosition(Z);T.enterMacro(L,me),S.setCaptureTarget(Z),S.startEntryGrace(3),V.setMacroMode(!0,$.nameZh,!0,!1)}else{c=null;let $=gt[L],me=L==="hollow"?new R($.perchPosition[0],$.position[1]+1.24,$.perchPosition[2]):new R(...$.perchPosition);T.enterMacro(L,me),S.setCaptureTarget(null);let Me=i.baits[L],Le=Me?`\u6A39\u76AE\u9084\u5E36\u8457\u300C${_n[Me.baitId].nameZh}\u300D\u7684\u9999\u6C23\uFF08\u5269 ${Me.nightsLeft} \u665A\uFF09`:i.clawScars[L]>0?"\u6A39\u76AE\u7559\u8457\u65B0\u9BAE\u7684\u5730\u76E4\u722D\u596A\u6293\u75D5\uFF0C\u4ECA\u665A\u53EF\u80FD\u6709\u8A2A\u5BA2\u4F86\u904E":i.chewMarks[L]?"\u6A39\u76AE\u7559\u8457\u5543\u98DF\u904E\u7684\u6A39\u6DB2\u75D5\u8DE1\uFF0C\u7532\u87F2\u5DF2\u98DB\u5F80\u5225\u8655\u2026":"\u6A39\u76AE\u4E0A\u5FAE\u5149\u6D41\u52D5\uFF0C\u6B64\u523B\u672A\u898B\u7532\u87F2\u68F2\u606F";V.setMacroMode(!0,$.nameZh,!1,!1,Le)}V.updateBaitControl(i,L)},b=()=>{T.isInMacro()&&(V.clearToast(),V.closeCaptureChoice(),c=null,h=null,u=null,S.setCaptureTarget(null),T.exitMacro(),V.setMacroMode(!1),V.updateBaitControl(i,T.getNearbyTree()))},_=L=>{if(a!=="playing"||T.getMode()!=="exploration")return;V.clearToast();let Z=gt[L],$=T.getExplorerPosition();Math.hypot($.x-Z.position[0],$.z-Z.position[2])<=Z.interactRadius?C(L):(T.walkToTree(L),V.showToast(`\u6CBF\u8457\u5C0F\u5F91\u524D\u5F80${Z.nameZh}\u2026`,2200))},P=()=>{if(a!=="playing")return;let L=t.getLightMode()==="white"?"red":"white";t.setLightMode(L),V.setLightMode(L),e.playFlashlightClick(),navigator.vibrate?.(10)},U=()=>{f||a!=="playing"||(f=!0,V.setTransitionBlocked(!0),V.clearToast(),V.closeTown(),V.closeJournal(),V.closeBaitPicker(),b(),V.playNightTransition(()=>{let L=i.nightCount+1,Z=(i.moonPhaseIndex+1)%Fn.length,$=Fn[Z];i.nightCount=L,i.moonPhaseIndex=Z;let me=ch(i,{nowMs:Date.now()});return A(),S.syncFromSave(i.beetles),M(),x(),{nightCount:L,moonName:$.name,summaryText:me.map(Me=>Me.text).join(`
`)}}).finally(()=>{V.setTransitionBlocked(!1),f=!1}))},N=(L,Z)=>{let $=Ui.filter(Me=>(i.economy.baitInventory[Me]??0)>0);if(!Z){if($.length===0)return V.showToast("\u76EE\u524D\u6C92\u6709\u8A98\u990C\uFF0C\u53EF\u5230\u300C\u64DA\u9EDE \u2192 \u963F\u73E0\u59E8\u96DC\u8CA8\u300D\u8CFC\u8CB7",2800),!1;if($.length>=2||i.baits[L])return V.openBaitPicker(L,i),!1;Z=$[0]}let me=Sf(i,L,Z);if(me)e.playCaptureChime(),V.showToast(`\u5DF2\u5728${Nt[L].nameZh}\u5857\u4E0A\u300C${_n[Z].nameZh}\u300D\uFF0C\u660E\u665A\u9999\u6C23\u5C07\u5F15\u4F86\u5E38\u5BA2`,3200),M(),x();else{let Me=i.baits[L];Me&&Me.baitId===Z&&Me.nightsLeft>=_n[Z].nights&&V.showToast(`\u9019\u68F5\u6A39\u7684\u300C${_n[Z].nameZh}\u300D\u9084\u5F88\u65B0\u9BAE\uFF0C\u4E0D\u9700\u8981\u91CD\u8907\u5857\u62B9`,2600)}return me},D=()=>{let L=Tf(i);return L.earned>0&&e.playCaptureChime(),V.showToast(L.comment,3800),M(),x(),L.earned},z=L=>{let Z=Ef(i,L);return Z?(e.playFlashlightClick(),V.showToast(`\u5DF2\u5411\u963F\u73E0\u59E8\u8CFC\u5F97\u300C${_n[L].nameZh}\u300D\u4E00\u4EFD`,2600),M(),x()):V.showToast("\u7814\u7A76\u6D25\u8CBC\u4E0D\u8DB3\uFF0C\u5148\u62CD\u5FAE\u8DDD\u7167\u6216\u89C0\u5BDF\u7D00\u9304\u4EA4\u7D66\u5C0F\u9673\u7814\u7A76\u54E1\u5427",3e3),Z},O=L=>{let Z=Nf(i,L);return Z?(e.playCaptureChime(),S.syncFromSave(i.beetles),b(),V.showToast(`\u5DF2\u5C07\u300C${i.beetles[L].nameZh}\u300D\u5B89\u7F6E\u65BC\u5F8C\u9662\u5FAE\u98FC\u990A\u7BB1`,3400),M(),x()):V.showToast("\u5F8C\u9662\u5FAE\u98FC\u990A\u7BB1\u5DF2\u6EFF\uFF08\u6700\u591A 3 \u96BB\uFF09\uFF0C\u53EF\u5148\u6EAB\u67D4\u653E\u6B78\u4E00\u96BB\u56DE\u5C71\u6797",3400),Z},j=L=>{let Z=Uf(i,L),$=i.beetles[L].nameZh;return Z.ok?(e.playCaptureChime(),V.showToast(Z.cost>0?`\u5DF2\u9935\u98DF\u300C${$}\u300D\u9ED1\u7CD6\u679C\u51CD\uFF08-${Z.cost} \u9EDE\uFF09\uFF0C\u89AA\u8FD1\u5EA6 +${Z.affinityGain}\uFF01`:`\u5DF2\u7528\u5C71\u6797\u679C\u9732\u7167\u8B77\u300C${$}\u300D\uFF08\u514D\u8CBB\uFF09\uFF0C\u89AA\u8FD1\u5EA6 +${Z.affinityGain}\uFF01`,2800),M(),x()):Z.alreadyFed&&V.showToast(`\u4ECA\u665A\u5DF2\u7D93\u7167\u8B77\u904E\u300C${$}\u300D\u4E86\uFF0C\u660E\u665A\u518D\u4F86\u5427`,2400),Z.ok},X=(L,Z)=>{let $=Ff(i,L,Z);return $.ok&&($.treeId&&$.treeId===h&&b(),e.playWingBuzz(),S.syncSingle(L,i.beetles[L]),V.showToast($.treeId?`\u5DF2\u5C07\u300C${i.beetles[L].nameZh}\u300D\u653E\u6B78\u81F3${Nt[$.treeId].nameZh}`:`\u5DF2\u5C07\u300C${i.beetles[L].nameZh}\u300D\u6EAB\u67D4\u653E\u6B78\u5C71\u6797`,3400),M(),x()),$.ok},V=new Al(lo,{onStart:()=>{a="playing",T.setTitleMode(!1),V.enterPlaying(),e.initAndUnlock().then(()=>{e.playFlashlightClick()}),o?(p(),o=!1):r>0&&(V.showToast(`\u4F60\u96E2\u958B\u671F\u9593\u6797\u9593\u6709\u4E86 ${r} \u5247\u65B0\u52D5\u614B\uFF0C\u53EF\u5728\u65E5\u8A8C\u67E5\u770B`,4200),r=0),M()},onTapTreeMarker:L=>_(L),onToggleLight:()=>P(),onHoldCaptureChange:L=>{a!=="playing"||!c||S.setHoldingCapture(L)},onExitMacro:()=>b(),onTakeSnapshot:()=>{if(!c)return;e.playCameraShutter(),V.triggerSnapshotFlash();let L=t.captureThumbnail(),Z=i.beetles[c];Z.snapshotDataUrl=L,Z.spottedThisNight=!0,Z.everSpotted=!0,V.showToast(`\u5DF2\u62CD\u4E0B\u300C${Z.nameZh}\u300D\u7684\u591C\u6797\u8EAB\u5F71\uFF08\u53EF\u5411\u5C0F\u9673\u9818\u53D6\u6D25\u8CBC\uFF09`,2800),M(),x()},onApplyBaitQuick:L=>{N(L)},onSelectBait:(L,Z)=>{N(L,Z)},onNextNight:()=>U(),onToggleMute:()=>{let L=e.toggleMute();V.setMuted(L)},onClaimStipend:()=>{D()},onBuyBait:L=>{z(L)},onHouseCaptured:L=>{O(L)||V.closeCaptureChoice()},onReleaseAfterCapture:L=>{V.closeCaptureChoice(),T.resetMacroView(),V.showToast(`\u5DF2\u5C07\u300C${i.beetles[L].nameZh}\u300D\u7559\u5728\u539F\u8655\uFF0C\u8A18\u4E0B\u9019\u6BB5\u76F8\u9047`,2800),M(),x()},onFeedBeetle:L=>{j(L)},onReleaseTerrariumBeetle:L=>{X(L)},onApplyUpdate:()=>{rf(g??lo).then(L=>{L||V.showToast("\u76EE\u524D\u7121\u6CD5\u9023\u7DDA\u4E0B\u8F09\u65B0\u7248\uFF0C\u8ACB\u78BA\u8A8D\u7DB2\u8DEF\u5F8C\u518D\u8A66",3200)})},onManualCheckUpdate:()=>{y(!0)}}),re=new gl(s,{isPlaying:()=>a==="playing",isModalOpen:()=>V.isModalInputGuarded()||f,isMacro:()=>T.isInMacro(),onMoveVector:(L,Z)=>T.setMoveInput(L,Z),onTapGround:(L,Z)=>{if(T.getMode()!=="exploration")return;let $=t.raycastTap(L,Z);$.treeId?_($.treeId):$.groundPoint&&T.setWalkDestination($.groundPoint.x,$.groundPoint.z)},onPanMacro:(L,Z)=>T.panMacro(L,Z),onToggleLight:()=>P(),onExitMacro:()=>b(),onJoystickVisual:(L,Z,$,me,Me)=>V.setJoystickVisual(L,Z,$,me,Me)});try{await Promise.all([t.map.loadTrees(t.gltfLoader),S.loadBeetles(i.beetles),T.loadExplorer(t.gltfLoader)])}catch(L){console.error("Failed to load saplight 3D assets",L),V.markLoadError("\u5C71\u6797\u8CC7\u6E90\u8F09\u5165\u5931\u6557\uFF0C\u8ACB\u78BA\u8A8D\u7DB2\u8DEF\u9023\u7DDA\u5F8C\u91CD\u65B0\u6574\u7406\u9801\u9762\u3002");return}A(),S.syncFromSave(i.beetles),M(),V.setMuted(e.isMuted()),await Bf({renderer:t.renderer,scene:t.scene,camera:t.camera,composer:t.composer,textures:t.getTexturesToWarm()}),V.markReady(),y(!1),addEventListener("pageshow",()=>void y(!1)),nf(()=>({[Rl]:i}),{intervalMs:12e3,onError:()=>p()});let le=null,xe=L=>{re.syncContext();let Z=a==="playing"&&!V.isAnyModalOpen()&&!f;T.setHandApproach(S.getCaptureProgress()),(Z||a==="title")&&T.update(L);let $=T.getNearbyTree();$!==le&&(le=$,V.updateBaitControl(i,T.isInMacro()?h:$));let me=T.getExplorerPosition(),Me=T.getFlashlightPose();t.update(L,me,Me,T.isInMacro(),$,T.getMode()==="flee_watch"),T.setTorchColorTint(t.getCurrentLightColor());let Le=xf(me.x,me.z);e.setStreamProximity(1-we.clamp((Le-1.2)/9.5,0,1)),S.update(L,{origin:Me.origin,direction:Me.direction,mode:t.getLightMode()},i.beetles,h,Z,u),G()},Ae=()=>xt.filter(L=>i.beetles[L].captured).length,G=()=>{if(!window.game)return;let L=Fn[i.moonPhaseIndex%Fn.length],Z={};for(let $ of xt){let me=i.beetles[$];Z[$]={location:me.location,treeId:me.treeId,behavior:S.getBehavior($),alertness:Math.round(S.getAlertness($)*100)/100,wariness:Math.round(me.wariness*100)/100,affinity:me.affinity,vitality:me.vitality,captured:me.captured,rarity:me.rarity,scars:[...me.scars]}}window.game.state={version:lo,screen:a,score:Ae(),lives:xt.length,nightCount:i.nightCount,moonPhase:L.name,cameraMode:T.getMode(),activeNode:T.getActiveTree(),nearbyNode:T.getNearbyTree(),lightMode:t.getLightMode(),macroBeetle:c,captureProgress:Math.round(S.getCaptureProgress()*100)/100,stipend:i.economy.stipend,pendingStipend:cr(i).total,terrariumSlots:[...i.terrarium.slots],baits:{...i.baits},baitInventory:{...i.economy.baitInventory},ecologyLogCount:i.ecologyLog.length,beetles:Z,player:T.getPlayerDebug(),beamSurface:t.getBeamSurfaceRange()}};window.game={state:{},sim:L=>{let Z=Math.max(1,Math.round(L*60)),$=1/60;for(let me=0;me<Z;me++)xe($);t.render()},pause:()=>{l=!0},resume:()=>{l=!1},walkToNode:L=>{b(),T.walkToTree(L),G()},teleportNearNode:L=>{b(),T.teleportNearTree(L),G()},enterMacroForNode:L=>{T.teleportNearTree(L),C(L),G()},enterMacro:L=>{let Z=i.beetles[L].treeId;Z&&(T.teleportNearTree(Z),C(Z),G())},exitMacro:()=>{b(),G()},setLightMode:L=>{t.setLightMode(L),V.setLightMode(L),G()},setHoldingCapture:L=>{S.setHoldingCapture(L)},nextNight:()=>U(),buyBait:L=>{let Z=z(L);return G(),Z},applyBait:(L,Z)=>{let $=N(L,Z);return G(),$},claimStipend:()=>{let L=D();return G(),L},houseBeetle:L=>{let Z=O(L);return G(),Z},feedBeetle:L=>{let Z=j(L);return G(),Z},releaseBeetle:(L,Z)=>{let $=X(L,Z);return G(),$},openTown:L=>V.openTown(L),closeTown:()=>V.closeTown(),openJournal:()=>V.openJournal(),closeJournal:()=>V.closeJournal(),getDiagnostics:()=>({calls:t.renderer.info.render.calls,triangles:t.renderer.info.render.triangles,geometries:t.renderer.info.memory.geometries,textures:t.renderer.info.memory.textures})},G(),window.__THREE_GAME_DIAGNOSTICS__={renderer:t.renderer.info,get state(){return window.game?.state}};let ne=()=>{t.resize(window.innerWidth,window.innerHeight),T.setAspect(window.innerWidth/Math.max(1,window.innerHeight))};window.addEventListener("resize",ne),s.addEventListener("webglcontextlost",L=>{L.preventDefault(),l=!0}),s.addEventListener("webglcontextrestored",()=>{l=!1}),document.addEventListener("visibilitychange",()=>{document.hidden?(l=!0,e.suspend()):(l=!1,e.resume(),y(!1))});let ve=performance.now(),ae=L=>{requestAnimationFrame(ae);let Z=Math.max(0,(L-ve)/1e3);if(ve=L,l)return;let $=Math.min(Z,.05);if(xe($),t.render(),a==="playing"&&(V.updateTreeLabels(t,T.getNearbyTree(),T.getMode()==="exploration",i),c&&T.isInMacro())){let me=S.getWorldPosition(c),Me=t.projectToScreen(me),B=i.beetles[c].location==="wild"&&u===c;V.updateMacroHUD(Me,S.getBehavior(c),S.getCaptureProgress(),B,S.getAlertness(c),t.getLightMode())}};requestAnimationFrame(ae)}Ky();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
