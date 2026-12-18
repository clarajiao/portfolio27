(()=>{var Ai="ink trim stone wall roof light pane accent red gold wood pine leaf lawn plaza strata sea deep pink iron".split(" "),fu=[["Lagoon","Tangerine roofs, lime foliage and clear mint water.","75503d fff5d7 ebddb0 ebc18c ea8766 b7f5e5 55c8bf 84e7cf e7664a f4c362 c48458 54a06a a9d96c c9de84 eeddb3 67dace 85edcf 537c6d f18a97 b56842"],["Campsite","Stream blue, leafy greens and honey yellow.","593c34 fff1d6 a6beef f9d189 89a6e1 b4eeff 6789c8 f19c77 e96956 f6c166 b97551 51985a 88d676 e6f99c d0ee8e 77ab51 99e8f5 494d81 f4a2ad 845238"],["Sardine","Marine blues with tin highlights, salmon and butter.","14203f fff9df b6cad1 ffe4ae 3089c0 84d6e5 228bb7 44b3d1 f48368 fbd366 b47a4e 498a69 75bdaf b9e8bf f5e3bd 279ecc 65c4dd 1c4972 f6b9a0 23699b"],["Sorbet","Pistachio, peach and blush with a soft russet outline.","90442f fff1d5 f8d8b8 ffe4c2 f6acb2 c5dbea 97b5d0 b1cd75 f38c83 f9d58a d99574 9cac60 c1da83 e0e7a9 fbe2b5 f5b7ac badce2 a17684 f8b8c7 b26c6a"],["Boardwalk","Custard, misty blue and a strawberry red accent.","7f3d29 fff4d6 ffe3a7 ffeeab ee9582 c2d9eb 88b0d3 8dbdd4 e77868 f4bf61 c88a67 799d6b adcc86 cde3ac ffebac cfa070 99d8ce 6d7398 f4b7b4 6a86b1"],["Hotpot","Vermilion, black ink and pale blue with touches of gold.","693e21 fff9e2 f8ddc6 ffe2c4 f45238 bddded 86b9d6 e74a32 f23727 fabe43 d96830 43592e 7c944e c7cd88 f8ddbe 97c5d9 87c3db 161811 f89675 24201a"],["Matsuri","Ivory, gold and lantern red under an indigo sky.","644128 fff7df ead9ac f9ebb9 307f9e b6dddf 428cae d73544 e44449 f0c449 bc8746 406642 76c6af b5df9b f9efcc c49b53 75bcca 16336a e88991 f3bc54"]],hu=[["roof","leaf","sea","wall"],["leaf","gold","wood","light"],["deep","pane","wall","red"],["leaf","pink","wall","light"],["wall","roof","pane","ink"],["red","deep","gold","pane"],["deep","red","gold","plaza"]],zi=fu.map(([n,e,t],A)=>{let i=t.split(" ").map(r=>"#"+r);if(i.length!==Ai.length)throw Error("Invalid palette "+n);let s=Object.fromEntries(Ai.map((r,o)=>[r,i[o]]));return{name:n,description:e,colors:i,mode:A+11,chips:hu[A].map(r=>s[r])}}),uu={trim:"fffefa ffffff fffdf4 fff6e7 ffedc5 ffedc9 ffece1",stone:"f2f4f6 ced5db ffdfce dddddd e3bb87 ffe7c2 ded6cc 85959a b2c1c9 f3dfbf",wall:"efd7a2 ffdda9 ffdfad ffdaca ffe6bd",roof:"fba792 ed836b fecebb 6eab9d ff8b62",light:"97cbdb 87c6e2 aad4e6 b9e1fa 9dc6dd 9dcfdc b9e3ef 95c7dd 87bac9 79afc8",pane:"84a9c6 99bed1 8299a7 919da6 88a0a7 7e93ba 87bbcf 5896b3 6490bc",accent:"575e76 9ad6c1 439f90 4abeb3 72baa3 449e91 547ca9 5091af 427982 3669aa",red:"d32640 f34530 f35b56 e0694c e95854 fe706b e76862 fa897c ed716e dc5552 e45b48 e88966",gold:"ffb345 ffc235 ffce5e ffb420 fdd358 f4b834 f4af49 feeaad ffbf34 fabb58 f8c575 ffb67e ffac53 e8be7f",wood:"b3aeaa d59a70 cd8451 e0a070 c5744b 935d46 d98d63 e4944e b45640 995344",pine:"518677 3e9983 41937d 74b5a2 297466 87c9b3",leaf:"a5cfb9 8ecb96 afce99 99d7b0 86aa69 82ceb1 b5d797 9ad6bc",lawn:"b7d491 add19a c6dfae c6dfb9",sea:"7bcadb 77cbe6",deep:"243d52 354f5b 354460 486474 434955 284358 536884 7a5167 50868c 417d84 2e6574 39597c 42787c 416879 277775 387c91 253b63 9baab5",pink:"ffc3d5 e7c6e0 fdc0d1 e5d7ed ffced0",ink:"9d1c3a 29202d 1a1522 2c3042 573445 423447 503d48 633b34 2f384a 383b49 904d35 743933"},du=Object.fromEntries(Object.entries(uu).flatMap(([n,e])=>e.split(" ").map(t=>[t,n]))),pu={mall:{"6eab9d":"accent",e8be7f:"wood","99d7b0":"pine",a5cfb9:"pine"},gates:{"575e76":"roof","988ca6":"accent","84a9c6":"light","97cbdb":"pane"},studio:{aad4e6:"accent","87c6e2":"pane"},city:{aad4e6:"pane",ffffff:"wall"},water:{"9ad6c1":"stone"},route:{b9e1fa:"light","919da6":"accent"},bridge:{f4b834:"wood"},maples:{fe8655:"roof",f5ab3e:"gold",e23f39:"red",c33443:"red",f77454:"roof"},cn:{fecebb:"accent"},beijing:{"2354a1":"deep","18396e":"ink","3f78ba":"pane",c83832:"red","872b32":"wood",318985:"sea",eeeef1:"trim",ffcb53:"gold"},paris:{c5744b:"iron",995344:"iron"},nyc:{"439f90":"leaf","82ceb1":"lawn"},photography:{"9ad6c1":"lawn"},rome:{e0a070:"wall",ffdda9:"trim",995344:"wood"},balloon:{"4abeb3":"sea",ff8b62:"roof"},podcast:{ffe6bd:"wall",536884:"deep","7e93ba":"pane"}};function Uc(n,e,t){let A=e.getHexString();if(t?.terrace!=null){let r=t.terrace;return Ai.indexOf(["plaza","strata","stone","strata","light"][r])}let i=pu[n]?.[A]||du[A];if(i)return Ai.indexOf(i);let s=(e.r+e.g+e.b)/3;return Ai.indexOf(s<.083?"ink":s>.68?"trim":e.g>e.r&&e.g>e.b?"leaf":e.b>e.r?"pane":e.r>e.g*1.45?"wood":"stone")}var gu=[[2,"Screen Print","#efa0af","#ffdc87","#77c5c2","#62537a"],[4,"Matcha","#285346","#98b96a","#f5d36b","#ee9080"],[3,"Tide","#273a94","#76c3ee","#eaefef","#f88a6a"],[0,"Gouache","#3e789b","#65af94","#fac460","#e06c56"]].map(([n,e,...t])=>({mode:n,name:e,chips:t})),mn=[...gu,...[16,15,14,13,11,12].map(n=>zi.find(e=>e.mode===n))];function Fc(n){let e=document.createElement("span");e.className="inks",e.setAttribute("aria-hidden","true");for(let t of n){let A=document.createElement("i");A.style.setProperty("--pigment",t),e.append(A)}return e}function Lc(n,e){let t=document.querySelector("#palette"),A=document.querySelector("#palette-menu"),i=document.querySelector("#palette-label"),s=document.querySelector(".palette-status"),r=t.parentElement,o=mn.map(({mode:g,name:w,chips:p})=>{let u=document.createElement("button");return u.type="button",u.tabIndex=-1,u.setAttribute("role","menuitemradio"),u.append(Fc(p),w),u.onclick=()=>{h(!0),e(g)},A.append(u),u});function l(){let g=Number(n.value),w=mn.find(u=>u.mode===g);i.textContent=w?.name||n.selectedOptions[0].textContent,t.setAttribute("aria-label","Palette, "+i.textContent);let p=Fc(w?.chips||[]);p.hidden=!w,t.querySelector(".inks").replaceWith(p),o.forEach((u,y)=>u.setAttribute("aria-checked",String(mn[y].mode===g)))}function a(){if(A.hidden)return;let g=t.getBoundingClientRect(),w=g.top-18,p=window.innerHeight-g.bottom-18,u=w<A.scrollHeight+2&&p>w,y=Math.max(90,u?p:w);A.style.setProperty("--row",Math.max(34,Math.floor((y-14)/o.length))+"px"),A.classList.toggle("below",u),A.style.setProperty("--available",y+"px")}function c(g){let w=o[(g+o.length)%o.length];w.focus({preventScroll:!0});let p=w.offsetTop-6,u=w.offsetTop+w.offsetHeight+6;p<A.scrollTop?A.scrollTop=p:u>A.scrollTop+A.clientHeight&&(A.scrollTop=u-A.clientHeight)}function f(){document.querySelector(".tools details").open=!1,A.hidden=!1,t.setAttribute("aria-expanded","true"),a(),c(Math.max(0,mn.findIndex(g=>g.mode===Number(n.value))))}function h(g=!1){A.hidden||(A.hidden=!0,t.setAttribute("aria-expanded","false"),g&&t.focus({preventScroll:!0}))}t.onclick=()=>A.hidden?f():h(),t.onkeydown=g=>{["ArrowUp","ArrowDown"].includes(g.key)&&(g.preventDefault(),f())},A.onkeydown=g=>{let w=o.indexOf(document.activeElement);if(g.key==="Escape"){g.preventDefault(),h(!0);return}if(g.key==="Tab"){h(!0);return}let p={ArrowUp:w-1,ArrowDown:w+1,Home:0,End:o.length-1};if(Object.hasOwn(p,g.key)){g.preventDefault(),c(p[g.key]);return}if(!(!/^[a-z]$/i.test(g.key)||g.metaKey||g.altKey||g.ctrlKey))for(let u=1;u<=o.length;u++){let y=(w+u)%o.length;if(mn[y].name[0].toLowerCase()===g.key.toLowerCase()){c(y);return}}},document.addEventListener("pointerdown",g=>{r.contains(g.target)||h()}),document.addEventListener("focusin",g=>{r.contains(g.target)||h()}),window.addEventListener("resize",a),window.addEventListener("scroll",a,{passive:!0}),l();let d;return{sync:l,busy(g){t.setAttribute("aria-busy",String(g)),s.textContent=""},error(){s.textContent="Couldn\u2019t load this palette. Keep the palette-assets folder next to the page and try again.",clearTimeout(d),d=setTimeout(()=>s.textContent="",6e3)}}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var hf=0,Bl=1,uf=2;var fr=1,df=2,hn=3,bn=0,vA=1,GA=2,sn=0,li=1,Tl=2,Pl=3,Rl=4,pf=5,Xn=100,gf=101,mf=102,wf=103,Mf=104,vf=200,If=201,Ef=202,yf=203,eo=204,to=205,Qf=206,bf=207,xf=208,Cf=209,Sf=210,Bf=211,Tf=212,Pf=213,Rf=214,To=0,Po=1,Ro=2,ci=3,Do=4,Uo=5,Fo=6,Lo=7,No=0,Df=1,Uf=2,Tn=0,Ff=1,Lf=2,Nf=3,zf=4,kf=5,Wf=6,Vf=7;var Dl=300,vi=301,Ii=302,zo=303,ko=304,hr=306,Ao=1e3,On=1001,no=1002,HA=1003,Of=1004;var ur=1005;var QA=1006,Wo=1007;var Zn=1008;var rn=1009,Ul=1010,Fl=1011,hs=1012,Vo=1013,jn=1014,un=1015,Kn=1016,Oo=1017,Xo=1018,us=1020,Ll=35902,Nl=35899,zl=1021,kl=1022,ZA=1023,es=1026,ds=1027,dr=1028,Yo=1029,Wl=1030,Ho=1031;var Jo=1033,pr=33776,gr=33777,mr=33778,wr=33779,qo=35840,Go=35841,Zo=35842,jo=35843,Ko=36196,_o=37492,$o=37496,ea=37808,ta=37809,Aa=37810,na=37811,ia=37812,sa=37813,ra=37814,oa=37815,aa=37816,la=37817,ca=37818,fa=37819,ha=37820,ua=37821,da=36492,pa=36494,ga=36495,ma=36283,wa=36284,Ma=36285,va=36286;var Ns=2300,io=2301,$r=2302,wl=2400,Ml=2401,vl=2402;var Xf=3200,Yf=3201;var Vl=0,Hf=1,Pn="",MA="srgb",fi="srgb-linear",zs="linear",Lt="srgb";var oi=7680;var Il=519,Jf=512,qf=513,Gf=514,Ol=515,Zf=516,jf=517,Kf=518,_f=519,so=35044;var Xl="300 es",An=2e3,ks=2001;var xn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let A=this._listeners;A[e]===void 0&&(A[e]=[]),A[e].indexOf(t)===-1&&A[e].push(t)}hasEventListener(e,t){let A=this._listeners;return A===void 0?!1:A[e]!==void 0&&A[e].indexOf(t)!==-1}removeEventListener(e,t){let A=this._listeners;if(A===void 0)return;let i=A[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let A=t[e.type];if(A!==void 0){e.target=this;let i=A.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}},lA=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nc=1234567,Ds=Math.PI/180,ts=180/Math.PI;function ln(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,A=Math.random()*4294967295|0;return(lA[n&255]+lA[n>>8&255]+lA[n>>16&255]+lA[n>>24&255]+"-"+lA[e&255]+lA[e>>8&255]+"-"+lA[e>>16&15|64]+lA[e>>24&255]+"-"+lA[t&63|128]+lA[t>>8&255]+"-"+lA[t>>16&255]+lA[t>>24&255]+lA[A&255]+lA[A>>8&255]+lA[A>>16&255]+lA[A>>24&255]).toLowerCase()}function vt(n,e,t){return Math.max(e,Math.min(t,n))}function Yl(n,e){return(n%e+e)%e}function mu(n,e,t,A,i){return A+(n-e)*(i-A)/(t-e)}function wu(n,e,t){return n!==e?(t-n)/(e-n):0}function Us(n,e,t){return(1-t)*n+t*e}function Mu(n,e,t,A){return Us(n,e,1-Math.exp(-t*A))}function vu(n,e=1){return e-Math.abs(Yl(n,e*2)-e)}function Iu(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Eu(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function yu(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Qu(n,e){return n+Math.random()*(e-n)}function bu(n){return n*(.5-Math.random())}function xu(n){n!==void 0&&(Nc=n);let e=Nc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Cu(n){return n*Ds}function Su(n){return n*ts}function Bu(n){return(n&n-1)===0&&n!==0}function Tu(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Pu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Ru(n,e,t,A,i){let s=Math.cos,r=Math.sin,o=s(t/2),l=r(t/2),a=s((e+A)/2),c=r((e+A)/2),f=s((e-A)/2),h=r((e-A)/2),d=s((A-e)/2),g=r((A-e)/2);switch(i){case"XYX":n.set(o*c,l*f,l*h,o*a);break;case"YZY":n.set(l*h,o*c,l*f,o*a);break;case"ZXZ":n.set(l*f,l*h,o*c,o*a);break;case"XZX":n.set(o*c,l*g,l*d,o*a);break;case"YXY":n.set(l*d,o*c,l*g,o*a);break;case"ZYZ":n.set(l*g,l*d,o*c,o*a);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function tn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ft(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var kA={DEG2RAD:Ds,RAD2DEG:ts,generateUUID:ln,clamp:vt,euclideanModulo:Yl,mapLinear:mu,inverseLerp:wu,lerp:Us,damp:Mu,pingpong:vu,smoothstep:Iu,smootherstep:Eu,randInt:yu,randFloat:Qu,randFloatSpread:bu,seededRandom:xu,degToRad:Cu,radToDeg:Su,isPowerOfTwo:Bu,ceilPowerOfTwo:Tu,floorPowerOfTwo:Pu,setQuaternionFromProperEuler:Ru,normalize:Ft,denormalize:tn},Le=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,A=this.y,i=e.elements;return this.x=i[0]*t+i[3]*A+i[6],this.y=i[1]*t+i[4]*A+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this}clampLength(e,t){let A=this.length();return this.divideScalar(A||1).multiplyScalar(vt(A,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let A=this.dot(e)/t;return Math.acos(vt(A,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,A=this.y-e.y;return t*t+A*A}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,A){return this.x=e.x+(t.x-e.x)*A,this.y=e.y+(t.y-e.y)*A,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let A=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*A-r*i+e.x,this.y=s*i+r*A+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Cn=class{constructor(e=0,t=0,A=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=A,this._w=i}static slerpFlat(e,t,A,i,s,r,o){let l=A[i+0],a=A[i+1],c=A[i+2],f=A[i+3],h=s[r+0],d=s[r+1],g=s[r+2],w=s[r+3];if(o===0){e[t+0]=l,e[t+1]=a,e[t+2]=c,e[t+3]=f;return}if(o===1){e[t+0]=h,e[t+1]=d,e[t+2]=g,e[t+3]=w;return}if(f!==w||l!==h||a!==d||c!==g){let p=1-o,u=l*h+a*d+c*g+f*w,y=u>=0?1:-1,E=1-u*u;if(E>Number.EPSILON){let F=Math.sqrt(E),D=Math.atan2(F,u*y);p=Math.sin(p*D)/F,o=Math.sin(o*D)/F}let M=o*y;if(l=l*p+h*M,a=a*p+d*M,c=c*p+g*M,f=f*p+w*M,p===1-o){let F=1/Math.sqrt(l*l+a*a+c*c+f*f);l*=F,a*=F,c*=F,f*=F}}e[t]=l,e[t+1]=a,e[t+2]=c,e[t+3]=f}static multiplyQuaternionsFlat(e,t,A,i,s,r){let o=A[i],l=A[i+1],a=A[i+2],c=A[i+3],f=s[r],h=s[r+1],d=s[r+2],g=s[r+3];return e[t]=o*g+c*f+l*d-a*h,e[t+1]=l*g+c*h+a*f-o*d,e[t+2]=a*g+c*d+o*h-l*f,e[t+3]=c*g-o*f-l*h-a*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,A,i){return this._x=e,this._y=t,this._z=A,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let A=e._x,i=e._y,s=e._z,r=e._order,o=Math.cos,l=Math.sin,a=o(A/2),c=o(i/2),f=o(s/2),h=l(A/2),d=l(i/2),g=l(s/2);switch(r){case"XYZ":this._x=h*c*f+a*d*g,this._y=a*d*f-h*c*g,this._z=a*c*g+h*d*f,this._w=a*c*f-h*d*g;break;case"YXZ":this._x=h*c*f+a*d*g,this._y=a*d*f-h*c*g,this._z=a*c*g-h*d*f,this._w=a*c*f+h*d*g;break;case"ZXY":this._x=h*c*f-a*d*g,this._y=a*d*f+h*c*g,this._z=a*c*g+h*d*f,this._w=a*c*f-h*d*g;break;case"ZYX":this._x=h*c*f-a*d*g,this._y=a*d*f+h*c*g,this._z=a*c*g-h*d*f,this._w=a*c*f+h*d*g;break;case"YZX":this._x=h*c*f+a*d*g,this._y=a*d*f+h*c*g,this._z=a*c*g-h*d*f,this._w=a*c*f-h*d*g;break;case"XZY":this._x=h*c*f-a*d*g,this._y=a*d*f-h*c*g,this._z=a*c*g+h*d*f,this._w=a*c*f+h*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let A=t/2,i=Math.sin(A);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(A),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,A=t[0],i=t[4],s=t[8],r=t[1],o=t[5],l=t[9],a=t[2],c=t[6],f=t[10],h=A+o+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(c-l)*d,this._y=(s-a)*d,this._z=(r-i)*d}else if(A>o&&A>f){let d=2*Math.sqrt(1+A-o-f);this._w=(c-l)/d,this._x=.25*d,this._y=(i+r)/d,this._z=(s+a)/d}else if(o>f){let d=2*Math.sqrt(1+o-A-f);this._w=(s-a)/d,this._x=(i+r)/d,this._y=.25*d,this._z=(l+c)/d}else{let d=2*Math.sqrt(1+f-A-o);this._w=(r-i)/d,this._x=(s+a)/d,this._y=(l+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let A=e.dot(t)+1;return A<1e-8?(A=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=A):(this._x=0,this._y=-e.z,this._z=e.y,this._w=A)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=A),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vt(this.dot(e),-1,1)))}rotateTowards(e,t){let A=this.angleTo(e);if(A===0)return this;let i=Math.min(1,t/A);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let A=e._x,i=e._y,s=e._z,r=e._w,o=t._x,l=t._y,a=t._z,c=t._w;return this._x=A*c+r*o+i*a-s*l,this._y=i*c+r*l+s*o-A*a,this._z=s*c+r*a+A*l-i*o,this._w=r*c-A*o-i*l-s*a,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let A=this._x,i=this._y,s=this._z,r=this._w,o=r*e._w+A*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=r,this._x=A,this._y=i,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-t;return this._w=d*r+t*this._w,this._x=d*A+t*this._x,this._y=d*i+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let a=Math.sqrt(l),c=Math.atan2(a,o),f=Math.sin((1-t)*c)/a,h=Math.sin(t*c)/a;return this._w=r*f+this._w*h,this._x=A*f+this._x*h,this._y=i*f+this._y*h,this._z=s*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,A){return this.copy(e).slerp(t,A)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),A=Math.random(),i=Math.sqrt(1-A),s=Math.sqrt(A);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class n{constructor(e=0,t=0,A=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=A}set(e,t,A){return A===void 0&&(A=this.z),this.x=e,this.y=t,this.z=A,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,A=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*A+s[6]*i,this.y=s[1]*t+s[4]*A+s[7]*i,this.z=s[2]*t+s[5]*A+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,A=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*A+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*A+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*A+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*A+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,A=this.y,i=this.z,s=e.x,r=e.y,o=e.z,l=e.w,a=2*(r*i-o*A),c=2*(o*t-s*i),f=2*(s*A-r*t);return this.x=t+l*a+r*f-o*c,this.y=A+l*c+o*a-s*f,this.z=i+l*f+s*c-r*a,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,A=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*A+s[8]*i,this.y=s[1]*t+s[5]*A+s[9]*i,this.z=s[2]*t+s[6]*A+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this}clampLength(e,t){let A=this.length();return this.divideScalar(A||1).multiplyScalar(vt(A,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,A){return this.x=e.x+(t.x-e.x)*A,this.y=e.y+(t.y-e.y)*A,this.z=e.z+(t.z-e.z)*A,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let A=e.x,i=e.y,s=e.z,r=t.x,o=t.y,l=t.z;return this.x=i*l-s*o,this.y=s*r-A*l,this.z=A*o-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let A=e.dot(this)/t;return this.copy(e).multiplyScalar(A)}projectOnPlane(e){return Ja.copy(this).projectOnVector(e),this.sub(Ja)}reflect(e){return this.sub(Ja.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let A=this.dot(e)/t;return Math.acos(vt(A,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,A=this.y-e.y,i=this.z-e.z;return t*t+A*A+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,A){let i=Math.sin(t)*e;return this.x=i*Math.sin(A),this.y=Math.cos(t)*e,this.z=i*Math.cos(A),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,A){return this.x=e*Math.sin(t),this.y=A,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),A=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=A,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,A=Math.sqrt(1-t*t);return this.x=A*Math.cos(e),this.y=t,this.z=A*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ja=new J,zc=new Cn,Qt=class n{constructor(e,t,A,i,s,r,o,l,a){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,A,i,s,r,o,l,a)}set(e,t,A,i,s,r,o,l,a){let c=this.elements;return c[0]=e,c[1]=i,c[2]=o,c[3]=t,c[4]=s,c[5]=l,c[6]=A,c[7]=r,c[8]=a,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,A=e.elements;return t[0]=A[0],t[1]=A[1],t[2]=A[2],t[3]=A[3],t[4]=A[4],t[5]=A[5],t[6]=A[6],t[7]=A[7],t[8]=A[8],this}extractBasis(e,t,A){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),A.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let A=e.elements,i=t.elements,s=this.elements,r=A[0],o=A[3],l=A[6],a=A[1],c=A[4],f=A[7],h=A[2],d=A[5],g=A[8],w=i[0],p=i[3],u=i[6],y=i[1],E=i[4],M=i[7],F=i[2],D=i[5],Y=i[8];return s[0]=r*w+o*y+l*F,s[3]=r*p+o*E+l*D,s[6]=r*u+o*M+l*Y,s[1]=a*w+c*y+f*F,s[4]=a*p+c*E+f*D,s[7]=a*u+c*M+f*Y,s[2]=h*w+d*y+g*F,s[5]=h*p+d*E+g*D,s[8]=h*u+d*M+g*Y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],A=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],a=e[7],c=e[8];return t*r*c-t*o*a-A*s*c+A*o*l+i*s*a-i*r*l}invert(){let e=this.elements,t=e[0],A=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],a=e[7],c=e[8],f=c*r-o*a,h=o*l-c*s,d=a*s-r*l,g=t*f+A*h+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/g;return e[0]=f*w,e[1]=(i*a-c*A)*w,e[2]=(o*A-i*r)*w,e[3]=h*w,e[4]=(c*t-i*l)*w,e[5]=(i*s-o*t)*w,e[6]=d*w,e[7]=(A*l-a*t)*w,e[8]=(r*t-A*s)*w,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,A,i,s,r,o){let l=Math.cos(s),a=Math.sin(s);return this.set(A*l,A*a,-A*(l*r+a*o)+r+e,-i*a,i*l,-i*(-a*r+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(qa.makeScale(e,t)),this}rotate(e){return this.premultiply(qa.makeRotation(-e)),this}translate(e,t){return this.premultiply(qa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),A=Math.sin(e);return this.set(t,-A,0,A,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,A=e.elements;for(let i=0;i<9;i++)if(t[i]!==A[i])return!1;return!0}fromArray(e,t=0){for(let A=0;A<9;A++)this.elements[A]=e[A+t];return this}toArray(e=[],t=0){let A=this.elements;return e[t]=A[0],e[t+1]=A[1],e[t+2]=A[2],e[t+3]=A[3],e[t+4]=A[4],e[t+5]=A[5],e[t+6]=A[6],e[t+7]=A[7],e[t+8]=A[8],e}clone(){return new this.constructor().fromArray(this.elements)}},qa=new Qt;function Hl(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ws(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function $f(){let n=Ws("canvas");return n.style.display="block",n}var kc={};function As(n){n in kc||(kc[n]=!0,console.warn(n))}function eh(n,e,t){return new Promise(function(A,i){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:i();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:A()}}setTimeout(s,t)})}var Wc=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vc=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Du(){let n={enabled:!0,workingColorSpace:fi,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Lt&&(i.r=Qn(i.r),i.g=Qn(i.g),i.b=Qn(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Lt&&(i.r=$i(i.r),i.g=$i(i.g),i.b=$i(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Pn?zs:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return As("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return As("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],A=[.3127,.329];return n.define({[fi]:{primaries:e,whitePoint:A,transfer:zs,toXYZ:Wc,fromXYZ:Vc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:MA},outputColorSpaceConfig:{drawingBufferColorSpace:MA}},[MA]:{primaries:e,whitePoint:A,transfer:Lt,toXYZ:Wc,fromXYZ:Vc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:MA}}}),n}var Ut=Du();function Qn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function $i(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ki,ro=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let A;if(e instanceof HTMLCanvasElement)A=e;else{ki===void 0&&(ki=Ws("canvas")),ki.width=e.width,ki.height=e.height;let i=ki.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),A=ki}return A.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ws("canvas");t.width=e.width,t.height=e.height;let A=t.getContext("2d");A.drawImage(e,0,0,e.width,e.height);let i=A.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Qn(s[r]/255)*255;return A.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let A=0;A<t.length;A++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[A]=Math.floor(Qn(t[A]/255)*255):t[A]=Qn(t[A]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Uu=0,ns=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Uu++}),this.uuid=ln(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let A={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?s.push(Ga(i[r].image)):s.push(Ga(i[r]))}else s=Ga(i);A.url=s}return t||(e.images[this.uuid]=A),A}};function Ga(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ro.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Fu=0,Za=new J,bA=class n extends xn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,A=On,i=On,s=QA,r=Zn,o=ZA,l=rn,a=n.DEFAULT_ANISOTROPY,c=Pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fu++}),this.uuid=ln(),this.name="",this.source=new ns(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=A,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=a,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Za).x}get height(){return this.source.getSize(Za).y}get depth(){return this.source.getSize(Za).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let A=e[t];if(A===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&A&&i.isVector2&&A.isVector2||i&&A&&i.isVector3&&A.isVector3||i&&A&&i.isMatrix3&&A.isMatrix3?i.copy(A):this[t]=A}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let A={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(A.userData=this.userData),t||(e.textures[this.uuid]=A),A}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Dl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ao:e.x=e.x-Math.floor(e.x);break;case On:e.x=e.x<0?0:1;break;case no:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ao:e.y=e.y-Math.floor(e.y);break;case On:e.y=e.y<0?0:1;break;case no:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};bA.DEFAULT_IMAGE=null;bA.DEFAULT_MAPPING=Dl;bA.DEFAULT_ANISOTROPY=1;var Nt=class n{constructor(e=0,t=0,A=0,i=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=A,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,A,i){return this.x=e,this.y=t,this.z=A,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,A=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*A+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*A+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*A+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*A+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,A,i,s,l=e.elements,a=l[0],c=l[4],f=l[8],h=l[1],d=l[5],g=l[9],w=l[2],p=l[6],u=l[10];if(Math.abs(c-h)<.01&&Math.abs(f-w)<.01&&Math.abs(g-p)<.01){if(Math.abs(c+h)<.1&&Math.abs(f+w)<.1&&Math.abs(g+p)<.1&&Math.abs(a+d+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(a+1)/2,M=(d+1)/2,F=(u+1)/2,D=(c+h)/4,Y=(f+w)/4,W=(g+p)/4;return E>M&&E>F?E<.01?(A=0,i=.707106781,s=.707106781):(A=Math.sqrt(E),i=D/A,s=Y/A):M>F?M<.01?(A=.707106781,i=0,s=.707106781):(i=Math.sqrt(M),A=D/i,s=W/i):F<.01?(A=.707106781,i=.707106781,s=0):(s=Math.sqrt(F),A=Y/s,i=W/s),this.set(A,i,s,t),this}let y=Math.sqrt((p-g)*(p-g)+(f-w)*(f-w)+(h-c)*(h-c));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(f-w)/y,this.z=(h-c)/y,this.w=Math.acos((a+d+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this.w=vt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this.w=vt(this.w,e,t),this}clampLength(e,t){let A=this.length();return this.divideScalar(A||1).multiplyScalar(vt(A,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,A){return this.x=e.x+(t.x-e.x)*A,this.y=e.y+(t.y-e.y)*A,this.z=e.z+(t.z-e.z)*A,this.w=e.w+(t.w-e.w)*A,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},oo=class extends xn{constructor(e=1,t=1,A={}){super(),A=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:QA,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},A),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=A.depth,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t);let i={width:e,height:t,depth:A.depth},s=new bA(i);this.textures=[];let r=A.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(A),this.depthBuffer=A.depthBuffer,this.stencilBuffer=A.stencilBuffer,this.resolveDepthBuffer=A.resolveDepthBuffer,this.resolveStencilBuffer=A.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=A.depthTexture,this.samples=A.samples,this.multiview=A.multiview}_setTextureOptions(e={}){let t={minFilter:QA,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let A=0;A<this.textures.length;A++)this.textures[A].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,A=1){if(this.width!==e||this.height!==t||this.depth!==A){this.width=e,this.height=t,this.depth=A;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=A,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,A=e.textures.length;t<A;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new ns(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},xA=class extends oo{constructor(e=1,t=1,A={}){super(e,t,A),this.isWebGLRenderTarget=!0}},Vs=class extends bA{constructor(e=null,t=1,A=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:A,depth:i},this.magFilter=HA,this.minFilter=HA,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ao=class extends bA{constructor(e=null,t=1,A=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:A,depth:i},this.magFilter=HA,this.minFilter=HA,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var UA=class{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,A=e.length;t<A;t+=3)this.expandByPoint(_A.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,A=e.count;t<A;t++)this.expandByPoint(_A.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,A=e.length;t<A;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let A=_A.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(A),this.max.copy(e).add(A),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let A=e.geometry;if(A!==void 0){let s=A.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,_A):_A.fromBufferAttribute(s,r),_A.applyMatrix4(e.matrixWorld),this.expandByPoint(_A);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Pr.copy(e.boundingBox)):(A.boundingBox===null&&A.computeBoundingBox(),Pr.copy(A.boundingBox)),Pr.applyMatrix4(e.matrixWorld),this.union(Pr)}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_A),_A.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,A;return e.normal.x>0?(t=e.normal.x*this.min.x,A=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,A=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,A+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,A+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,A+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,A+=e.normal.z*this.min.z),t<=-e.constant&&A>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ss),Rr.subVectors(this.max,Ss),Wi.subVectors(e.a,Ss),Vi.subVectors(e.b,Ss),Oi.subVectors(e.c,Ss),Fn.subVectors(Vi,Wi),Ln.subVectors(Oi,Vi),ni.subVectors(Wi,Oi);let t=[0,-Fn.z,Fn.y,0,-Ln.z,Ln.y,0,-ni.z,ni.y,Fn.z,0,-Fn.x,Ln.z,0,-Ln.x,ni.z,0,-ni.x,-Fn.y,Fn.x,0,-Ln.y,Ln.x,0,-ni.y,ni.x,0];return!ja(t,Wi,Vi,Oi,Rr)||(t=[1,0,0,0,1,0,0,0,1],!ja(t,Wi,Vi,Oi,Rr))?!1:(Dr.crossVectors(Fn,Ln),t=[Dr.x,Dr.y,Dr.z],ja(t,Wi,Vi,Oi,Rr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_A).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_A).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},wn=[new J,new J,new J,new J,new J,new J,new J,new J],_A=new J,Pr=new UA,Wi=new J,Vi=new J,Oi=new J,Fn=new J,Ln=new J,ni=new J,Ss=new J,Rr=new J,Dr=new J,ii=new J;function ja(n,e,t,A,i){for(let s=0,r=n.length-3;s<=r;s+=3){ii.fromArray(n,s);let o=i.x*Math.abs(ii.x)+i.y*Math.abs(ii.y)+i.z*Math.abs(ii.z),l=e.dot(ii),a=t.dot(ii),c=A.dot(ii);if(Math.max(-Math.max(l,a,c),Math.min(l,a,c))>o)return!1}return!0}var Lu=new UA,Bs=new J,Ka=new J,cn=class{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let A=this.center;t!==void 0?A.copy(t):Lu.setFromPoints(e).getCenter(A);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,A.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let A=this.center.distanceToSquared(e);return t.copy(e),A>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Bs.subVectors(e,this.center);let t=Bs.lengthSq();if(t>this.radius*this.radius){let A=Math.sqrt(t),i=(A-this.radius)*.5;this.center.addScaledVector(Bs,i/A),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ka.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Bs.copy(e.center).add(Ka)),this.expandByPoint(Bs.copy(e.center).sub(Ka))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Mn=new J,_a=new J,Ur=new J,Nn=new J,$a=new J,Fr=new J,el=new J,Os=class{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let A=t.dot(this.direction);return A<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,A)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Mn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mn.copy(this.origin).addScaledVector(this.direction,t),Mn.distanceToSquared(e))}distanceSqToSegment(e,t,A,i){_a.copy(e).add(t).multiplyScalar(.5),Ur.copy(t).sub(e).normalize(),Nn.copy(this.origin).sub(_a);let s=e.distanceTo(t)*.5,r=-this.direction.dot(Ur),o=Nn.dot(this.direction),l=-Nn.dot(Ur),a=Nn.lengthSq(),c=Math.abs(1-r*r),f,h,d,g;if(c>0)if(f=r*l-o,h=r*o-l,g=s*c,f>=0)if(h>=-g)if(h<=g){let w=1/c;f*=w,h*=w,d=f*(f+r*h+2*o)+h*(r*f+h+2*l)+a}else h=s,f=Math.max(0,-(r*h+o)),d=-f*f+h*(h+2*l)+a;else h=-s,f=Math.max(0,-(r*h+o)),d=-f*f+h*(h+2*l)+a;else h<=-g?(f=Math.max(0,-(-r*s+o)),h=f>0?-s:Math.min(Math.max(-s,-l),s),d=-f*f+h*(h+2*l)+a):h<=g?(f=0,h=Math.min(Math.max(-s,-l),s),d=h*(h+2*l)+a):(f=Math.max(0,-(r*s+o)),h=f>0?s:Math.min(Math.max(-s,-l),s),d=-f*f+h*(h+2*l)+a);else h=r>0?-s:s,f=Math.max(0,-(r*h+o)),d=-f*f+h*(h+2*l)+a;return A&&A.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(_a).addScaledVector(Ur,h),d}intersectSphere(e,t){Mn.subVectors(e.center,this.origin);let A=Mn.dot(this.direction),i=Mn.dot(Mn)-A*A,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=A-r,l=A+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let A=-(this.origin.dot(e.normal)+e.constant)/t;return A>=0?A:null}intersectPlane(e,t){let A=this.distanceToPlane(e);return A===null?null:this.at(A,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let A,i,s,r,o,l,a=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,h=this.origin;return a>=0?(A=(e.min.x-h.x)*a,i=(e.max.x-h.x)*a):(A=(e.max.x-h.x)*a,i=(e.min.x-h.x)*a),c>=0?(s=(e.min.y-h.y)*c,r=(e.max.y-h.y)*c):(s=(e.max.y-h.y)*c,r=(e.min.y-h.y)*c),A>r||s>i||((s>A||isNaN(A))&&(A=s),(r<i||isNaN(i))&&(i=r),f>=0?(o=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),A>l||o>i)||((o>A||A!==A)&&(A=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(A>=0?A:i,t)}intersectsBox(e){return this.intersectBox(e,Mn)!==null}intersectTriangle(e,t,A,i,s){$a.subVectors(t,e),Fr.subVectors(A,e),el.crossVectors($a,Fr);let r=this.direction.dot(el),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Nn.subVectors(this.origin,e);let l=o*this.direction.dot(Fr.crossVectors(Nn,Fr));if(l<0)return null;let a=o*this.direction.dot($a.cross(Nn));if(a<0||l+a>r)return null;let c=-o*Nn.dot(el);return c<0?null:this.at(c/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Vt=class n{constructor(e,t,A,i,s,r,o,l,a,c,f,h,d,g,w,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,A,i,s,r,o,l,a,c,f,h,d,g,w,p)}set(e,t,A,i,s,r,o,l,a,c,f,h,d,g,w,p){let u=this.elements;return u[0]=e,u[4]=t,u[8]=A,u[12]=i,u[1]=s,u[5]=r,u[9]=o,u[13]=l,u[2]=a,u[6]=c,u[10]=f,u[14]=h,u[3]=d,u[7]=g,u[11]=w,u[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,A=e.elements;return t[0]=A[0],t[1]=A[1],t[2]=A[2],t[3]=A[3],t[4]=A[4],t[5]=A[5],t[6]=A[6],t[7]=A[7],t[8]=A[8],t[9]=A[9],t[10]=A[10],t[11]=A[11],t[12]=A[12],t[13]=A[13],t[14]=A[14],t[15]=A[15],this}copyPosition(e){let t=this.elements,A=e.elements;return t[12]=A[12],t[13]=A[13],t[14]=A[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,A){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),A.setFromMatrixColumn(this,2),this}makeBasis(e,t,A){return this.set(e.x,t.x,A.x,0,e.y,t.y,A.y,0,e.z,t.z,A.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,A=e.elements,i=1/Xi.setFromMatrixColumn(e,0).length(),s=1/Xi.setFromMatrixColumn(e,1).length(),r=1/Xi.setFromMatrixColumn(e,2).length();return t[0]=A[0]*i,t[1]=A[1]*i,t[2]=A[2]*i,t[3]=0,t[4]=A[4]*s,t[5]=A[5]*s,t[6]=A[6]*s,t[7]=0,t[8]=A[8]*r,t[9]=A[9]*r,t[10]=A[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,A=e.x,i=e.y,s=e.z,r=Math.cos(A),o=Math.sin(A),l=Math.cos(i),a=Math.sin(i),c=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let h=r*c,d=r*f,g=o*c,w=o*f;t[0]=l*c,t[4]=-l*f,t[8]=a,t[1]=d+g*a,t[5]=h-w*a,t[9]=-o*l,t[2]=w-h*a,t[6]=g+d*a,t[10]=r*l}else if(e.order==="YXZ"){let h=l*c,d=l*f,g=a*c,w=a*f;t[0]=h+w*o,t[4]=g*o-d,t[8]=r*a,t[1]=r*f,t[5]=r*c,t[9]=-o,t[2]=d*o-g,t[6]=w+h*o,t[10]=r*l}else if(e.order==="ZXY"){let h=l*c,d=l*f,g=a*c,w=a*f;t[0]=h-w*o,t[4]=-r*f,t[8]=g+d*o,t[1]=d+g*o,t[5]=r*c,t[9]=w-h*o,t[2]=-r*a,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){let h=r*c,d=r*f,g=o*c,w=o*f;t[0]=l*c,t[4]=g*a-d,t[8]=h*a+w,t[1]=l*f,t[5]=w*a+h,t[9]=d*a-g,t[2]=-a,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){let h=r*l,d=r*a,g=o*l,w=o*a;t[0]=l*c,t[4]=w-h*f,t[8]=g*f+d,t[1]=f,t[5]=r*c,t[9]=-o*c,t[2]=-a*c,t[6]=d*f+g,t[10]=h-w*f}else if(e.order==="XZY"){let h=r*l,d=r*a,g=o*l,w=o*a;t[0]=l*c,t[4]=-f,t[8]=a*c,t[1]=h*f+w,t[5]=r*c,t[9]=d*f-g,t[2]=g*f-d,t[6]=o*c,t[10]=w*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Nu,e,zu)}lookAt(e,t,A){let i=this.elements;return RA.subVectors(e,t),RA.lengthSq()===0&&(RA.z=1),RA.normalize(),zn.crossVectors(A,RA),zn.lengthSq()===0&&(Math.abs(A.z)===1?RA.x+=1e-4:RA.z+=1e-4,RA.normalize(),zn.crossVectors(A,RA)),zn.normalize(),Lr.crossVectors(RA,zn),i[0]=zn.x,i[4]=Lr.x,i[8]=RA.x,i[1]=zn.y,i[5]=Lr.y,i[9]=RA.y,i[2]=zn.z,i[6]=Lr.z,i[10]=RA.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let A=e.elements,i=t.elements,s=this.elements,r=A[0],o=A[4],l=A[8],a=A[12],c=A[1],f=A[5],h=A[9],d=A[13],g=A[2],w=A[6],p=A[10],u=A[14],y=A[3],E=A[7],M=A[11],F=A[15],D=i[0],Y=i[4],W=i[8],x=i[12],Q=i[1],k=i[5],ee=i[9],ae=i[13],fe=i[2],ue=i[6],le=i[10],Te=i[14],pe=i[3],Oe=i[7],qe=i[11],$e=i[15];return s[0]=r*D+o*Q+l*fe+a*pe,s[4]=r*Y+o*k+l*ue+a*Oe,s[8]=r*W+o*ee+l*le+a*qe,s[12]=r*x+o*ae+l*Te+a*$e,s[1]=c*D+f*Q+h*fe+d*pe,s[5]=c*Y+f*k+h*ue+d*Oe,s[9]=c*W+f*ee+h*le+d*qe,s[13]=c*x+f*ae+h*Te+d*$e,s[2]=g*D+w*Q+p*fe+u*pe,s[6]=g*Y+w*k+p*ue+u*Oe,s[10]=g*W+w*ee+p*le+u*qe,s[14]=g*x+w*ae+p*Te+u*$e,s[3]=y*D+E*Q+M*fe+F*pe,s[7]=y*Y+E*k+M*ue+F*Oe,s[11]=y*W+E*ee+M*le+F*qe,s[15]=y*x+E*ae+M*Te+F*$e,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],A=e[4],i=e[8],s=e[12],r=e[1],o=e[5],l=e[9],a=e[13],c=e[2],f=e[6],h=e[10],d=e[14],g=e[3],w=e[7],p=e[11],u=e[15];return g*(+s*l*f-i*a*f-s*o*h+A*a*h+i*o*d-A*l*d)+w*(+t*l*d-t*a*h+s*r*h-i*r*d+i*a*c-s*l*c)+p*(+t*a*f-t*o*d-s*r*f+A*r*d+s*o*c-A*a*c)+u*(-i*o*c-t*l*f+t*o*h+i*r*f-A*r*h+A*l*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,A){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=A),this}invert(){let e=this.elements,t=e[0],A=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],a=e[7],c=e[8],f=e[9],h=e[10],d=e[11],g=e[12],w=e[13],p=e[14],u=e[15],y=f*p*a-w*h*a+w*l*d-o*p*d-f*l*u+o*h*u,E=g*h*a-c*p*a-g*l*d+r*p*d+c*l*u-r*h*u,M=c*w*a-g*f*a+g*o*d-r*w*d-c*o*u+r*f*u,F=g*f*l-c*w*l-g*o*h+r*w*h+c*o*p-r*f*p,D=t*y+A*E+i*M+s*F;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/D;return e[0]=y*Y,e[1]=(w*h*s-f*p*s-w*i*d+A*p*d+f*i*u-A*h*u)*Y,e[2]=(o*p*s-w*l*s+w*i*a-A*p*a-o*i*u+A*l*u)*Y,e[3]=(f*l*s-o*h*s-f*i*a+A*h*a+o*i*d-A*l*d)*Y,e[4]=E*Y,e[5]=(c*p*s-g*h*s+g*i*d-t*p*d-c*i*u+t*h*u)*Y,e[6]=(g*l*s-r*p*s-g*i*a+t*p*a+r*i*u-t*l*u)*Y,e[7]=(r*h*s-c*l*s+c*i*a-t*h*a-r*i*d+t*l*d)*Y,e[8]=M*Y,e[9]=(g*f*s-c*w*s-g*A*d+t*w*d+c*A*u-t*f*u)*Y,e[10]=(r*w*s-g*o*s+g*A*a-t*w*a-r*A*u+t*o*u)*Y,e[11]=(c*o*s-r*f*s-c*A*a+t*f*a+r*A*d-t*o*d)*Y,e[12]=F*Y,e[13]=(c*w*i-g*f*i+g*A*h-t*w*h-c*A*p+t*f*p)*Y,e[14]=(g*o*i-r*w*i-g*A*l+t*w*l+r*A*p-t*o*p)*Y,e[15]=(r*f*i-c*o*i+c*A*l-t*f*l-r*A*h+t*o*h)*Y,this}scale(e){let t=this.elements,A=e.x,i=e.y,s=e.z;return t[0]*=A,t[4]*=i,t[8]*=s,t[1]*=A,t[5]*=i,t[9]*=s,t[2]*=A,t[6]*=i,t[10]*=s,t[3]*=A,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],A=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,A,i))}makeTranslation(e,t,A){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,A,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),A=Math.sin(e);return this.set(1,0,0,0,0,t,-A,0,0,A,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),A=Math.sin(e);return this.set(t,0,A,0,0,1,0,0,-A,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),A=Math.sin(e);return this.set(t,-A,0,0,A,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let A=Math.cos(t),i=Math.sin(t),s=1-A,r=e.x,o=e.y,l=e.z,a=s*r,c=s*o;return this.set(a*r+A,a*o-i*l,a*l+i*o,0,a*o+i*l,c*o+A,c*l-i*r,0,a*l-i*o,c*l+i*r,s*l*l+A,0,0,0,0,1),this}makeScale(e,t,A){return this.set(e,0,0,0,0,t,0,0,0,0,A,0,0,0,0,1),this}makeShear(e,t,A,i,s,r){return this.set(1,A,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,A){let i=this.elements,s=t._x,r=t._y,o=t._z,l=t._w,a=s+s,c=r+r,f=o+o,h=s*a,d=s*c,g=s*f,w=r*c,p=r*f,u=o*f,y=l*a,E=l*c,M=l*f,F=A.x,D=A.y,Y=A.z;return i[0]=(1-(w+u))*F,i[1]=(d+M)*F,i[2]=(g-E)*F,i[3]=0,i[4]=(d-M)*D,i[5]=(1-(h+u))*D,i[6]=(p+y)*D,i[7]=0,i[8]=(g+E)*Y,i[9]=(p-y)*Y,i[10]=(1-(h+w))*Y,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,A){let i=this.elements,s=Xi.set(i[0],i[1],i[2]).length(),r=Xi.set(i[4],i[5],i[6]).length(),o=Xi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],$A.copy(this);let a=1/s,c=1/r,f=1/o;return $A.elements[0]*=a,$A.elements[1]*=a,$A.elements[2]*=a,$A.elements[4]*=c,$A.elements[5]*=c,$A.elements[6]*=c,$A.elements[8]*=f,$A.elements[9]*=f,$A.elements[10]*=f,t.setFromRotationMatrix($A),A.x=s,A.y=r,A.z=o,this}makePerspective(e,t,A,i,s,r,o=An,l=!1){let a=this.elements,c=2*s/(t-e),f=2*s/(A-i),h=(t+e)/(t-e),d=(A+i)/(A-i),g,w;if(l)g=s/(r-s),w=r*s/(r-s);else if(o===An)g=-(r+s)/(r-s),w=-2*r*s/(r-s);else if(o===ks)g=-r/(r-s),w=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return a[0]=c,a[4]=0,a[8]=h,a[12]=0,a[1]=0,a[5]=f,a[9]=d,a[13]=0,a[2]=0,a[6]=0,a[10]=g,a[14]=w,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(e,t,A,i,s,r,o=An,l=!1){let a=this.elements,c=2/(t-e),f=2/(A-i),h=-(t+e)/(t-e),d=-(A+i)/(A-i),g,w;if(l)g=1/(r-s),w=r/(r-s);else if(o===An)g=-2/(r-s),w=-(r+s)/(r-s);else if(o===ks)g=-1/(r-s),w=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return a[0]=c,a[4]=0,a[8]=0,a[12]=h,a[1]=0,a[5]=f,a[9]=0,a[13]=d,a[2]=0,a[6]=0,a[10]=g,a[14]=w,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(e){let t=this.elements,A=e.elements;for(let i=0;i<16;i++)if(t[i]!==A[i])return!1;return!0}fromArray(e,t=0){for(let A=0;A<16;A++)this.elements[A]=e[A+t];return this}toArray(e=[],t=0){let A=this.elements;return e[t]=A[0],e[t+1]=A[1],e[t+2]=A[2],e[t+3]=A[3],e[t+4]=A[4],e[t+5]=A[5],e[t+6]=A[6],e[t+7]=A[7],e[t+8]=A[8],e[t+9]=A[9],e[t+10]=A[10],e[t+11]=A[11],e[t+12]=A[12],e[t+13]=A[13],e[t+14]=A[14],e[t+15]=A[15],e}},Xi=new J,$A=new Vt,Nu=new J(0,0,0),zu=new J(1,1,1),zn=new J,Lr=new J,RA=new J,Oc=new Vt,Xc=new Cn,nn=class n{constructor(e=0,t=0,A=0,i=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=A,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,A,i=this._order){return this._x=e,this._y=t,this._z=A,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,A=!0){let i=e.elements,s=i[0],r=i[4],o=i[8],l=i[1],a=i[5],c=i[9],f=i[2],h=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(h,a),this._z=0);break;case"YXZ":this._x=Math.asin(-vt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,a)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-r,a)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-vt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,a));break;case"YZX":this._z=Math.asin(vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,a),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-vt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,a),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-c,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,A===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,A){return Oc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Oc,t,A)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xc.setFromEuler(this),this.setFromQuaternion(Xc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};nn.DEFAULT_ORDER="XYZ";var is=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ku=0,Yc=new J,Yi=new Cn,vn=new Vt,Nr=new J,Ts=new J,Wu=new J,Vu=new Cn,Hc=new J(1,0,0),Jc=new J(0,1,0),qc=new J(0,0,1),Gc={type:"added"},Ou={type:"removed"},Hi={type:"childadded",child:null},tl={type:"childremoved",child:null},hA=class n extends xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=ln(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new J,t=new nn,A=new Cn,i=new J(1,1,1);function s(){A.setFromEuler(t,!1)}function r(){t.setFromQuaternion(A,void 0,!1)}t._onChange(s),A._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:A},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Vt},normalMatrix:{value:new Qt}}),this.matrix=new Vt,this.matrixWorld=new Vt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new is,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Yi.setFromAxisAngle(e,t),this.quaternion.multiply(Yi),this}rotateOnWorldAxis(e,t){return Yi.setFromAxisAngle(e,t),this.quaternion.premultiply(Yi),this}rotateX(e){return this.rotateOnAxis(Hc,e)}rotateY(e){return this.rotateOnAxis(Jc,e)}rotateZ(e){return this.rotateOnAxis(qc,e)}translateOnAxis(e,t){return Yc.copy(e).applyQuaternion(this.quaternion),this.position.add(Yc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hc,e)}translateY(e){return this.translateOnAxis(Jc,e)}translateZ(e){return this.translateOnAxis(qc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vn.copy(this.matrixWorld).invert())}lookAt(e,t,A){e.isVector3?Nr.copy(e):Nr.set(e,t,A);let i=this.parent;this.updateWorldMatrix(!0,!1),Ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vn.lookAt(Ts,Nr,this.up):vn.lookAt(Nr,Ts,this.up),this.quaternion.setFromRotationMatrix(vn),i&&(vn.extractRotation(i.matrixWorld),Yi.setFromRotationMatrix(vn),this.quaternion.premultiply(Yi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gc),Hi.child=e,this.dispatchEvent(Hi),Hi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let A=0;A<arguments.length;A++)this.remove(arguments[A]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ou),tl.child=e,this.dispatchEvent(tl),tl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vn.multiply(e.parent.matrixWorld)),e.applyMatrix4(vn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gc),Hi.child=e,this.dispatchEvent(Hi),Hi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let A=0,i=this.children.length;A<i;A++){let r=this.children[A].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,A=[]){this[e]===t&&A.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,A);return A}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,e,Wu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,Vu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let A=0,i=t.length;A<i;A++)t[A].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let A=0,i=t.length;A<i;A++)t[A].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let A=0,i=t.length;A<i;A++)t[A].updateMatrixWorld(e)}updateWorldMatrix(e,t){let A=this.parent;if(e===!0&&A!==null&&A.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",A={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},A.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let a=0,c=l.length;a<c;a++){let f=l[a];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,a=this.material.length;l<a;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){let o=r(e.geometries),l=r(e.materials),a=r(e.textures),c=r(e.images),f=r(e.shapes),h=r(e.skeletons),d=r(e.animations),g=r(e.nodes);o.length>0&&(A.geometries=o),l.length>0&&(A.materials=l),a.length>0&&(A.textures=a),c.length>0&&(A.images=c),f.length>0&&(A.shapes=f),h.length>0&&(A.skeletons=h),d.length>0&&(A.animations=d),g.length>0&&(A.nodes=g)}return A.object=i,A;function r(o){let l=[];for(let a in o){let c=o[a];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let A=0;A<e.children.length;A++){let i=e.children[A];this.add(i.clone())}return this}};hA.DEFAULT_UP=new J(0,1,0);hA.DEFAULT_MATRIX_AUTO_UPDATE=!0;hA.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var en=new J,In=new J,Al=new J,En=new J,Ji=new J,qi=new J,Zc=new J,nl=new J,il=new J,sl=new J,rl=new Nt,ol=new Nt,al=new Nt,Vn=class n{constructor(e=new J,t=new J,A=new J){this.a=e,this.b=t,this.c=A}static getNormal(e,t,A,i){i.subVectors(A,t),en.subVectors(e,t),i.cross(en);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,A,i,s){en.subVectors(i,t),In.subVectors(A,t),Al.subVectors(e,t);let r=en.dot(en),o=en.dot(In),l=en.dot(Al),a=In.dot(In),c=In.dot(Al),f=r*a-o*o;if(f===0)return s.set(0,0,0),null;let h=1/f,d=(a*l-o*c)*h,g=(r*c-o*l)*h;return s.set(1-d-g,g,d)}static containsPoint(e,t,A,i){return this.getBarycoord(e,t,A,i,En)===null?!1:En.x>=0&&En.y>=0&&En.x+En.y<=1}static getInterpolation(e,t,A,i,s,r,o,l){return this.getBarycoord(e,t,A,i,En)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,En.x),l.addScaledVector(r,En.y),l.addScaledVector(o,En.z),l)}static getInterpolatedAttribute(e,t,A,i,s,r){return rl.setScalar(0),ol.setScalar(0),al.setScalar(0),rl.fromBufferAttribute(e,t),ol.fromBufferAttribute(e,A),al.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(rl,s.x),r.addScaledVector(ol,s.y),r.addScaledVector(al,s.z),r}static isFrontFacing(e,t,A,i){return en.subVectors(A,t),In.subVectors(e,t),en.cross(In).dot(i)<0}set(e,t,A){return this.a.copy(e),this.b.copy(t),this.c.copy(A),this}setFromPointsAndIndices(e,t,A,i){return this.a.copy(e[t]),this.b.copy(e[A]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,A,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,A),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return en.subVectors(this.c,this.b),In.subVectors(this.a,this.b),en.cross(In).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,A,i,s){return n.getInterpolation(e,this.a,this.b,this.c,t,A,i,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let A=this.a,i=this.b,s=this.c,r,o;Ji.subVectors(i,A),qi.subVectors(s,A),nl.subVectors(e,A);let l=Ji.dot(nl),a=qi.dot(nl);if(l<=0&&a<=0)return t.copy(A);il.subVectors(e,i);let c=Ji.dot(il),f=qi.dot(il);if(c>=0&&f<=c)return t.copy(i);let h=l*f-c*a;if(h<=0&&l>=0&&c<=0)return r=l/(l-c),t.copy(A).addScaledVector(Ji,r);sl.subVectors(e,s);let d=Ji.dot(sl),g=qi.dot(sl);if(g>=0&&d<=g)return t.copy(s);let w=d*a-l*g;if(w<=0&&a>=0&&g<=0)return o=a/(a-g),t.copy(A).addScaledVector(qi,o);let p=c*g-d*f;if(p<=0&&f-c>=0&&d-g>=0)return Zc.subVectors(s,i),o=(f-c)/(f-c+(d-g)),t.copy(i).addScaledVector(Zc,o);let u=1/(p+w+h);return r=w*u,o=h*u,t.copy(A).addScaledVector(Ji,r).addScaledVector(qi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},th={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kn={h:0,s:0,l:0},zr={h:0,s:0,l:0};function ll(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var bt=class{constructor(e,t,A){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,A)}set(e,t,A){if(t===void 0&&A===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,A);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=MA){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ut.colorSpaceToWorking(this,t),this}setRGB(e,t,A,i=Ut.workingColorSpace){return this.r=e,this.g=t,this.b=A,Ut.colorSpaceToWorking(this,i),this}setHSL(e,t,A,i=Ut.workingColorSpace){if(e=Yl(e,1),t=vt(t,0,1),A=vt(A,0,1),t===0)this.r=this.g=this.b=A;else{let s=A<=.5?A*(1+t):A+t-A*t,r=2*A-s;this.r=ll(r,s,e+1/3),this.g=ll(r,s,e),this.b=ll(r,s,e-1/3)}return Ut.colorSpaceToWorking(this,i),this}setStyle(e,t=MA){function A(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return A(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return A(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return A(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=MA){let A=th[e.toLowerCase()];return A!==void 0?this.setHex(A,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qn(e.r),this.g=Qn(e.g),this.b=Qn(e.b),this}copyLinearToSRGB(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=MA){return Ut.workingToColorSpace(cA.copy(this),e),Math.round(vt(cA.r*255,0,255))*65536+Math.round(vt(cA.g*255,0,255))*256+Math.round(vt(cA.b*255,0,255))}getHexString(e=MA){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ut.workingColorSpace){Ut.workingToColorSpace(cA.copy(this),t);let A=cA.r,i=cA.g,s=cA.b,r=Math.max(A,i,s),o=Math.min(A,i,s),l,a,c=(o+r)/2;if(o===r)l=0,a=0;else{let f=r-o;switch(a=c<=.5?f/(r+o):f/(2-r-o),r){case A:l=(i-s)/f+(i<s?6:0);break;case i:l=(s-A)/f+2;break;case s:l=(A-i)/f+4;break}l/=6}return e.h=l,e.s=a,e.l=c,e}getRGB(e,t=Ut.workingColorSpace){return Ut.workingToColorSpace(cA.copy(this),t),e.r=cA.r,e.g=cA.g,e.b=cA.b,e}getStyle(e=MA){Ut.workingToColorSpace(cA.copy(this),e);let t=cA.r,A=cA.g,i=cA.b;return e!==MA?`color(${e} ${t.toFixed(3)} ${A.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(A*255)},${Math.round(i*255)})`}offsetHSL(e,t,A){return this.getHSL(kn),this.setHSL(kn.h+e,kn.s+t,kn.l+A)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,A){return this.r=e.r+(t.r-e.r)*A,this.g=e.g+(t.g-e.g)*A,this.b=e.b+(t.b-e.b)*A,this}lerpHSL(e,t){this.getHSL(kn),e.getHSL(zr);let A=Us(kn.h,zr.h,t),i=Us(kn.s,zr.s,t),s=Us(kn.l,zr.l,t);return this.setHSL(A,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,A=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*A+s[6]*i,this.g=s[1]*t+s[4]*A+s[7]*i,this.b=s[2]*t+s[5]*A+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cA=new bt;bt.NAMES=th;var Xu=0,Yn=class extends xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xu++}),this.uuid=ln(),this.name="",this.type="Material",this.blending=li,this.side=bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=eo,this.blendDst=to,this.blendEquation=Xn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=ci,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Il,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oi,this.stencilZFail=oi,this.stencilZPass=oi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let A=e[t];if(A===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(A):i&&i.isVector3&&A&&A.isVector3?i.copy(A):this[t]=A}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let A={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};A.uuid=this.uuid,A.type=this.type,this.name!==""&&(A.name=this.name),this.color&&this.color.isColor&&(A.color=this.color.getHex()),this.roughness!==void 0&&(A.roughness=this.roughness),this.metalness!==void 0&&(A.metalness=this.metalness),this.sheen!==void 0&&(A.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(A.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(A.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(A.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(A.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(A.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(A.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(A.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(A.shininess=this.shininess),this.clearcoat!==void 0&&(A.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(A.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(A.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(A.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(A.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,A.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(A.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(A.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(A.dispersion=this.dispersion),this.iridescence!==void 0&&(A.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(A.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(A.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(A.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(A.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(A.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(A.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(A.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(A.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(A.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(A.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(A.lightMap=this.lightMap.toJSON(e).uuid,A.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(A.aoMap=this.aoMap.toJSON(e).uuid,A.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(A.bumpMap=this.bumpMap.toJSON(e).uuid,A.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(A.normalMap=this.normalMap.toJSON(e).uuid,A.normalMapType=this.normalMapType,A.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(A.displacementMap=this.displacementMap.toJSON(e).uuid,A.displacementScale=this.displacementScale,A.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(A.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(A.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(A.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(A.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(A.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(A.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(A.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(A.combine=this.combine)),this.envMapRotation!==void 0&&(A.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(A.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(A.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(A.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(A.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(A.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(A.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(A.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(A.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(A.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(A.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(A.size=this.size),this.shadowSide!==null&&(A.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(A.sizeAttenuation=this.sizeAttenuation),this.blending!==li&&(A.blending=this.blending),this.side!==bn&&(A.side=this.side),this.vertexColors===!0&&(A.vertexColors=!0),this.opacity<1&&(A.opacity=this.opacity),this.transparent===!0&&(A.transparent=!0),this.blendSrc!==eo&&(A.blendSrc=this.blendSrc),this.blendDst!==to&&(A.blendDst=this.blendDst),this.blendEquation!==Xn&&(A.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(A.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(A.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(A.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(A.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(A.blendAlpha=this.blendAlpha),this.depthFunc!==ci&&(A.depthFunc=this.depthFunc),this.depthTest===!1&&(A.depthTest=this.depthTest),this.depthWrite===!1&&(A.depthWrite=this.depthWrite),this.colorWrite===!1&&(A.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(A.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Il&&(A.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(A.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(A.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==oi&&(A.stencilFail=this.stencilFail),this.stencilZFail!==oi&&(A.stencilZFail=this.stencilZFail),this.stencilZPass!==oi&&(A.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(A.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(A.rotation=this.rotation),this.polygonOffset===!0&&(A.polygonOffset=!0),this.polygonOffsetFactor!==0&&(A.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(A.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(A.linewidth=this.linewidth),this.dashSize!==void 0&&(A.dashSize=this.dashSize),this.gapSize!==void 0&&(A.gapSize=this.gapSize),this.scale!==void 0&&(A.scale=this.scale),this.dithering===!0&&(A.dithering=!0),this.alphaTest>0&&(A.alphaTest=this.alphaTest),this.alphaHash===!0&&(A.alphaHash=!0),this.alphaToCoverage===!0&&(A.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(A.premultipliedAlpha=!0),this.forceSinglePass===!0&&(A.forceSinglePass=!0),this.wireframe===!0&&(A.wireframe=!0),this.wireframeLinewidth>1&&(A.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(A.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(A.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(A.flatShading=!0),this.visible===!1&&(A.visible=!1),this.toneMapped===!1&&(A.toneMapped=!1),this.fog===!1&&(A.fog=!1),Object.keys(this.userData).length>0&&(A.userData=this.userData);function i(s){let r=[];for(let o in s){let l=s[o];delete l.metadata,r.push(l)}return r}if(t){let s=i(e.textures),r=i(e.images);s.length>0&&(A.textures=s),r.length>0&&(A.images=r)}return A}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,A=null;if(t!==null){let i=t.length;A=new Array(i);for(let s=0;s!==i;++s)A[s]=t[s].clone()}return this.clippingPlanes=A,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},FA=class extends Yn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=No,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Kt=new J,kr=new Le,Yu=0,qt=class{constructor(e,t,A=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=A,this.usage=so,this.updateRanges=[],this.gpuType=un,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,A){e*=this.itemSize,A*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[A+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,A=this.count;t<A;t++)kr.fromBufferAttribute(this,t),kr.applyMatrix3(e),this.setXY(t,kr.x,kr.y);else if(this.itemSize===3)for(let t=0,A=this.count;t<A;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,A=this.count;t<A;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,A=this.count;t<A;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,A=this.count;t<A;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let A=this.array[e*this.itemSize+t];return this.normalized&&(A=tn(A,this.array)),A}setComponent(e,t,A){return this.normalized&&(A=Ft(A,this.array)),this.array[e*this.itemSize+t]=A,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=tn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=tn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=tn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=tn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,A){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),A=Ft(A,this.array)),this.array[e+0]=t,this.array[e+1]=A,this}setXYZ(e,t,A,i){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),A=Ft(A,this.array),i=Ft(i,this.array)),this.array[e+0]=t,this.array[e+1]=A,this.array[e+2]=i,this}setXYZW(e,t,A,i,s){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),A=Ft(A,this.array),i=Ft(i,this.array),s=Ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=A,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==so&&(e.usage=this.usage),e}};var Xs=class extends qt{constructor(e,t,A){super(new Uint16Array(e),t,A)}};var Ys=class extends qt{constructor(e,t,A){super(new Uint32Array(e),t,A)}};var xt=class extends qt{constructor(e,t,A){super(new Float32Array(e),t,A)}},Hu=0,YA=new Vt,cl=new hA,Gi=new J,DA=new UA,Ps=new UA,tA=new J,Jt=class n extends xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hu++}),this.uuid=ln(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Hl(e)?Ys:Xs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,A=0){this.groups.push({start:e,count:t,materialIndex:A})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let A=this.attributes.normal;if(A!==void 0){let s=new Qt().getNormalMatrix(e);A.applyNormalMatrix(s),A.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return YA.makeRotationFromQuaternion(e),this.applyMatrix4(YA),this}rotateX(e){return YA.makeRotationX(e),this.applyMatrix4(YA),this}rotateY(e){return YA.makeRotationY(e),this.applyMatrix4(YA),this}rotateZ(e){return YA.makeRotationZ(e),this.applyMatrix4(YA),this}translate(e,t,A){return YA.makeTranslation(e,t,A),this.applyMatrix4(YA),this}scale(e,t,A){return YA.makeScale(e,t,A),this.applyMatrix4(YA),this}lookAt(e){return cl.lookAt(e),cl.updateMatrix(),this.applyMatrix4(cl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gi).negate(),this.translate(Gi.x,Gi.y,Gi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let A=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];A.push(r.x,r.y,r.z||0)}this.setAttribute("position",new xt(A,3))}else{let A=Math.min(e.length,t.count);for(let i=0;i<A;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new UA);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let A=0,i=t.length;A<i;A++){let s=t[A];DA.setFromBufferAttribute(s),this.morphTargetsRelative?(tA.addVectors(this.boundingBox.min,DA.min),this.boundingBox.expandByPoint(tA),tA.addVectors(this.boundingBox.max,DA.max),this.boundingBox.expandByPoint(tA)):(this.boundingBox.expandByPoint(DA.min),this.boundingBox.expandByPoint(DA.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){let A=this.boundingSphere.center;if(DA.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let o=t[s];Ps.setFromBufferAttribute(o),this.morphTargetsRelative?(tA.addVectors(DA.min,Ps.min),DA.expandByPoint(tA),tA.addVectors(DA.max,Ps.max),DA.expandByPoint(tA)):(DA.expandByPoint(Ps.min),DA.expandByPoint(Ps.max))}DA.getCenter(A);let i=0;for(let s=0,r=e.count;s<r;s++)tA.fromBufferAttribute(e,s),i=Math.max(i,A.distanceToSquared(tA));if(t)for(let s=0,r=t.length;s<r;s++){let o=t[s],l=this.morphTargetsRelative;for(let a=0,c=o.count;a<c;a++)tA.fromBufferAttribute(o,a),l&&(Gi.fromBufferAttribute(e,a),tA.add(Gi)),i=Math.max(i,A.distanceToSquared(tA))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let A=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qt(new Float32Array(4*A.count),4));let r=this.getAttribute("tangent"),o=[],l=[];for(let W=0;W<A.count;W++)o[W]=new J,l[W]=new J;let a=new J,c=new J,f=new J,h=new Le,d=new Le,g=new Le,w=new J,p=new J;function u(W,x,Q){a.fromBufferAttribute(A,W),c.fromBufferAttribute(A,x),f.fromBufferAttribute(A,Q),h.fromBufferAttribute(s,W),d.fromBufferAttribute(s,x),g.fromBufferAttribute(s,Q),c.sub(a),f.sub(a),d.sub(h),g.sub(h);let k=1/(d.x*g.y-g.x*d.y);isFinite(k)&&(w.copy(c).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(k),p.copy(f).multiplyScalar(d.x).addScaledVector(c,-g.x).multiplyScalar(k),o[W].add(w),o[x].add(w),o[Q].add(w),l[W].add(p),l[x].add(p),l[Q].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let W=0,x=y.length;W<x;++W){let Q=y[W],k=Q.start,ee=Q.count;for(let ae=k,fe=k+ee;ae<fe;ae+=3)u(e.getX(ae+0),e.getX(ae+1),e.getX(ae+2))}let E=new J,M=new J,F=new J,D=new J;function Y(W){F.fromBufferAttribute(i,W),D.copy(F);let x=o[W];E.copy(x),E.sub(F.multiplyScalar(F.dot(x))).normalize(),M.crossVectors(D,x);let k=M.dot(l[W])<0?-1:1;r.setXYZW(W,E.x,E.y,E.z,k)}for(let W=0,x=y.length;W<x;++W){let Q=y[W],k=Q.start,ee=Q.count;for(let ae=k,fe=k+ee;ae<fe;ae+=3)Y(e.getX(ae+0)),Y(e.getX(ae+1)),Y(e.getX(ae+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let A=this.getAttribute("normal");if(A===void 0)A=new qt(new Float32Array(t.count*3),3),this.setAttribute("normal",A);else for(let h=0,d=A.count;h<d;h++)A.setXYZ(h,0,0,0);let i=new J,s=new J,r=new J,o=new J,l=new J,a=new J,c=new J,f=new J;if(e)for(let h=0,d=e.count;h<d;h+=3){let g=e.getX(h+0),w=e.getX(h+1),p=e.getX(h+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,w),r.fromBufferAttribute(t,p),c.subVectors(r,s),f.subVectors(i,s),c.cross(f),o.fromBufferAttribute(A,g),l.fromBufferAttribute(A,w),a.fromBufferAttribute(A,p),o.add(c),l.add(c),a.add(c),A.setXYZ(g,o.x,o.y,o.z),A.setXYZ(w,l.x,l.y,l.z),A.setXYZ(p,a.x,a.y,a.z)}else for(let h=0,d=t.count;h<d;h+=3)i.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),r.fromBufferAttribute(t,h+2),c.subVectors(r,s),f.subVectors(i,s),c.cross(f),A.setXYZ(h+0,c.x,c.y,c.z),A.setXYZ(h+1,c.x,c.y,c.z),A.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),A.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,A=e.count;t<A;t++)tA.fromBufferAttribute(e,t),tA.normalize(),e.setXYZ(t,tA.x,tA.y,tA.z)}toNonIndexed(){function e(o,l){let a=o.array,c=o.itemSize,f=o.normalized,h=new a.constructor(l.length*c),d=0,g=0;for(let w=0,p=l.length;w<p;w++){o.isInterleavedBufferAttribute?d=l[w]*o.data.stride+o.offset:d=l[w]*c;for(let u=0;u<c;u++)h[g++]=a[d++]}return new qt(h,c,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,A=this.index.array,i=this.attributes;for(let o in i){let l=i[o],a=e(l,A);t.setAttribute(o,a)}let s=this.morphAttributes;for(let o in s){let l=[],a=s[o];for(let c=0,f=a.length;c<f;c++){let h=a[c],d=e(h,A);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let a=r[o];t.addGroup(a.start,a.count,a.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let a in l)l[a]!==void 0&&(e[a]=l[a]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let A=this.attributes;for(let l in A){let a=A[l];e.data.attributes[l]=a.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let a=this.morphAttributes[l],c=[];for(let f=0,h=a.length;f<h;f++){let d=a[f];c.push(d.toJSON(e.data))}c.length>0&&(i[l]=c,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let A=e.index;A!==null&&this.setIndex(A.clone());let i=e.attributes;for(let a in i){let c=i[a];this.setAttribute(a,c.clone(t))}let s=e.morphAttributes;for(let a in s){let c=[],f=s[a];for(let h=0,d=f.length;h<d;h++)c.push(f[h].clone(t));this.morphAttributes[a]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let a=0,c=r.length;a<c;a++){let f=r[a];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},jc=new Vt,si=new Os,Wr=new cn,Kc=new J,Vr=new J,Or=new J,Xr=new J,fl=new J,Yr=new J,_c=new J,Hr=new J,Xt=class extends hA{constructor(e=new Jt,t=new FA){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,A=Object.keys(t);if(A.length>0){let i=t[A[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let A=this.geometry,i=A.attributes.position,s=A.morphAttributes.position,r=A.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){Yr.set(0,0,0);for(let l=0,a=s.length;l<a;l++){let c=o[l],f=s[l];c!==0&&(fl.fromBufferAttribute(f,e),r?Yr.addScaledVector(fl,c):Yr.addScaledVector(fl.sub(t),c))}t.add(Yr)}return t}raycast(e,t){let A=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(A.boundingSphere===null&&A.computeBoundingSphere(),Wr.copy(A.boundingSphere),Wr.applyMatrix4(s),si.copy(e.ray).recast(e.near),!(Wr.containsPoint(si.origin)===!1&&(si.intersectSphere(Wr,Kc)===null||si.origin.distanceToSquared(Kc)>(e.far-e.near)**2))&&(jc.copy(s).invert(),si.copy(e.ray).applyMatrix4(jc),!(A.boundingBox!==null&&si.intersectsBox(A.boundingBox)===!1)&&this._computeIntersections(e,t,si)))}_computeIntersections(e,t,A){let i,s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,a=s.attributes.uv,c=s.attributes.uv1,f=s.attributes.normal,h=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,w=h.length;g<w;g++){let p=h[g],u=r[p.materialIndex],y=Math.max(p.start,d.start),E=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let M=y,F=E;M<F;M+=3){let D=o.getX(M),Y=o.getX(M+1),W=o.getX(M+2);i=Jr(this,u,e,A,a,c,f,D,Y,W),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),w=Math.min(o.count,d.start+d.count);for(let p=g,u=w;p<u;p+=3){let y=o.getX(p),E=o.getX(p+1),M=o.getX(p+2);i=Jr(this,r,e,A,a,c,f,y,E,M),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,w=h.length;g<w;g++){let p=h[g],u=r[p.materialIndex],y=Math.max(p.start,d.start),E=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let M=y,F=E;M<F;M+=3){let D=M,Y=M+1,W=M+2;i=Jr(this,u,e,A,a,c,f,D,Y,W),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),w=Math.min(l.count,d.start+d.count);for(let p=g,u=w;p<u;p+=3){let y=p,E=p+1,M=p+2;i=Jr(this,r,e,A,a,c,f,y,E,M),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}};function Ju(n,e,t,A,i,s,r,o){let l;if(e.side===vA?l=A.intersectTriangle(r,s,i,!0,o):l=A.intersectTriangle(i,s,r,e.side===bn,o),l===null)return null;Hr.copy(o),Hr.applyMatrix4(n.matrixWorld);let a=t.ray.origin.distanceTo(Hr);return a<t.near||a>t.far?null:{distance:a,point:Hr.clone(),object:n}}function Jr(n,e,t,A,i,s,r,o,l,a){n.getVertexPosition(o,Vr),n.getVertexPosition(l,Or),n.getVertexPosition(a,Xr);let c=Ju(n,e,t,A,Vr,Or,Xr,_c);if(c){let f=new J;Vn.getBarycoord(_c,Vr,Or,Xr,f),i&&(c.uv=Vn.getInterpolatedAttribute(i,o,l,a,f,new Le)),s&&(c.uv1=Vn.getInterpolatedAttribute(s,o,l,a,f,new Le)),r&&(c.normal=Vn.getInterpolatedAttribute(r,o,l,a,f,new J),c.normal.dot(A.direction)>0&&c.normal.multiplyScalar(-1));let h={a:o,b:l,c:a,normal:new J,materialIndex:0};Vn.getNormal(Vr,Or,Xr,h.normal),c.face=h,c.barycoord=f}return c}var fn=class n extends Jt{constructor(e=1,t=1,A=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:A,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let l=[],a=[],c=[],f=[],h=0,d=0;g("z","y","x",-1,-1,A,t,e,r,s,0),g("z","y","x",1,-1,A,t,-e,r,s,1),g("x","z","y",1,1,e,A,t,i,r,2),g("x","z","y",1,-1,e,A,-t,i,r,3),g("x","y","z",1,-1,e,t,A,i,s,4),g("x","y","z",-1,-1,e,t,-A,i,s,5),this.setIndex(l),this.setAttribute("position",new xt(a,3)),this.setAttribute("normal",new xt(c,3)),this.setAttribute("uv",new xt(f,2));function g(w,p,u,y,E,M,F,D,Y,W,x){let Q=M/Y,k=F/W,ee=M/2,ae=F/2,fe=D/2,ue=Y+1,le=W+1,Te=0,pe=0,Oe=new J;for(let qe=0;qe<le;qe++){let $e=qe*k-ae;for(let ut=0;ut<ue;ut++){let wt=ut*Q-ee;Oe[w]=wt*y,Oe[p]=$e*E,Oe[u]=fe,a.push(Oe.x,Oe.y,Oe.z),Oe[w]=0,Oe[p]=0,Oe[u]=D>0?1:-1,c.push(Oe.x,Oe.y,Oe.z),f.push(ut/Y),f.push(1-qe/W),Te+=1}}for(let qe=0;qe<W;qe++)for(let $e=0;$e<Y;$e++){let ut=h+$e+ue*qe,wt=h+$e+ue*(qe+1),Mt=h+($e+1)+ue*(qe+1),de=h+($e+1)+ue*qe;l.push(ut,wt,de),l.push(wt,Mt,de),pe+=6}o.addGroup(d,pe,x),d+=pe,h+=Te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ei(n){let e={};for(let t in n){e[t]={};for(let A in n[t]){let i=n[t][A];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][A]=null):e[t][A]=i.clone():Array.isArray(i)?e[t][A]=i.slice():e[t][A]=i}}return e}function uA(n){let e={};for(let t=0;t<n.length;t++){let A=Ei(n[t]);for(let i in A)e[i]=A[i]}return e}function qu(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Jl(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ut.workingColorSpace}var Mr={clone:Ei,merge:uA},Gu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_t=class extends Yn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gu,this.fragmentShader=Zu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ei(e.uniforms),this.uniformsGroups=qu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let A={};for(let i in this.extensions)this.extensions[i]===!0&&(A[i]=!0);return Object.keys(A).length>0&&(t.extensions=A),t}},Hs=class extends hA{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Vt,this.projectionMatrix=new Vt,this.projectionMatrixInverse=new Vt,this.coordinateSystem=An,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Wn=new J,$c=new Le,ef=new Le,fA=class extends Hs{constructor(e=50,t=1,A=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=A,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ts*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ds*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ts*2*Math.atan(Math.tan(Ds*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,A){Wn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Wn.x,Wn.y).multiplyScalar(-e/Wn.z),Wn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),A.set(Wn.x,Wn.y).multiplyScalar(-e/Wn.z)}getViewSize(e,t){return this.getViewBounds(e,$c,ef),t.subVectors(ef,$c)}setViewOffset(e,t,A,i,s,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=A,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ds*.5*this.fov)/this.zoom,A=2*t,i=this.aspect*A,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,a=r.fullHeight;s+=r.offsetX*i/l,t-=r.offsetY*A/a,i*=r.width/l,A*=r.height/a}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-A,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Zi=-90,ji=1,lo=class extends hA{constructor(e,t,A){super(),this.type="CubeCamera",this.renderTarget=A,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new fA(Zi,ji,e,t);i.layers=this.layers,this.add(i);let s=new fA(Zi,ji,e,t);s.layers=this.layers,this.add(s);let r=new fA(Zi,ji,e,t);r.layers=this.layers,this.add(r);let o=new fA(Zi,ji,e,t);o.layers=this.layers,this.add(o);let l=new fA(Zi,ji,e,t);l.layers=this.layers,this.add(l);let a=new fA(Zi,ji,e,t);a.layers=this.layers,this.add(a)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[A,i,s,r,o,l]=t;for(let a of t)this.remove(a);if(e===An)A.up.set(0,1,0),A.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ks)A.up.set(0,-1,0),A.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let a of t)this.add(a),a.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:A,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,r,o,l,a,c]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let w=A.texture.generateMipmaps;A.texture.generateMipmaps=!1,e.setRenderTarget(A,0,i),e.render(t,s),e.setRenderTarget(A,1,i),e.render(t,r),e.setRenderTarget(A,2,i),e.render(t,o),e.setRenderTarget(A,3,i),e.render(t,l),e.setRenderTarget(A,4,i),e.render(t,a),A.texture.generateMipmaps=w,e.setRenderTarget(A,5,i),e.render(t,c),e.setRenderTarget(f,h,d),e.xr.enabled=g,A.texture.needsPMREMUpdate=!0}},Js=class extends bA{constructor(e=[],t=vi,A,i,s,r,o,l,a,c){super(e,t,A,i,s,r,o,l,a,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},co=class extends xA{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let A={width:e,height:e,depth:1},i=[A,A,A,A,A,A];this.texture=new Js(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let A={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new fn(5,5,5),s=new _t({name:"CubemapFromEquirect",uniforms:Ei(A.uniforms),vertexShader:A.vertexShader,fragmentShader:A.fragmentShader,side:vA,blending:sn});s.uniforms.tEquirect.value=t;let r=new Xt(i,s),o=t.minFilter;return t.minFilter===Zn&&(t.minFilter=QA),new lo(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,A=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,A,i);e.setRenderTarget(s)}},yn=class extends hA{constructor(){super(),this.isGroup=!0,this.type="Group"}},ju={type:"move"},ss=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let A of e.hand.values())this._getHandJoint(t,A)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,A){let i=null,s=null,r=null,o=this._targetRay,l=this._grip,a=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(a&&e.hand){r=!0;for(let w of e.hand.values()){let p=t.getJointPose(w,A),u=this._getHandJoint(a,w);p!==null&&(u.matrix.fromArray(p.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=p.radius),u.visible=p!==null}let c=a.joints["index-finger-tip"],f=a.joints["thumb-tip"],h=c.position.distanceTo(f.position),d=.02,g=.005;a.inputState.pinching&&h>d+g?(a.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!a.inputState.pinching&&h<=d-g&&(a.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,A),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,A),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ju)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),a!==null&&(a.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let A=new yn;A.matrixAutoUpdate=!1,A.visible=!1,e.joints[t.jointName]=A,e.add(A)}return e.joints[t.jointName]}};var Hn=class extends hA{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nn,this.environmentIntensity=1,this.environmentRotation=new nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},qs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=so,this.updateRanges=[],this.version=0,this.uuid=ln()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,A){e*=this.stride,A*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[A+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ln()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),A=new this.constructor(t,this.stride);return A.setUsage(this.usage),A}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ln()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},wA=new J,JA=class n{constructor(e,t,A,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=A,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,A=this.data.count;t<A;t++)wA.fromBufferAttribute(this,t),wA.applyMatrix4(e),this.setXYZ(t,wA.x,wA.y,wA.z);return this}applyNormalMatrix(e){for(let t=0,A=this.count;t<A;t++)wA.fromBufferAttribute(this,t),wA.applyNormalMatrix(e),this.setXYZ(t,wA.x,wA.y,wA.z);return this}transformDirection(e){for(let t=0,A=this.count;t<A;t++)wA.fromBufferAttribute(this,t),wA.transformDirection(e),this.setXYZ(t,wA.x,wA.y,wA.z);return this}getComponent(e,t){let A=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(A=tn(A,this.array)),A}setComponent(e,t,A){return this.normalized&&(A=Ft(A,this.array)),this.data.array[e*this.data.stride+this.offset+t]=A,this}setX(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=tn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=tn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=tn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=tn(t,this.array)),t}setXY(e,t,A){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ft(t,this.array),A=Ft(A,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=A,this}setXYZ(e,t,A,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ft(t,this.array),A=Ft(A,this.array),i=Ft(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=A,this.data.array[e+2]=i,this}setXYZW(e,t,A,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ft(t,this.array),A=Ft(A,this.array),i=Ft(i,this.array),s=Ft(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=A,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let A=0;A<this.count;A++){let i=A*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new qt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let A=0;A<this.count;A++){let i=A*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var hl=new J,Ku=new J,_u=new Qt,an=class{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,A,i){return this.normal.set(e,t,A),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,A){let i=hl.subVectors(A,t).cross(Ku.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let A=e.delta(hl),i=this.normal.dot(A);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(A,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),A=this.distanceToPoint(e.end);return t<0&&A>0||A<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let A=t||_u.getNormalMatrix(e),i=this.coplanarPoint(hl).applyMatrix4(e),s=this.normal.applyMatrix3(A).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ri=new cn,$u=new Le(.5,.5),qr=new J,rs=class{constructor(e=new an,t=new an,A=new an,i=new an,s=new an,r=new an){this.planes=[e,t,A,i,s,r]}set(e,t,A,i,s,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(A),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(e){let t=this.planes;for(let A=0;A<6;A++)t[A].copy(e.planes[A]);return this}setFromProjectionMatrix(e,t=An,A=!1){let i=this.planes,s=e.elements,r=s[0],o=s[1],l=s[2],a=s[3],c=s[4],f=s[5],h=s[6],d=s[7],g=s[8],w=s[9],p=s[10],u=s[11],y=s[12],E=s[13],M=s[14],F=s[15];if(i[0].setComponents(a-r,d-c,u-g,F-y).normalize(),i[1].setComponents(a+r,d+c,u+g,F+y).normalize(),i[2].setComponents(a+o,d+f,u+w,F+E).normalize(),i[3].setComponents(a-o,d-f,u-w,F-E).normalize(),A)i[4].setComponents(l,h,p,M).normalize(),i[5].setComponents(a-l,d-h,u-p,F-M).normalize();else if(i[4].setComponents(a-l,d-h,u-p,F-M).normalize(),t===An)i[5].setComponents(a+l,d+h,u+p,F+M).normalize();else if(t===ks)i[5].setComponents(l,h,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ri.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ri.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ri)}intersectsSprite(e){ri.center.set(0,0,0);let t=$u.distanceTo(e.center);return ri.radius=.7071067811865476+t,ri.applyMatrix4(e.matrixWorld),this.intersectsSphere(ri)}intersectsSphere(e){let t=this.planes,A=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(A)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let A=0;A<6;A++){let i=t[A];if(qr.x=i.normal.x>0?e.max.x:e.min.x,qr.y=i.normal.y>0?e.max.y:e.min.y,qr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(qr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let A=0;A<6;A++)if(t[A].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Sn=class extends bA{constructor(e,t,A,i,s,r,o,l,a){super(e,t,A,i,s,r,o,l,a),this.isCanvasTexture=!0,this.needsUpdate=!0}},hi=class extends bA{constructor(e,t,A=jn,i,s,r,o=HA,l=HA,a,c=es,f=1){if(c!==es&&c!==ds)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,i,s,r,o,l,c,A,a),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ns(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Gs=class extends bA{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var ui=class n extends Jt{constructor(e=1,t=1,A=1,i=32,s=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:A,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l};let a=this;i=Math.floor(i),s=Math.floor(s);let c=[],f=[],h=[],d=[],g=0,w=[],p=A/2,u=0;y(),r===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(c),this.setAttribute("position",new xt(f,3)),this.setAttribute("normal",new xt(h,3)),this.setAttribute("uv",new xt(d,2));function y(){let M=new J,F=new J,D=0,Y=(t-e)/A;for(let W=0;W<=s;W++){let x=[],Q=W/s,k=Q*(t-e)+e;for(let ee=0;ee<=i;ee++){let ae=ee/i,fe=ae*l+o,ue=Math.sin(fe),le=Math.cos(fe);F.x=k*ue,F.y=-Q*A+p,F.z=k*le,f.push(F.x,F.y,F.z),M.set(ue,Y,le).normalize(),h.push(M.x,M.y,M.z),d.push(ae,1-Q),x.push(g++)}w.push(x)}for(let W=0;W<i;W++)for(let x=0;x<s;x++){let Q=w[x][W],k=w[x+1][W],ee=w[x+1][W+1],ae=w[x][W+1];(e>0||x!==0)&&(c.push(Q,k,ae),D+=3),(t>0||x!==s-1)&&(c.push(k,ee,ae),D+=3)}a.addGroup(u,D,0),u+=D}function E(M){let F=g,D=new Le,Y=new J,W=0,x=M===!0?e:t,Q=M===!0?1:-1;for(let ee=1;ee<=i;ee++)f.push(0,p*Q,0),h.push(0,Q,0),d.push(.5,.5),g++;let k=g;for(let ee=0;ee<=i;ee++){let fe=ee/i*l+o,ue=Math.cos(fe),le=Math.sin(fe);Y.x=x*le,Y.y=p*Q,Y.z=x*ue,f.push(Y.x,Y.y,Y.z),h.push(0,Q,0),D.x=ue*.5+.5,D.y=le*.5*Q+.5,d.push(D.x,D.y),g++}for(let ee=0;ee<i;ee++){let ae=F+ee,fe=k+ee;M===!0?c.push(fe,fe+1,ae):c.push(fe+1,fe,ae),W+=3}a.addGroup(u,W,M===!0?1:2),u+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var fo=class n extends Jt{constructor(e=[],t=[],A=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:A,detail:i};let s=[],r=[];o(i),a(A),c(),this.setAttribute("position",new xt(s,3)),this.setAttribute("normal",new xt(s.slice(),3)),this.setAttribute("uv",new xt(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let E=new J,M=new J,F=new J;for(let D=0;D<t.length;D+=3)d(t[D+0],E),d(t[D+1],M),d(t[D+2],F),l(E,M,F,y)}function l(y,E,M,F){let D=F+1,Y=[];for(let W=0;W<=D;W++){Y[W]=[];let x=y.clone().lerp(M,W/D),Q=E.clone().lerp(M,W/D),k=D-W;for(let ee=0;ee<=k;ee++)ee===0&&W===D?Y[W][ee]=x:Y[W][ee]=x.clone().lerp(Q,ee/k)}for(let W=0;W<D;W++)for(let x=0;x<2*(D-W)-1;x++){let Q=Math.floor(x/2);x%2===0?(h(Y[W][Q+1]),h(Y[W+1][Q]),h(Y[W][Q])):(h(Y[W][Q+1]),h(Y[W+1][Q+1]),h(Y[W+1][Q]))}}function a(y){let E=new J;for(let M=0;M<s.length;M+=3)E.x=s[M+0],E.y=s[M+1],E.z=s[M+2],E.normalize().multiplyScalar(y),s[M+0]=E.x,s[M+1]=E.y,s[M+2]=E.z}function c(){let y=new J;for(let E=0;E<s.length;E+=3){y.x=s[E+0],y.y=s[E+1],y.z=s[E+2];let M=p(y)/2/Math.PI+.5,F=u(y)/Math.PI+.5;r.push(M,1-F)}g(),f()}function f(){for(let y=0;y<r.length;y+=6){let E=r[y+0],M=r[y+2],F=r[y+4],D=Math.max(E,M,F),Y=Math.min(E,M,F);D>.9&&Y<.1&&(E<.2&&(r[y+0]+=1),M<.2&&(r[y+2]+=1),F<.2&&(r[y+4]+=1))}}function h(y){s.push(y.x,y.y,y.z)}function d(y,E){let M=y*3;E.x=e[M+0],E.y=e[M+1],E.z=e[M+2]}function g(){let y=new J,E=new J,M=new J,F=new J,D=new Le,Y=new Le,W=new Le;for(let x=0,Q=0;x<s.length;x+=9,Q+=6){y.set(s[x+0],s[x+1],s[x+2]),E.set(s[x+3],s[x+4],s[x+5]),M.set(s[x+6],s[x+7],s[x+8]),D.set(r[Q+0],r[Q+1]),Y.set(r[Q+2],r[Q+3]),W.set(r[Q+4],r[Q+5]),F.copy(y).add(E).add(M).divideScalar(3);let k=p(F);w(D,Q+0,y,k),w(Y,Q+2,E,k),w(W,Q+4,M,k)}}function w(y,E,M,F){F<0&&y.x===1&&(r[E]=y.x-1),M.x===0&&M.z===0&&(r[E]=F/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function u(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},os=class n extends fo{constructor(e=1,t=0){let A=(1+Math.sqrt(5))/2,i=1/A,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-A,0,-i,A,0,i,-A,0,i,A,-i,-A,0,-i,A,0,i,-A,0,i,A,0,-A,0,-i,A,0,-i,-A,0,i,A,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var LA=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let A=this.getUtoTmapping(e);return this.getPoint(A,t)}getPoints(e=5){let t=[];for(let A=0;A<=e;A++)t.push(this.getPoint(A/e));return t}getSpacedPoints(e=5){let t=[];for(let A=0;A<=e;A++)t.push(this.getPointAt(A/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],A,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)A=this.getPoint(r/e),s+=A.distanceTo(i),t.push(s),i=A;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let A=this.getLengths(),i=0,s=A.length,r;t?r=t:r=e*A[s-1];let o=0,l=s-1,a;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),a=A[i]-r,a<0)o=i+1;else if(a>0)l=i-1;else{l=i;break}if(i=l,A[i]===r)return i/(s-1);let c=A[i],h=A[i+1]-c,d=(r-c)/h;return(i+d)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let r=this.getPoint(i),o=this.getPoint(s),l=t||(r.isVector2?new Le:new J);return l.copy(o).sub(r).normalize(),l}getTangentAt(e,t){let A=this.getUtoTmapping(e);return this.getTangent(A,t)}computeFrenetFrames(e,t=!1){let A=new J,i=[],s=[],r=[],o=new J,l=new Vt;for(let d=0;d<=e;d++){let g=d/e;i[d]=this.getTangentAt(g,new J)}s[0]=new J,r[0]=new J;let a=Number.MAX_VALUE,c=Math.abs(i[0].x),f=Math.abs(i[0].y),h=Math.abs(i[0].z);c<=a&&(a=c,A.set(1,0,0)),f<=a&&(a=f,A.set(0,1,0)),h<=a&&A.set(0,0,1),o.crossVectors(i[0],A).normalize(),s[0].crossVectors(i[0],o),r[0].crossVectors(i[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),r[d]=r[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(vt(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,g))}r[d].crossVectors(i[d],s[d])}if(t===!0){let d=Math.acos(vt(s[0].dot(s[e]),-1,1));d/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(d=-d);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(i[g],d*g)),r[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},as=class extends LA{constructor(e=0,t=0,A=1,i=1,s=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=A,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Le){let A=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(r?s=0:s=i),this.aClockwise===!0&&!r&&(s===i?s=-i:s=s-i);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),a=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=a-this.aY;l=h*c-d*f+this.aX,a=h*f+d*c+this.aY}return A.set(l,a)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ho=class extends as{constructor(e,t,A,i,s,r){super(e,t,A,A,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}};function ql(){let n=0,e=0,t=0,A=0;function i(s,r,o,l){n=s,e=o,t=-3*s+3*r-2*o-l,A=2*s-2*r+o+l}return{initCatmullRom:function(s,r,o,l,a){i(r,o,a*(o-s),a*(l-r))},initNonuniformCatmullRom:function(s,r,o,l,a,c,f){let h=(r-s)/a-(o-s)/(a+c)+(o-r)/c,d=(o-r)/c-(l-r)/(c+f)+(l-o)/f;h*=c,d*=c,i(r,o,h,d)},calc:function(s){let r=s*s,o=r*s;return n+e*s+t*r+A*o}}}var Gr=new J,ul=new ql,dl=new ql,pl=new ql,qA=class extends LA{constructor(e=[],t=!1,A="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=A,this.tension=i}getPoint(e,t=new J){let A=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let a,c;this.closed||o>0?a=i[(o-1)%s]:(Gr.subVectors(i[0],i[1]).add(i[0]),a=Gr);let f=i[o%s],h=i[(o+1)%s];if(this.closed||o+2<s?c=i[(o+2)%s]:(Gr.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=Gr),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(a.distanceToSquared(f),d),w=Math.pow(f.distanceToSquared(h),d),p=Math.pow(h.distanceToSquared(c),d);w<1e-4&&(w=1),g<1e-4&&(g=w),p<1e-4&&(p=w),ul.initNonuniformCatmullRom(a.x,f.x,h.x,c.x,g,w,p),dl.initNonuniformCatmullRom(a.y,f.y,h.y,c.y,g,w,p),pl.initNonuniformCatmullRom(a.z,f.z,h.z,c.z,g,w,p)}else this.curveType==="catmullrom"&&(ul.initCatmullRom(a.x,f.x,h.x,c.x,this.tension),dl.initCatmullRom(a.y,f.y,h.y,c.y,this.tension),pl.initCatmullRom(a.z,f.z,h.z,c.z,this.tension));return A.set(ul.calc(l),dl.calc(l),pl.calc(l)),A}copy(e){super.copy(e),this.points=[];for(let t=0,A=e.points.length;t<A;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,A=this.points.length;t<A;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,A=e.points.length;t<A;t++){let i=e.points[t];this.points.push(new J().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function tf(n,e,t,A,i){let s=(A-e)*.5,r=(i-t)*.5,o=n*n,l=n*o;return(2*t-2*A+s+r)*l+(-3*t+3*A-2*s-r)*o+s*n+t}function ed(n,e){let t=1-n;return t*t*e}function td(n,e){return 2*(1-n)*n*e}function Ad(n,e){return n*n*e}function Fs(n,e,t,A){return ed(n,e)+td(n,t)+Ad(n,A)}function nd(n,e){let t=1-n;return t*t*t*e}function id(n,e){let t=1-n;return 3*t*t*n*e}function sd(n,e){return 3*(1-n)*n*n*e}function rd(n,e){return n*n*n*e}function Ls(n,e,t,A,i){return nd(n,e)+id(n,t)+sd(n,A)+rd(n,i)}var Zs=class extends LA{constructor(e=new Le,t=new Le,A=new Le,i=new Le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=A,this.v3=i}getPoint(e,t=new Le){let A=t,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return A.set(Ls(e,i.x,s.x,r.x,o.x),Ls(e,i.y,s.y,r.y,o.y)),A}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},uo=class extends LA{constructor(e=new J,t=new J,A=new J,i=new J){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=A,this.v3=i}getPoint(e,t=new J){let A=t,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return A.set(Ls(e,i.x,s.x,r.x,o.x),Ls(e,i.y,s.y,r.y,o.y),Ls(e,i.z,s.z,r.z,o.z)),A}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},js=class extends LA{constructor(e=new Le,t=new Le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Le){let A=t;return e===1?A.copy(this.v2):(A.copy(this.v2).sub(this.v1),A.multiplyScalar(e).add(this.v1)),A}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},po=class extends LA{constructor(e=new J,t=new J){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new J){let A=t;return e===1?A.copy(this.v2):(A.copy(this.v2).sub(this.v1),A.multiplyScalar(e).add(this.v1)),A}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new J){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ks=class extends LA{constructor(e=new Le,t=new Le,A=new Le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=A}getPoint(e,t=new Le){let A=t,i=this.v0,s=this.v1,r=this.v2;return A.set(Fs(e,i.x,s.x,r.x),Fs(e,i.y,s.y,r.y)),A}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_s=class extends LA{constructor(e=new J,t=new J,A=new J){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=A}getPoint(e,t=new J){let A=t,i=this.v0,s=this.v1,r=this.v2;return A.set(Fs(e,i.x,s.x,r.x),Fs(e,i.y,s.y,r.y),Fs(e,i.z,s.z,r.z)),A}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$s=class extends LA{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Le){let A=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),o=s-r,l=i[r===0?r:r-1],a=i[r],c=i[r>i.length-2?i.length-1:r+1],f=i[r>i.length-3?i.length-1:r+2];return A.set(tf(o,l.x,a.x,c.x,f.x),tf(o,l.y,a.y,c.y,f.y)),A}copy(e){super.copy(e),this.points=[];for(let t=0,A=e.points.length;t<A;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,A=this.points.length;t<A;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,A=e.points.length;t<A;t++){let i=e.points[t];this.points.push(new Le().fromArray(i))}return this}},go=Object.freeze({__proto__:null,ArcCurve:ho,CatmullRomCurve3:qA,CubicBezierCurve:Zs,CubicBezierCurve3:uo,EllipseCurve:as,LineCurve:js,LineCurve3:po,QuadraticBezierCurve:Ks,QuadraticBezierCurve3:_s,SplineCurve:$s}),mo=class extends LA{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let A=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new go[A](t,e))}return this}getPoint(e,t){let A=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=A){let r=i[s]-A,o=this.curves[s],l=o.getLength(),a=l===0?0:1-r/l;return o.getPointAt(a,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let A=0,i=this.curves.length;A<i;A++)t+=this.curves[A].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let A=0;A<=e;A++)t.push(this.getPoint(A/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],A;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],o=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,l=r.getPoints(o);for(let a=0;a<l.length;a++){let c=l[a];A&&A.equals(c)||(t.push(c),A=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,A=e.curves.length;t<A;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,A=this.curves.length;t<A;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,A=e.curves.length;t<A;t++){let i=e.curves[t];this.curves.push(new go[i.type]().fromJSON(i))}return this}},er=class extends mo{constructor(e){super(),this.type="Path",this.currentPoint=new Le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,A=e.length;t<A;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let A=new js(this.currentPoint.clone(),new Le(e,t));return this.curves.push(A),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,A,i){let s=new Ks(this.currentPoint.clone(),new Le(e,t),new Le(A,i));return this.curves.push(s),this.currentPoint.set(A,i),this}bezierCurveTo(e,t,A,i,s,r){let o=new Zs(this.currentPoint.clone(),new Le(e,t),new Le(A,i),new Le(s,r));return this.curves.push(o),this.currentPoint.set(s,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),A=new $s(t);return this.curves.push(A),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,A,i,s,r){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,A,i,s,r),this}absarc(e,t,A,i,s,r){return this.absellipse(e,t,A,A,i,s,r),this}ellipse(e,t,A,i,s,r,o,l){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+a,t+c,A,i,s,r,o,l),this}absellipse(e,t,A,i,s,r,o,l){let a=new as(e,t,A,i,s,r,o,l);if(this.curves.length>0){let f=a.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(a);let c=a.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},jt=class extends er{constructor(e){super(e),this.uuid=ln(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let A=0,i=this.holes.length;A<i;A++)t[A]=this.holes[A].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,A=e.holes.length;t<A;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,A=this.holes.length;t<A;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,A=e.holes.length;t<A;t++){let i=e.holes[t];this.holes.push(new er().fromJSON(i))}return this}};function od(n,e,t=2){let A=e&&e.length,i=A?e[0]*t:n.length,s=Ah(n,0,i,t,!0),r=[];if(!s||s.next===s.prev)return r;let o,l,a;if(A&&(s=hd(n,e,s,t)),n.length>80*t){o=1/0,l=1/0;let c=-1/0,f=-1/0;for(let h=t;h<i;h+=t){let d=n[h],g=n[h+1];d<o&&(o=d),g<l&&(l=g),d>c&&(c=d),g>f&&(f=g)}a=Math.max(c-o,f-l),a=a!==0?32767/a:0}return tr(s,r,t,o,l,a,0),r}function Ah(n,e,t,A,i){let s;if(i===yd(n,e,t,A)>0)for(let r=e;r<t;r+=A)s=Af(r/A|0,n[r],n[r+1],s);else for(let r=t-A;r>=e;r-=A)s=Af(r/A|0,n[r],n[r+1],s);return s&&ls(s,s.next)&&(nr(s),s=s.next),s}function di(n,e){if(!n)return n;e||(e=n);let t=n,A;do if(A=!1,!t.steiner&&(ls(t,t.next)||Zt(t.prev,t,t.next)===0)){if(nr(t),t=e=t.prev,t===t.next)break;A=!0}else t=t.next;while(A||t!==e);return e}function tr(n,e,t,A,i,s,r){if(!n)return;!r&&s&&md(n,A,i,s);let o=n;for(;n.prev!==n.next;){let l=n.prev,a=n.next;if(s?ld(n,A,i,s):ad(n)){e.push(l.i,n.i,a.i),nr(n),n=a.next,o=a.next;continue}if(n=a,n===o){r?r===1?(n=cd(di(n),e),tr(n,e,t,A,i,s,2)):r===2&&fd(n,e,t,A,i,s):tr(di(n),e,t,A,i,s,1);break}}}function ad(n){let e=n.prev,t=n,A=n.next;if(Zt(e,t,A)>=0)return!1;let i=e.x,s=t.x,r=A.x,o=e.y,l=t.y,a=A.y,c=Math.min(i,s,r),f=Math.min(o,l,a),h=Math.max(i,s,r),d=Math.max(o,l,a),g=A.next;for(;g!==e;){if(g.x>=c&&g.x<=h&&g.y>=f&&g.y<=d&&Rs(i,o,s,l,r,a,g.x,g.y)&&Zt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ld(n,e,t,A){let i=n.prev,s=n,r=n.next;if(Zt(i,s,r)>=0)return!1;let o=i.x,l=s.x,a=r.x,c=i.y,f=s.y,h=r.y,d=Math.min(o,l,a),g=Math.min(c,f,h),w=Math.max(o,l,a),p=Math.max(c,f,h),u=El(d,g,e,t,A),y=El(w,p,e,t,A),E=n.prevZ,M=n.nextZ;for(;E&&E.z>=u&&M&&M.z<=y;){if(E.x>=d&&E.x<=w&&E.y>=g&&E.y<=p&&E!==i&&E!==r&&Rs(o,c,l,f,a,h,E.x,E.y)&&Zt(E.prev,E,E.next)>=0||(E=E.prevZ,M.x>=d&&M.x<=w&&M.y>=g&&M.y<=p&&M!==i&&M!==r&&Rs(o,c,l,f,a,h,M.x,M.y)&&Zt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;E&&E.z>=u;){if(E.x>=d&&E.x<=w&&E.y>=g&&E.y<=p&&E!==i&&E!==r&&Rs(o,c,l,f,a,h,E.x,E.y)&&Zt(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;M&&M.z<=y;){if(M.x>=d&&M.x<=w&&M.y>=g&&M.y<=p&&M!==i&&M!==r&&Rs(o,c,l,f,a,h,M.x,M.y)&&Zt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function cd(n,e){let t=n;do{let A=t.prev,i=t.next.next;!ls(A,i)&&ih(A,t,t.next,i)&&Ar(A,i)&&Ar(i,A)&&(e.push(A.i,t.i,i.i),nr(t),nr(t.next),t=n=i),t=t.next}while(t!==n);return di(t)}function fd(n,e,t,A,i,s){let r=n;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&vd(r,o)){let l=sh(r,o);r=di(r,r.next),l=di(l,l.next),tr(r,e,t,A,i,s,0),tr(l,e,t,A,i,s,0);return}o=o.next}r=r.next}while(r!==n)}function hd(n,e,t,A){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s]*A,l=s<r-1?e[s+1]*A:n.length,a=Ah(n,o,l,A,!1);a===a.next&&(a.steiner=!0),i.push(Md(a))}i.sort(ud);for(let s=0;s<i.length;s++)t=dd(i[s],t);return t}function ud(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let A=(n.next.y-n.y)/(n.next.x-n.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=A-i}return t}function dd(n,e){let t=pd(n,e);if(!t)return e;let A=sh(t,n);return di(A,A.next),di(t,t.next)}function pd(n,e){let t=e,A=n.x,i=n.y,s=-1/0,r;if(ls(n,t))return t;do{if(ls(n,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let f=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=A&&f>s&&(s=f,r=t.x<t.next.x?t:t.next,f===A))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,l=r.x,a=r.y,c=1/0;t=r;do{if(A>=t.x&&t.x>=l&&A!==t.x&&nh(i<a?A:s,i,l,a,i<a?s:A,i,t.x,t.y)){let f=Math.abs(i-t.y)/(A-t.x);Ar(t,n)&&(f<c||f===c&&(t.x>r.x||t.x===r.x&&gd(r,t)))&&(r=t,c=f)}t=t.next}while(t!==o);return r}function gd(n,e){return Zt(n.prev,n,e.prev)<0&&Zt(e.next,n,n.next)<0}function md(n,e,t,A){let i=n;do i.z===0&&(i.z=El(i.x,i.y,e,t,A)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==n);i.prevZ.nextZ=null,i.prevZ=null,wd(i)}function wd(n){let e,t=1;do{let A=n,i;n=null;let s=null;for(e=0;A;){e++;let r=A,o=0;for(let a=0;a<t&&(o++,r=r.nextZ,!!r);a++);let l=t;for(;o>0||l>0&&r;)o!==0&&(l===0||!r||A.z<=r.z)?(i=A,A=A.nextZ,o--):(i=r,r=r.nextZ,l--),s?s.nextZ=i:n=i,i.prevZ=s,s=i;A=r}s.nextZ=null,t*=2}while(e>1);return n}function El(n,e,t,A,i){return n=(n-t)*i|0,e=(e-A)*i|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Md(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function nh(n,e,t,A,i,s,r,o){return(i-r)*(e-o)>=(n-r)*(s-o)&&(n-r)*(A-o)>=(t-r)*(e-o)&&(t-r)*(s-o)>=(i-r)*(A-o)}function Rs(n,e,t,A,i,s,r,o){return!(n===r&&e===o)&&nh(n,e,t,A,i,s,r,o)}function vd(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Id(n,e)&&(Ar(n,e)&&Ar(e,n)&&Ed(n,e)&&(Zt(n.prev,n,e.prev)||Zt(n,e.prev,e))||ls(n,e)&&Zt(n.prev,n,n.next)>0&&Zt(e.prev,e,e.next)>0)}function Zt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function ls(n,e){return n.x===e.x&&n.y===e.y}function ih(n,e,t,A){let i=jr(Zt(n,e,t)),s=jr(Zt(n,e,A)),r=jr(Zt(t,A,n)),o=jr(Zt(t,A,e));return!!(i!==s&&r!==o||i===0&&Zr(n,t,e)||s===0&&Zr(n,A,e)||r===0&&Zr(t,n,A)||o===0&&Zr(t,e,A))}function Zr(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function jr(n){return n>0?1:n<0?-1:0}function Id(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&ih(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ar(n,e){return Zt(n.prev,n,n.next)<0?Zt(n,e,n.next)>=0&&Zt(n,n.prev,e)>=0:Zt(n,e,n.prev)<0||Zt(n,n.next,e)<0}function Ed(n,e){let t=n,A=!1,i=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(A=!A),t=t.next;while(t!==n);return A}function sh(n,e){let t=yl(n.i,n.x,n.y),A=yl(e.i,e.x,e.y),i=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=i,i.prev=t,A.next=t,t.prev=A,s.next=A,A.prev=s,A}function Af(n,e,t,A){let i=yl(n,e,t);return A?(i.next=A.next,i.prev=A,A.next.prev=i,A.next=i):(i.prev=i,i.next=i),i}function nr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function yl(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function yd(n,e,t,A){let i=0;for(let s=e,r=t-A;s<t;s+=A)i+=(n[r]-n[s])*(n[s+1]+n[r+1]),r=s;return i}var Ql=class{static triangulate(e,t,A=2){return od(e,t,A)}},ai=class n{static area(e){let t=e.length,A=0;for(let i=t-1,s=0;s<t;i=s++)A+=e[i].x*e[s].y-e[s].x*e[i].y;return A*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let A=[],i=[],s=[];nf(e),sf(A,e);let r=e.length;t.forEach(nf);for(let l=0;l<t.length;l++)i.push(r),r+=t[l].length,sf(A,t[l]);let o=Ql.triangulate(A,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function nf(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function sf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var AA=class n extends Jt{constructor(e=new jt([new Le(.5,.5),new Le(-.5,.5),new Le(-.5,-.5),new Le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let A=this,i=[],s=[];for(let o=0,l=e.length;o<l;o++){let a=e[o];r(a)}this.setAttribute("position",new xt(i,3)),this.setAttribute("uv",new xt(s,2)),this.computeVertexNormals();function r(o){let l=[],a=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,w=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,u=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Qd,E,M=!1,F,D,Y,W;u&&(E=u.getSpacedPoints(c),M=!0,h=!1,F=u.computeFrenetFrames(c,!1),D=new J,Y=new J,W=new J),h||(p=0,d=0,g=0,w=0);let x=o.extractPoints(a),Q=x.shape,k=x.holes;if(!ai.isClockWise(Q)){Q=Q.reverse();for(let ce=0,xe=k.length;ce<xe;ce++){let Ie=k[ce];ai.isClockWise(Ie)&&(k[ce]=Ie.reverse())}}function ae(ce){let Ie=10000000000000001e-36,ye=ce[0];for(let Ne=1;Ne<=ce.length;Ne++){let Se=Ne%ce.length,Ve=ce[Se],mt=Ve.x-ye.x,nt=Ve.y-ye.y,B=mt*mt+nt*nt,I=Math.max(Math.abs(Ve.x),Math.abs(Ve.y),Math.abs(ye.x),Math.abs(ye.y)),ie=Ie*I*I;if(B<=ie){ce.splice(Se,1),Ne--;continue}ye=Ve}}ae(Q),k.forEach(ae);let fe=k.length,ue=Q;for(let ce=0;ce<fe;ce++){let xe=k[ce];Q=Q.concat(xe)}function le(ce,xe,Ie){return xe||console.error("THREE.ExtrudeGeometry: vec does not exist"),ce.clone().addScaledVector(xe,Ie)}let Te=Q.length;function pe(ce,xe,Ie){let ye,Ne,Se,Ve=ce.x-xe.x,mt=ce.y-xe.y,nt=Ie.x-ce.x,B=Ie.y-ce.y,I=Ve*Ve+mt*mt,ie=Ve*B-mt*nt;if(Math.abs(ie)>Number.EPSILON){let he=Math.sqrt(I),Be=Math.sqrt(nt*nt+B*B),ge=xe.x-mt/he,tt=xe.y+Ve/he,ze=Ie.x-B/Be,b=Ie.y+nt/Be,G=((ze-ge)*B-(b-tt)*nt)/(Ve*B-mt*nt);ye=ge+Ve*G-ce.x,Ne=tt+mt*G-ce.y;let U=ye*ye+Ne*Ne;if(U<=2)return new Le(ye,Ne);Se=Math.sqrt(U/2)}else{let he=!1;Ve>Number.EPSILON?nt>Number.EPSILON&&(he=!0):Ve<-Number.EPSILON?nt<-Number.EPSILON&&(he=!0):Math.sign(mt)===Math.sign(B)&&(he=!0),he?(ye=-mt,Ne=Ve,Se=Math.sqrt(I)):(ye=Ve,Ne=mt,Se=Math.sqrt(I/2))}return new Le(ye/Se,Ne/Se)}let Oe=[];for(let ce=0,xe=ue.length,Ie=xe-1,ye=ce+1;ce<xe;ce++,Ie++,ye++)Ie===xe&&(Ie=0),ye===xe&&(ye=0),Oe[ce]=pe(ue[ce],ue[Ie],ue[ye]);let qe=[],$e,ut=Oe.concat();for(let ce=0,xe=fe;ce<xe;ce++){let Ie=k[ce];$e=[];for(let ye=0,Ne=Ie.length,Se=Ne-1,Ve=ye+1;ye<Ne;ye++,Se++,Ve++)Se===Ne&&(Se=0),Ve===Ne&&(Ve=0),$e[ye]=pe(Ie[ye],Ie[Se],Ie[Ve]);qe.push($e),ut=ut.concat($e)}let wt;if(p===0)wt=ai.triangulateShape(ue,k);else{let ce=[],xe=[];for(let Ie=0;Ie<p;Ie++){let ye=Ie/p,Ne=d*Math.cos(ye*Math.PI/2),Se=g*Math.sin(ye*Math.PI/2)+w;for(let Ve=0,mt=ue.length;Ve<mt;Ve++){let nt=le(ue[Ve],Oe[Ve],Se);et(nt.x,nt.y,-Ne),ye===0&&ce.push(nt)}for(let Ve=0,mt=fe;Ve<mt;Ve++){let nt=k[Ve];$e=qe[Ve];let B=[];for(let I=0,ie=nt.length;I<ie;I++){let he=le(nt[I],$e[I],Se);et(he.x,he.y,-Ne),ye===0&&B.push(he)}ye===0&&xe.push(B)}}wt=ai.triangulateShape(ce,xe)}let Mt=wt.length,de=g+w;for(let ce=0;ce<Te;ce++){let xe=h?le(Q[ce],ut[ce],de):Q[ce];M?(Y.copy(F.normals[0]).multiplyScalar(xe.x),D.copy(F.binormals[0]).multiplyScalar(xe.y),W.copy(E[0]).add(Y).add(D),et(W.x,W.y,W.z)):et(xe.x,xe.y,0)}for(let ce=1;ce<=c;ce++)for(let xe=0;xe<Te;xe++){let Ie=h?le(Q[xe],ut[xe],de):Q[xe];M?(Y.copy(F.normals[ce]).multiplyScalar(Ie.x),D.copy(F.binormals[ce]).multiplyScalar(Ie.y),W.copy(E[ce]).add(Y).add(D),et(W.x,W.y,W.z)):et(Ie.x,Ie.y,f/c*ce)}for(let ce=p-1;ce>=0;ce--){let xe=ce/p,Ie=d*Math.cos(xe*Math.PI/2),ye=g*Math.sin(xe*Math.PI/2)+w;for(let Ne=0,Se=ue.length;Ne<Se;Ne++){let Ve=le(ue[Ne],Oe[Ne],ye);et(Ve.x,Ve.y,f+Ie)}for(let Ne=0,Se=k.length;Ne<Se;Ne++){let Ve=k[Ne];$e=qe[Ne];for(let mt=0,nt=Ve.length;mt<nt;mt++){let B=le(Ve[mt],$e[mt],ye);M?et(B.x,B.y+E[c-1].y,E[c-1].x+Ie):et(B.x,B.y,f+Ie)}}}ne(),re();function ne(){let ce=i.length/3;if(h){let xe=0,Ie=Te*xe;for(let ye=0;ye<Mt;ye++){let Ne=wt[ye];Re(Ne[2]+Ie,Ne[1]+Ie,Ne[0]+Ie)}xe=c+p*2,Ie=Te*xe;for(let ye=0;ye<Mt;ye++){let Ne=wt[ye];Re(Ne[0]+Ie,Ne[1]+Ie,Ne[2]+Ie)}}else{for(let xe=0;xe<Mt;xe++){let Ie=wt[xe];Re(Ie[2],Ie[1],Ie[0])}for(let xe=0;xe<Mt;xe++){let Ie=wt[xe];Re(Ie[0]+Te*c,Ie[1]+Te*c,Ie[2]+Te*c)}}A.addGroup(ce,i.length/3-ce,0)}function re(){let ce=i.length/3,xe=0;We(ue,xe),xe+=ue.length;for(let Ie=0,ye=k.length;Ie<ye;Ie++){let Ne=k[Ie];We(Ne,xe),xe+=Ne.length}A.addGroup(ce,i.length/3-ce,1)}function We(ce,xe){let Ie=ce.length;for(;--Ie>=0;){let ye=Ie,Ne=Ie-1;Ne<0&&(Ne=ce.length-1);for(let Se=0,Ve=c+p*2;Se<Ve;Se++){let mt=Te*Se,nt=Te*(Se+1),B=xe+ye+mt,I=xe+Ne+mt,ie=xe+Ne+nt,he=xe+ye+nt;ct(B,I,ie,he)}}}function et(ce,xe,Ie){l.push(ce),l.push(xe),l.push(Ie)}function Re(ce,xe,Ie){St(ce),St(xe),St(Ie);let ye=i.length/3,Ne=y.generateTopUV(A,i,ye-3,ye-2,ye-1);X(Ne[0]),X(Ne[1]),X(Ne[2])}function ct(ce,xe,Ie,ye){St(ce),St(xe),St(ye),St(xe),St(Ie),St(ye);let Ne=i.length/3,Se=y.generateSideWallUV(A,i,Ne-6,Ne-3,Ne-2,Ne-1);X(Se[0]),X(Se[1]),X(Se[3]),X(Se[1]),X(Se[2]),X(Se[3])}function St(ce){i.push(l[ce*3+0]),i.push(l[ce*3+1]),i.push(l[ce*3+2])}function X(ce){s.push(ce.x),s.push(ce.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,A=this.parameters.options;return bd(t,A,e)}static fromJSON(e,t){let A=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];A.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new go[i.type]().fromJSON(i)),new n(A,e.options)}},Qd={generateTopUV:function(n,e,t,A,i){let s=e[t*3],r=e[t*3+1],o=e[A*3],l=e[A*3+1],a=e[i*3],c=e[i*3+1];return[new Le(s,r),new Le(o,l),new Le(a,c)]},generateSideWallUV:function(n,e,t,A,i,s){let r=e[t*3],o=e[t*3+1],l=e[t*3+2],a=e[A*3],c=e[A*3+1],f=e[A*3+2],h=e[i*3],d=e[i*3+1],g=e[i*3+2],w=e[s*3],p=e[s*3+1],u=e[s*3+2];return Math.abs(o-c)<Math.abs(r-a)?[new Le(r,1-l),new Le(a,1-f),new Le(h,1-g),new Le(w,1-u)]:[new Le(o,1-l),new Le(c,1-f),new Le(d,1-g),new Le(p,1-u)]}};function bd(n,e,t){if(t.shapes=[],Array.isArray(n))for(let A=0,i=n.length;A<i;A++){let s=n[A];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var cs=class n extends Jt{constructor(e=[new Le(0,-.5),new Le(.5,0),new Le(0,.5)],t=12,A=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:A,phiLength:i},t=Math.floor(t),i=vt(i,0,Math.PI*2);let s=[],r=[],o=[],l=[],a=[],c=1/t,f=new J,h=new Le,d=new J,g=new J,w=new J,p=0,u=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:p=e[y+1].x-e[y].x,u=e[y+1].y-e[y].y,d.x=u*1,d.y=-p,d.z=u*0,w.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(w.x,w.y,w.z);break;default:p=e[y+1].x-e[y].x,u=e[y+1].y-e[y].y,d.x=u*1,d.y=-p,d.z=u*0,g.copy(d),d.x+=w.x,d.y+=w.y,d.z+=w.z,d.normalize(),l.push(d.x,d.y,d.z),w.copy(g)}for(let y=0;y<=t;y++){let E=A+y*c*i,M=Math.sin(E),F=Math.cos(E);for(let D=0;D<=e.length-1;D++){f.x=e[D].x*M,f.y=e[D].y,f.z=e[D].x*F,r.push(f.x,f.y,f.z),h.x=y/t,h.y=D/(e.length-1),o.push(h.x,h.y);let Y=l[3*D+0]*M,W=l[3*D+1],x=l[3*D+0]*F;a.push(Y,W,x)}}for(let y=0;y<t;y++)for(let E=0;E<e.length-1;E++){let M=E+y*e.length,F=M,D=M+e.length,Y=M+e.length+1,W=M+1;s.push(F,D,W),s.push(Y,W,D)}this.setIndex(s),this.setAttribute("position",new xt(r,3)),this.setAttribute("uv",new xt(o,2)),this.setAttribute("normal",new xt(a,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var NA=class n extends Jt{constructor(e=1,t=1,A=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:A,heightSegments:i};let s=e/2,r=t/2,o=Math.floor(A),l=Math.floor(i),a=o+1,c=l+1,f=e/o,h=t/l,d=[],g=[],w=[],p=[];for(let u=0;u<c;u++){let y=u*h-r;for(let E=0;E<a;E++){let M=E*f-s;g.push(M,-y,0),w.push(0,0,1),p.push(E/o),p.push(1-u/l)}}for(let u=0;u<l;u++)for(let y=0;y<o;y++){let E=y+a*u,M=y+a*(u+1),F=y+1+a*(u+1),D=y+1+a*u;d.push(E,M,D),d.push(M,F,D)}this.setIndex(d),this.setAttribute("position",new xt(g,3)),this.setAttribute("normal",new xt(w,3)),this.setAttribute("uv",new xt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var ir=class n extends Jt{constructor(e=1,t=32,A=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:A,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),A=Math.max(2,Math.floor(A));let l=Math.min(r+o,Math.PI),a=0,c=[],f=new J,h=new J,d=[],g=[],w=[],p=[];for(let u=0;u<=A;u++){let y=[],E=u/A,M=0;u===0&&r===0?M=.5/t:u===A&&l===Math.PI&&(M=-.5/t);for(let F=0;F<=t;F++){let D=F/t;f.x=-e*Math.cos(i+D*s)*Math.sin(r+E*o),f.y=e*Math.cos(r+E*o),f.z=e*Math.sin(i+D*s)*Math.sin(r+E*o),g.push(f.x,f.y,f.z),h.copy(f).normalize(),w.push(h.x,h.y,h.z),p.push(D+M,1-E),y.push(a++)}c.push(y)}for(let u=0;u<A;u++)for(let y=0;y<t;y++){let E=c[u][y+1],M=c[u][y],F=c[u+1][y],D=c[u+1][y+1];(u!==0||r>0)&&d.push(E,M,D),(u!==A-1||l<Math.PI)&&d.push(M,F,D)}this.setIndex(d),this.setAttribute("position",new xt(g,3)),this.setAttribute("normal",new xt(w,3)),this.setAttribute("uv",new xt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var pi=class n extends Jt{constructor(e=1,t=.4,A=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:A,tubularSegments:i,arc:s},A=Math.floor(A),i=Math.floor(i);let r=[],o=[],l=[],a=[],c=new J,f=new J,h=new J;for(let d=0;d<=A;d++)for(let g=0;g<=i;g++){let w=g/i*s,p=d/A*Math.PI*2;f.x=(e+t*Math.cos(p))*Math.cos(w),f.y=(e+t*Math.cos(p))*Math.sin(w),f.z=t*Math.sin(p),o.push(f.x,f.y,f.z),c.x=e*Math.cos(w),c.y=e*Math.sin(w),h.subVectors(f,c).normalize(),l.push(h.x,h.y,h.z),a.push(g/i),a.push(d/A)}for(let d=1;d<=A;d++)for(let g=1;g<=i;g++){let w=(i+1)*d+g-1,p=(i+1)*(d-1)+g-1,u=(i+1)*(d-1)+g,y=(i+1)*d+g;r.push(w,p,y),r.push(p,u,y)}this.setIndex(r),this.setAttribute("position",new xt(o,3)),this.setAttribute("normal",new xt(l,3)),this.setAttribute("uv",new xt(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var gi=class n extends Jt{constructor(e=new _s(new J(-1,-1,0),new J(-1,1,0),new J(1,1,0)),t=64,A=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:A,radialSegments:i,closed:s};let r=e.computeFrenetFrames(t,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let o=new J,l=new J,a=new Le,c=new J,f=[],h=[],d=[],g=[];w(),this.setIndex(g),this.setAttribute("position",new xt(f,3)),this.setAttribute("normal",new xt(h,3)),this.setAttribute("uv",new xt(d,2));function w(){for(let E=0;E<t;E++)p(E);p(s===!1?t:0),y(),u()}function p(E){c=e.getPointAt(E/t,c);let M=r.normals[E],F=r.binormals[E];for(let D=0;D<=i;D++){let Y=D/i*Math.PI*2,W=Math.sin(Y),x=-Math.cos(Y);l.x=x*M.x+W*F.x,l.y=x*M.y+W*F.y,l.z=x*M.z+W*F.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=c.x+A*l.x,o.y=c.y+A*l.y,o.z=c.z+A*l.z,f.push(o.x,o.y,o.z)}}function u(){for(let E=1;E<=t;E++)for(let M=1;M<=i;M++){let F=(i+1)*(E-1)+(M-1),D=(i+1)*E+(M-1),Y=(i+1)*E+M,W=(i+1)*(E-1)+M;g.push(F,D,W),g.push(D,Y,W)}}function y(){for(let E=0;E<=t;E++)for(let M=0;M<=i;M++)a.x=E/t,a.y=M/i,d.push(a.x,a.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new go[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},sr=class extends Jt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],A=new Set,i=new J,s=new J;if(e.index!==null){let r=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let a=0,c=l.length;a<c;++a){let f=l[a],h=f.start,d=f.count;for(let g=h,w=h+d;g<w;g+=3)for(let p=0;p<3;p++){let u=o.getX(g+p),y=o.getX(g+(p+1)%3);i.fromBufferAttribute(r,u),s.fromBufferAttribute(r,y),rf(i,s,A)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{let r=e.attributes.position;for(let o=0,l=r.count/3;o<l;o++)for(let a=0;a<3;a++){let c=3*o+a,f=3*o+(a+1)%3;i.fromBufferAttribute(r,c),s.fromBufferAttribute(r,f),rf(i,s,A)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new xt(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function rf(n,e,t){let A=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(A)===!0||t.has(i)===!0?!1:(t.add(A),t.add(i),!0)}var mi=class extends Yn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vl,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=No,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wo=class extends Yn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Mo=class extends Yn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Kr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function xd(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var wi=class{constructor(e,t,A,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(A),this.sampleValues=t,this.valueSize=A,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,A=this._cachedIndex,i=t[A],s=t[A-1];A:{e:{let r;t:{n:if(!(e<i)){for(let o=A+2;;){if(i===void 0){if(e<s)break n;return A=t.length,this._cachedIndex=A,this.copySampleValue_(A-1)}if(A===o)break;if(s=i,i=t[++A],e<i)break e}r=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(A=2,s=o);for(let l=A-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(A===l)break;if(i=s,s=t[--A-1],e>=s)break e}r=A,A=0;break t}break A}for(;A<r;){let o=A+r>>>1;e<t[o]?r=o:A=o+1}if(i=t[A],s=t[A-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return A=t.length,this._cachedIndex=A,this.copySampleValue_(A-1)}this._cachedIndex=A,this.intervalChanged_(A,s,i)}return this.interpolate_(A,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,A=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=A[s+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},vo=class extends wi{constructor(e,t,A,i){super(e,t,A,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wl,endingEnd:wl}}intervalChanged_(e,t,A){let i=this.parameterPositions,s=e-2,r=e+1,o=i[s],l=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case Ml:s=e,o=2*t-A;break;case vl:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=A}if(l===void 0)switch(this.getSettings_().endingEnd){case Ml:r=e,l=2*A-t;break;case vl:r=1,l=A+i[1]-i[0];break;default:r=e-1,l=t}let a=(A-t)*.5,c=this.valueSize;this._weightPrev=a/(t-o),this._weightNext=a/(l-A),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,A,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,a=l-o,c=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,g=(A-t)/(i-t),w=g*g,p=w*g,u=-h*p+2*h*w-h*g,y=(1+h)*p+(-1.5-2*h)*w+(-.5+h)*g+1,E=(-1-d)*p+(1.5+d)*w+.5*g,M=d*p-d*w;for(let F=0;F!==o;++F)s[F]=u*r[c+F]+y*r[a+F]+E*r[l+F]+M*r[f+F];return s}},Io=class extends wi{constructor(e,t,A,i){super(e,t,A,i)}interpolate_(e,t,A,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,a=l-o,c=(A-t)/(i-t),f=1-c;for(let h=0;h!==o;++h)s[h]=r[a+h]*f+r[l+h]*c;return s}},Eo=class extends wi{constructor(e,t,A,i){super(e,t,A,i)}interpolate_(e){return this.copySampleValue_(e-1)}},zA=class{constructor(e,t,A,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Kr(t,this.TimeBufferType),this.values=Kr(A,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,A;if(t.toJSON!==this.toJSON)A=t.toJSON(e);else{A={name:e.name,times:Kr(e.times,Array),values:Kr(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(A.interpolation=i)}return A.type=e.ValueTypeName,A}InterpolantFactoryMethodDiscrete(e){return new Eo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Io(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ns:t=this.InterpolantFactoryMethodDiscrete;break;case io:t=this.InterpolantFactoryMethodLinear;break;case $r:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let A="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(A);return console.warn("THREE.KeyframeTrack:",A),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ns;case this.InterpolantFactoryMethodLinear:return io;case this.InterpolantFactoryMethodSmooth:return $r}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let A=0,i=t.length;A!==i;++A)t[A]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let A=0,i=t.length;A!==i;++A)t[A]*=e}return this}trim(e,t){let A=this.times,i=A.length,s=0,r=i-1;for(;s!==i&&A[s]<e;)++s;for(;r!==-1&&A[r]>t;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=A.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let A=this.times,i=this.values,s=A.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==s;o++){let l=A[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(i!==void 0&&xd(i))for(let o=0,l=i.length;o!==l;++o){let a=i[o];if(isNaN(a)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,a),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),A=this.getValueSize(),i=this.getInterpolation()===$r,s=e.length-1,r=1;for(let o=1;o<s;++o){let l=!1,a=e[o],c=e[o+1];if(a!==c&&(o!==1||a!==e[0]))if(i)l=!0;else{let f=o*A,h=f-A,d=f+A;for(let g=0;g!==A;++g){let w=t[f+g];if(w!==t[h+g]||w!==t[d+g]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];let f=o*A,h=r*A;for(let d=0;d!==A;++d)t[h+d]=t[f+d]}++r}}if(s>0){e[r]=e[s];for(let o=s*A,l=r*A,a=0;a!==A;++a)t[l+a]=t[o+a];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*A)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),A=this.constructor,i=new A(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};zA.prototype.ValueTypeName="";zA.prototype.TimeBufferType=Float32Array;zA.prototype.ValueBufferType=Float32Array;zA.prototype.DefaultInterpolation=io;var Jn=class extends zA{constructor(e,t,A){super(e,t,A)}};Jn.prototype.ValueTypeName="bool";Jn.prototype.ValueBufferType=Array;Jn.prototype.DefaultInterpolation=Ns;Jn.prototype.InterpolantFactoryMethodLinear=void 0;Jn.prototype.InterpolantFactoryMethodSmooth=void 0;var yo=class extends zA{constructor(e,t,A,i){super(e,t,A,i)}};yo.prototype.ValueTypeName="color";var Qo=class extends zA{constructor(e,t,A,i){super(e,t,A,i)}};Qo.prototype.ValueTypeName="number";var bo=class extends wi{constructor(e,t,A,i){super(e,t,A,i)}interpolate_(e,t,A,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(A-t)/(i-t),a=e*o;for(let c=a+o;a!==c;a+=4)Cn.slerpFlat(s,0,r,a-o,r,a,l);return s}},rr=class extends zA{constructor(e,t,A,i){super(e,t,A,i)}InterpolantFactoryMethodLinear(e){return new bo(this.times,this.values,this.getValueSize(),e)}};rr.prototype.ValueTypeName="quaternion";rr.prototype.InterpolantFactoryMethodSmooth=void 0;var qn=class extends zA{constructor(e,t,A){super(e,t,A)}};qn.prototype.ValueTypeName="string";qn.prototype.ValueBufferType=Array;qn.prototype.DefaultInterpolation=Ns;qn.prototype.InterpolantFactoryMethodLinear=void 0;qn.prototype.InterpolantFactoryMethodSmooth=void 0;var xo=class extends zA{constructor(e,t,A,i){super(e,t,A,i)}};xo.prototype.ValueTypeName="vector";var Co=class{constructor(e,t,A){let i=this,s=!1,r=0,o=0,l,a=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=A,this.abortController=new AbortController,this.itemStart=function(c){o++,s===!1&&i.onStart!==void 0&&i.onStart(c,r,o),s=!0},this.itemEnd=function(c){r++,i.onProgress!==void 0&&i.onProgress(c,r,o),r===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,f){return a.push(c,f),this},this.removeHandler=function(c){let f=a.indexOf(c);return f!==-1&&a.splice(f,2),this},this.getHandler=function(c){for(let f=0,h=a.length;f<h;f+=2){let d=a[f],g=a[f+1];if(d.global&&(d.lastIndex=0),d.test(c))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},rh=new Co,So=class{constructor(e){this.manager=e!==void 0?e:rh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let A=this;return new Promise(function(i,s){A.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};So.DEFAULT_MATERIAL_NAME="__DEFAULT";var or=class extends hA{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ar=class extends or{constructor(e,t,A){super(e,A),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hA.DEFAULT_UP),this.updateMatrix(),this.groundColor=new bt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},gl=new Vt,of=new J,af=new J,bl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.mapType=rn,this.map=null,this.mapPass=null,this.matrix=new Vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rs,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,A=this.matrix;of.setFromMatrixPosition(e.matrixWorld),t.position.copy(of),af.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(af),t.updateMatrixWorld(),gl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?A.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):A.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),A.multiply(gl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Bn=class extends Hs{constructor(e=-1,t=1,A=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=A,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,A,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=A,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),A=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=A-e,r=A+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let a=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=a*this.view.offsetX,r=s+a*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},xl=class extends bl{constructor(){super(new Bn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fs=class extends or{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hA.DEFAULT_UP),this.updateMatrix(),this.target=new hA,this.shadow=new xl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var lr=class extends Jt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Bo=class extends fA{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Gl="\\[\\]\\.:\\/",Cd=new RegExp("["+Gl+"]","g"),Zl="[^"+Gl+"]",Sd="[^"+Gl.replace("\\.","")+"]",Bd=/((?:WC+[\/:])*)/.source.replace("WC",Zl),Td=/(WCOD+)?/.source.replace("WCOD",Sd),Pd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zl),Rd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zl),Dd=new RegExp("^"+Bd+Td+Pd+Rd+"$"),Ud=["material","materials","bones","map"],Cl=class{constructor(e,t,A){let i=A||Ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let A=this._targetGroup.nCachedObjects_,i=this._bindings[A];i!==void 0&&i.getValue(e,t)}setValue(e,t){let A=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=A.length;i!==s;++i)A[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,A=e.length;t!==A;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,A=e.length;t!==A;++t)e[t].unbind()}},Ht=class n{constructor(e,t,A){this.path=t,this.parsedPath=A||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,A){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,A):new n(e,t,A)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Cd,"")}static parseTrackName(e){let t=Dd.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let A={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=A.nodeName&&A.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=A.nodeName.substring(i+1);Ud.indexOf(s)!==-1&&(A.nodeName=A.nodeName.substring(0,i),A.objectName=s)}if(A.propertyName===null||A.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return A}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let A=e.skeleton.getBoneByName(t);if(A!==void 0)return A}if(e.children){let A=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===t||o.uuid===t)return o;let l=A(o.children);if(l)return l}return null},i=A(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let A=this.resolvedProperty;for(let i=0,s=A.length;i!==s;++i)e[t++]=A[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let A=this.resolvedProperty;for(let i=0,s=A.length;i!==s;++i)A[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let A=this.resolvedProperty;for(let i=0,s=A.length;i!==s;++i)A[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let A=this.resolvedProperty;for(let i=0,s=A.length;i!==s;++i)A[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,A=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(A){let a=t.objectIndex;switch(A){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===a){a=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[A]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[A]}if(a!==void 0){if(e[a]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[a]}}let r=e[i];if(r===void 0){let a=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+a+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ht.Composite=Cl;Ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ht.prototype.GetterByBindingType=[Ht.prototype._getValue_direct,Ht.prototype._getValue_array,Ht.prototype._getValue_arrayElement,Ht.prototype._getValue_toArray];Ht.prototype.SetterByBindingTypeAndVersioning=[[Ht.prototype._setValue_direct,Ht.prototype._setValue_direct_setNeedsUpdate,Ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_array,Ht.prototype._setValue_array_setNeedsUpdate,Ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_arrayElement,Ht.prototype._setValue_arrayElement_setNeedsUpdate,Ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_fromArray,Ht.prototype._setValue_fromArray_setNeedsUpdate,Ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var z1=new Float32Array(1);var Gn=class extends qs{constructor(e,t,A=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=A}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var lf=new Vt,Mi=class{constructor(e,t,A=0,i=1/0){this.ray=new Os(e,t),this.near=A,this.far=i,this.camera=null,this.layers=new is,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return lf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(lf),this}intersectObject(e,t=!0,A=[]){return Sl(e,this,A,t),A.sort(cf),A}intersectObjects(e,t=!0,A=[]){for(let i=0,s=e.length;i<s;i++)Sl(e[i],this,A,t);return A.sort(cf),A}};function cf(n,e){return n.distance-e.distance}function Sl(n,e,t,A){let i=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(i=!1),i===!0&&A===!0){let s=n.children;for(let r=0,o=s.length;r<o;r++)Sl(s[r],e,t,!0)}}var ff=new J,_r=new J,Ki=new J,_i=new J,ml=new J,Fd=new J,Ld=new J,cr=class{constructor(e=new J,t=new J){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){ff.subVectors(e,this.start),_r.subVectors(this.end,this.start);let A=_r.dot(_r),s=_r.dot(ff)/A;return t&&(s=vt(s,0,1)),s}closestPointToPoint(e,t,A){let i=this.closestPointToPointParameter(e,t);return this.delta(A).multiplyScalar(i).add(this.start)}distanceSqToLine3(e,t=Fd,A=Ld){let i=10000000000000001e-32,s,r,o=this.start,l=e.start,a=this.end,c=e.end;Ki.subVectors(a,o),_i.subVectors(c,l),ml.subVectors(o,l);let f=Ki.dot(Ki),h=_i.dot(_i),d=_i.dot(ml);if(f<=i&&h<=i)return t.copy(o),A.copy(l),t.sub(A),t.dot(t);if(f<=i)s=0,r=d/h,r=vt(r,0,1);else{let g=Ki.dot(ml);if(h<=i)r=0,s=vt(-g/f,0,1);else{let w=Ki.dot(_i),p=f*h-w*w;p!==0?s=vt((w*d-g*h)/p,0,1):s=0,r=(w*s+d)/h,r<0?(r=0,s=vt(-g/f,0,1)):r>1&&(r=1,s=vt((w-g)/f,0,1))}}return t.copy(o).add(Ki.multiplyScalar(s)),A.copy(l).add(_i.multiplyScalar(r)),t.sub(A),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function jl(n,e,t,A){let i=Nd(A);switch(t){case zl:return n*e;case dr:return n*e/i.components*i.byteLength;case Yo:return n*e/i.components*i.byteLength;case Wl:return n*e*2/i.components*i.byteLength;case Ho:return n*e*2/i.components*i.byteLength;case kl:return n*e*3/i.components*i.byteLength;case ZA:return n*e*4/i.components*i.byteLength;case Jo:return n*e*4/i.components*i.byteLength;case pr:case gr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case mr:case wr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Go:case jo:return Math.max(n,16)*Math.max(e,8)/4;case qo:case Zo:return Math.max(n,8)*Math.max(e,8)/2;case Ko:case _o:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case $o:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ea:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ta:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Aa:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case na:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ia:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case sa:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ra:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case oa:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case aa:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case la:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ca:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case fa:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ha:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ua:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case da:case pa:case ga:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ma:case wa:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ma:case va:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Nd(n){switch(n){case rn:case Ul:return{byteLength:1,components:1};case hs:case Fl:case Kn:return{byteLength:2,components:1};case Oo:case Xo:return{byteLength:2,components:4};case jn:case Vo:case un:return{byteLength:4,components:1};case Ll:case Nl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Th(){let n=null,e=!1,t=null,A=null;function i(s,r){t(s,r),A=n.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(A=n.requestAnimationFrame(i),e=!0)},stop:function(){n.cancelAnimationFrame(A),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Xd(n){let e=new WeakMap;function t(o,l){let a=o.array,c=o.usage,f=a.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,a,c),o.onUploadCallback();let d;if(a instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&a instanceof Float16Array)d=n.HALF_FLOAT;else if(a instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(a instanceof Int16Array)d=n.SHORT;else if(a instanceof Uint32Array)d=n.UNSIGNED_INT;else if(a instanceof Int32Array)d=n.INT;else if(a instanceof Int8Array)d=n.BYTE;else if(a instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(a instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+a);return{buffer:h,type:d,bytesPerElement:a.BYTES_PER_ELEMENT,version:o.version,size:f}}function A(o,l,a){let c=l.array,f=l.updateRanges;if(n.bindBuffer(a,o),f.length===0)n.bufferSubData(a,0,c);else{f.sort((d,g)=>d.start-g.start);let h=0;for(let d=1;d<f.length;d++){let g=f[h],w=f[d];w.start<=g.start+g.count+1?g.count=Math.max(g.count,w.start+w.count-g.start):(++h,f[h]=w)}f.length=h+1;for(let d=0,g=f.length;d<g;d++){let w=f[d];n.bufferSubData(a,w.start*c.BYTES_PER_ELEMENT,c,w.start,w.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let a=e.get(o);if(a===void 0)e.set(o,t(o,l));else if(a.version<o.version){if(a.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");A(a.buffer,o,l),a.version=o.version}}return{get:i,remove:s,update:r}}var Yd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hd=`#ifdef USE_ALPHAHASH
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
#endif`,Jd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jd=`#ifdef USE_AOMAP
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
#endif`,Kd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_d=`#ifdef USE_BATCHING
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
#endif`,$d=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ep=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ap=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,np=`#ifdef USE_IRIDESCENCE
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
#endif`,ip=`#ifdef USE_BUMPMAP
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
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,cp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,fp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,hp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,up=`#define PI 3.141592653589793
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
} // validated`,dp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,pp=`vec3 transformedNormal = objectNormal;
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
#endif`,gp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ip=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ep=`#ifdef USE_ENVMAP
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
#endif`,yp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Qp=`#ifdef USE_ENVMAP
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
#endif`,bp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xp=`#ifdef USE_ENVMAP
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
#endif`,Cp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pp=`#ifdef USE_GRADIENTMAP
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
}`,Rp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fp=`uniform bool receiveShadow;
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
#endif`,Lp=`#ifdef USE_ENVMAP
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
#endif`,Np=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vp=`PhysicalMaterial material;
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
#endif`,Op=`struct PhysicalMaterial {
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
}`,Xp=`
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
#endif`,Yp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_p=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$p=`#if defined( USE_POINTS_UV )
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
#endif`,eg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ag=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ng=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ig=`#ifdef USE_MORPHNORMALS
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
#endif`,fg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,hg=`#ifdef USE_NORMALMAP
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
#endif`,ug=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dg=`#ifdef USE_CLEARCOAT_NORMALMAP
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
#endif`,gg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Mg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ig=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Eg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,xg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sg=`float getShadowMask() {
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
#endif`,Tg=`#ifdef USE_SKINNING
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
#endif`,Rg=`#ifdef USE_SKINNING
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
#endif`,Dg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ug=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ng=`#ifdef USE_TRANSMISSION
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
#endif`,zg=`#ifdef USE_TRANSMISSION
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
#endif`,kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Og=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yg=`uniform sampler2D t2D;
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
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zg=`#include <common>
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
}`,jg=`#if DEPTH_PACKING == 3200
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
}`,_g=`#define DISTANCE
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
}`,$g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,e0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t0=`uniform float scale;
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
}`,A0=`uniform vec3 diffuse;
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
}`,n0=`#include <common>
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
}`,i0=`uniform vec3 diffuse;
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
}`,s0=`#define LAMBERT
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
}`,r0=`#define LAMBERT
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
}`,o0=`#define MATCAP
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
}`,a0=`#define MATCAP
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
}`,l0=`#define NORMAL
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
}`,c0=`#define NORMAL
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
}`,f0=`#define PHONG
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
}`,h0=`#define PHONG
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
}`,u0=`#define STANDARD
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
}`,d0=`#define STANDARD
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
}`,p0=`#define TOON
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
}`,g0=`#define TOON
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
}`,m0=`uniform float size;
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
}`,w0=`uniform vec3 diffuse;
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
}`,M0=`#include <common>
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
}`,v0=`uniform vec3 color;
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
}`,I0=`uniform float rotation;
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
}`,E0=`uniform vec3 diffuse;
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
}`,Ct={alphahash_fragment:Yd,alphahash_pars_fragment:Hd,alphamap_fragment:Jd,alphamap_pars_fragment:qd,alphatest_fragment:Gd,alphatest_pars_fragment:Zd,aomap_fragment:jd,aomap_pars_fragment:Kd,batching_pars_vertex:_d,batching_vertex:$d,begin_vertex:ep,beginnormal_vertex:tp,bsdfs:Ap,iridescence_fragment:np,bumpmap_pars_fragment:ip,clipping_planes_fragment:sp,clipping_planes_pars_fragment:rp,clipping_planes_pars_vertex:op,clipping_planes_vertex:ap,color_fragment:lp,color_pars_fragment:cp,color_pars_vertex:fp,color_vertex:hp,common:up,cube_uv_reflection_fragment:dp,defaultnormal_vertex:pp,displacementmap_pars_vertex:gp,displacementmap_vertex:mp,emissivemap_fragment:wp,emissivemap_pars_fragment:Mp,colorspace_fragment:vp,colorspace_pars_fragment:Ip,envmap_fragment:Ep,envmap_common_pars_fragment:yp,envmap_pars_fragment:Qp,envmap_pars_vertex:bp,envmap_physical_pars_fragment:Lp,envmap_vertex:xp,fog_vertex:Cp,fog_pars_vertex:Sp,fog_fragment:Bp,fog_pars_fragment:Tp,gradientmap_pars_fragment:Pp,lightmap_pars_fragment:Rp,lights_lambert_fragment:Dp,lights_lambert_pars_fragment:Up,lights_pars_begin:Fp,lights_toon_fragment:Np,lights_toon_pars_fragment:zp,lights_phong_fragment:kp,lights_phong_pars_fragment:Wp,lights_physical_fragment:Vp,lights_physical_pars_fragment:Op,lights_fragment_begin:Xp,lights_fragment_maps:Yp,lights_fragment_end:Hp,logdepthbuf_fragment:Jp,logdepthbuf_pars_fragment:qp,logdepthbuf_pars_vertex:Gp,logdepthbuf_vertex:Zp,map_fragment:jp,map_pars_fragment:Kp,map_particle_fragment:_p,map_particle_pars_fragment:$p,metalnessmap_fragment:eg,metalnessmap_pars_fragment:tg,morphinstance_vertex:Ag,morphcolor_vertex:ng,morphnormal_vertex:ig,morphtarget_pars_vertex:sg,morphtarget_vertex:rg,normal_fragment_begin:og,normal_fragment_maps:ag,normal_pars_fragment:lg,normal_pars_vertex:cg,normal_vertex:fg,normalmap_pars_fragment:hg,clearcoat_normal_fragment_begin:ug,clearcoat_normal_fragment_maps:dg,clearcoat_pars_fragment:pg,iridescence_pars_fragment:gg,opaque_fragment:mg,packing:wg,premultiplied_alpha_fragment:Mg,project_vertex:vg,dithering_fragment:Ig,dithering_pars_fragment:Eg,roughnessmap_fragment:yg,roughnessmap_pars_fragment:Qg,shadowmap_pars_fragment:bg,shadowmap_pars_vertex:xg,shadowmap_vertex:Cg,shadowmask_pars_fragment:Sg,skinbase_vertex:Bg,skinning_pars_vertex:Tg,skinning_vertex:Pg,skinnormal_vertex:Rg,specularmap_fragment:Dg,specularmap_pars_fragment:Ug,tonemapping_fragment:Fg,tonemapping_pars_fragment:Lg,transmission_fragment:Ng,transmission_pars_fragment:zg,uv_pars_fragment:kg,uv_pars_vertex:Wg,uv_vertex:Vg,worldpos_vertex:Og,background_vert:Xg,background_frag:Yg,backgroundCube_vert:Hg,backgroundCube_frag:Jg,cube_vert:qg,cube_frag:Gg,depth_vert:Zg,depth_frag:jg,distanceRGBA_vert:Kg,distanceRGBA_frag:_g,equirect_vert:$g,equirect_frag:e0,linedashed_vert:t0,linedashed_frag:A0,meshbasic_vert:n0,meshbasic_frag:i0,meshlambert_vert:s0,meshlambert_frag:r0,meshmatcap_vert:o0,meshmatcap_frag:a0,meshnormal_vert:l0,meshnormal_frag:c0,meshphong_vert:f0,meshphong_frag:h0,meshphysical_vert:u0,meshphysical_frag:d0,meshtoon_vert:p0,meshtoon_frag:g0,points_vert:m0,points_frag:w0,shadow_vert:M0,shadow_frag:v0,sprite_vert:I0,sprite_frag:E0},Ze={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},IA={basic:{uniforms:uA([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.fog]),vertexShader:Ct.meshbasic_vert,fragmentShader:Ct.meshbasic_frag},lambert:{uniforms:uA([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new bt(0)}}]),vertexShader:Ct.meshlambert_vert,fragmentShader:Ct.meshlambert_frag},phong:{uniforms:uA([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30}}]),vertexShader:Ct.meshphong_vert,fragmentShader:Ct.meshphong_frag},standard:{uniforms:uA([Ze.common,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.roughnessmap,Ze.metalnessmap,Ze.fog,Ze.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag},toon:{uniforms:uA([Ze.common,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.gradientmap,Ze.fog,Ze.lights,{emissive:{value:new bt(0)}}]),vertexShader:Ct.meshtoon_vert,fragmentShader:Ct.meshtoon_frag},matcap:{uniforms:uA([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,{matcap:{value:null}}]),vertexShader:Ct.meshmatcap_vert,fragmentShader:Ct.meshmatcap_frag},points:{uniforms:uA([Ze.points,Ze.fog]),vertexShader:Ct.points_vert,fragmentShader:Ct.points_frag},dashed:{uniforms:uA([Ze.common,Ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ct.linedashed_vert,fragmentShader:Ct.linedashed_frag},depth:{uniforms:uA([Ze.common,Ze.displacementmap]),vertexShader:Ct.depth_vert,fragmentShader:Ct.depth_frag},normal:{uniforms:uA([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,{opacity:{value:1}}]),vertexShader:Ct.meshnormal_vert,fragmentShader:Ct.meshnormal_frag},sprite:{uniforms:uA([Ze.sprite,Ze.fog]),vertexShader:Ct.sprite_vert,fragmentShader:Ct.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ct.background_vert,fragmentShader:Ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:Ct.backgroundCube_vert,fragmentShader:Ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ct.cube_vert,fragmentShader:Ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ct.equirect_vert,fragmentShader:Ct.equirect_frag},distanceRGBA:{uniforms:uA([Ze.common,Ze.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ct.distanceRGBA_vert,fragmentShader:Ct.distanceRGBA_frag},shadow:{uniforms:uA([Ze.lights,Ze.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:Ct.shadow_vert,fragmentShader:Ct.shadow_frag}};IA.physical={uniforms:uA([IA.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag};var Ia={r:0,b:0,g:0},yi=new nn,y0=new Vt;function Q0(n,e,t,A,i,s,r){let o=new bt(0),l=s===!0?0:1,a,c,f=null,h=0,d=null;function g(E){let M=E.isScene===!0?E.background:null;return M&&M.isTexture&&(M=(E.backgroundBlurriness>0?t:e).get(M)),M}function w(E){let M=!1,F=g(E);F===null?u(o,l):F&&F.isColor&&(u(F,1),M=!0);let D=n.xr.getEnvironmentBlendMode();D==="additive"?A.buffers.color.setClear(0,0,0,1,r):D==="alpha-blend"&&A.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(A.buffers.depth.setTest(!0),A.buffers.depth.setMask(!0),A.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(E,M){let F=g(M);F&&(F.isCubeTexture||F.mapping===hr)?(c===void 0&&(c=new Xt(new fn(1,1,1),new _t({name:"BackgroundCubeMaterial",uniforms:Ei(IA.backgroundCube.uniforms),vertexShader:IA.backgroundCube.vertexShader,fragmentShader:IA.backgroundCube.fragmentShader,side:vA,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(D,Y,W){this.matrixWorld.copyPosition(W.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),yi.copy(M.backgroundRotation),yi.x*=-1,yi.y*=-1,yi.z*=-1,F.isCubeTexture&&F.isRenderTargetTexture===!1&&(yi.y*=-1,yi.z*=-1),c.material.uniforms.envMap.value=F,c.material.uniforms.flipEnvMap.value=F.isCubeTexture&&F.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(y0.makeRotationFromEuler(yi)),c.material.toneMapped=Ut.getTransfer(F.colorSpace)!==Lt,(f!==F||h!==F.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,f=F,h=F.version,d=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):F&&F.isTexture&&(a===void 0&&(a=new Xt(new NA(2,2),new _t({name:"BackgroundMaterial",uniforms:Ei(IA.background.uniforms),vertexShader:IA.background.vertexShader,fragmentShader:IA.background.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(a)),a.material.uniforms.t2D.value=F,a.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,a.material.toneMapped=Ut.getTransfer(F.colorSpace)!==Lt,F.matrixAutoUpdate===!0&&F.updateMatrix(),a.material.uniforms.uvTransform.value.copy(F.matrix),(f!==F||h!==F.version||d!==n.toneMapping)&&(a.material.needsUpdate=!0,f=F,h=F.version,d=n.toneMapping),a.layers.enableAll(),E.unshift(a,a.geometry,a.material,0,0,null))}function u(E,M){E.getRGB(Ia,Jl(n)),A.buffers.color.setClear(Ia.r,Ia.g,Ia.b,M,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0)}return{getClearColor:function(){return o},setClearColor:function(E,M=1){o.set(E),l=M,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,u(o,l)},render:w,addToRenderList:p,dispose:y}}function b0(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),A={},i=h(null),s=i,r=!1;function o(Q,k,ee,ae,fe){let ue=!1,le=f(ae,ee,k);s!==le&&(s=le,a(s.object)),ue=d(Q,ae,ee,fe),ue&&g(Q,ae,ee,fe),fe!==null&&e.update(fe,n.ELEMENT_ARRAY_BUFFER),(ue||r)&&(r=!1,M(Q,k,ee,ae),fe!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(fe).buffer))}function l(){return n.createVertexArray()}function a(Q){return n.bindVertexArray(Q)}function c(Q){return n.deleteVertexArray(Q)}function f(Q,k,ee){let ae=ee.wireframe===!0,fe=A[Q.id];fe===void 0&&(fe={},A[Q.id]=fe);let ue=fe[k.id];ue===void 0&&(ue={},fe[k.id]=ue);let le=ue[ae];return le===void 0&&(le=h(l()),ue[ae]=le),le}function h(Q){let k=[],ee=[],ae=[];for(let fe=0;fe<t;fe++)k[fe]=0,ee[fe]=0,ae[fe]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:ee,attributeDivisors:ae,object:Q,attributes:{},index:null}}function d(Q,k,ee,ae){let fe=s.attributes,ue=k.attributes,le=0,Te=ee.getAttributes();for(let pe in Te)if(Te[pe].location>=0){let qe=fe[pe],$e=ue[pe];if($e===void 0&&(pe==="instanceMatrix"&&Q.instanceMatrix&&($e=Q.instanceMatrix),pe==="instanceColor"&&Q.instanceColor&&($e=Q.instanceColor)),qe===void 0||qe.attribute!==$e||$e&&qe.data!==$e.data)return!0;le++}return s.attributesNum!==le||s.index!==ae}function g(Q,k,ee,ae){let fe={},ue=k.attributes,le=0,Te=ee.getAttributes();for(let pe in Te)if(Te[pe].location>=0){let qe=ue[pe];qe===void 0&&(pe==="instanceMatrix"&&Q.instanceMatrix&&(qe=Q.instanceMatrix),pe==="instanceColor"&&Q.instanceColor&&(qe=Q.instanceColor));let $e={};$e.attribute=qe,qe&&qe.data&&($e.data=qe.data),fe[pe]=$e,le++}s.attributes=fe,s.attributesNum=le,s.index=ae}function w(){let Q=s.newAttributes;for(let k=0,ee=Q.length;k<ee;k++)Q[k]=0}function p(Q){u(Q,0)}function u(Q,k){let ee=s.newAttributes,ae=s.enabledAttributes,fe=s.attributeDivisors;ee[Q]=1,ae[Q]===0&&(n.enableVertexAttribArray(Q),ae[Q]=1),fe[Q]!==k&&(n.vertexAttribDivisor(Q,k),fe[Q]=k)}function y(){let Q=s.newAttributes,k=s.enabledAttributes;for(let ee=0,ae=k.length;ee<ae;ee++)k[ee]!==Q[ee]&&(n.disableVertexAttribArray(ee),k[ee]=0)}function E(Q,k,ee,ae,fe,ue,le){le===!0?n.vertexAttribIPointer(Q,k,ee,fe,ue):n.vertexAttribPointer(Q,k,ee,ae,fe,ue)}function M(Q,k,ee,ae){w();let fe=ae.attributes,ue=ee.getAttributes(),le=k.defaultAttributeValues;for(let Te in ue){let pe=ue[Te];if(pe.location>=0){let Oe=fe[Te];if(Oe===void 0&&(Te==="instanceMatrix"&&Q.instanceMatrix&&(Oe=Q.instanceMatrix),Te==="instanceColor"&&Q.instanceColor&&(Oe=Q.instanceColor)),Oe!==void 0){let qe=Oe.normalized,$e=Oe.itemSize,ut=e.get(Oe);if(ut===void 0)continue;let wt=ut.buffer,Mt=ut.type,de=ut.bytesPerElement,ne=Mt===n.INT||Mt===n.UNSIGNED_INT||Oe.gpuType===Vo;if(Oe.isInterleavedBufferAttribute){let re=Oe.data,We=re.stride,et=Oe.offset;if(re.isInstancedInterleavedBuffer){for(let Re=0;Re<pe.locationSize;Re++)u(pe.location+Re,re.meshPerAttribute);Q.isInstancedMesh!==!0&&ae._maxInstanceCount===void 0&&(ae._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Re=0;Re<pe.locationSize;Re++)p(pe.location+Re);n.bindBuffer(n.ARRAY_BUFFER,wt);for(let Re=0;Re<pe.locationSize;Re++)E(pe.location+Re,$e/pe.locationSize,Mt,qe,We*de,(et+$e/pe.locationSize*Re)*de,ne)}else{if(Oe.isInstancedBufferAttribute){for(let re=0;re<pe.locationSize;re++)u(pe.location+re,Oe.meshPerAttribute);Q.isInstancedMesh!==!0&&ae._maxInstanceCount===void 0&&(ae._maxInstanceCount=Oe.meshPerAttribute*Oe.count)}else for(let re=0;re<pe.locationSize;re++)p(pe.location+re);n.bindBuffer(n.ARRAY_BUFFER,wt);for(let re=0;re<pe.locationSize;re++)E(pe.location+re,$e/pe.locationSize,Mt,qe,$e*de,$e/pe.locationSize*re*de,ne)}}else if(le!==void 0){let qe=le[Te];if(qe!==void 0)switch(qe.length){case 2:n.vertexAttrib2fv(pe.location,qe);break;case 3:n.vertexAttrib3fv(pe.location,qe);break;case 4:n.vertexAttrib4fv(pe.location,qe);break;default:n.vertexAttrib1fv(pe.location,qe)}}}}y()}function F(){W();for(let Q in A){let k=A[Q];for(let ee in k){let ae=k[ee];for(let fe in ae)c(ae[fe].object),delete ae[fe];delete k[ee]}delete A[Q]}}function D(Q){if(A[Q.id]===void 0)return;let k=A[Q.id];for(let ee in k){let ae=k[ee];for(let fe in ae)c(ae[fe].object),delete ae[fe];delete k[ee]}delete A[Q.id]}function Y(Q){for(let k in A){let ee=A[k];if(ee[Q.id]===void 0)continue;let ae=ee[Q.id];for(let fe in ae)c(ae[fe].object),delete ae[fe];delete ee[Q.id]}}function W(){x(),r=!0,s!==i&&(s=i,a(s.object))}function x(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:W,resetDefaultState:x,dispose:F,releaseStatesOfGeometry:D,releaseStatesOfProgram:Y,initAttributes:w,enableAttribute:p,disableUnusedAttributes:y}}function x0(n,e,t){let A;function i(a){A=a}function s(a,c){n.drawArrays(A,a,c),t.update(c,A,1)}function r(a,c,f){f!==0&&(n.drawArraysInstanced(A,a,c,f),t.update(c,A,f))}function o(a,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(A,a,0,c,0,f);let d=0;for(let g=0;g<f;g++)d+=c[g];t.update(d,A,1)}function l(a,c,f,h){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<a.length;g++)r(a[g],c[g],h[g]);else{d.multiDrawArraysInstancedWEBGL(A,a,0,c,0,h,0,f);let g=0;for(let w=0;w<f;w++)g+=c[w]*h[w];t.update(g,A,1)}}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function C0(n,e,t,A){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let Y=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(Y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(Y){return!(Y!==ZA&&A.convert(Y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(Y){let W=Y===Kn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(Y!==rn&&A.convert(Y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&Y!==un&&!W)}function l(Y){if(Y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";Y="mediump"}return Y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",c=l(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let f=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),u=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),F=g>0,D=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:a,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:w,maxCubemapSize:p,maxAttributes:u,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:M,vertexTextures:F,maxSamples:D}}function S0(n){let e=this,t=null,A=0,i=!1,s=!1,r=new an,o=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||A!==0||i;return i=h,A=f.length,d},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=c(f,h,0)},this.setState=function(f,h,d){let g=f.clippingPlanes,w=f.clipIntersection,p=f.clipShadows,u=n.get(f);if(!i||g===null||g.length===0||s&&!p)s?c(null):a();else{let y=s?0:A,E=y*4,M=u.clippingState||null;l.value=M,M=c(g,h,E,d);for(let F=0;F!==E;++F)M[F]=t[F];u.clippingState=M,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=y}};function a(){l.value!==t&&(l.value=t,l.needsUpdate=A>0),e.numPlanes=A,e.numIntersection=0}function c(f,h,d,g){let w=f!==null?f.length:0,p=null;if(w!==0){if(p=l.value,g!==!0||p===null){let u=d+w*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<u)&&(p=new Float32Array(u));for(let E=0,M=d;E!==w;++E,M+=4)r.copy(f[E]).applyMatrix4(y,o),r.normal.toArray(p,M),p[M+3]=r.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,p}}function B0(n){let e=new WeakMap;function t(r,o){return o===zo?r.mapping=vi:o===ko&&(r.mapping=Ii),r}function A(r){if(r&&r.isTexture){let o=r.mapping;if(o===zo||o===ko)if(e.has(r)){let l=e.get(r).texture;return t(l,r.mapping)}else{let l=r.image;if(l&&l.height>0){let a=new co(l.height);return a.fromEquirectangularTexture(n,r),e.set(r,a),r.addEventListener("dispose",i),t(a.texture,r.mapping)}else return null}}return r}function i(r){let o=r.target;o.removeEventListener("dispose",i);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:A,dispose:s}}var gs=4,oh=[.125,.215,.35,.446,.526,.582],xi=20,Kl=new Bn,ah=new bt,_l=null,$l=0,ec=0,tc=!1,bi=(1+Math.sqrt(5))/2,ps=1/bi,lh=[new J(-bi,ps,0),new J(bi,ps,0),new J(-ps,0,bi),new J(ps,0,bi),new J(0,bi,-ps),new J(0,bi,ps),new J(-1,1,-1),new J(1,1,-1),new J(-1,1,1),new J(1,1,1)],T0=new J,Qa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,A=.1,i=100,s={}){let{size:r=256,position:o=T0}=s;_l=this._renderer.getRenderTarget(),$l=this._renderer.getActiveCubeFace(),ec=this._renderer.getActiveMipmapLevel(),tc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,A,i,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(_l,$l,ec),this._renderer.xr.enabled=tc,e.scissorTest=!1,Ea(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===vi||e.mapping===Ii?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),_l=this._renderer.getRenderTarget(),$l=this._renderer.getActiveCubeFace(),ec=this._renderer.getActiveMipmapLevel(),tc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let A=t||this._allocateTargets();return this._textureToCubeUV(e,A),this._applyPMREM(A),this._cleanup(A),A}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,A={magFilter:QA,minFilter:QA,generateMipmaps:!1,type:Kn,format:ZA,colorSpace:fi,depthBuffer:!1},i=ch(e,t,A);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ch(e,t,A);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=P0(s)),this._blurMaterial=R0(s,e,t)}return i}_compileMaterial(e){let t=new Xt(this._lodPlanes[0],e);this._renderer.compile(t,Kl)}_sceneToCubeUV(e,t,A,i,s){let l=new fA(90,1,t,A),a=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,d=f.toneMapping;f.getClearColor(ah),f.toneMapping=Tn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(i),f.clearDepth(),f.setRenderTarget(null));let w=new FA({name:"PMREM.Background",side:vA,depthWrite:!1,depthTest:!1}),p=new Xt(new fn,w),u=!1,y=e.background;y?y.isColor&&(w.color.copy(y),e.background=null,u=!0):(w.color.copy(ah),u=!0);for(let E=0;E<6;E++){let M=E%3;M===0?(l.up.set(0,a[E],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+c[E],s.y,s.z)):M===1?(l.up.set(0,0,a[E]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+c[E],s.z)):(l.up.set(0,a[E],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+c[E]));let F=this._cubeSize;Ea(i,M*F,E>2?F:0,F,F),f.setRenderTarget(i),u&&f.render(p,l),f.render(e,l)}p.geometry.dispose(),p.material.dispose(),f.toneMapping=d,f.autoClear=h,e.background=y}_textureToCubeUV(e,t){let A=this._renderer,i=e.mapping===vi||e.mapping===Ii;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=hh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fh());let s=i?this._cubemapMaterial:this._equirectMaterial,r=new Xt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;Ea(t,0,0,3*l,2*l),A.setRenderTarget(t),A.render(r,Kl)}_applyPMREM(e){let t=this._renderer,A=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=lh[(i-s-1)%lh.length];this._blur(e,s-1,s,r,o)}t.autoClear=A}_blur(e,t,A,i,s){let r=this._pingPongRenderTarget;this._halfBlur(e,r,t,A,i,"latitudinal",s),this._halfBlur(r,e,A,A,i,"longitudinal",s)}_halfBlur(e,t,A,i,s,r,o){let l=this._renderer,a=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,f=new Xt(this._lodPlanes[i],a),h=a.uniforms,d=this._sizeLods[A]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*xi-1),w=s/g,p=isFinite(s)?1+Math.floor(c*w):xi;p>xi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${xi}`);let u=[],y=0;for(let Y=0;Y<xi;++Y){let W=Y/w,x=Math.exp(-W*W/2);u.push(x),Y===0?y+=x:Y<p&&(y+=2*x)}for(let Y=0;Y<u.length;Y++)u[Y]=u[Y]/y;h.envMap.value=e.texture,h.samples.value=p,h.weights.value=u,h.latitudinal.value=r==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:E}=this;h.dTheta.value=g,h.mipInt.value=E-A;let M=this._sizeLods[i],F=3*M*(i>E-gs?i-E+gs:0),D=4*(this._cubeSize-M);Ea(t,F,D,3*M,2*M),l.setRenderTarget(t),l.render(f,Kl)}};function P0(n){let e=[],t=[],A=[],i=n,s=n-gs+1+oh.length;for(let r=0;r<s;r++){let o=Math.pow(2,i);t.push(o);let l=1/o;r>n-gs?l=oh[r-n+gs-1]:r===0&&(l=0),A.push(l);let a=1/(o-2),c=-a,f=1+a,h=[c,c,f,c,f,f,c,c,f,f,c,f],d=6,g=6,w=3,p=2,u=1,y=new Float32Array(w*g*d),E=new Float32Array(p*g*d),M=new Float32Array(u*g*d);for(let D=0;D<d;D++){let Y=D%3*2/3-1,W=D>2?0:-1,x=[Y,W,0,Y+2/3,W,0,Y+2/3,W+1,0,Y,W,0,Y+2/3,W+1,0,Y,W+1,0];y.set(x,w*g*D),E.set(h,p*g*D);let Q=[D,D,D,D,D,D];M.set(Q,u*g*D)}let F=new Jt;F.setAttribute("position",new qt(y,w)),F.setAttribute("uv",new qt(E,p)),F.setAttribute("faceIndex",new qt(M,u)),e.push(F),i>gs&&i--}return{lodPlanes:e,sizeLods:t,sigmas:A}}function ch(n,e,t){let A=new xA(n,e,t);return A.texture.mapping=hr,A.texture.name="PMREM.cubeUv",A.scissorTest=!0,A}function Ea(n,e,t,A,i){n.viewport.set(e,t,A,i),n.scissor.set(e,t,A,i)}function R0(n,e,t){let A=new Float32Array(xi),i=new J(0,1,0);return new _t({name:"SphericalGaussianBlur",defines:{n:xi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:A},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:fc(),fragmentShader:`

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
		`,blending:sn,depthTest:!1,depthWrite:!1})}function fh(){return new _t({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fc(),fragmentShader:`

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
		`,blending:sn,depthTest:!1,depthWrite:!1})}function hh(){return new _t({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:sn,depthTest:!1,depthWrite:!1})}function fc(){return`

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
	`}function D0(n){let e=new WeakMap,t=null;function A(o){if(o&&o.isTexture){let l=o.mapping,a=l===zo||l===ko,c=l===vi||l===Ii;if(a||c){let f=e.get(o),h=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new Qa(n)),f=a?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{let d=o.image;return a&&d&&d.height>0||c&&d&&i(d)?(t===null&&(t=new Qa(n)),f=a?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",s),f.texture):null}}}return o}function i(o){let l=0,a=6;for(let c=0;c<a;c++)o[c]!==void 0&&l++;return l===a}function s(o){let l=o.target;l.removeEventListener("dispose",s);let a=e.get(l);a!==void 0&&(e.delete(l),a.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:A,dispose:r}}function U0(n){let e={};function t(A){if(e[A]!==void 0)return e[A];let i;switch(A){case"WEBGL_depth_texture":i=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=n.getExtension(A)}return e[A]=i,i}return{has:function(A){return t(A)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(A){let i=t(A);return i===null&&As("THREE.WebGLRenderer: "+A+" extension not supported."),i}}}function F0(n,e,t,A){let i={},s=new WeakMap;function r(f){let h=f.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",r),delete i[h.id];let d=s.get(h);d&&(e.remove(d),s.delete(h)),A.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(f,h){return i[h.id]===!0||(h.addEventListener("dispose",r),i[h.id]=!0,t.memory.geometries++),h}function l(f){let h=f.attributes;for(let d in h)e.update(h[d],n.ARRAY_BUFFER)}function a(f){let h=[],d=f.index,g=f.attributes.position,w=0;if(d!==null){let y=d.array;w=d.version;for(let E=0,M=y.length;E<M;E+=3){let F=y[E+0],D=y[E+1],Y=y[E+2];h.push(F,D,D,Y,Y,F)}}else if(g!==void 0){let y=g.array;w=g.version;for(let E=0,M=y.length/3-1;E<M;E+=3){let F=E+0,D=E+1,Y=E+2;h.push(F,D,D,Y,Y,F)}}else return;let p=new(Hl(h)?Ys:Xs)(h,1);p.version=w;let u=s.get(f);u&&e.remove(u),s.set(f,p)}function c(f){let h=s.get(f);if(h){let d=f.index;d!==null&&h.version<d.version&&a(f)}else a(f);return s.get(f)}return{get:o,update:l,getWireframeAttribute:c}}function L0(n,e,t){let A;function i(h){A=h}let s,r;function o(h){s=h.type,r=h.bytesPerElement}function l(h,d){n.drawElements(A,d,s,h*r),t.update(d,A,1)}function a(h,d,g){g!==0&&(n.drawElementsInstanced(A,d,s,h*r,g),t.update(d,A,g))}function c(h,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(A,d,0,s,h,0,g);let p=0;for(let u=0;u<g;u++)p+=d[u];t.update(p,A,1)}function f(h,d,g,w){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let u=0;u<h.length;u++)a(h[u]/r,d[u],w[u]);else{p.multiDrawElementsInstancedWEBGL(A,d,0,s,h,0,w,0,g);let u=0;for(let y=0;y<g;y++)u+=d[y]*w[y];t.update(u,A,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=a,this.renderMultiDraw=c,this.renderMultiDrawInstances=f}function N0(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function A(s,r,o){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:A}}function z0(n,e,t){let A=new WeakMap,i=new Nt;function s(r,o,l){let a=r.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=c!==void 0?c.length:0,h=A.get(o);if(h===void 0||h.count!==f){let x=function(){Y.dispose(),A.delete(o),o.removeEventListener("dispose",x)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,w=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],E=0;d===!0&&(E=1),g===!0&&(E=2),w===!0&&(E=3);let M=o.attributes.position.count*E,F=1;M>e.maxTextureSize&&(F=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let D=new Float32Array(M*F*4*f),Y=new Vs(D,M,F,f);Y.type=un,Y.needsUpdate=!0;let W=E*4;for(let Q=0;Q<f;Q++){let k=p[Q],ee=u[Q],ae=y[Q],fe=M*F*4*Q;for(let ue=0;ue<k.count;ue++){let le=ue*W;d===!0&&(i.fromBufferAttribute(k,ue),D[fe+le+0]=i.x,D[fe+le+1]=i.y,D[fe+le+2]=i.z,D[fe+le+3]=0),g===!0&&(i.fromBufferAttribute(ee,ue),D[fe+le+4]=i.x,D[fe+le+5]=i.y,D[fe+le+6]=i.z,D[fe+le+7]=0),w===!0&&(i.fromBufferAttribute(ae,ue),D[fe+le+8]=i.x,D[fe+le+9]=i.y,D[fe+le+10]=i.z,D[fe+le+11]=ae.itemSize===4?i.w:1)}}h={count:f,texture:Y,size:new Le(M,F)},A.set(o,h),o.addEventListener("dispose",x)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let d=0;for(let w=0;w<a.length;w++)d+=a[w];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",a)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function k0(n,e,t,A){let i=new WeakMap;function s(l){let a=A.render.frame,c=l.geometry,f=e.get(l,c);if(i.get(f)!==a&&(e.update(f),i.set(f,a)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==a&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),i.set(l,a))),l.isSkinnedMesh){let h=l.skeleton;i.get(h)!==a&&(h.update(),i.set(h,a))}return f}function r(){i=new WeakMap}function o(l){let a=l.target;a.removeEventListener("dispose",o),t.remove(a.instanceMatrix),a.instanceColor!==null&&t.remove(a.instanceColor)}return{update:s,dispose:r}}var Ph=new bA,uh=new hi(1,1),Rh=new Vs,Dh=new ao,Uh=new Js,dh=[],ph=[],gh=new Float32Array(16),mh=new Float32Array(9),wh=new Float32Array(4);function ws(n,e,t){let A=n[0];if(A<=0||A>0)return n;let i=e*t,s=dh[i];if(s===void 0&&(s=new Float32Array(i),dh[i]=s),e!==0){A.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=t,n[r].toArray(s,o)}return s}function $t(n,e){if(n.length!==e.length)return!1;for(let t=0,A=n.length;t<A;t++)if(n[t]!==e[t])return!1;return!0}function eA(n,e){for(let t=0,A=e.length;t<A;t++)n[t]=e[t]}function xa(n,e){let t=ph[e];t===void 0&&(t=new Int32Array(e),ph[e]=t);for(let A=0;A!==e;++A)t[A]=n.allocateTextureUnit();return t}function W0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function V0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2fv(this.addr,e),eA(t,e)}}function O0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;n.uniform3fv(this.addr,e),eA(t,e)}}function X0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4fv(this.addr,e),eA(t,e)}}function Y0(n,e){let t=this.cache,A=e.elements;if(A===void 0){if($t(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),eA(t,e)}else{if($t(t,A))return;wh.set(A),n.uniformMatrix2fv(this.addr,!1,wh),eA(t,A)}}function H0(n,e){let t=this.cache,A=e.elements;if(A===void 0){if($t(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),eA(t,e)}else{if($t(t,A))return;mh.set(A),n.uniformMatrix3fv(this.addr,!1,mh),eA(t,A)}}function J0(n,e){let t=this.cache,A=e.elements;if(A===void 0){if($t(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),eA(t,e)}else{if($t(t,A))return;gh.set(A),n.uniformMatrix4fv(this.addr,!1,gh),eA(t,A)}}function q0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function G0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2iv(this.addr,e),eA(t,e)}}function Z0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;n.uniform3iv(this.addr,e),eA(t,e)}}function j0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4iv(this.addr,e),eA(t,e)}}function K0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function _0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2uiv(this.addr,e),eA(t,e)}}function $0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;n.uniform3uiv(this.addr,e),eA(t,e)}}function em(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4uiv(this.addr,e),eA(t,e)}}function tm(n,e,t){let A=this.cache,i=t.allocateTextureUnit();A[0]!==i&&(n.uniform1i(this.addr,i),A[0]=i);let s;this.type===n.SAMPLER_2D_SHADOW?(uh.compareFunction=Ol,s=uh):s=Ph,t.setTexture2D(e||s,i)}function Am(n,e,t){let A=this.cache,i=t.allocateTextureUnit();A[0]!==i&&(n.uniform1i(this.addr,i),A[0]=i),t.setTexture3D(e||Dh,i)}function nm(n,e,t){let A=this.cache,i=t.allocateTextureUnit();A[0]!==i&&(n.uniform1i(this.addr,i),A[0]=i),t.setTextureCube(e||Uh,i)}function im(n,e,t){let A=this.cache,i=t.allocateTextureUnit();A[0]!==i&&(n.uniform1i(this.addr,i),A[0]=i),t.setTexture2DArray(e||Rh,i)}function sm(n){switch(n){case 5126:return W0;case 35664:return V0;case 35665:return O0;case 35666:return X0;case 35674:return Y0;case 35675:return H0;case 35676:return J0;case 5124:case 35670:return q0;case 35667:case 35671:return G0;case 35668:case 35672:return Z0;case 35669:case 35673:return j0;case 5125:return K0;case 36294:return _0;case 36295:return $0;case 36296:return em;case 35678:case 36198:case 36298:case 36306:case 35682:return tm;case 35679:case 36299:case 36307:return Am;case 35680:case 36300:case 36308:case 36293:return nm;case 36289:case 36303:case 36311:case 36292:return im}}function rm(n,e){n.uniform1fv(this.addr,e)}function om(n,e){let t=ws(e,this.size,2);n.uniform2fv(this.addr,t)}function am(n,e){let t=ws(e,this.size,3);n.uniform3fv(this.addr,t)}function lm(n,e){let t=ws(e,this.size,4);n.uniform4fv(this.addr,t)}function cm(n,e){let t=ws(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function fm(n,e){let t=ws(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function hm(n,e){let t=ws(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function um(n,e){n.uniform1iv(this.addr,e)}function dm(n,e){n.uniform2iv(this.addr,e)}function pm(n,e){n.uniform3iv(this.addr,e)}function gm(n,e){n.uniform4iv(this.addr,e)}function mm(n,e){n.uniform1uiv(this.addr,e)}function wm(n,e){n.uniform2uiv(this.addr,e)}function Mm(n,e){n.uniform3uiv(this.addr,e)}function vm(n,e){n.uniform4uiv(this.addr,e)}function Im(n,e,t){let A=this.cache,i=e.length,s=xa(t,i);$t(A,s)||(n.uniform1iv(this.addr,s),eA(A,s));for(let r=0;r!==i;++r)t.setTexture2D(e[r]||Ph,s[r])}function Em(n,e,t){let A=this.cache,i=e.length,s=xa(t,i);$t(A,s)||(n.uniform1iv(this.addr,s),eA(A,s));for(let r=0;r!==i;++r)t.setTexture3D(e[r]||Dh,s[r])}function ym(n,e,t){let A=this.cache,i=e.length,s=xa(t,i);$t(A,s)||(n.uniform1iv(this.addr,s),eA(A,s));for(let r=0;r!==i;++r)t.setTextureCube(e[r]||Uh,s[r])}function Qm(n,e,t){let A=this.cache,i=e.length,s=xa(t,i);$t(A,s)||(n.uniform1iv(this.addr,s),eA(A,s));for(let r=0;r!==i;++r)t.setTexture2DArray(e[r]||Rh,s[r])}function bm(n){switch(n){case 5126:return rm;case 35664:return om;case 35665:return am;case 35666:return lm;case 35674:return cm;case 35675:return fm;case 35676:return hm;case 5124:case 35670:return um;case 35667:case 35671:return dm;case 35668:case 35672:return pm;case 35669:case 35673:return gm;case 5125:return mm;case 36294:return wm;case 36295:return Mm;case 36296:return vm;case 35678:case 36198:case 36298:case 36306:case 35682:return Im;case 35679:case 36299:case 36307:return Em;case 35680:case 36300:case 36308:case 36293:return ym;case 36289:case 36303:case 36311:case 36292:return Qm}}var nc=class{constructor(e,t,A){this.id=e,this.addr=A,this.cache=[],this.type=t.type,this.setValue=sm(t.type)}},ic=class{constructor(e,t,A){this.id=e,this.addr=A,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=bm(t.type)}},sc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,A){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(e,t[o.id],A)}}},Ac=/(\w+)(\])?(\[|\.)?/g;function Mh(n,e){n.seq.push(e),n.map[e.id]=e}function xm(n,e,t){let A=n.name,i=A.length;for(Ac.lastIndex=0;;){let s=Ac.exec(A),r=Ac.lastIndex,o=s[1],l=s[2]==="]",a=s[3];if(l&&(o=o|0),a===void 0||a==="["&&r+2===i){Mh(t,a===void 0?new nc(o,n,e):new ic(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new sc(o),Mh(t,f)),t=f}}}var ms=class{constructor(e,t){this.seq=[],this.map={};let A=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<A;++i){let s=e.getActiveUniform(t,i),r=e.getUniformLocation(t,s.name);xm(s,r,this)}}setValue(e,t,A,i){let s=this.map[t];s!==void 0&&s.setValue(e,A,i)}setOptional(e,t,A){let i=t[A];i!==void 0&&this.setValue(e,A,i)}static upload(e,t,A,i){for(let s=0,r=t.length;s!==r;++s){let o=t[s],l=A[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let A=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];r.id in t&&A.push(r)}return A}};function vh(n,e,t){let A=n.createShader(e);return n.shaderSource(A,t),n.compileShader(A),A}var Cm=37297,Sm=0;function Bm(n,e){let t=n.split(`
`),A=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let r=i;r<s;r++){let o=r+1;A.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return A.join(`
`)}var Ih=new Qt;function Tm(n){Ut._getMatrix(Ih,Ut.workingColorSpace,n);let e=`mat3( ${Ih.elements.map(t=>t.toFixed(4))} )`;switch(Ut.getTransfer(n)){case zs:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Eh(n,e,t){let A=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(A&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Bm(n.getShaderSource(e),o)}else return s}function Pm(n,e){let t=Tm(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Rm(n,e){let t;switch(e){case Ff:t="Linear";break;case Lf:t="Reinhard";break;case Nf:t="Cineon";break;case zf:t="ACESFilmic";break;case Wf:t="AgX";break;case Vf:t="Neutral";break;case kf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ya=new J;function Dm(){Ut.getLuminanceCoefficients(ya);let n=ya.x.toFixed(4),e=ya.y.toFixed(4),t=ya.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Um(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vr).join(`
`)}function Fm(n){let e=[];for(let t in n){let A=n[t];A!==!1&&e.push("#define "+t+" "+A)}return e.join(`
`)}function Lm(n,e){let t={},A=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let i=0;i<A;i++){let s=n.getActiveAttrib(e,i),r=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[r]={type:s.type,location:n.getAttribLocation(e,r),locationSize:o}}return t}function vr(n){return n!==""}function yh(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Qh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Nm=/^[ \t]*#include +<([\w\d./]+)>/gm;function rc(n){return n.replace(Nm,km)}var zm=new Map;function km(n,e){let t=Ct[e];if(t===void 0){let A=zm.get(e);if(A!==void 0)t=Ct[A],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,A);else throw new Error("Can not resolve #include <"+e+">")}return rc(t)}var Wm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bh(n){return n.replace(Wm,Vm)}function Vm(n,e,t,A){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=A.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function xh(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Om(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===fr?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===df?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===hn&&(e="SHADOWMAP_TYPE_VSM"),e}function Xm(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case vi:case Ii:e="ENVMAP_TYPE_CUBE";break;case hr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ym(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ii:e="ENVMAP_MODE_REFRACTION";break}return e}function Hm(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case No:e="ENVMAP_BLENDING_MULTIPLY";break;case Df:e="ENVMAP_BLENDING_MIX";break;case Uf:e="ENVMAP_BLENDING_ADD";break}return e}function Jm(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,A=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:A,maxMip:t}}function qm(n,e,t,A){let i=n.getContext(),s=t.defines,r=t.vertexShader,o=t.fragmentShader,l=Om(t),a=Xm(t),c=Ym(t),f=Hm(t),h=Jm(t),d=Um(t),g=Fm(s),w=i.createProgram(),p,u,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(vr).join(`
`),p.length>0&&(p+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(vr).join(`
`),u.length>0&&(u+=`
`)):(p=[xh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vr).join(`
`),u=[xh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+a:"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Tn?"#define TONE_MAPPING":"",t.toneMapping!==Tn?Ct.tonemapping_pars_fragment:"",t.toneMapping!==Tn?Rm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ct.colorspace_pars_fragment,Pm("linearToOutputTexel",t.outputColorSpace),Dm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(vr).join(`
`)),r=rc(r),r=yh(r,t),r=Qh(r,t),o=rc(o),o=yh(o,t),o=Qh(o,t),r=bh(r),o=bh(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,u=["#define varying in",t.glslVersion===Xl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Xl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let E=y+p+r,M=y+u+o,F=vh(i,i.VERTEX_SHADER,E),D=vh(i,i.FRAGMENT_SHADER,M);i.attachShader(w,F),i.attachShader(w,D),t.index0AttributeName!==void 0?i.bindAttribLocation(w,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(w,0,"position"),i.linkProgram(w);function Y(k){if(n.debug.checkShaderErrors){let ee=i.getProgramInfoLog(w)||"",ae=i.getShaderInfoLog(F)||"",fe=i.getShaderInfoLog(D)||"",ue=ee.trim(),le=ae.trim(),Te=fe.trim(),pe=!0,Oe=!0;if(i.getProgramParameter(w,i.LINK_STATUS)===!1)if(pe=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(i,w,F,D);else{let qe=Eh(i,F,"vertex"),$e=Eh(i,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(w,i.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+ue+`
`+qe+`
`+$e)}else ue!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ue):(le===""||Te==="")&&(Oe=!1);Oe&&(k.diagnostics={runnable:pe,programLog:ue,vertexShader:{log:le,prefix:p},fragmentShader:{log:Te,prefix:u}})}i.deleteShader(F),i.deleteShader(D),W=new ms(i,w),x=Lm(i,w)}let W;this.getUniforms=function(){return W===void 0&&Y(this),W};let x;this.getAttributes=function(){return x===void 0&&Y(this),x};let Q=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Q===!1&&(Q=i.getProgramParameter(w,Cm)),Q},this.destroy=function(){A.releaseStatesOfProgram(this),i.deleteProgram(w),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Sm++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=F,this.fragmentShader=D,this}var Gm=0,oc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,A=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(A),r=this._getShaderCacheForMaterial(e);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let A of t)A.usedTimes--,A.usedTimes===0&&this.shaderCache.delete(A.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,A=t.get(e);return A===void 0&&(A=new Set,t.set(e,A)),A}_getShaderStage(e){let t=this.shaderCache,A=t.get(e);return A===void 0&&(A=new ac(e),t.set(e,A)),A}},ac=class{constructor(e){this.id=Gm++,this.code=e,this.usedTimes=0}};function Zm(n,e,t,A,i,s,r){let o=new is,l=new oc,a=new Set,c=[],f=i.logarithmicDepthBuffer,h=i.vertexTextures,d=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(x){return a.add(x),x===0?"uv":`uv${x}`}function p(x,Q,k,ee,ae){let fe=ee.fog,ue=ae.geometry,le=x.isMeshStandardMaterial?ee.environment:null,Te=(x.isMeshStandardMaterial?t:e).get(x.envMap||le),pe=Te&&Te.mapping===hr?Te.image.height:null,Oe=g[x.type];x.precision!==null&&(d=i.getMaxPrecision(x.precision),d!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));let qe=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,$e=qe!==void 0?qe.length:0,ut=0;ue.morphAttributes.position!==void 0&&(ut=1),ue.morphAttributes.normal!==void 0&&(ut=2),ue.morphAttributes.color!==void 0&&(ut=3);let wt,Mt,de,ne;if(Oe){let te=IA[Oe];wt=te.vertexShader,Mt=te.fragmentShader}else wt=x.vertexShader,Mt=x.fragmentShader,l.update(x),de=l.getVertexShaderID(x),ne=l.getFragmentShaderID(x);let re=n.getRenderTarget(),We=n.state.buffers.depth.getReversed(),et=ae.isInstancedMesh===!0,Re=ae.isBatchedMesh===!0,ct=!!x.map,St=!!x.matcap,X=!!Te,ce=!!x.aoMap,xe=!!x.lightMap,Ie=!!x.bumpMap,ye=!!x.normalMap,Ne=!!x.displacementMap,Se=!!x.emissiveMap,Ve=!!x.metalnessMap,mt=!!x.roughnessMap,nt=x.anisotropy>0,B=x.clearcoat>0,I=x.dispersion>0,ie=x.iridescence>0,he=x.sheen>0,Be=x.transmission>0,ge=nt&&!!x.anisotropyMap,tt=B&&!!x.clearcoatMap,ze=B&&!!x.clearcoatNormalMap,b=B&&!!x.clearcoatRoughnessMap,G=ie&&!!x.iridescenceMap,U=ie&&!!x.iridescenceThicknessMap,R=he&&!!x.sheenColorMap,z=he&&!!x.sheenRoughnessMap,V=!!x.specularMap,S=!!x.specularColorMap,N=!!x.specularIntensityMap,m=Be&&!!x.transmissionMap,C=Be&&!!x.thicknessMap,L=!!x.gradientMap,O=!!x.alphaMap,H=x.alphaTest>0,T=!!x.alphaHash,K=!!x.extensions,Ae=Tn;x.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(Ae=n.toneMapping);let P={shaderID:Oe,shaderType:x.type,shaderName:x.name,vertexShader:wt,fragmentShader:Mt,defines:x.defines,customVertexShaderID:de,customFragmentShaderID:ne,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:Re,batchingColor:Re&&ae._colorsTexture!==null,instancing:et,instancingColor:et&&ae.instanceColor!==null,instancingMorph:et&&ae.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:re===null?n.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:fi,alphaToCoverage:!!x.alphaToCoverage,map:ct,matcap:St,envMap:X,envMapMode:X&&Te.mapping,envMapCubeUVHeight:pe,aoMap:ce,lightMap:xe,bumpMap:Ie,normalMap:ye,displacementMap:h&&Ne,emissiveMap:Se,normalMapObjectSpace:ye&&x.normalMapType===Hf,normalMapTangentSpace:ye&&x.normalMapType===Vl,metalnessMap:Ve,roughnessMap:mt,anisotropy:nt,anisotropyMap:ge,clearcoat:B,clearcoatMap:tt,clearcoatNormalMap:ze,clearcoatRoughnessMap:b,dispersion:I,iridescence:ie,iridescenceMap:G,iridescenceThicknessMap:U,sheen:he,sheenColorMap:R,sheenRoughnessMap:z,specularMap:V,specularColorMap:S,specularIntensityMap:N,transmission:Be,transmissionMap:m,thicknessMap:C,gradientMap:L,opaque:x.transparent===!1&&x.blending===li&&x.alphaToCoverage===!1,alphaMap:O,alphaTest:H,alphaHash:T,combine:x.combine,mapUv:ct&&w(x.map.channel),aoMapUv:ce&&w(x.aoMap.channel),lightMapUv:xe&&w(x.lightMap.channel),bumpMapUv:Ie&&w(x.bumpMap.channel),normalMapUv:ye&&w(x.normalMap.channel),displacementMapUv:Ne&&w(x.displacementMap.channel),emissiveMapUv:Se&&w(x.emissiveMap.channel),metalnessMapUv:Ve&&w(x.metalnessMap.channel),roughnessMapUv:mt&&w(x.roughnessMap.channel),anisotropyMapUv:ge&&w(x.anisotropyMap.channel),clearcoatMapUv:tt&&w(x.clearcoatMap.channel),clearcoatNormalMapUv:ze&&w(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:b&&w(x.clearcoatRoughnessMap.channel),iridescenceMapUv:G&&w(x.iridescenceMap.channel),iridescenceThicknessMapUv:U&&w(x.iridescenceThicknessMap.channel),sheenColorMapUv:R&&w(x.sheenColorMap.channel),sheenRoughnessMapUv:z&&w(x.sheenRoughnessMap.channel),specularMapUv:V&&w(x.specularMap.channel),specularColorMapUv:S&&w(x.specularColorMap.channel),specularIntensityMapUv:N&&w(x.specularIntensityMap.channel),transmissionMapUv:m&&w(x.transmissionMap.channel),thicknessMapUv:C&&w(x.thicknessMap.channel),alphaMapUv:O&&w(x.alphaMap.channel),vertexTangents:!!ue.attributes.tangent&&(ye||nt),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,pointsUvs:ae.isPoints===!0&&!!ue.attributes.uv&&(ct||O),fog:!!fe,useFog:x.fog===!0,fogExp2:!!fe&&fe.isFogExp2,flatShading:x.flatShading===!0&&x.wireframe===!1,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:We,skinning:ae.isSkinnedMesh===!0,morphTargets:ue.morphAttributes.position!==void 0,morphNormals:ue.morphAttributes.normal!==void 0,morphColors:ue.morphAttributes.color!==void 0,morphTargetsCount:$e,morphTextureStride:ut,numDirLights:Q.directional.length,numPointLights:Q.point.length,numSpotLights:Q.spot.length,numSpotLightMaps:Q.spotLightMap.length,numRectAreaLights:Q.rectArea.length,numHemiLights:Q.hemi.length,numDirLightShadows:Q.directionalShadowMap.length,numPointLightShadows:Q.pointShadowMap.length,numSpotLightShadows:Q.spotShadowMap.length,numSpotLightShadowsWithMaps:Q.numSpotLightShadowsWithMaps,numLightProbes:Q.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&k.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ae,decodeVideoTexture:ct&&x.map.isVideoTexture===!0&&Ut.getTransfer(x.map.colorSpace)===Lt,decodeVideoTextureEmissive:Se&&x.emissiveMap.isVideoTexture===!0&&Ut.getTransfer(x.emissiveMap.colorSpace)===Lt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===GA,flipSided:x.side===vA,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:K&&x.extensions.clipCullDistance===!0&&A.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(K&&x.extensions.multiDraw===!0||Re)&&A.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:A.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return P.vertexUv1s=a.has(1),P.vertexUv2s=a.has(2),P.vertexUv3s=a.has(3),a.clear(),P}function u(x){let Q=[];if(x.shaderID?Q.push(x.shaderID):(Q.push(x.customVertexShaderID),Q.push(x.customFragmentShaderID)),x.defines!==void 0)for(let k in x.defines)Q.push(k),Q.push(x.defines[k]);return x.isRawShaderMaterial===!1&&(y(Q,x),E(Q,x),Q.push(n.outputColorSpace)),Q.push(x.customProgramCacheKey),Q.join()}function y(x,Q){x.push(Q.precision),x.push(Q.outputColorSpace),x.push(Q.envMapMode),x.push(Q.envMapCubeUVHeight),x.push(Q.mapUv),x.push(Q.alphaMapUv),x.push(Q.lightMapUv),x.push(Q.aoMapUv),x.push(Q.bumpMapUv),x.push(Q.normalMapUv),x.push(Q.displacementMapUv),x.push(Q.emissiveMapUv),x.push(Q.metalnessMapUv),x.push(Q.roughnessMapUv),x.push(Q.anisotropyMapUv),x.push(Q.clearcoatMapUv),x.push(Q.clearcoatNormalMapUv),x.push(Q.clearcoatRoughnessMapUv),x.push(Q.iridescenceMapUv),x.push(Q.iridescenceThicknessMapUv),x.push(Q.sheenColorMapUv),x.push(Q.sheenRoughnessMapUv),x.push(Q.specularMapUv),x.push(Q.specularColorMapUv),x.push(Q.specularIntensityMapUv),x.push(Q.transmissionMapUv),x.push(Q.thicknessMapUv),x.push(Q.combine),x.push(Q.fogExp2),x.push(Q.sizeAttenuation),x.push(Q.morphTargetsCount),x.push(Q.morphAttributeCount),x.push(Q.numDirLights),x.push(Q.numPointLights),x.push(Q.numSpotLights),x.push(Q.numSpotLightMaps),x.push(Q.numHemiLights),x.push(Q.numRectAreaLights),x.push(Q.numDirLightShadows),x.push(Q.numPointLightShadows),x.push(Q.numSpotLightShadows),x.push(Q.numSpotLightShadowsWithMaps),x.push(Q.numLightProbes),x.push(Q.shadowMapType),x.push(Q.toneMapping),x.push(Q.numClippingPlanes),x.push(Q.numClipIntersection),x.push(Q.depthPacking)}function E(x,Q){o.disableAll(),Q.supportsVertexTextures&&o.enable(0),Q.instancing&&o.enable(1),Q.instancingColor&&o.enable(2),Q.instancingMorph&&o.enable(3),Q.matcap&&o.enable(4),Q.envMap&&o.enable(5),Q.normalMapObjectSpace&&o.enable(6),Q.normalMapTangentSpace&&o.enable(7),Q.clearcoat&&o.enable(8),Q.iridescence&&o.enable(9),Q.alphaTest&&o.enable(10),Q.vertexColors&&o.enable(11),Q.vertexAlphas&&o.enable(12),Q.vertexUv1s&&o.enable(13),Q.vertexUv2s&&o.enable(14),Q.vertexUv3s&&o.enable(15),Q.vertexTangents&&o.enable(16),Q.anisotropy&&o.enable(17),Q.alphaHash&&o.enable(18),Q.batching&&o.enable(19),Q.dispersion&&o.enable(20),Q.batchingColor&&o.enable(21),Q.gradientMap&&o.enable(22),x.push(o.mask),o.disableAll(),Q.fog&&o.enable(0),Q.useFog&&o.enable(1),Q.flatShading&&o.enable(2),Q.logarithmicDepthBuffer&&o.enable(3),Q.reversedDepthBuffer&&o.enable(4),Q.skinning&&o.enable(5),Q.morphTargets&&o.enable(6),Q.morphNormals&&o.enable(7),Q.morphColors&&o.enable(8),Q.premultipliedAlpha&&o.enable(9),Q.shadowMapEnabled&&o.enable(10),Q.doubleSided&&o.enable(11),Q.flipSided&&o.enable(12),Q.useDepthPacking&&o.enable(13),Q.dithering&&o.enable(14),Q.transmission&&o.enable(15),Q.sheen&&o.enable(16),Q.opaque&&o.enable(17),Q.pointsUvs&&o.enable(18),Q.decodeVideoTexture&&o.enable(19),Q.decodeVideoTextureEmissive&&o.enable(20),Q.alphaToCoverage&&o.enable(21),x.push(o.mask)}function M(x){let Q=g[x.type],k;if(Q){let ee=IA[Q];k=Mr.clone(ee.uniforms)}else k=x.uniforms;return k}function F(x,Q){let k;for(let ee=0,ae=c.length;ee<ae;ee++){let fe=c[ee];if(fe.cacheKey===Q){k=fe,++k.usedTimes;break}}return k===void 0&&(k=new qm(n,Q,x,s),c.push(k)),k}function D(x){if(--x.usedTimes===0){let Q=c.indexOf(x);c[Q]=c[c.length-1],c.pop(),x.destroy()}}function Y(x){l.remove(x)}function W(){l.dispose()}return{getParameters:p,getProgramCacheKey:u,getUniforms:M,acquireProgram:F,releaseProgram:D,releaseShaderCache:Y,programs:c,dispose:W}}function jm(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function A(r){n.delete(r)}function i(r,o,l){n.get(r)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:A,update:i,dispose:s}}function Km(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Ch(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Sh(){let n=[],e=0,t=[],A=[],i=[];function s(){e=0,t.length=0,A.length=0,i.length=0}function r(f,h,d,g,w,p){let u=n[e];return u===void 0?(u={id:f.id,object:f,geometry:h,material:d,groupOrder:g,renderOrder:f.renderOrder,z:w,group:p},n[e]=u):(u.id=f.id,u.object=f,u.geometry=h,u.material=d,u.groupOrder=g,u.renderOrder=f.renderOrder,u.z=w,u.group=p),e++,u}function o(f,h,d,g,w,p){let u=r(f,h,d,g,w,p);d.transmission>0?A.push(u):d.transparent===!0?i.push(u):t.push(u)}function l(f,h,d,g,w,p){let u=r(f,h,d,g,w,p);d.transmission>0?A.unshift(u):d.transparent===!0?i.unshift(u):t.unshift(u)}function a(f,h){t.length>1&&t.sort(f||Km),A.length>1&&A.sort(h||Ch),i.length>1&&i.sort(h||Ch)}function c(){for(let f=e,h=n.length;f<h;f++){let d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:A,transparent:i,init:s,push:o,unshift:l,finish:c,sort:a}}function _m(){let n=new WeakMap;function e(A,i){let s=n.get(A),r;return s===void 0?(r=new Sh,n.set(A,[r])):i>=s.length?(r=new Sh,s.push(r)):r=s[i],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function $m(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new J,color:new bt};break;case"SpotLight":t={position:new J,direction:new J,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new J,color:new bt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new J,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":t={color:new bt,position:new J,halfWidth:new J,halfHeight:new J};break}return n[e.id]=t,t}}}function e1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var t1=0;function A1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function n1(n){let e=new $m,t=e1(),A={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let a=0;a<9;a++)A.probe.push(new J);let i=new J,s=new Vt,r=new Vt;function o(a){let c=0,f=0,h=0;for(let x=0;x<9;x++)A.probe[x].set(0,0,0);let d=0,g=0,w=0,p=0,u=0,y=0,E=0,M=0,F=0,D=0,Y=0;a.sort(A1);for(let x=0,Q=a.length;x<Q;x++){let k=a[x],ee=k.color,ae=k.intensity,fe=k.distance,ue=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)c+=ee.r*ae,f+=ee.g*ae,h+=ee.b*ae;else if(k.isLightProbe){for(let le=0;le<9;le++)A.probe[le].addScaledVector(k.sh.coefficients[le],ae);Y++}else if(k.isDirectionalLight){let le=e.get(k);if(le.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let Te=k.shadow,pe=t.get(k);pe.shadowIntensity=Te.intensity,pe.shadowBias=Te.bias,pe.shadowNormalBias=Te.normalBias,pe.shadowRadius=Te.radius,pe.shadowMapSize=Te.mapSize,A.directionalShadow[d]=pe,A.directionalShadowMap[d]=ue,A.directionalShadowMatrix[d]=k.shadow.matrix,y++}A.directional[d]=le,d++}else if(k.isSpotLight){let le=e.get(k);le.position.setFromMatrixPosition(k.matrixWorld),le.color.copy(ee).multiplyScalar(ae),le.distance=fe,le.coneCos=Math.cos(k.angle),le.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),le.decay=k.decay,A.spot[w]=le;let Te=k.shadow;if(k.map&&(A.spotLightMap[F]=k.map,F++,Te.updateMatrices(k),k.castShadow&&D++),A.spotLightMatrix[w]=Te.matrix,k.castShadow){let pe=t.get(k);pe.shadowIntensity=Te.intensity,pe.shadowBias=Te.bias,pe.shadowNormalBias=Te.normalBias,pe.shadowRadius=Te.radius,pe.shadowMapSize=Te.mapSize,A.spotShadow[w]=pe,A.spotShadowMap[w]=ue,M++}w++}else if(k.isRectAreaLight){let le=e.get(k);le.color.copy(ee).multiplyScalar(ae),le.halfWidth.set(k.width*.5,0,0),le.halfHeight.set(0,k.height*.5,0),A.rectArea[p]=le,p++}else if(k.isPointLight){let le=e.get(k);if(le.color.copy(k.color).multiplyScalar(k.intensity),le.distance=k.distance,le.decay=k.decay,k.castShadow){let Te=k.shadow,pe=t.get(k);pe.shadowIntensity=Te.intensity,pe.shadowBias=Te.bias,pe.shadowNormalBias=Te.normalBias,pe.shadowRadius=Te.radius,pe.shadowMapSize=Te.mapSize,pe.shadowCameraNear=Te.camera.near,pe.shadowCameraFar=Te.camera.far,A.pointShadow[g]=pe,A.pointShadowMap[g]=ue,A.pointShadowMatrix[g]=k.shadow.matrix,E++}A.point[g]=le,g++}else if(k.isHemisphereLight){let le=e.get(k);le.skyColor.copy(k.color).multiplyScalar(ae),le.groundColor.copy(k.groundColor).multiplyScalar(ae),A.hemi[u]=le,u++}}p>0&&(n.has("OES_texture_float_linear")===!0?(A.rectAreaLTC1=Ze.LTC_FLOAT_1,A.rectAreaLTC2=Ze.LTC_FLOAT_2):(A.rectAreaLTC1=Ze.LTC_HALF_1,A.rectAreaLTC2=Ze.LTC_HALF_2)),A.ambient[0]=c,A.ambient[1]=f,A.ambient[2]=h;let W=A.hash;(W.directionalLength!==d||W.pointLength!==g||W.spotLength!==w||W.rectAreaLength!==p||W.hemiLength!==u||W.numDirectionalShadows!==y||W.numPointShadows!==E||W.numSpotShadows!==M||W.numSpotMaps!==F||W.numLightProbes!==Y)&&(A.directional.length=d,A.spot.length=w,A.rectArea.length=p,A.point.length=g,A.hemi.length=u,A.directionalShadow.length=y,A.directionalShadowMap.length=y,A.pointShadow.length=E,A.pointShadowMap.length=E,A.spotShadow.length=M,A.spotShadowMap.length=M,A.directionalShadowMatrix.length=y,A.pointShadowMatrix.length=E,A.spotLightMatrix.length=M+F-D,A.spotLightMap.length=F,A.numSpotLightShadowsWithMaps=D,A.numLightProbes=Y,W.directionalLength=d,W.pointLength=g,W.spotLength=w,W.rectAreaLength=p,W.hemiLength=u,W.numDirectionalShadows=y,W.numPointShadows=E,W.numSpotShadows=M,W.numSpotMaps=F,W.numLightProbes=Y,A.version=t1++)}function l(a,c){let f=0,h=0,d=0,g=0,w=0,p=c.matrixWorldInverse;for(let u=0,y=a.length;u<y;u++){let E=a[u];if(E.isDirectionalLight){let M=A.directional[f];M.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(p),f++}else if(E.isSpotLight){let M=A.spot[d];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(p),d++}else if(E.isRectAreaLight){let M=A.rectArea[g];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(p),r.identity(),s.copy(E.matrixWorld),s.premultiply(p),r.extractRotation(s),M.halfWidth.set(E.width*.5,0,0),M.halfHeight.set(0,E.height*.5,0),M.halfWidth.applyMatrix4(r),M.halfHeight.applyMatrix4(r),g++}else if(E.isPointLight){let M=A.point[h];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(p),h++}else if(E.isHemisphereLight){let M=A.hemi[w];M.direction.setFromMatrixPosition(E.matrixWorld),M.direction.transformDirection(p),w++}}}return{setup:o,setupView:l,state:A}}function Bh(n){let e=new n1(n),t=[],A=[];function i(c){a.camera=c,t.length=0,A.length=0}function s(c){t.push(c)}function r(c){A.push(c)}function o(){e.setup(t)}function l(c){e.setupView(t,c)}let a={lightsArray:t,shadowsArray:A,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:a,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:r}}function i1(n){let e=new WeakMap;function t(i,s=0){let r=e.get(i),o;return r===void 0?(o=new Bh(n),e.set(i,[o])):s>=r.length?(o=new Bh(n),r.push(o)):o=r[s],o}function A(){e=new WeakMap}return{get:t,dispose:A}}var s1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,r1=`uniform sampler2D shadow_pass;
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
}`;function o1(n,e,t){let A=new rs,i=new Le,s=new Le,r=new Nt,o=new wo({depthPacking:Yf}),l=new Mo,a={},c=t.maxTextureSize,f={[bn]:vA,[vA]:bn,[GA]:GA},h=new _t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:s1,fragmentShader:r1}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let g=new Jt;g.setAttribute("position",new qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new Xt(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fr;let u=this.type;this.render=function(D,Y,W){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||D.length===0)return;let x=n.getRenderTarget(),Q=n.getActiveCubeFace(),k=n.getActiveMipmapLevel(),ee=n.state;ee.setBlending(sn),ee.buffers.depth.getReversed()===!0?ee.buffers.color.setClear(0,0,0,0):ee.buffers.color.setClear(1,1,1,1),ee.buffers.depth.setTest(!0),ee.setScissorTest(!1);let ae=u!==hn&&this.type===hn,fe=u===hn&&this.type!==hn;for(let ue=0,le=D.length;ue<le;ue++){let Te=D[ue],pe=Te.shadow;if(pe===void 0){console.warn("THREE.WebGLShadowMap:",Te,"has no shadow.");continue}if(pe.autoUpdate===!1&&pe.needsUpdate===!1)continue;i.copy(pe.mapSize);let Oe=pe.getFrameExtents();if(i.multiply(Oe),s.copy(pe.mapSize),(i.x>c||i.y>c)&&(i.x>c&&(s.x=Math.floor(c/Oe.x),i.x=s.x*Oe.x,pe.mapSize.x=s.x),i.y>c&&(s.y=Math.floor(c/Oe.y),i.y=s.y*Oe.y,pe.mapSize.y=s.y)),pe.map===null||ae===!0||fe===!0){let $e=this.type!==hn?{minFilter:HA,magFilter:HA}:{};pe.map!==null&&pe.map.dispose(),pe.map=new xA(i.x,i.y,$e),pe.map.texture.name=Te.name+".shadowMap",pe.camera.updateProjectionMatrix()}n.setRenderTarget(pe.map),n.clear();let qe=pe.getViewportCount();for(let $e=0;$e<qe;$e++){let ut=pe.getViewport($e);r.set(s.x*ut.x,s.y*ut.y,s.x*ut.z,s.y*ut.w),ee.viewport(r),pe.updateMatrices(Te,$e),A=pe.getFrustum(),M(Y,W,pe.camera,Te,this.type)}pe.isPointLightShadow!==!0&&this.type===hn&&y(pe,W),pe.needsUpdate=!1}u=this.type,p.needsUpdate=!1,n.setRenderTarget(x,Q,k)};function y(D,Y){let W=e.update(w);h.defines.VSM_SAMPLES!==D.blurSamples&&(h.defines.VSM_SAMPLES=D.blurSamples,d.defines.VSM_SAMPLES=D.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new xA(i.x,i.y)),h.uniforms.shadow_pass.value=D.map.texture,h.uniforms.resolution.value=D.mapSize,h.uniforms.radius.value=D.radius,n.setRenderTarget(D.mapPass),n.clear(),n.renderBufferDirect(Y,null,W,h,w,null),d.uniforms.shadow_pass.value=D.mapPass.texture,d.uniforms.resolution.value=D.mapSize,d.uniforms.radius.value=D.radius,n.setRenderTarget(D.map),n.clear(),n.renderBufferDirect(Y,null,W,d,w,null)}function E(D,Y,W,x){let Q=null,k=W.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(k!==void 0)Q=k;else if(Q=W.isPointLight===!0?l:o,n.localClippingEnabled&&Y.clipShadows===!0&&Array.isArray(Y.clippingPlanes)&&Y.clippingPlanes.length!==0||Y.displacementMap&&Y.displacementScale!==0||Y.alphaMap&&Y.alphaTest>0||Y.map&&Y.alphaTest>0||Y.alphaToCoverage===!0){let ee=Q.uuid,ae=Y.uuid,fe=a[ee];fe===void 0&&(fe={},a[ee]=fe);let ue=fe[ae];ue===void 0&&(ue=Q.clone(),fe[ae]=ue,Y.addEventListener("dispose",F)),Q=ue}if(Q.visible=Y.visible,Q.wireframe=Y.wireframe,x===hn?Q.side=Y.shadowSide!==null?Y.shadowSide:Y.side:Q.side=Y.shadowSide!==null?Y.shadowSide:f[Y.side],Q.alphaMap=Y.alphaMap,Q.alphaTest=Y.alphaToCoverage===!0?.5:Y.alphaTest,Q.map=Y.map,Q.clipShadows=Y.clipShadows,Q.clippingPlanes=Y.clippingPlanes,Q.clipIntersection=Y.clipIntersection,Q.displacementMap=Y.displacementMap,Q.displacementScale=Y.displacementScale,Q.displacementBias=Y.displacementBias,Q.wireframeLinewidth=Y.wireframeLinewidth,Q.linewidth=Y.linewidth,W.isPointLight===!0&&Q.isMeshDistanceMaterial===!0){let ee=n.properties.get(Q);ee.light=W}return Q}function M(D,Y,W,x,Q){if(D.visible===!1)return;if(D.layers.test(Y.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&Q===hn)&&(!D.frustumCulled||A.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,D.matrixWorld);let ae=e.update(D),fe=D.material;if(Array.isArray(fe)){let ue=ae.groups;for(let le=0,Te=ue.length;le<Te;le++){let pe=ue[le],Oe=fe[pe.materialIndex];if(Oe&&Oe.visible){let qe=E(D,Oe,x,Q);D.onBeforeShadow(n,D,Y,W,ae,qe,pe),n.renderBufferDirect(W,null,ae,qe,D,pe),D.onAfterShadow(n,D,Y,W,ae,qe,pe)}}}else if(fe.visible){let ue=E(D,fe,x,Q);D.onBeforeShadow(n,D,Y,W,ae,ue,null),n.renderBufferDirect(W,null,ae,ue,D,null),D.onAfterShadow(n,D,Y,W,ae,ue,null)}}let ee=D.children;for(let ae=0,fe=ee.length;ae<fe;ae++)M(ee[ae],Y,W,x,Q)}function F(D){D.target.removeEventListener("dispose",F);for(let W in a){let x=a[W],Q=D.target.uuid;Q in x&&(x[Q].dispose(),delete x[Q])}}}var a1={[To]:Po,[Ro]:Fo,[Do]:Lo,[ci]:Uo,[Po]:To,[Fo]:Ro,[Lo]:Do,[Uo]:ci};function l1(n,e){function t(){let m=!1,C=new Nt,L=null,O=new Nt(0,0,0,0);return{setMask:function(H){L!==H&&!m&&(n.colorMask(H,H,H,H),L=H)},setLocked:function(H){m=H},setClear:function(H,T,K,Ae,P){P===!0&&(H*=Ae,T*=Ae,K*=Ae),C.set(H,T,K,Ae),O.equals(C)===!1&&(n.clearColor(H,T,K,Ae),O.copy(C))},reset:function(){m=!1,L=null,O.set(-1,0,0,0)}}}function A(){let m=!1,C=!1,L=null,O=null,H=null;return{setReversed:function(T){if(C!==T){let K=e.get("EXT_clip_control");T?K.clipControlEXT(K.LOWER_LEFT_EXT,K.ZERO_TO_ONE_EXT):K.clipControlEXT(K.LOWER_LEFT_EXT,K.NEGATIVE_ONE_TO_ONE_EXT),C=T;let Ae=H;H=null,this.setClear(Ae)}},getReversed:function(){return C},setTest:function(T){T?re(n.DEPTH_TEST):We(n.DEPTH_TEST)},setMask:function(T){L!==T&&!m&&(n.depthMask(T),L=T)},setFunc:function(T){if(C&&(T=a1[T]),O!==T){switch(T){case To:n.depthFunc(n.NEVER);break;case Po:n.depthFunc(n.ALWAYS);break;case Ro:n.depthFunc(n.LESS);break;case ci:n.depthFunc(n.LEQUAL);break;case Do:n.depthFunc(n.EQUAL);break;case Uo:n.depthFunc(n.GEQUAL);break;case Fo:n.depthFunc(n.GREATER);break;case Lo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}O=T}},setLocked:function(T){m=T},setClear:function(T){H!==T&&(C&&(T=1-T),n.clearDepth(T),H=T)},reset:function(){m=!1,L=null,O=null,H=null,C=!1}}}function i(){let m=!1,C=null,L=null,O=null,H=null,T=null,K=null,Ae=null,P=null;return{setTest:function(te){m||(te?re(n.STENCIL_TEST):We(n.STENCIL_TEST))},setMask:function(te){C!==te&&!m&&(n.stencilMask(te),C=te)},setFunc:function(te,Ee,we){(L!==te||O!==Ee||H!==we)&&(n.stencilFunc(te,Ee,we),L=te,O=Ee,H=we)},setOp:function(te,Ee,we){(T!==te||K!==Ee||Ae!==we)&&(n.stencilOp(te,Ee,we),T=te,K=Ee,Ae=we)},setLocked:function(te){m=te},setClear:function(te){P!==te&&(n.clearStencil(te),P=te)},reset:function(){m=!1,C=null,L=null,O=null,H=null,T=null,K=null,Ae=null,P=null}}}let s=new t,r=new A,o=new i,l=new WeakMap,a=new WeakMap,c={},f={},h=new WeakMap,d=[],g=null,w=!1,p=null,u=null,y=null,E=null,M=null,F=null,D=null,Y=new bt(0,0,0),W=0,x=!1,Q=null,k=null,ee=null,ae=null,fe=null,ue=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),le=!1,Te=0,pe=n.getParameter(n.VERSION);pe.indexOf("WebGL")!==-1?(Te=parseFloat(/^WebGL (\d)/.exec(pe)[1]),le=Te>=1):pe.indexOf("OpenGL ES")!==-1&&(Te=parseFloat(/^OpenGL ES (\d)/.exec(pe)[1]),le=Te>=2);let Oe=null,qe={},$e=n.getParameter(n.SCISSOR_BOX),ut=n.getParameter(n.VIEWPORT),wt=new Nt().fromArray($e),Mt=new Nt().fromArray(ut);function de(m,C,L,O){let H=new Uint8Array(4),T=n.createTexture();n.bindTexture(m,T),n.texParameteri(m,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(m,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let K=0;K<L;K++)m===n.TEXTURE_3D||m===n.TEXTURE_2D_ARRAY?n.texImage3D(C,0,n.RGBA,1,1,O,0,n.RGBA,n.UNSIGNED_BYTE,H):n.texImage2D(C+K,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,H);return T}let ne={};ne[n.TEXTURE_2D]=de(n.TEXTURE_2D,n.TEXTURE_2D,1),ne[n.TEXTURE_CUBE_MAP]=de(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[n.TEXTURE_2D_ARRAY]=de(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ne[n.TEXTURE_3D]=de(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),re(n.DEPTH_TEST),r.setFunc(ci),Ie(!1),ye(Bl),re(n.CULL_FACE),ce(sn);function re(m){c[m]!==!0&&(n.enable(m),c[m]=!0)}function We(m){c[m]!==!1&&(n.disable(m),c[m]=!1)}function et(m,C){return f[m]!==C?(n.bindFramebuffer(m,C),f[m]=C,m===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=C),m===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=C),!0):!1}function Re(m,C){let L=d,O=!1;if(m){L=h.get(C),L===void 0&&(L=[],h.set(C,L));let H=m.textures;if(L.length!==H.length||L[0]!==n.COLOR_ATTACHMENT0){for(let T=0,K=H.length;T<K;T++)L[T]=n.COLOR_ATTACHMENT0+T;L.length=H.length,O=!0}}else L[0]!==n.BACK&&(L[0]=n.BACK,O=!0);O&&n.drawBuffers(L)}function ct(m){return g!==m?(n.useProgram(m),g=m,!0):!1}let St={[Xn]:n.FUNC_ADD,[gf]:n.FUNC_SUBTRACT,[mf]:n.FUNC_REVERSE_SUBTRACT};St[wf]=n.MIN,St[Mf]=n.MAX;let X={[vf]:n.ZERO,[If]:n.ONE,[Ef]:n.SRC_COLOR,[eo]:n.SRC_ALPHA,[Sf]:n.SRC_ALPHA_SATURATE,[xf]:n.DST_COLOR,[Qf]:n.DST_ALPHA,[yf]:n.ONE_MINUS_SRC_COLOR,[to]:n.ONE_MINUS_SRC_ALPHA,[Cf]:n.ONE_MINUS_DST_COLOR,[bf]:n.ONE_MINUS_DST_ALPHA,[Bf]:n.CONSTANT_COLOR,[Tf]:n.ONE_MINUS_CONSTANT_COLOR,[Pf]:n.CONSTANT_ALPHA,[Rf]:n.ONE_MINUS_CONSTANT_ALPHA};function ce(m,C,L,O,H,T,K,Ae,P,te){if(m===sn){w===!0&&(We(n.BLEND),w=!1);return}if(w===!1&&(re(n.BLEND),w=!0),m!==pf){if(m!==p||te!==x){if((u!==Xn||M!==Xn)&&(n.blendEquation(n.FUNC_ADD),u=Xn,M=Xn),te)switch(m){case li:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Tl:n.blendFunc(n.ONE,n.ONE);break;case Pl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Rl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",m);break}else switch(m){case li:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Tl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Pl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",m);break}y=null,E=null,F=null,D=null,Y.set(0,0,0),W=0,p=m,x=te}return}H=H||C,T=T||L,K=K||O,(C!==u||H!==M)&&(n.blendEquationSeparate(St[C],St[H]),u=C,M=H),(L!==y||O!==E||T!==F||K!==D)&&(n.blendFuncSeparate(X[L],X[O],X[T],X[K]),y=L,E=O,F=T,D=K),(Ae.equals(Y)===!1||P!==W)&&(n.blendColor(Ae.r,Ae.g,Ae.b,P),Y.copy(Ae),W=P),p=m,x=!1}function xe(m,C){m.side===GA?We(n.CULL_FACE):re(n.CULL_FACE);let L=m.side===vA;C&&(L=!L),Ie(L),m.blending===li&&m.transparent===!1?ce(sn):ce(m.blending,m.blendEquation,m.blendSrc,m.blendDst,m.blendEquationAlpha,m.blendSrcAlpha,m.blendDstAlpha,m.blendColor,m.blendAlpha,m.premultipliedAlpha),r.setFunc(m.depthFunc),r.setTest(m.depthTest),r.setMask(m.depthWrite),s.setMask(m.colorWrite);let O=m.stencilWrite;o.setTest(O),O&&(o.setMask(m.stencilWriteMask),o.setFunc(m.stencilFunc,m.stencilRef,m.stencilFuncMask),o.setOp(m.stencilFail,m.stencilZFail,m.stencilZPass)),Se(m.polygonOffset,m.polygonOffsetFactor,m.polygonOffsetUnits),m.alphaToCoverage===!0?re(n.SAMPLE_ALPHA_TO_COVERAGE):We(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(m){Q!==m&&(m?n.frontFace(n.CW):n.frontFace(n.CCW),Q=m)}function ye(m){m!==hf?(re(n.CULL_FACE),m!==k&&(m===Bl?n.cullFace(n.BACK):m===uf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):We(n.CULL_FACE),k=m}function Ne(m){m!==ee&&(le&&n.lineWidth(m),ee=m)}function Se(m,C,L){m?(re(n.POLYGON_OFFSET_FILL),(ae!==C||fe!==L)&&(n.polygonOffset(C,L),ae=C,fe=L)):We(n.POLYGON_OFFSET_FILL)}function Ve(m){m?re(n.SCISSOR_TEST):We(n.SCISSOR_TEST)}function mt(m){m===void 0&&(m=n.TEXTURE0+ue-1),Oe!==m&&(n.activeTexture(m),Oe=m)}function nt(m,C,L){L===void 0&&(Oe===null?L=n.TEXTURE0+ue-1:L=Oe);let O=qe[L];O===void 0&&(O={type:void 0,texture:void 0},qe[L]=O),(O.type!==m||O.texture!==C)&&(Oe!==L&&(n.activeTexture(L),Oe=L),n.bindTexture(m,C||ne[m]),O.type=m,O.texture=C)}function B(){let m=qe[Oe];m!==void 0&&m.type!==void 0&&(n.bindTexture(m.type,null),m.type=void 0,m.texture=void 0)}function I(){try{n.compressedTexImage2D(...arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function ie(){try{n.compressedTexImage3D(...arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function he(){try{n.texSubImage2D(...arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function Be(){try{n.texSubImage3D(...arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function ge(){try{n.compressedTexSubImage2D(...arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function tt(){try{n.compressedTexSubImage3D(...arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function ze(){try{n.texStorage2D(...arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function b(){try{n.texStorage3D(...arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function G(){try{n.texImage2D(...arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function U(){try{n.texImage3D(...arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function R(m){wt.equals(m)===!1&&(n.scissor(m.x,m.y,m.z,m.w),wt.copy(m))}function z(m){Mt.equals(m)===!1&&(n.viewport(m.x,m.y,m.z,m.w),Mt.copy(m))}function V(m,C){let L=a.get(C);L===void 0&&(L=new WeakMap,a.set(C,L));let O=L.get(m);O===void 0&&(O=n.getUniformBlockIndex(C,m.name),L.set(m,O))}function S(m,C){let O=a.get(C).get(m);l.get(C)!==O&&(n.uniformBlockBinding(C,O,m.__bindingPointIndex),l.set(C,O))}function N(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},Oe=null,qe={},f={},h=new WeakMap,d=[],g=null,w=!1,p=null,u=null,y=null,E=null,M=null,F=null,D=null,Y=new bt(0,0,0),W=0,x=!1,Q=null,k=null,ee=null,ae=null,fe=null,wt.set(0,0,n.canvas.width,n.canvas.height),Mt.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:re,disable:We,bindFramebuffer:et,drawBuffers:Re,useProgram:ct,setBlending:ce,setMaterial:xe,setFlipSided:Ie,setCullFace:ye,setLineWidth:Ne,setPolygonOffset:Se,setScissorTest:Ve,activeTexture:mt,bindTexture:nt,unbindTexture:B,compressedTexImage2D:I,compressedTexImage3D:ie,texImage2D:G,texImage3D:U,updateUBOMapping:V,uniformBlockBinding:S,texStorage2D:ze,texStorage3D:b,texSubImage2D:he,texSubImage3D:Be,compressedTexSubImage2D:ge,compressedTexSubImage3D:tt,scissor:R,viewport:z,reset:N}}function c1(n,e,t,A,i,s,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),a=new Le,c=new WeakMap,f,h=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(B,I){return d?new OffscreenCanvas(B,I):Ws("canvas")}function w(B,I,ie){let he=1,Be=nt(B);if((Be.width>ie||Be.height>ie)&&(he=ie/Math.max(Be.width,Be.height)),he<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let ge=Math.floor(he*Be.width),tt=Math.floor(he*Be.height);f===void 0&&(f=g(ge,tt));let ze=I?g(ge,tt):f;return ze.width=ge,ze.height=tt,ze.getContext("2d").drawImage(B,0,0,ge,tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Be.width+"x"+Be.height+") to ("+ge+"x"+tt+")."),ze}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Be.width+"x"+Be.height+")."),B;return B}function p(B){return B.generateMipmaps}function u(B){n.generateMipmap(B)}function y(B){return B.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?n.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(B,I,ie,he,Be=!1){if(B!==null){if(n[B]!==void 0)return n[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let ge=I;if(I===n.RED&&(ie===n.FLOAT&&(ge=n.R32F),ie===n.HALF_FLOAT&&(ge=n.R16F),ie===n.UNSIGNED_BYTE&&(ge=n.R8)),I===n.RED_INTEGER&&(ie===n.UNSIGNED_BYTE&&(ge=n.R8UI),ie===n.UNSIGNED_SHORT&&(ge=n.R16UI),ie===n.UNSIGNED_INT&&(ge=n.R32UI),ie===n.BYTE&&(ge=n.R8I),ie===n.SHORT&&(ge=n.R16I),ie===n.INT&&(ge=n.R32I)),I===n.RG&&(ie===n.FLOAT&&(ge=n.RG32F),ie===n.HALF_FLOAT&&(ge=n.RG16F),ie===n.UNSIGNED_BYTE&&(ge=n.RG8)),I===n.RG_INTEGER&&(ie===n.UNSIGNED_BYTE&&(ge=n.RG8UI),ie===n.UNSIGNED_SHORT&&(ge=n.RG16UI),ie===n.UNSIGNED_INT&&(ge=n.RG32UI),ie===n.BYTE&&(ge=n.RG8I),ie===n.SHORT&&(ge=n.RG16I),ie===n.INT&&(ge=n.RG32I)),I===n.RGB_INTEGER&&(ie===n.UNSIGNED_BYTE&&(ge=n.RGB8UI),ie===n.UNSIGNED_SHORT&&(ge=n.RGB16UI),ie===n.UNSIGNED_INT&&(ge=n.RGB32UI),ie===n.BYTE&&(ge=n.RGB8I),ie===n.SHORT&&(ge=n.RGB16I),ie===n.INT&&(ge=n.RGB32I)),I===n.RGBA_INTEGER&&(ie===n.UNSIGNED_BYTE&&(ge=n.RGBA8UI),ie===n.UNSIGNED_SHORT&&(ge=n.RGBA16UI),ie===n.UNSIGNED_INT&&(ge=n.RGBA32UI),ie===n.BYTE&&(ge=n.RGBA8I),ie===n.SHORT&&(ge=n.RGBA16I),ie===n.INT&&(ge=n.RGBA32I)),I===n.RGB&&(ie===n.UNSIGNED_INT_5_9_9_9_REV&&(ge=n.RGB9_E5),ie===n.UNSIGNED_INT_10F_11F_11F_REV&&(ge=n.R11F_G11F_B10F)),I===n.RGBA){let tt=Be?zs:Ut.getTransfer(he);ie===n.FLOAT&&(ge=n.RGBA32F),ie===n.HALF_FLOAT&&(ge=n.RGBA16F),ie===n.UNSIGNED_BYTE&&(ge=tt===Lt?n.SRGB8_ALPHA8:n.RGBA8),ie===n.UNSIGNED_SHORT_4_4_4_4&&(ge=n.RGBA4),ie===n.UNSIGNED_SHORT_5_5_5_1&&(ge=n.RGB5_A1)}return(ge===n.R16F||ge===n.R32F||ge===n.RG16F||ge===n.RG32F||ge===n.RGBA16F||ge===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ge}function M(B,I){let ie;return B?I===null||I===jn||I===us?ie=n.DEPTH24_STENCIL8:I===un?ie=n.DEPTH32F_STENCIL8:I===hs&&(ie=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===jn||I===us?ie=n.DEPTH_COMPONENT24:I===un?ie=n.DEPTH_COMPONENT32F:I===hs&&(ie=n.DEPTH_COMPONENT16),ie}function F(B,I){return p(B)===!0||B.isFramebufferTexture&&B.minFilter!==HA&&B.minFilter!==QA?Math.log2(Math.max(I.width,I.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?I.mipmaps.length:1}function D(B){let I=B.target;I.removeEventListener("dispose",D),W(I),I.isVideoTexture&&c.delete(I)}function Y(B){let I=B.target;I.removeEventListener("dispose",Y),Q(I)}function W(B){let I=A.get(B);if(I.__webglInit===void 0)return;let ie=B.source,he=h.get(ie);if(he){let Be=he[I.__cacheKey];Be.usedTimes--,Be.usedTimes===0&&x(B),Object.keys(he).length===0&&h.delete(ie)}A.remove(B)}function x(B){let I=A.get(B);n.deleteTexture(I.__webglTexture);let ie=B.source,he=h.get(ie);delete he[I.__cacheKey],r.memory.textures--}function Q(B){let I=A.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),A.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(I.__webglFramebuffer[he]))for(let Be=0;Be<I.__webglFramebuffer[he].length;Be++)n.deleteFramebuffer(I.__webglFramebuffer[he][Be]);else n.deleteFramebuffer(I.__webglFramebuffer[he]);I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer[he])}else{if(Array.isArray(I.__webglFramebuffer))for(let he=0;he<I.__webglFramebuffer.length;he++)n.deleteFramebuffer(I.__webglFramebuffer[he]);else n.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&n.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let he=0;he<I.__webglColorRenderbuffer.length;he++)I.__webglColorRenderbuffer[he]&&n.deleteRenderbuffer(I.__webglColorRenderbuffer[he]);I.__webglDepthRenderbuffer&&n.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let ie=B.textures;for(let he=0,Be=ie.length;he<Be;he++){let ge=A.get(ie[he]);ge.__webglTexture&&(n.deleteTexture(ge.__webglTexture),r.memory.textures--),A.remove(ie[he])}A.remove(B)}let k=0;function ee(){k=0}function ae(){let B=k;return B>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+i.maxTextures),k+=1,B}function fe(B){let I=[];return I.push(B.wrapS),I.push(B.wrapT),I.push(B.wrapR||0),I.push(B.magFilter),I.push(B.minFilter),I.push(B.anisotropy),I.push(B.internalFormat),I.push(B.format),I.push(B.type),I.push(B.generateMipmaps),I.push(B.premultiplyAlpha),I.push(B.flipY),I.push(B.unpackAlignment),I.push(B.colorSpace),I.join()}function ue(B,I){let ie=A.get(B);if(B.isVideoTexture&&Ve(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&ie.__version!==B.version){let he=B.image;if(he===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ne(ie,B,I);return}}else B.isExternalTexture&&(ie.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,ie.__webglTexture,n.TEXTURE0+I)}function le(B,I){let ie=A.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&ie.__version!==B.version){ne(ie,B,I);return}t.bindTexture(n.TEXTURE_2D_ARRAY,ie.__webglTexture,n.TEXTURE0+I)}function Te(B,I){let ie=A.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&ie.__version!==B.version){ne(ie,B,I);return}t.bindTexture(n.TEXTURE_3D,ie.__webglTexture,n.TEXTURE0+I)}function pe(B,I){let ie=A.get(B);if(B.version>0&&ie.__version!==B.version){re(ie,B,I);return}t.bindTexture(n.TEXTURE_CUBE_MAP,ie.__webglTexture,n.TEXTURE0+I)}let Oe={[Ao]:n.REPEAT,[On]:n.CLAMP_TO_EDGE,[no]:n.MIRRORED_REPEAT},qe={[HA]:n.NEAREST,[Of]:n.NEAREST_MIPMAP_NEAREST,[ur]:n.NEAREST_MIPMAP_LINEAR,[QA]:n.LINEAR,[Wo]:n.LINEAR_MIPMAP_NEAREST,[Zn]:n.LINEAR_MIPMAP_LINEAR},$e={[Jf]:n.NEVER,[_f]:n.ALWAYS,[qf]:n.LESS,[Ol]:n.LEQUAL,[Gf]:n.EQUAL,[Kf]:n.GEQUAL,[Zf]:n.GREATER,[jf]:n.NOTEQUAL};function ut(B,I){if(I.type===un&&e.has("OES_texture_float_linear")===!1&&(I.magFilter===QA||I.magFilter===Wo||I.magFilter===ur||I.magFilter===Zn||I.minFilter===QA||I.minFilter===Wo||I.minFilter===ur||I.minFilter===Zn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(B,n.TEXTURE_WRAP_S,Oe[I.wrapS]),n.texParameteri(B,n.TEXTURE_WRAP_T,Oe[I.wrapT]),(B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY)&&n.texParameteri(B,n.TEXTURE_WRAP_R,Oe[I.wrapR]),n.texParameteri(B,n.TEXTURE_MAG_FILTER,qe[I.magFilter]),n.texParameteri(B,n.TEXTURE_MIN_FILTER,qe[I.minFilter]),I.compareFunction&&(n.texParameteri(B,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(B,n.TEXTURE_COMPARE_FUNC,$e[I.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===HA||I.minFilter!==ur&&I.minFilter!==Zn||I.type===un&&e.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||A.get(I).__currentAnisotropy){let ie=e.get("EXT_texture_filter_anisotropic");n.texParameterf(B,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,i.getMaxAnisotropy())),A.get(I).__currentAnisotropy=I.anisotropy}}}function wt(B,I){let ie=!1;B.__webglInit===void 0&&(B.__webglInit=!0,I.addEventListener("dispose",D));let he=I.source,Be=h.get(he);Be===void 0&&(Be={},h.set(he,Be));let ge=fe(I);if(ge!==B.__cacheKey){Be[ge]===void 0&&(Be[ge]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,ie=!0),Be[ge].usedTimes++;let tt=Be[B.__cacheKey];tt!==void 0&&(Be[B.__cacheKey].usedTimes--,tt.usedTimes===0&&x(I)),B.__cacheKey=ge,B.__webglTexture=Be[ge].texture}return ie}function Mt(B,I,ie){return Math.floor(Math.floor(B/ie)/I)}function de(B,I,ie,he){let ge=B.updateRanges;if(ge.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,I.width,I.height,ie,he,I.data);else{ge.sort((U,R)=>U.start-R.start);let tt=0;for(let U=1;U<ge.length;U++){let R=ge[tt],z=ge[U],V=R.start+R.count,S=Mt(z.start,I.width,4),N=Mt(R.start,I.width,4);z.start<=V+1&&S===N&&Mt(z.start+z.count-1,I.width,4)===S?R.count=Math.max(R.count,z.start+z.count-R.start):(++tt,ge[tt]=z)}ge.length=tt+1;let ze=n.getParameter(n.UNPACK_ROW_LENGTH),b=n.getParameter(n.UNPACK_SKIP_PIXELS),G=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,I.width);for(let U=0,R=ge.length;U<R;U++){let z=ge[U],V=Math.floor(z.start/4),S=Math.ceil(z.count/4),N=V%I.width,m=Math.floor(V/I.width),C=S,L=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,N),n.pixelStorei(n.UNPACK_SKIP_ROWS,m),t.texSubImage2D(n.TEXTURE_2D,0,N,m,C,L,ie,he,I.data)}B.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ze),n.pixelStorei(n.UNPACK_SKIP_PIXELS,b),n.pixelStorei(n.UNPACK_SKIP_ROWS,G)}}function ne(B,I,ie){let he=n.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(he=n.TEXTURE_2D_ARRAY),I.isData3DTexture&&(he=n.TEXTURE_3D);let Be=wt(B,I),ge=I.source;t.bindTexture(he,B.__webglTexture,n.TEXTURE0+ie);let tt=A.get(ge);if(ge.version!==tt.__version||Be===!0){t.activeTexture(n.TEXTURE0+ie);let ze=Ut.getPrimaries(Ut.workingColorSpace),b=I.colorSpace===Pn?null:Ut.getPrimaries(I.colorSpace),G=I.colorSpace===Pn||ze===b?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,G);let U=w(I.image,!1,i.maxTextureSize);U=mt(I,U);let R=s.convert(I.format,I.colorSpace),z=s.convert(I.type),V=E(I.internalFormat,R,z,I.colorSpace,I.isVideoTexture);ut(he,I);let S,N=I.mipmaps,m=I.isVideoTexture!==!0,C=tt.__version===void 0||Be===!0,L=ge.dataReady,O=F(I,U);if(I.isDepthTexture)V=M(I.format===ds,I.type),C&&(m?t.texStorage2D(n.TEXTURE_2D,1,V,U.width,U.height):t.texImage2D(n.TEXTURE_2D,0,V,U.width,U.height,0,R,z,null));else if(I.isDataTexture)if(N.length>0){m&&C&&t.texStorage2D(n.TEXTURE_2D,O,V,N[0].width,N[0].height);for(let H=0,T=N.length;H<T;H++)S=N[H],m?L&&t.texSubImage2D(n.TEXTURE_2D,H,0,0,S.width,S.height,R,z,S.data):t.texImage2D(n.TEXTURE_2D,H,V,S.width,S.height,0,R,z,S.data);I.generateMipmaps=!1}else m?(C&&t.texStorage2D(n.TEXTURE_2D,O,V,U.width,U.height),L&&de(I,U,R,z)):t.texImage2D(n.TEXTURE_2D,0,V,U.width,U.height,0,R,z,U.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){m&&C&&t.texStorage3D(n.TEXTURE_2D_ARRAY,O,V,N[0].width,N[0].height,U.depth);for(let H=0,T=N.length;H<T;H++)if(S=N[H],I.format!==ZA)if(R!==null)if(m){if(L)if(I.layerUpdates.size>0){let K=jl(S.width,S.height,I.format,I.type);for(let Ae of I.layerUpdates){let P=S.data.subarray(Ae*K/S.data.BYTES_PER_ELEMENT,(Ae+1)*K/S.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,H,0,0,Ae,S.width,S.height,1,R,P)}I.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,H,0,0,0,S.width,S.height,U.depth,R,S.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,H,V,S.width,S.height,U.depth,0,S.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else m?L&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,H,0,0,0,S.width,S.height,U.depth,R,z,S.data):t.texImage3D(n.TEXTURE_2D_ARRAY,H,V,S.width,S.height,U.depth,0,R,z,S.data)}else{m&&C&&t.texStorage2D(n.TEXTURE_2D,O,V,N[0].width,N[0].height);for(let H=0,T=N.length;H<T;H++)S=N[H],I.format!==ZA?R!==null?m?L&&t.compressedTexSubImage2D(n.TEXTURE_2D,H,0,0,S.width,S.height,R,S.data):t.compressedTexImage2D(n.TEXTURE_2D,H,V,S.width,S.height,0,S.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):m?L&&t.texSubImage2D(n.TEXTURE_2D,H,0,0,S.width,S.height,R,z,S.data):t.texImage2D(n.TEXTURE_2D,H,V,S.width,S.height,0,R,z,S.data)}else if(I.isDataArrayTexture)if(m){if(C&&t.texStorage3D(n.TEXTURE_2D_ARRAY,O,V,U.width,U.height,U.depth),L)if(I.layerUpdates.size>0){let H=jl(U.width,U.height,I.format,I.type);for(let T of I.layerUpdates){let K=U.data.subarray(T*H/U.data.BYTES_PER_ELEMENT,(T+1)*H/U.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,T,U.width,U.height,1,R,z,K)}I.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,U.width,U.height,U.depth,R,z,U.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,V,U.width,U.height,U.depth,0,R,z,U.data);else if(I.isData3DTexture)m?(C&&t.texStorage3D(n.TEXTURE_3D,O,V,U.width,U.height,U.depth),L&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,U.width,U.height,U.depth,R,z,U.data)):t.texImage3D(n.TEXTURE_3D,0,V,U.width,U.height,U.depth,0,R,z,U.data);else if(I.isFramebufferTexture){if(C)if(m)t.texStorage2D(n.TEXTURE_2D,O,V,U.width,U.height);else{let H=U.width,T=U.height;for(let K=0;K<O;K++)t.texImage2D(n.TEXTURE_2D,K,V,H,T,0,R,z,null),H>>=1,T>>=1}}else if(N.length>0){if(m&&C){let H=nt(N[0]);t.texStorage2D(n.TEXTURE_2D,O,V,H.width,H.height)}for(let H=0,T=N.length;H<T;H++)S=N[H],m?L&&t.texSubImage2D(n.TEXTURE_2D,H,0,0,R,z,S):t.texImage2D(n.TEXTURE_2D,H,V,R,z,S);I.generateMipmaps=!1}else if(m){if(C){let H=nt(U);t.texStorage2D(n.TEXTURE_2D,O,V,H.width,H.height)}L&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,R,z,U)}else t.texImage2D(n.TEXTURE_2D,0,V,R,z,U);p(I)&&u(he),tt.__version=ge.version,I.onUpdate&&I.onUpdate(I)}B.__version=I.version}function re(B,I,ie){if(I.image.length!==6)return;let he=wt(B,I),Be=I.source;t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+ie);let ge=A.get(Be);if(Be.version!==ge.__version||he===!0){t.activeTexture(n.TEXTURE0+ie);let tt=Ut.getPrimaries(Ut.workingColorSpace),ze=I.colorSpace===Pn?null:Ut.getPrimaries(I.colorSpace),b=I.colorSpace===Pn||tt===ze?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,b);let G=I.isCompressedTexture||I.image[0].isCompressedTexture,U=I.image[0]&&I.image[0].isDataTexture,R=[];for(let T=0;T<6;T++)!G&&!U?R[T]=w(I.image[T],!0,i.maxCubemapSize):R[T]=U?I.image[T].image:I.image[T],R[T]=mt(I,R[T]);let z=R[0],V=s.convert(I.format,I.colorSpace),S=s.convert(I.type),N=E(I.internalFormat,V,S,I.colorSpace),m=I.isVideoTexture!==!0,C=ge.__version===void 0||he===!0,L=Be.dataReady,O=F(I,z);ut(n.TEXTURE_CUBE_MAP,I);let H;if(G){m&&C&&t.texStorage2D(n.TEXTURE_CUBE_MAP,O,N,z.width,z.height);for(let T=0;T<6;T++){H=R[T].mipmaps;for(let K=0;K<H.length;K++){let Ae=H[K];I.format!==ZA?V!==null?m?L&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+T,K,0,0,Ae.width,Ae.height,V,Ae.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+T,K,N,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):m?L&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+T,K,0,0,Ae.width,Ae.height,V,S,Ae.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+T,K,N,Ae.width,Ae.height,0,V,S,Ae.data)}}}else{if(H=I.mipmaps,m&&C){H.length>0&&O++;let T=nt(R[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,O,N,T.width,T.height)}for(let T=0;T<6;T++)if(U){m?L&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+T,0,0,0,R[T].width,R[T].height,V,S,R[T].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+T,0,N,R[T].width,R[T].height,0,V,S,R[T].data);for(let K=0;K<H.length;K++){let P=H[K].image[T].image;m?L&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+T,K+1,0,0,P.width,P.height,V,S,P.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+T,K+1,N,P.width,P.height,0,V,S,P.data)}}else{m?L&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+T,0,0,0,V,S,R[T]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+T,0,N,V,S,R[T]);for(let K=0;K<H.length;K++){let Ae=H[K];m?L&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+T,K+1,0,0,V,S,Ae.image[T]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+T,K+1,N,V,S,Ae.image[T])}}}p(I)&&u(n.TEXTURE_CUBE_MAP),ge.__version=Be.version,I.onUpdate&&I.onUpdate(I)}B.__version=I.version}function We(B,I,ie,he,Be,ge){let tt=s.convert(ie.format,ie.colorSpace),ze=s.convert(ie.type),b=E(ie.internalFormat,tt,ze,ie.colorSpace),G=A.get(I),U=A.get(ie);if(U.__renderTarget=I,!G.__hasExternalTextures){let R=Math.max(1,I.width>>ge),z=Math.max(1,I.height>>ge);Be===n.TEXTURE_3D||Be===n.TEXTURE_2D_ARRAY?t.texImage3D(Be,ge,b,R,z,I.depth,0,tt,ze,null):t.texImage2D(Be,ge,b,R,z,0,tt,ze,null)}t.bindFramebuffer(n.FRAMEBUFFER,B),Se(I)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,Be,U.__webglTexture,0,Ne(I)):(Be===n.TEXTURE_2D||Be>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Be<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,he,Be,U.__webglTexture,ge),t.bindFramebuffer(n.FRAMEBUFFER,null)}function et(B,I,ie){if(n.bindRenderbuffer(n.RENDERBUFFER,B),I.depthBuffer){let he=I.depthTexture,Be=he&&he.isDepthTexture?he.type:null,ge=M(I.stencilBuffer,Be),tt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ze=Ne(I);Se(I)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ze,ge,I.width,I.height):ie?n.renderbufferStorageMultisample(n.RENDERBUFFER,ze,ge,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,ge,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,B)}else{let he=I.textures;for(let Be=0;Be<he.length;Be++){let ge=he[Be],tt=s.convert(ge.format,ge.colorSpace),ze=s.convert(ge.type),b=E(ge.internalFormat,tt,ze,ge.colorSpace),G=Ne(I);ie&&Se(I)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,G,b,I.width,I.height):Se(I)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,G,b,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,b,I.width,I.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Re(B,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,B),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let he=A.get(I.depthTexture);he.__renderTarget=I,(!he.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),ue(I.depthTexture,0);let Be=he.__webglTexture,ge=Ne(I);if(I.depthTexture.format===es)Se(I)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Be,0,ge):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Be,0);else if(I.depthTexture.format===ds)Se(I)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Be,0,ge):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Be,0);else throw new Error("Unknown depthTexture format")}function ct(B){let I=A.get(B),ie=B.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==B.depthTexture){let he=B.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),he){let Be=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,he.removeEventListener("dispose",Be)};he.addEventListener("dispose",Be),I.__depthDisposeCallback=Be}I.__boundDepthTexture=he}if(B.depthTexture&&!I.__autoAllocateDepthBuffer){if(ie)throw new Error("target.depthTexture not supported in Cube render targets");let he=B.texture.mipmaps;he&&he.length>0?Re(I.__webglFramebuffer[0],B):Re(I.__webglFramebuffer,B)}else if(ie){I.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[he]),I.__webglDepthbuffer[he]===void 0)I.__webglDepthbuffer[he]=n.createRenderbuffer(),et(I.__webglDepthbuffer[he],B,!1);else{let Be=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=I.__webglDepthbuffer[he];n.bindRenderbuffer(n.RENDERBUFFER,ge),n.framebufferRenderbuffer(n.FRAMEBUFFER,Be,n.RENDERBUFFER,ge)}}else{let he=B.texture.mipmaps;if(he&&he.length>0?t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=n.createRenderbuffer(),et(I.__webglDepthbuffer,B,!1);else{let Be=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=I.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ge),n.framebufferRenderbuffer(n.FRAMEBUFFER,Be,n.RENDERBUFFER,ge)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function St(B,I,ie){let he=A.get(B);I!==void 0&&We(he.__webglFramebuffer,B,B.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ie!==void 0&&ct(B)}function X(B){let I=B.texture,ie=A.get(B),he=A.get(I);B.addEventListener("dispose",Y);let Be=B.textures,ge=B.isWebGLCubeRenderTarget===!0,tt=Be.length>1;if(tt||(he.__webglTexture===void 0&&(he.__webglTexture=n.createTexture()),he.__version=I.version,r.memory.textures++),ge){ie.__webglFramebuffer=[];for(let ze=0;ze<6;ze++)if(I.mipmaps&&I.mipmaps.length>0){ie.__webglFramebuffer[ze]=[];for(let b=0;b<I.mipmaps.length;b++)ie.__webglFramebuffer[ze][b]=n.createFramebuffer()}else ie.__webglFramebuffer[ze]=n.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){ie.__webglFramebuffer=[];for(let ze=0;ze<I.mipmaps.length;ze++)ie.__webglFramebuffer[ze]=n.createFramebuffer()}else ie.__webglFramebuffer=n.createFramebuffer();if(tt)for(let ze=0,b=Be.length;ze<b;ze++){let G=A.get(Be[ze]);G.__webglTexture===void 0&&(G.__webglTexture=n.createTexture(),r.memory.textures++)}if(B.samples>0&&Se(B)===!1){ie.__webglMultisampledFramebuffer=n.createFramebuffer(),ie.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,ie.__webglMultisampledFramebuffer);for(let ze=0;ze<Be.length;ze++){let b=Be[ze];ie.__webglColorRenderbuffer[ze]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ie.__webglColorRenderbuffer[ze]);let G=s.convert(b.format,b.colorSpace),U=s.convert(b.type),R=E(b.internalFormat,G,U,b.colorSpace,B.isXRRenderTarget===!0),z=Ne(B);n.renderbufferStorageMultisample(n.RENDERBUFFER,z,R,B.width,B.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ze,n.RENDERBUFFER,ie.__webglColorRenderbuffer[ze])}n.bindRenderbuffer(n.RENDERBUFFER,null),B.depthBuffer&&(ie.__webglDepthRenderbuffer=n.createRenderbuffer(),et(ie.__webglDepthRenderbuffer,B,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ge){t.bindTexture(n.TEXTURE_CUBE_MAP,he.__webglTexture),ut(n.TEXTURE_CUBE_MAP,I);for(let ze=0;ze<6;ze++)if(I.mipmaps&&I.mipmaps.length>0)for(let b=0;b<I.mipmaps.length;b++)We(ie.__webglFramebuffer[ze][b],B,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ze,b);else We(ie.__webglFramebuffer[ze],B,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0);p(I)&&u(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(tt){for(let ze=0,b=Be.length;ze<b;ze++){let G=Be[ze],U=A.get(G),R=n.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(R=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(R,U.__webglTexture),ut(R,G),We(ie.__webglFramebuffer,B,G,n.COLOR_ATTACHMENT0+ze,R,0),p(G)&&u(R)}t.unbindTexture()}else{let ze=n.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(ze=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ze,he.__webglTexture),ut(ze,I),I.mipmaps&&I.mipmaps.length>0)for(let b=0;b<I.mipmaps.length;b++)We(ie.__webglFramebuffer[b],B,I,n.COLOR_ATTACHMENT0,ze,b);else We(ie.__webglFramebuffer,B,I,n.COLOR_ATTACHMENT0,ze,0);p(I)&&u(ze),t.unbindTexture()}B.depthBuffer&&ct(B)}function ce(B){let I=B.textures;for(let ie=0,he=I.length;ie<he;ie++){let Be=I[ie];if(p(Be)){let ge=y(B),tt=A.get(Be).__webglTexture;t.bindTexture(ge,tt),u(ge),t.unbindTexture()}}}let xe=[],Ie=[];function ye(B){if(B.samples>0){if(Se(B)===!1){let I=B.textures,ie=B.width,he=B.height,Be=n.COLOR_BUFFER_BIT,ge=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,tt=A.get(B),ze=I.length>1;if(ze)for(let G=0;G<I.length;G++)t.bindFramebuffer(n.FRAMEBUFFER,tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,tt.__webglMultisampledFramebuffer);let b=B.texture.mipmaps;b&&b.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,tt.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,tt.__webglFramebuffer);for(let G=0;G<I.length;G++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(Be|=n.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(Be|=n.STENCIL_BUFFER_BIT)),ze){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,tt.__webglColorRenderbuffer[G]);let U=A.get(I[G]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,U,0)}n.blitFramebuffer(0,0,ie,he,0,0,ie,he,Be,n.NEAREST),l===!0&&(xe.length=0,Ie.length=0,xe.push(n.COLOR_ATTACHMENT0+G),B.depthBuffer&&B.resolveDepthBuffer===!1&&(xe.push(ge),Ie.push(ge),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ie)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,xe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ze)for(let G=0;G<I.length;G++){t.bindFramebuffer(n.FRAMEBUFFER,tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.RENDERBUFFER,tt.__webglColorRenderbuffer[G]);let U=A.get(I[G]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.TEXTURE_2D,U,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,tt.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&l){let I=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[I])}}}function Ne(B){return Math.min(i.maxSamples,B.samples)}function Se(B){let I=A.get(B);return B.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function Ve(B){let I=r.render.frame;c.get(B)!==I&&(c.set(B,I),B.update())}function mt(B,I){let ie=B.colorSpace,he=B.format,Be=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||ie!==fi&&ie!==Pn&&(Ut.getTransfer(ie)===Lt?(he!==ZA||Be!==rn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ie)),I}function nt(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(a.width=B.naturalWidth||B.width,a.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(a.width=B.displayWidth,a.height=B.displayHeight):(a.width=B.width,a.height=B.height),a}this.allocateTextureUnit=ae,this.resetTextureUnits=ee,this.setTexture2D=ue,this.setTexture2DArray=le,this.setTexture3D=Te,this.setTextureCube=pe,this.rebindTextures=St,this.setupRenderTarget=X,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=ct,this.setupFrameBufferTexture=We,this.useMultisampledRTT=Se}function f1(n,e){function t(A,i=Pn){let s,r=Ut.getTransfer(i);if(A===rn)return n.UNSIGNED_BYTE;if(A===Oo)return n.UNSIGNED_SHORT_4_4_4_4;if(A===Xo)return n.UNSIGNED_SHORT_5_5_5_1;if(A===Ll)return n.UNSIGNED_INT_5_9_9_9_REV;if(A===Nl)return n.UNSIGNED_INT_10F_11F_11F_REV;if(A===Ul)return n.BYTE;if(A===Fl)return n.SHORT;if(A===hs)return n.UNSIGNED_SHORT;if(A===Vo)return n.INT;if(A===jn)return n.UNSIGNED_INT;if(A===un)return n.FLOAT;if(A===Kn)return n.HALF_FLOAT;if(A===zl)return n.ALPHA;if(A===kl)return n.RGB;if(A===ZA)return n.RGBA;if(A===es)return n.DEPTH_COMPONENT;if(A===ds)return n.DEPTH_STENCIL;if(A===dr)return n.RED;if(A===Yo)return n.RED_INTEGER;if(A===Wl)return n.RG;if(A===Ho)return n.RG_INTEGER;if(A===Jo)return n.RGBA_INTEGER;if(A===pr||A===gr||A===mr||A===wr)if(r===Lt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(A===pr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(A===gr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(A===mr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(A===wr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(A===pr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(A===gr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(A===mr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(A===wr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(A===qo||A===Go||A===Zo||A===jo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(A===qo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(A===Go)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(A===Zo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(A===jo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(A===Ko||A===_o||A===$o)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(A===Ko||A===_o)return r===Lt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(A===$o)return r===Lt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(A===ea||A===ta||A===Aa||A===na||A===ia||A===sa||A===ra||A===oa||A===aa||A===la||A===ca||A===fa||A===ha||A===ua)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(A===ea)return r===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(A===ta)return r===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(A===Aa)return r===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(A===na)return r===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(A===ia)return r===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(A===sa)return r===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(A===ra)return r===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(A===oa)return r===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(A===aa)return r===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(A===la)return r===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(A===ca)return r===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(A===fa)return r===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(A===ha)return r===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(A===ua)return r===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(A===da||A===pa||A===ga)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(A===da)return r===Lt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(A===pa)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(A===ga)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(A===ma||A===wa||A===Ma||A===va)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(A===ma)return s.COMPRESSED_RED_RGTC1_EXT;if(A===wa)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(A===Ma)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(A===va)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return A===us?n.UNSIGNED_INT_24_8:n[A]!==void 0?n[A]:null}return{convert:t}}var h1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,u1=`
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

}`,lc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let A=new Gs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=A}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,A=new _t({vertexShader:h1,fragmentShader:u1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xt(new NA(20,20),A)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cc=class extends xn{constructor(e,t){super();let A=this,i=null,s=1,r=null,o="local-floor",l=1,a=null,c=null,f=null,h=null,d=null,g=null,w=typeof XRWebGLBinding<"u",p=new lc,u={},y=t.getContextAttributes(),E=null,M=null,F=[],D=[],Y=new Le,W=null,x=new fA;x.viewport=new Nt;let Q=new fA;Q.viewport=new Nt;let k=[x,Q],ee=new Bo,ae=null,fe=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let re=F[ne];return re===void 0&&(re=new ss,F[ne]=re),re.getTargetRaySpace()},this.getControllerGrip=function(ne){let re=F[ne];return re===void 0&&(re=new ss,F[ne]=re),re.getGripSpace()},this.getHand=function(ne){let re=F[ne];return re===void 0&&(re=new ss,F[ne]=re),re.getHandSpace()};function ue(ne){let re=D.indexOf(ne.inputSource);if(re===-1)return;let We=F[re];We!==void 0&&(We.update(ne.inputSource,ne.frame,a||r),We.dispatchEvent({type:ne.type,data:ne.inputSource}))}function le(){i.removeEventListener("select",ue),i.removeEventListener("selectstart",ue),i.removeEventListener("selectend",ue),i.removeEventListener("squeeze",ue),i.removeEventListener("squeezestart",ue),i.removeEventListener("squeezeend",ue),i.removeEventListener("end",le),i.removeEventListener("inputsourceschange",Te);for(let ne=0;ne<F.length;ne++){let re=D[ne];re!==null&&(D[ne]=null,F[ne].disconnect(re))}ae=null,fe=null,p.reset();for(let ne in u)delete u[ne];e.setRenderTarget(E),d=null,h=null,f=null,i=null,M=null,de.stop(),A.isPresenting=!1,e.setPixelRatio(W),e.setSize(Y.width,Y.height,!1),A.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){s=ne,A.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){o=ne,A.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return a||r},this.setReferenceSpace=function(ne){a=ne},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&w&&(f=new XRWebGLBinding(i,t)),f},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(ne){if(i=ne,i!==null){if(E=e.getRenderTarget(),i.addEventListener("select",ue),i.addEventListener("selectstart",ue),i.addEventListener("selectend",ue),i.addEventListener("squeeze",ue),i.addEventListener("squeezestart",ue),i.addEventListener("squeezeend",ue),i.addEventListener("end",le),i.addEventListener("inputsourceschange",Te),y.xrCompatible!==!0&&await t.makeXRCompatible(),W=e.getPixelRatio(),e.getSize(Y),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let We=null,et=null,Re=null;y.depth&&(Re=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,We=y.stencil?ds:es,et=y.stencil?us:jn);let ct={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(ct),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new xA(h.textureWidth,h.textureHeight,{format:ZA,type:rn,depthTexture:new hi(h.textureWidth,h.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,We),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let We={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,We),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new xA(d.framebufferWidth,d.framebufferHeight,{format:ZA,type:rn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),a=null,r=await i.requestReferenceSpace(o),de.setContext(i),de.start(),A.isPresenting=!0,A.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Te(ne){for(let re=0;re<ne.removed.length;re++){let We=ne.removed[re],et=D.indexOf(We);et>=0&&(D[et]=null,F[et].disconnect(We))}for(let re=0;re<ne.added.length;re++){let We=ne.added[re],et=D.indexOf(We);if(et===-1){for(let ct=0;ct<F.length;ct++)if(ct>=D.length){D.push(We),et=ct;break}else if(D[ct]===null){D[ct]=We,et=ct;break}if(et===-1)break}let Re=F[et];Re&&Re.connect(We)}}let pe=new J,Oe=new J;function qe(ne,re,We){pe.setFromMatrixPosition(re.matrixWorld),Oe.setFromMatrixPosition(We.matrixWorld);let et=pe.distanceTo(Oe),Re=re.projectionMatrix.elements,ct=We.projectionMatrix.elements,St=Re[14]/(Re[10]-1),X=Re[14]/(Re[10]+1),ce=(Re[9]+1)/Re[5],xe=(Re[9]-1)/Re[5],Ie=(Re[8]-1)/Re[0],ye=(ct[8]+1)/ct[0],Ne=St*Ie,Se=St*ye,Ve=et/(-Ie+ye),mt=Ve*-Ie;if(re.matrixWorld.decompose(ne.position,ne.quaternion,ne.scale),ne.translateX(mt),ne.translateZ(Ve),ne.matrixWorld.compose(ne.position,ne.quaternion,ne.scale),ne.matrixWorldInverse.copy(ne.matrixWorld).invert(),Re[10]===-1)ne.projectionMatrix.copy(re.projectionMatrix),ne.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{let nt=St+Ve,B=X+Ve,I=Ne-mt,ie=Se+(et-mt),he=ce*X/B*nt,Be=xe*X/B*nt;ne.projectionMatrix.makePerspective(I,ie,he,Be,nt,B),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert()}}function $e(ne,re){re===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(re.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(i===null)return;let re=ne.near,We=ne.far;p.texture!==null&&(p.depthNear>0&&(re=p.depthNear),p.depthFar>0&&(We=p.depthFar)),ee.near=Q.near=x.near=re,ee.far=Q.far=x.far=We,(ae!==ee.near||fe!==ee.far)&&(i.updateRenderState({depthNear:ee.near,depthFar:ee.far}),ae=ee.near,fe=ee.far),ee.layers.mask=ne.layers.mask|6,x.layers.mask=ee.layers.mask&3,Q.layers.mask=ee.layers.mask&5;let et=ne.parent,Re=ee.cameras;$e(ee,et);for(let ct=0;ct<Re.length;ct++)$e(Re[ct],et);Re.length===2?qe(ee,x,Q):ee.projectionMatrix.copy(x.projectionMatrix),ut(ne,ee,et)};function ut(ne,re,We){We===null?ne.matrix.copy(re.matrixWorld):(ne.matrix.copy(We.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(re.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(re.projectionMatrix),ne.projectionMatrixInverse.copy(re.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=ts*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return ee},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(ne){l=ne,h!==null&&(h.fixedFoveation=ne),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ne)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(ee)},this.getCameraTexture=function(ne){return u[ne]};let wt=null;function Mt(ne,re){if(c=re.getViewerPose(a||r),g=re,c!==null){let We=c.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let et=!1;We.length!==ee.cameras.length&&(ee.cameras.length=0,et=!0);for(let X=0;X<We.length;X++){let ce=We[X],xe=null;if(d!==null)xe=d.getViewport(ce);else{let ye=f.getViewSubImage(h,ce);xe=ye.viewport,X===0&&(e.setRenderTargetTextures(M,ye.colorTexture,ye.depthStencilTexture),e.setRenderTarget(M))}let Ie=k[X];Ie===void 0&&(Ie=new fA,Ie.layers.enable(X),Ie.viewport=new Nt,k[X]=Ie),Ie.matrix.fromArray(ce.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(ce.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(xe.x,xe.y,xe.width,xe.height),X===0&&(ee.matrix.copy(Ie.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale)),et===!0&&ee.cameras.push(Ie)}let Re=i.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&w){f=A.getBinding();let X=f.getDepthInformation(We[0]);X&&X.isValid&&X.texture&&p.init(X,i.renderState)}if(Re&&Re.includes("camera-access")&&w){e.state.unbindTexture(),f=A.getBinding();for(let X=0;X<We.length;X++){let ce=We[X].camera;if(ce){let xe=u[ce];xe||(xe=new Gs,u[ce]=xe);let Ie=f.getCameraImage(ce);xe.sourceTexture=Ie}}}}for(let We=0;We<F.length;We++){let et=D[We],Re=F[We];et!==null&&Re!==void 0&&Re.update(et,re,a||r)}wt&&wt(ne,re),re.detectedPlanes&&A.dispatchEvent({type:"planesdetected",data:re}),g=null}let de=new Th;de.setAnimationLoop(Mt),this.setAnimationLoop=function(ne){wt=ne},this.dispose=function(){}}},Qi=new nn,d1=new Vt;function p1(n,e){function t(p,u){p.matrixAutoUpdate===!0&&p.updateMatrix(),u.value.copy(p.matrix)}function A(p,u){u.color.getRGB(p.fogColor.value,Jl(n)),u.isFog?(p.fogNear.value=u.near,p.fogFar.value=u.far):u.isFogExp2&&(p.fogDensity.value=u.density)}function i(p,u,y,E,M){u.isMeshBasicMaterial||u.isMeshLambertMaterial?s(p,u):u.isMeshToonMaterial?(s(p,u),f(p,u)):u.isMeshPhongMaterial?(s(p,u),c(p,u)):u.isMeshStandardMaterial?(s(p,u),h(p,u),u.isMeshPhysicalMaterial&&d(p,u,M)):u.isMeshMatcapMaterial?(s(p,u),g(p,u)):u.isMeshDepthMaterial?s(p,u):u.isMeshDistanceMaterial?(s(p,u),w(p,u)):u.isMeshNormalMaterial?s(p,u):u.isLineBasicMaterial?(r(p,u),u.isLineDashedMaterial&&o(p,u)):u.isPointsMaterial?l(p,u,y,E):u.isSpriteMaterial?a(p,u):u.isShadowMaterial?(p.color.value.copy(u.color),p.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function s(p,u){p.opacity.value=u.opacity,u.color&&p.diffuse.value.copy(u.color),u.emissive&&p.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(p.map.value=u.map,t(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.bumpMap&&(p.bumpMap.value=u.bumpMap,t(u.bumpMap,p.bumpMapTransform),p.bumpScale.value=u.bumpScale,u.side===vA&&(p.bumpScale.value*=-1)),u.normalMap&&(p.normalMap.value=u.normalMap,t(u.normalMap,p.normalMapTransform),p.normalScale.value.copy(u.normalScale),u.side===vA&&p.normalScale.value.negate()),u.displacementMap&&(p.displacementMap.value=u.displacementMap,t(u.displacementMap,p.displacementMapTransform),p.displacementScale.value=u.displacementScale,p.displacementBias.value=u.displacementBias),u.emissiveMap&&(p.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,p.emissiveMapTransform)),u.specularMap&&(p.specularMap.value=u.specularMap,t(u.specularMap,p.specularMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest);let y=e.get(u),E=y.envMap,M=y.envMapRotation;E&&(p.envMap.value=E,Qi.copy(M),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),p.envMapRotation.value.setFromMatrix4(d1.makeRotationFromEuler(Qi)),p.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=u.reflectivity,p.ior.value=u.ior,p.refractionRatio.value=u.refractionRatio),u.lightMap&&(p.lightMap.value=u.lightMap,p.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,p.lightMapTransform)),u.aoMap&&(p.aoMap.value=u.aoMap,p.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,p.aoMapTransform))}function r(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,u.map&&(p.map.value=u.map,t(u.map,p.mapTransform))}function o(p,u){p.dashSize.value=u.dashSize,p.totalSize.value=u.dashSize+u.gapSize,p.scale.value=u.scale}function l(p,u,y,E){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.size.value=u.size*y,p.scale.value=E*.5,u.map&&(p.map.value=u.map,t(u.map,p.uvTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function a(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.rotation.value=u.rotation,u.map&&(p.map.value=u.map,t(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function c(p,u){p.specular.value.copy(u.specular),p.shininess.value=Math.max(u.shininess,1e-4)}function f(p,u){u.gradientMap&&(p.gradientMap.value=u.gradientMap)}function h(p,u){p.metalness.value=u.metalness,u.metalnessMap&&(p.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,p.metalnessMapTransform)),p.roughness.value=u.roughness,u.roughnessMap&&(p.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,p.roughnessMapTransform)),u.envMap&&(p.envMapIntensity.value=u.envMapIntensity)}function d(p,u,y){p.ior.value=u.ior,u.sheen>0&&(p.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),p.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(p.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,p.sheenColorMapTransform)),u.sheenRoughnessMap&&(p.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,p.sheenRoughnessMapTransform))),u.clearcoat>0&&(p.clearcoat.value=u.clearcoat,p.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(p.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,p.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(p.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===vA&&p.clearcoatNormalScale.value.negate())),u.dispersion>0&&(p.dispersion.value=u.dispersion),u.iridescence>0&&(p.iridescence.value=u.iridescence,p.iridescenceIOR.value=u.iridescenceIOR,p.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(p.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,p.iridescenceMapTransform)),u.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),u.transmission>0&&(p.transmission.value=u.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),u.transmissionMap&&(p.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,p.transmissionMapTransform)),p.thickness.value=u.thickness,u.thicknessMap&&(p.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=u.attenuationDistance,p.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(p.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(p.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=u.specularIntensity,p.specularColor.value.copy(u.specularColor),u.specularColorMap&&(p.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,p.specularColorMapTransform)),u.specularIntensityMap&&(p.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,u){u.matcap&&(p.matcap.value=u.matcap)}function w(p,u){let y=e.get(u).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:A,refreshMaterialUniforms:i}}function g1(n,e,t,A){let i={},s={},r=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,E){let M=E.program;A.uniformBlockBinding(y,M)}function a(y,E){let M=i[y.id];M===void 0&&(g(y),M=c(y),i[y.id]=M,y.addEventListener("dispose",p));let F=E.program;A.updateUBOMapping(y,F);let D=e.render.frame;s[y.id]!==D&&(h(y),s[y.id]=D)}function c(y){let E=f();y.__bindingPointIndex=E;let M=n.createBuffer(),F=y.__size,D=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,F,D),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,E,M),M}function f(){for(let y=0;y<o;y++)if(r.indexOf(y)===-1)return r.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){let E=i[y.id],M=y.uniforms,F=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let D=0,Y=M.length;D<Y;D++){let W=Array.isArray(M[D])?M[D]:[M[D]];for(let x=0,Q=W.length;x<Q;x++){let k=W[x];if(d(k,D,x,F)===!0){let ee=k.__offset,ae=Array.isArray(k.value)?k.value:[k.value],fe=0;for(let ue=0;ue<ae.length;ue++){let le=ae[ue],Te=w(le);typeof le=="number"||typeof le=="boolean"?(k.__data[0]=le,n.bufferSubData(n.UNIFORM_BUFFER,ee+fe,k.__data)):le.isMatrix3?(k.__data[0]=le.elements[0],k.__data[1]=le.elements[1],k.__data[2]=le.elements[2],k.__data[3]=0,k.__data[4]=le.elements[3],k.__data[5]=le.elements[4],k.__data[6]=le.elements[5],k.__data[7]=0,k.__data[8]=le.elements[6],k.__data[9]=le.elements[7],k.__data[10]=le.elements[8],k.__data[11]=0):(le.toArray(k.__data,fe),fe+=Te.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,ee,k.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(y,E,M,F){let D=y.value,Y=E+"_"+M;if(F[Y]===void 0)return typeof D=="number"||typeof D=="boolean"?F[Y]=D:F[Y]=D.clone(),!0;{let W=F[Y];if(typeof D=="number"||typeof D=="boolean"){if(W!==D)return F[Y]=D,!0}else if(W.equals(D)===!1)return W.copy(D),!0}return!1}function g(y){let E=y.uniforms,M=0,F=16;for(let Y=0,W=E.length;Y<W;Y++){let x=Array.isArray(E[Y])?E[Y]:[E[Y]];for(let Q=0,k=x.length;Q<k;Q++){let ee=x[Q],ae=Array.isArray(ee.value)?ee.value:[ee.value];for(let fe=0,ue=ae.length;fe<ue;fe++){let le=ae[fe],Te=w(le),pe=M%F,Oe=pe%Te.boundary,qe=pe+Oe;M+=Oe,qe!==0&&F-qe<Te.storage&&(M+=F-qe),ee.__data=new Float32Array(Te.storage/Float32Array.BYTES_PER_ELEMENT),ee.__offset=M,M+=Te.storage}}}let D=M%F;return D>0&&(M+=F-D),y.__size=M,y.__cache={},this}function w(y){let E={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(E.boundary=4,E.storage=4):y.isVector2?(E.boundary=8,E.storage=8):y.isVector3||y.isColor?(E.boundary=16,E.storage=12):y.isVector4?(E.boundary=16,E.storage=16):y.isMatrix3?(E.boundary=48,E.storage=48):y.isMatrix4?(E.boundary=64,E.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),E}function p(y){let E=y.target;E.removeEventListener("dispose",p);let M=r.indexOf(E.__bindingPointIndex);r.splice(M,1),n.deleteBuffer(i[E.id]),delete i[E.id],delete s[E.id]}function u(){for(let y in i)n.deleteBuffer(i[y]);r=[],i={},s={}}return{bind:l,update:a,dispose:u}}var ba=class{constructor(e={}){let{canvas:t=$f(),context:A=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:a=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let d;if(A!==null){if(typeof WebGLRenderingContext<"u"&&A instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=A.getContextAttributes().alpha}else d=r;let g=new Uint32Array(4),w=new Int32Array(4),p=null,u=null,y=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Tn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,F=!1;this._outputColorSpace=MA;let D=0,Y=0,W=null,x=-1,Q=null,k=new Nt,ee=new Nt,ae=null,fe=new bt(0),ue=0,le=t.width,Te=t.height,pe=1,Oe=null,qe=null,$e=new Nt(0,0,le,Te),ut=new Nt(0,0,le,Te),wt=!1,Mt=new rs,de=!1,ne=!1,re=new Vt,We=new J,et=new Nt,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function St(){return W===null?pe:1}let X=A;function ce(v,q){return t.getContext(v,q)}try{let v={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:a,powerPreference:c,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",L,!1),t.addEventListener("webglcontextrestored",O,!1),t.addEventListener("webglcontextcreationerror",H,!1),X===null){let q="webgl2";if(X=ce(q,v),X===null)throw ce(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let xe,Ie,ye,Ne,Se,Ve,mt,nt,B,I,ie,he,Be,ge,tt,ze,b,G,U,R,z,V,S,N;function m(){xe=new U0(X),xe.init(),V=new f1(X,xe),Ie=new C0(X,xe,e,V),ye=new l1(X,xe),Ie.reversedDepthBuffer&&h&&ye.buffers.depth.setReversed(!0),Ne=new N0(X),Se=new jm,Ve=new c1(X,xe,ye,Se,Ie,V,Ne),mt=new B0(M),nt=new D0(M),B=new Xd(X),S=new b0(X,B),I=new F0(X,B,Ne,S),ie=new k0(X,I,B,Ne),U=new z0(X,Ie,Ve),ze=new S0(Se),he=new Zm(M,mt,nt,xe,Ie,S,ze),Be=new p1(M,Se),ge=new _m,tt=new i1(xe),G=new Q0(M,mt,nt,ye,ie,d,l),b=new o1(M,ie,Ie),N=new g1(X,Ne,Ie,ye),R=new x0(X,xe,Ne),z=new L0(X,xe,Ne),Ne.programs=he.programs,M.capabilities=Ie,M.extensions=xe,M.properties=Se,M.renderLists=ge,M.shadowMap=b,M.state=ye,M.info=Ne}m();let C=new cc(M,X);this.xr=C,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let v=xe.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=xe.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(v){v!==void 0&&(pe=v,this.setSize(le,Te,!1))},this.getSize=function(v){return v.set(le,Te)},this.setSize=function(v,q,Z=!0){if(C.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}le=v,Te=q,t.width=Math.floor(v*pe),t.height=Math.floor(q*pe),Z===!0&&(t.style.width=v+"px",t.style.height=q+"px"),this.setViewport(0,0,v,q)},this.getDrawingBufferSize=function(v){return v.set(le*pe,Te*pe).floor()},this.setDrawingBufferSize=function(v,q,Z){le=v,Te=q,pe=Z,t.width=Math.floor(v*Z),t.height=Math.floor(q*Z),this.setViewport(0,0,v,q)},this.getCurrentViewport=function(v){return v.copy(k)},this.getViewport=function(v){return v.copy($e)},this.setViewport=function(v,q,Z,_){v.isVector4?$e.set(v.x,v.y,v.z,v.w):$e.set(v,q,Z,_),ye.viewport(k.copy($e).multiplyScalar(pe).round())},this.getScissor=function(v){return v.copy(ut)},this.setScissor=function(v,q,Z,_){v.isVector4?ut.set(v.x,v.y,v.z,v.w):ut.set(v,q,Z,_),ye.scissor(ee.copy(ut).multiplyScalar(pe).round())},this.getScissorTest=function(){return wt},this.setScissorTest=function(v){ye.setScissorTest(wt=v)},this.setOpaqueSort=function(v){Oe=v},this.setTransparentSort=function(v){qe=v},this.getClearColor=function(v){return v.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor(...arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha(...arguments)},this.clear=function(v=!0,q=!0,Z=!0){let _=0;if(v){let j=!1;if(W!==null){let be=W.texture.format;j=be===Jo||be===Ho||be===Yo}if(j){let be=W.texture.type,ve=be===rn||be===jn||be===hs||be===us||be===Oo||be===Xo,_e=G.getClearColor(),He=G.getClearAlpha(),Je=_e.r,Pe=_e.g,Ge=_e.b;ve?(g[0]=Je,g[1]=Pe,g[2]=Ge,g[3]=He,X.clearBufferuiv(X.COLOR,0,g)):(w[0]=Je,w[1]=Pe,w[2]=Ge,w[3]=He,X.clearBufferiv(X.COLOR,0,w))}else _|=X.COLOR_BUFFER_BIT}q&&(_|=X.DEPTH_BUFFER_BIT),Z&&(_|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X.clear(_)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",L,!1),t.removeEventListener("webglcontextrestored",O,!1),t.removeEventListener("webglcontextcreationerror",H,!1),G.dispose(),ge.dispose(),tt.dispose(),Se.dispose(),mt.dispose(),nt.dispose(),ie.dispose(),S.dispose(),N.dispose(),he.dispose(),C.dispose(),C.removeEventListener("sessionstart",we),C.removeEventListener("sessionend",De),je.stop()};function L(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function O(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;let v=Ne.autoReset,q=b.enabled,Z=b.autoUpdate,_=b.needsUpdate,j=b.type;m(),Ne.autoReset=v,b.enabled=q,b.autoUpdate=Z,b.needsUpdate=_,b.type=j}function H(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function T(v){let q=v.target;q.removeEventListener("dispose",T),K(q)}function K(v){Ae(v),Se.remove(v)}function Ae(v){let q=Se.get(v).programs;q!==void 0&&(q.forEach(function(Z){he.releaseProgram(Z)}),v.isShaderMaterial&&he.releaseShaderCache(v))}this.renderBufferDirect=function(v,q,Z,_,j,be){q===null&&(q=Re);let ve=j.isMesh&&j.matrixWorld.determinant()<0,_e=at(v,q,Z,_,j);ye.setMaterial(_,ve);let He=Z.index,Je=1;if(_.wireframe===!0){if(He=I.getWireframeAttribute(Z),He===void 0)return;Je=2}let Pe=Z.drawRange,Ge=Z.attributes.position,dt=Pe.start*Je,Et=(Pe.start+Pe.count)*Je;be!==null&&(dt=Math.max(dt,be.start*Je),Et=Math.min(Et,(be.start+be.count)*Je)),He!==null?(dt=Math.max(dt,0),Et=Math.min(Et,He.count)):Ge!=null&&(dt=Math.max(dt,0),Et=Math.min(Et,Ge.count));let It=Et-dt;if(It<0||It===1/0)return;S.setup(j,_,_e,Z,He);let Pt,Dt=R;if(He!==null&&(Pt=B.get(He),Dt=z,Dt.setIndex(Pt)),j.isMesh)_.wireframe===!0?(ye.setLineWidth(_.wireframeLinewidth*St()),Dt.setMode(X.LINES)):Dt.setMode(X.TRIANGLES);else if(j.isLine){let pt=_.linewidth;pt===void 0&&(pt=1),ye.setLineWidth(pt*St()),j.isLineSegments?Dt.setMode(X.LINES):j.isLineLoop?Dt.setMode(X.LINE_LOOP):Dt.setMode(X.LINE_STRIP)}else j.isPoints?Dt.setMode(X.POINTS):j.isSprite&&Dt.setMode(X.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)As("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Dt.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(xe.get("WEBGL_multi_draw"))Dt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let pt=j._multiDrawStarts,Ot=j._multiDrawCounts,Rt=j._multiDrawCount,TA=He?B.get(He).bytesPerElement:1,Ni=Se.get(_).currentProgram.getUniforms();for(let PA=0;PA<Rt;PA++)Ni.setValue(X,"_gl_DrawID",PA),Dt.render(pt[PA]/TA,Ot[PA])}else if(j.isInstancedMesh)Dt.renderInstances(dt,It,j.count);else if(Z.isInstancedBufferGeometry){let pt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ot=Math.min(Z.instanceCount,pt);Dt.renderInstances(dt,It,Ot)}else Dt.render(dt,It)};function P(v,q,Z){v.transparent===!0&&v.side===GA&&v.forceSinglePass===!1?(v.side=vA,v.needsUpdate=!0,ke(v,q,Z),v.side=bn,v.needsUpdate=!0,ke(v,q,Z),v.side=GA):ke(v,q,Z)}this.compile=function(v,q,Z=null){Z===null&&(Z=v),u=tt.get(Z),u.init(q),E.push(u),Z.traverseVisible(function(j){j.isLight&&j.layers.test(q.layers)&&(u.pushLight(j),j.castShadow&&u.pushShadow(j))}),v!==Z&&v.traverseVisible(function(j){j.isLight&&j.layers.test(q.layers)&&(u.pushLight(j),j.castShadow&&u.pushShadow(j))}),u.setupLights();let _=new Set;return v.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let be=j.material;if(be)if(Array.isArray(be))for(let ve=0;ve<be.length;ve++){let _e=be[ve];P(_e,Z,j),_.add(_e)}else P(be,Z,j),_.add(be)}),u=E.pop(),_},this.compileAsync=function(v,q,Z=null){let _=this.compile(v,q,Z);return new Promise(j=>{function be(){if(_.forEach(function(ve){Se.get(ve).currentProgram.isReady()&&_.delete(ve)}),_.size===0){j(v);return}setTimeout(be,10)}xe.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let te=null;function Ee(v){te&&te(v)}function we(){je.stop()}function De(){je.start()}let je=new Th;je.setAnimationLoop(Ee),typeof self<"u"&&je.setContext(self),this.setAnimationLoop=function(v){te=v,C.setAnimationLoop(v),v===null?je.stop():je.start()},C.addEventListener("sessionstart",we),C.addEventListener("sessionend",De),this.render=function(v,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),C.enabled===!0&&C.isPresenting===!0&&(C.cameraAutoUpdate===!0&&C.updateCamera(q),q=C.getCamera()),v.isScene===!0&&v.onBeforeRender(M,v,q,W),u=tt.get(v,E.length),u.init(q),E.push(u),re.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),Mt.setFromProjectionMatrix(re,An,q.reversedDepth),ne=this.localClippingEnabled,de=ze.init(this.clippingPlanes,ne),p=ge.get(v,y.length),p.init(),y.push(p),C.enabled===!0&&C.isPresenting===!0){let be=M.xr.getDepthSensingMesh();be!==null&&se(be,q,-1/0,M.sortObjects)}se(v,q,0,M.sortObjects),p.finish(),M.sortObjects===!0&&p.sort(Oe,qe),ct=C.enabled===!1||C.isPresenting===!1||C.hasDepthSensing()===!1,ct&&G.addToRenderList(p,v),this.info.render.frame++,de===!0&&ze.beginShadows();let Z=u.state.shadowsArray;b.render(Z,v,q),de===!0&&ze.endShadows(),this.info.autoReset===!0&&this.info.reset();let _=p.opaque,j=p.transmissive;if(u.setupLights(),q.isArrayCamera){let be=q.cameras;if(j.length>0)for(let ve=0,_e=be.length;ve<_e;ve++){let He=be[ve];Qe(_,j,v,He)}ct&&G.render(v);for(let ve=0,_e=be.length;ve<_e;ve++){let He=be[ve];Ue(p,v,He,He.viewport)}}else j.length>0&&Qe(_,j,v,q),ct&&G.render(v),Ue(p,v,q);W!==null&&Y===0&&(Ve.updateMultisampleRenderTarget(W),Ve.updateRenderTargetMipmap(W)),v.isScene===!0&&v.onAfterRender(M,v,q),S.resetDefaultState(),x=-1,Q=null,E.pop(),E.length>0?(u=E[E.length-1],de===!0&&ze.setGlobalState(M.clippingPlanes,u.state.camera)):u=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function se(v,q,Z,_){if(v.visible===!1)return;if(v.layers.test(q.layers)){if(v.isGroup)Z=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(q);else if(v.isLight)u.pushLight(v),v.castShadow&&u.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||Mt.intersectsSprite(v)){_&&et.setFromMatrixPosition(v.matrixWorld).applyMatrix4(re);let ve=ie.update(v),_e=v.material;_e.visible&&p.push(v,ve,_e,Z,et.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||Mt.intersectsObject(v))){let ve=ie.update(v),_e=v.material;if(_&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),et.copy(v.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),et.copy(ve.boundingSphere.center)),et.applyMatrix4(v.matrixWorld).applyMatrix4(re)),Array.isArray(_e)){let He=ve.groups;for(let Je=0,Pe=He.length;Je<Pe;Je++){let Ge=He[Je],dt=_e[Ge.materialIndex];dt&&dt.visible&&p.push(v,ve,dt,Z,et.z,Ge)}}else _e.visible&&p.push(v,ve,_e,Z,et.z,null)}}let be=v.children;for(let ve=0,_e=be.length;ve<_e;ve++)se(be[ve],q,Z,_)}function Ue(v,q,Z,_){let j=v.opaque,be=v.transmissive,ve=v.transparent;u.setupLightsView(Z),de===!0&&ze.setGlobalState(M.clippingPlanes,Z),_&&ye.viewport(k.copy(_)),j.length>0&&me(j,q,Z),be.length>0&&me(be,q,Z),ve.length>0&&me(ve,q,Z),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function Qe(v,q,Z,_){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[_.id]===void 0&&(u.state.transmissionRenderTarget[_.id]=new xA(1,1,{generateMipmaps:!0,type:xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float")?Kn:rn,minFilter:Zn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ut.workingColorSpace}));let be=u.state.transmissionRenderTarget[_.id],ve=_.viewport||k;be.setSize(ve.z*M.transmissionResolutionScale,ve.w*M.transmissionResolutionScale);let _e=M.getRenderTarget(),He=M.getActiveCubeFace(),Je=M.getActiveMipmapLevel();M.setRenderTarget(be),M.getClearColor(fe),ue=M.getClearAlpha(),ue<1&&M.setClearColor(16777215,.5),M.clear(),ct&&G.render(Z);let Pe=M.toneMapping;M.toneMapping=Tn;let Ge=_.viewport;if(_.viewport!==void 0&&(_.viewport=void 0),u.setupLightsView(_),de===!0&&ze.setGlobalState(M.clippingPlanes,_),me(v,Z,_),Ve.updateMultisampleRenderTarget(be),Ve.updateRenderTargetMipmap(be),xe.has("WEBGL_multisampled_render_to_texture")===!1){let dt=!1;for(let Et=0,It=q.length;Et<It;Et++){let Pt=q[Et],Dt=Pt.object,pt=Pt.geometry,Ot=Pt.material,Rt=Pt.group;if(Ot.side===GA&&Dt.layers.test(_.layers)){let TA=Ot.side;Ot.side=vA,Ot.needsUpdate=!0,Me(Dt,Z,_,pt,Ot,Rt),Ot.side=TA,Ot.needsUpdate=!0,dt=!0}}dt===!0&&(Ve.updateMultisampleRenderTarget(be),Ve.updateRenderTargetMipmap(be))}M.setRenderTarget(_e,He,Je),M.setClearColor(fe,ue),Ge!==void 0&&(_.viewport=Ge),M.toneMapping=Pe}function me(v,q,Z){let _=q.isScene===!0?q.overrideMaterial:null;for(let j=0,be=v.length;j<be;j++){let ve=v[j],_e=ve.object,He=ve.geometry,Je=ve.group,Pe=ve.material;Pe.allowOverride===!0&&_!==null&&(Pe=_),_e.layers.test(Z.layers)&&Me(_e,q,Z,He,Pe,Je)}}function Me(v,q,Z,_,j,be){v.onBeforeRender(M,q,Z,_,j,be),v.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),j.onBeforeRender(M,q,Z,_,v,be),j.transparent===!0&&j.side===GA&&j.forceSinglePass===!1?(j.side=vA,j.needsUpdate=!0,M.renderBufferDirect(Z,q,_,j,v,be),j.side=bn,j.needsUpdate=!0,M.renderBufferDirect(Z,q,_,j,v,be),j.side=GA):M.renderBufferDirect(Z,q,_,j,v,be),v.onAfterRender(M,q,Z,_,j,be)}function ke(v,q,Z){q.isScene!==!0&&(q=Re);let _=Se.get(v),j=u.state.lights,be=u.state.shadowsArray,ve=j.state.version,_e=he.getParameters(v,j.state,be,q,Z),He=he.getProgramCacheKey(_e),Je=_.programs;_.environment=v.isMeshStandardMaterial?q.environment:null,_.fog=q.fog,_.envMap=(v.isMeshStandardMaterial?nt:mt).get(v.envMap||_.environment),_.envMapRotation=_.environment!==null&&v.envMap===null?q.environmentRotation:v.envMapRotation,Je===void 0&&(v.addEventListener("dispose",T),Je=new Map,_.programs=Je);let Pe=Je.get(He);if(Pe!==void 0){if(_.currentProgram===Pe&&_.lightsStateVersion===ve)return lt(v,_e),Pe}else _e.uniforms=he.getUniforms(v),v.onBeforeCompile(_e,M),Pe=he.acquireProgram(_e,He),Je.set(He,Pe),_.uniforms=_e.uniforms;let Ge=_.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Ge.clippingPlanes=ze.uniform),lt(v,_e),_.needsLights=ft(v),_.lightsStateVersion=ve,_.needsLights&&(Ge.ambientLightColor.value=j.state.ambient,Ge.lightProbe.value=j.state.probe,Ge.directionalLights.value=j.state.directional,Ge.directionalLightShadows.value=j.state.directionalShadow,Ge.spotLights.value=j.state.spot,Ge.spotLightShadows.value=j.state.spotShadow,Ge.rectAreaLights.value=j.state.rectArea,Ge.ltc_1.value=j.state.rectAreaLTC1,Ge.ltc_2.value=j.state.rectAreaLTC2,Ge.pointLights.value=j.state.point,Ge.pointLightShadows.value=j.state.pointShadow,Ge.hemisphereLights.value=j.state.hemi,Ge.directionalShadowMap.value=j.state.directionalShadowMap,Ge.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ge.spotShadowMap.value=j.state.spotShadowMap,Ge.spotLightMatrix.value=j.state.spotLightMatrix,Ge.spotLightMap.value=j.state.spotLightMap,Ge.pointShadowMap.value=j.state.pointShadowMap,Ge.pointShadowMatrix.value=j.state.pointShadowMatrix),_.currentProgram=Pe,_.uniformsList=null,Pe}function Fe(v){if(v.uniformsList===null){let q=v.currentProgram.getUniforms();v.uniformsList=ms.seqWithValue(q.seq,v.uniforms)}return v.uniformsList}function lt(v,q){let Z=Se.get(v);Z.outputColorSpace=q.outputColorSpace,Z.batching=q.batching,Z.batchingColor=q.batchingColor,Z.instancing=q.instancing,Z.instancingColor=q.instancingColor,Z.instancingMorph=q.instancingMorph,Z.skinning=q.skinning,Z.morphTargets=q.morphTargets,Z.morphNormals=q.morphNormals,Z.morphColors=q.morphColors,Z.morphTargetsCount=q.morphTargetsCount,Z.numClippingPlanes=q.numClippingPlanes,Z.numIntersection=q.numClipIntersection,Z.vertexAlphas=q.vertexAlphas,Z.vertexTangents=q.vertexTangents,Z.toneMapping=q.toneMapping}function at(v,q,Z,_,j){q.isScene!==!0&&(q=Re),Ve.resetTextureUnits();let be=q.fog,ve=_.isMeshStandardMaterial?q.environment:null,_e=W===null?M.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:fi,He=(_.isMeshStandardMaterial?nt:mt).get(_.envMap||ve),Je=_.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Pe=!!Z.attributes.tangent&&(!!_.normalMap||_.anisotropy>0),Ge=!!Z.morphAttributes.position,dt=!!Z.morphAttributes.normal,Et=!!Z.morphAttributes.color,It=Tn;_.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(It=M.toneMapping);let Pt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Dt=Pt!==void 0?Pt.length:0,pt=Se.get(_),Ot=u.state.lights;if(de===!0&&(ne===!0||v!==Q)){let mA=v===Q&&_.id===x;ze.setState(_,v,mA)}let Rt=!1;_.version===pt.__version?(pt.needsLights&&pt.lightsStateVersion!==Ot.state.version||pt.outputColorSpace!==_e||j.isBatchedMesh&&pt.batching===!1||!j.isBatchedMesh&&pt.batching===!0||j.isBatchedMesh&&pt.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&pt.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&pt.instancing===!1||!j.isInstancedMesh&&pt.instancing===!0||j.isSkinnedMesh&&pt.skinning===!1||!j.isSkinnedMesh&&pt.skinning===!0||j.isInstancedMesh&&pt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&pt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&pt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&pt.instancingMorph===!1&&j.morphTexture!==null||pt.envMap!==He||_.fog===!0&&pt.fog!==be||pt.numClippingPlanes!==void 0&&(pt.numClippingPlanes!==ze.numPlanes||pt.numIntersection!==ze.numIntersection)||pt.vertexAlphas!==Je||pt.vertexTangents!==Pe||pt.morphTargets!==Ge||pt.morphNormals!==dt||pt.morphColors!==Et||pt.toneMapping!==It||pt.morphTargetsCount!==Dt)&&(Rt=!0):(Rt=!0,pt.__version=_.version);let TA=pt.currentProgram;Rt===!0&&(TA=ke(_,q,j));let Ni=!1,PA=!1,Cs=!1,Gt=TA.getUniforms(),OA=pt.uniforms;if(ye.useProgram(TA.program)&&(Ni=!0,PA=!0,Cs=!0),_.id!==x&&(x=_.id,PA=!0),Ni||Q!==v){ye.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),Gt.setValue(X,"projectionMatrix",v.projectionMatrix),Gt.setValue(X,"viewMatrix",v.matrixWorldInverse);let yA=Gt.map.cameraPosition;yA!==void 0&&yA.setValue(X,We.setFromMatrixPosition(v.matrixWorld)),Ie.logarithmicDepthBuffer&&Gt.setValue(X,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(_.isMeshPhongMaterial||_.isMeshToonMaterial||_.isMeshLambertMaterial||_.isMeshBasicMaterial||_.isMeshStandardMaterial||_.isShaderMaterial)&&Gt.setValue(X,"isOrthographic",v.isOrthographicCamera===!0),Q!==v&&(Q=v,PA=!0,Cs=!0)}if(j.isSkinnedMesh){Gt.setOptional(X,j,"bindMatrix"),Gt.setOptional(X,j,"bindMatrixInverse");let mA=j.skeleton;mA&&(mA.boneTexture===null&&mA.computeBoneTexture(),Gt.setValue(X,"boneTexture",mA.boneTexture,Ve))}j.isBatchedMesh&&(Gt.setOptional(X,j,"batchingTexture"),Gt.setValue(X,"batchingTexture",j._matricesTexture,Ve),Gt.setOptional(X,j,"batchingIdTexture"),Gt.setValue(X,"batchingIdTexture",j._indirectTexture,Ve),Gt.setOptional(X,j,"batchingColorTexture"),j._colorsTexture!==null&&Gt.setValue(X,"batchingColorTexture",j._colorsTexture,Ve));let XA=Z.morphAttributes;if((XA.position!==void 0||XA.normal!==void 0||XA.color!==void 0)&&U.update(j,Z,TA),(PA||pt.receiveShadow!==j.receiveShadow)&&(pt.receiveShadow=j.receiveShadow,Gt.setValue(X,"receiveShadow",j.receiveShadow)),_.isMeshGouraudMaterial&&_.envMap!==null&&(OA.envMap.value=He,OA.flipEnvMap.value=He.isCubeTexture&&He.isRenderTargetTexture===!1?-1:1),_.isMeshStandardMaterial&&_.envMap===null&&q.environment!==null&&(OA.envMapIntensity.value=q.environmentIntensity),PA&&(Gt.setValue(X,"toneMappingExposure",M.toneMappingExposure),pt.needsLights&&ot(OA,Cs),be&&_.fog===!0&&Be.refreshFogUniforms(OA,be),Be.refreshMaterialUniforms(OA,_,pe,Te,u.state.transmissionRenderTarget[v.id]),ms.upload(X,Fe(pt),OA,Ve)),_.isShaderMaterial&&_.uniformsNeedUpdate===!0&&(ms.upload(X,Fe(pt),OA,Ve),_.uniformsNeedUpdate=!1),_.isSpriteMaterial&&Gt.setValue(X,"center",j.center),Gt.setValue(X,"modelViewMatrix",j.modelViewMatrix),Gt.setValue(X,"normalMatrix",j.normalMatrix),Gt.setValue(X,"modelMatrix",j.matrixWorld),_.isShaderMaterial||_.isRawShaderMaterial){let mA=_.uniformsGroups;for(let yA=0,Ha=mA.length;yA<Ha;yA++){let ti=mA[yA];N.update(ti,TA),N.bind(ti,TA)}}return TA}function ot(v,q){v.ambientLightColor.needsUpdate=q,v.lightProbe.needsUpdate=q,v.directionalLights.needsUpdate=q,v.directionalLightShadows.needsUpdate=q,v.pointLights.needsUpdate=q,v.pointLightShadows.needsUpdate=q,v.spotLights.needsUpdate=q,v.spotLightShadows.needsUpdate=q,v.rectAreaLights.needsUpdate=q,v.hemisphereLights.needsUpdate=q}function ft(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(v,q,Z){let _=Se.get(v);_.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,_.__autoAllocateDepthBuffer===!1&&(_.__useRenderToTexture=!1),Se.get(v.texture).__webglTexture=q,Se.get(v.depthTexture).__webglTexture=_.__autoAllocateDepthBuffer?void 0:Z,_.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,q){let Z=Se.get(v);Z.__webglFramebuffer=q,Z.__useDefaultFramebuffer=q===void 0};let gt=X.createFramebuffer();this.setRenderTarget=function(v,q=0,Z=0){W=v,D=q,Y=Z;let _=!0,j=null,be=!1,ve=!1;if(v){let He=Se.get(v);if(He.__useDefaultFramebuffer!==void 0)ye.bindFramebuffer(X.FRAMEBUFFER,null),_=!1;else if(He.__webglFramebuffer===void 0)Ve.setupRenderTarget(v);else if(He.__hasExternalTextures)Ve.rebindTextures(v,Se.get(v.texture).__webglTexture,Se.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Ge=v.depthTexture;if(He.__boundDepthTexture!==Ge){if(Ge!==null&&Se.has(Ge)&&(v.width!==Ge.image.width||v.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(v)}}let Je=v.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(ve=!0);let Pe=Se.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Pe[q])?j=Pe[q][Z]:j=Pe[q],be=!0):v.samples>0&&Ve.useMultisampledRTT(v)===!1?j=Se.get(v).__webglMultisampledFramebuffer:Array.isArray(Pe)?j=Pe[Z]:j=Pe,k.copy(v.viewport),ee.copy(v.scissor),ae=v.scissorTest}else k.copy($e).multiplyScalar(pe).floor(),ee.copy(ut).multiplyScalar(pe).floor(),ae=wt;if(Z!==0&&(j=gt),ye.bindFramebuffer(X.FRAMEBUFFER,j)&&_&&ye.drawBuffers(v,j),ye.viewport(k),ye.scissor(ee),ye.setScissorTest(ae),be){let He=Se.get(v.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+q,He.__webglTexture,Z)}else if(ve){let He=q;for(let Je=0;Je<v.textures.length;Je++){let Pe=Se.get(v.textures[Je]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Je,Pe.__webglTexture,Z,He)}}else if(v!==null&&Z!==0){let He=Se.get(v.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,He.__webglTexture,Z)}x=-1},this.readRenderTargetPixels=function(v,q,Z,_,j,be,ve,_e=0){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=Se.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ve!==void 0&&(He=He[ve]),He){ye.bindFramebuffer(X.FRAMEBUFFER,He);try{let Je=v.textures[_e],Pe=Je.format,Ge=Je.type;if(!Ie.textureFormatReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ie.textureTypeReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=v.width-_&&Z>=0&&Z<=v.height-j&&(v.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+_e),X.readPixels(q,Z,_,j,V.convert(Pe),V.convert(Ge),be))}finally{let Je=W!==null?Se.get(W).__webglFramebuffer:null;ye.bindFramebuffer(X.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(v,q,Z,_,j,be,ve,_e=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=Se.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ve!==void 0&&(He=He[ve]),He)if(q>=0&&q<=v.width-_&&Z>=0&&Z<=v.height-j){ye.bindFramebuffer(X.FRAMEBUFFER,He);let Je=v.textures[_e],Pe=Je.format,Ge=Je.type;if(!Ie.textureFormatReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ie.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let dt=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,dt),X.bufferData(X.PIXEL_PACK_BUFFER,be.byteLength,X.STREAM_READ),v.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+_e),X.readPixels(q,Z,_,j,V.convert(Pe),V.convert(Ge),0);let Et=W!==null?Se.get(W).__webglFramebuffer:null;ye.bindFramebuffer(X.FRAMEBUFFER,Et);let It=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await eh(X,It,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,dt),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,be),X.deleteBuffer(dt),X.deleteSync(It),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,q=null,Z=0){let _=Math.pow(2,-Z),j=Math.floor(v.image.width*_),be=Math.floor(v.image.height*_),ve=q!==null?q.x:0,_e=q!==null?q.y:0;Ve.setTexture2D(v,0),X.copyTexSubImage2D(X.TEXTURE_2D,Z,0,0,ve,_e,j,be),ye.unbindTexture()};let it=X.createFramebuffer(),Ke=X.createFramebuffer();this.copyTextureToTexture=function(v,q,Z=null,_=null,j=0,be=null){be===null&&(j!==0?(As("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),be=j,j=0):be=0);let ve,_e,He,Je,Pe,Ge,dt,Et,It,Pt=v.isCompressedTexture?v.mipmaps[be]:v.image;if(Z!==null)ve=Z.max.x-Z.min.x,_e=Z.max.y-Z.min.y,He=Z.isBox3?Z.max.z-Z.min.z:1,Je=Z.min.x,Pe=Z.min.y,Ge=Z.isBox3?Z.min.z:0;else{let XA=Math.pow(2,-j);ve=Math.floor(Pt.width*XA),_e=Math.floor(Pt.height*XA),v.isDataArrayTexture?He=Pt.depth:v.isData3DTexture?He=Math.floor(Pt.depth*XA):He=1,Je=0,Pe=0,Ge=0}_!==null?(dt=_.x,Et=_.y,It=_.z):(dt=0,Et=0,It=0);let Dt=V.convert(q.format),pt=V.convert(q.type),Ot;q.isData3DTexture?(Ve.setTexture3D(q,0),Ot=X.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Ve.setTexture2DArray(q,0),Ot=X.TEXTURE_2D_ARRAY):(Ve.setTexture2D(q,0),Ot=X.TEXTURE_2D),X.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,q.flipY),X.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),X.pixelStorei(X.UNPACK_ALIGNMENT,q.unpackAlignment);let Rt=X.getParameter(X.UNPACK_ROW_LENGTH),TA=X.getParameter(X.UNPACK_IMAGE_HEIGHT),Ni=X.getParameter(X.UNPACK_SKIP_PIXELS),PA=X.getParameter(X.UNPACK_SKIP_ROWS),Cs=X.getParameter(X.UNPACK_SKIP_IMAGES);X.pixelStorei(X.UNPACK_ROW_LENGTH,Pt.width),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Pt.height),X.pixelStorei(X.UNPACK_SKIP_PIXELS,Je),X.pixelStorei(X.UNPACK_SKIP_ROWS,Pe),X.pixelStorei(X.UNPACK_SKIP_IMAGES,Ge);let Gt=v.isDataArrayTexture||v.isData3DTexture,OA=q.isDataArrayTexture||q.isData3DTexture;if(v.isDepthTexture){let XA=Se.get(v),mA=Se.get(q),yA=Se.get(XA.__renderTarget),Ha=Se.get(mA.__renderTarget);ye.bindFramebuffer(X.READ_FRAMEBUFFER,yA.__webglFramebuffer),ye.bindFramebuffer(X.DRAW_FRAMEBUFFER,Ha.__webglFramebuffer);for(let ti=0;ti<He;ti++)Gt&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Se.get(v).__webglTexture,j,Ge+ti),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Se.get(q).__webglTexture,be,It+ti)),X.blitFramebuffer(Je,Pe,ve,_e,dt,Et,ve,_e,X.DEPTH_BUFFER_BIT,X.NEAREST);ye.bindFramebuffer(X.READ_FRAMEBUFFER,null),ye.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(j!==0||v.isRenderTargetTexture||Se.has(v)){let XA=Se.get(v),mA=Se.get(q);ye.bindFramebuffer(X.READ_FRAMEBUFFER,it),ye.bindFramebuffer(X.DRAW_FRAMEBUFFER,Ke);for(let yA=0;yA<He;yA++)Gt?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,XA.__webglTexture,j,Ge+yA):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,XA.__webglTexture,j),OA?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,mA.__webglTexture,be,It+yA):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,mA.__webglTexture,be),j!==0?X.blitFramebuffer(Je,Pe,ve,_e,dt,Et,ve,_e,X.COLOR_BUFFER_BIT,X.NEAREST):OA?X.copyTexSubImage3D(Ot,be,dt,Et,It+yA,Je,Pe,ve,_e):X.copyTexSubImage2D(Ot,be,dt,Et,Je,Pe,ve,_e);ye.bindFramebuffer(X.READ_FRAMEBUFFER,null),ye.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else OA?v.isDataTexture||v.isData3DTexture?X.texSubImage3D(Ot,be,dt,Et,It,ve,_e,He,Dt,pt,Pt.data):q.isCompressedArrayTexture?X.compressedTexSubImage3D(Ot,be,dt,Et,It,ve,_e,He,Dt,Pt.data):X.texSubImage3D(Ot,be,dt,Et,It,ve,_e,He,Dt,pt,Pt):v.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,be,dt,Et,ve,_e,Dt,pt,Pt.data):v.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,be,dt,Et,Pt.width,Pt.height,Dt,Pt.data):X.texSubImage2D(X.TEXTURE_2D,be,dt,Et,ve,_e,Dt,pt,Pt);X.pixelStorei(X.UNPACK_ROW_LENGTH,Rt),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,TA),X.pixelStorei(X.UNPACK_SKIP_PIXELS,Ni),X.pixelStorei(X.UNPACK_SKIP_ROWS,PA),X.pixelStorei(X.UNPACK_SKIP_IMAGES,Cs),be===0&&q.generateMipmaps&&X.generateMipmap(Ot),ye.unbindTexture()},this.initRenderTarget=function(v){Se.get(v).__webglFramebuffer===void 0&&Ve.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Ve.setTextureCube(v,0):v.isData3DTexture?Ve.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Ve.setTexture2DArray(v,0):Ve.setTexture2D(v,0),ye.unbindTexture()},this.resetState=function(){D=0,Y=0,W=null,ye.reset(),S.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ut._getUnpackColorSpace()}};function Fh(n,e,t,A,i){let s=new xA(1,1,{depthBuffer:!1,format:dr,minFilter:QA,magFilter:QA}),r=new Hn,o=new _t({uniforms:{heightMap:{value:t},pxSize:A,extent:i,blend:{value:1}},depthTest:!1,depthWrite:!1,transparent:!0,vertexShader:"varying vec2 uv0;void main(){uv0=uv; gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
  varying vec2 uv0;
  uniform sampler2D heightMap;
  uniform float blend;
  uniform vec2 pxSize,extent;
  float at(vec2 offset){
   return texture2D(heightMap,uv0+offset*pxSize).x;
  }
  void main(){
   float h=at(vec2(0));
   vec4 k=vec4(1.,1.,.7071068,.7071068)*(108./(pxSize.x*extent.x));
   vec4 a=(vec4(at(vec2(1,0)),at(vec2(0,1)),at(vec2(1,1)),at(vec2(1,-1)))-h)*k;
   vec4 b=(vec4(at(vec2(-1,0)),at(vec2(0,-1)),at(vec2(-1,-1)),at(vec2(-1,1)))-h)*k;
   // a and b point away from the centre. Compare angles for folds, then
   // detect depth steps separately so a receding wall still has an outline.
   vec4 turn=1.-(1.-a*b)*inversesqrt((1.+a*a)*(1.+b*b));
   vec4 jump=abs(a+b);
   vec4 gap=smoothstep(vec4(1.65),vec4(4.4),jump)*
            smoothstep(vec4(.40),vec4(.87),jump/(abs(a)+abs(b)+.32));
   vec4 fold=smoothstep(vec4(.09),vec4(.34),turn);
   vec4 edge=max(gap,fold*.935);
   // Orthogonal and diagonal responses together keep the stroke width
   // consistent across diagonal spans and horizontal roof lines.
   float ink=dot(edge,vec4(.49,.49,.25,.25));
   vec2 border=min(uv0,1.-uv0)/pxSize;
   gl_FragColor=vec4(min(ink,1.)*step(1.,min(border.x,border.y)),0.,0.,blend);
  }`});r.add(new Xt(new NA(2,2),o));let l=[[-7,1],[-5,-5],[-3,7],[-1,-1],[1,5],[3,-7],[5,3],[7,-3]].map(([f,h])=>[f/16,h/16]),a=new FA({colorWrite:!1});function c(f){o.uniforms.blend.value=1/(f+1),n.setRenderTarget(s),n.autoClear=f===0,n.render(r,e),n.autoClear=!0}return{texture:s.texture,render(f,h,d,g){let{width:w,height:p}=d;s.setSize(w,p);let u=h.projectionMatrix.elements,y=u[12],E=u[13];if(g){let F=n.shadowMap.autoUpdate;n.shadowMap.autoUpdate=!1,f.overrideMaterial=a;for(let D=0;D<l.length;D++)u[12]=y+2*l[D][0]/w,u[13]=E+2*l[D][1]/p,n.setRenderTarget(d),n.render(f,h),c(D);u[12]=y,u[13]=E,f.overrideMaterial=null,n.shadowMap.autoUpdate=F}n.setRenderTarget(d);let M=h.layers.mask;h.layers.enable(1),n.render(f,h),h.layers.mask=M,g||c(0)}}}var Lh=`
 if(brush>5.5 && gl_FragColor.a<.799 && vNatural<.5){
   vec3 s=sqrt(max(vec3(0.),rawTint));
   float t=dot(s,vec3(.25,.61,.14));
   float warm=smoothstep(.035,.27,s.r-s.g);
   float gold=smoothstep(.071,.29,s.g-s.b)*smoothstep(-.08,.06,s.r-s.g);
   float cool=smoothstep(.037,.22,s.b-s.r);
   float green=smoothstep(.047,.18,s.g-s.r)*smoothstep(.0,.09,s.g-s.b);
   float light=clamp(dot(gl_FragColor.rgb,vec3(.25,.61,.14))/max(.001,dot(diffuseColor.rgb,vec3(.25,.61,.14))),0.,1.45);
   float rim=pow(1.-abs(normal.z),2.);
   vec3 finish=gl_FragColor.rgb;
   if(brush>10.5){
     // A swatch is chosen per object before lighting, so roofs and trees keep their own hues.
     float soft = float(brush==14. || brush==15.);
     float toon = float(brush==12. || brush==13.);
     float graphic = float(brush==16. || brush==17.);
     float shade=1.-smoothstep(.48,1.11,light);
     float band=.57*(1.-smoothstep(.59,.65,light))+.43*(1.-smoothstep(.87,.93,light));
     shade=mix(shade,band,.38+.37*toon+.18*graphic);
     finish=rawTint*(1.02-(.231+.104*toon+.024*graphic-.092*soft)*shade);
     finish=mix(finish,vec3(.28,.107,.071),shade*(.044+.054*soft)*(1.-toon));
     float catchlight=pow(max(dot(normal,normalize(vec3(-.31,.46,.86))),0.),73.);
     finish+=catchlight*(.065+.17*toon)*(1.-graphic);
     finish+=rim*(.027+.047*soft)*(1.-graphic);
     finish=mix(finish,rawTint,.18*graphic);
   }else if(brush<6.5){
     // Opal: peach, cool shadows, a directional pearlescent coat and two soft boxes.
     vec3 glaze=mix(vec3(.13,.094,.295),vec3(1.,.945,.82),smoothstep(.24,1.07,t));
     glaze=mix(glaze,vec3(.356,.767,1.),cool*.93);
     glaze=mix(glaze,vec3(.131,.825,.602),green);
     glaze=mix(glaze,vec3(1.,.29,.455),warm);
     glaze=mix(glaze,vec3(1.,.674,.378),gold);
     float a=pow(max(dot(normal,normalize(vec3(-.4,.42,1.))),0.),23.);
     float b=pow(max(dot(normal,normalize(vec3(.63,.24,.7))),0.),48.);
     vec3 irr=.55+.4*cos(5.1*normal.z+normal.x*1.8+vec3(1.,3.,5.));
     finish=glaze*light*vec3(.966,.98,1.12)+irr*(.058+.415*rim)+a*.63+b*.43;
     finish=mix(vec3(.097,.07,.21),finish,.3+.7*smoothstep(.07,.56,t));
   }else if(brush<7.5){
     // Paper cut: flat stock, two graphic shadow steps and unprinted highlights.
     vec3 stock=mix(vec3(.006,.012,.048),vec3(1.,.937,.73),step(.661,t));
     if(cool>.22)stock=vec3(.009,.074,.91);
     if(green>.18)stock=vec3(.02,.39,.243);
     if(gold>.18)stock=vec3(1.,.564,.003);
     if(warm>.24)stock=vec3(1.,.055,.009);
     if(t<.345)stock=vec3(.007,.011,.034);
     finish=stock*(.48+.28*smoothstep(.54,.60,light)+.28*smoothstep(.96,1.02,light));
     finish+=vec3(.006,.009,.026)*(1.-step(.74,light));
   }else if(brush>9.5){
     // Lantern: blue-violet buildings with warm window lights and blue reflected edges.
     vec3 night=mix(vec3(.005,.003,.036),vec3(.099,.102,.316),smoothstep(.24,1.,t));
     night=mix(night,vec3(.017,.19,.245),green);
     night=mix(night,vec3(.664,.062,.124),warm);
     night=mix(night,vec3(.616,.215,.052),gold*.87);
     finish=night*light*light*.82+vec3(.004,.007,.03)+rim*vec3(.148,.114,.294);
     float skyglass=cool*(1.-smoothstep(.73,.84,t))*smoothstep(.35,.54,t);
     float lemon=gold*smoothstep(.77,.91,t);
     float lamp=smoothstep(.28,.705,max(skyglass,lemon));
     finish=mix(finish,vec3(1.5,.68,.14)+light*.21,lamp);
     finish+=vec3(.121,.16,.285)*smoothstep(.963,1.,t);
   }
   gl_FragColor.rgb=finish;
 }`,Nh=`
  vec2 grainCoords=mat2(.866,-.5,.5,.866)*gl_FragCoord.xy;
  if(weight>2.5&&weight<3.5){
    // Plaster: smooth, nearly white faces with contact shadows in the recesses.
    bw=1.-.21*paperShadow;
    bw=mix(bw,(.763+.221*value)*exp(-occ*.095)-.174*paperShadow-.035*edge,infill);
  }else if(weight>3.5&&weight<4.5){
    // Newsprint: dot radius follows the local tonal value.
    float radius=.61*pow(paperShadow,.75);
    float dots=1.-smoothstep(radius-.086,radius+.086,length(fract(grainCoords/5.35)-.5));
    bw=1.-.26*paperShadow;
    bw=mix(bw,(1.-.96*dots)*(1.-.985*edge)*smoothstep(.015,.31,value),infill);
  }else if(weight>4.5){
    // Onyx: dark masses with wire-white edges.
    bw=mix(1.-.52*paperShadow,.013+.126*pow(value,3.)+.60*edge,infill);
  }`,zh=`
    }else if(edition>5.5&&edition<6.5){
     color=rgb*vec3(.995,1.,1.025)+.029*edge;
    }else if(edition>6.5&&edition<7.5){
     float fleck=noise(paper*.894)-.5;
     color=rgb*(1.+.077*n+.046*fleck)+.007*fleck;
    }else if(edition>7.5&&edition<8.5){
     // Hibiscus: two overlapping raspberry & apricot halftones.
     float plateY=clamp(value+(n+speckle)*.05,0.,1.);
     float berry=clamp(.65-plateY+.68*(rgb.r-rgb.g),0.,1.);
     vec3 cream=vec3(1.,.897,.688), coral=vec3(1.,.06,.168), plum=vec3(.16,.008,.052);
     float dotDist=length(fract(grainCoords/5.6)-.5);
     float dots=1.-smoothstep(.54*sqrt(berry)-.084,.54*sqrt(berry)+.084,dotDist);
     color=mix(cream,vec3(.988,.308,.402),1.-smoothstep(.18,.92,plateY));
     color=mix(color,coral,.64*dots+.29*berry);
     color=mix(color,plum,clamp(.75*edge+.91*(1.-smoothstep(.03,.23,plateY)),0.,1.));
     color*=1.+.082*(n+speckle);
    }else if(edition>8.5&&edition<9.5){
     // Blueprint: nearly white contours and ruled hatching printed on cyanotype blue.
     vec3 cyan=mix(vec3(.005,.014,.126),vec3(.023,.208,.763),value);
     float pen=hatch(grainCoords.x,.045,6.5);
     color=mix(cyan,vec3(.78,.965,1.),clamp(.986*edge+.155*pen*paperShadow,0.,1.));
     color+=vec3(.002,.009,.032)*(speckle+n);
    }else if(edition>10.5){
     // Warm pencil, dark marine ink and the finer lines of the two travel posters.
     float soft=float(edition==14. || edition==15.);
     float bold=float(edition==12. || edition==13.);
     float poster=float(edition>=16.);
     float tipWidth=clamp(1.61+bold*.61+soft*.29-poster*.1,1.,2.29);
     // Opposite samples cancel a planar slope. A roof should never read as a pen stroke.
     vec2 sx=px*tipWidth,sy=py*tipWidth;
     vec2 bend=vec2(texture2D(heights,st+sx).r+texture2D(heights,st-sx).r,
                    texture2D(heights,st+sy).r+texture2D(heights,st-sy).r)-2.*d;
     float contour=max(edge,smoothstep(.75,2.94,max(bend.x,bend.y)*k/tipWidth));
     float fiber=noise(paper*.42)-.5;
     float pressure=clamp(.91+bold*.05-poster*.17+fiber*.13,0.,1.);
     float tone=(.016+soft*.035+poster*.072)*(n+speckle*.46+fiber*.61);
     vec3 shaded=min(plate.rgb,vec3(1.))*exp(-occ*vec3(.046-.015*soft-.02*poster));
     color=shaded*(1.+tone);
     // Mix in optical space to preserve the thin brown outlines at homepage size.
     vec3 lineInk=mix(inkColor,shaded,.045*bold);
     color=pow(mix(sqrt(max(color,vec3(.0))),sqrt(lineInk),pressure*contour),vec3(2.));
    }else if(edition>9.5){
     vec3 glow=vec3(0.);
     vec2 ray=vec2(.822,.57);
     for(int j=0;j<10;j++){
      vec4 lamp=texture2D(image,st+ray*(.024+.013*float(j))/extent);
      glow+=smoothstep(.74,1.24,lamp.r)*level(lamp.a)*vec3(.034,.014,.005);
      ray=mat2(-.7374,.6755,-.6755,-.7374)*ray;
     }
     color=rgb+glow+vec3(.027,.018,.071)*edge;
`;var Ir=.612,m1=2.5*Ir,{abs:Ci,sin:Rn,cos:Si,max:Dn,min:Ba,sqrt:w1}=Math;function M1(n,e,t){let A=Dn(t-Ci(n-e),0);return Ba(n,e)-A*A/(4*t)}function Sa(n,e,t){return w1(Dn(n,0)**2+Dn(e,0)**2)+Ba(Dn(n,e),0)-t}function v1(n,e,t,A,i,s,r,o,l,a){for(let c=0;c<e;c++){let f=i+o*c,h=Dn(-2.5,Ba(2.5,Math.round(f/Ir+.5)-.5)),d=f-h*Ir,g=Ci(d),w=Ci(f)-m1,p=.304+.0035*Si(9*h),u=.0012*Rn(23*f)+8e-4*Rn(56*f+1)+5e-4*Si(131*f),y=.0018*Rn(f*33)+.0013*Si(f*63),E=.0036*(1+Si(2*Math.PI*f/Ir)),M=.008*(.5+.5*Rn(148*f+Rn(23*f)))**7*(.65+.35*Si(48*f));for(let F=0;F<t;F++){let D=s+l*F,Y=.047*Dn(0,1-Dn(0,D-.01)/.069)**3,W=.07+.006*Rn((D-.108)*14)+.002*Si(8*h)+Y,x=Ci(d+.0015*Rn(31*D+2*h))-.019-Y*.21,Q=D-p+.056,k=Ci(D-.088-u+E+M*.5)-.014-M*.5,ee=Ci(D-.201+y+E*.61+M*.28)-.012-M*.28;for(let ae=0;ae<A;ae++){let fe=Ci(r+a*ae),ue=Sa(x,fe-.022-Y*.21,W-.019),le=Sa(ue+.056,Q,.056),Te=Ba(Sa(k,fe-.017,.034),Sa(ee,fe-.016,.032)),pe=M1(le,Dn(Te,w),.029);n[c+e*(F+t*ae)]=Dn(.006-D,pe+u*.63)}}}}function kh(){let r=-1.6829999999999998,o=-.015,l=-32*.009/2,a=new Float32Array(307*47*33);v1(a,307,47,33,r,o,l,.011,.0073,.009);let c=new Int32Array(a.length),f=[],h=[],d=[1,307,307*47],g=[0,1,307,308,307*47,307*47+1,307*47+307,307*47+307+1];for(let u=0;u<32;u++)for(let y=0;y<46;y++)for(let E=0;E<306;E++){let M=E+307*(y+47*u),F=0;for(let k=0;k<8;k++)a[M+g[k]]<0&&(F|=1<<k);if(!F||F===255)continue;let D=0,Y=0,W=0,x=0;for(let k=0;k<7;k++)for(let ee=0;ee<3;ee++){let ae=1<<ee;if(k&ae)continue;let fe=M+g[k],ue=a[fe],le=a[fe+d[ee]];if(ue<0==le<0)continue;let Te=ue/(ue-le);D+=(k&1)+(ee===0?Te:0),Y+=(k>>1&1)+(ee===1?Te:0),W+=(k>>2)+(ee===2?Te:0),x++}let Q=c[M]=f.length/3;f.push(r+.011*(E+D/x),o+.0073*(y+Y/x),l+.009*(u+W/x));for(let k=0;k<3;k++){if(a[M]<0==a[M+d[k]]<0)continue;let ee=d[(k+1)%3],ae=d[(k+2)%3],fe=c[M-ee],ue=c[M-ee-ae],le=c[M-ae];F&1?h.push(Q,fe,ue,Q,ue,le):h.push(Q,le,ue,Q,ue,fe)}}let w=new Float32Array(f.length/3*2);for(let u=0;u<f.length;u+=3)w[u/3*2]=f[u],w[u/3*2+1]=f[u+1];let p=new Jt;return p.setAttribute("uv",new qt(w,2)),p.setAttribute("position",new xt(f,3)),p.setIndex(h),p.computeVertexNormals(),p}function I1(){let n=document.createElement("canvas");n.width=4096,n.height=512;let e=n.getContext("2d");e.fillStyle="black",e.fillRect(0,0,n.width,n.height),e.translate(2048,512),e.scale(4096/3.6,-512/.45),e.lineJoin="round",e.lineCap="round";function t(i,s,r){e.save(),e.translate(i*Ir,.14);let o=new qA(s.map(([a,c])=>new J(a*.156,c*.082,0))),l=o.getPoint(0);e.strokeStyle="white";for(let a=1;a<=72;a++){let c=a/72,f=o.getPoint(c);e.lineWidth=r*(.67+.29*Rn(Math.PI*c)**.38+.059*Si(23*c)+.028*Rn(117*c)),e.beginPath(),e.moveTo(l.x,l.y),e.lineTo(f.x,f.y),e.stroke(),l=f}e.restore()}t(-1,[[.54,.41],[.67,.78],[.27,.89],[-.32,.55],[-.6,-.18],[-.54,-.67],[-.23,-.81],[.28,-.63],[.64,-.28]],.035),t(0,[[-.89,-.86],[-.58,.3],[-.36,.89],[-.22,.27],[-.06,-.41],[.32,.27],[.82,.87],[.7,-.11],[.62,-.8]],.032),t(1,[[-.42,.85],[-.58,.04],[-.57,-.58],[-.3,-.78],[.08,-.61],[.46,.19],[.68,.88],[.53,-.22],[.51,-.72],[.69,-.66]],.036),t(-2,[[.02,-.71],[-.53,.19],[-.44,.59],[-.18,.61],[0,.27],[.36,.69],[.57,.47],[.49,.06],[-.03,-.76]],.023),t(2,[[-.48,-.69],[.12,.8],[.31,-.65],[-.61,.25],[.65,.34],[-.53,-.63]],.021);for(let i of[-2,2])for(let s of[-1,1])t(i,[[s*.79,.25],[s*.99,.48]],.014),t(i,[[s*.82,-.22],[s*1.04,-.31]],.012);let A=new Sn(n);return A.anisotropy=4,A}function Wh(){let n;return e=>{n??=I1(),e.uniforms.paintMask={value:n},e.vertexShader=`varying vec2 fencePoint;
`+e.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   fencePoint=uv;
  `),e.fragmentShader=`uniform sampler2D paintMask; varying vec2 fencePoint;
`+e.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec3 localTone=modelTint;
   float chalk=texture2D(paintMask,vec2(.5+fencePoint.x/3.6,fencePoint.y/.45)).r;
   if(fencePoint.y>0.){
    // A mint bay between two raspberry bays, like a fresh coat over the earlier red.
    float mintBay=1.-smoothstep(.400,.414,abs(fencePoint.x)+.003*sin(72.*fencePoint.y)+.001*cos(178.*fencePoint.y));
    vec3 mintInk=vec3(.035,.386,.311);
    vec3 whitewash=vec3(1.,.986,.923);
    diffuseColor.rgb=mix(mix(vColor.rgb,mintInk,mintBay*highlight),mix(vec3(.96),whitewash,highlight),chalk);
    localTone=mix(mix(modelTint,mintInk,mintBay*float(brush<10.5)),whitewash,chalk);
   }
  `).replace("vec3 rawTint=modelTint;","vec3 rawTint=localTone;").replace("#include <tonemapping_fragment>",`
   if(fencePoint.y>0.){
    float lobe=max(0.,dot(normal,normalize(vec3(-.28,.40,.87))));
    float gloss=pow(lobe,16.)*.069+pow(lobe,65.)*.032;
    gl_FragColor.rgb*=.78+.22*smoothstep(-.51,.25,normal.y);
    gl_FragColor.rgb+=gloss*(1.-.9*chalk);
   }
   #include <tonemapping_fragment>
  `)}}var Vh=new UA,Ta=new J,Ms=class extends lr{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],A=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(A),this.setAttribute("position",new xt(e,3)),this.setAttribute("uv",new xt(t,2))}applyMatrix4(e){let t=this.attributes.instanceStart,A=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),A.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let A=new Gn(t,6,1);return this.setAttribute("instanceStart",new JA(A,3,0)),this.setAttribute("instanceEnd",new JA(A,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let A=new Gn(t,6,1);return this.setAttribute("instanceColorStart",new JA(A,3,0)),this.setAttribute("instanceColorEnd",new JA(A,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new sr(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new UA);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Vh.setFromBufferAttribute(t),this.boundingBox.union(Vh))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cn),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let A=this.boundingSphere.center;this.boundingBox.getCenter(A);let i=0;for(let s=0,r=e.count;s<r;s++)Ta.fromBufferAttribute(e,s),i=Math.max(i,A.distanceToSquared(Ta)),Ta.fromBufferAttribute(t,s),i=Math.max(i,A.distanceToSquared(Ta));this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}};Ze.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Le(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};IA.line={uniforms:Mr.merge([Ze.common,Ze.fog,Ze.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		void trimSegment( const in vec4 start, inout vec4 end ) {

			// trim end segment so it terminates between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
			float nearEstimate = - 0.5 * b / a;

			float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

			end.xyz = mix( start.xyz, end.xyz, alpha );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
				vUv = uv;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					trimSegment( start, end );

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					trimSegment( end, start );

				}

			}

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = normalize( mix( start.xyz, end.xyz, 0.5 ) );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
				clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				// Find the closest points on the view ray and the line segment
				vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
				vec3 lineDir = worldEnd - worldStart;
				vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

				vec3 p1 = worldStart + lineDir * params.x;
				vec3 p2 = rayEnd * params.y;
				vec3 delta = p1 - p2;
				float len = length( delta );
				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};var vs=class extends _t{constructor(e){super({type:"LineMaterial",uniforms:Mr.clone(IA.line.uniforms),vertexShader:IA.line.vertexShader,fragmentShader:IA.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var hc=new Nt,Oh=new J,Xh=new J,rA=new Nt,oA=new Nt,dn=new Nt,uc=new J,dc=new Vt,aA=new cr,Yh=new J,Pa=new UA,Ra=new cn,pn=new Nt,gn,Bi;function Hh(n,e,t){return pn.set(0,0,-e,1).applyMatrix4(n.projectionMatrix),pn.multiplyScalar(1/pn.w),pn.x=Bi/t.width,pn.y=Bi/t.height,pn.applyMatrix4(n.projectionMatrixInverse),pn.multiplyScalar(1/pn.w),Math.abs(Math.max(pn.x,pn.y))}function E1(n,e){let t=n.matrixWorld,A=n.geometry,i=A.attributes.instanceStart,s=A.attributes.instanceEnd,r=Math.min(A.instanceCount,i.count);for(let o=0,l=r;o<l;o++){aA.start.fromBufferAttribute(i,o),aA.end.fromBufferAttribute(s,o),aA.applyMatrix4(t);let a=new J,c=new J;gn.distanceSqToSegment(aA.start,aA.end,c,a),c.distanceTo(a)<Bi*.5&&e.push({point:c,pointOnLine:a,distance:gn.origin.distanceTo(c),object:n,face:null,faceIndex:o,uv:null,uv1:null})}}function y1(n,e,t){let A=e.projectionMatrix,s=n.material.resolution,r=n.matrixWorld,o=n.geometry,l=o.attributes.instanceStart,a=o.attributes.instanceEnd,c=Math.min(o.instanceCount,l.count),f=-e.near;gn.at(1,dn),dn.w=1,dn.applyMatrix4(e.matrixWorldInverse),dn.applyMatrix4(A),dn.multiplyScalar(1/dn.w),dn.x*=s.x/2,dn.y*=s.y/2,dn.z=0,uc.copy(dn),dc.multiplyMatrices(e.matrixWorldInverse,r);for(let h=0,d=c;h<d;h++){if(rA.fromBufferAttribute(l,h),oA.fromBufferAttribute(a,h),rA.w=1,oA.w=1,rA.applyMatrix4(dc),oA.applyMatrix4(dc),rA.z>f&&oA.z>f)continue;if(rA.z>f){let E=rA.z-oA.z,M=(rA.z-f)/E;rA.lerp(oA,M)}else if(oA.z>f){let E=oA.z-rA.z,M=(oA.z-f)/E;oA.lerp(rA,M)}rA.applyMatrix4(A),oA.applyMatrix4(A),rA.multiplyScalar(1/rA.w),oA.multiplyScalar(1/oA.w),rA.x*=s.x/2,rA.y*=s.y/2,oA.x*=s.x/2,oA.y*=s.y/2,aA.start.copy(rA),aA.start.z=0,aA.end.copy(oA),aA.end.z=0;let w=aA.closestPointToPointParameter(uc,!0);aA.at(w,Yh);let p=kA.lerp(rA.z,oA.z,w),u=p>=-1&&p<=1,y=uc.distanceTo(Yh)<Bi*.5;if(u&&y){aA.start.fromBufferAttribute(l,h),aA.end.fromBufferAttribute(a,h),aA.start.applyMatrix4(r),aA.end.applyMatrix4(r);let E=new J,M=new J;gn.distanceSqToSegment(aA.start,aA.end,M,E),t.push({point:M,pointOnLine:E,distance:gn.origin.distanceTo(M),object:n,face:null,faceIndex:h,uv:null,uv1:null})}}}var Da=class extends Xt{constructor(e=new Ms,t=new vs({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,A=e.attributes.instanceEnd,i=new Float32Array(2*t.count);for(let r=0,o=0,l=t.count;r<l;r++,o+=2)Oh.fromBufferAttribute(t,r),Xh.fromBufferAttribute(A,r),i[o]=o===0?0:i[o-1],i[o+1]=i[o]+Oh.distanceTo(Xh);let s=new Gn(i,2,1);return e.setAttribute("instanceDistanceStart",new JA(s,1,0)),e.setAttribute("instanceDistanceEnd",new JA(s,1,1)),this}raycast(e,t){let A=this.material.worldUnits,i=e.camera;i===null&&!A&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let s=e.params.Line2!==void 0&&e.params.Line2.threshold||0;gn=e.ray;let r=this.matrixWorld,o=this.geometry,l=this.material;Bi=l.linewidth+s,o.boundingSphere===null&&o.computeBoundingSphere(),Ra.copy(o.boundingSphere).applyMatrix4(r);let a;if(A)a=Bi*.5;else{let f=Math.max(i.near,Ra.distanceToPoint(gn.origin));a=Hh(i,f,l.resolution)}if(Ra.radius+=a,gn.intersectsSphere(Ra)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),Pa.copy(o.boundingBox).applyMatrix4(r);let c;if(A)c=Bi*.5;else{let f=Math.max(i.near,Pa.distanceToPoint(gn.origin));c=Hh(i,f,l.resolution)}Pa.expandByScalar(c),gn.intersectsBox(Pa)!==!1&&(A?E1(this,t):y1(this,i,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(hc),this.material.uniforms.resolution.value.set(hc.z,hc.w))}};var Er=new J;function jA(n,e,t,A,i,s){let r=2*Math.PI*i/4,o=Math.max(s-2*i,0),l=Math.PI/4;Er.copy(e),Er[A]=0,Er.normalize();let a=.5*r/(r+o),c=1-Er.angleTo(n)/l;return Math.sign(Er[t])===1?c*a:o/(r+o)+a+a*(1-c)}var Ua=class n extends fn{constructor(e=1,t=1,A=1,i=2,s=.1){let r=i*2+1;if(s=Math.min(e/2,t/2,A/2,s),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:A,segments:i,radius:s},r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new J,a=new J,c=new J(e,t,A).divideScalar(2).subScalar(s),f=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,g=f.length/6,w=new J,p=.5/r;for(let u=0,y=0;u<f.length;u+=3,y+=2)switch(l.fromArray(f,u),a.copy(l),a.x-=Math.sign(a.x)*p,a.y-=Math.sign(a.y)*p,a.z-=Math.sign(a.z)*p,a.normalize(),f[u+0]=c.x*Math.sign(l.x)+a.x*s,f[u+1]=c.y*Math.sign(l.y)+a.y*s,f[u+2]=c.z*Math.sign(l.z)+a.z*s,h[u+0]=a.x,h[u+1]=a.y,h[u+2]=a.z,Math.floor(u/g)){case 0:w.set(1,0,0),d[y+0]=jA(w,a,"z","y",s,A),d[y+1]=1-jA(w,a,"y","z",s,t);break;case 1:w.set(-1,0,0),d[y+0]=1-jA(w,a,"z","y",s,A),d[y+1]=1-jA(w,a,"y","z",s,t);break;case 2:w.set(0,1,0),d[y+0]=1-jA(w,a,"x","z",s,e),d[y+1]=jA(w,a,"z","x",s,A);break;case 3:w.set(0,-1,0),d[y+0]=1-jA(w,a,"x","z",s,e),d[y+1]=1-jA(w,a,"z","x",s,A);break;case 4:w.set(0,0,1),d[y+0]=1-jA(w,a,"x","y",s,e),d[y+1]=1-jA(w,a,"y","x",s,t);break;case 5:w.set(0,0,-1),d[y+0]=jA(w,a,"x","y",s,e),d[y+1]=1-jA(w,a,"y","x",s,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};function qh(n,e=!1){let t=n[0].index!==null,A=new Set(Object.keys(n[0].attributes)),i=new Set(Object.keys(n[0].morphAttributes)),s={},r={},o=n[0].morphTargetsRelative,l=new Jt,a=0;for(let c=0;c<n.length;++c){let f=n[c],h=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!A.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(f.attributes[d]),h++}if(h!==A.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.morphAttributes[d])}if(e){let d;if(t)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(a,d,c),a+=d}}if(t){let c=0,f=[];for(let h=0;h<n.length;++h){let d=n[h].index;for(let g=0;g<d.count;++g)f.push(d.getX(g)+c);c+=n[h].attributes.position.count}l.setIndex(f)}for(let c in s){let f=Jh(s[c]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,f)}for(let c in r){let f=r[c][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let h=0;h<f;++h){let d=[];for(let w=0;w<r[c].length;++w)d.push(r[c][w][h]);let g=Jh(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(g)}}return l}function Jh(n){let e,t,A,i=-1,s=0;for(let a=0;a<n.length;++a){let c=n[a];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(A===void 0&&(A=c.normalized),A!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=c.gpuType),i!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*t}let r=new e(s),o=new qt(r,t,A),l=0;for(let a=0;a<n.length;++a){let c=n[a];if(c.isInterleavedBufferAttribute){let f=l/t;for(let h=0,d=c.count;h<d;h++)for(let g=0;g<t;g++){let w=c.getComponent(h,g);o.setComponent(h+f,g,w)}}else r.set(c.array,l);l+=c.count*t}return i!==void 0&&(o.gpuType=i),o}var Xe=Math.PI,gA=(...n)=>new J(...n),nA=16776954,rt=16777215,Tt=15922422,sA=13555163,Bt=4409685,pc=11715017,kt=9543078,EA=11195622,dA=16706221,Fa=16699067,Es=16629969,ys=15189728,SA=10866617,Zh=11521689,Is=7518883,iA=16419196,Gh={photography:["photography","paris","nyc","rome","tokyo","beijing","balloon"],hk:["hk","boc","ridge","studio","water","ding","ferry"],pit:["pit","mall","gates","grove","fence","skywalk","pausch","bridge"],to:["to","city","cn","maples","ttc"]},b1=n=>Object.keys(Gh).find(e=>Gh[e].includes(n))||n,gc={hk:EA,pit:dA,to:Fa,jewelry:Es,reading:ys,photography:SA,podcast:16761228};function jh(n,e,t){let A=[.35,.05,.46,.18,.53][e],i=new bt(n).lerp(new bt(rt),e===t?.55:A);return i.terrace=e,[e%2?16053492:rt,i]}var oe=(n,e=rt)=>[e,n];function Ye(n,e=0,t=0,A=0,i=0){let s=new yn;return n.add(s),s.position.set(e,t,A),s.rotation.y=i,s}function yt(n,...e){let t=Ye(n,...e);return t.userData.moving=!0,t}var vc=zi.map(n=>n.colors.map(e=>new bt(e))),Ic={value:vc[0]},Kh={value:2,set(n){this.value=n,Ic.value=vc[n-11]||vc[0]}},_h={value:new J},x1={fffefa:16775913,ffffff:16776168,f2f4f6:14084589,ced5db:10205905,434955:1651530,b2c1c9:4684962,"919da6":3234161,aad4e6:6926550,feeaad:16760921,fecebb:16768682,fdc0d1:16284253,e7c6e0:8234188,a5cfb9:4621968,afce99:11122008,"72baa3":3246464,fa897c:15029037,b7d491:10599023,add19a:9481586,efd7a2:16372360,"99bed1":4814489,fba792:14575163,"6eab9d":3303291,"575e76":2706019,"84a9c6":5281218,c74e50:13053731,fdd358:16761674,f4b834:14644001,"87bbcf":4553368,"79afc8":3701658,"5091af":2381687,"87bac9":9155786,"547ca9":4618139,"9ad6c1":5743247,"87c6e2":4290967,d59a70:11888184,ffdfad:16760936,"633b34":5911594,ffba93:16755337,ffb345:16755211,ffced0:9879499,e67358:2522535,e5d7ed:12246244,"6677ac":15160876,"9dcfdc":5416909,ff9286:15297091,"2e6574":1655893,"417d84":3040898,"1d4352":1258567,"568a97":5150142,336579:3171462,"83b6be":7713487,"42787c":2117223,"3669aa":2316989,ffdfce:13754851,ffecdd:15068648,ffdaca:16774357,"7a5167":1919077,"80a5ac":2318712,"9a90a9":4286873,"739fa6":3569286,e95854:14825255},C1=new FA;function Wt(n,e,t,A,i,s){let r=new Xt(e,C1);return r.userData.tones=Array.isArray(t)?t:[t,t],r.position.set(A,i,s),n.add(r),r}var $=(n,e,t,A,i,s,r,o=rt,l=0)=>Wt(n,l?new Ua(i,s,r,1,l):new fn(i,s,r),o,e,t,A),Ce=(n,e,t,A,i,s,r=rt,o=i,l=18)=>Wt(n,new ui(o,i,s,l),r,e,t,A),At=(n,e,t,A,i,s,r,o=rt,l=14)=>{let a=Wt(n,new ir(1,l,Math.max(8,l*.7|0)),o,e,t,A);return a.scale.set(i,s,r),a},ht=(n,e,t,A,i=rt,s=8)=>{let r=gA(...e),o=gA(...t),l=o.clone().sub(r),a=Ce(n,...r.lerp(o,.5).toArray(),A,l.length(),i,A,s);return a.quaternion.setFromUnitVectors(gA(0,1,0),l.normalize()),a};function zt(n,e,t,A=rt,i=28){return Wt(n,new gi(new qA(e.map(s=>gA(...s))),i,t,7,!1),A,0,0,0)}function BA(n,e,t,A,i,s,r,o=.018){let l=new AA(e,{depth:t,curveSegments:10,bevelEnabled:o>0,bevelSegments:2,bevelSize:o,bevelThickness:o});return l.rotateX(-Xe/2),Wt(n,l,r,A,i,s)}function Ti(n,e,t,A,i,s,r=48){return Wt(n,new cs(e.map(o=>new Le(...o)),r),s,t,A,i)}function _n(n,e,t){let A=Array.from({length:120},(i,s)=>{let r=s/120*Xe*2,o=1+.068*Math.cos(3*r+t)+.037*Math.sin(5*r-t)+.02*Math.sin(7*r+t);return new Le(Math.cos(r)*o*n,Math.sin(r)*o*e)});return new jt(A)}function st(n){return n.userData.level=-1,n}function pA(n){return n.userData.level=1,n}function CA(n,e){(n.userData.strokes??=[]).push(e)}function WA(n,e,t,A,i){st(ht(n,e,t,A,i)),CA(n,[e,t])}var mc=new vs({color:new bt().setScalar(-16),opacity:.8,transparent:!0,blending:sn,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1.5,polygonOffsetUnits:-4});function S1(n,e,t,A,i,s,r){let o=st(Ye(n,e,0,t));pA(BA(n,_n(A,i,s),.71,e,-.71,t,rt,0));for(let l=0;l<5;l++){let a=1-.022*l;BA(o,_n(A*a,i*a,s),.137,0,-.164-l*.176,0,jh(r,l,4),.018)}return o}function wc(n,e,t,A,i,s,r,o,l=rt){for(let a of[s,Math.ceil(s/2)]){let c=r*s/a,f=(a===s?st:pA)(Ye(n,e,t,A+(c-r)/2));for(let h=0;h<a;h++){let d=(a-h)*o*s/a;$(f,0,d*.5,c*h,i,d,c+.003,l,.009)}}}function yr(n,e,t,A=.95,i=0,s=0){let r=Ye(n,e,i,t,s*2.1);Ce(r,0,.28*A,0,A*.032,A*.56,11775658,A*.022,9);let o=oe([Zh,9358230,SA,10082224,16761813][s%5],s%5===4?16379630:14871013);return s%3===1?At(r,0,A*.685,0,.185*A,.415*A,.185*A,o,28):(pA(At(r,0,A*.69,0,.312*A,.34*A,.312*A,o,32)),st(At(r,0,A*.69,0,.296*A,.323*A,.26*A,o)),st(At(r,-.18*A,A*.6,0,.175*A,.194*A,.169*A,o)),st(At(r,.158*A,A*.62,.074*A,.183*A,.213*A,.175*A,o))),r}function Pi(n,e,t,A=0,i=.38,s=dA,r=.32){let o=Ye(n,e,A,t,r);o.scale.setScalar(i),ht(o,[-.05,.5,0],[-.12,.05,.12],.057,kt),ht(o,[.05,.5,0],[.1,.05,-.16],.053,kt),Ce(o,0,.542,0,.155,.43,oe(s,sA),.117,10),At(o,0,.883,0,.129,.141,.128,Tt),At(o,0,.94,-.025,.136,.11,.124,8884377)}var La=16/3,Ri=2*Xe;function Na(n,e,t){return kA.clamp(.36+.5*((n??e)-e)/(t-e),0,1)}function za(n,e,t){let A=kA.damp(n,e,12,Math.min(.05,t));return Math.abs(e-A)<.002?e:A}function Qr(n,...e){let t=yt(n,...e);return t.userData.decoration=!0,t.visible=!1,t}function Mc(n,e,t,A,i){let s=Qr(n,e,t,A),r=new jt;r.moveTo(0,1);for(let[l,a]of[[.78,0],[0,-1],[-.78,0],[0,1]])r.quadraticCurveTo(0,0,l,a);let o=Wt(s,new AA(r,{depth:.026,bevelEnabled:!1,curveSegments:6}),oe(16775358),0,0,0);return o.rotation.x=-.48,(l,a)=>{let c=l*Math.sin(Xe*Math.min(1,Math.max(0,a)))**2;s.visible=c>.02,s.scale.setScalar(1e-4+i*c),s.rotation.z=.38*(a-.5)}}function B1(n,e,t){let A=new Map,i=new Map;function s(o,l,a,c=0){o.userData.moving&&(l=o,a=new Vt);for(let f of o.userData.strokes??[]){i.has(l)||i.set(l,[]);let h=f.map(d=>gA(...d).applyMatrix4(a).toArray());for(let d=1;d<h.length;d++)i.get(l).push(...h[d-1],...h[d])}for(let f of[...o.children]){f.updateMatrix();let h=a.clone().multiply(f.matrix),d=f.userData.level??c;if(!f.isMesh){s(f,l,h,d);continue}let g=f.geometry;g.index&&(g=g.toNonIndexed()),g.applyMatrix4(h),e.finish?f.userData.mural||g.setAttribute("uv",new qt(new Float32Array(g.attributes.position.count*2),2)):g.deleteAttribute("uv");for(let[w,p]of f.userData.tones.entries()){let u=new Float32Array(g.attributes.position.count*3),y=new bt(p);if(w){let E=Uc(e.id,y,p);g.setAttribute("printRole",new qt(new Uint8Array(g.attributes.position.count).fill(E),1));let M=[16761761,14786168,16764077,16759443,16746362,1667161].includes(y.getHex())||e.id==="beijing"&&[2315425,1587566,4159674].includes(y.getHex());g.setAttribute("naturalInk",new qt(new Float32Array(g.attributes.position.count).fill(M?1:0),1))}w||y.setScalar(y.r*.2126+y.g*.7152+y.b*.0722);for(let E=0;E<u.length;E+=3)y.toArray(u,E);if(w){let E=new bt(x1[y.getHexString()]??y),M=new Float32Array(u.length);for(let F=0;F<u.length;F+=3)E.toArray(M,F);g.setAttribute("pigment",new qt(M,3))}g.setAttribute(w?"tint":"color",new qt(u,3))}A.has(l)||A.set(l,[]),A.get(l).push({geom:g,detail:d}),o.remove(f)}}s(n,n,new Vt);for(let[o,l]of i){let a=new Da(new Ms().setPositions(l),mc);a.layers.set(1),a.onBeforeRender=c=>{let{width:f,height:h}=c.getRenderTarget();mc.resolution.set(f,h),mc.linewidth=2.08},a.userData.item=e,a.userData.drawOutline=c=>a.visible=c,a.visible=!1,o.add(a),t.push(a)}let r=new mi({vertexColors:!0});r.customProgramCacheKey=()=>e.finish?e.id:e.id==="route"?"rail":"district",r.onBeforeCompile=o=>{o.uniforms.highlight=e.shade,o.uniforms.brush=Kh,o.uniforms.printColors=Ic,o.fragmentShader=`varying float vNatural;uniform float highlight;
`+o.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.a=.8-.775*highlight;`),o.vertexShader=`attribute float naturalInk;varying float vNatural;attribute vec3 tint,pigment; uniform float highlight,brush;
`+o.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
vNatural=naturalInk;vColor.xyz=mix(color,mix(tint,pigment,brush==0.?1.:0.),highlight);`),e.id!=="route"&&(o.fragmentShader=o.fragmentShader.replace(".775*highlight;","(.63+.169*vNatural)*highlight;")),e.id==="route"&&(o.uniforms.linked=_h,o.vertexShader=`varying float railX;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
railX=position.x;`),o.fragmentShader=`varying float railX;uniform vec3 linked;
`+o.fragmentShader.replace("gl_FragColor.a=.8-.775*highlight;",`
     float crossing=smoothstep(-7.14,-6.85,railX);
     float shore=smoothstep(5.64,6.72,railX);
     float pigmentLevel=max(highlight,mix(mix(linked.x,linked.y,crossing),linked.z,shore));
     gl_FragColor.rgb=mix(gl_FragColor.rgb,gl_FragColor.rgb*vec3(.69,.856,.92),pigmentLevel*(1.-highlight));
     gl_FragColor.a=.8-.63*pigmentLevel;`)),o.vertexShader=`attribute float printRole;
   uniform vec3 printColors[${Ai.length}];
   varying vec3 modelTint;
  `+o.vertexShader.replace("vNatural=naturalInk;","modelTint=brush>10.5?printColors[int(printRole)]:tint;vNatural=naturalInk;"),o.fragmentShader=`varying vec3 modelTint;uniform float brush;
`+o.fragmentShader.replace("#include <tonemapping_fragment>",`vec3 rawTint=modelTint;
`+Lh+`
#include <tonemapping_fragment>`),e.finish?.(o)};for(let[o,l]of A){l.sort((w,p)=>w.detail-p.detail);let a=qh(l.map(w=>w.geom)),c=new Xt(a,r),f=0,h=0;for(let{geom:w,detail:p}of l)p<0&&(f+=w.attributes.position.count),p<=0&&(h+=w.attributes.position.count);let d=a.attributes.position.count;(f||h!==d)&&(c.userData.drawOutline=w=>a.setDrawRange(w?f:0,w?d-f:h),c.userData.drawOutline(!1));let g=!1;for(let w=o;w;w=w.parent)if(w.userData.decoration){g=!0;break}c.castShadow=c.receiveShadow=!g,c.userData.item=e,o.add(c),g||t.push(c)}}function $h(n){let e=[],t=[],A=[],i=Ye(n);function s(b,G,U,R,z,V,S=[0,0,0],N,m){let C={id:b,zone:b1(b),name:R,location:z,tip:V,anchor:gA(...S),color:N,destination:m,root:Ye(i,G,0,U),shade:{value:0},power:0,speed:0};return t.push(C),C}for(let[b,G,U,R,z,V,S,N]of[["hk",-9.7,4.35,4.22,3.92,1.4,"Hong Kong","Architecture"],["pit",.26,-.05,4.3,4.18,3.2,"Pittsburgh","Carnegie Mellon"],["to",9.75,-3.68,4.03,3.68,4.32,"Toronto","Product design"]]){let m=s(b,G,U,S,N,N,[0,3.23,0],gc[b],b);m.terrain=!0,m.shoreline=_n(R*.989,z*.989,V).getPoints(),S1(m.root,0,0,R,z,V,gc[b])}let r=s("ridge",-9.7,4.35,"The hillside","Hong Kong","A pixel city in progress",[.05,3.58,-1.53],EA,"pixel"),o=r.root;for(let b=0;b<13;b++){let G=b/12,U=_n(3.06-2.42*G,1.78-1.24*G,2.41+.37*G);st(BA(o,U,.151,.036-.41*G,.008+b*.177,-1.14-.67*G,oe([8898995,13033401,7648674,11917207][b%4],b%3===1?14870501:rt),.014)),b%3===0&&pA(BA(o,U,(b===12?1:3)*.177-.039,.036-.41*G,.014+b*.177,-1.14-.67*G,rt,.018))}o.updateWorldMatrix(!0,!0),[[-1.17,-.32,.78,.89],[-1.249,-1.96,.862,1.55],[-.928,-.815,.696,1.245],[-.31,-.41,.81,.9],[.503,-1.893,.857,1.8],[.436,-1.25,.758,1.53],[1.5,-1.59,.93,1.936],[1.91,-1.9,.77,1.395],[2.37,-1.22,1.1,.85],[2.621,-.679,.75,.331],[3.11,-.675,.89,0],[-2.95,-.834,.936,.165],[-3.316,-.27,.836,0],[-.557,.249,.774,.173],[-.955,.33,.58,.03]].forEach(([b,G,U,R],z)=>{let S=new Mi(gA(b-9.7,6,G+4.35),gA(0,-1,0)).intersectObjects(o.children.filter(m=>m.userData.level!==1),!1)[0]?.point.y??0,N=yr(o,b,G,U,S-.018,z%4);r.action??=[],r.action.push(m=>N.rotation.z=m*(.077+.05*Math.sin(z)))});let l=s("boc",-11.99,3.298,"Bank of China Tower","Central, Hong Kong","I. M. Pei\u2019s prismatic skyline",[0,6.94,0],EA,"hk");{let S=function(L,O){let H=new Jt;H.setAttribute("position",new xt(L.flat(),3)),H.setIndex([0,1,2,2,1,0]),H.computeVertexNormals();let T=H.toNonIndexed();T.computeVertexNormals(),Wt(b,T,O,0,0,0)},b=Ye(l.root,0,.37,0,.36),G=.989,U=G/2,R=G*315/312;$(b,0,.078,0,1.161,.37,1.161,Tt);let z=[[-U,U],[U,U],[U,-U],[-U,-U]],V=[4,5,3,2],N=[0,.17,0];for(let L=0;L<4;L++){let[O,H]=z[L],[T,K]=z[(L+1)%4],Ae=V[L],P=[O,.17,H],te=[T,.17,K],Ee=.17+R*Ae,we=[O,Ee+(L>=2?R:0),H],De=[T,Ee+(L<2?R:0),K],je=[0,Ee+R*.5,0],se=oe([7974856,5280175,8895177,5536937][L],[12700624,10202815,14344430,9808055][L]);S([P,te,we],se),S([we,te,De],se),S([we,De,je],oe(9816029,sA));for(let[Qe,me]of[[P,we],[te,De]])S([Qe,me,je],oe(5805747,11188414)),S([Qe,je,N],se),st(ht(b,Qe,me,.019)),st(ht(b,me,je,.026));st(ht(b,N,je,.018));let Ue=(Qe,me)=>[O+(T-O)*Qe,me,H+(K-H)*Qe];for(let Qe=1;Qe<8;Qe++){let me=Qe/8;st(ht(b,Ue(me,.17),Ue(me,we[1]*(1-me)+De[1]*me),.0058,oe(12182511,sA),4))}for(let Qe=0;Qe<Ae;Qe++){let me=.17+Qe*R;for(let Me of[0,1])WA(b,Ue(Me,me),Ue(1-Me,me+R),.021,rt);WA(b,Ue(0,me),Ue(1,me),.014,Tt);for(let Me=1;Me<6;Me++)st(ht(b,Ue(0,me+Me*R/6),Ue(1,me+Me*R/6),.005,oe(6590652,10070964),4))}WA(b,Ue(0,Ee),Ue(1,Ee),.018,rt),WA(b,we,De,.025,rt)}let m=yt(b),C=.17+6*R;for(let L of[-1,1]){let O=U-.045,H=-U+.165+L*.127;Ce(m,O,C+.374,H,.016,1.37,8950945,.011,10),Ce(m,O,C+1.067,H,.018,.046,oe(iA,kt))}l.action=[L=>m.position.y=.055*L]}let a=s("ferry",-12.23,5.76,"Star Ferry","Victoria Harbour","Across the water",[0,.96,0],SA,"ferry");{let b=t.find(Ae=>Ae.id==="hk"),G=oe(8112859,14739433),U=(Ae,P)=>[Ae-a.root.position.x,a.root.position.z-P],R=new jt,z=yt(a.root,0,.008,0);b.shoreline.slice(60,86).forEach(({x:Ae,y:P},te)=>{R[te?"lineTo":"moveTo"](...U(b.root.position.x+Ae,b.root.position.z-P))}),R.bezierCurveTo(...U(-10.51,8.18),...U(-11.18,7.52),...U(-11.05,7.08)),R.bezierCurveTo(...U(-10.97,6.78),...U(-9.91,6.56),...U(-9.96,5.84)),R.bezierCurveTo(...U(-10.02,5.26),...U(-11.32,5.12),...U(-11.83,4.61)),R.bezierCurveTo(...U(-12.3,4.18),...U(-13.6,4.65),...U(-13.89,4.35)),R.closePath(),BA(z,R,.028,0,0,0,G,.005);for(let[Ae,P,te]of[[-.54,.84,.38],[-.24,.93,.19],[.37,1.37,.42],[.62,1.46,.23],[.91,1.35,.12]])st(ht(z,[Ae-te/2,.043,P],[Ae+te/2,.043,P],.011,rt));let V=-.56,S=yt(a.root,0,.008,0,V),N=yt(S);BA(N,_n(1.548,.912,.07),.028,0,0,0,G,.005);let m=yt(S,0,.073,0),C=yt(S);a.boat=m,a.isolate=Ae=>{z.visible=!Ae,N.visible=Ae,S.rotation.y=Ae?.213:V,m.scale.setScalar(Ae?1:.9),C.scale.set(Ae?1:.9,1,Ae?1:.9)},a.isolate(!1);let L=oe(1667161,7765892),O=oe(2638680,8751758),H=(Ae,P,te,Ee,we)=>{let De=new jt;return De.moveTo(-Ae,0),De.bezierCurveTo(-Ae,.81*P,-.69*Ae,P,-.43*Ae,P),De.lineTo(.43*Ae,P),De.bezierCurveTo(.69*Ae,P,Ae,.81*P,Ae,0),De.bezierCurveTo(Ae,-.81*P,.69*Ae,-P,.43*Ae,-P),De.lineTo(-.43*Ae,-P),De.bezierCurveTo(-.69*Ae,-P,-Ae,-.81*P,-Ae,0),BA(m,De,Ee,0,te,0,we,.007)};H(1.13,.292,-.034,.118,Bt),H(1.186,.322,.061,.132,L),st(H(1.203,.339,.126,.032,Bt)),H(.954,.26,.185,.17,O),H(1.045,.321,.333,.048,L),H(.936,.253,.39,.164,O),H(.992,.304,.543,.052,nA);for(let Ae of[-1,1]){st($(m,0,.397,.277*Ae,1.71,.096,.044,rt));for(let P=-6;P<=6;P++){let te=$(m,.138*P,.487,.267*Ae,.021,.127,.02,rt);P%2&&st(te),st($(m,.141*P,.263,.273*Ae,.03,.163,.039,L))}for(let P of[-.94,-.65,-.41,.41,.65,.94])st(Wt(m,new pi(.049,.016,5,12),Bt,P,.134,Ae*(Math.abs(P)>.75?.275:.339)));$(m,Ae*.675,.629,0,.311,.096,.37,rt,.017),$(m,Ae*.675,.71,0,.294,.077,.352,O,.016),$(m,Ae*.675,.754,0,.35,.023,.408,rt,.011);for(let P of[-1,0,1])st($(m,Ae*.675+.135*P,.711,.181,.018,.086,.025));Ce(m,Ae*.961,.553,0,.009,.712,Bt),$(m,Ae*.961-.089,.843,0,.175,.084,.018,oe(Ae>0?iA:L[1],kt));for(let P=0;P<2;P++){let te=Ae*(.415+P*.109),Ee=1.01-P*.34;st(zt(C,[[-Ee,.044,te*.81],[-Ee*.56,.046,te],[Ee*.51,.047,te],[Ee,.047,te*.81]],.011,rt,12))}}Ce(m,0,.735,0,.101,.291,nA),Ce(m,0,.867,0,.108,.091,L),Ce(m,.273,.846,0,.013,.526,Bt);let T=new jt(Array.from({length:10},(Ae,P)=>{let te=P*Xe/5,Ee=P%2?.021:.051;return new Le(Math.sin(te)*Ee,Math.cos(te)*Ee)}));Wt(m,new AA(T,{depth:.009,bevelEnabled:!1}),L,0,.739,.101);let K=[-1,1].map(Ae=>{let P=Qr(S);return zt(P,[[-.35,.001,-.038*Ae],[0,.001,.018*Ae],[.35,.001,-.038*Ae]],.016,nA,14),(te,Ee,we)=>{let De=Ee*4%1,je=te*Math.abs(we)*Math.sin(Xe*De);P.position.set(m.position.x-Math.sign(we)*(.43+.51*De),.05,Ae*(.41+.2*De)),P.visible=je>.02,P.scale.setScalar(je)}});a.life=(Ae,P)=>{let te=P*Ri;C.position.x=m.position.x=Ae*.62*Math.sin(te),m.position.y=.073+Ae*(.012+.014*Math.sin(2*te)),m.rotation.z=.012*Ae*Math.cos(2*te+.6);for(let Ee of K)Ee(Ae,P,Math.cos(te))}}let c=s("water",-10.074,2.54,"New Asia Water Tower","CUHK, Hong Kong","The landmark above my campus",[0,5.29,0],SA,"hk");{let b=Ye(c.root,0,2.291,0,.467),G=oe(10147521);b.scale.setScalar(.853),$(b,0,1.26,0,.657,2.63,.8,G,.022);for(let R of[-1,1])Ce(b,R*.236,1.615,.401,.061,3.23,Tt);for(let R=0;R<5;R++)$(b,0,.42+R*.45,.401,.249,.286,.025,kt);let U=yt(b,0,2.41,0);$(U,0,.389,0,1.72,.733,.883,G,.023),$(U,0,.393,.484,.599,.731,.071,G,.014);for(let R of[-1,1]){WA(U,[-.778,.96,R*.445],[.778,.96,R*.445],.012,kt);for(let z=-.75;z<.78;z+=.373)st(Ce(U,z,.865,.445*R,.011,.19,sA)),CA(U,[[z,.77,.445*R],[z,.96,.445*R]]);WA(U,[.778*R,.96,-.445],[.778*R,.96,.445],.012,kt)}Ce(U,.37,1.047,.1,.012,.56,Tt),c.action=[R=>U.position.y=2.41+R*.31]}let f=s("studio",-8.334,4.4,"Architecture studio","CUHK, Hong Kong","Where I learned to design in three dimensions",[0,2.44,0],EA,"hk");{let b=Ye(f.root,0,.25,.062,-.395);$(b,0,.18,0,2.84,.36,1.66,rt,.015),wc(b,0,-.242,.855,2.45,10,.087,.06);for(let G of[-1.16,0,1.16])for(let U of[-.57,.57])Ce(b,G,.71,U,.059,.81,rt);$(b,0,.685,-.31,2.13,.76,.76,oe(10340061,pc));for(let G=0;G<2;G++){let U=yt(b,0,1.07+G*.57,0);$(U,0,.264,0,2.88,.48,1.47,oe(8898274,11451332),.03),$(U,0,.062,0,3.07,.212,1.66,oe(EA),.025);for(let R=-1.38;R<1.44;R+=.27)st($(U,R,.349,.745,.028,.357,.039,Tt));for(let R=-4;R<=4;R++)CA(U,[[R*.307,.165,.74],[R*.307,.501,.74]]);for(let R=-.7;R<.709;R+=.267)for(let z of[-1.45,1.45])st($(U,z,.348,R,.028,.356,.039,Tt)),CA(U,[[z,.165,R],[z,.501,R]]);G&&($(U,0,.61,0,3.07,.238,1.66,oe(EA),.02),$(U,0,.72,0,2.93,.04,1.54,Tt),$(U,-.71,.795,-.29,1.14,.184,.44,rt,.015)),f.action??=[],f.action.push(R=>U.position.y=1.07+G*.57+(G+1)*R*.206)}Pi(b,.83,1.14,.18,.345,iA),Pi(b,-.51,1.51,-.06,.352,SA)}let h=s("mall",-.68,-1.94,"Hamerschlag Hall","Carnegie Mellon","Graduate studies in Pittsburgh",[0,4.76,0],dA,"pit");{let b=Ye(h.root,0,0,0,.205);$(b,0,.021,2.36,3.54,.086,3.34,oe(13033390,15528425),.04);for(let m of[-1,1]){$(b,m*.66,.068,2.18,.16,.013,3.03).rotation.y=m*.46,$(b,m*1.77,.066,2.19,.163,.02,2.98);for(let C=0;C<4;C++)yr(b,m*1.52,1.05+C*.667,.69+.056*((C+4+m)%4),.07,C+3+m)}$(b,0,.073,2.67,3.6,.026,.14);let G=yt(b,-.49,0,1.77),U=yt(G,0,.081,0,.32);U.scale.setScalar(.334);let R=[-1,1].map(m=>{let C=yt(U,m*.055,.49,0);return ht(C,[0,0,0],[m*.044,-.43,0],.056,kt),C});Ce(U,0,.542,0,.155,.43,oe(EA,sA),.117,10),At(U,0,.883,0,.129,.141,.128,Tt),At(U,0,.94,-.025,.136,.11,.124,8884377),Pi(b,.88,2.68,.078,.389,iA),Pi(b,.64,2.67,.078,.376,ys);for(let m=-3;m<=3;m++)$(b,m*.49,.065,2.36,.49,.0035,3.32,oe(Math.abs(m)%2?12047505:11391386,Math.abs(m)%2?16119285:15330536));let z=oe(15718306,nA);$(b,0,.764,0,4.06,1.528,1.35,z,.027),$(b,0,1.521,0,4.21,.145,1.48,rt,.02),$(b,0,.175,0,4.134,.347,1.384,Tt),$(b,0,.97,0,4.114,.062,1.399);for(let m of[-1,1]){for(let C=0;C<4;C++)for(let L of[.635,1.237]){let O=m*(.877+C*.31);$(b,O,L,.685,.16,.363,.025,oe(10075857,pc)),st($(b,O,L,.704,.022,.363,.02)),st($(b,O,L+.06,.704,.16,.015,.02)),st($(b,O,L-.186,.698,.196,.036,.062,rt))}$(b,0,1.68,m*.367,4.23,.112,.837,oe(16492434,15000546),.009).rotation.x=m*.26}wc(b,0,.074,1.04,1.55,6,.09,.05),$(b,0,.895,.719,1.36,1.33,.33,z),$(b,0,.756,.888,.481,.83,.06,pc);for(let m of[-.599,-.351,.351,.599])Ce(b,m,.994,1.019,.067,1.31,rt),Ce(b,m,1.551,1.019,.095,.091),Ce(b,m,.42,1.019,.09,.146);$(b,0,1.688,.874,1.62,.151,.596);for(let m of[-1,1])$(b,m*.39,1.864,.863,.921,.066,.652,rt).rotation.z=-m*.32;let V=new jt([new Le(-.778,0),new Le(.778,0),new Le(0,.258)]);Wt(b,new AA(V,{depth:.53,bevelEnabled:!1}),z,0,1.756,.599),$(b,0,1.741,0,1.24,.447,1.25,z),$(b,0,1.999,0,1.31,.119,1.28),Ce(b,0,2.699,0,.514,1.41,z,.449,48);for(let m=0;m<12;m++){let C=st(Ye(b,0,0,0,m*Xe/6));$(C,0,2.77,.472,.058,1.37,.042,oe(15253119,15395562)).rotation.x=-.047}for(let[m,C,L]of[[2.092,.54,.083],[3.27,.508,.089],[3.39,.534,.115],[3.474,.57,.077],[4.141,.579,.103],[4.23,.6,.074]])st(Ce(b,0,m,0,C,L,rt,C,48));for(let[m,C,L]of[[3.44,.57,.135],[4.18,.6,.15]])pA(Ce(b,0,m,0,C,L,rt,C,64));Ce(b,0,3.81,0,.341,.65,oe(5277324,11120563),.344,36);for(let m=0;m<14;m++){let C=st(Ye(b,0,0,0,m*Xe/7));Ce(C,0,3.813,.494,.042,.662,z);for(let L of[3.544,4.043])Ce(C,0,L,.494,.065,.056,rt)}for(let m=0;m<10;m++){let C=m*Xe/5;pA(Ce(b,.49*Math.cos(C),3.81,.49*Math.sin(C),.044,.65,z))}let S=yt(b,0,4.254,0);Ti(S,[[.582,0],[.54,.076],[.42,.19],[.3,.234],[.141,.29],[0,.312]],0,0,0,oe(7252893,13752278)),Ce(S,0,.321,0,.066,.112,Tt,.031),Ce(S,0,.475,0,.013,.218,kt),h.action=[m=>S.position.y=4.254+m*.15];let N=[0,1].map(m=>{let C=Qr(h.root),L=oe(3557474);At(C,0,0,0,.042,.032,.075,L,10);let O=[-1,1].map(H=>{let T=yt(C),K=new jt;return K.moveTo(0,0),K.quadraticCurveTo(.104,.152,.226,.086),K.quadraticCurveTo(.137,.107,.042,-.018),K.lineTo(0,-.028),Wt(T,new AA(K,{depth:.029,bevelEnabled:!1,curveSegments:7}),L,0,0,-.015),H<0&&(T.rotation.y=Xe),T});return(H,T)=>{let K=(T+.31-.13*m)%1,Ae=Ri*(6*K+.22*m),P=H*(1-.24*m)*Math.min(1,Math.sin(K*Xe)*3.4);C.visible=P>.01,C.scale.setScalar(1e-4+P),C.position.set(.71+3.05*K,3.79+.328*Math.sin(Xe*K)-m*.285+.05*Math.cos(Ae),.335+.18*Math.cos(K*Xe)),C.rotation.z=.16*Math.cos(Xe*K)-.073,C.rotation.y=.26;for(let te of O)te.rotation.z=.41*Math.sin(Ae)-.12}});h.life=(m,C)=>{let L=Ri*C+.94,O=Math.sin(L),H=.59-Math.cos(L);G.position.x=-.49-.435*m*H,G.position.z=1.77+.878*m*H,U.rotation.y=.32+m*(1.11-1.57*Math.tanh(O*6)-.32);let T=m*O*Math.sin(8*Xe*Math.cos(L));U.position.y=.081+Math.abs(T)*.016,R[0].rotation.x=T*.57+.29*(1-m),R[1].rotation.x=-T*.57-.35*(1-m);for(let K of N)K(m,C)}}let d=s("gates",2.53,-.81,"Gates & Hillman Centers","Carnegie Mellon","Computing and research",[.2,2.94,0],ys,"pit");{let b=Ye(d.root,0,0,0,.48),G=oe(9948123,12570581);$(b,0,.689,0,1.915,1.378,1.441,G);for(let R=-.95;R<1;R+=.158)$(b,R,.685,.731,.024,1.36,.032,Tt);for(let R of[.469,.553,1.135])$(b,0,R,.738,1.984,.042,.062);wc(b,-.17,0,1.01,1.427,5,.082,.045);let U=(R,z,V,S,N,m,C,L,O)=>{let H=yt(b,R,z,V,C);$(H,0,N/2,0,S,N,m,oe(5725814,12369088),.012),$(H,0,N,0,S+.015,.042,m+.015,Tt),$(H,0,N+.023,0,S-.127,.018,m-.127,oe(9997478,14671843));for(let T of[0,1]){let K=Ye(H,0,0,0,T*Xe/2),Ae=T?m:S,P=(T?S:m)/2,te=T?Math.ceil(m/.395):O;for(let Ee=0;Ee<te;Ee++)for(let we=0;we<L;we++){let De=Ae*((Ee+.5)/te-.5),je=N*(we+.5)/L+Math.sin(Ee*8.8+we*2.98+T)*.063;if(Ee===1&&we===1&&T===1)continue;let se=Ae/te*.55,Ue=N/L*.591;CA(K,[[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]].map(([Qe,me])=>[De+se*Qe/2,je+Ue*me/2,P+.003])),st($(K,De,je,P+.029,se+.046,Ue+.046,.089,oe(14603980,rt))),st($(K,De,je,P+.076,se,Ue,.012,oe((Ee+2*we)%5===1?dA:8694214,9543076))),st($(K,De+se*.48,je,P+.091,.026,Ue+.042,.064))}}d.action??=[],d.action.push(T=>{H.position.x=R+T*(L===3?-.075:.082),H.position.y=z+.12*T})};U(-.064,1.377,-.045,2.302,1.42,1.639,.083,3,6),U(.416,.552,.673,1.617,.907,1.012,-.25,2,4),$(b,.235,2.847,-.461,.69,.13,.375,Tt),Pi(b,.242,1.55,0,.329,SA)}let g=s("pausch",.897,-.866,"Randy Pausch Bridge","Carnegie Mellon","Art and computing",[.14,1.34,0],Es,"pit");{let b=Ye(g.root,0,0,0,.07);$(b,0,.838,0,1.79,.133,.358,rt);for(let U of[-1,1])$(b,0,1.109,.169*U,1.79,.036,.027,kt),Ce(b,.44*U,.421,0,.042,.848,Tt);for(let U=0;U<24;U++)$(b,-.839+U*.073,1,.169,.058,.191,.024,oe([Es,dA,SA,EA,ys][Math.floor(U/5)],sA));let G=yt(b);Pi(G,-.193,0,.904,.317,iA,1.556),g.action=[U=>G.position.x=U*.628]}let w=s("fence",.112,1.648,"The Fence","Carnegie Mellon","Hand-painted on the Cut",[0,.68,0],iA,"fence");{let b=Ye(w.root,0,.07,0,.205),G=oe(13837888,7829367),U=oe(10296378,3750201);$(b,0,.001,0,3.409,.014,.368,oe(15982527,Tt),.007),Wt(b,kh(),G,0,0,0).userData.mural=!0,w.finish=Wh();let R=Ye(b,1.421,.01,.122);Ce(R,0,.046,0,.051,.092,G);for(let V of[.009,.093])Ce(R,0,V,0,.055,.009,Tt);Ce(R,0,.099,0,.047,.007,U);let z=yt(R,0,.093,0);ht(z,[0,0,0],[.086,.103,.01],.009,oe(14980174)),$(z,.098,.116,.011,.044,.028,.014,sA).rotation.z=-.66,$(z,.116,.139,.011,.041,.034,.013,G).rotation.z=-.66,w.action=[V=>z.rotation.z=V*.72]}let p=s("skywalk",-2.328,.671,"Walking to the Sky","Carnegie Mellon","Campus art",[-.65,2.68,0],EA,"skywalk");{let V=function(S,N,m){let C=Ye(U,S,0,0);C.scale.setScalar(m);let L=oe([14439762,3701905,3758460,3685193,14965576,2586485,16035657][N],N%2?6449009:9672091);for(let O of[-1,1]){let H=N%2?-O:O,T=[-.018,.458,O*.062],K=[H*.114+.051,.26,O*.065],Ae=[H*.215,.047,O*.06];ht(C,T,K,.052,R),ht(C,K,Ae,.039,R),At(C,Ae[0]+.032,.029,Ae[2],.09,.033,.041,R,9);let P=[-H*.109,.562,O*.114],te=[-H*.217+.046,.422,O*.125];ht(C,[.032,.727,O*.111],P,.036,L),ht(C,P,te,.027,z),At(C,...te,.033,.047,.033,z,8)}Ce(C,0,.598,0,.117,.32,L,.126,10).rotation.z=-.141,(N===0||N===3)&&Ce(C,-.023,.455,0,.171,.202,L,.104,10),Ce(C,.049,.779,0,.046,.094,z),At(C,.066,.89,0,.096,.127,.091,z,10),At(C,.04,.943,0,.105,.097,.1,R,10),At(C,.156,.879,0,.024,.028,.032,z,8),(N===0||N===4)&&At(C,-.063,.882,0,.062,.121,.061,R,9)},b=Ye(p.root,0,.025,0,Xe-.038);Ce(b,0,.054,0,.236,.12,Tt);let G=Ye(b,0,.094,0);G.rotation.z=75*Xe/180,ht(G,[0,0,0],[4.56,0,0],.036,oe(10201781,10462380),16);let U=yt(G,0,.036,0),R=oe(3094602,5263704),z=oe(14257507,10065810);[.34,.402,.454,.39,.434,.441,.403].forEach((S,N)=>V(.665+N*.529,N,S)),p.action=[S=>U.position.x=S*.147],[[-.339,-.082,.406],[-.826,-.029,.368],[-.598,.131,.259]].forEach(([S,N,m],C)=>{let L=Ye(b,S,.023,N,1.28);L.scale.setScalar(m);for(let O of[-1,1])ht(L,[O*.069,.04,O*.055],[O*.064,.526,0],.045,R);Ce(L,0,.586,0,.143,.384,oe([iA,EA,dA][C],kt),.131);for(let O of[-1,1])ht(L,[O*.128,.716,0],[O*.184,.404,.072],.037,z);At(L,0,.882,.016,.116,.133,.12,z),At(L,0,.904,-.054,.124,.124,.105,R)})}let u=s("grove",0,0,"Campus walks","Pittsburgh","Architecture and research",[-2.68,1.27,-.52],Zh,"pit");[[-2.73,-1.54,1.09],[-2.99,-.711,.84],[-3.35,-.161,.863],[-3.47,.507,1.261],[-3.29,1.218,.573],[-.49,-3.47,1.14],[.35,-3.11,1.418],[.94,-2.86,.994],[3.932,-.211,.839],[3.92,-.83,1.11],[3.38,-1.878,1.18]].forEach(([b,G,U],R)=>{let z=yr(u.root,b,G,U,0,R+1);u.action??=[],u.action.push(V=>z.rotation.z=V*.1*Math.cos(R))});let y=.524,E=Math.cos(y),M=Math.sin(y),F=-4.71,D=4.01,Y=5.88,W=b=>F+b*E,x=b=>D-b*M,Q=new qA([[-13.56,5.54],[-12.61,6.89],[-11.08,7.49],[-9.48,6.72],[W(-3.25),x(-3.25)],[W(-1.62),x(-1.62)],[W(0),x(0)],[W(1.62),x(1.62)],[W(3.25),x(3.25)],[.163,3.04],[2.27,2.836],[4.86,1.141],[7.31,-.91],[9.53,-1.173],[12.04,-1.611],[13.45,-2.936]].map(([b,G])=>gA(b,.217,G))),ee=s("route",0,0,"Three cities, one route","The places I\u2019ve lived","From architecture to product design",[5.33,.65,.55],EA,"about").root,ae=(b,G=0,U=0)=>{let R=Q.getPointAt(b),z=Q.getTangentAt(b);return[R.x-G*z.z,R.y+U,R.z+G*z.x]},fe=.143,ue=fe-.86/Q.getLength(),le=b=>[ue,...Array.from({length:b},(G,U)=>(U+1)/b).filter(G=>G>ue)],Te=le(200);for(let[b,G,U,R]of[[.456,.145,-.135,Tt],[.478,.082,-.048,rt],[.313,.016,.009,oe(12182010,15001576)]]){let z=[],V=[];for(let N of Te){let m=ae(N,b),C=ae(N,-b);z.push(new Le(m[0],-m[2])),V.unshift(new Le(C[0],-C[2]))}let S=new jt(z.concat(V));st(BA(ee,S,G,0,.217+U-G/2,0,R,.004)),R===rt&&pA(BA(ee,S,.176,0,.028,0,rt,.008))}for(let b of[-.181,.181]){let G=le(129).map(U=>ae(U,b,.03));st(zt(ee,G,.017,kt,220)),CA(ee,G)}for(let b of[.627,.664,.703,.746,.788]){let G=ae(b);Ce(ee,G[0],-.401,G[2],.095,.83,Tt,.138),Ce(ee,G[0],-.78,G[2],.193,.132)}let pe=s("bridge",F,D,"The yellow bridges","Pittsburgh","A crossing between disciplines",[0,2.19,0],dA,"pit");{let b=Ye(pe.root,0,0,0,y),G=oe(16634712,16775658),U=oe(16037940,15196628);for(let V of[-1,1]){let S=V*1.682;$(b,S,-.345,0,.493,.993,1.46,rt,.06),$(b,S,-.756,0,.658,.278,1.627,Tt,.056);for(let N of[-1,1]){let m=N*.498;$(b,S,1.13,m,.162,1.911,.126,G,.013);for(let C of[.221,.491,1.861,2.106]){let L=$(b,S,C,m,.226,.118,.178,G,.009);(C===.491||C===1.861)&&st(L)}$(b,S,2.194,m,.174,.072,.137,U)}zt(b,Array.from({length:11},(N,m)=>[S,1.604+.294*Math.sin(m/10*Xe),-.479+m*.0958]),.067,G,20),$(b,S,1.976,0,.121,.134,.998,G,.012);for(let N=-3;N<=3;N++)st($(b,S,1.87,N*.119,.042,.16,.038,G))}let R=V=>Math.abs(V)<=1.682?.98+1.121*(V/1.682)**2:2.1-1.27*(Math.abs(V)-1.682);for(let V of[-1,1]){let S=V*.508;$(b,0,.264,S,Y,.131,.075,G),st($(b,0,.397,S,Y,.039,.044,G)),zt(b,Array.from({length:61},(N,m)=>{let C=(m/60-.5)*Y;return[C,R(C),S]}),.053,G,120);for(let N=-16;N<=16;N++){let m=N*.175,C=$(b,m,(R(m)+.313)/2,S,.025,R(m)-.313,.025,U);st(C),N%3===0&&V===1&&CA(b,[[m,.313,S],[m,R(m),S]])}}let z=yt(b,0,0,0);for(let V=0;V<2;V++)Pi(z,-1.03+V*.249,.375,.22,.317,V?Es:SA,-.3);pe.action=[V=>z.position.x=V*1.64]}let Oe=s("cn",9.31,-4.37,"CN Tower","Toronto","My current home base",[0,5.42,0],Es,"to");{let G=4.489689696925884,U=7.18*447/553.33,R=Oe.root;Ce(R,0,.036,0,.786,.093,rt,.76,56),Ce(R,0,.122,0,.636,.124,Tt,.633,56),Ce(R,0,G*.5,0,.177,G,oe(16768974,Tt),.101,36);for(let S=0;S<3;S++){let N=Ye(R,0,0,0,S*2*Xe/3+.49),m=new jt;m.moveTo(.114,.147),m.lineTo(.465,.147),m.quadraticCurveTo(.247,1.58,.123,G-.056),m.lineTo(.063,G-.056),m.closePath(),Wt(N,new AA(m,{depth:.077,bevelSize:.008,bevelThickness:.008,bevelSegments:2}),oe(Fa),0,0,-.0385),st(ht(N,[.179,.201,.059],[.095,G-.08,.059],.0117,oe(8559015,10332082))),st(ht(N,[.183,.218,-.061],[.094,G-.08,-.061],.012,Tt))}let z=yt(R,0,G,0);Ti(z,[[.097,-.246],[.151,-.172],[.307,-.109],[.308,-.081],[.35,-.071],[.365,-.035],[.365,.036],[.355,.04],[.315,.048],[.294,.138],[.136,.187],[0,.194]],0,0,0,oe(16767690),64);let V=oe(8016231,7831690);for(let[S,N,m]of[[-.086,.314,.041],[.008,.369,.061],[.126,.294,.046]])st(Ce(z,0,S,0,N,m,V,N,64));st(Ce(z,0,-.039,0,.369,.026,oe(15165538,Tt),.372,64));for(let S=0;S<36;S++){let N=Ye(z,0,0,0,Xe*S/18);st($(N,0,.008,.373,.012,.064,.009,Tt))}Ce(R,0,(G+U)/2,0,.091,U-G,oe(16772321),.065,32),Ti(R,[[.062,-.109],[.136,-.061],[.139,.041],[.097,.068],[.082,.196],[.033,.198]],0,U,0,oe(Fa),32),Ce(R,0,U,0,.141,.051,V,.141,32),Ce(R,0,(7.18+U)/2,0,.048,7.18-U,Tt,.012,24);for(let S=0;S<5;S++)st(Ce(R,0,U+.234+S*.247,0,.051-.007*S,.095,oe(16674923,12698049)));Oe.action=[S=>{z.rotation.y=S*.499,z.position.y=G+.081*S}]}let qe=s("maples",9.75,-3.68,"Maple grove","Toronto","Personal projects",[1.74,2.41,.36],Fa,"build");{let V=function(m,C,L,O){let H=Ye(qe.root,m,.01,C,O*.375);H.scale.setScalar(L),Ce(H,0,.267,0,.037,.54,z,.018,10);let T=pA(Ye(H,0,.713,0,-O*.375)),K=new jt;K.moveTo(0,-.295),K.bezierCurveTo(-.118,-.331,-.318,-.281,-.285,-.159),K.bezierCurveTo(-.429,-.115,-.379,.101,-.251,.138),K.bezierCurveTo(-.317,.268,-.145,.317,-.1,.297),K.bezierCurveTo(.012,.454,.203,.341,.199,.206),K.bezierCurveTo(.376,.211,.383,.044,.329,-.019),K.bezierCurveTo(.445,-.19,.264,-.287,.174,-.241),K.quadraticCurveTo(.139,-.334,0,-.295),Wt(T,new AA(K,{depth:.038,bevelEnabled:!1,curveSegments:16}),rt,0,0,-.019),T.rotation.x=-.55,T.rotation.z=.22*Math.sin(2.456*O);for(let Ae=0;Ae<6;Ae++){let P=Ae*2.3999,te=Ae===5?0:.17,Ee=st(Ye(H,0,0,0,P)),we=Ae===5?.897:.574+Ae*.048;ht(Ee,[0,.289+Ae*.045,0],[te,we,0],.014,z);let De=U[(O+Ae%2)%U.length];Wt(Ee,new os(.18),De,te,we,0).scale.set(1,1.024,.897);for(let se=0;se<4;se++){let Ue=Ye(Ee,te,we,0,se*Xe/2+.73);R(Ue,0,.016,.149,.135,se%3?De:U[(O+1)%6]).rotation.set(-.48,0,Math.sin(P+se)*.84)}}},b=[[0,.97],[-.17,.657],[-.323,.767],[-.263,.326],[-.405,.431],[-.49,.579],[-.529,.421],[-.799,.46],[-.722,.206],[-.86,.175],[-.442,-.165],[-.521,-.314],[-.059,-.25],[-.038,-.568]],G=new jt(b.concat(b.slice(1).reverse().map(([m,C])=>[-m,C])).map(([m,C])=>new Le(m,C))),U=[14827321,16680533,16100158,12792899,16758398,16217172].map((m,C)=>oe(m,[12370369,14211288,15131361,11252661,15197926,13818075][C])),R=(m,C,L,O,H,T)=>{let K=Wt(m,new AA(G,{depth:.062,bevelEnabled:!1}),T,C,L,O);return K.scale.setScalar(H),K},z=oe(9657670,8750730);[[1.118,-.524,1.867,1],[2.34,-.146,2.019,0],[3.12,.63,1.238,2],[.636,.337,1.243,3],[-2.99,-.399,1.576,0],[-2.056,.316,1.084,2],[-1.428,1.252,1.262,1],[-3.313,.682,.91,4]].forEach(m=>V(...m));let S=Ye(qe.root,1.417,0,.932,.319);for(let m=0;m<3;m++)$(S,0,.21,.088-m*.088,.884,.039,.075,z,.007),m!==2&&$(S,0,.323+m*.09,-.117,.884,.074,.045,z,.007);for(let m of[-1,1])$(S,m*.339,.099,.004,.048,.205,.181,Bt),$(S,m*.339,.31,-.137,.045,.287,.047,Bt);for(let m=0;m<21;m++){let C=1.757+1.44*Math.sin(m*1.73),L=.708+.475*Math.sin(m*3.777);st(R(qe.root,C,.018,L,.061+m%4*.012,U[m%6])).rotation.set(-Xe*.5,0,m)}let N=[];for(let m=0;m<5;m++){let C=yt(qe.root,0,1,0);R(C,0,0,0,.133,U[m%4]),N.push((L,O)=>{let H=(O*2+m*.37)%1;C.position.set((m%2?2.4:1.2)+Math.sin(H*5+m)*.42,1.81-1.755*H,.3+.725*H),C.rotation.set(-.73*H,.75*Math.sin(H*5+m),m+H*4),C.scale.setScalar(Math.max(1e-4,L*Math.sin(Xe*H)))})}qe.life=(m,C)=>{for(let L of N)L(m,C)}}let $e=s("city",9.75,-3.68,"Toronto","Ontario, Canada","Product design and daily life",[-1.96,2.98,-1.45],EA,"to");for(let[b,G,U,R]of[[-2.48,-1.24,1.69,.68],[-1.62,-2.07,2.34,.72],[.44,-2.36,1.33,.59],[1.25,-2.27,2.16,.659],[2.26,-1.49,1.74,.61]]){let z=yt($e.root,b,0,G,.44);$(z,0,U/2,0,R,U,R,oe(EA,13819106),.014);for(let V=0;V<U;V+=.248)st($(z,0,V,0,R+.035,.057,R+.036));for(let V of[.39,.71]){let S=R/2+.003;CA(z,[[-S,V*U,S],[S,V*U,S],[S,V*U,-S],[-S,V*U,-S],[-S,V*U,S]])}$(z,0,U,0,R+.035,.094,R+.035),$(z,0,U+.062,0,R*.65,.116,R*.6,Tt),$e.action??=[],$e.action.push(V=>z.scale.y=1+V*.061)}function ut(b,G,U){let R=Q.getLength(),z=[];return b.cars=[],b.railEnd=gA(...ae(G+U/R)),b.drive=V=>{b.progress=V;let S=U*V;for(let{m:N,offset:m}of z){let C=G+(m+S)/R;N.position.set(...ae(C,0,.045));let L=Q.getTangentAt(C);N.rotation.y=Math.atan2(-L.z,L.x)}},(V,S,N=!1)=>{z.push({m:V,offset:S}),N||b.cars.push(V)}}{let b=fe,G=s("ding",0,0,"Ding ding","Hong Kong","Explore Pixel Hong Kong",ae(b,0,1.17),Is,"pixel"),U=oe(Is,13954278),R=oe(4744308,10136241),z=yt(G.root),V=1.485,S=.61,N=1.224;z.scale.setScalar(.816);for(let L of[-1,1])Ce(z,V*.288*L,.109,0,.116,S*.917,kt,.116).rotation.x=Xe/2;$(z,0,N*.5+.137,0,V,N,S,U,.075);let m=L=>{$(z,0,L,0,V+.012,.312,S+.013,R,.041);for(let O of[-1,1]){for(let H=1;H<6;H++)$(z,-V/2+V*H/6,L,O*.31,.039,.323,.037,rt);$(z,O*V/2,L,0,.025,.323,.036,rt);for(let H of[-1,1])$(z,O*(V/2-.033),L,H*.282,.071,.36,.064,U,.013)}};m(.591),m(1.115),$(z,0,.841,0,V+.014,.131,S+.014,rt,.02),$(z,0,N+.155,0,V+.018,.091,S+.047,rt,.044),$(z,0,N+.219,0,V*.49,.064,.36,sA,.017),ht(z,[.16,N+.239,0],[-.23,N+.432,0],.024,kt),ht(z,[-.23,N+.432,0],[.061,N+.583,0],.022,kt),ht(z,[.061,N+.583,-.164],[.061,N+.583,.164],.021,kt);for(let L of[-1,1])Ce(z,L*V*.5,.331,0,.06,.034,dA).rotation.z=Xe/2;ut(G,b,1.89)(z,0),G.drive(0)}{let G=s("ttc",0,0,"TTC streetcar","Toronto","See selected work",ae(.874,0,.779),iA,"work"),U=oe(15292500,11183781),R=oe(3490912,7567747),z=ut(G,.874,-2.17);for(let V=-2;V<=2;V++){let S=yt(G.root);z(S,V*.821);let N=Ye(S,0,0,0,V<0?Xe:0),m=Math.abs(V)===2;for(let C of[-.235,.235])Ce(N,C,.064,0,.067,.304,Bt,.067,14).rotation.x=Xe/2;$(N,0,.114,0,.738,.091,.304,Bt,.026),$(N,0,.197,0,.771,.192,.335,rt,.039),$(N,0,.148,0,.782,.079,.342,U,.024),$(N,0,.339,0,.772,.178,.342,R,.016),$(N,0,.441,0,.774,.078,.363,U,.024),$(N,0,.492,0,.663,.036,.29,Tt,.017);for(let C of[-1,1]){for(let L of[-.27,-.106,.083,.265])$(N,L,.327,.172*C,.013,.153,.013,9738913);if(V%2!==0){$(N,0,.267,.172*C,.272,.284,.013,R);for(let L of[-.129,0,.129])$(N,L,.267,.181*C,.013,.284,.014,kt)}}if(m){$(N,.393,.202,0,.212,.21,.333,U,.054),$(N,.416,.335,0,.113,.204,.323,R,.029).rotation.z=.378,$(N,.386,.438,0,.108,.076,.338,U,.022);for(let C of[-1,1])$(N,.5,.215,C*.106,.015,.034,.065,dA,.005);$(N,.457,.386,0,.011,.035,.179,oe(16755795),.004).rotation.z=.379}if(V===0){for(let C of[-.067,.067])st(ht(N,[-.17,.497,C],[.154,.616,C],.011,Bt)),st(ht(N,[.154,.616,C],[-.059,.732,C],.012,Bt));CA(N,[[-.17,.497,0],[.154,.616,0],[-.059,.732,0]]),WA(N,[-.059,.73,-.147],[-.059,.73,.147],.013,Bt)}if(V<2){let C=yt(G.root);z(C,(V+.5)*.821,!0);for(let L=-1;L<=1;L++)$(C,.029*L,.279,0,.039,.378,.327,L===0?Bt:kt,.012)}}G.drive(0)}let wt=oe(2695213,3750208),Mt=oe(1709346,2500137),de=oe(16037719,12565686),ne=oe(16761761,16316663);function re(b,G,U,R,z,V=!1,S=!1){let N=[],m=[];for(let L=0;L<G.length;L++)for(let O=0;O<=U;O++)if(N.push(...z(G[L],O/U,L)),O&&L){let H=L*(U+1)+O,T=H-U-2,K=T+1,Ae=H-1;V?m.push(T,Ae,K,K,Ae,H):m.push(T,K,Ae,K,H,Ae)}let C=new Jt;C.setAttribute("position",new xt(N,3)),C.setIndex(m),S&&(C=C.toNonIndexed()),C.computeVertexNormals(),Wt(b,C,R,0,0,0)}function We(b,G,U,R,z=.008){let V=new jt(G.map(([S,N])=>new Le(S,N)));return Wt(b,new AA(V,{depth:z,bevelEnabled:!1}),U,0,0,R)}function et(b,G,U,R=!1){re(b,G,R?14:32,U,([z,V,S,N=0],m)=>[Math.sin(2*Xe*m)*V,z,Math.cos(2*Xe*m)*S+N],!1,R)}function Re(b,G){At(b,0,-.08,-.117,.281,.262,.169,wt,24);for(let z of[-1,1])At(b,.214*z,-.167,-.094,.085,.161,.127,wt,20).rotation.z=z*.238,G!==1&&(At(b,.238*z,-.261,-.089,.105,.047,.116,wt,16).rotation.z=-z*.046);let U=G===2,R=G===1;for(let z of[-1,1]){let m=function([L,O,H,T],K,Ae){let P=T+(z*Xe-T)*K,te=Math.sin(K*Xe),Ee=R?0:Math.max(0,1-Math.abs(Ae-13)/3);return[O*Math.sin(P)-.033*Math.max(0,1-Ae/7)*(1-K),L+(V?.009:0)*Math.sin(K*Xe)*Math.max(0,1-Ae/8)+Ee*(.023*Math.cos(K*16)+.047*(1-K)),-.037+H*Math.cos(P)+Ee*(.042*te+.012*Math.sin(K*18))]},V=z===1,S=R?-.13:-.264,N=[[.354,.003,.003,S],[.347,.081,.095,S],[.322,.164,.169,S],[.275,.229,.222,S],[.223,.267,.265,S],[.193,.285,.284,V?.021:-.523],[.151,.302,.292,V?.445:-.799],[.104,.311,.292,V?.768:-.98],[.033,.314,.301,V?.927:-1.18],[-.051,.309,.29,V?1.05:-1.28],[-.146,.306,.284,V?1.13:-1.3],[-.22,R?.281:.318,.276,V?1.19:-1.31],[-.271,R?.226:.34,.259,V?1.243:-1.312],[-.302,R?.154:U?.405:.374,.25,V?1.41:-1.4],[-.328,R?.145:.257,.234,V?1.56:-1.53],[-.313,.175,.162,V?1.67:-1.69],[-.204,.188,.15,V?1.66:-1.66],[-.08,.209,.21,V?1.17:-1.41],[.125,.217,.207,V?.77:-.943],[.167,.211,.211,S],[.223,.031,.045,S]];re(b,N,U?10:28,wt,m,z===1,U),re(b,N.slice(4,16),1,wt,(L,O,H)=>{let T=m(L,0,H+4);return O&&(T[0]*=.697,T[1]-=.017,T[2]-=.088),T},z===-1);for(let L=0;L<(R?1:3);L++){let O=N.slice(1,14).map((H,T)=>{let K=m(H,.055+L*.108+.035*Math.sin(T*.46+L),T+1);return[K[0]*1.005,K[1]+.001,K[2]*1.007]});st(zt(b,O,U?.0036:.0026,oe(L%2?4338759:5258568,4737356),18))}}}function ct(b,G,U){let R=G===1,z=G===2,V=U==="clara",S=U==="guest",N=V?ne:oe(S?14786168:16764077,15527147),m=S?Mt:oe(5715013,5525847);if(et(b,R?[[-.221,.003,.003,.028],[-.217,.095,.108,.024],[-.191,.168,.17,.021],[-.154,.216,.209,.014],[-.086,.251,.232,.008],[0,.267,.245],[.081,.26,.233],[.188,.221,.192],[.26,.164,.122],[.29,.02,.02]]:[[-.252,.005,.005,.037],[-.234,.089,.096,.033],[-.201,.142,.159,.022],[-.142,.2,.194,.017],[-.074,.237,.226,.009],[0,.25,.242],[.092,.242,.224,.004],[.16,.229,.206,.005],[.224,.184,.148],[.272,.12,.1],[.28,.01,.01]],N,z),V)Re(b,G);else if(At(b,0,.077,-.093,.286,.291,.24,m,18),S){for(let T=-2;T<=2;T++)At(b,T*.092,.219-.03*Math.abs(T),.119,.109,.104+.018*Math.sin(T*8),.12,m);for(let T of[-1,1])At(b,T*.228,.111,.057,.049,.117,.083,m)}else{for(let T of[-1,1])At(b,T*.222,-.115,-.057,.144,.484,.153,m,20).rotation.z=T*.147,At(b,T*.148,.208,.124,.146,.077,.127,m,18).rotation.z=-T*.54;At(b,0,-.196,-.204,.31,.43,.122,m)}for(let T of[-1,1]){At(b,.245*T,-.064,.008,.045,.073,.041,N,12),V&&T<0&&(At(b,.255*T,-.114,.032,.018,.02,.021,de,10),R||At(b,.258*T,-.145,.033,.018,.023,.018,nA,10));let K=Ye(b,T*.107,.001,.215,T*.436);if(R?zt(K,[[-.029,-.008,.007],[-.019,.01,.009],[.001,.015,.009],[.021,.009,.009],[.029,-.008,.007]],.0075,Mt,9):(At(K,0,.001,.005,z?.013:.018,z?.029:.024,.012,Mt,14),z||(At(K,-.004,.011,.016,.005,.005,.003,rt,8),zt(K,[[-.022*T,.006,.006],[.004*T,.022,.009],[.026*T,.016,.006],[.034*T,.021,.006]],.004,Mt,7))),zt(K,[[-.037*T,.104,-.013],[0,.115,-.016],[.033*T,.105,-.022]],.0065,V?wt:m,7),At(b,.154*T,-.085,R?.194:.175,R?.052:.038,.017,.009,oe(16746362,15523803),12).rotation.y=.68*T,V){let Ae=Ye(b,.111*T,-.004,.252,.16*T),P=R?.098:.092;st(Wt(Ae,new pi(P,z?.013:R?.0085:.0064,7,42),z?oe(7616819,4473924):Mt,0,0,0)),CA(Ae,Array.from({length:33},(te,Ee)=>[P*Math.cos(Xe*Ee/16),P*Math.sin(Xe*Ee/16),0])),At(Ae,.097*T,.007,0,.009,.007,.009,de,8),zt(b,[[.207*T,.002,.237],[.24*T,.009,.157],[.273*T,.017,.061],[.27*T,-.012,-.006]],.006,de,9)}}V&&zt(b,[[-.02,.009,.27],[0,.018,.272],[.02,.009,.27]],.006,de,7),At(b,0,-.055,.232,.018,.015,.017,N,10);let L=oe(7086641,6572359),O=R?-.104:-.122,H=R?.234:.219;zt(b,[[-.048,O,H-.005],[-.021,O-.013,H-.002],[.005,O-.015,H-.002],[.031,O-.009,H],[.049,O+.004,H-.005]],R?.007:.006,L,12)}function St(b,G){zt(b,Array.from({length:25},(U,R)=>[.341*Math.cos(Xe*R/24),.006+.391*Math.sin(Xe*R/24),-.03]),.024,Bt,26);for(let U of[-1,1])At(b,.314*U,-.011,-.005,.077,.128,.122,Mt,14),Ce(b,.369*U,-.005,-.005,.103,.051,G,.092,24).rotation.z=-U*Xe/2,Ce(b,.399*U,-.004,-.005,.061,.012,de,.061,20).rotation.z=-U*Xe/2}function X(b,G,U,R,z=!1,V=0,S="clara",N=!1,m=!1){let C=Ye(b,G,0,U,V),L=S==="clara",O=[];if(!z&&!m){Ce(C,0,.37,0,.265,.092,xe,.265,24);for(let P of[-1,1])for(let te of[-1,1])ht(C,[P*.17,0,te*.17],[P*.119,.344,te*.119],.021,Se)}for(let P of[-1,1]){let te=P*.105,Ee=z?0:.289;ht(C,[te,.479,0],[te,.402,Ee],.087,Bt),At(C,te,.402,Ee,.08,.081,.081,Bt,11),ht(C,[te,.402,Ee],[te,.11,Ee],.065,Bt),At(C,te,.069,Ee+.052,.083,.07,.149,wt,10)}let T=yt(C,0,z?.051:0,0),K=[-1,1].map(P=>yt(T,P*.192,.813,0)),Ae=yt(T,0,1.162,.021,0);for(let P of L?[0,1,2]:[0]){let te=[],Ee=(Me,...ke)=>{let Fe=yt(Me,...ke);return Fe.visible=P===0,te.push(Fe),Fe},we=Ee(T),De=P===1,je=P===2,se=L?je?oe(2440035,3488074):oe(16774887,16316405):oe(R,12237756),Ue=oe(2895938,3619394);if(et(we,[[.42,.198,.144],[.489,.195,.151],[.636,.192,.148],[.774,.233,.162],[.832,.219,.142],[.877,.138,.104],[.898,.075,.074],[.898,0,0]],se,je),Ce(we,0,.929,0,.077,.175,L?ne:Ne),L&&P===0){for(let Me of[-1,1]){let ke=We(we,[[.004*Me,.867],[Me*.063,.807],[Me*.121,.877],[Me*.082,.939]],rt,.102);ke.rotation.x=-.619,ke.position.z=.575,ke.position.y=.112}We(we,[[-.037,.864],[.037,.864],[.02,.808],[.049,.548],[0,.492],[-.049,.548],[-.02,.808]],Mt,.161);for(let Me=-3;Me<=3;Me++)Me&&zt(we,[[.053*Me,.48,.158-Me*Me*.006],[.054*Me,.63,.149-Me*Me*.005],[.055*Me,.78,.165-Me*Me*.0055]],.0018,oe(14014956,14540253),7)}if(De){Ce(we,0,.871,0,.167,.051,Ue,.114),$(we,0,.656,.161,.033,.412,.022,Ue);for(let Me=0;Me<4;Me++)At(we,0,.524+Me*.095,.18,.015,.015,.009,de,9)}if(je){zt(we,[[-.099,.891,.053],[-.062,.828,.137],[0,.782,.169],[.066,.827,.138],[.099,.892,.058]],.005,de,14),At(we,0,.767,.173,.014,.022,.009,de,10);for(let Me=0;Me<4;Me++)for(let ke=-1;ke<=1;ke++){let Fe=ke*.83+(Me%2?.31:-.127),lt=Ye(we,Math.sin(Fe)*.206,.502+Me*.073,Math.cos(Fe)*.161,Fe);for(let at=0;at<5;at++)At(lt,.017*Math.sin(at*1.257),.017*Math.cos(at*1.257),0,.01,.013,.009,nA,7).rotation.z=-at*1.257;At(lt,0,0,.005,.011,.01,.01,de,7)}}if(z){$(we,0,.68,-.208,.39,.45,.191,oe(R,sA),.062);for(let Me of[-1,1])ht(we,[Me*.14,.582,.131],[Me*.161,.874,.017],.019,Se)}let Qe=Ee(Ae,0,De?.039:je?.034:0,0),me=De?1.216:je?.861:L?1:.953;Qe.scale.setScalar(me),ct(Qe,P,S),N&&St(Qe,oe(R,kt));for(let[Me,ke]of[-1,1].entries()){if(m){let ft=Ye(we,ke*.193,.815,0),gt=P===0&&ke===1,it=P===0?[ke*(gt?.17:.095),-.284,.135]:[ke*.083,-.256,.113],Ke=gt?[.012,.226,.305]:P===0?[ke*.054,-.621,.144]:[ke*(P===1?-.071:-.008),-.043,.294],v=De?.09:.072;At(ft,0,0,0,v,v,v,se),ht(ft,[0,0,0],it,v,se,16),At(ft,...it,v,v,v,se),ht(ft,it,Ke,v*.8,se,16),At(ft,...Ke,.057,gt?.079:.054,.056,ne,16),gt&&(ht(ft,[.009,.251,.319],[-.028,.342,.246],.021,ne,12),At(ft,-.028,.342,.246,.021,.021,.021,ne,12),ht(ft,[.034,.159,.284],[.022,.195,.297],.066,rt));continue}let Fe=Ee(K[Me]),lt=[ke*.078,-.098,.252],at=[-ke*.069,z?.071:N?-.034:-.016,z?.456:N?.51:.519],ot=De?.091:je?.064:.075;At(Fe,0,0,0,ot,ot,ot,se,10),ht(Fe,[0,0,0],lt,ot,se,12),At(Fe,...lt,ot,ot,ot,se,10),ht(Fe,lt,at,ot*.82,se,12),De&&ht(Fe,[at[0]+.018*ke,at[1]-.014,at[2]-.044],at,ot*.86,Ue,12),At(Fe,...at,.06,.053,.064,L?ne:Ne,10)}if(m&&De)Ce(we,0,.778,.324,.109,.175,oe(4497041,sA),.121,32),Ce(we,0,.867,.324,.109,.005,wt,.109,32),Wt(we,new pi(.057,.014,8,20),oe(4497041,sA),-.126,.78,.319),At(we,0,.788,.445,.03,.031,.007,rt,12);else if(m&&je){let Me=Ye(we,0,.771,.317,.1);$(Me,0,0,0,.358,.192,.129,Bt,.019),$(Me,0,.059,0,.361,.047,.135,sA,.013),$(Me,.029,.104,0,.142,.043,.108,Mt,.008);for(let[ke,Fe,lt]of[[.069,.081,Mt],[.103,.071,kt],[.121,.062,Mt],[.13,.046,4618122]])Ce(Me,.023,.003,ke,Fe,.03,lt,Fe,24).rotation.x=Xe/2;At(Me,-.091,.057,.071,.015,.015,.01,iA)}O.push(te)}return L&&e.push(O),(P,te)=>{Ae.rotation.x=m?-.027:N?-.022+.058*P*Math.sin(te*3+G*6):z?-.025:.056+P*(.074+.035*Math.sin(te*4)),Ae.rotation.y=m?-.169:N?(G?-.16*Math.sign(G):.29)+P*(G?.15:.54)*Math.sin(te*1.49+G*5):z?-.195:-V*.4+.093*P,Ae.rotation.z=m?.046:N?.047*Math.sin(G*3.3+1.08):.027,K[0].rotation.x=P*(z?-.25:N?-.25-.2*Math.cos(te*3+G*6):-.145+.095*Math.sin(te*4.8)),K[1].rotation.x=-P*(z?.25:.039)}}function ce(b,G,U,R,z,V,S,N,m,C){let L=s(b,G,U,S,N,N,[0,m,0],C,b);L.footprint=[R,z];let O=-.3,H=b==="photography"?.066:0;pA(BA(L.root,_n(R,z,V),.458+H,0,O-.458,0,rt,0));for(let T=0;T<4;T++){let K=1-T*.038;st(BA(L.root,_n(R*K,z*K,V),.11,0,O-.126-T*.145,0,jh(gc[b],T,3),.015))}return L.table=Ye(L.root,0,O,0),L}let xe=oe(13998704,13947342),Ie=oe(16768941,15526632),ye=oe(6503220,5592666),Ne=oe(16759443,15657701),Se=oe(16757573,12369087);function Ve(b,G,U,R,z=1){let V=Ye(b,G,U,R);V.scale.setScalar(z),Ce(V,0,.111,0,.117,.222,oe(15239526,sA),.155),Ce(V,0,.218,0,.169,.052,oe(16426872),.169),Ce(V,0,.244,0,.132,.014,ye);for(let S=0;S<9;S++){let N=Ye(V,0,.211,0,S*2.399),m=oe([5342839,8825449,4102531][S%3],S%3?11845313:10331044),C=S%4*.055;ht(N,[0,0,0],[C,.24,0],.012,m),At(N,C,.21+C*.5,0,.068,.207,.029,m).rotation.z=-C*5}}function mt(b,G,U,R,z=1){let V=Ye(b,G,U,R);V.scale.setScalar(z),Ce(V,0,.022,0,.121,.044,Se),ht(V,[0,0,0],[-.077,.429,0],.019,Bt),ht(V,[-.077,.429,0],[.238,.623,0],.019,Bt),At(V,-.077,.429,0,.041,.041,.041,Se);let S=Ye(V,.268,.554,0);S.rotation.z=.435,Ce(S,0,0,0,.153,.163,oe(4355960,kt),.068,28),At(S,0,-.08,0,.093,.051,.093,dA)}function nt(b,G,U,R){let z=Ye(b,0,0,.012,G);pA($(z,0,.026,0,2.165,.049,1.757,rt,.008));for(let L=0;L<10;L++)st($(z,0,.026,(L-4.5)*.176,2.165,.049,.171,L%2?Ie:oe(16771010,Tt),.005));let V=Ye(z,0,.052,0),S=R?1:-1,N=oe(U,16185076);$(V,0,.856,-.842,2.191,1.732,.083,N,.016),$(V,S*1.053,.767,-.175,.093,1.548,1.357,N,.015),$(V,S*1.053,1.537,-.175,.106,.056,1.392,Ie),$(V,0,1.726,-.842,2.21,.051,.102,Ie);let m=Ye(V,S*.387,.544,-.789),C=(L,O,H)=>{let T=new jt;return T.moveTo(-L,0),T.lineTo(L,0),T.lineTo(L,.551),T.absarc(0,.551,L,0,Xe,!1),T.closePath(),Wt(m,new AA(T,{depth:.022,bevelEnabled:!1,curveSegments:18}),H,0,0,O)};C(.507,0,rt),C(.453,.023,oe(10342364,13555932)),$(m,0,.51,.055,.034,1.023,.035),$(m,0,.54,.056,.953,.042,.038),$(m,0,0,.062,1.08,.071,.183,rt,.01);for(let L of[-1,1])ht(m,[0,.551,.056],[L*.325,.875,.056],.015,rt);return V}function B(b,G,U,R){let z=Ye(b,G,0,U);for(let V of[-1,1])for(let S of[-1,1])$(z,V*(R/2-.058),.331,S*.243,.066,.659,.065,xe,.008);$(z,0,.661,0,R,.08,.63,xe,.021),$(z,0,.558,.193,R-.073,.127,.18,Ie,.01);for(let V of[-1,1])At(z,V*R*.244,.551,.292,.031,.019,.019,Se);return Ye(z,0,.707,0)}let I=ce("jewelry",11.66,4.92,1.625,1.409,1.75,"Jewelry studio","Making by hand",1.69,Es);{let b=nt(I.table,-.39,16764624,!1);$(b,.623,.575,-.639,.673,1.15,.305,Ie,.011);for(let N of[.25,.51,.78,1.05])$(b,.623,N,-.483,.622,.205,.042,xe,.009),$(b,.623,N,-.449,.126,.025,.05,Se,.01);Ve(b,.632,1.144,-.594,.819),Ve(b,-.829,0,.678,.836);let G=X(b,.002,-.213,15102808),U=B(b,.051,.375,1.66);mt(U,-.671,0,-.154,.861),$(U,-.032,.011,-.01,.777,.015,.482,oe(9354684,Tt),.009);let R=yt(U,-.059,.039,-.033);for(let N=0;N<=22;N++){let m=N*Xe/22;At(R,.246*Math.cos(m),.008,.236*Math.sin(m)-.089,.021,.021,.021,N%3?rt:Se)}At(R,0,.014,.187,.039,.019,.051,oe(16745569,sA));let z=Ye(U,.543,.009,.038,-.153);Ce(z,0,.043,0,.132,.066,oe(4356482,kt),.137),Ce(z,0,.188,0,.083,.247,oe(4356482,kt),.161),At(z,0,.29,0,.162,.076,.138,oe(4356482,kt)),Ce(z,0,.365,0,.081,.107,oe(4356482,kt)),zt(z,[[-.08,.369,-.003],[-.126,.302,.102],[0,.169,.12],[.126,.302,.102],[.08,.369,-.003]],.008,Se),At(z,0,.142,.127,.024,.033,.015,Se);for(let N=0;N<3;N++)Ce(U,-.624+N*.103,.048,.171,.047,.092,oe([iA,Is,dA][N],sA));let V=Mc(z,0,.184,.184,.203),S=Mc(R,0,.096,.235,.181);I.action=[G,N=>R.rotation.x=.48*N],I.life=(N,m)=>{V(N,m*2%1/.46),S(N,(m*2+.57)%1/.42)}}let ie=ce("reading",-6.54,-5.1,1.596,1.435,3.175,"Reading & writing","Books and papers",1.64,ys);{let b=nt(ie.table,.427,15063021,!0),G=Ye(b,-.562,.01,-.625);for(let S of[-1,1])$(G,S*.409,.808,0,.062,1.61,.305,xe);for(let S=0;S<5;S++){$(G,0,.032+.385*S,0,.873,.048,.318,Ie);for(let N=0;N<6&&S<4;N++){let m=.194+.1*Math.abs(Math.sin(N*4.35+S*2.659)),C=-.311+.118*N,L=.061+.385*S+m/2,O=[9023420,6577035,14647146,16303477,3043192,9548451][(N+S*5)%6];$(G,C,L,.036,.109,m,.183,oe(O,[11251378,13882841,9869980][(N+S)%3]),.007);for(let H of[1,-1])st($(G,C,L+H*m*.332,.129,.103,.012,.008,Ie))}}let U=X(b,.124,-.11,6715308),R=B(b,.018,.448,1.667);mt(R,-.701,.005,-.141,.817);for(let S=0;S<3;S++){let N=Ye(R,-.414,.044+S*.075,.037,S*.16);$(N,0,0,0,.302,.074,.308,oe([iA,Is,dA][S],sA),.008),$(N,.009,0,.009,.293,.049,.297,nA)}$(R,.133,.014,.03,.531,.027,.318,Tt,.009);let z=yt(R,.133,.018,.178);$(z,0,.181,0,.531,.358,.032,oe(9739452,sA),.018),At(z,0,.184,.018,.044,.044,.011,rt),$(R,.617,.008,.06,.285,.012,.358,nA).rotation.y=.163;for(let S=0;S<6;S++)$(R,.617,.017,S*.044-.063,.179,.005,.007,kt);ht(R,[.436,.022,-.096],[.532,.022,.182],.012,iA),Ce(R,.595,.084,-.177,.091,.168,oe(SA)),Ce(R,.595,.169,-.177,.078,.003,ye),Ve(b,.824,0,.721,.86);let V=[0,1].map(S=>{let N=Qr(R),m=Array.from({length:13},(C,L)=>{let O=L/12;return[.058*Math.sin(Ri*O),.374*O,.015*Math.cos(Ri*O)]});return zt(N,m,.025,nA,22),(C,L)=>{let O=(L*3+S*.5)%1;N.visible=C>.01,N.scale.setScalar(.001+C*Math.sin(Xe*O)**.71),N.position.set(.573+S*.071+.065*O,.174+.516*O,-.177),N.rotation.y=S*Xe+.67*O}});ie.action=[U,S=>z.rotation.x=.124+.239*S],ie.life=(S,N)=>{for(let m of V)m(S,N)}}let he=ce("photography",3.23,-11.91,3.61,2.36,2.19,"Travel & photography","Five places, one camera",1.78,SA);{let T=function(se,Ue,Qe,me,Me,ke,Fe,lt,at){let ot=s(se,0,0,Fe,lt,lt,[Ue,Qe+ke,me],at,"photography"),ft=yt(ot.root,Ue,Qe,me,Me);return ot.stage=[Ue,Qe,me,ke],ot.action=[gt=>ft.position.y=Qe+.083*gt],{it:ot,g:ft}},K=function(se,Ue){let Qe=Ue?3.127:2.398,me=Ue?1.226:1.451,Me=pA(Ye(se)),ke=(lt,at,ot,ft,gt,it,Ke)=>{let v=gA(at,ot,at),q=gA(ft,gt,ft),Z=q.clone().sub(v);Ce(lt,...v.lerp(q,.5).toArray(),it,Z.length(),rt,Ke,4).quaternion.setFromUnitVectors(gA(0,1,0),Z.normalize())};for(let lt=0;lt<4;lt++){let at=Ye(Me,0,0,0,lt*Xe/2);Ue?(ke(at,.584,.048,.335,.639,.162,.124),ke(at,.329,.626,.183,me,.123,.087),zt(at,[[-.46,.216,.54],[-.316,.442,.457],[0,.541,.401],[.316,.442,.457],[.46,.216,.54]],.039,rt,24)):(ke(at,.551,.028,.284,.574,.123,.078),ke(at,.284,.568,.121,me,.078,.053))}Ue&&$(Me,0,.654,0,.95,.118,.95);let Fe=Ue?.58:.57;$(Me,0,me,0,Fe,Ue?.121:.197,Fe),Ce(Me,0,(me+Qe)/2,0,Ue?.266:.202,Qe-me,rt,.077,4).rotation.y=Xe/4,Ce(Me,0,Qe,0,.142,.146,rt,.119,16),Ce(Me,0,(Qe+(Ue?3.541:3.285))/2,0,.05,(Ue?3.541:3.285)-Qe,rt,.013)},Ae=function(se,Ue,Qe,me,Me,ke,Fe,lt=!0){for(let at=0;at<4;at++){let ot=Ye(se,0,0,0,at*Xe/2);ht(ot,[-Qe,Ue,Qe],[-Me,me,Me],ke,Fe,7),ht(ot,[-Me,me,Me],[Me,me,Me],ke*.78,Fe,7),lt&&(ht(ot,[-Qe,Ue,Qe],[Me,me,Me],ke*.565,Fe,5),ht(ot,[Qe,Ue,Qe],[-Me,me,Me],ke*.565,Fe,5))}},P=function(se,Ue,Qe,me,Me,ke,Fe=Me){$(se,0,Ue,0,Qe*1.87,me,Qe*1.87,ke);for(let lt of[-1,1])$(se,0,Ue+lt*me*.509,0,Qe*2.01,.033,Qe*2.01,Fe,.005);for(let lt=0;lt<4;lt++){let at=Ye(se,0,0,0,lt*Xe/2);for(let ot=-3;ot<=3;ot++)$(at,ot*Qe*.305,Ue,Qe*.941,.015,me,.013,Me)}},b=he.table,G=oe(2374994,6846339),U=oe(4286585,9608357),R=oe(10147521,15265518),z=oe(16772553,16777215),V=oe(16761397,15657437),S=oe(12940363,12497839),N=oe(10048324,10654864),m=oe(15942960,11119017),C=oe(8754586,13421772),L=oe(7850982,14213604),O=2*Xe,H=(se,Ue,Qe,me,Me,ke,Fe,lt,at=1)=>BA(se,_n(me,Me,at),Fe,Ue,ke,Qe,lt,.009);st(H(b,0,0,3.481,2.234,.005,.055,L,2.19)),H(b,-.24,-.05,3.146,1.977,.069,.066,R,2.38),H(b,-.14,-.59,2.798,1.316,.14,.076,z,2.29),H(b,-2.028,.719,1.35,1.122,.126,.067,z,.49),H(b,2.069,.717,1.143,1.128,.105,.055,R,.96),H(b,-.07,1.162,1.321,1.006,.081,.079,z,.11);for(let se of[-1,1]){let Ue=Ye(b,se*.956,.159,.907,-se*1.06);for(let Qe=0;Qe<6;Qe++)$(Ue,Math.sin(Qe*1.6)*.027,.002,(Qe-2.5)*.18,.29,.035,.149,nA,.016).rotation.y=.13*Math.sin(Qe)}{let{g:se}=T("paris",-1.387,.228,-1.123,.199,3.5,"Eiffel Tower","Paris",15639673);se.scale.setScalar(.98),st(se),K(se,!0);let Ue=[[.061,.591,.112],[.344,.452,.091],[.635,.344,.082],[.907,.254,.064],[1.21,.179,.052]];for(let me=0;me<4;me++){let Me=Ye(se,0,0,0,me*Xe/2);$(Me,.591,.041,.591,.299,.082,.299,z,.017);for(let Fe=1;Fe<Ue.length;Fe++){let[lt,at,ot]=Ue[Fe-1],[ft,gt,it]=Ue[Fe];for(let Ke of[-1,1]){for(let v of[-1,1])ht(Me,[at+Ke*ot,lt,at+v*ot],[gt+Ke*it,ft,gt+v*it],.021,N,7);ht(Me,[at+Ke*ot,lt,at+ot],[gt-Ke*it,ft,gt+it],.014,S,6),ht(Me,[at+ot,lt,at+Ke*ot],[gt+it,ft,gt-Ke*it],.014,S,6)}$(Me,gt,ft,gt,2*it+.027,.037,2*it+.027,S)}let ke=Fe=>[.482*Fe,.548-.372*(1-Math.sqrt(1-Fe*Fe)),.397+.153*Fe*Fe];zt(Me,Array.from({length:25},(Fe,lt)=>ke(Math.sin((lt/24-.5)*Xe))),.032,N);for(let Fe=-4;Fe<=4;Fe++)ht(Me,ke(Fe*.208),[Fe*.091,.607,.411],.013,S);for(let Fe of[-1,1])ht(Me,[Fe*.294,.717,.342],[0,1.166,.217],.015,S)}P(se,.656,.467,.102,N,G,S),P(se,1.237,.287,.098,N,S,N);let Qe=.192;for(let me=1;me<=11;me++){let Me=.049+.143*Math.pow(1-me/11,2.05);Ae(se,1.288+(me-1)*.166,Qe,1.288+me*.166,Me,.017,N),Qe=Me}P(se,3.141,.115,.081,N,G,S),Ce(se,0,3.228,0,.081,.109,N,.054,10),Ce(se,0,3.405,0,.022,.281,N,.011,9),At(se,0,3.548,0,.024,.024,.024,Se,8)}{let{g:se}=T("tokyo",1.398,.227,-1.057,-.31,3.535,"Tokyo Tower","Tokyo",16744550);se.scale.y=1.068,st(se),K(se,!1);let Ue=oe(16776692,rt),Qe=[[.06,.567],[.307,.41],[.547,.299],[.792,.227],[1.046,.177],[1.268,.147],[1.47,.122],[1.68,.108],[1.87,.091],[2.061,.08],[2.25,.065],[2.428,.056]];for(let me=1;me<Qe.length;me++){let[Me,ke]=Qe[me-1],[Fe,lt]=Qe[me],at=[3,4,8,9].includes(me)?Ue:m;if(Ae(se,Me,ke,Fe,lt,me<4?.038:me<7?.028:.022,at,me>=3),me<4)for(let ot=0;ot<4;ot++){let ft=Ye(se,0,0,0,ot*Xe/2);me===1&&$(ft,ke,.044,ke,.244,.088,.244,Tt,.012);for(let gt of[1,-1])ht(ft,[gt*(ke-.123),Me,ke],[gt*(lt-.069),Fe,lt],.021,at),ht(ft,[gt*ke,Me,ke],[gt*(lt-.069),Fe,lt],.016,at);me===2&&zt(ft,[[-.382,.267,.407],[-.27,.421,.355],[0,.491,.307],[.27,.421,.355],[.382,.267,.407]],.025,m,14)}}$(se,0,.148,0,.718,.291,.714,Ue,.015),$(se,0,.22,0,.731,.071,.722,G),$(se,0,.855,0,.111,1.11,.118,m),P(se,1.464,.287,.184,m,G,Ue),$(se,0,1.459,0,.555,.028,.555,m),Ce(se,0,2.439,0,.131,.162,Ue,.131,14),Ce(se,0,2.423,0,.137,.082,G,.137,14);for(let me=0;me<8;me++)Ce(se,0,2.568+.095*me,0,.064-.0063*me,.096,me%2?Ue:m,.058-.0063*me,12);At(se,0,3.284,0,.022,.027,.022,m,8)}{let{g:se,it:Ue}=T("nyc",.015,.225,-1.322,-.18,2.49,"Statue of Liberty","New York",8898487);se.scale.setScalar(.876);let Qe=oe(4431760,12174019),me=oe(8572593,15002087),Me=oe(2716774,10397866),ke=oe(14924679,14802651),Fe=(it,Ke,v,q,Z)=>Ce(se,0,it,0,v*.7071,Ke,Z,q*.7071,4).rotation.y=Xe/4,lt=new jt(Array.from({length:22},(it,Ke)=>{let v=Ke%2?.507:.681;return new Le(v*Math.sin(Ke*Xe/11),v*Math.cos(Ke*Xe/11))}));BA(se,lt,.112,0,0,0,ke,.009),Fe(.17,.1,.794,.73,z),Fe(.295,.18,.671,.61,ke),Fe(.41,.051,.68,.68,z),Fe(.614,.379,.62,.51,ke),Fe(.798,.057,.627,.627,z),Fe(.904,.164,.522,.522,ke),Fe(1.001,.057,.651,.651,z),Fe(1.072,.091,.494,.481,C);for(let it=0;it<4;it++){let Ke=Ye(se,0,0,0,it*Xe/2);for(let v=-1;v<=1;v++)$(Ke,.145*v,.902,.261,.071,.117,.008,U);$(Ke,0,.585,.292,.163,.248,.019,S).rotation.x=-.144}re(se,[[1.109,.23,.19,0],[1.21,.221,.177,-.016],[1.493,.182,.142,.011],[1.637,.145,.119,.007],[1.799,.172,.116,0],[1.914,.224,.109,0],[1.979,.107,.068,0],[1.99,0,0,0]],50,Qe,([it,Ke,v,q],Z)=>{let _=O*Z,j=1+.082*Math.sin(_*10+1.25*it);return[q+Math.sin(_)*Ke*j,it,Math.cos(_)*v*j]},!1,!0);for(let it=0;it<4;it++)zt(se,[[.173,1.944-.024*it,.064],[-.002,1.838-.044*it,.127],[-.154,1.79-.083*it,.077]],.017,it%2?Me:me,9);for(let it=-1;it<=1;it++)zt(se,[[.163,1.693+.088*it,.046],[-.039+.066*it,1.38,.153],[-.093+.091*it,1.12,.166]],.017,me,9);Ce(se,0,2.008,0,.065,.165,Qe),At(se,0,2.117,-.037,.145,.166,.133,Me),At(se,0,2.103,.043,.117,.14,.109,me),At(se,0,2.093,.147,.018,.028,.021,Qe,9);for(let it of[-1,1])ht(se,[it*.035,2.124,.138],[it*.073,2.13,.125],.009,Me,7);Ce(se,0,2.202,0,.164,.067,Qe,.137,22),Ce(se,0,2.224,0,.164,.024,me,.158,22);for(let it=-3;it<=3;it++){let Ke=it*.443,v=Ye(se,0,2.129,0);v.rotation.z=Ke,Ce(v,0,.225,-.004,.034,.219,me,0,6)}ht(se,[.164,1.901,0],[.247,1.57,.038],.091,Qe,10);let ot=Ye(se,.23,1.754,.138,.33);ot.rotation.z=-.378,$(ot,0,.029,0,.199,.36,.082,Me,.009),$(ot,0,.044,.044,.164,.291,.009,Qe),ht(se,[.248,1.59,.048],[.18,1.626,.205],.066,me),At(se,-.162,1.883,.015,.099,.106,.106,Qe,11),ht(se,[-.168,1.89,.012],[-.327,2.071,.001],.096,Qe),ht(se,[-.313,2.043,.001],[-.335,2.073,.001],.108,me),zt(se,[[-.356,2.044,.075],[-.252,1.913,.121],[-.128,1.861,.092]],.017,me,10),ht(se,[-.319,2.024,0],[-.407,2.36,.018],.057,me),At(se,-.411,2.344,.021,.069,.079,.066,me);let ft=Ye(se,-.42,2.346,.015);Ce(ft,0,.082,0,.032,.319,Qe,.061,12),Ce(ft,0,.174,0,.128,.042,Me,.128,16),Ce(ft,0,.224,0,.069,.085,me,.093,14);let gt=yt(ft,0,.265,0);At(gt,0,.053,0,.079,.101,.059,V,11),Ce(gt,.015,.144,0,.07,.171,Se,.002,8).rotation.z=-.342,Ue.action.push((it,Ke)=>gt.scale.y=1+it*(.16+.124*Math.sin(6*Ke)))}{let{g:se}=T("rome",-2.026,.204,.763,.324,1.075,"Colosseum","Rome",16556407),Ue=oe(16768425,16316143),Qe=oe(14721136,14867158);se.scale.set(1.255,1.064,1.255*156/188),Ce(se,0,.031,0,1.034,.065,Qe,1.034,52),Ce(se,0,.074,0,.937,.036,S,.932,52),Ce(se,0,.139,0,.74,.123,N,.74,44),Ce(se,0,.206,0,.377,.024,Qe,.377,40);let me=st(Ye(se));pA(Ce(se,0,.254,0,.72,.132,rt,.636,48));for(let Ke=0;Ke<7;Ke++){let v=(Ke-3)*.087;$(me,v,.238,0,.034,.049,.58*Math.sqrt(1-v*v/.106),Ue)}for(let Ke=0;Ke<7;Ke++){let v=.354+Ke*.055,q=v+.055,Z=.295+.043*Ke;Ti(me,[[v,.116],[q,.116],[q,Z],[v,Z],[v,.116]],0,0,0,Ke%2?Ue:Qe,48)}for(let Ke=0;Ke<12;Ke++){let v=Ye(me,0,0,0,O*Ke/12);$(v,0,.435,.553,.031,.021,.478,z).rotation.x=-.664}let Me=pA(Ye(se)),ke=18,Fe=O/ke,lt=(Ke,v,q,Z)=>{let _=[[.79,q],[.936,q],[.936,Z],[.79,Z],[.79,q]],j=new cs(_.map(be=>new Le(...be)),(v-Ke)*5,(Ke-.5)*Fe,(v-Ke)*Fe);if(Wt(Me,j,rt,0,0,0),v-Ke!==ke)for(let be of[Ke,v]){let ve=Ye(Me,0,0,0,(be-.5)*Fe);$(ve,0,(Z+q)/2,.862,.01,Z-q,.146)}};lt(0,ke,.063,.538),lt(4,15,.538,.92);let at=(Ke,v)=>[.942*Math.sin(Ke),v,.942*Math.cos(Ke)];for(let Ke=0;Ke<ke;Ke++){let v=Ke>=4&&Ke<15;for(let q=0;q<(v?3:2);q++){let Z=Ke*Fe,_=.088+q*.228,j=Array.from({length:11},(be,ve)=>at(Z-.097*Math.cos(Xe*ve/10),_+.072+.089*Math.sin(Xe*ve/10)));CA(Me,[at(Z-.097,_),...j,at(Z+.097,_)])}for(let q of v?[.3,.53,.76]:[.3])CA(Me,Array.from({length:6},(Z,_)=>at((Ke-.5+_/5)*Fe,q)))}let ot=24,ft=.923,gt=2*ft*Math.tan(Xe/ot),it=new jt;it.moveTo(-gt/2,0),it.lineTo(-.077,0),it.lineTo(-.077,.102),it.absarc(0,.102,.077,Xe,0,!0),it.lineTo(.077,0),it.lineTo(gt/2,0),it.lineTo(gt/2,.214),it.lineTo(-gt/2,.214),it.closePath();for(let Ke=0;Ke<ot;Ke++){let v=st(Ye(se,0,.063,0,O*Ke/ot)),q=Ke<5||Ke>=21?2:Ke===5||Ke===20?3:4;for(let Z=0;Z<q;Z++){let _=Z*.236,j=Z%2?Ue:Qe;if(Z<3)Wt(v,new AA(it,{depth:.097,bevelEnabled:!1,curveSegments:5}),j,0,_,ft-.079),st(Ce(v,-gt/2,_+.106,ft+.016,.019,.212,Ue,.019,7)),st($(v,-gt/2,_+.178,ft+.015,.053,.023,.051,Ue));else{if($(v,0,_+.109,ft-.034,gt,.221,.105,Ue),Ke%2)for(let be of[ft+.021,ft-.09])$(v,0,_+.139,be,.066,.092,.014,N);$(v,-gt/2,_+.103,ft+.018,.041,.216,.041,Qe)}$(v,0,_+.223,ft-.033,gt+.02,.032,.159,Ue)}q>=3&&($(v,0,.331,.794,.212,.517,.085,Qe),$(v,0,.599,.784,.216,.031,.122,Ue),Wt(v,new AA(it,{depth:.061,bevelEnabled:!1,curveSegments:5}),Ue,0,.526,.731).scale.set(.829,.836,1))}}{let{g:se}=T("beijing",2.105,.167,.71,-.194,1.54,"Temple of Heaven","Beijing",4816832),Ue=oe(15658737,rt),Qe=oe(2315425,11254226),me=oe(4159674,13226974),Me=oe(1587566,8554388),ke=oe(3246469,10268337),Fe=oe(16763731,nA),lt=oe(13121586,12566977),at=oe(8858418,9405315),ot=st(Ye(se)),ft=(q,Z,_,j,be)=>Ce(q,0,_,0,Z,j,be,Z,64),gt=.068;for(let q=0;q<3;q++){let Z=.963*[1,.8781838316722037,.7552602436323367][q],_=(q+1)*gt;ft(se,Z,_-gt/2,gt,Ue),ft(ot,Z+.012,_-.008,.017,nA);for(let j=0;j<4;j++){let be=Ye(ot,0,_,0,j*Xe/2),ve=Math.asin(.127/Z),_e=(Xe/2-2*ve)/8;for(let Je=0;Je<=8;Je++){let Pe=ve+Je*_e,Ge=Ye(be,0,0,0,Pe);if(Ce(Ge,0,.035,Z-.016,.012,.07,nA,.011,8),(Je===0||Je===8)&&At(Ge,0,.073,Z-.016,.014,.016,.014,Ue,8),Je<8){let dt=Ye(be,0,0,0,Pe+_e/2),Et=(Z-.016)*2*Math.sin(_e/2),It=(Z-.016)*Math.cos(_e/2);$(dt,0,.024,It,Et,.029,.011,Ue),$(dt,0,.051,It,Et,.01,.014,nA)}}let He=Ye(se,0,_-gt,0,j*Xe/2);for(let Je=0;Je<4;Je++)$(He,0,(4-Je)*gt/8,Z+.012+Je*.028,.237,(4-Je)*gt/4,.029,Ue);for(let Je of[-.121,0,.121])$(He,Je,gt/2+.012,Z+.05,Je?.018:.056,.014,.143,Je?nA:Tt).rotation.x=.53}}ft(se,.532,.223,.044,nA),ft(se,.449,.398,.324,at);let it=O/12;for(let q=0;q<12;q++){let Z=Ye(ot,0,0,0,q*it);$(Z,0,.388,.446,.211,.279,.021,lt);for(let j of[-1,1]){$(Z,.045*j,.411,.459,.078,.141,.009,at),$(Z,.045*j,.303,.459,.079,.059,.009,at);for(let be=-1;be<=1;be++)$(Z,.045*j+be*.019,.411,.465,.005,.135,.005,lt),$(Z,.045*j,.411+.036*be,.465,.078,.005,.005,lt);At(Z,.014*j,.327,.466,.006,.006,.007,Fe,8)}let _=Ye(se,0,0,0,(q+.5)*it);Ce(_,0,.392,.476,.022,.304,lt,.02,10),st(Ce(_,0,.265,.476,.03,.045,nA,.028,10))}let Ke=[[.6,.608,.384,.12],[.854,.503,.291,.124],[1.117,.392,.043,.286]];for(let[q,[Z,_,j,be]]of Ke.entries()){let ve=[.472,.374,.28][q];ft(se,ve,Z-.071,.142,ke),ft(ot,ve+.009,Z-.119,.015,Fe),ft(ot,ve+.011,Z-.042,.016,Me);for(let He=0;He<24;He++){let Je=Ye(ot,0,Z,0,He*O/24);$(Je,0,-.067,ve+.009,.022,.091,.025,He%2?Me:lt),$(Je,0,-.041,ve+.035,.047,.023,.087,ke),$(Je,0,-.059,ve+.055,.024,.013,.033,Fe)}let _e=Array.from({length:10},(He,Je)=>{let Pe=Je/9;return[_-(_-j)*Pe,be*(.21*Pe+.79*Pe*Pe)]});Ti(se,[[0,-.047],[_-.04,-.042],[_,-.011],..._e,[0,be]],0,Z,0,Qe,72),Ti(ot,[[_-.036,-.044],[_+.003,-.016],[_+.003,-.003],[_,0]],0,Z,0,Me,72),ft(ot,_+.005,Z,.009,me);for(let He=0;He<48;He++){let Je=He*O/48,Pe=_e.map(([Ge,dt])=>[Ge*Math.sin(Je),Z+dt,Ge*Math.cos(Je)]);zt(ot,Pe,.0036,me,10)}}$(ot,0,1.021,.328,.095,.139,.023,Fe,.005),$(ot,0,1.021,.345,.081,.126,.012,Me),[[[1,0,2,1],[0,2,3.6,2,2,4.8,0,6.5],[2,4.7,2,10],[2,5,3.7,6.6],[9.6,.4,5,1.6,5,5,4.7,8,3.7,10],[5,4,10,4],[8,4,8,10]],[[3,0,2,2,0,4.2],[2,2,9.7,2],[2.3,7.2,2.3,4.5,9,4.5],[0,7.2,10,7.2],[6,2,6,10]],[[0,10,.8,6,.8,.7,5,.7,5,2.7,.8,2.7],[1,4.7,5.3,4.7],[2.2,3.2,2.2,7],[4,3.2,4,7],[1,7,5.2,7],[2.5,8,1.4,10],[3.8,8,4.8,9.4],[5.6,4,6.5,2.8,6.5,.7,8.8,.7,8.8,3.4,10,3.4],[5.6,5,9.4,5,8.2,7.5,5.5,10],[6.1,5.5,7.6,8,10,10]]].forEach((q,Z)=>{let _=(j,be)=>[(j-5)*.0035,1.078-Z*.041-be*.00325,.352];for(let j of q)for(let be=2;be<j.length;be+=2)ht(ot,_(j[be-2],j[be-1]),_(j[be],j[be+1]),.00134,Fe,5)}),ft(se,.067,1.398,.027,Fe),Ce(se,0,1.427,0,.055,.048,Fe,.031,24),At(se,0,1.47,0,.058,.054,.058,Fe,22),Ce(se,0,1.526,0,.026,.052,Fe,.004,16);for(let[q,Z,_]of[[2.87,-.195,.7],[3.11,.108,.54]])yr(b,q,Z,_,.109,1)}for(let[se,Ue,Qe,me]of[[-2.901,-.375,.625,.14],[-2.49,-.673,.627,.192],[-.659,.283,.45,.19],[.924,.109,.504,.208],[-.72,-.541,.418,.21],[.54,-.615,.374,.21]])yr(b,se,Ue,Qe,me,se<0?4:1);for(let[se,Ue,Qe]of[[-1.527,1.815,.084],[-1.318,1.69,.102],[1.232,1.472,.092],[1.094,1.554,.068],[3.066,.961,.084]]){let me=Wt(b,new os(Qe),C,se,.115,Ue);me.scale.y=.662}let te=Ye(b,-.203,.171,1.023,.792);te.scale.setScalar(1.074);let Ee=X(te,0,0,3565994,!0),we=Ye(te,0,0,.591);for(let se=0;se<3;se++){let Ue=se*Xe*2/3,Qe=[.346*Math.sin(Ue),.019,.346*Math.cos(Ue)];WA(we,[0,.869,0],Qe,.018,Bt)}let De=yt(we,0,.913,0);Ce(De,0,-.026,0,.061,.149,Bt),$(De,0,.099,0,.391,.226,.161,Bt,.027),$(De,-.061,.231,0,.165,.058,.101,Bt,.014);for(let[se,Ue,Qe]of[[.093,.106,kt],[.148,.097,Bt],[.19,.101,kt],[.202,.087,3688544],[.206,.061,6723246]])Ce(De,0,.099,se,Ue,.062,Qe,Ue,28).rotation.x=Xe/2;let je=Mc(De,0,.099,.284,.205);he.action=[Ee,se=>De.rotation.x=-.145*se],he.life=(se,Ue)=>je(se,(Ue*2+.022)%1/.23)}let Be=s("balloon",-2.546,-3.626,"Up in the air","Travel & photography","",[0,2.93,0],iA,"photography");{let b=yt(Be.root),G=[15948630,16772549,16760628,16772549,4898483,16772549,16747362,16772549],U=oe(13468753,12301485),R=oe(9456949,9342863),z=[[.65,.208],[.76,.227],[.938,.346],[1.145,.527],[1.351,.674],[1.578,.768],[1.806,.813],[2.06,.789],[2.265,.691],[2.423,.516],[2.522,.296],[2.553,.116],[2.555,0]],V=16,S=st(Ye(b)),N=pA(Ye(b)),m=new qA(z.map(([O,H])=>gA(O,H,0))).getPoints(72);Ti(N,m.map(({x:O,y:H})=>[1.03*H,O]),0,0,0,rt,80);for(let O of[-.535,.535]){let H=m.slice(0,-1).map(({x:T,y:K})=>[Math.sin(O)*(K*1.03+.012),T,Math.cos(O)*(K*1.03+.012)]);CA(N,H)}for(let O=0;O<V;O++){let H=G[O%8],T=([K,Ae],P)=>{let te=(O+P)*Xe*2/V,Ee=Ae*(1+.052*Math.sin(P*Xe));return[Ee*Math.sin(te),K,Ee*Math.cos(te)]};if(re(S,z,8,oe(H,O%2?rt:O%4?14935011:13092807),T),st(zt(b,z.slice(0,-1).map(K=>T(K,0)),.0065,oe(16772549,14540253),25)),O%2===0){let K=2*Xe*O/V,Ae=(te,Ee)=>[te*Math.sin(K),Ee,te*Math.cos(K)];ht(O%4===0?S:b,Ae(.178,.237),Ae(.208,.669),.009,R,6),ht(S,Ae(.208,.669),Ae(.645,1.316),.007,R,5);let P=Array.from({length:11},(te,Ee)=>{let we=Ee/10,De=K+we*Xe*4/V,je=1.31-.149*Math.sin(we*Xe),se=(.659-.109*Math.sin(we*Xe))*(1+.052*Math.abs(Math.sin(2*we*Xe)));return[se*Math.sin(De),je,se*Math.cos(De)]});zt(S,P,.009,oe(16431960,14737632),16),At(S,...P[0],.024,.024,.024,Se,8)}}Ce(b,0,2.555,0,.121,.022,Se,.112,32),Ce(b,0,.686,0,.213,.092,oe(14707020,11184288),.239,32),Ce(b,0,.644,0,.219,.028,R,.223,32);let C=Ye(b,0,0,0,.352);$(C,0,.133,0,.31,.259,.31,U,.034),$(C,0,.251,0,.369,.053,.369,R,.027),$(C,0,.277,0,.279,.008,.279,Bt,.004);for(let O=0;O<4;O++){let H=Ye(C,0,0,0,O*Xe/2);ht(H,[.13,.251,.13],[.112,.482,.112],.012,Bt),$(H,0,.479,.112,.244,.022,.024,Bt);for(let T=0;T<4;T++)st($(H,0,.045+.043*T,.155,.279,.01,.015,Se));At(H,-.09,.168,.17,.049,.068,.045,Ie,10),Ce(H,-.09,.226,.17,.023,.04,R)}Ce(b,0,.503,0,.077,.091,Bt,.079);let L=yt(b,0,.54,0);Ce(L,0,.08,0,.042,.16,Se,.009,10),Be.hits=[[Be.root,[[0,.08,0],[0,2.33,0]],.252],[Be.root,[[0,1.49,0],[0,1.878,0]],.721]],Be.life=(O,H)=>{let T=H*Ri;b.position.x=.092*O*Math.sin(T),b.position.y=O*(.167-.152*Math.cos(2*T)),b.rotation.y=O*(.188+.157*Math.sin(T)),b.rotation.z=-.053+O*.044*Math.sin(T+.61),L.scale.y=1+O*(.224+.088*Math.sin(T*7))}}function ge(b){function G(V,S,N,[m,C],[L,O],H,T){let K=s(V,m,C,"","","",[0,0,0],N.color,N.id);K.zone=N.id,K.landing=S,K.arrival=N;let Ae=yt(K.root);return K.hits=[],K.place=()=>{let P=N.root.position,te=K.root.position;T&&te.set(T.root.position.x+m,0,T.root.position.z+C);let Ee=P.x+L-te.x,we=P.z+O-te.z;K.root.rotation.y=-Math.atan2(we,Ee),Ae.scale.x=Math.hypot(Ee,we)/H},{item:K,path:Ae}}let U=oe(4356482,9737364);function R(V,S,N,m,{count:C,rest:L,from:O,to:H,period:T,clearance:K,end:Ae=1},P){let{smoothstep:te,lerp:Ee}=kA,we=[],De=V.id==="passage"?.34:.25;V.hits.push([S,Array.from({length:C+1},(ke,Fe)=>m(Fe/C)),De]);let[je,se,Ue]=m(L);V.hits.push([S,[[je,se,Ue],[je,se+(V.id==="passage"?.83:.12),Ue]],.36]);for(let ke=0;ke<C;ke++){let Fe=(ke+.5)*Ae/C,lt=gA(...m(Fe)),at=it=>gA(...m(it)).sub(lt).toArray(),ot=yt(S,...lt.toArray()),ft=at(Fe-.235*Ae/C),gt=at(Fe+.235*Ae/C);WA(ot,ft,gt,.016,U),we.push({u:Fe,dash:ot})}V.trip={craft:N,path:S,curve:m,marks:we,from:O,to:H,rest:L,period:T};let Qe=Math.asin((2*L-O-H)/(H-O)),me=Qe,Me=0;V.sail=(ke,Fe,lt)=>{lt?(me=Qe,Me=0):(Me=kA.damp(Me,ke?1:0,ke?14:8,Fe),ke&&(me+=Fe*2*Xe/T),!ke&&Me<.001&&(me=Qe,Me=0));let at=Ee(L,Ee(O,H,.5+.5*Math.sin(me)),Me),[ot,ft,gt]=m(at);N.position.set(ot*S.scale.x,ft,gt);let it=te(-Math.cos(me),-.39,.39);P(at,Me,me,it);for(let{dash:Ke,u:v}of we){let q=v-at,Z=q<0?K[0]:K[1],_=te(Math.abs(q),Z-.026,Z+.035);Ke.visible=_>.012,Ke.scale.setScalar(_)}return!lt&&(ke||Me>0)}}function z(V,S,N,m,C){let L=new Jt;L.setAttribute("position",new xt([...S,...N,...m,...S,...m,...N],3)),L.computeVertexNormals(),Wt(V,L,C,0,0,0)}{let H=function(K,Ae,P){let te=new jt(K.map(([Ee,we])=>new Le(Ee,-we)));BA(m,te,.025,0,P,0,Ae,.009)},{item:V,path:S}=G("bookFlight","reading",he,[1.375,-.52],[-3.52,1.055],6.57,ie),N=K=>[6.57*K,-.46+.736*Math.sin(Xe*K),-.118*Math.sin(Xe*K)],m=yt(V.root);V.hits.push([m,[[-.34,0,0],[.39,0,0]],.265]);let C=oe(16774363),L=oe(3906974,Tt),O=oe(15751752,Tt);At(m,0,0,0,.486,.072,.076,C,24),At(m,.296,.049,0,.073,.02,.056,oe(3355992,10790052));for(let K of[-1,1])H([[.161,0],[-.113,K*.466],[-.208,K*.456],[-.066,0]],L,-.003),H([[-.286,0],[-.433,K*.184],[-.495,K*.178],[-.409,0]],O,.015);let T=new jt;T.moveTo(-.294,.032),T.lineTo(-.444,.186),T.lineTo(-.498,.186),T.lineTo(-.439,.02),T.closePath(),Wt(m,new AA(T,{depth:.016,bevelEnabled:!1}),O,0,0,-.008),R(V,S,m,N,{count:17,rest:.461,from:.173,to:.827,period:7.6,clearance:[.098,.099]},(K,Ae,P,te)=>{let Ee=Xe*Math.cos(K*Xe)/(6.57*S.scale.x),we=Math.atan(.118*Ee)-Xe*te;m.rotation.set(-.18+.178*Ae*Math.sin(P),we,Math.atan(.736*Ee)*Math.cos(te*Xe),"YXZ")})}{let{item:V,path:S}=G("lakeFlight","to",he,[5.86,-5.1],[1.54,2.276],5.28),N=C=>[5.28*C,-.333-.205*C+.256*Math.sin(Xe*C),-.415*Math.sin(Xe*C)],m=yt(V.root);At(m,0,0,0,.075,.075,.075,oe(16077890,13027014),16),R(V,S,m,N,{count:10,rest:.515,from:.143,to:.89,period:5.5,clearance:[.064,.064]},(C,L)=>m.scale.setScalar(.85+.43*L))}{let{item:V,path:S}=G("passage","to",I,[8.35,-.37],[-1.41,.34],5.64),N=O=>[5.64*O,-.738,1.15*Math.sin(Xe*O)],m=yt(V.root);V.hits.push([m,[[-.23,.377,0],[.23,.377,0]],.43]);let C=new jt;C.moveTo(-.546,.216),C.lineTo(.606,.26),C.quadraticCurveTo(.407,.013,.294,.013),C.lineTo(-.302,.013),C.quadraticCurveTo(-.469,.026,-.546,.216);let L=new AA(C,{depth:.255,bevelSize:.014,bevelThickness:.011,bevelSegments:2});Wt(m,L,oe(15292500,rt),0,0,-.128),WA(m,[-.026,.222,0],[-.026,1.055,0],.019,xe),z(m,[-.069,.996,0],[-.069,.334,0],[-.485,.334,.033],oe(dA)),z(m,[.009,.874,0],[.009,.324,0],[.49,.341,-.039],oe(SA)),z(m,[-.026,1.062,0],[-.026,.936,0],[-.256,1.012,0],oe(iA));for(let O of[-1,1])st(zt(m,[[-.68,.011,O*.306],[-.343,.018,O*.255],[.307,.016,O*.207]],.012,oe(EA,kt),10));R(V,S,m,N,{count:20,rest:.489,from:.326,to:.813,period:7.4,clearance:[.17,.102]},(O,H,T,K)=>{m.position.y+=H*.032*Math.sin(T*4);let Ae=.72+.45*(O-.489)+Xe*K;m.rotation.set(0,kA.lerp(.72,Ae,H),.03+H*.054*Math.sin(T*5),"YXZ")})}{let{item:V,path:S}=G("walkway","pit",b,[.823,3.765],[-1.31,-.298],4.31),N=(C,L=0,O=0)=>[4.31*C,.028-.301*C+.289*Math.sin(C*Xe)+O,.196*Math.sin(C*Xe)+L];V.hits.push([S,Array.from({length:17},(C,L)=>N(L/16,0,.083)),.216]);let m=oe(13998704,15395562);for(let C=0;C<20;C++){let L=N(C/20),O=N((C+1)/20),H=$(S,(L[0]+O[0])/2,(L[1]+O[1])/2,(L[2]+O[2])/2,.227,.074,.356,C%2?Ie:m);H.rotation.z=Math.atan2(O[1]-L[1],O[0]-L[0]),H.rotation.y=-Math.atan2(O[2]-L[2],O[0]-L[0])}for(let C of[-.154,.154]){let L=Array.from({length:17},(O,H)=>N(H/16,C,.208));st(zt(S,L,.016,m,24)),CA(S,L);for(let O=0;O<=5;O++){let H=N(O/5,C,.028),T=N(O/5,C,.211);WA(S,H,T,.017,m)}}}{let{item:V,path:S}=G("letter","hk",ie,[-8.79,1.62],[.24,1.18],5.59),N=O=>[5.59*O,1.18-1.4*O-.365*O*Math.sin(Xe*O),.7*Math.sin(Xe*O)],m=yt(V.root);V.hits.push([m,[[-.36,0,0],[.37,0,0]],.33]);let C=[.53,.06,0],L=[-.325,-.136,.013];for(let O of[-1,1]){let H=[-.26,.044,O*.056],T=[-.545,.15,O*.421];z(m,C,T,H,oe(O<0?ys:nA,rt)),z(m,C,H,L,oe(8295354,sA))}R(V,S,m,N,{count:14,end:.872,rest:.435,from:.193,to:.637,period:5.2,clearance:[.152,.15]},(O,H,T,K)=>{let Ae=-.408+.87*(O-.435)-Xe*K;m.position.y+=H*.047*Math.sin(T*3),m.rotation.set(-.22+H*.34*Math.sin(T),kA.lerp(-.408,Ae,H),.194+H*(.085*Math.sin(T*2)-.38*K),"YXZ")})}}let tt=ce("podcast",4.23,7.72,1.937,1.604,.651,"HCI Insiders","Podcast studio",2.088,16095608);{let b=Ye(tt.table,0,0,0,-.043),G=oe(11818560,10854041),U=oe(3101285,6909296);pA(Ce(b,0,.046,0,1.45,.089,rt,1.45,80)).scale.z=.9,st(Ce(b,0,.026,0,1.47,.043,oe(16770749,16053235),1.473,56)).scale.z=.904,st(Ce(b,0,.059,0,1.396,.027,oe(15565675,14606046),1.396,56)).scale.z=.903,st(Ce(b,0,.079,0,1.345,.025,oe(16770749,16053235),1.345,56)).scale.z=.9;let R=Ye(b,0,.09,0);for(let T=-12;T<=12;T++){let K=T*.084,Ae=Ye(R,1.57*Math.sin(K),0,-1.327*Math.cos(K),-K),P=2.201-.616*Math.pow(Math.abs(T)/12,2.6);st($(Ae,0,P*.5,0,.129,P,.112,oe(T%2?8295354:5466244,T%2?15132390:13619151),.028)),T%2===0&&pA($(Ae,0,P*.5,0,.251,P,.1,rt,.012))}let z=yt(R,-.004,1.887,-.986);z.rotation.x=-.185,$(z,0,0,0,1.81,.361,.118,oe(4207449,rt),.048);for(let T of[-1,1])$(z,T*.532,0,-.132,.054,.135,.194,Bt,.009);let N={value:0},m=(T,K)=>{N.value=T*(.52+.48*Math.cos(K*4.1))};tt.mountLabel=()=>{let T=document.createElement("canvas");T.width=2048,T.height=416;let K=T.getContext("2d");K.fillStyle="black",K.fillRect(0,0,T.width,T.height),K.fillStyle="white",K.font='bold 273px "Helvetica Neue",Arial,sans-serif',K.textAlign="center";let Ae=tt.name,P=K.measureText(Ae);K.translate(1107,208+(P.actualBoundingBoxAscent-P.actualBoundingBoxDescent)/2),K.scale(1586/P.width,1),K.fillText(Ae,0,0);let te=new Sn(T);te.anisotropy=4;let Ee=new _t({uniforms:{title:{value:te},light:N,amount:tt.shade},vertexShader:`varying vec2 panel;
      void main(){panel=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 panel;
      uniform sampler2D title;
      uniform float light,amount;
      void main(){
        vec2 local=(panel-.5)*vec2(1.76,.324);
        vec2 q=abs(local)-vec2(.830,.112);
        if(length(max(q,0.))>.05)discard;
        float letters=texture2D(title,panel).r;
        float r=length(local+vec2(.718,0.));
        float aa=max(fwidth(r)*.6,.001);
        float lamp=1.-smoothstep(.053-aa,.053+aa,r);
        vec3 page=mix(vec3(.992),vec3(.056,.036,.112),amount);
        vec3 ink=mix(vec3(.156),vec3(1.,.942,.811),amount);
        vec3 led=mix(vec3(.376),vec3(1.,.085+.211*light,.079+.077*light),amount);
        vec3 color=mix(mix(page,ink,letters),led,lamp);
        // A dedicated surface code preserves small type through the ink pass.
        gl_FragColor=vec4(color,2.);
      }`}),we=new Xt(new NA(1.76,.324),Ee);we.position.z=.061,we.userData.item=tt,z.add(we),A.push(we)};let C=Ye(R,0,0,.178);Ce(C,0,.055,0,.413,.077,Bt,.408,32),Ce(C,0,.369,0,.111,.548,Se),Ce(C,0,.642,0,.792,.099,G,.793,56),Ce(C,0,.691,0,.797,.046,Ie,.798,56);let L=[m];for(let[T,[K,Ae,P,te,Ee]]of[[-1.043,-.011,.923,5872539,"cohost"],[0,-.765,-.042,16551525,"clara"],[1.041,-.011,-.944,14322748,"guest"]].entries()){L.push(X(R,K,Ae,te,!1,P,Ee,!0));let we=Ye(R,K,.719,Ae,P),De=T===0?-.16:T===1?.431:.164;we.scale.y=T===1?.694:.735,Ce(we,De,.021,.73,.115,.041,Bt,.108,22),WA(we,[De,.044,.73],[De,.212,.808],.016,Bt),WA(we,[De,.212,.808],[De*.587,.332,.447],.018,Bt),At(we,De,.212,.808,.032,.032,.032,Se);let je=Ye(we,De*.599,.329,.457);je.rotation.x=-1.01,je.rotation.z=De*.55,Ce(je,0,-.017,0,.047,.181,Bt,.049,16),Ce(je,0,.02,0,.053,.019,de),At(je,0,.098,0,.067,.093,.067,Mt,14),st(zt(we,[[De,.04,.719],[De+.02,.196,.765],[De*.704,.212,.506],[De*.584,.304,.517]],.007,Bt,12))}let O=Array.from({length:9},(T,K)=>{let Ae=Qr(R,(K-4)*.098,2.139,-1.144);return $(Ae,0,0,0,.068,1,.062,oe([Is,SA,iA,dA,iA,dA,iA,SA,Is][K]),.024),Ae});tt.action=L,tt.life=(T,K)=>{let Ae=Ri*K;O.forEach((P,te)=>{let Ee=.5+.25*Math.sin(Ae*7-te*1.31)+.25*Math.sin(Ae*11+te*.67),we=(.24+.76*Math.sin(Xe*te/8))*(.63+.37*Math.sin(3*Ae));P.visible=T>.03,P.scale.y=T*(.045+.218*Ee*we)})};let H=Ye(C,-.008,.764,.408,-.109);$(H,0,0,0,.502,.098,.289,U,.021);for(let T=0;T<6;T++){let K=(T-2.5)*.073;$(H,K,.053,-.045,.013,.009,.121,Bt),$(H,K,.061,-.053+Math.sin(T*3.65)*.044,.047,.031,.027,rt),Ce(H,K,.076,.078,.026,.048,[dA,EA,SA,iA][T%4])}Ve(b,1.289,.015,-.679,.759),Ve(b,-1.297,.015,-.65,.9)}let ze=s("portrait",0,0,"","","",[0,0,0],rt,"about");ze.root.visible=!1,ze.action=[X(ze.root,0,0,5536937,!1,0,"clara",!1,!0)],ge(tt);for(let b of t)B1(b.root,b,A);tt.mountLabel();for(let b of A)b.userData.item===Be&&(b.castShadow=!1);return{items:t,meshes:A,layer:i,surfaceEdition:Kh,printColors:Ic,linked:_h,characters:e}}function eu(n,e,t){let A=n.parentElement,i=document.querySelector(".tip"),s=document.querySelector("#color"),r=document.querySelector("#reset"),o=new ba({canvas:n,alpha:!1,antialias:!1,powerPreference:"low-power"});o.shadowMap.enabled=!0,o.shadowMap.type=fr;let l=new Hn,a=new Bn(-16,16,9,-9,1,109),{items:c,meshes:f,layer:h,surfaceEdition:d,printColors:g,linked:w,characters:p}=$h(l),u=c.filter(P=>P.drive),y=null,E=new Map;for(let P of c.filter(te=>te.life))E.has(P.zone)||E.set(P.zone,{gain:0,phase:0,members:[]}),E.get(P.zone).members.push(P);function M(P,te){let Ee=!1;for(let[we,De]of E){let je=!te&&we===ce?.zone,se=je?1:0;De.gain=te?0:kA.damp(De.gain,se,je?13:18,P),Math.abs(De.gain-se)<.002&&(De.gain=se),De.phase=De.gain?(De.phase+P/La)%1:0;for(let Ue of De.members)Ue.life(De.gain,De.phase);(De.gain||je)&&(Ee=!0)}for(let we of u){let je=!te&&we.zone===ce?.zone?Na(y,S(we)[0],S(we,we.railEnd)[0]):0,se=te?0:za(we.progress,je,P);se!==we.progress&&we.drive(se),se!==je&&(Ee=!0)}return Ee}let F=Object.fromEntries(c.filter(P=>P.footprint).map(P=>[P.id,P.root])),D=c.find(P=>P.id==="balloon").root,Y=c.filter(P=>P.stage),W=new fs(16777215,1.93);W.position.set(-9,18,5),W.castShadow=!0,W.shadow.mapSize.set(2048,2048),Object.assign(W.shadow.camera,{left:-18,right:18,bottom:-15,top:15,near:.1,far:52}),W.shadow.camera.updateProjectionMatrix(),W.shadow.normalBias=.015,W.shadow.bias=-22e-5,W.shadow.intensity=.42,W.shadow.radius=3.4;let x=new ar(16514043,15066597,1.65),Q=new fs(15658734,.64);Q.position.set(4,6,-8),l.add(W,x,Q);let k=new Xt(new NA(160,160),new mi({color:15987699,emissive:526344}));k.rotation.x=-Math.PI/2,k.position.y=-.885,k.receiveShadow=!0,l.add(k);let ee=document.createElement("canvas").getContext("2d");ee.canvas.width=ee.canvas.height=256;let ae=ee.createRadialGradient(128,128,0,128,128,127);for(let[P,te]of[[0,.41],[.51,.33],[.66,.18],[.76,.091],[.88,.022],[1,0]])ae.addColorStop(P,"rgba(62,62,62,"+te+")");ee.fillStyle=ae,ee.fillRect(0,0,256,256);let fe=new Sn(ee.canvas);fe.colorSpace=MA;let ue=c.filter(P=>P.footprint).map(P=>[P.root.position.x,P.root.position.z,...P.footprint.map(te=>te*3.35),P]);for(let[P,te,Ee,we,De]of[...ue,[-9.64,4.34,12.65,11.55],[.38,-.05,12.68,12.68],[9.76,-3.68,11.67,10.85],[-4.71,4,7.09,1.83],[5.35,1.18,5.34,1.66]]){let je=new Xt(new NA(Ee,we),new FA({transparent:!0,map:fe,depthWrite:!1}));je.material.allowOverride=!1,je.position.set(P,-.876,te),je.rotation.x=-Math.PI/2,we<2&&(je.rotation.z=.565),De?(De.shadow=je,je.position.x=je.position.z=0,De.root.add(je)):h.add(je)}let le=new xA(1,1,{depthTexture:new hi(1,1),samples:4,type:Kn}),Te=new Hn,pe=new Bn(-1,1,1,-1,0,1),Oe={value:new Le},qe={value:new Le(32,18)},$e=Fh(o,pe,le.depthTexture,Oe,qe),ut=new _t({uniforms:{moving:{value:!1},cutout:{value:0},inkColor:{value:g.value[0]},edition:{value:0},center:{value:.6},tilt:{value:.55},weight:{value:0},pxSize:Oe,extent:qe,coverage:{value:$e.texture},image:{value:le.texture},heights:{value:le.depthTexture}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
 uniform sampler2D image,heights,coverage;
 varying vec2 coord;
 uniform vec2 extent,pxSize;
 uniform float weight,edition,tilt,center,cutout;
  uniform bool moving;
 uniform vec3 inkColor;
 float hash(vec2 p){
  vec3 p3=fract(p.xyx*vec3(.1031,.1030,.0973));
  p3+=dot(p3,p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
 }
 float noise(vec2 p){
  vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.)),f.x),f.y);
 }
 float lum(vec3 c){return dot(c,vec3(.23,.68,.09));}
 float level(float a){return clamp((.80005-a)/.63,0.,1.);}
 float hatch(float coord,float width,float pitch){
  float k=coord/pitch;
  return 1.-smoothstep(width,width+max(fwidth(k)*.77,.01),abs(fract(k+.5)-.5));
 }
 void main(){
  vec4 plate=texture2D(image,coord);
  // The accent strokes share the multisampled plate, with depth testing but
  // no depth writes. Read their coverage separately from the solid outlines.
  float pen=clamp(-plate.r/16.,0.,1.);
  float levelOn=level(plate.a);
  vec2 st=coord;
  vec2 pos=(coord-vec2(.5,1.-center))*extent;
  vec2 paper=pos*104.;
  float n=hash(gl_FragCoord.xy)-.5;
  float speckle=noise(paper*1.9)-.5;

  // Slightly deckled silhouettes only on the painted island.
  if(edition<.5){
    vec2 drift=vec2(noise(paper*.155),noise(paper*.177+88.))-.5;
    vec2 wet=coord+(drift*.018+vec2(n,speckle)*.0085)/extent;
    vec4 samplePaint=texture2D(image,wet);
    st=mix(coord,wet,max(levelOn,level(samplePaint.a)));
    plate=texture2D(image,st);levelOn=level(plate.a);
  }
  vec3 rgb=plate.rgb;
  float d=texture2D(heights,st).r;
  float occ=0.;
  vec2 dir=vec2(.9595,.2818);
  if(weight>=.5||levelOn>.001)for(int k=0;k<12;k++){
    float r=.026+.0028*float(k*k);
    vec2 p=dir*r/extent;
    vec2 h=(vec2(d)-vec2(texture2D(heights,st+p).r,texture2D(heights,st-p).r))*108.;
    vec2 a=h*inversesqrt(h*h+r*r);
    float w=1.-smoothstep(2.*r,5.*r+.10,max(abs(h.x),abs(h.y)));
    vec2 border=min(st,1.-st)-abs(p);
    occ+=max(0.,a.x+a.y)*w*step(0.,min(border.x,border.y));
    dir=mat2(-.7374,.6755,-.6755,-.7374)*dir;
  }
  rgb=min(rgb,vec3(1.))*exp(-occ*vec3(.093));
  vec2 px=vec2(pxSize.x,0.),py=vec2(0.,pxSize.y);
  float R=texture2D(heights,st+px).r, L=texture2D(heights,st-px).r;
  float U=texture2D(heights,st+py).r, D=texture2D(heights,st-py).r;
  float k=108./(pxSize.x*extent.x);
  float corner=length(vec2(R+L-2.*d,U+D-2.*d))*k;
  float edge=smoothstep(.45,2.25,corner)*smoothstep(-.35,1.5,(R+L+U+D-4.*d)*k);
  float infill=clamp((1.-abs(plate.a))*5.,0.,1.);
  float value=clamp(lum(rgb),0.,1.);
  float paperShadow=1.-value;
  float clay=value*(1.-.039*edge);
  // The settled mask is already antialiased. Preserve its single-pixel edges.
  float line=1.;
  if(weight<.5 && levelOn<.995){
   float stroke=texture2D(coverage,coord).r;
   if(moving){
    // Only the fast, single-sample pass needs a small reconstruction filter.
    vec2 d=pxSize*.27,opposite=vec2(d.x,-d.y);
    stroke=.25*(texture2D(coverage,coord+d).r+texture2D(coverage,coord-d).r+
                texture2D(coverage,coord+opposite).r+texture2D(coverage,coord-opposite).r);
   }
   float wash=.085*clamp(1.-lum(plate.rgb),0.,.55)*(1.-infill);
   // Reinforce partially covered edges without widening solid contours.
   stroke=max(pen,stroke*(1.45-.45*stroke));
   line=mix(1.-wash,.408,stroke);
  }
  // A fading projected drafting grid follows the floor, never the objects.
  vec2 plane=pos/vec2(1.,sin(tilt))+vec2(0.,.885*cos(tilt)/sin(tilt));
  vec2 grid=mat2(.7071,.7071,.7071,-.7071)*plane/max(1.68,88.*extent.x*pxSize.x);
  // Measure perpendicular distance in screen pixels, regardless of pitch.
  vec2 dx=dFdx(grid),dy=dFdy(grid);
  vec2 g=abs(fract(grid-.5)-.5)/max(sqrt(dx*dx+dy*dy),vec2(.0001));
  float inkline=(1.-smoothstep(.14,1.4,min(g.x,g.y)))*(1.-infill);
  float fade=smoothstep(.035,.28,coord.y)*(1.-smoothstep(.73,.995,coord.y));
  if(tilt>0.)line-=inkline*.192*fade;
  float etching=hatch(paper.x+paper.y*.56,.106,6.47)+.7*hatch(paper.x-paper.y*.56,.101,6.47)*smoothstep(.41,.7,paperShadow);
  float graphite=mix(1.,.087,edge*.93)-.36*paperShadow-.257*etching*smoothstep(.073,.46,paperShadow);
  graphite-=.158*smoothstep(.47,.77,paperShadow);
  graphite+=.042*(n+speckle)*infill;
  float bw=weight<.5?line:weight<1.5?clay:graphite;
  ${Nh}
  vec3 result=vec3(bw);
  // All neutral work uses the same channel, even in the line and grain passes.
  if(levelOn>.001){
    vec3 color=rgb;
    if(edition<.5){
     vec2 b=mat2(.795,-.607,.607,.795)*paper;
     float f=noise(b*vec2(.031,.136))-.5;
     float tooth=noise(b*vec2(.096,.77)+4.)-.5;
     float bristle=noise(b*vec2(.017,.424))-.5;

     float grain=n*.061+speckle*.056+f*.064+tooth*.044+bristle*.038;
     float y=clamp(value+.036*f,0.,1.);
     float lift= .15*smoothstep(.101,.36,y)+.112*smoothstep(.653,.756,y);
     vec3 dark=vec3(.009,.045,.074);
     vec3 cool=vec3(rgb.r*.826,rgb.g*.984,rgb.b*1.074);
     vec3 pigment=mix(cool,rgb,smoothstep(.156,.302,y));
     float facets=floor((y+.013*tooth)*7.)/7.;
     vec3 base=dark*(1.-y)*.48+pigment*(.97+.17*(facets-y)+lift);
     base=mix(base,vec3(1.,.943,.802),smoothstep(.805,.996,y)*.79);
     float scratch=smoothstep(.321,.475,tooth+bristle*.43+f*.314);
     color=base+grain*(.36+base*.49)+scratch*(.012+.049*y);
    }else if(edition<1.5){
     color=mix(rgb,vec3(1.,.968,.954),.054+.051*(1.-value));
     color=mix(vec3(lum(color)),color,1.19);
     color*=1.-.036*edge;
    ${zh}
    }else{
     // A limited sherbet-and-ink screen print.
     vec3 blueInk=vec3(.042,.066,.154);
     vec3 ground=mix(vec3(.74,.43,.705),vec3(1.,.929,.769),smoothstep(.136,.857,value));
     ground=mix(ground,vec3(1.,.311,.217),smoothstep(.035,.319,rgb.r-rgb.g)*.78);
     ground=mix(ground,vec3(.086,.584,.592),smoothstep(.015,.23,rgb.g-rgb.r)*.84);
     ground=mix(ground,vec3(1.,.692,.179),smoothstep(.06,.345,rgb.g-rgb.b)*.85);
     vec2 dotgrid=fract(mat2(.88,-.47,.47,.88)*paper*.18*max(1.,10./extent.x))-.5;
     float dots=1.-smoothstep(.056,.307,length(dotgrid));
     // Additional ink sets share form and light so the colours can be compared directly.
     float vermilion=smoothstep(.052,.39,rgb.r-rgb.g);
     float lagoon=smoothstep(.014,.221,rgb.g-rgb.r);
     float yellow=smoothstep(.097,.36,rgb.g-rgb.b);
     if(edition>2.5 && edition<3.5){
       blueInk=vec3(.006,.024,.118);
       ground=mix(vec3(.04,.11,.69),vec3(.924,.949,.926),smoothstep(.132,.841,value));
       ground=mix(ground,vec3(.099,.642,.961),lagoon*.72);
       ground=mix(ground,vec3(.99,.222,.074),vermilion);
       ground=mix(ground,vec3(1.,.516,.25),yellow*.72);
     }else if(edition>3.5 && edition<4.5){
       blueInk=vec3(.009,.051,.039);
       ground=mix(vec3(.109,.309,.21),vec3(.986,.952,.741),smoothstep(.063,.92,value));
       ground=mix(ground,vec3(.526,.752,.225),lagoon*.84);
       ground=mix(ground,vec3(.971,.414,.311),vermilion);
       ground=mix(ground,vec3(.983,.8,.2),yellow*.9);
       dots*=.38;
     }else if(edition>4.5){
       blueInk=vec3(.018,.012,.073);
       ground=mix(vec3(.054,.053,.32),vec3(.728,.577,.916),smoothstep(.132,.94,value));
       ground=mix(ground,vec3(.188,.429,.959),lagoon*.77);
       ground=mix(ground,vec3(.985,.238,.54),vermilion);
       ground=mix(ground,vec3(1.,.61,.166),yellow*.978);
       ground+=smoothstep(.823,.99,value)*.18;
     }
     color=mix(ground,blueInk,clamp(.74*edge+.575*(1.-smoothstep(.04,.22,value))+.283*dots*(1.-value),0.,1.));
     color=mix(color,blueInk*.344+rgb*.64,1.-smoothstep(.018,.078,value));
     if(value<.023)color=mix(color,rgb,.53);
     // Keep the crimson on the student-painted rails visible at homepage scale.
     if(edition<2.5){
       float redPaint=smoothstep(.1,.315,rgb.r-rgb.g)*(1.-smoothstep(.045,.115,rgb.g));
       color=mix(color,rgb*vec3(1.16,.85,1.)+vec3(.02,.011,.013),.835*redPaint);
     }
    }
    color=mix(color,rgb*vec3(1.075,.996,.953)+.023,.75*(1.-smoothstep(.006,.164,plate.a)));
    result=mix(result,max(color,vec3(.0)),smoothstep(.0,.993,levelOn));
  }
  // The printed face of the studio lightbox has its own neutral and colour inks.
  if(plate.a>1.)result=plate.rgb;
  gl_FragColor=vec4(clamp(result,0.,1.),1.);
  #include <colorspace_fragment>
  
 }`});Te.add(new Xt(new NA(2,2),ut));let wt=Y.filter(P=>["paris","tokyo"].includes(P.id)).flatMap(P=>{let[te,Ee,we,De]=P.stage;return[[0,.43,.66,.24],[.43,1,.24,.064]].map(([je,se,Ue,Qe])=>{let me=new Xt(new ui(Qe,Ue,(se-je)*De,10),new FA({visible:!1}));return me.position.set(te,Ee+De*(je+se)/2,we),me.userData.item=P,P.root.add(me),me})});for(let P of c)for(let[te,Ee,we]of P.hits??[]){let De=new qA(Ee.map(se=>new J(...se))),je=new Xt(new gi(De,Ee.length,we,8),new FA({visible:!1,side:GA}));je.userData.item=P,te.add(je),wt.push(je)}function Mt(P,te){ut.uniforms.moving.value=!te,Re===0?$e.render(l,P,le,te):(o.setRenderTarget(le),o.render(l,P)),o.setRenderTarget(null),o.render(Te,pe)}let de=new Mi,ne=new Le(2,2),re=f.filter(P=>P.userData.drawOutline);function We(P){for(let te of re){let Ee=te.userData.item;te.userData.drawOutline(P&&Ee.shade.value<.34)}}let et=matchMedia("(prefers-reduced-motion: reduce)"),Re=0,ct=2,St=!1,X=document.querySelector("#base"),ce=null,xe=0,Ie=0,ye=!1,Ne,Se,Ve=!1,mt=!0,nt,B,I,ie,he=0,Be=0,ge=0,tt=0,ze=0,b=0,G=!1,U=kA.clamp,R=!1;function z(){!R&&!xe&&(mt||ce)&&(xe=requestAnimationFrame(C))}function V(){if(R)return;nt=A.clientWidth,B=A.clientHeight;let P=nt/B;I=Math.max(32,P*18),ie=I/P;let te=Math.min(2,3240/nt);o.setPixelRatio(te),o.setSize(nt,B,!1),le.setSize(n.width,n.height),ut.uniforms.pxSize.value.set(1/n.width,1/n.height),ut.uniforms.extent.value.set(I,ie),Object.assign(a,{left:-I/2,right:I/2,top:ie*.598,bottom:-ie*.402}),a.updateProjectionMatrix(),z()}function S(P,te=P.anchor){let Ee=te.clone();return P.root.localToWorld(Ee),Ee.project(a),[(Ee.x+1)*nt*.5,(1-Ee.y)*B*.5]}function N(P,te=null){y=te,!(R||ce===P)&&(ce=P,n.style.cursor=P?"pointer":Ne?"grabbing":"grab",i.hidden=!0,P&&(i.querySelector("b").textContent=P.name,i.querySelector("span").textContent=P.location,i.style.setProperty("--tone","#"+P.color.toString(16).padStart(6,"0"))),z())}function m(P){let te=n.getBoundingClientRect();ne.set((P.clientX-te.left)/nt*2-1,1-(P.clientY-te.top)/B*2),de.setFromCamera(ne,a);let Ee=de.intersectObjects(f.filter(De=>{for(let je=De;je;je=je.parent)if(!je.visible)return!1;return!0}),!1),we=Ee[0]?.object.userData.item??de.intersectObjects(wt,!1)[0]?.object.userData.item;if(we?.arrival)return we.arrival;if(we?.id==="route"){let De=Ee.find(je=>je.object.userData.item.terrain);if(De)return De.object.userData.item}return we?.name?we:null}function C(P,te=!1){xe=0;let Ee=U((P-Ie)/1e3,0,.1),we=U(Ee,.001,.045);Ie=P;let De=et.matches,je=1-Math.exp(-we*(Ne?18:8)),se=he+(De?0:ze*.043),Ue=Be+(De?0:b*.025);ge+=(se-ge)*je,tt+=(Ue-tt)*je;let Qe=.55+tt;h.rotation.y=ge;let me=Math.sin(Qe),Me=Math.cos(Qe),ke=Math.sin(ge),Fe=Math.cos(ge),lt=(Pe,Ge,dt)=>Me*dt-me*(Ge*Fe-Pe*ke),at=(Pe,Ge,dt)=>-lt(Pe,Ge,dt),ot=lt(9.31,-4.37,7.18),ft=lt(-11.54,2.81,7.32),gt=at(-10.81,8.62,-.87),it=at(10,.164,-.86)+.873+Me*1.55+me*.54,Ke=it+.88*Me+me*1.54,v=Math.max(ie,(ot+gt)/.756,(ft+gt)/.516,(ft+Ke)/.505,(ot+Ke)/.74),q=U(.6,Math.max(.123+ot/v,.36+ft/v),Math.min(.884-gt/v,.866-Ke/v)),Z=v*nt/B,_=(Pe,Ge,dt)=>{let Et=dt/me;Pe.position.set(Ge*Fe-Et*ke,0,Et*Fe+Ge*ke)},j=Math.min(3.43+tt*.6-ke*3.92,(q-.312)*v-1.73*Me),be=Math.min((q-.081)*v-3.48*Me-1.05*me,Math.max(6.59+tt*2.04,lt(2.55,-2.04,3.02)+.86*Me+2.39*me+.545)),ve=U(3.46-ke*8.4+tt*.8,it,(.866-q)*v-.88*Me-me*1.54);_(F.reading,-6.59-ke*2.24,-j),_(F.photography,3.24-ke*2.13,-be);for(let Pe of Y)Pe.root.position.copy(F.photography.position),Pe.root.position.y=-.3;let _e=-1.929-ke*1.091;_(D,_e,Me*5.2-(q-.18)*v+Me*1.46),D.position.y=5.2;let He=U(4.02-ke*3.45+tt*1.69,at(4.4,2.04,-.83)+.14+Me*1.54+me*1.18,(.886-q)*v-.88*Me-me*1.54);_(F.podcast,4.23+ke*3.4,He),F.podcast.scale.setScalar(.935),_(F.jewelry,11.71+ke*1.8,ve);for(let Pe of c)Pe.place?.();Object.assign(a,{left:-Z/2,right:Z/2,top:v*q,bottom:v*(q-1)}),a.updateProjectionMatrix(),ut.uniforms.extent.value.set(Z,v),a.position.set(0,44*Math.sin(Qe),44*Math.cos(Qe)),a.lookAt(0,0,0),a.updateMatrixWorld();let Je=Math.max(Math.abs(ge-se),Math.abs(tt-Ue))>1e-4;for(let Pe of c){let dt=!t&&Pe===ce?1:0,Et=ye||St||Pe.zone===ce?.zone||Pe.landing&&Pe.landing===ce?.zone?1:0;Pe.shade.value=De?Et:Pe.shade.value+(Et-Pe.shade.value)*(1-Math.exp(-we*(Et?15:21))),Math.abs(Pe.shade.value-Et)>.002?Je=!0:Pe.shade.value=Et;for(let It=0;It<4;It++){let Pt=(dt-Pe.power)*152-Pe.speed*21;Pe.speed+=Pt*we*.25,Pe.power+=Pe.speed*we*.25}if(De&&(Pe.speed=Pe.power=0),Math.abs(Pe.power-dt)+Math.abs(Pe.speed)>.002&&!De&&(Je=!0),Pe.action)for(let It of Pe.action)It(Pe.power,P/1e3);if(Pe.sail){let It=Pe.zone===ce?.zone||Pe.landing===ce?.zone;Pe.sail(It,Ee,De||!1)&&(Je=!0)}}if(M(Ee,De||!1)&&(Je=!0),ut.uniforms.weight.value=Re,ut.uniforms.edition.value=ct,d.set(ct),ut.uniforms.inkColor.value=g.value[0],ut.uniforms.tilt.value=Qe,ut.uniforms.center.value=q,w.value.set(c[0].shade.value,c[1].shade.value,c[2].shade.value),We(Re===0),Mt(a,!!t||!Je&&!Ne&&!ye),ce){let[Pe,Ge]=S(ce);i.hidden=!1;let dt=i.offsetWidth,Et=i.offsetHeight,It=nt/Z;if(ce.zone==="hk"){let[Pt]=S(c[0]);if(["boc","water","ridge"].includes(ce.id)){let[Dt,pt]=S(c.find(Rt=>Rt.id==="boc"));Pe=Dt-It*1.08-dt/2-10,Ge=Math.max(pt+Et+18,B*.443),Pe<dt/2+8&&(Pe=Math.max(Pt+It*4.93,nt*.36),Ge=B*.873)}else Pe=Math.max(Pt+It*4.93,nt*.36),Ge=B*.873}else if(ce.zone==="pit"){let[Pt,Dt]=S(c[1]);ce.id==="bridge"||ce.id==="fence"||ce.id==="pausch"?(Pe=ce.id==="bridge"?nt*.395:nt*.479,Ge=B*.878):(Pe=U(Pt,nt*.45,nt*.498),Ge=Math.min(Dt-It*2.65,S(c.find(pt=>pt.id==="mall"))[1]-10))}else if(ce.zone==="to"){let[Pt,Dt]=S(c.find(Ot=>Ot.id==="cn")),pt=ce.id==="cn"?-1:1;Pe=U(Pt+pt*(dt/2+It*1.01),nt*.687,nt-dt/2-18),Ge=U(Dt+22,B*.213,B*.32)}else ce.id==="jewelry"?(Pe+=It*1.84+dt/2,Ge+=It*1.47):ce.id==="reading"?(Pe-=It*1.58+dt/2,Ge+=It*1.05):ce.id==="balloon"?(Pe=nt*.411,Ge=B*.342):ce.zone==="photography"?(Pe=nt*.292,Ge=B*.224):ce.id==="route"?(Pe=.548*nt,Ge=B*.88):ce.id==="podcast"&&(Pe-=It*2.03+dt/2,Ge+=It*2.87);i.style.left=U(Pe,dt/2+12,nt-dt/2-12)+"px",i.style.top=U(Ge-13,Et+12,B-12)+"px"}Je&&z()}function L(){ye&&O(),he=Be=ze=b=0,N(null),z()}function O(){ye=!ye,s.setAttribute("aria-pressed",String(ye)),s.querySelector("span").textContent=ye?"Color on hover":"Show all colors",z()}X&&(X.onchange=()=>{Re=Number(X.value),ye&&O(),z()}),s.onclick=O,r.onclick=L,n.addEventListener("pointermove",P=>{if(G=!1,Ne){let Ee=P.clientX-Ne.x,we=P.clientY-Ne.y;Math.hypot(Ee,we)>4&&(Ve=!0),Ve&&(he=U(Ne.a+Ee/nt*1.47,-.18,.148),Be=U(Ne.b+we/B*.83,-.153,.223),N(null),n.style.cursor="grabbing",z());return}let te=m(P);ce&&(!te||te.zone===ce.zone)&&Math.hypot(P.clientX-Se?.x,P.clientY-Se?.y)<(ce.cars?26:4)&&te!==ce&&(te=ce),te!==ce&&(Se={x:P.clientX,y:P.clientY}),N(te,(1+ne.x)*nt/2),ze=ne.x,b=-ne.y,z()}),n.addEventListener("pointerdown",P=>{P.button===0&&(Ve=!1,Ne={x:P.clientX,y:P.clientY,a:he,b:Be,item:ce||m(P)},n.setPointerCapture(P.pointerId))}),n.addEventListener("pointerup",P=>{if(!Ne)return;let te=Ne.item;Ne=null,!Ve&&te?(N(null),e(te.destination)):(n.style.cursor="grab",z())}),n.addEventListener("pointercancel",()=>{Ne=null,N(null)}),n.addEventListener("pointerleave",()=>{Ne||(ze=b=0,N(null),z())}),n.addEventListener("keydown",P=>{if(P.key==="Escape"){L();return}if(P.key==="Enter"&&ce){e(ce.destination);return}if(["ArrowLeft","ArrowRight"].includes(P.key)){P.preventDefault();let te=c.filter(we=>we.name&&!we.terrain).sort((we,De)=>S(we)[0]-S(De)[0]),Ee=P.key==="ArrowRight"?1:-1;G=!0,N(te[ce?(te.indexOf(ce)+Ee+te.length)%te.length:Ee>0?0:te.length-1])}}),n.addEventListener("blur",()=>{G&&N(null)});for(let P of document.querySelectorAll("[data-object]")){let te=c.find(Ee=>Ee.id===P.dataset.object);for(let Ee of["pointerenter","focus"])P.addEventListener(Ee,()=>N(te));for(let Ee of["pointerleave","blur"])P.addEventListener(Ee,()=>N(null))}window.addEventListener("blur",()=>{Ne=null,ze=b=0,N(null),z()}),et.addEventListener("change",z);let H=new ResizeObserver(V),T=new IntersectionObserver(P=>{mt=P[P.length-1].isIntersecting,mt?z():(N(null),ze=b=0)});H.observe(A),T.observe(n),n.addEventListener("webglcontextlost",()=>{R=!0,cancelAnimationFrame(xe),H.disconnect(),T.disconnect()},{once:!0}),V();function K(P){for(let te of p)te.forEach((Ee,we)=>Ee.forEach(De=>De.visible=we===P));z()}function Ae(P,te=ct,Ee=!1,we=.754,De=!1,je){let se=c.find(ve=>ve.id===P);if(!se)return;let Ue=!!se.footprint,Qe=se.root.position.clone(),me=Ue?5.13:P==="hk"?14.33:P==="to"?14.25:11.43;Qe.y=se.stage||P==="balloon"?Qe.y:Ue?.334:P==="hk"?2.97:P==="to"?2.57:1.48,P==="portrait"&&(me=1.535,Qe.set(.005,1.1,0)),P==="podcast"&&(me=4.657,Qe.y=.461);let Me=D.position.clone();if(P==="photography"&&(me=9.03,D.position.copy(Qe).add(new J(-3.072,.757,-1.632)),Qe.x-=.331,Qe.y=1.135),se.stage){let[ve,_e,He,Je]=se.stage;Qe.add(new J(ve,_e+Je*.49,He)),me={rome:3.26,paris:5.35,beijing:2.66,nyc:3.92,tokyo:5.4}[P]}P==="balloon"&&(me=4.19,Qe.y+=1.24),P==="skywalk"&&(me=6.979,Qe.x-=.35,Qe.y=2.238),P==="fence"&&(me=3.72,Qe.y=.213),P==="ferry"&&(me=3.62,Qe.y=.397);let ke=me*we,Fe=De?new fA(22.8,1/we,.063,109):new Bn(-me/2,me/2,ke/2,-ke/2,1,109),lt=h.rotation.y;h.rotation.y=0;let at=se.stage?P==="rome"?.49:P==="beijing"?.245:.122:P==="balloon"?.17:P==="photography"?.442:P==="portrait"?.105:P==="fence"?.122:P==="skywalk"?.164:P==="ferry"?.245:P==="podcast"?.251:Ue?.349:.468;Fe.position.copy(Qe).add(new J(0,44*Math.sin(at),44*Math.cos(at))),De?(Fe.position.copy(Qe).add(new J(-2.322,.584,2.073)),Fe.lookAt(Qe.x-.713,Qe.y-.096,Qe.z+.149),k.position.y=.066):Fe.lookAt(Qe),Fe.updateMatrixWorld();let ot=c.map(ve=>ve.shade.value);for(let ve of c){let _e=P==="photography"&&ve.id==="balloon";if(ve.isolate?.(P===ve.id),ve.root.visible=ve.arrival?!1:_e?!0:se.stage||P==="balloon"?ve===se:P==="portrait"?ve.id==="portrait":P==="fence"?ve.id==="fence":P==="skywalk"?ve.id==="skywalk":P==="ferry"?ve.id==="ferry":ve.zone===se.zone||!Ue&&ve.id==="route",ve.shade.value=!Ee&&(_e||ve.zone===se.zone||ut.uniforms.cutout.value&&ve.id==="route")?1:0,ve.action)for(let He of ve.action)He(0,0);ve.life?.(0,0),ve.drive?.(0)}for(let ve of h.children)ve.isMesh&&(ve.visible=!1);l.add(W.target),W.target.position.copy(Qe),W.position.copy(Qe).add(new J(-9,18,5));let ft=De?2.25:P==="photography"?4.6:se.stage||P==="balloon"?2.78:P==="portrait"?1:Ue?3.19:8;Object.assign(W.shadow.camera,{left:-ft,right:ft,bottom:-ft,top:ft}),W.shadow.camera.updateProjectionMatrix(),W.shadow.intensity=.31,W.shadow.radius=4,W.shadow.normalBias=.005;let gt=o.getPixelRatio(),it=n.width,Ke=n.height,q=Math.min(2304,Math.max(1120,Math.ceil(nt*2))),Z=Math.round(q*we);o.setDrawingBufferSize(q,Z,1),le.setSize(q,Z);let _=ut.uniforms;_.pxSize.value.set(1/q,1/Z),_.extent.value.set(me,ke),_.center.value=.5,_.tilt.value=De?-.1:at,_.edition.value=te,_.weight.value=Re,d.set(te),_.inkColor.value=g.value[0],w.value.set(c[0].shade.value,c[1].shade.value,c[2].shade.value),We(!1);let j=document.createElement("canvas");j.width=q,j.height=Z;let be=j.getContext("2d");Mt(Fe,Ee),be.drawImage(n,0,0),c.forEach((ve,_e)=>{ve.isolate?.(!1),ve.root.visible=ve.id!=="portrait",ve.shade.value=ot[_e]});for(let ve of h.children)ve.isMesh&&(ve.visible=!0);return De&&(k.position.y=-.885),D.position.copy(Me),h.rotation.y=lt,W.target.position.set(0,0,0),W.position.set(-9,18,5),Object.assign(W.shadow.camera,{left:-18,right:18,bottom:-15,top:15}),W.shadow.camera.updateProjectionMatrix(),W.shadow.intensity=.42,W.shadow.radius=3.4,W.shadow.normalBias=.015,o.setDrawingBufferSize(nt,B,gt),le.setSize(it,Ke),_.pxSize.value.set(1/it,1/Ke),C(performance.now()),j}return{closeUp:Ae,setCharacter:K,setPaint(P){ct=P,z()},preview(P){St=P,z()}}}var Qs={w:2660,h:1496,hits:"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3wIZ4gIASgMaTQMAAAAA3gIZ4wIASgMaTgMAAAAA3gIZ4wIASQMaTgMAAAAA3gIZ4wIASQMaTwMAAAAA3gIZ4wIASQMaTwMAAAAA3gIZ4wIASQMaTwMAAAAA3gIZ5AIASQMaTwMAAAAA3gIZ5AIASQMaTwMAAAAA3gIZ5AIASQMaTwMAAAAA3QIZ5AIASQMaTwMAAAAA3QIZ5AIASQMaTwMAAAAA3QIZ5AIASQMaTwMAAAAA3AIZ5QIASAMaTwMAAAAA3AIZ5QIASAMaUAMAAAAA3AIZ5QIASAMaUAMAAAAA3AIZ5gIASAMaUAMAAAAA3AIZ5gIASAMaUAMAAAAA2wIZ5gIASAMaUAMAAAAA2wIZ5gIASAMaUAMAAAAA3AIZ5QIASAMaUAMAAAAA3AIZ5QIASAMaUAMAAAAA3AIZ5QIASAMaUAMAAAAA3AIZ5QIARwMaUAMAAAAA3AIZ5QIARwMaUQMAAAAA3AIZ5QIARwMaUQMAAAAA3AIZ5QIARwMaUQMAAAAA3AIZ5gIARwMaUQMAAAAA3AIZ5gIARwMaUQMAAAAA3AIZ5gIARwMaUQMAAAAA2wIZ5gIARwMaUQMAAAAASgIeWgIA2wIZ5gIACQMbCgMARwMaUQMAAAAARgIeXgIA2wIZ5gIACAMbCgMARwMaUQMAAAAARAIeYQIA2wIZ5gIABwMbCgMARgMaUQMAAAAAQgIeYwIA2wIZ5gIABgMbCwMARgMaUgMAAAAAQAIeZQIA2wIZ5gIABgMbCwMARgMaUgMAAAAAPgIeZgIA2wIZ5gIABgMbCwMALAMYLgMARgMaUgMAAAAAPQIeaAIA2wIZ5wIABgMbDAMAKgMYLgMARgMaUgMAAAAAPAIeaQIA2wIZ5wIABQMbDQMAJwMYLgMARgMaUgMAAAAAOwIeagIA2wIZ5wIABAMbDQMAJQMYLgMARgMaUgMAAAAAOgIeawIA2gIZ5wIABAMbDQMAIgMYLgMARgMaUgMAAAAAOQIebAIA2gIZ5wIABQMbDAMAIAMYLgMARgMaUgMAAAAAOAIebQIA2gIZ5wIABwMbCgMAHQMYLgMARgMaUgMAAAAANwIebgIA2gIZ5wIABwMbCwMAGgMYLgMARgMaUgMAAAAANwIebwIA2gIZ5wIABwMbCwMAEgMbEwMAFgMbFwMAGAMYLgMARQMaUgMAAAAANgIebwIA2gIZ5wIABwMbCwMADgMbDwMAEwMbFAMAFQMYLgMARQMaUwMAAAAANQIecAIA2gIZ5wIABwMbDAMADwMbEQMAEwMYLgMARQMaUwMAAAAANQIecAIA2gIZ6AIACAMbDAMAEAMYLgMARQMaUwMAAAAANQIecQIA2gIZ6AIACAMbDAMADgMYLgMARQMaUwMAAAAANAIecQIA2gIZ6AIACQMbCwMYLgMARQMaUwMAAAAANAIecQIA2QIZ6AIACAMYLgMARQMaUwMAAAAANAIecgIA2QIZ6AIABgMYLgMARQMaUwMAAAAAMwIecgIA2QIZ6AIAAwMYLwMARQMaUwMAAAAAMwIecgIA2QIZ6AIAAQMYLwMARQMaUwMAAAAALAIecwIA2QIZ6AIA/gIYLwMARAMaUwMAAAAALAIecwIA2QIZ6AIA/AIYLwMARAMaVAMAAAAALAIecwIA2QIZ6AIA+QIYLwMARAMaVAMAAAAALAIeeQIA2QIZ6QIA9gIYLwMARAMaVAMAAAAALAIeeQIA2QIZ6QIA9AIYLwMARAMaVAMAAAAALAIeeQIA2QIZ6QIA8QIYLwMAQwMaVAMAAAAALAIeeQIA2AIZ6QIA7wIYLwMAQwMaWgMAAAAALAIeeQIA2AIZ6QIA7AIYLwMAQgMaWgMAAAAALAIeeQIA2AIZ6QIA6gIYLwMAQQMaWgMAAAAALAIeeQIA2AIZ6QIYLwMAQQMaWgMAAAAALAIeeQIA2AIZ6QIYLwMAQAMaWgMAAAAALAIeeQIA2AIZ6QIA6gIYLwMAQAMaWgMAAAAALAIeeQIA2AIZ6gIYLwMAPwMaWgMAAAAALAIeeQIA1wIZ6gIYLwMAPgMaWgMAAAAALAIeeQIA1wIZ6gIYLwMAPgMaWQMA/wMRAAQAAAAALAIeeQIA1wIZ6gIYLwMAPgMaWAMA/wMRAAQAAAAAKwIeeQIA1gIZ6gIYLwMAPgMaWAMA/wMRAQQAAAAAKwIeeQIA1AIZ6gIYLwMAPgMaVwMA/wMRAQQAAAAAKwIeeQIA1AIZ6gIYPQMAPgMaVwMA/wMRAQQAAAAAKwIeeAIA1AIZ6gIYPQMAPgMaVwMA/wMRAQQAAAAAKwIeeAIA1AIZ6gIYPQMAPgMaVwMA/wMRAQQAAAAAKwIeeAIA1AIZ6gIYPQMAQAMaVwMA/wMRAQQAAAAAKwIeeAIA1AIZ6gIYPQMAQAMaWAMA/wMRAQQAAAAAKwIeeAIA1AIZ6gIYPQMAQAMaWAMA/wMRAQQAAAAAKwIeeAIA1AIZ6gIYPQMAPwMaWAMA/wMRAQQAAAAAKwIeeAIA0wIZ6gIYPQMAPwMaWQMA/wMRAQQAAAAAKwIeeAIA0wIZ6AIc6gIYPQMAPwMaWQMA/wMRAQQAAAAAKwIeeAIA0gIZ4gIc6gIYPQMAPwMaWQMA/wMRAQQAAAAAKwIeeAIA0gIZ3QIc6gIYPQMAPgMaWgMA/wMRAQQAAAAAKwIeeAIA0QIZ1wIc6gIYPQMAPgMaWgMA/wMRAQQAAAAAKwIeeAIA0QIc6gIYPQMAPgMaWgMA/wMRAQQAAAAAKwIeeAIAzAIc6gIYPQMaWwMA/wMRAQQAAAAAKgIeeAIAxgIc6wIYPQMaWwMA/wMRAQQAAAAAKgIeeAIAwAIc6wIYPQMaWwMA/wMRAQQAAAAAKgIeeAIAugIc6wIYPQMaXAMA/wMRAQQAAAAAKgIedwIAtQIc6wIYPQMaXAMA/wMRAQQAAAAAKgIedwIArwIc6wIYPQMaXAMA/wMRAQQAAAAAKgIedwIAqQIc6wIYPQMaXQMA/wMRAQQAAAAAKgIedwIApAIc6wIYPQMaXQMA/wMRAQQAAAAAKgIedwIAngIc6wIYPQMaXQMA/wMRAQQAAAAAKgIedwIAmgIc6wIYPQMaXgMA/wMRAQQAAAAAKgIedwIAmQIYmgIc6wIYPQMaXgMA/wMRAQQAAAAAKgIedwIAjQIYjgIAlwIYmgIc6wIYPQMaXgMA/wMRAQQAAAAAKgIedwIAiwIYjgIAlQIYmgIc6wIYPQMaXwMA/wMRAQQAAAAAKgIedwIAgAIYggIAiQIYjgIAkwIYmgIc6wIYPQMaYAMA/wMRAQQAAAAAKgIedwIAfgIYggIAhwIYjgIAkQIYmgIc6wIYPQMaYQMA/wMRAQQAAAAAKgIedwIAfAIYggIAhQIYjgIAjwIYmgIc6wIYPQMaRQMYTgMaYgMA/gMRAQQAAAAAKgIedwIAegIYggIAgwIYmgIc6wIYPQMaRAMYUAMaVQMYWAMaYwMA/gMRAQQAAAAAKQIedwIAeAIYmgIc6wIYPQMaRAMYUAMaVQMYXAMaZAMA/gMRAQQAAAAAKQIedwIYmgIc6wIYPQMaQwMYUAMaVgMYXQMaZQMYZgMA/gMRAgQAAAAAKQIedwIYmgIc6wIYPQMaQwMYUAMaVgMYXgMaZgMYawMA/gMRAgQAAAAAKQIedgIYmgIc6wIYPQMaQgMYUAMaVgMYXwMaZwMdaAMYcAMA/QMRAwQAAAAAKQIedgIYmgIc6wIYPQMaPwMYUAMaVgMYXwMaZQMdaQMYcwMA/QMRAwQAAAAAKQIedgIYmgIc6wIYPQMaPwMYUQMaVwMYYAMaZQMdaQMYdwMA/QMRAwQAAAAAKQIedgIYmgIc7AIYPQMaPgMYUQMaVwMYYQMaZQMdaQMaagMYeQMA/QMRAwQAAAAAKQIedgIYmgIc7AIYPQMaPgMYUQMaVwMYYQMaZQMdagMaawMYfAMA/AMRBAQAAAAAKQIedgIYmgIc7AIYUQMaWAMYYgMaZQMdagMYfgMA+wMRBQQAAAAAKQIedgIYmgIc7AIYUQMaWAMYYwMaZAMdagMYfwMA+wMRBQQAAAAAKQIedgIYmgIc7AIYUgMaWAMYYAMdbgMYgQMA+wMRBQQAAAAAKQIedgIYmgIc7AIYUgMaWQMYXQMdcQMYggMA+wMRBQQAAAAAKQIedgIYmgIc7AIYUgMaWQMYWwMdcwMYhgMA+wMRBQQAAAAAKQIedgIYmgIc7AIYUgMaWQMYWgMddAMYhwMA+wMRBQQAAAAAKQIedgIYmgIc7AIYUgMaWQMddQMYiAMA/AMRBAQAAAAAKQIedgIYmgIc7AIYUgMaWQMddgMYiAMA/QMRAwQAAAAAKAIedgIYmgIc7AIYUwMaWAMddgMYiQMA/QMRAwQAAAAAKAIedgIYmgIc7AIYUwMaWAMddgMYiQMA/QMRAwQAAAAAKAIedgIYmgIc7AIYUwMaWAMddgMYiQMA/QMRAwQAAAAAKAIedQIYmgIc7AIYUwMaWAMddgMYiQMA/QMRAwQAAAAAKAIedQIYmgIc7AIYUwMaVwMddwMYigMA/QMRAwQAAAAAKAIedQIYmgIc7AIYVAMaVgMdeAMYigMA/QMRAwQAAAAAKAIedQIYmgIc7AIYVAMaVQMdeQMYigMA/QMRAwQAAAAAKAIedQIYmgIc7AIYVAMdegMYigMA/QMRAwQAAAAAKAIedQIYmgIc7AIYVAMdegMYigMAjQMYjwMA/QMRAwQAAAAAKAIedQIYmgIc7AIYVAMdewMYigMAjAMYkAMA/QMRAwQAAAAAKAIedQIYmgIc7AIYVAMdewMYigMAiwMYkQMA/QMRAwQAAAAAKAIedQIYmgIc7QIYVAMdegMYkQMA/QMRAwQAAAAAKAIedQIYmgIc7QIYUwMdfAMYkQMA/QMRAwQAAAAAJwIYKAIedQIYmgIc7QIYUgMdfQMYkgMA/QMRAwQAAAAAJgIYKAIedQIYmgIc7QIYUQMdfQMYkgMA/QMRAwQAAAAAJgIYKAIedQIYmgIc7QIYUAMdfgMYkgMA/QMRAwQAAAAAJgIYJwIedQIYmgIc7QIYUAMdfgMYkgMA/QMRAwQAAAAAJAIYJwIedQIYmgIc7QIYUAMdfwMYkgMA/QMRAwQAAAAAIQIYJwIedQIYmgIc7QIYUAMdfwMYkQMA/QMRAwQAAAAAHwIYJwIedAIYmgIc7QIYUAMdfwMYkQMA/QMRAwQAAAAAHQIYJwIedAIYmgIc7QIYUQMdfgMYkgMA/QMRAwQAAAAAGwIYJwIedAIYmgIc7QIYUQMdgAMYkwMA/QMRAwQAAAAAGQIYJwIedAIYmgIc7QIYUgMdggMYlAMA/QMRAwQAAAAAFwIYJwIedAIYmgIc7QIYUgMdhAMYlQMA/QMRAwQAAAAAFQIYJwIedAIYmgIc7QIYUgMdhQMYlwMA/QMRAwQAAAAAEwIYJwIedAIYmgIc7QIYSAMdSQMYUwMdhgMYmAMA/QMRAwQAAAAAEQIYJwIedAIYmgIc7QIYRwMdSQMYUwMdiAMYmQMA/QMRAwQAAAAADgIYJwIedAIYmgIc7QIYRgMdSQMYVAMdiQMYmgMA/QMRAwQAAAAADAIYJwIedAIYmgIc7QIYRQMdSQMYVAMdiQMYmwMA+gMRBgQAAAAACgIYJwIedAIYmgIc7QIYQwMdSQMYVAMdigMYnAMA9wMRCQQAAAAACAIYJwIedAIYmgIc7QIYQgMdSQMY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AAAAswAF5AAA8AAECAEHJAEENQEIfAEXmwEABgICCwIOLAICMwINNgIJcwICwAIJ1AIKLAMOOwMAhQMDwgMW5AMDmwQAAAAAswAF5AAA8AAECQEHJAEENQEIfAEXmgEABQICCwIOKwICNAINNwIJcwICwAIJ1QIKLAMOOwMAhgMDwgMW5AMDmQQAAAAAswAF5AAA8AAECgEHJAEELgEILwEENQEIfAEXmgEABAICCwIOIwICJAIOKAICNAINNwIJcwICwAIJ1QIKKwMOOwMAhwMDwgMW5QMDmAQAAAAAswAF5AAA7wAECwEHJAEELQEIMQEENQEIfAEXiQEAigEXmQEAAwICCwIOIgICJQIOJwICNAINNwIJcwICwAIJ1QIKKwMOOwMAiAMPiQMDwgMW5QMDlwQAAAAAswAF5AAA7QAEDAEHJAEELAEIfAEXfwEAgQEXhwEAigEXmAEAAgICCwIOIgICJQIOJwICNQINNwIJcwICwAIJ1QIKKgMOOwMAhgMPigMDwgMW5gMDlQQAAAAAswAF5AAA7AAEDQEHJAEEKwEIfAEXfQEAgwEXhAEAigEXmAEAAgICCwIOEwIQFAIOIgICJQIOJwICNQINOAIJcwICwAIJ1QIKKgMOOgMAhAMPiwMDwgMW5gMDkwQAAAAAswAF5AAA6wAEDgEHHgEEIQEHIgEEKwEIfAEAigEXlwEAAQICCwIODwIQFQIOIgICJQIOJwICNQINOAIJcwICwAIJ1QIKKgMOOgMAgQMPjAMDwgMW5wMDkgQAAAAAswAF5AAA6QAEDwEHGgEEKgEIfAEAigEXlgEAAAICCwIODgIQFgIOIQICJQIOJwICNgINOAIJPgICPwIJcwICwAIJ1QIKKAMOOQMKOgMAfwMPjgMDwgMW5wMDkAQAAAAAswAF5AAA6AAEEAEHFgEEKQEIfAEAigEXlgEA/wECCwIODgIQFwIOIQICJQIOJwICNgINOQICQAIJcwICwAIJ1QIKKQMOOQMKOgMAfQMPjwMDwgMW5wMDjgQAAAAAswAF5AAA5gAEEQEHFgEEKAEIfAEAigEXlQEA/gECCwIODQIQFwIOIAICJQIOJwICNgINOgICQAIJRAINRwIJcwICwAIJ1QIKKQMOOAMKOgMAewMPkAMDwgMW5wMDjAQAAAAAswAF5AAA5QAEJwEIfAEAigEXlAEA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",points:[{id:"hk",zone:"hk",name:"Hong Kong",location:"Architecture",color:11195622,destination:"hk",terrain:!0,position:[583,869]},{id:"pit",zone:"pit",name:"Pittsburgh",location:"Carnegie Mellon",color:16706221,destination:"pit",terrain:!0,position:[1350,692]},{id:"to",zone:"to",name:"Toronto",location:"Product design",color:16699067,destination:"to",terrain:!0,position:[2081,546]},{id:"ridge",zone:"hk",name:"The hillside",location:"Hong Kong",color:11195622,destination:"pixel",position:[586,785]},{id:"boc",zone:"hk",name:"Bank of China Tower",location:"Central, Hong Kong",color:11195622,destination:"hk",position:[406,583]},{id:"ferry",zone:"hk",name:"Star Ferry",location:"Victoria Harbour",color:10866617,destination:"ferry",position:[388,1075]},{id:"water",zone:"hk",name:"New Asia Water Tower",location:"CUHK, Hong Kong",color:10866617,destination:"hk",position:[554,661]},{id:"studio",zone:"hk",name:"Architecture studio",location:"CUHK, Hong Kong",color:11195622,destination:"hk",position:[688,923]},{id:"mall",zone:"pit",name:"Hamerschlag Hall",location:"Carnegie Mellon",color:16706221,destination:"pit",position:[1278,515]},{id:"gates",zone:"pit",name:"Gates & Hillman Centers",location:"Carnegie Mellon",color:15189728,destination:"pit",position:[1540,680]},{id:"pausch",zone:"pit",name:"Randy Pausch Bridge",location:"Carnegie Mellon",color:16629969,destination:"pit",position:[1410,783]},{id:"fence",zone:"pit",name:"The Fence",location:"Carnegie Mellon",color:16419196,destination:"fence",position:[1339,928]},{id:"skywalk",zone:"pit",name:"Walking to the Sky",location:"Carnegie Mellon",color:11195622,destination:"skywalk",position:[1101,757]},{id:"grove",zone:"pit",name:"Campus walks",location:"Pittsburgh",color:11521689,destination:"pit",position:[1123,802]},{id:"route",zone:"route",name:"Three cities, one route",location:"The places I\u2019ve lived",color:11195622,destination:"about",position:[1741,886]},{id:"bridge",zone:"pit",name:"The yellow bridges",location:"Pittsburgh",color:16706221,destination:"pit",position:[967,924]},{id:"cn",zone:"to",name:"CN Tower",location:"Toronto",color:16629969,destination:"to",position:[2047,374]},{id:"maples",zone:"to",name:"Maple grove",location:"Toronto",color:16699067,destination:"build",position:[2215,614]},{id:"city",zone:"to",name:"Toronto",location:"Ontario, Canada",color:11195622,destination:"to",position:[1930,504]},{id:"ding",zone:"hk",name:"Ding ding",location:"Hong Kong",color:7518883,destination:"pixel",position:[556,1099]},{id:"ttc",zone:"to",name:"TTC streetcar",location:"Toronto",color:16419196,destination:"work",position:[2108,791]},{id:"jewelry",zone:"jewelry",name:"Jewelry studio",location:"Making by hand",color:16629969,destination:"jewelry",position:[2232,1062]},{id:"reading",zone:"reading",name:"Reading & writing",location:"Books and papers",color:15189728,destination:"reading",position:[822,534]},{id:"photography",zone:"photography",name:"Travel & photography",location:"Five places, one camera",color:10866617,destination:"photography",position:[1580,282]},{id:"paris",zone:"photography",name:"Eiffel Tower",location:"Paris",color:15639673,destination:"photography",position:[1473,128]},{id:"tokyo",zone:"photography",name:"Tokyo Tower",location:"Tokyo",color:16744550,destination:"photography",position:[1687,128]},{id:"nyc",zone:"photography",name:"Statue of Liberty",location:"New York",color:8898487,destination:"photography",position:[1581,187]},{id:"rome",zone:"photography",name:"Colosseum",location:"Rome",color:16556407,destination:"photography",position:[1424,365]},{id:"beijing",zone:"photography",name:"Temple of Heaven",location:"Beijing",color:4816832,destination:"photography",position:[1742,335]},{id:"balloon",zone:"photography",name:"Up in the air",location:"Travel & photography",color:16419196,destination:"photography",position:[1181,173]},{id:"podcast",zone:"podcast",name:"HCI Insiders",location:"Podcast studio",color:16095608,destination:"podcast",position:[1656,1077]}],trips:[{sprite:{x:1058,y:500,w:68,h:35,src:"palette-assets/2/trip-0.webp?v=0e760604d5eb"},points:[[928,651],[933,647],[937,643],[942,638],[946,634],[951,630],[955,626],[960,621],[964,617],[969,613],[973,609],[978,605],[982,601],[987,597],[991,593],[996,589],[1001,585],[1005,581],[1010,577],[1014,573],[1019,570],[1023,566],[1028,562],[1033,559],[1037,555],[1042,552],[1047,548],[1051,545],[1056,542],[1060,539],[1065,536],[1070,533],[1074,530],[1079,527],[1084,524],[1089,522],[1093,519],[1098,516],[1103,514],[1107,512],[1112,509],[1117,507],[1122,505],[1126,503],[1131,501],[1136,499],[1141,497],[1146,496],[1151,494],[1155,492],[1160,491],[1165,489],[1170,488],[1175,487],[1180,485],[1185,484],[1189,483],[1194,482],[1199,481],[1204,480],[1209,480],[1214,479],[1219,478],[1224,477],[1229,477],[1234,476],[1239,476],[1244,475],[1249,475],[1254,474],[1259,474],[1264,473],[1269,473],[1273,473],[1278,473],[1283,472],[1288,472],[1293,472],[1298,472],[1303,471],[1308,471]],x:1097,y:517,from:.173,to:.827,rest:.461,period:7.6,zone:"photography",landing:"reading"},{sprite:{x:1701,y:601,w:13,h:13,src:"palette-assets/2/trip-1.webp?v=8fdd29bd4c54"},points:[[1782,723],[1779,720],[1777,717],[1775,714],[1773,711],[1770,708],[1768,705],[1766,702],[1764,699],[1761,696],[1759,693],[1757,690],[1755,687],[1753,684],[1751,681],[1749,678],[1747,675],[1744,672],[1743,670],[1741,667],[1739,664],[1737,661],[1735,658],[1733,655],[1731,653],[1730,650],[1728,647],[1726,644],[1725,642],[1723,639],[1721,636],[1720,634],[1718,631],[1717,628],[1716,626],[1714,623],[1713,621],[1712,618],[1711,616],[1710,613],[1709,611],[1708,608],[1707,606],[1706,603],[1705,601],[1704,599],[1703,596],[1703,594],[1702,592],[1701,589],[1701,587],[1700,585],[1700,583],[1699,580],[1699,578],[1698,576],[1698,574],[1698,572],[1697,569],[1697,567],[1697,565],[1697,563],[1697,561],[1697,559],[1697,557],[1697,555],[1697,553],[1697,551],[1697,549],[1697,547],[1697,545],[1697,543],[1697,541],[1697,539],[1697,537],[1697,535],[1698,533],[1698,531],[1698,529],[1698,527],[1698,525]],x:1707,y:608,from:.143,to:.89,rest:.515,period:5.5,zone:"photography",landing:"to"},{sprite:{x:1903,y:1022,w:104,h:88,src:"palette-assets/2/trip-2.webp?v=bb4abd6c8189"},points:[[1973,940],[1972,944],[1970,948],[1969,952],[1968,956],[1966,961],[1965,965],[1963,969],[1962,973],[1961,977],[1959,981],[1958,985],[1957,989],[1956,994],[1955,998],[1954,1002],[1953,1006],[1952,1010],[1952,1014],[1951,1018],[1950,1022],[1950,1026],[1950,1030],[1949,1034],[1949,1038],[1949,1042],[1949,1046],[1949,1050],[1950,1054],[1950,1058],[1951,1061],[1951,1065],[1952,1069],[1953,1073],[1954,1077],[1955,1081],[1956,1084],[1958,1088],[1959,1092],[1961,1096],[1963,1099],[1965,1103],[1967,1107],[1969,1110],[1972,1114],[1974,1117],[1977,1121],[1979,1125],[1982,1128],[1985,1132],[1988,1135],[1991,1139],[1995,1142],[1998,1146],[2002,1149],[2006,1153],[2009,1156],[2013,1159],[2017,1163],[2021,1166],[2026,1170],[2030,1173],[2034,1176],[2039,1180],[2043,1183],[2048,1186],[2053,1190],[2057,1193],[2062,1196],[2067,1199],[2072,1203],[2077,1206],[2082,1209],[2087,1212],[2092,1216],[2098,1219],[2103,1222],[2108,1225],[2113,1229],[2118,1232],[2124,1235]],x:1961,y:1096,from:.326,to:.813,rest:.489,period:7.4,zone:"jewelry",landing:"to"},{sprite:{x:731,y:803,w:78,h:50,src:"palette-assets/2/trip-3.webp?v=aa74d3a74fc9"},points:[[653,894],[657,892],[661,890],[666,888],[670,886],[674,884],[679,882],[683,880],[687,879],[691,877],[696,875],[700,873],[704,871],[708,869],[712,868],[716,866],[720,864],[724,862],[728,861],[732,859],[736,857],[739,855],[743,854],[747,852],[750,850],[754,848],[757,847],[761,845],[764,843],[767,841],[770,840],[773,838],[776,836],[779,834],[782,832],[785,830],[788,828],[790,826],[793,824],[795,822],[798,820],[800,818],[802,816],[804,814],[806,812],[808,809],[810,807],[812,805],[814,802],[816,800],[817,798],[819,795],[820,793],[822,790],[823,787],[824,785],[825,782],[827,779],[828,776],[829,774],[830,771],[831,768],[831,765],[832,762],[833,759],[834,756],[834,752],[835,749],[836,746],[836,743],[837,739],[837,736],[838,732],[838,729],[838,726],[839,722],[839,718],[840,715],[840,711],[840,708],[841,704]],x:784,y:831,from:.193,to:.637,rest:.435,period:5.2,zone:"reading",landing:"hk"}],detail:{portrait:"palette-assets/2/detail-portrait.webp?v=2307e0f34cfb",hk:"palette-assets/2/detail-hk.webp?v=d92de7c3008f",pit:"palette-assets/2/detail-pit.webp?v=8a0b6623980f",to:"palette-assets/2/detail-to.webp?v=c004020b7cbb",ferry:"palette-assets/2/detail-ferry.webp?v=bfccbe0fe9a9",fence:"palette-assets/2/detail-fence.webp?v=31c77c4bd794",skywalk:"palette-assets/2/detail-skywalk.webp?v=f1d98d768f13",reading:"palette-assets/2/detail-reading.webp?v=73716e8975a6",podcast:"palette-assets/2/detail-podcast.webp?v=35984bc3fb8a",jewelry:"palette-assets/2/detail-jewelry.webp?v=44fa0b515bac",photography:"palette-assets/2/detail-photography.webp?v=ad80827ed42f",paris:"palette-assets/2/detail-paris.webp?v=e8e7170a9a3f",nyc:"palette-assets/2/detail-nyc.webp?v=d94ec99d9fc0",rome:"palette-assets/2/detail-rome.webp?v=2249a60a98ef",tokyo:"palette-assets/2/detail-tokyo.webp?v=af954799c03d",beijing:"palette-assets/2/detail-beijing.webp?v=72019126993c",balloon:"palette-assets/2/detail-balloon.webp?v=fa0a856fad52"},plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/2/hk.webp?v=8aaeb7731c93"},pit:{x:753,y:501,w:1074,h:726,src:"palette-assets/2/pit.webp?v=f240ff153644"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/2/to.webp?v=168e85a4cee5"},route:{x:477,y:753,w:1926,h:474,src:"palette-assets/2/route.webp?v=e4f64e7ff0a8"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/2/jewelry.webp?v=1730d78b1d3f"},reading:{x:681,y:465,w:630,h:426,src:"palette-assets/2/reading.webp?v=afcb77a5a8c9"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/2/photography.webp?v=6d064d6d9e53"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/2/podcast.webp?v=27939fb2cd7e"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/2/all.webp?v=a21ca775eda4"}},motion:{cols:12,rows:8,sheets:[{zone:"hk",x:270,y:1028,w:241,h:161,clipped:!1,src:"palette-assets/2/motion-0.webp?v=67b542f62e59"},{zone:"pit",x:1313,y:529,w:257,h:94,clipped:!1,src:"palette-assets/2/motion-1.webp?v=fa82b535b6eb"},{zone:"pit",x:1215,y:828,w:81,h:136,clipped:!1,src:"palette-assets/2/motion-2.webp?v=0e1a2d121dcd"},{zone:"to",x:2122,y:638,w:206,h:163,clipped:!1,src:"palette-assets/2/motion-3.webp?v=ed8d4d92257f"},{zone:"reading",x:848,y:537,w:53,h:78,clipped:!1,src:"palette-assets/2/motion-4.webp?v=dc5a91efeffa"},{zone:"jewelry",x:2201,y:1140,w:68,h:38,clipped:!1,src:"palette-assets/2/motion-5.webp?v=396482423487"},{zone:"podcast",x:1620,y:1032,w:77,h:23,clipped:!1,src:"palette-assets/2/motion-6.webp?v=928c9d471063"},{zone:"photography",x:1116,y:159,w:146,h:215,clipped:!1,src:"palette-assets/2/motion-7.webp?v=c33d0924f208"},{zone:"photography",x:1596,y:378,w:44,h:69,clipped:!1,src:"palette-assets/2/motion-8.webp?v=7adde0491368"},{zone:"hk",x:490,y:1002,w:291,h:203,clipped:!1,vehicle:"ding",cols:8,boxes:[[[505,1053,608,1196]],[[507,1052,609,1195]],[[509,1051,611,1195]],[[511,1051,613,1194]],[[513,1050,615,1193]],[[514,1050,617,1193]],[[516,1049,619,1192]],[[518,1048,621,1191]],[[520,1048,623,1191]],[[522,1047,625,1190]],[[524,1046,627,1189]],[[526,1046,629,1189]],[[528,1045,631,1188]],[[530,1045,633,1187]],[[532,1044,635,1187]],[[534,1044,637,1186]],[[536,1043,639,1185]],[[538,1043,641,1184]],[[540,1042,643,1184]],[[542,1042,646,1183]],[[544,1041,648,1182]],[[546,1041,650,1182]],[[548,1040,652,1181]],[[550,1040,654,1180]],[[552,1039,656,1180]],[[554,1039,658,1179]],[[556,1038,660,1179]],[[558,1038,662,1178]],[[560,1037,664,1178]],[[562,1036,666,1177]],[[564,1036,668,1177]],[[566,1035,670,1176]],[[568,1035,672,1176]],[[570,1034,674,1175]],[[572,1033,676,1174]],[[575,1033,678,1174]],[[577,1032,680,1173]],[[579,1032,682,1173]],[[581,1031,684,1172]],[[583,1031,686,1172]],[[585,1030,688,1171]],[[587,1029,690,1171]],[[589,1029,692,1170]],[[591,1028,694,1169]],[[593,1028,696,1169]],[[595,1027,699,1168]],[[597,1026,701,1168]],[[599,1026,703,1167]],[[601,1025,705,1167]],[[603,1025,707,1166]],[[605,1024,709,1165]],[[607,1023,711,1165]],[[609,1023,713,1164]],[[611,1022,715,1164]],[[613,1022,717,1163]],[[615,1021,719,1163]],[[617,1020,721,1162]],[[619,1020,723,1161]],[[621,1019,725,1161]],[[623,1019,727,1160]],[[625,1018,729,1160]],[[627,1017,731,1159]],[[629,1017,733,1158]],[[631,1016,735,1158]]],src:"palette-assets/2/motion-9.webp?v=087a3b0af4a2"},{zone:"to",x:1790,y:756,w:504,h:140,clipped:!1,vehicle:"ttc",cols:8,boxes:[[[1942,803,2012,852],[2014,801,2076,852],[2076,782,2139,848],[2139,793,2202,846],[2200,783,2274,841]],[[1939,803,2010,852],[2011,801,2073,852],[2074,782,2136,848],[2136,793,2200,846],[2197,783,2272,842]],[[1937,803,2007,852],[2009,801,2071,852],[2071,782,2134,848],[2134,793,2197,846],[2195,784,2269,842]],[[1934,803,2004,853],[2006,801,2068,852],[2068,782,2131,849],[2131,794,2194,846],[2192,785,2266,842]],[[1931,803,2002,853],[2003,801,2065,852],[2066,782,2129,849],[2129,794,2192,846],[2190,785,2264,842]],[[1929,803,1999,853],[2001,802,2062,852],[2063,782,2126,849],[2126,794,2189,846],[2187,786,2261,842]],[[1926,803,1997,853],[1998,802,2060,852],[2061,782,2123,849],[2123,794,2186,846],[2185,786,2259,843]],[[1923,803,1994,853],[1996,802,2057,852],[2058,782,2121,849],[2121,794,2184,846],[2182,787,2256,843]],[[1920,803,1992,854],[1993,802,2054,852],[2055,783,2118,849],[2118,795,2181,846],[2180,787,2253,843]],[[1918,803,1989,854],[1991,802,2052,852],[2052,783,2115,850],[2116,795,2178,847],[2177,788,2251,843]],[[1915,803,1986,854],[1988,802,2049,852],[2050,783,2113,850],[2113,795,2176,847],[2175,788,2248,843]],[[1912,803,1984,854],[1985,802,2046,852],[2047,783,2110,850],[2110,795,2173,847],[2172,788,2246,844]],[[1910,803,1981,855],[1983,802,2044,852],[2044,783,2108,850],[2108,795,2170,847],[2170,789,2243,844]],[[1907,803,1979,855],[1980,802,2041,852],[2042,783,2105,851],[2105,795,2168,847],[2167,789,2240,844]],[[1904,803,1976,855],[1977,802,2038,852],[2039,783,2102,851],[2102,795,2165,847],[2164,790,2238,844]],[[1901,803,1974,856],[1975,802,2036,852],[2036,783,2100,851],[2100,796,2162,847],[2162,790,2235,844]],[[1899,803,1971,856],[1972,802,2033,852],[2034,783,2097,851],[2097,796,2160,847],[2159,790,2232,844]],[[1896,803,1969,857],[1969,802,2030,852],[2031,784,2095,852],[2095,796,2157,847],[2157,791,2230,844]],[[1893,803,1966,857],[1967,802,2028,852],[2029,784,2092,852],[2092,796,2155,848],[2154,791,2227,845]],[[1891,803,1964,857],[1964,802,2025,852],[2026,784,2089,852],[2089,796,2152,848],[2152,791,2224,845]],[[1888,803,1961,858],[1961,802,2022,852],[2024,785,2087,852],[2087,796,2149,848],[2149,792,2222,845]],[[1885,803,1959,858],[1959,802,2020,852],[2021,785,2084,852],[2084,796,2147,848],[2146,792,2219,845]],[[1883,803,1956,859],[1956,802,2017,852],[2018,785,2081,852],[2081,796,2144,848],[2144,792,2216,845]],[[1880,803,1954,860],[1953,802,2014,852],[2016,785,2078,852],[2079,797,2141,848],[2141,792,2214,845]],[[1877,803,1951,860],[1951,802,2012,852],[2013,786,2076,852],[2076,797,2139,848],[2139,793,2211,845]],[[1875,804,1949,861],[1948,802,2009,852],[2011,786,2073,852],[2073,797,2136,849],[2136,793,2208,845]],[[1872,804,1946,861],[1945,802,2007,852],[2008,786,2070,852],[2071,797,2133,849],[2133,793,2206,846]],[[1869,804,1944,862],[1943,802,2004,853],[2006,786,2067,852],[2068,797,2131,849],[2131,793,2203,846]],[[1867,804,1941,863],[1940,802,2001,853],[2003,786,2065,852],[2065,797,2128,849],[2128,794,2200,846]],[[1864,804,1939,863],[1937,802,1999,853],[2e3,786,2062,852],[2063,797,2126,849],[2126,794,2198,846]],[[1862,805,1936,864],[1934,802,1996,853],[1998,787,2059,852],[2060,797,2123,849],[2123,794,2195,846]],[[1859,805,1934,865],[1932,802,1994,853],[1995,787,2057,852],[2057,797,2120,850],[2120,794,2192,846]],[[1857,805,1932,866],[1929,802,1991,853],[1993,787,2054,852],[2055,798,2118,850],[2118,794,2190,846]],[[1854,806,1929,867],[1926,802,1989,854],[1990,787,2051,852],[2052,798,2115,850],[2115,795,2187,846]],[[1852,806,1927,867],[1923,802,1986,854],[1987,787,2048,852],[2049,798,2113,850],[2113,795,2184,846]],[[1850,806,1924,868],[1921,802,1984,854],[1985,787,2046,852],[2047,798,2110,850],[2110,795,2182,847]],[[1847,807,1922,869],[1918,802,1981,854],[1982,787,2043,852],[2044,798,2107,851],[2107,795,2179,847]],[[1845,807,1919,870],[1915,802,1978,855],[1980,787,2040,852],[2041,798,2105,851],[2105,795,2176,847]],[[1843,807,1917,871],[1913,802,1976,855],[1977,787,2038,852],[2039,798,2102,851],[2102,795,2174,847]],[[1840,808,1915,872],[1910,802,1973,855],[1974,787,2035,852],[2036,798,2099,851],[2099,795,2171,847]],[[1838,808,1912,872],[1907,802,1971,856],[1972,787,2032,852],[2033,798,2097,852],[2097,796,2168,847]],[[1836,809,1910,873],[1904,803,1968,856],[1969,787,2030,852],[2031,799,2094,852],[2094,796,2166,847]],[[1834,810,1908,874],[1902,803,1966,857],[1966,787,2027,852],[2028,799,2092,852],[2092,796,2163,847]],[[1832,810,1905,875],[1899,803,1963,857],[1964,787,2025,852],[2026,799,2089,852],[2089,796,2160,847]],[[1829,811,1903,876],[1896,803,1961,857],[1961,787,2022,852],[2023,800,2086,852],[2086,796,2158,848]],[[1827,811,1901,877],[1893,803,1958,858],[1958,787,2019,852],[2021,800,2083,852],[2084,796,2155,848]],[[1825,812,1898,878],[1891,803,1956,858],[1956,787,2017,852],[2018,800,2081,852],[2081,796,2152,848]],[[1823,813,1896,879],[1888,803,1953,859],[1953,787,2014,852],[2015,800,2078,852],[2078,796,2150,848]],[[1821,813,1894,880],[1885,803,1951,859],[1950,787,2011,852],[2013,801,2075,852],[2076,797,2147,848]],[[1819,814,1892,881],[1883,803,1948,860],[1948,787,2009,852],[2010,801,2072,852],[2073,797,2145,848]],[[1817,815,1889,881],[1880,804,1946,861],[1945,787,2006,852],[2008,801,2070,852],[2070,797,2142,848]],[[1815,816,1887,882],[1877,804,1944,861],[1942,787,2004,852],[2005,801,2067,852],[2068,797,2139,849]],[[1813,816,1885,883],[1875,804,1941,862],[1939,787,2001,853],[2003,801,2064,852],[2065,797,2137,849]],[[1811,817,1883,884],[1872,804,1939,862],[1937,787,1998,853],[2e3,802,2062,852],[2062,797,2134,849]],[[1809,818,1881,885],[1870,804,1936,863],[1934,787,1996,853],[1997,802,2059,852],[2060,797,2131,849]],[[1807,819,1879,886],[1867,805,1934,864],[1931,787,1993,853],[1995,802,2056,852],[2057,797,2129,849]],[[1805,819,1876,887],[1865,805,1931,864],[1929,787,1991,853],[1992,802,2053,852],[2054,797,2126,850]],[[1803,820,1874,888],[1862,805,1929,865],[1926,787,1988,853],[1990,802,2051,852],[2052,797,2124,850]],[[1801,821,1872,889],[1860,806,1926,866],[1923,787,1986,854],[1987,802,2048,852],[2049,798,2121,850]],[[1799,822,1870,890],[1857,806,1924,867],[1920,787,1983,854],[1984,802,2045,852],[2046,798,2118,850]],[[1797,823,1868,891],[1855,806,1922,867],[1918,787,1981,854],[1982,802,2043,852],[2044,798,2116,850]],[[1795,824,1866,892],[1852,807,1919,868],[1915,787,1978,855],[1979,802,2040,852],[2041,798,2113,851]],[[1793,824,1864,893],[1850,807,1917,869],[1912,787,1975,855],[1977,802,2037,852],[2038,798,2110,851]],[[1791,825,1862,894],[1848,808,1915,870],[1909,787,1973,855],[1974,802,2035,852],[2035,798,2108,851]]],src:"palette-assets/2/motion-10.webp?v=6415efafd5ea"}],crossings:[[339,1092,435,1122],[342,1093,438,1123],[344,1093,441,1124],[347,1094,443,1125],[350,1095,446,1126],[352,1095,449,1127],[355,1096,451,1127],[357,1097,454,1128],[360,1097,456,1129],[362,1098,458,1130],[364,1098,460,1130],[366,1099,463,1131],[368,1100,465,1132],[370,1100,466,1133],[372,1101,468,1133],[373,1101,470,1134],[375,1102,471,1134],[376,1102,472,1135],[377,1103,473,1135],[378,1103,474,1136],[379,1103,475,1136],[379,1104,476,1136],[380,1104,476,1137],[380,1104,476,1137],[380,1104,476,1137],[380,1104,476,1137],[380,1105,476,1137],[379,1105,476,1137],[379,1105,475,1137],[378,1104,474,1136],[377,1104,473,1136],[376,1104,472,1136],[374,1104,471,1135],[373,1103,469,1135],[371,1103,468,1134],[370,1103,466,1134],[368,1102,464,1133],[366,1101,462,1132],[364,1101,460,1131],[362,1100,458,1131],[359,1099,456,1130],[357,1099,453,1129],[355,1098,451,1128],[352,1097,448,1127],[350,1096,446,1126],[347,1095,443,1125],[344,1094,441,1124],[342,1093,438,1123],[339,1092,435,1122],[337,1091,433,1122],[334,1090,430,1121],[331,1089,428,1120],[329,1088,425,1119],[326,1087,423,1118],[324,1086,420,1117],[321,1085,418,1116],[319,1084,416,1116],[317,1083,413,1115],[315,1082,411,1114],[313,1082,409,1114],[311,1081,407,1113],[309,1080,405,1113],[307,1080,404,1112],[306,1079,402,1112],[305,1079,401,1111],[303,1078,400,1111],[302,1078,399,1111],[301,1078,398,1111],[301,1078,397,1110],[300,1078,396,1110],[300,1078,396,1110],[299,1078,396,1110],[299,1078,396,1110],[299,1078,396,1110],[299,1078,396,1111],[300,1079,396,1111],[300,1079,397,1111],[301,1079,397,1111],[302,1080,398,1112],[303,1080,399,1112],[304,1081,401,1112],[306,1081,402,1113],[307,1082,404,1113],[309,1083,405,1114],[311,1083,407,1114],[312,1084,409,1115],[315,1085,411,1115],[317,1085,413,1116],[319,1086,415,1117],[321,1087,418,1117],[324,1088,420,1118],[326,1088,422,1119],[329,1089,425,1119],[331,1090,428,1120],[334,1090,430,1121],[336,1091,433,1122]]}};var Ec={"0":{plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/0/hk.webp?v=37374c241908"},pit:{x:753,y:501,w:1074,h:726,src:"palette-assets/0/pit.webp?v=cdcdb84204f7"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/0/to.webp?v=2e069882bbfa"},route:{x:477,y:753,w:1926,h:474,src:"palette-assets/0/route.webp?v=41790b82718f"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/0/jewelry.webp?v=f215f3d8599f"},reading:{x:681,y:465,w:630,h:426,src:"palette-assets/0/reading.webp?v=369343af1d23"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/0/photography.webp?v=5d44194475a7"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/0/podcast.webp?v=e764423e8d9b"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/0/all.webp?v=57ef665e53fe"}},detail:{portrait:"palette-assets/0/detail-portrait.webp?v=e81e4b5c5b9f",hk:"palette-assets/0/detail-hk.webp?v=50f0e17905f2",pit:"palette-assets/0/detail-pit.webp?v=639f4f27e61b",to:"palette-assets/0/detail-to.webp?v=87ba89fbe4dc",ferry:"palette-assets/0/detail-ferry.webp?v=2ca2d0ffab18",fence:"palette-assets/0/detail-fence.webp?v=7a21566cd707",skywalk:"palette-assets/0/detail-skywalk.webp?v=f130241d977e",reading:"palette-assets/0/detail-reading.webp?v=5de4474abd0d",podcast:"palette-assets/0/detail-podcast.webp?v=5bbf29fc6d71",jewelry:"palette-assets/0/detail-jewelry.webp?v=f2c8731dacd3",photography:"palette-assets/0/detail-photography.webp?v=0a54fd5d1899",paris:"palette-assets/0/detail-paris.webp?v=da7ead2a2ec4",nyc:"palette-assets/0/detail-nyc.webp?v=d0f766786618",rome:"palette-assets/0/detail-rome.webp?v=650a76fe62e9",tokyo:"palette-assets/0/detail-tokyo.webp?v=77ca67cadc0d",beijing:"palette-assets/0/detail-beijing.webp?v=ba0a4dc4ea5f",balloon:"palette-assets/0/detail-balloon.webp?v=2cf65f1872c8"},sprites:[{x:1058,y:500,w:68,h:35,src:"palette-assets/0/trip-0.webp?v=2300accc280b"},{x:1701,y:601,w:13,h:13,src:"palette-assets/0/trip-1.webp?v=5e5d8b8fe88d"},{x:1903,y:1022,w:104,h:88,src:"palette-assets/0/trip-2.webp?v=c27c329fda39"},{x:731,y:803,w:78,h:50,src:"palette-assets/0/trip-3.webp?v=3ef33cecb117"}],sheets:[{x:261,y:1029,w:250,h:162,src:"palette-assets/0/motion-0.webp?v=e23c0091bb45"},{x:1312,y:529,w:258,h:94,src:"palette-assets/0/motion-1.webp?v=c14e492195ca"},{x:1212,y:833,w:89,h:132,src:"palette-assets/0/motion-2.webp?v=8985461e2433"},{x:2118,y:635,w:204,h:161,src:"palette-assets/0/motion-3.webp?v=a3887d564abd"},{x:848,y:531,w:54,h:88,src:"palette-assets/0/motion-4.webp?v=be3789c0fda0"},{x:2195,y:1117,w:74,h:62,src:"palette-assets/0/motion-5.webp?v=ca14c21261c4"},{x:1624,y:1033,w:73,h:22,src:"palette-assets/0/motion-6.webp?v=b4f67708d0e5"},{x:1116,y:159,w:146,h:215,src:"palette-assets/0/motion-7.webp?v=47cee66a96bc"},{x:1605,y:378,w:35,h:67,src:"palette-assets/0/motion-8.webp?v=09ac2c42ba96"},{x:488,y:1002,w:293,h:208,src:"palette-assets/0/motion-9.webp?v=b245b3b59362"},{x:1790,y:754,w:505,h:145,src:"palette-assets/0/motion-10.webp?v=bf14361884fc"}]},"3":{plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/3/hk.webp?v=2afb87e74deb"},pit:{x:753,y:501,w:1074,h:726,src:"palette-assets/3/pit.webp?v=7c593cfd5fce"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/3/to.webp?v=6f2c0e417286"},route:{x:477,y:753,w:1926,h:474,src:"palette-assets/3/route.webp?v=3cf694cfbede"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/3/jewelry.webp?v=d1f2d2a17b53"},reading:{x:681,y:465,w:630,h:426,src:"palette-assets/3/reading.webp?v=5e8465a0492b"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/3/photography.webp?v=00ae014795bc"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/3/podcast.webp?v=4e952717d4cf"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/3/all.webp?v=32ff1a2bfe6d"}},detail:{portrait:"palette-assets/3/detail-portrait.webp?v=c542085b40b2",hk:"palette-assets/3/detail-hk.webp?v=f856922765f7",pit:"palette-assets/3/detail-pit.webp?v=30fe879fc9b7",to:"palette-assets/3/detail-to.webp?v=ada5cd1b7ed2",ferry:"palette-assets/3/detail-ferry.webp?v=f89c4194bbcd",fence:"palette-assets/3/detail-fence.webp?v=7ffbf1a87893",skywalk:"palette-assets/3/detail-skywalk.webp?v=ec8c6c177e52",reading:"palette-assets/3/detail-reading.webp?v=af53dfc8143f",podcast:"palette-assets/3/detail-podcast.webp?v=7fbd4e798bfa",jewelry:"palette-assets/3/detail-jewelry.webp?v=2d336592fd49",photography:"palette-assets/3/detail-photography.webp?v=356aef90981c",paris:"palette-assets/3/detail-paris.webp?v=f80338a396fa",nyc:"palette-assets/3/detail-nyc.webp?v=74e277cffa2c",rome:"palette-assets/3/detail-rome.webp?v=207ecccdd040",tokyo:"palette-assets/3/detail-tokyo.webp?v=efe4f16563c9",beijing:"palette-assets/3/detail-beijing.webp?v=7654afaff6fa",balloon:"palette-assets/3/detail-balloon.webp?v=dd947511cc8d"},sprites:[{x:1058,y:500,w:68,h:35,src:"palette-assets/3/trip-0.webp?v=c7f542f2c4de"},{x:1701,y:601,w:13,h:13,src:"palette-assets/3/trip-1.webp?v=9ac68e38e21a"},{x:1903,y:1022,w:104,h:88,src:"palette-assets/3/trip-2.webp?v=477501c3cb49"},{x:731,y:803,w:78,h:50,src:"palette-assets/3/trip-3.webp?v=e062bee19025"}],sheets:[{x:262,y:1028,w:249,h:164,src:"palette-assets/3/motion-0.webp?v=e348cd14817a"},{x:1312,y:529,w:258,h:94,src:"palette-assets/3/motion-1.webp?v=8b9c3f8749d0"},{x:1213,y:835,w:88,h:129,src:"palette-assets/3/motion-2.webp?v=3b8cf20631e2"},{x:2118,y:635,w:212,h:166,src:"palette-assets/3/motion-3.webp?v=badbce291a01"},{x:848,y:533,w:53,h:87,src:"palette-assets/3/motion-4.webp?v=528870f42c36"},{x:2192,y:1119,w:83,h:60,src:"palette-assets/3/motion-5.webp?v=5e61af14e281"},{x:1620,y:1033,w:77,h:22,src:"palette-assets/3/motion-6.webp?v=41174446f40b"},{x:1116,y:159,w:146,h:215,src:"palette-assets/3/motion-7.webp?v=cc05f6e150f0"},{x:1596,y:378,w:44,h:69,src:"palette-assets/3/motion-8.webp?v=9f0672677f59"},{x:488,y:1002,w:292,h:200,src:"palette-assets/3/motion-9.webp?v=9d4f018df567"},{x:1790,y:754,w:504,h:141,src:"palette-assets/3/motion-10.webp?v=d2a54665d9e2"}]},"4":{plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/4/hk.webp?v=2c58e9ac7d7e"},pit:{x:753,y:501,w:1074,h:726,src:"palette-assets/4/pit.webp?v=6ada034e0fce"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/4/to.webp?v=b45a45944446"},route:{x:477,y:753,w:1926,h:474,src:"palette-assets/4/route.webp?v=fa8e11ccee24"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/4/jewelry.webp?v=1d2c769d7374"},reading:{x:681,y:465,w:630,h:426,src:"palette-assets/4/reading.webp?v=c5c361bd03f2"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/4/photography.webp?v=b62bbddad68e"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/4/podcast.webp?v=dfd57a730a68"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/4/all.webp?v=7bf9ca923875"}},detail:{portrait:"palette-assets/4/detail-portrait.webp?v=4de284ca19f3",hk:"palette-assets/4/detail-hk.webp?v=106d54c55b2b",pit:"palette-assets/4/detail-pit.webp?v=8741f9f1591a",to:"palette-assets/4/detail-to.webp?v=63bdeab52080",ferry:"palette-assets/4/detail-ferry.webp?v=6e5bcfce9498",fence:"palette-assets/4/detail-fence.webp?v=03c2ee72b88a",skywalk:"palette-assets/4/detail-skywalk.webp?v=5500ef38a80b",reading:"palette-assets/4/detail-reading.webp?v=9ab0170421eb",podcast:"palette-assets/4/detail-podcast.webp?v=b917b9aad591",jewelry:"palette-assets/4/detail-jewelry.webp?v=06a70cce824b",photography:"palette-assets/4/detail-photography.webp?v=f51a1ce21713",paris:"palette-assets/4/detail-paris.webp?v=5b4e0f0f5309",nyc:"palette-assets/4/detail-nyc.webp?v=c4f28223953f",rome:"palette-assets/4/detail-rome.webp?v=cbee0953d7b9",tokyo:"palette-assets/4/detail-tokyo.webp?v=64a495c49d18",beijing:"palette-assets/4/detail-beijing.webp?v=59d392d118ce",balloon:"palette-assets/4/detail-balloon.webp?v=b5fa4dbcfb1f"},sprites:[{x:1058,y:500,w:68,h:35,src:"palette-assets/4/trip-0.webp?v=0f1aeb6a73bb"},{x:1701,y:601,w:13,h:13,src:"palette-assets/4/trip-1.webp?v=54638bf1fb4a"},{x:1903,y:1022,w:104,h:88,src:"palette-assets/4/trip-2.webp?v=1fc65c228a28"},{x:731,y:803,w:78,h:50,src:"palette-assets/4/trip-3.webp?v=2e91d06898fe"}],sheets:[{x:269,y:1028,w:239,h:163,src:"palette-assets/4/motion-0.webp?v=72a56972b03e"},{x:1312,y:529,w:258,h:94,src:"palette-assets/4/motion-1.webp?v=77e138f7cac1"},{x:1213,y:835,w:87,h:129,src:"palette-assets/4/motion-2.webp?v=3ae702fd4678"},{x:2120,y:636,w:208,h:164,src:"palette-assets/4/motion-3.webp?v=15651e3ead5e"},{x:848,y:533,w:53,h:86,src:"palette-assets/4/motion-4.webp?v=464458a669cc"},{x:2202,y:1122,w:73,h:57,src:"palette-assets/4/motion-5.webp?v=c5163a81e7ca"},{x:1622,y:1033,w:75,h:22,src:"palette-assets/4/motion-6.webp?v=c2f5864bc504"},{x:1116,y:159,w:146,h:215,src:"palette-assets/4/motion-7.webp?v=87706a35cb17"},{x:1601,y:378,w:39,h:69,src:"palette-assets/4/motion-8.webp?v=1ba3b1acbbdd"},{x:488,y:1002,w:289,h:198,src:"palette-assets/4/motion-9.webp?v=4ee973df38e8"},{x:1790,y:754,w:503,h:142,src:"palette-assets/4/motion-10.webp?v=3f1f5629b1ec"}]},"11":{plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/11/hk.webp?v=1d32e9eaa894"},pit:{x:753,y:501,w:1074,h:726,src:"palette-assets/11/pit.webp?v=31194d7113df"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/11/to.webp?v=ca8cebf62b5b"},route:{x:477,y:753,w:1926,h:474,src:"palette-assets/11/route.webp?v=06f0adecc9d7"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/11/jewelry.webp?v=476bacc07032"},reading:{x:681,y:465,w:630,h:426,src:"palette-assets/11/reading.webp?v=e7f27ad7834b"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/11/photography.webp?v=080b52767262"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/11/podcast.webp?v=a8f4828ec7a4"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/11/all.webp?v=393a6eabf3a8"}},detail:{portrait:"palette-assets/11/detail-portrait.webp?v=ffd6249f06e9",hk:"palette-assets/11/detail-hk.webp?v=b508ea53f6ca",pit:"palette-assets/11/detail-pit.webp?v=d41d95982abe",to:"palette-assets/11/detail-to.webp?v=cd4c2abbb031",ferry:"palette-assets/11/detail-ferry.webp?v=fd03bf28cfab",fence:"palette-assets/11/detail-fence.webp?v=8c12d078ecd4",skywalk:"palette-assets/11/detail-skywalk.webp?v=78f0e130a499",reading:"palette-assets/11/detail-reading.webp?v=f609c33c174a",podcast:"palette-assets/11/detail-podcast.webp?v=3bc64be2c451",jewelry:"palette-assets/11/detail-jewelry.webp?v=97eeef9ff376",photography:"palette-assets/11/detail-photography.webp?v=2da2adb702ee",paris:"palette-assets/11/detail-paris.webp?v=a8db7bca16a8",nyc:"palette-assets/11/detail-nyc.webp?v=42c12d321785",rome:"palette-assets/11/detail-rome.webp?v=904fd3ae488b",tokyo:"palette-assets/11/detail-tokyo.webp?v=fcd20ddc67fe",beijing:"palette-assets/11/detail-beijing.webp?v=d4e30ac5b436",balloon:"palette-assets/11/detail-balloon.webp?v=8e5256ca6902"},sprites:[{x:1058,y:500,w:68,h:35,src:"palette-assets/11/trip-0.webp?v=8f93a64aadbf"},{x:1701,y:601,w:13,h:13,src:"palette-assets/11/trip-1.webp?v=4066caad8fcc"},{x:1903,y:1022,w:104,h:88,src:"palette-assets/11/trip-2.webp?v=f9ad959fdb83"},{x:731,y:803,w:78,h:50,src:"palette-assets/11/trip-3.webp?v=bb0318dbd2c5"}],sheets:[{x:265,y:1039,w:245,h:146,src:"palette-assets/11/motion-0.webp?v=085052d66f23"},{x:1315,y:554,w:255,h:69,src:"palette-assets/11/motion-1.webp?v=eea557b13a61"},{x:1219,y:853,w:70,h:111,src:"palette-assets/11/motion-2.webp?v=e28c6d3a1a50"},{x:2126,y:641,w:180,h:155,src:"palette-assets/11/motion-3.webp?v=9959c1709645"},{x:859,y:543,w:41,h:72,src:"palette-assets/11/motion-4.webp?v=fc5c4e02b2d5"},{x:2203,y:1141,w:65,h:39,src:"palette-assets/11/motion-5.webp?v=8c024423101f"},{x:1626,y:1032,w:68,h:23,src:"palette-assets/11/motion-6.webp?v=4d837337994f"},{x:1116,y:159,w:146,h:215,src:"palette-assets/11/motion-7.webp?v=810d20649554"},{x:1606,y:379,w:31,h:42,src:"palette-assets/11/motion-8.webp?v=6f6d080752d3"},{x:499,y:1015,w:282,h:185,src:"palette-assets/11/motion-9.webp?v=f28859959adb"},{x:1790,y:754,w:500,h:143,src:"palette-assets/11/motion-10.webp?v=9fbfafc7aabd"}]},"12":{plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/12/hk.webp?v=b0af3cd61423"},pit:{x:753,y:501,w:1074,h:726,src:"palette-assets/12/pit.webp?v=870d6538c9c2"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/12/to.webp?v=83de2db57e4f"},route:{x:477,y:753,w:1926,h:474,src:"palette-assets/12/route.webp?v=18fb7399f74b"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/12/jewelry.webp?v=d649ce06b604"},reading:{x:681,y:465,w:630,h:426,src:"palette-assets/12/reading.webp?v=7ef614647335"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/12/photography.webp?v=d8c22f2c1321"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/12/podcast.webp?v=a2a508338d90"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/12/all.webp?v=dcf27ef20714"}},detail:{portrait:"palette-assets/12/detail-portrait.webp?v=c49655f85aa3",hk:"palette-assets/12/detail-hk.webp?v=55c57bc3f89a",pit:"palette-assets/12/detail-pit.webp?v=4872e1e00509",to:"palette-assets/12/detail-to.webp?v=352d50e3182b",ferry:"palette-assets/12/detail-ferry.webp?v=710ef9352428",fence:"palette-assets/12/detail-fence.webp?v=0e775c12195b",skywalk:"palette-assets/12/detail-skywalk.webp?v=99fc645712a9",reading:"palette-assets/12/detail-reading.webp?v=e46823a4ab6f",podcast:"palette-assets/12/detail-podcast.webp?v=69e11cc23889",jewelry:"palette-assets/12/detail-jewelry.webp?v=7b8ca71d972a",photography:"palette-assets/12/detail-photography.webp?v=23ca8e63b20b",paris:"palette-assets/12/detail-paris.webp?v=939b47749fcd",nyc:"palette-assets/12/detail-nyc.webp?v=258eaa207ca4",rome:"palette-assets/12/detail-rome.webp?v=7c62b99d76d4",tokyo:"palette-assets/12/detail-tokyo.webp?v=b99e0bb4656b",beijing:"palette-assets/12/detail-beijing.webp?v=8bd1b9417930",balloon:"palette-assets/12/detail-balloon.webp?v=6e5a7d2a25f8"},sprites:[{x:1058,y:500,w:68,h:35,src:"palette-assets/12/trip-0.webp?v=cac3b2476efe"},{x:1701,y:601,w:13,h:13,src:"palette-assets/12/trip-1.webp?v=ddae26a1fb31"},{x:1903,y:1022,w:104,h:88,src:"palette-assets/12/trip-2.webp?v=3d1b64111d81"},{x:731,y:803,w:78,h:50,src:"palette-assets/12/trip-3.webp?v=5bbeb2c36624"}],sheets:[{x:263,y:1038,w:246,h:147,src:"palette-assets/12/motion-0.webp?v=9ada8ad11a4f"},{x:1313,y:554,w:257,h:69,src:"palette-assets/12/motion-1.webp?v=af9d77e1f2e6"},{x:1219,y:853,w:70,h:111,src:"palette-assets/12/motion-2.webp?v=1ea3e1b46a80"},{x:2126,y:641,w:180,h:155,src:"palette-assets/12/motion-3.webp?v=64d26ec0520f"},{x:859,y:544,w:41,h:71,src:"palette-assets/12/motion-4.webp?v=0342e85423cc"},{x:2203,y:1141,w:65,h:39,src:"palette-assets/12/motion-5.webp?v=e840cfa70129"},{x:1626,y:1033,w:71,h:22,src:"palette-assets/12/motion-6.webp?v=9fd0b239aa47"},{x:1116,y:159,w:146,h:215,src:"palette-assets/12/motion-7.webp?v=9b7fda6a83b2"},{x:1605,y:379,w:32,h:42,src:"palette-assets/12/motion-8.webp?v=263efc099ef0"},{x:499,y:1012,w:283,h:188,src:"palette-assets/12/motion-9.webp?v=7c7b7065bf6a"},{x:1790,y:754,w:502,h:143,src:"palette-assets/12/motion-10.webp?v=07d74b6accde"}]},"13":{plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/13/hk.webp?v=6c8406629140"},pit:{x:753,y:501,w:1074,h:726,src:"palette-assets/13/pit.webp?v=d04a354d7a02"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/13/to.webp?v=44e5e7ed5de8"},route:{x:477,y:753,w:1926,h:474,src:"palette-assets/13/route.webp?v=8aa6d63adec0"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/13/jewelry.webp?v=89629c160eb3"},reading:{x:681,y:465,w:630,h:426,src:"palette-assets/13/reading.webp?v=9ad417392eeb"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/13/photography.webp?v=3e7905d5d264"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/13/podcast.webp?v=0433157a501a"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/13/all.webp?v=6077225c99b4"}},detail:{portrait:"palette-assets/13/detail-portrait.webp?v=732d982b3e33",hk:"palette-assets/13/detail-hk.webp?v=700c328a9ed8",pit:"palette-assets/13/detail-pit.webp?v=1abc7ae5642f",to:"palette-assets/13/detail-to.webp?v=dae3aa4e9b72",ferry:"palette-assets/13/detail-ferry.webp?v=4a6d5b8ec94e",fence:"palette-assets/13/detail-fence.webp?v=a76268b3fd15",skywalk:"palette-assets/13/detail-skywalk.webp?v=1e7753d8de03",reading:"palette-assets/13/detail-reading.webp?v=a8eab3810946",podcast:"palette-assets/13/detail-podcast.webp?v=cc49fd41bf88",jewelry:"palette-assets/13/detail-jewelry.webp?v=2733cfcf5a24",photography:"palette-assets/13/detail-photography.webp?v=27a967c1f40d",paris:"palette-assets/13/detail-paris.webp?v=3d8db72d484a",nyc:"palette-assets/13/detail-nyc.webp?v=d4bc749baca0",rome:"palette-assets/13/detail-rome.webp?v=e190ebfb1caa",tokyo:"palette-assets/13/detail-tokyo.webp?v=73d511b861b3",beijing:"palette-assets/13/detail-beijing.webp?v=0850013514c7",balloon:"palette-assets/13/detail-balloon.webp?v=361d8c582afb"},sprites:[{x:1058,y:500,w:68,h:35,src:"palette-assets/13/trip-0.webp?v=714d719d5ac3"},{x:1701,y:601,w:13,h:13,src:"palette-assets/13/trip-1.webp?v=ad9ea16c28eb"},{x:1903,y:1022,w:104,h:88,src:"palette-assets/13/trip-2.webp?v=4c343d62752a"},{x:731,y:803,w:78,h:50,src:"palette-assets/13/trip-3.webp?v=d956e753b111"}],sheets:[{x:265,y:1038,w:244,h:147,src:"palette-assets/13/motion-0.webp?v=5aff95787214"},{x:1314,y:554,w:256,h:69,src:"palette-assets/13/motion-1.webp?v=be468c4d9cda"},{x:1219,y:853,w:70,h:111,src:"palette-assets/13/motion-2.webp?v=b604267ab66e"},{x:2126,y:641,w:181,h:155,src:"palette-assets/13/motion-3.webp?v=43e7558074a7"},{x:859,y:542,w:41,h:73,src:"palette-assets/13/motion-4.webp?v=c01526e8b73c"},{x:2203,y:1141,w:65,h:39,src:"palette-assets/13/motion-5.webp?v=a541a3af7b81"},{x:1626,y:1033,w:68,h:22,src:"palette-assets/13/motion-6.webp?v=ebb0e0adba31"},{x:1116,y:159,w:146,h:215,src:"palette-assets/13/motion-7.webp?v=7c0caa066683"},{x:1605,y:379,w:32,h:42,src:"palette-assets/13/motion-8.webp?v=94f3f3da9dd1"},{x:499,y:1018,w:283,h:182,src:"palette-assets/13/motion-9.webp?v=251b902a6ede"},{x:1790,y:754,w:502,h:143,src:"palette-assets/13/motion-10.webp?v=9d77a3f06edc"}]},"14":{plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/14/hk.webp?v=a50a868e977d"},pit:{x:753,y:501,w:1074,h:726,src:"palette-assets/14/pit.webp?v=0a9e847eb6a8"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/14/to.webp?v=4540f227e714"},route:{x:477,y:753,w:1926,h:474,src:"palette-assets/14/route.webp?v=b5c8c1258dc4"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/14/jewelry.webp?v=33c585cc2642"},reading:{x:681,y:465,w:630,h:426,src:"palette-assets/14/reading.webp?v=c47cb9dd4a15"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/14/photography.webp?v=c66c76df1d24"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/14/podcast.webp?v=ac8212220a0a"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/14/all.webp?v=ef341ba8a86d"}},detail:{portrait:"palette-assets/14/detail-portrait.webp?v=be92637029de",hk:"palette-assets/14/detail-hk.webp?v=56764a0b7133",pit:"palette-assets/14/detail-pit.webp?v=2f376b154f94",to:"palette-assets/14/detail-to.webp?v=4c68536a47ea",ferry:"palette-assets/14/detail-ferry.webp?v=0b2b6985dc8c",fence:"palette-assets/14/detail-fence.webp?v=d252d90f222f",skywalk:"palette-assets/14/detail-skywalk.webp?v=77c0b52dd730",reading:"palette-assets/14/detail-reading.webp?v=5e83551df226",podcast:"palette-assets/14/detail-podcast.webp?v=10dfd7c4abd3",jewelry:"palette-assets/14/detail-jewelry.webp?v=e13cab21532c",photography:"palette-assets/14/detail-photography.webp?v=7fcdc32aa82e",paris:"palette-assets/14/detail-paris.webp?v=e73806f06c05",nyc:"palette-assets/14/detail-nyc.webp?v=3769b2c48c29",rome:"palette-assets/14/detail-rome.webp?v=bd51b366004f",tokyo:"palette-assets/14/detail-tokyo.webp?v=2fed2a52fa88",beijing:"palette-assets/14/detail-beijing.webp?v=234d2cf85296",balloon:"palette-assets/14/detail-balloon.webp?v=3f9229eb1045"},sprites:[{x:1058,y:500,w:68,h:35,src:"palette-assets/14/trip-0.webp?v=e0b70ab75cbd"},{x:1701,y:601,w:13,h:13,src:"palette-assets/14/trip-1.webp?v=0614536335bc"},{x:1903,y:1022,w:104,h:88,src:"palette-assets/14/trip-2.webp?v=9d9f6285449b"},{x:731,y:803,w:78,h:50,src:"palette-assets/14/trip-3.webp?v=f0fffd969010"}],sheets:[{x:266,y:1041,w:243,h:143,src:"palette-assets/14/motion-0.webp?v=132358a8911f"},{x:1330,y:554,w:240,h:69,src:"palette-assets/14/motion-1.webp?v=7288fb765512"},{x:1219,y:853,w:70,h:110,src:"palette-assets/14/motion-2.webp?v=38b24ad33531"},{x:2134,y:650,w:170,h:145,src:"palette-assets/14/motion-3.webp?v=0ff51c110659"},{x:861,y:550,w:37,h:52,src:"palette-assets/14/motion-4.webp?v=14dd023258b9"},{x:2203,y:1141,w:65,h:39,src:"palette-assets/14/motion-5.webp?v=67614a61487f"},{x:1626,y:1032,w:68,h:23,src:"palette-assets/14/motion-6.webp?v=da0863b0e65c"},{x:1116,y:159,w:146,h:215,src:"palette-assets/14/motion-7.webp?v=93b1dfcf0995"},{x:1606,y:385,w:21,h:34,src:"palette-assets/14/motion-8.webp?v=89cd4347b64b"},{x:502,y:1021,w:276,h:177,src:"palette-assets/14/motion-9.webp?v=a536896bacb4"},{x:1790,y:776,w:500,h:120,src:"palette-assets/14/motion-10.webp?v=65b9b645524d"}]},"15":{plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/15/hk.webp?v=530f5288e00c"},pit:{x:753,y:501,w:1074,h:726,src:"palette-assets/15/pit.webp?v=aab69a1e69c5"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/15/to.webp?v=9cb3eca812e7"},route:{x:477,y:753,w:1926,h:474,src:"palette-assets/15/route.webp?v=1d976bef0d82"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/15/jewelry.webp?v=f3914a17e62f"},reading:{x:681,y:465,w:630,h:426,src:"palette-assets/15/reading.webp?v=ac71b08a212e"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/15/photography.webp?v=4d591e04a966"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/15/podcast.webp?v=a08ddc722fe2"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/15/all.webp?v=45b1c3b6692e"}},detail:{portrait:"palette-assets/15/detail-portrait.webp?v=a2ac08af601f",hk:"palette-assets/15/detail-hk.webp?v=740d155b6d1a",pit:"palette-assets/15/detail-pit.webp?v=33ba82e7fb58",to:"palette-assets/15/detail-to.webp?v=8580f3f6f94b",ferry:"palette-assets/15/detail-ferry.webp?v=666f2052e75b",fence:"palette-assets/15/detail-fence.webp?v=2f173254391a",skywalk:"palette-assets/15/detail-skywalk.webp?v=d4f0f9376215",reading:"palette-assets/15/detail-reading.webp?v=4c1bb2521762",podcast:"palette-assets/15/detail-podcast.webp?v=cc6438273a3d",jewelry:"palette-assets/15/detail-jewelry.webp?v=e307d7ac1ddb",photography:"palette-assets/15/detail-photography.webp?v=b9e6ba26bae6",paris:"palette-assets/15/detail-paris.webp?v=fded84b8189a",nyc:"palette-assets/15/detail-nyc.webp?v=835406b97142",rome:"palette-assets/15/detail-rome.webp?v=360e76de96e6",tokyo:"palette-assets/15/detail-tokyo.webp?v=72f5f4a16155",beijing:"palette-assets/15/detail-beijing.webp?v=2cc8c6ade494",balloon:"palette-assets/15/detail-balloon.webp?v=93614c48b835"},sprites:[{x:1058,y:500,w:68,h:35,src:"palette-assets/15/trip-0.webp?v=721cce99ecc5"},{x:1701,y:601,w:13,h:13,src:"palette-assets/15/trip-1.webp?v=f47a7058d69a"},{x:1903,y:1022,w:104,h:88,src:"palette-assets/15/trip-2.webp?v=4886ea8391df"},{x:731,y:803,w:78,h:50,src:"palette-assets/15/trip-3.webp?v=c8428dae201e"}],sheets:[{x:266,y:1041,w:242,h:143,src:"palette-assets/15/motion-0.webp?v=09bb11245a40"},{x:1330,y:554,w:240,h:69,src:"palette-assets/15/motion-1.webp?v=efb8b9a44d6c"},{x:1220,y:853,w:67,h:110,src:"palette-assets/15/motion-2.webp?v=3fea216e1186"},{x:2134,y:650,w:170,h:145,src:"palette-assets/15/motion-3.webp?v=779d516a936a"},{x:862,y:551,w:36,h:51,src:"palette-assets/15/motion-4.webp?v=bd720c7abced"},{x:2203,y:1141,w:65,h:39,src:"palette-assets/15/motion-5.webp?v=ad7ea41b5dd5"},{x:1626,y:1032,w:68,h:23,src:"palette-assets/15/motion-6.webp?v=49da544ad35d"},{x:1116,y:159,w:146,h:215,src:"palette-assets/15/motion-7.webp?v=cd6c2a66250f"},{x:1606,y:385,w:21,h:34,src:"palette-assets/15/motion-8.webp?v=a5c111833889"},{x:502,y:1021,w:276,h:177,src:"palette-assets/15/motion-9.webp?v=79a6fb4aa203"},{x:1790,y:776,w:500,h:120,src:"palette-assets/15/motion-10.webp?v=fa01ce5da3fa"}]},"16":{plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/16/hk.webp?v=b3ca1ab73c98"},pit:{x:753,y:501,w:1074,h:726,src:"palette-assets/16/pit.webp?v=210b94ff0225"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/16/to.webp?v=391637668201"},route:{x:477,y:753,w:1926,h:474,src:"palette-assets/16/route.webp?v=36c67edaedab"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/16/jewelry.webp?v=a8d8b48cc8e0"},reading:{x:681,y:465,w:630,h:426,src:"palette-assets/16/reading.webp?v=c79a34ed6e95"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/16/photography.webp?v=7d771f850dbf"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/16/podcast.webp?v=e74f75d45875"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/16/all.webp?v=283ae510de59"}},detail:{portrait:"palette-assets/16/detail-portrait.webp?v=91ebe5cb0fa6",hk:"palette-assets/16/detail-hk.webp?v=937b01fd191b",pit:"palette-assets/16/detail-pit.webp?v=94430fe459db",to:"palette-assets/16/detail-to.webp?v=a5eb42ac9956",ferry:"palette-assets/16/detail-ferry.webp?v=07504868791b",fence:"palette-assets/16/detail-fence.webp?v=85161e4b4372",skywalk:"palette-assets/16/detail-skywalk.webp?v=9b82c60adebb",reading:"palette-assets/16/detail-reading.webp?v=054a03d4d7e7",podcast:"palette-assets/16/detail-podcast.webp?v=39b587683993",jewelry:"palette-assets/16/detail-jewelry.webp?v=902fbc243a97",photography:"palette-assets/16/detail-photography.webp?v=e4a3622b0b75",paris:"palette-assets/16/detail-paris.webp?v=aae8cb898904",nyc:"palette-assets/16/detail-nyc.webp?v=ae2ba76220d0",rome:"palette-assets/16/detail-rome.webp?v=c6a931b05d50",tokyo:"palette-assets/16/detail-tokyo.webp?v=abe154fb9908",beijing:"palette-assets/16/detail-beijing.webp?v=58a830848f01",balloon:"palette-assets/16/detail-balloon.webp?v=78563bd7e4f6"},sprites:[{x:1058,y:500,w:68,h:35,src:"palette-assets/16/trip-0.webp?v=efebbcd16277"},{x:1701,y:601,w:13,h:13,src:"palette-assets/16/trip-1.webp?v=3d8e5d1fad4f"},{x:1903,y:1022,w:104,h:88,src:"palette-assets/16/trip-2.webp?v=f047492f2f0d"},{x:731,y:803,w:78,h:50,src:"palette-assets/16/trip-3.webp?v=d3b048aa528f"}],sheets:[{x:266,y:1041,w:242,h:143,src:"palette-assets/16/motion-0.webp?v=4b4b6f045b7b"},{x:1330,y:554,w:240,h:69,src:"palette-assets/16/motion-1.webp?v=6b2ca08f54df"},{x:1223,y:853,w:64,h:108,src:"palette-assets/16/motion-2.webp?v=b1598a09fa2a"},{x:2134,y:650,w:169,h:145,src:"palette-assets/16/motion-3.webp?v=b211306875c5"},{x:862,y:551,w:36,h:51,src:"palette-assets/16/motion-4.webp?v=d819267d782d"},{x:2203,y:1141,w:65,h:39,src:"palette-assets/16/motion-5.webp?v=5fd7cfeb285b"},{x:1626,y:1032,w:67,h:23,src:"palette-assets/16/motion-6.webp?v=53f6f02b9cde"},{x:1116,y:159,w:146,h:215,src:"palette-assets/16/motion-7.webp?v=054c3b883b95"},{x:1605,y:385,w:22,h:34,src:"palette-assets/16/motion-8.webp?v=e9662cdd84b6"},{x:503,y:1021,w:278,h:177,src:"palette-assets/16/motion-9.webp?v=bf9a3bee4d6d"},{x:1790,y:780,w:500,h:116,src:"palette-assets/16/motion-10.webp?v=b72fdf3e938f"}]}};var{w:ka,h:Qc,points:Di,trips:tu,plates:Au}=Qs,bc=Qs.detail,yc=n=>n.startsWith("data:")?n:(document.body.dataset.paletteRoot||"")+n;function R1(){let n=ka/2,e=Qc/2,t=new Uint8Array(n*e),A=Di.find(o=>o.id==="balloon"),i=atob(Qs.hits),s=-1;for(let o=0;o<i.length;o+=3){let l=i.charCodeAt(o)+256*i.charCodeAt(o+1);l||s++;let a=i.charCodeAt(o+3)+256*i.charCodeAt(o+4)||n;t.fill(i.charCodeAt(o+2),s*n+l,s*n+a)}function r(o,l){if(o>=0&&o<n&&l>=0&&l<e)return Di[t[l*n+o]-1]}return(o,l,a,c)=>{let f=Math.floor((o.clientX-a.left)*n/a.width),h=Math.floor((o.clientY-a.top)*e/a.height);if(l?.index>0){let{sheet:p,index:u}=l;if(p.boxes[u].some(([y,E,M,F])=>f*2>=y-2&&f*2<=M+2&&h*2>=E-2&&h*2<=F+2))return Di.find(y=>y.id===p.vehicle);if(r(f,h)?.id===p.vehicle)return Di.find(y=>y.id===p.zone)}let d=Qs.motion.crossings?.[c];if(d){let[p,u,y,E]=d,M=y-p,F=E-u,D=Math.min(1,Math.max(0,((f*2-p)*M+(h*2-u)*F)/(M*M+F*F)));if(Math.hypot(f*2-p-D*M,h*2-u-D*F)<27)return Di.find(Y=>Y.id==="ferry")}let g=r(f,h);if(g)return g;if(A&&Math.abs(f*2-A.position[0])<78&&Math.abs(h*2-A.position[1])<140){for(let p=1;p<=11;p++)if(r(f,h+p)===A)return A}let w=Math.min(22,Math.ceil((o.pointerType==="touch"?6:2)*n/a.width));for(let p=1;p<=w;p++){let u=r(f-p,h)||r(f+p,h)||r(f,h-p)||r(f,h+p);if(u)return u}}}function nu({points:n,x:e,y:t,sprite:A,from:i,to:s,rest:r}){let o=Math.asin((2*r-i-s)/(s-i));return Array.from({length:97},(l,a)=>{let f=(i+(s-i)*(.5+.5*Math.sin(o+a*Math.PI/48)))*(n.length-1),h=Math.floor(f),[d,g]=n[h],[w,p]=n[h+1],u=(d+(w-d)*(f-h)-e)*100/A.w,y=(g+(p-g)*(f-h)-t)*100/A.h;return{transform:"translate("+u+"%,"+y+"%)"}})}function iu(n,e){let t=n.parentElement,A=t.closest(".stage"),i=t.querySelector(".tip"),s=A.querySelector("#color"),r=matchMedia("(prefers-reduced-motion: reduce)"),o=document.createElement("div");o.className="portable-map",o.tabIndex=0,o.setAttribute("role","group"),o.setAttribute("aria-label","Interactive island map. Hover to color an island or use the left and right arrow keys. Press Enter to explore."),n.before(o),o.append(t.querySelector(".poster")),A.classList.add("portable"),i.hidden=!0;let l=R1(),a=[...Di].sort((de,ne)=>de.position[0]-ne.position[0]),c=new Map,f=null,h=!1,d=!1,g=2;function w(de,{x:ne,y:re,w:We,h:et}){return de.className="ink-layer",Object.assign(de.style,{left:ne/ka*100+"%",top:re/Qc*100+"%",width:We/ka*100+"%",height:et/Qc*100+"%"}),de}function p(de,ne){return w(de,ne),o.append(de),de}function u(de,ne=!0){let re=new Image;return re.alt="",re.draggable=!1,re.src=yc(de.src),ne?p(re,de):w(re,de)}for(let[de,ne]of Object.entries(Au))c.set(de,u(ne));let y=tu.map(de=>({trip:de,img:u(de.sprite),frames:nu(de)})),{cols:E,rows:M,sheets:F}=Qs.motion,D=F.map(de=>{let ne=p(document.createElement("canvas"),de);ne.width=de.w,ne.height=de.h,ne.setAttribute("aria-hidden","true"),ne.dataset.zone=de.zone;let re={sheet:de,surface:ne,context:ne.getContext("2d")};if(de.vehicle){ne.dataset.vehicle=de.vehicle;let We=et=>{let[Re,,ct]=et[Math.floor(et.length/2)];return(Re+ct)/2};re.start=We(de.boxes[0]),re.end=We(de.boxes.at(-1))}return re}),Y,W,x,Q=0,k,ee=null,ae=D.find(de=>de.sheet.zone==="hk"&&!de.sheet.vehicle),fe=(de,ne=o.getBoundingClientRect())=>l(de,k,ne,Y==="hk"?ae.index:-1);function ue(de){let ne=Math.max(0,de-W)/(1e3*La)%1;if(k){let re=Na(ee,k.start,k.end);k.progress=za(k.progress,re,Math.max(0,de-x)/1e3),x=de}for(let re of D){let{sheet:We,context:et,source:Re}=re;if(We.zone!==Y||!Re?.naturalWidth)continue;let{w:ct,h:St}=We,X=We.cols??E,ce=We.vehicle?Math.round(re.progress*(We.boxes.length-1)):Math.floor(ne*E*M);re.index!==ce&&(re.index=ce,et.clearRect(0,0,ct,St),et.drawImage(Re,ce%X*ct,Math.floor(ce/X)*St,ct,St,0,0,ct,St))}Q=requestAnimationFrame(ue)}function le(de){if(de===Y)return;cancelAnimationFrame(Q),Y=de,k=void 0;let ne=!1;for(let re of D){let We=re.sheet.zone===de;re.surface.classList.toggle("lit",We),We&&(ne=!0,re.sheet.vehicle&&(k=re,k.progress=0),re.index=-1,re.context.clearRect(0,0,re.sheet.w,re.sheet.h),re.source||(re.source=new Image,re.source.src=yc(re.sheet.src)))}ne&&(W=x=performance.now(),ue(W))}function Te(){let de=f?.zone;le(r.matches?void 0:de);for(let[ne,re]of c)re.classList.toggle("lit",ne===(h||d?"all":de));for(let ne of y){let{trip:re,img:We,frames:et}=ne,Re=re.zone===de||re.landing===de;We.classList.toggle("lit",h||d||Re),Re&&!r.matches?ne.motion??=We.animate(et,{duration:re.period*1e3,iterations:1/0}):(ne.motion?.cancel(),ne.motion=null)}}function pe(){if(!f)return;let{zone:de,id:ne}=f,re=o.getBoundingClientRect(),We=t.getBoundingClientRect(),et=i.offsetWidth/2+10,Re={photography:[.29,.21],reading:[.19,.39],balloon:[.38,.3],hk:[.39,.86],pit:[.44,.303],to:[.865,.24],podcast:[.485,.824],jewelry:[.89,.65],route:[.52,.85]};["boc","water","ridge"].includes(ne)&&(Re.hk=[.086,.395]),["fence","bridge","pausch"].includes(ne)&&(Re.pit=[.46,.86]);let[ct,St]=Re[ne==="balloon"?ne:de],X=Math.max(et,Math.min(document.documentElement.clientWidth-et,re.left+re.width*ct));i.style.left=X-We.left+"px",i.style.top=Math.max(i.offsetHeight+8,re.top-We.top+re.height*St)+"px"}function Oe(de,ne=null){ee=ne,f!==de&&(f=de,o.style.cursor=de?"pointer":"default",i.hidden=!de,de&&(i.querySelector("b").textContent=de.name,i.querySelector("span").textContent=de.location,i.style.setProperty("--tone","#"+de.color.toString(16).padStart(6,"0")),pe()),Te())}function qe(de){h=de,s.setAttribute("aria-pressed",String(h)),s.querySelector("span").textContent=h?"Color on hover":"Show all colors",Te()}let $e=()=>Oe(null),ut=de=>{$e(),de&&e(de.destination)};s.onclick=()=>qe(!h),qe(s.getAttribute("aria-pressed")==="true"),o.addEventListener("pointermove",de=>{if(de.pointerType==="touch")return;let ne=o.getBoundingClientRect();Oe(fe(de,ne),(de.clientX-ne.left)*ka/ne.width)}),o.addEventListener("pointerleave",$e),o.addEventListener("pointercancel",$e),o.addEventListener("click",de=>ut(de.pointerType==="mouse"&&k&&k.sheet.vehicle===f?.id?f:fe(de))),o.addEventListener("blur",$e),o.addEventListener("keydown",de=>{if(de.key==="Escape"){$e(),qe(!1);return}if(de.key==="Enter"||de.key===" "){de.preventDefault(),ut(f);return}if(!["ArrowLeft","ArrowRight"].includes(de.key))return;de.preventDefault();let ne=de.key==="ArrowLeft"?-1:1,re=f?a.indexOf(f):ne===1?-1:0;Oe(a[(re+ne+a.length)%a.length])});for(let de of A.querySelectorAll("[data-object]")){let ne=Di.find(re=>re.id===de.dataset.object);for(let re of["pointerenter","focus"])de.addEventListener(re,()=>Oe(ne));for(let re of["pointerleave","blur","click"])de.addEventListener(re,$e)}window.addEventListener("blur",$e),r.addEventListener("change",Te),new ResizeObserver(pe).observe(o);let wt=0;async function Mt(de){let ne=++wt;if(g===de)return!0;let re=de===2?{plates:Au,sprites:tu.map(Re=>Re.sprite),sheets:F}:Ec[de];if(!re)throw Error("Missing palette "+de);let We=Object.entries(re.plates).map(([Re,ct])=>[Re,u(ct,!1)]),et=re.sprites.map(Re=>u(Re,!1));if(await Promise.all([...We.map(([,Re])=>Re),...et].map(Re=>Re.decode())),ne!==wt)return!1;le(void 0);for(let[Re,ct]of We)c.get(Re).replaceWith(ct),c.set(Re,ct);return y.forEach((Re,ct)=>{Re.motion?.cancel(),Re.motion=null,Re.img.replaceWith(et[ct]),Re.img=et[ct],Re.frames=nu({...Re.trip,sprite:re.sprites[ct]})}),D.forEach((Re,ct)=>{Re.sheet={...F[ct],...re.sheets[ct]},Re.source=null,w(Re.surface,Re.sheet),Re.surface.width=Re.sheet.w,Re.surface.height=Re.sheet.h}),g=de,Te(),!0}return{setPaint:Mt,preview(de){d=de,Te()},detail(de){return g===2?bc[de]:yc(Ec[g].detail[de])}}}var Yt=document.querySelector("dialog"),Va={about:["Hi, I\u2019m Clara.","I\u2019m a product designer based in Toronto. I studied architecture in Hong Kong and Pittsburgh. Travel and photography are a big part of my life. I also make jewelry, listen to K-pop and build small tools.",["work","photography","podcast","archive"]],hk:["Hong Kong","I studied architecture at the Chinese University of Hong Kong and later worked at Aedas. Now I\u2019m building a pixel version of the city.",["ferry","pixel","pit"]],pit:["Pittsburgh","I moved to Pittsburgh for graduate school at Carnegie Mellon. This chapter brings together architecture, studio work and research.",["fence","skywalk","to"]],to:["Toronto","I design digital products and make small tools. Here are a few examples of what I work on.",["work","build"]],pixel:["Pixel Hong Kong","An ongoing experiment in recreating the city, one pixel at a time.",["build","hk"]],build:["Build","Experiments in code, from small personal tools to collaborative products.",["pixel"],["StoryForge","MemoBook","Design Atlas"]],archive:["Archive","A few stops along the way.",["work","passion","hk","pit","to","build","3bx","jewelry","reading","podcast","photography"]],jewelry:["Jewelry","Small objects I make by hand. A place for sketches, material experiments and finished pieces.",["photography","reading","archive"]],reading:["Reading & writing","Reading notes, research questions and papers on design, architecture and human\u2013computer interaction.",["pit","archive"]],podcast:["HCI Insiders","Three of us sit down with our headphones on. The recording light comes on, and the conversation begins.",["reading","photography","archive"]],fence:["The Fence","Students at Carnegie Mellon repaint these rails by hand. In this model, I drew CMU across both rails.",["pit","skywalk"]],skywalk:["Walking to the Sky","Jonathan Borofsky\u2019s sculpture on the Carnegie Mellon campus. Seven figures walk up the pole while three others watch from below.",["pit","reading"]],ferry:["Star Ferry","A crossing of Victoria Harbour, with Hong Kong\u2019s hillside skyline in view.",["hk","pixel"]],photography:["Travel & photography","Travel is a big part of my life. Here, I get to fit five places into a single frame.",[]],"3bx":["3BX Design System","As the startup\u2019s second designer, I co-developed the design system and designed inventory management and creator profiles for a social platform and NFT marketplace.",["passion","archive"]]},su=[["photography","The whole island","All five places"],["paris","Paris","Eiffel Tower"],["nyc","New York","Statue of Liberty"],["rome","Rome","Colosseum"],["tokyo","Tokyo","Tokyo Tower"],["beijing","Beijing","Temple of Heaven"],["balloon","Up in the air","Hot air balloon"]],KA,xr,on,Xa,Sc=Yt.querySelector("figure"),Wa=Yt.querySelector("img"),VA=document.querySelector("#paint"),Ui=Yt.querySelector(".other-styles"),Pc=document.createElement("optgroup");Pc.label="Illustrated palettes";var Rc=document.createElement("optgroup");Rc.label="Earlier studies";for(let n of[...VA.options])+n.value!=2&&Ui.add(n.cloneNode(!0)),Rc.append(n);for(let{name:n,mode:e}of zi){Pc.append(new Option(n,e));let t=document.createElement("button");t.dataset.sample=e,t.textContent=n,Ui.before(t)}VA.append(Pc,Rc);VA.value="2";var Li=Yt.querySelector("#detail-palette");for(let{name:n,mode:e}of mn)Li.add(new Option(n,e));Li.onchange=()=>Dc(+Li.value);var bs=Lc(VA,n=>Tr(n,!0));VA.onchange=()=>Tr(+VA.value,!0);Ui.onchange=()=>Dc(+Ui.value);var ru=[...Yt.querySelectorAll("[data-sample]")],Cr=document.querySelector("#character"),Oa=Yt.querySelector('[aria-label="Change character"]'),Bc=Yt.querySelector("#fence-views"),xs=!1;for(let n of Bc.querySelectorAll("button"))n.onclick=()=>{xs=n.dataset.view==="oblique",ei(Sr)};var Sr=2,ou=document.getElementById("color"),Fi=2,br=0,xc=0,Tc=!1;function Un(){if(Tc=!1,!br)return;clearTimeout(br),br=0,(KA||xr).preview(!1)}var au=document.querySelector(".map");au.addEventListener("pointermove",n=>{(n.movementX||n.movementY)&&Un()});for(let n of["pointerdown","focusin"])au.addEventListener(n,Un);for(let n of document.querySelectorAll("[data-object]"))for(let e of["pointerenter","focus"])n.addEventListener(e,Un);ou.addEventListener("click",Un);document.querySelector("#reset").addEventListener("click",Un);document.querySelector("#base").addEventListener("change",Un);async function Tr(n,e=!1){let t=++xc;Tc=e,bs.busy(!0);try{if(KA)KA.setPaint(n);else if(!await xr.setPaint(n))return;if(t!==xc)return}catch(A){if(t!==xc)return;console.warn("Palette unavailable",A),VA.value=Li.value=Fi,bs.busy(!1),bs.error();return}Fi=n,VA.value=Li.value=Fi,bs.sync(),bs.busy(!1),Yt.open&&on&&ei(n),Tc&&!Yt.open&&ou.getAttribute("aria-pressed")!=="true"&&((KA||xr).preview(!0),clearTimeout(br),br=setTimeout(Un,3e3))}function lu(n){Cr.value=n,KA?.setCharacter(+n),Yt.open&&!Sc.hidden&&ei(Sr)}Cr.onchange=()=>lu(Cr.value);for(let n of Oa.querySelectorAll("button"))n.onclick=()=>lu(n.dataset.look);function ei(n){if(!on)return;let e=on==="photography"?Xa:on==="about"?"portrait":on,t=su.find(i=>i[0]===e)?.[2]||Va[on][0];for(let i of Yt.querySelectorAll("[data-stop]"))i.setAttribute("aria-pressed",String(i.dataset.stop===e));if(!KA){Wa.src=xr.detail(e),Wa.alt=t+" \xB7 "+VA.selectedOptions[0].textContent,Sr=Fi;return}Sr=n,Oa.hidden=on==="photography"&&Xa!=="photography"||!["about","podcast","reading","jewelry","photography"].includes(on);for(let i of Oa.querySelectorAll("button"))i.setAttribute("aria-pressed",String(+i.dataset.look==+Cr.value));Bc.hidden=e!=="fence";for(let i of Bc.querySelectorAll("button"))i.setAttribute("aria-pressed",String(i.dataset.view==="oblique"===xs));let A=n===2&&!xs&&document.querySelector("#base").value==="0"&&(Oa.hidden||Cr.selectedOptions[0]?.hasAttribute("data-print"));Wa.src=A?bc[e]:KA.closeUp(e,Math.max(0,n),n===-1,xs?.43:void 0,xs).toDataURL("image/png"),Wa.alt=t+" \xB7 "+(n<0?"Black and white model":VA.querySelector('[value="'+n+'"]').textContent),Ui.value=n>=0&&n<11&&n!==2?String(n):"",Ui.classList.toggle("picked",!!Ui.value),ru.forEach(i=>i.setAttribute("aria-pressed",String(+i.dataset.sample===n)))}function Dc(n){n>=0?Tr(n):ei(n)}ru.forEach(n=>n.onclick=()=>Dc(+n.dataset.sample));var Cc={work:"Selected Work",passion:"Passion Projects"};function Ya(n){if(Un(),Cc[n]){Yt.close(),location.hash==="#"+n?document.getElementById(n).scrollIntoView():location.hash=n;return}if(!Va[n])return;let[e,t,A,i=[]]=Va[n];on=["about","hk","pit","to","jewelry","reading","podcast","photography","skywalk","ferry","fence"].includes(n)?n:null,Sc.hidden=!on,Yt.classList.toggle("travel",n==="photography"),Yt.classList.toggle("rails",n==="fence"),xs=!1,Xa="photography",Yt.scrollTop=0,document.querySelector("#title").textContent=e,Yt.querySelector(".info").innerHTML="<p>"+t+"</p>"+A.map(s=>'<button data-page="'+s+'">'+(Cc[s]??Va[s][0])+"<span>"+(Cc[s]?"\u2193":"\u2197")+"</span></button>").join("")+i.map(s=>"<div>"+s+"</div>").join(""),n==="photography"&&Yt.querySelector(".info").insertAdjacentHTML("beforeend",su.map(([s,r,o])=>'<button data-stop="'+s+'">'+r+"<span>"+o+"</span></button>").join("")),Sc.hidden||ei(+VA.value),Yt.open||Yt.showModal()}document.addEventListener("click",n=>{let e=n.target.closest("[data-stop]");if(e){Xa=e.dataset.stop,ei(Sr);return}let t=n.target.closest("[data-page]");t&&Ya(t.dataset.page)});document.querySelector("#close").onclick=()=>Yt.close();Yt.onclick=n=>{if(n.target===Yt){let e=Yt.getBoundingClientRect();(n.clientX<e.left||n.clientX>e.right||n.clientY<e.top||n.clientY>e.bottom)&&Yt.close()}};var $n=document.querySelector(".tools details");document.addEventListener("pointerdown",n=>{$n.open&&!$n.contains(n.target)&&($n.open=!1)});$n.addEventListener("keydown",n=>{n.key==="Escape"&&$n.open&&($n.open=!1,$n.querySelector("summary").focus())});var Br=document.querySelector("#world");function cu(){if(Br.closest(".portable"))return;Un(),KA=null,$n.open=!1,Yt.classList.add("portable"),xr=iu(Br,Ya);let n=Fi;Fi=2,VA.value=Li.value=Fi,bs.sync(),n!==2&&mn.some(e=>e.mode===n)&&Tr(n),Yt.open&&on&&ei(2)}Br.addEventListener("webglcontextlost",cu,{once:!0});try{Br.getContext("webgl2",{alpha:!0,antialias:!1,powerPreference:"low-power"})&&(KA=eu(Br,Ya))}catch(n){console.warn("3D map unavailable. Using the illustrated map.",n)}KA||cu();{let n=new URLSearchParams(location.search),e=document.getElementById("base"),t=n.get("base");KA&&[...e.options].some(s=>s.value===t)&&(e.value=t,e.onchange());let A=n.get("paint");[...(KA?VA:Li).options].some(s=>s.value===A)&&Tr(+A),n.get("all")==="1"&&document.getElementById("color").click();let i=n.get("scene");["pit","hk","photography","fence","to","podcast","reading","jewelry"].includes(i)&&(Ya(i),n.has("base")&&!n.has("paint")&&ei(-1))}})();
