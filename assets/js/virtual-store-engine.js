(()=>{var{defineProperty:EQ,getOwnPropertyNames:sK,getOwnPropertyDescriptor:iK}=Object,oK=Object.prototype.hasOwnProperty;function aK(J){return this[J]}var rK=(J)=>{var Q=(_W??=new WeakMap).get(J),$;if(Q)return Q;if(Q=EQ({},"__esModule",{value:!0}),J&&typeof J==="object"||typeof J==="function"){for(var W of sK(J))if(!oK.call(Q,W))EQ(Q,W,{get:aK.bind(J,W),enumerable:!($=iK(J,W))||$.enumerable})}return _W.set(J,Q),Q},_W;var tK=(J)=>J;function eK(J,Q){this[J]=tK.bind(null,Q)}var JH=(J,Q)=>{for(var $ in Q)EQ(J,$,{get:Q[$],enumerable:!0,configurable:!0,set:eK.bind(Q,$)})};var SN={};JH(SN,{createVirtualStore:()=>uK});var eW="186";var JZ=0,xQ=1,QZ=2;var S7=1,A6=2,G7=3,N7=0,Y9=1,C9=2,n9=0,j7=1,gQ=2,pQ=3,mQ=4,$Z=5;var q7=100,WZ=101,ZZ=102,KZ=103,HZ=104,XZ=200,YZ=201,UZ=202,GZ=203,NZ=204,qZ=205,EZ=206,FZ=207,DZ=208,RZ=209,OZ=210,VZ=211,LZ=212,MZ=213,BZ=214,IZ=0,kZ=1,AZ=2,dQ=3,zZ=4,_Z=5,PZ=6,CZ=7,wZ=0,TZ=1,SZ=2,b9=0,lQ=1,uQ=2,cQ=3,v7=4,nQ=5,sQ=6,iQ=7;var E7=301,C8=302,z6=303,_6=304,y7=306,P6=1000,C6=1001,jZ=1002,D8=1003,vZ=1004;var f7=1005;var U9=1006,w6=1007;var w8=1008;var x9=1009,yZ=1010,fZ=1011,h7=1012,oQ=1013,R8=1014,X8=1015,s9=1016,aQ=1017,rQ=1018,F7=1020,hZ=35902,bZ=35899,xZ=1021,gZ=1022,i9=1023,T8=1026,S8=1027,pZ=1028,tQ=1029,j8=1030,eQ=1031;var J$=1033,T6=33776,S6=33777,j6=33778,v6=33779,Q$=35840,$$=35841,W$=35842,Z$=35843,K$=36196,H$=37492,X$=37496,Y$=37488,U$=37489,y6=37490,G$=37491,N$=37808,q$=37809,E$=37810,F$=37811,D$=37812,R$=37813,O$=37814,V$=37815,L$=37816,M$=37817,B$=37818,I$=37819,k$=37820,A$=37821,z$=36492,_$=36494,P$=36495,C$=36283,w$=36284,f6=36285,T$=36286;var S$=0,mZ=1,v8="",D7="srgb",j$="srgb-linear",v$="linear",zJ="srgb";var dZ=512,lZ=513,uZ=514,h6=515,cZ=516,nZ=517,b6=518,sZ=519;var y$="300 es",f$=2000;function QH(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}function $H(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function Y7(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function iZ(){let J=Y7("canvas");return J.style.display="block",J}var PW={},U7=null;function h$(...J){let Q="THREE."+J.shift();if(U7)U7("log",Q,...J);else console.log(Q,...J)}function oZ(J){let Q=J[0];if(typeof Q==="string"&&Q.startsWith("TSL:")){let $=J[1];if($&&$.isStackTrace)J[0]+=" "+$.getLocation();else J[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return J}function d0(...J){J=oZ(J);let Q="THREE."+J.shift();if(U7)U7("warn",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.warn($.getError(Q));else console.warn(Q,...J)}}function m0(...J){J=oZ(J);let Q="THREE."+J.shift();if(U7)U7("error",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.error($.getError(Q));else console.error(Q,...J)}}function P8(...J){let Q=J.join(" ");if(Q in PW)return;PW[Q]=!0,d0(...J)}function aZ(J,Q,$){return new Promise(function(W,Z){function K(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:Z();break;case J.TIMEOUT_EXPIRED:setTimeout(K,$);break;default:W()}}setTimeout(K,$)})}var rZ={[0]:1,[2]:6,[4]:7,[3]:5,[1]:0,[6]:2,[7]:4,[5]:3};class Y8{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if($[J].indexOf(Q)===-1)$[J].push(Q)}hasEventListener(J,Q){let $=this._listeners;if($===void 0)return!1;return $[J]!==void 0&&$[J].indexOf(Q)!==-1}removeEventListener(J,Q){let $=this._listeners;if($===void 0)return;let W=$[J];if(W!==void 0){let Z=W.indexOf(Q);if(Z!==-1)W.splice(Z,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let $=Q[J.type];if($!==void 0){J.target=this;let W=$.slice(0);for(let Z=0,K=W.length;Z<K;Z++)W[Z].call(this,J);J.target=null}}}var oJ=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var FQ=Math.PI/180,I6=180/Math.PI;function b7(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,W=Math.random()*4294967295|0;return(oJ[J&255]+oJ[J>>8&255]+oJ[J>>16&255]+oJ[J>>24&255]+"-"+oJ[Q&255]+oJ[Q>>8&255]+"-"+oJ[Q>>16&15|64]+oJ[Q>>24&255]+"-"+oJ[$&63|128]+oJ[$>>8&255]+"-"+oJ[$>>16&255]+oJ[$>>24&255]+oJ[W&255]+oJ[W>>8&255]+oJ[W>>16&255]+oJ[W>>24&255]).toLowerCase()}function NJ(J,Q,$){return Math.max(Q,Math.min($,J))}function WH(J,Q){return(J%Q+Q)%Q}function DQ(J,Q,$){return(1-$)*J+$*Q}function A7(J,Q){switch(Q.constructor){case Float32Array:return J;case Uint32Array:return J/4294967295;case Uint16Array:return J/65535;case Uint8Array:case Uint8ClampedArray:return J/255;case Int32Array:return Math.max(J/2147483647,-1);case Int16Array:return Math.max(J/32767,-1);case Int8Array:return Math.max(J/127,-1);default:throw Error("THREE.MathUtils: Invalid component type.")}}function X9(J,Q){switch(Q.constructor){case Float32Array:return J;case Uint32Array:return Math.round(J*4294967295);case Uint16Array:return Math.round(J*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(J*255);case Int32Array:return Math.round(J*2147483647);case Int16Array:return Math.round(J*32767);case Int8Array:return Math.round(J*127);default:throw Error("THREE.MathUtils: Invalid component type.")}}class JJ{static{JJ.prototype.isVector2=!0}constructor(J=0,Q=0){this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw Error("THREE.Vector2: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,$=this.y,W=J.elements;return this.x=W[0]*Q+W[3]*$+W[6],this.y=W[1]*Q+W[4]*$+W[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=NJ(this.x,J.x,Q.x),this.y=NJ(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=NJ(this.x,J,Q),this.y=NJ(this.y,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(NJ($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(NJ($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y;return Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let $=Math.cos(Q),W=Math.sin(Q),Z=this.x-J.x,K=this.y-J.y;return this.x=Z*$-K*W+J.x,this.y=Z*W+K*$+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class g9{constructor(J=0,Q=0,$=0,W=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=$,this._w=W}static slerpFlat(J,Q,$,W,Z,K,H){let X=$[W+0],Y=$[W+1],U=$[W+2],N=$[W+3],q=Z[K+0],G=Z[K+1],R=Z[K+2],B=Z[K+3];if(N!==B||X!==q||Y!==G||U!==R){let z=X*q+Y*G+U*R+N*B;if(z<0)q=-q,G=-G,R=-R,B=-B,z=-z;let F=1-H;if(z<0.9995){let E=Math.acos(z),C=Math.sin(E);F=Math.sin(F*E)/C,H=Math.sin(H*E)/C,X=X*F+q*H,Y=Y*F+G*H,U=U*F+R*H,N=N*F+B*H}else{X=X*F+q*H,Y=Y*F+G*H,U=U*F+R*H,N=N*F+B*H;let E=1/Math.sqrt(X*X+Y*Y+U*U+N*N);X*=E,Y*=E,U*=E,N*=E}}J[Q]=X,J[Q+1]=Y,J[Q+2]=U,J[Q+3]=N}static multiplyQuaternionsFlat(J,Q,$,W,Z,K){let H=$[W],X=$[W+1],Y=$[W+2],U=$[W+3],N=Z[K],q=Z[K+1],G=Z[K+2],R=Z[K+3];return J[Q]=H*R+U*N+X*G-Y*q,J[Q+1]=X*R+U*q+Y*N-H*G,J[Q+2]=Y*R+U*G+H*q-X*N,J[Q+3]=U*R-H*N-X*q-Y*G,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,$,W){return this._x=J,this._y=Q,this._z=$,this._w=W,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:$,_y:W,_z:Z,_order:K}=J,H=Math.cos,X=Math.sin,Y=H($/2),U=H(W/2),N=H(Z/2),q=X($/2),G=X(W/2),R=X(Z/2);switch(K){case"XYZ":this._x=q*U*N+Y*G*R,this._y=Y*G*N-q*U*R,this._z=Y*U*R+q*G*N,this._w=Y*U*N-q*G*R;break;case"YXZ":this._x=q*U*N+Y*G*R,this._y=Y*G*N-q*U*R,this._z=Y*U*R-q*G*N,this._w=Y*U*N+q*G*R;break;case"ZXY":this._x=q*U*N-Y*G*R,this._y=Y*G*N+q*U*R,this._z=Y*U*R+q*G*N,this._w=Y*U*N-q*G*R;break;case"ZYX":this._x=q*U*N-Y*G*R,this._y=Y*G*N+q*U*R,this._z=Y*U*R-q*G*N,this._w=Y*U*N+q*G*R;break;case"YZX":this._x=q*U*N+Y*G*R,this._y=Y*G*N+q*U*R,this._z=Y*U*R-q*G*N,this._w=Y*U*N-q*G*R;break;case"XZY":this._x=q*U*N-Y*G*R,this._y=Y*G*N-q*U*R,this._z=Y*U*R+q*G*N,this._w=Y*U*N+q*G*R;break;default:d0("Quaternion: .setFromEuler() encountered an unknown order: "+K)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let $=Q/2,W=Math.sin($);return this._x=J.x*W,this._y=J.y*W,this._z=J.z*W,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,$=Q[0],W=Q[4],Z=Q[8],K=Q[1],H=Q[5],X=Q[9],Y=Q[2],U=Q[6],N=Q[10],q=$+H+N;if(q>0){let G=0.5/Math.sqrt(q+1);this._w=0.25/G,this._x=(U-X)*G,this._y=(Z-Y)*G,this._z=(K-W)*G}else if($>H&&$>N){let G=2*Math.sqrt(1+$-H-N);this._w=(U-X)/G,this._x=0.25*G,this._y=(W+K)/G,this._z=(Z+Y)/G}else if(H>N){let G=2*Math.sqrt(1+H-$-N);this._w=(Z-Y)/G,this._x=(W+K)/G,this._y=0.25*G,this._z=(X+U)/G}else{let G=2*Math.sqrt(1+N-$-H);this._w=(K-W)/G,this._x=(Z+Y)/G,this._y=(X+U)/G,this._z=0.25*G}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let $=J.dot(Q)+1;if($<0.00000001)if($=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=$;else this._x=0,this._y=-J.z,this._z=J.y,this._w=$;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=$;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(NJ(this.dot(J),-1,1)))}rotateTowards(J,Q){let $=this.angleTo(J);if($===0)return this;let W=Math.min(1,Q/$);return this.slerp(J,W),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:$,_y:W,_z:Z,_w:K}=J,H=Q._x,X=Q._y,Y=Q._z,U=Q._w;return this._x=$*U+K*H+W*Y-Z*X,this._y=W*U+K*X+Z*H-$*Y,this._z=Z*U+K*Y+$*X-W*H,this._w=K*U-$*H-W*X-Z*Y,this._onChangeCallback(),this}slerp(J,Q){let{_x:$,_y:W,_z:Z,_w:K}=J,H=this.dot(J);if(H<0)$=-$,W=-W,Z=-Z,K=-K,H=-H;let X=1-Q;if(H<0.9995){let Y=Math.acos(H),U=Math.sin(Y);X=Math.sin(X*Y)/U,Q=Math.sin(Q*Y)/U,this._x=this._x*X+$*Q,this._y=this._y*X+W*Q,this._z=this._z*X+Z*Q,this._w=this._w*X+K*Q,this._onChangeCallback()}else this._x=this._x*X+$*Q,this._y=this._y*X+W*Q,this._z=this._z*X+Z*Q,this._w=this._w*X+K*Q,this.normalize();return this}slerpQuaternions(J,Q,$){return this.copy(J).slerp(Q,$)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),$=Math.random(),W=Math.sqrt(1-$),Z=Math.sqrt($);return this.set(W*Math.sin(J),W*Math.cos(J),Z*Math.sin(Q),Z*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class x{static{x.prototype.isVector3=!0}constructor(J=0,Q=0,$=0){this.x=J,this.y=Q,this.z=$}set(J,Q,$){if($===void 0)$=this.z;return this.x=J,this.y=Q,this.z=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw Error("THREE.Vector3: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(CW.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(CW.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,$=this.y,W=this.z,Z=J.elements;return this.x=Z[0]*Q+Z[3]*$+Z[6]*W,this.y=Z[1]*Q+Z[4]*$+Z[7]*W,this.z=Z[2]*Q+Z[5]*$+Z[8]*W,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,$=this.y,W=this.z,Z=J.elements,K=1/(Z[3]*Q+Z[7]*$+Z[11]*W+Z[15]);return this.x=(Z[0]*Q+Z[4]*$+Z[8]*W+Z[12])*K,this.y=(Z[1]*Q+Z[5]*$+Z[9]*W+Z[13])*K,this.z=(Z[2]*Q+Z[6]*$+Z[10]*W+Z[14])*K,this}applyQuaternion(J){let Q=this.x,$=this.y,W=this.z,Z=J.x,K=J.y,H=J.z,X=J.w,Y=2*(K*W-H*$),U=2*(H*Q-Z*W),N=2*(Z*$-K*Q);return this.x=Q+X*Y+K*N-H*U,this.y=$+X*U+H*Y-Z*N,this.z=W+X*N+Z*U-K*Y,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,$=this.y,W=this.z,Z=J.elements;return this.x=Z[0]*Q+Z[4]*$+Z[8]*W,this.y=Z[1]*Q+Z[5]*$+Z[9]*W,this.z=Z[2]*Q+Z[6]*$+Z[10]*W,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=NJ(this.x,J.x,Q.x),this.y=NJ(this.y,J.y,Q.y),this.z=NJ(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=NJ(this.x,J,Q),this.y=NJ(this.y,J,Q),this.z=NJ(this.z,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(NJ($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:$,y:W,z:Z}=J,K=Q.x,H=Q.y,X=Q.z;return this.x=W*X-Z*H,this.y=Z*K-$*X,this.z=$*H-W*K,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let $=J.dot(this)/Q;return this.copy(J).multiplyScalar($)}projectOnPlane(J){return RQ.copy(this).projectOnVector(J),this.sub(RQ)}reflect(J){return this.sub(RQ.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(NJ($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y,W=this.z-J.z;return Q*Q+$*$+W*W}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,$){let W=Math.sin(Q)*J;return this.x=W*Math.sin($),this.y=Math.cos(Q)*J,this.z=W*Math.cos($),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,$){return this.x=J*Math.sin(Q),this.y=$,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),$=this.setFromMatrixColumn(J,1).length(),W=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=$,this.z=W,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,$=Math.sqrt(1-Q*Q);return this.x=$*Math.cos(J),this.y=Q,this.z=$*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var RQ=new x,CW=new g9;class n0{static{n0.prototype.isMatrix3=!0}constructor(J,Q,$,W,Z,K,H,X,Y){if(this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,$,W,Z,K,H,X,Y)}set(J,Q,$,W,Z,K,H,X,Y){let U=this.elements;return U[0]=J,U[1]=W,U[2]=H,U[3]=Q,U[4]=Z,U[5]=X,U[6]=$,U[7]=K,U[8]=Y,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],this}extractBasis(J,Q,$){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,W=Q.elements,Z=this.elements,K=$[0],H=$[3],X=$[6],Y=$[1],U=$[4],N=$[7],q=$[2],G=$[5],R=$[8],B=W[0],z=W[3],F=W[6],E=W[1],C=W[4],j=W[7],M=W[2],k=W[5],_=W[8];return Z[0]=K*B+H*E+X*M,Z[3]=K*z+H*C+X*k,Z[6]=K*F+H*j+X*_,Z[1]=Y*B+U*E+N*M,Z[4]=Y*z+U*C+N*k,Z[7]=Y*F+U*j+N*_,Z[2]=q*B+G*E+R*M,Z[5]=q*z+G*C+R*k,Z[8]=q*F+G*j+R*_,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[1],W=J[2],Z=J[3],K=J[4],H=J[5],X=J[6],Y=J[7],U=J[8];return Q*K*U-Q*H*Y-$*Z*U+$*H*X+W*Z*Y-W*K*X}invert(){let J=this.elements,Q=J[0],$=J[1],W=J[2],Z=J[3],K=J[4],H=J[5],X=J[6],Y=J[7],U=J[8],N=U*K-H*Y,q=H*X-U*Z,G=Y*Z-K*X,R=Q*N+$*q+W*G;if(R===0)return this.set(0,0,0,0,0,0,0,0,0);let B=1/R;return J[0]=N*B,J[1]=(W*Y-U*$)*B,J[2]=(H*$-W*K)*B,J[3]=q*B,J[4]=(U*Q-W*X)*B,J[5]=(W*Z-H*Q)*B,J[6]=G*B,J[7]=($*X-Y*Q)*B,J[8]=(K*Q-$*Z)*B,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,$,W,Z,K,H){let X=Math.cos(Z),Y=Math.sin(Z);return this.set($*X,$*Y,-$*(X*K+Y*H)+K+J,-W*Y,W*X,-W*(-Y*K+X*H)+H+Q,0,0,1),this}scale(J,Q){return P8("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(OQ.makeScale(J,Q)),this}rotate(J){return P8("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(OQ.makeRotation(-J)),this}translate(J,Q){return P8("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(OQ.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,$,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,$=J.elements;for(let W=0;W<9;W++)if(Q[W]!==$[W])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<9;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var OQ=new n0,wW=new n0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),TW=new n0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function ZH(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(Z,K,H){if(this.enabled===!1||K===H||!K||!H)return Z;if(this.spaces[K].transfer==="srgb")Z.r=H8(Z.r),Z.g=H8(Z.g),Z.b=H8(Z.b);if(this.spaces[K].primaries!==this.spaces[H].primaries)Z.applyMatrix3(this.spaces[K].toXYZ),Z.applyMatrix3(this.spaces[H].fromXYZ);if(this.spaces[H].transfer==="srgb")Z.r=X7(Z.r),Z.g=X7(Z.g),Z.b=X7(Z.b);return Z},workingToColorSpace:function(Z,K){return this.convert(Z,this.workingColorSpace,K)},colorSpaceToWorking:function(Z,K){return this.convert(Z,K,this.workingColorSpace)},getPrimaries:function(Z){return this.spaces[Z].primaries},getTransfer:function(Z){if(Z==="")return"linear";return this.spaces[Z].transfer},getToneMappingMode:function(Z){return this.spaces[Z].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(Z,K=this.workingColorSpace){return Z.fromArray(this.spaces[K].luminanceCoefficients)},define:function(Z){Object.assign(this.spaces,Z)},_getMatrix:function(Z,K,H){return Z.copy(this.spaces[K].toXYZ).multiply(this.spaces[H].fromXYZ)},_getDrawingBufferColorSpace:function(Z){return this.spaces[Z].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(Z=this.workingColorSpace){return this.spaces[Z].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(Z,K){return P8("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),J.workingToColorSpace(Z,K)},toWorkingColorSpace:function(Z,K){return P8("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),J.colorSpaceToWorking(Z,K)}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],$=[0.2126,0.7152,0.0722],W=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:W,transfer:"linear",toXYZ:wW,fromXYZ:TW,luminanceCoefficients:$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:W,transfer:"srgb",toXYZ:wW,fromXYZ:TW,luminanceCoefficients:$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var XJ=ZH();function H8(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function X7(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var n8;class b${static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement>"u")return J.src;let $;if(J instanceof HTMLCanvasElement)$=J;else{if(n8===void 0)n8=Y7("canvas");n8.width=J.width,n8.height=J.height;let W=n8.getContext("2d");if(J instanceof ImageData)W.putImageData(J,0,0);else W.drawImage(J,0,0,J.width,J.height);$=n8}return $.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap){let Q=Y7("canvas");Q.width=J.width,Q.height=J.height;let $=Q.getContext("2d");$.drawImage(J,0,0,J.width,J.height);let W=$.getImageData(0,0,J.width,J.height),Z=W.data;for(let K=0;K<Z.length;K++)Z[K]=H8(Z[K]/255)*255;return $.putImageData(W,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let $=0;$<Q.length;$++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[$]=Math.floor(H8(Q[$]/255)*255);else Q[$]=H8(Q[$]);return{data:Q,width:J.width,height:J.height}}else return d0("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var KH=0;class x7{constructor(J=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:KH++}),this.uuid=b7(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement<"u"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(typeof VideoFrame<"u"&&Q instanceof VideoFrame)J.set(Q.displayWidth,Q.displayHeight,0);else if(Q!==null)J.set(Q.width,Q.height,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let $={uuid:this.uuid,url:""},W=this.data;if(W!==null){let Z;if(Array.isArray(W)){Z=[];for(let K=0,H=W.length;K<H;K++)if(W[K].isDataTexture)Z.push(VQ(W[K].image));else Z.push(VQ(W[K]))}else Z=VQ(W);$.url=Z}if(!Q)J.images[this.uuid]=$;return $}}function VQ(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap)return b$.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return d0("Texture: Unable to serialize Texture."),{}}var HH=0,LQ=new x;class lJ extends Y8{constructor(J=lJ.DEFAULT_IMAGE,Q=lJ.DEFAULT_MAPPING,$=1001,W=1001,Z=1006,K=1008,H=1023,X=1009,Y=lJ.DEFAULT_ANISOTROPY,U=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:HH++}),this.uuid=b7(),this.name="",this.source=new x7(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=$,this.wrapT=W,this.magFilter=Z,this.minFilter=K,this.anisotropy=Y,this.format=H,this.internalFormat=null,this.type=X,this.offset=new JJ(0,0),this.repeat=new JJ(1,1),this.center=new JJ(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new n0,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=U,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(LQ).x}get height(){return this.source.getSize(LQ).y}get depth(){return this.source.getSize(LQ).z}get image(){return this.source.data}set image(J){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.normalized=J.normalized,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let $=J[Q];if($===void 0){d0(`Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let W=this[Q];if(W===void 0){d0(`Texture.setValues(): property '${Q}' does not exist.`);continue}if(W&&$&&(W.isVector2&&$.isVector2))W.copy($);else if(W&&$&&(W.isVector3&&$.isVector3))W.copy($);else if(W&&$&&(W.isMatrix3&&$.isMatrix3))W.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let $={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)$.userData=this.userData;if(!Q)J.textures[this.uuid]=$;return $}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}lJ.DEFAULT_IMAGE=null;lJ.DEFAULT_MAPPING=300;lJ.DEFAULT_ANISOTROPY=1;class TJ{static{TJ.prototype.isVector4=!0}constructor(J=0,Q=0,$=0,W=1){this.x=J,this.y=Q,this.z=$,this.w=W}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,$,W){return this.x=J,this.y=Q,this.z=$,this.w=W,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw Error("THREE.Vector4: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,$=this.y,W=this.z,Z=this.w,K=J.elements;return this.x=K[0]*Q+K[4]*$+K[8]*W+K[12]*Z,this.y=K[1]*Q+K[5]*$+K[9]*W+K[13]*Z,this.z=K[2]*Q+K[6]*$+K[10]*W+K[14]*Z,this.w=K[3]*Q+K[7]*$+K[11]*W+K[15]*Z,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let Q=Math.sqrt(1-J.w*J.w);if(Q<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Q,this.y=J.y/Q,this.z=J.z/Q;return this}setAxisAngleFromRotationMatrix(J){let Q,$,W,Z,K=0.01,H=0.1,X=J.elements,Y=X[0],U=X[4],N=X[8],q=X[1],G=X[5],R=X[9],B=X[2],z=X[6],F=X[10];if(Math.abs(U-q)<0.01&&Math.abs(N-B)<0.01&&Math.abs(R-z)<0.01){if(Math.abs(U+q)<0.1&&Math.abs(N+B)<0.1&&Math.abs(R+z)<0.1&&Math.abs(Y+G+F-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let C=(Y+1)/2,j=(G+1)/2,M=(F+1)/2,k=(U+q)/4,_=(N+B)/4,P=(R+z)/4;if(C>j&&C>M)if(C<0.01)$=0,W=0.707106781,Z=0.707106781;else $=Math.sqrt(C),W=k/$,Z=_/$;else if(j>M)if(j<0.01)$=0.707106781,W=0,Z=0.707106781;else W=Math.sqrt(j),$=k/W,Z=P/W;else if(M<0.01)$=0.707106781,W=0.707106781,Z=0;else Z=Math.sqrt(M),$=_/Z,W=P/Z;return this.set($,W,Z,Q),this}let E=Math.sqrt((z-R)*(z-R)+(N-B)*(N-B)+(q-U)*(q-U));if(Math.abs(E)<0.001)E=1;return this.x=(z-R)/E,this.y=(N-B)/E,this.z=(q-U)/E,this.w=Math.acos((Y+G+F-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=NJ(this.x,J.x,Q.x),this.y=NJ(this.y,J.y,Q.y),this.z=NJ(this.z,J.z,Q.z),this.w=NJ(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=NJ(this.x,J,Q),this.y=NJ(this.y,J,Q),this.z=NJ(this.z,J,Q),this.w=NJ(this.w,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(NJ($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this.w=J.w+(Q.w-J.w)*$,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class x$ extends Y8{constructor(J=1,Q=1,$={}){super();$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},$),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=$.depth,this.scissor=new TJ(0,0,J,Q),this.scissorTest=!1,this.viewport=new TJ(0,0,J,Q),this.textures=[];let W={width:J,height:Q,depth:$.depth},Z=new lJ(W),K=$.count;for(let H=0;H<K;H++)this.textures[H]=Z.clone(),this.textures[H].isRenderTargetTexture=!0,this.textures[H].renderTarget=this;this._setTextureOptions($),this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveColorBuffer=$.resolveColorBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this.storeMultisampledColorBuffer=$.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=$.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=$.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=$.depthTexture,this.samples=$.samples,this.multiview=$.multiview,this.useArrayDepthTexture=$.useArrayDepthTexture}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let $=0;$<this.textures.length;$++)this.textures[$].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(J!==null&&J.renderTarget===null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,$=1){if(this.width!==J||this.height!==Q||this.depth!==$){this.width=J,this.height=Q,this.depth=$;for(let W=0,Z=this.textures.length;W<Z;W++)if(this.textures[W].image.width=J,this.textures[W].image.height=Q,this.textures[W].image.depth=$,this.textures[W].isData3DTexture!==!0)this.textures[W].isArrayTexture=this.textures[W].image.depth>1;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,$=J.textures.length;Q<$;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let W=Object.assign({},J.textures[Q].image);this.textures[Q].source=new x7(W)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveColorBuffer=J.resolveColorBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,this.storeMultisampledColorBuffer=J.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=J.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=J.storeMultisampledStencilBuffer,J.depthTexture!==null)if(J.depthTexture.renderTarget===J){let Q=J.depthTexture.clone();Q.renderTarget=null,this.depthTexture=Q}else this.depthTexture=J.depthTexture;return this.samples=J.samples,this.multiview=J.multiview,this.useArrayDepthTexture=J.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class O9 extends x${constructor(J=1,Q=1,$={}){super(J,Q,$);this.isWebGLRenderTarget=!0}}class x6 extends lJ{constructor(J=null,Q=1,$=1,W=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:$,depth:W},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class g$ extends lJ{constructor(J=null,Q=1,$=1,W=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:$,depth:W},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}}class LJ{static{LJ.prototype.isMatrix4=!0}constructor(J,Q,$,W,Z,K,H,X,Y,U,N,q,G,R,B,z){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,$,W,Z,K,H,X,Y,U,N,q,G,R,B,z)}set(J,Q,$,W,Z,K,H,X,Y,U,N,q,G,R,B,z){let F=this.elements;return F[0]=J,F[4]=Q,F[8]=$,F[12]=W,F[1]=Z,F[5]=K,F[9]=H,F[13]=X,F[2]=Y,F[6]=U,F[10]=N,F[14]=q,F[3]=G,F[7]=R,F[11]=B,F[15]=z,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new LJ().fromArray(this.elements)}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],Q[9]=$[9],Q[10]=$[10],Q[11]=$[11],Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],Q[15]=$[15],this}copyPosition(J){let Q=this.elements,$=J.elements;return Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,$){if(this.determinantAffine()===0)return J.set(1,0,0),Q.set(0,1,0),$.set(0,0,1),this;return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(J,Q,$){return this.set(J.x,Q.x,$.x,0,J.y,Q.y,$.y,0,J.z,Q.z,$.z,0,0,0,0,1),this}extractRotation(J){if(J.determinantAffine()===0)return this.identity();let Q=this.elements,$=J.elements,W=1/s8.setFromMatrixColumn(J,0).length(),Z=1/s8.setFromMatrixColumn(J,1).length(),K=1/s8.setFromMatrixColumn(J,2).length();return Q[0]=$[0]*W,Q[1]=$[1]*W,Q[2]=$[2]*W,Q[3]=0,Q[4]=$[4]*Z,Q[5]=$[5]*Z,Q[6]=$[6]*Z,Q[7]=0,Q[8]=$[8]*K,Q[9]=$[9]*K,Q[10]=$[10]*K,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,$=J.x,W=J.y,Z=J.z,K=Math.cos($),H=Math.sin($),X=Math.cos(W),Y=Math.sin(W),U=Math.cos(Z),N=Math.sin(Z);if(J.order==="XYZ"){let q=K*U,G=K*N,R=H*U,B=H*N;Q[0]=X*U,Q[4]=-X*N,Q[8]=Y,Q[1]=G+R*Y,Q[5]=q-B*Y,Q[9]=-H*X,Q[2]=B-q*Y,Q[6]=R+G*Y,Q[10]=K*X}else if(J.order==="YXZ"){let q=X*U,G=X*N,R=Y*U,B=Y*N;Q[0]=q+B*H,Q[4]=R*H-G,Q[8]=K*Y,Q[1]=K*N,Q[5]=K*U,Q[9]=-H,Q[2]=G*H-R,Q[6]=B+q*H,Q[10]=K*X}else if(J.order==="ZXY"){let q=X*U,G=X*N,R=Y*U,B=Y*N;Q[0]=q-B*H,Q[4]=-K*N,Q[8]=R+G*H,Q[1]=G+R*H,Q[5]=K*U,Q[9]=B-q*H,Q[2]=-K*Y,Q[6]=H,Q[10]=K*X}else if(J.order==="ZYX"){let q=K*U,G=K*N,R=H*U,B=H*N;Q[0]=X*U,Q[4]=R*Y-G,Q[8]=q*Y+B,Q[1]=X*N,Q[5]=B*Y+q,Q[9]=G*Y-R,Q[2]=-Y,Q[6]=H*X,Q[10]=K*X}else if(J.order==="YZX"){let q=K*X,G=K*Y,R=H*X,B=H*Y;Q[0]=X*U,Q[4]=B-q*N,Q[8]=R*N+G,Q[1]=N,Q[5]=K*U,Q[9]=-H*U,Q[2]=-Y*U,Q[6]=G*N+R,Q[10]=q-B*N}else if(J.order==="XZY"){let q=K*X,G=K*Y,R=H*X,B=H*Y;Q[0]=X*U,Q[4]=-N,Q[8]=Y*U,Q[1]=q*N+B,Q[5]=K*U,Q[9]=G*N-R,Q[2]=R*N-G,Q[6]=H*U,Q[10]=B*N+q}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(XH,J,YH)}lookAt(J,Q,$){let W=this.elements;if(F9.subVectors(J,Q),F9.lengthSq()===0)F9.z=1;if(F9.normalize(),G8.crossVectors($,F9),G8.lengthSq()===0){if(Math.abs($.z)===1)F9.x+=0.0001;else F9.z+=0.0001;F9.normalize(),G8.crossVectors($,F9)}return G8.normalize(),Q6.crossVectors(F9,G8),W[0]=G8.x,W[4]=Q6.x,W[8]=F9.x,W[1]=G8.y,W[5]=Q6.y,W[9]=F9.y,W[2]=G8.z,W[6]=Q6.z,W[10]=F9.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,W=Q.elements,Z=this.elements,K=$[0],H=$[4],X=$[8],Y=$[12],U=$[1],N=$[5],q=$[9],G=$[13],R=$[2],B=$[6],z=$[10],F=$[14],E=$[3],C=$[7],j=$[11],M=$[15],k=W[0],_=W[4],P=W[8],V=W[12],I=W[1],c=W[5],h=W[9],b=W[13],J0=W[2],v=W[6],n=W[10],Q0=W[14],u=W[3],H0=W[7],i=W[11],$0=W[15];return Z[0]=K*k+H*I+X*J0+Y*u,Z[4]=K*_+H*c+X*v+Y*H0,Z[8]=K*P+H*h+X*n+Y*i,Z[12]=K*V+H*b+X*Q0+Y*$0,Z[1]=U*k+N*I+q*J0+G*u,Z[5]=U*_+N*c+q*v+G*H0,Z[9]=U*P+N*h+q*n+G*i,Z[13]=U*V+N*b+q*Q0+G*$0,Z[2]=R*k+B*I+z*J0+F*u,Z[6]=R*_+B*c+z*v+F*H0,Z[10]=R*P+B*h+z*n+F*i,Z[14]=R*V+B*b+z*Q0+F*$0,Z[3]=E*k+C*I+j*J0+M*u,Z[7]=E*_+C*c+j*v+M*H0,Z[11]=E*P+C*h+j*n+M*i,Z[15]=E*V+C*b+j*Q0+M*$0,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[4],W=J[8],Z=J[12],K=J[1],H=J[5],X=J[9],Y=J[13],U=J[2],N=J[6],q=J[10],G=J[14],R=J[3],B=J[7],z=J[11],F=J[15],E=X*G-Y*q,C=H*G-Y*N,j=H*q-X*N,M=K*G-Y*U,k=K*q-X*U,_=K*N-H*U;return Q*(B*E-z*C+F*j)-$*(R*E-z*M+F*k)+W*(R*C-B*M+F*_)-Z*(R*j-B*k+z*_)}determinantAffine(){let J=this.elements,Q=J[0],$=J[4],W=J[8],Z=J[1],K=J[5],H=J[9],X=J[2],Y=J[6],U=J[10];return Q*(K*U-H*Y)-$*(Z*U-H*X)+W*(Z*Y-K*X)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,$){let W=this.elements;if(J.isVector3)W[12]=J.x,W[13]=J.y,W[14]=J.z;else W[12]=J,W[13]=Q,W[14]=$;return this}invert(){let J=this.elements,Q=J[0],$=J[1],W=J[2],Z=J[3],K=J[4],H=J[5],X=J[6],Y=J[7],U=J[8],N=J[9],q=J[10],G=J[11],R=J[12],B=J[13],z=J[14],F=J[15],E=Q*H-$*K,C=Q*X-W*K,j=Q*Y-Z*K,M=$*X-W*H,k=$*Y-Z*H,_=W*Y-Z*X,P=U*B-N*R,V=U*z-q*R,I=U*F-G*R,c=N*z-q*B,h=N*F-G*B,b=q*F-G*z,J0=E*b-C*h+j*c+M*I-k*V+_*P;if(J0===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let v=1/J0;return J[0]=(H*b-X*h+Y*c)*v,J[1]=(W*h-$*b-Z*c)*v,J[2]=(B*_-z*k+F*M)*v,J[3]=(q*k-N*_-G*M)*v,J[4]=(X*I-K*b-Y*V)*v,J[5]=(Q*b-W*I+Z*V)*v,J[6]=(z*j-R*_-F*C)*v,J[7]=(U*_-q*j+G*C)*v,J[8]=(K*h-H*I+Y*P)*v,J[9]=($*I-Q*h-Z*P)*v,J[10]=(R*k-B*j+F*E)*v,J[11]=(N*j-U*k-G*E)*v,J[12]=(H*V-K*c-X*P)*v,J[13]=(Q*c-$*V+W*P)*v,J[14]=(B*C-R*M-z*E)*v,J[15]=(U*M-N*C+q*E)*v,this}scale(J){let Q=this.elements,$=J.x,W=J.y,Z=J.z;return Q[0]*=$,Q[4]*=W,Q[8]*=Z,Q[1]*=$,Q[5]*=W,Q[9]*=Z,Q[2]*=$,Q[6]*=W,Q[10]*=Z,Q[3]*=$,Q[7]*=W,Q[11]*=Z,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],$=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],W=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,$,W))}makeTranslation(J,Q,$){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,$,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(1,0,0,0,0,Q,-$,0,0,$,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,0,$,0,0,1,0,0,-$,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,0,$,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let $=Math.cos(Q),W=Math.sin(Q),Z=1-$,K=J.x,H=J.y,X=J.z,Y=Z*K,U=Z*H;return this.set(Y*K+$,Y*H-W*X,Y*X+W*H,0,Y*H+W*X,U*H+$,U*X-W*K,0,Y*X-W*H,U*X+W*K,Z*X*X+$,0,0,0,0,1),this}makeScale(J,Q,$){return this.set(J,0,0,0,0,Q,0,0,0,0,$,0,0,0,0,1),this}makeShear(J,Q,$,W,Z,K){return this.set(1,$,Z,0,J,1,K,0,Q,W,1,0,0,0,0,1),this}compose(J,Q,$){let W=this.elements,Z=Q._x,K=Q._y,H=Q._z,X=Q._w,Y=Z+Z,U=K+K,N=H+H,q=Z*Y,G=Z*U,R=Z*N,B=K*U,z=K*N,F=H*N,E=X*Y,C=X*U,j=X*N,M=$.x,k=$.y,_=$.z;return W[0]=(1-(B+F))*M,W[1]=(G+j)*M,W[2]=(R-C)*M,W[3]=0,W[4]=(G-j)*k,W[5]=(1-(q+F))*k,W[6]=(z+E)*k,W[7]=0,W[8]=(R+C)*_,W[9]=(z-E)*_,W[10]=(1-(q+B))*_,W[11]=0,W[12]=J.x,W[13]=J.y,W[14]=J.z,W[15]=1,this}decompose(J,Q,$){let W=this.elements;J.x=W[12],J.y=W[13],J.z=W[14];let Z=this.determinantAffine();if(Z===0)return $.set(1,1,1),Q.identity(),this;let K=s8.set(W[0],W[1],W[2]).length(),H=s8.set(W[4],W[5],W[6]).length(),X=s8.set(W[8],W[9],W[10]).length();if(Z<0)K=-K;v9.copy(this);let Y=1/K,U=1/H,N=1/X;return v9.elements[0]*=Y,v9.elements[1]*=Y,v9.elements[2]*=Y,v9.elements[4]*=U,v9.elements[5]*=U,v9.elements[6]*=U,v9.elements[8]*=N,v9.elements[9]*=N,v9.elements[10]*=N,Q.setFromRotationMatrix(v9),$.x=K,$.y=H,$.z=X,this}makePerspective(J,Q,$,W,Z,K,H=2000,X=!1){let Y=this.elements,U=2*Z/(Q-J),N=2*Z/($-W),q=(Q+J)/(Q-J),G=($+W)/($-W),R,B;if(X)R=Z/(K-Z),B=K*Z/(K-Z);else if(H===2000)R=-(K+Z)/(K-Z),B=-2*K*Z/(K-Z);else if(H===2001)R=-K/(K-Z),B=-K*Z/(K-Z);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+H);return Y[0]=U,Y[4]=0,Y[8]=q,Y[12]=0,Y[1]=0,Y[5]=N,Y[9]=G,Y[13]=0,Y[2]=0,Y[6]=0,Y[10]=R,Y[14]=B,Y[3]=0,Y[7]=0,Y[11]=-1,Y[15]=0,this}makeOrthographic(J,Q,$,W,Z,K,H=2000,X=!1){let Y=this.elements,U=2/(Q-J),N=2/($-W),q=-(Q+J)/(Q-J),G=-($+W)/($-W),R,B;if(X)R=1/(K-Z),B=K/(K-Z);else if(H===2000)R=-2/(K-Z),B=-(K+Z)/(K-Z);else if(H===2001)R=-1/(K-Z),B=-Z/(K-Z);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+H);return Y[0]=U,Y[4]=0,Y[8]=0,Y[12]=q,Y[1]=0,Y[5]=N,Y[9]=0,Y[13]=G,Y[2]=0,Y[6]=0,Y[10]=R,Y[14]=B,Y[3]=0,Y[7]=0,Y[11]=0,Y[15]=1,this}equals(J){let Q=this.elements,$=J.elements;for(let W=0;W<16;W++)if(Q[W]!==$[W])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<16;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J[Q+9]=$[9],J[Q+10]=$[10],J[Q+11]=$[11],J[Q+12]=$[12],J[Q+13]=$[13],J[Q+14]=$[14],J[Q+15]=$[15],J}}var s8=new x,v9=new LJ,XH=new x(0,0,0),YH=new x(1,1,1),G8=new x,Q6=new x,F9=new x,SW=new LJ,jW=new g9;class h9{constructor(J=0,Q=0,$=0,W=h9.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=$,this._order=W}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,$,W=this._order){return this._x=J,this._y=Q,this._z=$,this._order=W,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,$=!0){let W=J.elements,Z=W[0],K=W[4],H=W[8],X=W[1],Y=W[5],U=W[9],N=W[2],q=W[6],G=W[10];switch(Q){case"XYZ":if(this._y=Math.asin(NJ(H,-1,1)),Math.abs(H)<0.9999999)this._x=Math.atan2(-U,G),this._z=Math.atan2(-K,Z);else this._x=Math.atan2(q,Y),this._z=0;break;case"YXZ":if(this._x=Math.asin(-NJ(U,-1,1)),Math.abs(U)<0.9999999)this._y=Math.atan2(H,G),this._z=Math.atan2(X,Y);else this._y=Math.atan2(-N,Z),this._z=0;break;case"ZXY":if(this._x=Math.asin(NJ(q,-1,1)),Math.abs(q)<0.9999999)this._y=Math.atan2(-N,G),this._z=Math.atan2(-K,Y);else this._y=0,this._z=Math.atan2(X,Z);break;case"ZYX":if(this._y=Math.asin(-NJ(N,-1,1)),Math.abs(N)<0.9999999)this._x=Math.atan2(q,G),this._z=Math.atan2(X,Z);else this._x=0,this._z=Math.atan2(-K,Y);break;case"YZX":if(this._z=Math.asin(NJ(X,-1,1)),Math.abs(X)<0.9999999)this._x=Math.atan2(-U,Y),this._y=Math.atan2(-N,Z);else this._x=0,this._y=Math.atan2(H,G);break;case"XZY":if(this._z=Math.asin(-NJ(K,-1,1)),Math.abs(K)<0.9999999)this._x=Math.atan2(q,Y),this._y=Math.atan2(H,Z);else this._x=Math.atan2(-U,G),this._y=0;break;default:d0("Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,$===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,$){return SW.makeRotationFromQuaternion(J),this.setFromRotationMatrix(SW,Q,$)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return jW.setFromEuler(this),this.setFromQuaternion(jW,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}h9.DEFAULT_ORDER="XYZ";class g7{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var UH=0,vW=new x,i8=new g9,Q8=new LJ,$6=new x,z7=new x,GH=new x,NH=new g9,yW=new x(1,0,0),fW=new x(0,1,0),hW=new x(0,0,1),bW={type:"added"},qH={type:"removed"},o8={type:"childadded",child:null},MQ={type:"childremoved",child:null};class uJ extends Y8{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:UH++}),this.uuid=b7(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=uJ.DEFAULT_UP.clone();let J=new x,Q=new h9,$=new g9,W=new x(1,1,1);function Z(){$.setFromEuler(Q,!1)}function K(){Q.setFromQuaternion($,void 0,!1)}Q._onChange(Z),$._onChange(K),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:W},modelViewMatrix:{value:new LJ},normalMatrix:{value:new n0}}),this.matrix=new LJ,this.matrixWorld=new LJ,this.matrixAutoUpdate=uJ.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=uJ.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new g7,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return i8.setFromAxisAngle(J,Q),this.quaternion.multiply(i8),this}rotateOnWorldAxis(J,Q){return i8.setFromAxisAngle(J,Q),this.quaternion.premultiply(i8),this}rotateX(J){return this.rotateOnAxis(yW,J)}rotateY(J){return this.rotateOnAxis(fW,J)}rotateZ(J){return this.rotateOnAxis(hW,J)}translateOnAxis(J,Q){return vW.copy(J).applyQuaternion(this.quaternion),this.position.add(vW.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(yW,J)}translateY(J){return this.translateOnAxis(fW,J)}translateZ(J){return this.translateOnAxis(hW,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(Q8.copy(this.matrixWorld).invert())}lookAt(J,Q,$){if(J.isVector3)$6.copy(J);else $6.set(J,Q,$);let W=this.parent;if(this.updateWorldMatrix(!0,!1),z7.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Q8.lookAt(z7,$6,this.up);else Q8.lookAt($6,z7,this.up);if(this.quaternion.setFromRotationMatrix(Q8),W)Q8.extractRotation(W.matrixWorld),i8.setFromRotationMatrix(Q8),this.quaternion.premultiply(i8.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return m0("Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(bW),o8.child=J,this.dispatchEvent(o8),o8.child=null;else m0("Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(qH),MQ.child=J,this.dispatchEvent(MQ),MQ.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),Q8.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),Q8.multiply(J.parent.matrixWorld);return J.applyMatrix4(Q8),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(bW),o8.child=J,this.dispatchEvent(o8),o8.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let $=0,W=this.children.length;$<W;$++){let K=this.children[$].getObjectByProperty(J,Q);if(K!==void 0)return K}return}getObjectsByProperty(J,Q,$=[]){if(this[J]===Q)$.push(this);let W=this.children;for(let Z=0,K=W.length;Z<K;Z++)W[Z].getObjectsByProperty(J,Q,$);return $}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(z7,J,GH),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(z7,NH,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(J){J(this);let Q=this.children;for(let $=0,W=Q.length;$<W;$++)Q[$].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let $=0,W=Q.length;$<W;$++)Q[$].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let J=this.pivot;if(J!==null){let{x:Q,y:$,z:W}=J,Z=this.matrix.elements;Z[12]+=Q-Z[0]*Q-Z[4]*$-Z[8]*W,Z[13]+=$-Z[1]*Q-Z[5]*$-Z[9]*W,Z[14]+=W-Z[2]*Q-Z[6]*$-Z[10]*W}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let $=0,W=Q.length;$<W;$++)Q[$].updateMatrixWorld(J)}updateWorldMatrix(J,Q,$=!1){let W=this.parent;if(J===!0&&W!==null)W.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||$){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,$=!0}if(Q===!0){let Z=this.children;for(let K=0,H=Z.length;K<H;K++)Z[K].updateWorldMatrix(!1,!0,$)}}toJSON(J){let Q=J===void 0||typeof J==="string",$={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let W={};if(W.uuid=this.uuid,W.type=this.type,W.name=this.name,W.castShadow=this.castShadow,W.receiveShadow=this.receiveShadow,W.visible=this.visible,W.frustumCulled=this.frustumCulled,W.renderOrder=this.renderOrder,W.static=this.static,W.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0)W.userData=this.userData;if(W.layers=this.layers.mask,W.matrix=this.matrix.toArray(),W.up=this.up.toArray(),this.pivot!==null)W.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)W.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)W.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isInstancedMesh){if(W.type="InstancedMesh",W.count=this.count,W.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)W.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(W.type="BatchedMesh",W.perObjectFrustumCulled=this.perObjectFrustumCulled,W.sortObjects=this.sortObjects,W.drawRanges=this._drawRanges,W.reservedRanges=this._reservedRanges,W.geometryInfo=this._geometryInfo.map((H)=>({...H,boundingBox:H.boundingBox?H.boundingBox.toJSON():void 0,boundingSphere:H.boundingSphere?H.boundingSphere.toJSON():void 0})),W.instanceInfo=this._instanceInfo.map((H)=>({...H})),W.availableInstanceIds=this._availableInstanceIds.slice(),W.availableGeometryIds=this._availableGeometryIds.slice(),W.nextIndexStart=this._nextIndexStart,W.nextVertexStart=this._nextVertexStart,W.geometryCount=this._geometryCount,W.maxInstanceCount=this._maxInstanceCount,W.maxVertexCount=this._maxVertexCount,W.maxIndexCount=this._maxIndexCount,W.geometryInitialized=this._geometryInitialized,W.matricesTexture=this._matricesTexture.toJSON(J),W.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)W.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)W.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)W.boundingBox=this.boundingBox.toJSON()}function Z(H,X){if(H[X.uuid]===void 0)H[X.uuid]=X.toJSON(J);return X.uuid}if(this.isScene){if(this.background){if(this.background.isColor)W.background=this.background.toJSON();else if(this.background.isTexture)W.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)W.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){W.geometry=Z(J.geometries,this.geometry);let H=this.geometry.parameters;if(H!==void 0&&H.shapes!==void 0){let X=H.shapes;if(Array.isArray(X))for(let Y=0,U=X.length;Y<U;Y++){let N=X[Y];Z(J.shapes,N)}else Z(J.shapes,X)}}if(this.isSkinnedMesh){if(W.bindMode=this.bindMode,W.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)Z(J.skeletons,this.skeleton),W.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let H=[];for(let X=0,Y=this.material.length;X<Y;X++)H.push(Z(J.materials,this.material[X]));W.material=H}else W.material=Z(J.materials,this.material);if(this.children.length>0){W.children=[];for(let H=0;H<this.children.length;H++)W.children.push(this.children[H].toJSON(J).object)}if(this.animations.length>0){W.animations=[];for(let H=0;H<this.animations.length;H++){let X=this.animations[H];W.animations.push(Z(J.animations,X))}}if(Q){let H=K(J.geometries),X=K(J.materials),Y=K(J.textures),U=K(J.images),N=K(J.shapes),q=K(J.skeletons),G=K(J.animations),R=K(J.nodes);if(H.length>0)$.geometries=H;if(X.length>0)$.materials=X;if(Y.length>0)$.textures=Y;if(U.length>0)$.images=U;if(N.length>0)$.shapes=N;if(q.length>0)$.skeletons=q;if(G.length>0)$.animations=G;if(R.length>0)$.nodes=R}return $.object=W,$;function K(H){let X=[];for(let Y in H){let U=H[Y];delete U.metadata,X.push(U)}return X}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.pivot=J.pivot!==null?J.pivot.clone():null,this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.static=J.static,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let $=0;$<J.children.length;$++){let W=J.children[$];this.add(W.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}uJ.DEFAULT_UP=new x(0,1,0);uJ.DEFAULT_MATRIX_AUTO_UPDATE=!0;uJ.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class R9 extends uJ{constructor(){super();this.isGroup=!0,this.type="Group"}}var EH={type:"move"};class p7{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new R9,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new R9,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new x,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new x;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new R9,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new x,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new x,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let $ of J.hand.values())this._getHandJoint(Q,$)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,$){let W=null,Z=null,K=null,H=this._targetRay,X=this._grip,Y=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(Y&&J.hand){K=!0;for(let B of J.hand.values()){let z=Q.getJointPose(B,$),F=this._getHandJoint(Y,B);if(z!==null)F.matrix.fromArray(z.transform.matrix),F.matrix.decompose(F.position,F.rotation,F.scale),F.matrixWorldNeedsUpdate=!0,F.jointRadius=z.radius;F.visible=z!==null}let U=Y.joints["index-finger-tip"],N=Y.joints["thumb-tip"],q=U.position.distanceTo(N.position),G=0.02,R=0.005;if(Y.inputState.pinching&&q>G+R)Y.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!Y.inputState.pinching&&q<=G-R)Y.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(X!==null&&J.gripSpace){if(Z=Q.getPose(J.gripSpace,$),Z!==null){if(X.matrix.fromArray(Z.transform.matrix),X.matrix.decompose(X.position,X.rotation,X.scale),X.matrixWorldNeedsUpdate=!0,Z.linearVelocity)X.hasLinearVelocity=!0,X.linearVelocity.copy(Z.linearVelocity);else X.hasLinearVelocity=!1;if(Z.angularVelocity)X.hasAngularVelocity=!0,X.angularVelocity.copy(Z.angularVelocity);else X.hasAngularVelocity=!1;if(X.eventsEnabled)X.dispatchEvent({type:"gripUpdated",data:J,target:this})}}if(H!==null){if(W=Q.getPose(J.targetRaySpace,$),W===null&&Z!==null)W=Z;if(W!==null){if(H.matrix.fromArray(W.transform.matrix),H.matrix.decompose(H.position,H.rotation,H.scale),H.matrixWorldNeedsUpdate=!0,W.linearVelocity)H.hasLinearVelocity=!0,H.linearVelocity.copy(W.linearVelocity);else H.hasLinearVelocity=!1;if(W.angularVelocity)H.hasAngularVelocity=!0,H.angularVelocity.copy(W.angularVelocity);else H.hasAngularVelocity=!1;this.dispatchEvent(EH)}}}if(H!==null)H.visible=W!==null;if(X!==null)X.visible=Z!==null;if(Y!==null)Y.visible=K!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let $=new R9;$.matrixAutoUpdate=!1,$.visible=!1,J.joints[Q.jointName]=$,J.add($)}return J.joints[Q.jointName]}}var tZ={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},N8={h:0,s:0,l:0},W6={h:0,s:0,l:0};function BQ(J,Q,$){if($<0)$+=1;if($>1)$-=1;if($<0.16666666666666666)return J+(Q-J)*6*$;if($<0.5)return Q;if($<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-$);return J}class t0{constructor(J,Q,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,$)}set(J,Q,$){if(Q===void 0&&$===void 0){let W=J;if(W&&W.isColor)this.copy(W);else if(typeof W==="number")this.setHex(W);else if(typeof W==="string")this.setStyle(W)}else this.setRGB(J,Q,$);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,XJ.colorSpaceToWorking(this,Q),this}setRGB(J,Q,$,W=XJ.workingColorSpace){return this.r=J,this.g=Q,this.b=$,XJ.colorSpaceToWorking(this,W),this}setHSL(J,Q,$,W=XJ.workingColorSpace){if(J=WH(J,1),Q=NJ(Q,0,1),$=NJ($,0,1),Q===0)this.r=this.g=this.b=$;else{let Z=$<=0.5?$*(1+Q):$+Q-$*Q,K=2*$-Z;this.r=BQ(K,Z,J+0.3333333333333333),this.g=BQ(K,Z,J),this.b=BQ(K,Z,J-0.3333333333333333)}return XJ.colorSpaceToWorking(this,W),this}setStyle(J,Q="srgb"){function $(Z){if(Z===void 0)return;if(parseFloat(Z)<1)d0("Color: Alpha component of "+J+" will be ignored.")}let W;if(W=/^(\w+)\(([^\)]*)\)/.exec(J)){let Z,K=W[1],H=W[2];switch(K){case"rgb":case"rgba":if(Z=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(H))return $(Z[4]),this.setRGB(Math.min(255,parseInt(Z[1],10))/255,Math.min(255,parseInt(Z[2],10))/255,Math.min(255,parseInt(Z[3],10))/255,Q);if(Z=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(H))return $(Z[4]),this.setRGB(Math.min(100,parseInt(Z[1],10))/100,Math.min(100,parseInt(Z[2],10))/100,Math.min(100,parseInt(Z[3],10))/100,Q);break;case"hsl":case"hsla":if(Z=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(H))return $(Z[4]),this.setHSL(parseFloat(Z[1])/360,parseFloat(Z[2])/100,parseFloat(Z[3])/100,Q);break;default:d0("Color: Unknown color model "+J)}}else if(W=/^\#([A-Fa-f\d]+)$/.exec(J)){let Z=W[1],K=Z.length;if(K===3)return this.setRGB(parseInt(Z.charAt(0),16)/15,parseInt(Z.charAt(1),16)/15,parseInt(Z.charAt(2),16)/15,Q);else if(K===6)return this.setHex(parseInt(Z,16),Q);else d0("Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let $=tZ[J.toLowerCase()];if($!==void 0)this.setHex($,Q);else d0("Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=H8(J.r),this.g=H8(J.g),this.b=H8(J.b),this}copyLinearToSRGB(J){return this.r=X7(J.r),this.g=X7(J.g),this.b=X7(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return XJ.workingToColorSpace(aJ.copy(this),J),Math.round(NJ(aJ.r*255,0,255))*65536+Math.round(NJ(aJ.g*255,0,255))*256+Math.round(NJ(aJ.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=XJ.workingColorSpace){XJ.workingToColorSpace(aJ.copy(this),Q);let{r:$,g:W,b:Z}=aJ,K=Math.max($,W,Z),H=Math.min($,W,Z),X,Y,U=(H+K)/2;if(H===K)X=0,Y=0;else{let N=K-H;switch(Y=U<=0.5?N/(K+H):N/(2-K-H),K){case $:X=(W-Z)/N+(W<Z?6:0);break;case W:X=(Z-$)/N+2;break;case Z:X=($-W)/N+4;break}X/=6}return J.h=X,J.s=Y,J.l=U,J}getRGB(J,Q=XJ.workingColorSpace){return XJ.workingToColorSpace(aJ.copy(this),Q),J.r=aJ.r,J.g=aJ.g,J.b=aJ.b,J}getStyle(J="srgb"){XJ.workingToColorSpace(aJ.copy(this),J);let{r:Q,g:$,b:W}=aJ;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${$.toFixed(3)} ${W.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round($*255)},${Math.round(W*255)})`}offsetHSL(J,Q,$){return this.getHSL(N8),this.setHSL(N8.h+J,N8.s+Q,N8.l+$)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,$){return this.r=J.r+(Q.r-J.r)*$,this.g=J.g+(Q.g-J.g)*$,this.b=J.b+(Q.b-J.b)*$,this}lerpHSL(J,Q){this.getHSL(N8),J.getHSL(W6);let $=DQ(N8.h,W6.h,Q),W=DQ(N8.s,W6.s,Q),Z=DQ(N8.l,W6.l,Q);return this.setHSL($,W,Z),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,$=this.g,W=this.b,Z=J.elements;return this.r=Z[0]*Q+Z[3]*$+Z[6]*W,this.g=Z[1]*Q+Z[4]*$+Z[7]*W,this.b=Z[2]*Q+Z[5]*$+Z[8]*W,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var aJ=new t0;t0.NAMES=tZ;class m7{constructor(J,Q=1,$=1000){this.isFog=!0,this.name="",this.color=new t0(J),this.near=Q,this.far=$}clone(){return new m7(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class g6 extends uJ{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new h9,this.environmentIntensity=1,this.environmentRotation=new h9,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){if(super.copy(J,Q),J.background!==null)this.background=J.background.clone();if(J.environment!==null)this.environment=J.environment.clone();if(J.fog!==null)this.fog=J.fog.clone();if(this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),J.overrideMaterial!==null)this.overrideMaterial=J.overrideMaterial.clone();return this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();return Q.object.backgroundBlurriness=this.backgroundBlurriness,Q.object.backgroundIntensity=this.backgroundIntensity,Q.object.backgroundRotation=this.backgroundRotation.toArray(),Q.object.environmentIntensity=this.environmentIntensity,Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var y9=new x,$8=new x,IQ=new x,W8=new x,a8=new x,r8=new x,xW=new x,kQ=new x,AQ=new x,zQ=new x,_Q=new TJ,PQ=new TJ,CQ=new TJ;class _9{constructor(J=new x,Q=new x,$=new x){this.a=J,this.b=Q,this.c=$}static getNormal(J,Q,$,W){W.subVectors($,Q),y9.subVectors(J,Q),W.cross(y9);let Z=W.lengthSq();if(Z>0)return W.multiplyScalar(1/Math.sqrt(Z));return W.set(0,0,0)}static getBarycoord(J,Q,$,W,Z){y9.subVectors(W,Q),$8.subVectors($,Q),IQ.subVectors(J,Q);let K=y9.dot(y9),H=y9.dot($8),X=y9.dot(IQ),Y=$8.dot($8),U=$8.dot(IQ),N=K*Y-H*H;if(N===0)return Z.set(0,0,0),null;let q=1/N,G=(Y*X-H*U)*q,R=(K*U-H*X)*q;return Z.set(1-G-R,R,G)}static containsPoint(J,Q,$,W){if(this.getBarycoord(J,Q,$,W,W8)===null)return!1;return W8.x>=0&&W8.y>=0&&W8.x+W8.y<=1}static getInterpolation(J,Q,$,W,Z,K,H,X){if(this.getBarycoord(J,Q,$,W,W8)===null){if(X.x=0,X.y=0,"z"in X)X.z=0;if("w"in X)X.w=0;return null}return X.setScalar(0),X.addScaledVector(Z,W8.x),X.addScaledVector(K,W8.y),X.addScaledVector(H,W8.z),X}static getInterpolatedAttribute(J,Q,$,W,Z,K){return _Q.setScalar(0),PQ.setScalar(0),CQ.setScalar(0),_Q.fromBufferAttribute(J,Q),PQ.fromBufferAttribute(J,$),CQ.fromBufferAttribute(J,W),K.setScalar(0),K.addScaledVector(_Q,Z.x),K.addScaledVector(PQ,Z.y),K.addScaledVector(CQ,Z.z),K}static isFrontFacing(J,Q,$,W){return y9.subVectors($,Q),$8.subVectors(J,Q),y9.cross($8).dot(W)<0}set(J,Q,$){return this.a.copy(J),this.b.copy(Q),this.c.copy($),this}setFromPointsAndIndices(J,Q,$,W){return this.a.copy(J[Q]),this.b.copy(J[$]),this.c.copy(J[W]),this}setFromAttributeAndIndices(J,Q,$,W){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,$),this.c.fromBufferAttribute(J,W),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return y9.subVectors(this.c,this.b),$8.subVectors(this.a,this.b),y9.cross($8).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return _9.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return _9.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,$,W,Z){return _9.getInterpolation(J,this.a,this.b,this.c,Q,$,W,Z)}containsPoint(J){return _9.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return _9.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let $=this.a,W=this.b,Z=this.c,K,H;a8.subVectors(W,$),r8.subVectors(Z,$),kQ.subVectors(J,$);let X=a8.dot(kQ),Y=r8.dot(kQ);if(X<=0&&Y<=0)return Q.copy($);AQ.subVectors(J,W);let U=a8.dot(AQ),N=r8.dot(AQ);if(U>=0&&N<=U)return Q.copy(W);let q=X*N-U*Y;if(q<=0&&X>=0&&U<=0)return K=X/(X-U),Q.copy($).addScaledVector(a8,K);zQ.subVectors(J,Z);let G=a8.dot(zQ),R=r8.dot(zQ);if(R>=0&&G<=R)return Q.copy(Z);let B=G*Y-X*R;if(B<=0&&Y>=0&&R<=0)return H=Y/(Y-R),Q.copy($).addScaledVector(r8,H);let z=U*R-G*N;if(z<=0&&N-U>=0&&G-R>=0)return xW.subVectors(Z,W),H=(N-U)/(N-U+(G-R)),Q.copy(W).addScaledVector(xW,H);let F=1/(z+B+q);return K=B*F,H=q*F,Q.copy($).addScaledVector(a8,K).addScaledVector(r8,H)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}class U8{constructor(J=new x(1/0,1/0,1/0),Q=new x(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q+=3)this.expandByPoint(f9.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,$=J.count;Q<$;Q++)this.expandByPoint(f9.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let $=f9.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let $=J.geometry;if($!==void 0){let Z=$.getAttribute("position");if(Q===!0&&Z!==void 0&&J.isInstancedMesh!==!0)for(let K=0,H=Z.count;K<H;K++){if(J.isMesh===!0)J.getVertexPosition(K,f9);else f9.fromBufferAttribute(Z,K);f9.applyMatrix4(J.matrixWorld),this.expandByPoint(f9)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();Z6.copy(J.boundingBox)}else{if($.boundingBox===null)$.computeBoundingBox();Z6.copy($.boundingBox)}Z6.applyMatrix4(J.matrixWorld),this.union(Z6)}}let W=J.children;for(let Z=0,K=W.length;Z<K;Z++)this.expandByObject(W[Z],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){return this.clampPoint(J.center,f9),f9.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,$;if(J.normal.x>0)Q=J.normal.x*this.min.x,$=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,$=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,$+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,$+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,$+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,$+=J.normal.z*this.min.z;return Q<=-J.constant&&$>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter(_7),K6.subVectors(this.max,_7),t8.subVectors(J.a,_7),e8.subVectors(J.b,_7),J7.subVectors(J.c,_7),q8.subVectors(e8,t8),E8.subVectors(J7,e8),k8.subVectors(t8,J7);let Q=[0,-q8.z,q8.y,0,-E8.z,E8.y,0,-k8.z,k8.y,q8.z,0,-q8.x,E8.z,0,-E8.x,k8.z,0,-k8.x,-q8.y,q8.x,0,-E8.y,E8.x,0,-k8.y,k8.x,0];if(!wQ(Q,t8,e8,J7,K6))return!1;if(Q=[1,0,0,0,1,0,0,0,1],!wQ(Q,t8,e8,J7,K6))return!1;return H6.crossVectors(q8,E8),Q=[H6.x,H6.y,H6.z],wQ(Q,t8,e8,J7,K6)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,f9).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(f9).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return Z8[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),Z8[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),Z8[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),Z8[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),Z8[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),Z8[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),Z8[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),Z8[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(Z8),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var Z8=[new x,new x,new x,new x,new x,new x,new x,new x],f9=new x,Z6=new U8,t8=new x,e8=new x,J7=new x,q8=new x,E8=new x,k8=new x,_7=new x,K6=new x,H6=new x,A8=new x;function wQ(J,Q,$,W,Z){for(let K=0,H=J.length-3;K<=H;K+=3){A8.fromArray(J,K);let X=Z.x*Math.abs(A8.x)+Z.y*Math.abs(A8.y)+Z.z*Math.abs(A8.z),Y=Q.dot(A8),U=$.dot(A8),N=W.dot(A8);if(Math.max(-Math.max(Y,U,N),Math.min(Y,U,N))>X)return!1}return!0}var fJ=new x,X6=new JJ,FH=0;class P9 extends Y8{constructor(J,Q,$=!1){super();if(Array.isArray(J))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:FH++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=$,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this}copyAt(J,Q,$){J*=this.itemSize,$*=Q.itemSize;for(let W=0,Z=this.itemSize;W<Z;W++)this.array[J+W]=Q.array[$+W];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,$=this.count;Q<$;Q++)X6.fromBufferAttribute(this,Q),X6.applyMatrix3(J),this.setXY(Q,X6.x,X6.y);else if(this.itemSize===3)for(let Q=0,$=this.count;Q<$;Q++)fJ.fromBufferAttribute(this,Q),fJ.applyMatrix3(J),this.setXYZ(Q,fJ.x,fJ.y,fJ.z);return this}applyMatrix4(J){for(let Q=0,$=this.count;Q<$;Q++)fJ.fromBufferAttribute(this,Q),fJ.applyMatrix4(J),this.setXYZ(Q,fJ.x,fJ.y,fJ.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)fJ.fromBufferAttribute(this,Q),fJ.applyNormalMatrix(J),this.setXYZ(Q,fJ.x,fJ.y,fJ.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)fJ.fromBufferAttribute(this,Q),fJ.transformDirection(J),this.setXYZ(Q,fJ.x,fJ.y,fJ.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let $=this.array[J*this.itemSize+Q];if(this.normalized)$=A7($,this.array);return $}setComponent(J,Q,$){if(this.normalized)$=X9($,this.array);return this.array[J*this.itemSize+Q]=$,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=A7(Q,this.array);return Q}setX(J,Q){if(this.normalized)Q=X9(Q,this.array);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=A7(Q,this.array);return Q}setY(J,Q){if(this.normalized)Q=X9(Q,this.array);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=A7(Q,this.array);return Q}setZ(J,Q){if(this.normalized)Q=X9(Q,this.array);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=A7(Q,this.array);return Q}setW(J,Q){if(this.normalized)Q=X9(Q,this.array);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,$){if(J*=this.itemSize,this.normalized)Q=X9(Q,this.array),$=X9($,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this}setXYZ(J,Q,$,W){if(J*=this.itemSize,this.normalized)Q=X9(Q,this.array),$=X9($,this.array),W=X9(W,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=W,this}setXYZW(J,Q,$,W,Z){if(J*=this.itemSize,this.normalized)Q=X9(Q,this.array),$=X9($,this.array),W=X9(W,this.array),Z=X9(Z,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=W,this.array[J+3]=Z,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return J.name=this.name,J.usage=this.usage,J.gpuType=this.gpuType,J}dispose(){this.dispatchEvent({type:"dispose"})}}class p6 extends P9{constructor(J,Q,$){super(new Uint16Array(J),Q,$)}}class m6 extends P9{constructor(J,Q,$){super(new Uint32Array(J),Q,$)}}class nJ extends P9{constructor(J,Q,$){super(new Float32Array(J),Q,$)}}var DH=new U8,P7=new x,TQ=new x;class y8{constructor(J=new x,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let $=this.center;if(Q!==void 0)$.copy(Q);else DH.setFromPoints(J).getCenter($);let W=0;for(let Z=0,K=J.length;Z<K;Z++)W=Math.max(W,$.distanceToSquared(J[Z]));return this.radius=Math.sqrt(W),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let $=this.center.distanceToSquared(J);if(Q.copy(J),$>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;P7.subVectors(J,this.center);let Q=P7.lengthSq();if(Q>this.radius*this.radius){let $=Math.sqrt(Q),W=($-this.radius)*0.5;this.center.addScaledVector(P7,W/$),this.radius+=W}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else TQ.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(P7.copy(J.center).add(TQ)),this.expandByPoint(P7.copy(J.center).sub(TQ));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var RH=0,z9=new LJ,SQ=new uJ,Q7=new x,D9=new U8,C7=new U8,dJ=new x;class w9 extends Y8{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:RH++}),this.uuid=b7(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((QH(J))?m6:p6)(J,1);else this.index=J;return this}setIndirect(J,Q=0){return this.indirect=J,this.indirectOffset=Q,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,$=0){this.groups.push({start:J,count:Q,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let $=this.attributes.normal;if($!==void 0){let Z=new n0().getNormalMatrix(J);$.applyNormalMatrix(Z),$.needsUpdate=!0}let W=this.attributes.tangent;if(W!==void 0)W.transformDirection(J),W.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(J){return z9.makeRotationFromQuaternion(J),this.applyMatrix4(z9),this}rotateX(J){return z9.makeRotationX(J),this.applyMatrix4(z9),this}rotateY(J){return z9.makeRotationY(J),this.applyMatrix4(z9),this}rotateZ(J){return z9.makeRotationZ(J),this.applyMatrix4(z9),this}translate(J,Q,$){return z9.makeTranslation(J,Q,$),this.applyMatrix4(z9),this}scale(J,Q,$){return z9.makeScale(J,Q,$),this.applyMatrix4(z9),this}lookAt(J){return SQ.lookAt(J),SQ.updateMatrix(),this.applyMatrix4(SQ.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Q7).negate(),this.translate(Q7.x,Q7.y,Q7.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let $=[];for(let W=0,Z=J.length;W<Z;W++){let K=J[W];$.push(K.x,K.y,K.z||0)}this.setAttribute("position",new nJ($,3))}else{let $=Math.min(J.length,Q.count);for(let W=0;W<$;W++){let Z=J[W];Q.setXYZ(W,Z.x,Z.y,Z.z||0)}if(J.length>Q.count)d0("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new U8;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){m0("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new x(-1/0,-1/0,-1/0),new x(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let $=0,W=Q.length;$<W;$++){let Z=Q[$];if(D9.setFromBufferAttribute(Z),this.morphTargetsRelative)dJ.addVectors(this.boundingBox.min,D9.min),this.boundingBox.expandByPoint(dJ),dJ.addVectors(this.boundingBox.max,D9.max),this.boundingBox.expandByPoint(dJ);else this.boundingBox.expandByPoint(D9.min),this.boundingBox.expandByPoint(D9.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))m0('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new y8;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){m0("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new x,1/0);return}if(J){let $=this.boundingSphere.center;if(D9.setFromBufferAttribute(J),Q)for(let Z=0,K=Q.length;Z<K;Z++){let H=Q[Z];if(C7.setFromBufferAttribute(H),this.morphTargetsRelative)dJ.addVectors(D9.min,C7.min),D9.expandByPoint(dJ),dJ.addVectors(D9.max,C7.max),D9.expandByPoint(dJ);else D9.expandByPoint(C7.min),D9.expandByPoint(C7.max)}D9.getCenter($);let W=0;for(let Z=0,K=J.count;Z<K;Z++)dJ.fromBufferAttribute(J,Z),W=Math.max(W,$.distanceToSquared(dJ));if(Q)for(let Z=0,K=Q.length;Z<K;Z++){let H=Q[Z],X=this.morphTargetsRelative;for(let Y=0,U=H.count;Y<U;Y++){if(dJ.fromBufferAttribute(H,Y),X)Q7.fromBufferAttribute(J,Y),dJ.add(Q7);W=Math.max(W,$.distanceToSquared(dJ))}}if(this.boundingSphere.radius=Math.sqrt(W),isNaN(this.boundingSphere.radius))m0('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){m0("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:$,normal:W,uv:Z}=Q,K=this.getAttribute("tangent");if(K===void 0||K.count!==$.count)K=new P9(new Float32Array(4*$.count),4),this.setAttribute("tangent",K);let H=[],X=[];for(let P=0;P<$.count;P++)H[P]=new x,X[P]=new x;let Y=new x,U=new x,N=new x,q=new JJ,G=new JJ,R=new JJ,B=new x,z=new x;function F(P,V,I){Y.fromBufferAttribute($,P),U.fromBufferAttribute($,V),N.fromBufferAttribute($,I),q.fromBufferAttribute(Z,P),G.fromBufferAttribute(Z,V),R.fromBufferAttribute(Z,I),U.sub(Y),N.sub(Y),G.sub(q),R.sub(q);let c=1/(G.x*R.y-R.x*G.y);if(!isFinite(c))return;B.copy(U).multiplyScalar(R.y).addScaledVector(N,-G.y).multiplyScalar(c),z.copy(N).multiplyScalar(G.x).addScaledVector(U,-R.x).multiplyScalar(c),H[P].add(B),H[V].add(B),H[I].add(B),X[P].add(z),X[V].add(z),X[I].add(z)}let E=this.groups;if(E.length===0)E=[{start:0,count:J.count}];for(let P=0,V=E.length;P<V;++P){let I=E[P],c=I.start,h=I.count;for(let b=c,J0=c+h;b<J0;b+=3)F(J.getX(b+0),J.getX(b+1),J.getX(b+2))}let C=new x,j=new x,M=new x,k=new x;function _(P){M.fromBufferAttribute(W,P),k.copy(M);let V=H[P];C.copy(V),C.sub(M.multiplyScalar(M.dot(V))).normalize(),j.crossVectors(k,V);let c=j.dot(X[P])<0?-1:1;K.setXYZW(P,C.x,C.y,C.z,c)}for(let P=0,V=E.length;P<V;++P){let I=E[P],c=I.start,h=I.count;for(let b=c,J0=c+h;b<J0;b+=3)_(J.getX(b+0)),_(J.getX(b+1)),_(J.getX(b+2))}this._transformed=!0}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let $=this.getAttribute("normal");if($===void 0||$.count!==Q.count)$=new P9(new Float32Array(Q.count*3),3),this.setAttribute("normal",$);else for(let q=0,G=$.count;q<G;q++)$.setXYZ(q,0,0,0);let W=new x,Z=new x,K=new x,H=new x,X=new x,Y=new x,U=new x,N=new x;if(J)for(let q=0,G=J.count;q<G;q+=3){let R=J.getX(q+0),B=J.getX(q+1),z=J.getX(q+2);W.fromBufferAttribute(Q,R),Z.fromBufferAttribute(Q,B),K.fromBufferAttribute(Q,z),U.subVectors(K,Z),N.subVectors(W,Z),U.cross(N),H.fromBufferAttribute($,R),X.fromBufferAttribute($,B),Y.fromBufferAttribute($,z),H.add(U),X.add(U),Y.add(U),$.setXYZ(R,H.x,H.y,H.z),$.setXYZ(B,X.x,X.y,X.z),$.setXYZ(z,Y.x,Y.y,Y.z)}else for(let q=0,G=Q.count;q<G;q+=3)W.fromBufferAttribute(Q,q+0),Z.fromBufferAttribute(Q,q+1),K.fromBufferAttribute(Q,q+2),U.subVectors(K,Z),N.subVectors(W,Z),U.cross(N),$.setXYZ(q+0,U.x,U.y,U.z),$.setXYZ(q+1,U.x,U.y,U.z),$.setXYZ(q+2,U.x,U.y,U.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,$=J.count;Q<$;Q++)dJ.fromBufferAttribute(J,Q),dJ.normalize(),J.setXYZ(Q,dJ.x,dJ.y,dJ.z)}toNonIndexed(){function J(H,X){let{array:Y,itemSize:U,normalized:N}=H,q=new Y.constructor(X.length*U),G=0,R=0;for(let B=0,z=X.length;B<z;B++){if(H.isInterleavedBufferAttribute)G=X[B]*H.data.stride+H.offset;else G=X[B]*U;for(let F=0;F<U;F++)q[R++]=Y[G++]}return new P9(q,U,N)}if(this.index===null)return d0("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new w9,$=this.index.array,W=this.attributes;for(let H in W){let X=W[H],Y=J(X,$);Q.setAttribute(H,Y)}let Z=this.morphAttributes;for(let H in Z){let X=[],Y=Z[H];for(let U=0,N=Y.length;U<N;U++){let q=Y[U],G=J(q,$);X.push(G)}Q.morphAttributes[H]=X}Q.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;for(let H=0,X=K.length;H<X;H++){let Y=K[H];Q.addGroup(Y.start,Y.count,Y.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,J.name=this.name,Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let X=this.parameters;for(let Y in X)if(X[Y]!==void 0)J[Y]=X[Y];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let $=this.attributes;for(let X in $){let Y=$[X];J.data.attributes[X]=Y.toJSON(J.data)}let W={},Z=!1;for(let X in this.morphAttributes){let Y=this.morphAttributes[X],U=[];for(let N=0,q=Y.length;N<q;N++){let G=Y[N];U.push(G.toJSON(J.data))}if(U.length>0)W[X]=U,Z=!0}if(Z)J.data.morphAttributes=W,J.data.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;if(K.length>0)J.data.groups=JSON.parse(JSON.stringify(K));let H=this.boundingSphere;if(H!==null)J.data.boundingSphere=H.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let $=J.index;if($!==null)this.setIndex($.clone());let W=J.attributes;for(let Y in W){let U=W[Y];this.setAttribute(Y,U.clone(Q))}let Z=J.morphAttributes;for(let Y in Z){let U=[],N=Z[Y];for(let q=0,G=N.length;q<G;q++)U.push(N[q].clone(Q));this.morphAttributes[Y]=U}this.morphTargetsRelative=J.morphTargetsRelative;let K=J.groups;for(let Y=0,U=K.length;Y<U;Y++){let N=K[Y];this.addGroup(N.start,N.count,N.materialIndex)}let H=J.boundingBox;if(H!==null)this.boundingBox=H.clone();let X=J.boundingSphere;if(X!==null)this.boundingSphere=X.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this._transformed=J._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var jQ=new x,OH=new x,VH=new n0;class c9{constructor(J=new x(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,$,W){return this.normal.set(J,Q,$),this.constant=W,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,$){let W=jQ.subVectors($,Q).cross(OH.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(W,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q,$=!0){let W=J.delta(jQ),Z=this.normal.dot(W);if(Z===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let K=-(J.start.dot(this.normal)+this.constant)/Z;if($===!0&&(K<0||K>1))return null;return Q.copy(J.start).addScaledVector(W,K)}intersectsLine(J){let Q=this.distanceToPoint(J.start),$=this.distanceToPoint(J.end);return Q<0&&$>0||$<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let $=Q||VH.getNormalMatrix(J),W=this.coplanarPoint(jQ).applyMatrix4(J),Z=this.normal.applyMatrix3($).normalize();return this.constant=-W.dot(Z),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(J){return this.normal.fromArray(J.normal),this.constant=J.constant,this}}var LH=0;class f8 extends Y8{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:LH++}),this.uuid=b7(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new t0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let $=J[Q];if($===void 0){d0(`Material: parameter '${Q}' has value of undefined.`);continue}let W=this[Q];if(W===void 0){d0(`Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(W&&W.isColor)W.set($);else if(W&&W.isVector2&&($&&$.isVector2)||W&&W.isEuler&&($&&$.isEuler)||W&&W.isVector3&&($&&$.isVector3))W.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let $={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if($.uuid=this.uuid,$.type=this.type,$.blending=this.blending,$.side=this.side,$.shadowSide=this.shadowSide,$.vertexColors=this.vertexColors,$.opacity=this.opacity,$.transparent=this.transparent,$.blendSrc=this.blendSrc,$.blendDst=this.blendDst,$.blendEquation=this.blendEquation,$.blendSrcAlpha=this.blendSrcAlpha,$.blendDstAlpha=this.blendDstAlpha,$.blendEquationAlpha=this.blendEquationAlpha,$.blendColor=this.blendColor.getHex(),$.blendAlpha=this.blendAlpha,$.depthFunc=this.depthFunc,$.depthTest=this.depthTest,$.depthWrite=this.depthWrite,$.colorWrite=this.colorWrite,$.clipIntersection=this.clipIntersection,$.clipShadows=this.clipShadows,$.stencilWriteMask=this.stencilWriteMask,$.stencilFunc=this.stencilFunc,$.stencilRef=this.stencilRef,$.stencilFuncMask=this.stencilFuncMask,$.stencilFail=this.stencilFail,$.stencilZFail=this.stencilZFail,$.stencilZPass=this.stencilZPass,$.stencilWrite=this.stencilWrite,$.polygonOffset=this.polygonOffset,$.polygonOffsetFactor=this.polygonOffsetFactor,$.polygonOffsetUnits=this.polygonOffsetUnits,$.dithering=this.dithering,$.alphaTest=this.alphaTest,$.alphaHash=this.alphaHash,$.alphaToCoverage=this.alphaToCoverage,$.premultipliedAlpha=this.premultipliedAlpha,$.forceSinglePass=this.forceSinglePass,$.allowOverride=this.allowOverride,$.visible=this.visible,$.toneMapped=this.toneMapped,$.name=this.name,this.color&&this.color.isColor)$.color=this.color.getHex();if(this.roughness!==void 0)$.roughness=this.roughness;if(this.metalness!==void 0)$.metalness=this.metalness;if(this.sheen!==void 0)$.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)$.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)$.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)$.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)$.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)$.specular=this.specular.getHex();if(this.specularIntensity!==void 0)$.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)$.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)$.shininess=this.shininess;if(this.clearcoat!==void 0)$.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)$.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)$.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)$.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)$.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)$.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)$.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)$.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)$.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)$.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)$.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)$.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)$.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)$.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)$.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)$.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)$.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)$.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)$.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)$.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)$.lightMap=this.lightMap.toJSON(J).uuid,$.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)$.aoMap=this.aoMap.toJSON(J).uuid,$.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)$.bumpMap=this.bumpMap.toJSON(J).uuid,$.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)$.normalMap=this.normalMap.toJSON(J).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)$.displacementMap=this.displacementMap.toJSON(J).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)$.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)$.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)$.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)$.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)$.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)$.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if($.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)$.combine=this.combine}if(this.envMapRotation!==void 0)$.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)$.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)$.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)$.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)$.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)$.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)$.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)$.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)$.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0)$.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)$.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)$.size=this.size;if(this.sizeAttenuation!==void 0)$.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)$.clippingPlanes=this.clippingPlanes.map((Z)=>Z.toJSON());if(this.rotation!==void 0)$.rotation=this.rotation;if(this.depthPacking!==void 0)$.depthPacking=this.depthPacking;if(this.linewidth!==void 0)$.linewidth=this.linewidth;if(this.linecap!==void 0)$.linecap=this.linecap;if(this.linejoin!==void 0)$.linejoin=this.linejoin;if(this.dashSize!==void 0)$.dashSize=this.dashSize;if(this.gapSize!==void 0)$.gapSize=this.gapSize;if(this.scale!==void 0)$.scale=this.scale;if(this.wireframe!==void 0)$.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)$.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)$.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)$.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)$.flatShading=this.flatShading;if(this.fog!==void 0)$.fog=this.fog;if(Object.keys(this.userData).length>0)$.userData=this.userData;function W(Z){let K=[];for(let H in Z){let X=Z[H];delete X.metadata,K.push(X)}return K}if(Q){let Z=W(J.textures),K=W(J.images);if(Z.length>0)$.textures=Z;if(K.length>0)$.images=K}return $}fromJSON(J,Q){if(J.uuid!==void 0)this.uuid=J.uuid;if(J.name!==void 0)this.name=J.name;if(J.color!==void 0&&this.color!==void 0)this.color.setHex(J.color);if(J.roughness!==void 0)this.roughness=J.roughness;if(J.metalness!==void 0)this.metalness=J.metalness;if(J.sheen!==void 0)this.sheen=J.sheen;if(J.sheenColor!==void 0)this.sheenColor=new t0().setHex(J.sheenColor);if(J.sheenRoughness!==void 0)this.sheenRoughness=J.sheenRoughness;if(J.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(J.emissive);if(J.specular!==void 0&&this.specular!==void 0)this.specular.setHex(J.specular);if(J.specularIntensity!==void 0)this.specularIntensity=J.specularIntensity;if(J.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(J.specularColor);if(J.shininess!==void 0)this.shininess=J.shininess;if(J.clearcoat!==void 0)this.clearcoat=J.clearcoat;if(J.clearcoatRoughness!==void 0)this.clearcoatRoughness=J.clearcoatRoughness;if(J.dispersion!==void 0)this.dispersion=J.dispersion;if(J.retroreflectivity!==void 0)this.retroreflectivity=J.retroreflectivity;if(J.iridescence!==void 0)this.iridescence=J.iridescence;if(J.iridescenceIOR!==void 0)this.iridescenceIOR=J.iridescenceIOR;if(J.iridescenceThicknessRange!==void 0)this.iridescenceThicknessRange=J.iridescenceThicknessRange;if(J.transmission!==void 0)this.transmission=J.transmission;if(J.thickness!==void 0)this.thickness=J.thickness;if(J.attenuationDistance!==void 0)this.attenuationDistance=J.attenuationDistance;if(J.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(J.attenuationColor);if(J.anisotropy!==void 0)this.anisotropy=J.anisotropy;if(J.anisotropyRotation!==void 0)this.anisotropyRotation=J.anisotropyRotation;if(J.fog!==void 0)this.fog=J.fog;if(J.flatShading!==void 0)this.flatShading=J.flatShading;if(J.blending!==void 0)this.blending=J.blending;if(J.combine!==void 0)this.combine=J.combine;if(J.side!==void 0)this.side=J.side;if(J.shadowSide!==void 0)this.shadowSide=J.shadowSide;if(J.opacity!==void 0)this.opacity=J.opacity;if(J.transparent!==void 0)this.transparent=J.transparent;if(J.alphaTest!==void 0)this.alphaTest=J.alphaTest;if(J.alphaHash!==void 0)this.alphaHash=J.alphaHash;if(J.depthFunc!==void 0)this.depthFunc=J.depthFunc;if(J.depthTest!==void 0)this.depthTest=J.depthTest;if(J.depthWrite!==void 0)this.depthWrite=J.depthWrite;if(J.colorWrite!==void 0)this.colorWrite=J.colorWrite;if(J.clippingPlanes!==void 0)this.clippingPlanes=J.clippingPlanes.map(($)=>new c9().fromJSON($));if(J.clipIntersection!==void 0)this.clipIntersection=J.clipIntersection;if(J.clipShadows!==void 0)this.clipShadows=J.clipShadows;if(J.depthPacking!==void 0)this.depthPacking=J.depthPacking;if(J.blendSrc!==void 0)this.blendSrc=J.blendSrc;if(J.blendDst!==void 0)this.blendDst=J.blendDst;if(J.blendEquation!==void 0)this.blendEquation=J.blendEquation;if(J.blendSrcAlpha!==void 0)this.blendSrcAlpha=J.blendSrcAlpha;if(J.blendDstAlpha!==void 0)this.blendDstAlpha=J.blendDstAlpha;if(J.blendEquationAlpha!==void 0)this.blendEquationAlpha=J.blendEquationAlpha;if(J.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(J.blendColor);if(J.blendAlpha!==void 0)this.blendAlpha=J.blendAlpha;if(J.stencilWriteMask!==void 0)this.stencilWriteMask=J.stencilWriteMask;if(J.stencilFunc!==void 0)this.stencilFunc=J.stencilFunc;if(J.stencilRef!==void 0)this.stencilRef=J.stencilRef;if(J.stencilFuncMask!==void 0)this.stencilFuncMask=J.stencilFuncMask;if(J.stencilFail!==void 0)this.stencilFail=J.stencilFail;if(J.stencilZFail!==void 0)this.stencilZFail=J.stencilZFail;if(J.stencilZPass!==void 0)this.stencilZPass=J.stencilZPass;if(J.stencilWrite!==void 0)this.stencilWrite=J.stencilWrite;if(J.wireframe!==void 0)this.wireframe=J.wireframe;if(J.wireframeLinewidth!==void 0)this.wireframeLinewidth=J.wireframeLinewidth;if(J.wireframeLinecap!==void 0)this.wireframeLinecap=J.wireframeLinecap;if(J.wireframeLinejoin!==void 0)this.wireframeLinejoin=J.wireframeLinejoin;if(J.rotation!==void 0)this.rotation=J.rotation;if(J.linewidth!==void 0)this.linewidth=J.linewidth;if(J.linecap!==void 0)this.linecap=J.linecap;if(J.linejoin!==void 0)this.linejoin=J.linejoin;if(J.dashSize!==void 0)this.dashSize=J.dashSize;if(J.gapSize!==void 0)this.gapSize=J.gapSize;if(J.scale!==void 0)this.scale=J.scale;if(J.polygonOffset!==void 0)this.polygonOffset=J.polygonOffset;if(J.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=J.polygonOffsetFactor;if(J.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=J.polygonOffsetUnits;if(J.dithering!==void 0)this.dithering=J.dithering;if(J.alphaToCoverage!==void 0)this.alphaToCoverage=J.alphaToCoverage;if(J.premultipliedAlpha!==void 0)this.premultipliedAlpha=J.premultipliedAlpha;if(J.forceSinglePass!==void 0)this.forceSinglePass=J.forceSinglePass;if(J.allowOverride!==void 0)this.allowOverride=J.allowOverride;if(J.visible!==void 0)this.visible=J.visible;if(J.toneMapped!==void 0)this.toneMapped=J.toneMapped;if(J.userData!==void 0)this.userData=J.userData;if(J.vertexColors!==void 0)if(typeof J.vertexColors==="number")this.vertexColors=J.vertexColors>0;else this.vertexColors=J.vertexColors;if(J.size!==void 0)this.size=J.size;if(J.sizeAttenuation!==void 0)this.sizeAttenuation=J.sizeAttenuation;if(J.map!==void 0)this.map=Q[J.map]||null;if(J.matcap!==void 0)this.matcap=Q[J.matcap]||null;if(J.alphaMap!==void 0)this.alphaMap=Q[J.alphaMap]||null;if(J.bumpMap!==void 0)this.bumpMap=Q[J.bumpMap]||null;if(J.bumpScale!==void 0)this.bumpScale=J.bumpScale;if(J.normalMap!==void 0)this.normalMap=Q[J.normalMap]||null;if(J.normalMapType!==void 0)this.normalMapType=J.normalMapType;if(J.normalScale!==void 0){let $=J.normalScale;if(Array.isArray($)===!1)$=[$,$];this.normalScale=new JJ().fromArray($)}if(J.displacementMap!==void 0)this.displacementMap=Q[J.displacementMap]||null;if(J.displacementScale!==void 0)this.displacementScale=J.displacementScale;if(J.displacementBias!==void 0)this.displacementBias=J.displacementBias;if(J.roughnessMap!==void 0)this.roughnessMap=Q[J.roughnessMap]||null;if(J.metalnessMap!==void 0)this.metalnessMap=Q[J.metalnessMap]||null;if(J.emissiveMap!==void 0)this.emissiveMap=Q[J.emissiveMap]||null;if(J.emissiveIntensity!==void 0)this.emissiveIntensity=J.emissiveIntensity;if(J.specularMap!==void 0)this.specularMap=Q[J.specularMap]||null;if(J.specularIntensityMap!==void 0)this.specularIntensityMap=Q[J.specularIntensityMap]||null;if(J.specularColorMap!==void 0)this.specularColorMap=Q[J.specularColorMap]||null;if(J.envMap!==void 0)this.envMap=Q[J.envMap]||null;if(J.envMapRotation!==void 0)this.envMapRotation.fromArray(J.envMapRotation);if(J.envMapIntensity!==void 0)this.envMapIntensity=J.envMapIntensity;if(J.reflectivity!==void 0)this.reflectivity=J.reflectivity;if(J.refractionRatio!==void 0)this.refractionRatio=J.refractionRatio;if(J.lightMap!==void 0)this.lightMap=Q[J.lightMap]||null;if(J.lightMapIntensity!==void 0)this.lightMapIntensity=J.lightMapIntensity;if(J.aoMap!==void 0)this.aoMap=Q[J.aoMap]||null;if(J.aoMapIntensity!==void 0)this.aoMapIntensity=J.aoMapIntensity;if(J.gradientMap!==void 0)this.gradientMap=Q[J.gradientMap]||null;if(J.clearcoatMap!==void 0)this.clearcoatMap=Q[J.clearcoatMap]||null;if(J.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=Q[J.clearcoatRoughnessMap]||null;if(J.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=Q[J.clearcoatNormalMap]||null;if(J.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new JJ().fromArray(J.clearcoatNormalScale);if(J.iridescenceMap!==void 0)this.iridescenceMap=Q[J.iridescenceMap]||null;if(J.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=Q[J.iridescenceThicknessMap]||null;if(J.transmissionMap!==void 0)this.transmissionMap=Q[J.transmissionMap]||null;if(J.thicknessMap!==void 0)this.thicknessMap=Q[J.thicknessMap]||null;if(J.anisotropyMap!==void 0)this.anisotropyMap=Q[J.anisotropyMap]||null;if(J.sheenColorMap!==void 0)this.sheenColorMap=Q[J.sheenColorMap]||null;if(J.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=Q[J.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,$=null;if(Q!==null){let W=Q.length;$=Array(W);for(let Z=0;Z!==W;++Z)$[Z]=Q[Z].clone()}return this.clippingPlanes=$,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.allowOverride=J.allowOverride,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}var K8=new x,vQ=new x,Y6=new x,U6=new x;class d6{constructor(J=new x,Q=new x(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,K8)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let $=Q.dot(this.direction);if($<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=K8.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return K8.copy(this.origin).addScaledVector(this.direction,Q),K8.distanceToSquared(J)}distanceSqToSegment(J,Q,$,W){vQ.copy(J).add(Q).multiplyScalar(0.5),Y6.copy(Q).sub(J).normalize(),U6.copy(this.origin).sub(vQ);let Z=J.distanceTo(Q)*0.5,K=-this.direction.dot(Y6),H=U6.dot(this.direction),X=-U6.dot(Y6),Y=U6.lengthSq(),U=Math.abs(1-K*K),N,q,G,R;if(U>0)if(N=K*X-H,q=K*H-X,R=Z*U,N>=0)if(q>=-R)if(q<=R){let B=1/U;N*=B,q*=B,G=N*(N+K*q+2*H)+q*(K*N+q+2*X)+Y}else q=Z,N=Math.max(0,-(K*q+H)),G=-N*N+q*(q+2*X)+Y;else q=-Z,N=Math.max(0,-(K*q+H)),G=-N*N+q*(q+2*X)+Y;else if(q<=-R)N=Math.max(0,-(-K*Z+H)),q=N>0?-Z:Math.min(Math.max(-Z,-X),Z),G=-N*N+q*(q+2*X)+Y;else if(q<=R)N=0,q=Math.min(Math.max(-Z,-X),Z),G=q*(q+2*X)+Y;else N=Math.max(0,-(K*Z+H)),q=N>0?Z:Math.min(Math.max(-Z,-X),Z),G=-N*N+q*(q+2*X)+Y;else q=K>0?-Z:Z,N=Math.max(0,-(K*q+H)),G=-N*N+q*(q+2*X)+Y;if($)$.copy(this.origin).addScaledVector(this.direction,N);if(W)W.copy(vQ).addScaledVector(Y6,q);return G}intersectSphere(J,Q){if(J.radius<0)return null;K8.subVectors(J.center,this.origin);let $=K8.dot(this.direction),W=K8.dot(K8)-$*$,Z=J.radius*J.radius;if(W>Z)return null;let K=Math.sqrt(Z-W),H=$-K,X=$+K;if(X<0)return null;if(H<0)return this.at(X,Q);return this.at(H,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let $=-(this.origin.dot(J.normal)+J.constant)/Q;return $>=0?$:null}intersectPlane(J,Q){let $=this.distanceToPlane(J);if($===null)return null;return this.at($,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let $,W,Z,K,H,X,Y=1/this.direction.x,U=1/this.direction.y,N=1/this.direction.z,q=this.origin;if(Y>=0)$=(J.min.x-q.x)*Y,W=(J.max.x-q.x)*Y;else $=(J.max.x-q.x)*Y,W=(J.min.x-q.x)*Y;if(U>=0)Z=(J.min.y-q.y)*U,K=(J.max.y-q.y)*U;else Z=(J.max.y-q.y)*U,K=(J.min.y-q.y)*U;if($>K||Z>W)return null;if(Z>$||isNaN($))$=Z;if(K<W||isNaN(W))W=K;if(N>=0)H=(J.min.z-q.z)*N,X=(J.max.z-q.z)*N;else H=(J.max.z-q.z)*N,X=(J.min.z-q.z)*N;if($>X||H>W)return null;if(H>$||$!==$)$=H;if(X<W||W!==W)W=X;if(W<0)return null;return this.at($>=0?$:W,Q)}intersectsBox(J){return this.intersectBox(J,K8)!==null}intersectTriangle(J,Q,$,W,Z){let K=this.origin,H=this.direction,X=H.x,Y=H.y,U=H.z,N=J.x-K.x,q=J.y-K.y,G=J.z-K.z,R=Q.x-K.x,B=Q.y-K.y,z=Q.z-K.z,F=$.x-K.x,E=$.y-K.y,C=$.z-K.z,j=Math.abs(X),M=Math.abs(Y),k=Math.abs(U),_,P,V,I,c,h,b,J0,v,n,Q0,u;if(j>=M&&j>=k)if(V=X,h=N,v=R,u=F,X>=0)_=Y,P=U,I=q,c=G,b=B,J0=z,n=E,Q0=C;else _=U,P=Y,I=G,c=q,b=z,J0=B,n=C,Q0=E;else if(M>=k)if(V=Y,h=q,v=B,u=E,Y>=0)_=U,P=X,I=G,c=N,b=z,J0=R,n=C,Q0=F;else _=X,P=U,I=N,c=G,b=R,J0=z,n=F,Q0=C;else if(V=U,h=G,v=z,u=C,U>=0)_=X,P=Y,I=N,c=q,b=R,J0=B,n=F,Q0=E;else _=Y,P=X,I=q,c=N,b=B,J0=R,n=E,Q0=F;if(V===0)return null;let H0=_/V,i=P/V,$0=1/V,Z0=I-H0*h,g0=c-i*h,f0=b-H0*v,RJ=J0-i*v,o0=n-H0*u,a=Q0-i*u,X0=o0*RJ-a*f0,G0=Z0*a-g0*o0,h0=f0*g0-RJ*Z0;if(W){if(X0<0||G0<0||h0<0)return null}else if((X0<0||G0<0||h0<0)&&(X0>0||G0>0||h0>0))return null;let p0=X0+G0+h0;if(p0===0)return null;let y0=$0*(X0*h+G0*v+h0*u);if(p0>0?y0<0:y0>0)return null;return this.at(y0/p0,Z)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class V9 extends f8{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new t0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new h9,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var gW=new LJ,z8=new d6,G6=new y8,pW=new x,N6=new x,q6=new x,E6=new x,yQ=new x,F6=new x,mW=new x,D6=new x;class w0 extends uJ{constructor(J=new w9,Q=new V9){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let W=Q[$[0]];if(W!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,K=W.length;Z<K;Z++){let H=W[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[H]=Z}}}}getVertexPosition(J,Q){let $=this.geometry,W=$.attributes.position,Z=$.morphAttributes.position,K=$.morphTargetsRelative;Q.fromBufferAttribute(W,J);let H=this.morphTargetInfluences;if(Z&&H){F6.set(0,0,0);for(let X=0,Y=Z.length;X<Y;X++){let U=H[X],N=Z[X];if(U===0)continue;if(yQ.fromBufferAttribute(N,J),K)F6.addScaledVector(yQ,U);else F6.addScaledVector(yQ.sub(Q),U)}Q.add(F6)}return Q}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,W=this.material,Z=this.matrixWorld;if(W===void 0)return;if($.boundingSphere===null)$.computeBoundingSphere();if(G6.copy($.boundingSphere),G6.applyMatrix4(Z),z8.copy(J.ray).recast(J.near),G6.containsPoint(z8.origin)===!1){if(z8.intersectSphere(G6,pW)===null)return;if(z8.origin.distanceToSquared(pW)>(J.far-J.near)**2)return}if(gW.copy(Z).invert(),z8.copy(J.ray).applyMatrix4(gW),$.boundingBox!==null){if(z8.intersectsBox($.boundingBox)===!1)return}this._computeIntersections(J,Q,z8)}_computeIntersections(J,Q,$){let W,Z=this.geometry,K=this.material,H=Z.index,X=Z.attributes.position,Y=Z.attributes.uv,U=Z.attributes.uv1,N=Z.attributes.normal,q=Z.groups,G=Z.drawRange;if(H!==null)if(Array.isArray(K))for(let R=0,B=q.length;R<B;R++){let z=q[R],F=K[z.materialIndex],E=Math.max(z.start,G.start),C=Math.min(H.count,Math.min(z.start+z.count,G.start+G.count));for(let j=E,M=C;j<M;j+=3){let k=H.getX(j),_=H.getX(j+1),P=H.getX(j+2);if(W=R6(this,F,J,$,Y,U,N,k,_,P),W)W.faceIndex=Math.floor(j/3),W.face.materialIndex=z.materialIndex,Q.push(W)}}else{let R=Math.max(0,G.start),B=Math.min(H.count,G.start+G.count);for(let z=R,F=B;z<F;z+=3){let E=H.getX(z),C=H.getX(z+1),j=H.getX(z+2);if(W=R6(this,K,J,$,Y,U,N,E,C,j),W)W.faceIndex=Math.floor(z/3),Q.push(W)}}else if(X!==void 0)if(Array.isArray(K))for(let R=0,B=q.length;R<B;R++){let z=q[R],F=K[z.materialIndex],E=Math.max(z.start,G.start),C=Math.min(X.count,Math.min(z.start+z.count,G.start+G.count));for(let j=E,M=C;j<M;j+=3){let k=j,_=j+1,P=j+2;if(W=R6(this,F,J,$,Y,U,N,k,_,P),W)W.faceIndex=Math.floor(j/3),W.face.materialIndex=z.materialIndex,Q.push(W)}}else{let R=Math.max(0,G.start),B=Math.min(X.count,G.start+G.count);for(let z=R,F=B;z<F;z+=3){let E=z,C=z+1,j=z+2;if(W=R6(this,K,J,$,Y,U,N,E,C,j),W)W.faceIndex=Math.floor(z/3),Q.push(W)}}}}function MH(J,Q,$,W,Z,K,H,X){let Y;if(Q.side===1)Y=W.intersectTriangle(H,K,Z,!0,X);else Y=W.intersectTriangle(Z,K,H,Q.side===0,X);if(Y===null)return null;D6.copy(X),D6.applyMatrix4(J.matrixWorld);let U=$.ray.origin.distanceTo(D6);if(U<$.near||U>$.far)return null;return{distance:U,point:D6.clone(),object:J}}function R6(J,Q,$,W,Z,K,H,X,Y,U){J.getVertexPosition(X,N6),J.getVertexPosition(Y,q6),J.getVertexPosition(U,E6);let N=MH(J,Q,$,W,N6,q6,E6,mW);if(N){let q=new x;if(_9.getBarycoord(mW,N6,q6,E6,q),Z)N.uv=_9.getInterpolatedAttribute(Z,X,Y,U,q,new JJ);if(K)N.uv1=_9.getInterpolatedAttribute(K,X,Y,U,q,new JJ);if(H){if(N.normal=_9.getInterpolatedAttribute(H,X,Y,U,q,new x),N.normal.dot(W.direction)>0)N.normal.multiplyScalar(-1)}let G={a:X,b:Y,c:U,normal:new x,materialIndex:0};_9.getNormal(N6,q6,E6,G.normal),N.face=G,N.barycoord=q}return N}class l6 extends lJ{constructor(J=null,Q=1,$=1,W,Z,K,H,X,Y=1003,U=1003,N,q){super(null,K,H,X,Y,U,W,Z,N,q);this.isDataTexture=!0,this.image={data:J,width:Q,height:$},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class k6 extends P9{constructor(J,Q,$,W=1){super(J,Q,$);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=W}copy(J){return super.copy(J),this.meshPerAttribute=J.meshPerAttribute,this}toJSON(){let J=super.toJSON();return J.meshPerAttribute=this.meshPerAttribute,J.isInstancedBufferAttribute=!0,J}}var $7=new LJ,dW=new LJ,O6=[],lW=new U8,BH=new LJ,w7=new w0,T7=new y8;class O8 extends w0{constructor(J,Q,$){super(J,Q);this.isInstancedMesh=!0,this.instanceMatrix=new k6(new Float32Array($*16),16),this.instanceColor=null,this.morphTexture=null,this.count=$,this.boundingBox=null,this.boundingSphere=null;for(let W=0;W<$;W++)this.setMatrixAt(W,BH)}computeBoundingBox(){let J=this.geometry,Q=this.count;if(this.boundingBox===null)this.boundingBox=new U8;if(J.boundingBox===null)J.computeBoundingBox();this.boundingBox.makeEmpty();for(let $=0;$<Q;$++)this.getMatrixAt($,$7),lW.copy(J.boundingBox).applyMatrix4($7),this.boundingBox.union(lW)}computeBoundingSphere(){let J=this.geometry,Q=this.count;if(this.boundingSphere===null)this.boundingSphere=new y8;if(J.boundingSphere===null)J.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let $=0;$<Q;$++)this.getMatrixAt($,$7),T7.copy(J.boundingSphere).applyMatrix4($7),this.boundingSphere.union(T7)}copy(J,Q){if(super.copy(J,Q),this.instanceMatrix.copy(J.instanceMatrix),J.morphTexture!==null)this.morphTexture=J.morphTexture.clone();if(J.instanceColor!==null)this.instanceColor=J.instanceColor.clone();if(this.count=J.count,J.boundingBox!==null)this.boundingBox=J.boundingBox.clone();if(J.boundingSphere!==null)this.boundingSphere=J.boundingSphere.clone();return this}getColorAt(J,Q){if(this.instanceColor===null)return Q.setRGB(1,1,1);else return Q.fromArray(this.instanceColor.array,J*3)}getMatrixAt(J,Q){return Q.fromArray(this.instanceMatrix.array,J*16)}getMorphAt(J,Q){let $=Q.morphTargetInfluences,W=this.morphTexture.source.data.data,Z=$.length+1,K=J*Z+1;for(let H=0;H<$.length;H++)$[H]=W[K+H]}raycast(J,Q){let $=this.matrixWorld,W=this.count;if(w7.geometry=this.geometry,w7.material=this.material,w7.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(T7.copy(this.boundingSphere),T7.applyMatrix4($),J.ray.intersectsSphere(T7)===!1)return;for(let Z=0;Z<W;Z++){this.getMatrixAt(Z,$7),dW.multiplyMatrices($,$7),w7.matrixWorld=dW,w7.raycast(J,O6);for(let K=0,H=O6.length;K<H;K++){let X=O6[K];X.instanceId=Z,X.object=this,Q.push(X)}O6.length=0}}setColorAt(J,Q){if(this.instanceColor===null)this.instanceColor=new k6(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return Q.toArray(this.instanceColor.array,J*3),this}setMatrixAt(J,Q){return Q.toArray(this.instanceMatrix.array,J*16),this}setMorphAt(J,Q){let $=Q.morphTargetInfluences,W=$.length+1;if(this.morphTexture===null)this.morphTexture=new l6(new Float32Array(W*this.count),W,this.count,1028,1015);let Z=this.morphTexture.source.data.data,K=0;for(let Y=0;Y<$.length;Y++)K+=$[Y];let H=this.geometry.morphTargetsRelative?1:1-K,X=W*J;return Z[X]=H,Z.set($,X+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null}}var _8=new y8,IH=new JJ(0.5,0.5),V6=new x;class d7{constructor(J=new c9,Q=new c9,$=new c9,W=new c9,Z=new c9,K=new c9){this.planes=[J,Q,$,W,Z,K]}set(J,Q,$,W,Z,K){let H=this.planes;return H[0].copy(J),H[1].copy(Q),H[2].copy($),H[3].copy(W),H[4].copy(Z),H[5].copy(K),this}copy(J){let Q=this.planes;for(let $=0;$<6;$++)Q[$].copy(J.planes[$]);return this}setFromProjectionMatrix(J,Q=2000,$=!1){let W=this.planes,Z=J.elements,K=Z[0],H=Z[1],X=Z[2],Y=Z[3],U=Z[4],N=Z[5],q=Z[6],G=Z[7],R=Z[8],B=Z[9],z=Z[10],F=Z[11],E=Z[12],C=Z[13],j=Z[14],M=Z[15];if(W[0].setComponents(Y-K,G-U,F-R,M-E).normalize(),W[1].setComponents(Y+K,G+U,F+R,M+E).normalize(),W[2].setComponents(Y+H,G+N,F+B,M+C).normalize(),W[3].setComponents(Y-H,G-N,F-B,M-C).normalize(),$)W[4].setComponents(X,q,z,j).normalize(),W[5].setComponents(Y-X,G-q,F-z,M-j).normalize();else if(W[4].setComponents(Y-X,G-q,F-z,M-j).normalize(),Q===2000)W[5].setComponents(Y+X,G+q,F+z,M+j).normalize();else if(Q===2001)W[5].setComponents(X,q,z,j).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();_8.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();_8.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(_8)}intersectsSprite(J){_8.center.set(0,0,0);let Q=IH.distanceTo(J.center);return _8.radius=0.7071067811865476+Q,_8.applyMatrix4(J.matrixWorld),this.intersectsSphere(_8)}intersectsSphere(J){let Q=this.planes,$=J.center,W=-J.radius;for(let Z=0;Z<6;Z++)if(Q[Z].distanceToPoint($)<W)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let $=0;$<6;$++){let W=Q[$];if(V6.x=W.normal.x>0?J.max.x:J.min.x,V6.y=W.normal.y>0?J.max.y:J.min.y,V6.z=W.normal.z>0?J.max.z:J.min.z,W.distanceToPoint(V6)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class u6 extends lJ{constructor(J=[],Q=301,$,W,Z,K,H,X,Y,U){super(J,Q,$,W,Z,K,H,X,Y,U);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class c6 extends lJ{constructor(J,Q,$,W,Z,K,H,X,Y){super(J,Q,$,W,Z,K,H,X,Y);this.isCanvasTexture=!0,this.needsUpdate=!0}}class h8 extends lJ{constructor(J,Q,$=1014,W,Z,K,H=1003,X=1003,Y,U=1026,N=1){if(U!==1026&&U!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let q={width:J,height:Q,depth:N};super(q,W,Z,K,H,X,U,$,Y);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new x7(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);return Q.compareFunction=this.compareFunction,Q}}class p$ extends h8{constructor(J,Q=1014,$=301,W,Z,K=1003,H=1003,X,Y=1026){let U={width:J,height:J,depth:1},N=[U,U,U,U,U,U];super(J,J,Q,$,W,Z,K,H,X,Y);this.image=N,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(J){this.image=J}}class n6 extends lJ{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class a0 extends w9{constructor(J=1,Q=1,$=1,W=1,Z=1,K=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:$,widthSegments:W,heightSegments:Z,depthSegments:K};let H=this;W=Math.floor(W),Z=Math.floor(Z),K=Math.floor(K);let X=[],Y=[],U=[],N=[],q=0,G=0;R("z","y","x",-1,-1,$,Q,J,K,Z,0),R("z","y","x",1,-1,$,Q,-J,K,Z,1),R("x","z","y",1,1,J,$,Q,W,K,2),R("x","z","y",1,-1,J,$,-Q,W,K,3),R("x","y","z",1,-1,J,Q,$,W,Z,4),R("x","y","z",-1,-1,J,Q,-$,W,Z,5),this.setIndex(X),this.setAttribute("position",new nJ(Y,3)),this.setAttribute("normal",new nJ(U,3)),this.setAttribute("uv",new nJ(N,2));function R(B,z,F,E,C,j,M,k,_,P,V){let I=j/_,c=M/P,h=j/2,b=M/2,J0=k/2,v=_+1,n=P+1,Q0=0,u=0,H0=new x;for(let i=0;i<n;i++){let $0=i*c-b;for(let Z0=0;Z0<v;Z0++){let g0=Z0*I-h;H0[B]=g0*E,H0[z]=$0*C,H0[F]=J0,Y.push(H0.x,H0.y,H0.z),H0[B]=0,H0[z]=0,H0[F]=k>0?1:-1,U.push(H0.x,H0.y,H0.z),N.push(Z0/_),N.push(1-i/P),Q0+=1}}for(let i=0;i<P;i++)for(let $0=0;$0<_;$0++){let Z0=q+$0+v*i,g0=q+$0+v*(i+1),f0=q+($0+1)+v*(i+1),RJ=q+($0+1)+v*i;X.push(Z0,g0,RJ),X.push(g0,f0,RJ),u+=6}H.addGroup(G,u,V),G+=u,q+=Q0}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new a0(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}class p9 extends w9{constructor(J=1,Q=1,$=1,W=32,Z=1,K=!1,H=0,X=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:$,radialSegments:W,heightSegments:Z,openEnded:K,thetaStart:H,thetaLength:X};let Y=this;W=Math.floor(W),Z=Math.floor(Z);let U=[],N=[],q=[],G=[],R=0,B=[],z=$/2,F=0;if(E(),K===!1){if(J>0)C(!0);if(Q>0)C(!1)}this.setIndex(U),this.setAttribute("position",new nJ(N,3)),this.setAttribute("normal",new nJ(q,3)),this.setAttribute("uv",new nJ(G,2));function E(){let j=new x,M=new x,k=0,_=(Q-J)/$;for(let P=0;P<=Z;P++){let V=[],I=P/Z,c=I*(Q-J)+J;for(let h=0;h<=W;h++){let b=h/W,J0=b*X+H,v=Math.sin(J0),n=Math.cos(J0);M.x=c*v,M.y=-I*$+z,M.z=c*n,N.push(M.x,M.y,M.z),j.set(v,_,n).normalize(),q.push(j.x,j.y,j.z),G.push(b,1-I),V.push(R++)}B.push(V)}for(let P=0;P<W;P++)for(let V=0;V<Z;V++){let I=B[V][P],c=B[V+1][P],h=B[V+1][P+1],b=B[V][P+1];if(J>0||V!==0)U.push(I,c,b),k+=3;if(Q>0||V!==Z-1)U.push(c,h,b),k+=3}Y.addGroup(F,k,0),F+=k}function C(j){let M=R,k=new JJ,_=new x,P=0,V=j===!0?J:Q,I=j===!0?1:-1;for(let h=1;h<=W;h++)N.push(0,z*I,0),q.push(0,I,0),G.push(0.5,0.5),R++;let c=R;for(let h=0;h<=W;h++){let J0=h/W*X+H,v=Math.cos(J0),n=Math.sin(J0);_.x=V*n,_.y=z*I,_.z=V*v,N.push(_.x,_.y,_.z),q.push(0,I,0),k.x=v*0.5+0.5,k.y=n*0.5*I+0.5,G.push(k.x,k.y),R++}for(let h=0;h<W;h++){let b=M+h,J0=c+h;if(j===!0)U.push(J0,J0+1,b);else U.push(J0+1,J0,b);P+=3}Y.addGroup(F,P,j===!0?1:2),F+=P}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new p9(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class tJ extends w9{constructor(J=1,Q=1,$=1,W=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:$,heightSegments:W};let Z=J/2,K=Q/2,H=Math.floor($),X=Math.floor(W),Y=H+1,U=X+1,N=J/H,q=Q/X,G=[],R=[],B=[],z=[];for(let F=0;F<U;F++){let E=F*q-K;for(let C=0;C<Y;C++){let j=C*N-Z;R.push(j,-E,0),B.push(0,0,1),z.push(C/H),z.push(1-F/X)}}for(let F=0;F<X;F++)for(let E=0;E<H;E++){let C=E+Y*F,j=E+Y*(F+1),M=E+1+Y*(F+1),k=E+1+Y*F;G.push(C,j,k),G.push(j,M,k)}this.setIndex(G),this.setAttribute("position",new nJ(R,3)),this.setAttribute("normal",new nJ(B,3)),this.setAttribute("uv",new nJ(z,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new tJ(J.width,J.height,J.widthSegments,J.heightSegments)}}class R7 extends w9{constructor(J=1,Q=32,$=16,W=0,Z=Math.PI*2,K=0,H=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:$,phiStart:W,phiLength:Z,thetaStart:K,thetaLength:H},Q=Math.max(3,Math.floor(Q)),$=Math.max(2,Math.floor($));let X=Math.min(K+H,Math.PI),Y=0,U=[],N=new x,q=new x,G=[],R=[],B=[],z=[];for(let F=0;F<=$;F++){let E=[],C=F/$,j=K+C*H,M=J*Math.cos(j),k=Math.sqrt(J*J-M*M),_=0;if(F===0&&K===0)_=0.5/Q;else if(F===$&&X===Math.PI)_=-0.5/Q;for(let P=0;P<=Q;P++){let V=P/Q,I=W+V*Z;N.x=-k*Math.cos(I),N.y=M,N.z=k*Math.sin(I),R.push(N.x,N.y,N.z),q.copy(N).normalize(),B.push(q.x,q.y,q.z),z.push(V+_,1-C),E.push(Y++)}U.push(E)}for(let F=0;F<$;F++)for(let E=0;E<Q;E++){let C=U[F][E+1],j=U[F][E],M=U[F+1][E],k=U[F+1][E+1];if(F!==0||K>0)G.push(C,j,k);if(F!==$-1||X<Math.PI)G.push(j,M,k)}this.setIndex(G),this.setAttribute("position",new nJ(R,3)),this.setAttribute("normal",new nJ(B,3)),this.setAttribute("uv",new nJ(z,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new R7(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}function b8(J){let Q={};for(let $ in J){Q[$]={};for(let W in J[$]){let Z=J[$][W];if(uW(Z))if(Z.isRenderTargetTexture)d0("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[$][W]=null;else Q[$][W]=Z.clone();else if(Array.isArray(Z))if(uW(Z[0])){let K=[];for(let H=0,X=Z.length;H<X;H++)K[H]=Z[H].clone();Q[$][W]=K}else Q[$][W]=Z.slice();else Q[$][W]=Z}}return Q}function eJ(J){let Q={};for(let $=0;$<J.length;$++){let W=b8(J[$]);for(let Z in W)Q[Z]=W[Z]}return Q}function uW(J){return J&&(J.isColor||J.isMatrix3||J.isMatrix4||J.isVector2||J.isVector3||J.isVector4||J.isTexture||J.isQuaternion)}function kH(J){let Q=[];for(let $=0;$<J.length;$++)Q.push(J[$].clone());return Q}function m$(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return XJ.workingColorSpace}var eZ={clone:b8,merge:eJ},AH=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zH=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class T9 extends f8{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=AH,this.fragmentShader=zH,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=b8(J.uniforms),this.uniformsGroups=kH(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this.defaultAttributeValues=Object.assign({},J.defaultAttributeValues),this.index0AttributeName=J.index0AttributeName,this.uniformsNeedUpdate=J.uniformsNeedUpdate,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let W in this.uniforms){let K=this.uniforms[W].value;if(K&&K.isTexture)Q.uniforms[W]={type:"t",value:K.toJSON(J).uuid};else if(K&&K.isColor)Q.uniforms[W]={type:"c",value:K.getHex()};else if(K&&K.isVector2)Q.uniforms[W]={type:"v2",value:K.toArray()};else if(K&&K.isVector3)Q.uniforms[W]={type:"v3",value:K.toArray()};else if(K&&K.isVector4)Q.uniforms[W]={type:"v4",value:K.toArray()};else if(K&&K.isMatrix3)Q.uniforms[W]={type:"m3",value:K.toArray()};else if(K&&K.isMatrix4)Q.uniforms[W]={type:"m4",value:K.toArray()};else Q.uniforms[W]={value:K}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let $={};for(let W in this.extensions)if(this.extensions[W]===!0)$[W]=!0;if(Object.keys($).length>0)Q.extensions=$;return Q}fromJSON(J,Q){if(super.fromJSON(J,Q),J.uniforms!==void 0)for(let $ in J.uniforms){let W=J.uniforms[$];switch(this.uniforms[$]={},W.type){case"t":this.uniforms[$].value=Q[W.value]||null;break;case"c":this.uniforms[$].value=new t0().setHex(W.value);break;case"v2":this.uniforms[$].value=new JJ().fromArray(W.value);break;case"v3":this.uniforms[$].value=new x().fromArray(W.value);break;case"v4":this.uniforms[$].value=new TJ().fromArray(W.value);break;case"m3":this.uniforms[$].value=new n0().fromArray(W.value);break;case"m4":this.uniforms[$].value=new LJ().fromArray(W.value);break;default:this.uniforms[$].value=W.value}}if(J.defines!==void 0)this.defines=J.defines;if(J.vertexShader!==void 0)this.vertexShader=J.vertexShader;if(J.fragmentShader!==void 0)this.fragmentShader=J.fragmentShader;if(J.glslVersion!==void 0)this.glslVersion=J.glslVersion;if(J.extensions!==void 0)for(let $ in J.extensions)this.extensions[$]=J.extensions[$];if(J.lights!==void 0)this.lights=J.lights;if(J.clipping!==void 0)this.clipping=J.clipping;return this}}class d$ extends T9{constructor(J){super(J);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class QJ extends f8{constructor(J){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new t0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new t0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new JJ(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new h9,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.envMapIntensity=J.envMapIntensity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class l$ extends f8{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class u$ extends f8{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function W7(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function fQ(J){return J!==void 0&&J.inTangents!==void 0&&J.outTangents!==void 0}class x8{constructor(J,Q,$,W){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=W!==void 0?W:new Q.constructor($),this.sampleValues=Q,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,$=this._cachedIndex,W=Q[$],Z=Q[$-1];$:{J:{let K;Q:{W:if(!(J<W)){for(let H=$+2;;){if(W===void 0){if(J<Z)break W;return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===H)break;if(Z=W,W=Q[++$],J<W)break J}K=Q.length;break Q}if(!(J>=Z)){let H=Q[1];if(J<H)$=2,Z=H;for(let X=$-2;;){if(Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===X)break;if(W=Z,Z=Q[--$-1],J>=Z)break J}K=$,$=0;break Q}break $}while($<K){let H=$+K>>>1;if(J<Q[H])K=H;else $=H+1}if(W=Q[$],Z=Q[$-1],Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(W===void 0)return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,Z,W)}return this.interpolate_($,Z,J,W)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,W=this.valueSize,Z=J*W;for(let K=0;K!==W;++K)Q[K]=$[Z+K];return Q}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class c$ extends x8{constructor(J,Q,$,W){super(J,Q,$,W);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,$){let W=this.parameterPositions,Z=J-2,K=J+1,H=W[Z],X=W[K];if(H===void 0)switch(this.getSettings_().endingStart){case 2401:Z=J,H=2*Q-$;break;case 2402:Z=W.length-2,H=Q+W[Z]-W[Z+1];break;default:Z=J,H=$}if(X===void 0)switch(this.getSettings_().endingEnd){case 2401:K=J,X=2*$-Q;break;case 2402:K=1,X=$+W[1]-W[0];break;default:K=J-1,X=Q}let Y=($-Q)*0.5,U=this.valueSize;this._weightPrev=Y/(Q-H),this._weightNext=Y/(X-$),this._offsetPrev=Z*U,this._offsetNext=K*U}interpolate_(J,Q,$,W){let Z=this.resultBuffer,K=this.sampleValues,H=this.valueSize,X=J*H,Y=X-H,U=this._offsetPrev,N=this._offsetNext,q=this._weightPrev,G=this._weightNext,R=($-Q)/(W-Q),B=R*R,z=B*R,F=-q*z+2*q*B-q*R,E=(1+q)*z+(-1.5-2*q)*B+(-0.5+q)*R+1,C=(-1-G)*z+(1.5+G)*B+0.5*R,j=G*z-G*B;for(let M=0;M!==H;++M)Z[M]=F*K[U+M]+E*K[Y+M]+C*K[X+M]+j*K[N+M];return Z}}class n$ extends x8{constructor(J,Q,$,W){super(J,Q,$,W)}interpolate_(J,Q,$,W){let Z=this.resultBuffer,K=this.sampleValues,H=this.valueSize,X=J*H,Y=X-H,U=($-Q)/(W-Q),N=1-U;for(let q=0;q!==H;++q)Z[q]=K[Y+q]*N+K[X+q]*U;return Z}}class s$ extends x8{constructor(J,Q,$,W){super(J,Q,$,W)}interpolate_(J){return this.copySampleValue_(J-1)}}class i$ extends x8{interpolate_(J,Q,$,W){let Z=this.resultBuffer,K=this.sampleValues,H=this.valueSize,X=J*H,Y=X-H,U=this.inTangents,N=this.outTangents;if(!U||!N){let R=($-Q)/(W-Q),B=1-R;for(let z=0;z!==H;++z)Z[z]=K[Y+z]*B+K[X+z]*R;return Z}let q=H*2,G=J-1;for(let R=0;R!==H;++R){let B=K[Y+R],z=K[X+R],F=G*q+R*2,E=N[F],C=N[F+1],j=J*q+R*2,M=U[j],k=U[j+1],_=PH($,Q,E,M,W);Z[R]=JK(_,B,C,k,z)}return Z}}function JK(J,Q,$,W,Z){let K=1-J;return K*K*K*Q+3*K*K*J*$+3*K*J*J*W+J*J*J*Z}function _H(J,Q,$,W,Z){let K=1-J;return 3*K*K*($-Q)+6*K*J*(W-$)+3*J*J*(Z-W)}function PH(J,Q,$,W,Z){let K=(J-Q)/(Z-Q);for(let H=0;H<8;H++){let X=JK(K,Q,$,W,Z)-J;if(Math.abs(X)<0.0000000001)break;let Y=_H(K,Q,$,W,Z);if(Math.abs(Y)<0.0000000001)break;K=Math.max(0,Math.min(1,K-X/Y))}return K}class S9{constructor(J,Q,$,W){if(J===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=W7(Q,this.TimeBufferType),this.values=W7($,this.ValueBufferType),this.setInterpolation(W||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,$;if(Q.toJSON!==this.toJSON)$=Q.toJSON(J);else{$={name:J.name,times:W7(J.times,Array),values:W7(J.values,Array)};let W=J.getInterpolation();if(W!==J.DefaultInterpolation)$.interpolation=W;if(fQ(J.settings))$.settings={inTangents:W7(J.settings.inTangents,Array),outTangents:W7(J.settings.outTangents,Array)}}return $.type=J.ValueTypeName,$}InterpolantFactoryMethodDiscrete(J){return new s$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new n$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new c$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodBezier(J){let Q=new i$(this.times,this.values,this.getValueSize(),J);if(this.settings)Q.inTangents=this.settings.inTangents,Q.outTangents=this.settings.outTangents;return Q}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break;case 2303:Q=this.InterpolantFactoryMethodBezier;break}if(Q===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error($);return d0("KeyframeTrack:",$),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let $=0,W=Q.length;$!==W;++$)Q[$]+=J}return this}scale(J){if(J!==1){let Q=this.times;for(let $=0,W=Q.length;$!==W;++$)Q[$]*=J;if(fQ(this.settings))cW(this.settings.inTangents,J),cW(this.settings.outTangents,J)}return this}trim(J,Q){let $=this.times,W=$.length,Z=0,K=W-1;while(Z!==W&&$[Z]<J)++Z;while(K!==-1&&$[K]>Q)--K;if(++K,Z!==0||K!==W){if(Z>=K)K=Math.max(K,1),Z=K-1;let H=this.getValueSize();this.times=$.slice(Z,K),this.values=this.values.slice(Z*H,K*H)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)m0("KeyframeTrack: Invalid value size in track.",this),J=!1;let $=this.times,W=this.values,Z=$.length;if(Z===0)m0("KeyframeTrack: Track is empty.",this),J=!1;let K=null;for(let H=0;H!==Z;H++){let X=$[H];if(typeof X==="number"&&isNaN(X)){m0("KeyframeTrack: Time is not a valid number.",this,H,X),J=!1;break}if(K!==null&&K>X){m0("KeyframeTrack: Out of order keys.",this,H,X,K),J=!1;break}K=X}if(W!==void 0){if($H(W))for(let H=0,X=W.length;H!==X;++H){let Y=W[H];if(isNaN(Y)){m0("KeyframeTrack: Value is not a valid number.",this,H,Y),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),$=this.getValueSize(),W=this.getInterpolation()===2302,Z=J.length-1,K=1;for(let H=1;H<Z;++H){let X=!1,Y=J[H],U=J[H+1];if(Y!==U&&(H!==1||Y!==J[0]))if(!W){let N=H*$,q=N-$,G=N+$;for(let R=0;R!==$;++R){let B=Q[N+R];if(B!==Q[q+R]||B!==Q[G+R]){X=!0;break}}}else X=!0;if(X){if(H!==K){J[K]=J[H];let N=H*$,q=K*$;for(let G=0;G!==$;++G)Q[q+G]=Q[N+G]}++K}}if(Z>0){J[K]=J[Z];for(let H=Z*$,X=K*$,Y=0;Y!==$;++Y)Q[X+Y]=Q[H+Y];++K}if(K!==J.length)this.times=J.slice(0,K),this.values=Q.slice(0,K*$);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),W=new this.constructor(this.name,J,Q);if(W.createInterpolant=this.createInterpolant,fQ(this.settings))W.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return W}}function cW(J,Q){for(let $=0,W=J.length;$!==W;$+=2)J[$]*=Q}S9.prototype.ValueTypeName="";S9.prototype.TimeBufferType=Float32Array;S9.prototype.ValueBufferType=Float32Array;S9.prototype.DefaultInterpolation=2301;class g8 extends S9{constructor(J,Q,$){super(J,Q,$)}}g8.prototype.ValueTypeName="bool";g8.prototype.ValueBufferType=Array;g8.prototype.DefaultInterpolation=2300;g8.prototype.InterpolantFactoryMethodLinear=void 0;g8.prototype.InterpolantFactoryMethodSmooth=void 0;class o$ extends S9{constructor(J,Q,$,W){super(J,Q,$,W)}}o$.prototype.ValueTypeName="color";class a$ extends S9{constructor(J,Q,$,W){super(J,Q,$,W)}}a$.prototype.ValueTypeName="number";class r$ extends x8{constructor(J,Q,$,W){super(J,Q,$,W)}interpolate_(J,Q,$,W){let Z=this.resultBuffer,K=this.sampleValues,H=this.valueSize,X=($-Q)/(W-Q),Y=J*H;for(let U=Y+H;Y!==U;Y+=4)g9.slerpFlat(Z,0,K,Y-H,K,Y,X);return Z}}class s6 extends S9{constructor(J,Q,$,W){super(J,Q,$,W)}InterpolantFactoryMethodLinear(J){return new r$(this.times,this.values,this.getValueSize(),J)}}s6.prototype.ValueTypeName="quaternion";s6.prototype.InterpolantFactoryMethodSmooth=void 0;class p8 extends S9{constructor(J,Q,$){super(J,Q,$)}}p8.prototype.ValueTypeName="string";p8.prototype.ValueBufferType=Array;p8.prototype.DefaultInterpolation=2300;p8.prototype.InterpolantFactoryMethodLinear=void 0;p8.prototype.InterpolantFactoryMethodSmooth=void 0;class t$ extends S9{constructor(J,Q,$,W){super(J,Q,$,W)}}t$.prototype.ValueTypeName="vector";var B6={enabled:!1,files:{},add:function(J,Q){if(this.enabled===!1)return;if(nW(J))return;this.files[J]=Q},get:function(J){if(this.enabled===!1)return;if(nW(J))return;return this.files[J]},remove:function(J){delete this.files[J]},clear:function(){this.files={}}};function nW(J){try{let Q=J.slice(J.indexOf(":")+1);return new URL(Q).protocol==="blob:"}catch(Q){return!1}}class e${constructor(J,Q,$){let W=this,Z=!1,K=0,H=0,X=void 0,Y=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=$,this._abortController=null,this.itemStart=function(U){if(H++,Z===!1){if(W.onStart!==void 0)W.onStart(U,K,H)}Z=!0},this.itemEnd=function(U){if(K++,W.onProgress!==void 0)W.onProgress(U,K,H);if(K===H){if(Z=!1,W.onLoad!==void 0)W.onLoad()}},this.itemError=function(U){if(W.onError!==void 0)W.onError(U)},this.resolveURL=function(U){if(U=U.normalize("NFC"),X)return X(U);return U},this.setURLModifier=function(U){return X=U,this},this.addHandler=function(U,N){return Y.push(U,N),this},this.removeHandler=function(U){let N=Y.indexOf(U);if(N!==-1)Y.splice(N,2);return this},this.getHandler=function(U){for(let N=0,q=Y.length;N<q;N+=2){let G=Y[N],R=Y[N+1];if(G.global)G.lastIndex=0;if(G.test(U))return R}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var QK=new e$;class l7{constructor(J){if(this.manager=J!==void 0?J:QK,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(J,Q){let $=this;return new Promise(function(W,Z){$.load(J,W,Q,Z)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}abort(){return this}}l7.DEFAULT_MATERIAL_NAME="__DEFAULT";var Z7=new WeakMap;class JW extends l7{constructor(J){super(J)}load(J,Q,$,W){if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let Z=this,K=B6.get(`image:${J}`);if(K!==void 0){if(K.complete===!0)Z.manager.itemStart(J),setTimeout(function(){if(Q)Q(K);Z.manager.itemEnd(J)},0);else{let N=Z7.get(K);if(N===void 0)N=[],Z7.set(K,N);N.push({onLoad:Q,onError:W})}return K}let H=Y7("img");function X(){if(U(),Q)Q(this);let N=Z7.get(this)||[];for(let q=0;q<N.length;q++){let G=N[q];if(G.onLoad)G.onLoad(this)}Z7.delete(this),Z.manager.itemEnd(J)}function Y(N){if(U(),W)W(N);B6.remove(`image:${J}`);let q=Z7.get(this)||[];for(let G=0;G<q.length;G++){let R=q[G];if(R.onError)R.onError(N)}Z7.delete(this),Z.manager.itemError(J),Z.manager.itemEnd(J)}function U(){H.removeEventListener("load",X,!1),H.removeEventListener("error",Y,!1)}if(H.addEventListener("load",X,!1),H.addEventListener("error",Y,!1),J.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)H.crossOrigin=this.crossOrigin}return B6.add(`image:${J}`,H),Z.manager.itemStart(J),H.src=J,H}}class i6 extends l7{constructor(J){super(J)}load(J,Q,$,W){let Z=new lJ,K=new JW(this.manager);return K.setCrossOrigin(this.crossOrigin),K.setPath(this.path),K.load(J,function(H){if(Z.image=H,Z.needsUpdate=!0,Q!==void 0)Q(Z)},$,W),Z}}class u7 extends uJ{constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new t0(J),this.intensity=Q}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);return Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,Q}}class o6 extends u7{constructor(J,Q,$){super(J,$);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(uJ.DEFAULT_UP),this.updateMatrix(),this.groundColor=new t0(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}toJSON(J){let Q=super.toJSON(J);return Q.object.groundColor=this.groundColor.getHex(),Q}}var hQ=new LJ,sW=new x,iW=new x;class a6{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new JJ(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new LJ,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new d7,this._frameExtents=new JJ(1,1),this._viewportCount=1,this._viewports=[new TJ(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera;sW.setFromMatrixPosition(J.matrixWorld),Q.position.copy(sW),iW.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(iW),Q.updateMatrixWorld(),this._updateMatrix(Q,this.matrix,this._frustum)}_updateMatrix(J,Q,$,W){hQ.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),$.setFromProjectionMatrix(hQ,J.coordinateSystem,J.reversedDepth);let Z=this._frameExtents,K=W?W.z/Z.x:1,H=W?W.w/Z.y:1,X=W?W.x/Z.x:0,Y=W?W.y/Z.y:0;if(J.coordinateSystem===2001||J.reversedDepth)Q.set(0.5*K,0,0,0.5*K+X,0,0.5*H,0,0.5*H+Y,0,0,1,0,0,0,0,1);else Q.set(0.5*K,0,0,0.5*K+X,0,0.5*H,0,0.5*H+Y,0,0,0.5,0.5,0,0,0,1);Q.multiply(hQ)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.autoUpdate=J.autoUpdate,this.needsUpdate=J.needsUpdate,this.normalBias=J.normalBias,this.blurSamples=J.blurSamples,this.mapSize.copy(J.mapSize),this.biasNode=J.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};return J.intensity=this.intensity,J.bias=this.bias,J.normalBias=this.normalBias,J.radius=this.radius,J.blurSamples=this.blurSamples,J.mapSize=this.mapSize.toArray(),J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}var L6=new x,M6=new g9,u9=new x;class r6 extends uJ{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new LJ,this.projectionMatrix=new LJ,this.projectionMatrixInverse=new LJ,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.matrixWorld.decompose(L6,M6,u9),u9.x===1&&u9.y===1&&u9.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(L6,M6,u9.set(1,1,1)).invert()}updateWorldMatrix(J,Q,$=!1){if(super.updateWorldMatrix(J,Q,$),this.matrixWorld.decompose(L6,M6,u9),u9.x===1&&u9.y===1&&u9.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(L6,M6,u9.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}var F8=new x,oW=new JJ,aW=new JJ;class rJ extends r6{constructor(J=50,Q=1,$=0.1,W=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=$,this.far=W,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=I6*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(FQ*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return I6*2*Math.atan(Math.tan(FQ*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,$){F8.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(F8.x,F8.y).multiplyScalar(-J/F8.z),F8.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(F8.x,F8.y).multiplyScalar(-J/F8.z)}getViewSize(J,Q){return this.getViewBounds(J,oW,aW),Q.subVectors(aW,oW)}setViewOffset(J,Q,$,W,Z,K){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=W,this.view.width=Z,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(FQ*0.5*this.fov)/this.zoom,$=2*Q,W=this.aspect*$,Z=-0.5*W,K=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:X,fullHeight:Y}=K;Z+=K.offsetX*W/X,Q-=K.offsetY*$/Y,W*=K.width/X,$*=K.height/Y}let H=this.filmOffset;if(H!==0)Z+=J*H/this.getFilmWidth();this.projectionMatrix.makePerspective(Z,Z+W,Q,Q-$,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}class $K extends a6{constructor(){super(new rJ(90,1,0.5,500));this.isPointLightShadow=!0}}class c7 extends u7{constructor(J,Q,$=0,W=2){super(J,Q);this.isPointLight=!0,this.type="PointLight",this.distance=$,this.decay=W,this.shadow=new $K}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.distance=this.distance,Q.object.decay=this.decay,Q.object.shadow=this.shadow.toJSON(),Q}}class n7 extends r6{constructor(J=-1,Q=1,$=1,W=-1,Z=0.1,K=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=$,this.bottom=W,this.near=Z,this.far=K,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,$,W,Z,K){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=W,this.view.width=Z,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,W=(this.top+this.bottom)/2,Z=$-J,K=$+J,H=W+Q,X=W-Q;if(this.view!==null&&this.view.enabled){let Y=(this.right-this.left)/this.view.fullWidth/this.zoom,U=(this.top-this.bottom)/this.view.fullHeight/this.zoom;Z+=Y*this.view.offsetX,K=Z+Y*this.view.width,H-=U*this.view.offsetY,X=H-U*this.view.height}this.projectionMatrix.makeOrthographic(Z,K,H,X,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class WK extends a6{constructor(){super(new n7(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class t6 extends u7{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(uJ.DEFAULT_UP),this.updateMatrix(),this.target=new uJ,this.shadow=new WK}dispose(){super.dispose(),this.shadow.dispose()}copy(J){return super.copy(J),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.shadow=this.shadow.toJSON(),Q.object.target=this.target.uuid,Q}}var K7=-90,H7=1;class QW extends uJ{constructor(J,Q,$){super();this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let W=new rJ(K7,H7,J,Q);W.layers=this.layers,this.add(W);let Z=new rJ(K7,H7,J,Q);Z.layers=this.layers,this.add(Z);let K=new rJ(K7,H7,J,Q);K.layers=this.layers,this.add(K);let H=new rJ(K7,H7,J,Q);H.layers=this.layers,this.add(H);let X=new rJ(K7,H7,J,Q);X.layers=this.layers,this.add(X);let Y=new rJ(K7,H7,J,Q);Y.layers=this.layers,this.add(Y)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[$,W,Z,K,H,X]=Q;for(let Y of Q)this.remove(Y);if(J===2000)$.up.set(0,1,0),$.lookAt(1,0,0),W.up.set(0,1,0),W.lookAt(-1,0,0),Z.up.set(0,0,-1),Z.lookAt(0,1,0),K.up.set(0,0,1),K.lookAt(0,-1,0),H.up.set(0,1,0),H.lookAt(0,0,1),X.up.set(0,1,0),X.lookAt(0,0,-1);else if(J===2001)$.up.set(0,-1,0),$.lookAt(-1,0,0),W.up.set(0,-1,0),W.lookAt(1,0,0),Z.up.set(0,0,1),Z.lookAt(0,1,0),K.up.set(0,0,-1),K.lookAt(0,-1,0),H.up.set(0,-1,0),H.lookAt(0,0,1),X.up.set(0,-1,0),X.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let Y of Q)this.add(Y),Y.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:W}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[Z,K,H,X,Y,U]=this.children,N=J.getRenderTarget(),q=J.getActiveCubeFace(),G=J.getActiveMipmapLevel(),R=J.xr.enabled;J.xr.enabled=!1;let B=$.texture.generateMipmaps;$.texture.generateMipmaps=!1;let z=!1;if(J.isWebGLRenderer===!0)z=J.state.buffers.depth.getReversed();else z=J.reversedDepthBuffer;if(J.setRenderTarget($,0,W),z&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Z),J.setRenderTarget($,1,W),z&&J.autoClear===!1)J.clearDepth();if(J.render(Q,K),J.setRenderTarget($,2,W),z&&J.autoClear===!1)J.clearDepth();if(J.render(Q,H),J.setRenderTarget($,3,W),z&&J.autoClear===!1)J.clearDepth();if(J.render(Q,X),J.setRenderTarget($,4,W),z&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Y),$.texture.generateMipmaps=B,J.setRenderTarget($,5,W),z&&J.autoClear===!1)J.clearDepth();J.render(Q,U),J.setRenderTarget(N,q,G),J.xr.enabled=R,$.texture.needsPMREMUpdate=!0}}class $W extends rJ{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J}}var WW="\\[\\]\\.:\\/",CH=new RegExp("["+WW+"]","g"),ZW="[^"+WW+"]",wH="[^"+WW.replace("\\.","")+"]",TH=/((?:WC+[\/:])*)/.source.replace("WC",ZW),SH=/(WCOD+)?/.source.replace("WCOD",wH),jH=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ZW),vH=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ZW),yH=new RegExp("^"+TH+SH+jH+vH+"$"),fH=["material","materials","bones","map"];class ZK{constructor(J,Q,$){let W=$||kJ.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,W)}getValue(J,Q){this.bind();let $=this._targetGroup.nCachedObjects_,W=this._bindings[$];if(W!==void 0)W.getValue(J,Q)}setValue(J,Q){let $=this._bindings;for(let W=this._targetGroup.nCachedObjects_,Z=$.length;W!==Z;++W)$[W].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].unbind()}}class kJ{constructor(J,Q,$){this.path=Q,this.parsedPath=$||kJ.parseTrackName(Q),this.node=kJ.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,$){if(!(J&&J.isAnimationObjectGroup))return new kJ(J,Q,$);else return new kJ.Composite(J,Q,$)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(CH,"")}static parseTrackName(J){let Q=yH.exec(J);if(Q===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+J);let $={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},W=$.nodeName&&$.nodeName.lastIndexOf(".");if(W!==void 0&&W!==-1){let Z=$.nodeName.substring(W+1);if(fH.indexOf(Z)!==-1)$.nodeName=$.nodeName.substring(0,W),$.objectName=Z}if($.propertyName===null||$.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+J);return $}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let $=J.skeleton.getBoneByName(Q);if($!==void 0)return $}if(J.children){let $=function(Z){for(let K=0;K<Z.length;K++){let H=Z[K];if(H.name===Q||H.uuid===Q)return H;let X=$(H.children);if(X)return X}return null},W=$(J.children);if(W)return W}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let $=this.resolvedProperty;for(let W=0,Z=$.length;W!==Z;++W)J[Q++]=$[W]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let $=this.resolvedProperty;for(let W=0,Z=$.length;W!==Z;++W)$[W]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let W=0,Z=$.length;W!==Z;++W)$[W]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let W=0,Z=$.length;W!==Z;++W)$[W]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,$=Q.objectName,W=Q.propertyName,Z=Q.propertyIndex;if(!J)J=kJ.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){d0("PropertyBinding: No target node found for track: "+this.path+".");return}if($){let Y=Q.objectIndex;switch($){case"materials":if(!J.material){m0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){m0("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){m0("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let U=0;U<J.length;U++)if(J[U].name===Y){Y=U;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){m0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){m0("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[$]===void 0){m0("PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[$]}if(Y!==void 0){if(J[Y]===void 0){m0("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[Y]}}let K=J[W];if(K===void 0){let Y=Q.nodeName;m0("PropertyBinding: Trying to update property for track: "+Y+"."+W+" but it wasn't found.",J);return}let H=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)H=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)H=this.Versioning.MatrixWorldNeedsUpdate;let X=this.BindingType.Direct;if(Z!==void 0){if(W==="morphTargetInfluences"){if(!J.geometry){m0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){m0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[Z]!==void 0)Z=J.morphTargetDictionary[Z]}X=this.BindingType.ArrayElement,this.resolvedProperty=K,this.propertyIndex=Z}else if(K.fromArray!==void 0&&K.toArray!==void 0)X=this.BindingType.HasFromToArray,this.resolvedProperty=K;else if(Array.isArray(K))X=this.BindingType.EntireArray,this.resolvedProperty=K;else this.propertyName=W;this.getValue=this.GetterByBindingType[X],this.setValue=this.SetterByBindingTypeAndVersioning[X][H]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}kJ.Composite=ZK;kJ.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};kJ.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};kJ.prototype.GetterByBindingType=[kJ.prototype._getValue_direct,kJ.prototype._getValue_array,kJ.prototype._getValue_arrayElement,kJ.prototype._getValue_toArray];kJ.prototype.SetterByBindingTypeAndVersioning=[[kJ.prototype._setValue_direct,kJ.prototype._setValue_direct_setNeedsUpdate,kJ.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kJ.prototype._setValue_array,kJ.prototype._setValue_array_setNeedsUpdate,kJ.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kJ.prototype._setValue_arrayElement,kJ.prototype._setValue_arrayElement_setNeedsUpdate,kJ.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kJ.prototype._setValue_fromArray,kJ.prototype._setValue_fromArray_setNeedsUpdate,kJ.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vN=new Float32Array(1);var rW=new LJ;class e6{constructor(J,Q,$=0,W=1/0){this.ray=new d6(J,Q),this.near=$,this.far=W,this.camera=null,this.layers=new g7,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(J,Q){this.ray.set(J,Q)}setFromCamera(J,Q){if(Q.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(Q.matrixWorld),this.ray.direction.set(J.x,J.y,0.5).unproject(Q).sub(this.ray.origin).normalize(),this.camera=Q;else if(Q.isOrthographicCamera)this.ray.origin.set(J.x,J.y,Q.projectionMatrix.elements[14]).unproject(Q),this.ray.direction.set(0,0,-1).transformDirection(Q.matrixWorld),this.camera=Q;else m0("Raycaster: Unsupported camera type: "+Q.type)}setFromXRController(J){return rW.identity().extractRotation(J.matrixWorld),this.ray.origin.setFromMatrixPosition(J.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(rW),this}intersectObject(J,Q=!0,$=[]){return bQ(J,this,$,Q),$.sort(tW),$}intersectObjects(J,Q=!0,$=[]){for(let W=0,Z=J.length;W<Z;W++)bQ(J[W],this,$,Q);return $.sort(tW),$}}function tW(J,Q){return J.distance-Q.distance}function bQ(J,Q,$,W){let Z=!0;if(J.layers.test(Q.layers)){if(J.raycast(Q,$)===!1)Z=!1}if(Z===!0&&W===!0){let K=J.children;for(let H=0,X=K.length;H<X;H++)bQ(K[H],Q,$,!0)}}class KW{static{KW.prototype.isMatrix2=!0}constructor(J,Q,$,W){if(this.elements=[1,0,0,1],J!==void 0)this.set(J,Q,$,W)}identity(){return this.set(1,0,0,1),this}fromArray(J,Q=0){for(let $=0;$<4;$++)this.elements[$]=J[$+Q];return this}set(J,Q,$,W){let Z=this.elements;return Z[0]=J,Z[2]=Q,Z[1]=$,Z[3]=W,this}}function HW(J,Q,$,W){let Z=hH(W);switch($){case 1021:return J*Q;case 1028:return J*Q/Z.components*Z.byteLength;case 1029:return J*Q/Z.components*Z.byteLength;case 1030:return J*Q*2/Z.components*Z.byteLength;case 1031:return J*Q*2/Z.components*Z.byteLength;case 1022:return J*Q*3/Z.components*Z.byteLength;case 1023:return J*Q*4/Z.components*Z.byteLength;case 1033:return J*Q*4/Z.components*Z.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw Error(`Unable to determine texture byte length for ${$} format.`)}function hH(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));if(typeof window<"u")if(window.__THREE__)d0("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="186";function _K(){let J=null,Q=!1,$=null,W=null;function Z(K,H){W=J.requestAnimationFrame(Z),$(K,H)}return{start:function(){if(Q===!0)return;if($===null)return;if(J===null)return;W=J.requestAnimationFrame(Z),Q=!0},stop:function(){if(J!==null)J.cancelAnimationFrame(W);Q=!1},setAnimationLoop:function(K){$=K},setContext:function(K){J=K}}}function bH(J){let Q=new WeakMap;function $(X,Y){let{array:U,usage:N}=X,q=U.byteLength,G=J.createBuffer();J.bindBuffer(Y,G),J.bufferData(Y,U,N),X.onUploadCallback();let R;if(U instanceof Float32Array)R=J.FLOAT;else if(typeof Float16Array<"u"&&U instanceof Float16Array)R=J.HALF_FLOAT;else if(U instanceof Uint16Array)if(X.isFloat16BufferAttribute)R=J.HALF_FLOAT;else R=J.UNSIGNED_SHORT;else if(U instanceof Int16Array)R=J.SHORT;else if(U instanceof Uint32Array)R=J.UNSIGNED_INT;else if(U instanceof Int32Array)R=J.INT;else if(U instanceof Int8Array)R=J.BYTE;else if(U instanceof Uint8Array)R=J.UNSIGNED_BYTE;else if(U instanceof Uint8ClampedArray)R=J.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+U);return{buffer:G,type:R,bytesPerElement:U.BYTES_PER_ELEMENT,version:X.version,size:q}}function W(X,Y,U){let{array:N,updateRanges:q}=Y;if(J.bindBuffer(U,X),q.length===0)J.bufferSubData(U,0,N);else{q.sort((R,B)=>R.start-B.start);let G=0;for(let R=1;R<q.length;R++){let B=q[G],z=q[R];if(z.start<=B.start+B.count+1)B.count=Math.max(B.count,z.start+z.count-B.start);else++G,q[G]=z}q.length=G+1;for(let R=0,B=q.length;R<B;R++){let z=q[R];J.bufferSubData(U,z.start*N.BYTES_PER_ELEMENT,N,z.start,z.count)}Y.clearUpdateRanges()}Y.onUploadCallback()}function Z(X){if(X.isInterleavedBufferAttribute)X=X.data;return Q.get(X)}function K(X){if(X.isInterleavedBufferAttribute)X=X.data;let Y=Q.get(X);if(Y)J.deleteBuffer(Y.buffer),Q.delete(X)}function H(X,Y){if(X.isInterleavedBufferAttribute)X=X.data;if(X.isGLBufferAttribute){let N=Q.get(X);if(!N||N.version<X.version)Q.set(X,{buffer:X.buffer,type:X.type,bytesPerElement:X.elementSize,version:X.version});return}let U=Q.get(X);if(U===void 0)Q.set(X,$(X,Y));else if(U.version<X.version){if(U.size!==X.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");W(U.buffer,X,Y),U.version=X.version}}return{get:Z,remove:K,update:H}}var xH=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gH=`#ifdef USE_ALPHAHASH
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
#endif`,pH=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mH=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dH=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lH=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,uH=`#ifdef USE_AOMAP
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
#endif`,cH=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nH=`#ifdef USE_BATCHING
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
#endif`,sH=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,iH=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,oH=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,aH=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rH=`#ifdef USE_IRIDESCENCE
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
#endif`,tH=`#ifdef USE_BUMPMAP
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
#endif`,eH=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,JX=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,QX=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$X=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,WX=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ZX=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,KX=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,HX=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,XX=`#define PI 3.141592653589793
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
} // validated`,YX=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,UX=`vec3 transformedNormal = objectNormal;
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
#endif`,GX=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,NX=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qX=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,EX=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,FX="gl_FragColor = linearToOutputTexel( gl_FragColor );",DX=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,RX=`#ifdef USE_ENVMAP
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
#endif`,OX=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,VX=`#ifdef USE_ENVMAP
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
#endif`,LX=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,MX=`#ifdef USE_ENVMAP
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
#endif`,BX=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,IX=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kX=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,AX=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zX=`#ifdef USE_GRADIENTMAP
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
}`,_X=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,PX=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,CX=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wX=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,TX=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,SX=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jX=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vX=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yX=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fX=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,hX=`uniform sampler2D dfgLUT;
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
	vec3 f0 = material.specularColorBlended;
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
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
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,bX=`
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,xX=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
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
#endif`,gX=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pX=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,mX=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dX=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lX=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uX=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cX=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nX=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sX=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,iX=`#if defined( USE_POINTS_UV )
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
#endif`,oX=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,aX=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rX=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tX=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,eX=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,JY=`#ifdef USE_MORPHTARGETS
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
#endif`,QY=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$Y=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,WY=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ZY=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,KY=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,HY=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,XY=`#ifdef USE_NORMALMAP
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
#endif`,YY=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,UY=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,GY=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,NY=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qY=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,EY=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,FY=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,DY=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,RY=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,OY=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,VY=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,LY=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,MY=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,BY=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,IY=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kY=`float getShadowMask() {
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
}`,AY=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zY=`#ifdef USE_SKINNING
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
#endif`,_Y=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,PY=`#ifdef USE_SKINNING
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
#endif`,CY=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wY=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,TY=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,SY=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jY=`#ifdef USE_TRANSMISSION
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
#endif`,vY=`#ifdef USE_TRANSMISSION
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
#endif`,yY=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fY=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hY=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bY=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xY=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gY=`uniform sampler2D t2D;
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
}`,pY=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mY=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dY=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lY=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uY=`#include <common>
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
}`,cY=`#if DEPTH_PACKING == 3200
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
}`,nY=`#define DISTANCE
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
}`,sY=`#define DISTANCE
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
}`,iY=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,oY=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aY=`uniform float scale;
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
}`,rY=`uniform vec3 diffuse;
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
}`,tY=`#include <common>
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
}`,eY=`uniform vec3 diffuse;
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
}`,JU=`#define LAMBERT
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
}`,QU=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,$U=`#define MATCAP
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
}`,WU=`#define MATCAP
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
}`,ZU=`#define NORMAL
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
}`,KU=`#define NORMAL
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
}`,HU=`#define PHONG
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
}`,XU=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,YU=`#define STANDARD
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
}`,UU=`#define STANDARD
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
}`,GU=`#define TOON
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
}`,NU=`#define TOON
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
}`,qU=`uniform float size;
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
}`,EU=`uniform vec3 diffuse;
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
}`,FU=`#include <common>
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
}`,DU=`uniform vec3 color;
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
}`,RU=`uniform float rotation;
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
}`,OU=`uniform vec3 diffuse;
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
}`,r0={alphahash_fragment:xH,alphahash_pars_fragment:gH,alphamap_fragment:pH,alphamap_pars_fragment:mH,alphatest_fragment:dH,alphatest_pars_fragment:lH,aomap_fragment:uH,aomap_pars_fragment:cH,batching_pars_vertex:nH,batching_vertex:sH,begin_vertex:iH,beginnormal_vertex:oH,bsdfs:aH,iridescence_fragment:rH,bumpmap_pars_fragment:tH,clipping_planes_fragment:eH,clipping_planes_pars_fragment:JX,clipping_planes_pars_vertex:QX,clipping_planes_vertex:$X,color_fragment:WX,color_pars_fragment:ZX,color_pars_vertex:KX,color_vertex:HX,common:XX,cube_uv_reflection_fragment:YX,defaultnormal_vertex:UX,displacementmap_pars_vertex:GX,displacementmap_vertex:NX,emissivemap_fragment:qX,emissivemap_pars_fragment:EX,colorspace_fragment:FX,colorspace_pars_fragment:DX,envmap_fragment:RX,envmap_common_pars_fragment:OX,envmap_pars_fragment:VX,envmap_pars_vertex:LX,envmap_physical_pars_fragment:TX,envmap_vertex:MX,fog_vertex:BX,fog_pars_vertex:IX,fog_fragment:kX,fog_pars_fragment:AX,gradientmap_pars_fragment:zX,lightmap_pars_fragment:_X,lights_lambert_fragment:PX,lights_lambert_pars_fragment:CX,lights_pars_begin:wX,lights_toon_fragment:SX,lights_toon_pars_fragment:jX,lights_phong_fragment:vX,lights_phong_pars_fragment:yX,lights_physical_fragment:fX,lights_physical_pars_fragment:hX,lights_fragment_begin:bX,lights_fragment_maps:xX,lights_fragment_end:gX,lightprobes_pars_fragment:pX,logdepthbuf_fragment:mX,logdepthbuf_pars_fragment:dX,logdepthbuf_pars_vertex:lX,logdepthbuf_vertex:uX,map_fragment:cX,map_pars_fragment:nX,map_particle_fragment:sX,map_particle_pars_fragment:iX,metalnessmap_fragment:oX,metalnessmap_pars_fragment:aX,morphinstance_vertex:rX,morphcolor_vertex:tX,morphnormal_vertex:eX,morphtarget_pars_vertex:JY,morphtarget_vertex:QY,normal_fragment_begin:$Y,normal_fragment_maps:WY,normal_pars_fragment:ZY,normal_pars_vertex:KY,normal_vertex:HY,normalmap_pars_fragment:XY,clearcoat_normal_fragment_begin:YY,clearcoat_normal_fragment_maps:UY,clearcoat_pars_fragment:GY,iridescence_pars_fragment:NY,opaque_fragment:qY,packing:EY,premultiplied_alpha_fragment:FY,project_vertex:DY,dithering_fragment:RY,dithering_pars_fragment:OY,roughnessmap_fragment:VY,roughnessmap_pars_fragment:LY,shadowmap_pars_fragment:MY,shadowmap_pars_vertex:BY,shadowmap_vertex:IY,shadowmask_pars_fragment:kY,skinbase_vertex:AY,skinning_pars_vertex:zY,skinning_vertex:_Y,skinnormal_vertex:PY,specularmap_fragment:CY,specularmap_pars_fragment:wY,tonemapping_fragment:TY,tonemapping_pars_fragment:SY,transmission_fragment:jY,transmission_pars_fragment:vY,uv_pars_fragment:yY,uv_pars_vertex:fY,uv_vertex:hY,worldpos_vertex:bY,background_vert:xY,background_frag:gY,backgroundCube_vert:pY,backgroundCube_frag:mY,cube_vert:dY,cube_frag:lY,depth_vert:uY,depth_frag:cY,distance_vert:nY,distance_frag:sY,equirect_vert:iY,equirect_frag:oY,linedashed_vert:aY,linedashed_frag:rY,meshbasic_vert:tY,meshbasic_frag:eY,meshlambert_vert:JU,meshlambert_frag:QU,meshmatcap_vert:$U,meshmatcap_frag:WU,meshnormal_vert:ZU,meshnormal_frag:KU,meshphong_vert:HU,meshphong_frag:XU,meshphysical_vert:YU,meshphysical_frag:UU,meshtoon_vert:GU,meshtoon_frag:NU,points_vert:qU,points_frag:EU,shadow_vert:FU,shadow_frag:DU,sprite_vert:RU,sprite_frag:OU},I0={common:{diffuse:{value:new t0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new n0},alphaMap:{value:null},alphaMapTransform:{value:new n0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new n0}},envmap:{envMap:{value:null},envMapRotation:{value:new n0},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new n0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new n0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new n0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new n0},normalScale:{value:new JJ(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new n0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new n0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new n0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new n0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new t0(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new x},probesMax:{value:new x},probesResolution:{value:new x}},points:{diffuse:{value:new t0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new n0},alphaTest:{value:0},uvTransform:{value:new n0}},sprite:{diffuse:{value:new t0(16777215)},opacity:{value:1},center:{value:new JJ(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new n0},alphaMap:{value:null},alphaMapTransform:{value:new n0},alphaTest:{value:0}}},a9={basic:{uniforms:eJ([I0.common,I0.specularmap,I0.envmap,I0.aomap,I0.lightmap,I0.fog]),vertexShader:r0.meshbasic_vert,fragmentShader:r0.meshbasic_frag},lambert:{uniforms:eJ([I0.common,I0.specularmap,I0.envmap,I0.aomap,I0.lightmap,I0.emissivemap,I0.bumpmap,I0.normalmap,I0.displacementmap,I0.fog,I0.lights,{emissive:{value:new t0(0)},envMapIntensity:{value:1}}]),vertexShader:r0.meshlambert_vert,fragmentShader:r0.meshlambert_frag},phong:{uniforms:eJ([I0.common,I0.specularmap,I0.envmap,I0.aomap,I0.lightmap,I0.emissivemap,I0.bumpmap,I0.normalmap,I0.displacementmap,I0.fog,I0.lights,{emissive:{value:new t0(0)},specular:{value:new t0(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:r0.meshphong_vert,fragmentShader:r0.meshphong_frag},standard:{uniforms:eJ([I0.common,I0.envmap,I0.aomap,I0.lightmap,I0.emissivemap,I0.bumpmap,I0.normalmap,I0.displacementmap,I0.roughnessmap,I0.metalnessmap,I0.fog,I0.lights,{emissive:{value:new t0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:r0.meshphysical_vert,fragmentShader:r0.meshphysical_frag},toon:{uniforms:eJ([I0.common,I0.aomap,I0.lightmap,I0.emissivemap,I0.bumpmap,I0.normalmap,I0.displacementmap,I0.gradientmap,I0.fog,I0.lights,{emissive:{value:new t0(0)}}]),vertexShader:r0.meshtoon_vert,fragmentShader:r0.meshtoon_frag},matcap:{uniforms:eJ([I0.common,I0.bumpmap,I0.normalmap,I0.displacementmap,I0.fog,{matcap:{value:null}}]),vertexShader:r0.meshmatcap_vert,fragmentShader:r0.meshmatcap_frag},points:{uniforms:eJ([I0.points,I0.fog]),vertexShader:r0.points_vert,fragmentShader:r0.points_frag},dashed:{uniforms:eJ([I0.common,I0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:r0.linedashed_vert,fragmentShader:r0.linedashed_frag},depth:{uniforms:eJ([I0.common,I0.displacementmap]),vertexShader:r0.depth_vert,fragmentShader:r0.depth_frag},normal:{uniforms:eJ([I0.common,I0.bumpmap,I0.normalmap,I0.displacementmap,{opacity:{value:1}}]),vertexShader:r0.meshnormal_vert,fragmentShader:r0.meshnormal_frag},sprite:{uniforms:eJ([I0.sprite,I0.fog]),vertexShader:r0.sprite_vert,fragmentShader:r0.sprite_frag},background:{uniforms:{uvTransform:{value:new n0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:r0.background_vert,fragmentShader:r0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new n0}},vertexShader:r0.backgroundCube_vert,fragmentShader:r0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:r0.cube_vert,fragmentShader:r0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:r0.equirect_vert,fragmentShader:r0.equirect_frag},distance:{uniforms:eJ([I0.common,I0.displacementmap,{referencePosition:{value:new x},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:r0.distance_vert,fragmentShader:r0.distance_frag},shadow:{uniforms:eJ([I0.lights,I0.fog,{color:{value:new t0(0)},opacity:{value:1}}]),vertexShader:r0.shadow_vert,fragmentShader:r0.shadow_frag}};a9.physical={uniforms:eJ([a9.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new n0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new n0},clearcoatNormalScale:{value:new JJ(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new n0},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new n0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new n0},sheen:{value:0},sheenColor:{value:new t0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new n0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new n0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new n0},transmissionSamplerSize:{value:new JJ},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new n0},attenuationDistance:{value:0},attenuationColor:{value:new t0(0)},specularColor:{value:new t0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new n0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new n0},anisotropyVector:{value:new JJ},anisotropyMap:{value:null},anisotropyMapTransform:{value:new n0}}]),vertexShader:r0.meshphysical_vert,fragmentShader:r0.meshphysical_frag};var JQ={r:0,b:0,g:0},VU=new LJ,PK=new n0;PK.set(-1,0,0,0,1,0,0,0,1);function LU(J,Q,$,W,Z,K){let H=new t0(0),X=Z===!0?0:1,Y,U,N=null,q=0,G=null;function R(C){let j=C.isScene===!0?C.background:null;if(j&&j.isTexture){let M=C.backgroundBlurriness>0;j=Q.get(j,M)}return j}function B(C){let j=!1,M=R(C);if(M===null)F(H,X);else if(M&&M.isColor)F(M,1),j=!0;let k=J.xr.getEnvironmentBlendMode();if(k==="additive")$.buffers.color.setClear(0,0,0,1,K);else if(k==="alpha-blend")$.buffers.color.setClear(0,0,0,0,K);if(J.autoClear||j)$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function z(C,j){let M=R(j);if(M&&(M.isCubeTexture||M.mapping===y7)){if(U===void 0)U=new w0(new a0(1,1,1),new T9({name:"BackgroundCubeMaterial",uniforms:b8(a9.backgroundCube.uniforms),vertexShader:a9.backgroundCube.vertexShader,fragmentShader:a9.backgroundCube.fragmentShader,side:Y9,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),U.geometry.deleteAttribute("normal"),U.geometry.deleteAttribute("uv"),U.onBeforeRender=function(k,_,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(U.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),W.update(U);if(U.material.uniforms.envMap.value=M,U.material.uniforms.backgroundBlurriness.value=j.backgroundBlurriness,U.material.uniforms.backgroundIntensity.value=j.backgroundIntensity,U.material.uniforms.backgroundRotation.value.setFromMatrix4(VU.makeRotationFromEuler(j.backgroundRotation)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1)U.material.uniforms.backgroundRotation.value.premultiply(PK);if(U.material.toneMapped=XJ.getTransfer(M.colorSpace)!==zJ,N!==M||q!==M.version||G!==J.toneMapping)U.material.needsUpdate=!0,N=M,q=M.version,G=J.toneMapping;U.layers.enableAll(),C.unshift(U,U.geometry,U.material,0,0,null)}else if(M&&M.isTexture){if(Y===void 0)Y=new w0(new tJ(2,2),new T9({name:"BackgroundMaterial",uniforms:b8(a9.background.uniforms),vertexShader:a9.background.vertexShader,fragmentShader:a9.background.fragmentShader,side:N7,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),Y.geometry.deleteAttribute("normal"),Object.defineProperty(Y.material,"map",{get:function(){return this.uniforms.t2D.value}}),W.update(Y);if(Y.material.uniforms.t2D.value=M,Y.material.uniforms.backgroundIntensity.value=j.backgroundIntensity,Y.material.toneMapped=XJ.getTransfer(M.colorSpace)!==zJ,M.matrixAutoUpdate===!0)M.updateMatrix();if(Y.material.uniforms.uvTransform.value.copy(M.matrix),N!==M||q!==M.version||G!==J.toneMapping)Y.material.needsUpdate=!0,N=M,q=M.version,G=J.toneMapping;Y.layers.enableAll(),C.unshift(Y,Y.geometry,Y.material,0,0,null)}}function F(C,j){C.getRGB(JQ,m$(J)),$.buffers.color.setClear(JQ.r,JQ.g,JQ.b,j,K)}function E(){if(U!==void 0)U.geometry.dispose(),U.material.dispose(),U=void 0;if(Y!==void 0)Y.geometry.dispose(),Y.material.dispose(),Y=void 0}return{getClearColor:function(){return H},setClearColor:function(C,j=1){H.set(C),X=j,F(H,X)},getClearAlpha:function(){return X},setClearAlpha:function(C){X=C,F(H,X)},render:B,addToRenderList:z,dispose:E}}function MU(J,Q){let $=J.getParameter(J.MAX_VERTEX_ATTRIBS),W={},Z=G(null),K=Z,H=!1;function X(h,b,J0,v,n){let Q0=!1,u=q(h,v,J0,b);if(K!==u)K=u,U(K.object);if(Q0=R(h,v,J0,n),Q0)B(h,v,J0,n);if(n!==null)Q.update(n,J.ELEMENT_ARRAY_BUFFER);if(Q0||H){if(H=!1,M(h,b,J0,v),n!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(n).buffer)}}function Y(){return J.createVertexArray()}function U(h){return J.bindVertexArray(h)}function N(h){return J.deleteVertexArray(h)}function q(h,b,J0,v){let n=v.wireframe===!0,Q0=W[b.id];if(Q0===void 0)Q0={},W[b.id]=Q0;let u=h.isInstancedMesh===!0?h.id:0,H0=Q0[u];if(H0===void 0)H0={},Q0[u]=H0;let i=H0[J0.id];if(i===void 0)i={},H0[J0.id]=i;let $0=i[n];if($0===void 0)$0=G(Y()),i[n]=$0;return $0}function G(h){let b=[],J0=[],v=[];for(let n=0;n<$;n++)b[n]=0,J0[n]=0,v[n]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:J0,attributeDivisors:v,object:h,attributes:{},index:null}}function R(h,b,J0,v){let n=K.attributes,Q0=b.attributes,u=0,H0=J0.getAttributes();for(let i in H0)if(H0[i].location>=0){let Z0=n[i],g0=Q0[i];if(g0===void 0){if(i==="instanceMatrix"&&h.instanceMatrix)g0=h.instanceMatrix;if(i==="instanceColor"&&h.instanceColor)g0=h.instanceColor}if(Z0===void 0)return!0;if(Z0.attribute!==g0)return!0;if(g0&&Z0.data!==g0.data)return!0;u++}if(K.attributesNum!==u)return!0;if(K.index!==v)return!0;return!1}function B(h,b,J0,v){let n={},Q0=b.attributes,u=0,H0=J0.getAttributes();for(let i in H0)if(H0[i].location>=0){let Z0=Q0[i];if(Z0===void 0){if(i==="instanceMatrix"&&h.instanceMatrix)Z0=h.instanceMatrix;if(i==="instanceColor"&&h.instanceColor)Z0=h.instanceColor}let g0={};if(g0.attribute=Z0,Z0&&Z0.data)g0.data=Z0.data;n[i]=g0,u++}K.attributes=n,K.attributesNum=u,K.index=v}function z(){let h=K.newAttributes;for(let b=0,J0=h.length;b<J0;b++)h[b]=0}function F(h){E(h,0)}function E(h,b){let{newAttributes:J0,enabledAttributes:v,attributeDivisors:n}=K;if(J0[h]=1,v[h]===0)J.enableVertexAttribArray(h),v[h]=1;if(n[h]!==b)J.vertexAttribDivisor(h,b),n[h]=b}function C(){let{newAttributes:h,enabledAttributes:b}=K;for(let J0=0,v=b.length;J0<v;J0++)if(b[J0]!==h[J0])J.disableVertexAttribArray(J0),b[J0]=0}function j(h,b,J0,v,n,Q0,u){if(u===!0)J.vertexAttribIPointer(h,b,J0,n,Q0);else J.vertexAttribPointer(h,b,J0,v,n,Q0)}function M(h,b,J0,v){z();let n=v.attributes,Q0=J0.getAttributes(),u=b.defaultAttributeValues;for(let H0 in Q0){let i=Q0[H0];if(i.location>=0){let $0=n[H0];if($0===void 0){if(H0==="instanceMatrix"&&h.instanceMatrix)$0=h.instanceMatrix;if(H0==="instanceColor"&&h.instanceColor)$0=h.instanceColor}if($0!==void 0){let{normalized:Z0,itemSize:g0}=$0,f0=Q.get($0);if(f0===void 0)continue;let{buffer:RJ,type:o0,bytesPerElement:a}=f0,X0=o0===J.INT||o0===J.UNSIGNED_INT||$0.gpuType===oQ;if($0.isInterleavedBufferAttribute){let G0=$0.data,h0=G0.stride,p0=$0.offset;if(G0.isInstancedInterleavedBuffer){for(let y0=0;y0<i.locationSize;y0++)E(i.location+y0,G0.meshPerAttribute);if(h.isInstancedMesh!==!0&&v._maxInstanceCount===void 0)v._maxInstanceCount=G0.meshPerAttribute*G0.count}else for(let y0=0;y0<i.locationSize;y0++)F(i.location+y0);J.bindBuffer(J.ARRAY_BUFFER,RJ);for(let y0=0;y0<i.locationSize;y0++)j(i.location+y0,g0/i.locationSize,o0,Z0,h0*a,(p0+g0/i.locationSize*y0)*a,X0)}else{if($0.isInstancedBufferAttribute){for(let G0=0;G0<i.locationSize;G0++)E(i.location+G0,$0.meshPerAttribute);if(h.isInstancedMesh!==!0&&v._maxInstanceCount===void 0)v._maxInstanceCount=$0.meshPerAttribute*$0.count}else for(let G0=0;G0<i.locationSize;G0++)F(i.location+G0);J.bindBuffer(J.ARRAY_BUFFER,RJ);for(let G0=0;G0<i.locationSize;G0++)j(i.location+G0,g0/i.locationSize,o0,Z0,g0*a,g0/i.locationSize*G0*a,X0)}}else if(u!==void 0){let Z0=u[H0];if(Z0!==void 0)switch(Z0.length){case 2:J.vertexAttrib2fv(i.location,Z0);break;case 3:J.vertexAttrib3fv(i.location,Z0);break;case 4:J.vertexAttrib4fv(i.location,Z0);break;default:J.vertexAttrib1fv(i.location,Z0)}}}}C()}function k(){I();for(let h in W){let b=W[h];for(let J0 in b){let v=b[J0];for(let n in v){let Q0=v[n];for(let u in Q0)N(Q0[u].object),delete Q0[u];delete v[n]}}delete W[h]}}function _(h){if(W[h.id]===void 0)return;let b=W[h.id];for(let J0 in b){let v=b[J0];for(let n in v){let Q0=v[n];for(let u in Q0)N(Q0[u].object),delete Q0[u];delete v[n]}}delete W[h.id]}function P(h){for(let b in W){let J0=W[b];for(let v in J0){let n=J0[v];if(n[h.id]===void 0)continue;let Q0=n[h.id];for(let u in Q0)N(Q0[u].object),delete Q0[u];delete n[h.id]}}}function V(h){for(let b in W){let J0=W[b],v=h.isInstancedMesh===!0?h.id:0,n=J0[v];if(n===void 0)continue;for(let Q0 in n){let u=n[Q0];for(let H0 in u)N(u[H0].object),delete u[H0];delete n[Q0]}if(delete J0[v],Object.keys(J0).length===0)delete W[b]}}function I(){if(c(),H=!0,K===Z)return;K=Z,U(K.object)}function c(){Z.geometry=null,Z.program=null,Z.wireframe=!1}return{setup:X,reset:I,resetDefaultState:c,dispose:k,releaseStatesOfGeometry:_,releaseStatesOfObject:V,releaseStatesOfProgram:P,initAttributes:z,enableAttribute:F,disableUnusedAttributes:C}}function BU(J,Q,$){let W;function Z(Y){W=Y}function K(Y,U){J.drawArrays(W,Y,U),$.update(U,W,1)}function H(Y,U,N){if(N===0)return;J.drawArraysInstanced(W,Y,U,N),$.update(U,W,N)}function X(Y,U,N){if(N===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(W,Y,0,U,0,N);let G=0;for(let R=0;R<N;R++)G+=U[R];$.update(G,W,1)}this.setMode=Z,this.render=K,this.renderInstances=H,this.renderMultiDraw=X}function IU(J,Q,$,W){let Z;function K(){if(Z!==void 0)return Z;if(Q.has("EXT_texture_filter_anisotropic")===!0){let P=Q.get("EXT_texture_filter_anisotropic");Z=J.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else Z=0;return Z}function H(P){if(P!==i9&&W.convert(P)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function X(P){let V=P===s9&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(P!==x9&&P!==X8&&!V&&W.convert(P)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function Y(P){if(P==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";P="mediump"}if(P==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let U=$.precision!==void 0?$.precision:"highp",N=Y(U);if(N!==U)d0("WebGLRenderer:",U,"not supported, using",N,"instead."),U=N;let q=$.logarithmicDepthBuffer===!0,G=$.reversedDepthBuffer===!0&&Q.has("EXT_clip_control");if($.reversedDepthBuffer===!0&&G===!1)d0("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let R=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),B=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),z=J.getParameter(J.MAX_TEXTURE_SIZE),F=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),E=J.getParameter(J.MAX_VERTEX_ATTRIBS),C=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),j=J.getParameter(J.MAX_VARYING_VECTORS),M=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),k=J.getParameter(J.MAX_SAMPLES),_=J.getParameter(J.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:K,getMaxPrecision:Y,textureFormatReadable:H,textureTypeReadable:X,precision:U,logarithmicDepthBuffer:q,reversedDepthBuffer:G,maxTextures:R,maxVertexTextures:B,maxTextureSize:z,maxCubemapSize:F,maxAttributes:E,maxVertexUniforms:C,maxVaryings:j,maxFragmentUniforms:M,maxSamples:k,samples:_}}function kU(J){let Q=this,$=null,W=0,Z=!1,K=!1,H=new c9,X=new n0,Y={value:null,needsUpdate:!1};this.uniform=Y,this.numPlanes=0,this.numIntersection=0,this.init=function(q,G){let R=q.length!==0||G||W!==0||Z;return Z=G,W=q.length,R},this.beginShadows=function(){K=!0,N(null)},this.endShadows=function(){K=!1},this.setGlobalState=function(q,G){$=N(q,G,0)},this.setState=function(q,G,R){let{clippingPlanes:B,clipIntersection:z,clipShadows:F}=q,E=J.get(q);if(!Z||B===null||B.length===0||K&&!F)if(K)N(null);else U();else{let C=K?0:W,j=C*4,M=E.clippingState||null;Y.value=M,M=N(B,G,j,R);for(let k=0;k!==j;++k)M[k]=$[k];E.clippingState=M,this.numIntersection=z?this.numPlanes:0,this.numPlanes+=C}};function U(){if(Y.value!==$)Y.value=$,Y.needsUpdate=W>0;Q.numPlanes=W,Q.numIntersection=0}function N(q,G,R,B){let z=q!==null?q.length:0,F=null;if(z!==0){if(F=Y.value,B!==!0||F===null){let E=R+z*4,C=G.matrixWorldInverse;if(X.getNormalMatrix(C),F===null||F.length<E)F=new Float32Array(E);for(let j=0,M=R;j!==z;++j,M+=4)H.copy(q[j]).applyMatrix4(C,X),H.normal.toArray(F,M),F[M+3]=H.constant}Y.value=F,Y.needsUpdate=!0}return Q.numPlanes=z,Q.numIntersection=0,F}}var V7=4,AU=6,zU=20,_U=256,s7=new n7,KK=new t0,XW=null,YW=0,UW=0,GW=!1,PU=new x,m8=new x;class EW{constructor(J){this._renderer=J,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(J,Q=0,$=0.1,W=100,Z={}){let{size:K=256,position:H=PU}=Z;XW=this._renderer.getRenderTarget(),YW=this._renderer.getActiveCubeFace(),UW=this._renderer.getActiveMipmapLevel(),GW=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(K);let X=this._allocateTargets();if(X.depthBuffer=!0,this._sceneToCubeUV(J,$,W,X,H),Q>0)this._blur(X,0,0,Q);return this._applyPMREM(X),this._cleanup(X),X}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=YK(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=XK(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();if(this._backgroundBox!==null)this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose()}_setSize(J){this._lodMax=Math.floor(Math.log2(J)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let J=0;J<this._lodMeshes.length;J++)this._lodMeshes[J].geometry.dispose()}_cleanup(J){this._renderer.setRenderTarget(XW,YW,UW),this._renderer.xr.enabled=GW,J.scissorTest=!1,O7(J,0,0,J.width,J.height)}_fromTexture(J,Q){if(J.mapping===E7||J.mapping===C8)this._setSize(J.image.length===0?16:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);XW=this._renderer.getRenderTarget(),YW=this._renderer.getActiveCubeFace(),UW=this._renderer.getActiveMipmapLevel(),GW=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let $=Q||this._allocateTargets();return this._textureToCubeUV(J,$),this._applyPMREM($),this._cleanup($),$}_allocateTargets(){let J=3*Math.max(this._cubeSize,112),Q=4*this._cubeSize,$={magFilter:U9,minFilter:U9,generateMipmaps:!1,type:s9,format:i9,colorSpace:j$,depthBuffer:!1},W=HK(J,Q,$);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==J||this._pingPongRenderTarget.height!==Q){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=HK(J,Q,$);let{_lodMax:Z}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=CU(Z)),this._blurMaterial=TU(Z,J,Q),this._ggxMaterial=wU(Z,J,Q)}return W}_compileMaterial(J){let Q=new w0(new w9,J);this._renderer.compile(Q,s7)}_sceneToCubeUV(J,Q,$,W,Z){let X=new rJ(90,1,Q,$),Y=[1,-1,1,1,1,1],U=[1,1,1,-1,-1,-1],N=this._renderer,q=N.autoClear,G=N.toneMapping;if(N.getClearColor(KK),N.toneMapping=b9,N.autoClear=!1,N.state.buffers.depth.getReversed())N.setRenderTarget(W),N.clearDepth(),N.setRenderTarget(null);if(this._backgroundBox===null)this._backgroundBox=new w0(new a0,new V9({name:"PMREM.Background",side:Y9,depthWrite:!1,depthTest:!1}));let B=this._backgroundBox,z=B.material,F=!1,E=J.background;if(E){if(E.isColor)z.color.copy(E),J.background=null,F=!0}else z.color.copy(KK),F=!0;for(let C=0;C<6;C++){let j=C%3;if(j===0)X.up.set(0,Y[C],0),X.position.set(Z.x,Z.y,Z.z),X.lookAt(Z.x+U[C],Z.y,Z.z);else if(j===1)X.up.set(0,0,Y[C]),X.position.set(Z.x,Z.y,Z.z),X.lookAt(Z.x,Z.y+U[C],Z.z);else X.up.set(0,Y[C],0),X.position.set(Z.x,Z.y,Z.z),X.lookAt(Z.x,Z.y,Z.z+U[C]);let M=this._cubeSize;if(O7(W,j*M,C>2?M:0,M,M),N.setRenderTarget(W),F)N.render(B,X);N.render(J,X)}N.toneMapping=G,N.autoClear=q,J.background=E}_textureToCubeUV(J,Q){let $=this._renderer,W=J.mapping===E7||J.mapping===C8;if(W){if(this._cubemapMaterial===null)this._cubemapMaterial=YK();this._cubemapMaterial.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=XK();let Z=W?this._cubemapMaterial:this._equirectMaterial,K=this._lodMeshes[0];K.material=Z;let H=Z.uniforms;H.envMap.value=J;let X=this._cubeSize;O7(Q,0,0,3*X,2*X),$.setRenderTarget(Q),$.render(K,s7)}_applyPMREM(J){let Q=this._renderer,$=Q.autoClear;Q.autoClear=!1;let W=this._lodMeshes.length;for(let Z=1;Z<W;Z++)this._applyGGXFilter(J,Z-1,Z);Q.autoClear=$}_applyGGXFilter(J,Q,$){let W=this._renderer,Z=this._pingPongRenderTarget,K=this._ggxMaterial,H=this._lodMeshes[$];H.material=K;let X=K.uniforms,Y=$/(this._lodMeshes.length-1),U=Q/(this._lodMeshes.length-1),N=Math.sqrt(Y*Y-U*U),q=Y*1.25,G=N*q,{_lodMax:R}=this,B=this._sizeLods[$],z=3*B*($>R-V7?$-R+V7:0),F=4*(this._cubeSize-B);X.envMap.value=J.texture,X.roughness.value=G,X.mipInt.value=R-Q,O7(Z,z,F,3*B,2*B),W.setRenderTarget(Z),W.render(H,s7),X.envMap.value=Z.texture,X.roughness.value=0,X.mipInt.value=R-$,O7(J,z,F,3*B,2*B),W.setRenderTarget(J),W.render(H,s7)}_blur(J,Q,$,W){let Z=this._pingPongRenderTarget,K=Math.min(W,Math.PI)/Math.SQRT2;this._blurPass(J,Z,Q,$,K),this._blurPass(Z,J,$,$,K)}_blurPass(J,Q,$,W,Z){let K=this._renderer,H=this._blurMaterial,X=this._lodMeshes[W];X.material=H;let Y=H.uniforms;Y.envMap.value=J.texture,Y.sigma.value=Z,Y.mipInt.value=this._lodMax-$;let U=this._sizeLods[W],N=3*U*(W>this._lodMax-V7?W-this._lodMax+V7:0),q=4*(this._cubeSize-U);O7(Q,N,q,3*U,2*U),K.setRenderTarget(Q),K.render(X,s7)}}function CU(J){let Q=[],$=[],W=J,Z=J-V7+1+AU;for(let K=0;K<Z;K++){let H=Math.pow(2,W);Q.push(H);let X=1/(H-2),Y=-X,U=1+X,N=[Y,Y,U,Y,U,U,Y,Y,U,U,Y,U],q=6,G=6,R=3,B=new Float32Array(R*G*q),z=new Float32Array(R*G*q);for(let E=0;E<q;E++){let C=E%3*2/3-1,j=E>2?0:-1,M=[C,j,0,C+0.6666666666666666,j,0,C+0.6666666666666666,j+1,0,C,j,0,C+0.6666666666666666,j+1,0,C,j+1,0];B.set(M,R*G*E);for(let k=0;k<G;k++){let _=N[k*2]*2-1,P=N[k*2+1]*2-1;if(E===0)m8.set(1,P,_);else if(E===1)m8.set(-_,1,-P);else if(E===2)m8.set(-_,P,1);else if(E===3)m8.set(-1,P,-_);else if(E===4)m8.set(-_,-1,P);else m8.set(_,P,-1);m8.toArray(z,(E*G+k)*R)}}let F=new w9;if(F.setAttribute("position",new P9(B,R)),F.setAttribute("outputDirection",new P9(z,R)),$.push(new w0(F,null)),W>V7)W--}return{lodMeshes:$,sizeLods:Q}}function HK(J,Q,$){let W=new O9(J,Q,$);return W.texture.mapping=y7,W.texture.name="PMREM.cubeUv",W.scissorTest=!0,W}function O7(J,Q,$,W,Z){J.viewport.set(Q,$,W,Z),J.scissor.set(Q,$,W,Z)}function wU(J,Q,$){return new T9({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:_U,CUBEUV_TEXEL_WIDTH:1/Q,CUBEUV_TEXEL_HEIGHT:1/$,CUBEUV_MAX_MIP:`${J}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:$Q(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:n9,depthTest:!1,depthWrite:!1})}function TU(J,Q,$){return new T9({name:"SphericalGaussianBlur",defines:{SAMPLES:zU,CUBEUV_TEXEL_WIDTH:1/Q,CUBEUV_TEXEL_HEIGHT:1/$,CUBEUV_MAX_MIP:`${J}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:$Q(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:n9,depthTest:!1,depthWrite:!1})}function XK(){return new T9({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$Q(),fragmentShader:`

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
		`,blending:n9,depthTest:!1,depthWrite:!1})}function YK(){return new T9({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$Q(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:n9,depthTest:!1,depthWrite:!1})}function $Q(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class RW extends O9{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let $={width:J,height:J,depth:1},W=[$,$,$,$,$,$];this.texture=new u6(W),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},W=new a0(5,5,5),Z=new T9({name:"CubemapFromEquirect",uniforms:b8($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:Y9,blending:n9});Z.uniforms.tEquirect.value=Q;let K=new w0(W,Z),H=Q.minFilter;if(Q.minFilter===w8)Q.minFilter=U9;return new QW(1,10,this).update(J,K),Q.minFilter=H,K.geometry.dispose(),K.material.dispose(),this}clear(J,Q=!0,$=!0,W=!0){let Z=J.getRenderTarget();for(let K=0;K<6;K++)J.setRenderTarget(this,K),J.clear(Q,$,W);J.setRenderTarget(Z)}}function SU(J){let Q=new WeakMap,$=new WeakMap,W=null;function Z(G,R=!1){if(G===null||G===void 0)return null;if(R)return H(G);return K(G)}function K(G){if(G&&G.isTexture){let R=G.mapping;if(R===z6||R===_6)if(Q.has(G)){let B=Q.get(G).texture;return X(B,G.mapping)}else{let B=G.image;if(B&&B.height>0){let z=new RW(B.height);return z.fromEquirectangularTexture(J,G),Q.set(G,z),G.addEventListener("dispose",U),X(z.texture,G.mapping)}else return null}}return G}function H(G){if(G&&G.isTexture){let R=G.mapping,B=R===z6||R===_6,z=R===E7||R===C8;if(B||z){let F=$.get(G),E=F!==void 0?F.texture.pmremVersion:0;if(G.isRenderTargetTexture&&G.pmremVersion!==E){if(W===null)W=new EW(J);return F=B?W.fromEquirectangular(G,F):W.fromCubemap(G,F),F.texture.pmremVersion=G.pmremVersion,$.set(G,F),F.texture}else if(F!==void 0)return F.texture;else{let C=G.image;if(B&&C&&C.height>0||z&&C&&Y(C)){if(W===null)W=new EW(J);return F=B?W.fromEquirectangular(G):W.fromCubemap(G),F.texture.pmremVersion=G.pmremVersion,$.set(G,F),G.addEventListener("dispose",N),F.texture}else return null}}}return G}function X(G,R){if(R===z6)G.mapping=E7;else if(R===_6)G.mapping=C8;return G}function Y(G){let R=0,B=6;for(let z=0;z<B;z++)if(G[z]!==void 0)R++;return R===B}function U(G){let R=G.target;R.removeEventListener("dispose",U);let B=Q.get(R);if(B!==void 0)Q.delete(R),B.dispose()}function N(G){let R=G.target;R.removeEventListener("dispose",N);let B=$.get(R);if(B!==void 0)$.delete(R),B.dispose()}function q(){if(Q=new WeakMap,$=new WeakMap,W!==null)W.dispose(),W=null}return{get:Z,dispose:q}}function jU(J){let Q={};function $(W){if(Q[W]!==void 0)return Q[W];let Z=J.getExtension(W);return Q[W]=Z,Z}return{has:function(W){return $(W)!==null},init:function(){$("EXT_color_buffer_float"),$("WEBGL_clip_cull_distance"),$("OES_texture_float_linear"),$("EXT_color_buffer_half_float"),$("WEBGL_multisampled_render_to_texture"),$("WEBGL_render_shared_exponent")},get:function(W){let Z=$(W);if(Z===null)P8("WebGLRenderer: "+W+" extension not supported.");return Z}}}function vU(J,Q,$,W){let Z={},K=new WeakMap;function H(q){let G=q.target;if(G.index!==null)Q.remove(G.index);for(let B in G.attributes)Q.remove(G.attributes[B]);G.removeEventListener("dispose",H),delete Z[G.id];let R=K.get(G);if(R)Q.remove(R),K.delete(G);if(W.releaseStatesOfGeometry(G),G.isInstancedBufferGeometry===!0)delete G._maxInstanceCount;$.memory.geometries--}function X(q,G){if(Z[G.id]===!0)return G;return G.addEventListener("dispose",H),Z[G.id]=!0,$.memory.geometries++,G}function Y(q){let G=q.attributes;for(let R in G)Q.update(G[R],J.ARRAY_BUFFER)}function U(q){let G=[],R=q.index,B=q.attributes.position,z=0;if(B===void 0)return;if(R!==null){let C=R.array;z=R.version;for(let j=0,M=C.length;j<M;j+=3){let k=C[j+0],_=C[j+1],P=C[j+2];G.push(k,_,_,P,P,k)}}else{let C=B.array;z=B.version;for(let j=0,M=C.length/3-1;j<M;j+=3){let k=j+0,_=j+1,P=j+2;G.push(k,_,_,P,P,k)}}let F=new(B.count>=65535?m6:p6)(G,1);F.version=z;let E=K.get(q);if(E)Q.remove(E);K.set(q,F)}function N(q){let G=K.get(q);if(G){let R=q.index;if(R!==null){if(G.version<R.version)U(q)}}else U(q);return K.get(q)}return{get:X,update:Y,getWireframeAttribute:N}}function yU(J,Q,$){let W;function Z(q){W=q}let K,H;function X(q){K=q.type,H=q.bytesPerElement}function Y(q,G){J.drawElements(W,G,K,q*H),$.update(G,W,1)}function U(q,G,R){if(R===0)return;J.drawElementsInstanced(W,G,K,q*H,R),$.update(G,W,R)}function N(q,G,R){if(R===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(W,G,0,K,q,0,R);let z=0;for(let F=0;F<R;F++)z+=G[F];$.update(z,W,1)}this.setMode=Z,this.setIndex=X,this.render=Y,this.renderInstances=U,this.renderMultiDraw=N}function fU(J){let Q={geometries:0,textures:0},$={frame:0,calls:0,triangles:0,points:0,lines:0};function W(K,H,X){switch($.calls++,H){case J.TRIANGLES:$.triangles+=X*(K/3);break;case J.LINES:$.lines+=X*(K/2);break;case J.LINE_STRIP:$.lines+=X*(K-1);break;case J.LINE_LOOP:$.lines+=X*K;break;case J.POINTS:$.points+=X*K;break;default:m0("WebGLInfo: Unknown draw mode:",H);break}}function Z(){$.calls=0,$.triangles=0,$.points=0,$.lines=0}return{memory:Q,render:$,programs:null,autoReset:!0,reset:Z,update:W}}function hU(J,Q,$){let W=new WeakMap,Z=new TJ;function K(H,X,Y){let U=H.morphTargetInfluences,N=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,q=N!==void 0?N.length:0,G=W.get(X);if(G===void 0||G.count!==q){let I=function(){P.dispose(),W.delete(X),X.removeEventListener("dispose",I)};if(G!==void 0)G.texture.dispose();let R=X.morphAttributes.position!==void 0,B=X.morphAttributes.normal!==void 0,z=X.morphAttributes.color!==void 0,F=X.morphAttributes.position||[],E=X.morphAttributes.normal||[],C=X.morphAttributes.color||[],j=0;if(R===!0)j=1;if(B===!0)j=2;if(z===!0)j=3;let M=X.attributes.position.count*j,k=1;if(M>Q.maxTextureSize)k=Math.ceil(M/Q.maxTextureSize),M=Q.maxTextureSize;let _=new Float32Array(M*k*4*q),P=new x6(_,M,k,q);P.type=X8,P.needsUpdate=!0;let V=j*4;for(let c=0;c<q;c++){let h=F[c],b=E[c],J0=C[c],v=M*k*4*c;for(let n=0;n<h.count;n++){let Q0=n*V;if(R===!0)Z.fromBufferAttribute(h,n),_[v+Q0+0]=Z.x,_[v+Q0+1]=Z.y,_[v+Q0+2]=Z.z,_[v+Q0+3]=0;if(B===!0)Z.fromBufferAttribute(b,n),_[v+Q0+4]=Z.x,_[v+Q0+5]=Z.y,_[v+Q0+6]=Z.z,_[v+Q0+7]=0;if(z===!0)Z.fromBufferAttribute(J0,n),_[v+Q0+8]=Z.x,_[v+Q0+9]=Z.y,_[v+Q0+10]=Z.z,_[v+Q0+11]=J0.itemSize===4?Z.w:1}}G={count:q,texture:P,size:new JJ(M,k)},W.set(X,G),X.addEventListener("dispose",I)}if(H.isInstancedMesh===!0&&H.morphTexture!==null)Y.getUniforms().setValue(J,"morphTexture",H.morphTexture,$);else{let R=0;for(let z=0;z<U.length;z++)R+=U[z];let B=X.morphTargetsRelative?1:1-R;Y.getUniforms().setValue(J,"morphTargetBaseInfluence",B),Y.getUniforms().setValue(J,"morphTargetInfluences",U)}Y.getUniforms().setValue(J,"morphTargetsTexture",G.texture,$),Y.getUniforms().setValue(J,"morphTargetsTextureSize",G.size)}return{update:K}}function bU(J,Q,$,W,Z){let K=new WeakMap;function H(U){let N=Z.render.frame,q=U.geometry,G=Q.get(U,q);if(K.get(G)!==N)Q.update(G),K.set(G,N);if(U.isInstancedMesh){if(U.hasEventListener("dispose",Y)===!1)U.addEventListener("dispose",Y);if(K.get(U)!==N){if($.update(U.instanceMatrix,J.ARRAY_BUFFER),U.instanceColor!==null)$.update(U.instanceColor,J.ARRAY_BUFFER);K.set(U,N)}}if(U.isSkinnedMesh){let R=U.skeleton;if(K.get(R)!==N)R.update(),K.set(R,N)}return G}function X(){K=new WeakMap}function Y(U){let N=U.target;if(N.removeEventListener("dispose",Y),W.releaseStatesOfObject(N),$.remove(N.instanceMatrix),N.instanceColor!==null)$.remove(N.instanceColor)}return{update:H,dispose:X}}var xU={[lQ]:"LINEAR_TONE_MAPPING",[uQ]:"REINHARD_TONE_MAPPING",[cQ]:"CINEON_TONE_MAPPING",[v7]:"ACES_FILMIC_TONE_MAPPING",[sQ]:"AGX_TONE_MAPPING",[iQ]:"NEUTRAL_TONE_MAPPING",[nQ]:"CUSTOM_TONE_MAPPING"};function gU(J,Q,$,W,Z,K){let H=new O9(Q,$,{type:J,depthBuffer:Z,stencilBuffer:K,samples:W?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),X=null,Y=null,U=new w9;U.setAttribute("position",new nJ([-1,3,0,-1,-1,0,3,-1,0],3)),U.setAttribute("uv",new nJ([0,2,0,0,2,0],2));let N=new d$({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),q=new w0(U,N),G=new n7(-1,1,1,-1,0,1),R=null,B=null,z=!1,F,E=null,C=[],j=!1;this.setSize=function(M,k){if(H.setSize(M,k),X!==null)X.setSize(M,k);if(Y!==null)Y.setSize(M,k);for(let _=0;_<C.length;_++){let P=C[_];if(P.setSize)P.setSize(M,k)}},this.setEffects=function(M){C=M,j=C.length>0&&C[0].isRenderPass===!0;let{width:k,height:_}=H;if(C.length>0&&X===null)X=new O9(k,_,{type:s9,depthBuffer:!1,stencilBuffer:!1}),Y=new O9(k,_,{type:s9,depthBuffer:!1,stencilBuffer:!1});for(let P=0;P<C.length;P++){let V=C[P];if(V.setSize)V.setSize(k,_)}},this.begin=function(M,k){if(z)return!1;if(M.toneMapping===b9&&C.length===0)return!1;if(E=k,k!==null){let{width:_,height:P}=k;if(H.width!==_||H.height!==P)this.setSize(_,P)}if(j===!1)M.setRenderTarget(H);return F=M.toneMapping,M.toneMapping=b9,!0},this.hasRenderPass=function(){return j},this.end=function(M,k){M.toneMapping=F,z=!0;let _=H,P=X;for(let V=0;V<C.length;V++){let I=C[V];if(I.enabled===!1)continue;if(I.render(M,P,_,k),I.needsSwap!==!1)_=P,P=P===X?Y:X}if(R!==M.outputColorSpace||B!==M.toneMapping){if(R=M.outputColorSpace,B=M.toneMapping,N.defines={},XJ.getTransfer(R)===zJ)N.defines.SRGB_TRANSFER="";let V=xU[B];if(V)N.defines[V]="";N.needsUpdate=!0}N.uniforms.tDiffuse.value=_.texture,M.setRenderTarget(E),M.render(q,G),E=null,z=!1},this.isCompositing=function(){return z},this.dispose=function(){if(H.dispose(),X!==null)X.dispose();if(Y!==null)Y.dispose();U.dispose(),N.dispose()}}var CK=new lJ,FW=new h8(1,1),wK=new x6,TK=new g$,SK=new u6,UK=[],GK=[],NK=new Float32Array(16),qK=new Float32Array(9),EK=new Float32Array(4);function L7(J,Q,$){let W=J[0];if(W<=0||W>0)return J;let Z=Q*$,K=UK[Z];if(K===void 0)K=new Float32Array(Z),UK[Z]=K;if(Q!==0){W.toArray(K,0);for(let H=1,X=0;H!==Q;++H)X+=$,J[H].toArray(K,X)}return K}function xJ(J,Q){if(J.length!==Q.length)return!1;for(let $=0,W=J.length;$<W;$++)if(J[$]!==Q[$])return!1;return!0}function gJ(J,Q){for(let $=0,W=Q.length;$<W;$++)J[$]=Q[$]}function WQ(J,Q){let $=GK[Q];if($===void 0)$=new Int32Array(Q),GK[Q]=$;for(let W=0;W!==Q;++W)$[W]=J.allocateTextureUnit();return $}function pU(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1f(this.addr,Q),$[0]=Q}function mU(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(xJ($,Q))return;J.uniform2fv(this.addr,Q),gJ($,Q)}}function dU(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else if(Q.r!==void 0){if($[0]!==Q.r||$[1]!==Q.g||$[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),$[0]=Q.r,$[1]=Q.g,$[2]=Q.b}else{if(xJ($,Q))return;J.uniform3fv(this.addr,Q),gJ($,Q)}}function lU(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(xJ($,Q))return;J.uniform4fv(this.addr,Q),gJ($,Q)}}function uU(J,Q){let $=this.cache,W=Q.elements;if(W===void 0){if(xJ($,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),gJ($,Q)}else{if(xJ($,W))return;EK.set(W),J.uniformMatrix2fv(this.addr,!1,EK),gJ($,W)}}function cU(J,Q){let $=this.cache,W=Q.elements;if(W===void 0){if(xJ($,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),gJ($,Q)}else{if(xJ($,W))return;qK.set(W),J.uniformMatrix3fv(this.addr,!1,qK),gJ($,W)}}function nU(J,Q){let $=this.cache,W=Q.elements;if(W===void 0){if(xJ($,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),gJ($,Q)}else{if(xJ($,W))return;NK.set(W),J.uniformMatrix4fv(this.addr,!1,NK),gJ($,W)}}function sU(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1i(this.addr,Q),$[0]=Q}function iU(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(xJ($,Q))return;J.uniform2iv(this.addr,Q),gJ($,Q)}}function oU(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(xJ($,Q))return;J.uniform3iv(this.addr,Q),gJ($,Q)}}function aU(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(xJ($,Q))return;J.uniform4iv(this.addr,Q),gJ($,Q)}}function rU(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1ui(this.addr,Q),$[0]=Q}function tU(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(xJ($,Q))return;J.uniform2uiv(this.addr,Q),gJ($,Q)}}function eU(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(xJ($,Q))return;J.uniform3uiv(this.addr,Q),gJ($,Q)}}function JG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(xJ($,Q))return;J.uniform4uiv(this.addr,Q),gJ($,Q)}}function QG(J,Q,$){let W=this.cache,Z=$.allocateTextureUnit();if(W[0]!==Z)J.uniform1i(this.addr,Z),W[0]=Z;let K;if(this.type===J.SAMPLER_2D_SHADOW)FW.compareFunction=$.isReversedDepthBuffer()?b6:h6,K=FW;else K=CK;$.setTexture2D(Q||K,Z)}function $G(J,Q,$){let W=this.cache,Z=$.allocateTextureUnit();if(W[0]!==Z)J.uniform1i(this.addr,Z),W[0]=Z;$.setTexture3D(Q||TK,Z)}function WG(J,Q,$){let W=this.cache,Z=$.allocateTextureUnit();if(W[0]!==Z)J.uniform1i(this.addr,Z),W[0]=Z;$.setTextureCube(Q||SK,Z)}function ZG(J,Q,$){let W=this.cache,Z=$.allocateTextureUnit();if(W[0]!==Z)J.uniform1i(this.addr,Z),W[0]=Z;$.setTexture2DArray(Q||wK,Z)}function KG(J){switch(J){case 5126:return pU;case 35664:return mU;case 35665:return dU;case 35666:return lU;case 35674:return uU;case 35675:return cU;case 35676:return nU;case 5124:case 35670:return sU;case 35667:case 35671:return iU;case 35668:case 35672:return oU;case 35669:case 35673:return aU;case 5125:return rU;case 36294:return tU;case 36295:return eU;case 36296:return JG;case 35678:case 36198:case 36298:case 36306:case 35682:return QG;case 35679:case 36299:case 36307:return $G;case 35680:case 36300:case 36308:case 36293:return WG;case 36289:case 36303:case 36311:case 36292:return ZG}}function HG(J,Q){J.uniform1fv(this.addr,Q)}function XG(J,Q){let $=L7(Q,this.size,2);J.uniform2fv(this.addr,$)}function YG(J,Q){let $=L7(Q,this.size,3);J.uniform3fv(this.addr,$)}function UG(J,Q){let $=L7(Q,this.size,4);J.uniform4fv(this.addr,$)}function GG(J,Q){let $=L7(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,$)}function NG(J,Q){let $=L7(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,$)}function qG(J,Q){let $=L7(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,$)}function EG(J,Q){J.uniform1iv(this.addr,Q)}function FG(J,Q){J.uniform2iv(this.addr,Q)}function DG(J,Q){J.uniform3iv(this.addr,Q)}function RG(J,Q){J.uniform4iv(this.addr,Q)}function OG(J,Q){J.uniform1uiv(this.addr,Q)}function VG(J,Q){J.uniform2uiv(this.addr,Q)}function LG(J,Q){J.uniform3uiv(this.addr,Q)}function MG(J,Q){J.uniform4uiv(this.addr,Q)}function BG(J,Q,$){let W=this.cache,Z=Q.length,K=WQ($,Z);if(!xJ(W,K))J.uniform1iv(this.addr,K),gJ(W,K);let H;if(this.type===J.SAMPLER_2D_SHADOW)H=FW;else H=CK;for(let X=0;X!==Z;++X)$.setTexture2D(Q[X]||H,K[X])}function IG(J,Q,$){let W=this.cache,Z=Q.length,K=WQ($,Z);if(!xJ(W,K))J.uniform1iv(this.addr,K),gJ(W,K);for(let H=0;H!==Z;++H)$.setTexture3D(Q[H]||TK,K[H])}function kG(J,Q,$){let W=this.cache,Z=Q.length,K=WQ($,Z);if(!xJ(W,K))J.uniform1iv(this.addr,K),gJ(W,K);for(let H=0;H!==Z;++H)$.setTextureCube(Q[H]||SK,K[H])}function AG(J,Q,$){let W=this.cache,Z=Q.length,K=WQ($,Z);if(!xJ(W,K))J.uniform1iv(this.addr,K),gJ(W,K);for(let H=0;H!==Z;++H)$.setTexture2DArray(Q[H]||wK,K[H])}function zG(J){switch(J){case 5126:return HG;case 35664:return XG;case 35665:return YG;case 35666:return UG;case 35674:return GG;case 35675:return NG;case 35676:return qG;case 5124:case 35670:return EG;case 35667:case 35671:return FG;case 35668:case 35672:return DG;case 35669:case 35673:return RG;case 5125:return OG;case 36294:return VG;case 36295:return LG;case 36296:return MG;case 35678:case 36198:case 36298:case 36306:case 35682:return BG;case 35679:case 36299:case 36307:return IG;case 35680:case 36300:case 36308:case 36293:return kG;case 36289:case 36303:case 36311:case 36292:return AG}}class jK{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.setValue=KG(Q.type)}}class vK{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=zG(Q.type)}}class yK{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,$){let W=this.seq;for(let Z=0,K=W.length;Z!==K;++Z){let H=W[Z];H.setValue(J,Q[H.id],$)}}}var NW=/(\w+)(\])?(\[|\.)?/g;function FK(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function _G(J,Q,$){let W=J.name,Z=W.length;NW.lastIndex=0;while(!0){let K=NW.exec(W),H=NW.lastIndex,X=K[1],Y=K[2]==="]",U=K[3];if(Y)X=X|0;if(U===void 0||U==="["&&H+2===Z){FK($,U===void 0?new jK(X,J,Q):new vK(X,J,Q));break}else{let q=$.map[X];if(q===void 0)q=new yK(X),FK($,q);$=q}}}class a7{constructor(J,Q){this.seq=[],this.map={};let $=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let K=0;K<$;++K){let H=J.getActiveUniform(Q,K),X=J.getUniformLocation(Q,H.name);_G(H,X,this)}let W=[],Z=[];for(let K of this.seq)if(K.type===J.SAMPLER_2D_SHADOW||K.type===J.SAMPLER_CUBE_SHADOW||K.type===J.SAMPLER_2D_ARRAY_SHADOW)W.push(K);else Z.push(K);if(W.length>0)this.seq=W.concat(Z)}setValue(J,Q,$,W){let Z=this.map[Q];if(Z!==void 0)Z.setValue(J,$,W)}setOptional(J,Q,$){let W=Q[$];if(W!==void 0)this.setValue(J,$,W)}static upload(J,Q,$,W){for(let Z=0,K=Q.length;Z!==K;++Z){let H=Q[Z],X=$[H.id];if(X.needsUpdate!==!1)H.setValue(J,X.value,W)}}static seqWithValue(J,Q){let $=[];for(let W=0,Z=J.length;W!==Z;++W){let K=J[W];if(K.id in Q)$.push(K)}return $}}function DK(J,Q,$){let W=J.createShader(Q);return J.shaderSource(W,$),J.compileShader(W),W}var PG=37297,CG=0;function wG(J,Q){let $=J.split(`
`),W=[],Z=Math.max(Q-6,0),K=Math.min(Q+6,$.length);for(let H=Z;H<K;H++){let X=H+1;W.push(`${X===Q?">":" "} ${X}: ${$[H]}`)}return W.join(`
`)}var RK=new n0;function TG(J){XJ._getMatrix(RK,XJ.workingColorSpace,J);let Q=`mat3( ${RK.elements.map(($)=>$.toFixed(4))} )`;switch(XJ.getTransfer(J)){case v$:return[Q,"LinearTransferOETF"];case zJ:return[Q,"sRGBTransferOETF"];default:return d0("WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function OK(J,Q,$){let W=J.getShaderParameter(Q,J.COMPILE_STATUS),K=(J.getShaderInfoLog(Q)||"").trim();if(W&&K==="")return"";let H=/ERROR: 0:(\d+)/.exec(K);if(H){let X=parseInt(H[1]);return $.toUpperCase()+`

`+K+`

`+wG(J.getShaderSource(Q),X)}else return K}function SG(J,Q){let $=TG(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${$[1]}( vec4( value.rgb * ${$[0]}, value.a ) );`,"}"].join(`
`)}var jG={[lQ]:"Linear",[uQ]:"Reinhard",[cQ]:"Cineon",[v7]:"ACESFilmic",[sQ]:"AgX",[iQ]:"Neutral",[nQ]:"Custom"};function vG(J,Q){let $=jG[Q];if($===void 0)return d0("WebGLProgram: Unsupported toneMapping:",Q),"vec3 "+J+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+J+"( vec3 color ) { return "+$+"ToneMapping( color ); }"}var QQ=new x;function yG(){XJ.getLuminanceCoefficients(QQ);let J=QQ.x.toFixed(4),Q=QQ.y.toFixed(4),$=QQ.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${$} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function fG(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(o7).join(`
`)}function hG(J){let Q=[];for(let $ in J){let W=J[$];if(W===!1)continue;Q.push("#define "+$+" "+W)}return Q.join(`
`)}function bG(J,Q){let $={},W=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let Z=0;Z<W;Z++){let K=J.getActiveAttrib(Q,Z),H=K.name,X=1;if(K.type===J.FLOAT_MAT2)X=2;if(K.type===J.FLOAT_MAT3)X=3;if(K.type===J.FLOAT_MAT4)X=4;$[H]={type:K.type,location:J.getAttribLocation(Q,H),locationSize:X}}return $}function o7(J){return J!==""}function VK(J,Q){let $=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_SUN_LIGHTS/g,Q.numSunLights).replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,$).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,Q.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows)}function LK(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var xG=/^[ \t]*#include +<([\w\d./]+)>/gm;function DW(J){return J.replace(xG,pG)}var gG=new Map;function pG(J,Q){let $=r0[Q];if($===void 0){let W=gG.get(Q);if(W!==void 0)$=r0[W],d0('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',Q,W);else throw Error("THREE.WebGLProgram: Can not resolve #include <"+Q+">")}return DW($)}var mG=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function MK(J){return J.replace(mG,dG)}function dG(J,Q,$,W){let Z="";for(let K=parseInt(Q);K<parseInt($);K++)Z+=W.replace(/\[\s*i\s*\]/g,"[ "+K+" ]").replace(/UNROLLED_LOOP_INDEX/g,K);return Z}function BK(J){let Q=`precision ${J.precision} float;
	precision ${J.precision} int;
	precision ${J.precision} sampler2D;
	precision ${J.precision} samplerCube;
	precision ${J.precision} sampler3D;
	precision ${J.precision} sampler2DArray;
	precision ${J.precision} sampler2DShadow;
	precision ${J.precision} samplerCubeShadow;
	precision ${J.precision} sampler2DArrayShadow;
	precision ${J.precision} isampler2D;
	precision ${J.precision} isampler3D;
	precision ${J.precision} isamplerCube;
	precision ${J.precision} isampler2DArray;
	precision ${J.precision} usampler2D;
	precision ${J.precision} usampler3D;
	precision ${J.precision} usamplerCube;
	precision ${J.precision} usampler2DArray;
	`;if(J.precision==="highp")Q+=`
#define HIGH_PRECISION`;else if(J.precision==="mediump")Q+=`
#define MEDIUM_PRECISION`;else if(J.precision==="lowp")Q+=`
#define LOW_PRECISION`;return Q}var lG={[S7]:"SHADOWMAP_TYPE_PCF",[G7]:"SHADOWMAP_TYPE_VSM"};function uG(J){return lG[J.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var cG={[E7]:"ENVMAP_TYPE_CUBE",[C8]:"ENVMAP_TYPE_CUBE",[y7]:"ENVMAP_TYPE_CUBE_UV"};function nG(J){if(J.envMap===!1)return"ENVMAP_TYPE_CUBE";return cG[J.envMapMode]||"ENVMAP_TYPE_CUBE"}var sG={[C8]:"ENVMAP_MODE_REFRACTION"};function iG(J){if(J.envMap===!1)return"ENVMAP_MODE_REFLECTION";return sG[J.envMapMode]||"ENVMAP_MODE_REFLECTION"}var oG={[wZ]:"ENVMAP_BLENDING_MULTIPLY",[TZ]:"ENVMAP_BLENDING_MIX",[SZ]:"ENVMAP_BLENDING_ADD"};function aG(J){if(J.envMap===!1)return"ENVMAP_BLENDING_NONE";return oG[J.combine]||"ENVMAP_BLENDING_NONE"}function rG(J){let Q=J.envMapCubeUVHeight;if(Q===null)return null;let $=Math.log2(Q)-2,W=1/Q;return{texelWidth:1/(3*Math.max(Math.pow(2,$),112)),texelHeight:W,maxMip:$}}function tG(J,Q,$,W){let Z=J.getContext(),K=$.defines,H=$.vertexShader,X=$.fragmentShader,Y=uG($),U=nG($),N=iG($),q=aG($),G=rG($),R=fG($),B=hG(K),z=Z.createProgram(),F,E,C=$.glslVersion?"#version "+$.glslVersion+`
`:"";if($.isRawShaderMaterial){if(F=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,B].filter(o7).join(`
`),F.length>0)F+=`
`;if(E=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,B].filter(o7).join(`
`),E.length>0)E+=`
`}else F=[BK($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,B,$.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",$.batching?"#define USE_BATCHING":"",$.batchingColor?"#define USE_BATCHING_COLOR":"",$.instancing?"#define USE_INSTANCING":"",$.instancingColor?"#define USE_INSTANCING_COLOR":"",$.instancingMorph?"#define USE_INSTANCING_MORPH":"",$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.map?"#define USE_MAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+N:"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.displacementMap?"#define USE_DISPLACEMENTMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.mapUv?"#define MAP_UV "+$.mapUv:"",$.alphaMapUv?"#define ALPHAMAP_UV "+$.alphaMapUv:"",$.lightMapUv?"#define LIGHTMAP_UV "+$.lightMapUv:"",$.aoMapUv?"#define AOMAP_UV "+$.aoMapUv:"",$.emissiveMapUv?"#define EMISSIVEMAP_UV "+$.emissiveMapUv:"",$.bumpMapUv?"#define BUMPMAP_UV "+$.bumpMapUv:"",$.normalMapUv?"#define NORMALMAP_UV "+$.normalMapUv:"",$.displacementMapUv?"#define DISPLACEMENTMAP_UV "+$.displacementMapUv:"",$.metalnessMapUv?"#define METALNESSMAP_UV "+$.metalnessMapUv:"",$.roughnessMapUv?"#define ROUGHNESSMAP_UV "+$.roughnessMapUv:"",$.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+$.anisotropyMapUv:"",$.clearcoatMapUv?"#define CLEARCOATMAP_UV "+$.clearcoatMapUv:"",$.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+$.clearcoatNormalMapUv:"",$.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+$.clearcoatRoughnessMapUv:"",$.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+$.iridescenceMapUv:"",$.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+$.iridescenceThicknessMapUv:"",$.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+$.sheenColorMapUv:"",$.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+$.sheenRoughnessMapUv:"",$.specularMapUv?"#define SPECULARMAP_UV "+$.specularMapUv:"",$.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+$.specularColorMapUv:"",$.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+$.specularIntensityMapUv:"",$.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+$.transmissionMapUv:"",$.thicknessMapUv?"#define THICKNESSMAP_UV "+$.thicknessMapUv:"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexNormals?"#define HAS_NORMAL":"",$.vertexColors?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.flatShading?"#define FLAT_SHADED":"",$.skinning?"#define USE_SKINNING":"",$.morphTargets?"#define USE_MORPHTARGETS":"",$.morphNormals&&$.flatShading===!1?"#define USE_MORPHNORMALS":"",$.morphColors?"#define USE_MORPHCOLORS":"",$.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+$.morphTextureStride:"",$.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+$.morphTargetsCount:"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+Y:"",$.sizeAttenuation?"#define USE_SIZEATTENUATION":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(o7).join(`
`),E=[BK($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,B,$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",$.map?"#define USE_MAP":"",$.matcap?"#define USE_MATCAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+U:"",$.envMap?"#define "+N:"",$.envMap?"#define "+q:"",G?"#define CUBEUV_TEXEL_WIDTH "+G.texelWidth:"",G?"#define CUBEUV_TEXEL_HEIGHT "+G.texelHeight:"",G?"#define CUBEUV_MAX_MIP "+G.maxMip+".0":"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoat?"#define USE_CLEARCOAT":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.dispersion?"#define USE_DISPERSION":"",$.retroreflection?"#define USE_RETROREFLECTION":"",$.iridescence?"#define USE_IRIDESCENCE":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaTest?"#define USE_ALPHATEST":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.sheen?"#define USE_SHEEN":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors||$.instancingColor?"#define USE_COLOR":"",$.vertexAlphas||$.batchingColor?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.gradientMap?"#define USE_GRADIENTMAP":"",$.flatShading?"#define FLAT_SHADED":"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+Y:"",$.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",$.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",$.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",$.toneMapping!==b9?"#define TONE_MAPPING":"",$.toneMapping!==b9?r0.tonemapping_pars_fragment:"",$.toneMapping!==b9?vG("toneMapping",$.toneMapping):"",$.dithering?"#define DITHERING":"",$.opaque?"#define OPAQUE":"",r0.colorspace_pars_fragment,SG("linearToOutputTexel",$.outputColorSpace),yG(),$.useDepthPacking?"#define DEPTH_PACKING "+$.depthPacking:"",`
`].filter(o7).join(`
`);if(H=DW(H),H=VK(H,$),H=LK(H,$),X=DW(X),X=VK(X,$),X=LK(X,$),H=MK(H),X=MK(X),$.isRawShaderMaterial!==!0)C=`#version 300 es
`,F=[R,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+F,E=["#define varying in",$.glslVersion===y$?"":"layout(location = 0) out highp vec4 pc_fragColor;",$.glslVersion===y$?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+E;let j=C+F+H,M=C+E+X,k=DK(Z,Z.VERTEX_SHADER,j),_=DK(Z,Z.FRAGMENT_SHADER,M);if(Z.attachShader(z,k),Z.attachShader(z,_),$.index0AttributeName!==void 0)Z.bindAttribLocation(z,0,$.index0AttributeName);else if($.hasPositionAttribute===!0)Z.bindAttribLocation(z,0,"position");Z.linkProgram(z);function P(h){if(J.debug.checkShaderErrors){let b=Z.getProgramInfoLog(z)||"",J0=Z.getShaderInfoLog(k)||"",v=Z.getShaderInfoLog(_)||"",n=b.trim(),Q0=J0.trim(),u=v.trim(),H0=!0,i=!0;if(Z.getProgramParameter(z,Z.LINK_STATUS)===!1)if(H0=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(Z,z,k,_);else{let $0=OK(Z,k,"vertex"),Z0=OK(Z,_,"fragment");m0("WebGLProgram: Shader Error "+Z.getError()+" - VALIDATE_STATUS "+Z.getProgramParameter(z,Z.VALIDATE_STATUS)+`

Material Name: `+h.name+`
Material Type: `+h.type+`

Program Info Log: `+n+`
`+$0+`
`+Z0)}else if(n!=="")d0("WebGLProgram: Program Info Log:",n);else if(Q0===""||u==="")i=!1;if(i)h.diagnostics={runnable:H0,programLog:n,vertexShader:{log:Q0,prefix:F},fragmentShader:{log:u,prefix:E}}}Z.deleteShader(k),Z.deleteShader(_),V=new a7(Z,z),I=bG(Z,z)}let V;this.getUniforms=function(){if(V===void 0)P(this);return V};let I;this.getAttributes=function(){if(I===void 0)P(this);return I};let c=$.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(c===!1)c=Z.getProgramParameter(z,PG);return c},this.destroy=function(){W.releaseStatesOfProgram(this),Z.deleteProgram(z),this.program=void 0},this.type=$.shaderType,this.name=$.shaderName,this.id=CG++,this.cacheKey=Q,this.usedTimes=1,this.program=z,this.vertexShader=k,this.fragmentShader=_,this}var eG=0;class fK{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J,Q,$){let W=this._getShaderCacheForMaterial(J);if(W.has(Q)===!1)W.add(Q),Q.usedTimes++;if(W.has($)===!1)W.add($),$.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let $ of Q)if($.usedTimes--,$.usedTimes===0)this.shaderCache.delete($.code);return this.materialCache.delete(J),this}getVertexShaderStage(J){return this._getShaderStage(J.vertexShader)}getFragmentShaderStage(J){return this._getShaderStage(J.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,$=Q.get(J);if($===void 0)$=new Set,Q.set(J,$);return $}_getShaderStage(J){let Q=this.shaderCache,$=Q.get(J);if($===void 0)$=new hK(J),Q.set(J,$);return $}}class hK{constructor(J){this.id=eG++,this.code=J,this.usedTimes=0}}function JN(J){return J===j8||J===y6||J===f6}function QN(J,Q,$,W,Z,K){let H=new g7,X=new fK,Y=new Set,U=[],N=new Map,q=W.logarithmicDepthBuffer,G=W.precision,R={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function B(V){if(Y.add(V),V===0)return"uv";return`uv${V}`}function z(V,I,c,h,b,J0){let v=h.fog,n=b.geometry,Q0=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?h.environment:null,u=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,H0=Q.get(V.envMap||Q0,u),i=!!H0&&H0.mapping===y7?H0.image.height:null,$0=R[V.type];if(V.precision!==null){if(G=W.getMaxPrecision(V.precision),G!==V.precision)d0("WebGLProgram.getParameters:",V.precision,"not supported, using",G,"instead.")}let Z0=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,g0=Z0!==void 0?Z0.length:0,f0=0;if(n.morphAttributes.position!==void 0)f0=1;if(n.morphAttributes.normal!==void 0)f0=2;if(n.morphAttributes.color!==void 0)f0=3;let RJ,o0,a,X0;if($0){let MJ=a9[$0];RJ=MJ.vertexShader,o0=MJ.fragmentShader}else{RJ=V.vertexShader,o0=V.fragmentShader;let MJ=X.getVertexShaderStage(V),qJ=X.getFragmentShaderStage(V);X.update(V,MJ,qJ),a=MJ.id,X0=qJ.id}let G0=J.getRenderTarget(),h0=J.state.buffers.depth.getReversed(),p0=b.isInstancedMesh===!0,y0=b.isBatchedMesh===!0,vJ=!!V.map,e0=!!V.matcap,$J=!!H0,DJ=!!V.aoMap,WJ=!!V.lightMap,SJ=!!V.bumpMap&&V.wireframe===!1,ZJ=!!V.normalMap,PJ=!!V.displacementMap,CJ=!!V.emissiveMap,AJ=!!V.metalnessMap,f=!!V.roughnessMap,pJ=V.anisotropy>0,l0=V.clearcoat>0,YJ=V.dispersion>0,L=V.retroreflectivity>0,D=V.iridescence>0,T=V.sheen>0,l=V.transmission>0,W0=pJ&&!!V.anisotropyMap,N0=l0&&!!V.clearcoatMap,R0=l0&&!!V.clearcoatNormalMap,o=l0&&!!V.clearcoatRoughnessMap,e=D&&!!V.iridescenceMap,k0=D&&!!V.iridescenceThicknessMap,j0=T&&!!V.sheenColorMap,V0=T&&!!V.sheenRoughnessMap,Y0=!!V.specularMap,b0=!!V.specularColorMap,x0=!!V.specularIntensityMap,KJ=l&&!!V.transmissionMap,w=l&&!!V.thicknessMap,q0=!!V.gradientMap,r=!!V.alphaMap,O0=V.alphaTest>0,A0=!!V.alphaHash,t=!!V.extensions,U0=b9;if(V.toneMapped){if(G0===null||G0.isXRRenderTarget===!0)U0=J.toneMapping}let u0={shaderID:$0,shaderType:V.type,shaderName:V.name,vertexShader:RJ,fragmentShader:o0,defines:V.defines,customVertexShaderID:a,customFragmentShaderID:X0,isRawShaderMaterial:V.isRawShaderMaterial===!0,glslVersion:V.glslVersion,precision:G,batching:y0,batchingColor:y0&&b._colorsTexture!==null,instancing:p0,instancingColor:p0&&b.instanceColor!==null,instancingMorph:p0&&b.morphTexture!==null,outputColorSpace:G0===null?J.outputColorSpace:G0.isXRRenderTarget===!0?G0.texture.colorSpace:XJ.workingColorSpace,alphaToCoverage:!!V.alphaToCoverage,map:vJ,matcap:e0,envMap:$J,envMapMode:$J&&H0.mapping,envMapCubeUVHeight:i,aoMap:DJ,lightMap:WJ,bumpMap:SJ,normalMap:ZJ,displacementMap:PJ,emissiveMap:CJ,normalMapObjectSpace:ZJ&&V.normalMapType===mZ,normalMapTangentSpace:ZJ&&V.normalMapType===S$,packedNormalMap:ZJ&&V.normalMapType===S$&&JN(V.normalMap.format),metalnessMap:AJ,roughnessMap:f,anisotropy:pJ,anisotropyMap:W0,clearcoat:l0,clearcoatMap:N0,clearcoatNormalMap:R0,clearcoatRoughnessMap:o,dispersion:YJ,retroreflection:L,iridescence:D,iridescenceMap:e,iridescenceThicknessMap:k0,sheen:T,sheenColorMap:j0,sheenRoughnessMap:V0,specularMap:Y0,specularColorMap:b0,specularIntensityMap:x0,transmission:l,transmissionMap:KJ,thicknessMap:w,gradientMap:q0,opaque:V.transparent===!1&&V.blending===j7&&V.alphaToCoverage===!1,alphaMap:r,alphaTest:O0,alphaHash:A0,combine:V.combine,mapUv:vJ&&B(V.map.channel),aoMapUv:DJ&&B(V.aoMap.channel),lightMapUv:WJ&&B(V.lightMap.channel),bumpMapUv:SJ&&B(V.bumpMap.channel),normalMapUv:ZJ&&B(V.normalMap.channel),displacementMapUv:PJ&&B(V.displacementMap.channel),emissiveMapUv:CJ&&B(V.emissiveMap.channel),metalnessMapUv:AJ&&B(V.metalnessMap.channel),roughnessMapUv:f&&B(V.roughnessMap.channel),anisotropyMapUv:W0&&B(V.anisotropyMap.channel),clearcoatMapUv:N0&&B(V.clearcoatMap.channel),clearcoatNormalMapUv:R0&&B(V.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:o&&B(V.clearcoatRoughnessMap.channel),iridescenceMapUv:e&&B(V.iridescenceMap.channel),iridescenceThicknessMapUv:k0&&B(V.iridescenceThicknessMap.channel),sheenColorMapUv:j0&&B(V.sheenColorMap.channel),sheenRoughnessMapUv:V0&&B(V.sheenRoughnessMap.channel),specularMapUv:Y0&&B(V.specularMap.channel),specularColorMapUv:b0&&B(V.specularColorMap.channel),specularIntensityMapUv:x0&&B(V.specularIntensityMap.channel),transmissionMapUv:KJ&&B(V.transmissionMap.channel),thicknessMapUv:w&&B(V.thicknessMap.channel),alphaMapUv:r&&B(V.alphaMap.channel),vertexTangents:!!n.attributes.tangent&&(ZJ||pJ),vertexNormals:!!n.attributes.normal,vertexColors:V.vertexColors,vertexAlphas:V.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!n.attributes.uv&&(vJ||r),fog:!!v,useFog:V.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:V.wireframe===!1&&(V.flatShading===!0||n.attributes.normal===void 0&&ZJ===!1&&(V.isMeshLambertMaterial||V.isMeshPhongMaterial||V.isMeshStandardMaterial||V.isMeshPhysicalMaterial)),sizeAttenuation:V.sizeAttenuation===!0,logarithmicDepthBuffer:q,reversedDepthBuffer:h0,skinning:b.isSkinnedMesh===!0,hasPositionAttribute:n.attributes.position!==void 0,morphTargets:n.morphAttributes.position!==void 0,morphNormals:n.morphAttributes.normal!==void 0,morphColors:n.morphAttributes.color!==void 0,morphTargetsCount:g0,morphTextureStride:f0,numSunLights:I.sun.length,numDirLights:I.directional.length,numPointLights:I.point.length,numSpotLights:I.spot.length,numSpotLightMaps:I.spotLightMap.length,numRectAreaLights:I.rectArea.length,numHemiLights:I.hemi.length,numSunLightShadows:I.sunShadowMap.length,numDirLightShadows:I.directionalShadowMap.length,numPointLightShadows:I.pointShadowMap.length,numSpotLightShadows:I.spotShadowMap.length,numSpotLightShadowsWithMaps:I.numSpotLightShadowsWithMaps,numLightProbes:I.numLightProbes,numLightProbeGrids:J0.length,numClippingPlanes:K.numPlanes,numClipIntersection:K.numIntersection,dithering:V.dithering,shadowMapEnabled:J.shadowMap.enabled&&c.length>0,shadowMapType:J.shadowMap.type,toneMapping:U0,decodeVideoTexture:vJ&&V.map.isVideoTexture===!0&&XJ.getTransfer(V.map.colorSpace)===zJ,decodeVideoTextureEmissive:CJ&&V.emissiveMap.isVideoTexture===!0&&XJ.getTransfer(V.emissiveMap.colorSpace)===zJ,premultipliedAlpha:V.premultipliedAlpha,doubleSided:V.side===C9,flipSided:V.side===Y9,useDepthPacking:V.depthPacking>=0,depthPacking:V.depthPacking||0,index0AttributeName:V.index0AttributeName,extensionClipCullDistance:t&&V.extensions.clipCullDistance===!0&&$.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(t&&V.extensions.multiDraw===!0||y0)&&$.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:$.has("KHR_parallel_shader_compile"),customProgramCacheKey:V.customProgramCacheKey()};return u0.vertexUv1s=Y.has(1),u0.vertexUv2s=Y.has(2),u0.vertexUv3s=Y.has(3),Y.clear(),u0}function F(V){let I=[];if(V.shaderID)I.push(V.shaderID);else I.push(V.customVertexShaderID),I.push(V.customFragmentShaderID);if(V.defines!==void 0)for(let c in V.defines)I.push(c),I.push(V.defines[c]);if(V.isRawShaderMaterial===!1)E(I,V),C(I,V),I.push(J.outputColorSpace);return I.push(V.customProgramCacheKey),I.join()}function E(V,I){V.push(I.precision),V.push(I.outputColorSpace),V.push(I.envMapMode),V.push(I.envMapCubeUVHeight),V.push(I.mapUv),V.push(I.alphaMapUv),V.push(I.lightMapUv),V.push(I.aoMapUv),V.push(I.bumpMapUv),V.push(I.normalMapUv),V.push(I.displacementMapUv),V.push(I.emissiveMapUv),V.push(I.metalnessMapUv),V.push(I.roughnessMapUv),V.push(I.anisotropyMapUv),V.push(I.clearcoatMapUv),V.push(I.clearcoatNormalMapUv),V.push(I.clearcoatRoughnessMapUv),V.push(I.iridescenceMapUv),V.push(I.iridescenceThicknessMapUv),V.push(I.sheenColorMapUv),V.push(I.sheenRoughnessMapUv),V.push(I.specularMapUv),V.push(I.specularColorMapUv),V.push(I.specularIntensityMapUv),V.push(I.transmissionMapUv),V.push(I.thicknessMapUv),V.push(I.combine),V.push(I.fogExp2),V.push(I.sizeAttenuation),V.push(I.morphTargetsCount),V.push(I.morphAttributeCount),V.push(I.numSunLights),V.push(I.numDirLights),V.push(I.numPointLights),V.push(I.numSpotLights),V.push(I.numSpotLightMaps),V.push(I.numHemiLights),V.push(I.numRectAreaLights),V.push(I.numSunLightShadows),V.push(I.numDirLightShadows),V.push(I.numPointLightShadows),V.push(I.numSpotLightShadows),V.push(I.numSpotLightShadowsWithMaps),V.push(I.numLightProbes),V.push(I.shadowMapType),V.push(I.toneMapping),V.push(I.numClippingPlanes),V.push(I.numClipIntersection),V.push(I.depthPacking)}function C(V,I){if(H.disableAll(),I.instancing)H.enable(0);if(I.instancingColor)H.enable(1);if(I.instancingMorph)H.enable(2);if(I.matcap)H.enable(3);if(I.envMap)H.enable(4);if(I.normalMapObjectSpace)H.enable(5);if(I.normalMapTangentSpace)H.enable(6);if(I.clearcoat)H.enable(7);if(I.iridescence)H.enable(8);if(I.alphaTest)H.enable(9);if(I.vertexColors)H.enable(10);if(I.vertexAlphas)H.enable(11);if(I.vertexUv1s)H.enable(12);if(I.vertexUv2s)H.enable(13);if(I.vertexUv3s)H.enable(14);if(I.vertexTangents)H.enable(15);if(I.anisotropy)H.enable(16);if(I.alphaHash)H.enable(17);if(I.batching)H.enable(18);if(I.dispersion)H.enable(19);if(I.retroreflection)H.enable(24);if(I.batchingColor)H.enable(20);if(I.gradientMap)H.enable(21);if(I.packedNormalMap)H.enable(22);if(I.vertexNormals)H.enable(23);if(V.push(H.mask),H.disableAll(),I.fog)H.enable(0);if(I.useFog)H.enable(1);if(I.flatShading)H.enable(2);if(I.logarithmicDepthBuffer)H.enable(3);if(I.reversedDepthBuffer)H.enable(4);if(I.skinning)H.enable(5);if(I.morphTargets)H.enable(6);if(I.morphNormals)H.enable(7);if(I.morphColors)H.enable(8);if(I.premultipliedAlpha)H.enable(9);if(I.shadowMapEnabled)H.enable(10);if(I.doubleSided)H.enable(11);if(I.flipSided)H.enable(12);if(I.useDepthPacking)H.enable(13);if(I.dithering)H.enable(14);if(I.transmission)H.enable(15);if(I.sheen)H.enable(16);if(I.opaque)H.enable(17);if(I.pointsUvs)H.enable(18);if(I.decodeVideoTexture)H.enable(19);if(I.decodeVideoTextureEmissive)H.enable(20);if(I.alphaToCoverage)H.enable(21);if(I.numLightProbeGrids>0)H.enable(22);if(I.hasPositionAttribute)H.enable(23);V.push(H.mask)}function j(V){let I=R[V.type],c;if(I){let h=a9[I];c=eZ.clone(h.uniforms)}else c=V.uniforms;return c}function M(V,I){let c=N.get(I);if(c!==void 0)++c.usedTimes;else c=new tG(J,I,V,Z),U.push(c),N.set(I,c);return c}function k(V){if(--V.usedTimes===0){let I=U.indexOf(V);U[I]=U[U.length-1],U.pop(),N.delete(V.cacheKey),V.destroy()}}function _(V){X.remove(V)}function P(){X.dispose()}return{getParameters:z,getProgramCacheKey:F,getUniforms:j,acquireProgram:M,releaseProgram:k,releaseShaderCache:_,programs:U,dispose:P}}function $N(){let J=new WeakMap;function Q(H){return J.has(H)}function $(H){let X=J.get(H);if(X===void 0)X={},J.set(H,X);return X}function W(H){J.delete(H)}function Z(H,X,Y){J.get(H)[X]=Y}function K(){J=new WeakMap}return{has:Q,get:$,remove:W,update:Z,dispose:K}}function WN(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.materialVariant!==Q.materialVariant)return J.materialVariant-Q.materialVariant;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function IK(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function kK(){let J=[],Q=0,$=[],W=[],Z=[];function K(){Q=0,$.length=0,W.length=0,Z.length=0}function H(G){let R=0;if(G.isInstancedMesh)R+=2;if(G.isSkinnedMesh)R+=1;return R}function X(G,R,B,z,F,E){let C=J[Q];if(C===void 0)C={id:G.id,object:G,geometry:R,material:B,materialVariant:H(G),groupOrder:z,renderOrder:G.renderOrder,z:F,group:E},J[Q]=C;else C.id=G.id,C.object=G,C.geometry=R,C.material=B,C.materialVariant=H(G),C.groupOrder=z,C.renderOrder=G.renderOrder,C.z=F,C.group=E;return Q++,C}function Y(G,R,B,z,F,E,C){if(C.reversedDepth===!0)F=-F;let j=X(G,R,B,z,F,E);if(B.transmission>0)W.push(j);else if(B.transparent===!0)Z.push(j);else $.push(j)}function U(G,R,B,z,F,E){let C=X(G,R,B,z,F,E);if(B.transmission>0)W.unshift(C);else if(B.transparent===!0)Z.unshift(C);else $.unshift(C)}function N(G,R){if($.length>1)$.sort(G||WN);if(W.length>1)W.sort(R||IK);if(Z.length>1)Z.sort(R||IK)}function q(){for(let G=Q,R=J.length;G<R;G++){let B=J[G];if(B.id===null)break;B.id=null,B.object=null,B.geometry=null,B.material=null,B.group=null}}return{opaque:$,transmissive:W,transparent:Z,init:K,push:Y,unshift:U,finish:q,sort:N}}function ZN(){let J=new WeakMap;function Q(W,Z){let K=J.get(W),H;if(K===void 0)H=new kK,J.set(W,[H]);else if(Z>=K.length)H=new kK,K.push(H);else H=K[Z];return H}function $(){J=new WeakMap}return{get:Q,dispose:$}}function KN(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={direction:new x,color:new t0};break;case"SpotLight":$={position:new x,direction:new x,color:new t0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":$={position:new x,color:new t0,distance:0,decay:0};break;case"HemisphereLight":$={direction:new x,skyColor:new t0,groundColor:new t0};break;case"RectAreaLight":$={color:new t0,position:new x,halfWidth:new x,halfHeight:new x};break}return J[Q.id]=$,$}}}function HN(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new JJ};break;case"SpotLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new JJ};break;case"PointLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new JJ,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=$,$}}}var XN=0;function YN(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function UN(J){let Q=new KN,$=HN(),W={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let U=0;U<9;U++)W.probe.push(new x);let Z=new x,K=new LJ,H=new LJ;function X(U){let N=0,q=0,G=0;for(let b=0;b<9;b++)W.probe[b].set(0,0,0);let R=0,B=0,z=0,F=0,E=0,C=0,j=0,M=0,k=0,_=0,P=0,V=0,I=0,c=0;U.sort(YN);for(let b=0,J0=U.length;b<J0;b++){let v=U[b],n=v.color,Q0=v.intensity,u=v.distance,H0=null;if(v.shadow&&v.shadow.map)if(v.shadow.map.texture.format===j8)H0=v.shadow.map.texture;else H0=v.shadow.map.depthTexture||v.shadow.map.texture;if(v.isAmbientLight)N+=n.r*Q0,q+=n.g*Q0,G+=n.b*Q0;else if(v.isLightProbe){for(let i=0;i<9;i++)W.probe[i].addScaledVector(v.sh.coefficients[i],Q0);c++}else if(v.isSunLight){let i=Q.get(v);if(i.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){let $0=v.shadow,Z0=$.get(v);Z0.shadowIntensity=$0.intensity,Z0.shadowBias=$0.bias,Z0.shadowNormalBias=$0.normalBias,Z0.shadowRadius=$0.radius,Z0.shadowMapSize.copy($0.mapSize).multiply($0.getFrameExtents()),W.sunShadow[B]=Z0,W.sunShadowMap[B]=H0;let g0=$0.getViewportCount();for(let f0=0;f0<g0;f0++)W.sunShadowMatrix[z+f0]=$0.getMatrix(f0),W.sunShadowCascade[z+f0]=$0._cascadeData[f0];z+=g0,B++}W.sun[R]=i,R++}else if(v.isDirectionalLight){let i=Q.get(v);if(i.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){let $0=v.shadow,Z0=$.get(v);Z0.shadowIntensity=$0.intensity,Z0.shadowBias=$0.bias,Z0.shadowNormalBias=$0.normalBias,Z0.shadowRadius=$0.radius,Z0.shadowMapSize=$0.mapSize,W.directionalShadow[F]=Z0,W.directionalShadowMap[F]=H0,W.directionalShadowMatrix[F]=v.shadow.matrix,k++}W.directional[F]=i,F++}else if(v.isSpotLight){let i=Q.get(v);i.position.setFromMatrixPosition(v.matrixWorld),i.color.copy(n).multiplyScalar(Q0),i.distance=u,i.coneCos=Math.cos(v.angle),i.penumbraCos=Math.cos(v.angle*(1-v.penumbra)),i.decay=v.decay,W.spot[C]=i;let $0=v.shadow;if(v.map){if(W.spotLightMap[V]=v.map,V++,$0.updateMatrices(v),v.castShadow)I++}if(W.spotLightMatrix[C]=$0.matrix,v.castShadow){let Z0=$.get(v);Z0.shadowIntensity=$0.intensity,Z0.shadowBias=$0.bias,Z0.shadowNormalBias=$0.normalBias,Z0.shadowRadius=$0.radius,Z0.shadowMapSize=$0.mapSize,W.spotShadow[C]=Z0,W.spotShadowMap[C]=H0,P++}C++}else if(v.isRectAreaLight){let i=Q.get(v);i.color.copy(n).multiplyScalar(Q0),i.halfWidth.set(v.width*0.5,0,0),i.halfHeight.set(0,v.height*0.5,0),W.rectArea[j]=i,j++}else if(v.isPointLight){let i=Q.get(v);if(i.color.copy(v.color).multiplyScalar(v.intensity),i.distance=v.distance,i.decay=v.decay,v.castShadow){let $0=v.shadow,Z0=$.get(v);Z0.shadowIntensity=$0.intensity,Z0.shadowBias=$0.bias,Z0.shadowNormalBias=$0.normalBias,Z0.shadowRadius=$0.radius,Z0.shadowMapSize=$0.mapSize,Z0.shadowCameraNear=$0.camera.near,Z0.shadowCameraFar=$0.camera.far,W.pointShadow[E]=Z0,W.pointShadowMap[E]=H0,W.pointShadowMatrix[E]=v.shadow.matrix,_++}W.point[E]=i,E++}else if(v.isHemisphereLight){let i=Q.get(v);i.skyColor.copy(v.color).multiplyScalar(Q0),i.groundColor.copy(v.groundColor).multiplyScalar(Q0),W.hemi[M]=i,M++}}if(j>0)if(J.has("OES_texture_float_linear")===!0)W.rectAreaLTC1=I0.LTC_FLOAT_1,W.rectAreaLTC2=I0.LTC_FLOAT_2;else W.rectAreaLTC1=I0.LTC_HALF_1,W.rectAreaLTC2=I0.LTC_HALF_2;W.ambient[0]=N,W.ambient[1]=q,W.ambient[2]=G;let h=W.hash;if(h.sunLength!==R||h.directionalLength!==F||h.pointLength!==E||h.spotLength!==C||h.rectAreaLength!==j||h.hemiLength!==M||h.numSunShadows!==B||h.numDirectionalShadows!==k||h.numPointShadows!==_||h.numSpotShadows!==P||h.numSpotMaps!==V||h.numLightProbes!==c)W.sun.length=R,W.directional.length=F,W.spot.length=C,W.rectArea.length=j,W.point.length=E,W.hemi.length=M,W.sunShadow.length=B,W.sunShadowMap.length=B,W.sunShadowMatrix.length=z,W.sunShadowCascade.length=z,W.directionalShadow.length=k,W.directionalShadowMap.length=k,W.directionalShadowMatrix.length=k,W.pointShadow.length=_,W.pointShadowMap.length=_,W.pointShadowMatrix.length=_,W.spotShadow.length=P,W.spotShadowMap.length=P,W.spotLightMatrix.length=P+V-I,W.spotLightMap.length=V,W.numSpotLightShadowsWithMaps=I,W.numLightProbes=c,h.sunLength=R,h.directionalLength=F,h.pointLength=E,h.spotLength=C,h.rectAreaLength=j,h.hemiLength=M,h.numSunShadows=B,h.numDirectionalShadows=k,h.numPointShadows=_,h.numSpotShadows=P,h.numSpotMaps=V,h.numLightProbes=c,W.version=XN++}function Y(U,N){let q=0,G=0,R=0,B=0,z=0,F=0,E=N.matrixWorldInverse;for(let C=0,j=U.length;C<j;C++){let M=U[C];if(M.isSunLight){let k=W.sun[q];k.direction.setFromMatrixPosition(M.matrixWorld),k.direction.transformDirection(E),q++}else if(M.isDirectionalLight){let k=W.directional[G];k.direction.setFromMatrixPosition(M.matrixWorld),Z.setFromMatrixPosition(M.target.matrixWorld),k.direction.sub(Z),k.direction.transformDirection(E),G++}else if(M.isSpotLight){let k=W.spot[B];k.position.setFromMatrixPosition(M.matrixWorld),k.position.applyMatrix4(E),k.direction.setFromMatrixPosition(M.matrixWorld),Z.setFromMatrixPosition(M.target.matrixWorld),k.direction.sub(Z),k.direction.transformDirection(E),B++}else if(M.isRectAreaLight){let k=W.rectArea[z];k.position.setFromMatrixPosition(M.matrixWorld),k.position.applyMatrix4(E),H.identity(),K.copy(M.matrixWorld),K.premultiply(E),H.extractRotation(K),k.halfWidth.set(M.width*0.5,0,0),k.halfHeight.set(0,M.height*0.5,0),k.halfWidth.applyMatrix4(H),k.halfHeight.applyMatrix4(H),z++}else if(M.isPointLight){let k=W.point[R];k.position.setFromMatrixPosition(M.matrixWorld),k.position.applyMatrix4(E),R++}else if(M.isHemisphereLight){let k=W.hemi[F];k.direction.setFromMatrixPosition(M.matrixWorld),k.direction.transformDirection(E),F++}}}return{setup:X,setupView:Y,state:W}}function AK(J){let Q=new UN(J),$=[],W=[],Z=[];function K(G){q.camera=G,$.length=0,W.length=0,Z.length=0}function H(G){$.push(G)}function X(G){W.push(G)}function Y(G){Z.push(G)}function U(){Q.setup($)}function N(G){Q.setupView($,G)}let q={lightsArray:$,shadowsArray:W,lightProbeGridArray:Z,camera:null,lights:Q,transmissionRenderTarget:{},textureUnits:0};return{init:K,state:q,setupLights:U,setupLightsView:N,pushLight:H,pushShadow:X,pushLightProbeGrid:Y}}function GN(J){let Q=new WeakMap;function $(Z,K=0){let H=Q.get(Z),X;if(H===void 0)X=new AK(J),Q.set(Z,[X]);else if(K>=H.length)X=new AK(J),H.push(X);else X=H[K];return X}function W(){Q=new WeakMap}return{get:$,dispose:W}}var NN=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qN=`uniform sampler2D shadow_pass;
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
}`,EN=[new x(1,0,0),new x(-1,0,0),new x(0,1,0),new x(0,-1,0),new x(0,0,1),new x(0,0,-1)],FN=[new x(0,-1,0),new x(0,-1,0),new x(0,0,1),new x(0,0,-1),new x(0,-1,0),new x(0,-1,0)],zK=new LJ,i7=new x,qW=new x;function DN(J,Q,$){let W=new d7,Z=new JJ,K=new JJ,H=new TJ,X=new l$,Y=new u$,U={},N=$.maxTextureSize,q={[N7]:Y9,[Y9]:N7,[C9]:C9},G=new T9({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new JJ},radius:{value:4}},vertexShader:NN,fragmentShader:qN}),R=G.clone();R.defines.HORIZONTAL_PASS=1;let B=new w9;B.setAttribute("position",new P9(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let z=new w0(B,G),F=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=S7;let E=this.type;this.render=function(_,P,V){if(F.enabled===!1)return;if(F.autoUpdate===!1&&F.needsUpdate===!1)return;if(_.length===0)return;if(this.type===A6)d0("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=S7;let I=J.getRenderTarget(),c=J.getActiveCubeFace(),h=J.getActiveMipmapLevel(),b=J.state;if(b.setBlending(n9),b.buffers.depth.getReversed()===!0)b.buffers.color.setClear(0,0,0,0);else b.buffers.color.setClear(1,1,1,1);b.buffers.depth.setTest(!0),b.setScissorTest(!1);let J0=E!==this.type;if(J0)P.traverse(function(v){if(v.material)if(Array.isArray(v.material))v.material.forEach((n)=>n.needsUpdate=!0);else v.material.needsUpdate=!0});for(let v=0,n=_.length;v<n;v++){let Q0=_[v],u=Q0.shadow;if(u===void 0){d0("WebGLShadowMap:",Q0,"has no shadow.");continue}if(u.autoUpdate===!1&&u.needsUpdate===!1)continue;Z.copy(u.mapSize);let H0=u.getFrameExtents();if(Z.multiply(H0),K.copy(u.mapSize),Z.x>N||Z.y>N){if(Z.x>N)K.x=Math.floor(N/H0.x),Z.x=K.x*H0.x,u.mapSize.x=K.x;if(Z.y>N)K.y=Math.floor(N/H0.y),Z.y=K.y*H0.y,u.mapSize.y=K.y}let i=J.state.buffers.depth.getReversed();if(u.camera._reversedDepth=i,u.map===null||J0===!0){if(u.map!==null){if(u.map.depthTexture!==null)u.map.depthTexture.dispose(),u.map.depthTexture=null;u.map.dispose()}if(this.type===G7){if(Q0.isPointLight){d0("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}u.map=new O9(Z.x,Z.y,{format:j8,type:s9,minFilter:U9,magFilter:U9,generateMipmaps:!1}),u.map.texture.name=Q0.name+".shadowMap",u.map.depthTexture=new h8(Z.x,Z.y,X8),u.map.depthTexture.name=Q0.name+".shadowMapDepth",u.map.depthTexture.format=T8,u.map.depthTexture.compareFunction=null,u.map.depthTexture.minFilter=D8,u.map.depthTexture.magFilter=D8}else{if(Q0.isPointLight)u.map=new RW(Z.x),u.map.depthTexture=new p$(Z.x,R8);else u.map=new O9(Z.x,Z.y),u.map.depthTexture=new h8(Z.x,Z.y,R8);if(u.map.depthTexture.name=Q0.name+".shadowMap",u.map.depthTexture.format=T8,this.type===S7)u.map.depthTexture.compareFunction=i?b6:h6,u.map.depthTexture.minFilter=U9,u.map.depthTexture.magFilter=U9;else u.map.depthTexture.compareFunction=null,u.map.depthTexture.minFilter=D8,u.map.depthTexture.magFilter=D8}u.camera.updateProjectionMatrix()}if(u.map.isWebGLCubeRenderTarget!==!0&&(u.map.width!==Z.x||u.map.height!==Z.y))u.map.setSize(Z.x,Z.y);let $0=u.map.isWebGLCubeRenderTarget?6:u.getViewportCount();if(Q0.isPointLight!==!0)u.updateMatrices(Q0,V);for(let Z0=0;Z0<$0;Z0++){let g0=u.getCamera(Z0);if(Q0.isPointLight){let{camera:f0,matrix:RJ}=u,o0=Q0.distance||f0.far;if(o0!==f0.far)f0.far=o0,f0.updateProjectionMatrix();i7.setFromMatrixPosition(Q0.matrixWorld),f0.position.copy(i7),qW.copy(f0.position),qW.add(EN[Z0]),f0.up.copy(FN[Z0]),f0.lookAt(qW),f0.updateMatrixWorld(),RJ.makeTranslation(-i7.x,-i7.y,-i7.z),zK.multiplyMatrices(f0.projectionMatrix,f0.matrixWorldInverse),u._frustum.setFromProjectionMatrix(zK,f0.coordinateSystem,f0.reversedDepth)}if(u.map.isWebGLCubeRenderTarget)J.setRenderTarget(u.map,Z0),J.clear();else{if(Z0===0)J.setRenderTarget(u.map),J.clear();let f0=u.getViewport(Z0);H.set(K.x*f0.x,K.y*f0.y,K.x*f0.z,K.y*f0.w),b.viewport(H)}W=u.getFrustum(Z0),M(P,V,g0,Q0,this.type)}if(u.isPointLightShadow!==!0&&this.type===G7)C(u,V);u.needsUpdate=!1}E=this.type,F.needsUpdate=!1,J.setRenderTarget(I,c,h)};function C(_,P){let V=Q.update(z);if(G.defines.VSM_SAMPLES!==_.blurSamples)G.defines.VSM_SAMPLES=_.blurSamples,R.defines.VSM_SAMPLES=_.blurSamples,G.needsUpdate=!0,R.needsUpdate=!0;if(_.mapPass===null)_.mapPass=new O9(Z.x,Z.y,{format:j8,type:s9});else if(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)_.mapPass.setSize(_.map.width,_.map.height);G.uniforms.shadow_pass.value=_.map.depthTexture,G.uniforms.resolution.value.set(_.map.width,_.map.height),G.uniforms.radius.value=_.radius,J.setRenderTarget(_.mapPass),J.clear(),J.renderBufferDirect(P,null,V,G,z,null),R.uniforms.shadow_pass.value=_.mapPass.texture,R.uniforms.resolution.value.set(_.map.width,_.map.height),R.uniforms.radius.value=_.radius,J.setRenderTarget(_.map),J.clear(),J.renderBufferDirect(P,null,V,R,z,null)}function j(_,P,V,I){let c=null,h=V.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(h!==void 0)c=h;else if(c=V.isPointLight===!0?Y:X,J.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let b=c.uuid,J0=P.uuid,v=U[b];if(v===void 0)v={},U[b]=v;let n=v[J0];if(n===void 0)n=c.clone(),v[J0]=n,P.addEventListener("dispose",k);c=n}if(c.visible=P.visible,c.wireframe=P.wireframe,I===G7)c.side=P.shadowSide!==null?P.shadowSide:P.side;else c.side=P.shadowSide!==null?P.shadowSide:q[P.side];if(c.alphaMap=P.alphaMap,c.alphaTest=P.alphaToCoverage===!0?0.5:P.alphaTest,c.map=P.map,c.clipShadows=P.clipShadows,c.clippingPlanes=P.clippingPlanes,c.clipIntersection=P.clipIntersection,c.displacementMap=P.displacementMap,c.displacementScale=P.displacementScale,c.displacementBias=P.displacementBias,c.wireframeLinewidth=P.wireframeLinewidth,c.linewidth=P.linewidth,V.isPointLight===!0&&c.isMeshDistanceMaterial===!0){let b=J.properties.get(c);b.light=V}return c}function M(_,P,V,I,c){if(_.visible===!1)return;if(_.layers.test(P.layers)&&(_.isMesh||_.isLine||_.isPoints)){if((_.castShadow||_.receiveShadow&&c===G7)&&(!_.frustumCulled||_.intersectsFrustum(W))){_.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,_.matrixWorld);let J0=Q.update(_),v=_.material;if(Array.isArray(v)){let n=J0.groups;for(let Q0=0,u=n.length;Q0<u;Q0++){let H0=n[Q0],i=v[H0.materialIndex];if(i&&i.visible){let $0=j(_,i,I,c);_.onBeforeShadow(J,_,P,V,J0,$0,H0),J.renderBufferDirect(V,null,J0,$0,_,H0),_.onAfterShadow(J,_,P,V,J0,$0,H0)}}}else if(v.visible){let n=j(_,v,I,c);_.onBeforeShadow(J,_,P,V,J0,n,null),J.renderBufferDirect(V,null,J0,n,_,null),_.onAfterShadow(J,_,P,V,J0,n,null)}}}let b=_.children;for(let J0=0,v=b.length;J0<v;J0++)M(b[J0],P,V,I,c)}function k(_){_.target.removeEventListener("dispose",k);for(let V in U){let I=U[V],c=_.target.uuid;if(c in I)I[c].dispose(),delete I[c]}}}function RN(J,Q){function $(){let w=!1,q0=new TJ,r=null,O0=new TJ(0,0,0,0);return{setMask:function(A0){if(r!==A0&&!w)J.colorMask(A0,A0,A0,A0),r=A0},setLocked:function(A0){w=A0},setClear:function(A0,t,U0,u0,MJ){if(MJ===!0)A0*=u0,t*=u0,U0*=u0;if(q0.set(A0,t,U0,u0),O0.equals(q0)===!1)J.clearColor(A0,t,U0,u0),O0.copy(q0)},reset:function(){w=!1,r=null,O0.set(-1,0,0,0)}}}function W(){let w=!1,q0=!1,r=null,O0=null,A0=null;return{setReversed:function(t){if(q0!==t){let U0=Q.get("EXT_clip_control");if(t)U0.clipControlEXT(U0.LOWER_LEFT_EXT,U0.ZERO_TO_ONE_EXT);else U0.clipControlEXT(U0.LOWER_LEFT_EXT,U0.NEGATIVE_ONE_TO_ONE_EXT);q0=t;let u0=A0;A0=null,this.setClear(u0)}},getReversed:function(){return q0},setTest:function(t){if(t)G0(J.DEPTH_TEST);else h0(J.DEPTH_TEST)},setMask:function(t){if(r!==t&&!w)J.depthMask(t),r=t},setFunc:function(t){if(q0)t=rZ[t];if(O0!==t){switch(t){case IZ:J.depthFunc(J.NEVER);break;case kZ:J.depthFunc(J.ALWAYS);break;case AZ:J.depthFunc(J.LESS);break;case dQ:J.depthFunc(J.LEQUAL);break;case zZ:J.depthFunc(J.EQUAL);break;case _Z:J.depthFunc(J.GEQUAL);break;case PZ:J.depthFunc(J.GREATER);break;case CZ:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}O0=t}},setLocked:function(t){w=t},setClear:function(t){if(A0!==t){if(A0=t,q0)t=1-t;J.clearDepth(t)}},reset:function(){w=!1,r=null,O0=null,A0=null,q0=!1}}}function Z(){let w=!1,q0=null,r=null,O0=null,A0=null,t=null,U0=null,u0=null,MJ=null;return{setTest:function(qJ){if(!w)if(qJ)G0(J.STENCIL_TEST);else h0(J.STENCIL_TEST)},setMask:function(qJ){if(q0!==qJ&&!w)J.stencilMask(qJ),q0=qJ},setFunc:function(qJ,L9,M9){if(r!==qJ||O0!==L9||A0!==M9)J.stencilFunc(qJ,L9,M9),r=qJ,O0=L9,A0=M9},setOp:function(qJ,L9,M9){if(t!==qJ||U0!==L9||u0!==M9)J.stencilOp(qJ,L9,M9),t=qJ,U0=L9,u0=M9},setLocked:function(qJ){w=qJ},setClear:function(qJ){if(MJ!==qJ)J.clearStencil(qJ),MJ=qJ},reset:function(){w=!1,q0=null,r=null,O0=null,A0=null,t=null,U0=null,u0=null,MJ=null}}}let K=new $,H=new W,X=new Z,Y=new WeakMap,U=new WeakMap,N={},q={},G={},R=new WeakMap,B=[],z=null,F=!1,E=null,C=null,j=null,M=null,k=null,_=null,P=null,V=new t0(0,0,0),I=0,c=!1,h=null,b=null,J0=null,v=null,n=null,Q0=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),u=!1,H0=0,i=J.getParameter(J.VERSION);if(i.indexOf("WebGL")!==-1)H0=parseFloat(/^WebGL (\d)/.exec(i)[1]),u=H0>=1;else if(i.indexOf("OpenGL ES")!==-1)H0=parseFloat(/^OpenGL ES (\d)/.exec(i)[1]),u=H0>=2;let $0=null,Z0={},g0=J.getParameter(J.SCISSOR_BOX),f0=J.getParameter(J.VIEWPORT),RJ=new TJ().fromArray(g0),o0=new TJ().fromArray(f0);function a(w,q0,r,O0){let A0=new Uint8Array(4),t=J.createTexture();J.bindTexture(w,t),J.texParameteri(w,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(w,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let U0=0;U0<r;U0++)if(w===J.TEXTURE_3D||w===J.TEXTURE_2D_ARRAY)J.texImage3D(q0,0,J.RGBA,1,1,O0,0,J.RGBA,J.UNSIGNED_BYTE,A0);else J.texImage2D(q0+U0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,A0);return t}let X0={};X0[J.TEXTURE_2D]=a(J.TEXTURE_2D,J.TEXTURE_2D,1),X0[J.TEXTURE_CUBE_MAP]=a(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),X0[J.TEXTURE_2D_ARRAY]=a(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),X0[J.TEXTURE_3D]=a(J.TEXTURE_3D,J.TEXTURE_3D,1,1),K.setClear(0,0,0,1),H.setClear(1),X.setClear(0),G0(J.DEPTH_TEST),H.setFunc(dQ),SJ(!1),ZJ(xQ),G0(J.CULL_FACE),DJ(n9);function G0(w){if(N[w]!==!0)J.enable(w),N[w]=!0}function h0(w){if(N[w]!==!1)J.disable(w),N[w]=!1}function p0(w,q0){if(G[w]!==q0){if(J.bindFramebuffer(w,q0),G[w]=q0,w===J.DRAW_FRAMEBUFFER)G[J.FRAMEBUFFER]=q0;if(w===J.FRAMEBUFFER)G[J.DRAW_FRAMEBUFFER]=q0;return!0}return!1}function y0(w,q0){let r=B,O0=!1;if(w){if(r=R.get(q0),r===void 0)r=[],R.set(q0,r);let A0=w.textures;if(r.length!==A0.length||r[0]!==J.COLOR_ATTACHMENT0){for(let t=0,U0=A0.length;t<U0;t++)r[t]=J.COLOR_ATTACHMENT0+t;r.length=A0.length,O0=!0}}else if(r[0]!==J.BACK)r[0]=J.BACK,O0=!0;if(O0)J.drawBuffers(r)}function vJ(w){if(z!==w)return J.useProgram(w),z=w,!0;return!1}let e0={[q7]:J.FUNC_ADD,[WZ]:J.FUNC_SUBTRACT,[ZZ]:J.FUNC_REVERSE_SUBTRACT};e0[KZ]=J.MIN,e0[HZ]=J.MAX;let $J={[XZ]:J.ZERO,[YZ]:J.ONE,[UZ]:J.SRC_COLOR,[NZ]:J.SRC_ALPHA,[OZ]:J.SRC_ALPHA_SATURATE,[DZ]:J.DST_COLOR,[EZ]:J.DST_ALPHA,[GZ]:J.ONE_MINUS_SRC_COLOR,[qZ]:J.ONE_MINUS_SRC_ALPHA,[RZ]:J.ONE_MINUS_DST_COLOR,[FZ]:J.ONE_MINUS_DST_ALPHA,[VZ]:J.CONSTANT_COLOR,[LZ]:J.ONE_MINUS_CONSTANT_COLOR,[MZ]:J.CONSTANT_ALPHA,[BZ]:J.ONE_MINUS_CONSTANT_ALPHA};function DJ(w,q0,r,O0,A0,t,U0,u0,MJ,qJ){if(w===n9){if(F===!0)h0(J.BLEND),F=!1;return}if(F===!1)G0(J.BLEND),F=!0;if(w!==$Z){if(w!==E||qJ!==c){if(C!==q7||k!==q7)J.blendEquation(J.FUNC_ADD),C=q7,k=q7;if(qJ)switch(w){case j7:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case gQ:J.blendFunc(J.ONE,J.ONE);break;case pQ:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case mQ:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:m0("WebGLState: Invalid blending: ",w);break}else switch(w){case j7:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case gQ:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case pQ:m0("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mQ:m0("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:m0("WebGLState: Invalid blending: ",w);break}j=null,M=null,_=null,P=null,V.set(0,0,0),I=0,E=w,c=qJ}return}if(A0=A0||q0,t=t||r,U0=U0||O0,q0!==C||A0!==k)J.blendEquationSeparate(e0[q0],e0[A0]),C=q0,k=A0;if(r!==j||O0!==M||t!==_||U0!==P)J.blendFuncSeparate($J[r],$J[O0],$J[t],$J[U0]),j=r,M=O0,_=t,P=U0;if(u0.equals(V)===!1||MJ!==I)J.blendColor(u0.r,u0.g,u0.b,MJ),V.copy(u0),I=MJ;E=w,c=!1}function WJ(w,q0){w.side===C9?h0(J.CULL_FACE):G0(J.CULL_FACE);let r=w.side===Y9;if(q0)r=!r;SJ(r),w.blending===j7&&w.transparent===!1?DJ(n9):DJ(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),H.setFunc(w.depthFunc),H.setTest(w.depthTest),H.setMask(w.depthWrite),K.setMask(w.colorWrite);let O0=w.stencilWrite;if(X.setTest(O0),O0)X.setMask(w.stencilWriteMask),X.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),X.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass);CJ(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?G0(J.SAMPLE_ALPHA_TO_COVERAGE):h0(J.SAMPLE_ALPHA_TO_COVERAGE)}function SJ(w){if(h!==w){if(w)J.frontFace(J.CW);else J.frontFace(J.CCW);h=w}}function ZJ(w){if(w!==JZ){if(G0(J.CULL_FACE),w!==b)if(w===xQ)J.cullFace(J.BACK);else if(w===QZ)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else h0(J.CULL_FACE);b=w}function PJ(w){if(w!==J0){if(u)J.lineWidth(w);J0=w}}function CJ(w,q0,r){if(w){if(G0(J.POLYGON_OFFSET_FILL),v!==q0||n!==r){if(v=q0,n=r,H.getReversed())q0=-q0;J.polygonOffset(q0,r)}}else h0(J.POLYGON_OFFSET_FILL)}function AJ(w){if(w)G0(J.SCISSOR_TEST);else h0(J.SCISSOR_TEST)}function f(w){if(w===void 0)w=J.TEXTURE0+Q0-1;if($0!==w)J.activeTexture(w),$0=w}function pJ(w,q0,r){if(r===void 0)if($0===null)r=J.TEXTURE0+Q0-1;else r=$0;let O0=Z0[r];if(O0===void 0)O0={type:void 0,texture:void 0},Z0[r]=O0;if(O0.type!==w||O0.texture!==q0){if($0!==r)J.activeTexture(r),$0=r;J.bindTexture(w,q0||X0[w]),O0.type=w,O0.texture=q0}}function l0(){let w=Z0[$0];if(w!==void 0&&w.type!==void 0)J.bindTexture(w.type,null),w.type=void 0,w.texture=void 0}function YJ(){try{J.compressedTexImage2D(...arguments)}catch(w){m0("WebGLState:",w)}}function L(){try{J.compressedTexImage3D(...arguments)}catch(w){m0("WebGLState:",w)}}function D(){try{J.texSubImage2D(...arguments)}catch(w){m0("WebGLState:",w)}}function T(){try{J.texSubImage3D(...arguments)}catch(w){m0("WebGLState:",w)}}function l(){try{J.compressedTexSubImage2D(...arguments)}catch(w){m0("WebGLState:",w)}}function W0(){try{J.compressedTexSubImage3D(...arguments)}catch(w){m0("WebGLState:",w)}}function N0(){try{J.texStorage2D(...arguments)}catch(w){m0("WebGLState:",w)}}function R0(){try{J.texStorage3D(...arguments)}catch(w){m0("WebGLState:",w)}}function o(){try{J.texImage2D(...arguments)}catch(w){m0("WebGLState:",w)}}function e(){try{J.texImage3D(...arguments)}catch(w){m0("WebGLState:",w)}}function k0(w){if(q[w]!==void 0)return q[w];else return J.getParameter(w)}function j0(w,q0){if(q[w]!==q0)J.pixelStorei(w,q0),q[w]=q0}function V0(w){if(RJ.equals(w)===!1)J.scissor(w.x,w.y,w.z,w.w),RJ.copy(w)}function Y0(w){if(o0.equals(w)===!1)J.viewport(w.x,w.y,w.z,w.w),o0.copy(w)}function b0(w,q0){let r=U.get(q0);if(r===void 0)r=new WeakMap,U.set(q0,r);let O0=r.get(w);if(O0===void 0)O0=J.getUniformBlockIndex(q0,w.name),r.set(w,O0)}function x0(w,q0){let O0=U.get(q0).get(w);if(Y.get(q0)!==O0)J.uniformBlockBinding(q0,O0,w.__bindingPointIndex),Y.set(q0,O0)}function KJ(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),H.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),J.pixelStorei(J.PACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,!1),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,J.BROWSER_DEFAULT_WEBGL),J.pixelStorei(J.PACK_ROW_LENGTH,0),J.pixelStorei(J.PACK_SKIP_PIXELS,0),J.pixelStorei(J.PACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_ROW_LENGTH,0),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,0),J.pixelStorei(J.UNPACK_SKIP_PIXELS,0),J.pixelStorei(J.UNPACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_SKIP_IMAGES,0),N={},q={},$0=null,Z0={},G={},R=new WeakMap,B=[],z=null,F=!1,E=null,C=null,j=null,M=null,k=null,_=null,P=null,V=new t0(0,0,0),I=0,c=!1,h=null,b=null,J0=null,v=null,n=null,RJ.set(0,0,J.canvas.width,J.canvas.height),o0.set(0,0,J.canvas.width,J.canvas.height),K.reset(),H.reset(),X.reset()}return{buffers:{color:K,depth:H,stencil:X},enable:G0,disable:h0,bindFramebuffer:p0,drawBuffers:y0,useProgram:vJ,setBlending:DJ,setMaterial:WJ,setFlipSided:SJ,setCullFace:ZJ,setLineWidth:PJ,setPolygonOffset:CJ,setScissorTest:AJ,activeTexture:f,bindTexture:pJ,unbindTexture:l0,compressedTexImage2D:YJ,compressedTexImage3D:L,texImage2D:o,texImage3D:e,pixelStorei:j0,getParameter:k0,updateUBOMapping:b0,uniformBlockBinding:x0,texStorage2D:N0,texStorage3D:R0,texSubImage2D:D,texSubImage3D:T,compressedTexSubImage2D:l,compressedTexSubImage3D:W0,scissor:V0,viewport:Y0,reset:KJ}}function ON(J,Q,$,W,Z,K,H){let X=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,Y=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),U=new JJ,N=new WeakMap,q=new Set,G,R=new WeakMap,B=!1;try{B=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(L){}function z(L,D){return B?new OffscreenCanvas(L,D):Y7("canvas")}function F(L,D,T){let l=1,W0=YJ(L);if(W0.width>T||W0.height>T)l=T/Math.max(W0.width,W0.height);if(l<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let N0=Math.floor(l*W0.width),R0=Math.floor(l*W0.height);if(G===void 0)G=z(N0,R0);let o=D?z(N0,R0):G;return o.width=N0,o.height=R0,o.getContext("2d").drawImage(L,0,0,N0,R0),d0("WebGLRenderer: Texture has been resized from ("+W0.width+"x"+W0.height+") to ("+N0+"x"+R0+")."),o}else{if("data"in L)d0("WebGLRenderer: Image in DataTexture is too big ("+W0.width+"x"+W0.height+").");return L}return L}function E(L){return L.generateMipmaps}function C(L){J.generateMipmap(L)}function j(L){if(L.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(L.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function M(L,D,T,l,W0,N0=!1){if(L!==null){if(J[L]!==void 0)return J[L];d0("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let R0;if(l){if(R0=Q.get("EXT_texture_norm16"),!R0)d0("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let o=D;if(D===J.RED){if(T===J.FLOAT)o=J.R32F;if(T===J.HALF_FLOAT)o=J.R16F;if(T===J.UNSIGNED_BYTE)o=J.R8;if(T===J.UNSIGNED_SHORT&&R0)o=R0.R16_EXT;if(T===J.SHORT&&R0)o=R0.R16_SNORM_EXT}if(D===J.RED_INTEGER){if(T===J.UNSIGNED_BYTE)o=J.R8UI;if(T===J.UNSIGNED_SHORT)o=J.R16UI;if(T===J.UNSIGNED_INT)o=J.R32UI;if(T===J.BYTE)o=J.R8I;if(T===J.SHORT)o=J.R16I;if(T===J.INT)o=J.R32I}if(D===J.RG){if(T===J.FLOAT)o=J.RG32F;if(T===J.HALF_FLOAT)o=J.RG16F;if(T===J.UNSIGNED_BYTE)o=J.RG8;if(T===J.UNSIGNED_SHORT&&R0)o=R0.RG16_EXT;if(T===J.SHORT&&R0)o=R0.RG16_SNORM_EXT}if(D===J.RG_INTEGER){if(T===J.UNSIGNED_BYTE)o=J.RG8UI;if(T===J.UNSIGNED_SHORT)o=J.RG16UI;if(T===J.UNSIGNED_INT)o=J.RG32UI;if(T===J.BYTE)o=J.RG8I;if(T===J.SHORT)o=J.RG16I;if(T===J.INT)o=J.RG32I}if(D===J.RGB_INTEGER){if(T===J.UNSIGNED_BYTE)o=J.RGB8UI;if(T===J.UNSIGNED_SHORT)o=J.RGB16UI;if(T===J.UNSIGNED_INT)o=J.RGB32UI;if(T===J.BYTE)o=J.RGB8I;if(T===J.SHORT)o=J.RGB16I;if(T===J.INT)o=J.RGB32I}if(D===J.RGBA_INTEGER){if(T===J.UNSIGNED_BYTE)o=J.RGBA8UI;if(T===J.UNSIGNED_SHORT)o=J.RGBA16UI;if(T===J.UNSIGNED_INT)o=J.RGBA32UI;if(T===J.BYTE)o=J.RGBA8I;if(T===J.SHORT)o=J.RGBA16I;if(T===J.INT)o=J.RGBA32I}if(D===J.RGB){if(T===J.UNSIGNED_SHORT&&R0)o=R0.RGB16_EXT;if(T===J.SHORT&&R0)o=R0.RGB16_SNORM_EXT;if(T===J.UNSIGNED_INT_5_9_9_9_REV)o=J.RGB9_E5;if(T===J.UNSIGNED_INT_10F_11F_11F_REV)o=J.R11F_G11F_B10F}if(D===J.RGBA){let e=N0?v$:XJ.getTransfer(W0);if(T===J.FLOAT)o=J.RGBA32F;if(T===J.HALF_FLOAT)o=J.RGBA16F;if(T===J.UNSIGNED_BYTE)o=e===zJ?J.SRGB8_ALPHA8:J.RGBA8;if(T===J.UNSIGNED_SHORT&&R0)o=R0.RGBA16_EXT;if(T===J.SHORT&&R0)o=R0.RGBA16_SNORM_EXT;if(T===J.UNSIGNED_SHORT_4_4_4_4)o=J.RGBA4;if(T===J.UNSIGNED_SHORT_5_5_5_1)o=J.RGB5_A1}if(o===J.R16F||o===J.R32F||o===J.RG16F||o===J.RG32F||o===J.RGBA16F||o===J.RGBA32F)Q.get("EXT_color_buffer_float");return o}function k(L,D){let T;if(L){if(D===null||D===R8||D===F7)T=J.DEPTH24_STENCIL8;else if(D===X8)T=J.DEPTH32F_STENCIL8;else if(D===h7)T=J.DEPTH24_STENCIL8,d0("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(D===null||D===R8||D===F7)T=J.DEPTH_COMPONENT24;else if(D===X8)T=J.DEPTH_COMPONENT32F;else if(D===h7)T=J.DEPTH_COMPONENT16;return T}function _(L,D){if(E(L)===!0||L.isFramebufferTexture&&L.minFilter!==D8&&L.minFilter!==U9)return Math.log2(Math.max(D.width,D.height))+1;else if(L.mipmaps!==void 0&&L.mipmaps.length>0)return L.mipmaps.length;else if(L.isCompressedTexture&&Array.isArray(L.image))return D.mipmaps.length;else return 1}function P(L){let D=L.target;if(D.removeEventListener("dispose",P),I(D),D.isVideoTexture)N.delete(D);if(D.isHTMLTexture)q.delete(D)}function V(L){let D=L.target;D.removeEventListener("dispose",V),h(D)}function I(L){let D=W.get(L);if(D.__webglInit===void 0)return;let T=L.source,l=R.get(T);if(l){let W0=l[D.__cacheKey];if(W0.usedTimes--,W0.usedTimes===0)c(L);if(Object.keys(l).length===0)R.delete(T)}W.remove(L)}function c(L){let D=W.get(L);J.deleteTexture(D.__webglTexture);let T=L.source,l=R.get(T);delete l[D.__cacheKey],H.memory.textures--}function h(L){let D=W.get(L);if(L.depthTexture)L.depthTexture.dispose(),W.remove(L.depthTexture);if(L.isWebGLCubeRenderTarget)for(let l=0;l<6;l++){if(Array.isArray(D.__webglFramebuffer[l]))for(let W0=0;W0<D.__webglFramebuffer[l].length;W0++)J.deleteFramebuffer(D.__webglFramebuffer[l][W0]);else J.deleteFramebuffer(D.__webglFramebuffer[l]);if(D.__webglDepthbuffer)J.deleteRenderbuffer(D.__webglDepthbuffer[l])}else{if(Array.isArray(D.__webglFramebuffer))for(let l=0;l<D.__webglFramebuffer.length;l++)J.deleteFramebuffer(D.__webglFramebuffer[l]);else J.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer)J.deleteRenderbuffer(D.__webglDepthbuffer);if(D.__webglMultisampledFramebuffer)J.deleteFramebuffer(D.__webglMultisampledFramebuffer);if(D.__webglColorRenderbuffer){for(let l=0;l<D.__webglColorRenderbuffer.length;l++)if(D.__webglColorRenderbuffer[l])J.deleteRenderbuffer(D.__webglColorRenderbuffer[l])}if(D.__webglDepthRenderbuffer)J.deleteRenderbuffer(D.__webglDepthRenderbuffer)}let T=L.textures;for(let l=0,W0=T.length;l<W0;l++){let N0=W.get(T[l]);if(N0.__webglTexture)J.deleteTexture(N0.__webglTexture),H.memory.textures--;W.remove(T[l])}W.remove(L)}let b=0;function J0(){b=0}function v(){return b}function n(L){b=L}function Q0(){let L=b;if(L>=Z.maxTextures)d0("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+Z.maxTextures);return b+=1,L}function u(L){let D=[];return D.push(L.wrapS),D.push(L.wrapT),D.push(L.wrapR||0),D.push(L.magFilter),D.push(L.minFilter),D.push(L.anisotropy),D.push(L.internalFormat),D.push(L.format),D.push(L.type),D.push(L.generateMipmaps),D.push(L.premultiplyAlpha),D.push(L.flipY),D.push(L.unpackAlignment),D.push(L.colorSpace),D.join()}function H0(L,D){let T=W.get(L);if(L.isVideoTexture)pJ(L);if(L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&T.__version!==L.version){let l=L.image;if(l===null)d0("WebGLRenderer: Texture marked for update but no image data found.");else if(l.complete===!1)d0("WebGLRenderer: Texture marked for update but image is incomplete");else{h0(T,L,D);return}}else if(L.isExternalTexture)T.__webglTexture=L.sourceTexture?L.sourceTexture:null;$.bindTexture(J.TEXTURE_2D,T.__webglTexture,J.TEXTURE0+D)}function i(L,D){let T=W.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&T.__version!==L.version){h0(T,L,D);return}else if(L.isExternalTexture)T.__webglTexture=L.sourceTexture?L.sourceTexture:null;$.bindTexture(J.TEXTURE_2D_ARRAY,T.__webglTexture,J.TEXTURE0+D)}function $0(L,D){let T=W.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&T.__version!==L.version){h0(T,L,D);return}$.bindTexture(J.TEXTURE_3D,T.__webglTexture,J.TEXTURE0+D)}function Z0(L,D){let T=W.get(L);if(L.isCubeDepthTexture!==!0&&L.version>0&&T.__version!==L.version){p0(T,L,D);return}$.bindTexture(J.TEXTURE_CUBE_MAP,T.__webglTexture,J.TEXTURE0+D)}let g0={[P6]:J.REPEAT,[C6]:J.CLAMP_TO_EDGE,[jZ]:J.MIRRORED_REPEAT},f0={[D8]:J.NEAREST,[vZ]:J.NEAREST_MIPMAP_NEAREST,[f7]:J.NEAREST_MIPMAP_LINEAR,[U9]:J.LINEAR,[w6]:J.LINEAR_MIPMAP_NEAREST,[w8]:J.LINEAR_MIPMAP_LINEAR},RJ={[dZ]:J.NEVER,[sZ]:J.ALWAYS,[lZ]:J.LESS,[h6]:J.LEQUAL,[uZ]:J.EQUAL,[b6]:J.GEQUAL,[cZ]:J.GREATER,[nZ]:J.NOTEQUAL};function o0(L,D){if(D.type===X8&&Q.has("OES_texture_float_linear")===!1&&(D.magFilter===U9||D.magFilter===w6||D.magFilter===f7||D.magFilter===w8||D.minFilter===U9||D.minFilter===w6||D.minFilter===f7||D.minFilter===w8))d0("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(J.texParameteri(L,J.TEXTURE_WRAP_S,g0[D.wrapS]),J.texParameteri(L,J.TEXTURE_WRAP_T,g0[D.wrapT]),L===J.TEXTURE_3D||L===J.TEXTURE_2D_ARRAY)J.texParameteri(L,J.TEXTURE_WRAP_R,g0[D.wrapR]);if(J.texParameteri(L,J.TEXTURE_MAG_FILTER,f0[D.magFilter]),J.texParameteri(L,J.TEXTURE_MIN_FILTER,f0[D.minFilter]),D.compareFunction)J.texParameteri(L,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(L,J.TEXTURE_COMPARE_FUNC,RJ[D.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===D8)return;if(D.minFilter!==f7&&D.minFilter!==w8)return;if(D.type===X8&&Q.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||W.get(D).__currentAnisotropy){let T=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(L,T.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,Z.getMaxAnisotropy())),W.get(D).__currentAnisotropy=D.anisotropy}}}function a(L,D){let T=!1;if(L.__webglInit===void 0)L.__webglInit=!0,D.addEventListener("dispose",P);let l=D.source,W0=R.get(l);if(W0===void 0)W0={},R.set(l,W0);let N0=u(D);if(N0!==L.__cacheKey){if(W0[N0]===void 0)W0[N0]={texture:J.createTexture(),usedTimes:0},H.memory.textures++,T=!0;W0[N0].usedTimes++;let R0=W0[L.__cacheKey];if(R0!==void 0){if(W0[L.__cacheKey].usedTimes--,R0.usedTimes===0)c(D)}L.__cacheKey=N0,L.__webglTexture=W0[N0].texture}return T}function X0(L,D,T){return Math.floor(Math.floor(L/T)/D)}function G0(L,D,T,l){let N0=L.updateRanges;if(N0.length===0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,D.width,D.height,T,l,D.data);else{N0.sort((j0,V0)=>j0.start-V0.start);let R0=0;for(let j0=1;j0<N0.length;j0++){let V0=N0[R0],Y0=N0[j0],b0=V0.start+V0.count,x0=X0(Y0.start,D.width,4),KJ=X0(V0.start,D.width,4);if(Y0.start<=b0+1&&x0===KJ&&X0(Y0.start+Y0.count-1,D.width,4)===x0)V0.count=Math.max(V0.count,Y0.start+Y0.count-V0.start);else++R0,N0[R0]=Y0}N0.length=R0+1;let o=$.getParameter(J.UNPACK_ROW_LENGTH),e=$.getParameter(J.UNPACK_SKIP_PIXELS),k0=$.getParameter(J.UNPACK_SKIP_ROWS);$.pixelStorei(J.UNPACK_ROW_LENGTH,D.width);for(let j0=0,V0=N0.length;j0<V0;j0++){let Y0=N0[j0],b0=Math.floor(Y0.start/4),x0=Math.ceil(Y0.count/4),KJ=b0%D.width,w=Math.floor(b0/D.width),q0=x0,r=1;$.pixelStorei(J.UNPACK_SKIP_PIXELS,KJ),$.pixelStorei(J.UNPACK_SKIP_ROWS,w),$.texSubImage2D(J.TEXTURE_2D,0,KJ,w,q0,1,T,l,D.data)}L.clearUpdateRanges(),$.pixelStorei(J.UNPACK_ROW_LENGTH,o),$.pixelStorei(J.UNPACK_SKIP_PIXELS,e),$.pixelStorei(J.UNPACK_SKIP_ROWS,k0)}}function h0(L,D,T){let l=J.TEXTURE_2D;if(D.isDataArrayTexture||D.isCompressedArrayTexture)l=J.TEXTURE_2D_ARRAY;if(D.isData3DTexture)l=J.TEXTURE_3D;let W0=a(L,D),N0=D.source;$.bindTexture(l,L.__webglTexture,J.TEXTURE0+T);let R0=W.get(N0);if(N0.version!==R0.__version||W0===!0){if($.activeTexture(J.TEXTURE0+T),(typeof ImageBitmap<"u"&&D.image instanceof ImageBitmap)===!1){let r=XJ.getPrimaries(XJ.workingColorSpace),O0=D.colorSpace===v8?null:XJ.getPrimaries(D.colorSpace),A0=D.colorSpace===v8||r===O0?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,D.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,A0)}$.pixelStorei(J.UNPACK_ALIGNMENT,D.unpackAlignment);let e=F(D.image,!1,Z.maxTextureSize);e=l0(D,e);let k0=K.convert(D.format,D.colorSpace),j0=K.convert(D.type),V0=M(D.internalFormat,k0,j0,D.normalized,D.colorSpace,D.isVideoTexture);o0(l,D);let Y0,b0=D.mipmaps,x0=D.isVideoTexture!==!0,KJ=R0.__version===void 0||W0===!0,w=N0.dataReady,q0=_(D,e);if(D.isDepthTexture){if(V0=k(D.format===S8,D.type),KJ)if(x0)$.texStorage2D(J.TEXTURE_2D,1,V0,e.width,e.height);else $.texImage2D(J.TEXTURE_2D,0,V0,e.width,e.height,0,k0,j0,null)}else if(D.isDataTexture)if(b0.length>0){if(x0&&KJ)$.texStorage2D(J.TEXTURE_2D,q0,V0,b0[0].width,b0[0].height);for(let r=0,O0=b0.length;r<O0;r++)if(Y0=b0[r],x0){if(w)$.texSubImage2D(J.TEXTURE_2D,r,0,0,Y0.width,Y0.height,k0,j0,Y0.data)}else $.texImage2D(J.TEXTURE_2D,r,V0,Y0.width,Y0.height,0,k0,j0,Y0.data);D.generateMipmaps=!1}else if(x0){if(KJ)$.texStorage2D(J.TEXTURE_2D,q0,V0,e.width,e.height);if(w)G0(D,e,k0,j0)}else $.texImage2D(J.TEXTURE_2D,0,V0,e.width,e.height,0,k0,j0,e.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){if(x0&&KJ)$.texStorage3D(J.TEXTURE_2D_ARRAY,q0,V0,b0[0].width,b0[0].height,e.depth);for(let r=0,O0=b0.length;r<O0;r++)if(Y0=b0[r],D.format!==i9)if(k0!==null)if(x0){if(w)if(D.layerUpdates.size>0){let A0=HW(Y0.width,Y0.height,D.format,D.type);for(let t of D.layerUpdates){let U0=Y0.data.subarray(t*A0/Y0.data.BYTES_PER_ELEMENT,(t+1)*A0/Y0.data.BYTES_PER_ELEMENT);$.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,r,0,0,t,Y0.width,Y0.height,1,k0,U0)}}else $.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,r,0,0,0,Y0.width,Y0.height,e.depth,k0,Y0.data)}else $.compressedTexImage3D(J.TEXTURE_2D_ARRAY,r,V0,Y0.width,Y0.height,e.depth,0,Y0.data,0,0);else d0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(x0){if(w)$.texSubImage3D(J.TEXTURE_2D_ARRAY,r,0,0,0,Y0.width,Y0.height,e.depth,k0,j0,Y0.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,r,V0,Y0.width,Y0.height,e.depth,0,k0,j0,Y0.data);if(D.layerUpdates.size>0)D.clearLayerUpdates()}else{if(x0&&KJ)$.texStorage2D(J.TEXTURE_2D,q0,V0,b0[0].width,b0[0].height);for(let r=0,O0=b0.length;r<O0;r++)if(Y0=b0[r],D.format!==i9)if(k0!==null)if(x0){if(w)$.compressedTexSubImage2D(J.TEXTURE_2D,r,0,0,Y0.width,Y0.height,k0,Y0.data)}else $.compressedTexImage2D(J.TEXTURE_2D,r,V0,Y0.width,Y0.height,0,Y0.data);else d0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(x0){if(w)$.texSubImage2D(J.TEXTURE_2D,r,0,0,Y0.width,Y0.height,k0,j0,Y0.data)}else $.texImage2D(J.TEXTURE_2D,r,V0,Y0.width,Y0.height,0,k0,j0,Y0.data)}else if(D.isDataArrayTexture)if(x0){if(KJ)$.texStorage3D(J.TEXTURE_2D_ARRAY,q0,V0,e.width,e.height,e.depth);if(w)if(D.layerUpdates.size>0){let r=HW(e.width,e.height,D.format,D.type);for(let O0 of D.layerUpdates){let A0=e.data.subarray(O0*r/e.data.BYTES_PER_ELEMENT,(O0+1)*r/e.data.BYTES_PER_ELEMENT);$.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,O0,e.width,e.height,1,k0,j0,A0)}D.clearLayerUpdates()}else $.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,k0,j0,e.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,0,V0,e.width,e.height,e.depth,0,k0,j0,e.data);else if(D.isData3DTexture)if(x0){if(KJ)$.texStorage3D(J.TEXTURE_3D,q0,V0,e.width,e.height,e.depth);if(w)$.texSubImage3D(J.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,k0,j0,e.data)}else $.texImage3D(J.TEXTURE_3D,0,V0,e.width,e.height,e.depth,0,k0,j0,e.data);else if(D.isFramebufferTexture){if(KJ)if(x0)$.texStorage2D(J.TEXTURE_2D,q0,V0,e.width,e.height);else{let{width:r,height:O0}=e;for(let A0=0;A0<q0;A0++)$.texImage2D(J.TEXTURE_2D,A0,V0,r,O0,0,k0,j0,null),r>>=1,O0>>=1}}else if(D.isHTMLTexture){if("texElementImage2D"in J){let r=J.canvas;if(!r.hasAttribute("layoutsubtree"))r.setAttribute("layoutsubtree","true");if(e.parentNode!==r){r.appendChild(e),q.add(D),r.onpaint=(O0)=>{let A0=O0.changedElements;for(let t of q)if(A0.includes(t.image))t.needsUpdate=!0},r.requestPaint();return}if(J.texElementImage2D.length===3)J.texElementImage2D(J.TEXTURE_2D,J.RGBA8,e);else{let{RGBA:A0,RGBA:t,UNSIGNED_BYTE:U0}=J;J.texElementImage2D(J.TEXTURE_2D,0,A0,t,U0,e)}J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE)}}else if(b0.length>0){if(x0&&KJ){let r=YJ(b0[0]);$.texStorage2D(J.TEXTURE_2D,q0,V0,r.width,r.height)}for(let r=0,O0=b0.length;r<O0;r++)if(Y0=b0[r],x0){if(w)$.texSubImage2D(J.TEXTURE_2D,r,0,0,k0,j0,Y0)}else $.texImage2D(J.TEXTURE_2D,r,V0,k0,j0,Y0);D.generateMipmaps=!1}else if(x0){if(KJ){let r=YJ(e);$.texStorage2D(J.TEXTURE_2D,q0,V0,r.width,r.height)}if(w)$.texSubImage2D(J.TEXTURE_2D,0,0,0,k0,j0,e)}else $.texImage2D(J.TEXTURE_2D,0,V0,k0,j0,e);if(E(D))C(l);if(R0.__version=N0.version,D.onUpdate)D.onUpdate(D)}L.__version=D.version}function p0(L,D,T){if(D.image.length!==6)return;let l=a(L,D),W0=D.source;$.bindTexture(J.TEXTURE_CUBE_MAP,L.__webglTexture,J.TEXTURE0+T);let N0=W.get(W0);if(W0.version!==N0.__version||l===!0){$.activeTexture(J.TEXTURE0+T);let R0=XJ.getPrimaries(XJ.workingColorSpace),o=D.colorSpace===v8?null:XJ.getPrimaries(D.colorSpace),e=D.colorSpace===v8||R0===o?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,D.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),$.pixelStorei(J.UNPACK_ALIGNMENT,D.unpackAlignment),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,e);let k0=D.isCompressedTexture||D.image[0].isCompressedTexture,j0=D.image[0]&&D.image[0].isDataTexture,V0=[];for(let t=0;t<6;t++){if(!k0&&!j0)V0[t]=F(D.image[t],!0,Z.maxCubemapSize);else V0[t]=j0?D.image[t].image:D.image[t];V0[t]=l0(D,V0[t])}let Y0=V0[0],b0=K.convert(D.format,D.colorSpace),x0=K.convert(D.type),KJ=M(D.internalFormat,b0,x0,D.normalized,D.colorSpace),w=D.isVideoTexture!==!0,q0=N0.__version===void 0||l===!0,r=W0.dataReady,O0=_(D,Y0);o0(J.TEXTURE_CUBE_MAP,D);let A0;if(k0){if(w&&q0)$.texStorage2D(J.TEXTURE_CUBE_MAP,O0,KJ,Y0.width,Y0.height);for(let t=0;t<6;t++){A0=V0[t].mipmaps;for(let U0=0;U0<A0.length;U0++){let u0=A0[U0];if(D.format!==i9)if(b0!==null)if(w){if(r)$.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+t,U0,0,0,u0.width,u0.height,b0,u0.data)}else $.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+t,U0,KJ,u0.width,u0.height,0,u0.data);else d0("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(w){if(r)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+t,U0,0,0,u0.width,u0.height,b0,x0,u0.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+t,U0,KJ,u0.width,u0.height,0,b0,x0,u0.data)}}}else{if(A0=D.mipmaps,w&&q0){if(A0.length>0)O0++;let t=YJ(V0[0]);$.texStorage2D(J.TEXTURE_CUBE_MAP,O0,KJ,t.width,t.height)}for(let t=0;t<6;t++)if(j0){if(w){if(r)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,V0[t].width,V0[t].height,b0,x0,V0[t].data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,KJ,V0[t].width,V0[t].height,0,b0,x0,V0[t].data);for(let U0=0;U0<A0.length;U0++){let MJ=A0[U0].image[t].image;if(w){if(r)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+t,U0+1,0,0,MJ.width,MJ.height,b0,x0,MJ.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+t,U0+1,KJ,MJ.width,MJ.height,0,b0,x0,MJ.data)}}else{if(w){if(r)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,b0,x0,V0[t])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,KJ,b0,x0,V0[t]);for(let U0=0;U0<A0.length;U0++){let u0=A0[U0];if(w){if(r)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+t,U0+1,0,0,b0,x0,u0.image[t])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+t,U0+1,KJ,b0,x0,u0.image[t])}}}if(E(D))C(J.TEXTURE_CUBE_MAP);if(N0.__version=W0.version,D.onUpdate)D.onUpdate(D)}L.__version=D.version}function y0(L,D,T,l,W0,N0){let R0=K.convert(T.format,T.colorSpace),o=K.convert(T.type),e=M(T.internalFormat,R0,o,T.normalized,T.colorSpace),k0=W.get(D),j0=W.get(T);if(j0.__renderTarget=D,!k0.__hasExternalTextures){let V0=Math.max(1,D.width>>N0),Y0=Math.max(1,D.height>>N0);if(W0===J.TEXTURE_3D||W0===J.TEXTURE_2D_ARRAY)$.texImage3D(W0,N0,e,V0,Y0,D.depth,0,R0,o,null);else $.texImage2D(W0,N0,e,V0,Y0,0,R0,o,null)}if($.bindFramebuffer(J.FRAMEBUFFER,L),f(D))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,l,W0,j0.__webglTexture,0,AJ(D));else if(W0===J.TEXTURE_2D||W0>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&W0<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,l,W0,j0.__webglTexture,N0);$.bindFramebuffer(J.FRAMEBUFFER,null)}function vJ(L,D,T){if(J.bindRenderbuffer(J.RENDERBUFFER,L),D.depthBuffer){let l=D.depthTexture,W0=l&&l.isDepthTexture?l.type:null,N0=k(D.stencilBuffer,W0),R0=D.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(f(D))X.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,AJ(D),N0,D.width,D.height);else if(T)J.renderbufferStorageMultisample(J.RENDERBUFFER,AJ(D),N0,D.width,D.height);else J.renderbufferStorage(J.RENDERBUFFER,N0,D.width,D.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,R0,J.RENDERBUFFER,L)}else{let l=D.textures;for(let W0=0;W0<l.length;W0++){let N0=l[W0],R0=K.convert(N0.format,N0.colorSpace),o=K.convert(N0.type),e=M(N0.internalFormat,R0,o,N0.normalized,N0.colorSpace);if(f(D))X.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,AJ(D),e,D.width,D.height);else if(T)J.renderbufferStorageMultisample(J.RENDERBUFFER,AJ(D),e,D.width,D.height);else J.renderbufferStorage(J.RENDERBUFFER,e,D.width,D.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function e0(L,D,T){let l=D.isWebGLCubeRenderTarget===!0;if($.bindFramebuffer(J.FRAMEBUFFER,L),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let W0=W.get(D.depthTexture);if(W0.__renderTarget=D,!W0.__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0;if(l){if(W0.__webglInit===void 0)W0.__webglInit=!0,D.depthTexture.addEventListener("dispose",P);if(W0.__webglTexture===void 0){W0.__webglTexture=J.createTexture(),$.bindTexture(J.TEXTURE_CUBE_MAP,W0.__webglTexture),o0(J.TEXTURE_CUBE_MAP,D.depthTexture);let k0=K.convert(D.depthTexture.format),j0=K.convert(D.depthTexture.type),V0;if(D.depthTexture.format===T8)V0=J.DEPTH_COMPONENT24;else if(D.depthTexture.format===S8)V0=J.DEPTH24_STENCIL8;for(let Y0=0;Y0<6;Y0++)J.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+Y0,0,V0,D.width,D.height,0,k0,j0,null)}}else H0(D.depthTexture,0);let N0=W0.__webglTexture,R0=AJ(D),o=l?J.TEXTURE_CUBE_MAP_POSITIVE_X+T:J.TEXTURE_2D,e=D.depthTexture.format===S8?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(D.depthTexture.format===T8)if(f(D))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,e,o,N0,0,R0);else J.framebufferTexture2D(J.FRAMEBUFFER,e,o,N0,0);else if(D.depthTexture.format===S8)if(f(D))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,e,o,N0,0,R0);else J.framebufferTexture2D(J.FRAMEBUFFER,e,o,N0,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $J(L){let D=W.get(L),T=L.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==L.depthTexture){let l=L.depthTexture;if(D.__depthDisposeCallback)D.__depthDisposeCallback();if(l){let W0=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,l.removeEventListener("dispose",W0)};l.addEventListener("dispose",W0),D.__depthDisposeCallback=W0}D.__boundDepthTexture=l}if(L.depthTexture&&!D.__autoAllocateDepthBuffer)if(T)for(let l=0;l<6;l++)e0(D.__webglFramebuffer[l],L,l);else{let l=L.texture.mipmaps;if(l&&l.length>0)e0(D.__webglFramebuffer[0],L,0);else e0(D.__webglFramebuffer,L,0)}else if(T){D.__webglDepthbuffer=[];for(let l=0;l<6;l++)if($.bindFramebuffer(J.FRAMEBUFFER,D.__webglFramebuffer[l]),D.__webglDepthbuffer[l]===void 0)D.__webglDepthbuffer[l]=J.createRenderbuffer(),vJ(D.__webglDepthbuffer[l],L,!1);else{let W0=L.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,N0=D.__webglDepthbuffer[l];J.bindRenderbuffer(J.RENDERBUFFER,N0),J.framebufferRenderbuffer(J.FRAMEBUFFER,W0,J.RENDERBUFFER,N0)}}else{let l=L.texture.mipmaps;if(l&&l.length>0)$.bindFramebuffer(J.FRAMEBUFFER,D.__webglFramebuffer[0]);else $.bindFramebuffer(J.FRAMEBUFFER,D.__webglFramebuffer);if(D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=J.createRenderbuffer(),vJ(D.__webglDepthbuffer,L,!1);else{let W0=L.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,N0=D.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,N0),J.framebufferRenderbuffer(J.FRAMEBUFFER,W0,J.RENDERBUFFER,N0)}}$.bindFramebuffer(J.FRAMEBUFFER,null)}function DJ(L,D,T){let l=W.get(L);if(D!==void 0)y0(l.__webglFramebuffer,L,L.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(T!==void 0)$J(L)}function WJ(L){let D=L.texture,T=W.get(L),l=W.get(D);L.addEventListener("dispose",V);let W0=L.textures,N0=L.isWebGLCubeRenderTarget===!0,R0=W0.length>1;if(!R0){if(l.__webglTexture===void 0)l.__webglTexture=J.createTexture();l.__version=D.version,H.memory.textures++}if(N0){T.__webglFramebuffer=[];for(let o=0;o<6;o++)if(D.mipmaps&&D.mipmaps.length>0){T.__webglFramebuffer[o]=[];for(let e=0;e<D.mipmaps.length;e++)T.__webglFramebuffer[o][e]=J.createFramebuffer()}else T.__webglFramebuffer[o]=J.createFramebuffer()}else{if(D.mipmaps&&D.mipmaps.length>0){T.__webglFramebuffer=[];for(let o=0;o<D.mipmaps.length;o++)T.__webglFramebuffer[o]=J.createFramebuffer()}else T.__webglFramebuffer=J.createFramebuffer();if(R0)for(let o=0,e=W0.length;o<e;o++){let k0=W.get(W0[o]);if(k0.__webglTexture===void 0)k0.__webglTexture=J.createTexture(),H.memory.textures++}if(L.samples>0&&f(L)===!1){T.__webglMultisampledFramebuffer=J.createFramebuffer(),T.__webglColorRenderbuffer=[],$.bindFramebuffer(J.FRAMEBUFFER,T.__webglMultisampledFramebuffer);for(let o=0;o<W0.length;o++){let e=W0[o];T.__webglColorRenderbuffer[o]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,T.__webglColorRenderbuffer[o]);let k0=K.convert(e.format,e.colorSpace),j0=K.convert(e.type),V0=M(e.internalFormat,k0,j0,e.normalized,e.colorSpace,L.isXRRenderTarget===!0),Y0=AJ(L);J.renderbufferStorageMultisample(J.RENDERBUFFER,Y0,V0,L.width,L.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+o,J.RENDERBUFFER,T.__webglColorRenderbuffer[o])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),L.depthBuffer)T.__webglDepthRenderbuffer=J.createRenderbuffer(),vJ(T.__webglDepthRenderbuffer,L,!0);$.bindFramebuffer(J.FRAMEBUFFER,null)}}if(N0){$.bindTexture(J.TEXTURE_CUBE_MAP,l.__webglTexture),o0(J.TEXTURE_CUBE_MAP,D);for(let o=0;o<6;o++)if(D.mipmaps&&D.mipmaps.length>0)for(let e=0;e<D.mipmaps.length;e++)y0(T.__webglFramebuffer[o][e],L,D,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+o,e);else y0(T.__webglFramebuffer[o],L,D,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+o,0);if(E(D))C(J.TEXTURE_CUBE_MAP);$.unbindTexture()}else if(R0){for(let o=0,e=W0.length;o<e;o++){let k0=W0[o],j0=W.get(k0),V0=J.TEXTURE_2D;if(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)V0=L.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(V0,j0.__webglTexture),o0(V0,k0),y0(T.__webglFramebuffer,L,k0,J.COLOR_ATTACHMENT0+o,V0,0),E(k0))C(V0)}$.unbindTexture()}else{let o=J.TEXTURE_2D;if(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)o=L.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(o,l.__webglTexture),o0(o,D),D.mipmaps&&D.mipmaps.length>0)for(let e=0;e<D.mipmaps.length;e++)y0(T.__webglFramebuffer[e],L,D,J.COLOR_ATTACHMENT0,o,e);else y0(T.__webglFramebuffer,L,D,J.COLOR_ATTACHMENT0,o,0);if(E(D))C(o);$.unbindTexture()}if(L.depthBuffer)$J(L)}function SJ(L){let D=L.textures;for(let T=0,l=D.length;T<l;T++){let W0=D[T];if(E(W0)){let N0=j(L),R0=W.get(W0).__webglTexture;$.bindTexture(N0,R0),C(N0),$.unbindTexture()}}}let ZJ=[],PJ=[];function CJ(L){if(L.samples>0){if(f(L)===!1){let{textures:D,width:T,height:l}=L,W0=J.COLOR_BUFFER_BIT,N0=L.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,R0=W.get(L),o=D.length>1;if(o)for(let k0=0;k0<D.length;k0++)$.bindFramebuffer(J.FRAMEBUFFER,R0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+k0,J.RENDERBUFFER,null),$.bindFramebuffer(J.FRAMEBUFFER,R0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+k0,J.TEXTURE_2D,null,0);$.bindFramebuffer(J.READ_FRAMEBUFFER,R0.__webglMultisampledFramebuffer);let e=L.texture.mipmaps;if(e&&e.length>0)$.bindFramebuffer(J.DRAW_FRAMEBUFFER,R0.__webglFramebuffer[0]);else $.bindFramebuffer(J.DRAW_FRAMEBUFFER,R0.__webglFramebuffer);for(let k0=0;k0<D.length;k0++){if(L.resolveDepthBuffer){if(L.depthBuffer)W0|=J.DEPTH_BUFFER_BIT;if(L.stencilBuffer&&L.resolveStencilBuffer)W0|=J.STENCIL_BUFFER_BIT}if(o){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,R0.__webglColorRenderbuffer[k0]);let j0=W.get(D[k0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,j0,0)}if(J.blitFramebuffer(0,0,T,l,0,0,T,l,W0,J.NEAREST),Y===!0){if(ZJ.length=0,PJ.length=0,ZJ.push(J.COLOR_ATTACHMENT0+k0),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1)ZJ.push(N0),PJ.push(N0),J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,PJ);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,ZJ)}}if($.bindFramebuffer(J.READ_FRAMEBUFFER,null),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),o)for(let k0=0;k0<D.length;k0++){$.bindFramebuffer(J.FRAMEBUFFER,R0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+k0,J.RENDERBUFFER,R0.__webglColorRenderbuffer[k0]);let j0=W.get(D[k0]).__webglTexture;$.bindFramebuffer(J.FRAMEBUFFER,R0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+k0,J.TEXTURE_2D,j0,0)}$.bindFramebuffer(J.DRAW_FRAMEBUFFER,R0.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Y){let D=L.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[D])}}}function AJ(L){return Math.min(Z.maxSamples,L.samples)}function f(L){let D=W.get(L);return L.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function pJ(L){let D=H.render.frame;if(N.get(L)!==D)N.set(L,D),L.update()}function l0(L,D){let{colorSpace:T,format:l,type:W0}=L;if(L.isCompressedTexture===!0||L.isVideoTexture===!0)return D;if(T!==j$&&T!==v8)if(XJ.getTransfer(T)===zJ){if(l!==i9||W0!==x9)d0("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else m0("WebGLTextures: Unsupported texture color space:",T);return D}function YJ(L){if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement)U.width=L.naturalWidth||L.width,U.height=L.naturalHeight||L.height;else if(typeof VideoFrame<"u"&&L instanceof VideoFrame)U.width=L.displayWidth,U.height=L.displayHeight;else U.width=L.width,U.height=L.height;return U}this.allocateTextureUnit=Q0,this.resetTextureUnits=J0,this.getTextureUnits=v,this.setTextureUnits=n,this.setTexture2D=H0,this.setTexture2DArray=i,this.setTexture3D=$0,this.setTextureCube=Z0,this.rebindTextures=DJ,this.setupRenderTarget=WJ,this.updateRenderTargetMipmap=SJ,this.updateMultisampleRenderTarget=CJ,this.setupDepthRenderbuffer=$J,this.setupFrameBufferTexture=y0,this.useMultisampledRTT=f,this.isReversedDepthBuffer=function(){return $.buffers.depth.getReversed()}}function VN(J,Q){function $(W,Z=v8){let K,H=XJ.getTransfer(Z);if(W===x9)return J.UNSIGNED_BYTE;if(W===aQ)return J.UNSIGNED_SHORT_4_4_4_4;if(W===rQ)return J.UNSIGNED_SHORT_5_5_5_1;if(W===hZ)return J.UNSIGNED_INT_5_9_9_9_REV;if(W===bZ)return J.UNSIGNED_INT_10F_11F_11F_REV;if(W===yZ)return J.BYTE;if(W===fZ)return J.SHORT;if(W===h7)return J.UNSIGNED_SHORT;if(W===oQ)return J.INT;if(W===R8)return J.UNSIGNED_INT;if(W===X8)return J.FLOAT;if(W===s9)return J.HALF_FLOAT;if(W===xZ)return J.ALPHA;if(W===gZ)return J.RGB;if(W===i9)return J.RGBA;if(W===T8)return J.DEPTH_COMPONENT;if(W===S8)return J.DEPTH_STENCIL;if(W===pZ)return J.RED;if(W===tQ)return J.RED_INTEGER;if(W===j8)return J.RG;if(W===eQ)return J.RG_INTEGER;if(W===J$)return J.RGBA_INTEGER;if(W===T6||W===S6||W===j6||W===v6)if(H===zJ)if(K=Q.get("WEBGL_compressed_texture_s3tc_srgb"),K!==null){if(W===T6)return K.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(W===S6)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(W===j6)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(W===v6)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(K=Q.get("WEBGL_compressed_texture_s3tc"),K!==null){if(W===T6)return K.COMPRESSED_RGB_S3TC_DXT1_EXT;if(W===S6)return K.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(W===j6)return K.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(W===v6)return K.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(W===Q$||W===$$||W===W$||W===Z$)if(K=Q.get("WEBGL_compressed_texture_pvrtc"),K!==null){if(W===Q$)return K.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(W===$$)return K.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(W===W$)return K.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(W===Z$)return K.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(W===K$||W===H$||W===X$||W===Y$||W===U$||W===y6||W===G$)if(K=Q.get("WEBGL_compressed_texture_etc"),K!==null){if(W===K$||W===H$)return H===zJ?K.COMPRESSED_SRGB8_ETC2:K.COMPRESSED_RGB8_ETC2;if(W===X$)return H===zJ?K.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:K.COMPRESSED_RGBA8_ETC2_EAC;if(W===Y$)return K.COMPRESSED_R11_EAC;if(W===U$)return K.COMPRESSED_SIGNED_R11_EAC;if(W===y6)return K.COMPRESSED_RG11_EAC;if(W===G$)return K.COMPRESSED_SIGNED_RG11_EAC}else return null;if(W===N$||W===q$||W===E$||W===F$||W===D$||W===R$||W===O$||W===V$||W===L$||W===M$||W===B$||W===I$||W===k$||W===A$)if(K=Q.get("WEBGL_compressed_texture_astc"),K!==null){if(W===N$)return H===zJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:K.COMPRESSED_RGBA_ASTC_4x4_KHR;if(W===q$)return H===zJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:K.COMPRESSED_RGBA_ASTC_5x4_KHR;if(W===E$)return H===zJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:K.COMPRESSED_RGBA_ASTC_5x5_KHR;if(W===F$)return H===zJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:K.COMPRESSED_RGBA_ASTC_6x5_KHR;if(W===D$)return H===zJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:K.COMPRESSED_RGBA_ASTC_6x6_KHR;if(W===R$)return H===zJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:K.COMPRESSED_RGBA_ASTC_8x5_KHR;if(W===O$)return H===zJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:K.COMPRESSED_RGBA_ASTC_8x6_KHR;if(W===V$)return H===zJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:K.COMPRESSED_RGBA_ASTC_8x8_KHR;if(W===L$)return H===zJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:K.COMPRESSED_RGBA_ASTC_10x5_KHR;if(W===M$)return H===zJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:K.COMPRESSED_RGBA_ASTC_10x6_KHR;if(W===B$)return H===zJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:K.COMPRESSED_RGBA_ASTC_10x8_KHR;if(W===I$)return H===zJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:K.COMPRESSED_RGBA_ASTC_10x10_KHR;if(W===k$)return H===zJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:K.COMPRESSED_RGBA_ASTC_12x10_KHR;if(W===A$)return H===zJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:K.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(W===z$||W===_$||W===P$)if(K=Q.get("EXT_texture_compression_bptc"),K!==null){if(W===z$)return H===zJ?K.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:K.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(W===_$)return K.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(W===P$)return K.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(W===C$||W===w$||W===f6||W===T$)if(K=Q.get("EXT_texture_compression_rgtc"),K!==null){if(W===C$)return K.COMPRESSED_RED_RGTC1_EXT;if(W===w$)return K.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(W===f6)return K.COMPRESSED_RED_GREEN_RGTC2_EXT;if(W===T$)return K.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(W===F7)return J.UNSIGNED_INT_24_8;return J[W]!==void 0?J[W]:null}return{convert:$}}var LN=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,MN=`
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

}`;class bK{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let $=new n6(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=$}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,$=new T9({vertexShader:LN,fragmentShader:MN,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new w0(new tJ(20,20),$)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class xK extends Y8{constructor(J,Q){super();let $=this,W=null,Z=1,K=null,H="local-floor",X=1,Y=null,U=null,N=null,q=null,G=null,R=null,B=typeof XRWebGLBinding<"u",z=new bK,F={},E=Q.getContextAttributes(),C=null,j=null,M=[],k=[],_=new JJ,P=null,V=null,I=new rJ;I.viewport=new TJ;let c=new rJ;c.viewport=new TJ;let h=[I,c],b=new $W,J0=null,v=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(a){let X0=M[a];if(X0===void 0)X0=new p7,M[a]=X0;return X0.getTargetRaySpace()},this.getControllerGrip=function(a){let X0=M[a];if(X0===void 0)X0=new p7,M[a]=X0;return X0.getGripSpace()},this.getHand=function(a){let X0=M[a];if(X0===void 0)X0=new p7,M[a]=X0;return X0.getHandSpace()};function n(a){let X0=k.indexOf(a.inputSource);if(X0===-1)return;let G0=M[X0];if(G0!==void 0)G0.update(a.inputSource,a.frame,Y||K),G0.dispatchEvent({type:a.type,data:a.inputSource})}function Q0(){W.removeEventListener("select",n),W.removeEventListener("selectstart",n),W.removeEventListener("selectend",n),W.removeEventListener("squeeze",n),W.removeEventListener("squeezestart",n),W.removeEventListener("squeezeend",n),W.removeEventListener("end",Q0),W.removeEventListener("inputsourceschange",u);for(let a=0;a<M.length;a++){let X0=k[a];if(X0===null)continue;k[a]=null,M[a].disconnect(X0)}J0=null,v=null,z.reset();for(let a in F)delete F[a];if(J.setRenderTarget(C),G=null,q=null,N=null,W=null,j=null,o0.stop(),$.isPresenting=!1,J.setPixelRatio(P),J.setSize(_.width,_.height,!1),V!==null){let a=V.camera;a.fov=V.fov,a.zoom=V.zoom,a.updateProjectionMatrix(),V=null}$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(a){if(Z=a,$.isPresenting===!0)d0("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(a){if(H=a,$.isPresenting===!0)d0("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return Y||K},this.setReferenceSpace=function(a){Y=a},this.getBaseLayer=function(){return q!==null?q:G},this.getBinding=function(){if(N===null&&B)N=new XRWebGLBinding(W,Q);return N},this.getFrame=function(){return R},this.getSession=function(){return W},this.setSession=async function(a){if(W=a,W!==null){if(C=J.getRenderTarget(),W.addEventListener("select",n),W.addEventListener("selectstart",n),W.addEventListener("selectend",n),W.addEventListener("squeeze",n),W.addEventListener("squeezestart",n),W.addEventListener("squeezeend",n),W.addEventListener("end",Q0),W.addEventListener("inputsourceschange",u),E.xrCompatible!==!0)await Q.makeXRCompatible();if(P=J.getPixelRatio(),J.getSize(_),!(B&&("createProjectionLayer"in XRWebGLBinding.prototype))){let G0={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:Z};G=new XRWebGLLayer(W,Q,G0),W.updateRenderState({baseLayer:G}),J.setPixelRatio(1),J.setSize(G.framebufferWidth,G.framebufferHeight,!1),j=new O9(G.framebufferWidth,G.framebufferHeight,{format:i9,type:x9,colorSpace:J.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:G.ignoreDepthValues===!1,resolveStencilBuffer:G.ignoreDepthValues===!1,storeMultisampledDepthBuffer:G.ignoreDepthValues===!1,storeMultisampledStencilBuffer:G.ignoreDepthValues===!1})}else{let G0=null,h0=null,p0=null;if(E.depth)p0=E.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,G0=E.stencil?S8:T8,h0=E.stencil?F7:R8;let y0={colorFormat:Q.RGBA8,depthFormat:p0,scaleFactor:Z};N=this.getBinding(),q=N.createProjectionLayer(y0),W.updateRenderState({layers:[q]}),J.setPixelRatio(1),J.setSize(q.textureWidth,q.textureHeight,!1),j=new O9(q.textureWidth,q.textureHeight,{format:i9,type:x9,depthTexture:new h8(q.textureWidth,q.textureHeight,h0,void 0,void 0,void 0,void 0,void 0,void 0,G0),stencilBuffer:E.stencil,colorSpace:J.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:q.ignoreDepthValues===!1,resolveStencilBuffer:q.ignoreDepthValues===!1,storeMultisampledDepthBuffer:q.ignoreDepthValues===!1,storeMultisampledStencilBuffer:q.ignoreDepthValues===!1})}j.isXRRenderTarget=!0,this.setFoveation(X),Y=null,K=await W.requestReferenceSpace(H),o0.setContext(W),o0.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(W!==null)return W.environmentBlendMode},this.getDepthTexture=function(){return z.getDepthTexture()};function u(a){for(let X0=0;X0<a.removed.length;X0++){let G0=a.removed[X0],h0=k.indexOf(G0);if(h0>=0)k[h0]=null,M[h0].disconnect(G0)}for(let X0=0;X0<a.added.length;X0++){let G0=a.added[X0],h0=k.indexOf(G0);if(h0===-1){for(let y0=0;y0<M.length;y0++)if(y0>=k.length){k.push(G0),h0=y0;break}else if(k[y0]===null){k[y0]=G0,h0=y0;break}if(h0===-1)break}let p0=M[h0];if(p0)p0.connect(G0)}}let H0=new x,i=new x;function $0(a,X0,G0){H0.setFromMatrixPosition(X0.matrixWorld),i.setFromMatrixPosition(G0.matrixWorld);let h0=H0.distanceTo(i),p0=X0.projectionMatrix.elements,y0=G0.projectionMatrix.elements,vJ=p0[14]/(p0[10]-1),e0=p0[14]/(p0[10]+1),$J=(p0[9]+1)/p0[5],DJ=(p0[9]-1)/p0[5],WJ=(p0[8]-1)/p0[0],SJ=(y0[8]+1)/y0[0],ZJ=vJ*WJ,PJ=vJ*SJ,CJ=h0/(-WJ+SJ),AJ=CJ*-WJ;if(X0.matrixWorld.decompose(a.position,a.quaternion,a.scale),a.translateX(AJ),a.translateZ(CJ),a.matrixWorld.compose(a.position,a.quaternion,a.scale),a.matrixWorldInverse.copy(a.matrixWorld).invert(),p0[10]===-1)a.projectionMatrix.copy(X0.projectionMatrix),a.projectionMatrixInverse.copy(X0.projectionMatrixInverse);else{let f=vJ+CJ,pJ=e0+CJ,l0=ZJ-AJ,YJ=PJ+(h0-AJ),L=$J*e0/pJ*f,D=DJ*e0/pJ*f;a.projectionMatrix.makePerspective(l0,YJ,L,D,f,pJ),a.projectionMatrixInverse.copy(a.projectionMatrix).invert()}}function Z0(a,X0){if(X0===null)a.matrixWorld.copy(a.matrix);else a.matrixWorld.multiplyMatrices(X0.matrixWorld,a.matrix);a.matrixWorldInverse.copy(a.matrixWorld).invert()}this.updateCamera=function(a){if(W===null)return;let{near:X0,far:G0}=a;if(z.texture!==null){if(z.depthNear>0)X0=z.depthNear;if(z.depthFar>0)G0=z.depthFar}if(b.near=c.near=I.near=X0,b.far=c.far=I.far=G0,J0!==b.near||v!==b.far)W.updateRenderState({depthNear:b.near,depthFar:b.far}),J0=b.near,v=b.far;b.layers.mask=a.layers.mask|6,I.layers.mask=b.layers.mask&-5,c.layers.mask=b.layers.mask&-3;let h0=a.parent,p0=b.cameras;Z0(b,h0);for(let y0=0;y0<p0.length;y0++)Z0(p0[y0],h0);if(p0.length===2)$0(b,I,c);else b.projectionMatrix.copy(I.projectionMatrix);if(V===null&&a.isPerspectiveCamera)V={camera:a,fov:a.fov,zoom:a.zoom};g0(a,b,h0)};function g0(a,X0,G0){if(G0===null)a.matrix.copy(X0.matrixWorld);else a.matrix.copy(G0.matrixWorld),a.matrix.invert(),a.matrix.multiply(X0.matrixWorld);if(a.matrix.decompose(a.position,a.quaternion,a.scale),a.updateMatrixWorld(!0),a.projectionMatrix.copy(X0.projectionMatrix),a.projectionMatrixInverse.copy(X0.projectionMatrixInverse),a.isPerspectiveCamera)a.fov=I6*2*Math.atan(1/a.projectionMatrix.elements[5]),a.zoom=1}this.getCamera=function(){return b},this.getFoveation=function(){if(q===null&&G===null)return;return X},this.setFoveation=function(a){if(X=a,q!==null)q.fixedFoveation=a;if(G!==null&&G.fixedFoveation!==void 0)G.fixedFoveation=a},this.hasDepthSensing=function(){return z.texture!==null},this.getDepthSensingMesh=function(){return z.getMesh(b)},this.getCameraTexture=function(a){return F[a]};let f0=null;function RJ(a,X0){if(U=X0.getViewerPose(Y||K),R=X0,U!==null){let G0=U.views;if(G!==null)J.setRenderTargetFramebuffer(j,G.framebuffer),J.setRenderTarget(j);let h0=!1;if(G0.length!==b.cameras.length)b.cameras.length=0,h0=!0;for(let e0=0;e0<G0.length;e0++){let $J=G0[e0],DJ=null;if(G!==null)DJ=G.getViewport($J);else{let SJ=N.getViewSubImage(q,$J);if(DJ=SJ.viewport,e0===0)J.setRenderTargetTextures(j,SJ.colorTexture,SJ.depthStencilTexture),J.setRenderTarget(j)}let WJ=h[e0];if(WJ===void 0)WJ=new rJ,WJ.layers.enable(e0),WJ.viewport=new TJ,h[e0]=WJ;if(WJ.matrix.fromArray($J.transform.matrix),WJ.matrix.decompose(WJ.position,WJ.quaternion,WJ.scale),WJ.projectionMatrix.fromArray($J.projectionMatrix),WJ.projectionMatrixInverse.copy(WJ.projectionMatrix).invert(),WJ.viewport.set(DJ.x,DJ.y,DJ.width,DJ.height),e0===0)b.matrix.copy(WJ.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale);if(h0===!0)b.cameras.push(WJ)}let p0=W.enabledFeatures;if(p0&&p0.includes("depth-sensing")&&W.depthUsage=="gpu-optimized"&&B){N=$.getBinding();let e0=N.getDepthInformation(G0[0]);if(e0&&e0.isValid&&e0.texture)z.init(e0,W.renderState)}if(p0&&p0.includes("camera-access")&&B){J.state.unbindTexture(),N=$.getBinding();for(let e0=0;e0<G0.length;e0++){let $J=G0[e0].camera;if($J){let DJ=F[$J];if(!DJ)DJ=new n6,F[$J]=DJ;let WJ=N.getCameraImage($J);DJ.sourceTexture=WJ}}}}for(let G0=0;G0<M.length;G0++){let h0=k[G0],p0=M[G0];if(h0!==null&&p0!==void 0)p0.update(h0,X0,Y||K)}if(f0)f0(a,X0);if(X0.detectedPlanes)$.dispatchEvent({type:"planesdetected",data:X0});R=null}let o0=new _K;o0.setAnimationLoop(RJ),this.setAnimationLoop=function(a){f0=a},this.dispose=function(){}}}var BN=new LJ,gK=new n0;gK.set(-1,0,0,0,1,0,0,0,1);function IN(J,Q){function $(F,E){if(F.matrixAutoUpdate===!0)F.updateMatrix();E.value.copy(F.matrix)}function W(F,E){if(E.color.getRGB(F.fogColor.value,m$(J)),E.isFog)F.fogNear.value=E.near,F.fogFar.value=E.far;else if(E.isFogExp2)F.fogDensity.value=E.density}function Z(F,E,C,j,M){if(E.isNodeMaterial)E.uniformsNeedUpdate=!1;else if(E.isMeshBasicMaterial)K(F,E);else if(E.isMeshLambertMaterial){if(K(F,E),E.envMap)F.envMapIntensity.value=E.envMapIntensity}else if(E.isMeshToonMaterial)K(F,E),q(F,E);else if(E.isMeshPhongMaterial){if(K(F,E),N(F,E),E.envMap)F.envMapIntensity.value=E.envMapIntensity}else if(E.isMeshStandardMaterial){if(K(F,E),G(F,E),E.isMeshPhysicalMaterial)R(F,E,M)}else if(E.isMeshMatcapMaterial)K(F,E),B(F,E);else if(E.isMeshDepthMaterial)K(F,E);else if(E.isMeshDistanceMaterial)K(F,E),z(F,E);else if(E.isMeshNormalMaterial)K(F,E);else if(E.isLineBasicMaterial){if(H(F,E),E.isLineDashedMaterial)X(F,E)}else if(E.isPointsMaterial)Y(F,E,C,j);else if(E.isSpriteMaterial)U(F,E);else if(E.isShadowMaterial)F.color.value.copy(E.color),F.opacity.value=E.opacity;else if(E.isShaderMaterial)E.uniformsNeedUpdate=!1}function K(F,E){if(F.opacity.value=E.opacity,E.color)F.diffuse.value.copy(E.color);if(E.emissive)F.emissive.value.copy(E.emissive).multiplyScalar(E.emissiveIntensity);if(E.map)F.map.value=E.map,$(E.map,F.mapTransform);if(E.alphaMap)F.alphaMap.value=E.alphaMap,$(E.alphaMap,F.alphaMapTransform);if(E.bumpMap){if(F.bumpMap.value=E.bumpMap,$(E.bumpMap,F.bumpMapTransform),F.bumpScale.value=E.bumpScale,E.side===Y9)F.bumpScale.value*=-1}if(E.normalMap){if(F.normalMap.value=E.normalMap,$(E.normalMap,F.normalMapTransform),F.normalScale.value.copy(E.normalScale),E.side===Y9)F.normalScale.value.negate()}if(E.displacementMap)F.displacementMap.value=E.displacementMap,$(E.displacementMap,F.displacementMapTransform),F.displacementScale.value=E.displacementScale,F.displacementBias.value=E.displacementBias;if(E.emissiveMap)F.emissiveMap.value=E.emissiveMap,$(E.emissiveMap,F.emissiveMapTransform);if(E.specularMap)F.specularMap.value=E.specularMap,$(E.specularMap,F.specularMapTransform);if(E.alphaTest>0)F.alphaTest.value=E.alphaTest;let C=Q.get(E),j=C.envMap,M=C.envMapRotation;if(j){if(F.envMap.value=j,F.envMapRotation.value.setFromMatrix4(BN.makeRotationFromEuler(M)).transpose(),j.isCubeTexture&&j.isRenderTargetTexture===!1)F.envMapRotation.value.premultiply(gK);F.reflectivity.value=E.reflectivity,F.ior.value=E.ior,F.refractionRatio.value=E.refractionRatio}if(E.lightMap)F.lightMap.value=E.lightMap,F.lightMapIntensity.value=E.lightMapIntensity,$(E.lightMap,F.lightMapTransform);if(E.aoMap)F.aoMap.value=E.aoMap,F.aoMapIntensity.value=E.aoMapIntensity,$(E.aoMap,F.aoMapTransform)}function H(F,E){if(F.diffuse.value.copy(E.color),F.opacity.value=E.opacity,E.map)F.map.value=E.map,$(E.map,F.mapTransform)}function X(F,E){F.dashSize.value=E.dashSize,F.totalSize.value=E.dashSize+E.gapSize,F.scale.value=E.scale}function Y(F,E,C,j){if(F.diffuse.value.copy(E.color),F.opacity.value=E.opacity,F.size.value=E.size*C,F.scale.value=j*0.5,E.map)F.map.value=E.map,$(E.map,F.uvTransform);if(E.alphaMap)F.alphaMap.value=E.alphaMap,$(E.alphaMap,F.alphaMapTransform);if(E.alphaTest>0)F.alphaTest.value=E.alphaTest}function U(F,E){if(F.diffuse.value.copy(E.color),F.opacity.value=E.opacity,F.rotation.value=E.rotation,E.map)F.map.value=E.map,$(E.map,F.mapTransform);if(E.alphaMap)F.alphaMap.value=E.alphaMap,$(E.alphaMap,F.alphaMapTransform);if(E.alphaTest>0)F.alphaTest.value=E.alphaTest}function N(F,E){F.specular.value.copy(E.specular),F.shininess.value=Math.max(E.shininess,0.0001)}function q(F,E){if(E.gradientMap)F.gradientMap.value=E.gradientMap}function G(F,E){if(F.metalness.value=E.metalness,E.metalnessMap)F.metalnessMap.value=E.metalnessMap,$(E.metalnessMap,F.metalnessMapTransform);if(F.roughness.value=E.roughness,E.roughnessMap)F.roughnessMap.value=E.roughnessMap,$(E.roughnessMap,F.roughnessMapTransform);if(E.envMap)F.envMapIntensity.value=E.envMapIntensity}function R(F,E,C){if(F.ior.value=E.ior,E.sheen>0){if(F.sheenColor.value.copy(E.sheenColor).multiplyScalar(E.sheen),F.sheenRoughness.value=E.sheenRoughness,E.sheenColorMap)F.sheenColorMap.value=E.sheenColorMap,$(E.sheenColorMap,F.sheenColorMapTransform);if(E.sheenRoughnessMap)F.sheenRoughnessMap.value=E.sheenRoughnessMap,$(E.sheenRoughnessMap,F.sheenRoughnessMapTransform)}if(E.clearcoat>0){if(F.clearcoat.value=E.clearcoat,F.clearcoatRoughness.value=E.clearcoatRoughness,E.clearcoatMap)F.clearcoatMap.value=E.clearcoatMap,$(E.clearcoatMap,F.clearcoatMapTransform);if(E.clearcoatRoughnessMap)F.clearcoatRoughnessMap.value=E.clearcoatRoughnessMap,$(E.clearcoatRoughnessMap,F.clearcoatRoughnessMapTransform);if(E.clearcoatNormalMap){if(F.clearcoatNormalMap.value=E.clearcoatNormalMap,$(E.clearcoatNormalMap,F.clearcoatNormalMapTransform),F.clearcoatNormalScale.value.copy(E.clearcoatNormalScale),E.side===Y9)F.clearcoatNormalScale.value.negate()}}if(E.dispersion>0)F.dispersion.value=E.dispersion;if(E.retroreflectivity>0)F.retroreflectivity.value=E.retroreflectivity;if(E.iridescence>0){if(F.iridescence.value=E.iridescence,F.iridescenceIOR.value=E.iridescenceIOR,F.iridescenceThicknessMinimum.value=E.iridescenceThicknessRange[0],F.iridescenceThicknessMaximum.value=E.iridescenceThicknessRange[1],E.iridescenceMap)F.iridescenceMap.value=E.iridescenceMap,$(E.iridescenceMap,F.iridescenceMapTransform);if(E.iridescenceThicknessMap)F.iridescenceThicknessMap.value=E.iridescenceThicknessMap,$(E.iridescenceThicknessMap,F.iridescenceThicknessMapTransform)}if(E.transmission>0){if(F.transmission.value=E.transmission,F.transmissionSamplerMap.value=C.texture,F.transmissionSamplerSize.value.set(C.width,C.height),E.transmissionMap)F.transmissionMap.value=E.transmissionMap,$(E.transmissionMap,F.transmissionMapTransform);if(F.thickness.value=E.thickness,E.thicknessMap)F.thicknessMap.value=E.thicknessMap,$(E.thicknessMap,F.thicknessMapTransform);F.attenuationDistance.value=E.attenuationDistance,F.attenuationColor.value.copy(E.attenuationColor)}if(E.anisotropy>0){if(F.anisotropyVector.value.set(E.anisotropy*Math.cos(E.anisotropyRotation),E.anisotropy*Math.sin(E.anisotropyRotation)),E.anisotropyMap)F.anisotropyMap.value=E.anisotropyMap,$(E.anisotropyMap,F.anisotropyMapTransform)}if(F.specularIntensity.value=E.specularIntensity,F.specularColor.value.copy(E.specularColor),E.specularColorMap)F.specularColorMap.value=E.specularColorMap,$(E.specularColorMap,F.specularColorMapTransform);if(E.specularIntensityMap)F.specularIntensityMap.value=E.specularIntensityMap,$(E.specularIntensityMap,F.specularIntensityMapTransform)}function B(F,E){if(E.matcap)F.matcap.value=E.matcap}function z(F,E){let C=Q.get(E).light;F.referencePosition.value.setFromMatrixPosition(C.matrixWorld),F.nearDistance.value=C.shadow.camera.near,F.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:W,refreshMaterialUniforms:Z}}function kN(J,Q,$,W){let Z={},K={},H=[],X=J.getParameter(J.MAX_UNIFORM_BUFFER_BINDINGS);function Y(M,k){let _=k.program;W.uniformBlockBinding(M,_)}function U(M,k){let _=Z[M.id];if(_===void 0)F(M),_=N(M),Z[M.id]=_,M.addEventListener("dispose",C);let P=k.program;W.updateUBOMapping(M,P);let V=Q.render.frame;if(K[M.id]!==V)G(M),K[M.id]=V}function N(M){let k=q();M.__bindingPointIndex=k;let _=J.createBuffer(),P=M.__size,V=M.usage;return J.bindBuffer(J.UNIFORM_BUFFER,_),J.bufferData(J.UNIFORM_BUFFER,P,V),J.bindBuffer(J.UNIFORM_BUFFER,null),J.bindBufferBase(J.UNIFORM_BUFFER,k,_),_}function q(){for(let M=0;M<X;M++)if(H.indexOf(M)===-1)return H.push(M),M;return m0("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function G(M){let k=Z[M.id],_=M.uniforms,P=M.__cache;J.bindBuffer(J.UNIFORM_BUFFER,k);for(let V=0,I=_.length;V<I;V++){let c=_[V];if(Array.isArray(c))for(let h=0,b=c.length;h<b;h++)R(c[h],V,h,P);else R(c,V,0,P)}J.bindBuffer(J.UNIFORM_BUFFER,null)}function R(M,k,_,P){if(z(M,k,_,P)===!0){let{__offset:V,value:I}=M;if(Array.isArray(I)){let c=0;for(let h=0;h<I.length;h++){let b=I[h],J0=E(b);if(B(b,M.__data,c),typeof b!=="number"&&typeof b!=="boolean"&&!b.isMatrix3&&!ArrayBuffer.isView(b))c+=J0.storage/Float32Array.BYTES_PER_ELEMENT}}else B(I,M.__data,0);J.bufferSubData(J.UNIFORM_BUFFER,V,M.__data)}}function B(M,k,_){if(typeof M==="number"||typeof M==="boolean")k[0]=M;else if(M.isMatrix3)k[0]=M.elements[0],k[1]=M.elements[1],k[2]=M.elements[2],k[3]=0,k[4]=M.elements[3],k[5]=M.elements[4],k[6]=M.elements[5],k[7]=0,k[8]=M.elements[6],k[9]=M.elements[7],k[10]=M.elements[8],k[11]=0;else if(ArrayBuffer.isView(M))k.set(new M.constructor(M.buffer,M.byteOffset,k.length));else M.toArray(k,_)}function z(M,k,_,P){let V=M.value,I=k+"_"+_;if(P[I]===void 0){if(typeof V==="number"||typeof V==="boolean")P[I]=V;else if(ArrayBuffer.isView(V))P[I]=V.slice();else P[I]=V.clone();return!0}else{let c=P[I];if(typeof V==="number"||typeof V==="boolean"){if(c!==V)return P[I]=V,!0}else if(ArrayBuffer.isView(V))return!0;else if(c.equals(V)===!1)return c.copy(V),!0}return!1}function F(M){let k=M.uniforms,_=0,P=16;for(let I=0,c=k.length;I<c;I++){let h=Array.isArray(k[I])?k[I]:[k[I]];for(let b=0,J0=h.length;b<J0;b++){let v=h[b],n=Array.isArray(v.value)?v.value:[v.value];for(let Q0=0,u=n.length;Q0<u;Q0++){let H0=n[Q0],i=E(H0),$0=_%P,Z0=$0%i.boundary,g0=$0+Z0;if(_+=Z0,g0!==0&&P-g0<i.storage)_+=P-g0;v.__data=new Float32Array(i.storage/Float32Array.BYTES_PER_ELEMENT),v.__offset=_,_+=i.storage}}}let V=_%P;if(V>0)_+=P-V;return M.__size=_,M.__cache={},this}function E(M){let k={boundary:0,storage:0};if(typeof M==="number"||typeof M==="boolean")k.boundary=4,k.storage=4;else if(M.isVector2)k.boundary=8,k.storage=8;else if(M.isVector3||M.isColor)k.boundary=16,k.storage=12;else if(M.isVector4)k.boundary=16,k.storage=16;else if(M.isMatrix3)k.boundary=48,k.storage=48;else if(M.isMatrix4)k.boundary=64,k.storage=64;else if(M.isTexture)d0("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(M))k.boundary=16,k.storage=M.byteLength;else d0("WebGLRenderer: Unsupported uniform value type.",M);return k}function C(M){let k=M.target;k.removeEventListener("dispose",C);let _=H.indexOf(k.__bindingPointIndex);H.splice(_,1),J.deleteBuffer(Z[k.id]),delete Z[k.id],delete K[k.id]}function j(){for(let M in Z)J.deleteBuffer(Z[M]);H=[],Z={},K={}}return{bind:Y,update:U,dispose:j}}var AN=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),o9=null;function zN(){if(o9===null)o9=new l6(AN,16,16,j8,s9),o9.name="DFG_LUT",o9.minFilter=U9,o9.magFilter=U9,o9.wrapS=C6,o9.wrapT=C6,o9.generateMipmaps=!1,o9.needsUpdate=!0;return o9}class OW{constructor(J={}){let{canvas:Q=iZ(),context:$=null,depth:W=!0,stencil:Z=!1,alpha:K=!1,antialias:H=!1,premultipliedAlpha:X=!0,preserveDrawingBuffer:Y=!1,powerPreference:U="default",failIfMajorPerformanceCaveat:N=!1,reversedDepthBuffer:q=!1,outputBufferType:G=x9}=J;this.isWebGLRenderer=!0;let R;if($!==null){if(typeof WebGLRenderingContext<"u"&&$ instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");R=$.getContextAttributes().alpha}else R=K;let B=G,z=new Set([J$,eQ,tQ]),F=new Set([x9,R8,h7,F7,aQ,rQ]),E=new Uint32Array(4),C=new Int32Array(4),j=new x,M=null,k=null,_=[],P=[],V=null;this.domElement=Q,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=b9,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,c=!1,h=null,b=null,J0=null,v=null;this._outputColorSpace=D7;let n=0,Q0=0,u=null,H0=-1,i=null,$0=new TJ,Z0=new TJ,g0=null,f0=new t0(0),RJ=0,o0=Q.width,a=Q.height,X0=1,G0=null,h0=null,p0=new TJ(0,0,o0,a),y0=new TJ(0,0,o0,a),vJ=!1,e0=new d7,$J=!1,DJ=!1,WJ=new LJ,SJ=new x,ZJ=new TJ,PJ={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},CJ=!1;function AJ(){return u===null?X0:1}let f=$;function pJ(O,S){return Q.getContext(O,S)}let l0,YJ,L,D,T,l,W0,N0,R0,o,e,k0,j0,V0,Y0,b0,x0,KJ,w,q0,r,O0,A0;try{let O={alpha:!0,depth:W,stencil:Z,antialias:H,premultipliedAlpha:X,preserveDrawingBuffer:Y,powerPreference:U,failIfMajorPerformanceCaveat:N};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${eW}`);if(Q.addEventListener("webglcontextlost",u0,!1),Q.addEventListener("webglcontextrestored",MJ,!1),Q.addEventListener("webglcontextcreationerror",qJ,!1),f===null){if(f=pJ("webgl2",O),f===null)if(pJ("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}t()}catch(O){throw Q.removeEventListener("webglcontextlost",u0,!1),Q.removeEventListener("webglcontextrestored",MJ,!1),Q.removeEventListener("webglcontextcreationerror",qJ,!1),m0("WebGLRenderer: "+O.message),O}function t(){if(l0=new jU(f),l0.init(),r=new VN(f,l0),YJ=new IU(f,l0,J,r),L=new RN(f,l0),YJ.reversedDepthBuffer&&q)L.buffers.depth.setReversed(!0);b=f.createFramebuffer(),J0=f.createFramebuffer(),v=f.createFramebuffer(),D=new fU(f),T=new $N,l=new ON(f,l0,L,T,YJ,r,D),W0=new SU(I),N0=new bH(f),O0=new MU(f,N0),R0=new vU(f,N0,D,O0),o=new bU(f,R0,N0,O0,D),KJ=new hU(f,YJ,l),Y0=new kU(T),e=new QN(I,W0,l0,YJ,O0,Y0),k0=new IN(I,T),j0=new ZN,V0=new GN(l0),x0=new LU(I,W0,L,o,R,X),b0=new DN(I,o,YJ),A0=new kN(f,D,YJ,L),w=new BU(f,l0,D),q0=new yU(f,l0,D),D.programs=e.programs,I.capabilities=YJ,I.extensions=l0,I.properties=T,I.renderLists=j0,I.shadowMap=b0,I.state=L,I.info=D}if(B!==x9)V=new gU(B,Q.width,Q.height,H,W,Z);let U0=new xK(I,f);this.xr=U0,this.getContext=function(){return f},this.getContextAttributes=function(){return f.getContextAttributes()},this.forceContextLoss=function(){let O=l0.get("WEBGL_lose_context");if(O)O.loseContext()},this.forceContextRestore=function(){let O=l0.get("WEBGL_lose_context");if(O)O.restoreContext()},this.getPixelRatio=function(){return X0},this.setPixelRatio=function(O){if(O===void 0)return;X0=O,this.setSize(o0,a,!1)},this.getSize=function(O){return O.set(o0,a)},this.setSize=function(O,S,d=!0){if(U0.isPresenting){d0("WebGLRenderer: Can't change size while VR device is presenting.");return}if(o0=O,a=S,Q.width=Math.floor(O*X0),Q.height=Math.floor(S*X0),d===!0)Q.style.width=O+"px",Q.style.height=S+"px";if(V!==null)V.setSize(Q.width,Q.height);this.setViewport(0,0,O,S)},this.getDrawingBufferSize=function(O){return O.set(o0*X0,a*X0).floor()},this.setDrawingBufferSize=function(O,S,d){o0=O,a=S,X0=d,Q.width=Math.floor(O*d),Q.height=Math.floor(S*d),this.setViewport(0,0,O,S)},this.setEffects=function(O){if(B===x9){m0("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(O){for(let S=0;S<O.length;S++)if(O[S].isOutputPass===!0){d0("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}V.setEffects(O||[])},this.getCurrentViewport=function(O){return O.copy($0)},this.getViewport=function(O){return O.copy(p0)},this.setViewport=function(O,S,d,g){if(O.isVector4)p0.set(O.x,O.y,O.z,O.w);else p0.set(O,S,d,g);L.viewport($0.copy(p0).multiplyScalar(X0).round())},this.getScissor=function(O){return O.copy(y0)},this.setScissor=function(O,S,d,g){if(O.isVector4)y0.set(O.x,O.y,O.z,O.w);else y0.set(O,S,d,g);L.scissor(Z0.copy(y0).multiplyScalar(X0).round())},this.getScissorTest=function(){return vJ},this.setScissorTest=function(O){L.setScissorTest(vJ=O)},this.setOpaqueSort=function(O){G0=O},this.setTransparentSort=function(O){h0=O},this.getClearColor=function(O){return O.copy(x0.getClearColor())},this.setClearColor=function(){x0.setClearColor(...arguments)},this.getClearAlpha=function(){return x0.getClearAlpha()},this.setClearAlpha=function(){x0.setClearAlpha(...arguments)},this.clear=function(O=!0,S=!0,d=!0){let g=0;if(O){let p=!1;if(u!==null){let F0=u.texture.format;p=z.has(F0)}if(p){let F0=u.texture.type,z0=F.has(F0),L0=x0.getClearColor(),T0=x0.getClearAlpha(),S0=L0.r,s0=L0.g,c0=L0.b;if(z0)E[0]=S0,E[1]=s0,E[2]=c0,E[3]=T0,f.clearBufferuiv(f.COLOR,0,E);else C[0]=S0,C[1]=s0,C[2]=c0,C[3]=T0,f.clearBufferiv(f.COLOR,0,C)}else g|=f.COLOR_BUFFER_BIT}if(S)g|=f.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(d)g|=f.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(g!==0)f.clear(g)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(O){O.setRenderer(this),h=O},this.dispose=function(){Q.removeEventListener("webglcontextlost",u0,!1),Q.removeEventListener("webglcontextrestored",MJ,!1),Q.removeEventListener("webglcontextcreationerror",qJ,!1),x0.dispose(),j0.dispose(),V0.dispose(),T.dispose(),W0.dispose(),o.dispose(),O0.dispose(),A0.dispose(),e.dispose(),U0.dispose(),U0.removeEventListener("sessionstart",B0),U0.removeEventListener("sessionend",J9),B9.stop()};function u0(O){O.preventDefault(),h$("WebGLRenderer: Context Lost."),c=!0}function MJ(){h$("WebGLRenderer: Context Restored."),c=!1;let O=D.autoReset,S=b0.enabled,d=b0.autoUpdate,g=b0.needsUpdate,p=b0.type;t(),D.autoReset=O,b0.enabled=S,b0.autoUpdate=d,b0.needsUpdate=g,b0.type=p}function qJ(O){m0("WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function L9(O){let S=O.target;S.removeEventListener("dispose",L9),M9(S)}function M9(O){YQ(O),T.remove(O)}function YQ(O){let S=T.get(O).programs;if(S!==void 0){if(S.forEach(function(d){e.releaseProgram(d)}),O.isShaderMaterial)e.releaseShaderCache(O)}}this.renderBufferDirect=function(O,S,d,g,p,F0){if(S===null)S=PJ;let z0=p.isMesh&&p.matrixWorld.determinantAffine()<0,L0=B7(O,S,d,g,p);L.setMaterial(g,z0);let T0=d.index,S0=1;if(g.wireframe===!0){if(T0=R0.getWireframeAttribute(d),T0===void 0)return;S0=2}let s0=d.drawRange,c0=d.attributes.position,C0=s0.start*S0,UJ=(s0.start+s0.count)*S0;if(F0!==null)C0=Math.max(C0,F0.start*S0),UJ=Math.min(UJ,(F0.start+F0.count)*S0);if(T0!==null)C0=Math.max(C0,0),UJ=Math.min(UJ,T0.count);else if(c0!==void 0&&c0!==null)C0=Math.max(C0,0),UJ=Math.min(UJ,c0.count);let wJ=UJ-C0;if(wJ<0||wJ===1/0)return;O0.setup(p,g,L0,d,T0);let BJ,OJ=w;if(T0!==null)BJ=N0.get(T0),OJ=q0,OJ.setIndex(BJ);if(p.isMesh)if(g.wireframe===!0)L.setLineWidth(g.wireframeLinewidth*AJ()),OJ.setMode(f.LINES);else OJ.setMode(f.TRIANGLES);else if(p.isLine){let hJ=g.linewidth;if(hJ===void 0)hJ=1;if(L.setLineWidth(hJ*AJ()),p.isLineSegments)OJ.setMode(f.LINES);else if(p.isLineLoop)OJ.setMode(f.LINE_LOOP);else OJ.setMode(f.LINE_STRIP)}else if(p.isPoints)OJ.setMode(f.POINTS);else if(p.isSprite)OJ.setMode(f.TRIANGLES);if(p.isBatchedMesh)if(!l0.get("WEBGL_multi_draw")){let{_multiDrawStarts:hJ,_multiDrawCounts:_0,_multiDrawCount:mJ}=p,HJ=T0?N0.get(T0).bytesPerElement:1,Q9=T.get(g).currentProgram.getUniforms();for(let G9=0;G9<mJ;G9++)Q9.setValue(f,"_gl_DrawID",G9),OJ.render(hJ[G9]/HJ,_0[G9])}else OJ.renderMultiDraw(p._multiDrawStarts,p._multiDrawCounts,p._multiDrawCount);else if(p.isInstancedMesh)OJ.renderInstances(C0,wJ,p.count);else if(d.isInstancedBufferGeometry){let hJ=d._maxInstanceCount!==void 0?d._maxInstanceCount:1/0,_0=Math.min(d.instanceCount,hJ);OJ.renderInstances(C0,wJ,_0)}else OJ.render(C0,wJ)};function r7(O,S,d,g){if(h!==null&&O.isNodeMaterial)h.setObject(g,O);if($J===!0)Y0.setState(O,d,!1);if(O.transparent===!0&&O.side===C9&&O.forceSinglePass===!1)O.side=Y9,O.needsUpdate=!0,u8(O,S,g),O.side=N7,O.needsUpdate=!0,u8(O,S,g),O.side=C9;else u8(O,S,g)}this.compile=function(O,S,d=null){if(d===null)d=O;if(h!==null)h.renderStart(O,S,d);if(k=V0.get(d),k.init(S),P.push(k),d.traverseVisible(function(p){if(p.isLight&&p.layers.test(S.layers)){if(k.pushLight(p),p.castShadow)k.pushShadow(p)}}),O!==d)O.traverseVisible(function(p){if(p.isLight&&p.layers.test(S.layers)){if(k.pushLight(p),p.castShadow)k.pushShadow(p)}});if(k.setupLights(),h!==null)h.updateLights(k.state.lightsArray);if(DJ=this.localClippingEnabled,$J=Y0.init(this.clippingPlanes,DJ),$J===!0)Y0.setGlobalState(this.clippingPlanes,S);if(h!==null)b0.render(k.state.shadowsArray,d,S);let g=new Set;if(O.traverse(function(p){if(!(p.isMesh||p.isPoints||p.isLine||p.isSprite))return;let F0=p.material;if(F0)if(Array.isArray(F0))for(let z0=0;z0<F0.length;z0++){let L0=F0[z0];r7(L0,d,S,p),g.add(L0)}else r7(F0,d,S,p),g.add(F0)}),k=P.pop(),h!==null)h.renderEnd();return g},this.compileAsync=function(O,S,d=null){let g=this.compile(O,S,d);return new Promise((p)=>{function F0(){if(g.forEach(function(z0){let T0=T.get(z0).currentProgram;if(T0===void 0||T0.isReady())g.delete(z0)}),g.size===0){p(O);return}setTimeout(F0,10)}if(l0.get("KHR_parallel_shader_compile")!==null)F0();else setTimeout(F0,10)})};let t9=null;function UQ(O){if(t9)t9(O)}function B0(){B9.stop()}function J9(){B9.start()}let B9=new _K;if(B9.setAnimationLoop(UQ),typeof self<"u")B9.setContext(self);this.setAnimationLoop=function(O){t9=O,U0.setAnimationLoop(O),O===null?B9.stop():B9.start()},U0.addEventListener("sessionstart",B0),U0.addEventListener("sessionend",J9),this.render=function(O,S){if(S!==void 0&&S.isCamera!==!0){m0("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(c===!0)return;if(h!==null)h.renderStart(O,S);let d=U0.enabled===!0&&U0.isPresenting===!0,g=V!==null&&(u===null||d)&&V.begin(I,u);if(O.matrixWorldAutoUpdate===!0)O.updateMatrixWorld();if(S.parent===null&&S.matrixWorldAutoUpdate===!0)S.updateMatrixWorld();if(U0.enabled===!0&&U0.isPresenting===!0&&(V===null||V.isCompositing()===!1)){if(U0.cameraAutoUpdate===!0)U0.updateCamera(S);S=U0.getCamera()}if(O.isScene===!0)O.onBeforeRender(I,O,S,u);if(k=V0.get(O,P.length),k.init(S),k.state.textureUnits=l.getTextureUnits(),P.push(k),WJ.multiplyMatrices(S.projectionMatrix,S.matrixWorldInverse),e0.setFromProjectionMatrix(WJ,f$,S.reversedDepth),DJ=this.localClippingEnabled,$J=Y0.init(this.clippingPlanes,DJ),M=j0.get(O,_.length),M.init(),_.push(M),U0.enabled===!0&&U0.isPresenting===!0){let z0=I.xr.getDepthSensingMesh();if(z0!==null)sJ(z0,S,-1/0,I.sortObjects)}if(sJ(O,S,0,I.sortObjects),M.finish(),h!==null)h.updateLights(k.state.lightsArray);if(I.sortObjects===!0)M.sort(G0,h0);if(CJ=U0.enabled===!1||U0.isPresenting===!1||U0.hasDepthSensing()===!1,CJ)x0.addToRenderList(M,O);if(this.info.render.frame++,this.info.autoReset===!0)this.info.reset();if($J===!0)Y0.beginShadows();let p=k.state.shadowsArray;if(b0.render(p,O,S),$J===!0)Y0.endShadows();if((g&&V.hasRenderPass())===!1){let{opaque:z0,transmissive:L0}=M;if(k.setupLights(),S.isArrayCamera){let T0=S.cameras;if(L0.length>0)for(let S0=0,s0=T0.length;S0<s0;S0++){let c0=T0[S0];L8(z0,L0,O,c0)}if(CJ)x0.render(O);for(let S0=0,s0=T0.length;S0<s0;S0++){let c0=T0[S0];W9(M,O,c0,c0.viewport)}}else{if(L0.length>0)L8(z0,L0,O,S);if(CJ)x0.render(O);W9(M,O,S)}}if(u!==null&&Q0===0)l.updateMultisampleRenderTarget(u),l.updateRenderTargetMipmap(u);if(g)V.end(I);if(O.isScene===!0)O.onAfterRender(I,O,S);if(O0.resetDefaultState(),H0=-1,i=null,P.pop(),P.length>0){if(k=P[P.length-1],l.setTextureUnits(k.state.textureUnits),$J===!0)Y0.setGlobalState(I.clippingPlanes,k.state.camera)}else k=null;if(_.pop(),_.length>0)M=_[_.length-1];else M=null;if(h!==null)h.renderEnd()};function sJ(O,S,d,g){if(O.visible===!1)return;if(O.layers.test(S.layers)){if(O.isGroup)d=O.renderOrder;else if(O.isLOD){if(O.autoUpdate===!0)O.update(S)}else if(O.isLightProbeGrid)k.pushLightProbeGrid(O);else if(O.isLight){if(k.pushLight(O),O.castShadow)k.pushShadow(O)}else if(O.isSprite){if(!O.frustumCulled||O.intersectsFrustum(e0)){if(g)ZJ.setFromMatrixPosition(O.matrixWorld).applyMatrix4(WJ);let z0=o.update(O),L0=O.material;if(L0.visible)M.push(O,z0,L0,d,ZJ.z,null,S)}}else if(O.isMesh||O.isLine||O.isPoints){if(!O.frustumCulled||O.intersectsFrustum(e0)){let z0=o.update(O),L0=O.material;if(g){if(O.boundingSphere!==void 0){if(O.boundingSphere===null)O.computeBoundingSphere();ZJ.copy(O.boundingSphere.center)}else{if(z0.boundingSphere===null)z0.computeBoundingSphere();ZJ.copy(z0.boundingSphere.center)}ZJ.applyMatrix4(O.matrixWorld).applyMatrix4(WJ)}if(Array.isArray(L0)){let T0=z0.groups;for(let S0=0,s0=T0.length;S0<s0;S0++){let c0=T0[S0],C0=L0[c0.materialIndex];if(C0&&C0.visible)M.push(O,z0,C0,d,ZJ.z,c0,S)}}else if(L0.visible)M.push(O,z0,L0,d,ZJ.z,null,S)}}}let F0=O.children;for(let z0=0,L0=F0.length;z0<L0;z0++)sJ(F0[z0],S,d,g)}function W9(O,S,d,g){let{opaque:p,transmissive:F0,transparent:z0}=O;if(k.setupLightsView(d),$J===!0)Y0.setGlobalState(I.clippingPlanes,d);if(g)L.viewport($0.copy(g));if(p.length>0)M8(p,S,d);if(F0.length>0)M8(F0,S,d);if(z0.length>0)M8(z0,S,d);L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function L8(O,S,d,g){if((d.isScene===!0?d.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[g.id]===void 0){let C0=l0.has("EXT_color_buffer_half_float")||l0.has("EXT_color_buffer_float");k.state.transmissionRenderTarget[g.id]=new O9(1,1,{generateMipmaps:!0,type:C0?s9:x9,minFilter:w8,samples:Math.max(4,YJ.samples),stencilBuffer:Z,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:XJ.workingColorSpace})}let F0=k.state.transmissionRenderTarget[g.id],z0=g.viewport||$0;F0.setSize(z0.z*I.transmissionResolutionScale,z0.w*I.transmissionResolutionScale);let L0=I.getRenderTarget(),T0=I.getActiveCubeFace(),S0=I.getActiveMipmapLevel();if(I.setRenderTarget(F0),I.getClearColor(f0),RJ=I.getClearAlpha(),RJ<1)I.setClearColor(16777215,0.5);if(I.clear(),CJ)x0.render(d);let s0=I.toneMapping;I.toneMapping=b9;let c0=g.viewport;if(g.viewport!==void 0)g.viewport=void 0;if(k.setupLightsView(g),$J===!0)Y0.setGlobalState(I.clippingPlanes,g);if(M8(O,d,g),l.updateMultisampleRenderTarget(F0),l.updateRenderTargetMipmap(F0),l0.has("WEBGL_multisampled_render_to_texture")===!1){let C0=!1;for(let UJ=0,wJ=S.length;UJ<wJ;UJ++){let BJ=S[UJ],{object:OJ,geometry:hJ,material:_0,group:mJ}=BJ;if(_0.side===C9&&OJ.layers.test(g.layers)){let HJ=_0.side;_0.side=Y9,_0.needsUpdate=!0,l8(OJ,d,g,hJ,_0,mJ),_0.side=HJ,_0.needsUpdate=!0,C0=!0}}if(C0===!0)l.updateMultisampleRenderTarget(F0),l.updateRenderTargetMipmap(F0)}if(I.setRenderTarget(L0,T0,S0),I.setClearColor(f0,RJ),c0!==void 0)g.viewport=c0;I.toneMapping=s0}function M8(O,S,d){let g=S.isScene===!0?S.overrideMaterial:null;for(let p=0,F0=O.length;p<F0;p++){let z0=O[p],{object:L0,geometry:T0,group:S0}=z0,s0=z0.material;if(s0.allowOverride===!0&&g!==null)s0=g;if(L0.layers.test(d.layers))l8(L0,S,d,T0,s0,S0)}}function l8(O,S,d,g,p,F0){if(h!==null&&p.isNodeMaterial)h.setObject(O,p);if(O.onBeforeRender(I,S,d,g,p,F0),O.modelViewMatrix.multiplyMatrices(d.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),p.onBeforeRender(I,S,d,g,O,F0),p.transparent===!0&&p.side===C9&&p.forceSinglePass===!1)p.side=Y9,p.needsUpdate=!0,I.renderBufferDirect(d,S,g,p,O,F0),p.side=N7,p.needsUpdate=!0,I.renderBufferDirect(d,S,g,p,O,F0),p.side=C9;else I.renderBufferDirect(d,S,g,p,O,F0);O.onAfterRender(I,S,d,g,p,F0)}function u8(O,S,d){if(S.isScene!==!0)S=PJ;let g=T.get(O),p=k.state.lights,F0=k.state.shadowsArray,z0=p.state.version,L0=e.getParameters(O,p.state,F0,S,d,k.state.lightProbeGridArray),T0=e.getProgramCacheKey(L0),S0=g.programs;g.environment=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?S.environment:null,g.fog=S.fog;let s0=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap;if(g.envMap=W0.get(O.envMap||g.environment,s0),g.envMapRotation=g.environment!==null&&O.envMap===null?S.environmentRotation:O.envMapRotation,S0===void 0)O.addEventListener("dispose",L9),S0=new Map,g.programs=S0;let c0=S0.get(T0);if(c0!==void 0){if(g.currentProgram===c0&&g.lightsStateVersion===z0)return I9(O,L0),c0}else{if(L0.uniforms=e.getUniforms(O),h!==null&&O.isNodeMaterial)h.build(O,d,L0);O.onBeforeCompile(L0,I),c0=e.acquireProgram(L0,T0),S0.set(T0,c0),g.uniforms=L0.uniforms}let C0=g.uniforms;if(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)C0.clippingPlanes=Y0.uniform;if(I9(O,L0),g.needsLights=e7(O),g.lightsStateVersion=z0,g.needsLights)C0.ambientLightColor.value=p.state.ambient,C0.lightProbe.value=p.state.probe,C0.sunLights.value=p.state.sun,C0.sunLightShadows.value=p.state.sunShadow,C0.directionalLights.value=p.state.directional,C0.directionalLightShadows.value=p.state.directionalShadow,C0.spotLights.value=p.state.spot,C0.spotLightShadows.value=p.state.spotShadow,C0.rectAreaLights.value=p.state.rectArea,C0.ltc_1.value=p.state.rectAreaLTC1,C0.ltc_2.value=p.state.rectAreaLTC2,C0.pointLights.value=p.state.point,C0.pointLightShadows.value=p.state.pointShadow,C0.hemisphereLights.value=p.state.hemi,C0.sunShadowMatrix.value=p.state.sunShadowMatrix,C0.sunShadowCascade.value=p.state.sunShadowCascade,C0.directionalShadowMatrix.value=p.state.directionalShadowMatrix,C0.spotLightMatrix.value=p.state.spotLightMatrix,C0.spotLightMap.value=p.state.spotLightMap,C0.pointShadowMatrix.value=p.state.pointShadowMatrix;return g.lightProbeGrid=k.state.lightProbeGridArray.length>0,g.currentProgram=c0,g.uniformsList=null,c0}function t7(O){if(O.uniformsList===null){let S=O.currentProgram.getUniforms();O.uniformsList=a7.seqWithValue(S.seq,O.uniforms)}return O.uniformsList}function I9(O,S){let d=T.get(O);d.outputColorSpace=S.outputColorSpace,d.batching=S.batching,d.batchingColor=S.batchingColor,d.instancing=S.instancing,d.instancingColor=S.instancingColor,d.instancingMorph=S.instancingMorph,d.skinning=S.skinning,d.morphTargets=S.morphTargets,d.morphNormals=S.morphNormals,d.morphColors=S.morphColors,d.morphTargetsCount=S.morphTargetsCount,d.numClippingPlanes=S.numClippingPlanes,d.numIntersection=S.numClipIntersection,d.vertexAlphas=S.vertexAlphas,d.vertexTangents=S.vertexTangents,d.toneMapping=S.toneMapping}function B8(O,S){if(O.length===0)return null;if(O.length===1)return O[0].texture!==null?O[0]:null;j.setFromMatrixPosition(S.matrixWorld);for(let d=0,g=O.length;d<g;d++){let p=O[d];if(p.texture!==null&&p.boundingBox.containsPoint(j))return p}return null}function B7(O,S,d,g,p){if(S.isScene!==!0)S=PJ;l.resetTextureUnits();let F0=S.fog,z0=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?S.environment:null,L0=u===null?I.outputColorSpace:u.isXRRenderTarget===!0?u.texture.colorSpace:XJ.workingColorSpace,T0=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,S0=W0.get(g.envMap||z0,T0),s0=g.vertexColors===!0&&!!d.attributes.color&&d.attributes.color.itemSize===4,c0=!!d.attributes.tangent&&(!!g.normalMap||g.anisotropy>0),C0=!!d.morphAttributes.position,UJ=!!d.morphAttributes.normal,wJ=!!d.morphAttributes.color,BJ=b9;if(g.toneMapped){if(u===null||u.isXRRenderTarget===!0)BJ=I.toneMapping}let OJ=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,hJ=OJ!==void 0?OJ.length:0,_0=T.get(g),mJ=k.state.lights;if($J===!0){if(DJ===!0||O!==i){let IJ=O===i&&g.id===H0;Y0.setState(g,O,IJ)}}let HJ=!1;if(g.version===_0.__version){if(_0.needsLights&&_0.lightsStateVersion!==mJ.state.version)HJ=!0;else if(_0.outputColorSpace!==L0)HJ=!0;else if(p.isBatchedMesh&&_0.batching===!1)HJ=!0;else if(!p.isBatchedMesh&&_0.batching===!0)HJ=!0;else if(p.isBatchedMesh&&_0.batchingColor===!0&&p._colorsTexture===null)HJ=!0;else if(p.isBatchedMesh&&_0.batchingColor===!1&&p._colorsTexture!==null)HJ=!0;else if(p.isInstancedMesh&&_0.instancing===!1)HJ=!0;else if(!p.isInstancedMesh&&_0.instancing===!0)HJ=!0;else if(p.isSkinnedMesh&&_0.skinning===!1)HJ=!0;else if(!p.isSkinnedMesh&&_0.skinning===!0)HJ=!0;else if(p.isInstancedMesh&&_0.instancingColor===!0&&p.instanceColor===null)HJ=!0;else if(p.isInstancedMesh&&_0.instancingColor===!1&&p.instanceColor!==null)HJ=!0;else if(p.isInstancedMesh&&_0.instancingMorph===!0&&p.morphTexture===null)HJ=!0;else if(p.isInstancedMesh&&_0.instancingMorph===!1&&p.morphTexture!==null)HJ=!0;else if(_0.envMap!==S0)HJ=!0;else if(g.fog===!0&&_0.fog!==F0)HJ=!0;else if(_0.numClippingPlanes!==void 0&&(_0.numClippingPlanes!==Y0.numPlanes||_0.numIntersection!==Y0.numIntersection))HJ=!0;else if(_0.vertexAlphas!==s0)HJ=!0;else if(_0.vertexTangents!==c0)HJ=!0;else if(_0.morphTargets!==C0)HJ=!0;else if(_0.morphNormals!==UJ)HJ=!0;else if(_0.morphColors!==wJ)HJ=!0;else if(_0.toneMapping!==BJ)HJ=!0;else if(_0.morphTargetsCount!==hJ)HJ=!0;else if(!!_0.lightProbeGrid!==k.state.lightProbeGridArray.length>0)HJ=!0}else HJ=!0,_0.__version=g.version;let Q9=_0.currentProgram;if(HJ===!0){if(Q9=u8(g,S,p),h&&g.isNodeMaterial)h.onUpdateProgram(g,Q9,_0)}let G9=!1,N9=!1,e9=!1,VJ=Q9.getUniforms(),jJ=_0.uniforms;if(L.useProgram(Q9.program))G9=!0,N9=!0,e9=!0;if(g.id!==H0)H0=g.id,N9=!0;if(_0.needsLights){let IJ=B8(k.state.lightProbeGridArray,p);if(_0.lightProbeGrid!==IJ)_0.lightProbeGrid=IJ,N9=!0}if(G9||i!==O){if(L.buffers.depth.getReversed()&&O.reversedDepth!==!0)O._reversedDepth=!0,O.updateProjectionMatrix();VJ.setValue(f,"projectionMatrix",O.projectionMatrix),VJ.setValue(f,"viewMatrix",O.matrixWorldInverse);let Z9=VJ.map.cameraPosition;if(Z9!==void 0)Z9.setValue(f,SJ.setFromMatrixPosition(O.matrixWorld));if(YJ.logarithmicDepthBuffer)VJ.setValue(f,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2));if(g.isMeshPhongMaterial||g.isMeshToonMaterial||g.isMeshLambertMaterial||g.isMeshBasicMaterial||g.isMeshStandardMaterial||g.isShaderMaterial)VJ.setValue(f,"isOrthographic",O.isOrthographicCamera===!0);if(i!==O)i=O,N9=!0,e9=!0}if(_0.needsLights){if(mJ.state.sunShadowMap.length>0)VJ.setValue(f,"sunShadowMap",mJ.state.sunShadowMap,l);if(mJ.state.directionalShadowMap.length>0)VJ.setValue(f,"directionalShadowMap",mJ.state.directionalShadowMap,l);if(mJ.state.spotShadowMap.length>0)VJ.setValue(f,"spotShadowMap",mJ.state.spotShadowMap,l);if(mJ.state.pointShadowMap.length>0)VJ.setValue(f,"pointShadowMap",mJ.state.pointShadowMap,l)}if(p.isSkinnedMesh){VJ.setOptional(f,p,"bindMatrix"),VJ.setOptional(f,p,"bindMatrixInverse");let IJ=p.skeleton;if(IJ){if(IJ.boneTexture===null)IJ.computeBoneTexture();VJ.setValue(f,"boneTexture",IJ.boneTexture,l)}}if(p.isBatchedMesh){if(VJ.setOptional(f,p,"batchingTexture"),VJ.setValue(f,"batchingTexture",p._matricesTexture,l),VJ.setOptional(f,p,"batchingIdTexture"),VJ.setValue(f,"batchingIdTexture",p._indirectTexture,l),VJ.setOptional(f,p,"batchingColorTexture"),p._colorsTexture!==null)VJ.setValue(f,"batchingColorTexture",p._colorsTexture,l)}let j9=d.morphAttributes;if(j9.position!==void 0||j9.normal!==void 0||j9.color!==void 0)KJ.update(p,d,Q9);if(N9||_0.receiveShadow!==p.receiveShadow)_0.receiveShadow=p.receiveShadow,VJ.setValue(f,"receiveShadow",p.receiveShadow);if((g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial)&&g.envMap===null&&S.environment!==null)jJ.envMapIntensity.value=S.environmentIntensity;if(jJ.dfgLUT!==void 0)jJ.dfgLUT.value=zN();if(N9){if(VJ.setValue(f,"toneMappingExposure",I.toneMappingExposure),_0.needsLights)I7(jJ,e9);if(F0&&g.fog===!0)k0.refreshFogUniforms(jJ,F0);if(k0.refreshMaterialUniforms(jJ,g,X0,a,k.state.transmissionRenderTarget[O.id]),_0.needsLights&&_0.lightProbeGrid){let IJ=_0.lightProbeGrid;jJ.probesSH.value=IJ.texture,jJ.probesMin.value.copy(IJ.boundingBox.min),jJ.probesMax.value.copy(IJ.boundingBox.max),jJ.probesResolution.value.copy(IJ.resolution)}a7.upload(f,t7(_0),jJ,l)}if(g.isShaderMaterial&&g.uniformsNeedUpdate===!0)a7.upload(f,t7(_0),jJ,l),g.uniformsNeedUpdate=!1;if(g.isSpriteMaterial)VJ.setValue(f,"center",p.center);if(VJ.setValue(f,"modelViewMatrix",p.modelViewMatrix),VJ.setValue(f,"normalMatrix",p.normalMatrix),VJ.setValue(f,"modelMatrix",p.matrixWorld),g.uniformsGroups!==void 0){let IJ=g.uniformsGroups;for(let Z9=0,d9=IJ.length;Z9<d9;Z9++){let c8=IJ[Z9];A0.update(c8,Q9),A0.bind(c8,Q9)}}return Q9}function I7(O,S){O.ambientLightColor.needsUpdate=S,O.lightProbe.needsUpdate=S,O.sunLights.needsUpdate=S,O.sunLightShadows.needsUpdate=S,O.directionalLights.needsUpdate=S,O.directionalLightShadows.needsUpdate=S,O.pointLights.needsUpdate=S,O.pointLightShadows.needsUpdate=S,O.spotLights.needsUpdate=S,O.spotLightShadows.needsUpdate=S,O.rectAreaLights.needsUpdate=S,O.hemisphereLights.needsUpdate=S}function e7(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return n},this.getActiveMipmapLevel=function(){return Q0},this.getRenderTarget=function(){return u},this.setRenderTargetTextures=function(O,S,d){let g=T.get(O);if(g.__autoAllocateDepthBuffer=O.resolveDepthBuffer===!1,g.__autoAllocateDepthBuffer===!1)g.__useRenderToTexture=!1;T.get(O.texture).__webglTexture=S,T.get(O.depthTexture).__webglTexture=g.__autoAllocateDepthBuffer?void 0:d,g.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(O,S){let d=T.get(O);d.__webglFramebuffer=S,d.__useDefaultFramebuffer=S===void 0},this.setRenderTarget=function(O,S=0,d=0){u=O,n=S,Q0=d;let g=null,p=!1,F0=!1;if(O){let L0=T.get(O);if(L0.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(f.FRAMEBUFFER,L0.__webglFramebuffer),$0.copy(O.viewport),Z0.copy(O.scissor),g0=O.scissorTest,L.viewport($0),L.scissor(Z0),L.setScissorTest(g0),H0=-1;return}else if(L0.__webglFramebuffer===void 0)l.setupRenderTarget(O);else if(L0.__hasExternalTextures)l.rebindTextures(O,T.get(O.texture).__webglTexture,T.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){let s0=O.depthTexture;if(L0.__boundDepthTexture!==s0){if(s0!==null&&T.has(s0)&&(O.width!==s0.image.width||O.height!==s0.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");l.setupDepthRenderbuffer(O)}}let T0=O.texture;if(T0.isData3DTexture||T0.isDataArrayTexture||T0.isCompressedArrayTexture)F0=!0;let S0=T.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget){if(Array.isArray(S0[S]))g=S0[S][d];else g=S0[S];p=!0}else if(O.samples>0&&l.useMultisampledRTT(O)===!1)g=T.get(O).__webglMultisampledFramebuffer;else if(Array.isArray(S0))g=S0[d];else g=S0;$0.copy(O.viewport),Z0.copy(O.scissor),g0=O.scissorTest}else $0.copy(p0).multiplyScalar(X0).floor(),Z0.copy(y0).multiplyScalar(X0).floor(),g0=vJ;if(d!==0)g=b;if(L.bindFramebuffer(f.FRAMEBUFFER,g))L.drawBuffers(O,g);if(L.viewport($0),L.scissor(Z0),L.setScissorTest(g0),p){let L0=T.get(O.texture);f.framebufferTexture2D(f.FRAMEBUFFER,f.COLOR_ATTACHMENT0,f.TEXTURE_CUBE_MAP_POSITIVE_X+S,L0.__webglTexture,d)}else if(F0){let L0=S;for(let T0=0;T0<O.textures.length;T0++){let S0=T.get(O.textures[T0]);f.framebufferTextureLayer(f.FRAMEBUFFER,f.COLOR_ATTACHMENT0+T0,S0.__webglTexture,d,L0)}}else if(O!==null&&d!==0){let L0=T.get(O.texture);f.framebufferTexture2D(f.FRAMEBUFFER,f.COLOR_ATTACHMENT0,f.TEXTURE_2D,L0.__webglTexture,d)}H0=-1};function k7(O){let S=T.get(O);if(S.__readFormat!==O.format||S.__readType!==O.type)S.__readFormat=O.format,S.__readType=O.type,S.__formatReadable=YJ.textureFormatReadable(O.format),S.__typeReadable=YJ.textureTypeReadable(O.type);return S}if(this.readRenderTargetPixels=function(O,S,d,g,p,F0,z0,L0=0){if(!(O&&O.isWebGLRenderTarget)){m0("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let T0=T.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&z0!==void 0)T0=T0[z0];if(T0){L.bindFramebuffer(f.FRAMEBUFFER,T0);try{let S0=O.textures[L0],s0=S0.format,c0=S0.type;if(O.textures.length>1)f.readBuffer(f.COLOR_ATTACHMENT0+L0);let C0=k7(S0);if(C0.__formatReadable===!1){m0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(C0.__typeReadable===!1){m0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(S>=0&&S<=O.width-g&&(d>=0&&d<=O.height-p))f.readPixels(S,d,g,p,r.convert(s0),r.convert(c0),F0)}finally{let S0=u!==null?T.get(u).__webglFramebuffer:null;L.bindFramebuffer(f.FRAMEBUFFER,S0)}}},this.readRenderTargetPixelsAsync=async function(O,S,d,g,p,F0,z0,L0=0){if(!(O&&O.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let T0=T.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&z0!==void 0)T0=T0[z0];if(T0)if(S>=0&&S<=O.width-g&&(d>=0&&d<=O.height-p)){L.bindFramebuffer(f.FRAMEBUFFER,T0);let S0=O.textures[L0],s0=S0.format,c0=S0.type;if(O.textures.length>1)f.readBuffer(f.COLOR_ATTACHMENT0+L0);let C0=k7(S0);if(C0.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(C0.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let UJ=f.createBuffer();f.bindBuffer(f.PIXEL_PACK_BUFFER,UJ),f.bufferData(f.PIXEL_PACK_BUFFER,F0.byteLength,f.STREAM_READ),f.readPixels(S,d,g,p,r.convert(s0),r.convert(c0),0),f.bindBuffer(f.PIXEL_PACK_BUFFER,null);let wJ=u!==null?T.get(u).__webglFramebuffer:null;L.bindFramebuffer(f.FRAMEBUFFER,wJ);let BJ=f.fenceSync(f.SYNC_GPU_COMMANDS_COMPLETE,0);return f.flush(),await aZ(f,BJ,4),f.bindBuffer(f.PIXEL_PACK_BUFFER,UJ),f.getBufferSubData(f.PIXEL_PACK_BUFFER,0,F0),f.bindBuffer(f.PIXEL_PACK_BUFFER,null),f.deleteBuffer(UJ),f.deleteSync(BJ),F0}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(O,S=null,d=0){let g=Math.pow(2,-d),p=Math.floor(O.image.width*g),F0=Math.floor(O.image.height*g),z0=S!==null?S.x:0,L0=S!==null?S.y:0;l.setTexture2D(O,0),f.copyTexSubImage2D(f.TEXTURE_2D,d,0,0,z0,L0,p,F0),L.unbindTexture()},this.copyTextureToTexture=function(O,S,d=null,g=null,p=0,F0=0){let z0,L0,T0,S0,s0,c0,C0,UJ,wJ,BJ=O.isCompressedTexture?O.mipmaps[F0]:O.image;if(d!==null)z0=d.max.x-d.min.x,L0=d.max.y-d.min.y,T0=d.isBox3?d.max.z-d.min.z:1,S0=d.min.x,s0=d.min.y,c0=d.isBox3?d.min.z:0;else{let jJ=Math.pow(2,-p);if(z0=Math.floor(BJ.width*jJ),L0=Math.floor(BJ.height*jJ),O.isDataArrayTexture)T0=BJ.depth;else if(O.isData3DTexture)T0=Math.floor(BJ.depth*jJ);else T0=1;S0=0,s0=0,c0=0}if(g!==null)C0=g.x,UJ=g.y,wJ=g.z;else C0=0,UJ=0,wJ=0;let OJ=r.convert(S.format),hJ=r.convert(S.type),_0;if(S.isData3DTexture)l.setTexture3D(S,0),_0=f.TEXTURE_3D;else if(S.isDataArrayTexture||S.isCompressedArrayTexture)l.setTexture2DArray(S,0),_0=f.TEXTURE_2D_ARRAY;else l.setTexture2D(S,0),_0=f.TEXTURE_2D;L.activeTexture(f.TEXTURE0),L.pixelStorei(f.UNPACK_FLIP_Y_WEBGL,S.flipY),L.pixelStorei(f.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),L.pixelStorei(f.UNPACK_ALIGNMENT,S.unpackAlignment);let mJ=L.getParameter(f.UNPACK_ROW_LENGTH),HJ=L.getParameter(f.UNPACK_IMAGE_HEIGHT),Q9=L.getParameter(f.UNPACK_SKIP_PIXELS),G9=L.getParameter(f.UNPACK_SKIP_ROWS),N9=L.getParameter(f.UNPACK_SKIP_IMAGES);L.pixelStorei(f.UNPACK_ROW_LENGTH,BJ.width),L.pixelStorei(f.UNPACK_IMAGE_HEIGHT,BJ.height),L.pixelStorei(f.UNPACK_SKIP_PIXELS,S0),L.pixelStorei(f.UNPACK_SKIP_ROWS,s0),L.pixelStorei(f.UNPACK_SKIP_IMAGES,c0);let e9=O.isDataArrayTexture||O.isData3DTexture,VJ=S.isDataArrayTexture||S.isData3DTexture;if(O.isDepthTexture){let jJ=T.get(O),j9=T.get(S),IJ=T.get(jJ.__renderTarget),Z9=T.get(j9.__renderTarget);L.bindFramebuffer(f.READ_FRAMEBUFFER,IJ.__webglFramebuffer),L.bindFramebuffer(f.DRAW_FRAMEBUFFER,Z9.__webglFramebuffer);for(let d9=0;d9<T0;d9++){if(e9)f.framebufferTextureLayer(f.READ_FRAMEBUFFER,f.COLOR_ATTACHMENT0,T.get(O).__webglTexture,p,c0+d9),f.framebufferTextureLayer(f.DRAW_FRAMEBUFFER,f.COLOR_ATTACHMENT0,T.get(S).__webglTexture,F0,wJ+d9);f.blitFramebuffer(S0,s0,z0,L0,C0,UJ,z0,L0,f.DEPTH_BUFFER_BIT,f.NEAREST)}L.bindFramebuffer(f.READ_FRAMEBUFFER,null),L.bindFramebuffer(f.DRAW_FRAMEBUFFER,null)}else if(p!==0||O.isRenderTargetTexture||T.has(O)){let jJ=T.get(O),j9=T.get(S);L.bindFramebuffer(f.READ_FRAMEBUFFER,J0),L.bindFramebuffer(f.DRAW_FRAMEBUFFER,v);for(let IJ=0;IJ<T0;IJ++){if(e9)f.framebufferTextureLayer(f.READ_FRAMEBUFFER,f.COLOR_ATTACHMENT0,jJ.__webglTexture,p,c0+IJ);else f.framebufferTexture2D(f.READ_FRAMEBUFFER,f.COLOR_ATTACHMENT0,f.TEXTURE_2D,jJ.__webglTexture,p);if(VJ)f.framebufferTextureLayer(f.DRAW_FRAMEBUFFER,f.COLOR_ATTACHMENT0,j9.__webglTexture,F0,wJ+IJ);else f.framebufferTexture2D(f.DRAW_FRAMEBUFFER,f.COLOR_ATTACHMENT0,f.TEXTURE_2D,j9.__webglTexture,F0);if(p!==0)f.blitFramebuffer(S0,s0,z0,L0,C0,UJ,z0,L0,f.COLOR_BUFFER_BIT,f.NEAREST);else if(VJ)f.copyTexSubImage3D(_0,F0,C0,UJ,wJ+IJ,S0,s0,z0,L0);else f.copyTexSubImage2D(_0,F0,C0,UJ,S0,s0,z0,L0)}L.bindFramebuffer(f.READ_FRAMEBUFFER,null),L.bindFramebuffer(f.DRAW_FRAMEBUFFER,null)}else if(VJ)if(O.isDataTexture||O.isData3DTexture)f.texSubImage3D(_0,F0,C0,UJ,wJ,z0,L0,T0,OJ,hJ,BJ.data);else if(S.isCompressedArrayTexture)f.compressedTexSubImage3D(_0,F0,C0,UJ,wJ,z0,L0,T0,OJ,BJ.data);else f.texSubImage3D(_0,F0,C0,UJ,wJ,z0,L0,T0,OJ,hJ,BJ);else if(O.isDataTexture)f.texSubImage2D(f.TEXTURE_2D,F0,C0,UJ,z0,L0,OJ,hJ,BJ.data);else if(O.isCompressedTexture)f.compressedTexSubImage2D(f.TEXTURE_2D,F0,C0,UJ,BJ.width,BJ.height,OJ,BJ.data);else f.texSubImage2D(f.TEXTURE_2D,F0,C0,UJ,z0,L0,OJ,hJ,BJ);if(L.pixelStorei(f.UNPACK_ROW_LENGTH,mJ),L.pixelStorei(f.UNPACK_IMAGE_HEIGHT,HJ),L.pixelStorei(f.UNPACK_SKIP_PIXELS,Q9),L.pixelStorei(f.UNPACK_SKIP_ROWS,G9),L.pixelStorei(f.UNPACK_SKIP_IMAGES,N9),F0===0&&S.generateMipmaps)f.generateMipmap(_0);L.unbindTexture()},this.initRenderTarget=function(O){if(T.get(O).__webglFramebuffer===void 0)l.setupRenderTarget(O)},this.initTexture=function(O){if(O.isCubeTexture)l.setTextureCube(O,0);else if(O.isData3DTexture)l.setTexture3D(O,0);else if(O.isDataArrayTexture||O.isCompressedArrayTexture)l.setTexture2DArray(O,0);else l.setTexture2D(O,0);L.unbindTexture()},this.resetState=function(){n=0,Q0=0,u=null,L.reset(),O0.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return f$}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=XJ._getDrawingBufferColorSpace(J),Q.unpackColorSpace=XJ._getUnpackColorSpace()}}var PN=1.6,P0={minX:-13.5,maxX:13.5,minZ:-14.5,maxZ:15.5,H:4.2},ZQ=[-9.5,-3,3.5],KQ=7,m9=0.62,pK=[0.42,1.02,1.62],VW=[0.35,0.95,1.55],mK=[-13,-6.25,0.25,6.9],LW=2.3,CN=3.7,dK=2.5,wN=3.4,HQ=0.32,V8=[2001476,3120780,15245344,8172354,1469271,12742718,5999658,9067076];function d8(J,Q,$){let W=document.createElement("canvas");W.width=J,W.height=Q;let Z=W.getContext("2d");$(Z);let K=new c6(W);return K.colorSpace=D7,K}function MW(J,Q,$,W,Z,K){J.beginPath(),J.moveTo(Q+K,$),J.arcTo(Q+W,$,Q+W,$+Z,K),J.arcTo(Q+W,$+Z,Q,$+Z,K),J.arcTo(Q,$+Z,Q,$,K),J.arcTo(Q,$,Q+W,$,K),J.closePath()}function r9(J,Q,$){return Math.max(Q,Math.min($,J))}function M7(J,Q){return 1-Math.exp(-Q*J)}function XQ(J,Q){let $=(Q-J+Math.PI)%(Math.PI*2)-Math.PI;if($<-Math.PI)$+=Math.PI*2;return $}function lK(J){let Q=J.toLowerCase();if(/fruit|vegetable|apple|banana|tomato|onion|potato/.test(Q))return{kind:"crate",w:0.72,h:0.3,d:0.54};if(/milk pouch/.test(Q))return{kind:"pouch",w:0.2,h:0.3,d:0.11};if(/oil|ghee|shampoo|dishwash|liquid|coconut|sunflower/.test(Q))return{kind:"bottle",w:0.21,h:0.35,d:0.21};if(/atta|rice|dal|sugar|detergent|flour|5 kg|4 kg|2 kg/.test(Q))return{kind:"cartonBig",w:0.44,h:0.36,d:0.22};if(/soap|toothpaste|chilli|turmeric|masala|chips|chocolate|noodle|salt/.test(Q))return{kind:"small",w:0.24,h:0.25,d:0.11};if(/biscuit|tea|coffee|bread|curd|paneer|butter|eggs/.test(Q))return{kind:"cartonMed",w:0.32,h:0.27,d:0.16};return{kind:"cartonMed",w:0.32,h:0.29,d:0.16}}var TN=[[/apple/,12597547],[/banana/,15254833],[/tomato/,14111783],[/onion/,11570519],[/potato/,13213795]];function uK(J,Q){let $=!!Q.reducedMotion,W=!!Q.touch,Z=[],K=(A)=>{return Z.push(A),A},H;try{H=new OW({antialias:!W,powerPreference:"high-performance"})}catch(A){throw Q.onFatal?.(A),A}let X=W?1.6:2,Y=Math.min(window.devicePixelRatio||1,X);H.setPixelRatio(Y),H.setSize(J.clientWidth||1,J.clientHeight||1),H.outputColorSpace=D7,H.toneMapping=v7,H.toneMappingExposure=1.02,H.shadowMap.enabled=!0,H.shadowMap.type=A6,H.domElement.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;outline:none;",J.appendChild(H.domElement);let U=H.domElement,N=new g6;N.background=new t0(15659754),N.fog=new m7(15659754,26,58);let q=new rJ(66,(J.clientWidth||1)/Math.max(1,J.clientHeight||1),0.08,70);q.rotation.order="YXZ",N.add(new o6(16774886,13622479,0.85));let G=new t6(16777215,1.35);G.position.set(6,9,5),G.castShadow=!0,G.shadow.mapSize.set(1024,1024),G.shadow.camera.left=-17,G.shadow.camera.right=17,G.shadow.camera.top=17,G.shadow.camera.bottom=-17,G.shadow.camera.near=2,G.shadow.camera.far=30,G.shadow.bias=-0.0006,N.add(G);for(let[A,y]of[[-5,-9],[5,-9],[-5,4],[5,4]]){let s=new c7(16773590,26,20,1.9);s.position.set(A,3.9,y),N.add(s)}let R=K(d8(512,512,(A)=>{A.fillStyle="#e9e4d8",A.fillRect(0,0,512,512);for(let y=0;y<900;y++)A.fillStyle=Math.random()>0.5?"rgba(255,255,255,0.25)":"rgba(120,120,105,0.10)",A.fillRect(Math.random()*512,Math.random()*512,2,2);A.strokeStyle="#cfc9ba",A.lineWidth=5;for(let y=0;y<=4;y++)A.beginPath(),A.moveTo(y*128,0),A.lineTo(y*128,512),A.stroke(),A.beginPath(),A.moveTo(0,y*128),A.lineTo(512,y*128),A.stroke()}));R.wrapS=R.wrapT=P6,R.repeat.set(7,7.5),R.anisotropy=Math.min(8,H.capabilities.getMaxAnisotropy());let B=K(new QJ({map:R})),z=K(new tJ(P0.maxX-P0.minX,P0.maxZ-P0.minZ)),F=new w0(z,B);F.rotation.x=-Math.PI/2,F.position.set((P0.minX+P0.maxX)/2,0,(P0.minZ+P0.maxZ)/2),F.receiveShadow=!0,N.add(F);let E=K(d8(128,128,(A)=>{let y=A.createRadialGradient(64,64,6,64,64,62);y.addColorStop(0,"rgba(25,45,28,0.5)"),y.addColorStop(1,"rgba(25,45,28,0)"),A.fillStyle=y,A.fillRect(0,0,128,128)})),C=K(new V9({map:E,transparent:!0,opacity:0.28,depthWrite:!1}));function j(A,y,s,m){let K0=K(new tJ(A,y)),E0=new w0(K0,C);E0.rotation.x=-Math.PI/2,E0.position.set(s,0.012,m),N.add(E0)}let M=K(new QJ({color:16249830})),k=K(new QJ({color:2911817}));function _(A,y,s,m,K0,E0=0){let M0=new w0(K(new a0(A,y,0.3)),M);M0.position.set(s,m,K0),M0.rotation.y=E0,M0.receiveShadow=!0,N.add(M0)}_(P0.maxX-P0.minX+1,P0.H,0,P0.H/2,P0.minZ-0.15),_(0.3,P0.H,P0.minX-0.15,P0.H/2,(P0.minZ+P0.maxZ)/2,Math.PI/2),_(0.3,P0.H,P0.maxX+0.15,P0.H/2,(P0.minZ+P0.maxZ)/2,Math.PI/2);let P=K(new a0(P0.maxX-P0.minX+0.4,0.55,0.12)),V=new w0(P,k);V.position.set(0,1.05,P0.minZ+0.02),N.add(V);for(let A of[-1,1]){let y=new w0(K(new a0(0.12,0.55,P0.maxZ-P0.minZ+0.4)),k);y.position.set(A*(P0.maxX-0.02),1.05,(P0.minZ+P0.maxZ)/2),N.add(y)}let I=K(new QJ({color:15922415})),c=new w0(K(new tJ(P0.maxX-P0.minX,P0.maxZ-P0.minZ)),I);c.rotation.x=Math.PI/2,c.position.set(0,P0.H,(P0.minZ+P0.maxZ)/2),N.add(c);let h=K(new a0(2.6,0.1,0.9)),b=K(new V9({color:16776168}));for(let A of[-11.5,-6.5,-1.5,3.5,8.5,13])for(let y of[-6.5,0,6.5]){let s=new w0(h,b);s.position.set(y,P0.H-0.07,A),N.add(s)}let J0=K(d8(1024,256,(A)=>{A.fillStyle="#14532d",MW(A,20,24,984,208,40),A.fill(),A.fillStyle="#f7c845",A.font="900 116px system-ui, sans-serif",A.textAlign="center",A.textBaseline="middle",A.fillText("BACHAT FRESH MART",512,106),A.fillStyle="#d9f2e4",A.font="600 48px system-ui, sans-serif",A.fillText(`Serving ${Q.societyName||"your society"}`,512,190)})),v=K(new V9({map:J0})),n=new w0(K(new tJ(10.5,2.6)),v);n.position.set(0,3,P0.minZ+0.34),N.add(n);let Q0=[],u=(A,y,s,m)=>Q0.push([A,y,s,m]);function H0(A,y){for(let[s,m,K0,E0]of Q0)if(A>s-HQ&&A<m+HQ&&y>K0-HQ&&y<E0+HQ)return!0;return!1}let i=new R9;N.add(i);let $0=new i6,Z0="/uploads/products/_fallback.svg",g0=new Map,f0=new Set(Q.products.map((A)=>A.imageUrl||Z0)).size,RJ=0,o0={fired:!1},a=()=>{if(!o0.fired)o0.fired=!0,Q.onReady?.()},X0=()=>{if(RJ++,Q.onProgress?.(Math.min(RJ,f0),f0),RJ>=f0)a()};function G0(A){let y=A||Z0,s=g0.get(y);if(s)return s;let m=$0.load(y,X0,void 0,X0);return m.colorSpace=D7,m.anisotropy=Math.min(4,H.capabilities.getMaxAnisotropy()),g0.set(y,m),K(m),m}setTimeout(a,6500);let h0=K(new a0(1,1,1)),p0=K(new p9(0.5,0.5,1,14)),y0=K(new tJ(1,1)),vJ=K(new p9(0.504,0.504,1,14,1,!0,-1.05,2.1)),e0=K(new R7(0.5,10,8)),$J=Q.categories.slice(0,8),DJ=(A)=>/fruit|vegetab|sabzi/i.test(A),WJ=(A)=>/dairy|egg|milk/i.test(A),SJ=[],ZJ=null,PJ=null;for(let A of $J)if(!ZJ&&DJ(A.name))ZJ=A;else if(!PJ&&WJ(A.name))PJ=A;else SJ.push(A);let CJ=new Map;for(let A of Q.products){if(!CJ.has(A.categoryId))CJ.set(A.categoryId,[]);CJ.get(A.categoryId).push(A)}let AJ=[],f=new Map,pJ=new Map,l0=new LJ,YJ=new g9,L=new x,D=new x,T=new x(0,1,0);function l(A,y){let s=(CJ.get(A.id)||[]).slice(0,14);if(s.length===0)return;let m=new x(Math.sin(y.rotY),0,Math.cos(y.rotY)),K0=new x(m.z,0,-m.x),E0=y.shelfYs.length;s.forEach((M0)=>{let D0=lK(M0.name),GJ=K(new QJ({color:y.color})),FJ=K(new QJ({map:G0(M0.imageUrl)}));f.set(M0.id,{matBody:GJ,matLabel:FJ});let v0=[];for(let i0=0;i0<E0;i0++){let _J=y.shelfYs[i0],bJ=y.runLen/s.length,cJ=-y.runLen/2+bJ/2+s.indexOf(M0)*bJ;v0.push({lane:i0,shelfY:_J,along:cJ,slotW:bJ,midLane:i0===Math.floor(E0/2)})}let EJ=[];if(D0.kind==="crate"){let i0=K(new QJ({color:TN.find(([A9])=>A9.test(M0.name.toLowerCase()))?.[1]??12597547})),_J=new O8(h0,GJ,1),bJ=new O8(y0,FJ,1),cJ=new O8(e0,i0,3),yJ=v0[0],l9=y.originX+m.x*y.off+K0.x*yJ.along,k9=y.originZ+m.z*y.off+K0.z*yJ.along;YJ.setFromAxisAngle(T,y.rotY),l0.compose(L.set(l9,yJ.shelfY+D0.h/2,k9),YJ,D.set(D0.w,D0.h,D0.d)),_J.setMatrixAt(0,l0),l0.compose(L.set(l9+m.x*(D0.d/2+0.01),yJ.shelfY+D0.h+0.16,k9+m.z*(D0.d/2+0.01)),YJ.setFromEuler(new h9(-0.35,y.rotY,0,"YXZ")),D.set(D0.w*0.9,D0.w*0.5,1)),bJ.setMatrixAt(0,l0);for(let A9=0;A9<3;A9++){let I8=A9*2.1+yJ.along*3.1;l0.compose(L.set(l9+Math.sin(I8)*0.15,yJ.shelfY+D0.h+0.08+A9%2*0.05,k9+Math.cos(I8)*0.13),YJ.identity(),D.set(0.17,0.17,0.17)),cJ.setMatrixAt(A9,l0)}_J.userData={productId:M0.id},bJ.userData={productId:M0.id},cJ.userData={productId:M0.id},_J.castShadow=!0,i.add(_J,bJ,cJ),AJ.push(_J,bJ,cJ),EJ.push(new x(l9,yJ.shelfY+D0.h/2,k9)),W0(M0,y,yJ.along,yJ.shelfY+0.07,m,K0),pJ.set(M0.id,EJ);return}let K9=y.side==="fridge"?1:D0.kind==="cartonBig"||D0.kind==="bottle"?2:1,H9=v0.map((i0)=>{let _J=r9(Math.floor(i0.slotW/(D0.w+0.16)),1,9),bJ=_J>1?Math.min(i0.slotW/_J,D0.w+0.2):i0.slotW,cJ=y.shelfYs[v0.indexOf(i0)+1],yJ=(D0.kind==="cartonBig"||D0.kind==="pouch")&&cJ!==void 0&&cJ-i0.shelfY>D0.h*2+0.07;return{shelfY:i0.shelfY,facings:_J,spacing:bJ,stack:yJ,along:i0.along,midLane:i0.midLane}}),iJ=H9.reduce((i0,_J)=>i0+_J.facings*K9+(_J.stack?Math.ceil(_J.facings/2):0),0),J8=D0.kind==="bottle"?p0:h0,J6=D0.kind==="bottle"?vJ:y0,$9=new O8(J8,GJ,iJ),q9=new O8(J6,FJ,iJ),E9=0;for(let i0 of H9){for(let _J=0;_J<K9;_J++)for(let bJ=0;bJ<i0.facings;bJ++){let cJ=i0.spacing*(i0.facings-1),yJ=i0.along-cJ/2+bJ*i0.spacing+(_J===1?0.03:0),l9=y.off+_J*0.24,k9=y.originX+m.x*l9+K0.x*yJ,A9=y.originZ+m.z*l9+K0.z*yJ,I8=i0.shelfY+D0.h/2+0.012;if(YJ.setFromAxisAngle(T,y.rotY),l0.compose(L.set(k9,I8,A9),YJ,D.set(D0.w,D0.h,D0.kind==="bottle"?D0.w:D0.d)),$9.setMatrixAt(E9,l0),D0.kind==="bottle")l0.compose(L.set(k9,I8,A9),YJ,D.set(D0.w+0.004,D0.h*0.5,D0.w+0.004));else l0.compose(L.set(k9+m.x*(D0.d/2+0.006),I8,A9+m.z*(D0.d/2+0.006)),YJ,D.set(D0.w-0.015,D0.h-0.02,1));if(q9.setMatrixAt(E9,l0),E9===0)EJ.push(new x(k9,I8,A9));E9++}if(i0.stack)for(let _J=0;_J<i0.facings;_J+=2){let bJ=i0.spacing*(i0.facings-1),cJ=i0.along-bJ/2+_J*i0.spacing+0.02,yJ=y.originX+m.x*y.off+K0.x*cJ,l9=y.originZ+m.z*y.off+K0.z*cJ,k9=i0.shelfY+D0.h*1.5+0.02;YJ.setFromAxisAngle(T,y.rotY+0.06),l0.compose(L.set(yJ,k9,l9),YJ,D.set(D0.w,D0.h,D0.d)),$9.setMatrixAt(E9,l0),l0.compose(L.set(yJ+m.x*(D0.d/2+0.006),k9,l9+m.z*(D0.d/2+0.006)),YJ,D.set(D0.w-0.015,D0.h-0.02,1)),q9.setMatrixAt(E9,l0),E9++}if(i0.midLane)W0(M0,y,i0.along,i0.shelfY,m,K0)}$9.userData={productId:M0.id},q9.userData={productId:M0.id},$9.count=E9,q9.count=E9,i.add($9,q9),AJ.push($9,q9),pJ.set(M0.id,EJ)})}function W0(A,y,s,m,K0,E0){let M0=y.side==="fridge"?0.52:y.side==="produce"?0.8:m9+0.04,D0=K(d8(256,80,(v0)=>{v0.fillStyle="#ffffff",v0.fillRect(0,0,256,80),v0.fillStyle="#1e8a44",v0.fillRect(0,0,256,8),v0.fillStyle="#173a26",v0.font="600 22px system-ui, sans-serif",v0.textAlign="left",v0.textBaseline="middle";let EJ=A.name;while(v0.measureText(EJ).width>150&&EJ.length>4)EJ=EJ.slice(0,-2);v0.fillText(EJ,10,44),v0.fillStyle="#5b6b5e",v0.font="500 17px system-ui, sans-serif",v0.fillText(A.packSize.slice(0,14),10,68),v0.fillStyle="#1e8a44",v0.font="800 30px system-ui, sans-serif",v0.textAlign="right",v0.fillText(`₹${A.price%1===0?A.price:A.price.toFixed(2)}`,246,46)})),GJ=K(new V9({map:D0})),FJ=new w0(K(new tJ(0.4,0.125)),GJ);FJ.position.set(y.originX+K0.x*M0+E0.x*s,m,y.originZ+K0.z*M0+E0.z*s),FJ.rotation.set(-0.3,y.rotY,0,"YXZ"),i.add(FJ)}let N0=K(new QJ({color:11122349})),R0=K(new QJ({color:16777215})),o=K(new QJ({color:6123108}));function e(A,y,s){let m=KQ*2,K0=new R9,E0=new w0(K(new a0(m,0.3,m9*2+0.1)),o);E0.position.set(0,0.15,A),E0.castShadow=!0,E0.receiveShadow=!0,K0.add(E0);let M0=new w0(K(new a0(m,1.95,0.09)),N0);M0.position.set(0,1.25,A),K0.add(M0);for(let GJ of pK){let FJ=new w0(K(new a0(m,0.045,m9*2-0.06)),R0);FJ.position.set(0,GJ,A),FJ.receiveShadow=!0,K0.add(FJ)}let D0=K(new a0(m,0.12,m9*2+0.24));for(let[GJ,FJ]of[[y,m9+0.06],[s,-m9-0.06]]){let v0=K(new QJ({color:GJ})),EJ=new w0(D0,v0);EJ.position.set(0,2.08,A+FJ),K0.add(EJ)}for(let GJ of[-1,1]){let FJ=new w0(K(new a0(0.12,2.1,m9*2+0.2)),o);FJ.position.set(GJ*KQ,1.05,A),K0.add(FJ)}i.add(K0),u(-KQ-0.15,KQ+0.15,A-m9-0.1,A+m9+0.1),j(m+1,m9*2+1.4,0,A)}let k0=13.2;SJ.slice(0,6).forEach((A,y)=>{let s=Math.floor(y/2),m=y%2===0,K0=ZQ[s],E0=V8[y%V8.length];if(m)e(K0,E0,V8[(y+1)%V8.length]);l(A,{side:m?"A":"B",originX:0,originZ:K0,rotY:m?0:Math.PI,color:E0,runLen:k0,off:m9-0.36,shelfYs:pK})});function j0(){let A=K(new QJ({color:16054008})),y=K(new QJ({color:14674414}));for(let s of[-9.8,-3.4]){let m=new R9,K0=new w0(K(new a0(0.85,2.3,5.6)),A);K0.position.set(P0.minX+0.43,1.15,s),K0.castShadow=!0,m.add(K0);let E0=new w0(K(new a0(0.06,2,5.3)),y);E0.position.set(P0.minX+0.88,1.15,s),m.add(E0);for(let FJ of VW){let v0=new w0(K(new a0(0.7,0.03,5.3)),R0);v0.position.set(P0.minX+0.78,FJ,s),m.add(v0)}let M0=new w0(K(new a0(0.05,0.06,5.2)),K(new V9({color:13626111})));M0.position.set(P0.minX+0.86,1.95,s),m.add(M0);let D0=new c7(12575743,7,7,2);D0.position.set(P0.minX+1.6,1.6,s),m.add(D0);let GJ=new w0(K(new a0(0.9,0.5,5.6)),K(new QJ({color:1469271})));GJ.position.set(P0.minX+0.45,2.55,s),m.add(GJ),i.add(m),u(P0.minX-0.2,P0.minX+0.95,s-2.9,s+2.9),j(1.6,5.8,P0.minX+0.7,s)}}j0();function V0(){let A=K(new QJ({color:9071176})),y=K(new QJ({color:11043932}));for(let s of[8.2,11.2]){let m=new w0(K(new a0(1.5,0.09,4.6)),y);m.position.set(6.2,0.8,s),m.castShadow=!0,i.add(m);for(let[K0,E0]of[[5.6,s-2.1],[6.8,s-2.1],[5.6,s+2.1],[6.8,s+2.1]]){let M0=new w0(K(new a0(0.09,0.8,0.09)),A);M0.position.set(K0,0.4,E0),i.add(M0)}u(5.4,7,s-2.4,s+2.4),j(2.2,5,6.2,s)}}V0();function Y0(){let A=K(new QJ({color:3104070})),y=K(new QJ({color:2304042})),s=K(new V9({color:10475700}));for(let[m,K0]of[[-9.2,11.6],[-5.4,11.6]]){let E0=new R9,M0=new w0(K(new a0(2.4,0.9,1.1)),A);M0.position.set(m,0.45,K0),M0.castShadow=!0,E0.add(M0);let D0=new w0(K(new a0(1.7,0.08,0.8)),y);D0.position.set(m,0.94,K0),E0.add(D0);let GJ=new w0(K(new a0(0.06,0.5,0.06)),A);GJ.position.set(m+0.9,1.2,K0+0.35),E0.add(GJ);let FJ=new w0(K(new a0(0.5,0.34,0.04)),s);FJ.position.set(m+0.9,1.5,K0+0.35),FJ.rotation.y=-0.5,E0.add(FJ);let v0=new w0(K(new p9(0.03,0.03,1,8)),K(new QJ({color:12107716})));v0.position.set(m-0.6,1.4,K0+0.4),E0.add(v0);let EJ=new w0(K(new R7(0.09,10,8)),K(new QJ({color:15245344})));EJ.position.set(m-0.6,1.95,K0+0.4),E0.add(EJ),i.add(E0),u(m-1.3,m+1.3,K0-0.65,K0+0.65),j(2.8,1.5,m,K0)}}Y0();function b0(){let A=K(new QJ({color:14282724,transparent:!0,opacity:0.22})),y=K(new QJ({color:2911817}));for(let E0 of[-1,1]){let M0=new w0(K(new a0(5.4,3.4,0.08)),A);M0.position.set(E0*4.6,1.7,P0.maxZ-0.1),N.add(M0);let D0=new w0(K(new a0(0.14,3.5,0.16)),y);D0.position.set(E0*7.3,1.75,P0.maxZ-0.1),N.add(D0)}for(let E0 of[-1.75,1.75]){let M0=new w0(K(new a0(0.14,3.5,0.16)),y);M0.position.set(E0,1.75,P0.maxZ-0.1),N.add(M0)}let s=new w0(K(new a0(9.4,0.5,0.2)),y);s.position.set(0,3.6,P0.maxZ-0.1),N.add(s);let m=new w0(K(new tJ(3.4,1.4)),K(new QJ({color:2911817})));m.rotation.x=-Math.PI/2,m.position.set(0,0.013,P0.maxZ-1.1),N.add(m);let K0=new w0(K(new tJ(3.3,2.6)),K(new V9({color:16775133})));K0.position.set(0,1.4,P0.maxZ+0.6),N.add(K0)}b0();let x0=K(new QJ({color:15196884}));for(let[A,y]of[[-10.8,-0.25],[10.8,-0.25]]){let s=new w0(K(new a0(0.55,P0.H,0.55)),x0);s.position.set(A,P0.H/2,y),s.castShadow=!0,N.add(s);let m=new w0(K(new a0(0.58,0.5,0.58)),K(new QJ({color:15245344})));m.position.set(A,0.3,y),N.add(m),u(A-0.3,A+0.3,y-0.3,y+0.3)}function KJ(A,y,s,m,K0,E0){let M0=K(new QJ({color:10135707})),D0=new w0(K(new a0(0.03,P0.H-m,0.03)),M0);D0.position.set(s,m+(P0.H-m)/2,K0),i.add(D0);let GJ=[{f:A,ang:E0}];if(y)GJ.push({f:y,ang:E0+Math.PI});for(let{f:FJ,ang:v0}of GJ){let EJ=K(d8(768,192,(iJ)=>{iJ.fillStyle=`#${FJ.color.toString(16).padStart(6,"0")}`,MW(iJ,6,6,756,180,30),iJ.fill(),iJ.fillStyle="#ffffff",iJ.textAlign="center",iJ.textBaseline="middle",iJ.font="800 60px system-ui, sans-serif";let J8=FJ.text;while(iJ.measureText(J8).width>640&&J8.length>4)J8=J8.slice(0,-2);iJ.fillText(J8.toUpperCase(),384,74),iJ.font="600 36px system-ui, sans-serif",iJ.fillText(FJ.sub,384,140)})),K9=K(new QJ({map:EJ})),H9=new w0(K(new tJ(3,0.75)),K9);H9.position.set(s+Math.sin(v0)*0.05,m,K0+Math.cos(v0)*0.05),H9.rotation.y=v0,H9.userData={categoryId:FJ.categoryId},i.add(H9),AJ.push(H9)}}if(SJ.slice(0,6).forEach((A,y)=>{let s=Math.floor(y/2),m=y%2===0,K0=ZQ[s],E0=V8[y%V8.length];if(m){let M0=SJ[y+1];KJ({text:A.name,sub:`aisle ${s+1} · tap to walk here`,color:E0,categoryId:A.id},M0?{text:M0.name,sub:`aisle ${s+1} · other side`,color:V8[(y+1)%V8.length],categoryId:M0.id}:null,0,2.95,K0,0)}}),PJ)KJ({text:PJ.name,sub:"chilled · left wall",color:3120780,categoryId:PJ.id},null,-11.9,2.95,-6.6,Math.PI/2);if(ZJ)KJ({text:ZJ.name,sub:"fresh picks · front right",color:8172354,categoryId:ZJ.id},null,5.4,2.95,7.2,-Math.PI/2);if(PJ)l(PJ,{side:"fridge",originX:P0.minX+0.28,originZ:-9.8,rotY:Math.PI/2,color:3120780,runLen:4.9,off:0.42,shelfYs:VW}),l(PJ,{side:"fridge",originX:P0.minX+0.28,originZ:-3.4,rotY:Math.PI/2,color:3120780,runLen:4.9,off:0.42,shelfYs:VW});if(ZJ)l(ZJ,{side:"produce",originX:6.2,originZ:8.2,rotY:-Math.PI/2,color:8172354,runLen:4.3,off:0,shelfYs:[0.845]}),l(ZJ,{side:"produce",originX:6.2,originZ:11.2,rotY:-Math.PI/2,color:8172354,runLen:4.3,off:0,shelfYs:[0.845]});let w=new R9;N.add(w);let q0=K(new QJ({color:13621469})),r=K(new QJ({color:7832202})),O0=K(d8(128,128,(A)=>{A.clearRect(0,0,128,128),A.strokeStyle="rgba(205,214,220,0.95)",A.lineWidth=8;for(let y=0;y<=4;y++)A.beginPath(),A.moveTo(y*32,0),A.lineTo(y*32,128),A.stroke(),A.beginPath(),A.moveTo(0,y*32),A.lineTo(128,y*32),A.stroke()})),A0=K(new QJ({map:O0,transparent:!0,side:C9,alphaTest:0.4,color:15265522})),t={w:0.62,d:0.44,h:0.34,y:0.76};{let A=new w0(K(new a0(t.w,0.04,t.d)),q0);A.position.set(0,t.y-t.h/2,0),A.castShadow=!0,w.add(A);let y=new w0(K(new a0(t.w,t.h,t.d)),A0);y.position.set(0,t.y,0),w.add(y);let s=K(new QJ({color:10465465})),m=K(new a0(t.w+0.03,0.045,0.045)),K0=K(new a0(0.045,0.045,t.d+0.03));for(let v0 of[-t.d/2,t.d/2]){let EJ=new w0(m,s);EJ.position.set(0,t.y+t.h/2,v0),w.add(EJ)}for(let v0 of[-t.w/2,t.w/2]){let EJ=new w0(K0,s);EJ.position.set(v0,t.y+t.h/2,0),w.add(EJ)}let E0=K(new p9(0.06,0.06,0.05,10)),M0=K(new a0(0.035,0.18,0.035));for(let[v0,EJ]of[[-0.22,-0.16],[0.22,-0.16],[-0.22,0.16],[0.22,0.16]]){let K9=new w0(E0,r);K9.rotation.z=Math.PI/2,K9.position.set(v0,0.06,EJ),w.add(K9);let H9=new w0(M0,q0);H9.position.set(v0,0.17,EJ),w.add(H9)}let D0=K(new p9(0.02,0.02,0.5,8));for(let v0 of[-0.29,0.29]){let EJ=new w0(D0,q0);EJ.position.set(v0,0.36,-0.19),w.add(EJ);let K9=new w0(K(new p9(0.018,0.018,0.5,8)),q0);K9.rotation.x=Math.PI/2.7,K9.position.set(v0,0.86,-0.09),w.add(K9)}let GJ=new w0(K(new p9(0.026,0.026,0.64,10)),K(new QJ({color:2911817})));GJ.rotation.z=Math.PI/2,GJ.position.set(0,1.08,-0.3),w.add(GJ);let FJ=new w0(K(new tJ(0.24,0.11)),K(new V9({map:d8(256,112,(v0)=>{v0.clearRect(0,0,256,112),v0.fillStyle="#1e8a44",MW(v0,4,8,248,96,22),v0.fill(),v0.fillStyle="#f7c845",v0.font="900 44px system-ui, sans-serif",v0.textAlign="center",v0.textBaseline="middle",v0.fillText("BACHAT",128,44),v0.fillStyle="#eafff2",v0.font="700 26px system-ui, sans-serif",v0.fillText("fresh mart",128,82)}),transparent:!0})));FJ.position.set(0,t.y-0.04,t.d/2+0.006),w.add(FJ)}w.traverse((A)=>{if(A.isMesh)A.userData={trolley:!0},AJ.push(A)});let U0=[],u0=12;function MJ(A){let y=A%3,s=Math.floor(A/3)%4;return new x((y-1)*0.17,t.y-t.h/2+0.1+s*0.055,(s-1.5)*0.085)}function qJ(A,y){let s=new R9,m=lK(A.name),K0=f.get(A.id),E0=K0?.matBody??K(new QJ({color:2001476})),M0=K0?.matLabel??K(new QJ({map:G0(A.imageUrl)}));if(m.kind==="bottle"){let D0=new w0(p0,E0);D0.scale.set(m.w,m.h,m.w),s.add(D0);let GJ=new w0(vJ,M0);GJ.scale.set(m.w+0.004,m.h*0.5,m.w+0.004),s.add(GJ)}else{let D0=new w0(h0,E0);D0.scale.set(m.w,m.h,m.d),s.add(D0);let GJ=new w0(y0,M0);GJ.position.z=m.d/2+0.004,GJ.scale.set(m.w-0.015,m.h-0.02,1),s.add(GJ)}return s.scale.setScalar(y),s}function L9(A){return U0.filter((y)=>y.productId===A).length}function M9(A){if(U0.length>=u0)return;let y=Q.products.find((m)=>m.id===A);if(!y)return;let s=qJ(y,0.62);s.position.copy(MJ(U0.length)),s.rotation.y=Math.random()*Math.PI*2,w.add(s),U0.push({productId:A,obj:s})}function YQ(A){for(let y=U0.length-1;y>=0;y--)if(U0[y].productId===A){w.remove(U0[y].obj),U0.splice(y,1);return}}function r7(A){for(let[s,m]of Object.entries(A)){let K0=Number(s),E0=L9(K0);if(m>E0)for(let M0=0;M0<m-E0;M0++)M9(K0);else if(m<E0)for(let M0=0;M0<E0-m;M0++)YQ(K0)}let y=new Set(Object.keys(A).map(Number));for(let s=U0.length-1;s>=0;s--)if(!y.has(U0[s].productId))w.remove(U0[s].obj),U0.splice(s,1)}let t9=[];function UQ(A){let y=Q.products.find((E0)=>E0.id===A);if(!y)return;let s=pJ.get(A),m=d&&d.productId===A&&g?g.clone():s&&s.length?s[0].clone():q.position.clone().add(l8(L8).multiplyScalar(1.5)),K0=qJ(y,0.85);K0.position.copy(m),N.add(K0),t9.push({obj:K0,from:m,t:0,pid:A})}let B0={x:0,z:12.6,yaw:0,pitch:-0.04,vx:0,vz:0,bob:0,speedRatio:0},J9={x:0,z:13.55,yaw:0},B9={x:0,y:0},sJ=new Set,W9=null,L8=new x,M8=new x;function l8(A){return A.set(-Math.sin(B0.yaw),0,-Math.cos(B0.yaw))}function u8(A){return A.set(Math.cos(B0.yaw),0,-Math.sin(B0.yaw))}function t7(A){let y=mK[0];for(let s of mK)if(Math.abs(s-A)<Math.abs(y-A))y=s;return y}let I9={dist:1/0,time:0};function B8(A,y,s){if($){if(!H0(A,y))B0.x=r9(A,P0.minX+0.6,P0.maxX-0.6),B0.z=r9(y,P0.minZ+0.8,P0.maxZ-0.8);if(s!==void 0)B0.yaw=s;W9=null;return}let m=[],K0=t7(B0.z);if(Math.abs(B0.z-K0)>0.25)m.push({x:B0.x,z:K0});if(Math.abs(B0.x-A)>0.25)m.push({x:A,z:K0});m.push({x:A,z:y,yaw:s}),W9=m}function B7(A){let y=SJ.findIndex((s)=>s.id===A);if(y>=0&&y<6){let s=Math.floor(y/2),m=y%2===0;B8(I7(0),m?ZQ[s]+2.1:ZQ[s]-2.1,m?0:Math.PI);return}if(PJ&&A===PJ.id){B8(-11.9,-6.6,Math.PI/2);return}if(ZJ&&A===ZJ.id){B8(3.6,9.7,-Math.PI/2);return}k7()}let I7=(A)=>r9(A,P0.minX+0.6,P0.maxX-0.6),e7=(A)=>r9(A,P0.minZ+0.8,P0.maxZ-0.8);function k7(){B8(0,12.6,0)}let O=new e6,S=new JJ,d=null,g=null,p=new Set;function F0(A,y){S.set(A,y),O.setFromCamera(S,q),O.far=30;let s=O.intersectObjects(AJ,!1);for(let m of s){let K0=m.object.userData;if(K0.trolley)return{trolley:!0,distance:m.distance};if(K0.productId!==void 0&&m.distance<=wN)return{productId:K0.productId,distance:m.distance};if(K0.categoryId!==void 0)return{categoryId:K0.categoryId,distance:m.distance}}return null}function z0(A,y){let s=F0(A,y);if(s)return s;let m=0.045,K0=[[m,0],[-m,0],[0,m],[0,-m],[m*0.7,m*0.7],[-m*0.7,m*0.7],[m*0.7,-m*0.7],[-m*0.7,-m*0.7],[m*1.6,0],[-m*1.6,0],[0,m*1.6],[0,-m*1.6]];for(let[E0,M0]of K0){let D0=F0(A+E0,y+M0);if(D0&&D0.productId!==void 0)return D0}return s}function L0(A){for(let y of p)y.emissive.setHex(0);if(p.clear(),A?.productId!==void 0){let y=f.get(A.productId);if(y)y.matBody.emissive.setHex(861207),y.matLabel.emissive.setHex(861207),p.add(y.matBody),p.add(y.matLabel)}U.style.cursor=A?"pointer":"default"}function T0(){let A=F0(0,0);if(A){S.set(0,0),O.setFromCamera(S,q);let m=O.intersectObjects(AJ,!1);g=m.length?m[0].point.clone():null}else g=null;let y=A?`${A.productId??0}|${A.categoryId??0}|${A.trolley?1:0}`:"",s=d?`${d.productId??0}|${d.categoryId??0}|${d.trolley?1:0}`:"";if(y!==s)L0(A),Q.onAimChange?.(A);d=A}function S0(){for(let A=1;A<=3;A++){let y=A*0.1,s=[[0,0],[y,0],[-y,0],[0,y],[0,-y],[y*0.7,y*0.7],[-y*0.7,y*0.7],[y*0.7,-y*0.7],[-y*0.7,-y*0.7]],m=null;for(let[K0,E0]of s){let M0=F0(K0,E0);if(M0&&M0.productId!==void 0&&(!m||(M0.distance??9000000000)<(m.distance??9000000000)))m=M0}if(m)return m}return null}function s0(){let A=d;if(!A)A=S0();if(!A)return;if(A.productId!==void 0)Q.onSelectProduct(A.productId);else if(A.categoryId!==void 0)B7(A.categoryId);else if(A.trolley)Q.onCartClick()}let c0=!1,C0=!1,UJ=0,wJ=0,BJ=0,OJ=0;function hJ(){c0=document.pointerLockElement===U,Q.onLockChange?.(c0)}document.addEventListener("pointerlockchange",hJ);let _0=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","KeyE","Space","Enter","NumpadEnter","ShiftLeft","ShiftRight"]);function mJ(A){if(!_0.has(A.code))return;if(A.code==="KeyE"||A.code==="Space"||A.code==="Enter"||A.code==="NumpadEnter"){if(!A.repeat)s0();A.preventDefault();return}sJ.add(A.code),A.preventDefault(),W9=null}function HJ(A){sJ.delete(A.code)}window.addEventListener("keydown",mJ),window.addEventListener("keyup",HJ);function Q9(A){if(A.pointerType==="mouse"&&A.button!==0)return;if(C0=!0,UJ=0,wJ=A.clientX,BJ=A.clientY,OJ=performance.now(),U.setPointerCapture?.(A.pointerId),A.pointerType==="mouse"&&!c0&&!W)try{let y=U.requestPointerLock?.();if(y&&typeof y.catch==="function")y.catch(()=>{})}catch{}}function G9(A){if(c0&&A.pointerType==="mouse"){B0.yaw-=A.movementX*0.0023,B0.pitch=r9(B0.pitch-A.movementY*0.0021,-1.15,1.15);return}if(!C0)return;let y=A.clientX-wJ,s=A.clientY-BJ;if(wJ=A.clientX,BJ=A.clientY,UJ+=Math.abs(y)+Math.abs(s),UJ>8)W9=null;if(!c0)B0.yaw-=y*0.0042,B0.pitch=r9(B0.pitch-s*0.0034,-1.15,1.15)}function N9(A){if(!C0)return;if(C0=!1,c0&&A.pointerType==="mouse"){s0();return}let y=performance.now()-OJ<350;if(UJ<9&&y){let s=U.getBoundingClientRect(),m=(A.clientX-s.left)/s.width*2-1,K0=-((A.clientY-s.top)/s.height)*2+1,E0=z0(m,K0);if(E0){if(d=E0,E0.productId!==void 0)Q.onSelectProduct(E0.productId);else if(E0.categoryId!==void 0)B7(E0.categoryId);else if(E0.trolley)Q.onCartClick();return}S.set(m,K0),O.setFromCamera(S,q);let M0=O.intersectObject(F,!1);if(M0.length&&M0[0].distance<12){let D0=M0[0].point;B8(I7(D0.x),e7(D0.z))}}}U.addEventListener("pointerdown",Q9),U.addEventListener("pointermove",G9),U.addEventListener("pointerup",N9),U.addEventListener("pointercancel",N9);function e9(A){A.preventDefault(),Q.onFatal?.(Error("WebGL context lost"))}U.addEventListener("webglcontextlost",e9);function VJ(A,y){if(B9.x=r9(A,-1,1),B9.y=r9(y,-1,1),A!==0||y!==0)W9=null}function jJ(A){let y=0,s=0;if(sJ.has("KeyW")||sJ.has("ArrowUp"))s+=1;if(sJ.has("KeyS")||sJ.has("ArrowDown"))s-=1;if(sJ.has("KeyD"))y+=1;if(sJ.has("KeyA"))y-=1;if(sJ.has("ArrowLeft"))B0.yaw+=dK*A;if(sJ.has("ArrowRight"))B0.yaw-=dK*A;let m=sJ.has("ShiftLeft")||sJ.has("ShiftRight");y+=B9.x,s+=B9.y;let K0=Math.hypot(y,s);if(K0>1)y/=K0,s/=K0;if(W9&&W9.length){let $9=W9[0],q9=$9.x-B0.x,E9=$9.z-B0.z,i0=Math.hypot(q9,E9);if(i0<0.14)if(I9.dist=1/0,I9.time=0,$9.yaw!==void 0){if(B0.yaw+=XQ(B0.yaw,$9.yaw)*M7(A,8),Math.abs(XQ(B0.yaw,$9.yaw))<0.03)W9.shift()}else W9.shift();else{if(i0>I9.dist-0.005){if(I9.time+=A,I9.time>1.1)W9=null,I9.time=0,I9.dist=1/0}else I9.time=0,I9.dist=i0;let _J=LW*0.85,bJ=Math.min(i0,_J*A),cJ=B0.x+q9/i0*bJ,yJ=B0.z+E9/i0*bJ;if(!H0(cJ,B0.z))B0.x=cJ;if(!H0(B0.x,yJ))B0.z=yJ;B0.yaw+=XQ(B0.yaw,Math.atan2(-q9,-E9)+Math.PI)*M7(A,6),y=0,s=0}}let E0=m?CN:LW,M0=l8(L8),D0=u8(M8),GJ=(M0.x*s+D0.x*y)*E0,FJ=(M0.z*s+D0.z*y)*E0,v0=M7(A,11);B0.vx+=(GJ-B0.vx)*v0,B0.vz+=(FJ-B0.vz)*v0;let EJ=Math.hypot(B0.vx,B0.vz);if(B0.speedRatio+=(r9(EJ/LW,0,1.4)-B0.speedRatio)*M7(A,8),EJ>0.01){let $9=B0.x+B0.vx*A,q9=B0.z+B0.vz*A;if(!H0($9,B0.z))B0.x=I7($9);else B0.vx*=0.2;if(!H0(B0.x,q9))B0.z=e7(q9);else B0.vz*=0.2}else B0.vx*=0.8,B0.vz*=0.8;if(B0.speedRatio>0.06)B0.bob+=A*(5.6+B0.speedRatio*3.2);let K9=$?0:0.032*B0.speedRatio;q.position.set(B0.x,PN+Math.sin(B0.bob*2)*K9,B0.z),q.rotation.y=B0.yaw,q.rotation.x=B0.pitch,q.rotation.z=$?0:Math.sin(B0.bob)*0.006*B0.speedRatio;let H9=l8(L8),iJ=B0.x+H9.x*1.12,J8=B0.z+H9.z*1.12,J6=M7(A,$?14:7.5);J9.x+=(iJ-J9.x)*J6,J9.z+=(J8-J9.z)*J6,J9.yaw+=XQ(J9.yaw,B0.yaw)*M7(A,$?14:6),w.position.set(J9.x,Math.sin(B0.bob*2+0.9)*0.012*B0.speedRatio,J9.z),w.rotation.y=J9.yaw,w.rotation.z=$?0:Math.sin(B0.bob)*0.02*B0.speedRatio}function j9(){let A=J.clientWidth||1,y=J.clientHeight||1;H.setSize(A,y,!1),q.aspect=A/y,q.fov=q.aspect<0.8?76:66,q.updateProjectionMatrix()}let IJ=new ResizeObserver(j9);IJ.observe(J);let Z9=[],d9=0,c8=0,BW=!1,IW=0,kW=0;function cK(A,y){if(d9+=y,c8++,d9>=1){if(Z9.push(c8),Z9.length>8)Z9.shift();d9=0,c8=0}if(A-kW<2500)return;if(kW=A,Z9.length<3)return;let s=[...Z9].sort((K0,E0)=>K0-E0),m=s[Math.floor(s.length/2)];if(m<26&&Y>0.8)Y=Math.max(0.8,Y*0.85),H.setPixelRatio(Y);if(m<16&&H.shadowMap.enabled)H.shadowMap.enabled=!1,G.castShadow=!1,N.traverse((K0)=>{let E0=K0;if(E0.isMesh&&E0.material)E0.material.needsUpdate=!0});if(!BW&&IW>9&&m<22)BW=!0,Q.onSlowDevice?.()}let GQ=0,NQ=performance.now(),qQ=!0;function AW(A){if(GQ=requestAnimationFrame(AW),!qQ)return;let y=Math.min(0.05,(A-NQ)/1000);NQ=A,IW+=y,jJ(y),T0();for(let s=t9.length-1;s>=0;s--){let m=t9[s];m.t+=y/0.72;let K0=Math.min(1,m.t),E0=w.localToWorld(MJ(Math.min(U0.length,u0-1))),M0=L8.copy(m.from).lerp(E0,0.5);M0.y+=0.55+(1-K0)*0.4;let D0=M8.copy(m.from).lerp(M0,K0),GJ=M0.lerp(E0,K0);if(m.obj.position.copy(D0.lerp(GJ,K0)),m.obj.rotation.y+=y*5,m.obj.scale.setScalar(0.85*(1-0.3*K0)),K0>=1)N.remove(m.obj),t9.splice(s,1),M9(m.pid)}cK(A,y),H.render(N,q)}GQ=requestAnimationFrame(AW);function zW(){qQ=!document.hidden,NQ=performance.now()}document.addEventListener("visibilitychange",zW);function nK(){if(cancelAnimationFrame(GQ),qQ=!1,document.removeEventListener("visibilitychange",zW),document.removeEventListener("pointerlockchange",hJ),window.removeEventListener("keydown",mJ),window.removeEventListener("keyup",HJ),IJ.disconnect(),U.removeEventListener("pointerdown",Q9),U.removeEventListener("pointermove",G9),U.removeEventListener("pointerup",N9),U.removeEventListener("pointercancel",N9),U.removeEventListener("webglcontextlost",e9),document.pointerLockElement===U)document.exitPointerLock?.();for(let A of Z)try{A.dispose()}catch{}U0.length=0,t9.length=0,H.dispose(),U.remove()}return J9.x=0,J9.z=B0.z-1.12,w.position.set(0,0,J9.z),j9(),window.__bachatV3D={player:B0,pick:(A,y)=>F0(A,y),pickTolerant:z0,aimablesCount:()=>AJ.length},{dispose:nK,focusCategory:B7,focusOverview:k7,flyToTrolley:UQ,setTrolleyContents:r7,setJoystick:VJ,isLocked:()=>c0}}if(typeof window<"u")window.BachatV3D={createVirtualStore:uK};})();
