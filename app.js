(()=>{var ri="ink trim stone wall roof light pane accent red gold wood pine leaf lawn plaza strata sea deep pink iron".split(" "),du=[["Lagoon","Tangerine roofs, lime foliage and clear mint water.","75503d fff5d7 ebddb0 ebc18c ea8766 b7f5e5 55c8bf 84e7cf e7664a f4c362 c48458 54a06a a9d96c c9de84 eeddb3 67dace 85edcf 537c6d f18a97 b56842"],["Campsite","Stream blue, leafy greens and honey yellow.","593c34 fff1d6 a6beef f9d189 89a6e1 b4eeff 6789c8 f19c77 e96956 f6c166 b97551 51985a 88d676 e6f99c d0ee8e 77ab51 99e8f5 494d81 f4a2ad 845238"],["Sardine","Marine blues with tin highlights, salmon and butter.","14203f fff9df b6cad1 ffe4ae 3089c0 84d6e5 228bb7 44b3d1 f48368 fbd366 b47a4e 498a69 75bdaf b9e8bf f5e3bd 279ecc 65c4dd 1c4972 f6b9a0 23699b"],["Sorbet","Pistachio, peach and blush with a soft russet outline.","90442f fff1d5 f8d8b8 ffe4c2 f6acb2 c5dbea 97b5d0 b1cd75 f38c83 f9d58a d99574 9cac60 c1da83 e0e7a9 fbe2b5 f5b7ac badce2 a17684 f8b8c7 b26c6a"],["Boardwalk","Custard, misty blue and a strawberry red accent.","7f3d29 fff4d6 ffe3a7 ffeeab ee9582 c2d9eb 88b0d3 8dbdd4 e77868 f4bf61 c88a67 799d6b adcc86 cde3ac ffebac cfa070 99d8ce 6d7398 f4b7b4 6a86b1"],["Hotpot","Vermilion, black ink and pale blue with touches of gold.","693e21 fff9e2 f8ddc6 ffe2c4 f45238 bddded 86b9d6 e74a32 f23727 fabe43 d96830 43592e 7c944e c7cd88 f8ddbe 97c5d9 87c3db 161811 f89675 24201a"],["Matsuri","Ivory, gold and lantern red under an indigo sky.","644128 fff7df ead9ac f9ebb9 307f9e b6dddf 428cae d73544 e44449 f0c449 bc8746 406642 76c6af b5df9b f9efcc c49b53 75bcca 16336a e88991 f3bc54"]],pu=[["roof","leaf","sea","wall"],["leaf","gold","wood","light"],["deep","pane","wall","red"],["leaf","pink","wall","light"],["wall","roof","pane","ink"],["red","deep","gold","pane"],["deep","red","gold","plaza"]],zi=du.map(([n,e,t],A)=>{let i=t.split(" ").map(r=>"#"+r);if(i.length!==ri.length)throw Error("Invalid palette "+n);let s=Object.fromEntries(ri.map((r,o)=>[r,i[o]]));return{name:n,description:e,colors:i,mode:A+11,chips:pu[A].map(r=>s[r])}}),gu={trim:"fffefa ffffff fffdf4 fff6e7 ffedc5 ffedc9 ffece1",stone:"f2f4f6 ced5db ffdfce dddddd e3bb87 ffe7c2 ded6cc 85959a b2c1c9 f3dfbf",wall:"efd7a2 ffdda9 ffdfad ffdaca ffe6bd",roof:"fba792 ed836b fecebb 6eab9d ff8b62",light:"97cbdb 87c6e2 aad4e6 b9e1fa 9dc6dd 9dcfdc b9e3ef 95c7dd 87bac9 79afc8",pane:"84a9c6 99bed1 8299a7 919da6 88a0a7 7e93ba 87bbcf 5896b3 6490bc",accent:"575e76 9ad6c1 439f90 4abeb3 72baa3 449e91 547ca9 5091af 427982 3669aa",red:"d32640 f34530 f35b56 e0694c e95854 fe706b e76862 fa897c ed716e dc5552 e45b48 e88966",gold:"ffb345 ffc235 ffce5e ffb420 fdd358 f4b834 f4af49 feeaad ffbf34 fabb58 f8c575 ffb67e ffac53 e8be7f",wood:"b3aeaa d59a70 cd8451 e0a070 c5744b 935d46 d98d63 e4944e b45640 995344",pine:"518677 3e9983 41937d 74b5a2 297466 87c9b3",leaf:"a5cfb9 8ecb96 afce99 99d7b0 86aa69 82ceb1 b5d797 9ad6bc",lawn:"b7d491 add19a c6dfae c6dfb9",sea:"7bcadb 77cbe6",deep:"243d52 354f5b 354460 486474 434955 284358 536884 7a5167 50868c 417d84 2e6574 39597c 42787c 416879 277775 387c91 253b63 9baab5",pink:"ffc3d5 e7c6e0 fdc0d1 e5d7ed ffced0",ink:"9d1c3a 29202d 1a1522 2c3042 573445 423447 503d48 633b34 2f384a 383b49 904d35 743933"},mu=Object.fromEntries(Object.entries(gu).flatMap(([n,e])=>e.split(" ").map(t=>[t,n]))),wu={mall:{"6eab9d":"accent",e8be7f:"wood","99d7b0":"pine",a5cfb9:"pine"},gates:{"575e76":"roof","988ca6":"accent","84a9c6":"light","97cbdb":"pane"},studio:{aad4e6:"accent","87c6e2":"pane"},city:{aad4e6:"pane",ffffff:"wall"},water:{"9ad6c1":"stone"},route:{b9e1fa:"light","919da6":"accent"},bridge:{f4b834:"wood"},maples:{fe8655:"roof",f5ab3e:"gold",e23f39:"red",c33443:"red",f77454:"roof"},cn:{fecebb:"accent"},beijing:{"2354a1":"deep","18396e":"ink","3f78ba":"pane",c83832:"red","872b32":"wood",318985:"sea",eeeef1:"trim",ffcb53:"gold"},paris:{c5744b:"iron",995344:"iron"},nyc:{"439f90":"leaf","82ceb1":"lawn"},photography:{"9ad6c1":"lawn"},rome:{e0a070:"wall",ffdda9:"trim",995344:"wood"},balloon:{"4abeb3":"sea",ff8b62:"roof"},podcast:{ffe6bd:"wall",536884:"deep","7e93ba":"pane"}};function Nc(n,e,t){let A=e.getHexString();if(t?.terrace!=null){let r=t.terrace;return ri.indexOf(["plaza","strata","stone","strata","light"][r])}let i=wu[n]?.[A]||mu[A];if(i)return ri.indexOf(i);let s=(e.r+e.g+e.b)/3;return ri.indexOf(s<.083?"ink":s>.68?"trim":e.g>e.r&&e.g>e.b?"leaf":e.b>e.r?"pane":e.r>e.g*1.45?"wood":"stone")}var Mu=[[2,"Screen Print","#efa0af","#ffdc87","#77c5c2","#62537a"],[4,"Matcha","#285346","#98b96a","#f5d36b","#ee9080"],[3,"Tide","#273a94","#76c3ee","#eaefef","#f88a6a"],[0,"Gouache","#3e789b","#65af94","#fac460","#e06c56"]].map(([n,e,...t])=>({mode:n,name:e,chips:t})),wn=[...Mu,...[16,15,14,13,11,12].map(n=>zi.find(e=>e.mode===n))];function kc(n){let e=document.createElement("span");e.className="inks",e.setAttribute("aria-hidden","true");for(let t of n){let A=document.createElement("i");A.style.setProperty("--pigment",t),e.append(A)}return e}function zc(n,e){let t=document.querySelector("#palette"),A=document.querySelector("#palette-menu"),i=document.querySelector("#palette-label"),s=document.querySelector(".palette-status"),r=t.parentElement,o=wn.map(({mode:g,name:w,chips:p})=>{let d=document.createElement("button");return d.type="button",d.tabIndex=-1,d.setAttribute("role","menuitemradio"),d.append(kc(p),w),d.onclick=()=>{h(!0),e(g)},A.append(d),d});function a(){let g=Number(n.value),w=wn.find(d=>d.mode===g);i.textContent=w?.name||n.selectedOptions[0].textContent,t.setAttribute("aria-label","Palette, "+i.textContent);let p=kc(w?.chips||[]);p.hidden=!w,t.querySelector(".inks").replaceWith(p),o.forEach((d,Q)=>d.setAttribute("aria-checked",String(wn[Q].mode===g)))}function l(){if(A.hidden)return;let g=t.getBoundingClientRect(),w=g.top-18,p=window.innerHeight-g.bottom-18,d=w<A.scrollHeight+2&&p>w,Q=Math.max(90,d?p:w);A.style.setProperty("--row",Math.max(34,Math.floor((Q-14)/o.length))+"px"),A.classList.toggle("below",d),A.style.setProperty("--available",Q+"px")}function c(g){let w=o[(g+o.length)%o.length];w.focus({preventScroll:!0});let p=w.offsetTop-6,d=w.offsetTop+w.offsetHeight+6;p<A.scrollTop?A.scrollTop=p:d>A.scrollTop+A.clientHeight&&(A.scrollTop=d-A.clientHeight)}function f(){document.querySelector(".tools details").open=!1,A.hidden=!1,t.setAttribute("aria-expanded","true"),l(),c(Math.max(0,wn.findIndex(g=>g.mode===Number(n.value))))}function h(g=!1){A.hidden||(A.hidden=!0,t.setAttribute("aria-expanded","false"),g&&t.focus({preventScroll:!0}))}t.onclick=()=>A.hidden?f():h(),t.onkeydown=g=>{["ArrowUp","ArrowDown"].includes(g.key)&&(g.preventDefault(),f())},A.onkeydown=g=>{let w=o.indexOf(document.activeElement);if(g.key==="Escape"){g.preventDefault(),h(!0);return}if(g.key==="Tab"){h(!0);return}let p={ArrowUp:w-1,ArrowDown:w+1,Home:0,End:o.length-1};if(Object.hasOwn(p,g.key)){g.preventDefault(),c(p[g.key]);return}if(!(!/^[a-z]$/i.test(g.key)||g.metaKey||g.altKey||g.ctrlKey))for(let d=1;d<=o.length;d++){let Q=(w+d)%o.length;if(wn[Q].name[0].toLowerCase()===g.key.toLowerCase()){c(Q);return}}},document.addEventListener("pointerdown",g=>{r.contains(g.target)||h()}),document.addEventListener("focusin",g=>{r.contains(g.target)||h()}),window.addEventListener("resize",l),window.addEventListener("scroll",l,{passive:!0}),a();let u;return{sync:a,busy(g){t.setAttribute("aria-busy",String(g)),s.textContent=""},error(){s.textContent="Couldn\u2019t load this palette. Keep the palette-assets folder next to the page and try again.",clearTimeout(u),u=setTimeout(()=>s.textContent="",6e3)}}}var qa={hk:"#7aabc9",pit:"#ebbb5f",to:"#f18e81",photography:"#62b9ad",reading:"#aa9ac9",podcast:"#edab76",jewelry:"#df8eaf"};function Wc(n){let e=new Set,t=n.querySelector(".stamps"),A=n.querySelector(".color-label"),i=n.querySelector(".count"),s=Object.keys(qa).map(()=>t.appendChild(document.createElement("i"))),r=!1,o=!1;function a(){let c=e.size,f=s.length,h=c===f,u=h?"Start over":r?c?"Back to collection":"Back to outlines":"Show all colors";n.title=u,n.setAttribute("aria-label",u),n.setAttribute("aria-pressed",String(r||h)),n.classList.toggle("collecting",c>0),A.textContent=c?h?"Start over":r?"Back":"Show all":u,i.textContent=c+" / "+f;let g=[...e];s.forEach((w,p)=>{w.style.setProperty("--ink",qa[g[p]]||"transparent"),w.classList.toggle("found",p<c)})}function l(){e.clear(),r=o=!1,a()}return a(),{clear:l,shouldRestartForPalette(c,f){return c!==f&&e.size===s.length},get full(){return r||e.size===s.length},get empty(){return!o&&!e.size},visit(c){if(!(!c||this.full||e.has(c))){if(c==="route"){o=!0;return}Object.hasOwn(qa,c)&&(e.add(c),a())}},has(c){return c==="route"?o:e.has(c)},toggle(){if(e.size===s.length)return l();r=!r,a()}}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var gf=0,Pl=1,mf=2;var fr=1,wf=2,un=3,xn=0,EA=1,ZA=2,rn=0,ui=1,Rl=2,Dl=3,Ul=4,Mf=5,Yn=100,vf=101,If=102,Ef=103,yf=104,Qf=200,bf=201,xf=202,Cf=203,to=204,Ao=205,Sf=206,Bf=207,Tf=208,Pf=209,Rf=210,Df=211,Uf=212,Ff=213,Lf=214,Po=0,Ro=1,Do=2,di=3,Uo=4,Fo=5,Lo=6,No=7,ko=0,Nf=1,kf=2,Pn=0,zf=1,Wf=2,Vf=3,Of=4,Xf=5,Yf=6,Jf=7;var Fl=300,Qi=301,bi=302,zo=303,Wo=304,hr=306,no=1e3,Xn=1001,io=1002,HA=1003,Hf=1004;var ur=1005;var CA=1006,Vo=1007;var jn=1008;var on=1009,Ll=1010,Nl=1011,us=1012,Oo=1013,Kn=1014,dn=1015,_n=1016,Xo=1017,Yo=1018,ds=1020,kl=35902,zl=35899,Wl=1021,Vl=1022,jA=1023,ts=1026,ps=1027,dr=1028,Jo=1029,Ol=1030,Ho=1031;var qo=1033,pr=33776,gr=33777,mr=33778,wr=33779,Go=35840,Zo=35841,jo=35842,Ko=35843,_o=36196,$o=37492,ea=37496,ta=37808,Aa=37809,na=37810,ia=37811,sa=37812,ra=37813,oa=37814,aa=37815,la=37816,ca=37817,fa=37818,ha=37819,ua=37820,da=37821,pa=36492,ga=36494,ma=36495,wa=36283,Ma=36284,va=36285,Ia=36286;var Ns=2300,so=2301,eo=2302,vl=2400,Il=2401,El=2402;var qf=3200,Gf=3201;var Xl=0,Zf=1,Rn="",IA="srgb",pi="srgb-linear",ks="linear",Nt="srgb";var fi=7680;var yl=519,jf=512,Kf=513,_f=514,Yl=515,$f=516,eh=517,th=518,Ah=519,ro=35044;var Jl="300 es",nn=2e3,zs=2001;var Cn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let A=this._listeners;A[e]===void 0&&(A[e]=[]),A[e].indexOf(t)===-1&&A[e].push(t)}hasEventListener(e,t){let A=this._listeners;return A===void 0?!1:A[e]!==void 0&&A[e].indexOf(t)!==-1}removeEventListener(e,t){let A=this._listeners;if(A===void 0)return;let i=A[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let A=t[e.type];if(A!==void 0){e.target=this;let i=A.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}},fA=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vc=1234567,Ds=Math.PI/180,As=180/Math.PI;function cn(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,A=Math.random()*4294967295|0;return(fA[n&255]+fA[n>>8&255]+fA[n>>16&255]+fA[n>>24&255]+"-"+fA[e&255]+fA[e>>8&255]+"-"+fA[e>>16&15|64]+fA[e>>24&255]+"-"+fA[t&63|128]+fA[t>>8&255]+"-"+fA[t>>16&255]+fA[t>>24&255]+fA[A&255]+fA[A>>8&255]+fA[A>>16&255]+fA[A>>24&255]).toLowerCase()}function bt(n,e,t){return Math.max(e,Math.min(t,n))}function Hl(n,e){return(n%e+e)%e}function vu(n,e,t,A,i){return A+(n-e)*(i-A)/(t-e)}function Iu(n,e,t){return n!==e?(t-n)/(e-n):0}function Us(n,e,t){return(1-t)*n+t*e}function Eu(n,e,t,A){return Us(n,e,1-Math.exp(-t*A))}function yu(n,e=1){return e-Math.abs(Hl(n,e*2)-e)}function Qu(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function bu(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function xu(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Cu(n,e){return n+Math.random()*(e-n)}function Su(n){return n*(.5-Math.random())}function Bu(n){n!==void 0&&(Vc=n);let e=Vc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Tu(n){return n*Ds}function Pu(n){return n*As}function Ru(n){return(n&n-1)===0&&n!==0}function Du(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Uu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Fu(n,e,t,A,i){let s=Math.cos,r=Math.sin,o=s(t/2),a=r(t/2),l=s((e+A)/2),c=r((e+A)/2),f=s((e-A)/2),h=r((e-A)/2),u=s((A-e)/2),g=r((A-e)/2);switch(i){case"XYX":n.set(o*c,a*f,a*h,o*l);break;case"YZY":n.set(a*h,o*c,a*f,o*l);break;case"ZXZ":n.set(a*f,a*h,o*c,o*l);break;case"XZX":n.set(o*c,a*g,a*u,o*l);break;case"YXY":n.set(a*u,o*c,a*g,o*l);break;case"ZYZ":n.set(a*g,a*u,o*c,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function An(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Lt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var WA={DEG2RAD:Ds,RAD2DEG:As,generateUUID:cn,clamp:bt,euclideanModulo:Hl,mapLinear:vu,inverseLerp:Iu,lerp:Us,damp:Eu,pingpong:yu,smoothstep:Qu,smootherstep:bu,randInt:xu,randFloat:Cu,randFloatSpread:Su,seededRandom:Bu,degToRad:Tu,radToDeg:Pu,isPowerOfTwo:Ru,ceilPowerOfTwo:Du,floorPowerOfTwo:Uu,setQuaternionFromProperEuler:Fu,normalize:Lt,denormalize:An},Le=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,A=this.y,i=e.elements;return this.x=i[0]*t+i[3]*A+i[6],this.y=i[1]*t+i[4]*A+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this}clampLength(e,t){let A=this.length();return this.divideScalar(A||1).multiplyScalar(bt(A,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let A=this.dot(e)/t;return Math.acos(bt(A,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,A=this.y-e.y;return t*t+A*A}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,A){return this.x=e.x+(t.x-e.x)*A,this.y=e.y+(t.y-e.y)*A,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let A=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*A-r*i+e.x,this.y=s*i+r*A+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Sn=class{constructor(e=0,t=0,A=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=A,this._w=i}static slerpFlat(e,t,A,i,s,r,o){let a=A[i+0],l=A[i+1],c=A[i+2],f=A[i+3],h=s[r+0],u=s[r+1],g=s[r+2],w=s[r+3];if(o===0){e[t+0]=a,e[t+1]=l,e[t+2]=c,e[t+3]=f;return}if(o===1){e[t+0]=h,e[t+1]=u,e[t+2]=g,e[t+3]=w;return}if(f!==w||a!==h||l!==u||c!==g){let p=1-o,d=a*h+l*u+c*g+f*w,Q=d>=0?1:-1,E=1-d*d;if(E>Number.EPSILON){let F=Math.sqrt(E),P=Math.atan2(F,d*Q);p=Math.sin(p*P)/F,o=Math.sin(o*P)/F}let M=o*Q;if(a=a*p+h*M,l=l*p+u*M,c=c*p+g*M,f=f*p+w*M,p===1-o){let F=1/Math.sqrt(a*a+l*l+c*c+f*f);a*=F,l*=F,c*=F,f*=F}}e[t]=a,e[t+1]=l,e[t+2]=c,e[t+3]=f}static multiplyQuaternionsFlat(e,t,A,i,s,r){let o=A[i],a=A[i+1],l=A[i+2],c=A[i+3],f=s[r],h=s[r+1],u=s[r+2],g=s[r+3];return e[t]=o*g+c*f+a*u-l*h,e[t+1]=a*g+c*h+l*f-o*u,e[t+2]=l*g+c*u+o*h-a*f,e[t+3]=c*g-o*f-a*h-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,A,i){return this._x=e,this._y=t,this._z=A,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let A=e._x,i=e._y,s=e._z,r=e._order,o=Math.cos,a=Math.sin,l=o(A/2),c=o(i/2),f=o(s/2),h=a(A/2),u=a(i/2),g=a(s/2);switch(r){case"XYZ":this._x=h*c*f+l*u*g,this._y=l*u*f-h*c*g,this._z=l*c*g+h*u*f,this._w=l*c*f-h*u*g;break;case"YXZ":this._x=h*c*f+l*u*g,this._y=l*u*f-h*c*g,this._z=l*c*g-h*u*f,this._w=l*c*f+h*u*g;break;case"ZXY":this._x=h*c*f-l*u*g,this._y=l*u*f+h*c*g,this._z=l*c*g+h*u*f,this._w=l*c*f-h*u*g;break;case"ZYX":this._x=h*c*f-l*u*g,this._y=l*u*f+h*c*g,this._z=l*c*g-h*u*f,this._w=l*c*f+h*u*g;break;case"YZX":this._x=h*c*f+l*u*g,this._y=l*u*f+h*c*g,this._z=l*c*g-h*u*f,this._w=l*c*f-h*u*g;break;case"XZY":this._x=h*c*f-l*u*g,this._y=l*u*f-h*c*g,this._z=l*c*g+h*u*f,this._w=l*c*f+h*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let A=t/2,i=Math.sin(A);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(A),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,A=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],f=t[10],h=A+o+f;if(h>0){let u=.5/Math.sqrt(h+1);this._w=.25/u,this._x=(c-a)*u,this._y=(s-l)*u,this._z=(r-i)*u}else if(A>o&&A>f){let u=2*Math.sqrt(1+A-o-f);this._w=(c-a)/u,this._x=.25*u,this._y=(i+r)/u,this._z=(s+l)/u}else if(o>f){let u=2*Math.sqrt(1+o-A-f);this._w=(s-l)/u,this._x=(i+r)/u,this._y=.25*u,this._z=(a+c)/u}else{let u=2*Math.sqrt(1+f-A-o);this._w=(r-i)/u,this._x=(s+l)/u,this._y=(a+c)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let A=e.dot(t)+1;return A<1e-8?(A=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=A):(this._x=0,this._y=-e.z,this._z=e.y,this._w=A)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=A),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(bt(this.dot(e),-1,1)))}rotateTowards(e,t){let A=this.angleTo(e);if(A===0)return this;let i=Math.min(1,t/A);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let A=e._x,i=e._y,s=e._z,r=e._w,o=t._x,a=t._y,l=t._z,c=t._w;return this._x=A*c+r*o+i*l-s*a,this._y=i*c+r*a+s*o-A*l,this._z=s*c+r*l+A*a-i*o,this._w=r*c-A*o-i*a-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let A=this._x,i=this._y,s=this._z,r=this._w,o=r*e._w+A*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=r,this._x=A,this._y=i,this._z=s,this;let a=1-o*o;if(a<=Number.EPSILON){let u=1-t;return this._w=u*r+t*this._w,this._x=u*A+t*this._x,this._y=u*i+t*this._y,this._z=u*s+t*this._z,this.normalize(),this}let l=Math.sqrt(a),c=Math.atan2(l,o),f=Math.sin((1-t)*c)/l,h=Math.sin(t*c)/l;return this._w=r*f+this._w*h,this._x=A*f+this._x*h,this._y=i*f+this._y*h,this._z=s*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,A){return this.copy(e).slerp(t,A)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),A=Math.random(),i=Math.sqrt(1-A),s=Math.sqrt(A);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class n{constructor(e=0,t=0,A=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=A}set(e,t,A){return A===void 0&&(A=this.z),this.x=e,this.y=t,this.z=A,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Oc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Oc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,A=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*A+s[6]*i,this.y=s[1]*t+s[4]*A+s[7]*i,this.z=s[2]*t+s[5]*A+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,A=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*A+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*A+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*A+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*A+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,A=this.y,i=this.z,s=e.x,r=e.y,o=e.z,a=e.w,l=2*(r*i-o*A),c=2*(o*t-s*i),f=2*(s*A-r*t);return this.x=t+a*l+r*f-o*c,this.y=A+a*c+o*l-s*f,this.z=i+a*f+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,A=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*A+s[8]*i,this.y=s[1]*t+s[5]*A+s[9]*i,this.z=s[2]*t+s[6]*A+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this.z=bt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this.z=bt(this.z,e,t),this}clampLength(e,t){let A=this.length();return this.divideScalar(A||1).multiplyScalar(bt(A,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,A){return this.x=e.x+(t.x-e.x)*A,this.y=e.y+(t.y-e.y)*A,this.z=e.z+(t.z-e.z)*A,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let A=e.x,i=e.y,s=e.z,r=t.x,o=t.y,a=t.z;return this.x=i*a-s*o,this.y=s*r-A*a,this.z=A*o-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let A=e.dot(this)/t;return this.copy(e).multiplyScalar(A)}projectOnPlane(e){return Ga.copy(this).projectOnVector(e),this.sub(Ga)}reflect(e){return this.sub(Ga.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let A=this.dot(e)/t;return Math.acos(bt(A,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,A=this.y-e.y,i=this.z-e.z;return t*t+A*A+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,A){let i=Math.sin(t)*e;return this.x=i*Math.sin(A),this.y=Math.cos(t)*e,this.z=i*Math.cos(A),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,A){return this.x=e*Math.sin(t),this.y=A,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),A=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=A,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,A=Math.sqrt(1-t*t);return this.x=A*Math.cos(e),this.y=t,this.z=A*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ga=new Y,Oc=new Sn,St=class n{constructor(e,t,A,i,s,r,o,a,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,A,i,s,r,o,a,l)}set(e,t,A,i,s,r,o,a,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=o,c[3]=t,c[4]=s,c[5]=a,c[6]=A,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,A=e.elements;return t[0]=A[0],t[1]=A[1],t[2]=A[2],t[3]=A[3],t[4]=A[4],t[5]=A[5],t[6]=A[6],t[7]=A[7],t[8]=A[8],this}extractBasis(e,t,A){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),A.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let A=e.elements,i=t.elements,s=this.elements,r=A[0],o=A[3],a=A[6],l=A[1],c=A[4],f=A[7],h=A[2],u=A[5],g=A[8],w=i[0],p=i[3],d=i[6],Q=i[1],E=i[4],M=i[7],F=i[2],P=i[5],V=i[8];return s[0]=r*w+o*Q+a*F,s[3]=r*p+o*E+a*P,s[6]=r*d+o*M+a*V,s[1]=l*w+c*Q+f*F,s[4]=l*p+c*E+f*P,s[7]=l*d+c*M+f*V,s[2]=h*w+u*Q+g*F,s[5]=h*p+u*E+g*P,s[8]=h*d+u*M+g*V,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],A=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8];return t*r*c-t*o*l-A*s*c+A*o*a+i*s*l-i*r*a}invert(){let e=this.elements,t=e[0],A=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8],f=c*r-o*l,h=o*a-c*s,u=l*s-r*a,g=t*f+A*h+i*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/g;return e[0]=f*w,e[1]=(i*l-c*A)*w,e[2]=(o*A-i*r)*w,e[3]=h*w,e[4]=(c*t-i*a)*w,e[5]=(i*s-o*t)*w,e[6]=u*w,e[7]=(A*a-l*t)*w,e[8]=(r*t-A*s)*w,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,A,i,s,r,o){let a=Math.cos(s),l=Math.sin(s);return this.set(A*a,A*l,-A*(a*r+l*o)+r+e,-i*l,i*a,-i*(-l*r+a*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Za.makeScale(e,t)),this}rotate(e){return this.premultiply(Za.makeRotation(-e)),this}translate(e,t){return this.premultiply(Za.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),A=Math.sin(e);return this.set(t,-A,0,A,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,A=e.elements;for(let i=0;i<9;i++)if(t[i]!==A[i])return!1;return!0}fromArray(e,t=0){for(let A=0;A<9;A++)this.elements[A]=e[A+t];return this}toArray(e=[],t=0){let A=this.elements;return e[t]=A[0],e[t+1]=A[1],e[t+2]=A[2],e[t+3]=A[3],e[t+4]=A[4],e[t+5]=A[5],e[t+6]=A[6],e[t+7]=A[7],e[t+8]=A[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Za=new St;function ql(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ws(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function nh(){let n=Ws("canvas");return n.style.display="block",n}var Xc={};function ns(n){n in Xc||(Xc[n]=!0,console.warn(n))}function ih(n,e,t){return new Promise(function(A,i){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:i();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:A()}}setTimeout(s,t)})}var Yc=new St().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jc=new St().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lu(){let n={enabled:!0,workingColorSpace:pi,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Nt&&(i.r=bn(i.r),i.g=bn(i.g),i.b=bn(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Nt&&(i.r=es(i.r),i.g=es(i.g),i.b=es(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Rn?ks:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return ns("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return ns("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],A=[.3127,.329];return n.define({[pi]:{primaries:e,whitePoint:A,transfer:ks,toXYZ:Yc,fromXYZ:Jc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:IA},outputColorSpaceConfig:{drawingBufferColorSpace:IA}},[IA]:{primaries:e,whitePoint:A,transfer:Nt,toXYZ:Yc,fromXYZ:Jc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:IA}}}),n}var Ft=Lu();function bn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function es(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Wi,oo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let A;if(e instanceof HTMLCanvasElement)A=e;else{Wi===void 0&&(Wi=Ws("canvas")),Wi.width=e.width,Wi.height=e.height;let i=Wi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),A=Wi}return A.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ws("canvas");t.width=e.width,t.height=e.height;let A=t.getContext("2d");A.drawImage(e,0,0,e.width,e.height);let i=A.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=bn(s[r]/255)*255;return A.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let A=0;A<t.length;A++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[A]=Math.floor(bn(t[A]/255)*255):t[A]=bn(t[A]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Nu=0,is=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=cn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let A={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?s.push(ja(i[r].image)):s.push(ja(i[r]))}else s=ja(i);A.url=s}return t||(e.images[this.uuid]=A),A}};function ja(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?oo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ku=0,Ka=new Y,SA=class n extends Cn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,A=Xn,i=Xn,s=CA,r=jn,o=jA,a=on,l=n.DEFAULT_ANISOTROPY,c=Rn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=cn(),this.name="",this.source=new is(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=A,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=a,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new St,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ka).x}get height(){return this.source.getSize(Ka).y}get depth(){return this.source.getSize(Ka).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let A=e[t];if(A===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&A&&i.isVector2&&A.isVector2||i&&A&&i.isVector3&&A.isVector3||i&&A&&i.isMatrix3&&A.isMatrix3?i.copy(A):this[t]=A}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let A={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(A.userData=this.userData),t||(e.textures[this.uuid]=A),A}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case no:e.x=e.x-Math.floor(e.x);break;case Xn:e.x=e.x<0?0:1;break;case io:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case no:e.y=e.y-Math.floor(e.y);break;case Xn:e.y=e.y<0?0:1;break;case io:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};SA.DEFAULT_IMAGE=null;SA.DEFAULT_MAPPING=Fl;SA.DEFAULT_ANISOTROPY=1;var kt=class n{constructor(e=0,t=0,A=0,i=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=A,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,A,i){return this.x=e,this.y=t,this.z=A,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,A=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*A+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*A+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*A+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*A+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,A,i,s,a=e.elements,l=a[0],c=a[4],f=a[8],h=a[1],u=a[5],g=a[9],w=a[2],p=a[6],d=a[10];if(Math.abs(c-h)<.01&&Math.abs(f-w)<.01&&Math.abs(g-p)<.01){if(Math.abs(c+h)<.1&&Math.abs(f+w)<.1&&Math.abs(g+p)<.1&&Math.abs(l+u+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(l+1)/2,M=(u+1)/2,F=(d+1)/2,P=(c+h)/4,V=(f+w)/4,q=(g+p)/4;return E>M&&E>F?E<.01?(A=0,i=.707106781,s=.707106781):(A=Math.sqrt(E),i=P/A,s=V/A):M>F?M<.01?(A=.707106781,i=0,s=.707106781):(i=Math.sqrt(M),A=P/i,s=q/i):F<.01?(A=.707106781,i=.707106781,s=0):(s=Math.sqrt(F),A=V/s,i=q/s),this.set(A,i,s,t),this}let Q=Math.sqrt((p-g)*(p-g)+(f-w)*(f-w)+(h-c)*(h-c));return Math.abs(Q)<.001&&(Q=1),this.x=(p-g)/Q,this.y=(f-w)/Q,this.z=(h-c)/Q,this.w=Math.acos((l+u+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this.z=bt(this.z,e.z,t.z),this.w=bt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this.z=bt(this.z,e,t),this.w=bt(this.w,e,t),this}clampLength(e,t){let A=this.length();return this.divideScalar(A||1).multiplyScalar(bt(A,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,A){return this.x=e.x+(t.x-e.x)*A,this.y=e.y+(t.y-e.y)*A,this.z=e.z+(t.z-e.z)*A,this.w=e.w+(t.w-e.w)*A,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ao=class extends Cn{constructor(e=1,t=1,A={}){super(),A=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:CA,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},A),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=A.depth,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t);let i={width:e,height:t,depth:A.depth},s=new SA(i);this.textures=[];let r=A.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(A),this.depthBuffer=A.depthBuffer,this.stencilBuffer=A.stencilBuffer,this.resolveDepthBuffer=A.resolveDepthBuffer,this.resolveStencilBuffer=A.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=A.depthTexture,this.samples=A.samples,this.multiview=A.multiview}_setTextureOptions(e={}){let t={minFilter:CA,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let A=0;A<this.textures.length;A++)this.textures[A].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,A=1){if(this.width!==e||this.height!==t||this.depth!==A){this.width=e,this.height=t,this.depth=A;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=A,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,A=e.textures.length;t<A;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new is(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},BA=class extends ao{constructor(e=1,t=1,A={}){super(e,t,A),this.isWebGLRenderTarget=!0}},Vs=class extends SA{constructor(e=null,t=1,A=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:A,depth:i},this.magFilter=HA,this.minFilter=HA,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var lo=class extends SA{constructor(e=null,t=1,A=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:A,depth:i},this.magFilter=HA,this.minFilter=HA,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var FA=class{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,A=e.length;t<A;t+=3)this.expandByPoint($A.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,A=e.count;t<A;t++)this.expandByPoint($A.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,A=e.length;t<A;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let A=$A.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(A),this.max.copy(e).add(A),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let A=e.geometry;if(A!==void 0){let s=A.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,$A):$A.fromBufferAttribute(s,r),$A.applyMatrix4(e.matrixWorld),this.expandByPoint($A);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Rr.copy(e.boundingBox)):(A.boundingBox===null&&A.computeBoundingBox(),Rr.copy(A.boundingBox)),Rr.applyMatrix4(e.matrixWorld),this.union(Rr)}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$A),$A.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,A;return e.normal.x>0?(t=e.normal.x*this.min.x,A=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,A=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,A+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,A+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,A+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,A+=e.normal.z*this.min.z),t<=-e.constant&&A>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ss),Dr.subVectors(this.max,Ss),Vi.subVectors(e.a,Ss),Oi.subVectors(e.b,Ss),Xi.subVectors(e.c,Ss),Ln.subVectors(Oi,Vi),Nn.subVectors(Xi,Oi),oi.subVectors(Vi,Xi);let t=[0,-Ln.z,Ln.y,0,-Nn.z,Nn.y,0,-oi.z,oi.y,Ln.z,0,-Ln.x,Nn.z,0,-Nn.x,oi.z,0,-oi.x,-Ln.y,Ln.x,0,-Nn.y,Nn.x,0,-oi.y,oi.x,0];return!_a(t,Vi,Oi,Xi,Dr)||(t=[1,0,0,0,1,0,0,0,1],!_a(t,Vi,Oi,Xi,Dr))?!1:(Ur.crossVectors(Ln,Nn),t=[Ur.x,Ur.y,Ur.z],_a(t,Vi,Oi,Xi,Dr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$A).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($A).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Mn=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],$A=new Y,Rr=new FA,Vi=new Y,Oi=new Y,Xi=new Y,Ln=new Y,Nn=new Y,oi=new Y,Ss=new Y,Dr=new Y,Ur=new Y,ai=new Y;function _a(n,e,t,A,i){for(let s=0,r=n.length-3;s<=r;s+=3){ai.fromArray(n,s);let o=i.x*Math.abs(ai.x)+i.y*Math.abs(ai.y)+i.z*Math.abs(ai.z),a=e.dot(ai),l=t.dot(ai),c=A.dot(ai);if(Math.max(-Math.max(a,l,c),Math.min(a,l,c))>o)return!1}return!0}var zu=new FA,Bs=new Y,$a=new Y,fn=class{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let A=this.center;t!==void 0?A.copy(t):zu.setFromPoints(e).getCenter(A);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,A.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let A=this.center.distanceToSquared(e);return t.copy(e),A>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Bs.subVectors(e,this.center);let t=Bs.lengthSq();if(t>this.radius*this.radius){let A=Math.sqrt(t),i=(A-this.radius)*.5;this.center.addScaledVector(Bs,i/A),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($a.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Bs.copy(e.center).add($a)),this.expandByPoint(Bs.copy(e.center).sub($a))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},vn=new Y,el=new Y,Fr=new Y,kn=new Y,tl=new Y,Lr=new Y,Al=new Y,Os=class{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let A=t.dot(this.direction);return A<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,A)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vn.copy(this.origin).addScaledVector(this.direction,t),vn.distanceToSquared(e))}distanceSqToSegment(e,t,A,i){el.copy(e).add(t).multiplyScalar(.5),Fr.copy(t).sub(e).normalize(),kn.copy(this.origin).sub(el);let s=e.distanceTo(t)*.5,r=-this.direction.dot(Fr),o=kn.dot(this.direction),a=-kn.dot(Fr),l=kn.lengthSq(),c=Math.abs(1-r*r),f,h,u,g;if(c>0)if(f=r*a-o,h=r*o-a,g=s*c,f>=0)if(h>=-g)if(h<=g){let w=1/c;f*=w,h*=w,u=f*(f+r*h+2*o)+h*(r*f+h+2*a)+l}else h=s,f=Math.max(0,-(r*h+o)),u=-f*f+h*(h+2*a)+l;else h=-s,f=Math.max(0,-(r*h+o)),u=-f*f+h*(h+2*a)+l;else h<=-g?(f=Math.max(0,-(-r*s+o)),h=f>0?-s:Math.min(Math.max(-s,-a),s),u=-f*f+h*(h+2*a)+l):h<=g?(f=0,h=Math.min(Math.max(-s,-a),s),u=h*(h+2*a)+l):(f=Math.max(0,-(r*s+o)),h=f>0?s:Math.min(Math.max(-s,-a),s),u=-f*f+h*(h+2*a)+l);else h=r>0?-s:s,f=Math.max(0,-(r*h+o)),u=-f*f+h*(h+2*a)+l;return A&&A.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(el).addScaledVector(Fr,h),u}intersectSphere(e,t){vn.subVectors(e.center,this.origin);let A=vn.dot(this.direction),i=vn.dot(vn)-A*A,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=A-r,a=A+r;return a<0?null:o<0?this.at(a,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let A=-(this.origin.dot(e.normal)+e.constant)/t;return A>=0?A:null}intersectPlane(e,t){let A=this.distanceToPlane(e);return A===null?null:this.at(A,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let A,i,s,r,o,a,l=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(A=(e.min.x-h.x)*l,i=(e.max.x-h.x)*l):(A=(e.max.x-h.x)*l,i=(e.min.x-h.x)*l),c>=0?(s=(e.min.y-h.y)*c,r=(e.max.y-h.y)*c):(s=(e.max.y-h.y)*c,r=(e.min.y-h.y)*c),A>r||s>i||((s>A||isNaN(A))&&(A=s),(r<i||isNaN(i))&&(i=r),f>=0?(o=(e.min.z-h.z)*f,a=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,a=(e.min.z-h.z)*f),A>a||o>i)||((o>A||A!==A)&&(A=o),(a<i||i!==i)&&(i=a),i<0)?null:this.at(A>=0?A:i,t)}intersectsBox(e){return this.intersectBox(e,vn)!==null}intersectTriangle(e,t,A,i,s){tl.subVectors(t,e),Lr.subVectors(A,e),Al.crossVectors(tl,Lr);let r=this.direction.dot(Al),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;kn.subVectors(this.origin,e);let a=o*this.direction.dot(Lr.crossVectors(kn,Lr));if(a<0)return null;let l=o*this.direction.dot(tl.cross(kn));if(l<0||a+l>r)return null;let c=-o*kn.dot(Al);return c<0?null:this.at(c/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ot=class n{constructor(e,t,A,i,s,r,o,a,l,c,f,h,u,g,w,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,A,i,s,r,o,a,l,c,f,h,u,g,w,p)}set(e,t,A,i,s,r,o,a,l,c,f,h,u,g,w,p){let d=this.elements;return d[0]=e,d[4]=t,d[8]=A,d[12]=i,d[1]=s,d[5]=r,d[9]=o,d[13]=a,d[2]=l,d[6]=c,d[10]=f,d[14]=h,d[3]=u,d[7]=g,d[11]=w,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,A=e.elements;return t[0]=A[0],t[1]=A[1],t[2]=A[2],t[3]=A[3],t[4]=A[4],t[5]=A[5],t[6]=A[6],t[7]=A[7],t[8]=A[8],t[9]=A[9],t[10]=A[10],t[11]=A[11],t[12]=A[12],t[13]=A[13],t[14]=A[14],t[15]=A[15],this}copyPosition(e){let t=this.elements,A=e.elements;return t[12]=A[12],t[13]=A[13],t[14]=A[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,A){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),A.setFromMatrixColumn(this,2),this}makeBasis(e,t,A){return this.set(e.x,t.x,A.x,0,e.y,t.y,A.y,0,e.z,t.z,A.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,A=e.elements,i=1/Yi.setFromMatrixColumn(e,0).length(),s=1/Yi.setFromMatrixColumn(e,1).length(),r=1/Yi.setFromMatrixColumn(e,2).length();return t[0]=A[0]*i,t[1]=A[1]*i,t[2]=A[2]*i,t[3]=0,t[4]=A[4]*s,t[5]=A[5]*s,t[6]=A[6]*s,t[7]=0,t[8]=A[8]*r,t[9]=A[9]*r,t[10]=A[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,A=e.x,i=e.y,s=e.z,r=Math.cos(A),o=Math.sin(A),a=Math.cos(i),l=Math.sin(i),c=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let h=r*c,u=r*f,g=o*c,w=o*f;t[0]=a*c,t[4]=-a*f,t[8]=l,t[1]=u+g*l,t[5]=h-w*l,t[9]=-o*a,t[2]=w-h*l,t[6]=g+u*l,t[10]=r*a}else if(e.order==="YXZ"){let h=a*c,u=a*f,g=l*c,w=l*f;t[0]=h+w*o,t[4]=g*o-u,t[8]=r*l,t[1]=r*f,t[5]=r*c,t[9]=-o,t[2]=u*o-g,t[6]=w+h*o,t[10]=r*a}else if(e.order==="ZXY"){let h=a*c,u=a*f,g=l*c,w=l*f;t[0]=h-w*o,t[4]=-r*f,t[8]=g+u*o,t[1]=u+g*o,t[5]=r*c,t[9]=w-h*o,t[2]=-r*l,t[6]=o,t[10]=r*a}else if(e.order==="ZYX"){let h=r*c,u=r*f,g=o*c,w=o*f;t[0]=a*c,t[4]=g*l-u,t[8]=h*l+w,t[1]=a*f,t[5]=w*l+h,t[9]=u*l-g,t[2]=-l,t[6]=o*a,t[10]=r*a}else if(e.order==="YZX"){let h=r*a,u=r*l,g=o*a,w=o*l;t[0]=a*c,t[4]=w-h*f,t[8]=g*f+u,t[1]=f,t[5]=r*c,t[9]=-o*c,t[2]=-l*c,t[6]=u*f+g,t[10]=h-w*f}else if(e.order==="XZY"){let h=r*a,u=r*l,g=o*a,w=o*l;t[0]=a*c,t[4]=-f,t[8]=l*c,t[1]=h*f+w,t[5]=r*c,t[9]=u*f-g,t[2]=g*f-u,t[6]=o*c,t[10]=w*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wu,e,Vu)}lookAt(e,t,A){let i=this.elements;return DA.subVectors(e,t),DA.lengthSq()===0&&(DA.z=1),DA.normalize(),zn.crossVectors(A,DA),zn.lengthSq()===0&&(Math.abs(A.z)===1?DA.x+=1e-4:DA.z+=1e-4,DA.normalize(),zn.crossVectors(A,DA)),zn.normalize(),Nr.crossVectors(DA,zn),i[0]=zn.x,i[4]=Nr.x,i[8]=DA.x,i[1]=zn.y,i[5]=Nr.y,i[9]=DA.y,i[2]=zn.z,i[6]=Nr.z,i[10]=DA.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let A=e.elements,i=t.elements,s=this.elements,r=A[0],o=A[4],a=A[8],l=A[12],c=A[1],f=A[5],h=A[9],u=A[13],g=A[2],w=A[6],p=A[10],d=A[14],Q=A[3],E=A[7],M=A[11],F=A[15],P=i[0],V=i[4],q=i[8],x=i[12],y=i[1],O=i[5],Ae=i[9],se=i[13],ce=i[2],he=i[6],de=i[10],Pe=i[14],fe=i[3],Ye=i[7],je=i[11],Ke=i[15];return s[0]=r*P+o*y+a*ce+l*fe,s[4]=r*V+o*O+a*he+l*Ye,s[8]=r*q+o*Ae+a*de+l*je,s[12]=r*x+o*se+a*Pe+l*Ke,s[1]=c*P+f*y+h*ce+u*fe,s[5]=c*V+f*O+h*he+u*Ye,s[9]=c*q+f*Ae+h*de+u*je,s[13]=c*x+f*se+h*Pe+u*Ke,s[2]=g*P+w*y+p*ce+d*fe,s[6]=g*V+w*O+p*he+d*Ye,s[10]=g*q+w*Ae+p*de+d*je,s[14]=g*x+w*se+p*Pe+d*Ke,s[3]=Q*P+E*y+M*ce+F*fe,s[7]=Q*V+E*O+M*he+F*Ye,s[11]=Q*q+E*Ae+M*de+F*je,s[15]=Q*x+E*se+M*Pe+F*Ke,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],A=e[4],i=e[8],s=e[12],r=e[1],o=e[5],a=e[9],l=e[13],c=e[2],f=e[6],h=e[10],u=e[14],g=e[3],w=e[7],p=e[11],d=e[15];return g*(+s*a*f-i*l*f-s*o*h+A*l*h+i*o*u-A*a*u)+w*(+t*a*u-t*l*h+s*r*h-i*r*u+i*l*c-s*a*c)+p*(+t*l*f-t*o*u-s*r*f+A*r*u+s*o*c-A*l*c)+d*(-i*o*c-t*a*f+t*o*h+i*r*f-A*r*h+A*a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,A){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=A),this}invert(){let e=this.elements,t=e[0],A=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8],f=e[9],h=e[10],u=e[11],g=e[12],w=e[13],p=e[14],d=e[15],Q=f*p*l-w*h*l+w*a*u-o*p*u-f*a*d+o*h*d,E=g*h*l-c*p*l-g*a*u+r*p*u+c*a*d-r*h*d,M=c*w*l-g*f*l+g*o*u-r*w*u-c*o*d+r*f*d,F=g*f*a-c*w*a-g*o*h+r*w*h+c*o*p-r*f*p,P=t*Q+A*E+i*M+s*F;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/P;return e[0]=Q*V,e[1]=(w*h*s-f*p*s-w*i*u+A*p*u+f*i*d-A*h*d)*V,e[2]=(o*p*s-w*a*s+w*i*l-A*p*l-o*i*d+A*a*d)*V,e[3]=(f*a*s-o*h*s-f*i*l+A*h*l+o*i*u-A*a*u)*V,e[4]=E*V,e[5]=(c*p*s-g*h*s+g*i*u-t*p*u-c*i*d+t*h*d)*V,e[6]=(g*a*s-r*p*s-g*i*l+t*p*l+r*i*d-t*a*d)*V,e[7]=(r*h*s-c*a*s+c*i*l-t*h*l-r*i*u+t*a*u)*V,e[8]=M*V,e[9]=(g*f*s-c*w*s-g*A*u+t*w*u+c*A*d-t*f*d)*V,e[10]=(r*w*s-g*o*s+g*A*l-t*w*l-r*A*d+t*o*d)*V,e[11]=(c*o*s-r*f*s-c*A*l+t*f*l+r*A*u-t*o*u)*V,e[12]=F*V,e[13]=(c*w*i-g*f*i+g*A*h-t*w*h-c*A*p+t*f*p)*V,e[14]=(g*o*i-r*w*i-g*A*a+t*w*a+r*A*p-t*o*p)*V,e[15]=(r*f*i-c*o*i+c*A*a-t*f*a-r*A*h+t*o*h)*V,this}scale(e){let t=this.elements,A=e.x,i=e.y,s=e.z;return t[0]*=A,t[4]*=i,t[8]*=s,t[1]*=A,t[5]*=i,t[9]*=s,t[2]*=A,t[6]*=i,t[10]*=s,t[3]*=A,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],A=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,A,i))}makeTranslation(e,t,A){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,A,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),A=Math.sin(e);return this.set(1,0,0,0,0,t,-A,0,0,A,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),A=Math.sin(e);return this.set(t,0,A,0,0,1,0,0,-A,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),A=Math.sin(e);return this.set(t,-A,0,0,A,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let A=Math.cos(t),i=Math.sin(t),s=1-A,r=e.x,o=e.y,a=e.z,l=s*r,c=s*o;return this.set(l*r+A,l*o-i*a,l*a+i*o,0,l*o+i*a,c*o+A,c*a-i*r,0,l*a-i*o,c*a+i*r,s*a*a+A,0,0,0,0,1),this}makeScale(e,t,A){return this.set(e,0,0,0,0,t,0,0,0,0,A,0,0,0,0,1),this}makeShear(e,t,A,i,s,r){return this.set(1,A,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,A){let i=this.elements,s=t._x,r=t._y,o=t._z,a=t._w,l=s+s,c=r+r,f=o+o,h=s*l,u=s*c,g=s*f,w=r*c,p=r*f,d=o*f,Q=a*l,E=a*c,M=a*f,F=A.x,P=A.y,V=A.z;return i[0]=(1-(w+d))*F,i[1]=(u+M)*F,i[2]=(g-E)*F,i[3]=0,i[4]=(u-M)*P,i[5]=(1-(h+d))*P,i[6]=(p+Q)*P,i[7]=0,i[8]=(g+E)*V,i[9]=(p-Q)*V,i[10]=(1-(h+w))*V,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,A){let i=this.elements,s=Yi.set(i[0],i[1],i[2]).length(),r=Yi.set(i[4],i[5],i[6]).length(),o=Yi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],en.copy(this);let l=1/s,c=1/r,f=1/o;return en.elements[0]*=l,en.elements[1]*=l,en.elements[2]*=l,en.elements[4]*=c,en.elements[5]*=c,en.elements[6]*=c,en.elements[8]*=f,en.elements[9]*=f,en.elements[10]*=f,t.setFromRotationMatrix(en),A.x=s,A.y=r,A.z=o,this}makePerspective(e,t,A,i,s,r,o=nn,a=!1){let l=this.elements,c=2*s/(t-e),f=2*s/(A-i),h=(t+e)/(t-e),u=(A+i)/(A-i),g,w;if(a)g=s/(r-s),w=r*s/(r-s);else if(o===nn)g=-(r+s)/(r-s),w=-2*r*s/(r-s);else if(o===zs)g=-r/(r-s),w=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=w,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,A,i,s,r,o=nn,a=!1){let l=this.elements,c=2/(t-e),f=2/(A-i),h=-(t+e)/(t-e),u=-(A+i)/(A-i),g,w;if(a)g=1/(r-s),w=r/(r-s);else if(o===nn)g=-2/(r-s),w=-(r+s)/(r-s);else if(o===zs)g=-1/(r-s),w=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=g,l[14]=w,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,A=e.elements;for(let i=0;i<16;i++)if(t[i]!==A[i])return!1;return!0}fromArray(e,t=0){for(let A=0;A<16;A++)this.elements[A]=e[A+t];return this}toArray(e=[],t=0){let A=this.elements;return e[t]=A[0],e[t+1]=A[1],e[t+2]=A[2],e[t+3]=A[3],e[t+4]=A[4],e[t+5]=A[5],e[t+6]=A[6],e[t+7]=A[7],e[t+8]=A[8],e[t+9]=A[9],e[t+10]=A[10],e[t+11]=A[11],e[t+12]=A[12],e[t+13]=A[13],e[t+14]=A[14],e[t+15]=A[15],e}},Yi=new Y,en=new Ot,Wu=new Y(0,0,0),Vu=new Y(1,1,1),zn=new Y,Nr=new Y,DA=new Y,Hc=new Ot,qc=new Sn,sn=class n{constructor(e=0,t=0,A=0,i=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=A,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,A,i=this._order){return this._x=e,this._y=t,this._z=A,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,A=!0){let i=e.elements,s=i[0],r=i[4],o=i[8],a=i[1],l=i[5],c=i[9],f=i[2],h=i[6],u=i[10];switch(t){case"XYZ":this._y=Math.asin(bt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,u),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-bt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(a,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(bt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(a,s));break;case"ZYX":this._y=Math.asin(-bt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,u),this._z=Math.atan2(a,s)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(bt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-bt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-c,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,A===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,A){return Hc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hc,t,A)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qc.setFromEuler(this),this.setFromQuaternion(qc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sn.DEFAULT_ORDER="XYZ";var ss=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ou=0,Gc=new Y,Ji=new Sn,In=new Ot,kr=new Y,Ts=new Y,Xu=new Y,Yu=new Sn,Zc=new Y(1,0,0),jc=new Y(0,1,0),Kc=new Y(0,0,1),_c={type:"added"},Ju={type:"removed"},Hi={type:"childadded",child:null},nl={type:"childremoved",child:null},dA=class n extends Cn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ou++}),this.uuid=cn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new Y,t=new sn,A=new Sn,i=new Y(1,1,1);function s(){A.setFromEuler(t,!1)}function r(){t.setFromQuaternion(A,void 0,!1)}t._onChange(s),A._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:A},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ot},normalMatrix:{value:new St}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ss,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ji.setFromAxisAngle(e,t),this.quaternion.multiply(Ji),this}rotateOnWorldAxis(e,t){return Ji.setFromAxisAngle(e,t),this.quaternion.premultiply(Ji),this}rotateX(e){return this.rotateOnAxis(Zc,e)}rotateY(e){return this.rotateOnAxis(jc,e)}rotateZ(e){return this.rotateOnAxis(Kc,e)}translateOnAxis(e,t){return Gc.copy(e).applyQuaternion(this.quaternion),this.position.add(Gc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zc,e)}translateY(e){return this.translateOnAxis(jc,e)}translateZ(e){return this.translateOnAxis(Kc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(e,t,A){e.isVector3?kr.copy(e):kr.set(e,t,A);let i=this.parent;this.updateWorldMatrix(!0,!1),Ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?In.lookAt(Ts,kr,this.up):In.lookAt(kr,Ts,this.up),this.quaternion.setFromRotationMatrix(In),i&&(In.extractRotation(i.matrixWorld),Ji.setFromRotationMatrix(In),this.quaternion.premultiply(Ji.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_c),Hi.child=e,this.dispatchEvent(Hi),Hi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let A=0;A<arguments.length;A++)this.remove(arguments[A]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ju),nl.child=e,this.dispatchEvent(nl),nl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),In.multiply(e.parent.matrixWorld)),e.applyMatrix4(In),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_c),Hi.child=e,this.dispatchEvent(Hi),Hi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let A=0,i=this.children.length;A<i;A++){let r=this.children[A].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,A=[]){this[e]===t&&A.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,A);return A}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,e,Xu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,Yu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let A=0,i=t.length;A<i;A++)t[A].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let A=0,i=t.length;A<i;A++)t[A].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let A=0,i=t.length;A<i;A++)t[A].updateMatrixWorld(e)}updateWorldMatrix(e,t){let A=this.parent;if(e===!0&&A!==null&&A.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",A={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},A.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,a){return o[a.uuid]===void 0&&(o[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let a=o.shapes;if(Array.isArray(a))for(let l=0,c=a.length;l<c;l++){let f=a[l];s(e.shapes,f)}else s(e.shapes,a)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let a=0,l=this.material.length;a<l;a++)o.push(s(e.materials,this.material[a]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let a=this.animations[o];i.animations.push(s(e.animations,a))}}if(t){let o=r(e.geometries),a=r(e.materials),l=r(e.textures),c=r(e.images),f=r(e.shapes),h=r(e.skeletons),u=r(e.animations),g=r(e.nodes);o.length>0&&(A.geometries=o),a.length>0&&(A.materials=a),l.length>0&&(A.textures=l),c.length>0&&(A.images=c),f.length>0&&(A.shapes=f),h.length>0&&(A.skeletons=h),u.length>0&&(A.animations=u),g.length>0&&(A.nodes=g)}return A.object=i,A;function r(o){let a=[];for(let l in o){let c=o[l];delete c.metadata,a.push(c)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let A=0;A<e.children.length;A++){let i=e.children[A];this.add(i.clone())}return this}};dA.DEFAULT_UP=new Y(0,1,0);dA.DEFAULT_MATRIX_AUTO_UPDATE=!0;dA.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var tn=new Y,En=new Y,il=new Y,yn=new Y,qi=new Y,Gi=new Y,$c=new Y,sl=new Y,rl=new Y,ol=new Y,al=new kt,ll=new kt,cl=new kt,On=class n{constructor(e=new Y,t=new Y,A=new Y){this.a=e,this.b=t,this.c=A}static getNormal(e,t,A,i){i.subVectors(A,t),tn.subVectors(e,t),i.cross(tn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,A,i,s){tn.subVectors(i,t),En.subVectors(A,t),il.subVectors(e,t);let r=tn.dot(tn),o=tn.dot(En),a=tn.dot(il),l=En.dot(En),c=En.dot(il),f=r*l-o*o;if(f===0)return s.set(0,0,0),null;let h=1/f,u=(l*a-o*c)*h,g=(r*c-o*a)*h;return s.set(1-u-g,g,u)}static containsPoint(e,t,A,i){return this.getBarycoord(e,t,A,i,yn)===null?!1:yn.x>=0&&yn.y>=0&&yn.x+yn.y<=1}static getInterpolation(e,t,A,i,s,r,o,a){return this.getBarycoord(e,t,A,i,yn)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(s,yn.x),a.addScaledVector(r,yn.y),a.addScaledVector(o,yn.z),a)}static getInterpolatedAttribute(e,t,A,i,s,r){return al.setScalar(0),ll.setScalar(0),cl.setScalar(0),al.fromBufferAttribute(e,t),ll.fromBufferAttribute(e,A),cl.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(al,s.x),r.addScaledVector(ll,s.y),r.addScaledVector(cl,s.z),r}static isFrontFacing(e,t,A,i){return tn.subVectors(A,t),En.subVectors(e,t),tn.cross(En).dot(i)<0}set(e,t,A){return this.a.copy(e),this.b.copy(t),this.c.copy(A),this}setFromPointsAndIndices(e,t,A,i){return this.a.copy(e[t]),this.b.copy(e[A]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,A,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,A),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return tn.subVectors(this.c,this.b),En.subVectors(this.a,this.b),tn.cross(En).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,A,i,s){return n.getInterpolation(e,this.a,this.b,this.c,t,A,i,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let A=this.a,i=this.b,s=this.c,r,o;qi.subVectors(i,A),Gi.subVectors(s,A),sl.subVectors(e,A);let a=qi.dot(sl),l=Gi.dot(sl);if(a<=0&&l<=0)return t.copy(A);rl.subVectors(e,i);let c=qi.dot(rl),f=Gi.dot(rl);if(c>=0&&f<=c)return t.copy(i);let h=a*f-c*l;if(h<=0&&a>=0&&c<=0)return r=a/(a-c),t.copy(A).addScaledVector(qi,r);ol.subVectors(e,s);let u=qi.dot(ol),g=Gi.dot(ol);if(g>=0&&u<=g)return t.copy(s);let w=u*l-a*g;if(w<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(A).addScaledVector(Gi,o);let p=c*g-u*f;if(p<=0&&f-c>=0&&u-g>=0)return $c.subVectors(s,i),o=(f-c)/(f-c+(u-g)),t.copy(i).addScaledVector($c,o);let d=1/(p+w+h);return r=w*d,o=h*d,t.copy(A).addScaledVector(qi,r).addScaledVector(Gi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},sh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},zr={h:0,s:0,l:0};function fl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Bt=class{constructor(e,t,A){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,A)}set(e,t,A){if(t===void 0&&A===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,A);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=IA){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ft.colorSpaceToWorking(this,t),this}setRGB(e,t,A,i=Ft.workingColorSpace){return this.r=e,this.g=t,this.b=A,Ft.colorSpaceToWorking(this,i),this}setHSL(e,t,A,i=Ft.workingColorSpace){if(e=Hl(e,1),t=bt(t,0,1),A=bt(A,0,1),t===0)this.r=this.g=this.b=A;else{let s=A<=.5?A*(1+t):A+t-A*t,r=2*A-s;this.r=fl(r,s,e+1/3),this.g=fl(r,s,e),this.b=fl(r,s,e-1/3)}return Ft.colorSpaceToWorking(this,i),this}setStyle(e,t=IA){function A(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return A(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return A(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return A(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=IA){let A=sh[e.toLowerCase()];return A!==void 0?this.setHex(A,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bn(e.r),this.g=bn(e.g),this.b=bn(e.b),this}copyLinearToSRGB(e){return this.r=es(e.r),this.g=es(e.g),this.b=es(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=IA){return Ft.workingToColorSpace(hA.copy(this),e),Math.round(bt(hA.r*255,0,255))*65536+Math.round(bt(hA.g*255,0,255))*256+Math.round(bt(hA.b*255,0,255))}getHexString(e=IA){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ft.workingColorSpace){Ft.workingToColorSpace(hA.copy(this),t);let A=hA.r,i=hA.g,s=hA.b,r=Math.max(A,i,s),o=Math.min(A,i,s),a,l,c=(o+r)/2;if(o===r)a=0,l=0;else{let f=r-o;switch(l=c<=.5?f/(r+o):f/(2-r-o),r){case A:a=(i-s)/f+(i<s?6:0);break;case i:a=(s-A)/f+2;break;case s:a=(A-i)/f+4;break}a/=6}return e.h=a,e.s=l,e.l=c,e}getRGB(e,t=Ft.workingColorSpace){return Ft.workingToColorSpace(hA.copy(this),t),e.r=hA.r,e.g=hA.g,e.b=hA.b,e}getStyle(e=IA){Ft.workingToColorSpace(hA.copy(this),e);let t=hA.r,A=hA.g,i=hA.b;return e!==IA?`color(${e} ${t.toFixed(3)} ${A.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(A*255)},${Math.round(i*255)})`}offsetHSL(e,t,A){return this.getHSL(Wn),this.setHSL(Wn.h+e,Wn.s+t,Wn.l+A)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,A){return this.r=e.r+(t.r-e.r)*A,this.g=e.g+(t.g-e.g)*A,this.b=e.b+(t.b-e.b)*A,this}lerpHSL(e,t){this.getHSL(Wn),e.getHSL(zr);let A=Us(Wn.h,zr.h,t),i=Us(Wn.s,zr.s,t),s=Us(Wn.l,zr.l,t);return this.setHSL(A,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,A=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*A+s[6]*i,this.g=s[1]*t+s[4]*A+s[7]*i,this.b=s[2]*t+s[5]*A+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hA=new Bt;Bt.NAMES=sh;var Hu=0,Jn=class extends Cn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hu++}),this.uuid=cn(),this.name="",this.type="Material",this.blending=ui,this.side=xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=to,this.blendDst=Ao,this.blendEquation=Yn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=di,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fi,this.stencilZFail=fi,this.stencilZPass=fi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let A=e[t];if(A===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(A):i&&i.isVector3&&A&&A.isVector3?i.copy(A):this[t]=A}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let A={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};A.uuid=this.uuid,A.type=this.type,this.name!==""&&(A.name=this.name),this.color&&this.color.isColor&&(A.color=this.color.getHex()),this.roughness!==void 0&&(A.roughness=this.roughness),this.metalness!==void 0&&(A.metalness=this.metalness),this.sheen!==void 0&&(A.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(A.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(A.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(A.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(A.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(A.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(A.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(A.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(A.shininess=this.shininess),this.clearcoat!==void 0&&(A.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(A.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(A.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(A.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(A.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,A.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(A.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(A.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(A.dispersion=this.dispersion),this.iridescence!==void 0&&(A.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(A.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(A.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(A.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(A.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(A.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(A.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(A.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(A.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(A.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(A.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(A.lightMap=this.lightMap.toJSON(e).uuid,A.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(A.aoMap=this.aoMap.toJSON(e).uuid,A.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(A.bumpMap=this.bumpMap.toJSON(e).uuid,A.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(A.normalMap=this.normalMap.toJSON(e).uuid,A.normalMapType=this.normalMapType,A.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(A.displacementMap=this.displacementMap.toJSON(e).uuid,A.displacementScale=this.displacementScale,A.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(A.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(A.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(A.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(A.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(A.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(A.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(A.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(A.combine=this.combine)),this.envMapRotation!==void 0&&(A.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(A.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(A.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(A.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(A.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(A.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(A.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(A.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(A.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(A.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(A.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(A.size=this.size),this.shadowSide!==null&&(A.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(A.sizeAttenuation=this.sizeAttenuation),this.blending!==ui&&(A.blending=this.blending),this.side!==xn&&(A.side=this.side),this.vertexColors===!0&&(A.vertexColors=!0),this.opacity<1&&(A.opacity=this.opacity),this.transparent===!0&&(A.transparent=!0),this.blendSrc!==to&&(A.blendSrc=this.blendSrc),this.blendDst!==Ao&&(A.blendDst=this.blendDst),this.blendEquation!==Yn&&(A.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(A.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(A.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(A.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(A.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(A.blendAlpha=this.blendAlpha),this.depthFunc!==di&&(A.depthFunc=this.depthFunc),this.depthTest===!1&&(A.depthTest=this.depthTest),this.depthWrite===!1&&(A.depthWrite=this.depthWrite),this.colorWrite===!1&&(A.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(A.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yl&&(A.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(A.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(A.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fi&&(A.stencilFail=this.stencilFail),this.stencilZFail!==fi&&(A.stencilZFail=this.stencilZFail),this.stencilZPass!==fi&&(A.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(A.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(A.rotation=this.rotation),this.polygonOffset===!0&&(A.polygonOffset=!0),this.polygonOffsetFactor!==0&&(A.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(A.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(A.linewidth=this.linewidth),this.dashSize!==void 0&&(A.dashSize=this.dashSize),this.gapSize!==void 0&&(A.gapSize=this.gapSize),this.scale!==void 0&&(A.scale=this.scale),this.dithering===!0&&(A.dithering=!0),this.alphaTest>0&&(A.alphaTest=this.alphaTest),this.alphaHash===!0&&(A.alphaHash=!0),this.alphaToCoverage===!0&&(A.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(A.premultipliedAlpha=!0),this.forceSinglePass===!0&&(A.forceSinglePass=!0),this.wireframe===!0&&(A.wireframe=!0),this.wireframeLinewidth>1&&(A.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(A.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(A.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(A.flatShading=!0),this.visible===!1&&(A.visible=!1),this.toneMapped===!1&&(A.toneMapped=!1),this.fog===!1&&(A.fog=!1),Object.keys(this.userData).length>0&&(A.userData=this.userData);function i(s){let r=[];for(let o in s){let a=s[o];delete a.metadata,r.push(a)}return r}if(t){let s=i(e.textures),r=i(e.images);s.length>0&&(A.textures=s),r.length>0&&(A.images=r)}return A}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,A=null;if(t!==null){let i=t.length;A=new Array(i);for(let s=0;s!==i;++s)A[s]=t[s].clone()}return this.clippingPlanes=A,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},LA=class extends Jn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=ko,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var _t=new Y,Wr=new Le,qu=0,Gt=class{constructor(e,t,A=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=A,this.usage=ro,this.updateRanges=[],this.gpuType=dn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,A){e*=this.itemSize,A*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[A+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,A=this.count;t<A;t++)Wr.fromBufferAttribute(this,t),Wr.applyMatrix3(e),this.setXY(t,Wr.x,Wr.y);else if(this.itemSize===3)for(let t=0,A=this.count;t<A;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix3(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyMatrix4(e){for(let t=0,A=this.count;t<A;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix4(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyNormalMatrix(e){for(let t=0,A=this.count;t<A;t++)_t.fromBufferAttribute(this,t),_t.applyNormalMatrix(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}transformDirection(e){for(let t=0,A=this.count;t<A;t++)_t.fromBufferAttribute(this,t),_t.transformDirection(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let A=this.array[e*this.itemSize+t];return this.normalized&&(A=An(A,this.array)),A}setComponent(e,t,A){return this.normalized&&(A=Lt(A,this.array)),this.array[e*this.itemSize+t]=A,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=An(t,this.array)),t}setX(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=An(t,this.array)),t}setY(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=An(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=An(t,this.array)),t}setW(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,A){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),A=Lt(A,this.array)),this.array[e+0]=t,this.array[e+1]=A,this}setXYZ(e,t,A,i){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),A=Lt(A,this.array),i=Lt(i,this.array)),this.array[e+0]=t,this.array[e+1]=A,this.array[e+2]=i,this}setXYZW(e,t,A,i,s){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),A=Lt(A,this.array),i=Lt(i,this.array),s=Lt(s,this.array)),this.array[e+0]=t,this.array[e+1]=A,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ro&&(e.usage=this.usage),e}};var Xs=class extends Gt{constructor(e,t,A){super(new Uint16Array(e),t,A)}};var Ys=class extends Gt{constructor(e,t,A){super(new Uint32Array(e),t,A)}};var Tt=class extends Gt{constructor(e,t,A){super(new Float32Array(e),t,A)}},Gu=0,JA=new Ot,hl=new dA,Zi=new Y,UA=new FA,Ps=new FA,AA=new Y,qt=class n extends Cn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=cn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ql(e)?Ys:Xs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,A=0){this.groups.push({start:e,count:t,materialIndex:A})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let A=this.attributes.normal;if(A!==void 0){let s=new St().getNormalMatrix(e);A.applyNormalMatrix(s),A.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return JA.makeRotationFromQuaternion(e),this.applyMatrix4(JA),this}rotateX(e){return JA.makeRotationX(e),this.applyMatrix4(JA),this}rotateY(e){return JA.makeRotationY(e),this.applyMatrix4(JA),this}rotateZ(e){return JA.makeRotationZ(e),this.applyMatrix4(JA),this}translate(e,t,A){return JA.makeTranslation(e,t,A),this.applyMatrix4(JA),this}scale(e,t,A){return JA.makeScale(e,t,A),this.applyMatrix4(JA),this}lookAt(e){return hl.lookAt(e),hl.updateMatrix(),this.applyMatrix4(hl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zi).negate(),this.translate(Zi.x,Zi.y,Zi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let A=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];A.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Tt(A,3))}else{let A=Math.min(e.length,t.count);for(let i=0;i<A;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new FA);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let A=0,i=t.length;A<i;A++){let s=t[A];UA.setFromBufferAttribute(s),this.morphTargetsRelative?(AA.addVectors(this.boundingBox.min,UA.min),this.boundingBox.expandByPoint(AA),AA.addVectors(this.boundingBox.max,UA.max),this.boundingBox.expandByPoint(AA)):(this.boundingBox.expandByPoint(UA.min),this.boundingBox.expandByPoint(UA.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){let A=this.boundingSphere.center;if(UA.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let o=t[s];Ps.setFromBufferAttribute(o),this.morphTargetsRelative?(AA.addVectors(UA.min,Ps.min),UA.expandByPoint(AA),AA.addVectors(UA.max,Ps.max),UA.expandByPoint(AA)):(UA.expandByPoint(Ps.min),UA.expandByPoint(Ps.max))}UA.getCenter(A);let i=0;for(let s=0,r=e.count;s<r;s++)AA.fromBufferAttribute(e,s),i=Math.max(i,A.distanceToSquared(AA));if(t)for(let s=0,r=t.length;s<r;s++){let o=t[s],a=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++)AA.fromBufferAttribute(o,l),a&&(Zi.fromBufferAttribute(e,l),AA.add(Zi)),i=Math.max(i,A.distanceToSquared(AA))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let A=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Gt(new Float32Array(4*A.count),4));let r=this.getAttribute("tangent"),o=[],a=[];for(let q=0;q<A.count;q++)o[q]=new Y,a[q]=new Y;let l=new Y,c=new Y,f=new Y,h=new Le,u=new Le,g=new Le,w=new Y,p=new Y;function d(q,x,y){l.fromBufferAttribute(A,q),c.fromBufferAttribute(A,x),f.fromBufferAttribute(A,y),h.fromBufferAttribute(s,q),u.fromBufferAttribute(s,x),g.fromBufferAttribute(s,y),c.sub(l),f.sub(l),u.sub(h),g.sub(h);let O=1/(u.x*g.y-g.x*u.y);isFinite(O)&&(w.copy(c).multiplyScalar(g.y).addScaledVector(f,-u.y).multiplyScalar(O),p.copy(f).multiplyScalar(u.x).addScaledVector(c,-g.x).multiplyScalar(O),o[q].add(w),o[x].add(w),o[y].add(w),a[q].add(p),a[x].add(p),a[y].add(p))}let Q=this.groups;Q.length===0&&(Q=[{start:0,count:e.count}]);for(let q=0,x=Q.length;q<x;++q){let y=Q[q],O=y.start,Ae=y.count;for(let se=O,ce=O+Ae;se<ce;se+=3)d(e.getX(se+0),e.getX(se+1),e.getX(se+2))}let E=new Y,M=new Y,F=new Y,P=new Y;function V(q){F.fromBufferAttribute(i,q),P.copy(F);let x=o[q];E.copy(x),E.sub(F.multiplyScalar(F.dot(x))).normalize(),M.crossVectors(P,x);let O=M.dot(a[q])<0?-1:1;r.setXYZW(q,E.x,E.y,E.z,O)}for(let q=0,x=Q.length;q<x;++q){let y=Q[q],O=y.start,Ae=y.count;for(let se=O,ce=O+Ae;se<ce;se+=3)V(e.getX(se+0)),V(e.getX(se+1)),V(e.getX(se+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let A=this.getAttribute("normal");if(A===void 0)A=new Gt(new Float32Array(t.count*3),3),this.setAttribute("normal",A);else for(let h=0,u=A.count;h<u;h++)A.setXYZ(h,0,0,0);let i=new Y,s=new Y,r=new Y,o=new Y,a=new Y,l=new Y,c=new Y,f=new Y;if(e)for(let h=0,u=e.count;h<u;h+=3){let g=e.getX(h+0),w=e.getX(h+1),p=e.getX(h+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,w),r.fromBufferAttribute(t,p),c.subVectors(r,s),f.subVectors(i,s),c.cross(f),o.fromBufferAttribute(A,g),a.fromBufferAttribute(A,w),l.fromBufferAttribute(A,p),o.add(c),a.add(c),l.add(c),A.setXYZ(g,o.x,o.y,o.z),A.setXYZ(w,a.x,a.y,a.z),A.setXYZ(p,l.x,l.y,l.z)}else for(let h=0,u=t.count;h<u;h+=3)i.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),r.fromBufferAttribute(t,h+2),c.subVectors(r,s),f.subVectors(i,s),c.cross(f),A.setXYZ(h+0,c.x,c.y,c.z),A.setXYZ(h+1,c.x,c.y,c.z),A.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),A.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,A=e.count;t<A;t++)AA.fromBufferAttribute(e,t),AA.normalize(),e.setXYZ(t,AA.x,AA.y,AA.z)}toNonIndexed(){function e(o,a){let l=o.array,c=o.itemSize,f=o.normalized,h=new l.constructor(a.length*c),u=0,g=0;for(let w=0,p=a.length;w<p;w++){o.isInterleavedBufferAttribute?u=a[w]*o.data.stride+o.offset:u=a[w]*c;for(let d=0;d<c;d++)h[g++]=l[u++]}return new Gt(h,c,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,A=this.index.array,i=this.attributes;for(let o in i){let a=i[o],l=e(a,A);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let a=[],l=s[o];for(let c=0,f=l.length;c<f;c++){let h=l[c],u=e(h,A);a.push(u)}t.morphAttributes[o]=a}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,a=r.length;o<a;o++){let l=r[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let a=this.parameters;for(let l in a)a[l]!==void 0&&(e[l]=a[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let A=this.attributes;for(let a in A){let l=A[a];e.data.attributes[a]=l.toJSON(e.data)}let i={},s=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],c=[];for(let f=0,h=l.length;f<h;f++){let u=l[f];c.push(u.toJSON(e.data))}c.length>0&&(i[a]=c,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let A=e.index;A!==null&&this.setIndex(A.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],f=s[l];for(let h=0,u=f.length;h<u;h++)c.push(f[h].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let f=r[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ef=new Ot,li=new Os,Vr=new fn,tf=new Y,Or=new Y,Xr=new Y,Yr=new Y,ul=new Y,Jr=new Y,Af=new Y,Hr=new Y,Yt=class extends dA{constructor(e=new qt,t=new LA){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,A=Object.keys(t);if(A.length>0){let i=t[A[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let A=this.geometry,i=A.attributes.position,s=A.morphAttributes.position,r=A.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){Jr.set(0,0,0);for(let a=0,l=s.length;a<l;a++){let c=o[a],f=s[a];c!==0&&(ul.fromBufferAttribute(f,e),r?Jr.addScaledVector(ul,c):Jr.addScaledVector(ul.sub(t),c))}t.add(Jr)}return t}raycast(e,t){let A=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(A.boundingSphere===null&&A.computeBoundingSphere(),Vr.copy(A.boundingSphere),Vr.applyMatrix4(s),li.copy(e.ray).recast(e.near),!(Vr.containsPoint(li.origin)===!1&&(li.intersectSphere(Vr,tf)===null||li.origin.distanceToSquared(tf)>(e.far-e.near)**2))&&(ef.copy(s).invert(),li.copy(e.ray).applyMatrix4(ef),!(A.boundingBox!==null&&li.intersectsBox(A.boundingBox)===!1)&&this._computeIntersections(e,t,li)))}_computeIntersections(e,t,A){let i,s=this.geometry,r=this.material,o=s.index,a=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,f=s.attributes.normal,h=s.groups,u=s.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,w=h.length;g<w;g++){let p=h[g],d=r[p.materialIndex],Q=Math.max(p.start,u.start),E=Math.min(o.count,Math.min(p.start+p.count,u.start+u.count));for(let M=Q,F=E;M<F;M+=3){let P=o.getX(M),V=o.getX(M+1),q=o.getX(M+2);i=qr(this,d,e,A,l,c,f,P,V,q),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,u.start),w=Math.min(o.count,u.start+u.count);for(let p=g,d=w;p<d;p+=3){let Q=o.getX(p),E=o.getX(p+1),M=o.getX(p+2);i=qr(this,r,e,A,l,c,f,Q,E,M),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(a!==void 0)if(Array.isArray(r))for(let g=0,w=h.length;g<w;g++){let p=h[g],d=r[p.materialIndex],Q=Math.max(p.start,u.start),E=Math.min(a.count,Math.min(p.start+p.count,u.start+u.count));for(let M=Q,F=E;M<F;M+=3){let P=M,V=M+1,q=M+2;i=qr(this,d,e,A,l,c,f,P,V,q),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,u.start),w=Math.min(a.count,u.start+u.count);for(let p=g,d=w;p<d;p+=3){let Q=p,E=p+1,M=p+2;i=qr(this,r,e,A,l,c,f,Q,E,M),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}};function Zu(n,e,t,A,i,s,r,o){let a;if(e.side===EA?a=A.intersectTriangle(r,s,i,!0,o):a=A.intersectTriangle(i,s,r,e.side===xn,o),a===null)return null;Hr.copy(o),Hr.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Hr);return l<t.near||l>t.far?null:{distance:l,point:Hr.clone(),object:n}}function qr(n,e,t,A,i,s,r,o,a,l){n.getVertexPosition(o,Or),n.getVertexPosition(a,Xr),n.getVertexPosition(l,Yr);let c=Zu(n,e,t,A,Or,Xr,Yr,Af);if(c){let f=new Y;On.getBarycoord(Af,Or,Xr,Yr,f),i&&(c.uv=On.getInterpolatedAttribute(i,o,a,l,f,new Le)),s&&(c.uv1=On.getInterpolatedAttribute(s,o,a,l,f,new Le)),r&&(c.normal=On.getInterpolatedAttribute(r,o,a,l,f,new Y),c.normal.dot(A.direction)>0&&c.normal.multiplyScalar(-1));let h={a:o,b:a,c:l,normal:new Y,materialIndex:0};On.getNormal(Or,Xr,Yr,h.normal),c.face=h,c.barycoord=f}return c}var hn=class n extends qt{constructor(e=1,t=1,A=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:A,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let a=[],l=[],c=[],f=[],h=0,u=0;g("z","y","x",-1,-1,A,t,e,r,s,0),g("z","y","x",1,-1,A,t,-e,r,s,1),g("x","z","y",1,1,e,A,t,i,r,2),g("x","z","y",1,-1,e,A,-t,i,r,3),g("x","y","z",1,-1,e,t,A,i,s,4),g("x","y","z",-1,-1,e,t,-A,i,s,5),this.setIndex(a),this.setAttribute("position",new Tt(l,3)),this.setAttribute("normal",new Tt(c,3)),this.setAttribute("uv",new Tt(f,2));function g(w,p,d,Q,E,M,F,P,V,q,x){let y=M/V,O=F/q,Ae=M/2,se=F/2,ce=P/2,he=V+1,de=q+1,Pe=0,fe=0,Ye=new Y;for(let je=0;je<de;je++){let Ke=je*O-se;for(let Mt=0;Mt<he;Mt++){let vt=Mt*y-Ae;Ye[w]=vt*Q,Ye[p]=Ke*E,Ye[d]=ce,l.push(Ye.x,Ye.y,Ye.z),Ye[w]=0,Ye[p]=0,Ye[d]=P>0?1:-1,c.push(Ye.x,Ye.y,Ye.z),f.push(Mt/V),f.push(1-je/q),Pe+=1}}for(let je=0;je<q;je++)for(let Ke=0;Ke<V;Ke++){let Mt=h+Ke+he*je,vt=h+Ke+he*(je+1),ft=h+(Ke+1)+he*(je+1),It=h+(Ke+1)+he*je;a.push(Mt,vt,It),a.push(vt,ft,It),fe+=6}o.addGroup(u,fe,x),u+=fe,h+=Pe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function xi(n){let e={};for(let t in n){e[t]={};for(let A in n[t]){let i=n[t][A];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][A]=null):e[t][A]=i.clone():Array.isArray(i)?e[t][A]=i.slice():e[t][A]=i}}return e}function pA(n){let e={};for(let t=0;t<n.length;t++){let A=xi(n[t]);for(let i in A)e[i]=A[i]}return e}function ju(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Gl(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ft.workingColorSpace}var Mr={clone:xi,merge:pA},Ku=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_u=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$t=class extends Jn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ku,this.fragmentShader=_u,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xi(e.uniforms),this.uniformsGroups=ju(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let A={};for(let i in this.extensions)this.extensions[i]===!0&&(A[i]=!0);return Object.keys(A).length>0&&(t.extensions=A),t}},Js=class extends dA{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ot,this.projectionMatrix=new Ot,this.projectionMatrixInverse=new Ot,this.coordinateSystem=nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Vn=new Y,nf=new Le,sf=new Le,uA=class extends Js{constructor(e=50,t=1,A=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=A,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=As*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ds*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return As*2*Math.atan(Math.tan(Ds*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,A){Vn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vn.x,Vn.y).multiplyScalar(-e/Vn.z),Vn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),A.set(Vn.x,Vn.y).multiplyScalar(-e/Vn.z)}getViewSize(e,t){return this.getViewBounds(e,nf,sf),t.subVectors(sf,nf)}setViewOffset(e,t,A,i,s,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=A,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ds*.5*this.fov)/this.zoom,A=2*t,i=this.aspect*A,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let a=r.fullWidth,l=r.fullHeight;s+=r.offsetX*i/a,t-=r.offsetY*A/l,i*=r.width/a,A*=r.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-A,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ji=-90,Ki=1,co=class extends dA{constructor(e,t,A){super(),this.type="CubeCamera",this.renderTarget=A,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new uA(ji,Ki,e,t);i.layers=this.layers,this.add(i);let s=new uA(ji,Ki,e,t);s.layers=this.layers,this.add(s);let r=new uA(ji,Ki,e,t);r.layers=this.layers,this.add(r);let o=new uA(ji,Ki,e,t);o.layers=this.layers,this.add(o);let a=new uA(ji,Ki,e,t);a.layers=this.layers,this.add(a);let l=new uA(ji,Ki,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[A,i,s,r,o,a]=t;for(let l of t)this.remove(l);if(e===nn)A.up.set(0,1,0),A.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===zs)A.up.set(0,-1,0),A.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:A,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,r,o,a,l,c]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let w=A.texture.generateMipmaps;A.texture.generateMipmaps=!1,e.setRenderTarget(A,0,i),e.render(t,s),e.setRenderTarget(A,1,i),e.render(t,r),e.setRenderTarget(A,2,i),e.render(t,o),e.setRenderTarget(A,3,i),e.render(t,a),e.setRenderTarget(A,4,i),e.render(t,l),A.texture.generateMipmaps=w,e.setRenderTarget(A,5,i),e.render(t,c),e.setRenderTarget(f,h,u),e.xr.enabled=g,A.texture.needsPMREMUpdate=!0}},Hs=class extends SA{constructor(e=[],t=Qi,A,i,s,r,o,a,l,c){super(e,t,A,i,s,r,o,a,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fo=class extends BA{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let A={width:e,height:e,depth:1},i=[A,A,A,A,A,A];this.texture=new Hs(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let A={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new hn(5,5,5),s=new $t({name:"CubemapFromEquirect",uniforms:xi(A.uniforms),vertexShader:A.vertexShader,fragmentShader:A.fragmentShader,side:EA,blending:rn});s.uniforms.tEquirect.value=t;let r=new Yt(i,s),o=t.minFilter;return t.minFilter===jn&&(t.minFilter=CA),new co(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,A=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,A,i);e.setRenderTarget(s)}},Qn=class extends dA{constructor(){super(),this.isGroup=!0,this.type="Group"}},$u={type:"move"},rs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let A of e.hand.values())this._getHandJoint(t,A)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,A){let i=null,s=null,r=null,o=this._targetRay,a=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let w of e.hand.values()){let p=t.getJointPose(w,A),d=this._getHandJoint(l,w);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let c=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=c.position.distanceTo(f.position),u=.02,g=.005;l.inputState.pinching&&h>u+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=u-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,A),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,A),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($u)))}return o!==null&&(o.visible=i!==null),a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let A=new Qn;A.matrixAutoUpdate=!1,A.visible=!1,e.joints[t.jointName]=A,e.add(A)}return e.joints[t.jointName]}};var Hn=class extends dA{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},qs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ro,this.updateRanges=[],this.version=0,this.uuid=cn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,A){e*=this.stride,A*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[A+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=cn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),A=new this.constructor(t,this.stride);return A.setUsage(this.usage),A}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=cn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},vA=new Y,qA=class n{constructor(e,t,A,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=A,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,A=this.data.count;t<A;t++)vA.fromBufferAttribute(this,t),vA.applyMatrix4(e),this.setXYZ(t,vA.x,vA.y,vA.z);return this}applyNormalMatrix(e){for(let t=0,A=this.count;t<A;t++)vA.fromBufferAttribute(this,t),vA.applyNormalMatrix(e),this.setXYZ(t,vA.x,vA.y,vA.z);return this}transformDirection(e){for(let t=0,A=this.count;t<A;t++)vA.fromBufferAttribute(this,t),vA.transformDirection(e),this.setXYZ(t,vA.x,vA.y,vA.z);return this}getComponent(e,t){let A=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(A=An(A,this.array)),A}setComponent(e,t,A){return this.normalized&&(A=Lt(A,this.array)),this.data.array[e*this.data.stride+this.offset+t]=A,this}setX(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=An(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=An(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=An(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=An(t,this.array)),t}setXY(e,t,A){return e=e*this.data.stride+this.offset,this.normalized&&(t=Lt(t,this.array),A=Lt(A,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=A,this}setXYZ(e,t,A,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Lt(t,this.array),A=Lt(A,this.array),i=Lt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=A,this.data.array[e+2]=i,this}setXYZW(e,t,A,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Lt(t,this.array),A=Lt(A,this.array),i=Lt(i,this.array),s=Lt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=A,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let A=0;A<this.count;A++){let i=A*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Gt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let A=0;A<this.count;A++){let i=A*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var dl=new Y,ed=new Y,td=new St,ln=class{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,A,i){return this.normal.set(e,t,A),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,A){let i=dl.subVectors(A,t).cross(ed.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let A=e.delta(dl),i=this.normal.dot(A);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(A,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),A=this.distanceToPoint(e.end);return t<0&&A>0||A<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let A=t||td.getNormalMatrix(e),i=this.coplanarPoint(dl).applyMatrix4(e),s=this.normal.applyMatrix3(A).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ci=new fn,Ad=new Le(.5,.5),Gr=new Y,os=class{constructor(e=new ln,t=new ln,A=new ln,i=new ln,s=new ln,r=new ln){this.planes=[e,t,A,i,s,r]}set(e,t,A,i,s,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(A),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(e){let t=this.planes;for(let A=0;A<6;A++)t[A].copy(e.planes[A]);return this}setFromProjectionMatrix(e,t=nn,A=!1){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],f=s[5],h=s[6],u=s[7],g=s[8],w=s[9],p=s[10],d=s[11],Q=s[12],E=s[13],M=s[14],F=s[15];if(i[0].setComponents(l-r,u-c,d-g,F-Q).normalize(),i[1].setComponents(l+r,u+c,d+g,F+Q).normalize(),i[2].setComponents(l+o,u+f,d+w,F+E).normalize(),i[3].setComponents(l-o,u-f,d-w,F-E).normalize(),A)i[4].setComponents(a,h,p,M).normalize(),i[5].setComponents(l-a,u-h,d-p,F-M).normalize();else if(i[4].setComponents(l-a,u-h,d-p,F-M).normalize(),t===nn)i[5].setComponents(l+a,u+h,d+p,F+M).normalize();else if(t===zs)i[5].setComponents(a,h,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ci.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ci.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ci)}intersectsSprite(e){ci.center.set(0,0,0);let t=Ad.distanceTo(e.center);return ci.radius=.7071067811865476+t,ci.applyMatrix4(e.matrixWorld),this.intersectsSphere(ci)}intersectsSphere(e){let t=this.planes,A=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(A)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let A=0;A<6;A++){let i=t[A];if(Gr.x=i.normal.x>0?e.max.x:e.min.x,Gr.y=i.normal.y>0?e.max.y:e.min.y,Gr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Gr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let A=0;A<6;A++)if(t[A].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Bn=class extends SA{constructor(e,t,A,i,s,r,o,a,l){super(e,t,A,i,s,r,o,a,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},gi=class extends SA{constructor(e,t,A=Kn,i,s,r,o=HA,a=HA,l,c=ts,f=1){if(c!==ts&&c!==ps)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,i,s,r,o,a,c,A,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new is(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Gs=class extends SA{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var mi=class n extends qt{constructor(e=1,t=1,A=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:A,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],f=[],h=[],u=[],g=0,w=[],p=A/2,d=0;Q(),r===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(c),this.setAttribute("position",new Tt(f,3)),this.setAttribute("normal",new Tt(h,3)),this.setAttribute("uv",new Tt(u,2));function Q(){let M=new Y,F=new Y,P=0,V=(t-e)/A;for(let q=0;q<=s;q++){let x=[],y=q/s,O=y*(t-e)+e;for(let Ae=0;Ae<=i;Ae++){let se=Ae/i,ce=se*a+o,he=Math.sin(ce),de=Math.cos(ce);F.x=O*he,F.y=-y*A+p,F.z=O*de,f.push(F.x,F.y,F.z),M.set(he,V,de).normalize(),h.push(M.x,M.y,M.z),u.push(se,1-y),x.push(g++)}w.push(x)}for(let q=0;q<i;q++)for(let x=0;x<s;x++){let y=w[x][q],O=w[x+1][q],Ae=w[x+1][q+1],se=w[x][q+1];(e>0||x!==0)&&(c.push(y,O,se),P+=3),(t>0||x!==s-1)&&(c.push(O,Ae,se),P+=3)}l.addGroup(d,P,0),d+=P}function E(M){let F=g,P=new Le,V=new Y,q=0,x=M===!0?e:t,y=M===!0?1:-1;for(let Ae=1;Ae<=i;Ae++)f.push(0,p*y,0),h.push(0,y,0),u.push(.5,.5),g++;let O=g;for(let Ae=0;Ae<=i;Ae++){let ce=Ae/i*a+o,he=Math.cos(ce),de=Math.sin(ce);V.x=x*de,V.y=p*y,V.z=x*he,f.push(V.x,V.y,V.z),h.push(0,y,0),P.x=he*.5+.5,P.y=de*.5*y+.5,u.push(P.x,P.y),g++}for(let Ae=0;Ae<i;Ae++){let se=F+Ae,ce=O+Ae;M===!0?c.push(ce,ce+1,se):c.push(ce+1,ce,se),q+=3}l.addGroup(d,q,M===!0?1:2),d+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ho=class n extends qt{constructor(e=[],t=[],A=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:A,detail:i};let s=[],r=[];o(i),l(A),c(),this.setAttribute("position",new Tt(s,3)),this.setAttribute("normal",new Tt(s.slice(),3)),this.setAttribute("uv",new Tt(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(Q){let E=new Y,M=new Y,F=new Y;for(let P=0;P<t.length;P+=3)u(t[P+0],E),u(t[P+1],M),u(t[P+2],F),a(E,M,F,Q)}function a(Q,E,M,F){let P=F+1,V=[];for(let q=0;q<=P;q++){V[q]=[];let x=Q.clone().lerp(M,q/P),y=E.clone().lerp(M,q/P),O=P-q;for(let Ae=0;Ae<=O;Ae++)Ae===0&&q===P?V[q][Ae]=x:V[q][Ae]=x.clone().lerp(y,Ae/O)}for(let q=0;q<P;q++)for(let x=0;x<2*(P-q)-1;x++){let y=Math.floor(x/2);x%2===0?(h(V[q][y+1]),h(V[q+1][y]),h(V[q][y])):(h(V[q][y+1]),h(V[q+1][y+1]),h(V[q+1][y]))}}function l(Q){let E=new Y;for(let M=0;M<s.length;M+=3)E.x=s[M+0],E.y=s[M+1],E.z=s[M+2],E.normalize().multiplyScalar(Q),s[M+0]=E.x,s[M+1]=E.y,s[M+2]=E.z}function c(){let Q=new Y;for(let E=0;E<s.length;E+=3){Q.x=s[E+0],Q.y=s[E+1],Q.z=s[E+2];let M=p(Q)/2/Math.PI+.5,F=d(Q)/Math.PI+.5;r.push(M,1-F)}g(),f()}function f(){for(let Q=0;Q<r.length;Q+=6){let E=r[Q+0],M=r[Q+2],F=r[Q+4],P=Math.max(E,M,F),V=Math.min(E,M,F);P>.9&&V<.1&&(E<.2&&(r[Q+0]+=1),M<.2&&(r[Q+2]+=1),F<.2&&(r[Q+4]+=1))}}function h(Q){s.push(Q.x,Q.y,Q.z)}function u(Q,E){let M=Q*3;E.x=e[M+0],E.y=e[M+1],E.z=e[M+2]}function g(){let Q=new Y,E=new Y,M=new Y,F=new Y,P=new Le,V=new Le,q=new Le;for(let x=0,y=0;x<s.length;x+=9,y+=6){Q.set(s[x+0],s[x+1],s[x+2]),E.set(s[x+3],s[x+4],s[x+5]),M.set(s[x+6],s[x+7],s[x+8]),P.set(r[y+0],r[y+1]),V.set(r[y+2],r[y+3]),q.set(r[y+4],r[y+5]),F.copy(Q).add(E).add(M).divideScalar(3);let O=p(F);w(P,y+0,Q,O),w(V,y+2,E,O),w(q,y+4,M,O)}}function w(Q,E,M,F){F<0&&Q.x===1&&(r[E]=Q.x-1),M.x===0&&M.z===0&&(r[E]=F/2/Math.PI+.5)}function p(Q){return Math.atan2(Q.z,-Q.x)}function d(Q){return Math.atan2(-Q.y,Math.sqrt(Q.x*Q.x+Q.z*Q.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},as=class n extends ho{constructor(e=1,t=0){let A=(1+Math.sqrt(5))/2,i=1/A,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-A,0,-i,A,0,i,-A,0,i,A,-i,-A,0,-i,A,0,i,-A,0,i,A,0,-A,0,-i,A,0,-i,-A,0,i,A,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var NA=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let A=this.getUtoTmapping(e);return this.getPoint(A,t)}getPoints(e=5){let t=[];for(let A=0;A<=e;A++)t.push(this.getPoint(A/e));return t}getSpacedPoints(e=5){let t=[];for(let A=0;A<=e;A++)t.push(this.getPointAt(A/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],A,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)A=this.getPoint(r/e),s+=A.distanceTo(i),t.push(s),i=A;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let A=this.getLengths(),i=0,s=A.length,r;t?r=t:r=e*A[s-1];let o=0,a=s-1,l;for(;o<=a;)if(i=Math.floor(o+(a-o)/2),l=A[i]-r,l<0)o=i+1;else if(l>0)a=i-1;else{a=i;break}if(i=a,A[i]===r)return i/(s-1);let c=A[i],h=A[i+1]-c,u=(r-c)/h;return(i+u)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let r=this.getPoint(i),o=this.getPoint(s),a=t||(r.isVector2?new Le:new Y);return a.copy(o).sub(r).normalize(),a}getTangentAt(e,t){let A=this.getUtoTmapping(e);return this.getTangent(A,t)}computeFrenetFrames(e,t=!1){let A=new Y,i=[],s=[],r=[],o=new Y,a=new Ot;for(let u=0;u<=e;u++){let g=u/e;i[u]=this.getTangentAt(g,new Y)}s[0]=new Y,r[0]=new Y;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),f=Math.abs(i[0].y),h=Math.abs(i[0].z);c<=l&&(l=c,A.set(1,0,0)),f<=l&&(l=f,A.set(0,1,0)),h<=l&&A.set(0,0,1),o.crossVectors(i[0],A).normalize(),s[0].crossVectors(i[0],o),r[0].crossVectors(i[0],s[0]);for(let u=1;u<=e;u++){if(s[u]=s[u-1].clone(),r[u]=r[u-1].clone(),o.crossVectors(i[u-1],i[u]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(bt(i[u-1].dot(i[u]),-1,1));s[u].applyMatrix4(a.makeRotationAxis(o,g))}r[u].crossVectors(i[u],s[u])}if(t===!0){let u=Math.acos(bt(s[0].dot(s[e]),-1,1));u/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(u=-u);for(let g=1;g<=e;g++)s[g].applyMatrix4(a.makeRotationAxis(i[g],u*g)),r[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ls=class extends NA{constructor(e=0,t=0,A=1,i=1,s=0,r=Math.PI*2,o=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=A,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=a}getPoint(e,t=new Le){let A=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(r?s=0:s=i),this.aClockwise===!0&&!r&&(s===i?s=-i:s=s-i);let o=this.aStartAngle+e*s,a=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=a-this.aX,u=l-this.aY;a=h*c-u*f+this.aX,l=h*f+u*c+this.aY}return A.set(a,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},uo=class extends ls{constructor(e,t,A,i,s,r){super(e,t,A,A,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}};function Zl(){let n=0,e=0,t=0,A=0;function i(s,r,o,a){n=s,e=o,t=-3*s+3*r-2*o-a,A=2*s-2*r+o+a}return{initCatmullRom:function(s,r,o,a,l){i(r,o,l*(o-s),l*(a-r))},initNonuniformCatmullRom:function(s,r,o,a,l,c,f){let h=(r-s)/l-(o-s)/(l+c)+(o-r)/c,u=(o-r)/c-(a-r)/(c+f)+(a-o)/f;h*=c,u*=c,i(r,o,h,u)},calc:function(s){let r=s*s,o=r*s;return n+e*s+t*r+A*o}}}var Zr=new Y,pl=new Zl,gl=new Zl,ml=new Zl,GA=class extends NA{constructor(e=[],t=!1,A="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=A,this.tension=i}getPoint(e,t=new Y){let A=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,o=Math.floor(r),a=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:a===0&&o===s-1&&(o=s-2,a=1);let l,c;this.closed||o>0?l=i[(o-1)%s]:(Zr.subVectors(i[0],i[1]).add(i[0]),l=Zr);let f=i[o%s],h=i[(o+1)%s];if(this.closed||o+2<s?c=i[(o+2)%s]:(Zr.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=Zr),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),u),w=Math.pow(f.distanceToSquared(h),u),p=Math.pow(h.distanceToSquared(c),u);w<1e-4&&(w=1),g<1e-4&&(g=w),p<1e-4&&(p=w),pl.initNonuniformCatmullRom(l.x,f.x,h.x,c.x,g,w,p),gl.initNonuniformCatmullRom(l.y,f.y,h.y,c.y,g,w,p),ml.initNonuniformCatmullRom(l.z,f.z,h.z,c.z,g,w,p)}else this.curveType==="catmullrom"&&(pl.initCatmullRom(l.x,f.x,h.x,c.x,this.tension),gl.initCatmullRom(l.y,f.y,h.y,c.y,this.tension),ml.initCatmullRom(l.z,f.z,h.z,c.z,this.tension));return A.set(pl.calc(a),gl.calc(a),ml.calc(a)),A}copy(e){super.copy(e),this.points=[];for(let t=0,A=e.points.length;t<A;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,A=this.points.length;t<A;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,A=e.points.length;t<A;t++){let i=e.points[t];this.points.push(new Y().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function rf(n,e,t,A,i){let s=(A-e)*.5,r=(i-t)*.5,o=n*n,a=n*o;return(2*t-2*A+s+r)*a+(-3*t+3*A-2*s-r)*o+s*n+t}function nd(n,e){let t=1-n;return t*t*e}function id(n,e){return 2*(1-n)*n*e}function sd(n,e){return n*n*e}function Fs(n,e,t,A){return nd(n,e)+id(n,t)+sd(n,A)}function rd(n,e){let t=1-n;return t*t*t*e}function od(n,e){let t=1-n;return 3*t*t*n*e}function ad(n,e){return 3*(1-n)*n*n*e}function ld(n,e){return n*n*n*e}function Ls(n,e,t,A,i){return rd(n,e)+od(n,t)+ad(n,A)+ld(n,i)}var Zs=class extends NA{constructor(e=new Le,t=new Le,A=new Le,i=new Le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=A,this.v3=i}getPoint(e,t=new Le){let A=t,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return A.set(Ls(e,i.x,s.x,r.x,o.x),Ls(e,i.y,s.y,r.y,o.y)),A}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},po=class extends NA{constructor(e=new Y,t=new Y,A=new Y,i=new Y){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=A,this.v3=i}getPoint(e,t=new Y){let A=t,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return A.set(Ls(e,i.x,s.x,r.x,o.x),Ls(e,i.y,s.y,r.y,o.y),Ls(e,i.z,s.z,r.z,o.z)),A}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},js=class extends NA{constructor(e=new Le,t=new Le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Le){let A=t;return e===1?A.copy(this.v2):(A.copy(this.v2).sub(this.v1),A.multiplyScalar(e).add(this.v1)),A}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},go=class extends NA{constructor(e=new Y,t=new Y){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new Y){let A=t;return e===1?A.copy(this.v2):(A.copy(this.v2).sub(this.v1),A.multiplyScalar(e).add(this.v1)),A}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Y){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ks=class extends NA{constructor(e=new Le,t=new Le,A=new Le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=A}getPoint(e,t=new Le){let A=t,i=this.v0,s=this.v1,r=this.v2;return A.set(Fs(e,i.x,s.x,r.x),Fs(e,i.y,s.y,r.y)),A}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_s=class extends NA{constructor(e=new Y,t=new Y,A=new Y){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=A}getPoint(e,t=new Y){let A=t,i=this.v0,s=this.v1,r=this.v2;return A.set(Fs(e,i.x,s.x,r.x),Fs(e,i.y,s.y,r.y),Fs(e,i.z,s.z,r.z)),A}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$s=class extends NA{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Le){let A=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),o=s-r,a=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],f=i[r>i.length-3?i.length-1:r+2];return A.set(rf(o,a.x,l.x,c.x,f.x),rf(o,a.y,l.y,c.y,f.y)),A}copy(e){super.copy(e),this.points=[];for(let t=0,A=e.points.length;t<A;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,A=this.points.length;t<A;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,A=e.points.length;t<A;t++){let i=e.points[t];this.points.push(new Le().fromArray(i))}return this}},mo=Object.freeze({__proto__:null,ArcCurve:uo,CatmullRomCurve3:GA,CubicBezierCurve:Zs,CubicBezierCurve3:po,EllipseCurve:ls,LineCurve:js,LineCurve3:go,QuadraticBezierCurve:Ks,QuadraticBezierCurve3:_s,SplineCurve:$s}),wo=class extends NA{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let A=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new mo[A](t,e))}return this}getPoint(e,t){let A=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=A){let r=i[s]-A,o=this.curves[s],a=o.getLength(),l=a===0?0:1-r/a;return o.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let A=0,i=this.curves.length;A<i;A++)t+=this.curves[A].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let A=0;A<=e;A++)t.push(this.getPoint(A/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],A;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],o=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,a=r.getPoints(o);for(let l=0;l<a.length;l++){let c=a[l];A&&A.equals(c)||(t.push(c),A=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,A=e.curves.length;t<A;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,A=this.curves.length;t<A;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,A=e.curves.length;t<A;t++){let i=e.curves[t];this.curves.push(new mo[i.type]().fromJSON(i))}return this}},er=class extends wo{constructor(e){super(),this.type="Path",this.currentPoint=new Le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,A=e.length;t<A;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let A=new js(this.currentPoint.clone(),new Le(e,t));return this.curves.push(A),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,A,i){let s=new Ks(this.currentPoint.clone(),new Le(e,t),new Le(A,i));return this.curves.push(s),this.currentPoint.set(A,i),this}bezierCurveTo(e,t,A,i,s,r){let o=new Zs(this.currentPoint.clone(),new Le(e,t),new Le(A,i),new Le(s,r));return this.curves.push(o),this.currentPoint.set(s,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),A=new $s(t);return this.curves.push(A),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,A,i,s,r){let o=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(e+o,t+a,A,i,s,r),this}absarc(e,t,A,i,s,r){return this.absellipse(e,t,A,A,i,s,r),this}ellipse(e,t,A,i,s,r,o,a){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+l,t+c,A,i,s,r,o,a),this}absellipse(e,t,A,i,s,r,o,a){let l=new ls(e,t,A,i,s,r,o,a);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Kt=class extends er{constructor(e){super(e),this.uuid=cn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let A=0,i=this.holes.length;A<i;A++)t[A]=this.holes[A].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,A=e.holes.length;t<A;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,A=this.holes.length;t<A;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,A=e.holes.length;t<A;t++){let i=e.holes[t];this.holes.push(new er().fromJSON(i))}return this}};function cd(n,e,t=2){let A=e&&e.length,i=A?e[0]*t:n.length,s=rh(n,0,i,t,!0),r=[];if(!s||s.next===s.prev)return r;let o,a,l;if(A&&(s=pd(n,e,s,t)),n.length>80*t){o=1/0,a=1/0;let c=-1/0,f=-1/0;for(let h=t;h<i;h+=t){let u=n[h],g=n[h+1];u<o&&(o=u),g<a&&(a=g),u>c&&(c=u),g>f&&(f=g)}l=Math.max(c-o,f-a),l=l!==0?32767/l:0}return tr(s,r,t,o,a,l,0),r}function rh(n,e,t,A,i){let s;if(i===xd(n,e,t,A)>0)for(let r=e;r<t;r+=A)s=of(r/A|0,n[r],n[r+1],s);else for(let r=t-A;r>=e;r-=A)s=of(r/A|0,n[r],n[r+1],s);return s&&cs(s,s.next)&&(nr(s),s=s.next),s}function wi(n,e){if(!n)return n;e||(e=n);let t=n,A;do if(A=!1,!t.steiner&&(cs(t,t.next)||jt(t.prev,t,t.next)===0)){if(nr(t),t=e=t.prev,t===t.next)break;A=!0}else t=t.next;while(A||t!==e);return e}function tr(n,e,t,A,i,s,r){if(!n)return;!r&&s&&vd(n,A,i,s);let o=n;for(;n.prev!==n.next;){let a=n.prev,l=n.next;if(s?hd(n,A,i,s):fd(n)){e.push(a.i,n.i,l.i),nr(n),n=l.next,o=l.next;continue}if(n=l,n===o){r?r===1?(n=ud(wi(n),e),tr(n,e,t,A,i,s,2)):r===2&&dd(n,e,t,A,i,s):tr(wi(n),e,t,A,i,s,1);break}}}function fd(n){let e=n.prev,t=n,A=n.next;if(jt(e,t,A)>=0)return!1;let i=e.x,s=t.x,r=A.x,o=e.y,a=t.y,l=A.y,c=Math.min(i,s,r),f=Math.min(o,a,l),h=Math.max(i,s,r),u=Math.max(o,a,l),g=A.next;for(;g!==e;){if(g.x>=c&&g.x<=h&&g.y>=f&&g.y<=u&&Rs(i,o,s,a,r,l,g.x,g.y)&&jt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function hd(n,e,t,A){let i=n.prev,s=n,r=n.next;if(jt(i,s,r)>=0)return!1;let o=i.x,a=s.x,l=r.x,c=i.y,f=s.y,h=r.y,u=Math.min(o,a,l),g=Math.min(c,f,h),w=Math.max(o,a,l),p=Math.max(c,f,h),d=Ql(u,g,e,t,A),Q=Ql(w,p,e,t,A),E=n.prevZ,M=n.nextZ;for(;E&&E.z>=d&&M&&M.z<=Q;){if(E.x>=u&&E.x<=w&&E.y>=g&&E.y<=p&&E!==i&&E!==r&&Rs(o,c,a,f,l,h,E.x,E.y)&&jt(E.prev,E,E.next)>=0||(E=E.prevZ,M.x>=u&&M.x<=w&&M.y>=g&&M.y<=p&&M!==i&&M!==r&&Rs(o,c,a,f,l,h,M.x,M.y)&&jt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;E&&E.z>=d;){if(E.x>=u&&E.x<=w&&E.y>=g&&E.y<=p&&E!==i&&E!==r&&Rs(o,c,a,f,l,h,E.x,E.y)&&jt(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;M&&M.z<=Q;){if(M.x>=u&&M.x<=w&&M.y>=g&&M.y<=p&&M!==i&&M!==r&&Rs(o,c,a,f,l,h,M.x,M.y)&&jt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function ud(n,e){let t=n;do{let A=t.prev,i=t.next.next;!cs(A,i)&&ah(A,t,t.next,i)&&Ar(A,i)&&Ar(i,A)&&(e.push(A.i,t.i,i.i),nr(t),nr(t.next),t=n=i),t=t.next}while(t!==n);return wi(t)}function dd(n,e,t,A,i,s){let r=n;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&yd(r,o)){let a=lh(r,o);r=wi(r,r.next),a=wi(a,a.next),tr(r,e,t,A,i,s,0),tr(a,e,t,A,i,s,0);return}o=o.next}r=r.next}while(r!==n)}function pd(n,e,t,A){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s]*A,a=s<r-1?e[s+1]*A:n.length,l=rh(n,o,a,A,!1);l===l.next&&(l.steiner=!0),i.push(Ed(l))}i.sort(gd);for(let s=0;s<i.length;s++)t=md(i[s],t);return t}function gd(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let A=(n.next.y-n.y)/(n.next.x-n.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=A-i}return t}function md(n,e){let t=wd(n,e);if(!t)return e;let A=lh(t,n);return wi(A,A.next),wi(t,t.next)}function wd(n,e){let t=e,A=n.x,i=n.y,s=-1/0,r;if(cs(n,t))return t;do{if(cs(n,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let f=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=A&&f>s&&(s=f,r=t.x<t.next.x?t:t.next,f===A))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,a=r.x,l=r.y,c=1/0;t=r;do{if(A>=t.x&&t.x>=a&&A!==t.x&&oh(i<l?A:s,i,a,l,i<l?s:A,i,t.x,t.y)){let f=Math.abs(i-t.y)/(A-t.x);Ar(t,n)&&(f<c||f===c&&(t.x>r.x||t.x===r.x&&Md(r,t)))&&(r=t,c=f)}t=t.next}while(t!==o);return r}function Md(n,e){return jt(n.prev,n,e.prev)<0&&jt(e.next,n,n.next)<0}function vd(n,e,t,A){let i=n;do i.z===0&&(i.z=Ql(i.x,i.y,e,t,A)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==n);i.prevZ.nextZ=null,i.prevZ=null,Id(i)}function Id(n){let e,t=1;do{let A=n,i;n=null;let s=null;for(e=0;A;){e++;let r=A,o=0;for(let l=0;l<t&&(o++,r=r.nextZ,!!r);l++);let a=t;for(;o>0||a>0&&r;)o!==0&&(a===0||!r||A.z<=r.z)?(i=A,A=A.nextZ,o--):(i=r,r=r.nextZ,a--),s?s.nextZ=i:n=i,i.prevZ=s,s=i;A=r}s.nextZ=null,t*=2}while(e>1);return n}function Ql(n,e,t,A,i){return n=(n-t)*i|0,e=(e-A)*i|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Ed(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function oh(n,e,t,A,i,s,r,o){return(i-r)*(e-o)>=(n-r)*(s-o)&&(n-r)*(A-o)>=(t-r)*(e-o)&&(t-r)*(s-o)>=(i-r)*(A-o)}function Rs(n,e,t,A,i,s,r,o){return!(n===r&&e===o)&&oh(n,e,t,A,i,s,r,o)}function yd(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Qd(n,e)&&(Ar(n,e)&&Ar(e,n)&&bd(n,e)&&(jt(n.prev,n,e.prev)||jt(n,e.prev,e))||cs(n,e)&&jt(n.prev,n,n.next)>0&&jt(e.prev,e,e.next)>0)}function jt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function cs(n,e){return n.x===e.x&&n.y===e.y}function ah(n,e,t,A){let i=Kr(jt(n,e,t)),s=Kr(jt(n,e,A)),r=Kr(jt(t,A,n)),o=Kr(jt(t,A,e));return!!(i!==s&&r!==o||i===0&&jr(n,t,e)||s===0&&jr(n,A,e)||r===0&&jr(t,n,A)||o===0&&jr(t,e,A))}function jr(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Kr(n){return n>0?1:n<0?-1:0}function Qd(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&ah(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ar(n,e){return jt(n.prev,n,n.next)<0?jt(n,e,n.next)>=0&&jt(n,n.prev,e)>=0:jt(n,e,n.prev)<0||jt(n,n.next,e)<0}function bd(n,e){let t=n,A=!1,i=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(A=!A),t=t.next;while(t!==n);return A}function lh(n,e){let t=bl(n.i,n.x,n.y),A=bl(e.i,e.x,e.y),i=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=i,i.prev=t,A.next=t,t.prev=A,s.next=A,A.prev=s,A}function of(n,e,t,A){let i=bl(n,e,t);return A?(i.next=A.next,i.prev=A,A.next.prev=i,A.next=i):(i.prev=i,i.next=i),i}function nr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function bl(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function xd(n,e,t,A){let i=0;for(let s=e,r=t-A;s<t;s+=A)i+=(n[r]-n[s])*(n[s+1]+n[r+1]),r=s;return i}var xl=class{static triangulate(e,t,A=2){return cd(e,t,A)}},hi=class n{static area(e){let t=e.length,A=0;for(let i=t-1,s=0;s<t;i=s++)A+=e[i].x*e[s].y-e[s].x*e[i].y;return A*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let A=[],i=[],s=[];af(e),lf(A,e);let r=e.length;t.forEach(af);for(let a=0;a<t.length;a++)i.push(r),r+=t[a].length,lf(A,t[a]);let o=xl.triangulate(A,i);for(let a=0;a<o.length;a+=3)s.push(o.slice(a,a+3));return s}};function af(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function lf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var nA=class n extends qt{constructor(e=new Kt([new Le(.5,.5),new Le(-.5,.5),new Le(-.5,-.5),new Le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let A=this,i=[],s=[];for(let o=0,a=e.length;o<a;o++){let l=e[o];r(l)}this.setAttribute("position",new Tt(i,3)),this.setAttribute("uv",new Tt(s,2)),this.computeVertexNormals();function r(o){let a=[],l=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:u-.1,w=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,Q=t.UVGenerator!==void 0?t.UVGenerator:Cd,E,M=!1,F,P,V,q;d&&(E=d.getSpacedPoints(c),M=!0,h=!1,F=d.computeFrenetFrames(c,!1),P=new Y,V=new Y,q=new Y),h||(p=0,u=0,g=0,w=0);let x=o.extractPoints(l),y=x.shape,O=x.holes;if(!hi.isClockWise(y)){y=y.reverse();for(let be=0,le=O.length;be<le;be++){let ie=O[be];hi.isClockWise(ie)&&(O[be]=ie.reverse())}}function se(be){let ie=10000000000000001e-36,Qe=be[0];for(let ze=1;ze<=be.length;ze++){let Ce=ze%be.length,Re=be[Ce],ut=Re.x-Qe.x,mt=Re.y-Qe.y,R=ut*ut+mt*mt,v=Math.max(Math.abs(Re.x),Math.abs(Re.y),Math.abs(Qe.x),Math.abs(Qe.y)),ee=ie*v*v;if(R<=ee){be.splice(Ce,1),ze--;continue}Qe=Re}}se(y),O.forEach(se);let ce=O.length,he=y;for(let be=0;be<ce;be++){let le=O[be];y=y.concat(le)}function de(be,le,ie){return le||console.error("THREE.ExtrudeGeometry: vec does not exist"),be.clone().addScaledVector(le,ie)}let Pe=y.length;function fe(be,le,ie){let Qe,ze,Ce,Re=be.x-le.x,ut=be.y-le.y,mt=ie.x-be.x,R=ie.y-be.y,v=Re*Re+ut*ut,ee=Re*R-ut*mt;if(Math.abs(ee)>Number.EPSILON){let pe=Math.sqrt(v),Be=Math.sqrt(mt*mt+R*R),ve=le.x-ut/pe,rt=le.y+Re/pe,ke=ie.x-R/Be,b=ie.y+mt/Be,J=((ke-ve)*R-(b-rt)*mt)/(Re*R-ut*mt);Qe=ve+Re*J-be.x,ze=rt+ut*J-be.y;let D=Qe*Qe+ze*ze;if(D<=2)return new Le(Qe,ze);Ce=Math.sqrt(D/2)}else{let pe=!1;Re>Number.EPSILON?mt>Number.EPSILON&&(pe=!0):Re<-Number.EPSILON?mt<-Number.EPSILON&&(pe=!0):Math.sign(ut)===Math.sign(R)&&(pe=!0),pe?(Qe=-ut,ze=Re,Ce=Math.sqrt(v)):(Qe=Re,ze=ut,Ce=Math.sqrt(v/2))}return new Le(Qe/Ce,ze/Ce)}let Ye=[];for(let be=0,le=he.length,ie=le-1,Qe=be+1;be<le;be++,ie++,Qe++)ie===le&&(ie=0),Qe===le&&(Qe=0),Ye[be]=fe(he[be],he[ie],he[Qe]);let je=[],Ke,Mt=Ye.concat();for(let be=0,le=ce;be<le;be++){let ie=O[be];Ke=[];for(let Qe=0,ze=ie.length,Ce=ze-1,Re=Qe+1;Qe<ze;Qe++,Ce++,Re++)Ce===ze&&(Ce=0),Re===ze&&(Re=0),Ke[Qe]=fe(ie[Qe],ie[Ce],ie[Re]);je.push(Ke),Mt=Mt.concat(Ke)}let vt;if(p===0)vt=hi.triangulateShape(he,O);else{let be=[],le=[];for(let ie=0;ie<p;ie++){let Qe=ie/p,ze=u*Math.cos(Qe*Math.PI/2),Ce=g*Math.sin(Qe*Math.PI/2)+w;for(let Re=0,ut=he.length;Re<ut;Re++){let mt=de(he[Re],Ye[Re],Ce);re(mt.x,mt.y,-ze),Qe===0&&be.push(mt)}for(let Re=0,ut=ce;Re<ut;Re++){let mt=O[Re];Ke=je[Re];let R=[];for(let v=0,ee=mt.length;v<ee;v++){let pe=de(mt[v],Ke[v],Ce);re(pe.x,pe.y,-ze),Qe===0&&R.push(pe)}Qe===0&&le.push(R)}}vt=hi.triangulateShape(be,le)}let ft=vt.length,It=g+w;for(let be=0;be<Pe;be++){let le=h?de(y[be],Mt[be],It):y[be];M?(V.copy(F.normals[0]).multiplyScalar(le.x),P.copy(F.binormals[0]).multiplyScalar(le.y),q.copy(E[0]).add(V).add(P),re(q.x,q.y,q.z)):re(le.x,le.y,0)}for(let be=1;be<=c;be++)for(let le=0;le<Pe;le++){let ie=h?de(y[le],Mt[le],It):y[le];M?(V.copy(F.normals[be]).multiplyScalar(ie.x),P.copy(F.binormals[be]).multiplyScalar(ie.y),q.copy(E[be]).add(V).add(P),re(q.x,q.y,q.z)):re(ie.x,ie.y,f/c*be)}for(let be=p-1;be>=0;be--){let le=be/p,ie=u*Math.cos(le*Math.PI/2),Qe=g*Math.sin(le*Math.PI/2)+w;for(let ze=0,Ce=he.length;ze<Ce;ze++){let Re=de(he[ze],Ye[ze],Qe);re(Re.x,Re.y,f+ie)}for(let ze=0,Ce=O.length;ze<Ce;ze++){let Re=O[ze];Ke=je[ze];for(let ut=0,mt=Re.length;ut<mt;ut++){let R=de(Re[ut],Ke[ut],Qe);M?re(R.x,R.y+E[c-1].y,E[c-1].x+ie):re(R.x,R.y,f+ie)}}}ye(),Te();function ye(){let be=i.length/3;if(h){let le=0,ie=Pe*le;for(let Qe=0;Qe<ft;Qe++){let ze=vt[Qe];Me(ze[2]+ie,ze[1]+ie,ze[0]+ie)}le=c+p*2,ie=Pe*le;for(let Qe=0;Qe<ft;Qe++){let ze=vt[Qe];Me(ze[0]+ie,ze[1]+ie,ze[2]+ie)}}else{for(let le=0;le<ft;le++){let ie=vt[le];Me(ie[2],ie[1],ie[0])}for(let le=0;le<ft;le++){let ie=vt[le];Me(ie[0]+Pe*c,ie[1]+Pe*c,ie[2]+Pe*c)}}A.addGroup(be,i.length/3-be,0)}function Te(){let be=i.length/3,le=0;nt(he,le),le+=he.length;for(let ie=0,Qe=O.length;ie<Qe;ie++){let ze=O[ie];nt(ze,le),le+=ze.length}A.addGroup(be,i.length/3-be,1)}function nt(be,le){let ie=be.length;for(;--ie>=0;){let Qe=ie,ze=ie-1;ze<0&&(ze=be.length-1);for(let Ce=0,Re=c+p*2;Ce<Re;Ce++){let ut=Pe*Ce,mt=Pe*(Ce+1),R=le+Qe+ut,v=le+ze+ut,ee=le+ze+mt,pe=le+Qe+mt;Fe(R,v,ee,pe)}}}function re(be,le,ie){a.push(be),a.push(le),a.push(ie)}function Me(be,le,ie){lt(be),lt(le),lt(ie);let Qe=i.length/3,ze=Q.generateTopUV(A,i,Qe-3,Qe-2,Qe-1);L(ze[0]),L(ze[1]),L(ze[2])}function Fe(be,le,ie,Qe){lt(be),lt(le),lt(Qe),lt(le),lt(ie),lt(Qe);let ze=i.length/3,Ce=Q.generateSideWallUV(A,i,ze-6,ze-3,ze-2,ze-1);L(Ce[0]),L(Ce[1]),L(Ce[3]),L(Ce[1]),L(Ce[2]),L(Ce[3])}function lt(be){i.push(a[be*3+0]),i.push(a[be*3+1]),i.push(a[be*3+2])}function L(be){s.push(be.x),s.push(be.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,A=this.parameters.options;return Sd(t,A,e)}static fromJSON(e,t){let A=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];A.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new mo[i.type]().fromJSON(i)),new n(A,e.options)}},Cd={generateTopUV:function(n,e,t,A,i){let s=e[t*3],r=e[t*3+1],o=e[A*3],a=e[A*3+1],l=e[i*3],c=e[i*3+1];return[new Le(s,r),new Le(o,a),new Le(l,c)]},generateSideWallUV:function(n,e,t,A,i,s){let r=e[t*3],o=e[t*3+1],a=e[t*3+2],l=e[A*3],c=e[A*3+1],f=e[A*3+2],h=e[i*3],u=e[i*3+1],g=e[i*3+2],w=e[s*3],p=e[s*3+1],d=e[s*3+2];return Math.abs(o-c)<Math.abs(r-l)?[new Le(r,1-a),new Le(l,1-f),new Le(h,1-g),new Le(w,1-d)]:[new Le(o,1-a),new Le(c,1-f),new Le(u,1-g),new Le(p,1-d)]}};function Sd(n,e,t){if(t.shapes=[],Array.isArray(n))for(let A=0,i=n.length;A<i;A++){let s=n[A];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var fs=class n extends qt{constructor(e=[new Le(0,-.5),new Le(.5,0),new Le(0,.5)],t=12,A=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:A,phiLength:i},t=Math.floor(t),i=bt(i,0,Math.PI*2);let s=[],r=[],o=[],a=[],l=[],c=1/t,f=new Y,h=new Le,u=new Y,g=new Y,w=new Y,p=0,d=0;for(let Q=0;Q<=e.length-1;Q++)switch(Q){case 0:p=e[Q+1].x-e[Q].x,d=e[Q+1].y-e[Q].y,u.x=d*1,u.y=-p,u.z=d*0,w.copy(u),u.normalize(),a.push(u.x,u.y,u.z);break;case e.length-1:a.push(w.x,w.y,w.z);break;default:p=e[Q+1].x-e[Q].x,d=e[Q+1].y-e[Q].y,u.x=d*1,u.y=-p,u.z=d*0,g.copy(u),u.x+=w.x,u.y+=w.y,u.z+=w.z,u.normalize(),a.push(u.x,u.y,u.z),w.copy(g)}for(let Q=0;Q<=t;Q++){let E=A+Q*c*i,M=Math.sin(E),F=Math.cos(E);for(let P=0;P<=e.length-1;P++){f.x=e[P].x*M,f.y=e[P].y,f.z=e[P].x*F,r.push(f.x,f.y,f.z),h.x=Q/t,h.y=P/(e.length-1),o.push(h.x,h.y);let V=a[3*P+0]*M,q=a[3*P+1],x=a[3*P+0]*F;l.push(V,q,x)}}for(let Q=0;Q<t;Q++)for(let E=0;E<e.length-1;E++){let M=E+Q*e.length,F=M,P=M+e.length,V=M+e.length+1,q=M+1;s.push(F,P,q),s.push(V,q,P)}this.setIndex(s),this.setAttribute("position",new Tt(r,3)),this.setAttribute("uv",new Tt(o,2)),this.setAttribute("normal",new Tt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var kA=class n extends qt{constructor(e=1,t=1,A=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:A,heightSegments:i};let s=e/2,r=t/2,o=Math.floor(A),a=Math.floor(i),l=o+1,c=a+1,f=e/o,h=t/a,u=[],g=[],w=[],p=[];for(let d=0;d<c;d++){let Q=d*h-r;for(let E=0;E<l;E++){let M=E*f-s;g.push(M,-Q,0),w.push(0,0,1),p.push(E/o),p.push(1-d/a)}}for(let d=0;d<a;d++)for(let Q=0;Q<o;Q++){let E=Q+l*d,M=Q+l*(d+1),F=Q+1+l*(d+1),P=Q+1+l*d;u.push(E,M,P),u.push(M,F,P)}this.setIndex(u),this.setAttribute("position",new Tt(g,3)),this.setAttribute("normal",new Tt(w,3)),this.setAttribute("uv",new Tt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var ir=class n extends qt{constructor(e=1,t=32,A=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:A,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),A=Math.max(2,Math.floor(A));let a=Math.min(r+o,Math.PI),l=0,c=[],f=new Y,h=new Y,u=[],g=[],w=[],p=[];for(let d=0;d<=A;d++){let Q=[],E=d/A,M=0;d===0&&r===0?M=.5/t:d===A&&a===Math.PI&&(M=-.5/t);for(let F=0;F<=t;F++){let P=F/t;f.x=-e*Math.cos(i+P*s)*Math.sin(r+E*o),f.y=e*Math.cos(r+E*o),f.z=e*Math.sin(i+P*s)*Math.sin(r+E*o),g.push(f.x,f.y,f.z),h.copy(f).normalize(),w.push(h.x,h.y,h.z),p.push(P+M,1-E),Q.push(l++)}c.push(Q)}for(let d=0;d<A;d++)for(let Q=0;Q<t;Q++){let E=c[d][Q+1],M=c[d][Q],F=c[d+1][Q],P=c[d+1][Q+1];(d!==0||r>0)&&u.push(E,M,P),(d!==A-1||a<Math.PI)&&u.push(M,F,P)}this.setIndex(u),this.setAttribute("position",new Tt(g,3)),this.setAttribute("normal",new Tt(w,3)),this.setAttribute("uv",new Tt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Mi=class n extends qt{constructor(e=1,t=.4,A=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:A,tubularSegments:i,arc:s},A=Math.floor(A),i=Math.floor(i);let r=[],o=[],a=[],l=[],c=new Y,f=new Y,h=new Y;for(let u=0;u<=A;u++)for(let g=0;g<=i;g++){let w=g/i*s,p=u/A*Math.PI*2;f.x=(e+t*Math.cos(p))*Math.cos(w),f.y=(e+t*Math.cos(p))*Math.sin(w),f.z=t*Math.sin(p),o.push(f.x,f.y,f.z),c.x=e*Math.cos(w),c.y=e*Math.sin(w),h.subVectors(f,c).normalize(),a.push(h.x,h.y,h.z),l.push(g/i),l.push(u/A)}for(let u=1;u<=A;u++)for(let g=1;g<=i;g++){let w=(i+1)*u+g-1,p=(i+1)*(u-1)+g-1,d=(i+1)*(u-1)+g,Q=(i+1)*u+g;r.push(w,p,Q),r.push(p,d,Q)}this.setIndex(r),this.setAttribute("position",new Tt(o,3)),this.setAttribute("normal",new Tt(a,3)),this.setAttribute("uv",new Tt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var vi=class n extends qt{constructor(e=new _s(new Y(-1,-1,0),new Y(-1,1,0),new Y(1,1,0)),t=64,A=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:A,radialSegments:i,closed:s};let r=e.computeFrenetFrames(t,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let o=new Y,a=new Y,l=new Le,c=new Y,f=[],h=[],u=[],g=[];w(),this.setIndex(g),this.setAttribute("position",new Tt(f,3)),this.setAttribute("normal",new Tt(h,3)),this.setAttribute("uv",new Tt(u,2));function w(){for(let E=0;E<t;E++)p(E);p(s===!1?t:0),Q(),d()}function p(E){c=e.getPointAt(E/t,c);let M=r.normals[E],F=r.binormals[E];for(let P=0;P<=i;P++){let V=P/i*Math.PI*2,q=Math.sin(V),x=-Math.cos(V);a.x=x*M.x+q*F.x,a.y=x*M.y+q*F.y,a.z=x*M.z+q*F.z,a.normalize(),h.push(a.x,a.y,a.z),o.x=c.x+A*a.x,o.y=c.y+A*a.y,o.z=c.z+A*a.z,f.push(o.x,o.y,o.z)}}function d(){for(let E=1;E<=t;E++)for(let M=1;M<=i;M++){let F=(i+1)*(E-1)+(M-1),P=(i+1)*E+(M-1),V=(i+1)*E+M,q=(i+1)*(E-1)+M;g.push(F,P,q),g.push(P,V,q)}}function Q(){for(let E=0;E<=t;E++)for(let M=0;M<=i;M++)l.x=E/t,l.y=M/i,u.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new mo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},sr=class extends qt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],A=new Set,i=new Y,s=new Y;if(e.index!==null){let r=e.attributes.position,o=e.index,a=e.groups;a.length===0&&(a=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,c=a.length;l<c;++l){let f=a[l],h=f.start,u=f.count;for(let g=h,w=h+u;g<w;g+=3)for(let p=0;p<3;p++){let d=o.getX(g+p),Q=o.getX(g+(p+1)%3);i.fromBufferAttribute(r,d),s.fromBufferAttribute(r,Q),cf(i,s,A)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{let r=e.attributes.position;for(let o=0,a=r.count/3;o<a;o++)for(let l=0;l<3;l++){let c=3*o+l,f=3*o+(l+1)%3;i.fromBufferAttribute(r,c),s.fromBufferAttribute(r,f),cf(i,s,A)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Tt(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function cf(n,e,t){let A=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(A)===!0||t.has(i)===!0?!1:(t.add(A),t.add(i),!0)}var Ii=class extends Jn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xl,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=ko,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Mo=class extends Jn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vo=class extends Jn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _r(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Bd(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ei=class{constructor(e,t,A,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(A),this.sampleValues=t,this.valueSize=A,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,A=this._cachedIndex,i=t[A],s=t[A-1];A:{e:{let r;t:{n:if(!(e<i)){for(let o=A+2;;){if(i===void 0){if(e<s)break n;return A=t.length,this._cachedIndex=A,this.copySampleValue_(A-1)}if(A===o)break;if(s=i,i=t[++A],e<i)break e}r=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(A=2,s=o);for(let a=A-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(A===a)break;if(i=s,s=t[--A-1],e>=s)break e}r=A,A=0;break t}break A}for(;A<r;){let o=A+r>>>1;e<t[o]?r=o:A=o+1}if(i=t[A],s=t[A-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return A=t.length,this._cachedIndex=A,this.copySampleValue_(A-1)}this._cachedIndex=A,this.intervalChanged_(A,s,i)}return this.interpolate_(A,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,A=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=A[s+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Io=class extends Ei{constructor(e,t,A,i){super(e,t,A,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vl,endingEnd:vl}}intervalChanged_(e,t,A){let i=this.parameterPositions,s=e-2,r=e+1,o=i[s],a=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case Il:s=e,o=2*t-A;break;case El:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=A}if(a===void 0)switch(this.getSettings_().endingEnd){case Il:r=e,a=2*A-t;break;case El:r=1,a=A+i[1]-i[0];break;default:r=e-1,a=t}let l=(A-t)*.5,c=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(a-A),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,A,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,u=this._weightNext,g=(A-t)/(i-t),w=g*g,p=w*g,d=-h*p+2*h*w-h*g,Q=(1+h)*p+(-1.5-2*h)*w+(-.5+h)*g+1,E=(-1-u)*p+(1.5+u)*w+.5*g,M=u*p-u*w;for(let F=0;F!==o;++F)s[F]=d*r[c+F]+Q*r[l+F]+E*r[a+F]+M*r[f+F];return s}},Eo=class extends Ei{constructor(e,t,A,i){super(e,t,A,i)}interpolate_(e,t,A,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=(A-t)/(i-t),f=1-c;for(let h=0;h!==o;++h)s[h]=r[l+h]*f+r[a+h]*c;return s}},yo=class extends Ei{constructor(e,t,A,i){super(e,t,A,i)}interpolate_(e){return this.copySampleValue_(e-1)}},zA=class{constructor(e,t,A,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_r(t,this.TimeBufferType),this.values=_r(A,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,A;if(t.toJSON!==this.toJSON)A=t.toJSON(e);else{A={name:e.name,times:_r(e.times,Array),values:_r(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(A.interpolation=i)}return A.type=e.ValueTypeName,A}InterpolantFactoryMethodDiscrete(e){return new yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Eo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Io(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ns:t=this.InterpolantFactoryMethodDiscrete;break;case so:t=this.InterpolantFactoryMethodLinear;break;case eo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let A="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(A);return console.warn("THREE.KeyframeTrack:",A),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ns;case this.InterpolantFactoryMethodLinear:return so;case this.InterpolantFactoryMethodSmooth:return eo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let A=0,i=t.length;A!==i;++A)t[A]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let A=0,i=t.length;A!==i;++A)t[A]*=e}return this}trim(e,t){let A=this.times,i=A.length,s=0,r=i-1;for(;s!==i&&A[s]<e;)++s;for(;r!==-1&&A[r]>t;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=A.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let A=this.times,i=this.values,s=A.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==s;o++){let a=A[o];if(typeof a=="number"&&isNaN(a)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,a),e=!1;break}if(r!==null&&r>a){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,a,r),e=!1;break}r=a}if(i!==void 0&&Bd(i))for(let o=0,a=i.length;o!==a;++o){let l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),A=this.getValueSize(),i=this.getInterpolation()===eo,s=e.length-1,r=1;for(let o=1;o<s;++o){let a=!1,l=e[o],c=e[o+1];if(l!==c&&(o!==1||l!==e[0]))if(i)a=!0;else{let f=o*A,h=f-A,u=f+A;for(let g=0;g!==A;++g){let w=t[f+g];if(w!==t[h+g]||w!==t[u+g]){a=!0;break}}}if(a){if(o!==r){e[r]=e[o];let f=o*A,h=r*A;for(let u=0;u!==A;++u)t[h+u]=t[f+u]}++r}}if(s>0){e[r]=e[s];for(let o=s*A,a=r*A,l=0;l!==A;++l)t[a+l]=t[o+l];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*A)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),A=this.constructor,i=new A(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};zA.prototype.ValueTypeName="";zA.prototype.TimeBufferType=Float32Array;zA.prototype.ValueBufferType=Float32Array;zA.prototype.DefaultInterpolation=so;var qn=class extends zA{constructor(e,t,A){super(e,t,A)}};qn.prototype.ValueTypeName="bool";qn.prototype.ValueBufferType=Array;qn.prototype.DefaultInterpolation=Ns;qn.prototype.InterpolantFactoryMethodLinear=void 0;qn.prototype.InterpolantFactoryMethodSmooth=void 0;var Qo=class extends zA{constructor(e,t,A,i){super(e,t,A,i)}};Qo.prototype.ValueTypeName="color";var bo=class extends zA{constructor(e,t,A,i){super(e,t,A,i)}};bo.prototype.ValueTypeName="number";var xo=class extends Ei{constructor(e,t,A,i){super(e,t,A,i)}interpolate_(e,t,A,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=(A-t)/(i-t),l=e*o;for(let c=l+o;l!==c;l+=4)Sn.slerpFlat(s,0,r,l-o,r,l,a);return s}},rr=class extends zA{constructor(e,t,A,i){super(e,t,A,i)}InterpolantFactoryMethodLinear(e){return new xo(this.times,this.values,this.getValueSize(),e)}};rr.prototype.ValueTypeName="quaternion";rr.prototype.InterpolantFactoryMethodSmooth=void 0;var Gn=class extends zA{constructor(e,t,A){super(e,t,A)}};Gn.prototype.ValueTypeName="string";Gn.prototype.ValueBufferType=Array;Gn.prototype.DefaultInterpolation=Ns;Gn.prototype.InterpolantFactoryMethodLinear=void 0;Gn.prototype.InterpolantFactoryMethodSmooth=void 0;var Co=class extends zA{constructor(e,t,A,i){super(e,t,A,i)}};Co.prototype.ValueTypeName="vector";var So=class{constructor(e,t,A){let i=this,s=!1,r=0,o=0,a,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=A,this.abortController=new AbortController,this.itemStart=function(c){o++,s===!1&&i.onStart!==void 0&&i.onStart(c,r,o),s=!0},this.itemEnd=function(c){r++,i.onProgress!==void 0&&i.onProgress(c,r,o),r===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return a?a(c):c},this.setURLModifier=function(c){return a=c,this},this.addHandler=function(c,f){return l.push(c,f),this},this.removeHandler=function(c){let f=l.indexOf(c);return f!==-1&&l.splice(f,2),this},this.getHandler=function(c){for(let f=0,h=l.length;f<h;f+=2){let u=l[f],g=l[f+1];if(u.global&&(u.lastIndex=0),u.test(c))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ch=new So,Bo=class{constructor(e){this.manager=e!==void 0?e:ch,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let A=this;return new Promise(function(i,s){A.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Bo.DEFAULT_MATERIAL_NAME="__DEFAULT";var or=class extends dA{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ar=class extends or{constructor(e,t,A){super(e,A),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dA.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},wl=new Ot,ff=new Y,hf=new Y,Cl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.mapType=on,this.map=null,this.mapPass=null,this.matrix=new Ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new os,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,A=this.matrix;ff.setFromMatrixPosition(e.matrixWorld),t.position.copy(ff),hf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hf),t.updateMatrixWorld(),wl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?A.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):A.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),A.multiply(wl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Tn=class extends Js{constructor(e=-1,t=1,A=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=A,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,A,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=A,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),A=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=A-e,r=A+e,o=i+t,a=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,o-=c*this.view.offsetY,a=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Sl=class extends Cl{constructor(){super(new Tn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hs=class extends or{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dA.DEFAULT_UP),this.updateMatrix(),this.target=new dA,this.shadow=new Sl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var lr=class extends qt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var To=class extends uA{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var jl="\\[\\]\\.:\\/",Td=new RegExp("["+jl+"]","g"),Kl="[^"+jl+"]",Pd="[^"+jl.replace("\\.","")+"]",Rd=/((?:WC+[\/:])*)/.source.replace("WC",Kl),Dd=/(WCOD+)?/.source.replace("WCOD",Pd),Ud=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kl),Fd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kl),Ld=new RegExp("^"+Rd+Dd+Ud+Fd+"$"),Nd=["material","materials","bones","map"],Bl=class{constructor(e,t,A){let i=A||Ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let A=this._targetGroup.nCachedObjects_,i=this._bindings[A];i!==void 0&&i.getValue(e,t)}setValue(e,t){let A=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=A.length;i!==s;++i)A[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,A=e.length;t!==A;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,A=e.length;t!==A;++t)e[t].unbind()}},Ht=class n{constructor(e,t,A){this.path=t,this.parsedPath=A||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,A){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,A):new n(e,t,A)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Td,"")}static parseTrackName(e){let t=Ld.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let A={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=A.nodeName&&A.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=A.nodeName.substring(i+1);Nd.indexOf(s)!==-1&&(A.nodeName=A.nodeName.substring(0,i),A.objectName=s)}if(A.propertyName===null||A.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return A}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let A=e.skeleton.getBoneByName(t);if(A!==void 0)return A}if(e.children){let A=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===t||o.uuid===t)return o;let a=A(o.children);if(a)return a}return null},i=A(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let A=this.resolvedProperty;for(let i=0,s=A.length;i!==s;++i)e[t++]=A[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let A=this.resolvedProperty;for(let i=0,s=A.length;i!==s;++i)A[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let A=this.resolvedProperty;for(let i=0,s=A.length;i!==s;++i)A[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let A=this.resolvedProperty;for(let i=0,s=A.length;i!==s;++i)A[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,A=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(A){let l=t.objectIndex;switch(A){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[A]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[A]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}a=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(a=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ht.Composite=Bl;Ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ht.prototype.GetterByBindingType=[Ht.prototype._getValue_direct,Ht.prototype._getValue_array,Ht.prototype._getValue_arrayElement,Ht.prototype._getValue_toArray];Ht.prototype.SetterByBindingTypeAndVersioning=[[Ht.prototype._setValue_direct,Ht.prototype._setValue_direct_setNeedsUpdate,Ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_array,Ht.prototype._setValue_array_setNeedsUpdate,Ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_arrayElement,Ht.prototype._setValue_arrayElement_setNeedsUpdate,Ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_fromArray,Ht.prototype._setValue_fromArray_setNeedsUpdate,Ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var J1=new Float32Array(1);var Zn=class extends qs{constructor(e,t,A=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=A}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var uf=new Ot,yi=class{constructor(e,t,A=0,i=1/0){this.ray=new Os(e,t),this.near=A,this.far=i,this.camera=null,this.layers=new ss,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return uf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(uf),this}intersectObject(e,t=!0,A=[]){return Tl(e,this,A,t),A.sort(df),A}intersectObjects(e,t=!0,A=[]){for(let i=0,s=e.length;i<s;i++)Tl(e[i],this,A,t);return A.sort(df),A}};function df(n,e){return n.distance-e.distance}function Tl(n,e,t,A){let i=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(i=!1),i===!0&&A===!0){let s=n.children;for(let r=0,o=s.length;r<o;r++)Tl(s[r],e,t,!0)}}var pf=new Y,$r=new Y,_i=new Y,$i=new Y,Ml=new Y,kd=new Y,zd=new Y,cr=class{constructor(e=new Y,t=new Y){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){pf.subVectors(e,this.start),$r.subVectors(this.end,this.start);let A=$r.dot($r),s=$r.dot(pf)/A;return t&&(s=bt(s,0,1)),s}closestPointToPoint(e,t,A){let i=this.closestPointToPointParameter(e,t);return this.delta(A).multiplyScalar(i).add(this.start)}distanceSqToLine3(e,t=kd,A=zd){let i=10000000000000001e-32,s,r,o=this.start,a=e.start,l=this.end,c=e.end;_i.subVectors(l,o),$i.subVectors(c,a),Ml.subVectors(o,a);let f=_i.dot(_i),h=$i.dot($i),u=$i.dot(Ml);if(f<=i&&h<=i)return t.copy(o),A.copy(a),t.sub(A),t.dot(t);if(f<=i)s=0,r=u/h,r=bt(r,0,1);else{let g=_i.dot(Ml);if(h<=i)r=0,s=bt(-g/f,0,1);else{let w=_i.dot($i),p=f*h-w*w;p!==0?s=bt((w*u-g*h)/p,0,1):s=0,r=(w*s+u)/h,r<0?(r=0,s=bt(-g/f,0,1)):r>1&&(r=1,s=bt((w-g)/f,0,1))}}return t.copy(o).add(_i.multiplyScalar(s)),A.copy(a).add($i.multiplyScalar(r)),t.sub(A),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function _l(n,e,t,A){let i=Wd(A);switch(t){case Wl:return n*e;case dr:return n*e/i.components*i.byteLength;case Jo:return n*e/i.components*i.byteLength;case Ol:return n*e*2/i.components*i.byteLength;case Ho:return n*e*2/i.components*i.byteLength;case Vl:return n*e*3/i.components*i.byteLength;case jA:return n*e*4/i.components*i.byteLength;case qo:return n*e*4/i.components*i.byteLength;case pr:case gr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case mr:case wr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Zo:case Ko:return Math.max(n,16)*Math.max(e,8)/4;case Go:case jo:return Math.max(n,8)*Math.max(e,8)/2;case _o:case $o:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ea:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ta:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Aa:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case na:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ia:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case sa:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ra:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case oa:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case aa:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case la:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ca:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case fa:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ha:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ua:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case da:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case pa:case ga:case ma:return Math.ceil(n/4)*Math.ceil(e/4)*16;case wa:case Ma:return Math.ceil(n/4)*Math.ceil(e/4)*8;case va:case Ia:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Wd(n){switch(n){case on:case Ll:return{byteLength:1,components:1};case us:case Nl:case _n:return{byteLength:2,components:1};case Xo:case Yo:return{byteLength:2,components:4};case Kn:case Oo:case dn:return{byteLength:4,components:1};case kl:case zl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Uh(){let n=null,e=!1,t=null,A=null;function i(s,r){t(s,r),A=n.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(A=n.requestAnimationFrame(i),e=!0)},stop:function(){n.cancelAnimationFrame(A),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Hd(n){let e=new WeakMap;function t(o,a){let l=o.array,c=o.usage,f=l.byteLength,h=n.createBuffer();n.bindBuffer(a,h),n.bufferData(a,l,c),o.onUploadCallback();let u;if(l instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=n.SHORT;else if(l instanceof Uint32Array)u=n.UNSIGNED_INT;else if(l instanceof Int32Array)u=n.INT;else if(l instanceof Int8Array)u=n.BYTE;else if(l instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function A(o,a,l){let c=a.array,f=a.updateRanges;if(n.bindBuffer(l,o),f.length===0)n.bufferSubData(l,0,c);else{f.sort((u,g)=>u.start-g.start);let h=0;for(let u=1;u<f.length;u++){let g=f[h],w=f[u];w.start<=g.start+g.count+1?g.count=Math.max(g.count,w.start+w.count-g.start):(++h,f[h]=w)}f.length=h+1;for(let u=0,g=f.length;u<g;u++){let w=f[u];n.bufferSubData(l,w.start*c.BYTES_PER_ELEMENT,c,w.start,w.count)}a.clearUpdateRanges()}a.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let a=e.get(o);a&&(n.deleteBuffer(a.buffer),e.delete(o))}function r(o,a){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,a));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");A(l.buffer,o,a),l.version=o.version}}return{get:i,remove:s,update:r}}var qd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gd=`#ifdef USE_ALPHAHASH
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
#endif`,Zd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_d=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$d=`#ifdef USE_AOMAP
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
#endif`,ep=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tp=`#ifdef USE_BATCHING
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
#endif`,Ap=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,np=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ip=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rp=`#ifdef USE_IRIDESCENCE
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
#endif`,op=`#ifdef USE_BUMPMAP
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
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,up=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,dp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,pp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,gp=`#define PI 3.141592653589793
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
} // validated`,mp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,wp=`vec3 transformedNormal = objectNormal;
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
#endif`,Mp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ip=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ep=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bp=`#ifdef USE_ENVMAP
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
#endif`,xp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cp=`#ifdef USE_ENVMAP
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
#endif`,Sp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bp=`#ifdef USE_ENVMAP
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
#endif`,Tp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Up=`#ifdef USE_GRADIENTMAP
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
}`,Fp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kp=`uniform bool receiveShadow;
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
#endif`,zp=`#ifdef USE_ENVMAP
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
#endif`,Wp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Op=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yp=`PhysicalMaterial material;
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
#endif`,Jp=`struct PhysicalMaterial {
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
}`,Hp=`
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
#endif`,qp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_p=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$p=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,eg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ag=`#if defined( USE_POINTS_UV )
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
#endif`,ng=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ig=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,og=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ag=`#ifdef USE_MORPHTARGETS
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
#endif`,lg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ug=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,pg=`#ifdef USE_NORMALMAP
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
#endif`,gg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ig=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Eg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Pg=`float getShadowMask() {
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
}`,Rg=`#ifdef USE_SKINNING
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
#endif`,Ug=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fg=`#ifdef USE_SKINNING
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
#endif`,Ng=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wg=`#ifdef USE_TRANSMISSION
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
#endif`,Xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qg=`uniform sampler2D t2D;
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
}`,Gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_g=`#include <common>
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
}`,$g=`#if DEPTH_PACKING == 3200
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
}`,e0=`#define DISTANCE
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
}`,t0=`#define DISTANCE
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
}`,A0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,n0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i0=`uniform float scale;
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
}`,s0=`uniform vec3 diffuse;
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
}`,r0=`#include <common>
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
}`,o0=`uniform vec3 diffuse;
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
}`,a0=`#define LAMBERT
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
}`,l0=`#define LAMBERT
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
}`,c0=`#define MATCAP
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
}`,f0=`#define MATCAP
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
}`,h0=`#define NORMAL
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
}`,u0=`#define NORMAL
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
}`,d0=`#define PHONG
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
}`,p0=`#define PHONG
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
}`,g0=`#define STANDARD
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
}`,m0=`#define STANDARD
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
}`,w0=`#define TOON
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
}`,M0=`#define TOON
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
}`,v0=`uniform float size;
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
}`,I0=`uniform vec3 diffuse;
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
}`,E0=`#include <common>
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
}`,y0=`uniform vec3 color;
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
}`,Q0=`uniform float rotation;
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
}`,b0=`uniform vec3 diffuse;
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
}`,Pt={alphahash_fragment:qd,alphahash_pars_fragment:Gd,alphamap_fragment:Zd,alphamap_pars_fragment:jd,alphatest_fragment:Kd,alphatest_pars_fragment:_d,aomap_fragment:$d,aomap_pars_fragment:ep,batching_pars_vertex:tp,batching_vertex:Ap,begin_vertex:np,beginnormal_vertex:ip,bsdfs:sp,iridescence_fragment:rp,bumpmap_pars_fragment:op,clipping_planes_fragment:ap,clipping_planes_pars_fragment:lp,clipping_planes_pars_vertex:cp,clipping_planes_vertex:fp,color_fragment:hp,color_pars_fragment:up,color_pars_vertex:dp,color_vertex:pp,common:gp,cube_uv_reflection_fragment:mp,defaultnormal_vertex:wp,displacementmap_pars_vertex:Mp,displacementmap_vertex:vp,emissivemap_fragment:Ip,emissivemap_pars_fragment:Ep,colorspace_fragment:yp,colorspace_pars_fragment:Qp,envmap_fragment:bp,envmap_common_pars_fragment:xp,envmap_pars_fragment:Cp,envmap_pars_vertex:Sp,envmap_physical_pars_fragment:zp,envmap_vertex:Bp,fog_vertex:Tp,fog_pars_vertex:Pp,fog_fragment:Rp,fog_pars_fragment:Dp,gradientmap_pars_fragment:Up,lightmap_pars_fragment:Fp,lights_lambert_fragment:Lp,lights_lambert_pars_fragment:Np,lights_pars_begin:kp,lights_toon_fragment:Wp,lights_toon_pars_fragment:Vp,lights_phong_fragment:Op,lights_phong_pars_fragment:Xp,lights_physical_fragment:Yp,lights_physical_pars_fragment:Jp,lights_fragment_begin:Hp,lights_fragment_maps:qp,lights_fragment_end:Gp,logdepthbuf_fragment:Zp,logdepthbuf_pars_fragment:jp,logdepthbuf_pars_vertex:Kp,logdepthbuf_vertex:_p,map_fragment:$p,map_pars_fragment:eg,map_particle_fragment:tg,map_particle_pars_fragment:Ag,metalnessmap_fragment:ng,metalnessmap_pars_fragment:ig,morphinstance_vertex:sg,morphcolor_vertex:rg,morphnormal_vertex:og,morphtarget_pars_vertex:ag,morphtarget_vertex:lg,normal_fragment_begin:cg,normal_fragment_maps:fg,normal_pars_fragment:hg,normal_pars_vertex:ug,normal_vertex:dg,normalmap_pars_fragment:pg,clearcoat_normal_fragment_begin:gg,clearcoat_normal_fragment_maps:mg,clearcoat_pars_fragment:wg,iridescence_pars_fragment:Mg,opaque_fragment:vg,packing:Ig,premultiplied_alpha_fragment:Eg,project_vertex:yg,dithering_fragment:Qg,dithering_pars_fragment:bg,roughnessmap_fragment:xg,roughnessmap_pars_fragment:Cg,shadowmap_pars_fragment:Sg,shadowmap_pars_vertex:Bg,shadowmap_vertex:Tg,shadowmask_pars_fragment:Pg,skinbase_vertex:Rg,skinning_pars_vertex:Dg,skinning_vertex:Ug,skinnormal_vertex:Fg,specularmap_fragment:Lg,specularmap_pars_fragment:Ng,tonemapping_fragment:kg,tonemapping_pars_fragment:zg,transmission_fragment:Wg,transmission_pars_fragment:Vg,uv_pars_fragment:Og,uv_pars_vertex:Xg,uv_vertex:Yg,worldpos_vertex:Jg,background_vert:Hg,background_frag:qg,backgroundCube_vert:Gg,backgroundCube_frag:Zg,cube_vert:jg,cube_frag:Kg,depth_vert:_g,depth_frag:$g,distanceRGBA_vert:e0,distanceRGBA_frag:t0,equirect_vert:A0,equirect_frag:n0,linedashed_vert:i0,linedashed_frag:s0,meshbasic_vert:r0,meshbasic_frag:o0,meshlambert_vert:a0,meshlambert_frag:l0,meshmatcap_vert:c0,meshmatcap_frag:f0,meshnormal_vert:h0,meshnormal_frag:u0,meshphong_vert:d0,meshphong_frag:p0,meshphysical_vert:g0,meshphysical_frag:m0,meshtoon_vert:w0,meshtoon_frag:M0,points_vert:v0,points_frag:I0,shadow_vert:E0,shadow_frag:y0,sprite_vert:Q0,sprite_frag:b0},et={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new St}},envmap:{envMap:{value:null},envMapRotation:{value:new St},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new St}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new St}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new St},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new St},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new St},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new St}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new St}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new St}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0},uvTransform:{value:new St}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}}},yA={basic:{uniforms:pA([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.fog]),vertexShader:Pt.meshbasic_vert,fragmentShader:Pt.meshbasic_frag},lambert:{uniforms:pA([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Pt.meshlambert_vert,fragmentShader:Pt.meshlambert_frag},phong:{uniforms:pA([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:Pt.meshphong_vert,fragmentShader:Pt.meshphong_frag},standard:{uniforms:pA([et.common,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.roughnessmap,et.metalnessmap,et.fog,et.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pt.meshphysical_vert,fragmentShader:Pt.meshphysical_frag},toon:{uniforms:pA([et.common,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.gradientmap,et.fog,et.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Pt.meshtoon_vert,fragmentShader:Pt.meshtoon_frag},matcap:{uniforms:pA([et.common,et.bumpmap,et.normalmap,et.displacementmap,et.fog,{matcap:{value:null}}]),vertexShader:Pt.meshmatcap_vert,fragmentShader:Pt.meshmatcap_frag},points:{uniforms:pA([et.points,et.fog]),vertexShader:Pt.points_vert,fragmentShader:Pt.points_frag},dashed:{uniforms:pA([et.common,et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pt.linedashed_vert,fragmentShader:Pt.linedashed_frag},depth:{uniforms:pA([et.common,et.displacementmap]),vertexShader:Pt.depth_vert,fragmentShader:Pt.depth_frag},normal:{uniforms:pA([et.common,et.bumpmap,et.normalmap,et.displacementmap,{opacity:{value:1}}]),vertexShader:Pt.meshnormal_vert,fragmentShader:Pt.meshnormal_frag},sprite:{uniforms:pA([et.sprite,et.fog]),vertexShader:Pt.sprite_vert,fragmentShader:Pt.sprite_frag},background:{uniforms:{uvTransform:{value:new St},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Pt.background_vert,fragmentShader:Pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new St}},vertexShader:Pt.backgroundCube_vert,fragmentShader:Pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Pt.cube_vert,fragmentShader:Pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pt.equirect_vert,fragmentShader:Pt.equirect_frag},distanceRGBA:{uniforms:pA([et.common,et.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Pt.distanceRGBA_vert,fragmentShader:Pt.distanceRGBA_frag},shadow:{uniforms:pA([et.lights,et.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:Pt.shadow_vert,fragmentShader:Pt.shadow_frag}};yA.physical={uniforms:pA([yA.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new St},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new St},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new St},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new St},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new St},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new St},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new St},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new St},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new St},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new St},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new St},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new St}}]),vertexShader:Pt.meshphysical_vert,fragmentShader:Pt.meshphysical_frag};var Ea={r:0,b:0,g:0},Ci=new sn,x0=new Ot;function C0(n,e,t,A,i,s,r){let o=new Bt(0),a=s===!0?0:1,l,c,f=null,h=0,u=null;function g(E){let M=E.isScene===!0?E.background:null;return M&&M.isTexture&&(M=(E.backgroundBlurriness>0?t:e).get(M)),M}function w(E){let M=!1,F=g(E);F===null?d(o,a):F&&F.isColor&&(d(F,1),M=!0);let P=n.xr.getEnvironmentBlendMode();P==="additive"?A.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&A.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(A.buffers.depth.setTest(!0),A.buffers.depth.setMask(!0),A.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(E,M){let F=g(M);F&&(F.isCubeTexture||F.mapping===hr)?(c===void 0&&(c=new Yt(new hn(1,1,1),new $t({name:"BackgroundCubeMaterial",uniforms:xi(yA.backgroundCube.uniforms),vertexShader:yA.backgroundCube.vertexShader,fragmentShader:yA.backgroundCube.fragmentShader,side:EA,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(P,V,q){this.matrixWorld.copyPosition(q.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),Ci.copy(M.backgroundRotation),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,F.isCubeTexture&&F.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),c.material.uniforms.envMap.value=F,c.material.uniforms.flipEnvMap.value=F.isCubeTexture&&F.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(x0.makeRotationFromEuler(Ci)),c.material.toneMapped=Ft.getTransfer(F.colorSpace)!==Nt,(f!==F||h!==F.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,f=F,h=F.version,u=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):F&&F.isTexture&&(l===void 0&&(l=new Yt(new kA(2,2),new $t({name:"BackgroundMaterial",uniforms:xi(yA.background.uniforms),vertexShader:yA.background.vertexShader,fragmentShader:yA.background.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=F,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Ft.getTransfer(F.colorSpace)!==Nt,F.matrixAutoUpdate===!0&&F.updateMatrix(),l.material.uniforms.uvTransform.value.copy(F.matrix),(f!==F||h!==F.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=F,h=F.version,u=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function d(E,M){E.getRGB(Ea,Gl(n)),A.buffers.color.setClear(Ea.r,Ea.g,Ea.b,M,r)}function Q(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(E,M=1){o.set(E),a=M,d(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,d(o,a)},render:w,addToRenderList:p,dispose:Q}}function S0(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),A={},i=h(null),s=i,r=!1;function o(y,O,Ae,se,ce){let he=!1,de=f(se,Ae,O);s!==de&&(s=de,l(s.object)),he=u(y,se,Ae,ce),he&&g(y,se,Ae,ce),ce!==null&&e.update(ce,n.ELEMENT_ARRAY_BUFFER),(he||r)&&(r=!1,M(y,O,Ae,se),ce!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(ce).buffer))}function a(){return n.createVertexArray()}function l(y){return n.bindVertexArray(y)}function c(y){return n.deleteVertexArray(y)}function f(y,O,Ae){let se=Ae.wireframe===!0,ce=A[y.id];ce===void 0&&(ce={},A[y.id]=ce);let he=ce[O.id];he===void 0&&(he={},ce[O.id]=he);let de=he[se];return de===void 0&&(de=h(a()),he[se]=de),de}function h(y){let O=[],Ae=[],se=[];for(let ce=0;ce<t;ce++)O[ce]=0,Ae[ce]=0,se[ce]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:Ae,attributeDivisors:se,object:y,attributes:{},index:null}}function u(y,O,Ae,se){let ce=s.attributes,he=O.attributes,de=0,Pe=Ae.getAttributes();for(let fe in Pe)if(Pe[fe].location>=0){let je=ce[fe],Ke=he[fe];if(Ke===void 0&&(fe==="instanceMatrix"&&y.instanceMatrix&&(Ke=y.instanceMatrix),fe==="instanceColor"&&y.instanceColor&&(Ke=y.instanceColor)),je===void 0||je.attribute!==Ke||Ke&&je.data!==Ke.data)return!0;de++}return s.attributesNum!==de||s.index!==se}function g(y,O,Ae,se){let ce={},he=O.attributes,de=0,Pe=Ae.getAttributes();for(let fe in Pe)if(Pe[fe].location>=0){let je=he[fe];je===void 0&&(fe==="instanceMatrix"&&y.instanceMatrix&&(je=y.instanceMatrix),fe==="instanceColor"&&y.instanceColor&&(je=y.instanceColor));let Ke={};Ke.attribute=je,je&&je.data&&(Ke.data=je.data),ce[fe]=Ke,de++}s.attributes=ce,s.attributesNum=de,s.index=se}function w(){let y=s.newAttributes;for(let O=0,Ae=y.length;O<Ae;O++)y[O]=0}function p(y){d(y,0)}function d(y,O){let Ae=s.newAttributes,se=s.enabledAttributes,ce=s.attributeDivisors;Ae[y]=1,se[y]===0&&(n.enableVertexAttribArray(y),se[y]=1),ce[y]!==O&&(n.vertexAttribDivisor(y,O),ce[y]=O)}function Q(){let y=s.newAttributes,O=s.enabledAttributes;for(let Ae=0,se=O.length;Ae<se;Ae++)O[Ae]!==y[Ae]&&(n.disableVertexAttribArray(Ae),O[Ae]=0)}function E(y,O,Ae,se,ce,he,de){de===!0?n.vertexAttribIPointer(y,O,Ae,ce,he):n.vertexAttribPointer(y,O,Ae,se,ce,he)}function M(y,O,Ae,se){w();let ce=se.attributes,he=Ae.getAttributes(),de=O.defaultAttributeValues;for(let Pe in he){let fe=he[Pe];if(fe.location>=0){let Ye=ce[Pe];if(Ye===void 0&&(Pe==="instanceMatrix"&&y.instanceMatrix&&(Ye=y.instanceMatrix),Pe==="instanceColor"&&y.instanceColor&&(Ye=y.instanceColor)),Ye!==void 0){let je=Ye.normalized,Ke=Ye.itemSize,Mt=e.get(Ye);if(Mt===void 0)continue;let vt=Mt.buffer,ft=Mt.type,It=Mt.bytesPerElement,ye=ft===n.INT||ft===n.UNSIGNED_INT||Ye.gpuType===Oo;if(Ye.isInterleavedBufferAttribute){let Te=Ye.data,nt=Te.stride,re=Ye.offset;if(Te.isInstancedInterleavedBuffer){for(let Me=0;Me<fe.locationSize;Me++)d(fe.location+Me,Te.meshPerAttribute);y.isInstancedMesh!==!0&&se._maxInstanceCount===void 0&&(se._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let Me=0;Me<fe.locationSize;Me++)p(fe.location+Me);n.bindBuffer(n.ARRAY_BUFFER,vt);for(let Me=0;Me<fe.locationSize;Me++)E(fe.location+Me,Ke/fe.locationSize,ft,je,nt*It,(re+Ke/fe.locationSize*Me)*It,ye)}else{if(Ye.isInstancedBufferAttribute){for(let Te=0;Te<fe.locationSize;Te++)d(fe.location+Te,Ye.meshPerAttribute);y.isInstancedMesh!==!0&&se._maxInstanceCount===void 0&&(se._maxInstanceCount=Ye.meshPerAttribute*Ye.count)}else for(let Te=0;Te<fe.locationSize;Te++)p(fe.location+Te);n.bindBuffer(n.ARRAY_BUFFER,vt);for(let Te=0;Te<fe.locationSize;Te++)E(fe.location+Te,Ke/fe.locationSize,ft,je,Ke*It,Ke/fe.locationSize*Te*It,ye)}}else if(de!==void 0){let je=de[Pe];if(je!==void 0)switch(je.length){case 2:n.vertexAttrib2fv(fe.location,je);break;case 3:n.vertexAttrib3fv(fe.location,je);break;case 4:n.vertexAttrib4fv(fe.location,je);break;default:n.vertexAttrib1fv(fe.location,je)}}}}Q()}function F(){q();for(let y in A){let O=A[y];for(let Ae in O){let se=O[Ae];for(let ce in se)c(se[ce].object),delete se[ce];delete O[Ae]}delete A[y]}}function P(y){if(A[y.id]===void 0)return;let O=A[y.id];for(let Ae in O){let se=O[Ae];for(let ce in se)c(se[ce].object),delete se[ce];delete O[Ae]}delete A[y.id]}function V(y){for(let O in A){let Ae=A[O];if(Ae[y.id]===void 0)continue;let se=Ae[y.id];for(let ce in se)c(se[ce].object),delete se[ce];delete Ae[y.id]}}function q(){x(),r=!0,s!==i&&(s=i,l(s.object))}function x(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:q,resetDefaultState:x,dispose:F,releaseStatesOfGeometry:P,releaseStatesOfProgram:V,initAttributes:w,enableAttribute:p,disableUnusedAttributes:Q}}function B0(n,e,t){let A;function i(l){A=l}function s(l,c){n.drawArrays(A,l,c),t.update(c,A,1)}function r(l,c,f){f!==0&&(n.drawArraysInstanced(A,l,c,f),t.update(c,A,f))}function o(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(A,l,0,c,0,f);let u=0;for(let g=0;g<f;g++)u+=c[g];t.update(u,A,1)}function a(l,c,f,h){if(f===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<l.length;g++)r(l[g],c[g],h[g]);else{u.multiDrawArraysInstancedWEBGL(A,l,0,c,0,h,0,f);let g=0;for(let w=0;w<f;w++)g+=c[w]*h[w];t.update(g,A,1)}}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=a}function T0(n,e,t,A){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let V=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(V.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(V){return!(V!==jA&&A.convert(V)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(V){let q=V===_n&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(V!==on&&A.convert(V)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&V!==dn&&!q)}function a(V){if(V==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";V="mediump"}return V==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",c=a(l);c!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);let f=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),Q=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),F=g>0,P=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:a,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:u,maxVertexTextures:g,maxTextureSize:w,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:Q,maxVaryings:E,maxFragmentUniforms:M,vertexTextures:F,maxSamples:P}}function P0(n){let e=this,t=null,A=0,i=!1,s=!1,r=new ln,o=new St,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let u=f.length!==0||h||A!==0||i;return i=h,A=f.length,u},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=c(f,h,0)},this.setState=function(f,h,u){let g=f.clippingPlanes,w=f.clipIntersection,p=f.clipShadows,d=n.get(f);if(!i||g===null||g.length===0||s&&!p)s?c(null):l();else{let Q=s?0:A,E=Q*4,M=d.clippingState||null;a.value=M,M=c(g,h,E,u);for(let F=0;F!==E;++F)M[F]=t[F];d.clippingState=M,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=Q}};function l(){a.value!==t&&(a.value=t,a.needsUpdate=A>0),e.numPlanes=A,e.numIntersection=0}function c(f,h,u,g){let w=f!==null?f.length:0,p=null;if(w!==0){if(p=a.value,g!==!0||p===null){let d=u+w*4,Q=h.matrixWorldInverse;o.getNormalMatrix(Q),(p===null||p.length<d)&&(p=new Float32Array(d));for(let E=0,M=u;E!==w;++E,M+=4)r.copy(f[E]).applyMatrix4(Q,o),r.normal.toArray(p,M),p[M+3]=r.constant}a.value=p,a.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,p}}function R0(n){let e=new WeakMap;function t(r,o){return o===zo?r.mapping=Qi:o===Wo&&(r.mapping=bi),r}function A(r){if(r&&r.isTexture){let o=r.mapping;if(o===zo||o===Wo)if(e.has(r)){let a=e.get(r).texture;return t(a,r.mapping)}else{let a=r.image;if(a&&a.height>0){let l=new fo(a.height);return l.fromEquirectangularTexture(n,r),e.set(r,l),r.addEventListener("dispose",i),t(l.texture,r.mapping)}else return null}}return r}function i(r){let o=r.target;o.removeEventListener("dispose",i);let a=e.get(o);a!==void 0&&(e.delete(o),a.dispose())}function s(){e=new WeakMap}return{get:A,dispose:s}}var ms=4,fh=[.125,.215,.35,.446,.526,.582],Ti=20,$l=new Tn,hh=new Bt,ec=null,tc=0,Ac=0,nc=!1,Bi=(1+Math.sqrt(5))/2,gs=1/Bi,uh=[new Y(-Bi,gs,0),new Y(Bi,gs,0),new Y(-gs,0,Bi),new Y(gs,0,Bi),new Y(0,Bi,-gs),new Y(0,Bi,gs),new Y(-1,1,-1),new Y(1,1,-1),new Y(-1,1,1),new Y(1,1,1)],D0=new Y,ba=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,A=.1,i=100,s={}){let{size:r=256,position:o=D0}=s;ec=this._renderer.getRenderTarget(),tc=this._renderer.getActiveCubeFace(),Ac=this._renderer.getActiveMipmapLevel(),nc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,A,i,a,o),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ph(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ec,tc,Ac),this._renderer.xr.enabled=nc,e.scissorTest=!1,ya(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Qi||e.mapping===bi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ec=this._renderer.getRenderTarget(),tc=this._renderer.getActiveCubeFace(),Ac=this._renderer.getActiveMipmapLevel(),nc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let A=t||this._allocateTargets();return this._textureToCubeUV(e,A),this._applyPMREM(A),this._cleanup(A),A}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,A={magFilter:CA,minFilter:CA,generateMipmaps:!1,type:_n,format:jA,colorSpace:pi,depthBuffer:!1},i=dh(e,t,A);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=dh(e,t,A);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=U0(s)),this._blurMaterial=F0(s,e,t)}return i}_compileMaterial(e){let t=new Yt(this._lodPlanes[0],e);this._renderer.compile(t,$l)}_sceneToCubeUV(e,t,A,i,s){let a=new uA(90,1,t,A),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,u=f.toneMapping;f.getClearColor(hh),f.toneMapping=Pn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(i),f.clearDepth(),f.setRenderTarget(null));let w=new LA({name:"PMREM.Background",side:EA,depthWrite:!1,depthTest:!1}),p=new Yt(new hn,w),d=!1,Q=e.background;Q?Q.isColor&&(w.color.copy(Q),e.background=null,d=!0):(w.color.copy(hh),d=!0);for(let E=0;E<6;E++){let M=E%3;M===0?(a.up.set(0,l[E],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+c[E],s.y,s.z)):M===1?(a.up.set(0,0,l[E]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+c[E],s.z)):(a.up.set(0,l[E],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+c[E]));let F=this._cubeSize;ya(i,M*F,E>2?F:0,F,F),f.setRenderTarget(i),d&&f.render(p,a),f.render(e,a)}p.geometry.dispose(),p.material.dispose(),f.toneMapping=u,f.autoClear=h,e.background=Q}_textureToCubeUV(e,t){let A=this._renderer,i=e.mapping===Qi||e.mapping===bi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=gh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ph());let s=i?this._cubemapMaterial:this._equirectMaterial,r=new Yt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let a=this._cubeSize;ya(t,0,0,3*a,2*a),A.setRenderTarget(t),A.render(r,$l)}_applyPMREM(e){let t=this._renderer,A=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=uh[(i-s-1)%uh.length];this._blur(e,s-1,s,r,o)}t.autoClear=A}_blur(e,t,A,i,s){let r=this._pingPongRenderTarget;this._halfBlur(e,r,t,A,i,"latitudinal",s),this._halfBlur(r,e,A,A,i,"longitudinal",s)}_halfBlur(e,t,A,i,s,r,o){let a=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,f=new Yt(this._lodPlanes[i],l),h=l.uniforms,u=this._sizeLods[A]-1,g=isFinite(s)?Math.PI/(2*u):2*Math.PI/(2*Ti-1),w=s/g,p=isFinite(s)?1+Math.floor(c*w):Ti;p>Ti&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ti}`);let d=[],Q=0;for(let V=0;V<Ti;++V){let q=V/w,x=Math.exp(-q*q/2);d.push(x),V===0?Q+=x:V<p&&(Q+=2*x)}for(let V=0;V<d.length;V++)d[V]=d[V]/Q;h.envMap.value=e.texture,h.samples.value=p,h.weights.value=d,h.latitudinal.value=r==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:E}=this;h.dTheta.value=g,h.mipInt.value=E-A;let M=this._sizeLods[i],F=3*M*(i>E-ms?i-E+ms:0),P=4*(this._cubeSize-M);ya(t,F,P,3*M,2*M),a.setRenderTarget(t),a.render(f,$l)}};function U0(n){let e=[],t=[],A=[],i=n,s=n-ms+1+fh.length;for(let r=0;r<s;r++){let o=Math.pow(2,i);t.push(o);let a=1/o;r>n-ms?a=fh[r-n+ms-1]:r===0&&(a=0),A.push(a);let l=1/(o-2),c=-l,f=1+l,h=[c,c,f,c,f,f,c,c,f,f,c,f],u=6,g=6,w=3,p=2,d=1,Q=new Float32Array(w*g*u),E=new Float32Array(p*g*u),M=new Float32Array(d*g*u);for(let P=0;P<u;P++){let V=P%3*2/3-1,q=P>2?0:-1,x=[V,q,0,V+2/3,q,0,V+2/3,q+1,0,V,q,0,V+2/3,q+1,0,V,q+1,0];Q.set(x,w*g*P),E.set(h,p*g*P);let y=[P,P,P,P,P,P];M.set(y,d*g*P)}let F=new qt;F.setAttribute("position",new Gt(Q,w)),F.setAttribute("uv",new Gt(E,p)),F.setAttribute("faceIndex",new Gt(M,d)),e.push(F),i>ms&&i--}return{lodPlanes:e,sizeLods:t,sigmas:A}}function dh(n,e,t){let A=new BA(n,e,t);return A.texture.mapping=hr,A.texture.name="PMREM.cubeUv",A.scissorTest=!0,A}function ya(n,e,t,A,i){n.viewport.set(e,t,A,i),n.scissor.set(e,t,A,i)}function F0(n,e,t){let A=new Float32Array(Ti),i=new Y(0,1,0);return new $t({name:"SphericalGaussianBlur",defines:{n:Ti,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:A},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:uc(),fragmentShader:`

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
		`,blending:rn,depthTest:!1,depthWrite:!1})}function ph(){return new $t({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uc(),fragmentShader:`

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
		`,blending:rn,depthTest:!1,depthWrite:!1})}function gh(){return new $t({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:rn,depthTest:!1,depthWrite:!1})}function uc(){return`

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
	`}function L0(n){let e=new WeakMap,t=null;function A(o){if(o&&o.isTexture){let a=o.mapping,l=a===zo||a===Wo,c=a===Qi||a===bi;if(l||c){let f=e.get(o),h=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new ba(n)),f=l?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{let u=o.image;return l&&u&&u.height>0||c&&u&&i(u)?(t===null&&(t=new ba(n)),f=l?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",s),f.texture):null}}}return o}function i(o){let a=0,l=6;for(let c=0;c<l;c++)o[c]!==void 0&&a++;return a===l}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:A,dispose:r}}function N0(n){let e={};function t(A){if(e[A]!==void 0)return e[A];let i;switch(A){case"WEBGL_depth_texture":i=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=n.getExtension(A)}return e[A]=i,i}return{has:function(A){return t(A)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(A){let i=t(A);return i===null&&ns("THREE.WebGLRenderer: "+A+" extension not supported."),i}}}function k0(n,e,t,A){let i={},s=new WeakMap;function r(f){let h=f.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",r),delete i[h.id];let u=s.get(h);u&&(e.remove(u),s.delete(h)),A.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(f,h){return i[h.id]===!0||(h.addEventListener("dispose",r),i[h.id]=!0,t.memory.geometries++),h}function a(f){let h=f.attributes;for(let u in h)e.update(h[u],n.ARRAY_BUFFER)}function l(f){let h=[],u=f.index,g=f.attributes.position,w=0;if(u!==null){let Q=u.array;w=u.version;for(let E=0,M=Q.length;E<M;E+=3){let F=Q[E+0],P=Q[E+1],V=Q[E+2];h.push(F,P,P,V,V,F)}}else if(g!==void 0){let Q=g.array;w=g.version;for(let E=0,M=Q.length/3-1;E<M;E+=3){let F=E+0,P=E+1,V=E+2;h.push(F,P,P,V,V,F)}}else return;let p=new(ql(h)?Ys:Xs)(h,1);p.version=w;let d=s.get(f);d&&e.remove(d),s.set(f,p)}function c(f){let h=s.get(f);if(h){let u=f.index;u!==null&&h.version<u.version&&l(f)}else l(f);return s.get(f)}return{get:o,update:a,getWireframeAttribute:c}}function z0(n,e,t){let A;function i(h){A=h}let s,r;function o(h){s=h.type,r=h.bytesPerElement}function a(h,u){n.drawElements(A,u,s,h*r),t.update(u,A,1)}function l(h,u,g){g!==0&&(n.drawElementsInstanced(A,u,s,h*r,g),t.update(u,A,g))}function c(h,u,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(A,u,0,s,h,0,g);let p=0;for(let d=0;d<g;d++)p+=u[d];t.update(p,A,1)}function f(h,u,g,w){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<h.length;d++)l(h[d]/r,u[d],w[d]);else{p.multiDrawElementsInstancedWEBGL(A,u,0,s,h,0,w,0,g);let d=0;for(let Q=0;Q<g;Q++)d+=u[Q]*w[Q];t.update(d,A,1)}}this.setMode=i,this.setIndex=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c,this.renderMultiDrawInstances=f}function W0(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function A(s,r,o){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:A}}function V0(n,e,t){let A=new WeakMap,i=new kt;function s(r,o,a){let l=r.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=c!==void 0?c.length:0,h=A.get(o);if(h===void 0||h.count!==f){let x=function(){V.dispose(),A.delete(o),o.removeEventListener("dispose",x)};h!==void 0&&h.texture.dispose();let u=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,w=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],Q=o.morphAttributes.color||[],E=0;u===!0&&(E=1),g===!0&&(E=2),w===!0&&(E=3);let M=o.attributes.position.count*E,F=1;M>e.maxTextureSize&&(F=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let P=new Float32Array(M*F*4*f),V=new Vs(P,M,F,f);V.type=dn,V.needsUpdate=!0;let q=E*4;for(let y=0;y<f;y++){let O=p[y],Ae=d[y],se=Q[y],ce=M*F*4*y;for(let he=0;he<O.count;he++){let de=he*q;u===!0&&(i.fromBufferAttribute(O,he),P[ce+de+0]=i.x,P[ce+de+1]=i.y,P[ce+de+2]=i.z,P[ce+de+3]=0),g===!0&&(i.fromBufferAttribute(Ae,he),P[ce+de+4]=i.x,P[ce+de+5]=i.y,P[ce+de+6]=i.z,P[ce+de+7]=0),w===!0&&(i.fromBufferAttribute(se,he),P[ce+de+8]=i.x,P[ce+de+9]=i.y,P[ce+de+10]=i.z,P[ce+de+11]=se.itemSize===4?i.w:1)}}h={count:f,texture:V,size:new Le(M,F)},A.set(o,h),o.addEventListener("dispose",x)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)a.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let u=0;for(let w=0;w<l.length;w++)u+=l[w];let g=o.morphTargetsRelative?1:1-u;a.getUniforms().setValue(n,"morphTargetBaseInfluence",g),a.getUniforms().setValue(n,"morphTargetInfluences",l)}a.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),a.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function O0(n,e,t,A){let i=new WeakMap;function s(a){let l=A.render.frame,c=a.geometry,f=e.get(a,c);if(i.get(f)!==l&&(e.update(f),i.set(f,l)),a.isInstancedMesh&&(a.hasEventListener("dispose",o)===!1&&a.addEventListener("dispose",o),i.get(a)!==l&&(t.update(a.instanceMatrix,n.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,n.ARRAY_BUFFER),i.set(a,l))),a.isSkinnedMesh){let h=a.skeleton;i.get(h)!==l&&(h.update(),i.set(h,l))}return f}function r(){i=new WeakMap}function o(a){let l=a.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:r}}var Fh=new SA,mh=new gi(1,1),Lh=new Vs,Nh=new lo,kh=new Hs,wh=[],Mh=[],vh=new Float32Array(16),Ih=new Float32Array(9),Eh=new Float32Array(4);function Ms(n,e,t){let A=n[0];if(A<=0||A>0)return n;let i=e*t,s=wh[i];if(s===void 0&&(s=new Float32Array(i),wh[i]=s),e!==0){A.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=t,n[r].toArray(s,o)}return s}function eA(n,e){if(n.length!==e.length)return!1;for(let t=0,A=n.length;t<A;t++)if(n[t]!==e[t])return!1;return!0}function tA(n,e){for(let t=0,A=e.length;t<A;t++)n[t]=e[t]}function Ca(n,e){let t=Mh[e];t===void 0&&(t=new Int32Array(e),Mh[e]=t);for(let A=0;A!==e;++A)t[A]=n.allocateTextureUnit();return t}function X0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Y0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(eA(t,e))return;n.uniform2fv(this.addr,e),tA(t,e)}}function J0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(eA(t,e))return;n.uniform3fv(this.addr,e),tA(t,e)}}function H0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(eA(t,e))return;n.uniform4fv(this.addr,e),tA(t,e)}}function q0(n,e){let t=this.cache,A=e.elements;if(A===void 0){if(eA(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),tA(t,e)}else{if(eA(t,A))return;Eh.set(A),n.uniformMatrix2fv(this.addr,!1,Eh),tA(t,A)}}function G0(n,e){let t=this.cache,A=e.elements;if(A===void 0){if(eA(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),tA(t,e)}else{if(eA(t,A))return;Ih.set(A),n.uniformMatrix3fv(this.addr,!1,Ih),tA(t,A)}}function Z0(n,e){let t=this.cache,A=e.elements;if(A===void 0){if(eA(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),tA(t,e)}else{if(eA(t,A))return;vh.set(A),n.uniformMatrix4fv(this.addr,!1,vh),tA(t,A)}}function j0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function K0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(eA(t,e))return;n.uniform2iv(this.addr,e),tA(t,e)}}function _0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(eA(t,e))return;n.uniform3iv(this.addr,e),tA(t,e)}}function $0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(eA(t,e))return;n.uniform4iv(this.addr,e),tA(t,e)}}function em(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function tm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(eA(t,e))return;n.uniform2uiv(this.addr,e),tA(t,e)}}function Am(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(eA(t,e))return;n.uniform3uiv(this.addr,e),tA(t,e)}}function nm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(eA(t,e))return;n.uniform4uiv(this.addr,e),tA(t,e)}}function im(n,e,t){let A=this.cache,i=t.allocateTextureUnit();A[0]!==i&&(n.uniform1i(this.addr,i),A[0]=i);let s;this.type===n.SAMPLER_2D_SHADOW?(mh.compareFunction=Yl,s=mh):s=Fh,t.setTexture2D(e||s,i)}function sm(n,e,t){let A=this.cache,i=t.allocateTextureUnit();A[0]!==i&&(n.uniform1i(this.addr,i),A[0]=i),t.setTexture3D(e||Nh,i)}function rm(n,e,t){let A=this.cache,i=t.allocateTextureUnit();A[0]!==i&&(n.uniform1i(this.addr,i),A[0]=i),t.setTextureCube(e||kh,i)}function om(n,e,t){let A=this.cache,i=t.allocateTextureUnit();A[0]!==i&&(n.uniform1i(this.addr,i),A[0]=i),t.setTexture2DArray(e||Lh,i)}function am(n){switch(n){case 5126:return X0;case 35664:return Y0;case 35665:return J0;case 35666:return H0;case 35674:return q0;case 35675:return G0;case 35676:return Z0;case 5124:case 35670:return j0;case 35667:case 35671:return K0;case 35668:case 35672:return _0;case 35669:case 35673:return $0;case 5125:return em;case 36294:return tm;case 36295:return Am;case 36296:return nm;case 35678:case 36198:case 36298:case 36306:case 35682:return im;case 35679:case 36299:case 36307:return sm;case 35680:case 36300:case 36308:case 36293:return rm;case 36289:case 36303:case 36311:case 36292:return om}}function lm(n,e){n.uniform1fv(this.addr,e)}function cm(n,e){let t=Ms(e,this.size,2);n.uniform2fv(this.addr,t)}function fm(n,e){let t=Ms(e,this.size,3);n.uniform3fv(this.addr,t)}function hm(n,e){let t=Ms(e,this.size,4);n.uniform4fv(this.addr,t)}function um(n,e){let t=Ms(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function dm(n,e){let t=Ms(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function pm(n,e){let t=Ms(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function gm(n,e){n.uniform1iv(this.addr,e)}function mm(n,e){n.uniform2iv(this.addr,e)}function wm(n,e){n.uniform3iv(this.addr,e)}function Mm(n,e){n.uniform4iv(this.addr,e)}function vm(n,e){n.uniform1uiv(this.addr,e)}function Im(n,e){n.uniform2uiv(this.addr,e)}function Em(n,e){n.uniform3uiv(this.addr,e)}function ym(n,e){n.uniform4uiv(this.addr,e)}function Qm(n,e,t){let A=this.cache,i=e.length,s=Ca(t,i);eA(A,s)||(n.uniform1iv(this.addr,s),tA(A,s));for(let r=0;r!==i;++r)t.setTexture2D(e[r]||Fh,s[r])}function bm(n,e,t){let A=this.cache,i=e.length,s=Ca(t,i);eA(A,s)||(n.uniform1iv(this.addr,s),tA(A,s));for(let r=0;r!==i;++r)t.setTexture3D(e[r]||Nh,s[r])}function xm(n,e,t){let A=this.cache,i=e.length,s=Ca(t,i);eA(A,s)||(n.uniform1iv(this.addr,s),tA(A,s));for(let r=0;r!==i;++r)t.setTextureCube(e[r]||kh,s[r])}function Cm(n,e,t){let A=this.cache,i=e.length,s=Ca(t,i);eA(A,s)||(n.uniform1iv(this.addr,s),tA(A,s));for(let r=0;r!==i;++r)t.setTexture2DArray(e[r]||Lh,s[r])}function Sm(n){switch(n){case 5126:return lm;case 35664:return cm;case 35665:return fm;case 35666:return hm;case 35674:return um;case 35675:return dm;case 35676:return pm;case 5124:case 35670:return gm;case 35667:case 35671:return mm;case 35668:case 35672:return wm;case 35669:case 35673:return Mm;case 5125:return vm;case 36294:return Im;case 36295:return Em;case 36296:return ym;case 35678:case 36198:case 36298:case 36306:case 35682:return Qm;case 35679:case 36299:case 36307:return bm;case 35680:case 36300:case 36308:case 36293:return xm;case 36289:case 36303:case 36311:case 36292:return Cm}}var sc=class{constructor(e,t,A){this.id=e,this.addr=A,this.cache=[],this.type=t.type,this.setValue=am(t.type)}},rc=class{constructor(e,t,A){this.id=e,this.addr=A,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Sm(t.type)}},oc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,A){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(e,t[o.id],A)}}},ic=/(\w+)(\])?(\[|\.)?/g;function yh(n,e){n.seq.push(e),n.map[e.id]=e}function Bm(n,e,t){let A=n.name,i=A.length;for(ic.lastIndex=0;;){let s=ic.exec(A),r=ic.lastIndex,o=s[1],a=s[2]==="]",l=s[3];if(a&&(o=o|0),l===void 0||l==="["&&r+2===i){yh(t,l===void 0?new sc(o,n,e):new rc(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new oc(o),yh(t,f)),t=f}}}var ws=class{constructor(e,t){this.seq=[],this.map={};let A=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<A;++i){let s=e.getActiveUniform(t,i),r=e.getUniformLocation(t,s.name);Bm(s,r,this)}}setValue(e,t,A,i){let s=this.map[t];s!==void 0&&s.setValue(e,A,i)}setOptional(e,t,A){let i=t[A];i!==void 0&&this.setValue(e,A,i)}static upload(e,t,A,i){for(let s=0,r=t.length;s!==r;++s){let o=t[s],a=A[o.id];a.needsUpdate!==!1&&o.setValue(e,a.value,i)}}static seqWithValue(e,t){let A=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];r.id in t&&A.push(r)}return A}};function Qh(n,e,t){let A=n.createShader(e);return n.shaderSource(A,t),n.compileShader(A),A}var Tm=37297,Pm=0;function Rm(n,e){let t=n.split(`
`),A=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let r=i;r<s;r++){let o=r+1;A.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return A.join(`
`)}var bh=new St;function Dm(n){Ft._getMatrix(bh,Ft.workingColorSpace,n);let e=`mat3( ${bh.elements.map(t=>t.toFixed(4))} )`;switch(Ft.getTransfer(n)){case ks:return[e,"LinearTransferOETF"];case Nt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function xh(n,e,t){let A=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(A&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Rm(n.getShaderSource(e),o)}else return s}function Um(n,e){let t=Dm(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Fm(n,e){let t;switch(e){case zf:t="Linear";break;case Wf:t="Reinhard";break;case Vf:t="Cineon";break;case Of:t="ACESFilmic";break;case Yf:t="AgX";break;case Jf:t="Neutral";break;case Xf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Qa=new Y;function Lm(){Ft.getLuminanceCoefficients(Qa);let n=Qa.x.toFixed(4),e=Qa.y.toFixed(4),t=Qa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Nm(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vr).join(`
`)}function km(n){let e=[];for(let t in n){let A=n[t];A!==!1&&e.push("#define "+t+" "+A)}return e.join(`
`)}function zm(n,e){let t={},A=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let i=0;i<A;i++){let s=n.getActiveAttrib(e,i),r=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[r]={type:s.type,location:n.getAttribLocation(e,r),locationSize:o}}return t}function vr(n){return n!==""}function Ch(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Sh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Wm=/^[ \t]*#include +<([\w\d./]+)>/gm;function ac(n){return n.replace(Wm,Om)}var Vm=new Map;function Om(n,e){let t=Pt[e];if(t===void 0){let A=Vm.get(e);if(A!==void 0)t=Pt[A],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,A);else throw new Error("Can not resolve #include <"+e+">")}return ac(t)}var Xm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bh(n){return n.replace(Xm,Ym)}function Ym(n,e,t,A){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=A.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Th(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Jm(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===fr?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===wf?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===un&&(e="SHADOWMAP_TYPE_VSM"),e}function Hm(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Qi:case bi:e="ENVMAP_TYPE_CUBE";break;case hr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function qm(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case bi:e="ENVMAP_MODE_REFRACTION";break}return e}function Gm(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ko:e="ENVMAP_BLENDING_MULTIPLY";break;case Nf:e="ENVMAP_BLENDING_MIX";break;case kf:e="ENVMAP_BLENDING_ADD";break}return e}function Zm(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,A=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:A,maxMip:t}}function jm(n,e,t,A){let i=n.getContext(),s=t.defines,r=t.vertexShader,o=t.fragmentShader,a=Jm(t),l=Hm(t),c=qm(t),f=Gm(t),h=Zm(t),u=Nm(t),g=km(s),w=i.createProgram(),p,d,Q=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(vr).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(vr).join(`
`),d.length>0&&(d+=`
`)):(p=[Th(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vr).join(`
`),d=[Th(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pn?"#define TONE_MAPPING":"",t.toneMapping!==Pn?Pt.tonemapping_pars_fragment:"",t.toneMapping!==Pn?Fm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Pt.colorspace_pars_fragment,Um("linearToOutputTexel",t.outputColorSpace),Lm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(vr).join(`
`)),r=ac(r),r=Ch(r,t),r=Sh(r,t),o=ac(o),o=Ch(o,t),o=Sh(o,t),r=Bh(r),o=Bh(o),t.isRawShaderMaterial!==!0&&(Q=`#version 300 es
`,p=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",t.glslVersion===Jl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Jl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let E=Q+p+r,M=Q+d+o,F=Qh(i,i.VERTEX_SHADER,E),P=Qh(i,i.FRAGMENT_SHADER,M);i.attachShader(w,F),i.attachShader(w,P),t.index0AttributeName!==void 0?i.bindAttribLocation(w,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(w,0,"position"),i.linkProgram(w);function V(O){if(n.debug.checkShaderErrors){let Ae=i.getProgramInfoLog(w)||"",se=i.getShaderInfoLog(F)||"",ce=i.getShaderInfoLog(P)||"",he=Ae.trim(),de=se.trim(),Pe=ce.trim(),fe=!0,Ye=!0;if(i.getProgramParameter(w,i.LINK_STATUS)===!1)if(fe=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(i,w,F,P);else{let je=xh(i,F,"vertex"),Ke=xh(i,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(w,i.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+he+`
`+je+`
`+Ke)}else he!==""?console.warn("THREE.WebGLProgram: Program Info Log:",he):(de===""||Pe==="")&&(Ye=!1);Ye&&(O.diagnostics={runnable:fe,programLog:he,vertexShader:{log:de,prefix:p},fragmentShader:{log:Pe,prefix:d}})}i.deleteShader(F),i.deleteShader(P),q=new ws(i,w),x=zm(i,w)}let q;this.getUniforms=function(){return q===void 0&&V(this),q};let x;this.getAttributes=function(){return x===void 0&&V(this),x};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(w,Tm)),y},this.destroy=function(){A.releaseStatesOfProgram(this),i.deleteProgram(w),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Pm++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=F,this.fragmentShader=P,this}var Km=0,lc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,A=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(A),r=this._getShaderCacheForMaterial(e);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let A of t)A.usedTimes--,A.usedTimes===0&&this.shaderCache.delete(A.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,A=t.get(e);return A===void 0&&(A=new Set,t.set(e,A)),A}_getShaderStage(e){let t=this.shaderCache,A=t.get(e);return A===void 0&&(A=new cc(e),t.set(e,A)),A}},cc=class{constructor(e){this.id=Km++,this.code=e,this.usedTimes=0}};function _m(n,e,t,A,i,s,r){let o=new ss,a=new lc,l=new Set,c=[],f=i.logarithmicDepthBuffer,h=i.vertexTextures,u=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,y,O,Ae,se){let ce=Ae.fog,he=se.geometry,de=x.isMeshStandardMaterial?Ae.environment:null,Pe=(x.isMeshStandardMaterial?t:e).get(x.envMap||de),fe=Pe&&Pe.mapping===hr?Pe.image.height:null,Ye=g[x.type];x.precision!==null&&(u=i.getMaxPrecision(x.precision),u!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",u,"instead."));let je=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,Ke=je!==void 0?je.length:0,Mt=0;he.morphAttributes.position!==void 0&&(Mt=1),he.morphAttributes.normal!==void 0&&(Mt=2),he.morphAttributes.color!==void 0&&(Mt=3);let vt,ft,It,ye;if(Ye){let Ee=yA[Ye];vt=Ee.vertexShader,ft=Ee.fragmentShader}else vt=x.vertexShader,ft=x.fragmentShader,a.update(x),It=a.getVertexShaderID(x),ye=a.getFragmentShaderID(x);let Te=n.getRenderTarget(),nt=n.state.buffers.depth.getReversed(),re=se.isInstancedMesh===!0,Me=se.isBatchedMesh===!0,Fe=!!x.map,lt=!!x.matcap,L=!!Pe,be=!!x.aoMap,le=!!x.lightMap,ie=!!x.bumpMap,Qe=!!x.normalMap,ze=!!x.displacementMap,Ce=!!x.emissiveMap,Re=!!x.metalnessMap,ut=!!x.roughnessMap,mt=x.anisotropy>0,R=x.clearcoat>0,v=x.dispersion>0,ee=x.iridescence>0,pe=x.sheen>0,Be=x.transmission>0,ve=mt&&!!x.anisotropyMap,rt=R&&!!x.clearcoatMap,ke=R&&!!x.clearcoatNormalMap,b=R&&!!x.clearcoatRoughnessMap,J=ee&&!!x.iridescenceMap,D=ee&&!!x.iridescenceThicknessMap,T=pe&&!!x.sheenColorMap,k=pe&&!!x.sheenRoughnessMap,z=!!x.specularMap,C=!!x.specularColorMap,N=!!x.specularIntensityMap,m=Be&&!!x.transmissionMap,S=Be&&!!x.thicknessMap,U=!!x.gradientMap,W=!!x.alphaMap,X=x.alphaTest>0,B=!!x.alphaHash,Z=!!x.extensions,ne=Pn;x.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(ne=n.toneMapping);let oe={shaderID:Ye,shaderType:x.type,shaderName:x.name,vertexShader:vt,fragmentShader:ft,defines:x.defines,customVertexShaderID:It,customFragmentShaderID:ye,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:u,batching:Me,batchingColor:Me&&se._colorsTexture!==null,instancing:re,instancingColor:re&&se.instanceColor!==null,instancingMorph:re&&se.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:Te===null?n.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:pi,alphaToCoverage:!!x.alphaToCoverage,map:Fe,matcap:lt,envMap:L,envMapMode:L&&Pe.mapping,envMapCubeUVHeight:fe,aoMap:be,lightMap:le,bumpMap:ie,normalMap:Qe,displacementMap:h&&ze,emissiveMap:Ce,normalMapObjectSpace:Qe&&x.normalMapType===Zf,normalMapTangentSpace:Qe&&x.normalMapType===Xl,metalnessMap:Re,roughnessMap:ut,anisotropy:mt,anisotropyMap:ve,clearcoat:R,clearcoatMap:rt,clearcoatNormalMap:ke,clearcoatRoughnessMap:b,dispersion:v,iridescence:ee,iridescenceMap:J,iridescenceThicknessMap:D,sheen:pe,sheenColorMap:T,sheenRoughnessMap:k,specularMap:z,specularColorMap:C,specularIntensityMap:N,transmission:Be,transmissionMap:m,thicknessMap:S,gradientMap:U,opaque:x.transparent===!1&&x.blending===ui&&x.alphaToCoverage===!1,alphaMap:W,alphaTest:X,alphaHash:B,combine:x.combine,mapUv:Fe&&w(x.map.channel),aoMapUv:be&&w(x.aoMap.channel),lightMapUv:le&&w(x.lightMap.channel),bumpMapUv:ie&&w(x.bumpMap.channel),normalMapUv:Qe&&w(x.normalMap.channel),displacementMapUv:ze&&w(x.displacementMap.channel),emissiveMapUv:Ce&&w(x.emissiveMap.channel),metalnessMapUv:Re&&w(x.metalnessMap.channel),roughnessMapUv:ut&&w(x.roughnessMap.channel),anisotropyMapUv:ve&&w(x.anisotropyMap.channel),clearcoatMapUv:rt&&w(x.clearcoatMap.channel),clearcoatNormalMapUv:ke&&w(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:b&&w(x.clearcoatRoughnessMap.channel),iridescenceMapUv:J&&w(x.iridescenceMap.channel),iridescenceThicknessMapUv:D&&w(x.iridescenceThicknessMap.channel),sheenColorMapUv:T&&w(x.sheenColorMap.channel),sheenRoughnessMapUv:k&&w(x.sheenRoughnessMap.channel),specularMapUv:z&&w(x.specularMap.channel),specularColorMapUv:C&&w(x.specularColorMap.channel),specularIntensityMapUv:N&&w(x.specularIntensityMap.channel),transmissionMapUv:m&&w(x.transmissionMap.channel),thicknessMapUv:S&&w(x.thicknessMap.channel),alphaMapUv:W&&w(x.alphaMap.channel),vertexTangents:!!he.attributes.tangent&&(Qe||mt),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,pointsUvs:se.isPoints===!0&&!!he.attributes.uv&&(Fe||W),fog:!!ce,useFog:x.fog===!0,fogExp2:!!ce&&ce.isFogExp2,flatShading:x.flatShading===!0&&x.wireframe===!1,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:nt,skinning:se.isSkinnedMesh===!0,morphTargets:he.morphAttributes.position!==void 0,morphNormals:he.morphAttributes.normal!==void 0,morphColors:he.morphAttributes.color!==void 0,morphTargetsCount:Ke,morphTextureStride:Mt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&O.length>0,shadowMapType:n.shadowMap.type,toneMapping:ne,decodeVideoTexture:Fe&&x.map.isVideoTexture===!0&&Ft.getTransfer(x.map.colorSpace)===Nt,decodeVideoTextureEmissive:Ce&&x.emissiveMap.isVideoTexture===!0&&Ft.getTransfer(x.emissiveMap.colorSpace)===Nt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ZA,flipSided:x.side===EA,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Z&&x.extensions.clipCullDistance===!0&&A.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Z&&x.extensions.multiDraw===!0||Me)&&A.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:A.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return oe.vertexUv1s=l.has(1),oe.vertexUv2s=l.has(2),oe.vertexUv3s=l.has(3),l.clear(),oe}function d(x){let y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(let O in x.defines)y.push(O),y.push(x.defines[O]);return x.isRawShaderMaterial===!1&&(Q(y,x),E(y,x),y.push(n.outputColorSpace)),y.push(x.customProgramCacheKey),y.join()}function Q(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapCubeUVHeight),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.morphAttributeCount),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbes),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function E(x,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),x.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),x.push(o.mask)}function M(x){let y=g[x.type],O;if(y){let Ae=yA[y];O=Mr.clone(Ae.uniforms)}else O=x.uniforms;return O}function F(x,y){let O;for(let Ae=0,se=c.length;Ae<se;Ae++){let ce=c[Ae];if(ce.cacheKey===y){O=ce,++O.usedTimes;break}}return O===void 0&&(O=new jm(n,y,x,s),c.push(O)),O}function P(x){if(--x.usedTimes===0){let y=c.indexOf(x);c[y]=c[c.length-1],c.pop(),x.destroy()}}function V(x){a.remove(x)}function q(){a.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:M,acquireProgram:F,releaseProgram:P,releaseShaderCache:V,programs:c,dispose:q}}function $m(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function A(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{has:e,get:t,remove:A,update:i,dispose:s}}function e1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Ph(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Rh(){let n=[],e=0,t=[],A=[],i=[];function s(){e=0,t.length=0,A.length=0,i.length=0}function r(f,h,u,g,w,p){let d=n[e];return d===void 0?(d={id:f.id,object:f,geometry:h,material:u,groupOrder:g,renderOrder:f.renderOrder,z:w,group:p},n[e]=d):(d.id=f.id,d.object=f,d.geometry=h,d.material=u,d.groupOrder=g,d.renderOrder=f.renderOrder,d.z=w,d.group=p),e++,d}function o(f,h,u,g,w,p){let d=r(f,h,u,g,w,p);u.transmission>0?A.push(d):u.transparent===!0?i.push(d):t.push(d)}function a(f,h,u,g,w,p){let d=r(f,h,u,g,w,p);u.transmission>0?A.unshift(d):u.transparent===!0?i.unshift(d):t.unshift(d)}function l(f,h){t.length>1&&t.sort(f||e1),A.length>1&&A.sort(h||Ph),i.length>1&&i.sort(h||Ph)}function c(){for(let f=e,h=n.length;f<h;f++){let u=n[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:A,transparent:i,init:s,push:o,unshift:a,finish:c,sort:l}}function t1(){let n=new WeakMap;function e(A,i){let s=n.get(A),r;return s===void 0?(r=new Rh,n.set(A,[r])):i>=s.length?(r=new Rh,s.push(r)):r=s[i],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function A1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Y,color:new Bt};break;case"SpotLight":t={position:new Y,direction:new Y,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Y,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Y,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":t={color:new Bt,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return n[e.id]=t,t}}}function n1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var i1=0;function s1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function r1(n){let e=new A1,t=n1(),A={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)A.probe.push(new Y);let i=new Y,s=new Ot,r=new Ot;function o(l){let c=0,f=0,h=0;for(let x=0;x<9;x++)A.probe[x].set(0,0,0);let u=0,g=0,w=0,p=0,d=0,Q=0,E=0,M=0,F=0,P=0,V=0;l.sort(s1);for(let x=0,y=l.length;x<y;x++){let O=l[x],Ae=O.color,se=O.intensity,ce=O.distance,he=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)c+=Ae.r*se,f+=Ae.g*se,h+=Ae.b*se;else if(O.isLightProbe){for(let de=0;de<9;de++)A.probe[de].addScaledVector(O.sh.coefficients[de],se);V++}else if(O.isDirectionalLight){let de=e.get(O);if(de.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let Pe=O.shadow,fe=t.get(O);fe.shadowIntensity=Pe.intensity,fe.shadowBias=Pe.bias,fe.shadowNormalBias=Pe.normalBias,fe.shadowRadius=Pe.radius,fe.shadowMapSize=Pe.mapSize,A.directionalShadow[u]=fe,A.directionalShadowMap[u]=he,A.directionalShadowMatrix[u]=O.shadow.matrix,Q++}A.directional[u]=de,u++}else if(O.isSpotLight){let de=e.get(O);de.position.setFromMatrixPosition(O.matrixWorld),de.color.copy(Ae).multiplyScalar(se),de.distance=ce,de.coneCos=Math.cos(O.angle),de.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),de.decay=O.decay,A.spot[w]=de;let Pe=O.shadow;if(O.map&&(A.spotLightMap[F]=O.map,F++,Pe.updateMatrices(O),O.castShadow&&P++),A.spotLightMatrix[w]=Pe.matrix,O.castShadow){let fe=t.get(O);fe.shadowIntensity=Pe.intensity,fe.shadowBias=Pe.bias,fe.shadowNormalBias=Pe.normalBias,fe.shadowRadius=Pe.radius,fe.shadowMapSize=Pe.mapSize,A.spotShadow[w]=fe,A.spotShadowMap[w]=he,M++}w++}else if(O.isRectAreaLight){let de=e.get(O);de.color.copy(Ae).multiplyScalar(se),de.halfWidth.set(O.width*.5,0,0),de.halfHeight.set(0,O.height*.5,0),A.rectArea[p]=de,p++}else if(O.isPointLight){let de=e.get(O);if(de.color.copy(O.color).multiplyScalar(O.intensity),de.distance=O.distance,de.decay=O.decay,O.castShadow){let Pe=O.shadow,fe=t.get(O);fe.shadowIntensity=Pe.intensity,fe.shadowBias=Pe.bias,fe.shadowNormalBias=Pe.normalBias,fe.shadowRadius=Pe.radius,fe.shadowMapSize=Pe.mapSize,fe.shadowCameraNear=Pe.camera.near,fe.shadowCameraFar=Pe.camera.far,A.pointShadow[g]=fe,A.pointShadowMap[g]=he,A.pointShadowMatrix[g]=O.shadow.matrix,E++}A.point[g]=de,g++}else if(O.isHemisphereLight){let de=e.get(O);de.skyColor.copy(O.color).multiplyScalar(se),de.groundColor.copy(O.groundColor).multiplyScalar(se),A.hemi[d]=de,d++}}p>0&&(n.has("OES_texture_float_linear")===!0?(A.rectAreaLTC1=et.LTC_FLOAT_1,A.rectAreaLTC2=et.LTC_FLOAT_2):(A.rectAreaLTC1=et.LTC_HALF_1,A.rectAreaLTC2=et.LTC_HALF_2)),A.ambient[0]=c,A.ambient[1]=f,A.ambient[2]=h;let q=A.hash;(q.directionalLength!==u||q.pointLength!==g||q.spotLength!==w||q.rectAreaLength!==p||q.hemiLength!==d||q.numDirectionalShadows!==Q||q.numPointShadows!==E||q.numSpotShadows!==M||q.numSpotMaps!==F||q.numLightProbes!==V)&&(A.directional.length=u,A.spot.length=w,A.rectArea.length=p,A.point.length=g,A.hemi.length=d,A.directionalShadow.length=Q,A.directionalShadowMap.length=Q,A.pointShadow.length=E,A.pointShadowMap.length=E,A.spotShadow.length=M,A.spotShadowMap.length=M,A.directionalShadowMatrix.length=Q,A.pointShadowMatrix.length=E,A.spotLightMatrix.length=M+F-P,A.spotLightMap.length=F,A.numSpotLightShadowsWithMaps=P,A.numLightProbes=V,q.directionalLength=u,q.pointLength=g,q.spotLength=w,q.rectAreaLength=p,q.hemiLength=d,q.numDirectionalShadows=Q,q.numPointShadows=E,q.numSpotShadows=M,q.numSpotMaps=F,q.numLightProbes=V,A.version=i1++)}function a(l,c){let f=0,h=0,u=0,g=0,w=0,p=c.matrixWorldInverse;for(let d=0,Q=l.length;d<Q;d++){let E=l[d];if(E.isDirectionalLight){let M=A.directional[f];M.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(p),f++}else if(E.isSpotLight){let M=A.spot[u];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(p),u++}else if(E.isRectAreaLight){let M=A.rectArea[g];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(p),r.identity(),s.copy(E.matrixWorld),s.premultiply(p),r.extractRotation(s),M.halfWidth.set(E.width*.5,0,0),M.halfHeight.set(0,E.height*.5,0),M.halfWidth.applyMatrix4(r),M.halfHeight.applyMatrix4(r),g++}else if(E.isPointLight){let M=A.point[h];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(p),h++}else if(E.isHemisphereLight){let M=A.hemi[w];M.direction.setFromMatrixPosition(E.matrixWorld),M.direction.transformDirection(p),w++}}}return{setup:o,setupView:a,state:A}}function Dh(n){let e=new r1(n),t=[],A=[];function i(c){l.camera=c,t.length=0,A.length=0}function s(c){t.push(c)}function r(c){A.push(c)}function o(){e.setup(t)}function a(c){e.setupView(t,c)}let l={lightsArray:t,shadowsArray:A,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:a,pushLight:s,pushShadow:r}}function o1(n){let e=new WeakMap;function t(i,s=0){let r=e.get(i),o;return r===void 0?(o=new Dh(n),e.set(i,[o])):s>=r.length?(o=new Dh(n),r.push(o)):o=r[s],o}function A(){e=new WeakMap}return{get:t,dispose:A}}var a1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,l1=`uniform sampler2D shadow_pass;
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
}`;function c1(n,e,t){let A=new os,i=new Le,s=new Le,r=new kt,o=new Mo({depthPacking:Gf}),a=new vo,l={},c=t.maxTextureSize,f={[xn]:EA,[EA]:xn,[ZA]:ZA},h=new $t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:a1,fragmentShader:l1}),u=h.clone();u.defines.HORIZONTAL_PASS=1;let g=new qt;g.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new Yt(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fr;let d=this.type;this.render=function(P,V,q){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||P.length===0)return;let x=n.getRenderTarget(),y=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),Ae=n.state;Ae.setBlending(rn),Ae.buffers.depth.getReversed()===!0?Ae.buffers.color.setClear(0,0,0,0):Ae.buffers.color.setClear(1,1,1,1),Ae.buffers.depth.setTest(!0),Ae.setScissorTest(!1);let se=d!==un&&this.type===un,ce=d===un&&this.type!==un;for(let he=0,de=P.length;he<de;he++){let Pe=P[he],fe=Pe.shadow;if(fe===void 0){console.warn("THREE.WebGLShadowMap:",Pe,"has no shadow.");continue}if(fe.autoUpdate===!1&&fe.needsUpdate===!1)continue;i.copy(fe.mapSize);let Ye=fe.getFrameExtents();if(i.multiply(Ye),s.copy(fe.mapSize),(i.x>c||i.y>c)&&(i.x>c&&(s.x=Math.floor(c/Ye.x),i.x=s.x*Ye.x,fe.mapSize.x=s.x),i.y>c&&(s.y=Math.floor(c/Ye.y),i.y=s.y*Ye.y,fe.mapSize.y=s.y)),fe.map===null||se===!0||ce===!0){let Ke=this.type!==un?{minFilter:HA,magFilter:HA}:{};fe.map!==null&&fe.map.dispose(),fe.map=new BA(i.x,i.y,Ke),fe.map.texture.name=Pe.name+".shadowMap",fe.camera.updateProjectionMatrix()}n.setRenderTarget(fe.map),n.clear();let je=fe.getViewportCount();for(let Ke=0;Ke<je;Ke++){let Mt=fe.getViewport(Ke);r.set(s.x*Mt.x,s.y*Mt.y,s.x*Mt.z,s.y*Mt.w),Ae.viewport(r),fe.updateMatrices(Pe,Ke),A=fe.getFrustum(),M(V,q,fe.camera,Pe,this.type)}fe.isPointLightShadow!==!0&&this.type===un&&Q(fe,q),fe.needsUpdate=!1}d=this.type,p.needsUpdate=!1,n.setRenderTarget(x,y,O)};function Q(P,V){let q=e.update(w);h.defines.VSM_SAMPLES!==P.blurSamples&&(h.defines.VSM_SAMPLES=P.blurSamples,u.defines.VSM_SAMPLES=P.blurSamples,h.needsUpdate=!0,u.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new BA(i.x,i.y)),h.uniforms.shadow_pass.value=P.map.texture,h.uniforms.resolution.value=P.mapSize,h.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(V,null,q,h,w,null),u.uniforms.shadow_pass.value=P.mapPass.texture,u.uniforms.resolution.value=P.mapSize,u.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(V,null,q,u,w,null)}function E(P,V,q,x){let y=null,O=q.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(O!==void 0)y=O;else if(y=q.isPointLight===!0?a:o,n.localClippingEnabled&&V.clipShadows===!0&&Array.isArray(V.clippingPlanes)&&V.clippingPlanes.length!==0||V.displacementMap&&V.displacementScale!==0||V.alphaMap&&V.alphaTest>0||V.map&&V.alphaTest>0||V.alphaToCoverage===!0){let Ae=y.uuid,se=V.uuid,ce=l[Ae];ce===void 0&&(ce={},l[Ae]=ce);let he=ce[se];he===void 0&&(he=y.clone(),ce[se]=he,V.addEventListener("dispose",F)),y=he}if(y.visible=V.visible,y.wireframe=V.wireframe,x===un?y.side=V.shadowSide!==null?V.shadowSide:V.side:y.side=V.shadowSide!==null?V.shadowSide:f[V.side],y.alphaMap=V.alphaMap,y.alphaTest=V.alphaToCoverage===!0?.5:V.alphaTest,y.map=V.map,y.clipShadows=V.clipShadows,y.clippingPlanes=V.clippingPlanes,y.clipIntersection=V.clipIntersection,y.displacementMap=V.displacementMap,y.displacementScale=V.displacementScale,y.displacementBias=V.displacementBias,y.wireframeLinewidth=V.wireframeLinewidth,y.linewidth=V.linewidth,q.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let Ae=n.properties.get(y);Ae.light=q}return y}function M(P,V,q,x,y){if(P.visible===!1)return;if(P.layers.test(V.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&y===un)&&(!P.frustumCulled||A.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,P.matrixWorld);let se=e.update(P),ce=P.material;if(Array.isArray(ce)){let he=se.groups;for(let de=0,Pe=he.length;de<Pe;de++){let fe=he[de],Ye=ce[fe.materialIndex];if(Ye&&Ye.visible){let je=E(P,Ye,x,y);P.onBeforeShadow(n,P,V,q,se,je,fe),n.renderBufferDirect(q,null,se,je,P,fe),P.onAfterShadow(n,P,V,q,se,je,fe)}}}else if(ce.visible){let he=E(P,ce,x,y);P.onBeforeShadow(n,P,V,q,se,he,null),n.renderBufferDirect(q,null,se,he,P,null),P.onAfterShadow(n,P,V,q,se,he,null)}}let Ae=P.children;for(let se=0,ce=Ae.length;se<ce;se++)M(Ae[se],V,q,x,y)}function F(P){P.target.removeEventListener("dispose",F);for(let q in l){let x=l[q],y=P.target.uuid;y in x&&(x[y].dispose(),delete x[y])}}}var f1={[Po]:Ro,[Do]:Lo,[Uo]:No,[di]:Fo,[Ro]:Po,[Lo]:Do,[No]:Uo,[Fo]:di};function h1(n,e){function t(){let m=!1,S=new kt,U=null,W=new kt(0,0,0,0);return{setMask:function(X){U!==X&&!m&&(n.colorMask(X,X,X,X),U=X)},setLocked:function(X){m=X},setClear:function(X,B,Z,ne,oe){oe===!0&&(X*=ne,B*=ne,Z*=ne),S.set(X,B,Z,ne),W.equals(S)===!1&&(n.clearColor(X,B,Z,ne),W.copy(S))},reset:function(){m=!1,U=null,W.set(-1,0,0,0)}}}function A(){let m=!1,S=!1,U=null,W=null,X=null;return{setReversed:function(B){if(S!==B){let Z=e.get("EXT_clip_control");B?Z.clipControlEXT(Z.LOWER_LEFT_EXT,Z.ZERO_TO_ONE_EXT):Z.clipControlEXT(Z.LOWER_LEFT_EXT,Z.NEGATIVE_ONE_TO_ONE_EXT),S=B;let ne=X;X=null,this.setClear(ne)}},getReversed:function(){return S},setTest:function(B){B?Te(n.DEPTH_TEST):nt(n.DEPTH_TEST)},setMask:function(B){U!==B&&!m&&(n.depthMask(B),U=B)},setFunc:function(B){if(S&&(B=f1[B]),W!==B){switch(B){case Po:n.depthFunc(n.NEVER);break;case Ro:n.depthFunc(n.ALWAYS);break;case Do:n.depthFunc(n.LESS);break;case di:n.depthFunc(n.LEQUAL);break;case Uo:n.depthFunc(n.EQUAL);break;case Fo:n.depthFunc(n.GEQUAL);break;case Lo:n.depthFunc(n.GREATER);break;case No:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}W=B}},setLocked:function(B){m=B},setClear:function(B){X!==B&&(S&&(B=1-B),n.clearDepth(B),X=B)},reset:function(){m=!1,U=null,W=null,X=null,S=!1}}}function i(){let m=!1,S=null,U=null,W=null,X=null,B=null,Z=null,ne=null,oe=null;return{setTest:function(Ee){m||(Ee?Te(n.STENCIL_TEST):nt(n.STENCIL_TEST))},setMask:function(Ee){S!==Ee&&!m&&(n.stencilMask(Ee),S=Ee)},setFunc:function(Ee,qe,Oe){(U!==Ee||W!==qe||X!==Oe)&&(n.stencilFunc(Ee,qe,Oe),U=Ee,W=qe,X=Oe)},setOp:function(Ee,qe,Oe){(B!==Ee||Z!==qe||ne!==Oe)&&(n.stencilOp(Ee,qe,Oe),B=Ee,Z=qe,ne=Oe)},setLocked:function(Ee){m=Ee},setClear:function(Ee){oe!==Ee&&(n.clearStencil(Ee),oe=Ee)},reset:function(){m=!1,S=null,U=null,W=null,X=null,B=null,Z=null,ne=null,oe=null}}}let s=new t,r=new A,o=new i,a=new WeakMap,l=new WeakMap,c={},f={},h=new WeakMap,u=[],g=null,w=!1,p=null,d=null,Q=null,E=null,M=null,F=null,P=null,V=new Bt(0,0,0),q=0,x=!1,y=null,O=null,Ae=null,se=null,ce=null,he=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),de=!1,Pe=0,fe=n.getParameter(n.VERSION);fe.indexOf("WebGL")!==-1?(Pe=parseFloat(/^WebGL (\d)/.exec(fe)[1]),de=Pe>=1):fe.indexOf("OpenGL ES")!==-1&&(Pe=parseFloat(/^OpenGL ES (\d)/.exec(fe)[1]),de=Pe>=2);let Ye=null,je={},Ke=n.getParameter(n.SCISSOR_BOX),Mt=n.getParameter(n.VIEWPORT),vt=new kt().fromArray(Ke),ft=new kt().fromArray(Mt);function It(m,S,U,W){let X=new Uint8Array(4),B=n.createTexture();n.bindTexture(m,B),n.texParameteri(m,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(m,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Z=0;Z<U;Z++)m===n.TEXTURE_3D||m===n.TEXTURE_2D_ARRAY?n.texImage3D(S,0,n.RGBA,1,1,W,0,n.RGBA,n.UNSIGNED_BYTE,X):n.texImage2D(S+Z,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,X);return B}let ye={};ye[n.TEXTURE_2D]=It(n.TEXTURE_2D,n.TEXTURE_2D,1),ye[n.TEXTURE_CUBE_MAP]=It(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[n.TEXTURE_2D_ARRAY]=It(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ye[n.TEXTURE_3D]=It(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),Te(n.DEPTH_TEST),r.setFunc(di),ie(!1),Qe(Pl),Te(n.CULL_FACE),be(rn);function Te(m){c[m]!==!0&&(n.enable(m),c[m]=!0)}function nt(m){c[m]!==!1&&(n.disable(m),c[m]=!1)}function re(m,S){return f[m]!==S?(n.bindFramebuffer(m,S),f[m]=S,m===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=S),m===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=S),!0):!1}function Me(m,S){let U=u,W=!1;if(m){U=h.get(S),U===void 0&&(U=[],h.set(S,U));let X=m.textures;if(U.length!==X.length||U[0]!==n.COLOR_ATTACHMENT0){for(let B=0,Z=X.length;B<Z;B++)U[B]=n.COLOR_ATTACHMENT0+B;U.length=X.length,W=!0}}else U[0]!==n.BACK&&(U[0]=n.BACK,W=!0);W&&n.drawBuffers(U)}function Fe(m){return g!==m?(n.useProgram(m),g=m,!0):!1}let lt={[Yn]:n.FUNC_ADD,[vf]:n.FUNC_SUBTRACT,[If]:n.FUNC_REVERSE_SUBTRACT};lt[Ef]=n.MIN,lt[yf]=n.MAX;let L={[Qf]:n.ZERO,[bf]:n.ONE,[xf]:n.SRC_COLOR,[to]:n.SRC_ALPHA,[Rf]:n.SRC_ALPHA_SATURATE,[Tf]:n.DST_COLOR,[Sf]:n.DST_ALPHA,[Cf]:n.ONE_MINUS_SRC_COLOR,[Ao]:n.ONE_MINUS_SRC_ALPHA,[Pf]:n.ONE_MINUS_DST_COLOR,[Bf]:n.ONE_MINUS_DST_ALPHA,[Df]:n.CONSTANT_COLOR,[Uf]:n.ONE_MINUS_CONSTANT_COLOR,[Ff]:n.CONSTANT_ALPHA,[Lf]:n.ONE_MINUS_CONSTANT_ALPHA};function be(m,S,U,W,X,B,Z,ne,oe,Ee){if(m===rn){w===!0&&(nt(n.BLEND),w=!1);return}if(w===!1&&(Te(n.BLEND),w=!0),m!==Mf){if(m!==p||Ee!==x){if((d!==Yn||M!==Yn)&&(n.blendEquation(n.FUNC_ADD),d=Yn,M=Yn),Ee)switch(m){case ui:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Rl:n.blendFunc(n.ONE,n.ONE);break;case Dl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ul:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",m);break}else switch(m){case ui:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Rl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Dl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ul:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",m);break}Q=null,E=null,F=null,P=null,V.set(0,0,0),q=0,p=m,x=Ee}return}X=X||S,B=B||U,Z=Z||W,(S!==d||X!==M)&&(n.blendEquationSeparate(lt[S],lt[X]),d=S,M=X),(U!==Q||W!==E||B!==F||Z!==P)&&(n.blendFuncSeparate(L[U],L[W],L[B],L[Z]),Q=U,E=W,F=B,P=Z),(ne.equals(V)===!1||oe!==q)&&(n.blendColor(ne.r,ne.g,ne.b,oe),V.copy(ne),q=oe),p=m,x=!1}function le(m,S){m.side===ZA?nt(n.CULL_FACE):Te(n.CULL_FACE);let U=m.side===EA;S&&(U=!U),ie(U),m.blending===ui&&m.transparent===!1?be(rn):be(m.blending,m.blendEquation,m.blendSrc,m.blendDst,m.blendEquationAlpha,m.blendSrcAlpha,m.blendDstAlpha,m.blendColor,m.blendAlpha,m.premultipliedAlpha),r.setFunc(m.depthFunc),r.setTest(m.depthTest),r.setMask(m.depthWrite),s.setMask(m.colorWrite);let W=m.stencilWrite;o.setTest(W),W&&(o.setMask(m.stencilWriteMask),o.setFunc(m.stencilFunc,m.stencilRef,m.stencilFuncMask),o.setOp(m.stencilFail,m.stencilZFail,m.stencilZPass)),Ce(m.polygonOffset,m.polygonOffsetFactor,m.polygonOffsetUnits),m.alphaToCoverage===!0?Te(n.SAMPLE_ALPHA_TO_COVERAGE):nt(n.SAMPLE_ALPHA_TO_COVERAGE)}function ie(m){y!==m&&(m?n.frontFace(n.CW):n.frontFace(n.CCW),y=m)}function Qe(m){m!==gf?(Te(n.CULL_FACE),m!==O&&(m===Pl?n.cullFace(n.BACK):m===mf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):nt(n.CULL_FACE),O=m}function ze(m){m!==Ae&&(de&&n.lineWidth(m),Ae=m)}function Ce(m,S,U){m?(Te(n.POLYGON_OFFSET_FILL),(se!==S||ce!==U)&&(n.polygonOffset(S,U),se=S,ce=U)):nt(n.POLYGON_OFFSET_FILL)}function Re(m){m?Te(n.SCISSOR_TEST):nt(n.SCISSOR_TEST)}function ut(m){m===void 0&&(m=n.TEXTURE0+he-1),Ye!==m&&(n.activeTexture(m),Ye=m)}function mt(m,S,U){U===void 0&&(Ye===null?U=n.TEXTURE0+he-1:U=Ye);let W=je[U];W===void 0&&(W={type:void 0,texture:void 0},je[U]=W),(W.type!==m||W.texture!==S)&&(Ye!==U&&(n.activeTexture(U),Ye=U),n.bindTexture(m,S||ye[m]),W.type=m,W.texture=S)}function R(){let m=je[Ye];m!==void 0&&m.type!==void 0&&(n.bindTexture(m.type,null),m.type=void 0,m.texture=void 0)}function v(){try{n.compressedTexImage2D(...arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function ee(){try{n.compressedTexImage3D(...arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function pe(){try{n.texSubImage2D(...arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function Be(){try{n.texSubImage3D(...arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function ve(){try{n.compressedTexSubImage2D(...arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function rt(){try{n.compressedTexSubImage3D(...arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function ke(){try{n.texStorage2D(...arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function b(){try{n.texStorage3D(...arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function J(){try{n.texImage2D(...arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function D(){try{n.texImage3D(...arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function T(m){vt.equals(m)===!1&&(n.scissor(m.x,m.y,m.z,m.w),vt.copy(m))}function k(m){ft.equals(m)===!1&&(n.viewport(m.x,m.y,m.z,m.w),ft.copy(m))}function z(m,S){let U=l.get(S);U===void 0&&(U=new WeakMap,l.set(S,U));let W=U.get(m);W===void 0&&(W=n.getUniformBlockIndex(S,m.name),U.set(m,W))}function C(m,S){let W=l.get(S).get(m);a.get(S)!==W&&(n.uniformBlockBinding(S,W,m.__bindingPointIndex),a.set(S,W))}function N(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},Ye=null,je={},f={},h=new WeakMap,u=[],g=null,w=!1,p=null,d=null,Q=null,E=null,M=null,F=null,P=null,V=new Bt(0,0,0),q=0,x=!1,y=null,O=null,Ae=null,se=null,ce=null,vt.set(0,0,n.canvas.width,n.canvas.height),ft.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:Te,disable:nt,bindFramebuffer:re,drawBuffers:Me,useProgram:Fe,setBlending:be,setMaterial:le,setFlipSided:ie,setCullFace:Qe,setLineWidth:ze,setPolygonOffset:Ce,setScissorTest:Re,activeTexture:ut,bindTexture:mt,unbindTexture:R,compressedTexImage2D:v,compressedTexImage3D:ee,texImage2D:J,texImage3D:D,updateUBOMapping:z,uniformBlockBinding:C,texStorage2D:ke,texStorage3D:b,texSubImage2D:pe,texSubImage3D:Be,compressedTexSubImage2D:ve,compressedTexSubImage3D:rt,scissor:T,viewport:k,reset:N}}function u1(n,e,t,A,i,s,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Le,c=new WeakMap,f,h=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,v){return u?new OffscreenCanvas(R,v):Ws("canvas")}function w(R,v,ee){let pe=1,Be=mt(R);if((Be.width>ee||Be.height>ee)&&(pe=ee/Math.max(Be.width,Be.height)),pe<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ve=Math.floor(pe*Be.width),rt=Math.floor(pe*Be.height);f===void 0&&(f=g(ve,rt));let ke=v?g(ve,rt):f;return ke.width=ve,ke.height=rt,ke.getContext("2d").drawImage(R,0,0,ve,rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Be.width+"x"+Be.height+") to ("+ve+"x"+rt+")."),ke}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Be.width+"x"+Be.height+")."),R;return R}function p(R){return R.generateMipmaps}function d(R){n.generateMipmap(R)}function Q(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(R,v,ee,pe,Be=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ve=v;if(v===n.RED&&(ee===n.FLOAT&&(ve=n.R32F),ee===n.HALF_FLOAT&&(ve=n.R16F),ee===n.UNSIGNED_BYTE&&(ve=n.R8)),v===n.RED_INTEGER&&(ee===n.UNSIGNED_BYTE&&(ve=n.R8UI),ee===n.UNSIGNED_SHORT&&(ve=n.R16UI),ee===n.UNSIGNED_INT&&(ve=n.R32UI),ee===n.BYTE&&(ve=n.R8I),ee===n.SHORT&&(ve=n.R16I),ee===n.INT&&(ve=n.R32I)),v===n.RG&&(ee===n.FLOAT&&(ve=n.RG32F),ee===n.HALF_FLOAT&&(ve=n.RG16F),ee===n.UNSIGNED_BYTE&&(ve=n.RG8)),v===n.RG_INTEGER&&(ee===n.UNSIGNED_BYTE&&(ve=n.RG8UI),ee===n.UNSIGNED_SHORT&&(ve=n.RG16UI),ee===n.UNSIGNED_INT&&(ve=n.RG32UI),ee===n.BYTE&&(ve=n.RG8I),ee===n.SHORT&&(ve=n.RG16I),ee===n.INT&&(ve=n.RG32I)),v===n.RGB_INTEGER&&(ee===n.UNSIGNED_BYTE&&(ve=n.RGB8UI),ee===n.UNSIGNED_SHORT&&(ve=n.RGB16UI),ee===n.UNSIGNED_INT&&(ve=n.RGB32UI),ee===n.BYTE&&(ve=n.RGB8I),ee===n.SHORT&&(ve=n.RGB16I),ee===n.INT&&(ve=n.RGB32I)),v===n.RGBA_INTEGER&&(ee===n.UNSIGNED_BYTE&&(ve=n.RGBA8UI),ee===n.UNSIGNED_SHORT&&(ve=n.RGBA16UI),ee===n.UNSIGNED_INT&&(ve=n.RGBA32UI),ee===n.BYTE&&(ve=n.RGBA8I),ee===n.SHORT&&(ve=n.RGBA16I),ee===n.INT&&(ve=n.RGBA32I)),v===n.RGB&&(ee===n.UNSIGNED_INT_5_9_9_9_REV&&(ve=n.RGB9_E5),ee===n.UNSIGNED_INT_10F_11F_11F_REV&&(ve=n.R11F_G11F_B10F)),v===n.RGBA){let rt=Be?ks:Ft.getTransfer(pe);ee===n.FLOAT&&(ve=n.RGBA32F),ee===n.HALF_FLOAT&&(ve=n.RGBA16F),ee===n.UNSIGNED_BYTE&&(ve=rt===Nt?n.SRGB8_ALPHA8:n.RGBA8),ee===n.UNSIGNED_SHORT_4_4_4_4&&(ve=n.RGBA4),ee===n.UNSIGNED_SHORT_5_5_5_1&&(ve=n.RGB5_A1)}return(ve===n.R16F||ve===n.R32F||ve===n.RG16F||ve===n.RG32F||ve===n.RGBA16F||ve===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ve}function M(R,v){let ee;return R?v===null||v===Kn||v===ds?ee=n.DEPTH24_STENCIL8:v===dn?ee=n.DEPTH32F_STENCIL8:v===us&&(ee=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Kn||v===ds?ee=n.DEPTH_COMPONENT24:v===dn?ee=n.DEPTH_COMPONENT32F:v===us&&(ee=n.DEPTH_COMPONENT16),ee}function F(R,v){return p(R)===!0||R.isFramebufferTexture&&R.minFilter!==HA&&R.minFilter!==CA?Math.log2(Math.max(v.width,v.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?v.mipmaps.length:1}function P(R){let v=R.target;v.removeEventListener("dispose",P),q(v),v.isVideoTexture&&c.delete(v)}function V(R){let v=R.target;v.removeEventListener("dispose",V),y(v)}function q(R){let v=A.get(R);if(v.__webglInit===void 0)return;let ee=R.source,pe=h.get(ee);if(pe){let Be=pe[v.__cacheKey];Be.usedTimes--,Be.usedTimes===0&&x(R),Object.keys(pe).length===0&&h.delete(ee)}A.remove(R)}function x(R){let v=A.get(R);n.deleteTexture(v.__webglTexture);let ee=R.source,pe=h.get(ee);delete pe[v.__cacheKey],r.memory.textures--}function y(R){let v=A.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),A.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(v.__webglFramebuffer[pe]))for(let Be=0;Be<v.__webglFramebuffer[pe].length;Be++)n.deleteFramebuffer(v.__webglFramebuffer[pe][Be]);else n.deleteFramebuffer(v.__webglFramebuffer[pe]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[pe])}else{if(Array.isArray(v.__webglFramebuffer))for(let pe=0;pe<v.__webglFramebuffer.length;pe++)n.deleteFramebuffer(v.__webglFramebuffer[pe]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let pe=0;pe<v.__webglColorRenderbuffer.length;pe++)v.__webglColorRenderbuffer[pe]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[pe]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let ee=R.textures;for(let pe=0,Be=ee.length;pe<Be;pe++){let ve=A.get(ee[pe]);ve.__webglTexture&&(n.deleteTexture(ve.__webglTexture),r.memory.textures--),A.remove(ee[pe])}A.remove(R)}let O=0;function Ae(){O=0}function se(){let R=O;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),O+=1,R}function ce(R){let v=[];return v.push(R.wrapS),v.push(R.wrapT),v.push(R.wrapR||0),v.push(R.magFilter),v.push(R.minFilter),v.push(R.anisotropy),v.push(R.internalFormat),v.push(R.format),v.push(R.type),v.push(R.generateMipmaps),v.push(R.premultiplyAlpha),v.push(R.flipY),v.push(R.unpackAlignment),v.push(R.colorSpace),v.join()}function he(R,v){let ee=A.get(R);if(R.isVideoTexture&&Re(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&ee.__version!==R.version){let pe=R.image;if(pe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ye(ee,R,v);return}}else R.isExternalTexture&&(ee.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,ee.__webglTexture,n.TEXTURE0+v)}function de(R,v){let ee=A.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&ee.__version!==R.version){ye(ee,R,v);return}t.bindTexture(n.TEXTURE_2D_ARRAY,ee.__webglTexture,n.TEXTURE0+v)}function Pe(R,v){let ee=A.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&ee.__version!==R.version){ye(ee,R,v);return}t.bindTexture(n.TEXTURE_3D,ee.__webglTexture,n.TEXTURE0+v)}function fe(R,v){let ee=A.get(R);if(R.version>0&&ee.__version!==R.version){Te(ee,R,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture,n.TEXTURE0+v)}let Ye={[no]:n.REPEAT,[Xn]:n.CLAMP_TO_EDGE,[io]:n.MIRRORED_REPEAT},je={[HA]:n.NEAREST,[Hf]:n.NEAREST_MIPMAP_NEAREST,[ur]:n.NEAREST_MIPMAP_LINEAR,[CA]:n.LINEAR,[Vo]:n.LINEAR_MIPMAP_NEAREST,[jn]:n.LINEAR_MIPMAP_LINEAR},Ke={[jf]:n.NEVER,[Ah]:n.ALWAYS,[Kf]:n.LESS,[Yl]:n.LEQUAL,[_f]:n.EQUAL,[th]:n.GEQUAL,[$f]:n.GREATER,[eh]:n.NOTEQUAL};function Mt(R,v){if(v.type===dn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===CA||v.magFilter===Vo||v.magFilter===ur||v.magFilter===jn||v.minFilter===CA||v.minFilter===Vo||v.minFilter===ur||v.minFilter===jn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,Ye[v.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Ye[v.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Ye[v.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,je[v.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,je[v.minFilter]),v.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Ke[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===HA||v.minFilter!==ur&&v.minFilter!==jn||v.type===dn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||A.get(v).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,i.getMaxAnisotropy())),A.get(v).__currentAnisotropy=v.anisotropy}}}function vt(R,v){let ee=!1;R.__webglInit===void 0&&(R.__webglInit=!0,v.addEventListener("dispose",P));let pe=v.source,Be=h.get(pe);Be===void 0&&(Be={},h.set(pe,Be));let ve=ce(v);if(ve!==R.__cacheKey){Be[ve]===void 0&&(Be[ve]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,ee=!0),Be[ve].usedTimes++;let rt=Be[R.__cacheKey];rt!==void 0&&(Be[R.__cacheKey].usedTimes--,rt.usedTimes===0&&x(v)),R.__cacheKey=ve,R.__webglTexture=Be[ve].texture}return ee}function ft(R,v,ee){return Math.floor(Math.floor(R/ee)/v)}function It(R,v,ee,pe){let ve=R.updateRanges;if(ve.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,ee,pe,v.data);else{ve.sort((D,T)=>D.start-T.start);let rt=0;for(let D=1;D<ve.length;D++){let T=ve[rt],k=ve[D],z=T.start+T.count,C=ft(k.start,v.width,4),N=ft(T.start,v.width,4);k.start<=z+1&&C===N&&ft(k.start+k.count-1,v.width,4)===C?T.count=Math.max(T.count,k.start+k.count-T.start):(++rt,ve[rt]=k)}ve.length=rt+1;let ke=n.getParameter(n.UNPACK_ROW_LENGTH),b=n.getParameter(n.UNPACK_SKIP_PIXELS),J=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let D=0,T=ve.length;D<T;D++){let k=ve[D],z=Math.floor(k.start/4),C=Math.ceil(k.count/4),N=z%v.width,m=Math.floor(z/v.width),S=C,U=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,N),n.pixelStorei(n.UNPACK_SKIP_ROWS,m),t.texSubImage2D(n.TEXTURE_2D,0,N,m,S,U,ee,pe,v.data)}R.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ke),n.pixelStorei(n.UNPACK_SKIP_PIXELS,b),n.pixelStorei(n.UNPACK_SKIP_ROWS,J)}}function ye(R,v,ee){let pe=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(pe=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(pe=n.TEXTURE_3D);let Be=vt(R,v),ve=v.source;t.bindTexture(pe,R.__webglTexture,n.TEXTURE0+ee);let rt=A.get(ve);if(ve.version!==rt.__version||Be===!0){t.activeTexture(n.TEXTURE0+ee);let ke=Ft.getPrimaries(Ft.workingColorSpace),b=v.colorSpace===Rn?null:Ft.getPrimaries(v.colorSpace),J=v.colorSpace===Rn||ke===b?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let D=w(v.image,!1,i.maxTextureSize);D=ut(v,D);let T=s.convert(v.format,v.colorSpace),k=s.convert(v.type),z=E(v.internalFormat,T,k,v.colorSpace,v.isVideoTexture);Mt(pe,v);let C,N=v.mipmaps,m=v.isVideoTexture!==!0,S=rt.__version===void 0||Be===!0,U=ve.dataReady,W=F(v,D);if(v.isDepthTexture)z=M(v.format===ps,v.type),S&&(m?t.texStorage2D(n.TEXTURE_2D,1,z,D.width,D.height):t.texImage2D(n.TEXTURE_2D,0,z,D.width,D.height,0,T,k,null));else if(v.isDataTexture)if(N.length>0){m&&S&&t.texStorage2D(n.TEXTURE_2D,W,z,N[0].width,N[0].height);for(let X=0,B=N.length;X<B;X++)C=N[X],m?U&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,C.width,C.height,T,k,C.data):t.texImage2D(n.TEXTURE_2D,X,z,C.width,C.height,0,T,k,C.data);v.generateMipmaps=!1}else m?(S&&t.texStorage2D(n.TEXTURE_2D,W,z,D.width,D.height),U&&It(v,D,T,k)):t.texImage2D(n.TEXTURE_2D,0,z,D.width,D.height,0,T,k,D.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){m&&S&&t.texStorage3D(n.TEXTURE_2D_ARRAY,W,z,N[0].width,N[0].height,D.depth);for(let X=0,B=N.length;X<B;X++)if(C=N[X],v.format!==jA)if(T!==null)if(m){if(U)if(v.layerUpdates.size>0){let Z=_l(C.width,C.height,v.format,v.type);for(let ne of v.layerUpdates){let oe=C.data.subarray(ne*Z/C.data.BYTES_PER_ELEMENT,(ne+1)*Z/C.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,ne,C.width,C.height,1,T,oe)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,C.width,C.height,D.depth,T,C.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,X,z,C.width,C.height,D.depth,0,C.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else m?U&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,C.width,C.height,D.depth,T,k,C.data):t.texImage3D(n.TEXTURE_2D_ARRAY,X,z,C.width,C.height,D.depth,0,T,k,C.data)}else{m&&S&&t.texStorage2D(n.TEXTURE_2D,W,z,N[0].width,N[0].height);for(let X=0,B=N.length;X<B;X++)C=N[X],v.format!==jA?T!==null?m?U&&t.compressedTexSubImage2D(n.TEXTURE_2D,X,0,0,C.width,C.height,T,C.data):t.compressedTexImage2D(n.TEXTURE_2D,X,z,C.width,C.height,0,C.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):m?U&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,C.width,C.height,T,k,C.data):t.texImage2D(n.TEXTURE_2D,X,z,C.width,C.height,0,T,k,C.data)}else if(v.isDataArrayTexture)if(m){if(S&&t.texStorage3D(n.TEXTURE_2D_ARRAY,W,z,D.width,D.height,D.depth),U)if(v.layerUpdates.size>0){let X=_l(D.width,D.height,v.format,v.type);for(let B of v.layerUpdates){let Z=D.data.subarray(B*X/D.data.BYTES_PER_ELEMENT,(B+1)*X/D.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,B,D.width,D.height,1,T,k,Z)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,D.width,D.height,D.depth,T,k,D.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,z,D.width,D.height,D.depth,0,T,k,D.data);else if(v.isData3DTexture)m?(S&&t.texStorage3D(n.TEXTURE_3D,W,z,D.width,D.height,D.depth),U&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,D.width,D.height,D.depth,T,k,D.data)):t.texImage3D(n.TEXTURE_3D,0,z,D.width,D.height,D.depth,0,T,k,D.data);else if(v.isFramebufferTexture){if(S)if(m)t.texStorage2D(n.TEXTURE_2D,W,z,D.width,D.height);else{let X=D.width,B=D.height;for(let Z=0;Z<W;Z++)t.texImage2D(n.TEXTURE_2D,Z,z,X,B,0,T,k,null),X>>=1,B>>=1}}else if(N.length>0){if(m&&S){let X=mt(N[0]);t.texStorage2D(n.TEXTURE_2D,W,z,X.width,X.height)}for(let X=0,B=N.length;X<B;X++)C=N[X],m?U&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,T,k,C):t.texImage2D(n.TEXTURE_2D,X,z,T,k,C);v.generateMipmaps=!1}else if(m){if(S){let X=mt(D);t.texStorage2D(n.TEXTURE_2D,W,z,X.width,X.height)}U&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,T,k,D)}else t.texImage2D(n.TEXTURE_2D,0,z,T,k,D);p(v)&&d(pe),rt.__version=ve.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function Te(R,v,ee){if(v.image.length!==6)return;let pe=vt(R,v),Be=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+ee);let ve=A.get(Be);if(Be.version!==ve.__version||pe===!0){t.activeTexture(n.TEXTURE0+ee);let rt=Ft.getPrimaries(Ft.workingColorSpace),ke=v.colorSpace===Rn?null:Ft.getPrimaries(v.colorSpace),b=v.colorSpace===Rn||rt===ke?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,b);let J=v.isCompressedTexture||v.image[0].isCompressedTexture,D=v.image[0]&&v.image[0].isDataTexture,T=[];for(let B=0;B<6;B++)!J&&!D?T[B]=w(v.image[B],!0,i.maxCubemapSize):T[B]=D?v.image[B].image:v.image[B],T[B]=ut(v,T[B]);let k=T[0],z=s.convert(v.format,v.colorSpace),C=s.convert(v.type),N=E(v.internalFormat,z,C,v.colorSpace),m=v.isVideoTexture!==!0,S=ve.__version===void 0||pe===!0,U=Be.dataReady,W=F(v,k);Mt(n.TEXTURE_CUBE_MAP,v);let X;if(J){m&&S&&t.texStorage2D(n.TEXTURE_CUBE_MAP,W,N,k.width,k.height);for(let B=0;B<6;B++){X=T[B].mipmaps;for(let Z=0;Z<X.length;Z++){let ne=X[Z];v.format!==jA?z!==null?m?U&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,Z,0,0,ne.width,ne.height,z,ne.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,Z,N,ne.width,ne.height,0,ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):m?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,Z,0,0,ne.width,ne.height,z,C,ne.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,Z,N,ne.width,ne.height,0,z,C,ne.data)}}}else{if(X=v.mipmaps,m&&S){X.length>0&&W++;let B=mt(T[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,W,N,B.width,B.height)}for(let B=0;B<6;B++)if(D){m?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,0,0,T[B].width,T[B].height,z,C,T[B].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,N,T[B].width,T[B].height,0,z,C,T[B].data);for(let Z=0;Z<X.length;Z++){let oe=X[Z].image[B].image;m?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,Z+1,0,0,oe.width,oe.height,z,C,oe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,Z+1,N,oe.width,oe.height,0,z,C,oe.data)}}else{m?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,0,0,z,C,T[B]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,N,z,C,T[B]);for(let Z=0;Z<X.length;Z++){let ne=X[Z];m?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,Z+1,0,0,z,C,ne.image[B]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,Z+1,N,z,C,ne.image[B])}}}p(v)&&d(n.TEXTURE_CUBE_MAP),ve.__version=Be.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function nt(R,v,ee,pe,Be,ve){let rt=s.convert(ee.format,ee.colorSpace),ke=s.convert(ee.type),b=E(ee.internalFormat,rt,ke,ee.colorSpace),J=A.get(v),D=A.get(ee);if(D.__renderTarget=v,!J.__hasExternalTextures){let T=Math.max(1,v.width>>ve),k=Math.max(1,v.height>>ve);Be===n.TEXTURE_3D||Be===n.TEXTURE_2D_ARRAY?t.texImage3D(Be,ve,b,T,k,v.depth,0,rt,ke,null):t.texImage2D(Be,ve,b,T,k,0,rt,ke,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),Ce(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,Be,D.__webglTexture,0,ze(v)):(Be===n.TEXTURE_2D||Be>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Be<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,pe,Be,D.__webglTexture,ve),t.bindFramebuffer(n.FRAMEBUFFER,null)}function re(R,v,ee){if(n.bindRenderbuffer(n.RENDERBUFFER,R),v.depthBuffer){let pe=v.depthTexture,Be=pe&&pe.isDepthTexture?pe.type:null,ve=M(v.stencilBuffer,Be),rt=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ke=ze(v);Ce(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ke,ve,v.width,v.height):ee?n.renderbufferStorageMultisample(n.RENDERBUFFER,ke,ve,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,ve,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,R)}else{let pe=v.textures;for(let Be=0;Be<pe.length;Be++){let ve=pe[Be],rt=s.convert(ve.format,ve.colorSpace),ke=s.convert(ve.type),b=E(ve.internalFormat,rt,ke,ve.colorSpace),J=ze(v);ee&&Ce(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,J,b,v.width,v.height):Ce(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,J,b,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,b,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Me(R,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let pe=A.get(v.depthTexture);pe.__renderTarget=v,(!pe.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),he(v.depthTexture,0);let Be=pe.__webglTexture,ve=ze(v);if(v.depthTexture.format===ts)Ce(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Be,0,ve):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Be,0);else if(v.depthTexture.format===ps)Ce(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Be,0,ve):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Be,0);else throw new Error("Unknown depthTexture format")}function Fe(R){let v=A.get(R),ee=R.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==R.depthTexture){let pe=R.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),pe){let Be=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,pe.removeEventListener("dispose",Be)};pe.addEventListener("dispose",Be),v.__depthDisposeCallback=Be}v.__boundDepthTexture=pe}if(R.depthTexture&&!v.__autoAllocateDepthBuffer){if(ee)throw new Error("target.depthTexture not supported in Cube render targets");let pe=R.texture.mipmaps;pe&&pe.length>0?Me(v.__webglFramebuffer[0],R):Me(v.__webglFramebuffer,R)}else if(ee){v.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[pe]),v.__webglDepthbuffer[pe]===void 0)v.__webglDepthbuffer[pe]=n.createRenderbuffer(),re(v.__webglDepthbuffer[pe],R,!1);else{let Be=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=v.__webglDepthbuffer[pe];n.bindRenderbuffer(n.RENDERBUFFER,ve),n.framebufferRenderbuffer(n.FRAMEBUFFER,Be,n.RENDERBUFFER,ve)}}else{let pe=R.texture.mipmaps;if(pe&&pe.length>0?t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),re(v.__webglDepthbuffer,R,!1);else{let Be=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ve),n.framebufferRenderbuffer(n.FRAMEBUFFER,Be,n.RENDERBUFFER,ve)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function lt(R,v,ee){let pe=A.get(R);v!==void 0&&nt(pe.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ee!==void 0&&Fe(R)}function L(R){let v=R.texture,ee=A.get(R),pe=A.get(v);R.addEventListener("dispose",V);let Be=R.textures,ve=R.isWebGLCubeRenderTarget===!0,rt=Be.length>1;if(rt||(pe.__webglTexture===void 0&&(pe.__webglTexture=n.createTexture()),pe.__version=v.version,r.memory.textures++),ve){ee.__webglFramebuffer=[];for(let ke=0;ke<6;ke++)if(v.mipmaps&&v.mipmaps.length>0){ee.__webglFramebuffer[ke]=[];for(let b=0;b<v.mipmaps.length;b++)ee.__webglFramebuffer[ke][b]=n.createFramebuffer()}else ee.__webglFramebuffer[ke]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){ee.__webglFramebuffer=[];for(let ke=0;ke<v.mipmaps.length;ke++)ee.__webglFramebuffer[ke]=n.createFramebuffer()}else ee.__webglFramebuffer=n.createFramebuffer();if(rt)for(let ke=0,b=Be.length;ke<b;ke++){let J=A.get(Be[ke]);J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture(),r.memory.textures++)}if(R.samples>0&&Ce(R)===!1){ee.__webglMultisampledFramebuffer=n.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let ke=0;ke<Be.length;ke++){let b=Be[ke];ee.__webglColorRenderbuffer[ke]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ee.__webglColorRenderbuffer[ke]);let J=s.convert(b.format,b.colorSpace),D=s.convert(b.type),T=E(b.internalFormat,J,D,b.colorSpace,R.isXRRenderTarget===!0),k=ze(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,k,T,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.RENDERBUFFER,ee.__webglColorRenderbuffer[ke])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(ee.__webglDepthRenderbuffer=n.createRenderbuffer(),re(ee.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ve){t.bindTexture(n.TEXTURE_CUBE_MAP,pe.__webglTexture),Mt(n.TEXTURE_CUBE_MAP,v);for(let ke=0;ke<6;ke++)if(v.mipmaps&&v.mipmaps.length>0)for(let b=0;b<v.mipmaps.length;b++)nt(ee.__webglFramebuffer[ke][b],R,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,b);else nt(ee.__webglFramebuffer[ke],R,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0);p(v)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(rt){for(let ke=0,b=Be.length;ke<b;ke++){let J=Be[ke],D=A.get(J),T=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(T=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(T,D.__webglTexture),Mt(T,J),nt(ee.__webglFramebuffer,R,J,n.COLOR_ATTACHMENT0+ke,T,0),p(J)&&d(T)}t.unbindTexture()}else{let ke=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ke=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ke,pe.__webglTexture),Mt(ke,v),v.mipmaps&&v.mipmaps.length>0)for(let b=0;b<v.mipmaps.length;b++)nt(ee.__webglFramebuffer[b],R,v,n.COLOR_ATTACHMENT0,ke,b);else nt(ee.__webglFramebuffer,R,v,n.COLOR_ATTACHMENT0,ke,0);p(v)&&d(ke),t.unbindTexture()}R.depthBuffer&&Fe(R)}function be(R){let v=R.textures;for(let ee=0,pe=v.length;ee<pe;ee++){let Be=v[ee];if(p(Be)){let ve=Q(R),rt=A.get(Be).__webglTexture;t.bindTexture(ve,rt),d(ve),t.unbindTexture()}}}let le=[],ie=[];function Qe(R){if(R.samples>0){if(Ce(R)===!1){let v=R.textures,ee=R.width,pe=R.height,Be=n.COLOR_BUFFER_BIT,ve=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=A.get(R),ke=v.length>1;if(ke)for(let J=0;J<v.length;J++)t.bindFramebuffer(n.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,rt.__webglMultisampledFramebuffer);let b=R.texture.mipmaps;b&&b.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,rt.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,rt.__webglFramebuffer);for(let J=0;J<v.length;J++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Be|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Be|=n.STENCIL_BUFFER_BIT)),ke){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,rt.__webglColorRenderbuffer[J]);let D=A.get(v[J]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,D,0)}n.blitFramebuffer(0,0,ee,pe,0,0,ee,pe,Be,n.NEAREST),a===!0&&(le.length=0,ie.length=0,le.push(n.COLOR_ATTACHMENT0+J),R.depthBuffer&&R.resolveDepthBuffer===!1&&(le.push(ve),ie.push(ve),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ie)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,le))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ke)for(let J=0;J<v.length;J++){t.bindFramebuffer(n.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,rt.__webglColorRenderbuffer[J]);let D=A.get(v[J]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.TEXTURE_2D,D,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,rt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&a){let v=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function ze(R){return Math.min(i.maxSamples,R.samples)}function Ce(R){let v=A.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Re(R){let v=r.render.frame;c.get(R)!==v&&(c.set(R,v),R.update())}function ut(R,v){let ee=R.colorSpace,pe=R.format,Be=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||ee!==pi&&ee!==Rn&&(Ft.getTransfer(ee)===Nt?(pe!==jA||Be!==on)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ee)),v}function mt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=se,this.resetTextureUnits=Ae,this.setTexture2D=he,this.setTexture2DArray=de,this.setTexture3D=Pe,this.setTextureCube=fe,this.rebindTextures=lt,this.setupRenderTarget=L,this.updateRenderTargetMipmap=be,this.updateMultisampleRenderTarget=Qe,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=Ce}function d1(n,e){function t(A,i=Rn){let s,r=Ft.getTransfer(i);if(A===on)return n.UNSIGNED_BYTE;if(A===Xo)return n.UNSIGNED_SHORT_4_4_4_4;if(A===Yo)return n.UNSIGNED_SHORT_5_5_5_1;if(A===kl)return n.UNSIGNED_INT_5_9_9_9_REV;if(A===zl)return n.UNSIGNED_INT_10F_11F_11F_REV;if(A===Ll)return n.BYTE;if(A===Nl)return n.SHORT;if(A===us)return n.UNSIGNED_SHORT;if(A===Oo)return n.INT;if(A===Kn)return n.UNSIGNED_INT;if(A===dn)return n.FLOAT;if(A===_n)return n.HALF_FLOAT;if(A===Wl)return n.ALPHA;if(A===Vl)return n.RGB;if(A===jA)return n.RGBA;if(A===ts)return n.DEPTH_COMPONENT;if(A===ps)return n.DEPTH_STENCIL;if(A===dr)return n.RED;if(A===Jo)return n.RED_INTEGER;if(A===Ol)return n.RG;if(A===Ho)return n.RG_INTEGER;if(A===qo)return n.RGBA_INTEGER;if(A===pr||A===gr||A===mr||A===wr)if(r===Nt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(A===pr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(A===gr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(A===mr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(A===wr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(A===pr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(A===gr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(A===mr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(A===wr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(A===Go||A===Zo||A===jo||A===Ko)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(A===Go)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(A===Zo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(A===jo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(A===Ko)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(A===_o||A===$o||A===ea)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(A===_o||A===$o)return r===Nt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(A===ea)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(A===ta||A===Aa||A===na||A===ia||A===sa||A===ra||A===oa||A===aa||A===la||A===ca||A===fa||A===ha||A===ua||A===da)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(A===ta)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(A===Aa)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(A===na)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(A===ia)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(A===sa)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(A===ra)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(A===oa)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(A===aa)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(A===la)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(A===ca)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(A===fa)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(A===ha)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(A===ua)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(A===da)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(A===pa||A===ga||A===ma)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(A===pa)return r===Nt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(A===ga)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(A===ma)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(A===wa||A===Ma||A===va||A===Ia)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(A===wa)return s.COMPRESSED_RED_RGTC1_EXT;if(A===Ma)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(A===va)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(A===Ia)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return A===ds?n.UNSIGNED_INT_24_8:n[A]!==void 0?n[A]:null}return{convert:t}}var p1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,g1=`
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

}`,fc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let A=new Gs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=A}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,A=new $t({vertexShader:p1,fragmentShader:g1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Yt(new kA(20,20),A)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hc=class extends Cn{constructor(e,t){super();let A=this,i=null,s=1,r=null,o="local-floor",a=1,l=null,c=null,f=null,h=null,u=null,g=null,w=typeof XRWebGLBinding<"u",p=new fc,d={},Q=t.getContextAttributes(),E=null,M=null,F=[],P=[],V=new Le,q=null,x=new uA;x.viewport=new kt;let y=new uA;y.viewport=new kt;let O=[x,y],Ae=new To,se=null,ce=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ye){let Te=F[ye];return Te===void 0&&(Te=new rs,F[ye]=Te),Te.getTargetRaySpace()},this.getControllerGrip=function(ye){let Te=F[ye];return Te===void 0&&(Te=new rs,F[ye]=Te),Te.getGripSpace()},this.getHand=function(ye){let Te=F[ye];return Te===void 0&&(Te=new rs,F[ye]=Te),Te.getHandSpace()};function he(ye){let Te=P.indexOf(ye.inputSource);if(Te===-1)return;let nt=F[Te];nt!==void 0&&(nt.update(ye.inputSource,ye.frame,l||r),nt.dispatchEvent({type:ye.type,data:ye.inputSource}))}function de(){i.removeEventListener("select",he),i.removeEventListener("selectstart",he),i.removeEventListener("selectend",he),i.removeEventListener("squeeze",he),i.removeEventListener("squeezestart",he),i.removeEventListener("squeezeend",he),i.removeEventListener("end",de),i.removeEventListener("inputsourceschange",Pe);for(let ye=0;ye<F.length;ye++){let Te=P[ye];Te!==null&&(P[ye]=null,F[ye].disconnect(Te))}se=null,ce=null,p.reset();for(let ye in d)delete d[ye];e.setRenderTarget(E),u=null,h=null,f=null,i=null,M=null,It.stop(),A.isPresenting=!1,e.setPixelRatio(q),e.setSize(V.width,V.height,!1),A.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ye){s=ye,A.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ye){o=ye,A.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(ye){l=ye},this.getBaseLayer=function(){return h!==null?h:u},this.getBinding=function(){return f===null&&w&&(f=new XRWebGLBinding(i,t)),f},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(ye){if(i=ye,i!==null){if(E=e.getRenderTarget(),i.addEventListener("select",he),i.addEventListener("selectstart",he),i.addEventListener("selectend",he),i.addEventListener("squeeze",he),i.addEventListener("squeezestart",he),i.addEventListener("squeezeend",he),i.addEventListener("end",de),i.addEventListener("inputsourceschange",Pe),Q.xrCompatible!==!0&&await t.makeXRCompatible(),q=e.getPixelRatio(),e.getSize(V),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let nt=null,re=null,Me=null;Q.depth&&(Me=Q.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,nt=Q.stencil?ps:ts,re=Q.stencil?ds:Kn);let Fe={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(Fe),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new BA(h.textureWidth,h.textureHeight,{format:jA,type:on,depthTexture:new gi(h.textureWidth,h.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:Q.stencil,colorSpace:e.outputColorSpace,samples:Q.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let nt={antialias:Q.antialias,alpha:!0,depth:Q.depth,stencil:Q.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,t,nt),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new BA(u.framebufferWidth,u.framebufferHeight,{format:jA,type:on,colorSpace:e.outputColorSpace,stencilBuffer:Q.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(a),l=null,r=await i.requestReferenceSpace(o),It.setContext(i),It.start(),A.isPresenting=!0,A.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Pe(ye){for(let Te=0;Te<ye.removed.length;Te++){let nt=ye.removed[Te],re=P.indexOf(nt);re>=0&&(P[re]=null,F[re].disconnect(nt))}for(let Te=0;Te<ye.added.length;Te++){let nt=ye.added[Te],re=P.indexOf(nt);if(re===-1){for(let Fe=0;Fe<F.length;Fe++)if(Fe>=P.length){P.push(nt),re=Fe;break}else if(P[Fe]===null){P[Fe]=nt,re=Fe;break}if(re===-1)break}let Me=F[re];Me&&Me.connect(nt)}}let fe=new Y,Ye=new Y;function je(ye,Te,nt){fe.setFromMatrixPosition(Te.matrixWorld),Ye.setFromMatrixPosition(nt.matrixWorld);let re=fe.distanceTo(Ye),Me=Te.projectionMatrix.elements,Fe=nt.projectionMatrix.elements,lt=Me[14]/(Me[10]-1),L=Me[14]/(Me[10]+1),be=(Me[9]+1)/Me[5],le=(Me[9]-1)/Me[5],ie=(Me[8]-1)/Me[0],Qe=(Fe[8]+1)/Fe[0],ze=lt*ie,Ce=lt*Qe,Re=re/(-ie+Qe),ut=Re*-ie;if(Te.matrixWorld.decompose(ye.position,ye.quaternion,ye.scale),ye.translateX(ut),ye.translateZ(Re),ye.matrixWorld.compose(ye.position,ye.quaternion,ye.scale),ye.matrixWorldInverse.copy(ye.matrixWorld).invert(),Me[10]===-1)ye.projectionMatrix.copy(Te.projectionMatrix),ye.projectionMatrixInverse.copy(Te.projectionMatrixInverse);else{let mt=lt+Re,R=L+Re,v=ze-ut,ee=Ce+(re-ut),pe=be*L/R*mt,Be=le*L/R*mt;ye.projectionMatrix.makePerspective(v,ee,pe,Be,mt,R),ye.projectionMatrixInverse.copy(ye.projectionMatrix).invert()}}function Ke(ye,Te){Te===null?ye.matrixWorld.copy(ye.matrix):ye.matrixWorld.multiplyMatrices(Te.matrixWorld,ye.matrix),ye.matrixWorldInverse.copy(ye.matrixWorld).invert()}this.updateCamera=function(ye){if(i===null)return;let Te=ye.near,nt=ye.far;p.texture!==null&&(p.depthNear>0&&(Te=p.depthNear),p.depthFar>0&&(nt=p.depthFar)),Ae.near=y.near=x.near=Te,Ae.far=y.far=x.far=nt,(se!==Ae.near||ce!==Ae.far)&&(i.updateRenderState({depthNear:Ae.near,depthFar:Ae.far}),se=Ae.near,ce=Ae.far),Ae.layers.mask=ye.layers.mask|6,x.layers.mask=Ae.layers.mask&3,y.layers.mask=Ae.layers.mask&5;let re=ye.parent,Me=Ae.cameras;Ke(Ae,re);for(let Fe=0;Fe<Me.length;Fe++)Ke(Me[Fe],re);Me.length===2?je(Ae,x,y):Ae.projectionMatrix.copy(x.projectionMatrix),Mt(ye,Ae,re)};function Mt(ye,Te,nt){nt===null?ye.matrix.copy(Te.matrixWorld):(ye.matrix.copy(nt.matrixWorld),ye.matrix.invert(),ye.matrix.multiply(Te.matrixWorld)),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale),ye.updateMatrixWorld(!0),ye.projectionMatrix.copy(Te.projectionMatrix),ye.projectionMatrixInverse.copy(Te.projectionMatrixInverse),ye.isPerspectiveCamera&&(ye.fov=As*2*Math.atan(1/ye.projectionMatrix.elements[5]),ye.zoom=1)}this.getCamera=function(){return Ae},this.getFoveation=function(){if(!(h===null&&u===null))return a},this.setFoveation=function(ye){a=ye,h!==null&&(h.fixedFoveation=ye),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=ye)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(Ae)},this.getCameraTexture=function(ye){return d[ye]};let vt=null;function ft(ye,Te){if(c=Te.getViewerPose(l||r),g=Te,c!==null){let nt=c.views;u!==null&&(e.setRenderTargetFramebuffer(M,u.framebuffer),e.setRenderTarget(M));let re=!1;nt.length!==Ae.cameras.length&&(Ae.cameras.length=0,re=!0);for(let L=0;L<nt.length;L++){let be=nt[L],le=null;if(u!==null)le=u.getViewport(be);else{let Qe=f.getViewSubImage(h,be);le=Qe.viewport,L===0&&(e.setRenderTargetTextures(M,Qe.colorTexture,Qe.depthStencilTexture),e.setRenderTarget(M))}let ie=O[L];ie===void 0&&(ie=new uA,ie.layers.enable(L),ie.viewport=new kt,O[L]=ie),ie.matrix.fromArray(be.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(be.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(le.x,le.y,le.width,le.height),L===0&&(Ae.matrix.copy(ie.matrix),Ae.matrix.decompose(Ae.position,Ae.quaternion,Ae.scale)),re===!0&&Ae.cameras.push(ie)}let Me=i.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&w){f=A.getBinding();let L=f.getDepthInformation(nt[0]);L&&L.isValid&&L.texture&&p.init(L,i.renderState)}if(Me&&Me.includes("camera-access")&&w){e.state.unbindTexture(),f=A.getBinding();for(let L=0;L<nt.length;L++){let be=nt[L].camera;if(be){let le=d[be];le||(le=new Gs,d[be]=le);let ie=f.getCameraImage(be);le.sourceTexture=ie}}}}for(let nt=0;nt<F.length;nt++){let re=P[nt],Me=F[nt];re!==null&&Me!==void 0&&Me.update(re,Te,l||r)}vt&&vt(ye,Te),Te.detectedPlanes&&A.dispatchEvent({type:"planesdetected",data:Te}),g=null}let It=new Uh;It.setAnimationLoop(ft),this.setAnimationLoop=function(ye){vt=ye},this.dispose=function(){}}},Si=new sn,m1=new Ot;function w1(n,e){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function A(p,d){d.color.getRGB(p.fogColor.value,Gl(n)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function i(p,d,Q,E,M){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(p,d):d.isMeshToonMaterial?(s(p,d),f(p,d)):d.isMeshPhongMaterial?(s(p,d),c(p,d)):d.isMeshStandardMaterial?(s(p,d),h(p,d),d.isMeshPhysicalMaterial&&u(p,d,M)):d.isMeshMatcapMaterial?(s(p,d),g(p,d)):d.isMeshDepthMaterial?s(p,d):d.isMeshDistanceMaterial?(s(p,d),w(p,d)):d.isMeshNormalMaterial?s(p,d):d.isLineBasicMaterial?(r(p,d),d.isLineDashedMaterial&&o(p,d)):d.isPointsMaterial?a(p,d,Q,E):d.isSpriteMaterial?l(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===EA&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===EA&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let Q=e.get(d),E=Q.envMap,M=Q.envMapRotation;E&&(p.envMap.value=E,Si.copy(M),Si.x*=-1,Si.y*=-1,Si.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),p.envMapRotation.value.setFromMatrix4(m1.makeRotationFromEuler(Si)),p.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function r(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function o(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function a(p,d,Q,E){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*Q,p.scale.value=E*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function l(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function f(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function h(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function u(p,d,Q){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===EA&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=Q.texture,p.transmissionSamplerSize.value.set(Q.width,Q.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function w(p,d){let Q=e.get(d).light;p.referencePosition.value.setFromMatrixPosition(Q.matrixWorld),p.nearDistance.value=Q.shadow.camera.near,p.farDistance.value=Q.shadow.camera.far}return{refreshFogUniforms:A,refreshMaterialUniforms:i}}function M1(n,e,t,A){let i={},s={},r=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function a(Q,E){let M=E.program;A.uniformBlockBinding(Q,M)}function l(Q,E){let M=i[Q.id];M===void 0&&(g(Q),M=c(Q),i[Q.id]=M,Q.addEventListener("dispose",p));let F=E.program;A.updateUBOMapping(Q,F);let P=e.render.frame;s[Q.id]!==P&&(h(Q),s[Q.id]=P)}function c(Q){let E=f();Q.__bindingPointIndex=E;let M=n.createBuffer(),F=Q.__size,P=Q.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,F,P),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,E,M),M}function f(){for(let Q=0;Q<o;Q++)if(r.indexOf(Q)===-1)return r.push(Q),Q;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(Q){let E=i[Q.id],M=Q.uniforms,F=Q.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let P=0,V=M.length;P<V;P++){let q=Array.isArray(M[P])?M[P]:[M[P]];for(let x=0,y=q.length;x<y;x++){let O=q[x];if(u(O,P,x,F)===!0){let Ae=O.__offset,se=Array.isArray(O.value)?O.value:[O.value],ce=0;for(let he=0;he<se.length;he++){let de=se[he],Pe=w(de);typeof de=="number"||typeof de=="boolean"?(O.__data[0]=de,n.bufferSubData(n.UNIFORM_BUFFER,Ae+ce,O.__data)):de.isMatrix3?(O.__data[0]=de.elements[0],O.__data[1]=de.elements[1],O.__data[2]=de.elements[2],O.__data[3]=0,O.__data[4]=de.elements[3],O.__data[5]=de.elements[4],O.__data[6]=de.elements[5],O.__data[7]=0,O.__data[8]=de.elements[6],O.__data[9]=de.elements[7],O.__data[10]=de.elements[8],O.__data[11]=0):(de.toArray(O.__data,ce),ce+=Pe.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,Ae,O.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(Q,E,M,F){let P=Q.value,V=E+"_"+M;if(F[V]===void 0)return typeof P=="number"||typeof P=="boolean"?F[V]=P:F[V]=P.clone(),!0;{let q=F[V];if(typeof P=="number"||typeof P=="boolean"){if(q!==P)return F[V]=P,!0}else if(q.equals(P)===!1)return q.copy(P),!0}return!1}function g(Q){let E=Q.uniforms,M=0,F=16;for(let V=0,q=E.length;V<q;V++){let x=Array.isArray(E[V])?E[V]:[E[V]];for(let y=0,O=x.length;y<O;y++){let Ae=x[y],se=Array.isArray(Ae.value)?Ae.value:[Ae.value];for(let ce=0,he=se.length;ce<he;ce++){let de=se[ce],Pe=w(de),fe=M%F,Ye=fe%Pe.boundary,je=fe+Ye;M+=Ye,je!==0&&F-je<Pe.storage&&(M+=F-je),Ae.__data=new Float32Array(Pe.storage/Float32Array.BYTES_PER_ELEMENT),Ae.__offset=M,M+=Pe.storage}}}let P=M%F;return P>0&&(M+=F-P),Q.__size=M,Q.__cache={},this}function w(Q){let E={boundary:0,storage:0};return typeof Q=="number"||typeof Q=="boolean"?(E.boundary=4,E.storage=4):Q.isVector2?(E.boundary=8,E.storage=8):Q.isVector3||Q.isColor?(E.boundary=16,E.storage=12):Q.isVector4?(E.boundary=16,E.storage=16):Q.isMatrix3?(E.boundary=48,E.storage=48):Q.isMatrix4?(E.boundary=64,E.storage=64):Q.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",Q),E}function p(Q){let E=Q.target;E.removeEventListener("dispose",p);let M=r.indexOf(E.__bindingPointIndex);r.splice(M,1),n.deleteBuffer(i[E.id]),delete i[E.id],delete s[E.id]}function d(){for(let Q in i)n.deleteBuffer(i[Q]);r=[],i={},s={}}return{bind:a,update:l,dispose:d}}var xa=class{constructor(e={}){let{canvas:t=nh(),context:A=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let u;if(A!==null){if(typeof WebGLRenderingContext<"u"&&A instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=A.getContextAttributes().alpha}else u=r;let g=new Uint32Array(4),w=new Int32Array(4),p=null,d=null,Q=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,F=!1;this._outputColorSpace=IA;let P=0,V=0,q=null,x=-1,y=null,O=new kt,Ae=new kt,se=null,ce=new Bt(0),he=0,de=t.width,Pe=t.height,fe=1,Ye=null,je=null,Ke=new kt(0,0,de,Pe),Mt=new kt(0,0,de,Pe),vt=!1,ft=new os,It=!1,ye=!1,Te=new Ot,nt=new Y,re=new kt,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Fe=!1;function lt(){return q===null?fe:1}let L=A;function be(I,H){return t.getContext(I,H)}try{let I={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",U,!1),t.addEventListener("webglcontextrestored",W,!1),t.addEventListener("webglcontextcreationerror",X,!1),L===null){let H="webgl2";if(L=be(H,I),L===null)throw be(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let le,ie,Qe,ze,Ce,Re,ut,mt,R,v,ee,pe,Be,ve,rt,ke,b,J,D,T,k,z,C,N;function m(){le=new N0(L),le.init(),z=new d1(L,le),ie=new T0(L,le,e,z),Qe=new h1(L,le),ie.reversedDepthBuffer&&h&&Qe.buffers.depth.setReversed(!0),ze=new W0(L),Ce=new $m,Re=new u1(L,le,Qe,Ce,ie,z,ze),ut=new R0(M),mt=new L0(M),R=new Hd(L),C=new S0(L,R),v=new k0(L,R,ze,C),ee=new O0(L,v,R,ze),D=new V0(L,ie,Re),ke=new P0(Ce),pe=new _m(M,ut,mt,le,ie,C,ke),Be=new w1(M,Ce),ve=new t1,rt=new o1(le),J=new C0(M,ut,mt,Qe,ee,u,a),b=new c1(M,ee,ie),N=new M1(L,ze,ie,Qe),T=new B0(L,le,ze),k=new z0(L,le,ze),ze.programs=pe.programs,M.capabilities=ie,M.extensions=le,M.properties=Ce,M.renderLists=ve,M.shadowMap=b,M.state=Qe,M.info=ze}m();let S=new hc(M,L);this.xr=S,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let I=le.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=le.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(I){I!==void 0&&(fe=I,this.setSize(de,Pe,!1))},this.getSize=function(I){return I.set(de,Pe)},this.setSize=function(I,H,j=!0){if(S.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}de=I,Pe=H,t.width=Math.floor(I*fe),t.height=Math.floor(H*fe),j===!0&&(t.style.width=I+"px",t.style.height=H+"px"),this.setViewport(0,0,I,H)},this.getDrawingBufferSize=function(I){return I.set(de*fe,Pe*fe).floor()},this.setDrawingBufferSize=function(I,H,j){de=I,Pe=H,fe=j,t.width=Math.floor(I*j),t.height=Math.floor(H*j),this.setViewport(0,0,I,H)},this.getCurrentViewport=function(I){return I.copy(O)},this.getViewport=function(I){return I.copy(Ke)},this.setViewport=function(I,H,j,_){I.isVector4?Ke.set(I.x,I.y,I.z,I.w):Ke.set(I,H,j,_),Qe.viewport(O.copy(Ke).multiplyScalar(fe).round())},this.getScissor=function(I){return I.copy(Mt)},this.setScissor=function(I,H,j,_){I.isVector4?Mt.set(I.x,I.y,I.z,I.w):Mt.set(I,H,j,_),Qe.scissor(Ae.copy(Mt).multiplyScalar(fe).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(I){Qe.setScissorTest(vt=I)},this.setOpaqueSort=function(I){Ye=I},this.setTransparentSort=function(I){je=I},this.getClearColor=function(I){return I.copy(J.getClearColor())},this.setClearColor=function(){J.setClearColor(...arguments)},this.getClearAlpha=function(){return J.getClearAlpha()},this.setClearAlpha=function(){J.setClearAlpha(...arguments)},this.clear=function(I=!0,H=!0,j=!0){let _=0;if(I){let G=!1;if(q!==null){let Ie=q.texture.format;G=Ie===qo||Ie===Ho||Ie===Jo}if(G){let Ie=q.texture.type,Ne=Ie===on||Ie===Kn||Ie===us||Ie===ds||Ie===Xo||Ie===Yo,$e=J.getClearColor(),Xe=J.getClearAlpha(),Ge=$e.r,dt=$e.g,Ue=$e.b;Ne?(g[0]=Ge,g[1]=dt,g[2]=Ue,g[3]=Xe,L.clearBufferuiv(L.COLOR,0,g)):(w[0]=Ge,w[1]=dt,w[2]=Ue,w[3]=Xe,L.clearBufferiv(L.COLOR,0,w))}else _|=L.COLOR_BUFFER_BIT}H&&(_|=L.DEPTH_BUFFER_BIT),j&&(_|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(_)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",U,!1),t.removeEventListener("webglcontextrestored",W,!1),t.removeEventListener("webglcontextcreationerror",X,!1),J.dispose(),ve.dispose(),rt.dispose(),Ce.dispose(),ut.dispose(),mt.dispose(),ee.dispose(),C.dispose(),N.dispose(),pe.dispose(),S.dispose(),S.removeEventListener("sessionstart",Oe),S.removeEventListener("sessionend",K),De.stop()};function U(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function W(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;let I=ze.autoReset,H=b.enabled,j=b.autoUpdate,_=b.needsUpdate,G=b.type;m(),ze.autoReset=I,b.enabled=H,b.autoUpdate=j,b.needsUpdate=_,b.type=G}function X(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function B(I){let H=I.target;H.removeEventListener("dispose",B),Z(H)}function Z(I){ne(I),Ce.remove(I)}function ne(I){let H=Ce.get(I).programs;H!==void 0&&(H.forEach(function(j){pe.releaseProgram(j)}),I.isShaderMaterial&&pe.releaseShaderCache(I))}this.renderBufferDirect=function(I,H,j,_,G,Ie){H===null&&(H=Me);let Ne=G.isMesh&&G.matrixWorld.determinant()<0,$e=it(I,H,j,_,G);Qe.setMaterial(_,Ne);let Xe=j.index,Ge=1;if(_.wireframe===!0){if(Xe=v.getWireframeAttribute(j),Xe===void 0)return;Ge=2}let dt=j.drawRange,Ue=j.attributes.position,wt=dt.start*Ge,xt=(dt.start+dt.count)*Ge;Ie!==null&&(wt=Math.max(wt,Ie.start*Ge),xt=Math.min(xt,(Ie.start+Ie.count)*Ge)),Xe!==null?(wt=Math.max(wt,0),xt=Math.min(xt,Xe.count)):Ue!=null&&(wt=Math.max(wt,0),xt=Math.min(xt,Ue.count));let Ze=xt-wt;if(Ze<0||Ze===1/0)return;C.setup(G,_,$e,j,Xe);let Et,yt=T;if(Xe!==null&&(Et=R.get(Xe),yt=k,yt.setIndex(Et)),G.isMesh)_.wireframe===!0?(Qe.setLineWidth(_.wireframeLinewidth*lt()),yt.setMode(L.LINES)):yt.setMode(L.TRIANGLES);else if(G.isLine){let pt=_.linewidth;pt===void 0&&(pt=1),Qe.setLineWidth(pt*lt()),G.isLineSegments?yt.setMode(L.LINES):G.isLineLoop?yt.setMode(L.LINE_LOOP):yt.setMode(L.LINE_STRIP)}else G.isPoints?yt.setMode(L.POINTS):G.isSprite&&yt.setMode(L.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)ns("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),yt.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(le.get("WEBGL_multi_draw"))yt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let pt=G._multiDrawStarts,Rt=G._multiDrawCounts,Qt=G._multiDrawCount,Xt=Xe?R.get(Xe).bytesPerElement:1,bA=Ce.get(_).currentProgram.getUniforms();for(let cA=0;cA<Qt;cA++)bA.setValue(L,"_gl_DrawID",cA),yt.render(pt[cA]/Xt,Rt[cA])}else if(G.isInstancedMesh)yt.renderInstances(wt,Ze,G.count);else if(j.isInstancedBufferGeometry){let pt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Rt=Math.min(j.instanceCount,pt);yt.renderInstances(wt,Ze,Rt)}else yt.render(wt,Ze)};function oe(I,H,j){I.transparent===!0&&I.side===ZA&&I.forceSinglePass===!1?(I.side=EA,I.needsUpdate=!0,We(I,H,j),I.side=xn,I.needsUpdate=!0,We(I,H,j),I.side=ZA):We(I,H,j)}this.compile=function(I,H,j=null){j===null&&(j=I),d=rt.get(j),d.init(H),E.push(d),j.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(d.pushLight(G),G.castShadow&&d.pushShadow(G))}),I!==j&&I.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(d.pushLight(G),G.castShadow&&d.pushShadow(G))}),d.setupLights();let _=new Set;return I.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let Ie=G.material;if(Ie)if(Array.isArray(Ie))for(let Ne=0;Ne<Ie.length;Ne++){let $e=Ie[Ne];oe($e,j,G),_.add($e)}else oe(Ie,j,G),_.add(Ie)}),d=E.pop(),_},this.compileAsync=function(I,H,j=null){let _=this.compile(I,H,j);return new Promise(G=>{function Ie(){if(_.forEach(function(Ne){Ce.get(Ne).currentProgram.isReady()&&_.delete(Ne)}),_.size===0){G(I);return}setTimeout(Ie,10)}le.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let Ee=null;function qe(I){Ee&&Ee(I)}function Oe(){De.stop()}function K(){De.start()}let De=new Uh;De.setAnimationLoop(qe),typeof self<"u"&&De.setContext(self),this.setAnimationLoop=function(I){Ee=I,S.setAnimationLoop(I),I===null?De.stop():De.start()},S.addEventListener("sessionstart",Oe),S.addEventListener("sessionend",K),this.render=function(I,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),S.enabled===!0&&S.isPresenting===!0&&(S.cameraAutoUpdate===!0&&S.updateCamera(H),H=S.getCamera()),I.isScene===!0&&I.onBeforeRender(M,I,H,q),d=rt.get(I,E.length),d.init(H),E.push(d),Te.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),ft.setFromProjectionMatrix(Te,nn,H.reversedDepth),ye=this.localClippingEnabled,It=ke.init(this.clippingPlanes,ye),p=ve.get(I,Q.length),p.init(),Q.push(p),S.enabled===!0&&S.isPresenting===!0){let Ie=M.xr.getDepthSensingMesh();Ie!==null&&te(Ie,H,-1/0,M.sortObjects)}te(I,H,0,M.sortObjects),p.finish(),M.sortObjects===!0&&p.sort(Ye,je),Fe=S.enabled===!1||S.isPresenting===!1||S.hasDepthSensing()===!1,Fe&&J.addToRenderList(p,I),this.info.render.frame++,It===!0&&ke.beginShadows();let j=d.state.shadowsArray;b.render(j,I,H),It===!0&&ke.endShadows(),this.info.autoReset===!0&&this.info.reset();let _=p.opaque,G=p.transmissive;if(d.setupLights(),H.isArrayCamera){let Ie=H.cameras;if(G.length>0)for(let Ne=0,$e=Ie.length;Ne<$e;Ne++){let Xe=Ie[Ne];ge(_,G,I,Xe)}Fe&&J.render(I);for(let Ne=0,$e=Ie.length;Ne<$e;Ne++){let Xe=Ie[Ne];we(p,I,Xe,Xe.viewport)}}else G.length>0&&ge(_,G,I,H),Fe&&J.render(I),we(p,I,H);q!==null&&V===0&&(Re.updateMultisampleRenderTarget(q),Re.updateRenderTargetMipmap(q)),I.isScene===!0&&I.onAfterRender(M,I,H),C.resetDefaultState(),x=-1,y=null,E.pop(),E.length>0?(d=E[E.length-1],It===!0&&ke.setGlobalState(M.clippingPlanes,d.state.camera)):d=null,Q.pop(),Q.length>0?p=Q[Q.length-1]:p=null};function te(I,H,j,_){if(I.visible===!1)return;if(I.layers.test(H.layers)){if(I.isGroup)j=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(H);else if(I.isLight)d.pushLight(I),I.castShadow&&d.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||ft.intersectsSprite(I)){_&&re.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Te);let Ne=ee.update(I),$e=I.material;$e.visible&&p.push(I,Ne,$e,j,re.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||ft.intersectsObject(I))){let Ne=ee.update(I),$e=I.material;if(_&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),re.copy(I.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),re.copy(Ne.boundingSphere.center)),re.applyMatrix4(I.matrixWorld).applyMatrix4(Te)),Array.isArray($e)){let Xe=Ne.groups;for(let Ge=0,dt=Xe.length;Ge<dt;Ge++){let Ue=Xe[Ge],wt=$e[Ue.materialIndex];wt&&wt.visible&&p.push(I,Ne,wt,j,re.z,Ue)}}else $e.visible&&p.push(I,Ne,$e,j,re.z,null)}}let Ie=I.children;for(let Ne=0,$e=Ie.length;Ne<$e;Ne++)te(Ie[Ne],H,j,_)}function we(I,H,j,_){let G=I.opaque,Ie=I.transmissive,Ne=I.transparent;d.setupLightsView(j),It===!0&&ke.setGlobalState(M.clippingPlanes,j),_&&Qe.viewport(O.copy(_)),G.length>0&&me(G,H,j),Ie.length>0&&me(Ie,H,j),Ne.length>0&&me(Ne,H,j),Qe.buffers.depth.setTest(!0),Qe.buffers.depth.setMask(!0),Qe.buffers.color.setMask(!0),Qe.setPolygonOffset(!1)}function ge(I,H,j,_){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[_.id]===void 0&&(d.state.transmissionRenderTarget[_.id]=new BA(1,1,{generateMipmaps:!0,type:le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float")?_n:on,minFilter:jn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ft.workingColorSpace}));let Ie=d.state.transmissionRenderTarget[_.id],Ne=_.viewport||O;Ie.setSize(Ne.z*M.transmissionResolutionScale,Ne.w*M.transmissionResolutionScale);let $e=M.getRenderTarget(),Xe=M.getActiveCubeFace(),Ge=M.getActiveMipmapLevel();M.setRenderTarget(Ie),M.getClearColor(ce),he=M.getClearAlpha(),he<1&&M.setClearColor(16777215,.5),M.clear(),Fe&&J.render(j);let dt=M.toneMapping;M.toneMapping=Pn;let Ue=_.viewport;if(_.viewport!==void 0&&(_.viewport=void 0),d.setupLightsView(_),It===!0&&ke.setGlobalState(M.clippingPlanes,_),me(I,j,_),Re.updateMultisampleRenderTarget(Ie),Re.updateRenderTargetMipmap(Ie),le.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let xt=0,Ze=H.length;xt<Ze;xt++){let Et=H[xt],yt=Et.object,pt=Et.geometry,Rt=Et.material,Qt=Et.group;if(Rt.side===ZA&&yt.layers.test(_.layers)){let Xt=Rt.side;Rt.side=EA,Rt.needsUpdate=!0,ue(yt,j,_,pt,Rt,Qt),Rt.side=Xt,Rt.needsUpdate=!0,wt=!0}}wt===!0&&(Re.updateMultisampleRenderTarget(Ie),Re.updateRenderTargetMipmap(Ie))}M.setRenderTarget($e,Xe,Ge),M.setClearColor(ce,he),Ue!==void 0&&(_.viewport=Ue),M.toneMapping=dt}function me(I,H,j){let _=H.isScene===!0?H.overrideMaterial:null;for(let G=0,Ie=I.length;G<Ie;G++){let Ne=I[G],$e=Ne.object,Xe=Ne.geometry,Ge=Ne.group,dt=Ne.material;dt.allowOverride===!0&&_!==null&&(dt=_),$e.layers.test(j.layers)&&ue($e,H,j,Xe,dt,Ge)}}function ue(I,H,j,_,G,Ie){I.onBeforeRender(M,H,j,_,G,Ie),I.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),G.onBeforeRender(M,H,j,_,I,Ie),G.transparent===!0&&G.side===ZA&&G.forceSinglePass===!1?(G.side=EA,G.needsUpdate=!0,M.renderBufferDirect(j,H,_,G,I,Ie),G.side=xn,G.needsUpdate=!0,M.renderBufferDirect(j,H,_,G,I,Ie),G.side=ZA):M.renderBufferDirect(j,H,_,G,I,Ie),I.onAfterRender(M,H,j,_,G,Ie)}function We(I,H,j){H.isScene!==!0&&(H=Me);let _=Ce.get(I),G=d.state.lights,Ie=d.state.shadowsArray,Ne=G.state.version,$e=pe.getParameters(I,G.state,Ie,H,j),Xe=pe.getProgramCacheKey($e),Ge=_.programs;_.environment=I.isMeshStandardMaterial?H.environment:null,_.fog=H.fog,_.envMap=(I.isMeshStandardMaterial?mt:ut).get(I.envMap||_.environment),_.envMapRotation=_.environment!==null&&I.envMap===null?H.environmentRotation:I.envMapRotation,Ge===void 0&&(I.addEventListener("dispose",B),Ge=new Map,_.programs=Ge);let dt=Ge.get(Xe);if(dt!==void 0){if(_.currentProgram===dt&&_.lightsStateVersion===Ne)return Je(I,$e),dt}else $e.uniforms=pe.getUniforms(I),I.onBeforeCompile($e,M),dt=pe.acquireProgram($e,Xe),Ge.set(Xe,dt),_.uniforms=$e.uniforms;let Ue=_.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ue.clippingPlanes=ke.uniform),Je(I,$e),_.needsLights=ct(I),_.lightsStateVersion=Ne,_.needsLights&&(Ue.ambientLightColor.value=G.state.ambient,Ue.lightProbe.value=G.state.probe,Ue.directionalLights.value=G.state.directional,Ue.directionalLightShadows.value=G.state.directionalShadow,Ue.spotLights.value=G.state.spot,Ue.spotLightShadows.value=G.state.spotShadow,Ue.rectAreaLights.value=G.state.rectArea,Ue.ltc_1.value=G.state.rectAreaLTC1,Ue.ltc_2.value=G.state.rectAreaLTC2,Ue.pointLights.value=G.state.point,Ue.pointLightShadows.value=G.state.pointShadow,Ue.hemisphereLights.value=G.state.hemi,Ue.directionalShadowMap.value=G.state.directionalShadowMap,Ue.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ue.spotShadowMap.value=G.state.spotShadowMap,Ue.spotLightMatrix.value=G.state.spotLightMatrix,Ue.spotLightMap.value=G.state.spotLightMap,Ue.pointShadowMap.value=G.state.pointShadowMap,Ue.pointShadowMatrix.value=G.state.pointShadowMatrix),_.currentProgram=dt,_.uniformsList=null,dt}function xe(I){if(I.uniformsList===null){let H=I.currentProgram.getUniforms();I.uniformsList=ws.seqWithValue(H.seq,I.uniforms)}return I.uniformsList}function Je(I,H){let j=Ce.get(I);j.outputColorSpace=H.outputColorSpace,j.batching=H.batching,j.batchingColor=H.batchingColor,j.instancing=H.instancing,j.instancingColor=H.instancingColor,j.instancingMorph=H.instancingMorph,j.skinning=H.skinning,j.morphTargets=H.morphTargets,j.morphNormals=H.morphNormals,j.morphColors=H.morphColors,j.morphTargetsCount=H.morphTargetsCount,j.numClippingPlanes=H.numClippingPlanes,j.numIntersection=H.numClipIntersection,j.vertexAlphas=H.vertexAlphas,j.vertexTangents=H.vertexTangents,j.toneMapping=H.toneMapping}function it(I,H,j,_,G){H.isScene!==!0&&(H=Me),Re.resetTextureUnits();let Ie=H.fog,Ne=_.isMeshStandardMaterial?H.environment:null,$e=q===null?M.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:pi,Xe=(_.isMeshStandardMaterial?mt:ut).get(_.envMap||Ne),Ge=_.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,dt=!!j.attributes.tangent&&(!!_.normalMap||_.anisotropy>0),Ue=!!j.morphAttributes.position,wt=!!j.morphAttributes.normal,xt=!!j.morphAttributes.color,Ze=Pn;_.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Ze=M.toneMapping);let Et=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,yt=Et!==void 0?Et.length:0,pt=Ce.get(_),Rt=d.state.lights;if(It===!0&&(ye===!0||I!==y)){let MA=I===y&&_.id===x;ke.setState(_,I,MA)}let Qt=!1;_.version===pt.__version?(pt.needsLights&&pt.lightsStateVersion!==Rt.state.version||pt.outputColorSpace!==$e||G.isBatchedMesh&&pt.batching===!1||!G.isBatchedMesh&&pt.batching===!0||G.isBatchedMesh&&pt.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&pt.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&pt.instancing===!1||!G.isInstancedMesh&&pt.instancing===!0||G.isSkinnedMesh&&pt.skinning===!1||!G.isSkinnedMesh&&pt.skinning===!0||G.isInstancedMesh&&pt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&pt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&pt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&pt.instancingMorph===!1&&G.morphTexture!==null||pt.envMap!==Xe||_.fog===!0&&pt.fog!==Ie||pt.numClippingPlanes!==void 0&&(pt.numClippingPlanes!==ke.numPlanes||pt.numIntersection!==ke.numIntersection)||pt.vertexAlphas!==Ge||pt.vertexTangents!==dt||pt.morphTargets!==Ue||pt.morphNormals!==wt||pt.morphColors!==xt||pt.toneMapping!==Ze||pt.morphTargetsCount!==yt)&&(Qt=!0):(Qt=!0,pt.__version=_.version);let Xt=pt.currentProgram;Qt===!0&&(Xt=We(_,H,G));let bA=!1,cA=!1,ii=!1,Zt=Xt.getUniforms(),XA=pt.uniforms;if(Qe.useProgram(Xt.program)&&(bA=!0,cA=!0,ii=!0),_.id!==x&&(x=_.id,cA=!0),bA||y!==I){Qe.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Zt.setValue(L,"projectionMatrix",I.projectionMatrix),Zt.setValue(L,"viewMatrix",I.matrixWorldInverse);let xA=Zt.map.cameraPosition;xA!==void 0&&xA.setValue(L,nt.setFromMatrixPosition(I.matrixWorld)),ie.logarithmicDepthBuffer&&Zt.setValue(L,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(_.isMeshPhongMaterial||_.isMeshToonMaterial||_.isMeshLambertMaterial||_.isMeshBasicMaterial||_.isMeshStandardMaterial||_.isShaderMaterial)&&Zt.setValue(L,"isOrthographic",I.isOrthographicCamera===!0),y!==I&&(y=I,cA=!0,ii=!0)}if(G.isSkinnedMesh){Zt.setOptional(L,G,"bindMatrix"),Zt.setOptional(L,G,"bindMatrixInverse");let MA=G.skeleton;MA&&(MA.boneTexture===null&&MA.computeBoneTexture(),Zt.setValue(L,"boneTexture",MA.boneTexture,Re))}G.isBatchedMesh&&(Zt.setOptional(L,G,"batchingTexture"),Zt.setValue(L,"batchingTexture",G._matricesTexture,Re),Zt.setOptional(L,G,"batchingIdTexture"),Zt.setValue(L,"batchingIdTexture",G._indirectTexture,Re),Zt.setOptional(L,G,"batchingColorTexture"),G._colorsTexture!==null&&Zt.setValue(L,"batchingColorTexture",G._colorsTexture,Re));let YA=j.morphAttributes;if((YA.position!==void 0||YA.normal!==void 0||YA.color!==void 0)&&D.update(G,j,Xt),(cA||pt.receiveShadow!==G.receiveShadow)&&(pt.receiveShadow=G.receiveShadow,Zt.setValue(L,"receiveShadow",G.receiveShadow)),_.isMeshGouraudMaterial&&_.envMap!==null&&(XA.envMap.value=Xe,XA.flipEnvMap.value=Xe.isCubeTexture&&Xe.isRenderTargetTexture===!1?-1:1),_.isMeshStandardMaterial&&_.envMap===null&&H.environment!==null&&(XA.envMapIntensity.value=H.environmentIntensity),cA&&(Zt.setValue(L,"toneMappingExposure",M.toneMappingExposure),pt.needsLights&&_e(XA,ii),Ie&&_.fog===!0&&Be.refreshFogUniforms(XA,Ie),Be.refreshMaterialUniforms(XA,_,fe,Pe,d.state.transmissionRenderTarget[I.id]),ws.upload(L,xe(pt),XA,Re)),_.isShaderMaterial&&_.uniformsNeedUpdate===!0&&(ws.upload(L,xe(pt),XA,Re),_.uniformsNeedUpdate=!1),_.isSpriteMaterial&&Zt.setValue(L,"center",G.center),Zt.setValue(L,"modelViewMatrix",G.modelViewMatrix),Zt.setValue(L,"normalMatrix",G.normalMatrix),Zt.setValue(L,"modelMatrix",G.matrixWorld),_.isShaderMaterial||_.isRawShaderMaterial){let MA=_.uniformsGroups;for(let xA=0,Ha=MA.length;xA<Ha;xA++){let si=MA[xA];N.update(si,Xt),N.bind(si,Xt)}}return Xt}function _e(I,H){I.ambientLightColor.needsUpdate=H,I.lightProbe.needsUpdate=H,I.directionalLights.needsUpdate=H,I.directionalLightShadows.needsUpdate=H,I.pointLights.needsUpdate=H,I.pointLightShadows.needsUpdate=H,I.spotLights.needsUpdate=H,I.spotLightShadows.needsUpdate=H,I.rectAreaLights.needsUpdate=H,I.hemisphereLights.needsUpdate=H}function ct(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(I,H,j){let _=Ce.get(I);_.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,_.__autoAllocateDepthBuffer===!1&&(_.__useRenderToTexture=!1),Ce.get(I.texture).__webglTexture=H,Ce.get(I.depthTexture).__webglTexture=_.__autoAllocateDepthBuffer?void 0:j,_.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,H){let j=Ce.get(I);j.__webglFramebuffer=H,j.__useDefaultFramebuffer=H===void 0};let gt=L.createFramebuffer();this.setRenderTarget=function(I,H=0,j=0){q=I,P=H,V=j;let _=!0,G=null,Ie=!1,Ne=!1;if(I){let Xe=Ce.get(I);if(Xe.__useDefaultFramebuffer!==void 0)Qe.bindFramebuffer(L.FRAMEBUFFER,null),_=!1;else if(Xe.__webglFramebuffer===void 0)Re.setupRenderTarget(I);else if(Xe.__hasExternalTextures)Re.rebindTextures(I,Ce.get(I.texture).__webglTexture,Ce.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Ue=I.depthTexture;if(Xe.__boundDepthTexture!==Ue){if(Ue!==null&&Ce.has(Ue)&&(I.width!==Ue.image.width||I.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Re.setupDepthRenderbuffer(I)}}let Ge=I.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Ne=!0);let dt=Ce.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(dt[H])?G=dt[H][j]:G=dt[H],Ie=!0):I.samples>0&&Re.useMultisampledRTT(I)===!1?G=Ce.get(I).__webglMultisampledFramebuffer:Array.isArray(dt)?G=dt[j]:G=dt,O.copy(I.viewport),Ae.copy(I.scissor),se=I.scissorTest}else O.copy(Ke).multiplyScalar(fe).floor(),Ae.copy(Mt).multiplyScalar(fe).floor(),se=vt;if(j!==0&&(G=gt),Qe.bindFramebuffer(L.FRAMEBUFFER,G)&&_&&Qe.drawBuffers(I,G),Qe.viewport(O),Qe.scissor(Ae),Qe.setScissorTest(se),Ie){let Xe=Ce.get(I.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+H,Xe.__webglTexture,j)}else if(Ne){let Xe=H;for(let Ge=0;Ge<I.textures.length;Ge++){let dt=Ce.get(I.textures[Ge]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ge,dt.__webglTexture,j,Xe)}}else if(I!==null&&j!==0){let Xe=Ce.get(I.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Xe.__webglTexture,j)}x=-1},this.readRenderTargetPixels=function(I,H,j,_,G,Ie,Ne,$e=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=Ce.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ne!==void 0&&(Xe=Xe[Ne]),Xe){Qe.bindFramebuffer(L.FRAMEBUFFER,Xe);try{let Ge=I.textures[$e],dt=Ge.format,Ue=Ge.type;if(!ie.textureFormatReadable(dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ie.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=I.width-_&&j>=0&&j<=I.height-G&&(I.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+$e),L.readPixels(H,j,_,G,z.convert(dt),z.convert(Ue),Ie))}finally{let Ge=q!==null?Ce.get(q).__webglFramebuffer:null;Qe.bindFramebuffer(L.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(I,H,j,_,G,Ie,Ne,$e=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=Ce.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ne!==void 0&&(Xe=Xe[Ne]),Xe)if(H>=0&&H<=I.width-_&&j>=0&&j<=I.height-G){Qe.bindFramebuffer(L.FRAMEBUFFER,Xe);let Ge=I.textures[$e],dt=Ge.format,Ue=Ge.type;if(!ie.textureFormatReadable(dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ie.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let wt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,wt),L.bufferData(L.PIXEL_PACK_BUFFER,Ie.byteLength,L.STREAM_READ),I.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+$e),L.readPixels(H,j,_,G,z.convert(dt),z.convert(Ue),0);let xt=q!==null?Ce.get(q).__webglFramebuffer:null;Qe.bindFramebuffer(L.FRAMEBUFFER,xt);let Ze=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await ih(L,Ze,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,wt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Ie),L.deleteBuffer(wt),L.deleteSync(Ze),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,H=null,j=0){let _=Math.pow(2,-j),G=Math.floor(I.image.width*_),Ie=Math.floor(I.image.height*_),Ne=H!==null?H.x:0,$e=H!==null?H.y:0;Re.setTexture2D(I,0),L.copyTexSubImage2D(L.TEXTURE_2D,j,0,0,Ne,$e,G,Ie),Qe.unbindTexture()};let st=L.createFramebuffer(),tt=L.createFramebuffer();this.copyTextureToTexture=function(I,H,j=null,_=null,G=0,Ie=null){Ie===null&&(G!==0?(ns("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ie=G,G=0):Ie=0);let Ne,$e,Xe,Ge,dt,Ue,wt,xt,Ze,Et=I.isCompressedTexture?I.mipmaps[Ie]:I.image;if(j!==null)Ne=j.max.x-j.min.x,$e=j.max.y-j.min.y,Xe=j.isBox3?j.max.z-j.min.z:1,Ge=j.min.x,dt=j.min.y,Ue=j.isBox3?j.min.z:0;else{let YA=Math.pow(2,-G);Ne=Math.floor(Et.width*YA),$e=Math.floor(Et.height*YA),I.isDataArrayTexture?Xe=Et.depth:I.isData3DTexture?Xe=Math.floor(Et.depth*YA):Xe=1,Ge=0,dt=0,Ue=0}_!==null?(wt=_.x,xt=_.y,Ze=_.z):(wt=0,xt=0,Ze=0);let yt=z.convert(H.format),pt=z.convert(H.type),Rt;H.isData3DTexture?(Re.setTexture3D(H,0),Rt=L.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Re.setTexture2DArray(H,0),Rt=L.TEXTURE_2D_ARRAY):(Re.setTexture2D(H,0),Rt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,H.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,H.unpackAlignment);let Qt=L.getParameter(L.UNPACK_ROW_LENGTH),Xt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),bA=L.getParameter(L.UNPACK_SKIP_PIXELS),cA=L.getParameter(L.UNPACK_SKIP_ROWS),ii=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Et.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Et.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ge),L.pixelStorei(L.UNPACK_SKIP_ROWS,dt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ue);let Zt=I.isDataArrayTexture||I.isData3DTexture,XA=H.isDataArrayTexture||H.isData3DTexture;if(I.isDepthTexture){let YA=Ce.get(I),MA=Ce.get(H),xA=Ce.get(YA.__renderTarget),Ha=Ce.get(MA.__renderTarget);Qe.bindFramebuffer(L.READ_FRAMEBUFFER,xA.__webglFramebuffer),Qe.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ha.__webglFramebuffer);for(let si=0;si<Xe;si++)Zt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ce.get(I).__webglTexture,G,Ue+si),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ce.get(H).__webglTexture,Ie,Ze+si)),L.blitFramebuffer(Ge,dt,Ne,$e,wt,xt,Ne,$e,L.DEPTH_BUFFER_BIT,L.NEAREST);Qe.bindFramebuffer(L.READ_FRAMEBUFFER,null),Qe.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(G!==0||I.isRenderTargetTexture||Ce.has(I)){let YA=Ce.get(I),MA=Ce.get(H);Qe.bindFramebuffer(L.READ_FRAMEBUFFER,st),Qe.bindFramebuffer(L.DRAW_FRAMEBUFFER,tt);for(let xA=0;xA<Xe;xA++)Zt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,YA.__webglTexture,G,Ue+xA):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,YA.__webglTexture,G),XA?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,MA.__webglTexture,Ie,Ze+xA):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,MA.__webglTexture,Ie),G!==0?L.blitFramebuffer(Ge,dt,Ne,$e,wt,xt,Ne,$e,L.COLOR_BUFFER_BIT,L.NEAREST):XA?L.copyTexSubImage3D(Rt,Ie,wt,xt,Ze+xA,Ge,dt,Ne,$e):L.copyTexSubImage2D(Rt,Ie,wt,xt,Ge,dt,Ne,$e);Qe.bindFramebuffer(L.READ_FRAMEBUFFER,null),Qe.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else XA?I.isDataTexture||I.isData3DTexture?L.texSubImage3D(Rt,Ie,wt,xt,Ze,Ne,$e,Xe,yt,pt,Et.data):H.isCompressedArrayTexture?L.compressedTexSubImage3D(Rt,Ie,wt,xt,Ze,Ne,$e,Xe,yt,Et.data):L.texSubImage3D(Rt,Ie,wt,xt,Ze,Ne,$e,Xe,yt,pt,Et):I.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Ie,wt,xt,Ne,$e,yt,pt,Et.data):I.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Ie,wt,xt,Et.width,Et.height,yt,Et.data):L.texSubImage2D(L.TEXTURE_2D,Ie,wt,xt,Ne,$e,yt,pt,Et);L.pixelStorei(L.UNPACK_ROW_LENGTH,Qt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Xt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,bA),L.pixelStorei(L.UNPACK_SKIP_ROWS,cA),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ii),Ie===0&&H.generateMipmaps&&L.generateMipmap(Rt),Qe.unbindTexture()},this.initRenderTarget=function(I){Ce.get(I).__webglFramebuffer===void 0&&Re.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Re.setTextureCube(I,0):I.isData3DTexture?Re.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Re.setTexture2DArray(I,0):Re.setTexture2D(I,0),Qe.unbindTexture()},this.resetState=function(){P=0,V=0,q=null,Qe.reset(),C.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ft._getUnpackColorSpace()}};function zh(n,e,t,A,i){let s=new BA(1,1,{depthBuffer:!1,format:dr,minFilter:CA,magFilter:CA}),r=new Hn,o=new $t({uniforms:{heightMap:{value:t},pxSize:A,extent:i,blend:{value:1}},depthTest:!1,depthWrite:!1,transparent:!0,vertexShader:"varying vec2 uv0;void main(){uv0=uv; gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
  }`});r.add(new Yt(new kA(2,2),o));let a=[[-7,1],[-5,-5],[-3,7],[-1,-1],[1,5],[3,-7],[5,3],[7,-3]].map(([f,h])=>[f/16,h/16]),l=new LA({colorWrite:!1});function c(f){o.uniforms.blend.value=1/(f+1),n.setRenderTarget(s),n.autoClear=f===0,n.render(r,e),n.autoClear=!0}return{texture:s.texture,render(f,h,u,g){let{width:w,height:p}=u;s.setSize(w,p);let d=h.projectionMatrix.elements,Q=d[12],E=d[13];if(g){let F=n.shadowMap.autoUpdate;n.shadowMap.autoUpdate=!1,f.overrideMaterial=l;for(let P=0;P<a.length;P++)d[12]=Q+2*a[P][0]/w,d[13]=E+2*a[P][1]/p,n.setRenderTarget(u),n.render(f,h),c(P);d[12]=Q,d[13]=E,f.overrideMaterial=null,n.shadowMap.autoUpdate=F}n.setRenderTarget(u);let M=h.layers.mask;h.layers.enable(1),n.render(f,h),h.layers.mask=M,g||c(0)}}}var Wh=`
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
 }`,Vh=`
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
  }`,Oh=`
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
`;var Ir=.612,v1=2.5*Ir,{abs:Pi,sin:Dn,cos:Ri,max:Un,min:Ta,sqrt:I1}=Math;function E1(n,e,t){let A=Un(t-Pi(n-e),0);return Ta(n,e)-A*A/(4*t)}function Ba(n,e,t){return I1(Un(n,0)**2+Un(e,0)**2)+Ta(Un(n,e),0)-t}function y1(n,e,t,A,i,s,r,o,a,l){for(let c=0;c<e;c++){let f=i+o*c,h=Un(-2.5,Ta(2.5,Math.round(f/Ir+.5)-.5)),u=f-h*Ir,g=Pi(u),w=Pi(f)-v1,p=.304+.0035*Ri(9*h),d=.0012*Dn(23*f)+8e-4*Dn(56*f+1)+5e-4*Ri(131*f),Q=.0018*Dn(f*33)+.0013*Ri(f*63),E=.0036*(1+Ri(2*Math.PI*f/Ir)),M=.008*(.5+.5*Dn(148*f+Dn(23*f)))**7*(.65+.35*Ri(48*f));for(let F=0;F<t;F++){let P=s+a*F,V=.047*Un(0,1-Un(0,P-.01)/.069)**3,q=.07+.006*Dn((P-.108)*14)+.002*Ri(8*h)+V,x=Pi(u+.0015*Dn(31*P+2*h))-.019-V*.21,y=P-p+.056,O=Pi(P-.088-d+E+M*.5)-.014-M*.5,Ae=Pi(P-.201+Q+E*.61+M*.28)-.012-M*.28;for(let se=0;se<A;se++){let ce=Pi(r+l*se),he=Ba(x,ce-.022-V*.21,q-.019),de=Ba(he+.056,y,.056),Pe=Ta(Ba(O,ce-.017,.034),Ba(Ae,ce-.016,.032)),fe=E1(de,Un(Pe,w),.029);n[c+e*(F+t*se)]=Un(.006-P,fe+d*.63)}}}}function Xh(){let r=-1.6829999999999998,o=-.015,a=-32*.009/2,l=new Float32Array(307*47*33);y1(l,307,47,33,r,o,a,.011,.0073,.009);let c=new Int32Array(l.length),f=[],h=[],u=[1,307,307*47],g=[0,1,307,308,307*47,307*47+1,307*47+307,307*47+307+1];for(let d=0;d<32;d++)for(let Q=0;Q<46;Q++)for(let E=0;E<306;E++){let M=E+307*(Q+47*d),F=0;for(let O=0;O<8;O++)l[M+g[O]]<0&&(F|=1<<O);if(!F||F===255)continue;let P=0,V=0,q=0,x=0;for(let O=0;O<7;O++)for(let Ae=0;Ae<3;Ae++){let se=1<<Ae;if(O&se)continue;let ce=M+g[O],he=l[ce],de=l[ce+u[Ae]];if(he<0==de<0)continue;let Pe=he/(he-de);P+=(O&1)+(Ae===0?Pe:0),V+=(O>>1&1)+(Ae===1?Pe:0),q+=(O>>2)+(Ae===2?Pe:0),x++}let y=c[M]=f.length/3;f.push(r+.011*(E+P/x),o+.0073*(Q+V/x),a+.009*(d+q/x));for(let O=0;O<3;O++){if(l[M]<0==l[M+u[O]]<0)continue;let Ae=u[(O+1)%3],se=u[(O+2)%3],ce=c[M-Ae],he=c[M-Ae-se],de=c[M-se];F&1?h.push(y,ce,he,y,he,de):h.push(y,de,he,y,he,ce)}}let w=new Float32Array(f.length/3*2);for(let d=0;d<f.length;d+=3)w[d/3*2]=f[d],w[d/3*2+1]=f[d+1];let p=new qt;return p.setAttribute("uv",new Gt(w,2)),p.setAttribute("position",new Tt(f,3)),p.setIndex(h),p.computeVertexNormals(),p}function Q1(){let n=document.createElement("canvas");n.width=4096,n.height=512;let e=n.getContext("2d");e.fillStyle="black",e.fillRect(0,0,n.width,n.height),e.translate(2048,512),e.scale(4096/3.6,-512/.45),e.lineJoin="round",e.lineCap="round";function t(i,s,r){e.save(),e.translate(i*Ir,.14);let o=new GA(s.map(([l,c])=>new Y(l*.156,c*.082,0))),a=o.getPoint(0);e.strokeStyle="white";for(let l=1;l<=72;l++){let c=l/72,f=o.getPoint(c);e.lineWidth=r*(.67+.29*Dn(Math.PI*c)**.38+.059*Ri(23*c)+.028*Dn(117*c)),e.beginPath(),e.moveTo(a.x,a.y),e.lineTo(f.x,f.y),e.stroke(),a=f}e.restore()}t(-1,[[.54,.41],[.67,.78],[.27,.89],[-.32,.55],[-.6,-.18],[-.54,-.67],[-.23,-.81],[.28,-.63],[.64,-.28]],.035),t(0,[[-.89,-.86],[-.58,.3],[-.36,.89],[-.22,.27],[-.06,-.41],[.32,.27],[.82,.87],[.7,-.11],[.62,-.8]],.032),t(1,[[-.42,.85],[-.58,.04],[-.57,-.58],[-.3,-.78],[.08,-.61],[.46,.19],[.68,.88],[.53,-.22],[.51,-.72],[.69,-.66]],.036),t(-2,[[.02,-.71],[-.53,.19],[-.44,.59],[-.18,.61],[0,.27],[.36,.69],[.57,.47],[.49,.06],[-.03,-.76]],.023),t(2,[[-.48,-.69],[.12,.8],[.31,-.65],[-.61,.25],[.65,.34],[-.53,-.63]],.021);for(let i of[-2,2])for(let s of[-1,1])t(i,[[s*.79,.25],[s*.99,.48]],.014),t(i,[[s*.82,-.22],[s*1.04,-.31]],.012);let A=new Bn(n);return A.anisotropy=4,A}function Yh(){let n;return e=>{n??=Q1(),e.uniforms.paintMask={value:n},e.vertexShader=`varying vec2 fencePoint;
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
  `)}}var Jh=new FA,Pa=new Y,vs=class extends lr{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],A=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(A),this.setAttribute("position",new Tt(e,3)),this.setAttribute("uv",new Tt(t,2))}applyMatrix4(e){let t=this.attributes.instanceStart,A=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),A.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let A=new Zn(t,6,1);return this.setAttribute("instanceStart",new qA(A,3,0)),this.setAttribute("instanceEnd",new qA(A,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let A=new Zn(t,6,1);return this.setAttribute("instanceColorStart",new qA(A,3,0)),this.setAttribute("instanceColorEnd",new qA(A,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new sr(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new FA);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Jh.setFromBufferAttribute(t),this.boundingBox.union(Jh))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fn),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let A=this.boundingSphere.center;this.boundingBox.getCenter(A);let i=0;for(let s=0,r=e.count;s<r;s++)Pa.fromBufferAttribute(e,s),i=Math.max(i,A.distanceToSquared(Pa)),Pa.fromBufferAttribute(t,s),i=Math.max(i,A.distanceToSquared(Pa));this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}};et.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Le(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};yA.line={uniforms:Mr.merge([et.common,et.fog,et.line]),vertexShader:`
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
		`};var Is=class extends $t{constructor(e){super({type:"LineMaterial",uniforms:Mr.clone(yA.line.uniforms),vertexShader:yA.line.vertexShader,fragmentShader:yA.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var dc=new kt,Hh=new Y,qh=new Y,oA=new kt,aA=new kt,pn=new kt,pc=new Y,gc=new Ot,lA=new cr,Gh=new Y,Ra=new FA,Da=new fn,gn=new kt,mn,Di;function Zh(n,e,t){return gn.set(0,0,-e,1).applyMatrix4(n.projectionMatrix),gn.multiplyScalar(1/gn.w),gn.x=Di/t.width,gn.y=Di/t.height,gn.applyMatrix4(n.projectionMatrixInverse),gn.multiplyScalar(1/gn.w),Math.abs(Math.max(gn.x,gn.y))}function b1(n,e){let t=n.matrixWorld,A=n.geometry,i=A.attributes.instanceStart,s=A.attributes.instanceEnd,r=Math.min(A.instanceCount,i.count);for(let o=0,a=r;o<a;o++){lA.start.fromBufferAttribute(i,o),lA.end.fromBufferAttribute(s,o),lA.applyMatrix4(t);let l=new Y,c=new Y;mn.distanceSqToSegment(lA.start,lA.end,c,l),c.distanceTo(l)<Di*.5&&e.push({point:c,pointOnLine:l,distance:mn.origin.distanceTo(c),object:n,face:null,faceIndex:o,uv:null,uv1:null})}}function x1(n,e,t){let A=e.projectionMatrix,s=n.material.resolution,r=n.matrixWorld,o=n.geometry,a=o.attributes.instanceStart,l=o.attributes.instanceEnd,c=Math.min(o.instanceCount,a.count),f=-e.near;mn.at(1,pn),pn.w=1,pn.applyMatrix4(e.matrixWorldInverse),pn.applyMatrix4(A),pn.multiplyScalar(1/pn.w),pn.x*=s.x/2,pn.y*=s.y/2,pn.z=0,pc.copy(pn),gc.multiplyMatrices(e.matrixWorldInverse,r);for(let h=0,u=c;h<u;h++){if(oA.fromBufferAttribute(a,h),aA.fromBufferAttribute(l,h),oA.w=1,aA.w=1,oA.applyMatrix4(gc),aA.applyMatrix4(gc),oA.z>f&&aA.z>f)continue;if(oA.z>f){let E=oA.z-aA.z,M=(oA.z-f)/E;oA.lerp(aA,M)}else if(aA.z>f){let E=aA.z-oA.z,M=(aA.z-f)/E;aA.lerp(oA,M)}oA.applyMatrix4(A),aA.applyMatrix4(A),oA.multiplyScalar(1/oA.w),aA.multiplyScalar(1/aA.w),oA.x*=s.x/2,oA.y*=s.y/2,aA.x*=s.x/2,aA.y*=s.y/2,lA.start.copy(oA),lA.start.z=0,lA.end.copy(aA),lA.end.z=0;let w=lA.closestPointToPointParameter(pc,!0);lA.at(w,Gh);let p=WA.lerp(oA.z,aA.z,w),d=p>=-1&&p<=1,Q=pc.distanceTo(Gh)<Di*.5;if(d&&Q){lA.start.fromBufferAttribute(a,h),lA.end.fromBufferAttribute(l,h),lA.start.applyMatrix4(r),lA.end.applyMatrix4(r);let E=new Y,M=new Y;mn.distanceSqToSegment(lA.start,lA.end,M,E),t.push({point:M,pointOnLine:E,distance:mn.origin.distanceTo(M),object:n,face:null,faceIndex:h,uv:null,uv1:null})}}}var Ua=class extends Yt{constructor(e=new vs,t=new Is({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,A=e.attributes.instanceEnd,i=new Float32Array(2*t.count);for(let r=0,o=0,a=t.count;r<a;r++,o+=2)Hh.fromBufferAttribute(t,r),qh.fromBufferAttribute(A,r),i[o]=o===0?0:i[o-1],i[o+1]=i[o]+Hh.distanceTo(qh);let s=new Zn(i,2,1);return e.setAttribute("instanceDistanceStart",new qA(s,1,0)),e.setAttribute("instanceDistanceEnd",new qA(s,1,1)),this}raycast(e,t){let A=this.material.worldUnits,i=e.camera;i===null&&!A&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let s=e.params.Line2!==void 0&&e.params.Line2.threshold||0;mn=e.ray;let r=this.matrixWorld,o=this.geometry,a=this.material;Di=a.linewidth+s,o.boundingSphere===null&&o.computeBoundingSphere(),Da.copy(o.boundingSphere).applyMatrix4(r);let l;if(A)l=Di*.5;else{let f=Math.max(i.near,Da.distanceToPoint(mn.origin));l=Zh(i,f,a.resolution)}if(Da.radius+=l,mn.intersectsSphere(Da)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),Ra.copy(o.boundingBox).applyMatrix4(r);let c;if(A)c=Di*.5;else{let f=Math.max(i.near,Ra.distanceToPoint(mn.origin));c=Zh(i,f,a.resolution)}Ra.expandByScalar(c),mn.intersectsBox(Ra)!==!1&&(A?b1(this,t):x1(this,i,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(dc),this.material.uniforms.resolution.value.set(dc.z,dc.w))}};var Er=new Y;function KA(n,e,t,A,i,s){let r=2*Math.PI*i/4,o=Math.max(s-2*i,0),a=Math.PI/4;Er.copy(e),Er[A]=0,Er.normalize();let l=.5*r/(r+o),c=1-Er.angleTo(n)/a;return Math.sign(Er[t])===1?c*l:o/(r+o)+l+l*(1-c)}var Fa=class n extends hn{constructor(e=1,t=1,A=1,i=2,s=.1){let r=i*2+1;if(s=Math.min(e/2,t/2,A/2,s),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:A,segments:i,radius:s},r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new Y,l=new Y,c=new Y(e,t,A).divideScalar(2).subScalar(s),f=this.attributes.position.array,h=this.attributes.normal.array,u=this.attributes.uv.array,g=f.length/6,w=new Y,p=.5/r;for(let d=0,Q=0;d<f.length;d+=3,Q+=2)switch(a.fromArray(f,d),l.copy(a),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),f[d+0]=c.x*Math.sign(a.x)+l.x*s,f[d+1]=c.y*Math.sign(a.y)+l.y*s,f[d+2]=c.z*Math.sign(a.z)+l.z*s,h[d+0]=l.x,h[d+1]=l.y,h[d+2]=l.z,Math.floor(d/g)){case 0:w.set(1,0,0),u[Q+0]=KA(w,l,"z","y",s,A),u[Q+1]=1-KA(w,l,"y","z",s,t);break;case 1:w.set(-1,0,0),u[Q+0]=1-KA(w,l,"z","y",s,A),u[Q+1]=1-KA(w,l,"y","z",s,t);break;case 2:w.set(0,1,0),u[Q+0]=1-KA(w,l,"x","z",s,e),u[Q+1]=KA(w,l,"z","x",s,A);break;case 3:w.set(0,-1,0),u[Q+0]=1-KA(w,l,"x","z",s,e),u[Q+1]=1-KA(w,l,"z","x",s,A);break;case 4:w.set(0,0,1),u[Q+0]=1-KA(w,l,"x","y",s,e),u[Q+1]=1-KA(w,l,"y","x",s,t);break;case 5:w.set(0,0,-1),u[Q+0]=KA(w,l,"x","y",s,e),u[Q+1]=1-KA(w,l,"y","x",s,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};function Kh(n,e=!1){let t=n[0].index!==null,A=new Set(Object.keys(n[0].attributes)),i=new Set(Object.keys(n[0].morphAttributes)),s={},r={},o=n[0].morphTargetsRelative,a=new qt,l=0;for(let c=0;c<n.length;++c){let f=n[c],h=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in f.attributes){if(!A.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;s[u]===void 0&&(s[u]=[]),s[u].push(f.attributes[u]),h++}if(h!==A.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in f.morphAttributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;r[u]===void 0&&(r[u]=[]),r[u].push(f.morphAttributes[u])}if(e){let u;if(t)u=f.index.count;else if(f.attributes.position!==void 0)u=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;a.addGroup(l,u,c),l+=u}}if(t){let c=0,f=[];for(let h=0;h<n.length;++h){let u=n[h].index;for(let g=0;g<u.count;++g)f.push(u.getX(g)+c);c+=n[h].attributes.position.count}a.setIndex(f)}for(let c in s){let f=jh(s[c]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;a.setAttribute(c,f)}for(let c in r){let f=r[c][0].length;if(f===0)break;a.morphAttributes=a.morphAttributes||{},a.morphAttributes[c]=[];for(let h=0;h<f;++h){let u=[];for(let w=0;w<r[c].length;++w)u.push(r[c][w][h]);let g=jh(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;a.morphAttributes[c].push(g)}}return a}function jh(n){let e,t,A,i=-1,s=0;for(let l=0;l<n.length;++l){let c=n[l];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(A===void 0&&(A=c.normalized),A!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=c.gpuType),i!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*t}let r=new e(s),o=new Gt(r,t,A),a=0;for(let l=0;l<n.length;++l){let c=n[l];if(c.isInterleavedBufferAttribute){let f=a/t;for(let h=0,u=c.count;h<u;h++)for(let g=0;g<t;g++){let w=c.getComponent(h,g);o.setComponent(h+f,g,w)}}else r.set(c.array,a);a+=c.count*t}return i!==void 0&&(o.gpuType=i),o}var Ve=Math.PI,wA=(...n)=>new Y(...n),iA=16776954,at=16777215,Ut=15922422,rA=13555163,Dt=4409685,mc=11715017,Wt=9543078,QA=11195622,gA=16706221,La=16699067,ys=16629969,Qs=15189728,PA=10866617,$h=11521689,Es=7518883,sA=16419196,_h={photography:["photography","paris","nyc","rome","tokyo","beijing","balloon"],hk:["hk","boc","ridge","studio","water","ding","ferry"],pit:["pit","mall","gates","grove","fence","skywalk","pausch","bridge"],to:["to","city","cn","maples","ttc"]},S1=n=>Object.keys(_h).find(e=>_h[e].includes(n))||n,wc={hk:QA,pit:gA,to:La,jewelry:ys,reading:Qs,photography:PA,podcast:16761228};function eu(n,e,t){let A=[.35,.05,.46,.18,.53][e],i=new Bt(n).lerp(new Bt(at),e===t?.55:A);return i.terrace=e,[e%2?16053492:at,i]}var ae=(n,e=at)=>[e,n];function He(n,e=0,t=0,A=0,i=0){let s=new Qn;return n.add(s),s.position.set(e,t,A),s.rotation.y=i,s}function Ct(n,...e){let t=He(n,...e);return t.userData.moving=!0,t}var Ec=zi.map(n=>n.colors.map(e=>new Bt(e))),yc={value:Ec[0]},tu={value:2,set(n){this.value=n,yc.value=Ec[n-11]||Ec[0]}},Au={value:new Y},B1={fffefa:16775913,ffffff:16776168,f2f4f6:14084589,ced5db:10205905,434955:1651530,b2c1c9:4684962,"919da6":3234161,aad4e6:6926550,feeaad:16760921,fecebb:16768682,fdc0d1:16284253,e7c6e0:8234188,a5cfb9:4621968,afce99:11122008,"72baa3":3246464,fa897c:15029037,b7d491:10599023,add19a:9481586,efd7a2:16372360,"99bed1":4814489,fba792:14575163,"6eab9d":3303291,"575e76":2706019,"84a9c6":5281218,c74e50:13053731,fdd358:16761674,f4b834:14644001,"87bbcf":4553368,"79afc8":3701658,"5091af":2381687,"87bac9":9155786,"547ca9":4618139,"9ad6c1":5743247,"87c6e2":4290967,d59a70:11888184,ffdfad:16760936,"633b34":5911594,ffba93:16755337,ffb345:16755211,ffced0:9879499,e67358:2522535,e5d7ed:12246244,"6677ac":15160876,"9dcfdc":5416909,ff9286:15297091,"2e6574":1655893,"417d84":3040898,"1d4352":1258567,"568a97":5150142,336579:3171462,"83b6be":7713487,"42787c":2117223,"3669aa":2316989,ffdfce:13754851,ffecdd:15068648,ffdaca:16774357,"7a5167":1919077,"80a5ac":2318712,"9a90a9":4286873,"739fa6":3569286,e95854:14825255},T1=new LA;function Vt(n,e,t,A,i,s){let r=new Yt(e,T1);return r.userData.tones=Array.isArray(t)?t:[t,t],r.position.set(A,i,s),n.add(r),r}var $=(n,e,t,A,i,s,r,o=at,a=0)=>Vt(n,a?new Fa(i,s,r,1,a):new hn(i,s,r),o,e,t,A),Se=(n,e,t,A,i,s,r=at,o=i,a=18)=>Vt(n,new mi(o,i,s,a),r,e,t,A),At=(n,e,t,A,i,s,r,o=at,a=14)=>{let l=Vt(n,new ir(1,a,Math.max(8,a*.7|0)),o,e,t,A);return l.scale.set(i,s,r),l},ht=(n,e,t,A,i=at,s=8)=>{let r=wA(...e),o=wA(...t),a=o.clone().sub(r),l=Se(n,...r.lerp(o,.5).toArray(),A,a.length(),i,A,s);return l.quaternion.setFromUnitVectors(wA(0,1,0),a.normalize()),l};function zt(n,e,t,A=at,i=28){return Vt(n,new vi(new GA(e.map(s=>wA(...s))),i,t,7,!1),A,0,0,0)}function RA(n,e,t,A,i,s,r,o=.018){let a=new nA(e,{depth:t,curveSegments:10,bevelEnabled:o>0,bevelSegments:2,bevelSize:o,bevelThickness:o});return a.rotateX(-Ve/2),Vt(n,a,r,A,i,s)}function Ui(n,e,t,A,i,s,r=48){return Vt(n,new fs(e.map(o=>new Le(...o)),r),s,t,A,i)}function ei(n,e,t){let A=Array.from({length:120},(i,s)=>{let r=s/120*Ve*2,o=1+.068*Math.cos(3*r+t)+.037*Math.sin(5*r-t)+.02*Math.sin(7*r+t);return new Le(Math.cos(r)*o*n,Math.sin(r)*o*e)});return new Kt(A)}function ot(n){return n.userData.level=-1,n}function mA(n){return n.userData.level=1,n}function TA(n,e){(n.userData.strokes??=[]).push(e)}function VA(n,e,t,A,i){ot(ht(n,e,t,A,i)),TA(n,[e,t])}var Mc=new Is({color:new Bt().setScalar(-16),opacity:.8,transparent:!0,blending:rn,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1.5,polygonOffsetUnits:-4});function P1(n,e,t,A,i,s,r){let o=ot(He(n,e,0,t));mA(RA(n,ei(A,i,s),.71,e,-.71,t,at,0));for(let a=0;a<5;a++){let l=1-.022*a;RA(o,ei(A*l,i*l,s),.137,0,-.164-a*.176,0,eu(r,a,4),.018)}return o}function vc(n,e,t,A,i,s,r,o,a=at){for(let l of[s,Math.ceil(s/2)]){let c=r*s/l,f=(l===s?ot:mA)(He(n,e,t,A+(c-r)/2));for(let h=0;h<l;h++){let u=(l-h)*o*s/l;$(f,0,u*.5,c*h,i,u,c+.003,a,.009)}}}function yr(n,e,t,A=.95,i=0,s=0){let r=He(n,e,i,t,s*2.1);Se(r,0,.28*A,0,A*.032,A*.56,11775658,A*.022,9);let o=ae([$h,9358230,PA,10082224,16761813][s%5],s%5===4?16379630:14871013);return s%3===1?At(r,0,A*.685,0,.185*A,.415*A,.185*A,o,28):(mA(At(r,0,A*.69,0,.312*A,.34*A,.312*A,o,32)),ot(At(r,0,A*.69,0,.296*A,.323*A,.26*A,o)),ot(At(r,-.18*A,A*.6,0,.175*A,.194*A,.169*A,o)),ot(At(r,.158*A,A*.62,.074*A,.183*A,.213*A,.175*A,o))),r}function Fi(n,e,t,A=0,i=.38,s=gA,r=.32){let o=He(n,e,A,t,r);o.scale.setScalar(i),ht(o,[-.05,.5,0],[-.12,.05,.12],.057,Wt),ht(o,[.05,.5,0],[.1,.05,-.16],.053,Wt),Se(o,0,.542,0,.155,.43,ae(s,rA),.117,10),At(o,0,.883,0,.129,.141,.128,Ut),At(o,0,.94,-.025,.136,.11,.124,8884377)}var Na=16/3,$n=2*Ve;function R1(n,e,t){return WA.clamp(.36+.5*((n??e)-e)/(t-e),0,1)}function D1(n,e,t){let A=WA.damp(n,e,12,Math.min(.05,t));return Math.abs(e-A)<.002?e:A}function ka(n,e,t,A,i,s){if(e!=null){let r=D1(n.progress,R1(e,t,A),i);return r!==n.progress&&(n.returning=r<n.progress),n.phase=null,r}return n.phase??=Math.acos(1-2*n.progress)*(n.returning?-1:1),n.phase+=Math.min(i,.1)*$n/(s==="hk"?8.6:11.2),.5-.5*Math.cos(n.phase)}function Qr(n,...e){let t=Ct(n,...e);return t.userData.decoration=!0,t.visible=!1,t}function Ic(n,e,t,A,i){let s=Qr(n,e,t,A),r=new Kt;r.moveTo(0,1);for(let[a,l]of[[.78,0],[0,-1],[-.78,0],[0,1]])r.quadraticCurveTo(0,0,a,l);let o=Vt(s,new nA(r,{depth:.026,bevelEnabled:!1,curveSegments:6}),ae(16775358),0,0,0);return o.rotation.x=-.48,(a,l)=>{let c=a*Math.sin(Ve*Math.min(1,Math.max(0,l)))**2;s.visible=c>.02,s.scale.setScalar(1e-4+i*c),s.rotation.z=.38*(l-.5)}}function U1(n,e,t){let A=new Map,i=new Map;function s(o,a,l,c=0){o.userData.moving&&(a=o,l=new Ot);for(let f of o.userData.strokes??[]){i.has(a)||i.set(a,[]);let h=f.map(u=>wA(...u).applyMatrix4(l).toArray());for(let u=1;u<h.length;u++)i.get(a).push(...h[u-1],...h[u])}for(let f of[...o.children]){f.updateMatrix();let h=l.clone().multiply(f.matrix),u=f.userData.level??c;if(!f.isMesh){s(f,a,h,u);continue}let g=f.geometry;g.index&&(g=g.toNonIndexed()),g.applyMatrix4(h),e.finish?f.userData.mural||g.setAttribute("uv",new Gt(new Float32Array(g.attributes.position.count*2),2)):g.deleteAttribute("uv");for(let[w,p]of f.userData.tones.entries()){let d=new Float32Array(g.attributes.position.count*3),Q=new Bt(p);if(w){let E=Nc(e.id,Q,p);g.setAttribute("printRole",new Gt(new Uint8Array(g.attributes.position.count).fill(E),1));let M=[16761761,14786168,16764077,16759443,16746362,1667161].includes(Q.getHex())||e.id==="beijing"&&[2315425,1587566,4159674].includes(Q.getHex());g.setAttribute("naturalInk",new Gt(new Float32Array(g.attributes.position.count).fill(M?1:0),1))}w||Q.setScalar(Q.r*.2126+Q.g*.7152+Q.b*.0722);for(let E=0;E<d.length;E+=3)Q.toArray(d,E);if(w){let E=new Bt(B1[Q.getHexString()]??Q),M=new Float32Array(d.length);for(let F=0;F<d.length;F+=3)E.toArray(M,F);g.setAttribute("pigment",new Gt(M,3))}g.setAttribute(w?"tint":"color",new Gt(d,3))}A.has(a)||A.set(a,[]),A.get(a).push({geom:g,detail:u}),o.remove(f)}}s(n,n,new Ot);for(let[o,a]of i){let l=new Ua(new vs().setPositions(a),Mc);l.layers.set(1),l.onBeforeRender=c=>{let{width:f,height:h}=c.getRenderTarget();Mc.resolution.set(f,h),Mc.linewidth=2.08},l.userData.item=e,l.userData.drawOutline=c=>l.visible=c,l.visible=!1,o.add(l),t.push(l)}let r=new Ii({vertexColors:!0});r.customProgramCacheKey=()=>e.finish?e.id:e.id==="route"?"rail":"district",r.onBeforeCompile=o=>{o.uniforms.highlight=e.shade,o.uniforms.brush=tu,o.uniforms.printColors=yc,o.fragmentShader=`varying float vNatural;uniform float highlight;
`+o.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.a=.8-.775*highlight;`),o.vertexShader=`attribute float naturalInk;varying float vNatural;attribute vec3 tint,pigment; uniform float highlight,brush;
`+o.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
vNatural=naturalInk;vColor.xyz=mix(color,mix(tint,pigment,brush==0.?1.:0.),highlight);`),e.id!=="route"&&(o.fragmentShader=o.fragmentShader.replace(".775*highlight;","(.63+.169*vNatural)*highlight;")),e.id==="route"&&(o.uniforms.linked=Au,o.vertexShader=`varying float railX;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
railX=position.x;`),o.fragmentShader=`varying float railX;uniform vec3 linked;
`+o.fragmentShader.replace("gl_FragColor.a=.8-.775*highlight;",`
     float crossing=smoothstep(-7.14,-6.85,railX);
     float shore=smoothstep(5.64,6.72,railX);
     float pigmentLevel=max(highlight,mix(mix(linked.x,linked.y,crossing),linked.z,shore));
     gl_FragColor.rgb=mix(gl_FragColor.rgb,gl_FragColor.rgb*vec3(.69,.856,.92),pigmentLevel*(1.-highlight));
     gl_FragColor.a=.8-.63*pigmentLevel;`)),o.vertexShader=`attribute float printRole;
   uniform vec3 printColors[${ri.length}];
   varying vec3 modelTint;
  `+o.vertexShader.replace("vNatural=naturalInk;","modelTint=brush>10.5?printColors[int(printRole)]:tint;vNatural=naturalInk;"),o.fragmentShader=`varying vec3 modelTint;uniform float brush;
`+o.fragmentShader.replace("#include <tonemapping_fragment>",`vec3 rawTint=modelTint;
`+Wh+`
#include <tonemapping_fragment>`),e.finish?.(o)};for(let[o,a]of A){a.sort((w,p)=>w.detail-p.detail);let l=Kh(a.map(w=>w.geom)),c=new Yt(l,r),f=0,h=0;for(let{geom:w,detail:p}of a)p<0&&(f+=w.attributes.position.count),p<=0&&(h+=w.attributes.position.count);let u=l.attributes.position.count;(f||h!==u)&&(c.userData.drawOutline=w=>l.setDrawRange(w?f:0,w?u-f:h),c.userData.drawOutline(!1));let g=!1;for(let w=o;w;w=w.parent)if(w.userData.decoration){g=!0;break}c.castShadow=c.receiveShadow=!g,c.userData.item=e,o.add(c),g||t.push(c)}}function nu(n){let e=[],t=[],A=[],i=He(n);function s(b,J,D,T,k,z,C=[0,0,0],N,m){let S={id:b,zone:S1(b),name:T,location:k,tip:z,anchor:wA(...C),color:N,destination:m,root:He(i,J,0,D),shade:{value:0},power:0,speed:0};return t.push(S),S}for(let[b,J,D,T,k,z,C,N]of[["hk",-9.7,4.35,4.22,3.92,1.4,"Hong Kong","Architecture"],["pit",.26,-.05,4.3,4.18,3.2,"Pittsburgh","Carnegie Mellon"],["to",9.75,-3.68,4.03,3.68,4.32,"Toronto","Product design"]]){let m=s(b,J,D,C,N,N,[0,3.23,0],wc[b],b);m.terrain=!0,m.shoreline=ei(T*.989,k*.989,z).getPoints(),P1(m.root,0,0,T,k,z,wc[b])}let r=s("ridge",-9.7,4.35,"The hillside","Hong Kong","A pixel city in progress",[.05,3.58,-1.53],QA,"pixel"),o=r.root;for(let b=0;b<13;b++){let J=b/12,D=ei(3.06-2.42*J,1.78-1.24*J,2.41+.37*J);ot(RA(o,D,.151,.036-.41*J,.008+b*.177,-1.14-.67*J,ae([8898995,13033401,7648674,11917207][b%4],b%3===1?14870501:at),.014)),b%3===0&&mA(RA(o,D,(b===12?1:3)*.177-.039,.036-.41*J,.014+b*.177,-1.14-.67*J,at,.018))}o.updateWorldMatrix(!0,!0),[[-1.17,-.32,.78,.89],[-1.249,-1.96,.862,1.55],[-.928,-.815,.696,1.245],[-.31,-.41,.81,.9],[.503,-1.893,.857,1.8],[.436,-1.25,.758,1.53],[1.5,-1.59,.93,1.936],[1.91,-1.9,.77,1.395],[2.37,-1.22,1.1,.85],[2.621,-.679,.75,.331],[3.11,-.675,.89,0],[-2.95,-.834,.936,.165],[-3.316,-.27,.836,0],[-.557,.249,.774,.173],[-.955,.33,.58,.03]].forEach(([b,J,D,T],k)=>{let C=new yi(wA(b-9.7,6,J+4.35),wA(0,-1,0)).intersectObjects(o.children.filter(m=>m.userData.level!==1),!1)[0]?.point.y??0,N=yr(o,b,J,D,C-.018,k%4);r.action??=[],r.action.push(m=>N.rotation.z=m*(.077+.05*Math.sin(k)))});let a=s("boc",-11.99,3.298,"Bank of China Tower","Central, Hong Kong","I. M. Pei\u2019s prismatic skyline",[0,6.94,0],QA,"hk");{let C=function(U,W){let X=new qt;X.setAttribute("position",new Tt(U.flat(),3)),X.setIndex([0,1,2,2,1,0]),X.computeVertexNormals();let B=X.toNonIndexed();B.computeVertexNormals(),Vt(b,B,W,0,0,0)},b=He(a.root,0,.37,0,.36),J=.989,D=J/2,T=J*315/312;$(b,0,.078,0,1.161,.37,1.161,Ut);let k=[[-D,D],[D,D],[D,-D],[-D,-D]],z=[4,5,3,2],N=[0,.17,0];for(let U=0;U<4;U++){let[W,X]=k[U],[B,Z]=k[(U+1)%4],ne=z[U],oe=[W,.17,X],Ee=[B,.17,Z],qe=.17+T*ne,Oe=[W,qe+(U>=2?T:0),X],K=[B,qe+(U<2?T:0),Z],De=[0,qe+T*.5,0],te=ae([7974856,5280175,8895177,5536937][U],[12700624,10202815,14344430,9808055][U]);C([oe,Ee,Oe],te),C([Oe,Ee,K],te),C([Oe,K,De],ae(9816029,rA));for(let[ge,me]of[[oe,Oe],[Ee,K]])C([ge,me,De],ae(5805747,11188414)),C([ge,De,N],te),ot(ht(b,ge,me,.019)),ot(ht(b,me,De,.026));ot(ht(b,N,De,.018));let we=(ge,me)=>[W+(B-W)*ge,me,X+(Z-X)*ge];for(let ge=1;ge<8;ge++){let me=ge/8;ot(ht(b,we(me,.17),we(me,Oe[1]*(1-me)+K[1]*me),.0058,ae(12182511,rA),4))}for(let ge=0;ge<ne;ge++){let me=.17+ge*T;for(let ue of[0,1])VA(b,we(ue,me),we(1-ue,me+T),.021,at);VA(b,we(0,me),we(1,me),.014,Ut);for(let ue=1;ue<6;ue++)ot(ht(b,we(0,me+ue*T/6),we(1,me+ue*T/6),.005,ae(6590652,10070964),4))}VA(b,we(0,qe),we(1,qe),.018,at),VA(b,Oe,K,.025,at)}let m=Ct(b),S=.17+6*T;for(let U of[-1,1]){let W=D-.045,X=-D+.165+U*.127;Se(m,W,S+.374,X,.016,1.37,8950945,.011,10),Se(m,W,S+1.067,X,.018,.046,ae(sA,Wt))}a.action=[U=>m.position.y=.055*U]}let l=s("ferry",-12.23,5.76,"Star Ferry","Victoria Harbour","Across the water",[0,.96,0],PA,"ferry");{let b=t.find(ne=>ne.id==="hk"),J=ae(8112859,14739433),D=(ne,oe)=>[ne-l.root.position.x,l.root.position.z-oe],T=new Kt,k=Ct(l.root,0,.008,0);b.shoreline.slice(60,86).forEach(({x:ne,y:oe},Ee)=>{T[Ee?"lineTo":"moveTo"](...D(b.root.position.x+ne,b.root.position.z-oe))}),T.bezierCurveTo(...D(-10.51,8.18),...D(-11.18,7.52),...D(-11.05,7.08)),T.bezierCurveTo(...D(-10.97,6.78),...D(-9.91,6.56),...D(-9.96,5.84)),T.bezierCurveTo(...D(-10.02,5.26),...D(-11.32,5.12),...D(-11.83,4.61)),T.bezierCurveTo(...D(-12.3,4.18),...D(-13.6,4.65),...D(-13.89,4.35)),T.closePath(),RA(k,T,.028,0,0,0,J,.005);for(let[ne,oe,Ee]of[[-.54,.84,.38],[-.24,.93,.19],[.37,1.37,.42],[.62,1.46,.23],[.91,1.35,.12]])ot(ht(k,[ne-Ee/2,.043,oe],[ne+Ee/2,.043,oe],.011,at));let z=-.56,C=Ct(l.root,0,.008,0,z),N=Ct(C);RA(N,ei(1.548,.912,.07),.028,0,0,0,J,.005);let m=Ct(C,0,.073,0),S=Ct(C);l.boat=m,l.isolate=ne=>{k.visible=!ne,N.visible=ne,C.rotation.y=ne?.213:z,m.scale.setScalar(ne?1:.9),S.scale.set(ne?1:.9,1,ne?1:.9)},l.isolate(!1);let U=ae(1667161,7765892),W=ae(2638680,8751758),X=(ne,oe,Ee,qe,Oe)=>{let K=new Kt;return K.moveTo(-ne,0),K.bezierCurveTo(-ne,.81*oe,-.69*ne,oe,-.43*ne,oe),K.lineTo(.43*ne,oe),K.bezierCurveTo(.69*ne,oe,ne,.81*oe,ne,0),K.bezierCurveTo(ne,-.81*oe,.69*ne,-oe,.43*ne,-oe),K.lineTo(-.43*ne,-oe),K.bezierCurveTo(-.69*ne,-oe,-ne,-.81*oe,-ne,0),RA(m,K,qe,0,Ee,0,Oe,.007)};X(1.13,.292,-.034,.118,Dt),X(1.186,.322,.061,.132,U),ot(X(1.203,.339,.126,.032,Dt)),X(.954,.26,.185,.17,W),X(1.045,.321,.333,.048,U),X(.936,.253,.39,.164,W),X(.992,.304,.543,.052,iA);for(let ne of[-1,1]){ot($(m,0,.397,.277*ne,1.71,.096,.044,at));for(let oe=-6;oe<=6;oe++){let Ee=$(m,.138*oe,.487,.267*ne,.021,.127,.02,at);oe%2&&ot(Ee),ot($(m,.141*oe,.263,.273*ne,.03,.163,.039,U))}for(let oe of[-.94,-.65,-.41,.41,.65,.94])ot(Vt(m,new Mi(.049,.016,5,12),Dt,oe,.134,ne*(Math.abs(oe)>.75?.275:.339)));$(m,ne*.675,.629,0,.311,.096,.37,at,.017),$(m,ne*.675,.71,0,.294,.077,.352,W,.016),$(m,ne*.675,.754,0,.35,.023,.408,at,.011);for(let oe of[-1,0,1])ot($(m,ne*.675+.135*oe,.711,.181,.018,.086,.025));Se(m,ne*.961,.553,0,.009,.712,Dt),$(m,ne*.961-.089,.843,0,.175,.084,.018,ae(ne>0?sA:U[1],Wt));for(let oe=0;oe<2;oe++){let Ee=ne*(.415+oe*.109),qe=1.01-oe*.34;ot(zt(S,[[-qe,.044,Ee*.81],[-qe*.56,.046,Ee],[qe*.51,.047,Ee],[qe,.047,Ee*.81]],.011,at,12))}}Se(m,0,.735,0,.101,.291,iA),Se(m,0,.867,0,.108,.091,U),Se(m,.273,.846,0,.013,.526,Dt);let B=new Kt(Array.from({length:10},(ne,oe)=>{let Ee=oe*Ve/5,qe=oe%2?.021:.051;return new Le(Math.sin(Ee)*qe,Math.cos(Ee)*qe)}));Vt(m,new nA(B,{depth:.009,bevelEnabled:!1}),U,0,.739,.101);let Z=[-1,1].map(ne=>{let oe=Qr(C);return zt(oe,[[-.35,.001,-.038*ne],[0,.001,.018*ne],[.35,.001,-.038*ne]],.016,iA,14),(Ee,qe,Oe)=>{let K=qe*4%1,De=Ee*Math.abs(Oe)*Math.sin(Ve*K);oe.position.set(m.position.x-Math.sign(Oe)*(.43+.51*K),.05,ne*(.41+.2*K)),oe.visible=De>.02,oe.scale.setScalar(De)}});l.life=(ne,oe)=>{let Ee=oe*$n;S.position.x=m.position.x=ne*.62*Math.sin(Ee),m.position.y=.073+ne*(.012+.014*Math.sin(2*Ee)),m.rotation.z=.012*ne*Math.cos(2*Ee+.6);for(let qe of Z)qe(ne,oe,Math.cos(Ee))}}let c=s("water",-10.074,2.54,"New Asia Water Tower","CUHK, Hong Kong","The landmark above my campus",[0,5.29,0],PA,"hk");{let b=He(c.root,0,2.291,0,.467),J=ae(10147521);b.scale.setScalar(.853),$(b,0,1.26,0,.657,2.63,.8,J,.022);for(let T of[-1,1])Se(b,T*.236,1.615,.401,.061,3.23,Ut);for(let T=0;T<5;T++)$(b,0,.42+T*.45,.401,.249,.286,.025,Wt);let D=Ct(b,0,2.41,0);$(D,0,.389,0,1.72,.733,.883,J,.023),$(D,0,.393,.484,.599,.731,.071,J,.014);for(let T of[-1,1]){VA(D,[-.778,.96,T*.445],[.778,.96,T*.445],.012,Wt);for(let k=-.75;k<.78;k+=.373)ot(Se(D,k,.865,.445*T,.011,.19,rA)),TA(D,[[k,.77,.445*T],[k,.96,.445*T]]);VA(D,[.778*T,.96,-.445],[.778*T,.96,.445],.012,Wt)}Se(D,.37,1.047,.1,.012,.56,Ut),c.action=[T=>D.position.y=2.41+T*.31]}let f=s("studio",-8.334,4.4,"Architecture studio","CUHK, Hong Kong","Where I learned to design in three dimensions",[0,2.44,0],QA,"hk");{let b=He(f.root,0,.25,.062,-.395);$(b,0,.18,0,2.84,.36,1.66,at,.015),vc(b,0,-.242,.855,2.45,10,.087,.06);for(let J of[-1.16,0,1.16])for(let D of[-.57,.57])Se(b,J,.71,D,.059,.81,at);$(b,0,.685,-.31,2.13,.76,.76,ae(10340061,mc));for(let J=0;J<2;J++){let D=Ct(b,0,1.07+J*.57,0);$(D,0,.264,0,2.88,.48,1.47,ae(8898274,11451332),.03),$(D,0,.062,0,3.07,.212,1.66,ae(QA),.025);for(let T=-1.38;T<1.44;T+=.27)ot($(D,T,.349,.745,.028,.357,.039,Ut));for(let T=-4;T<=4;T++)TA(D,[[T*.307,.165,.74],[T*.307,.501,.74]]);for(let T=-.7;T<.709;T+=.267)for(let k of[-1.45,1.45])ot($(D,k,.348,T,.028,.356,.039,Ut)),TA(D,[[k,.165,T],[k,.501,T]]);J&&($(D,0,.61,0,3.07,.238,1.66,ae(QA),.02),$(D,0,.72,0,2.93,.04,1.54,Ut),$(D,-.71,.795,-.29,1.14,.184,.44,at,.015)),f.action??=[],f.action.push(T=>D.position.y=1.07+J*.57+(J+1)*T*.206)}Fi(b,.83,1.14,.18,.345,sA),Fi(b,-.51,1.51,-.06,.352,PA)}let h=s("mall",-.68,-1.94,"Hamerschlag Hall","Carnegie Mellon","Graduate studies in Pittsburgh",[0,4.76,0],gA,"pit");{let b=He(h.root,0,0,0,.205);$(b,0,.021,2.36,3.54,.086,3.34,ae(13033390,15528425),.04);for(let m of[-1,1]){$(b,m*.66,.068,2.18,.16,.013,3.03).rotation.y=m*.46,$(b,m*1.77,.066,2.19,.163,.02,2.98);for(let S=0;S<4;S++)yr(b,m*1.52,1.05+S*.667,.69+.056*((S+4+m)%4),.07,S+3+m)}$(b,0,.073,2.67,3.6,.026,.14);let J=Ct(b,-.49,0,1.77),D=Ct(J,0,.081,0,.32);D.scale.setScalar(.334);let T=[-1,1].map(m=>{let S=Ct(D,m*.055,.49,0);return ht(S,[0,0,0],[m*.044,-.43,0],.056,Wt),S});Se(D,0,.542,0,.155,.43,ae(QA,rA),.117,10),At(D,0,.883,0,.129,.141,.128,Ut),At(D,0,.94,-.025,.136,.11,.124,8884377),Fi(b,.88,2.68,.078,.389,sA),Fi(b,.64,2.67,.078,.376,Qs);for(let m=-3;m<=3;m++)$(b,m*.49,.065,2.36,.49,.0035,3.32,ae(Math.abs(m)%2?12047505:11391386,Math.abs(m)%2?16119285:15330536));let k=ae(15718306,iA);$(b,0,.764,0,4.06,1.528,1.35,k,.027),$(b,0,1.521,0,4.21,.145,1.48,at,.02),$(b,0,.175,0,4.134,.347,1.384,Ut),$(b,0,.97,0,4.114,.062,1.399);for(let m of[-1,1]){for(let S=0;S<4;S++)for(let U of[.635,1.237]){let W=m*(.877+S*.31);$(b,W,U,.685,.16,.363,.025,ae(10075857,mc)),ot($(b,W,U,.704,.022,.363,.02)),ot($(b,W,U+.06,.704,.16,.015,.02)),ot($(b,W,U-.186,.698,.196,.036,.062,at))}$(b,0,1.68,m*.367,4.23,.112,.837,ae(16492434,15000546),.009).rotation.x=m*.26}vc(b,0,.074,1.04,1.55,6,.09,.05),$(b,0,.895,.719,1.36,1.33,.33,k),$(b,0,.756,.888,.481,.83,.06,mc);for(let m of[-.599,-.351,.351,.599])Se(b,m,.994,1.019,.067,1.31,at),Se(b,m,1.551,1.019,.095,.091),Se(b,m,.42,1.019,.09,.146);$(b,0,1.688,.874,1.62,.151,.596);for(let m of[-1,1])$(b,m*.39,1.864,.863,.921,.066,.652,at).rotation.z=-m*.32;let z=new Kt([new Le(-.778,0),new Le(.778,0),new Le(0,.258)]);Vt(b,new nA(z,{depth:.53,bevelEnabled:!1}),k,0,1.756,.599),$(b,0,1.741,0,1.24,.447,1.25,k),$(b,0,1.999,0,1.31,.119,1.28),Se(b,0,2.699,0,.514,1.41,k,.449,48);for(let m=0;m<12;m++){let S=ot(He(b,0,0,0,m*Ve/6));$(S,0,2.77,.472,.058,1.37,.042,ae(15253119,15395562)).rotation.x=-.047}for(let[m,S,U]of[[2.092,.54,.083],[3.27,.508,.089],[3.39,.534,.115],[3.474,.57,.077],[4.141,.579,.103],[4.23,.6,.074]])ot(Se(b,0,m,0,S,U,at,S,48));for(let[m,S,U]of[[3.44,.57,.135],[4.18,.6,.15]])mA(Se(b,0,m,0,S,U,at,S,64));Se(b,0,3.81,0,.341,.65,ae(5277324,11120563),.344,36);for(let m=0;m<14;m++){let S=ot(He(b,0,0,0,m*Ve/7));Se(S,0,3.813,.494,.042,.662,k);for(let U of[3.544,4.043])Se(S,0,U,.494,.065,.056,at)}for(let m=0;m<10;m++){let S=m*Ve/5;mA(Se(b,.49*Math.cos(S),3.81,.49*Math.sin(S),.044,.65,k))}let C=Ct(b,0,4.254,0);Ui(C,[[.582,0],[.54,.076],[.42,.19],[.3,.234],[.141,.29],[0,.312]],0,0,0,ae(7252893,13752278)),Se(C,0,.321,0,.066,.112,Ut,.031),Se(C,0,.475,0,.013,.218,Wt),h.action=[m=>C.position.y=4.254+m*.15];let N=[0,1].map(m=>{let S=Qr(h.root),U=ae(3557474);At(S,0,0,0,.042,.032,.075,U,10);let W=[-1,1].map(X=>{let B=Ct(S),Z=new Kt;return Z.moveTo(0,0),Z.quadraticCurveTo(.104,.152,.226,.086),Z.quadraticCurveTo(.137,.107,.042,-.018),Z.lineTo(0,-.028),Vt(B,new nA(Z,{depth:.029,bevelEnabled:!1,curveSegments:7}),U,0,0,-.015),X<0&&(B.rotation.y=Ve),B});return(X,B)=>{let Z=(B+.31-.13*m)%1,ne=$n*(6*Z+.22*m),oe=X*(1-.24*m)*Math.min(1,Math.sin(Z*Ve)*3.4);S.visible=oe>.01,S.scale.setScalar(1e-4+oe),S.position.set(.71+3.05*Z,3.79+.328*Math.sin(Ve*Z)-m*.285+.05*Math.cos(ne),.335+.18*Math.cos(Z*Ve)),S.rotation.z=.16*Math.cos(Ve*Z)-.073,S.rotation.y=.26;for(let Ee of W)Ee.rotation.z=.41*Math.sin(ne)-.12}});h.life=(m,S)=>{let U=$n*S+.94,W=Math.sin(U),X=.59-Math.cos(U);J.position.x=-.49-.435*m*X,J.position.z=1.77+.878*m*X,D.rotation.y=.32+m*(1.11-1.57*Math.tanh(W*6)-.32);let B=m*W*Math.sin(8*Ve*Math.cos(U));D.position.y=.081+Math.abs(B)*.016,T[0].rotation.x=B*.57+.29*(1-m),T[1].rotation.x=-B*.57-.35*(1-m);for(let Z of N)Z(m,S)}}let u=s("gates",2.53,-.81,"Gates & Hillman Centers","Carnegie Mellon","Computing and research",[.2,2.94,0],Qs,"pit");{let b=He(u.root,0,0,0,.48),J=ae(9948123,12570581);$(b,0,.689,0,1.915,1.378,1.441,J);for(let T=-.95;T<1;T+=.158)$(b,T,.685,.731,.024,1.36,.032,Ut);for(let T of[.469,.553,1.135])$(b,0,T,.738,1.984,.042,.062);vc(b,-.17,0,1.01,1.427,5,.082,.045);let D=(T,k,z,C,N,m,S,U,W)=>{let X=Ct(b,T,k,z,S);$(X,0,N/2,0,C,N,m,ae(5725814,12369088),.012),$(X,0,N,0,C+.015,.042,m+.015,Ut),$(X,0,N+.023,0,C-.127,.018,m-.127,ae(9997478,14671843));for(let B of[0,1]){let Z=He(X,0,0,0,B*Ve/2),ne=B?m:C,oe=(B?C:m)/2,Ee=B?Math.ceil(m/.395):W;for(let qe=0;qe<Ee;qe++)for(let Oe=0;Oe<U;Oe++){let K=ne*((qe+.5)/Ee-.5),De=N*(Oe+.5)/U+Math.sin(qe*8.8+Oe*2.98+B)*.063;if(qe===1&&Oe===1&&B===1)continue;let te=ne/Ee*.55,we=N/U*.591;TA(Z,[[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]].map(([ge,me])=>[K+te*ge/2,De+we*me/2,oe+.003])),ot($(Z,K,De,oe+.029,te+.046,we+.046,.089,ae(14603980,at))),ot($(Z,K,De,oe+.076,te,we,.012,ae((qe+2*Oe)%5===1?gA:8694214,9543076))),ot($(Z,K+te*.48,De,oe+.091,.026,we+.042,.064))}}u.action??=[],u.action.push(B=>{X.position.x=T+B*(U===3?-.075:.082),X.position.y=k+.12*B})};D(-.064,1.377,-.045,2.302,1.42,1.639,.083,3,6),D(.416,.552,.673,1.617,.907,1.012,-.25,2,4),$(b,.235,2.847,-.461,.69,.13,.375,Ut),Fi(b,.242,1.55,0,.329,PA)}let g=s("pausch",.897,-.866,"Randy Pausch Bridge","Carnegie Mellon","Art and computing",[.14,1.34,0],ys,"pit");{let b=He(g.root,0,0,0,.07);$(b,0,.838,0,1.79,.133,.358,at);for(let D of[-1,1])$(b,0,1.109,.169*D,1.79,.036,.027,Wt),Se(b,.44*D,.421,0,.042,.848,Ut);for(let D=0;D<24;D++)$(b,-.839+D*.073,1,.169,.058,.191,.024,ae([ys,gA,PA,QA,Qs][Math.floor(D/5)],rA));let J=Ct(b);Fi(J,-.193,0,.904,.317,sA,1.556),g.action=[D=>J.position.x=D*.628]}let w=s("fence",.112,1.648,"The Fence","Carnegie Mellon","Hand-painted on the Cut",[0,.68,0],sA,"fence");{let b=He(w.root,0,.07,0,.205),J=ae(13837888,7829367),D=ae(10296378,3750201);$(b,0,.001,0,3.409,.014,.368,ae(15982527,Ut),.007),Vt(b,Xh(),J,0,0,0).userData.mural=!0,w.finish=Yh();let T=He(b,1.421,.01,.122);Se(T,0,.046,0,.051,.092,J);for(let z of[.009,.093])Se(T,0,z,0,.055,.009,Ut);Se(T,0,.099,0,.047,.007,D);let k=Ct(T,0,.093,0);ht(k,[0,0,0],[.086,.103,.01],.009,ae(14980174)),$(k,.098,.116,.011,.044,.028,.014,rA).rotation.z=-.66,$(k,.116,.139,.011,.041,.034,.013,J).rotation.z=-.66,w.action=[z=>k.rotation.z=z*.72]}let p=s("skywalk",-2.328,.671,"Walking to the Sky","Carnegie Mellon","Campus art",[-.65,2.68,0],QA,"skywalk");{let z=function(C,N,m){let S=He(D,C,0,0);S.scale.setScalar(m);let U=ae([14439762,3701905,3758460,3685193,14965576,2586485,16035657][N],N%2?6449009:9672091);for(let W of[-1,1]){let X=N%2?-W:W,B=[-.018,.458,W*.062],Z=[X*.114+.051,.26,W*.065],ne=[X*.215,.047,W*.06];ht(S,B,Z,.052,T),ht(S,Z,ne,.039,T),At(S,ne[0]+.032,.029,ne[2],.09,.033,.041,T,9);let oe=[-X*.109,.562,W*.114],Ee=[-X*.217+.046,.422,W*.125];ht(S,[.032,.727,W*.111],oe,.036,U),ht(S,oe,Ee,.027,k),At(S,...Ee,.033,.047,.033,k,8)}Se(S,0,.598,0,.117,.32,U,.126,10).rotation.z=-.141,(N===0||N===3)&&Se(S,-.023,.455,0,.171,.202,U,.104,10),Se(S,.049,.779,0,.046,.094,k),At(S,.066,.89,0,.096,.127,.091,k,10),At(S,.04,.943,0,.105,.097,.1,T,10),At(S,.156,.879,0,.024,.028,.032,k,8),(N===0||N===4)&&At(S,-.063,.882,0,.062,.121,.061,T,9)},b=He(p.root,0,.025,0,Ve-.038);Se(b,0,.054,0,.236,.12,Ut);let J=He(b,0,.094,0);J.rotation.z=75*Ve/180,ht(J,[0,0,0],[4.56,0,0],.036,ae(10201781,10462380),16);let D=Ct(J,0,.036,0),T=ae(3094602,5263704),k=ae(14257507,10065810);[.34,.402,.454,.39,.434,.441,.403].forEach((C,N)=>z(.665+N*.529,N,C)),p.action=[C=>D.position.x=C*.147],[[-.339,-.082,.406],[-.826,-.029,.368],[-.598,.131,.259]].forEach(([C,N,m],S)=>{let U=He(b,C,.023,N,1.28);U.scale.setScalar(m);for(let W of[-1,1])ht(U,[W*.069,.04,W*.055],[W*.064,.526,0],.045,T);Se(U,0,.586,0,.143,.384,ae([sA,QA,gA][S],Wt),.131);for(let W of[-1,1])ht(U,[W*.128,.716,0],[W*.184,.404,.072],.037,k);At(U,0,.882,.016,.116,.133,.12,k),At(U,0,.904,-.054,.124,.124,.105,T)})}let d=s("grove",0,0,"Campus walks","Pittsburgh","Architecture and research",[-2.68,1.27,-.52],$h,"pit");[[-2.73,-1.54,1.09],[-2.99,-.711,.84],[-3.35,-.161,.863],[-3.47,.507,1.261],[-3.29,1.218,.573],[-.49,-3.47,1.14],[.35,-3.11,1.418],[.94,-2.86,.994],[3.932,-.211,.839],[3.92,-.83,1.11],[3.38,-1.878,1.18]].forEach(([b,J,D],T)=>{let k=yr(d.root,b,J,D,0,T+1);d.action??=[],d.action.push(z=>k.rotation.z=z*.1*Math.cos(T))});let Q=.524,E=Math.cos(Q),M=Math.sin(Q),F=-4.71,P=4.01,V=5.88,q=b=>F+b*E,x=b=>P-b*M,y=new GA([[-13.56,5.54],[-12.61,6.89],[-11.08,7.49],[-9.48,6.72],[q(-3.25),x(-3.25)],[q(-1.62),x(-1.62)],[q(0),x(0)],[q(1.62),x(1.62)],[q(3.25),x(3.25)],[.163,3.04],[2.27,2.836],[4.86,1.141],[7.31,-.91],[9.53,-1.173],[12.04,-1.611],[13.45,-2.936]].map(([b,J])=>wA(b,.217,J))),Ae=s("route",0,0,"Three cities, one route","The places I\u2019ve lived","From architecture to product design",[5.33,.65,.55],QA,"about").root,se=(b,J=0,D=0)=>{let T=y.getPointAt(b),k=y.getTangentAt(b);return[T.x-J*k.z,T.y+D,T.z+J*k.x]},ce=.143,he=ce-.86/y.getLength(),de=b=>[he,...Array.from({length:b},(J,D)=>(D+1)/b).filter(J=>J>he)],Pe=de(200);for(let[b,J,D,T]of[[.456,.145,-.135,Ut],[.478,.082,-.048,at],[.313,.016,.009,ae(12182010,15001576)]]){let k=[],z=[];for(let N of Pe){let m=se(N,b),S=se(N,-b);k.push(new Le(m[0],-m[2])),z.unshift(new Le(S[0],-S[2]))}let C=new Kt(k.concat(z));ot(RA(Ae,C,J,0,.217+D-J/2,0,T,.004)),T===at&&mA(RA(Ae,C,.176,0,.028,0,at,.008))}for(let b of[-.181,.181]){let J=de(129).map(D=>se(D,b,.03));ot(zt(Ae,J,.017,Wt,220)),TA(Ae,J)}for(let b of[.627,.664,.703,.746,.788]){let J=se(b);Se(Ae,J[0],-.401,J[2],.095,.83,Ut,.138),Se(Ae,J[0],-.78,J[2],.193,.132)}let fe=s("bridge",F,P,"The yellow bridges","Pittsburgh","A crossing between disciplines",[0,2.19,0],gA,"pit");{let b=He(fe.root,0,0,0,Q),J=ae(16634712,16775658),D=ae(16037940,15196628);for(let z of[-1,1]){let C=z*1.682;$(b,C,-.345,0,.493,.993,1.46,at,.06),$(b,C,-.756,0,.658,.278,1.627,Ut,.056);for(let N of[-1,1]){let m=N*.498;$(b,C,1.13,m,.162,1.911,.126,J,.013);for(let S of[.221,.491,1.861,2.106]){let U=$(b,C,S,m,.226,.118,.178,J,.009);(S===.491||S===1.861)&&ot(U)}$(b,C,2.194,m,.174,.072,.137,D)}zt(b,Array.from({length:11},(N,m)=>[C,1.604+.294*Math.sin(m/10*Ve),-.479+m*.0958]),.067,J,20),$(b,C,1.976,0,.121,.134,.998,J,.012);for(let N=-3;N<=3;N++)ot($(b,C,1.87,N*.119,.042,.16,.038,J))}let T=z=>Math.abs(z)<=1.682?.98+1.121*(z/1.682)**2:2.1-1.27*(Math.abs(z)-1.682);for(let z of[-1,1]){let C=z*.508;$(b,0,.264,C,V,.131,.075,J),ot($(b,0,.397,C,V,.039,.044,J)),zt(b,Array.from({length:61},(N,m)=>{let S=(m/60-.5)*V;return[S,T(S),C]}),.053,J,120);for(let N=-16;N<=16;N++){let m=N*.175,S=$(b,m,(T(m)+.313)/2,C,.025,T(m)-.313,.025,D);ot(S),N%3===0&&z===1&&TA(b,[[m,.313,C],[m,T(m),C]])}}let k=Ct(b,0,0,0);for(let z=0;z<2;z++)Fi(k,-1.03+z*.249,.375,.22,.317,z?ys:PA,-.3);fe.action=[z=>k.position.x=z*1.64]}let Ye=s("cn",9.31,-4.37,"CN Tower","Toronto","My current home base",[0,5.42,0],ys,"to");{let J=4.489689696925884,D=7.18*447/553.33,T=Ye.root;Se(T,0,.036,0,.786,.093,at,.76,56),Se(T,0,.122,0,.636,.124,Ut,.633,56),Se(T,0,J*.5,0,.177,J,ae(16768974,Ut),.101,36);for(let C=0;C<3;C++){let N=He(T,0,0,0,C*2*Ve/3+.49),m=new Kt;m.moveTo(.114,.147),m.lineTo(.465,.147),m.quadraticCurveTo(.247,1.58,.123,J-.056),m.lineTo(.063,J-.056),m.closePath(),Vt(N,new nA(m,{depth:.077,bevelSize:.008,bevelThickness:.008,bevelSegments:2}),ae(La),0,0,-.0385),ot(ht(N,[.179,.201,.059],[.095,J-.08,.059],.0117,ae(8559015,10332082))),ot(ht(N,[.183,.218,-.061],[.094,J-.08,-.061],.012,Ut))}let k=Ct(T,0,J,0);Ui(k,[[.097,-.246],[.151,-.172],[.307,-.109],[.308,-.081],[.35,-.071],[.365,-.035],[.365,.036],[.355,.04],[.315,.048],[.294,.138],[.136,.187],[0,.194]],0,0,0,ae(16767690),64);let z=ae(8016231,7831690);for(let[C,N,m]of[[-.086,.314,.041],[.008,.369,.061],[.126,.294,.046]])ot(Se(k,0,C,0,N,m,z,N,64));ot(Se(k,0,-.039,0,.369,.026,ae(15165538,Ut),.372,64));for(let C=0;C<36;C++){let N=He(k,0,0,0,Ve*C/18);ot($(N,0,.008,.373,.012,.064,.009,Ut))}Se(T,0,(J+D)/2,0,.091,D-J,ae(16772321),.065,32),Ui(T,[[.062,-.109],[.136,-.061],[.139,.041],[.097,.068],[.082,.196],[.033,.198]],0,D,0,ae(La),32),Se(T,0,D,0,.141,.051,z,.141,32),Se(T,0,(7.18+D)/2,0,.048,7.18-D,Ut,.012,24);for(let C=0;C<5;C++)ot(Se(T,0,D+.234+C*.247,0,.051-.007*C,.095,ae(16674923,12698049)));Ye.action=[C=>{k.rotation.y=C*.499,k.position.y=J+.081*C}]}let je=s("maples",9.75,-3.68,"Maple grove","Toronto","Personal projects",[1.74,2.41,.36],La,"build");{let z=function(m,S,U,W){let X=He(je.root,m,.01,S,W*.375);X.scale.setScalar(U),Se(X,0,.267,0,.037,.54,k,.018,10);let B=mA(He(X,0,.713,0,-W*.375)),Z=new Kt;Z.moveTo(0,-.295),Z.bezierCurveTo(-.118,-.331,-.318,-.281,-.285,-.159),Z.bezierCurveTo(-.429,-.115,-.379,.101,-.251,.138),Z.bezierCurveTo(-.317,.268,-.145,.317,-.1,.297),Z.bezierCurveTo(.012,.454,.203,.341,.199,.206),Z.bezierCurveTo(.376,.211,.383,.044,.329,-.019),Z.bezierCurveTo(.445,-.19,.264,-.287,.174,-.241),Z.quadraticCurveTo(.139,-.334,0,-.295),Vt(B,new nA(Z,{depth:.038,bevelEnabled:!1,curveSegments:16}),at,0,0,-.019),B.rotation.x=-.55,B.rotation.z=.22*Math.sin(2.456*W);for(let ne=0;ne<6;ne++){let oe=ne*2.3999,Ee=ne===5?0:.17,qe=ot(He(X,0,0,0,oe)),Oe=ne===5?.897:.574+ne*.048;ht(qe,[0,.289+ne*.045,0],[Ee,Oe,0],.014,k);let K=D[(W+ne%2)%D.length];Vt(qe,new as(.18),K,Ee,Oe,0).scale.set(1,1.024,.897);for(let te=0;te<4;te++){let we=He(qe,Ee,Oe,0,te*Ve/2+.73);T(we,0,.016,.149,.135,te%3?K:D[(W+1)%6]).rotation.set(-.48,0,Math.sin(oe+te)*.84)}}},b=[[0,.97],[-.17,.657],[-.323,.767],[-.263,.326],[-.405,.431],[-.49,.579],[-.529,.421],[-.799,.46],[-.722,.206],[-.86,.175],[-.442,-.165],[-.521,-.314],[-.059,-.25],[-.038,-.568]],J=new Kt(b.concat(b.slice(1).reverse().map(([m,S])=>[-m,S])).map(([m,S])=>new Le(m,S))),D=[14827321,16680533,16100158,12792899,16758398,16217172].map((m,S)=>ae(m,[12370369,14211288,15131361,11252661,15197926,13818075][S])),T=(m,S,U,W,X,B)=>{let Z=Vt(m,new nA(J,{depth:.062,bevelEnabled:!1}),B,S,U,W);return Z.scale.setScalar(X),Z},k=ae(9657670,8750730);[[1.118,-.524,1.867,1],[2.34,-.146,2.019,0],[3.12,.63,1.238,2],[.636,.337,1.243,3],[-2.99,-.399,1.576,0],[-2.056,.316,1.084,2],[-1.428,1.252,1.262,1],[-3.313,.682,.91,4]].forEach(m=>z(...m));let C=He(je.root,1.417,0,.932,.319);for(let m=0;m<3;m++)$(C,0,.21,.088-m*.088,.884,.039,.075,k,.007),m!==2&&$(C,0,.323+m*.09,-.117,.884,.074,.045,k,.007);for(let m of[-1,1])$(C,m*.339,.099,.004,.048,.205,.181,Dt),$(C,m*.339,.31,-.137,.045,.287,.047,Dt);for(let m=0;m<21;m++){let S=1.757+1.44*Math.sin(m*1.73),U=.708+.475*Math.sin(m*3.777);ot(T(je.root,S,.018,U,.061+m%4*.012,D[m%6])).rotation.set(-Ve*.5,0,m)}let N=[];for(let m=0;m<5;m++){let S=Ct(je.root,0,1,0);T(S,0,0,0,.133,D[m%4]),N.push((U,W)=>{let X=(W*2+m*.37)%1;S.position.set((m%2?2.4:1.2)+Math.sin(X*5+m)*.42,1.81-1.755*X,.3+.725*X),S.rotation.set(-.73*X,.75*Math.sin(X*5+m),m+X*4),S.scale.setScalar(Math.max(1e-4,U*Math.sin(Ve*X)))})}je.life=(m,S)=>{for(let U of N)U(m,S)}}let Ke=s("city",9.75,-3.68,"Toronto","Ontario, Canada","Product design and daily life",[-1.96,2.98,-1.45],QA,"to");for(let[b,J,D,T]of[[-2.48,-1.24,1.69,.68],[-1.62,-2.07,2.34,.72],[.44,-2.36,1.33,.59],[1.25,-2.27,2.16,.659],[2.26,-1.49,1.74,.61]]){let k=Ct(Ke.root,b,0,J,.44);$(k,0,D/2,0,T,D,T,ae(QA,13819106),.014);for(let z=0;z<D;z+=.248)ot($(k,0,z,0,T+.035,.057,T+.036));for(let z of[.39,.71]){let C=T/2+.003;TA(k,[[-C,z*D,C],[C,z*D,C],[C,z*D,-C],[-C,z*D,-C],[-C,z*D,C]])}$(k,0,D,0,T+.035,.094,T+.035),$(k,0,D+.062,0,T*.65,.116,T*.6,Ut),Ke.action??=[],Ke.action.push(z=>k.scale.y=1+z*.061)}function Mt(b,J,D){let T=y.getLength(),k=[];return b.cars=[],b.railEnd=wA(...se(J+D/T)),b.drive=z=>{b.progress=z;let C=D*z;for(let{m:N,offset:m}of k){let S=J+(m+C)/T;N.position.set(...se(S,0,.045));let U=y.getTangentAt(S);N.rotation.y=Math.atan2(-U.z,U.x)}},(z,C,N=!1)=>{k.push({m:z,offset:C}),N||b.cars.push(z)}}{let b=ce,J=s("ding",0,0,"Ding ding","Hong Kong","Explore Pixel Hong Kong",se(b,0,1.17),Es,"pixel"),D=ae(Es,13954278),T=ae(4744308,10136241),k=Ct(J.root),z=1.485,C=.61,N=1.224;k.scale.setScalar(.816);for(let U of[-1,1])Se(k,z*.288*U,.109,0,.116,C*.917,Wt,.116).rotation.x=Ve/2;$(k,0,N*.5+.137,0,z,N,C,D,.075);let m=U=>{$(k,0,U,0,z+.012,.312,C+.013,T,.041);for(let W of[-1,1]){for(let X=1;X<6;X++)$(k,-z/2+z*X/6,U,W*.31,.039,.323,.037,at);$(k,W*z/2,U,0,.025,.323,.036,at);for(let X of[-1,1])$(k,W*(z/2-.033),U,X*.282,.071,.36,.064,D,.013)}};m(.591),m(1.115),$(k,0,.841,0,z+.014,.131,C+.014,at,.02),$(k,0,N+.155,0,z+.018,.091,C+.047,at,.044),$(k,0,N+.219,0,z*.49,.064,.36,rA,.017),ht(k,[.16,N+.239,0],[-.23,N+.432,0],.024,Wt),ht(k,[-.23,N+.432,0],[.061,N+.583,0],.022,Wt),ht(k,[.061,N+.583,-.164],[.061,N+.583,.164],.021,Wt);for(let U of[-1,1])Se(k,U*z*.5,.331,0,.06,.034,gA).rotation.z=Ve/2;Mt(J,b,1.89)(k,0),J.drive(0)}{let J=s("ttc",0,0,"TTC streetcar","Toronto","See selected work",se(.874,0,.779),sA,"work"),D=ae(15292500,11183781),T=ae(3490912,7567747),k=Mt(J,.874,-2.17);for(let z=-2;z<=2;z++){let C=Ct(J.root);k(C,z*.821);let N=He(C,0,0,0,z<0?Ve:0),m=Math.abs(z)===2;for(let S of[-.235,.235])Se(N,S,.064,0,.067,.304,Dt,.067,14).rotation.x=Ve/2;$(N,0,.114,0,.738,.091,.304,Dt,.026),$(N,0,.197,0,.771,.192,.335,at,.039),$(N,0,.148,0,.782,.079,.342,D,.024),$(N,0,.339,0,.772,.178,.342,T,.016),$(N,0,.441,0,.774,.078,.363,D,.024),$(N,0,.492,0,.663,.036,.29,Ut,.017);for(let S of[-1,1]){for(let U of[-.27,-.106,.083,.265])$(N,U,.327,.172*S,.013,.153,.013,9738913);if(z%2!==0){$(N,0,.267,.172*S,.272,.284,.013,T);for(let U of[-.129,0,.129])$(N,U,.267,.181*S,.013,.284,.014,Wt)}}if(m){$(N,.393,.202,0,.212,.21,.333,D,.054),$(N,.416,.335,0,.113,.204,.323,T,.029).rotation.z=.378,$(N,.386,.438,0,.108,.076,.338,D,.022);for(let S of[-1,1])$(N,.5,.215,S*.106,.015,.034,.065,gA,.005);$(N,.457,.386,0,.011,.035,.179,ae(16755795),.004).rotation.z=.379}if(z===0){for(let S of[-.067,.067])ot(ht(N,[-.17,.497,S],[.154,.616,S],.011,Dt)),ot(ht(N,[.154,.616,S],[-.059,.732,S],.012,Dt));TA(N,[[-.17,.497,0],[.154,.616,0],[-.059,.732,0]]),VA(N,[-.059,.73,-.147],[-.059,.73,.147],.013,Dt)}if(z<2){let S=Ct(J.root);k(S,(z+.5)*.821,!0);for(let U=-1;U<=1;U++)$(S,.029*U,.279,0,.039,.378,.327,U===0?Dt:Wt,.012)}}J.drive(0)}let vt=ae(2695213,3750208),ft=ae(1709346,2500137),It=ae(16037719,12565686),ye=ae(16761761,16316663);function Te(b,J,D,T,k,z=!1,C=!1){let N=[],m=[];for(let U=0;U<J.length;U++)for(let W=0;W<=D;W++)if(N.push(...k(J[U],W/D,U)),W&&U){let X=U*(D+1)+W,B=X-D-2,Z=B+1,ne=X-1;z?m.push(B,ne,Z,Z,ne,X):m.push(B,Z,ne,Z,X,ne)}let S=new qt;S.setAttribute("position",new Tt(N,3)),S.setIndex(m),C&&(S=S.toNonIndexed()),S.computeVertexNormals(),Vt(b,S,T,0,0,0)}function nt(b,J,D,T,k=.008){let z=new Kt(J.map(([C,N])=>new Le(C,N)));return Vt(b,new nA(z,{depth:k,bevelEnabled:!1}),D,0,0,T)}function re(b,J,D,T=!1){Te(b,J,T?14:32,D,([k,z,C,N=0],m)=>[Math.sin(2*Ve*m)*z,k,Math.cos(2*Ve*m)*C+N],!1,T)}function Me(b,J){At(b,0,-.08,-.117,.281,.262,.169,vt,24);for(let k of[-1,1])At(b,.214*k,-.167,-.094,.085,.161,.127,vt,20).rotation.z=k*.238,J!==1&&(At(b,.238*k,-.261,-.089,.105,.047,.116,vt,16).rotation.z=-k*.046);let D=J===2,T=J===1;for(let k of[-1,1]){let m=function([U,W,X,B],Z,ne){let oe=B+(k*Ve-B)*Z,Ee=Math.sin(Z*Ve),qe=T?0:Math.max(0,1-Math.abs(ne-13)/3);return[W*Math.sin(oe)-.033*Math.max(0,1-ne/7)*(1-Z),U+(z?.009:0)*Math.sin(Z*Ve)*Math.max(0,1-ne/8)+qe*(.023*Math.cos(Z*16)+.047*(1-Z)),-.037+X*Math.cos(oe)+qe*(.042*Ee+.012*Math.sin(Z*18))]},z=k===1,C=T?-.13:-.264,N=[[.354,.003,.003,C],[.347,.081,.095,C],[.322,.164,.169,C],[.275,.229,.222,C],[.223,.267,.265,C],[.193,.285,.284,z?.021:-.523],[.151,.302,.292,z?.445:-.799],[.104,.311,.292,z?.768:-.98],[.033,.314,.301,z?.927:-1.18],[-.051,.309,.29,z?1.05:-1.28],[-.146,.306,.284,z?1.13:-1.3],[-.22,T?.281:.318,.276,z?1.19:-1.31],[-.271,T?.226:.34,.259,z?1.243:-1.312],[-.302,T?.154:D?.405:.374,.25,z?1.41:-1.4],[-.328,T?.145:.257,.234,z?1.56:-1.53],[-.313,.175,.162,z?1.67:-1.69],[-.204,.188,.15,z?1.66:-1.66],[-.08,.209,.21,z?1.17:-1.41],[.125,.217,.207,z?.77:-.943],[.167,.211,.211,C],[.223,.031,.045,C]];Te(b,N,D?10:28,vt,m,k===1,D),Te(b,N.slice(4,16),1,vt,(U,W,X)=>{let B=m(U,0,X+4);return W&&(B[0]*=.697,B[1]-=.017,B[2]-=.088),B},k===-1);for(let U=0;U<(T?1:3);U++){let W=N.slice(1,14).map((X,B)=>{let Z=m(X,.055+U*.108+.035*Math.sin(B*.46+U),B+1);return[Z[0]*1.005,Z[1]+.001,Z[2]*1.007]});ot(zt(b,W,D?.0036:.0026,ae(U%2?4338759:5258568,4737356),18))}}}function Fe(b,J,D){let T=J===1,k=J===2,z=D==="clara",C=D==="guest",N=z?ye:ae(C?14786168:16764077,15527147),m=C?ft:ae(5715013,5525847);if(re(b,T?[[-.221,.003,.003,.028],[-.217,.095,.108,.024],[-.191,.168,.17,.021],[-.154,.216,.209,.014],[-.086,.251,.232,.008],[0,.267,.245],[.081,.26,.233],[.188,.221,.192],[.26,.164,.122],[.29,.02,.02]]:[[-.252,.005,.005,.037],[-.234,.089,.096,.033],[-.201,.142,.159,.022],[-.142,.2,.194,.017],[-.074,.237,.226,.009],[0,.25,.242],[.092,.242,.224,.004],[.16,.229,.206,.005],[.224,.184,.148],[.272,.12,.1],[.28,.01,.01]],N,k),z)Me(b,J);else if(At(b,0,.077,-.093,.286,.291,.24,m,18),C){for(let B=-2;B<=2;B++)At(b,B*.092,.219-.03*Math.abs(B),.119,.109,.104+.018*Math.sin(B*8),.12,m);for(let B of[-1,1])At(b,B*.228,.111,.057,.049,.117,.083,m)}else{for(let B of[-1,1])At(b,B*.222,-.115,-.057,.144,.484,.153,m,20).rotation.z=B*.147,At(b,B*.148,.208,.124,.146,.077,.127,m,18).rotation.z=-B*.54;At(b,0,-.196,-.204,.31,.43,.122,m)}for(let B of[-1,1]){At(b,.245*B,-.064,.008,.045,.073,.041,N,12),z&&B<0&&(At(b,.255*B,-.114,.032,.018,.02,.021,It,10),T||At(b,.258*B,-.145,.033,.018,.023,.018,iA,10));let Z=He(b,B*.107,.001,.215,B*.436);if(T?zt(Z,[[-.029,-.008,.007],[-.019,.01,.009],[.001,.015,.009],[.021,.009,.009],[.029,-.008,.007]],.0075,ft,9):(At(Z,0,.001,.005,k?.013:.018,k?.029:.024,.012,ft,14),k||(At(Z,-.004,.011,.016,.005,.005,.003,at,8),zt(Z,[[-.022*B,.006,.006],[.004*B,.022,.009],[.026*B,.016,.006],[.034*B,.021,.006]],.004,ft,7))),zt(Z,[[-.037*B,.104,-.013],[0,.115,-.016],[.033*B,.105,-.022]],.0065,z?vt:m,7),At(b,.154*B,-.085,T?.194:.175,T?.052:.038,.017,.009,ae(16746362,15523803),12).rotation.y=.68*B,z){let ne=He(b,.111*B,-.004,.252,.16*B),oe=T?.098:.092;ot(Vt(ne,new Mi(oe,k?.013:T?.0085:.0064,7,42),k?ae(7616819,4473924):ft,0,0,0)),TA(ne,Array.from({length:33},(Ee,qe)=>[oe*Math.cos(Ve*qe/16),oe*Math.sin(Ve*qe/16),0])),At(ne,.097*B,.007,0,.009,.007,.009,It,8),zt(b,[[.207*B,.002,.237],[.24*B,.009,.157],[.273*B,.017,.061],[.27*B,-.012,-.006]],.006,It,9)}}z&&zt(b,[[-.02,.009,.27],[0,.018,.272],[.02,.009,.27]],.006,It,7),At(b,0,-.055,.232,.018,.015,.017,N,10);let U=ae(7086641,6572359),W=T?-.104:-.122,X=T?.234:.219;zt(b,[[-.048,W,X-.005],[-.021,W-.013,X-.002],[.005,W-.015,X-.002],[.031,W-.009,X],[.049,W+.004,X-.005]],T?.007:.006,U,12)}function lt(b,J){zt(b,Array.from({length:25},(D,T)=>[.341*Math.cos(Ve*T/24),.006+.391*Math.sin(Ve*T/24),-.03]),.024,Dt,26);for(let D of[-1,1])At(b,.314*D,-.011,-.005,.077,.128,.122,ft,14),Se(b,.369*D,-.005,-.005,.103,.051,J,.092,24).rotation.z=-D*Ve/2,Se(b,.399*D,-.004,-.005,.061,.012,It,.061,20).rotation.z=-D*Ve/2}function L(b,J,D,T,k=!1,z=0,C="clara",N=!1,m=!1){let S=He(b,J,0,D,z),U=C==="clara",W=[];if(!k&&!m){Se(S,0,.37,0,.265,.092,le,.265,24);for(let oe of[-1,1])for(let Ee of[-1,1])ht(S,[oe*.17,0,Ee*.17],[oe*.119,.344,Ee*.119],.021,Ce)}for(let oe of[-1,1]){let Ee=oe*.105,qe=k?0:.289;ht(S,[Ee,.479,0],[Ee,.402,qe],.087,Dt),At(S,Ee,.402,qe,.08,.081,.081,Dt,11),ht(S,[Ee,.402,qe],[Ee,.11,qe],.065,Dt),At(S,Ee,.069,qe+.052,.083,.07,.149,vt,10)}let B=Ct(S,0,k?.051:0,0),Z=[-1,1].map(oe=>Ct(B,oe*.192,.813,0)),ne=Ct(B,0,1.162,.021,0);for(let oe of U?[0,1,2]:[0]){let Ee=[],qe=(ue,...We)=>{let xe=Ct(ue,...We);return xe.visible=oe===0,Ee.push(xe),xe},Oe=qe(B),K=oe===1,De=oe===2,te=U?De?ae(2440035,3488074):ae(16774887,16316405):ae(T,12237756),we=ae(2895938,3619394);if(re(Oe,[[.42,.198,.144],[.489,.195,.151],[.636,.192,.148],[.774,.233,.162],[.832,.219,.142],[.877,.138,.104],[.898,.075,.074],[.898,0,0]],te,De),Se(Oe,0,.929,0,.077,.175,U?ye:ze),U&&oe===0){for(let ue of[-1,1]){let We=nt(Oe,[[.004*ue,.867],[ue*.063,.807],[ue*.121,.877],[ue*.082,.939]],at,.102);We.rotation.x=-.619,We.position.z=.575,We.position.y=.112}nt(Oe,[[-.037,.864],[.037,.864],[.02,.808],[.049,.548],[0,.492],[-.049,.548],[-.02,.808]],ft,.161);for(let ue=-3;ue<=3;ue++)ue&&zt(Oe,[[.053*ue,.48,.158-ue*ue*.006],[.054*ue,.63,.149-ue*ue*.005],[.055*ue,.78,.165-ue*ue*.0055]],.0018,ae(14014956,14540253),7)}if(K){Se(Oe,0,.871,0,.167,.051,we,.114),$(Oe,0,.656,.161,.033,.412,.022,we);for(let ue=0;ue<4;ue++)At(Oe,0,.524+ue*.095,.18,.015,.015,.009,It,9)}if(De){zt(Oe,[[-.099,.891,.053],[-.062,.828,.137],[0,.782,.169],[.066,.827,.138],[.099,.892,.058]],.005,It,14),At(Oe,0,.767,.173,.014,.022,.009,It,10);for(let ue=0;ue<4;ue++)for(let We=-1;We<=1;We++){let xe=We*.83+(ue%2?.31:-.127),Je=He(Oe,Math.sin(xe)*.206,.502+ue*.073,Math.cos(xe)*.161,xe);for(let it=0;it<5;it++)At(Je,.017*Math.sin(it*1.257),.017*Math.cos(it*1.257),0,.01,.013,.009,iA,7).rotation.z=-it*1.257;At(Je,0,0,.005,.011,.01,.01,It,7)}}if(k){$(Oe,0,.68,-.208,.39,.45,.191,ae(T,rA),.062);for(let ue of[-1,1])ht(Oe,[ue*.14,.582,.131],[ue*.161,.874,.017],.019,Ce)}let ge=qe(ne,0,K?.039:De?.034:0,0),me=K?1.216:De?.861:U?1:.953;ge.scale.setScalar(me),Fe(ge,oe,C),N&&lt(ge,ae(T,Wt));for(let[ue,We]of[-1,1].entries()){if(m){let ct=He(Oe,We*.193,.815,0),gt=oe===0&&We===1,st=oe===0?[We*(gt?.17:.095),-.284,.135]:[We*.083,-.256,.113],tt=gt?[.012,.226,.305]:oe===0?[We*.054,-.621,.144]:[We*(oe===1?-.071:-.008),-.043,.294],I=K?.09:.072;At(ct,0,0,0,I,I,I,te),ht(ct,[0,0,0],st,I,te,16),At(ct,...st,I,I,I,te),ht(ct,st,tt,I*.8,te,16),At(ct,...tt,.057,gt?.079:.054,.056,ye,16),gt&&(ht(ct,[.009,.251,.319],[-.028,.342,.246],.021,ye,12),At(ct,-.028,.342,.246,.021,.021,.021,ye,12),ht(ct,[.034,.159,.284],[.022,.195,.297],.066,at));continue}let xe=qe(Z[ue]),Je=[We*.078,-.098,.252],it=[-We*.069,k?.071:N?-.034:-.016,k?.456:N?.51:.519],_e=K?.091:De?.064:.075;At(xe,0,0,0,_e,_e,_e,te,10),ht(xe,[0,0,0],Je,_e,te,12),At(xe,...Je,_e,_e,_e,te,10),ht(xe,Je,it,_e*.82,te,12),K&&ht(xe,[it[0]+.018*We,it[1]-.014,it[2]-.044],it,_e*.86,we,12),At(xe,...it,.06,.053,.064,U?ye:ze,10)}if(m&&K)Se(Oe,0,.778,.324,.109,.175,ae(4497041,rA),.121,32),Se(Oe,0,.867,.324,.109,.005,vt,.109,32),Vt(Oe,new Mi(.057,.014,8,20),ae(4497041,rA),-.126,.78,.319),At(Oe,0,.788,.445,.03,.031,.007,at,12);else if(m&&De){let ue=He(Oe,0,.771,.317,.1);$(ue,0,0,0,.358,.192,.129,Dt,.019),$(ue,0,.059,0,.361,.047,.135,rA,.013),$(ue,.029,.104,0,.142,.043,.108,ft,.008);for(let[We,xe,Je]of[[.069,.081,ft],[.103,.071,Wt],[.121,.062,ft],[.13,.046,4618122]])Se(ue,.023,.003,We,xe,.03,Je,xe,24).rotation.x=Ve/2;At(ue,-.091,.057,.071,.015,.015,.01,sA)}W.push(Ee)}return U&&e.push(W),(oe,Ee)=>{ne.rotation.x=m?-.027:N?-.022+.058*oe*Math.sin(Ee*3+J*6):k?-.025:.056+oe*(.074+.035*Math.sin(Ee*4)),ne.rotation.y=m?-.169:N?(J?-.16*Math.sign(J):.29)+oe*(J?.15:.54)*Math.sin(Ee*1.49+J*5):k?-.195:-z*.4+.093*oe,ne.rotation.z=m?.046:N?.047*Math.sin(J*3.3+1.08):.027,Z[0].rotation.x=oe*(k?-.25:N?-.25-.2*Math.cos(Ee*3+J*6):-.145+.095*Math.sin(Ee*4.8)),Z[1].rotation.x=-oe*(k?.25:.039)}}function be(b,J,D,T,k,z,C,N,m,S){let U=s(b,J,D,C,N,N,[0,m,0],S,b);U.footprint=[T,k];let W=-.3,X=b==="photography"?.066:0;mA(RA(U.root,ei(T,k,z),.458+X,0,W-.458,0,at,0));for(let B=0;B<4;B++){let Z=1-B*.038;ot(RA(U.root,ei(T*Z,k*Z,z),.11,0,W-.126-B*.145,0,eu(wc[b],B,3),.015))}return U.table=He(U.root,0,W,0),U}let le=ae(13998704,13947342),ie=ae(16768941,15526632),Qe=ae(6503220,5592666),ze=ae(16759443,15657701),Ce=ae(16757573,12369087);function Re(b,J,D,T,k=1){let z=He(b,J,D,T);z.scale.setScalar(k),Se(z,0,.111,0,.117,.222,ae(15239526,rA),.155),Se(z,0,.218,0,.169,.052,ae(16426872),.169),Se(z,0,.244,0,.132,.014,Qe);for(let C=0;C<9;C++){let N=He(z,0,.211,0,C*2.399),m=ae([5342839,8825449,4102531][C%3],C%3?11845313:10331044),S=C%4*.055;ht(N,[0,0,0],[S,.24,0],.012,m),At(N,S,.21+S*.5,0,.068,.207,.029,m).rotation.z=-S*5}}function ut(b,J,D,T,k=1){let z=He(b,J,D,T);z.scale.setScalar(k),Se(z,0,.022,0,.121,.044,Ce),ht(z,[0,0,0],[-.077,.429,0],.019,Dt),ht(z,[-.077,.429,0],[.238,.623,0],.019,Dt),At(z,-.077,.429,0,.041,.041,.041,Ce);let C=He(z,.268,.554,0);C.rotation.z=.435,Se(C,0,0,0,.153,.163,ae(4355960,Wt),.068,28),At(C,0,-.08,0,.093,.051,.093,gA)}function mt(b,J,D,T){let k=He(b,0,0,.012,J);mA($(k,0,.026,0,2.165,.049,1.757,at,.008));for(let U=0;U<10;U++)ot($(k,0,.026,(U-4.5)*.176,2.165,.049,.171,U%2?ie:ae(16771010,Ut),.005));let z=He(k,0,.052,0),C=T?1:-1,N=ae(D,16185076);$(z,0,.856,-.842,2.191,1.732,.083,N,.016),$(z,C*1.053,.767,-.175,.093,1.548,1.357,N,.015),$(z,C*1.053,1.537,-.175,.106,.056,1.392,ie),$(z,0,1.726,-.842,2.21,.051,.102,ie);let m=He(z,C*.387,.544,-.789),S=(U,W,X)=>{let B=new Kt;return B.moveTo(-U,0),B.lineTo(U,0),B.lineTo(U,.551),B.absarc(0,.551,U,0,Ve,!1),B.closePath(),Vt(m,new nA(B,{depth:.022,bevelEnabled:!1,curveSegments:18}),X,0,0,W)};S(.507,0,at),S(.453,.023,ae(10342364,13555932)),$(m,0,.51,.055,.034,1.023,.035),$(m,0,.54,.056,.953,.042,.038),$(m,0,0,.062,1.08,.071,.183,at,.01);for(let U of[-1,1])ht(m,[0,.551,.056],[U*.325,.875,.056],.015,at);return z}function R(b,J,D,T){let k=He(b,J,0,D);for(let z of[-1,1])for(let C of[-1,1])$(k,z*(T/2-.058),.331,C*.243,.066,.659,.065,le,.008);$(k,0,.661,0,T,.08,.63,le,.021),$(k,0,.558,.193,T-.073,.127,.18,ie,.01);for(let z of[-1,1])At(k,z*T*.244,.551,.292,.031,.019,.019,Ce);return He(k,0,.707,0)}let v=be("jewelry",11.66,4.92,1.625,1.409,1.75,"Jewelry studio","Making by hand",1.69,ys);{let b=mt(v.table,-.39,16764624,!1);$(b,.623,.575,-.639,.673,1.15,.305,ie,.011);for(let N of[.25,.51,.78,1.05])$(b,.623,N,-.483,.622,.205,.042,le,.009),$(b,.623,N,-.449,.126,.025,.05,Ce,.01);Re(b,.632,1.144,-.594,.819),Re(b,-.829,0,.678,.836);let J=L(b,.002,-.213,15102808),D=R(b,.051,.375,1.66);ut(D,-.671,0,-.154,.861),$(D,-.032,.011,-.01,.777,.015,.482,ae(9354684,Ut),.009);let T=Ct(D,-.059,.039,-.033);for(let N=0;N<=22;N++){let m=N*Ve/22;At(T,.246*Math.cos(m),.008,.236*Math.sin(m)-.089,.021,.021,.021,N%3?at:Ce)}At(T,0,.014,.187,.039,.019,.051,ae(16745569,rA));let k=He(D,.543,.009,.038,-.153);Se(k,0,.043,0,.132,.066,ae(4356482,Wt),.137),Se(k,0,.188,0,.083,.247,ae(4356482,Wt),.161),At(k,0,.29,0,.162,.076,.138,ae(4356482,Wt)),Se(k,0,.365,0,.081,.107,ae(4356482,Wt)),zt(k,[[-.08,.369,-.003],[-.126,.302,.102],[0,.169,.12],[.126,.302,.102],[.08,.369,-.003]],.008,Ce),At(k,0,.142,.127,.024,.033,.015,Ce);for(let N=0;N<3;N++)Se(D,-.624+N*.103,.048,.171,.047,.092,ae([sA,Es,gA][N],rA));let z=Ic(k,0,.184,.184,.203),C=Ic(T,0,.096,.235,.181);v.action=[J,N=>T.rotation.x=.48*N],v.life=(N,m)=>{z(N,m*2%1/.46),C(N,(m*2+.57)%1/.42)}}let ee=be("reading",-6.54,-5.1,1.596,1.435,3.175,"Reading & writing","Books and papers",1.64,Qs);{let b=mt(ee.table,.427,15063021,!0),J=He(b,-.562,.01,-.625);for(let C of[-1,1])$(J,C*.409,.808,0,.062,1.61,.305,le);for(let C=0;C<5;C++){$(J,0,.032+.385*C,0,.873,.048,.318,ie);for(let N=0;N<6&&C<4;N++){let m=.194+.1*Math.abs(Math.sin(N*4.35+C*2.659)),S=-.311+.118*N,U=.061+.385*C+m/2,W=[9023420,6577035,14647146,16303477,3043192,9548451][(N+C*5)%6];$(J,S,U,.036,.109,m,.183,ae(W,[11251378,13882841,9869980][(N+C)%3]),.007);for(let X of[1,-1])ot($(J,S,U+X*m*.332,.129,.103,.012,.008,ie))}}let D=L(b,.124,-.11,6715308),T=R(b,.018,.448,1.667);ut(T,-.701,.005,-.141,.817);for(let C=0;C<3;C++){let N=He(T,-.414,.044+C*.075,.037,C*.16);$(N,0,0,0,.302,.074,.308,ae([sA,Es,gA][C],rA),.008),$(N,.009,0,.009,.293,.049,.297,iA)}$(T,.133,.014,.03,.531,.027,.318,Ut,.009);let k=Ct(T,.133,.018,.178);$(k,0,.181,0,.531,.358,.032,ae(9739452,rA),.018),At(k,0,.184,.018,.044,.044,.011,at),$(T,.617,.008,.06,.285,.012,.358,iA).rotation.y=.163;for(let C=0;C<6;C++)$(T,.617,.017,C*.044-.063,.179,.005,.007,Wt);ht(T,[.436,.022,-.096],[.532,.022,.182],.012,sA),Se(T,.595,.084,-.177,.091,.168,ae(PA)),Se(T,.595,.169,-.177,.078,.003,Qe),Re(b,.824,0,.721,.86);let z=[0,1].map(C=>{let N=Qr(T),m=Array.from({length:13},(S,U)=>{let W=U/12;return[.058*Math.sin($n*W),.374*W,.015*Math.cos($n*W)]});return zt(N,m,.025,iA,22),(S,U)=>{let W=(U*3+C*.5)%1;N.visible=S>.01,N.scale.setScalar(.001+S*Math.sin(Ve*W)**.71),N.position.set(.573+C*.071+.065*W,.174+.516*W,-.177),N.rotation.y=C*Ve+.67*W}});ee.action=[D,C=>k.rotation.x=.124+.239*C],ee.life=(C,N)=>{for(let m of z)m(C,N)}}let pe=be("photography",3.23,-11.91,3.61,2.36,2.19,"Travel & photography","Five places, one camera",1.78,PA);{let B=function(te,we,ge,me,ue,We,xe,Je,it){let _e=s(te,0,0,xe,Je,Je,[we,ge+We,me],it,"photography"),ct=Ct(_e.root,we,ge,me,ue);return _e.stage=[we,ge,me,We],_e.action=[gt=>ct.position.y=ge+.083*gt],{it:_e,g:ct}},Z=function(te,we){let ge=we?3.127:2.398,me=we?1.226:1.451,ue=mA(He(te)),We=(Je,it,_e,ct,gt,st,tt)=>{let I=wA(it,_e,it),H=wA(ct,gt,ct),j=H.clone().sub(I);Se(Je,...I.lerp(H,.5).toArray(),st,j.length(),at,tt,4).quaternion.setFromUnitVectors(wA(0,1,0),j.normalize())};for(let Je=0;Je<4;Je++){let it=He(ue,0,0,0,Je*Ve/2);we?(We(it,.584,.048,.335,.639,.162,.124),We(it,.329,.626,.183,me,.123,.087),zt(it,[[-.46,.216,.54],[-.316,.442,.457],[0,.541,.401],[.316,.442,.457],[.46,.216,.54]],.039,at,24)):(We(it,.551,.028,.284,.574,.123,.078),We(it,.284,.568,.121,me,.078,.053))}we&&$(ue,0,.654,0,.95,.118,.95);let xe=we?.58:.57;$(ue,0,me,0,xe,we?.121:.197,xe),Se(ue,0,(me+ge)/2,0,we?.266:.202,ge-me,at,.077,4).rotation.y=Ve/4,Se(ue,0,ge,0,.142,.146,at,.119,16),Se(ue,0,(ge+(we?3.541:3.285))/2,0,.05,(we?3.541:3.285)-ge,at,.013)},ne=function(te,we,ge,me,ue,We,xe,Je=!0){for(let it=0;it<4;it++){let _e=He(te,0,0,0,it*Ve/2);ht(_e,[-ge,we,ge],[-ue,me,ue],We,xe,7),ht(_e,[-ue,me,ue],[ue,me,ue],We*.78,xe,7),Je&&(ht(_e,[-ge,we,ge],[ue,me,ue],We*.565,xe,5),ht(_e,[ge,we,ge],[-ue,me,ue],We*.565,xe,5))}},oe=function(te,we,ge,me,ue,We,xe=ue){$(te,0,we,0,ge*1.87,me,ge*1.87,We);for(let Je of[-1,1])$(te,0,we+Je*me*.509,0,ge*2.01,.033,ge*2.01,xe,.005);for(let Je=0;Je<4;Je++){let it=He(te,0,0,0,Je*Ve/2);for(let _e=-3;_e<=3;_e++)$(it,_e*ge*.305,we,ge*.941,.015,me,.013,ue)}},b=pe.table,J=ae(2374994,6846339),D=ae(4286585,9608357),T=ae(10147521,15265518),k=ae(16772553,16777215),z=ae(16761397,15657437),C=ae(12940363,12497839),N=ae(10048324,10654864),m=ae(15942960,11119017),S=ae(8754586,13421772),U=ae(7850982,14213604),W=2*Ve,X=(te,we,ge,me,ue,We,xe,Je,it=1)=>RA(te,ei(me,ue,it),xe,we,We,ge,Je,.009);ot(X(b,0,0,3.481,2.234,.005,.055,U,2.19)),X(b,-.24,-.05,3.146,1.977,.069,.066,T,2.38),X(b,-.14,-.59,2.798,1.316,.14,.076,k,2.29),X(b,-2.028,.719,1.35,1.122,.126,.067,k,.49),X(b,2.069,.717,1.143,1.128,.105,.055,T,.96),X(b,-.07,1.162,1.321,1.006,.081,.079,k,.11);for(let te of[-1,1]){let we=He(b,te*.956,.159,.907,-te*1.06);for(let ge=0;ge<6;ge++)$(we,Math.sin(ge*1.6)*.027,.002,(ge-2.5)*.18,.29,.035,.149,iA,.016).rotation.y=.13*Math.sin(ge)}{let{g:te}=B("paris",-1.387,.228,-1.123,.199,3.5,"Eiffel Tower","Paris",15639673);te.scale.setScalar(.98),ot(te),Z(te,!0);let we=[[.061,.591,.112],[.344,.452,.091],[.635,.344,.082],[.907,.254,.064],[1.21,.179,.052]];for(let me=0;me<4;me++){let ue=He(te,0,0,0,me*Ve/2);$(ue,.591,.041,.591,.299,.082,.299,k,.017);for(let xe=1;xe<we.length;xe++){let[Je,it,_e]=we[xe-1],[ct,gt,st]=we[xe];for(let tt of[-1,1]){for(let I of[-1,1])ht(ue,[it+tt*_e,Je,it+I*_e],[gt+tt*st,ct,gt+I*st],.021,N,7);ht(ue,[it+tt*_e,Je,it+_e],[gt-tt*st,ct,gt+st],.014,C,6),ht(ue,[it+_e,Je,it+tt*_e],[gt+st,ct,gt-tt*st],.014,C,6)}$(ue,gt,ct,gt,2*st+.027,.037,2*st+.027,C)}let We=xe=>[.482*xe,.548-.372*(1-Math.sqrt(1-xe*xe)),.397+.153*xe*xe];zt(ue,Array.from({length:25},(xe,Je)=>We(Math.sin((Je/24-.5)*Ve))),.032,N);for(let xe=-4;xe<=4;xe++)ht(ue,We(xe*.208),[xe*.091,.607,.411],.013,C);for(let xe of[-1,1])ht(ue,[xe*.294,.717,.342],[0,1.166,.217],.015,C)}oe(te,.656,.467,.102,N,J,C),oe(te,1.237,.287,.098,N,C,N);let ge=.192;for(let me=1;me<=11;me++){let ue=.049+.143*Math.pow(1-me/11,2.05);ne(te,1.288+(me-1)*.166,ge,1.288+me*.166,ue,.017,N),ge=ue}oe(te,3.141,.115,.081,N,J,C),Se(te,0,3.228,0,.081,.109,N,.054,10),Se(te,0,3.405,0,.022,.281,N,.011,9),At(te,0,3.548,0,.024,.024,.024,Ce,8)}{let{g:te}=B("tokyo",1.398,.227,-1.057,-.31,3.535,"Tokyo Tower","Tokyo",16744550);te.scale.y=1.068,ot(te),Z(te,!1);let we=ae(16776692,at),ge=[[.06,.567],[.307,.41],[.547,.299],[.792,.227],[1.046,.177],[1.268,.147],[1.47,.122],[1.68,.108],[1.87,.091],[2.061,.08],[2.25,.065],[2.428,.056]];for(let me=1;me<ge.length;me++){let[ue,We]=ge[me-1],[xe,Je]=ge[me],it=[3,4,8,9].includes(me)?we:m;if(ne(te,ue,We,xe,Je,me<4?.038:me<7?.028:.022,it,me>=3),me<4)for(let _e=0;_e<4;_e++){let ct=He(te,0,0,0,_e*Ve/2);me===1&&$(ct,We,.044,We,.244,.088,.244,Ut,.012);for(let gt of[1,-1])ht(ct,[gt*(We-.123),ue,We],[gt*(Je-.069),xe,Je],.021,it),ht(ct,[gt*We,ue,We],[gt*(Je-.069),xe,Je],.016,it);me===2&&zt(ct,[[-.382,.267,.407],[-.27,.421,.355],[0,.491,.307],[.27,.421,.355],[.382,.267,.407]],.025,m,14)}}$(te,0,.148,0,.718,.291,.714,we,.015),$(te,0,.22,0,.731,.071,.722,J),$(te,0,.855,0,.111,1.11,.118,m),oe(te,1.464,.287,.184,m,J,we),$(te,0,1.459,0,.555,.028,.555,m),Se(te,0,2.439,0,.131,.162,we,.131,14),Se(te,0,2.423,0,.137,.082,J,.137,14);for(let me=0;me<8;me++)Se(te,0,2.568+.095*me,0,.064-.0063*me,.096,me%2?we:m,.058-.0063*me,12);At(te,0,3.284,0,.022,.027,.022,m,8)}{let{g:te,it:we}=B("nyc",.015,.225,-1.322,-.18,2.49,"Statue of Liberty","New York",8898487);te.scale.setScalar(.876);let ge=ae(4431760,12174019),me=ae(8572593,15002087),ue=ae(2716774,10397866),We=ae(14924679,14802651),xe=(st,tt,I,H,j)=>Se(te,0,st,0,I*.7071,tt,j,H*.7071,4).rotation.y=Ve/4,Je=new Kt(Array.from({length:22},(st,tt)=>{let I=tt%2?.507:.681;return new Le(I*Math.sin(tt*Ve/11),I*Math.cos(tt*Ve/11))}));RA(te,Je,.112,0,0,0,We,.009),xe(.17,.1,.794,.73,k),xe(.295,.18,.671,.61,We),xe(.41,.051,.68,.68,k),xe(.614,.379,.62,.51,We),xe(.798,.057,.627,.627,k),xe(.904,.164,.522,.522,We),xe(1.001,.057,.651,.651,k),xe(1.072,.091,.494,.481,S);for(let st=0;st<4;st++){let tt=He(te,0,0,0,st*Ve/2);for(let I=-1;I<=1;I++)$(tt,.145*I,.902,.261,.071,.117,.008,D);$(tt,0,.585,.292,.163,.248,.019,C).rotation.x=-.144}Te(te,[[1.109,.23,.19,0],[1.21,.221,.177,-.016],[1.493,.182,.142,.011],[1.637,.145,.119,.007],[1.799,.172,.116,0],[1.914,.224,.109,0],[1.979,.107,.068,0],[1.99,0,0,0]],50,ge,([st,tt,I,H],j)=>{let _=W*j,G=1+.082*Math.sin(_*10+1.25*st);return[H+Math.sin(_)*tt*G,st,Math.cos(_)*I*G]},!1,!0);for(let st=0;st<4;st++)zt(te,[[.173,1.944-.024*st,.064],[-.002,1.838-.044*st,.127],[-.154,1.79-.083*st,.077]],.017,st%2?ue:me,9);for(let st=-1;st<=1;st++)zt(te,[[.163,1.693+.088*st,.046],[-.039+.066*st,1.38,.153],[-.093+.091*st,1.12,.166]],.017,me,9);Se(te,0,2.008,0,.065,.165,ge),At(te,0,2.117,-.037,.145,.166,.133,ue),At(te,0,2.103,.043,.117,.14,.109,me),At(te,0,2.093,.147,.018,.028,.021,ge,9);for(let st of[-1,1])ht(te,[st*.035,2.124,.138],[st*.073,2.13,.125],.009,ue,7);Se(te,0,2.202,0,.164,.067,ge,.137,22),Se(te,0,2.224,0,.164,.024,me,.158,22);for(let st=-3;st<=3;st++){let tt=st*.443,I=He(te,0,2.129,0);I.rotation.z=tt,Se(I,0,.225,-.004,.034,.219,me,0,6)}ht(te,[.164,1.901,0],[.247,1.57,.038],.091,ge,10);let _e=He(te,.23,1.754,.138,.33);_e.rotation.z=-.378,$(_e,0,.029,0,.199,.36,.082,ue,.009),$(_e,0,.044,.044,.164,.291,.009,ge),ht(te,[.248,1.59,.048],[.18,1.626,.205],.066,me),At(te,-.162,1.883,.015,.099,.106,.106,ge,11),ht(te,[-.168,1.89,.012],[-.327,2.071,.001],.096,ge),ht(te,[-.313,2.043,.001],[-.335,2.073,.001],.108,me),zt(te,[[-.356,2.044,.075],[-.252,1.913,.121],[-.128,1.861,.092]],.017,me,10),ht(te,[-.319,2.024,0],[-.407,2.36,.018],.057,me),At(te,-.411,2.344,.021,.069,.079,.066,me);let ct=He(te,-.42,2.346,.015);Se(ct,0,.082,0,.032,.319,ge,.061,12),Se(ct,0,.174,0,.128,.042,ue,.128,16),Se(ct,0,.224,0,.069,.085,me,.093,14);let gt=Ct(ct,0,.265,0);At(gt,0,.053,0,.079,.101,.059,z,11),Se(gt,.015,.144,0,.07,.171,Ce,.002,8).rotation.z=-.342,we.action.push((st,tt)=>gt.scale.y=1+st*(.16+.124*Math.sin(6*tt)))}{let{g:te}=B("rome",-2.026,.204,.763,.324,1.075,"Colosseum","Rome",16556407),we=ae(16768425,16316143),ge=ae(14721136,14867158);te.scale.set(1.255,1.064,1.255*156/188),Se(te,0,.031,0,1.034,.065,ge,1.034,52),Se(te,0,.074,0,.937,.036,C,.932,52),Se(te,0,.139,0,.74,.123,N,.74,44),Se(te,0,.206,0,.377,.024,ge,.377,40);let me=ot(He(te));mA(Se(te,0,.254,0,.72,.132,at,.636,48));for(let tt=0;tt<7;tt++){let I=(tt-3)*.087;$(me,I,.238,0,.034,.049,.58*Math.sqrt(1-I*I/.106),we)}for(let tt=0;tt<7;tt++){let I=.354+tt*.055,H=I+.055,j=.295+.043*tt;Ui(me,[[I,.116],[H,.116],[H,j],[I,j],[I,.116]],0,0,0,tt%2?we:ge,48)}for(let tt=0;tt<12;tt++){let I=He(me,0,0,0,W*tt/12);$(I,0,.435,.553,.031,.021,.478,k).rotation.x=-.664}let ue=mA(He(te)),We=18,xe=W/We,Je=(tt,I,H,j)=>{let _=[[.79,H],[.936,H],[.936,j],[.79,j],[.79,H]],G=new fs(_.map(Ie=>new Le(...Ie)),(I-tt)*5,(tt-.5)*xe,(I-tt)*xe);if(Vt(ue,G,at,0,0,0),I-tt!==We)for(let Ie of[tt,I]){let Ne=He(ue,0,0,0,(Ie-.5)*xe);$(Ne,0,(j+H)/2,.862,.01,j-H,.146)}};Je(0,We,.063,.538),Je(4,15,.538,.92);let it=(tt,I)=>[.942*Math.sin(tt),I,.942*Math.cos(tt)];for(let tt=0;tt<We;tt++){let I=tt>=4&&tt<15;for(let H=0;H<(I?3:2);H++){let j=tt*xe,_=.088+H*.228,G=Array.from({length:11},(Ie,Ne)=>it(j-.097*Math.cos(Ve*Ne/10),_+.072+.089*Math.sin(Ve*Ne/10)));TA(ue,[it(j-.097,_),...G,it(j+.097,_)])}for(let H of I?[.3,.53,.76]:[.3])TA(ue,Array.from({length:6},(j,_)=>it((tt-.5+_/5)*xe,H)))}let _e=24,ct=.923,gt=2*ct*Math.tan(Ve/_e),st=new Kt;st.moveTo(-gt/2,0),st.lineTo(-.077,0),st.lineTo(-.077,.102),st.absarc(0,.102,.077,Ve,0,!0),st.lineTo(.077,0),st.lineTo(gt/2,0),st.lineTo(gt/2,.214),st.lineTo(-gt/2,.214),st.closePath();for(let tt=0;tt<_e;tt++){let I=ot(He(te,0,.063,0,W*tt/_e)),H=tt<5||tt>=21?2:tt===5||tt===20?3:4;for(let j=0;j<H;j++){let _=j*.236,G=j%2?we:ge;if(j<3)Vt(I,new nA(st,{depth:.097,bevelEnabled:!1,curveSegments:5}),G,0,_,ct-.079),ot(Se(I,-gt/2,_+.106,ct+.016,.019,.212,we,.019,7)),ot($(I,-gt/2,_+.178,ct+.015,.053,.023,.051,we));else{if($(I,0,_+.109,ct-.034,gt,.221,.105,we),tt%2)for(let Ie of[ct+.021,ct-.09])$(I,0,_+.139,Ie,.066,.092,.014,N);$(I,-gt/2,_+.103,ct+.018,.041,.216,.041,ge)}$(I,0,_+.223,ct-.033,gt+.02,.032,.159,we)}H>=3&&($(I,0,.331,.794,.212,.517,.085,ge),$(I,0,.599,.784,.216,.031,.122,we),Vt(I,new nA(st,{depth:.061,bevelEnabled:!1,curveSegments:5}),we,0,.526,.731).scale.set(.829,.836,1))}}{let{g:te}=B("beijing",2.105,.167,.71,-.194,1.54,"Temple of Heaven","Beijing",4816832),we=ae(15658737,at),ge=ae(2315425,11254226),me=ae(4159674,13226974),ue=ae(1587566,8554388),We=ae(3246469,10268337),xe=ae(16763731,iA),Je=ae(13121586,12566977),it=ae(8858418,9405315),_e=ot(He(te)),ct=(H,j,_,G,Ie)=>Se(H,0,_,0,j,G,Ie,j,64),gt=.068;for(let H=0;H<3;H++){let j=.963*[1,.8781838316722037,.7552602436323367][H],_=(H+1)*gt;ct(te,j,_-gt/2,gt,we),ct(_e,j+.012,_-.008,.017,iA);for(let G=0;G<4;G++){let Ie=He(_e,0,_,0,G*Ve/2),Ne=Math.asin(.127/j),$e=(Ve/2-2*Ne)/8;for(let Ge=0;Ge<=8;Ge++){let dt=Ne+Ge*$e,Ue=He(Ie,0,0,0,dt);if(Se(Ue,0,.035,j-.016,.012,.07,iA,.011,8),(Ge===0||Ge===8)&&At(Ue,0,.073,j-.016,.014,.016,.014,we,8),Ge<8){let wt=He(Ie,0,0,0,dt+$e/2),xt=(j-.016)*2*Math.sin($e/2),Ze=(j-.016)*Math.cos($e/2);$(wt,0,.024,Ze,xt,.029,.011,we),$(wt,0,.051,Ze,xt,.01,.014,iA)}}let Xe=He(te,0,_-gt,0,G*Ve/2);for(let Ge=0;Ge<4;Ge++)$(Xe,0,(4-Ge)*gt/8,j+.012+Ge*.028,.237,(4-Ge)*gt/4,.029,we);for(let Ge of[-.121,0,.121])$(Xe,Ge,gt/2+.012,j+.05,Ge?.018:.056,.014,.143,Ge?iA:Ut).rotation.x=.53}}ct(te,.532,.223,.044,iA),ct(te,.449,.398,.324,it);let st=W/12;for(let H=0;H<12;H++){let j=He(_e,0,0,0,H*st);$(j,0,.388,.446,.211,.279,.021,Je);for(let G of[-1,1]){$(j,.045*G,.411,.459,.078,.141,.009,it),$(j,.045*G,.303,.459,.079,.059,.009,it);for(let Ie=-1;Ie<=1;Ie++)$(j,.045*G+Ie*.019,.411,.465,.005,.135,.005,Je),$(j,.045*G,.411+.036*Ie,.465,.078,.005,.005,Je);At(j,.014*G,.327,.466,.006,.006,.007,xe,8)}let _=He(te,0,0,0,(H+.5)*st);Se(_,0,.392,.476,.022,.304,Je,.02,10),ot(Se(_,0,.265,.476,.03,.045,iA,.028,10))}let tt=[[.6,.608,.384,.12],[.854,.503,.291,.124],[1.117,.392,.043,.286]];for(let[H,[j,_,G,Ie]]of tt.entries()){let Ne=[.472,.374,.28][H];ct(te,Ne,j-.071,.142,We),ct(_e,Ne+.009,j-.119,.015,xe),ct(_e,Ne+.011,j-.042,.016,ue);for(let Xe=0;Xe<24;Xe++){let Ge=He(_e,0,j,0,Xe*W/24);$(Ge,0,-.067,Ne+.009,.022,.091,.025,Xe%2?ue:Je),$(Ge,0,-.041,Ne+.035,.047,.023,.087,We),$(Ge,0,-.059,Ne+.055,.024,.013,.033,xe)}let $e=Array.from({length:10},(Xe,Ge)=>{let dt=Ge/9;return[_-(_-G)*dt,Ie*(.21*dt+.79*dt*dt)]});Ui(te,[[0,-.047],[_-.04,-.042],[_,-.011],...$e,[0,Ie]],0,j,0,ge,72),Ui(_e,[[_-.036,-.044],[_+.003,-.016],[_+.003,-.003],[_,0]],0,j,0,ue,72),ct(_e,_+.005,j,.009,me);for(let Xe=0;Xe<48;Xe++){let Ge=Xe*W/48,dt=$e.map(([Ue,wt])=>[Ue*Math.sin(Ge),j+wt,Ue*Math.cos(Ge)]);zt(_e,dt,.0036,me,10)}}$(_e,0,1.021,.328,.095,.139,.023,xe,.005),$(_e,0,1.021,.345,.081,.126,.012,ue),[[[1,0,2,1],[0,2,3.6,2,2,4.8,0,6.5],[2,4.7,2,10],[2,5,3.7,6.6],[9.6,.4,5,1.6,5,5,4.7,8,3.7,10],[5,4,10,4],[8,4,8,10]],[[3,0,2,2,0,4.2],[2,2,9.7,2],[2.3,7.2,2.3,4.5,9,4.5],[0,7.2,10,7.2],[6,2,6,10]],[[0,10,.8,6,.8,.7,5,.7,5,2.7,.8,2.7],[1,4.7,5.3,4.7],[2.2,3.2,2.2,7],[4,3.2,4,7],[1,7,5.2,7],[2.5,8,1.4,10],[3.8,8,4.8,9.4],[5.6,4,6.5,2.8,6.5,.7,8.8,.7,8.8,3.4,10,3.4],[5.6,5,9.4,5,8.2,7.5,5.5,10],[6.1,5.5,7.6,8,10,10]]].forEach((H,j)=>{let _=(G,Ie)=>[(G-5)*.0035,1.078-j*.041-Ie*.00325,.352];for(let G of H)for(let Ie=2;Ie<G.length;Ie+=2)ht(_e,_(G[Ie-2],G[Ie-1]),_(G[Ie],G[Ie+1]),.00134,xe,5)}),ct(te,.067,1.398,.027,xe),Se(te,0,1.427,0,.055,.048,xe,.031,24),At(te,0,1.47,0,.058,.054,.058,xe,22),Se(te,0,1.526,0,.026,.052,xe,.004,16);for(let[H,j,_]of[[2.87,-.195,.7],[3.11,.108,.54]])yr(b,H,j,_,.109,1)}for(let[te,we,ge,me]of[[-2.901,-.375,.625,.14],[-2.49,-.673,.627,.192],[-.659,.283,.45,.19],[.924,.109,.504,.208],[-.72,-.541,.418,.21],[.54,-.615,.374,.21]])yr(b,te,we,ge,me,te<0?4:1);for(let[te,we,ge]of[[-1.527,1.815,.084],[-1.318,1.69,.102],[1.232,1.472,.092],[1.094,1.554,.068],[3.066,.961,.084]]){let me=Vt(b,new as(ge),S,te,.115,we);me.scale.y=.662}let Ee=He(b,-.203,.171,1.023,.792);Ee.scale.setScalar(1.074);let qe=L(Ee,0,0,3565994,!0),Oe=He(Ee,0,0,.591);for(let te=0;te<3;te++){let we=te*Ve*2/3,ge=[.346*Math.sin(we),.019,.346*Math.cos(we)];VA(Oe,[0,.869,0],ge,.018,Dt)}let K=Ct(Oe,0,.913,0);Se(K,0,-.026,0,.061,.149,Dt),$(K,0,.099,0,.391,.226,.161,Dt,.027),$(K,-.061,.231,0,.165,.058,.101,Dt,.014);for(let[te,we,ge]of[[.093,.106,Wt],[.148,.097,Dt],[.19,.101,Wt],[.202,.087,3688544],[.206,.061,6723246]])Se(K,0,.099,te,we,.062,ge,we,28).rotation.x=Ve/2;let De=Ic(K,0,.099,.284,.205);pe.action=[qe,te=>K.rotation.x=-.145*te],pe.life=(te,we)=>De(te,(we*2+.022)%1/.23)}let Be=s("balloon",-2.546,-3.626,"Up in the air","Travel & photography","",[0,2.93,0],sA,"photography");{let b=Ct(Be.root),J=[15948630,16772549,16760628,16772549,4898483,16772549,16747362,16772549],D=ae(13468753,12301485),T=ae(9456949,9342863),k=[[.65,.208],[.76,.227],[.938,.346],[1.145,.527],[1.351,.674],[1.578,.768],[1.806,.813],[2.06,.789],[2.265,.691],[2.423,.516],[2.522,.296],[2.553,.116],[2.555,0]],z=16,C=ot(He(b)),N=mA(He(b)),m=new GA(k.map(([W,X])=>wA(W,X,0))).getPoints(72);Ui(N,m.map(({x:W,y:X})=>[1.03*X,W]),0,0,0,at,80);for(let W of[-.535,.535]){let X=m.slice(0,-1).map(({x:B,y:Z})=>[Math.sin(W)*(Z*1.03+.012),B,Math.cos(W)*(Z*1.03+.012)]);TA(N,X)}for(let W=0;W<z;W++){let X=J[W%8],B=([Z,ne],oe)=>{let Ee=(W+oe)*Ve*2/z,qe=ne*(1+.052*Math.sin(oe*Ve));return[qe*Math.sin(Ee),Z,qe*Math.cos(Ee)]};if(Te(C,k,8,ae(X,W%2?at:W%4?14935011:13092807),B),ot(zt(b,k.slice(0,-1).map(Z=>B(Z,0)),.0065,ae(16772549,14540253),25)),W%2===0){let Z=2*Ve*W/z,ne=(Ee,qe)=>[Ee*Math.sin(Z),qe,Ee*Math.cos(Z)];ht(W%4===0?C:b,ne(.178,.237),ne(.208,.669),.009,T,6),ht(C,ne(.208,.669),ne(.645,1.316),.007,T,5);let oe=Array.from({length:11},(Ee,qe)=>{let Oe=qe/10,K=Z+Oe*Ve*4/z,De=1.31-.149*Math.sin(Oe*Ve),te=(.659-.109*Math.sin(Oe*Ve))*(1+.052*Math.abs(Math.sin(2*Oe*Ve)));return[te*Math.sin(K),De,te*Math.cos(K)]});zt(C,oe,.009,ae(16431960,14737632),16),At(C,...oe[0],.024,.024,.024,Ce,8)}}Se(b,0,2.555,0,.121,.022,Ce,.112,32),Se(b,0,.686,0,.213,.092,ae(14707020,11184288),.239,32),Se(b,0,.644,0,.219,.028,T,.223,32);let S=He(b,0,0,0,.352);$(S,0,.133,0,.31,.259,.31,D,.034),$(S,0,.251,0,.369,.053,.369,T,.027),$(S,0,.277,0,.279,.008,.279,Dt,.004);for(let W=0;W<4;W++){let X=He(S,0,0,0,W*Ve/2);ht(X,[.13,.251,.13],[.112,.482,.112],.012,Dt),$(X,0,.479,.112,.244,.022,.024,Dt);for(let B=0;B<4;B++)ot($(X,0,.045+.043*B,.155,.279,.01,.015,Ce));At(X,-.09,.168,.17,.049,.068,.045,ie,10),Se(X,-.09,.226,.17,.023,.04,T)}Se(b,0,.503,0,.077,.091,Dt,.079);let U=Ct(b,0,.54,0);Se(U,0,.08,0,.042,.16,Ce,.009,10),Be.hits=[[Be.root,[[0,.08,0],[0,2.33,0]],.252],[Be.root,[[0,1.49,0],[0,1.878,0]],.721]],Be.life=(W,X)=>{let B=X*$n;b.position.x=.092*W*Math.sin(B),b.position.y=W*(.167-.152*Math.cos(2*B)),b.rotation.y=W*(.188+.157*Math.sin(B)),b.rotation.z=-.053+W*.044*Math.sin(B+.61),U.scale.y=1+W*(.224+.088*Math.sin(B*7))}}function ve(b){function J(z,C,N,[m,S],[U,W],X,B){let Z=s(z,m,S,"","","",[0,0,0],N.color,N.id);Z.zone=N.id,Z.landing=C,Z.arrival=N;let ne=Ct(Z.root);return Z.hits=[],Z.place=()=>{let oe=N.root.position,Ee=Z.root.position;B&&Ee.set(B.root.position.x+m,0,B.root.position.z+S);let qe=oe.x+U-Ee.x,Oe=oe.z+W-Ee.z;Z.root.rotation.y=-Math.atan2(Oe,qe),ne.scale.x=Math.hypot(qe,Oe)/X},{item:Z,path:ne}}let D=ae(4356482,9737364);function T(z,C,N,m,{count:S,rest:U,from:W,to:X,period:B,clearance:Z,end:ne=1},oe){let{smoothstep:Ee,lerp:qe}=WA,Oe=[],K=z.id==="passage"?.34:.25;z.hits.push([C,Array.from({length:S+1},(We,xe)=>m(xe/S)),K]);let[De,te,we]=m(U);z.hits.push([C,[[De,te,we],[De,te+(z.id==="passage"?.83:.12),we]],.36]);for(let We=0;We<S;We++){let xe=(We+.5)*ne/S,Je=wA(...m(xe)),it=st=>wA(...m(st)).sub(Je).toArray(),_e=Ct(C,...Je.toArray()),ct=it(xe-.235*ne/S),gt=it(xe+.235*ne/S);VA(_e,ct,gt,.016,D),Oe.push({u:xe,dash:_e})}z.trip={craft:N,path:C,curve:m,marks:Oe,from:W,to:X,rest:U,period:B};let ge=Math.asin((2*U-W-X)/(X-W)),me=ge,ue=0;z.sail=(We,xe,Je)=>{Je?(me=ge,ue=0):(ue=WA.damp(ue,We?1:0,We?14:8,xe),We&&(me+=xe*2*Ve/B),!We&&ue<.001&&(me=ge,ue=0));let it=qe(U,qe(W,X,.5+.5*Math.sin(me)),ue),[_e,ct,gt]=m(it);N.position.set(_e*C.scale.x,ct,gt);let st=Ee(-Math.cos(me),-.39,.39);oe(it,ue,me,st);for(let{dash:tt,u:I}of Oe){let H=I-it,j=H<0?Z[0]:Z[1],_=Ee(Math.abs(H),j-.026,j+.035);tt.visible=_>.012,tt.scale.setScalar(_)}return!Je&&(We||ue>0)}}function k(z,C,N,m,S){let U=new qt;U.setAttribute("position",new Tt([...C,...N,...m,...C,...m,...N],3)),U.computeVertexNormals(),Vt(z,U,S,0,0,0)}{let X=function(Z,ne,oe){let Ee=new Kt(Z.map(([qe,Oe])=>new Le(qe,-Oe)));RA(m,Ee,.025,0,oe,0,ne,.009)},{item:z,path:C}=J("bookFlight","reading",pe,[1.375,-.52],[-3.52,1.055],6.57,ee),N=Z=>[6.57*Z,-.46+.736*Math.sin(Ve*Z),-.118*Math.sin(Ve*Z)],m=Ct(z.root);z.hits.push([m,[[-.34,0,0],[.39,0,0]],.265]);let S=ae(16774363),U=ae(3906974,Ut),W=ae(15751752,Ut);At(m,0,0,0,.486,.072,.076,S,24),At(m,.296,.049,0,.073,.02,.056,ae(3355992,10790052));for(let Z of[-1,1])X([[.161,0],[-.113,Z*.466],[-.208,Z*.456],[-.066,0]],U,-.003),X([[-.286,0],[-.433,Z*.184],[-.495,Z*.178],[-.409,0]],W,.015);let B=new Kt;B.moveTo(-.294,.032),B.lineTo(-.444,.186),B.lineTo(-.498,.186),B.lineTo(-.439,.02),B.closePath(),Vt(m,new nA(B,{depth:.016,bevelEnabled:!1}),W,0,0,-.008),T(z,C,m,N,{count:17,rest:.461,from:.173,to:.827,period:7.6,clearance:[.098,.099]},(Z,ne,oe,Ee)=>{let qe=Ve*Math.cos(Z*Ve)/(6.57*C.scale.x),Oe=Math.atan(.118*qe)-Ve*Ee;m.rotation.set(-.18+.178*ne*Math.sin(oe),Oe,Math.atan(.736*qe)*Math.cos(Ee*Ve),"YXZ")})}{let{item:z,path:C}=J("lakeFlight","to",pe,[5.86,-5.1],[1.54,2.276],5.28),N=S=>[5.28*S,-.333-.205*S+.256*Math.sin(Ve*S),-.415*Math.sin(Ve*S)],m=Ct(z.root);At(m,0,0,0,.075,.075,.075,ae(16077890,13027014),16),T(z,C,m,N,{count:10,rest:.515,from:.143,to:.89,period:5.5,clearance:[.064,.064]},(S,U)=>m.scale.setScalar(.85+.43*U))}{let{item:z,path:C}=J("passage","to",v,[8.35,-.37],[-1.41,.34],5.64),N=W=>[5.64*W,-.738,1.15*Math.sin(Ve*W)],m=Ct(z.root);z.hits.push([m,[[-.23,.377,0],[.23,.377,0]],.43]);let S=new Kt;S.moveTo(-.546,.216),S.lineTo(.606,.26),S.quadraticCurveTo(.407,.013,.294,.013),S.lineTo(-.302,.013),S.quadraticCurveTo(-.469,.026,-.546,.216);let U=new nA(S,{depth:.255,bevelSize:.014,bevelThickness:.011,bevelSegments:2});Vt(m,U,ae(15292500,at),0,0,-.128),VA(m,[-.026,.222,0],[-.026,1.055,0],.019,le),k(m,[-.069,.996,0],[-.069,.334,0],[-.485,.334,.033],ae(gA)),k(m,[.009,.874,0],[.009,.324,0],[.49,.341,-.039],ae(PA)),k(m,[-.026,1.062,0],[-.026,.936,0],[-.256,1.012,0],ae(sA));for(let W of[-1,1])ot(zt(m,[[-.68,.011,W*.306],[-.343,.018,W*.255],[.307,.016,W*.207]],.012,ae(QA,Wt),10));T(z,C,m,N,{count:20,rest:.489,from:.326,to:.813,period:7.4,clearance:[.17,.102]},(W,X,B,Z)=>{m.position.y+=X*.032*Math.sin(B*4);let ne=.72+.45*(W-.489)+Ve*Z;m.rotation.set(0,WA.lerp(.72,ne,X),.03+X*.054*Math.sin(B*5),"YXZ")})}{let{item:z,path:C}=J("walkway","pit",b,[.823,3.765],[-1.31,-.298],4.31),N=(S,U=0,W=0)=>[4.31*S,.028-.301*S+.289*Math.sin(S*Ve)+W,.196*Math.sin(S*Ve)+U];z.hits.push([C,Array.from({length:17},(S,U)=>N(U/16,0,.083)),.216]);let m=ae(13998704,15395562);for(let S=0;S<20;S++){let U=N(S/20),W=N((S+1)/20),X=$(C,(U[0]+W[0])/2,(U[1]+W[1])/2,(U[2]+W[2])/2,.227,.074,.356,S%2?ie:m);X.rotation.z=Math.atan2(W[1]-U[1],W[0]-U[0]),X.rotation.y=-Math.atan2(W[2]-U[2],W[0]-U[0])}for(let S of[-.154,.154]){let U=Array.from({length:17},(W,X)=>N(X/16,S,.208));ot(zt(C,U,.016,m,24)),TA(C,U);for(let W=0;W<=5;W++){let X=N(W/5,S,.028),B=N(W/5,S,.211);VA(C,X,B,.017,m)}}}{let{item:z,path:C}=J("letter","hk",ee,[-8.79,1.62],[.24,1.18],5.59),N=W=>[5.59*W,1.18-1.4*W-.365*W*Math.sin(Ve*W),.7*Math.sin(Ve*W)],m=Ct(z.root);z.hits.push([m,[[-.36,0,0],[.37,0,0]],.33]);let S=[.53,.06,0],U=[-.325,-.136,.013];for(let W of[-1,1]){let X=[-.26,.044,W*.056],B=[-.545,.15,W*.421];k(m,S,B,X,ae(W<0?Qs:iA,at)),k(m,S,X,U,ae(8295354,rA))}T(z,C,m,N,{count:14,end:.872,rest:.435,from:.193,to:.637,period:5.2,clearance:[.152,.15]},(W,X,B,Z)=>{let ne=-.408+.87*(W-.435)-Ve*Z;m.position.y+=X*.047*Math.sin(B*3),m.rotation.set(-.22+X*.34*Math.sin(B),WA.lerp(-.408,ne,X),.194+X*(.085*Math.sin(B*2)-.38*Z),"YXZ")})}}let rt=be("podcast",4.23,7.72,1.937,1.604,.651,"HCI Insiders","Podcast studio",2.088,16095608);{let b=He(rt.table,0,0,0,-.043),J=ae(11818560,10854041),D=ae(3101285,6909296);mA(Se(b,0,.046,0,1.45,.089,at,1.45,80)).scale.z=.9,ot(Se(b,0,.026,0,1.47,.043,ae(16770749,16053235),1.473,56)).scale.z=.904,ot(Se(b,0,.059,0,1.396,.027,ae(15565675,14606046),1.396,56)).scale.z=.903,ot(Se(b,0,.079,0,1.345,.025,ae(16770749,16053235),1.345,56)).scale.z=.9;let T=He(b,0,.09,0);for(let B=-12;B<=12;B++){let Z=B*.084,ne=He(T,1.57*Math.sin(Z),0,-1.327*Math.cos(Z),-Z),oe=2.201-.616*Math.pow(Math.abs(B)/12,2.6);ot($(ne,0,oe*.5,0,.129,oe,.112,ae(B%2?8295354:5466244,B%2?15132390:13619151),.028)),B%2===0&&mA($(ne,0,oe*.5,0,.251,oe,.1,at,.012))}let k=Ct(T,-.004,1.887,-.986);k.rotation.x=-.185,$(k,0,0,0,1.81,.361,.118,ae(4207449,at),.048);for(let B of[-1,1])$(k,B*.532,0,-.132,.054,.135,.194,Dt,.009);let N={value:0},m=(B,Z)=>{N.value=B*(.52+.48*Math.cos(Z*4.1))};rt.mountLabel=()=>{let B=document.createElement("canvas");B.width=2048,B.height=416;let Z=B.getContext("2d");Z.fillStyle="black",Z.fillRect(0,0,B.width,B.height),Z.fillStyle="white",Z.font='bold 273px "Helvetica Neue",Arial,sans-serif',Z.textAlign="center";let ne=rt.name,oe=Z.measureText(ne);Z.translate(1107,208+(oe.actualBoundingBoxAscent-oe.actualBoundingBoxDescent)/2),Z.scale(1586/oe.width,1),Z.fillText(ne,0,0);let Ee=new Bn(B);Ee.anisotropy=4;let qe=new $t({uniforms:{title:{value:Ee},light:N,amount:rt.shade},vertexShader:`varying vec2 panel;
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
      }`}),Oe=new Yt(new kA(1.76,.324),qe);Oe.position.z=.061,Oe.userData.item=rt,k.add(Oe),A.push(Oe)};let S=He(T,0,0,.178);Se(S,0,.055,0,.413,.077,Dt,.408,32),Se(S,0,.369,0,.111,.548,Ce),Se(S,0,.642,0,.792,.099,J,.793,56),Se(S,0,.691,0,.797,.046,ie,.798,56);let U=[m];for(let[B,[Z,ne,oe,Ee,qe]]of[[-1.043,-.011,.923,5872539,"cohost"],[0,-.765,-.042,16551525,"clara"],[1.041,-.011,-.944,14322748,"guest"]].entries()){U.push(L(T,Z,ne,Ee,!1,oe,qe,!0));let Oe=He(T,Z,.719,ne,oe),K=B===0?-.16:B===1?.431:.164;Oe.scale.y=B===1?.694:.735,Se(Oe,K,.021,.73,.115,.041,Dt,.108,22),VA(Oe,[K,.044,.73],[K,.212,.808],.016,Dt),VA(Oe,[K,.212,.808],[K*.587,.332,.447],.018,Dt),At(Oe,K,.212,.808,.032,.032,.032,Ce);let De=He(Oe,K*.599,.329,.457);De.rotation.x=-1.01,De.rotation.z=K*.55,Se(De,0,-.017,0,.047,.181,Dt,.049,16),Se(De,0,.02,0,.053,.019,It),At(De,0,.098,0,.067,.093,.067,ft,14),ot(zt(Oe,[[K,.04,.719],[K+.02,.196,.765],[K*.704,.212,.506],[K*.584,.304,.517]],.007,Dt,12))}let W=Array.from({length:9},(B,Z)=>{let ne=Qr(T,(Z-4)*.098,2.139,-1.144);return $(ne,0,0,0,.068,1,.062,ae([Es,PA,sA,gA,sA,gA,sA,PA,Es][Z]),.024),ne});rt.action=U,rt.life=(B,Z)=>{let ne=$n*Z;W.forEach((oe,Ee)=>{let qe=.5+.25*Math.sin(ne*7-Ee*1.31)+.25*Math.sin(ne*11+Ee*.67),Oe=(.24+.76*Math.sin(Ve*Ee/8))*(.63+.37*Math.sin(3*ne));oe.visible=B>.03,oe.scale.y=B*(.045+.218*qe*Oe)})};let X=He(S,-.008,.764,.408,-.109);$(X,0,0,0,.502,.098,.289,D,.021);for(let B=0;B<6;B++){let Z=(B-2.5)*.073;$(X,Z,.053,-.045,.013,.009,.121,Dt),$(X,Z,.061,-.053+Math.sin(B*3.65)*.044,.047,.031,.027,at),Se(X,Z,.076,.078,.026,.048,[gA,QA,PA,sA][B%4])}Re(b,1.289,.015,-.679,.759),Re(b,-1.297,.015,-.65,.9)}let ke=s("portrait",0,0,"","","",[0,0,0],at,"about");ke.root.visible=!1,ke.action=[L(ke.root,0,0,5536937,!1,0,"clara",!1,!0)],ve(rt);for(let b of t)U1(b.root,b,A);rt.mountLabel();for(let b of A)b.userData.item===Be&&(b.castShadow=!1);return{items:t,meshes:A,layer:i,surfaceEdition:tu,printColors:yc,linked:Au,characters:e}}function iu(n,e,t,A){let i=n.parentElement,s=document.querySelector(".tip"),r=document.querySelector("#color"),o=document.querySelector("#reset"),a=new xa({canvas:n,alpha:!1,antialias:!1,powerPreference:"low-power"});a.shadowMap.enabled=!0,a.shadowMap.type=fr;let l=new Hn,c=new Tn(-16,16,9,-9,1,109),{items:f,meshes:h,layer:u,surfaceEdition:g,printColors:w,linked:p,characters:d}=nu(l),Q=f.filter(K=>K.drive),E=K=>Ce||A?.has(K)||K===ie?.zone,M=null,F=new Map;for(let K of f.filter(De=>De.life))F.has(K.zone)||F.set(K.zone,{gain:0,phase:0,members:[]}),F.get(K.zone).members.push(K);function P(K,De){let te=!1;for(let[we,ge]of F){let me=!De&&E(we),ue=me?1:0;ge.gain=De?0:WA.damp(ge.gain,ue,me?13:18,K),Math.abs(ge.gain-ue)<.002&&(ge.gain=ue),ge.phase=ge.gain?(ge.phase+K/Na)%1:0;for(let We of ge.members)We.life(ge.gain,ge.phase);(ge.gain||me)&&(te=!0)}for(let we of Q){let ge=!De&&E(we.zone),me=we.zone===ie?.zone?M:null;ge||(we.phase=null,we.returning=!1);let ue=ge?ka(we,me,m(we)[0],m(we,we.railEnd)[0],K,we.zone):0;ue!==we.progress&&we.drive(ue),ge&&(te=!0)}return te}let V=Object.fromEntries(f.filter(K=>K.footprint).map(K=>[K.id,K.root])),q=f.find(K=>K.id==="balloon").root,x=f.filter(K=>K.stage),y=new hs(16777215,1.93);y.position.set(-9,18,5),y.castShadow=!0,y.shadow.mapSize.set(2048,2048),Object.assign(y.shadow.camera,{left:-18,right:18,bottom:-15,top:15,near:.1,far:52}),y.shadow.camera.updateProjectionMatrix(),y.shadow.normalBias=.015,y.shadow.bias=-22e-5,y.shadow.intensity=.42,y.shadow.radius=3.4;let O=new ar(16514043,15066597,1.65),Ae=new hs(15658734,.64);Ae.position.set(4,6,-8),l.add(y,O,Ae);let se=new Yt(new kA(160,160),new Ii({color:15987699,emissive:526344}));se.rotation.x=-Math.PI/2,se.position.y=-.885,se.receiveShadow=!0,l.add(se);let ce=document.createElement("canvas").getContext("2d");ce.canvas.width=ce.canvas.height=256;let he=ce.createRadialGradient(128,128,0,128,128,127);for(let[K,De]of[[0,.41],[.51,.33],[.66,.18],[.76,.091],[.88,.022],[1,0]])he.addColorStop(K,"rgba(62,62,62,"+De+")");ce.fillStyle=he,ce.fillRect(0,0,256,256);let de=new Bn(ce.canvas);de.colorSpace=IA;let Pe=f.filter(K=>K.footprint).map(K=>[K.root.position.x,K.root.position.z,...K.footprint.map(De=>De*3.35),K]);for(let[K,De,te,we,ge]of[...Pe,[-9.64,4.34,12.65,11.55],[.38,-.05,12.68,12.68],[9.76,-3.68,11.67,10.85],[-4.71,4,7.09,1.83],[5.35,1.18,5.34,1.66]]){let me=new Yt(new kA(te,we),new LA({transparent:!0,map:de,depthWrite:!1}));me.material.allowOverride=!1,me.position.set(K,-.876,De),me.rotation.x=-Math.PI/2,we<2&&(me.rotation.z=.565),ge?(ge.shadow=me,me.position.x=me.position.z=0,ge.root.add(me)):u.add(me)}let fe=new BA(1,1,{depthTexture:new gi(1,1),samples:4,type:_n}),Ye=new Hn,je=new Tn(-1,1,1,-1,0,1),Ke={value:new Le},Mt={value:new Le(32,18)},vt=zh(a,je,fe.depthTexture,Ke,Mt),ft=new $t({uniforms:{moving:{value:!1},cutout:{value:0},inkColor:{value:w.value[0]},edition:{value:0},center:{value:.6},tilt:{value:.55},weight:{value:0},pxSize:Ke,extent:Mt,coverage:{value:vt.texture},image:{value:fe.texture},heights:{value:fe.depthTexture}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
  ${Vh}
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
    ${Oh}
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
  
 }`});Ye.add(new Yt(new kA(2,2),ft));let It=x.filter(K=>["paris","tokyo"].includes(K.id)).flatMap(K=>{let[De,te,we,ge]=K.stage;return[[0,.43,.66,.24],[.43,1,.24,.064]].map(([me,ue,We,xe])=>{let Je=new Yt(new mi(xe,We,(ue-me)*ge,10),new LA({visible:!1}));return Je.position.set(De,te+ge*(me+ue)/2,we),Je.userData.item=K,K.root.add(Je),Je})});for(let K of f)for(let[De,te,we]of K.hits??[]){let ge=new GA(te.map(ue=>new Y(...ue))),me=new Yt(new vi(ge,te.length,we,8),new LA({visible:!1,side:ZA}));me.userData.item=K,De.add(me),It.push(me)}function ye(K,De){ft.uniforms.moving.value=!De,lt===0?vt.render(l,K,fe,De):(a.setRenderTarget(fe),a.render(l,K)),a.setRenderTarget(null),a.render(Ye,je)}let Te=new yi,nt=new Le(2,2),re=h.filter(K=>K.userData.drawOutline);function Me(K){for(let De of re){let te=De.userData.item;De.userData.drawOutline(K&&te.shade.value<.34)}}let Fe=matchMedia("(prefers-reduced-motion: reduce)"),lt=0,L=2,be=!1,le=document.querySelector("#base"),ie=null,Qe=0,ze=0,Ce=A?.full??!1,Re,ut,mt=!1,R=!0,v,ee,pe,Be,ve=0,rt=0,ke=0,b=0,J=0,D=0,T=!1,k=WA.clamp,z=!1;function C(){!z&&!Qe&&(R||ie)&&(Qe=requestAnimationFrame(X))}function N(){if(z)return;v=i.clientWidth,ee=i.clientHeight;let K=v/ee;pe=Math.max(32,K*18),Be=pe/K;let De=Math.min(2,3240/v);a.setPixelRatio(De),a.setSize(v,ee,!1),fe.setSize(n.width,n.height),ft.uniforms.pxSize.value.set(1/n.width,1/n.height),ft.uniforms.extent.value.set(pe,Be),Object.assign(c,{left:-pe/2,right:pe/2,top:Be*.598,bottom:-Be*.402}),c.updateProjectionMatrix(),C()}function m(K,De=K.anchor){let te=De.clone();return K.root.localToWorld(te),te.project(c),[(te.x+1)*v*.5,(1-te.y)*ee*.5]}function S(K){A.visit(K.zone),Ce=A.full}function U(K,De=null){M=De,!(z||ie===K)&&(ie=K,n.style.cursor=K?"pointer":Re?"grabbing":"grab",s.hidden=!0,K&&(S(K),s.querySelector("b").textContent=K.name,s.querySelector("span").textContent=K.location,s.style.setProperty("--tone","#"+K.color.toString(16).padStart(6,"0"))),C())}function W(K){let De=n.getBoundingClientRect();nt.set((K.clientX-De.left)/v*2-1,1-(K.clientY-De.top)/ee*2),Te.setFromCamera(nt,c);let te=Te.intersectObjects(h.filter(ge=>{for(let me=ge;me;me=me.parent)if(!me.visible)return!1;return!0}),!1),we=te[0]?.object.userData.item??Te.intersectObjects(It,!1)[0]?.object.userData.item;if(we?.arrival)return we.arrival;if(we?.id==="route"){let ge=te.find(me=>me.object.userData.item.terrain);if(ge)return ge.object.userData.item}return we?.name?we:null}function X(K,De=!1){if(Qe=0,!ie&&!Re&&K-ze<32){C();return}let te=k((K-ze)/1e3,0,.1),we=k(te,.001,.045);ze=K;let ge=Fe.matches,me=1-Math.exp(-we*(Re?18:8)),ue=ve+(ge?0:J*.043),We=rt+(ge?0:D*.025);ke+=(ue-ke)*me,b+=(We-b)*me;let xe=.55+b;u.rotation.y=ke;let Je=Math.sin(xe),it=Math.cos(xe),_e=Math.sin(ke),ct=Math.cos(ke),gt=(Ze,Et,yt)=>it*yt-Je*(Et*ct-Ze*_e),st=(Ze,Et,yt)=>-gt(Ze,Et,yt),tt=gt(9.31,-4.37,7.18),I=gt(-11.54,2.81,7.32),H=st(-10.81,8.62,-.87),j=st(10,.164,-.86)+.873+it*1.55+Je*.54,_=j+.88*it+Je*1.54,G=Math.max(Be,(tt+H)/.756,(I+H)/.516,(I+_)/.505,(tt+_)/.74),Ie=k(.6,Math.max(.123+tt/G,.36+I/G),Math.min(.884-H/G,.866-_/G)),Ne=G*v/ee,$e=(Ze,Et,yt)=>{let pt=yt/Je;Ze.position.set(Et*ct-pt*_e,0,pt*ct+Et*_e)},Xe=Math.min(3.43+b*.6-_e*3.92,(Ie-.312)*G-1.73*it),Ge=Math.min((Ie-.081)*G-3.48*it-1.05*Je,Math.max(6.59+b*2.04,gt(2.55,-2.04,3.02)+.86*it+2.39*Je+.545)),dt=k(3.46-_e*8.4+b*.8,j,(.866-Ie)*G-.88*it-Je*1.54);$e(V.reading,-6.59-_e*2.24,-Xe),$e(V.photography,3.24-_e*2.13,-Ge);for(let Ze of x)Ze.root.position.copy(V.photography.position),Ze.root.position.y=-.3;let Ue=-1.929-_e*1.091;$e(q,Ue,it*5.2-(Ie-.18)*G+it*1.46),q.position.y=5.2;let wt=k(4.02-_e*3.45+b*1.69,st(4.4,2.04,-.83)+.14+it*1.54+Je*1.18,(.886-Ie)*G-.88*it-Je*1.54);$e(V.podcast,4.23+_e*3.4,wt),V.podcast.scale.setScalar(.935),$e(V.jewelry,11.71+_e*1.8,dt);for(let Ze of f)Ze.place?.();Object.assign(c,{left:-Ne/2,right:Ne/2,top:G*Ie,bottom:G*(Ie-1)}),c.updateProjectionMatrix(),ft.uniforms.extent.value.set(Ne,G),c.position.set(0,44*Math.sin(xe),44*Math.cos(xe)),c.lookAt(0,0,0),c.updateMatrixWorld();let xt=Math.max(Math.abs(ke-ue),Math.abs(b-We))>1e-4;for(let Ze of f){let pt=E(Ze.zone)&&["podcast","reading","jewelry","photography","nyc"].includes(Ze.id),Rt=!t&&Ze===ie||pt?1:0,Qt=be||E(Ze.zone)||Ze.landing&&E(Ze.landing)?1:0;Ze.shade.value=ge?Qt:Ze.shade.value+(Qt-Ze.shade.value)*(1-Math.exp(-we*(Qt?15:21))),Math.abs(Ze.shade.value-Qt)>.002?xt=!0:Ze.shade.value=Qt;for(let Xt=0;Xt<4;Xt++){let bA=(Rt-Ze.power)*152-Ze.speed*21;Ze.speed+=bA*we*.25,Ze.power+=Ze.speed*we*.25}if(ge&&(Ze.speed=Ze.power=0),Math.abs(Ze.power-Rt)+Math.abs(Ze.speed)>.002&&!ge&&(xt=!0),Ze.action)for(let Xt of Ze.action)Xt(Ze.power,K/1e3);if(Ze.sail){let Xt=E(Ze.zone)||E(Ze.landing);Ze.sail(Xt,te,ge||!1)&&(xt=!0)}}if(P(te,ge||!1)&&(xt=!0),ft.uniforms.weight.value=lt,ft.uniforms.edition.value=L,g.set(L),ft.uniforms.inkColor.value=w.value[0],ft.uniforms.tilt.value=xe,ft.uniforms.center.value=Ie,p.value.set(f[0].shade.value,f[1].shade.value,f[2].shade.value),Me(lt===0),ye(c,!!t||!xt&&!Re&&!Ce),ie){let[Ze,Et]=m(ie);s.hidden=!1;let yt=s.offsetWidth,pt=s.offsetHeight,Rt=v/Ne;if(ie.zone==="hk"){let[Qt]=m(f[0]);if(["boc","water","ridge"].includes(ie.id)){let[Xt,bA]=m(f.find(ii=>ii.id==="boc"));Ze=Xt-Rt*1.08-yt/2-10,Et=Math.max(bA+pt+18,ee*.443),Ze<yt/2+8&&(Ze=Math.max(Qt+Rt*4.93,v*.36),Et=ee*.873)}else Ze=Math.max(Qt+Rt*4.93,v*.36),Et=ee*.873}else if(ie.zone==="pit"){let[Qt,Xt]=m(f[1]);ie.id==="bridge"||ie.id==="fence"||ie.id==="pausch"?(Ze=ie.id==="bridge"?v*.395:v*.479,Et=ee*.878):(Ze=k(Qt,v*.45,v*.498),Et=Math.min(Xt-Rt*2.65,m(f.find(bA=>bA.id==="mall"))[1]-10))}else if(ie.zone==="to"){let[Qt,Xt]=m(f.find(cA=>cA.id==="cn")),bA=ie.id==="cn"?-1:1;Ze=k(Qt+bA*(yt/2+Rt*1.01),v*.687,v-yt/2-18),Et=k(Xt+22,ee*.213,ee*.32)}else ie.id==="jewelry"?(Ze+=Rt*1.84+yt/2,Et+=Rt*1.47):ie.id==="reading"?(Ze-=Rt*1.58+yt/2,Et+=Rt*1.05):ie.id==="balloon"?(Ze=v*.411,Et=ee*.342):ie.zone==="photography"?(Ze=v*.292,Et=ee*.224):ie.id==="route"?(Ze=.548*v,Et=ee*.88):ie.id==="podcast"&&(Ze-=Rt*2.03+yt/2,Et+=Rt*2.87);s.style.left=k(Ze,yt/2+12,v-yt/2-12)+"px",s.style.top=k(Et-13,pt+12,ee-12)+"px"}xt&&C()}function B(){A.clear(),Ce=!1,U(null),C()}function Z(){ve=rt=J=D=0,B()}function ne(){A.toggle(),Ce=A.full,U(null),C()}le&&(le.onchange=()=>{lt=Number(le.value),C()}),r.onclick=ne,o.onclick=Z,n.addEventListener("pointermove",K=>{if(T=!1,Re){let te=K.clientX-Re.x,we=K.clientY-Re.y;Math.hypot(te,we)>4&&(mt=!0),mt&&(ve=k(Re.a+te/v*1.47,-.18,.148),rt=k(Re.b+we/ee*.83,-.153,.223),U(null),n.style.cursor="grabbing",C());return}let De=W(K);ie&&(!De||De.zone===ie.zone)&&Math.hypot(K.clientX-ut?.x,K.clientY-ut?.y)<(ie.cars?26:4)&&De!==ie&&(De=ie),De!==ie&&(ut={x:K.clientX,y:K.clientY}),U(De,(1+nt.x)*v/2),J=nt.x,D=-nt.y,C()}),n.addEventListener("pointerdown",K=>{K.button===0&&(mt=!1,Re={x:K.clientX,y:K.clientY,a:ve,b:rt,item:ie||W(K)},n.setPointerCapture(K.pointerId))}),n.addEventListener("pointerup",K=>{if(!Re)return;let De=Re.item;Re=null,!mt&&De?(S(De),U(null),C(),e(De.destination)):(n.style.cursor="grab",C())}),n.addEventListener("pointercancel",()=>{Re=null,U(null)}),n.addEventListener("pointerleave",()=>{Re||(J=D=0,U(null),C())}),n.addEventListener("keydown",K=>{if(K.key==="Escape"){Z();return}if(K.key==="Enter"&&ie){e(ie.destination);return}if(["ArrowLeft","ArrowRight"].includes(K.key)){K.preventDefault();let De=f.filter(we=>we.name&&!we.terrain).sort((we,ge)=>m(we)[0]-m(ge)[0]),te=K.key==="ArrowRight"?1:-1;T=!0,U(De[ie?(De.indexOf(ie)+te+De.length)%De.length:te>0?0:De.length-1])}}),n.addEventListener("blur",()=>{T&&U(null)});for(let K of document.querySelectorAll("[data-object]")){let De=f.find(te=>te.id===K.dataset.object);for(let te of["pointerenter","focus"])K.addEventListener(te,()=>U(De));for(let te of["pointerleave","blur"])K.addEventListener(te,()=>U(null))}window.addEventListener("blur",()=>{Re=null,J=D=0,U(null),C()}),Fe.addEventListener("change",C);let oe=new ResizeObserver(N),Ee=new IntersectionObserver(K=>{R=K[K.length-1].isIntersecting,R?C():(U(null),J=D=0)});oe.observe(i),Ee.observe(n),n.addEventListener("webglcontextlost",()=>{z=!0,cancelAnimationFrame(Qe),oe.disconnect(),Ee.disconnect()},{once:!0}),N();function qe(K){for(let De of d)De.forEach((te,we)=>te.forEach(ge=>ge.visible=we===K));C()}function Oe(K,De=L,te=!1,we=.754,ge=!1,me){let ue=f.find(Ue=>Ue.id===K);if(!ue)return;let We=!!ue.footprint,xe=ue.root.position.clone(),Je=We?5.13:K==="hk"?14.33:K==="to"?14.25:11.43;xe.y=ue.stage||K==="balloon"?xe.y:We?.334:K==="hk"?2.97:K==="to"?2.57:1.48,K==="portrait"&&(Je=1.535,xe.set(.005,1.1,0)),K==="podcast"&&(Je=4.657,xe.y=.461);let it=q.position.clone();if(K==="photography"&&(Je=9.03,q.position.copy(xe).add(new Y(-3.072,.757,-1.632)),xe.x-=.331,xe.y=1.135),ue.stage){let[Ue,wt,xt,Ze]=ue.stage;xe.add(new Y(Ue,wt+Ze*.49,xt)),Je={rome:3.26,paris:5.35,beijing:2.66,nyc:3.92,tokyo:5.4}[K]}K==="balloon"&&(Je=4.19,xe.y+=1.24),K==="skywalk"&&(Je=6.979,xe.x-=.35,xe.y=2.238),K==="fence"&&(Je=3.72,xe.y=.213),K==="ferry"&&(Je=3.62,xe.y=.397);let _e=Je*we,ct=ge?new uA(22.8,1/we,.063,109):new Tn(-Je/2,Je/2,_e/2,-_e/2,1,109),gt=u.rotation.y;u.rotation.y=0;let st=ue.stage?K==="rome"?.49:K==="beijing"?.245:.122:K==="balloon"?.17:K==="photography"?.442:K==="portrait"?.105:K==="fence"?.122:K==="skywalk"?.164:K==="ferry"?.245:K==="podcast"?.251:We?.349:.468;ct.position.copy(xe).add(new Y(0,44*Math.sin(st),44*Math.cos(st))),ge?(ct.position.copy(xe).add(new Y(-2.322,.584,2.073)),ct.lookAt(xe.x-.713,xe.y-.096,xe.z+.149),se.position.y=.066):ct.lookAt(xe),ct.updateMatrixWorld();let tt=f.map(Ue=>Ue.shade.value),I=Q.map(Ue=>Ue.progress);for(let Ue of f){let wt=K==="photography"&&Ue.id==="balloon";if(Ue.isolate?.(K===Ue.id),Ue.root.visible=Ue.arrival?!1:wt?!0:ue.stage||K==="balloon"?Ue===ue:K==="portrait"?Ue.id==="portrait":K==="fence"?Ue.id==="fence":K==="skywalk"?Ue.id==="skywalk":K==="ferry"?Ue.id==="ferry":Ue.zone===ue.zone||!We&&Ue.id==="route",Ue.shade.value=!te&&(wt||Ue.zone===ue.zone||ft.uniforms.cutout.value&&Ue.id==="route")?1:0,Ue.action)for(let xt of Ue.action)xt(0,0);Ue.life?.(0,0),Ue.drive?.(0)}for(let Ue of u.children)Ue.isMesh&&(Ue.visible=!1);l.add(y.target),y.target.position.copy(xe),y.position.copy(xe).add(new Y(-9,18,5));let H=ge?2.25:K==="photography"?4.6:ue.stage||K==="balloon"?2.78:K==="portrait"?1:We?3.19:8;Object.assign(y.shadow.camera,{left:-H,right:H,bottom:-H,top:H}),y.shadow.camera.updateProjectionMatrix(),y.shadow.intensity=.31,y.shadow.radius=4,y.shadow.normalBias=.005;let j=a.getPixelRatio(),_=n.width,G=n.height,Ne=Math.min(2304,Math.max(1120,Math.ceil(v*2))),$e=Math.round(Ne*we);a.setDrawingBufferSize(Ne,$e,1),fe.setSize(Ne,$e);let Xe=ft.uniforms;Xe.pxSize.value.set(1/Ne,1/$e),Xe.extent.value.set(Je,_e),Xe.center.value=.5,Xe.tilt.value=ge?-.1:st,Xe.edition.value=De,Xe.weight.value=lt,g.set(De),Xe.inkColor.value=w.value[0],p.value.set(f[0].shade.value,f[1].shade.value,f[2].shade.value),Me(!1);let Ge=document.createElement("canvas");Ge.width=Ne,Ge.height=$e;let dt=Ge.getContext("2d");ye(ct,te),dt.drawImage(n,0,0),f.forEach((Ue,wt)=>{Ue.isolate?.(!1),Ue.root.visible=Ue.id!=="portrait",Ue.shade.value=tt[wt]}),Q.forEach((Ue,wt)=>Ue.drive(I[wt]));for(let Ue of u.children)Ue.isMesh&&(Ue.visible=!0);return ge&&(se.position.y=-.885),q.position.copy(it),u.rotation.y=gt,y.target.position.set(0,0,0),y.position.set(-9,18,5),Object.assign(y.shadow.camera,{left:-18,right:18,bottom:-15,top:15}),y.shadow.camera.updateProjectionMatrix(),y.shadow.intensity=.42,y.shadow.radius=3.4,y.shadow.normalBias=.015,a.setDrawingBufferSize(v,ee,j),fe.setSize(_,G),Xe.pxSize.value.set(1/_,1/G),cancelAnimationFrame(Qe),ze=0,X(performance.now()),Ge}return{closeUp:Oe,setCharacter:qe,setPaint(K,De){if(L=K,De){B();for(let te of f)te.shade.value=0}else C()},preview(K){be=K,C()}}}var bs={w:2660,h:1496,hits:"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3wIZ4gIASgMaTQMAAAAA3gIZ4wIASgMaTgMAAAAA3gIZ4wIASQMaTgMAAAAA3gIZ4wIASQMaTwMAAAAA3gIZ4wIASQMaTwMAAAAA3gIZ4wIASQMaTwMAAAAA3gIZ5AIASQMaTwMAAAAA3gIZ5AIASQMaTwMAAAAA3gIZ5AIASQMaTwMAAAAA3QIZ5AIASQMaTwMAAAAA3QIZ5AIASQMaTwMAAAAA3QIZ5AIASQMaTwMAAAAA3AIZ5QIASAMaTwMAAAAA3AIZ5QIASAMaUAMAAAAA3AIZ5QIASAMaUAMAAAAA3AIZ5gIASAMaUAMAAAAA3AIZ5gIASAMaUAMAAAAA2wIZ5gIASAMaUAMAAAAA2wIZ5gIASAMaUAMAAAAA3AIZ5QIASAMaUAMAAAAA3AIZ5QIASAMaUAMAAAAA3AIZ5QIASAMaUAMAAAAA3AIZ5QIARwMaUAMAAAAA3AIZ5QIARwMaUQMAAAAA3AIZ5QIARwMaUQMAAAAA3AIZ5QIARwMaUQMAAAAA3AIZ5gIARwMaUQMAAAAA3AIZ5gIARwMaUQMAAAAA3AIZ5gIARwMaUQMAAAAA2wIZ5gIARwMaUQMAAAAASgIeWgIA2wIZ5gIACQMbCgMARwMaUQMAAAAARgIeXgIA2wIZ5gIACAMbCgMARwMaUQMAAAAARAIeYQIA2wIZ5gIABwMbCgMARgMaUQMAAAAAQgIeYwIA2wIZ5gIABgMbCwMARgMaUgMAAAAAQAIeZQIA2wIZ5gIABgMbCwMARgMaUgMAAAAAPgIeZgIA2wIZ5gIABgMbCwMALAMYLgMARgMaUgMAAAAAPQIeaAIA2wIZ5wIABgMbDAMAKgMYLgMARgMaUgMAAAAAPAIeaQIA2wIZ5wIABQMbDQMAJwMYLgMARgMaUgMAAAAAOwIeagIA2wIZ5wIABAMbDQMAJQMYLgMARgMaUgMAAAAAOgIeawIA2gIZ5wIABAMbDQMAIgMYLgMARgMaUgMAAAAAOQIebAIA2gIZ5wIABQMbDAMAIAMYLgMARgMaUgMAAAAAOAIebQIA2gIZ5wIABwMbCgMAHQMYLgMARgMaUgMAAAAANwIebgIA2gIZ5wIABwMbCwMAGgMYLgMARgMaUgMAAAAANwIebwIA2gIZ5wIABwMbCwMAEgMbEwMAFgMbFwMAGAMYLgMARQMaUgMAAAAANgIebwIA2gIZ5wIABwMbCwMADgMbDwMAEwMbFAMAFQMYLgMARQMaUwMAAAAANQIecAIA2gIZ5wIABwMbDAMADwMbEQMAEwMYLgMARQMaUwMAAAAANQIecAIA2gIZ6AIACAMbDAMAEAMYLgMARQMaUwMAAAAANQIecQIA2gIZ6AIACAMbDAMADgMYLgMARQMaUwMAAAAANAIecQIA2gIZ6AIACQMbCwMYLgMARQMaUwMAAAAANAIecQIA2QIZ6AIACAMYLgMARQMaUwMAAAAANAIecgIA2QIZ6AIABgMYLgMARQMaUwMAAAAAMwIecgIA2QIZ6AIAAwMYLwMARQMaUwMAAAAAMwIecgIA2QIZ6AIAAQMYLwMARQMaUwMAAAAALAIecwIA2QIZ6AIA/gIYLwMARAMaUwMAAAAALAIecwIA2QIZ6AIA/AIYLwMARAMaVAMAAAAALAIecwIA2QIZ6AIA+QIYLwMARAMaVAMAAAAALAIeeQIA2QIZ6QIA9gIYLwMARAMaVAMAAAAALAIeeQIA2QIZ6QIA9AIYLwMARAMaVAMAAAAALAIeeQIA2QIZ6QIA8QIYLwMAQwMaVAMAAAAALAIeeQIA2AIZ6QIA7wIYLwMAQwMaWgMAAAAALAIeeQIA2AIZ6QIA7AIYLwMAQgMaWgMAAAAALAIeeQIA2AIZ6QIA6gIYLwMAQQMaWgMAAAAALAIeeQIA2AIZ6QIYLwMAQQMaWgMAAAAALAIeeQIA2AIZ6QIYLwMAQAMaWgMAAAAALAIeeQIA2AIZ6QIA6gIYLwMAQAMaWgMAAAAALAIeeQIA2AIZ6gIYLwMAPwMaWgMAAAAALAIeeQIA1wIZ6gIYLwMAPgMaWgMAAAAALAIeeQIA1wIZ6gIYLwMAPgMaWQMA/wMRAAQAAAAALAIeeQIA1wIZ6gIYLwMAPgMaWAMA/wMRAAQAAAAAKwIeeQIA1gIZ6gIYLwMAPgMaWAMA/wMRAQQAAAAAKwIeeQIA1AIZ6gIYLwMAPgMaVwMA/wMRAQQAAAAAKwIeeQIA1AIZ6gIYPQMAPgMaVwMA/wMRAQQAAAAAKwIeeAIA1AIZ6gIYPQMAPgMaVwMA/wMRAQQAAAAAKwIeeAIA1AIZ6gIYPQMAPgMaVwMA/wMRAQQAAAAAKwIeeAIA1AIZ6gIYPQMAQAMaVwMA/wMRAQQAAAAAKwIeeAIA1AIZ6gIYPQMAQAMaWAMA/wMRAQQAAAAAKwIeeAIA1AIZ6gIYPQMAQAMaWAMA/wMRAQQAAAAAKwIeeAIA1AIZ6gIYPQMAPwMaWAMA/wMRAQQAAAAAKwIeeAIA0wIZ6gIYPQMAPwMaWQMA/wMRAQQAAAAAKwIeeAIA0wIZ6AIc6gIYPQMAPwMaWQMA/wMRAQQAAAAAKwIeeAIA0gIZ4gIc6gIYPQMAPwMaWQMA/wMRAQQAAAAAKwIeeAIA0gIZ3QIc6gIYPQMAPgMaWgMA/wMRAQQAAAAAKwIeeAIA0QIZ1wIc6gIYPQMAPgMaWgMA/wMRAQQAAAAAKwIeeAIA0QIc6gIYPQMAPgMaWgMA/wMRAQQAAAAAKwIeeAIAzAIc6gIYPQMaWwMA/wMRAQQAAAAAKgIeeAIAxgIc6wIYPQMaWwMA/wMRAQQAAAAAKgIeeAIAwAIc6wIYPQMaWwMA/wMRAQQAAAAAKgIeeAIAugIc6wIYPQMaXAMA/wMRAQQAAAAAKgIedwIAtQIc6wIYPQMaXAMA/wMRAQQAAAAAKgIedwIArwIc6wIYPQMaXAMA/wMRAQQAAAAAKgIedwIAqQIc6wIYPQMaXQMA/wMRAQQAAAAAKgIedwIApAIc6wIYPQMaXQMA/wMRAQQAAAAAKgIedwIAngIc6wIYPQMaXQMA/wMRAQQAAAAAKgIedwIAmgIc6wIYPQMaXgMA/wMRAQQAAAAAKgIedwIAmQIYmgIc6wIYPQMaXgMA/wMRAQQAAAAAKgIedwIAjQIYjgIAlwIYmgIc6wIYPQMaXgMA/wMRAQQAAAAAKgIedwIAiwIYjgIAlQIYmgIc6wIYPQMaXwMA/wMRAQQAAAAAKgIedwIAgAIYggIAiQIYjgIAkwIYmgIc6wIYPQMaYAMA/wMRAQQAAAAAKgIedwIAfgIYggIAhwIYjgIAkQIYmgIc6wIYPQMaYQMA/wMRAQQAAAAAKgIedwIAfAIYggIAhQIYjgIAjwIYmgIc6wIYPQMaRQMYTgMaYgMA/gMRAQQAAAAAKgIedwIAegIYggIAgwIYmgIc6wIYPQMaRAMYUAMaVQMYWAMaYwMA/gMRAQQAAAAAKQIedwIAeAIYmgIc6wIYPQMaRAMYUAMaVQMYXAMaZAMA/gMRAQQAAAAAKQIedwIYmgIc6wIYPQMaQwMYUAMaVgMYXQMaZQMYZgMA/gMRAgQAAAAAKQIedwIYmgIc6wIYPQMaQwMYUAMaVgMYXgMaZgMYawMA/gMRAgQAAAAAKQIedgIYmgIc6wIYPQMaQgMYUAMaVgMYXwMaZwMdaAMYcAMA/QMRAwQAAAAAKQIedgIYmgIc6wIYPQMaPwMYUAMaVgMYXwMaZQMdaQMYcwMA/QMRAwQAAAAAKQIedgIYmgIc6wIYPQMaPwMYUQMaVwMYYAMaZQMdaQMYdwMA/QMRAwQAAAAAKQIedgIYmgIc7AIYPQMaPgMYUQMaVwMYYQMaZQMdaQMaagMYeQMA/QMRAwQAAAAAKQIedgIYmgIc7AIYPQMaPgMYUQMaVwMYYQMaZQMdagMaawMYfAMA/AMRBAQAAAAAKQIedgIYmgIc7AIYUQMaWAMYYgMaZQMdagMYfgMA+wMRBQQAAAAAKQIedgIYmgIc7AIYUQMaWAMYYwMaZAMdagMYfwMA+wMRBQQAAAAAKQIedgIYmgIc7AIYUgMaWAMYYAMdbgMYgQMA+wMRBQQAAAAAKQIedgIYmgIc7AIYUgMaWQMYXQMdcQMYggMA+wMRBQQAAAAAKQIedgIYmgIc7AIYUgMaWQMYWwMdcwMYhgMA+wMRBQQAAAAAKQIedgIYmgIc7AIYUgMaWQMYWgMddAMYhwMA+wMRBQQAAAAAKQIedgIYmgIc7AIYUgMaWQMddQMYiAMA/AMRBAQAAAAAKQIedgIYmgIc7AIYUgMaWQMddgMYiAMA/QMRAwQAAAAAKAIedgIYmgIc7AIYUwMaWAMddgMYiQMA/QMRAwQAAAAAKAIedgIYmgIc7AIYUwMaWAMddgMYiQMA/QMRAwQAAAAAKAIedgIYmgIc7AIYUwMaWAMddgMYiQMA/QMRAwQAAAAAKAIedQIYmgIc7AIYUwMaWAMddgMYiQMA/QMRAwQAAAAAKAIedQIYmgIc7AIYUwMaVwMddwMYigMA/QMRAwQAAAAAKAIedQIYmgIc7AIYVAMaVgMdeAMYigMA/QMRAwQAAAAAKAIedQIYmgIc7AIYVAMaVQMdeQMYigMA/QMRAwQAAAAAKAIedQIYmgIc7AIYVAMdegMYigMA/QMRAwQAAAAAKAIedQIYmgIc7AIYVAMdegMYigMAjQMYjwMA/QMRAwQAAAAAKAIedQIYmgIc7AIYVAMdewMYigMAjAMYkAMA/QMRAwQAAAAAKAIedQIYmgIc7AIYVAMdewMYigMAiwMYkQMA/QMRAwQAAAAAKAIedQIYmgIc7QIYVAMdegMYkQMA/QMRAwQAAAAAKAIedQIYmgIc7QIYUwMdfAMYkQMA/QMRAwQAAAAAJwIYKAIedQIYmgIc7QIYUgMdfQMYkgMA/QMRAwQAAAAAJgIYKAIedQIYmgIc7QIYUQMdfQMYkgMA/QMRAwQAAAAAJgIYKAIedQIYmgIc7QIYUAMdfgMYkgMA/QMRAwQAAAAAJgIYJwIedQIYmgIc7QIYUAMdfgMYkgMA/QMRAwQAAAAAJAIYJwIedQIYmgIc7QIYUAMdfwMYkgMA/QMRAwQAAAAAIQIYJwIedQIYmgIc7QIYUAMdfwMYkQMA/QMRAwQAAAAAHwIYJwIedAIYmgIc7QIYUAMdfwMYkQMA/QMRAwQAAAAAHQIYJwIedAIYmgIc7QIYUQMdfgMYkgMA/QMRAwQAAAAAGwIYJwIedAIYmgIc7QIYUQMdgAMYkwMA/QMRAwQAAAAAGQIYJwIedAIYmgIc7QIYUgMdggMYlAMA/QMRAwQAAAAAFwIYJwIedAIYmgIc7QIYUgMdhAMYlQMA/QMRAwQAAAAAFQIYJwIedAIYmgIc7QIYUgMdhQMYlwMA/QMRAwQAAAAAEwIYJwIedAIYmgIc7QIYSAMdSQMYUwMdhgMYmAMA/QMRAwQAAAAAEQIYJwIedAIYmgIc7QIYRwMdSQMYUwMdiAMYmQMA/QMRAwQAAAAADgIYJwIedAIYmgIc7QIYRgMdSQMYVAMdiQMYmgMA/QMRAwQAAAAADAIYJwIedAIYmgIc7QIYRQMdSQMYVAMdiQMYmwMA+gMRBgQAAAAACgIYJwIedAIYmgIc7QIYQwMdSQMYVAMdigMYnAMA9wMRCQQAAAAACAIYJwIedAIYmgIc7QIYQgMdSQMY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AAAAswAF5AAA8AAECAEHJAEENQEIfAEXmwEABgICCwIOLAICMwINNgIJcwICwAIJ1AIKLAMOOwMAhQMDwgMW5AMDmwQAAAAAswAF5AAA8AAECQEHJAEENQEIfAEXmgEABQICCwIOKwICNAINNwIJcwICwAIJ1QIKLAMOOwMAhgMDwgMW5AMDmQQAAAAAswAF5AAA8AAECgEHJAEELgEILwEENQEIfAEXmgEABAICCwIOIwICJAIOKAICNAINNwIJcwICwAIJ1QIKKwMOOwMAhwMDwgMW5QMDmAQAAAAAswAF5AAA7wAECwEHJAEELQEIMQEENQEIfAEXiQEAigEXmQEAAwICCwIOIgICJQIOJwICNAINNwIJcwICwAIJ1QIKKwMOOwMAiAMPiQMDwgMW5QMDlwQAAAAAswAF5AAA7QAEDAEHJAEELAEIfAEXfwEAgQEXhwEAigEXmAEAAgICCwIOIgICJQIOJwICNQINNwIJcwICwAIJ1QIKKgMOOwMAhgMPigMDwgMW5gMDlQQAAAAAswAF5AAA7AAEDQEHJAEEKwEIfAEXfQEAgwEXhAEAigEXmAEAAgICCwIOEwIQFAIOIgICJQIOJwICNQINOAIJcwICwAIJ1QIKKgMOOgMAhAMPiwMDwgMW5gMDkwQAAAAAswAF5AAA6wAEDgEHHgEEIQEHIgEEKwEIfAEAigEXlwEAAQICCwIODwIQFQIOIgICJQIOJwICNQINOAIJcwICwAIJ1QIKKgMOOgMAgQMPjAMDwgMW5wMDkgQAAAAAswAF5AAA6QAEDwEHGgEEKgEIfAEAigEXlgEAAAICCwIODgIQFgIOIQICJQIOJwICNgINOAIJPgICPwIJcwICwAIJ1QIKKAMOOQMKOgMAfwMPjgMDwgMW5wMDkAQAAAAAswAF5AAA6AAEEAEHFgEEKQEIfAEAigEXlgEA/wECCwIODgIQFwIOIQICJQIOJwICNgINOQICQAIJcwICwAIJ1QIKKQMOOQMKOgMAfQMPjwMDwgMW5wMDjgQAAAAAswAF5AAA5gAEEQEHFgEEKAEIfAEAigEXlQEA/gECCwIODQIQFwIOIAICJQIOJwICNgINOgICQAIJRAINRwIJcwICwAIJ1QIKKQMOOAMKOgMAewMPkAMDwgMW5wMDjAQAAAAAswAF5AAA5QAEJwEIfAEAigEXlAEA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",points:[{id:"hk",zone:"hk",name:"Hong Kong",location:"Architecture",color:11195622,destination:"hk",terrain:!0,position:[583,869]},{id:"pit",zone:"pit",name:"Pittsburgh",location:"Carnegie Mellon",color:16706221,destination:"pit",terrain:!0,position:[1350,692]},{id:"to",zone:"to",name:"Toronto",location:"Product design",color:16699067,destination:"to",terrain:!0,position:[2081,546]},{id:"ridge",zone:"hk",name:"The hillside",location:"Hong Kong",color:11195622,destination:"pixel",position:[586,785]},{id:"boc",zone:"hk",name:"Bank of China Tower",location:"Central, Hong Kong",color:11195622,destination:"hk",position:[406,583]},{id:"ferry",zone:"hk",name:"Star Ferry",location:"Victoria Harbour",color:10866617,destination:"ferry",position:[388,1075]},{id:"water",zone:"hk",name:"New Asia Water Tower",location:"CUHK, Hong Kong",color:10866617,destination:"hk",position:[554,661]},{id:"studio",zone:"hk",name:"Architecture studio",location:"CUHK, Hong Kong",color:11195622,destination:"hk",position:[688,923]},{id:"mall",zone:"pit",name:"Hamerschlag Hall",location:"Carnegie Mellon",color:16706221,destination:"pit",position:[1278,515]},{id:"gates",zone:"pit",name:"Gates & Hillman Centers",location:"Carnegie Mellon",color:15189728,destination:"pit",position:[1540,680]},{id:"pausch",zone:"pit",name:"Randy Pausch Bridge",location:"Carnegie Mellon",color:16629969,destination:"pit",position:[1410,783]},{id:"fence",zone:"pit",name:"The Fence",location:"Carnegie Mellon",color:16419196,destination:"fence",position:[1339,928]},{id:"skywalk",zone:"pit",name:"Walking to the Sky",location:"Carnegie Mellon",color:11195622,destination:"skywalk",position:[1101,757]},{id:"grove",zone:"pit",name:"Campus walks",location:"Pittsburgh",color:11521689,destination:"pit",position:[1123,802]},{id:"route",zone:"route",name:"Three cities, one route",location:"The places I\u2019ve lived",color:11195622,destination:"about",position:[1741,886]},{id:"bridge",zone:"pit",name:"The yellow bridges",location:"Pittsburgh",color:16706221,destination:"pit",position:[967,924]},{id:"cn",zone:"to",name:"CN Tower",location:"Toronto",color:16629969,destination:"to",position:[2047,374]},{id:"maples",zone:"to",name:"Maple grove",location:"Toronto",color:16699067,destination:"build",position:[2215,614]},{id:"city",zone:"to",name:"Toronto",location:"Ontario, Canada",color:11195622,destination:"to",position:[1930,504]},{id:"ding",zone:"hk",name:"Ding ding",location:"Hong Kong",color:7518883,destination:"pixel",position:[556,1099]},{id:"ttc",zone:"to",name:"TTC streetcar",location:"Toronto",color:16419196,destination:"work",position:[2108,791]},{id:"jewelry",zone:"jewelry",name:"Jewelry studio",location:"Making by hand",color:16629969,destination:"jewelry",position:[2232,1062]},{id:"reading",zone:"reading",name:"Reading & writing",location:"Books and papers",color:15189728,destination:"reading",position:[822,534]},{id:"photography",zone:"photography",name:"Travel & photography",location:"Five places, one camera",color:10866617,destination:"photography",position:[1580,282]},{id:"paris",zone:"photography",name:"Eiffel Tower",location:"Paris",color:15639673,destination:"photography",position:[1473,128]},{id:"tokyo",zone:"photography",name:"Tokyo Tower",location:"Tokyo",color:16744550,destination:"photography",position:[1687,128]},{id:"nyc",zone:"photography",name:"Statue of Liberty",location:"New York",color:8898487,destination:"photography",position:[1581,187]},{id:"rome",zone:"photography",name:"Colosseum",location:"Rome",color:16556407,destination:"photography",position:[1424,365]},{id:"beijing",zone:"photography",name:"Temple of Heaven",location:"Beijing",color:4816832,destination:"photography",position:[1742,335]},{id:"balloon",zone:"photography",name:"Up in the air",location:"Travel & photography",color:16419196,destination:"photography",position:[1181,173]},{id:"podcast",zone:"podcast",name:"HCI Insiders",location:"Podcast studio",color:16095608,destination:"podcast",position:[1656,1077]}],trips:[{sprite:{x:1058,y:500,w:68,h:35,src:"palette-assets/2/trip-0.webp?v=0e760604d5eb"},points:[[928,651],[933,647],[937,643],[942,638],[946,634],[951,630],[955,626],[960,621],[964,617],[969,613],[973,609],[978,605],[982,601],[987,597],[991,593],[996,589],[1001,585],[1005,581],[1010,577],[1014,573],[1019,570],[1023,566],[1028,562],[1033,559],[1037,555],[1042,552],[1047,548],[1051,545],[1056,542],[1060,539],[1065,536],[1070,533],[1074,530],[1079,527],[1084,524],[1089,522],[1093,519],[1098,516],[1103,514],[1107,512],[1112,509],[1117,507],[1122,505],[1126,503],[1131,501],[1136,499],[1141,497],[1146,496],[1151,494],[1155,492],[1160,491],[1165,489],[1170,488],[1175,487],[1180,485],[1185,484],[1189,483],[1194,482],[1199,481],[1204,480],[1209,480],[1214,479],[1219,478],[1224,477],[1229,477],[1234,476],[1239,476],[1244,475],[1249,475],[1254,474],[1259,474],[1264,473],[1269,473],[1273,473],[1278,473],[1283,472],[1288,472],[1293,472],[1298,472],[1303,471],[1308,471]],x:1097,y:517,from:.173,to:.827,rest:.461,period:7.6,zone:"photography",landing:"reading"},{sprite:{x:1701,y:601,w:13,h:13,src:"palette-assets/2/trip-1.webp?v=8fdd29bd4c54"},points:[[1782,723],[1779,720],[1777,717],[1775,714],[1773,711],[1770,708],[1768,705],[1766,702],[1764,699],[1761,696],[1759,693],[1757,690],[1755,687],[1753,684],[1751,681],[1749,678],[1747,675],[1744,672],[1743,670],[1741,667],[1739,664],[1737,661],[1735,658],[1733,655],[1731,653],[1730,650],[1728,647],[1726,644],[1725,642],[1723,639],[1721,636],[1720,634],[1718,631],[1717,628],[1716,626],[1714,623],[1713,621],[1712,618],[1711,616],[1710,613],[1709,611],[1708,608],[1707,606],[1706,603],[1705,601],[1704,599],[1703,596],[1703,594],[1702,592],[1701,589],[1701,587],[1700,585],[1700,583],[1699,580],[1699,578],[1698,576],[1698,574],[1698,572],[1697,569],[1697,567],[1697,565],[1697,563],[1697,561],[1697,559],[1697,557],[1697,555],[1697,553],[1697,551],[1697,549],[1697,547],[1697,545],[1697,543],[1697,541],[1697,539],[1697,537],[1697,535],[1698,533],[1698,531],[1698,529],[1698,527],[1698,525]],x:1707,y:608,from:.143,to:.89,rest:.515,period:5.5,zone:"photography",landing:"to"},{sprite:{x:1903,y:1022,w:104,h:88,src:"palette-assets/2/trip-2.webp?v=bb4abd6c8189"},points:[[1973,940],[1972,944],[1970,948],[1969,952],[1968,956],[1966,961],[1965,965],[1963,969],[1962,973],[1961,977],[1959,981],[1958,985],[1957,989],[1956,994],[1955,998],[1954,1002],[1953,1006],[1952,1010],[1952,1014],[1951,1018],[1950,1022],[1950,1026],[1950,1030],[1949,1034],[1949,1038],[1949,1042],[1949,1046],[1949,1050],[1950,1054],[1950,1058],[1951,1061],[1951,1065],[1952,1069],[1953,1073],[1954,1077],[1955,1081],[1956,1084],[1958,1088],[1959,1092],[1961,1096],[1963,1099],[1965,1103],[1967,1107],[1969,1110],[1972,1114],[1974,1117],[1977,1121],[1979,1125],[1982,1128],[1985,1132],[1988,1135],[1991,1139],[1995,1142],[1998,1146],[2002,1149],[2006,1153],[2009,1156],[2013,1159],[2017,1163],[2021,1166],[2026,1170],[2030,1173],[2034,1176],[2039,1180],[2043,1183],[2048,1186],[2053,1190],[2057,1193],[2062,1196],[2067,1199],[2072,1203],[2077,1206],[2082,1209],[2087,1212],[2092,1216],[2098,1219],[2103,1222],[2108,1225],[2113,1229],[2118,1232],[2124,1235]],x:1961,y:1096,from:.326,to:.813,rest:.489,period:7.4,zone:"jewelry",landing:"to"},{sprite:{x:731,y:803,w:78,h:50,src:"palette-assets/2/trip-3.webp?v=aa74d3a74fc9"},points:[[653,894],[657,892],[661,890],[666,888],[670,886],[674,884],[679,882],[683,880],[687,879],[691,877],[696,875],[700,873],[704,871],[708,869],[712,868],[716,866],[720,864],[724,862],[728,861],[732,859],[736,857],[739,855],[743,854],[747,852],[750,850],[754,848],[757,847],[761,845],[764,843],[767,841],[770,840],[773,838],[776,836],[779,834],[782,832],[785,830],[788,828],[790,826],[793,824],[795,822],[798,820],[800,818],[802,816],[804,814],[806,812],[808,809],[810,807],[812,805],[814,802],[816,800],[817,798],[819,795],[820,793],[822,790],[823,787],[824,785],[825,782],[827,779],[828,776],[829,774],[830,771],[831,768],[831,765],[832,762],[833,759],[834,756],[834,752],[835,749],[836,746],[836,743],[837,739],[837,736],[838,732],[838,729],[838,726],[839,722],[839,718],[840,715],[840,711],[840,708],[841,704]],x:784,y:831,from:.193,to:.637,rest:.435,period:5.2,zone:"reading",landing:"hk"}],detail:{portrait:"palette-assets/2/detail-portrait.webp?v=2307e0f34cfb",hk:"palette-assets/2/detail-hk.webp?v=d92de7c3008f",pit:"palette-assets/2/detail-pit.webp?v=8a0b6623980f",to:"palette-assets/2/detail-to.webp?v=c004020b7cbb",ferry:"palette-assets/2/detail-ferry.webp?v=bfccbe0fe9a9",fence:"palette-assets/2/detail-fence.webp?v=31c77c4bd794",skywalk:"palette-assets/2/detail-skywalk.webp?v=f1d98d768f13",reading:"palette-assets/2/detail-reading.webp?v=73716e8975a6",podcast:"palette-assets/2/detail-podcast.webp?v=35984bc3fb8a",jewelry:"palette-assets/2/detail-jewelry.webp?v=44fa0b515bac",photography:"palette-assets/2/detail-photography.webp?v=ad80827ed42f",paris:"palette-assets/2/detail-paris.webp?v=e8e7170a9a3f",nyc:"palette-assets/2/detail-nyc.webp?v=d94ec99d9fc0",rome:"palette-assets/2/detail-rome.webp?v=2249a60a98ef",tokyo:"palette-assets/2/detail-tokyo.webp?v=af954799c03d",beijing:"palette-assets/2/detail-beijing.webp?v=72019126993c",balloon:"palette-assets/2/detail-balloon.webp?v=fa0a856fad52"},plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/2/hk.webp?v=8aaeb7731c93"},pit:{x:753,y:501,w:1074,h:726,src:"palette-assets/2/pit.webp?v=f240ff153644"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/2/to.webp?v=168e85a4cee5"},route:{x:477,y:753,w:1926,h:474,src:"palette-assets/2/route.webp?v=e4f64e7ff0a8"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/2/jewelry.webp?v=1730d78b1d3f"},reading:{x:681,y:465,w:630,h:426,src:"palette-assets/2/reading.webp?v=afcb77a5a8c9"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/2/photography.webp?v=6d064d6d9e53"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/2/podcast.webp?v=27939fb2cd7e"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/2/all.webp?v=a21ca775eda4"}},motion:{cols:12,rows:8,sheets:[{zone:"hk",x:270,y:1028,w:241,h:161,clipped:!1,src:"palette-assets/2/motion-0.webp?v=67b542f62e59"},{zone:"pit",x:1313,y:529,w:257,h:94,clipped:!1,src:"palette-assets/2/motion-1.webp?v=fa82b535b6eb"},{zone:"pit",x:1215,y:828,w:81,h:136,clipped:!1,src:"palette-assets/2/motion-2.webp?v=0e1a2d121dcd"},{zone:"to",x:2122,y:638,w:206,h:163,clipped:!1,src:"palette-assets/2/motion-3.webp?v=ed8d4d92257f"},{zone:"reading",x:848,y:537,w:53,h:78,clipped:!1,src:"palette-assets/2/motion-4.webp?v=dc5a91efeffa"},{zone:"jewelry",x:2201,y:1140,w:68,h:38,clipped:!1,src:"palette-assets/2/motion-5.webp?v=396482423487"},{zone:"podcast",x:1620,y:1032,w:77,h:23,clipped:!1,src:"palette-assets/2/motion-6.webp?v=928c9d471063"},{zone:"photography",x:1116,y:159,w:146,h:215,clipped:!1,src:"palette-assets/2/motion-7.webp?v=c33d0924f208"},{zone:"photography",x:1596,y:378,w:44,h:69,clipped:!1,src:"palette-assets/2/motion-8.webp?v=7adde0491368"},{zone:"hk",x:490,y:1002,w:291,h:203,clipped:!1,vehicle:"ding",cols:8,boxes:[[[505,1053,608,1196]],[[507,1052,609,1195]],[[509,1051,611,1195]],[[511,1051,613,1194]],[[513,1050,615,1193]],[[514,1050,617,1193]],[[516,1049,619,1192]],[[518,1048,621,1191]],[[520,1048,623,1191]],[[522,1047,625,1190]],[[524,1046,627,1189]],[[526,1046,629,1189]],[[528,1045,631,1188]],[[530,1045,633,1187]],[[532,1044,635,1187]],[[534,1044,637,1186]],[[536,1043,639,1185]],[[538,1043,641,1184]],[[540,1042,643,1184]],[[542,1042,646,1183]],[[544,1041,648,1182]],[[546,1041,650,1182]],[[548,1040,652,1181]],[[550,1040,654,1180]],[[552,1039,656,1180]],[[554,1039,658,1179]],[[556,1038,660,1179]],[[558,1038,662,1178]],[[560,1037,664,1178]],[[562,1036,666,1177]],[[564,1036,668,1177]],[[566,1035,670,1176]],[[568,1035,672,1176]],[[570,1034,674,1175]],[[572,1033,676,1174]],[[575,1033,678,1174]],[[577,1032,680,1173]],[[579,1032,682,1173]],[[581,1031,684,1172]],[[583,1031,686,1172]],[[585,1030,688,1171]],[[587,1029,690,1171]],[[589,1029,692,1170]],[[591,1028,694,1169]],[[593,1028,696,1169]],[[595,1027,699,1168]],[[597,1026,701,1168]],[[599,1026,703,1167]],[[601,1025,705,1167]],[[603,1025,707,1166]],[[605,1024,709,1165]],[[607,1023,711,1165]],[[609,1023,713,1164]],[[611,1022,715,1164]],[[613,1022,717,1163]],[[615,1021,719,1163]],[[617,1020,721,1162]],[[619,1020,723,1161]],[[621,1019,725,1161]],[[623,1019,727,1160]],[[625,1018,729,1160]],[[627,1017,731,1159]],[[629,1017,733,1158]],[[631,1016,735,1158]]],src:"palette-assets/2/motion-9.webp?v=087a3b0af4a2"},{zone:"to",x:1790,y:756,w:504,h:140,clipped:!1,vehicle:"ttc",cols:8,boxes:[[[1942,803,2012,852],[2014,801,2076,852],[2076,782,2139,848],[2139,793,2202,846],[2200,783,2274,841]],[[1939,803,2010,852],[2011,801,2073,852],[2074,782,2136,848],[2136,793,2200,846],[2197,783,2272,842]],[[1937,803,2007,852],[2009,801,2071,852],[2071,782,2134,848],[2134,793,2197,846],[2195,784,2269,842]],[[1934,803,2004,853],[2006,801,2068,852],[2068,782,2131,849],[2131,794,2194,846],[2192,785,2266,842]],[[1931,803,2002,853],[2003,801,2065,852],[2066,782,2129,849],[2129,794,2192,846],[2190,785,2264,842]],[[1929,803,1999,853],[2001,802,2062,852],[2063,782,2126,849],[2126,794,2189,846],[2187,786,2261,842]],[[1926,803,1997,853],[1998,802,2060,852],[2061,782,2123,849],[2123,794,2186,846],[2185,786,2259,843]],[[1923,803,1994,853],[1996,802,2057,852],[2058,782,2121,849],[2121,794,2184,846],[2182,787,2256,843]],[[1920,803,1992,854],[1993,802,2054,852],[2055,783,2118,849],[2118,795,2181,846],[2180,787,2253,843]],[[1918,803,1989,854],[1991,802,2052,852],[2052,783,2115,850],[2116,795,2178,847],[2177,788,2251,843]],[[1915,803,1986,854],[1988,802,2049,852],[2050,783,2113,850],[2113,795,2176,847],[2175,788,2248,843]],[[1912,803,1984,854],[1985,802,2046,852],[2047,783,2110,850],[2110,795,2173,847],[2172,788,2246,844]],[[1910,803,1981,855],[1983,802,2044,852],[2044,783,2108,850],[2108,795,2170,847],[2170,789,2243,844]],[[1907,803,1979,855],[1980,802,2041,852],[2042,783,2105,851],[2105,795,2168,847],[2167,789,2240,844]],[[1904,803,1976,855],[1977,802,2038,852],[2039,783,2102,851],[2102,795,2165,847],[2164,790,2238,844]],[[1901,803,1974,856],[1975,802,2036,852],[2036,783,2100,851],[2100,796,2162,847],[2162,790,2235,844]],[[1899,803,1971,856],[1972,802,2033,852],[2034,783,2097,851],[2097,796,2160,847],[2159,790,2232,844]],[[1896,803,1969,857],[1969,802,2030,852],[2031,784,2095,852],[2095,796,2157,847],[2157,791,2230,844]],[[1893,803,1966,857],[1967,802,2028,852],[2029,784,2092,852],[2092,796,2155,848],[2154,791,2227,845]],[[1891,803,1964,857],[1964,802,2025,852],[2026,784,2089,852],[2089,796,2152,848],[2152,791,2224,845]],[[1888,803,1961,858],[1961,802,2022,852],[2024,785,2087,852],[2087,796,2149,848],[2149,792,2222,845]],[[1885,803,1959,858],[1959,802,2020,852],[2021,785,2084,852],[2084,796,2147,848],[2146,792,2219,845]],[[1883,803,1956,859],[1956,802,2017,852],[2018,785,2081,852],[2081,796,2144,848],[2144,792,2216,845]],[[1880,803,1954,860],[1953,802,2014,852],[2016,785,2078,852],[2079,797,2141,848],[2141,792,2214,845]],[[1877,803,1951,860],[1951,802,2012,852],[2013,786,2076,852],[2076,797,2139,848],[2139,793,2211,845]],[[1875,804,1949,861],[1948,802,2009,852],[2011,786,2073,852],[2073,797,2136,849],[2136,793,2208,845]],[[1872,804,1946,861],[1945,802,2007,852],[2008,786,2070,852],[2071,797,2133,849],[2133,793,2206,846]],[[1869,804,1944,862],[1943,802,2004,853],[2006,786,2067,852],[2068,797,2131,849],[2131,793,2203,846]],[[1867,804,1941,863],[1940,802,2001,853],[2003,786,2065,852],[2065,797,2128,849],[2128,794,2200,846]],[[1864,804,1939,863],[1937,802,1999,853],[2e3,786,2062,852],[2063,797,2126,849],[2126,794,2198,846]],[[1862,805,1936,864],[1934,802,1996,853],[1998,787,2059,852],[2060,797,2123,849],[2123,794,2195,846]],[[1859,805,1934,865],[1932,802,1994,853],[1995,787,2057,852],[2057,797,2120,850],[2120,794,2192,846]],[[1857,805,1932,866],[1929,802,1991,853],[1993,787,2054,852],[2055,798,2118,850],[2118,794,2190,846]],[[1854,806,1929,867],[1926,802,1989,854],[1990,787,2051,852],[2052,798,2115,850],[2115,795,2187,846]],[[1852,806,1927,867],[1923,802,1986,854],[1987,787,2048,852],[2049,798,2113,850],[2113,795,2184,846]],[[1850,806,1924,868],[1921,802,1984,854],[1985,787,2046,852],[2047,798,2110,850],[2110,795,2182,847]],[[1847,807,1922,869],[1918,802,1981,854],[1982,787,2043,852],[2044,798,2107,851],[2107,795,2179,847]],[[1845,807,1919,870],[1915,802,1978,855],[1980,787,2040,852],[2041,798,2105,851],[2105,795,2176,847]],[[1843,807,1917,871],[1913,802,1976,855],[1977,787,2038,852],[2039,798,2102,851],[2102,795,2174,847]],[[1840,808,1915,872],[1910,802,1973,855],[1974,787,2035,852],[2036,798,2099,851],[2099,795,2171,847]],[[1838,808,1912,872],[1907,802,1971,856],[1972,787,2032,852],[2033,798,2097,852],[2097,796,2168,847]],[[1836,809,1910,873],[1904,803,1968,856],[1969,787,2030,852],[2031,799,2094,852],[2094,796,2166,847]],[[1834,810,1908,874],[1902,803,1966,857],[1966,787,2027,852],[2028,799,2092,852],[2092,796,2163,847]],[[1832,810,1905,875],[1899,803,1963,857],[1964,787,2025,852],[2026,799,2089,852],[2089,796,2160,847]],[[1829,811,1903,876],[1896,803,1961,857],[1961,787,2022,852],[2023,800,2086,852],[2086,796,2158,848]],[[1827,811,1901,877],[1893,803,1958,858],[1958,787,2019,852],[2021,800,2083,852],[2084,796,2155,848]],[[1825,812,1898,878],[1891,803,1956,858],[1956,787,2017,852],[2018,800,2081,852],[2081,796,2152,848]],[[1823,813,1896,879],[1888,803,1953,859],[1953,787,2014,852],[2015,800,2078,852],[2078,796,2150,848]],[[1821,813,1894,880],[1885,803,1951,859],[1950,787,2011,852],[2013,801,2075,852],[2076,797,2147,848]],[[1819,814,1892,881],[1883,803,1948,860],[1948,787,2009,852],[2010,801,2072,852],[2073,797,2145,848]],[[1817,815,1889,881],[1880,804,1946,861],[1945,787,2006,852],[2008,801,2070,852],[2070,797,2142,848]],[[1815,816,1887,882],[1877,804,1944,861],[1942,787,2004,852],[2005,801,2067,852],[2068,797,2139,849]],[[1813,816,1885,883],[1875,804,1941,862],[1939,787,2001,853],[2003,801,2064,852],[2065,797,2137,849]],[[1811,817,1883,884],[1872,804,1939,862],[1937,787,1998,853],[2e3,802,2062,852],[2062,797,2134,849]],[[1809,818,1881,885],[1870,804,1936,863],[1934,787,1996,853],[1997,802,2059,852],[2060,797,2131,849]],[[1807,819,1879,886],[1867,805,1934,864],[1931,787,1993,853],[1995,802,2056,852],[2057,797,2129,849]],[[1805,819,1876,887],[1865,805,1931,864],[1929,787,1991,853],[1992,802,2053,852],[2054,797,2126,850]],[[1803,820,1874,888],[1862,805,1929,865],[1926,787,1988,853],[1990,802,2051,852],[2052,797,2124,850]],[[1801,821,1872,889],[1860,806,1926,866],[1923,787,1986,854],[1987,802,2048,852],[2049,798,2121,850]],[[1799,822,1870,890],[1857,806,1924,867],[1920,787,1983,854],[1984,802,2045,852],[2046,798,2118,850]],[[1797,823,1868,891],[1855,806,1922,867],[1918,787,1981,854],[1982,802,2043,852],[2044,798,2116,850]],[[1795,824,1866,892],[1852,807,1919,868],[1915,787,1978,855],[1979,802,2040,852],[2041,798,2113,851]],[[1793,824,1864,893],[1850,807,1917,869],[1912,787,1975,855],[1977,802,2037,852],[2038,798,2110,851]],[[1791,825,1862,894],[1848,808,1915,870],[1909,787,1973,855],[1974,802,2035,852],[2035,798,2108,851]]],src:"palette-assets/2/motion-10.webp?v=6415efafd5ea"}],crossings:[[339,1092,435,1122],[342,1093,438,1123],[344,1093,441,1124],[347,1094,443,1125],[350,1095,446,1126],[352,1095,449,1127],[355,1096,451,1127],[357,1097,454,1128],[360,1097,456,1129],[362,1098,458,1130],[364,1098,460,1130],[366,1099,463,1131],[368,1100,465,1132],[370,1100,466,1133],[372,1101,468,1133],[373,1101,470,1134],[375,1102,471,1134],[376,1102,472,1135],[377,1103,473,1135],[378,1103,474,1136],[379,1103,475,1136],[379,1104,476,1136],[380,1104,476,1137],[380,1104,476,1137],[380,1104,476,1137],[380,1104,476,1137],[380,1105,476,1137],[379,1105,476,1137],[379,1105,475,1137],[378,1104,474,1136],[377,1104,473,1136],[376,1104,472,1136],[374,1104,471,1135],[373,1103,469,1135],[371,1103,468,1134],[370,1103,466,1134],[368,1102,464,1133],[366,1101,462,1132],[364,1101,460,1131],[362,1100,458,1131],[359,1099,456,1130],[357,1099,453,1129],[355,1098,451,1128],[352,1097,448,1127],[350,1096,446,1126],[347,1095,443,1125],[344,1094,441,1124],[342,1093,438,1123],[339,1092,435,1122],[337,1091,433,1122],[334,1090,430,1121],[331,1089,428,1120],[329,1088,425,1119],[326,1087,423,1118],[324,1086,420,1117],[321,1085,418,1116],[319,1084,416,1116],[317,1083,413,1115],[315,1082,411,1114],[313,1082,409,1114],[311,1081,407,1113],[309,1080,405,1113],[307,1080,404,1112],[306,1079,402,1112],[305,1079,401,1111],[303,1078,400,1111],[302,1078,399,1111],[301,1078,398,1111],[301,1078,397,1110],[300,1078,396,1110],[300,1078,396,1110],[299,1078,396,1110],[299,1078,396,1110],[299,1078,396,1110],[299,1078,396,1111],[300,1079,396,1111],[300,1079,397,1111],[301,1079,397,1111],[302,1080,398,1112],[303,1080,399,1112],[304,1081,401,1112],[306,1081,402,1113],[307,1082,404,1113],[309,1083,405,1114],[311,1083,407,1114],[312,1084,409,1115],[315,1085,411,1115],[317,1085,413,1116],[319,1086,415,1117],[321,1087,418,1117],[324,1088,420,1118],[326,1088,422,1119],[329,1089,425,1119],[331,1090,428,1120],[334,1090,430,1121],[336,1091,433,1122]]}};var Qc={"0":{plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/0/hk.webp?v=37374c241908"},pit:{x:753,y:501,w:1074,h:726,src:"palette-assets/0/pit.webp?v=cdcdb84204f7"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/0/to.webp?v=2e069882bbfa"},route:{x:477,y:753,w:1926,h:474,src:"palette-assets/0/route.webp?v=41790b82718f"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/0/jewelry.webp?v=f215f3d8599f"},reading:{x:681,y:465,w:630,h:426,src:"palette-assets/0/reading.webp?v=369343af1d23"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/0/photography.webp?v=5d44194475a7"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/0/podcast.webp?v=e764423e8d9b"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/0/all.webp?v=57ef665e53fe"}},detail:{portrait:"palette-assets/0/detail-portrait.webp?v=e81e4b5c5b9f",hk:"palette-assets/0/detail-hk.webp?v=50f0e17905f2",pit:"palette-assets/0/detail-pit.webp?v=639f4f27e61b",to:"palette-assets/0/detail-to.webp?v=87ba89fbe4dc",ferry:"palette-assets/0/detail-ferry.webp?v=2ca2d0ffab18",fence:"palette-assets/0/detail-fence.webp?v=7a21566cd707",skywalk:"palette-assets/0/detail-skywalk.webp?v=f130241d977e",reading:"palette-assets/0/detail-reading.webp?v=5de4474abd0d",podcast:"palette-assets/0/detail-podcast.webp?v=5bbf29fc6d71",jewelry:"palette-assets/0/detail-jewelry.webp?v=f2c8731dacd3",photography:"palette-assets/0/detail-photography.webp?v=0a54fd5d1899",paris:"palette-assets/0/detail-paris.webp?v=da7ead2a2ec4",nyc:"palette-assets/0/detail-nyc.webp?v=d0f766786618",rome:"palette-assets/0/detail-rome.webp?v=650a76fe62e9",tokyo:"palette-assets/0/detail-tokyo.webp?v=77ca67cadc0d",beijing:"palette-assets/0/detail-beijing.webp?v=ba0a4dc4ea5f",balloon:"palette-assets/0/detail-balloon.webp?v=2cf65f1872c8"},sprites:[{x:1058,y:500,w:68,h:35,src:"palette-assets/0/trip-0.webp?v=2300accc280b"},{x:1701,y:601,w:13,h:13,src:"palette-assets/0/trip-1.webp?v=5e5d8b8fe88d"},{x:1903,y:1022,w:104,h:88,src:"palette-assets/0/trip-2.webp?v=c27c329fda39"},{x:731,y:803,w:78,h:50,src:"palette-assets/0/trip-3.webp?v=3ef33cecb117"}],sheets:[{x:261,y:1029,w:250,h:162,src:"palette-assets/0/motion-0.webp?v=e23c0091bb45"},{x:1312,y:529,w:258,h:94,src:"palette-assets/0/motion-1.webp?v=c14e492195ca"},{x:1212,y:833,w:89,h:132,src:"palette-assets/0/motion-2.webp?v=8985461e2433"},{x:2118,y:635,w:204,h:161,src:"palette-assets/0/motion-3.webp?v=a3887d564abd"},{x:848,y:531,w:54,h:88,src:"palette-assets/0/motion-4.webp?v=be3789c0fda0"},{x:2195,y:1117,w:74,h:62,src:"palette-assets/0/motion-5.webp?v=ca14c21261c4"},{x:1624,y:1033,w:73,h:22,src:"palette-assets/0/motion-6.webp?v=b4f67708d0e5"},{x:1116,y:159,w:146,h:215,src:"palette-assets/0/motion-7.webp?v=47cee66a96bc"},{x:1605,y:378,w:35,h:67,src:"palette-assets/0/motion-8.webp?v=09ac2c42ba96"},{x:488,y:1002,w:293,h:208,src:"palette-assets/0/motion-9.webp?v=b245b3b59362"},{x:1790,y:754,w:505,h:145,src:"palette-assets/0/motion-10.webp?v=bf14361884fc"}]},"3":{plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/3/hk.webp?v=2afb87e74deb"},pit:{x:753,y:501,w:1074,h:726,src:"palette-assets/3/pit.webp?v=7c593cfd5fce"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/3/to.webp?v=6f2c0e417286"},route:{x:477,y:753,w:1926,h:474,src:"palette-assets/3/route.webp?v=3cf694cfbede"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/3/jewelry.webp?v=d1f2d2a17b53"},reading:{x:681,y:465,w:630,h:426,src:"palette-assets/3/reading.webp?v=5e8465a0492b"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/3/photography.webp?v=00ae014795bc"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/3/podcast.webp?v=4e952717d4cf"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/3/all.webp?v=32ff1a2bfe6d"}},detail:{portrait:"palette-assets/3/detail-portrait.webp?v=c542085b40b2",hk:"palette-assets/3/detail-hk.webp?v=f856922765f7",pit:"palette-assets/3/detail-pit.webp?v=30fe879fc9b7",to:"palette-assets/3/detail-to.webp?v=ada5cd1b7ed2",ferry:"palette-assets/3/detail-ferry.webp?v=f89c4194bbcd",fence:"palette-assets/3/detail-fence.webp?v=7ffbf1a87893",skywalk:"palette-assets/3/detail-skywalk.webp?v=ec8c6c177e52",reading:"palette-assets/3/detail-reading.webp?v=af53dfc8143f",podcast:"palette-assets/3/detail-podcast.webp?v=7fbd4e798bfa",jewelry:"palette-assets/3/detail-jewelry.webp?v=2d336592fd49",photography:"palette-assets/3/detail-photography.webp?v=356aef90981c",paris:"palette-assets/3/detail-paris.webp?v=f80338a396fa",nyc:"palette-assets/3/detail-nyc.webp?v=74e277cffa2c",rome:"palette-assets/3/detail-rome.webp?v=207ecccdd040",tokyo:"palette-assets/3/detail-tokyo.webp?v=efe4f16563c9",beijing:"palette-assets/3/detail-beijing.webp?v=7654afaff6fa",balloon:"palette-assets/3/detail-balloon.webp?v=dd947511cc8d"},sprites:[{x:1058,y:500,w:68,h:35,src:"palette-assets/3/trip-0.webp?v=c7f542f2c4de"},{x:1701,y:601,w:13,h:13,src:"palette-assets/3/trip-1.webp?v=9ac68e38e21a"},{x:1903,y:1022,w:104,h:88,src:"palette-assets/3/trip-2.webp?v=477501c3cb49"},{x:731,y:803,w:78,h:50,src:"palette-assets/3/trip-3.webp?v=e062bee19025"}],sheets:[{x:262,y:1028,w:249,h:164,src:"palette-assets/3/motion-0.webp?v=e348cd14817a"},{x:1312,y:529,w:258,h:94,src:"palette-assets/3/motion-1.webp?v=8b9c3f8749d0"},{x:1213,y:835,w:88,h:129,src:"palette-assets/3/motion-2.webp?v=3b8cf20631e2"},{x:2118,y:635,w:212,h:166,src:"palette-assets/3/motion-3.webp?v=badbce291a01"},{x:848,y:533,w:53,h:87,src:"palette-assets/3/motion-4.webp?v=528870f42c36"},{x:2192,y:1119,w:83,h:60,src:"palette-assets/3/motion-5.webp?v=5e61af14e281"},{x:1620,y:1033,w:77,h:22,src:"palette-assets/3/motion-6.webp?v=41174446f40b"},{x:1116,y:159,w:146,h:215,src:"palette-assets/3/motion-7.webp?v=cc05f6e150f0"},{x:1596,y:378,w:44,h:69,src:"palette-assets/3/motion-8.webp?v=9f0672677f59"},{x:488,y:1002,w:292,h:200,src:"palette-assets/3/motion-9.webp?v=9d4f018df567"},{x:1790,y:754,w:504,h:141,src:"palette-assets/3/motion-10.webp?v=d2a54665d9e2"}]},"4":{plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/4/hk.webp?v=2c58e9ac7d7e"},pit:{x:753,y:501,w:1074,h:726,src:"palette-assets/4/pit.webp?v=6ada034e0fce"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/4/to.webp?v=b45a45944446"},route:{x:477,y:753,w:1926,h:474,src:"palette-assets/4/route.webp?v=fa8e11ccee24"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/4/jewelry.webp?v=1d2c769d7374"},reading:{x:681,y:465,w:630,h:426,src:"palette-assets/4/reading.webp?v=c5c361bd03f2"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/4/photography.webp?v=b62bbddad68e"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/4/podcast.webp?v=dfd57a730a68"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/4/all.webp?v=7bf9ca923875"}},detail:{portrait:"palette-assets/4/detail-portrait.webp?v=4de284ca19f3",hk:"palette-assets/4/detail-hk.webp?v=106d54c55b2b",pit:"palette-assets/4/detail-pit.webp?v=8741f9f1591a",to:"palette-assets/4/detail-to.webp?v=63bdeab52080",ferry:"palette-assets/4/detail-ferry.webp?v=6e5bcfce9498",fence:"palette-assets/4/detail-fence.webp?v=03c2ee72b88a",skywalk:"palette-assets/4/detail-skywalk.webp?v=5500ef38a80b",reading:"palette-assets/4/detail-reading.webp?v=9ab0170421eb",podcast:"palette-assets/4/detail-podcast.webp?v=b917b9aad591",jewelry:"palette-assets/4/detail-jewelry.webp?v=06a70cce824b",photography:"palette-assets/4/detail-photography.webp?v=f51a1ce21713",paris:"palette-assets/4/detail-paris.webp?v=5b4e0f0f5309",nyc:"palette-assets/4/detail-nyc.webp?v=c4f28223953f",rome:"palette-assets/4/detail-rome.webp?v=cbee0953d7b9",tokyo:"palette-assets/4/detail-tokyo.webp?v=64a495c49d18",beijing:"palette-assets/4/detail-beijing.webp?v=59d392d118ce",balloon:"palette-assets/4/detail-balloon.webp?v=b5fa4dbcfb1f"},sprites:[{x:1058,y:500,w:68,h:35,src:"palette-assets/4/trip-0.webp?v=0f1aeb6a73bb"},{x:1701,y:601,w:13,h:13,src:"palette-assets/4/trip-1.webp?v=54638bf1fb4a"},{x:1903,y:1022,w:104,h:88,src:"palette-assets/4/trip-2.webp?v=1fc65c228a28"},{x:731,y:803,w:78,h:50,src:"palette-assets/4/trip-3.webp?v=2e91d06898fe"}],sheets:[{x:269,y:1028,w:239,h:163,src:"palette-assets/4/motion-0.webp?v=72a56972b03e"},{x:1312,y:529,w:258,h:94,src:"palette-assets/4/motion-1.webp?v=77e138f7cac1"},{x:1213,y:835,w:87,h:129,src:"palette-assets/4/motion-2.webp?v=3ae702fd4678"},{x:2120,y:636,w:208,h:164,src:"palette-assets/4/motion-3.webp?v=15651e3ead5e"},{x:848,y:533,w:53,h:86,src:"palette-assets/4/motion-4.webp?v=464458a669cc"},{x:2202,y:1122,w:73,h:57,src:"palette-assets/4/motion-5.webp?v=c5163a81e7ca"},{x:1622,y:1033,w:75,h:22,src:"palette-assets/4/motion-6.webp?v=c2f5864bc504"},{x:1116,y:159,w:146,h:215,src:"palette-assets/4/motion-7.webp?v=87706a35cb17"},{x:1601,y:378,w:39,h:69,src:"palette-assets/4/motion-8.webp?v=1ba3b1acbbdd"},{x:488,y:1002,w:289,h:198,src:"palette-assets/4/motion-9.webp?v=4ee973df38e8"},{x:1790,y:754,w:503,h:142,src:"palette-assets/4/motion-10.webp?v=3f1f5629b1ec"}]},"11":{plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/11/hk.webp?v=1d32e9eaa894"},pit:{x:753,y:501,w:1074,h:726,src:"palette-assets/11/pit.webp?v=31194d7113df"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/11/to.webp?v=ca8cebf62b5b"},route:{x:477,y:753,w:1926,h:474,src:"palette-assets/11/route.webp?v=06f0adecc9d7"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/11/jewelry.webp?v=476bacc07032"},reading:{x:681,y:465,w:630,h:426,src:"palette-assets/11/reading.webp?v=e7f27ad7834b"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/11/photography.webp?v=080b52767262"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/11/podcast.webp?v=a8f4828ec7a4"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/11/all.webp?v=393a6eabf3a8"}},detail:{portrait:"palette-assets/11/detail-portrait.webp?v=ffd6249f06e9",hk:"palette-assets/11/detail-hk.webp?v=b508ea53f6ca",pit:"palette-assets/11/detail-pit.webp?v=d41d95982abe",to:"palette-assets/11/detail-to.webp?v=cd4c2abbb031",ferry:"palette-assets/11/detail-ferry.webp?v=fd03bf28cfab",fence:"palette-assets/11/detail-fence.webp?v=8c12d078ecd4",skywalk:"palette-assets/11/detail-skywalk.webp?v=78f0e130a499",reading:"palette-assets/11/detail-reading.webp?v=f609c33c174a",podcast:"palette-assets/11/detail-podcast.webp?v=3bc64be2c451",jewelry:"palette-assets/11/detail-jewelry.webp?v=97eeef9ff376",photography:"palette-assets/11/detail-photography.webp?v=2da2adb702ee",paris:"palette-assets/11/detail-paris.webp?v=a8db7bca16a8",nyc:"palette-assets/11/detail-nyc.webp?v=42c12d321785",rome:"palette-assets/11/detail-rome.webp?v=904fd3ae488b",tokyo:"palette-assets/11/detail-tokyo.webp?v=fcd20ddc67fe",beijing:"palette-assets/11/detail-beijing.webp?v=d4e30ac5b436",balloon:"palette-assets/11/detail-balloon.webp?v=8e5256ca6902"},sprites:[{x:1058,y:500,w:68,h:35,src:"palette-assets/11/trip-0.webp?v=8f93a64aadbf"},{x:1701,y:601,w:13,h:13,src:"palette-assets/11/trip-1.webp?v=4066caad8fcc"},{x:1903,y:1022,w:104,h:88,src:"palette-assets/11/trip-2.webp?v=f9ad959fdb83"},{x:731,y:803,w:78,h:50,src:"palette-assets/11/trip-3.webp?v=bb0318dbd2c5"}],sheets:[{x:265,y:1039,w:245,h:146,src:"palette-assets/11/motion-0.webp?v=085052d66f23"},{x:1315,y:554,w:255,h:69,src:"palette-assets/11/motion-1.webp?v=eea557b13a61"},{x:1219,y:853,w:70,h:111,src:"palette-assets/11/motion-2.webp?v=e28c6d3a1a50"},{x:2126,y:641,w:180,h:155,src:"palette-assets/11/motion-3.webp?v=9959c1709645"},{x:859,y:543,w:41,h:72,src:"palette-assets/11/motion-4.webp?v=fc5c4e02b2d5"},{x:2203,y:1141,w:65,h:39,src:"palette-assets/11/motion-5.webp?v=8c024423101f"},{x:1626,y:1032,w:68,h:23,src:"palette-assets/11/motion-6.webp?v=4d837337994f"},{x:1116,y:159,w:146,h:215,src:"palette-assets/11/motion-7.webp?v=810d20649554"},{x:1606,y:379,w:31,h:42,src:"palette-assets/11/motion-8.webp?v=6f6d080752d3"},{x:499,y:1015,w:282,h:185,src:"palette-assets/11/motion-9.webp?v=f28859959adb"},{x:1790,y:754,w:500,h:143,src:"palette-assets/11/motion-10.webp?v=9fbfafc7aabd"}]},"12":{plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/12/hk.webp?v=b0af3cd61423"},pit:{x:753,y:501,w:1074,h:726,src:"palette-assets/12/pit.webp?v=870d6538c9c2"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/12/to.webp?v=83de2db57e4f"},route:{x:477,y:753,w:1926,h:474,src:"palette-assets/12/route.webp?v=18fb7399f74b"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/12/jewelry.webp?v=d649ce06b604"},reading:{x:681,y:465,w:630,h:426,src:"palette-assets/12/reading.webp?v=7ef614647335"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/12/photography.webp?v=d8c22f2c1321"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/12/podcast.webp?v=a2a508338d90"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/12/all.webp?v=dcf27ef20714"}},detail:{portrait:"palette-assets/12/detail-portrait.webp?v=c49655f85aa3",hk:"palette-assets/12/detail-hk.webp?v=55c57bc3f89a",pit:"palette-assets/12/detail-pit.webp?v=4872e1e00509",to:"palette-assets/12/detail-to.webp?v=352d50e3182b",ferry:"palette-assets/12/detail-ferry.webp?v=710ef9352428",fence:"palette-assets/12/detail-fence.webp?v=0e775c12195b",skywalk:"palette-assets/12/detail-skywalk.webp?v=99fc645712a9",reading:"palette-assets/12/detail-reading.webp?v=e46823a4ab6f",podcast:"palette-assets/12/detail-podcast.webp?v=69e11cc23889",jewelry:"palette-assets/12/detail-jewelry.webp?v=7b8ca71d972a",photography:"palette-assets/12/detail-photography.webp?v=23ca8e63b20b",paris:"palette-assets/12/detail-paris.webp?v=939b47749fcd",nyc:"palette-assets/12/detail-nyc.webp?v=258eaa207ca4",rome:"palette-assets/12/detail-rome.webp?v=7c62b99d76d4",tokyo:"palette-assets/12/detail-tokyo.webp?v=b99e0bb4656b",beijing:"palette-assets/12/detail-beijing.webp?v=8bd1b9417930",balloon:"palette-assets/12/detail-balloon.webp?v=6e5a7d2a25f8"},sprites:[{x:1058,y:500,w:68,h:35,src:"palette-assets/12/trip-0.webp?v=cac3b2476efe"},{x:1701,y:601,w:13,h:13,src:"palette-assets/12/trip-1.webp?v=ddae26a1fb31"},{x:1903,y:1022,w:104,h:88,src:"palette-assets/12/trip-2.webp?v=3d1b64111d81"},{x:731,y:803,w:78,h:50,src:"palette-assets/12/trip-3.webp?v=5bbeb2c36624"}],sheets:[{x:263,y:1038,w:246,h:147,src:"palette-assets/12/motion-0.webp?v=9ada8ad11a4f"},{x:1313,y:554,w:257,h:69,src:"palette-assets/12/motion-1.webp?v=af9d77e1f2e6"},{x:1219,y:853,w:70,h:111,src:"palette-assets/12/motion-2.webp?v=1ea3e1b46a80"},{x:2126,y:641,w:180,h:155,src:"palette-assets/12/motion-3.webp?v=64d26ec0520f"},{x:859,y:544,w:41,h:71,src:"palette-assets/12/motion-4.webp?v=0342e85423cc"},{x:2203,y:1141,w:65,h:39,src:"palette-assets/12/motion-5.webp?v=e840cfa70129"},{x:1626,y:1033,w:71,h:22,src:"palette-assets/12/motion-6.webp?v=9fd0b239aa47"},{x:1116,y:159,w:146,h:215,src:"palette-assets/12/motion-7.webp?v=9b7fda6a83b2"},{x:1605,y:379,w:32,h:42,src:"palette-assets/12/motion-8.webp?v=263efc099ef0"},{x:499,y:1012,w:283,h:188,src:"palette-assets/12/motion-9.webp?v=7c7b7065bf6a"},{x:1790,y:754,w:502,h:143,src:"palette-assets/12/motion-10.webp?v=07d74b6accde"}]},"13":{plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/13/hk.webp?v=6c8406629140"},pit:{x:753,y:501,w:1074,h:726,src:"palette-assets/13/pit.webp?v=d04a354d7a02"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/13/to.webp?v=44e5e7ed5de8"},route:{x:477,y:753,w:1926,h:474,src:"palette-assets/13/route.webp?v=8aa6d63adec0"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/13/jewelry.webp?v=89629c160eb3"},reading:{x:681,y:465,w:630,h:426,src:"palette-assets/13/reading.webp?v=9ad417392eeb"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/13/photography.webp?v=3e7905d5d264"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/13/podcast.webp?v=0433157a501a"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/13/all.webp?v=6077225c99b4"}},detail:{portrait:"palette-assets/13/detail-portrait.webp?v=732d982b3e33",hk:"palette-assets/13/detail-hk.webp?v=700c328a9ed8",pit:"palette-assets/13/detail-pit.webp?v=1abc7ae5642f",to:"palette-assets/13/detail-to.webp?v=dae3aa4e9b72",ferry:"palette-assets/13/detail-ferry.webp?v=4a6d5b8ec94e",fence:"palette-assets/13/detail-fence.webp?v=a76268b3fd15",skywalk:"palette-assets/13/detail-skywalk.webp?v=1e7753d8de03",reading:"palette-assets/13/detail-reading.webp?v=a8eab3810946",podcast:"palette-assets/13/detail-podcast.webp?v=cc49fd41bf88",jewelry:"palette-assets/13/detail-jewelry.webp?v=2733cfcf5a24",photography:"palette-assets/13/detail-photography.webp?v=27a967c1f40d",paris:"palette-assets/13/detail-paris.webp?v=3d8db72d484a",nyc:"palette-assets/13/detail-nyc.webp?v=d4bc749baca0",rome:"palette-assets/13/detail-rome.webp?v=e190ebfb1caa",tokyo:"palette-assets/13/detail-tokyo.webp?v=73d511b861b3",beijing:"palette-assets/13/detail-beijing.webp?v=0850013514c7",balloon:"palette-assets/13/detail-balloon.webp?v=361d8c582afb"},sprites:[{x:1058,y:500,w:68,h:35,src:"palette-assets/13/trip-0.webp?v=714d719d5ac3"},{x:1701,y:601,w:13,h:13,src:"palette-assets/13/trip-1.webp?v=ad9ea16c28eb"},{x:1903,y:1022,w:104,h:88,src:"palette-assets/13/trip-2.webp?v=4c343d62752a"},{x:731,y:803,w:78,h:50,src:"palette-assets/13/trip-3.webp?v=d956e753b111"}],sheets:[{x:265,y:1038,w:244,h:147,src:"palette-assets/13/motion-0.webp?v=5aff95787214"},{x:1314,y:554,w:256,h:69,src:"palette-assets/13/motion-1.webp?v=be468c4d9cda"},{x:1219,y:853,w:70,h:111,src:"palette-assets/13/motion-2.webp?v=b604267ab66e"},{x:2126,y:641,w:181,h:155,src:"palette-assets/13/motion-3.webp?v=43e7558074a7"},{x:859,y:542,w:41,h:73,src:"palette-assets/13/motion-4.webp?v=c01526e8b73c"},{x:2203,y:1141,w:65,h:39,src:"palette-assets/13/motion-5.webp?v=a541a3af7b81"},{x:1626,y:1033,w:68,h:22,src:"palette-assets/13/motion-6.webp?v=ebb0e0adba31"},{x:1116,y:159,w:146,h:215,src:"palette-assets/13/motion-7.webp?v=7c0caa066683"},{x:1605,y:379,w:32,h:42,src:"palette-assets/13/motion-8.webp?v=94f3f3da9dd1"},{x:499,y:1018,w:283,h:182,src:"palette-assets/13/motion-9.webp?v=251b902a6ede"},{x:1790,y:754,w:502,h:143,src:"palette-assets/13/motion-10.webp?v=9d77a3f06edc"}]},"14":{plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/14/hk.webp?v=a50a868e977d"},pit:{x:753,y:501,w:1074,h:726,src:"palette-assets/14/pit.webp?v=0a9e847eb6a8"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/14/to.webp?v=4540f227e714"},route:{x:477,y:753,w:1926,h:474,src:"palette-assets/14/route.webp?v=b5c8c1258dc4"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/14/jewelry.webp?v=33c585cc2642"},reading:{x:681,y:465,w:630,h:426,src:"palette-assets/14/reading.webp?v=c47cb9dd4a15"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/14/photography.webp?v=c66c76df1d24"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/14/podcast.webp?v=ac8212220a0a"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/14/all.webp?v=ef341ba8a86d"}},detail:{portrait:"palette-assets/14/detail-portrait.webp?v=be92637029de",hk:"palette-assets/14/detail-hk.webp?v=56764a0b7133",pit:"palette-assets/14/detail-pit.webp?v=2f376b154f94",to:"palette-assets/14/detail-to.webp?v=4c68536a47ea",ferry:"palette-assets/14/detail-ferry.webp?v=0b2b6985dc8c",fence:"palette-assets/14/detail-fence.webp?v=d252d90f222f",skywalk:"palette-assets/14/detail-skywalk.webp?v=77c0b52dd730",reading:"palette-assets/14/detail-reading.webp?v=5e83551df226",podcast:"palette-assets/14/detail-podcast.webp?v=10dfd7c4abd3",jewelry:"palette-assets/14/detail-jewelry.webp?v=e13cab21532c",photography:"palette-assets/14/detail-photography.webp?v=7fcdc32aa82e",paris:"palette-assets/14/detail-paris.webp?v=e73806f06c05",nyc:"palette-assets/14/detail-nyc.webp?v=3769b2c48c29",rome:"palette-assets/14/detail-rome.webp?v=bd51b366004f",tokyo:"palette-assets/14/detail-tokyo.webp?v=2fed2a52fa88",beijing:"palette-assets/14/detail-beijing.webp?v=234d2cf85296",balloon:"palette-assets/14/detail-balloon.webp?v=3f9229eb1045"},sprites:[{x:1058,y:500,w:68,h:35,src:"palette-assets/14/trip-0.webp?v=e0b70ab75cbd"},{x:1701,y:601,w:13,h:13,src:"palette-assets/14/trip-1.webp?v=0614536335bc"},{x:1903,y:1022,w:104,h:88,src:"palette-assets/14/trip-2.webp?v=9d9f6285449b"},{x:731,y:803,w:78,h:50,src:"palette-assets/14/trip-3.webp?v=f0fffd969010"}],sheets:[{x:266,y:1041,w:243,h:143,src:"palette-assets/14/motion-0.webp?v=132358a8911f"},{x:1330,y:554,w:240,h:69,src:"palette-assets/14/motion-1.webp?v=7288fb765512"},{x:1219,y:853,w:70,h:110,src:"palette-assets/14/motion-2.webp?v=38b24ad33531"},{x:2134,y:650,w:170,h:145,src:"palette-assets/14/motion-3.webp?v=0ff51c110659"},{x:861,y:550,w:37,h:52,src:"palette-assets/14/motion-4.webp?v=14dd023258b9"},{x:2203,y:1141,w:65,h:39,src:"palette-assets/14/motion-5.webp?v=67614a61487f"},{x:1626,y:1032,w:68,h:23,src:"palette-assets/14/motion-6.webp?v=da0863b0e65c"},{x:1116,y:159,w:146,h:215,src:"palette-assets/14/motion-7.webp?v=93b1dfcf0995"},{x:1606,y:385,w:21,h:34,src:"palette-assets/14/motion-8.webp?v=89cd4347b64b"},{x:502,y:1021,w:276,h:177,src:"palette-assets/14/motion-9.webp?v=a536896bacb4"},{x:1790,y:776,w:500,h:120,src:"palette-assets/14/motion-10.webp?v=65b9b645524d"}]},"15":{plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/15/hk.webp?v=530f5288e00c"},pit:{x:753,y:501,w:1074,h:726,src:"palette-assets/15/pit.webp?v=aab69a1e69c5"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/15/to.webp?v=9cb3eca812e7"},route:{x:477,y:753,w:1926,h:474,src:"palette-assets/15/route.webp?v=1d976bef0d82"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/15/jewelry.webp?v=f3914a17e62f"},reading:{x:681,y:465,w:630,h:426,src:"palette-assets/15/reading.webp?v=ac71b08a212e"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/15/photography.webp?v=4d591e04a966"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/15/podcast.webp?v=a08ddc722fe2"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/15/all.webp?v=45b1c3b6692e"}},detail:{portrait:"palette-assets/15/detail-portrait.webp?v=a2ac08af601f",hk:"palette-assets/15/detail-hk.webp?v=740d155b6d1a",pit:"palette-assets/15/detail-pit.webp?v=33ba82e7fb58",to:"palette-assets/15/detail-to.webp?v=8580f3f6f94b",ferry:"palette-assets/15/detail-ferry.webp?v=666f2052e75b",fence:"palette-assets/15/detail-fence.webp?v=2f173254391a",skywalk:"palette-assets/15/detail-skywalk.webp?v=d4f0f9376215",reading:"palette-assets/15/detail-reading.webp?v=4c1bb2521762",podcast:"palette-assets/15/detail-podcast.webp?v=cc6438273a3d",jewelry:"palette-assets/15/detail-jewelry.webp?v=e307d7ac1ddb",photography:"palette-assets/15/detail-photography.webp?v=b9e6ba26bae6",paris:"palette-assets/15/detail-paris.webp?v=fded84b8189a",nyc:"palette-assets/15/detail-nyc.webp?v=835406b97142",rome:"palette-assets/15/detail-rome.webp?v=360e76de96e6",tokyo:"palette-assets/15/detail-tokyo.webp?v=72f5f4a16155",beijing:"palette-assets/15/detail-beijing.webp?v=2cc8c6ade494",balloon:"palette-assets/15/detail-balloon.webp?v=93614c48b835"},sprites:[{x:1058,y:500,w:68,h:35,src:"palette-assets/15/trip-0.webp?v=721cce99ecc5"},{x:1701,y:601,w:13,h:13,src:"palette-assets/15/trip-1.webp?v=f47a7058d69a"},{x:1903,y:1022,w:104,h:88,src:"palette-assets/15/trip-2.webp?v=4886ea8391df"},{x:731,y:803,w:78,h:50,src:"palette-assets/15/trip-3.webp?v=c8428dae201e"}],sheets:[{x:266,y:1041,w:242,h:143,src:"palette-assets/15/motion-0.webp?v=09bb11245a40"},{x:1330,y:554,w:240,h:69,src:"palette-assets/15/motion-1.webp?v=efb8b9a44d6c"},{x:1220,y:853,w:67,h:110,src:"palette-assets/15/motion-2.webp?v=3fea216e1186"},{x:2134,y:650,w:170,h:145,src:"palette-assets/15/motion-3.webp?v=779d516a936a"},{x:862,y:551,w:36,h:51,src:"palette-assets/15/motion-4.webp?v=bd720c7abced"},{x:2203,y:1141,w:65,h:39,src:"palette-assets/15/motion-5.webp?v=ad7ea41b5dd5"},{x:1626,y:1032,w:68,h:23,src:"palette-assets/15/motion-6.webp?v=49da544ad35d"},{x:1116,y:159,w:146,h:215,src:"palette-assets/15/motion-7.webp?v=cd6c2a66250f"},{x:1606,y:385,w:21,h:34,src:"palette-assets/15/motion-8.webp?v=a5c111833889"},{x:502,y:1021,w:276,h:177,src:"palette-assets/15/motion-9.webp?v=79a6fb4aa203"},{x:1790,y:776,w:500,h:120,src:"palette-assets/15/motion-10.webp?v=fa01ce5da3fa"}]},"16":{plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/16/hk.webp?v=b3ca1ab73c98"},pit:{x:753,y:501,w:1074,h:726,src:"palette-assets/16/pit.webp?v=210b94ff0225"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/16/to.webp?v=391637668201"},route:{x:477,y:753,w:1926,h:474,src:"palette-assets/16/route.webp?v=36c67edaedab"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/16/jewelry.webp?v=a8d8b48cc8e0"},reading:{x:681,y:465,w:630,h:426,src:"palette-assets/16/reading.webp?v=c79a34ed6e95"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/16/photography.webp?v=7d771f850dbf"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/16/podcast.webp?v=e74f75d45875"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/16/all.webp?v=283ae510de59"}},detail:{portrait:"palette-assets/16/detail-portrait.webp?v=91ebe5cb0fa6",hk:"palette-assets/16/detail-hk.webp?v=937b01fd191b",pit:"palette-assets/16/detail-pit.webp?v=94430fe459db",to:"palette-assets/16/detail-to.webp?v=a5eb42ac9956",ferry:"palette-assets/16/detail-ferry.webp?v=07504868791b",fence:"palette-assets/16/detail-fence.webp?v=85161e4b4372",skywalk:"palette-assets/16/detail-skywalk.webp?v=9b82c60adebb",reading:"palette-assets/16/detail-reading.webp?v=054a03d4d7e7",podcast:"palette-assets/16/detail-podcast.webp?v=39b587683993",jewelry:"palette-assets/16/detail-jewelry.webp?v=902fbc243a97",photography:"palette-assets/16/detail-photography.webp?v=e4a3622b0b75",paris:"palette-assets/16/detail-paris.webp?v=aae8cb898904",nyc:"palette-assets/16/detail-nyc.webp?v=ae2ba76220d0",rome:"palette-assets/16/detail-rome.webp?v=c6a931b05d50",tokyo:"palette-assets/16/detail-tokyo.webp?v=abe154fb9908",beijing:"palette-assets/16/detail-beijing.webp?v=58a830848f01",balloon:"palette-assets/16/detail-balloon.webp?v=78563bd7e4f6"},sprites:[{x:1058,y:500,w:68,h:35,src:"palette-assets/16/trip-0.webp?v=efebbcd16277"},{x:1701,y:601,w:13,h:13,src:"palette-assets/16/trip-1.webp?v=3d8e5d1fad4f"},{x:1903,y:1022,w:104,h:88,src:"palette-assets/16/trip-2.webp?v=f047492f2f0d"},{x:731,y:803,w:78,h:50,src:"palette-assets/16/trip-3.webp?v=d3b048aa528f"}],sheets:[{x:266,y:1041,w:242,h:143,src:"palette-assets/16/motion-0.webp?v=4b4b6f045b7b"},{x:1330,y:554,w:240,h:69,src:"palette-assets/16/motion-1.webp?v=6b2ca08f54df"},{x:1223,y:853,w:64,h:108,src:"palette-assets/16/motion-2.webp?v=b1598a09fa2a"},{x:2134,y:650,w:169,h:145,src:"palette-assets/16/motion-3.webp?v=b211306875c5"},{x:862,y:551,w:36,h:51,src:"palette-assets/16/motion-4.webp?v=d819267d782d"},{x:2203,y:1141,w:65,h:39,src:"palette-assets/16/motion-5.webp?v=5fd7cfeb285b"},{x:1626,y:1032,w:67,h:23,src:"palette-assets/16/motion-6.webp?v=53f6f02b9cde"},{x:1116,y:159,w:146,h:215,src:"palette-assets/16/motion-7.webp?v=054c3b883b95"},{x:1605,y:385,w:22,h:34,src:"palette-assets/16/motion-8.webp?v=e9662cdd84b6"},{x:503,y:1021,w:278,h:177,src:"palette-assets/16/motion-9.webp?v=bf9a3bee4d6d"},{x:1790,y:780,w:500,h:116,src:"palette-assets/16/motion-10.webp?v=b72fdf3e938f"}]}};var bc={masks:{hk:"UklGRi4DAABXRUJQVlA4TCIDAAAvpULEEA8QEfMfgo62/23k5seHBTrxAvaDK/gCFq+k0hlwnM5X2KOMsjrrAg507myuI+YZLn8FQU76CSCXChH9nwAcOdBB8DqFNG/89yo8z+Fr9gXG3csCPKNufRc42azqAg92azlywyO+gZ7n1FejGIRpBpd7a6OZ+eDPqJ0xAi/nnqbOKLrXuWQKzDx/VkA4l0ZTm1DhBJ4HnlUgP9Tkcs7zdk1gDiEsJp5LSeDCd5VQP5AGepgnG9KcQ2D0tpTD8fOnObehm7Jh1E3xV7SBeTeqhQlWvTdHmdQYnRA4/mdwiipNJqFsnvWaONVAhs+jY94q2GoaFQKEEYeTZs9eS+DEJa/XNBS0IQ2Sx3aSqOXQlPo0oTbzk8E5Lle7WYqL36hb9UXNG3jUopB51ZzmednzlM29KvfKF0ngvFNoQjo5TbUmq6lKKJNS72kKkkpRvaTibjpBkoNLplqUrxXZIKnqXDKZXlJJJtOnmrym+5Jck051eyTPy64DCV9rcmpsp6knATk/cGDVDOFd5jWzQ2C6cNm773ypqPYmmaycfaQpJ3lefqTSZP4wyVR+YwU1xdeavKT7nyqCqObTSlHr0yncn+ApMdKJ2eZeVJWnKK9lq6mONJ2YLW807SL3FSHfrmJBU6er0bGXtR8ELdcjnS8xKqPG/RtMFLET9jHuyLG4/+79aiRQgY00b3+r5poVmk9/KJT8vOU1DZrOQoYlf+ZIqaP6aLBjCXSFDnM3VgBvQUn/98jUyyvrnuTOQVIt5nMXa7Q84nBnJd1UYn6OsISgWs7fg62cvabocwdFz0pJzwtJFTLPaCoPoUhRxXICSS6hak02oSpNZjmxuVdpMstJ+UJ4R1JTiygO6DRRBaa3mjoZhaYyocy0kGFF7lWp1ssoYo0FcJ9qQg2gUePpAHRqWrJESzUkDXo1DcnqPtX0JOtOjedEFSWAoMcAoKRWUy/pPiV1kjwltZoo6XdNB78OhRWFkHM/3GjaadrXyXRFSXztFHg9BisqIKz6AAQhDhNXUwCCBIeDV1NDf1kOx15NAfAX4XDy1VQ0HM/gktcd",pit:"UklGRkoEAABXRUJQVlA4TD0EAAAvMUS1EA8QEfMfgm617XHl5sNBgMxswD5swztbcqjIgPdwSphCvNEVTAcWvYdDef11RPELeFcS+MRLz9VE9H8CsHhjhIQPQhl3x+sRxsPjo/8eDROwZWB89N+GzRiXZYwPCiAdFLDBMB4YrxCQYXaJx14n+IpkPMx4BuNpwxWC6UGJywz/t0O6WhFx+NYgj6+HBNij/14/BWn7wvj4BWM2w/WAxIxeDzBen0jM65UA4/WJxPzGo55QBFsZOhWSClDhbRWeyDA8cxLYs+cadH9RhPuI8xtzZyRvZKhFuPUiNHiwIjHLhxh3yhBVoLtM4AIQcFzcEDDuMu5vHmzgExXiyhDOZcyX8XCvArYMUYVm01Cr0BTqhHHT0KwM8TLRrBkdGUsVJbFNQ1cwusuEFyT9okF7QxHu1oBwQFIBFCGp0BYtHtKVDSJQEMgwqNBzGl7tvAphXYgy4PIQYDI0qwfJsMdYyADjQVY0d8hQtEqF+pCxaPzJ72PZuC+p0L7iRRzbXya6A0gGGEt5XL8y2MowqDCuDCxPtBNFDRIPL1irSRlP1PGpBj0rGUYJTIUhqtBUgwSjDHVhIoDTUIZKhaBB0sGr4FYGiBBVqEQALhi3l4lahlGFYWUYy9e6CcvXSXFbmNP2kxsV7lQo6YMT768MH6rQrAtpz8syvBAhvi2CA0yA9s4B7clQjgY72+pEqRx+F05nri5CjTOXw83Ay1CVoMGZ02citMWoz9WtDH0xcG77qhBhHjfMXoW1JvMyOBFimMld9jiLaP6+dKn5qBQ4c8u4g9mP5+omTQmqGfShCO5c/eSNAtSYBcxlrzpfFMLDfihfEwHYcxVYvvpjAMy/P1/1JtAWADMA0CkQyhB18mVoZuDKUJ1vZwG8Ci47AbaIiJn22WtUqOdiW6ghe9VcxuzVYlGEdIYIwI4BYLKFmbT58zPpBGNcBkSIKjQq1CuDF6vPnptJ4okD9qbjpmlWXqx7EdCtDP1lwlaGQZSn+XFzGY9pGXGsnWKnzSNgtsc0KvhyDUe4cpkKgyYe4yXCtbwM2DE4ZdoXcEo7S8CcLxxfTSLywrgENwnlqzGSRPk8jKxLNuxogJ505QtAxwbFiwBahlzcLsMmNQAQResnbpLRcREdyQZ5TVyMFyFChCpfpJsVchbmVOcrtvPy+eJns2qQsRezCjnjnHK8NgC2kWDcOt0XL+0imVT4rGxI+3hZ+HpxfSbw3T568ZwIlot2eSEPiUvrnotgn+SnXsaYobcWkZgLwOTAQm5WBq4NLhsvxl2udL+o8JILC9ngXr8GfZ8PJDWqRaDNyfeL+lGE9DQn3F2r0Czjnj47o9MgDstgfpp2EfgvPxHL/K+CBn+4nHw94ULyajucCl6FSoVahWYLVa8INySr8iFVIxkU8APpBQBMCCdBr0IrBCRMKmCUIYowNCJ0lQitF+FhXAA=",to:"UklGRgIDAABXRUJQVlA4TPUCAAAvyUL0EA8QEfMfgnJtW8/b5v6L4Q3ZgEIbmrElzaTZ+35JtoeuwGYhTkAlTAVQWQ8MuAOkH8Dl8/cDEBjR/wnAKgcdqp/8t/cEaTsYCif3OQPiaUHB6b6zgbQ9zxx6t91Qphj2xQmS9O6CvougcF5bLDjbdhvQl0Df2VZM2Imui8owpsliZYhTJIy0ShYpY8p+rBo9uHB33NYLdrRM66UOhFnCxsIiZewi2OVK0DffDoRZyuirEfxJyEgYM1aEDbSRNldht6tBWs1g1s6EURWizhWuv/VMw5Qxaa2wB2Gkbyw0kTAgZwNhRVfhHEGF3je1KWPOHk510YWRDVCo0uqGVTAgcjZMGcnfPKjUHom2kl0KazkShcKcjc6EnesixdB7JAxSVmpZod6+aaTrZYiarA1jYZR7MKs8+e/Jf/teOObcVwAIKYZtOhQdjoX7ICCE3csqlNnNF2Gh61TYiQhDFwcfZTlC1oEuoKKNhVHXRco+fhRg6Ph1yrBN4+g+KsO9MGbso7Ifuu4/6Xr2UdaFMsR6OZaoDNXhYw8UiTOgrINhuR97oAthH3siB9bCsWxlkbHXwu7vhFHWgLouhIWyNmOIOeYsq+FYfmdjYSvYj70a68Kj4xe6eK2gsKMDlCUZ/lcZdLkwVgbT8F83BxJQumk04O2LcQcHIjosJB3TSxeONd6mQGSskAbRlSH4k4pW2I0wbjY0KbPK0MhyqK4LhZO2dwN950Jwtu1UKJzbNxqa+nUjbKYy0ja/gNgF4RA745OwyS2eyTLFsOVznjEgtH0SNpR1w1GjihzRE9YK+00Yk3aaLRSSXs1IqwyNMMvX6A9hf4kCgqxo9J5nJKwVNhTGrJ0J+08YSdtgOBdGTQAiZQNh+KErONU2x1CUfRH2g5etrpvfVXGqb44BUdkKD2T9qevkX10vhVHZf8JaQtYlG0EAYuIgYc29rjtCFtkIO1D1m7D3wh7IJl3nD6SpGpInmoBBzpqxqQJkFZI5e1MZ7PEDAA==",jewelry:"UklGRkYDAABXRUJQVlA4TDkDAAAvzUFYEA8QEfMfgo62/3Eb54+HBbrwAol5jey8ktO5w1/ZXOYIukb2MHs5N8hwnrUUnc3wYw2+gpxE5s/QrEVE/yfAjvO3hXIQek+IKNQfVSPdkdWoOAShVB8rOsO10H0hdPw5iB1ZfmQNSslkB4KMPys5dUqm0wtRIZPqq9TJ+DPTQFOjZDoEGRcynVOv0bTBVLPSjxBUdlVCqNTIlCYdv4SowqUQR5UJDVLpsZCpOr2MkapEczhnMd1KndBb9RkpQWWiN51UoVFoEMpCrOHp8fbY6rjQVukLnW7QeVOoG6BRcYgaHh1alUGnGaE7WOawcclshF5kuICkcqWFiO2BIFIKNBLeUbiWgb+ixvYHuN9K2LCF+53GuIWfVe7AJ/1hnIOnpel3aJJG/hkaNPazIhKg2QeJ4tDkRiItRJ2pVfB+NkoM3WzoZOLQK4z9zJMEoRCNQ2RuaqKbFYUMEG0fBMpTGgEuFjKbtDbHFiaBIVmejQJTb65SWhugtWF9Tvf2AJgrcP0j0GmwAdisb3xar3EOV8D9tWXukDKbma2uBQgTPF7bnnQ5M2jXVkhWZhPJLK7qJBOmmUPM63ojE2xmmX5llrkME61ZAVZ2VghOMufJ6mxPsEJ07qkkZwPNyjJ3Q4FPeEJrq2MD/KAwLqEwLFwA6/OFxbA2K8COK+De6vZwsWMDYVzdBFc7wl7BgSVbne3hkg2YwACwoVWwAtwjSkzAFfFUwZlr2B5IppGB3v7/elqREYgiDjRCQWQ6skaxXmZHEnGA2jhKBYgif8hYdh2bNUKxOoPaSXWutzQfilzdpXlf6EzDbCToJDuV6YUIdTKVQchpzRuhWJ/d440MfFKlxmpjX0JQcaHhiRC3h3OTt4cVHYePhC6EqFInBKE25lsdOxfy/5a54XgcnAlBeBayLJX2OnSm0wvRLDg3398aNgkNQhlMZQ9B5VuxExEHCPX5oUrnCxkFh/saZg5UqROKQq1QkrmGKGJfQqfitUoFmZUewuwc2IhEoXPgRxGvkhWtNR7GOa6sFHYqGX5XcVZ56+RnJn8+8ruK+eNYVMzq5MhkXqUwf+3WYr6RaC8zzf0QyVb6cgQA",reading:"UklGRsICAABXRUJQVlA4TLUCAAAvdUJqEA8QEfMfgpK2/23b6I8nBTvrAi7XcFa6Utr0AmDqbnIEXWO6pBPkAtNnP2ZWA7noWwBU/QViekT/J8D2PJIoEzA6tv1fbYIYcArqNxW8hin9Iw0u9gUND74Ts6octFyryXsVKdNqCzXPBNyzvjn8K2DVOVwQhCSYgIZpz3gpwkUxZrnWPZIQTKKkP9XUt5Sph61kVpfyVMyt+KUWpyYgBiWTStJR1xJsB59j7r/nS2Zdv5HM6i+qUuM42/qu+XbLbDi8yhTZon8FLFNO1fS+MEiAk/GTFm/bHw4IK1EeTPHlCVsCX6pJOjLlsMOA420nB4jIonE+UnOlphxygu3o4EBVR6wkNV8OOqlxnA05/iWdYLs7IMC3VJtmFMU4NdAy36upagm204NC+fJEUuNtuMi8rBRsxw8rtv/Of28fYRa35O3VpGrekLe9fUWmjGsF2/OXziZqpirqEbwpPaxyah/XMk7PlRQzbpnUiGuamR5uqfFK8rPmcSblbzWLQYdgUv/iMy0R1zRTNYiJ7XNLzYUTQ+N8ZGJCw8Qv1fyrBvBKzsFZw3wPJrUDJyXDLSlLLcuElMjf8NQpWcBcCuBMYzyLpENrouVvSqfCQlZSLqdaIk/gQkjHFSDkOmQtnGmZ4a9VZGe2XJAQEoGoJhXOmuVvLRMWSmY8KSYyOr4FJfQEU/ihzcAJydZxZREwjd2tTLZrGMtYUj1TQa+K3Ocb5abnlojuBouFEzFb4KTYXz0mkzMDwpGM67OopQuVUxl/UY6PxZzpmNVMimOkxTjS4pZCYvG5CS2OdZwfF6YykoFgQspwLiWNPtXijj6Uk8dqggrL4EyH7zlHQ4RFxbiv46rygYr5/1Z2MtJVJXoZVERGmI+VzGDulfwG81tCuAGklE7LtwdUVjO74FZWYlHNq7EA",photography:"UklGRjYEAABXRUJQVlA4TCkEAAAvrUOXEA8QEfMfgpK0bY7b5u+aRS95AalwDee5krhydv8oB+7EC8jGNZw9LAcsdQIbkBOWhJzQVMC7GICcIfvjECbKjuj/BFgJM8k6zyQr9r4TiHvAnPYeNIh7wJz2rSOzvHvJbI99OO1NDnH/VOai8TJkgLQ3DEj7pJwO0yWCeEvKfLdG2vuV2R73YWU2p9tZZnmvWbLLu4/ILF8o2k7NOW80c7ZeAOLeq8z50y0f8/Ml63ZX5VzidCvGLG9J1vEuyrma8faL+W7Nucrxdky0f0GQ9khl9sMB6TZLt7sqp4D7oJxSxn1PmXLW//vvv6kdEczMCQPLpTjBlqFlazEOJyzCDEUEpJiZqOgwFrRwOIITMb5ymMK3av40mMFMy9zTpomOTyuHp1TrVlF78QPLjAGOkDI616T1VMX6HB+nCWQdi9YKRu89IImYrpidw5zQaPiW2Zj2n1tcgjWw6bGWBVsPbbOM9aaghc1/qllv+rY2KWwNL4iZbDExx5KcrTde828kJXM161ZtF82FiNZ9Q/tNUYdqGiT5akMyNSizDodJA98Q9SxbQc8aZmrY/FBMs2Uarft8xZJ1utzyrZi85X0xz7ZUpiYuOVUEPBXFoPoGgpjcOtZjrUg0RQdUauatEbGXrX4lknWdW7WedQsO1KBtNJQewlrRhPqZnCVAvdRUzSUla+Q4UJsTxSyBZE64DBvz5UnWawszTEzedImvda8DJD2sgCBoquknTfMZLSeYRyUMrB8P9dy7D8Guat6S7PwOwXpfHpNMUD4FSb8octJcE7+QFE1+oVY00zSZUqTYlz2YQqXHR40mTkS1w5Xp2iH0tmL1WNMjUWGpaIq5ogVBEjc/p/HaYuV1uLbcHVRBkklyKkkN7xeq7i9ZifNEFFVfB/dK5BB7s+HkhbLeTiEIcgrlNwY+isWyGamHJIrTck17aop1RN0H5XLqFzozUslIPRDXk2LlHo6o33BJvOHRynxnLck5eKO7CFauh292dwRVuab9vP9+sQi9PD0uVrJeGNlA8hVAKFXdA3BWqgaqa8ghJsdaVmanD4dfgqZvNaVGkUEwQa6rKtfzzjyW7YxHoZuGs6JlqLpC1XgRSmU27yNYwVUZhG5cVFM411UNP6c2TZWkhmkoXOiKAeXlW4QOMu8TrXBU14pQNDPvaIwJ+hJ7FgqXCR084O5S00hA1cEnjBpFa+rCOXRlZe/qmYTQyUjUQeHM4W4nlagwWEbXhrWqZOXvpi6fd/KMMKCyhKDqhYspdHhXVFJkPqjmJI+SalFpQD1TdabplSWm+IWs6VMIivxmbEwYSjYX5figGt+AMaDMd1YNVIPJGVZPCTdeJ4NqLCwOJDPLqkzUyCTnkVcDirEkZxU0Mazs5qseUqeabJE0TUWhqt5ZRU33RbmoO3bzdUEA",podcast:"UklGRtQCAABXRUJQVlA4TMcCAAAvtUFMEA8QEfMfgnK07XEj52fxgFszg2Ymg5Tm6NMAs0fhciiGqgNwClB50c2md3QNhO/wc/3+0bR3R/R/AoTwXoxaiaMVZySZuVj52UY6fzDy9bU30rxExxcHwITcAT+//D0DgSr2DZouodqYMN/YsJaqGEkwUo65t/Jsv4hjXlhp+yUrZQOAsMFZGfaacMTUSRv3qof5vdoxvbRgwskzE8XLXev3iTgmyF11++SD0N2XwUTvp9HEzyH7fcpRwCnQAG7pZ+A1uj3S9SAADv0eBccNcHtUgrENezQCX0cboXgbmIKRlzDi0O2AgyY1oN+WjkpqhKOLymPclo8SFeD5GnTYNpFgWz2sznWbcFiZ67fE4yYV4Lbk49JMGbaU4+LcSCcKxW9pBE2dAl9VD+Ar6j06EoSlrAb0Nsbq6JLydaATFcq47jkYGgCc/ar0I0VVD4GvqPdY9znFpAZ0a+JIkdVY+dJM6Vc9UETlp1Xvv6YQFbJbEb8ERwOA87DGN46qvh5XgWNSl7DGkWT1wxr5nSQpXN2KShJnHocVjURmziNfUyfPV9XrsKKyTMphRaQa2GIvWY2NzUlSvrChiyrkjk7mHF8DgNPAJlLV68Cli3JYiKDJamidfEaW1Fh7eWHBlz4FMlFhcnwNAHLgq+qE9NWFrKivcXoE2aSADmx57gxPluYAIYszlU9mgI6uWalz7aUjK3O4FXmhE7LJSLlawbwXI8EKrh1XXgKZVCvFSvzE6q0A8b2Rl1QSPwKvjfz83sjvRr6AkddkUhZwI/KKl1zJSrQXjYhkqrTUkZUl4Mx1sfLytki8VV02MljB1zfm9RNEorkLmZSFQ3f6YOXRSIaRZCV/GqUbE62IWIlPPADh4yHSrHxvJOMpI+XGZCvRSmEA4G9dshJvTPkfKhIpnPwzUpBd/+IiUo4Jsv9fXHTc4oT1LwcA",route:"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"},trams:{ding:{x:729,y:1002,w:53,h:208,src:"UklGRu4DAABXRUJQVlA4TOIDAAAvp8GfERcQEQKCoudMDwc6zvZHbh/jX6rKegmdYhykUmUb+oiI/QgwT+G0qTZzAE2VjUR+v3vqpWVR2RNG9H8CfPh/+H/4f/h/+H/4f/h/+H/4f/h/+H/4f/h/+H/4f/h/+H/4f/h/+H/4f/h/+H/4f/h/+H/4f/h/+H/4f/h/+H/4f/j//6OvLPUtNpQbkruWWmrPYsPJb2eot+P3dWULiyxZB4yt6wVOdn2Nq+NkLJfOuBmqDb72JTmO1tL3StzXvv1+N1ZZZCn3JvatMbk1VFQ7kNBFi/fWUKoo5WtZWULJDbh7Be6+Xsfvd2P1AnaByFK+RAcb/I/C7V5vyJ+vkaXTDbGu3exkt2P4f/h/+P8v2WRdiw3qmhvy8Efh7/jbW/LbDfmxa7uGl95UtrGuLZeYrGsFpe6sF9g+dO2bhq9607gzNvVmZRvvWmPLi3e23pDGztU/QNaDdBXTlVzwj0lj5+pfJo2dqw3etcaNsZe++a36tnsVvHQP9sne6mv32B24Mfbi6dSV2pKigckPee2YB0dz9qsvLLB4MJLmen24ejAUCorZriGxY8PRSXK6neLJr3FlCa2ON2Vp8KtMzFdS/YhsNVaJsYWtLDnPjp8cb8zpdopOZSgUFMXEVFDIbM/ujM2GlJmYDKkgZSZ3t3My93ru5EwNYjIQpAKSlIkk9/XMJGU/npM1GMvkJBUwS7JzNUoZJEl+djsFqdQzMaMkOWUemFiQVMC+QZI5RO4BuU7ED+h0yOQYpPxWdy3vdyGLRxJqQjJlFFTOZRZYLCgVx4+OvyhON6/uiUSnKkxMhlSQMnoS25vD7Z2YjGUmpoJUSJDY3tB9Qc/seUZZheWCnjOIkogkA9PnKsQczSuSFqaKNIMgzQb2UiFSBn5EvhpZk5y4VNAi8CTlN7uTCnFPpLkiXw1kTzMIikK5JbP3mZxnx6E43cgcbu+yV5BZYLGgbWZ79tSwZ1N2qsIOTEaSMpoy+rBn06/o7oHNDcbmhkykIwk6Gdjdz5V89JBJLSjqmYmp4WBIDlepkP0jEgvZWGWHSh7nzJ4r2GgWmTQT90Q8mQG3XMkxLESHZ1YK2N2/ZvS4sHea3FeSPRVSPBNZIA852lXg7DgUpzs53e6LU7FQUCxom9mDoQ9s88AmYwXFjJKMJBlSYZlNJ3Q3v52zVfXtMgsNX1aWkV8iZpQKUoMq2emEJhYrSifkR0fBLpAL2ciZoWZDvhD3FZkzx7u8oIf1Eu/1EtEc/erXmC6xsJ2zwgpbWGww9sqCscJeO1AanNkFjFXWmJwbW1hkKb+XyFrLJZwZ6/stGf4f/u87"},ttc:{x:1790,y:754,w:61,h:145,src:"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"}}};var{w:Wa,h:Cc,points:Li,trips:su,plates:za}=bs,Sc=bs.detail,xc=n=>n.startsWith("data:")?n:(document.body.dataset.paletteRoot||"")+n;function k1(){let n=Wa/2,e=Cc/2,t=new Uint8Array(n*e),A=Li.find(o=>o.id==="balloon"),i=atob(bs.hits),s=-1;for(let o=0;o<i.length;o+=3){let a=i.charCodeAt(o)+256*i.charCodeAt(o+1);a||s++;let l=i.charCodeAt(o+3)+256*i.charCodeAt(o+4)||n;t.fill(i.charCodeAt(o+2),s*n+a,s*n+l)}function r(o,a){if(o>=0&&o<n&&a>=0&&a<e)return Li[t[a*n+o]-1]}return(o,a,l,c)=>{let f=Math.floor((o.clientX-l.left)*n/l.width),h=Math.floor((o.clientY-l.top)*e/l.height);for(let p of a){if(!p.on||!(p.index>0))continue;let{sheet:d,index:Q}=p;if(d.boxes[Q].some(([E,M,F,P])=>f*2>=E-2&&f*2<=F+2&&h*2>=M-2&&h*2<=P+2))return Li.find(E=>E.id===d.vehicle);if(r(f,h)?.id===d.vehicle)return Li.find(E=>E.id===d.zone)}let u=bs.motion.crossings?.[c];if(u){let[p,d,Q,E]=u,M=Q-p,F=E-d,P=Math.min(1,Math.max(0,((f*2-p)*M+(h*2-d)*F)/(M*M+F*F)));if(Math.hypot(f*2-p-P*M,h*2-d-P*F)<27)return Li.find(V=>V.id==="ferry")}let g=r(f,h);if(g)return g;if(A&&Math.abs(f*2-A.position[0])<78&&Math.abs(h*2-A.position[1])<140){for(let p=1;p<=11;p++)if(r(f,h+p)===A)return A}let w=Math.min(22,Math.ceil((o.pointerType==="touch"?6:2)*n/l.width));for(let p=1;p<=w;p++){let d=r(f-p,h)||r(f+p,h)||r(f,h-p)||r(f,h+p);if(d)return d}}}function ru({points:n,x:e,y:t,sprite:A,from:i,to:s,rest:r}){let o=Math.asin((2*r-i-s)/(s-i));return Array.from({length:97},(a,l)=>{let f=(i+(s-i)*(.5+.5*Math.sin(o+l*Math.PI/48)))*(n.length-1),h=Math.floor(f),[u,g]=n[h],[w,p]=n[h+1],d=(u+(w-u)*(f-h)-e)*100/A.w,Q=(g+(p-g)*(f-h)-t)*100/A.h;return{transform:"translate("+d+"%,"+Q+"%)"}})}function ou(n,e,t){let A=n.parentElement,i=A.closest(".stage"),s=A.querySelector(".tip"),r=i.querySelector("#color"),o=matchMedia("(prefers-reduced-motion: reduce)"),a=document.createElement("div");a.className="portable-map",a.tabIndex=0,a.setAttribute("role","group"),a.setAttribute("aria-label","Hover, tap or use arrow keys to light up seven islands. Press Enter to explore or Escape to start over."),n.before(a),a.append(A.querySelector(".poster")),i.classList.add("portable"),s.hidden=!0;let l=k1(),c=[...Li].sort((re,Me)=>re.position[0]-Me.position[0]),f=null,h=!1,u=2,g=re=>t.full||t.has(re);function w(re,{x:Me,y:Fe,w:lt,h:L}){return re.classList.add("ink-layer"),Object.assign(re.style,{left:Me/Wa*100+"%",top:Fe/Cc*100+"%",width:lt/Wa*100+"%",height:L/Cc*100+"%"}),re}function p(re,Me){return w(re,Me),a.append(re),re}function d(re,Me=!0){let Fe=new Image;return Fe.alt="",Fe.draggable=!1,Fe.src=xc(re.src),Me?p(Fe,re):w(Fe,re)}let Q=d(za.all),E=re=>{let Me=new Image;return Me.src="data:image/webp;base64,"+re,Me},M=Object.entries(bc.masks).map(([re,Me])=>{let Fe=za[re],lt=p(document.createElement("canvas"),Fe);return lt.width=Fe.w,lt.height=Fe.h,lt.setAttribute("aria-hidden","true"),{id:re,bounds:Fe,surface:lt,mask:E(Me)}}),F=Promise.all(M.map(({mask:re})=>re.decode()));function P(re,Me){for(let{surface:Fe,mask:lt,bounds:{x:L,y:be}}of M){let le=Fe.getContext("2d");le.globalCompositeOperation="copy",le.drawImage(lt,0,0),le.globalCompositeOperation="source-in",le.drawImage(re,Me.x-L,Me.y-be)}}Promise.all([Q.decode(),F]).then(()=>{u===2&&P(Q,za.all)}).catch(()=>{u===2&&console.warn("Map print unavailable")});let V=su.map(re=>({trip:re,img:d(re.sprite),frames:ru(re)})),{cols:q,rows:x,sheets:y}=bs.motion,O=y.map(re=>{let Me=p(document.createElement("canvas"),re);Me.width=re.w,Me.height=re.h,Me.setAttribute("aria-hidden","true"),Me.dataset.zone=re.zone;let Fe={sheet:re,surface:Me,context:Me.getContext("2d")};if(re.vehicle){Me.dataset.vehicle=re.vehicle;let lt=bc.trams[re.vehicle];lt&&(Fe.fringe={...lt,img:E(lt.src)});let L=be=>{let[le,,ie]=be[Math.floor(be.length/2)];return(le+ie)/2};Fe.start=L(re.boxes[0]),Fe.end=L(re.boxes.at(-1))}return Fe}),Ae=0,se=0,ce=null,he=!0,de=O.filter(re=>re.sheet.vehicle),Pe=O.find(re=>re.sheet.zone==="hk"&&!re.sheet.vehicle),fe=(re,Me=a.getBoundingClientRect())=>l(re,de,Me,Pe.on?Pe.index:-1);function Ye(re){let Me=Math.min(.1,Math.max(0,re-Ae)/1e3);Ae=re;for(let Fe of O){let{sheet:lt,context:L,source:be}=Fe;if(!Fe.on||!be?.naturalWidth)continue;let{w:le,h:ie}=lt,Qe=lt.cols??q;if(lt.vehicle){let mt=f?.zone===lt.zone?ce:null;Fe.progress=ka(Fe,mt,Fe.start,Fe.end,Me,lt.zone)}else Fe.progress=(Fe.progress+Me/Na)%1;let ze=lt.vehicle?Math.round(Fe.progress*(lt.boxes.length-1)):Math.floor(Fe.progress*q*x);if(Fe.index===ze)continue;Fe.index=ze,L.clearRect(0,0,le,ie);let Ce=ze%Qe,Re=Math.floor(ze/Qe);L.drawImage(be,Ce*le,Re*ie,le,ie,0,0,le,ie);let ut=Fe.fringe;ut?.img.naturalWidth&&(L.globalCompositeOperation="destination-out",L.drawImage(ut.img,Ce*ut.w,Re*ut.h,ut.w,ut.h,ut.x-lt.x,ut.y-lt.y,ut.w,ut.h),L.globalCompositeOperation="source-over")}se=requestAnimationFrame(Ye)}function je(){let re=!1;for(let Me of O){let Fe=!o.matches&&g(Me.sheet.zone);Fe!==Me.on&&(Me.surface.classList.toggle("lit",Fe),Object.assign(Me,{on:Fe,index:-1,progress:0,phase:null,returning:!1}),Fe&&Me.context.clearRect(0,0,Me.sheet.w,Me.sheet.h)),!(!Fe||!he)&&(re=!0,Me.source||(Me.source=new Image,Me.source.src=xc(Me.sheet.src)))}re&&!se&&(Ae=performance.now(),se=requestAnimationFrame(Ye)),!re&&se&&(cancelAnimationFrame(se),se=0)}function Ke(){je();let re=t.full||h;Q.classList.toggle("lit",re);for(let{id:Me,surface:Fe}of M)Fe.classList.toggle("lit",t.has(Me));for(let Me of V){let{trip:Fe,img:lt,frames:L}=Me,be=g(Fe.zone)||g(Fe.landing);lt.classList.toggle("lit",h||be),be&&!o.matches?(Me.motion??=lt.animate(L,{duration:Fe.period*1e3,iterations:1/0}),he?Me.motion.playState==="paused"&&Me.motion.play():Me.motion.pause()):(Me.motion?.cancel(),Me.motion=null)}}function Mt(){if(!f)return;let{zone:re,id:Me}=f,Fe=a.getBoundingClientRect(),lt=A.getBoundingClientRect(),L=s.offsetWidth/2+10,be={photography:[.29,.21],reading:[.19,.39],balloon:[.38,.3],hk:[.39,.86],pit:[.44,.303],to:[.865,.24],podcast:[.485,.824],jewelry:[.89,.65],route:[.52,.85]};["boc","water","ridge"].includes(Me)&&(be.hk=[.086,.395]),["fence","bridge","pausch"].includes(Me)&&(be.pit=[.46,.86]);let[le,ie]=be[Me==="balloon"?Me:re],Qe=Math.max(L,Math.min(document.documentElement.clientWidth-L,Fe.left+Fe.width*le));s.style.left=Qe-lt.left+"px",s.style.top=Math.max(s.offsetHeight+8,Fe.top-lt.top+Fe.height*ie)+"px"}function vt(re,Me=null){ce=Me,f!==re&&(f=re,a.style.cursor=re?"pointer":"default",s.hidden=!re,re&&(t.visit(re.zone),s.querySelector("b").textContent=re.name,s.querySelector("span").textContent=re.location,s.style.setProperty("--tone","#"+re.color.toString(16).padStart(6,"0")),Mt()),Ke())}let ft=()=>vt(null);function It(re){if(!re)return ft();t.visit(re.zone),ft(),Ke(),e(re.destination)}function ye(){t.clear(),ft(),Ke()}r.onclick=()=>{t.toggle(),ft(),Ke()},i.querySelector("#reset").onclick=ye,new IntersectionObserver(re=>{he=re.at(-1).isIntersecting,he||ft(),Ke()}).observe(a),Ke(),a.addEventListener("pointermove",re=>{if(re.pointerType==="touch")return;let Me=a.getBoundingClientRect();vt(fe(re,Me),(re.clientX-Me.left)*Wa/Me.width)}),a.addEventListener("pointerleave",ft),a.addEventListener("pointercancel",ft),a.addEventListener("click",re=>It(re.pointerType==="mouse"&&de.some(Me=>Me.sheet.vehicle===f?.id)?f:fe(re))),a.addEventListener("blur",ft),a.addEventListener("keydown",re=>{if(re.key==="Escape"){ye();return}if(re.key==="Enter"||re.key===" "){re.preventDefault(),It(f);return}if(!["ArrowLeft","ArrowRight"].includes(re.key))return;re.preventDefault();let Me=re.key==="ArrowLeft"?-1:1,Fe=f?c.indexOf(f):Me===1?-1:0;vt(c[(Fe+Me+c.length)%c.length])});for(let re of i.querySelectorAll("[data-object]")){let Me=Li.find(Fe=>Fe.id===re.dataset.object);for(let Fe of["pointerenter","focus"])re.addEventListener(Fe,()=>vt(Me));for(let Fe of["pointerleave","blur","click"])re.addEventListener(Fe,ft)}window.addEventListener("blur",ft),o.addEventListener("change",Ke),new ResizeObserver(Mt).observe(a);let Te=0;async function nt(re,Me){let Fe=++Te;if(u===re)return!0;let lt=re===2?{plates:za,sprites:su.map(le=>le.sprite),sheets:y}:Qc[re];if(!lt)throw Error("Missing palette "+re);let L=d(lt.plates.all,!1),be=lt.sprites.map(le=>d(le,!1));return await Promise.all([F,L.decode(),...be.map(le=>le.decode())]),Fe!==Te?!1:(P(L,lt.plates.all),Q.src=L.src,w(Q,lt.plates.all),V.forEach((le,ie)=>{le.img.src=be[ie].src,w(le.img,lt.sprites[ie]),le.frames=ru({...le.trip,sprite:lt.sprites[ie]}),le.motion?.effect.setKeyframes(le.frames)}),O.forEach((le,ie)=>{le.sheet={...y[ie],...lt.sheets[ie]},le.source=null,le.index=-1,w(le.surface,le.sheet),le.surface.width=le.sheet.w,le.surface.height=le.sheet.h}),Me&&t.shouldRestartForPalette(u,re)?ye():Ke(),u=re,!0)}return{setPaint:nt,preview(re){h=re,Ke()},detail(re){return u===2?Sc[re]:xc(Qc[u].detail[re])}}}var Jt=document.querySelector("dialog"),Oa={about:["Hi, I\u2019m Clara.","I\u2019m a product designer based in Toronto. I studied architecture in Hong Kong and Pittsburgh. Travel and photography are a big part of my life. I also make jewelry, listen to K-pop and build small tools.",["work","photography","podcast","archive"]],hk:["Hong Kong","I studied architecture at the Chinese University of Hong Kong and later worked at Aedas. Now I\u2019m building a pixel version of the city.",["ferry","pixel","pit"]],pit:["Pittsburgh","I moved to Pittsburgh for graduate school at Carnegie Mellon. This chapter brings together architecture, studio work and research.",["fence","skywalk","to"]],to:["Toronto","I design digital products and make small tools. Here are a few examples of what I work on.",["work","build"]],pixel:["Pixel Hong Kong","An ongoing experiment in recreating the city, one pixel at a time.",["build","hk"]],jewelry:["Jewelry","Small objects I make by hand. A place for sketches, material experiments and finished pieces.",["photography","reading","archive"]],reading:["Reading & writing","Reading notes, research questions and papers on design, architecture and human\u2013computer interaction.",["pit","archive"]],podcast:["HCI Insiders","Three of us sit down with our headphones on. The recording light comes on, and the conversation begins.",["reading","photography","archive"]],fence:["The Fence","Students at Carnegie Mellon repaint these rails by hand. In this model, I drew CMU across both rails.",["pit","skywalk"]],skywalk:["Walking to the Sky","Jonathan Borofsky\u2019s sculpture on the Carnegie Mellon campus. Seven figures walk up the pole while three others watch from below.",["pit","reading"]],ferry:["Star Ferry","A crossing of Victoria Harbour, with Hong Kong\u2019s hillside skyline in view.",["hk","pixel"]],photography:["Travel & photography","Travel is a big part of my life. Here, I get to fit five places into a single frame.",[]],"3bx":["3BX Design System","As the startup\u2019s second designer, I co-developed the design system and designed inventory management and creator profiles for a social platform and NFT marketplace.",["passion","archive"]]},au=[["photography","The whole island","All five places"],["paris","Paris","Eiffel Tower"],["nyc","New York","Statue of Liberty"],["rome","Rome","Colosseum"],["tokyo","Tokyo","Tokyo Tower"],["beijing","Beijing","Temple of Heaven"],["balloon","Up in the air","Hot air balloon"]],_A,Cr,an,Ya,Pc=Jt.querySelector("figure"),Va=Jt.querySelector("img"),OA=document.querySelector("#paint"),Ni=Jt.querySelector(".other-styles"),Uc=document.createElement("optgroup");Uc.label="Illustrated palettes";var Fc=document.createElement("optgroup");Fc.label="Earlier studies";for(let n of[...OA.options])+n.value!=2&&Ni.add(n.cloneNode(!0)),Fc.append(n);for(let{name:n,mode:e}of zi){Uc.append(new Option(n,e));let t=document.createElement("button");t.dataset.sample=e,t.textContent=n,Ni.before(t)}OA.append(Uc,Fc);OA.value="2";var ki=Jt.querySelector("#detail-palette");for(let{name:n,mode:e}of wn)ki.add(new Option(n,e));ki.onchange=()=>Lc(+ki.value);var xs=zc(OA,n=>Pr(n,!0));OA.onchange=()=>Pr(+OA.value,!0);Ni.onchange=()=>Lc(+Ni.value);var lu=[...Jt.querySelectorAll("[data-sample]")],Sr=document.querySelector("#character"),Xa=Jt.querySelector('[aria-label="Change character"]'),Rc=Jt.querySelector("#fence-views"),Cs=!1;for(let n of Rc.querySelectorAll("button"))n.onclick=()=>{Cs=n.dataset.view==="oblique",ni(Br)};var Br=2,cu=document.getElementById("color"),br=Wc(cu),ti=2,xr=0,Bc=0,Dc=!1;function Fn(){if(Dc=!1,!xr)return;clearTimeout(xr),xr=0,(_A||Cr).preview(!1)}var fu=document.querySelector(".map");fu.addEventListener("pointermove",n=>{(n.movementX||n.movementY)&&Fn()});for(let n of["pointerdown","focusin"])fu.addEventListener(n,Fn);for(let n of document.querySelectorAll("[data-object]"))for(let e of["pointerenter","focus"])n.addEventListener(e,Fn);cu.addEventListener("click",Fn);document.querySelector("#reset").addEventListener("click",Fn);document.querySelector("#base").addEventListener("change",Fn);async function Pr(n,e=!1){let t=++Bc,A=e&&br.shouldRestartForPalette(ti,n);Dc=e&&!A,xs.busy(!0);try{if(_A)_A.setPaint(n,A);else if(!await Cr.setPaint(n,A))return;if(t!==Bc)return}catch(i){if(t!==Bc)return;console.warn("Palette unavailable",i),OA.value=ki.value=ti,xs.busy(!1),xs.error();return}ti=n,OA.value=ki.value=ti,xs.sync(),xs.busy(!1),Jt.open&&an&&ni(n),Dc&&!Jt.open&&br.empty&&!br.full&&((_A||Cr).preview(!0),clearTimeout(xr),xr=setTimeout(Fn,3e3))}function hu(n){Sr.value=n,_A?.setCharacter(+n),Jt.open&&!Pc.hidden&&ni(Br)}Sr.onchange=()=>hu(Sr.value);for(let n of Xa.querySelectorAll("button"))n.onclick=()=>hu(n.dataset.look);function ni(n){if(!an)return;let e=an==="photography"?Ya:an==="about"?"portrait":an,t=au.find(i=>i[0]===e)?.[2]||Oa[an][0];for(let i of Jt.querySelectorAll("[data-stop]"))i.setAttribute("aria-pressed",String(i.dataset.stop===e));if(!_A){Va.src=Cr.detail(e),Va.alt=t+" \xB7 "+OA.selectedOptions[0].textContent,Br=ti;return}Br=n,Xa.hidden=an==="photography"&&Ya!=="photography"||!["about","podcast","reading","jewelry","photography"].includes(an);for(let i of Xa.querySelectorAll("button"))i.setAttribute("aria-pressed",String(+i.dataset.look==+Sr.value));Rc.hidden=e!=="fence";for(let i of Rc.querySelectorAll("button"))i.setAttribute("aria-pressed",String(i.dataset.view==="oblique"===Cs));let A=n===2&&!Cs&&document.querySelector("#base").value==="0"&&(Xa.hidden||Sr.selectedOptions[0]?.hasAttribute("data-print"));Va.src=A?Sc[e]:_A.closeUp(e,Math.max(0,n),n===-1,Cs?.43:void 0,Cs).toDataURL("image/png"),Va.alt=t+" \xB7 "+(n<0?"Black and white model":OA.querySelector('[value="'+n+'"]').textContent),Ni.value=n>=0&&n<11&&n!==2?String(n):"",Ni.classList.toggle("picked",!!Ni.value),lu.forEach(i=>i.setAttribute("aria-pressed",String(+i.dataset.sample===n)))}function Lc(n){n>=0?Pr(n):ni(n)}lu.forEach(n=>n.onclick=()=>Lc(+n.dataset.sample));var Tc={work:"Selected Work",passion:"Passion Projects"};function Ja(n){if(Fn(),Tc[n]){Jt.close(),location.hash==="#"+n?document.getElementById(n).scrollIntoView():location.hash=n;return}if(!Oa[n])return;let[e,t,A]=Oa[n];an=["about","hk","pit","to","jewelry","reading","podcast","photography","skywalk","ferry","fence"].includes(n)?n:null,Pc.hidden=!an,Jt.classList.toggle("travel",n==="photography"),Jt.classList.toggle("rails",n==="fence"),Cs=!1,Ya="photography",Jt.scrollTop=0,document.querySelector("#title").textContent=e,Jt.querySelector(".info").innerHTML="<p>"+t+"</p>"+A.map(i=>{let s=document.getElementById(i+"-link");return s?'<a href="'+s.getAttribute("href")+'">'+s.textContent+"<span>\u2197</span></a>":'<button data-page="'+i+'">'+(Tc[i]??Oa[i][0])+"<span>"+(Tc[i]?"\u2193":"\u2197")+"</span></button>"}).join(""),n==="photography"&&Jt.querySelector(".info").insertAdjacentHTML("beforeend",au.map(([i,s,r])=>'<button data-stop="'+i+'">'+s+"<span>"+r+"</span></button>").join("")),Pc.hidden||ni(+OA.value),Jt.open||Jt.showModal()}document.addEventListener("click",n=>{let e=n.target.closest("[data-stop]");if(e){Ya=e.dataset.stop,ni(Br);return}let t=n.target.closest("[data-page]");t&&Ja(t.dataset.page)});document.querySelector("#close").onclick=()=>Jt.close();Jt.onclick=n=>{if(n.target===Jt){let e=Jt.getBoundingClientRect();(n.clientX<e.left||n.clientX>e.right||n.clientY<e.top||n.clientY>e.bottom)&&Jt.close()}};var Ai=document.querySelector(".tools details");document.addEventListener("pointerdown",n=>{Ai.open&&!Ai.contains(n.target)&&(Ai.open=!1)});Ai.addEventListener("keydown",n=>{n.key==="Escape"&&Ai.open&&(Ai.open=!1,Ai.querySelector("summary").focus())});var Tr=document.querySelector("#world");function uu(){if(Tr.closest(".portable"))return;Fn(),_A=null,Ai.open=!1,Jt.classList.add("portable"),Cr=ou(Tr,Ja,br);let n=ti;ti=2,OA.value=ki.value=ti,xs.sync(),n!==2&&wn.some(e=>e.mode===n)&&Pr(n),Jt.open&&an&&ni(2)}Tr.addEventListener("webglcontextlost",uu,{once:!0});try{Tr.getContext("webgl2",{alpha:!0,antialias:!1,powerPreference:"low-power"})&&(_A=iu(Tr,Ja,null,br))}catch(n){console.warn("3D map unavailable. Using the illustrated map.",n)}_A||uu();{let n=new URLSearchParams(location.search),e=document.getElementById("base"),t=n.get("base");_A&&[...e.options].some(s=>s.value===t)&&(e.value=t,e.onchange());let A=n.get("paint");[...(_A?OA:ki).options].some(s=>s.value===A)&&Pr(+A),n.get("all")==="1"&&document.getElementById("color").click();let i=n.get("scene");(i==="build"||i==="about")&&location.replace(document.getElementById(i+"-link").href),["pit","hk","photography","fence","to","podcast","reading","jewelry"].includes(i)&&(Ja(i),n.has("base")&&!n.has("paint")&&ni(-1))}})();
