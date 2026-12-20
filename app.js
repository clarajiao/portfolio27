(()=>{var ri="ink trim stone wall roof light pane accent red gold wood pine leaf lawn plaza strata sea deep pink iron".split(" "),dh=[["Lagoon","Tangerine roofs, lime foliage and clear mint water.","75503d fff5d7 ebddb0 ebc18c ea8766 b7f5e5 55c8bf 84e7cf e7664a f4c362 c48458 54a06a a9d96c c9de84 eeddb3 67dace 85edcf 537c6d f18a97 b56842"],["Campsite","Stream blue, leafy greens and honey yellow.","593c34 fff1d6 a6beef f9d189 89a6e1 b4eeff 6789c8 f19c77 e96956 f6c166 b97551 51985a 88d676 e6f99c d0ee8e 77ab51 99e8f5 494d81 f4a2ad 845238"],["Sardine","Marine blues with tin highlights, salmon and butter.","14203f fff9df b6cad1 ffe4ae 3089c0 84d6e5 228bb7 44b3d1 f48368 fbd366 b47a4e 498a69 75bdaf b9e8bf f5e3bd 279ecc 65c4dd 1c4972 f6b9a0 23699b"],["Sorbet","Pistachio, peach and blush with a soft russet outline.","90442f fff1d5 f8d8b8 ffe4c2 f6acb2 c5dbea 97b5d0 b1cd75 f38c83 f9d58a d99574 9cac60 c1da83 e0e7a9 fbe2b5 f5b7ac badce2 a17684 f8b8c7 b26c6a"],["Boardwalk","Custard, misty blue and a strawberry red accent.","7f3d29 fff4d6 ffe3a7 ffeeab ee9582 c2d9eb 88b0d3 8dbdd4 e77868 f4bf61 c88a67 799d6b adcc86 cde3ac ffebac cfa070 99d8ce 6d7398 f4b7b4 6a86b1"],["Hotpot","Vermilion, black ink and pale blue with touches of gold.","693e21 fff9e2 f8ddc6 ffe2c4 f45238 bddded 86b9d6 e74a32 f23727 fabe43 d96830 43592e 7c944e c7cd88 f8ddbe 97c5d9 87c3db 161811 f89675 24201a"],["Matsuri","Ivory, gold and lantern red under an indigo sky.","644128 fff7df ead9ac f9ebb9 307f9e b6dddf 428cae d73544 e44449 f0c449 bc8746 406642 76c6af b5df9b f9efcc c49b53 75bcca 16336a e88991 f3bc54"]],gh=[["roof","leaf","sea","wall"],["leaf","gold","wood","light"],["deep","pane","wall","red"],["leaf","pink","wall","light"],["wall","roof","pane","ink"],["red","deep","gold","pane"],["deep","red","gold","plaza"]],Xi=dh.map(([n,e,t],A)=>{let i=t.split(" ").map(r=>"#"+r);if(i.length!==ri.length)throw Error("Invalid palette "+n);let s=Object.fromEntries(ri.map((r,o)=>[r,i[o]]));return{name:n,description:e,colors:i,mode:A+11,chips:gh[A].map(r=>s[r])}}),ph={trim:"fffefa ffffff fffdf4 fff6e7 ffedc5 ffedc9 ffece1",stone:"f2f4f6 ced5db ffdfce dddddd e3bb87 ffe7c2 ded6cc 85959a b2c1c9 f3dfbf",wall:"efd7a2 ffdda9 ffdfad ffdaca ffe6bd",roof:"fba792 ed836b fecebb 6eab9d ff8b62",light:"97cbdb 87c6e2 aad4e6 b9e1fa 9dc6dd 9dcfdc b9e3ef 95c7dd 87bac9 79afc8",pane:"84a9c6 99bed1 8299a7 919da6 88a0a7 7e93ba 87bbcf 5896b3 6490bc",accent:"575e76 9ad6c1 439f90 4abeb3 72baa3 449e91 547ca9 5091af 427982 3669aa",red:"d32640 f34530 f35b56 e0694c e95854 fe706b e76862 fa897c ed716e dc5552 e45b48 e88966",gold:"ffb345 ffc235 ffce5e ffb420 fdd358 f4b834 f4af49 feeaad ffbf34 fabb58 f8c575 ffb67e ffac53 e8be7f",wood:"b3aeaa d59a70 cd8451 e0a070 c5744b 935d46 d98d63 e4944e b45640 995344",pine:"518677 3e9983 41937d 74b5a2 297466 87c9b3",leaf:"a5cfb9 8ecb96 afce99 99d7b0 86aa69 82ceb1 b5d797 9ad6bc",lawn:"b7d491 add19a c6dfae c6dfb9",sea:"7bcadb 77cbe6",deep:"243d52 354f5b 354460 486474 434955 284358 536884 7a5167 50868c 417d84 2e6574 39597c 42787c 416879 277775 387c91 253b63 9baab5",pink:"ffc3d5 e7c6e0 fdc0d1 e5d7ed ffced0",ink:"9d1c3a 29202d 1a1522 2c3042 573445 423447 503d48 633b34 2f384a 383b49 904d35 743933"},mh=Object.fromEntries(Object.entries(ph).flatMap(([n,e])=>e.split(" ").map(t=>[t,n]))),Mh={mall:{"6eab9d":"accent",e8be7f:"wood","99d7b0":"pine",a5cfb9:"pine"},gates:{"575e76":"roof","988ca6":"accent","84a9c6":"light","97cbdb":"pane"},studio:{aad4e6:"accent","87c6e2":"pane"},city:{aad4e6:"pane",ffffff:"wall"},water:{"9ad6c1":"stone"},route:{b9e1fa:"light","919da6":"accent"},bridge:{f4b834:"wood"},maples:{fe8655:"roof",f5ab3e:"gold",e23f39:"red",c33443:"red",f77454:"roof"},cn:{fecebb:"accent"},beijing:{"2354a1":"deep","18396e":"ink","3f78ba":"pane",c83832:"red","872b32":"wood",318985:"sea",eeeef1:"trim",ffcb53:"gold"},paris:{c5744b:"iron",995344:"iron"},nyc:{"439f90":"leaf","82ceb1":"lawn"},photography:{"9ad6c1":"lawn"},rome:{e0a070:"wall",ffdda9:"trim",995344:"wood"},balloon:{"4abeb3":"sea",ff8b62:"roof"},podcast:{ffe6bd:"wall",536884:"deep","7e93ba":"pane"}};function Uc(n,e,t){let A=e.getHexString();if(t?.terrace!=null){let r=t.terrace;return ri.indexOf(["plaza","strata","stone","strata","light"][r])}let i=Mh[n]?.[A]||mh[A];if(i)return ri.indexOf(i);let s=(e.r+e.g+e.b)/3;return ri.indexOf(s<.083?"ink":s>.68?"trim":e.g>e.r&&e.g>e.b?"leaf":e.b>e.r?"pane":e.r>e.g*1.45?"wood":"stone")}var wh=[[2,"Screen Print","#efa0af","#ffdc87","#77c5c2","#62537a"],[4,"Matcha","#285346","#98b96a","#f5d36b","#ee9080"],[3,"Tide","#273a94","#76c3ee","#eaefef","#f88a6a"],[0,"Gouache","#3e789b","#65af94","#fac460","#e06c56"]].map(([n,e,...t])=>({mode:n,name:e,chips:t})),Mn=[...wh,...[16,15,14,13,11,12].map(n=>Xi.find(e=>e.mode===n))];function Nc(n){let e=document.createElement("span");e.className="inks",e.setAttribute("aria-hidden","true");for(let t of n){let A=document.createElement("i");A.style.setProperty("--pigment",t),e.append(A)}return e}function Xc(n,e){let t=document.querySelector("#palette"),A=document.querySelector("#palette-menu"),i=document.querySelector("#palette-label"),s=document.querySelector(".palette-status"),r=t.parentElement,o=Mn.map(({mode:p,name:m,chips:g})=>{let d=document.createElement("button");return d.type="button",d.tabIndex=-1,d.setAttribute("role","menuitemradio"),d.append(Nc(g),m),d.onclick=()=>{u(!0),e(p)},A.append(d),d});function a(){let p=Number(n.value),m=Mn.find(d=>d.mode===p);i.textContent=m?.name||n.selectedOptions[0].textContent,t.setAttribute("aria-label","Palette, "+i.textContent);let g=Nc(m?.chips||[]);g.hidden=!m,t.querySelector(".inks").replaceWith(g),o.forEach((d,b)=>d.setAttribute("aria-checked",String(Mn[b].mode===p)))}function l(){if(A.hidden)return;let p=t.getBoundingClientRect(),m=p.top-18,g=window.innerHeight-p.bottom-18,d=m<A.scrollHeight+2&&g>m,b=Math.max(90,d?g:m);A.style.setProperty("--row",Math.max(34,Math.floor((b-14)/o.length))+"px"),A.classList.toggle("below",d),A.style.setProperty("--available",b+"px")}function c(p){let m=o[(p+o.length)%o.length];m.focus({preventScroll:!0});let g=m.offsetTop-6,d=m.offsetTop+m.offsetHeight+6;g<A.scrollTop?A.scrollTop=g:d>A.scrollTop+A.clientHeight&&(A.scrollTop=d-A.clientHeight)}function f(){document.querySelector(".tools details").open=!1,A.hidden=!1,t.setAttribute("aria-expanded","true"),l(),c(Math.max(0,Mn.findIndex(p=>p.mode===Number(n.value))))}function u(p=!1){A.hidden||(A.hidden=!0,t.setAttribute("aria-expanded","false"),p&&t.focus({preventScroll:!0}))}t.onclick=()=>A.hidden?f():u(),t.onkeydown=p=>{["ArrowUp","ArrowDown"].includes(p.key)&&(p.preventDefault(),f())},A.onkeydown=p=>{let m=o.indexOf(document.activeElement);if(p.key==="Escape"){p.preventDefault(),u(!0);return}if(p.key==="Tab"){u(!0);return}let g={ArrowUp:m-1,ArrowDown:m+1,Home:0,End:o.length-1};if(Object.hasOwn(g,p.key)){p.preventDefault(),c(g[p.key]);return}if(!(!/^[a-z]$/i.test(p.key)||p.metaKey||p.altKey||p.ctrlKey))for(let d=1;d<=o.length;d++){let b=(m+d)%o.length;if(Mn[b].name[0].toLowerCase()===p.key.toLowerCase()){c(b);return}}},document.addEventListener("pointerdown",p=>{r.contains(p.target)||u()}),document.addEventListener("focusin",p=>{r.contains(p.target)||u()}),window.addEventListener("resize",l),window.addEventListener("scroll",l,{passive:!0}),a();let h;return{sync:a,busy(p){t.setAttribute("aria-busy",String(p)),s.textContent=""},error(){s.textContent="Couldn\u2019t load this palette. Keep the palette-assets folder next to the page and try again.",clearTimeout(h),h=setTimeout(()=>s.textContent="",6e3)}}}var qa={hk:"#7aabc9",pit:"#ebbb5f",to:"#f18e81",photography:"#62b9ad",reading:"#aa9ac9",podcast:"#edab76",jewelry:"#df8eaf"};function Vc(n){let e=new Set,t=n.querySelector(".stamps"),A=n.querySelector(".color-label"),i=n.querySelector(".count"),s=Object.keys(qa).map(()=>t.appendChild(document.createElement("i"))),r=!1,o=!1;function a(){let c=e.size,f=s.length,u=c===f,h=u?"Start over":r?c?"Back to collection":"Back to outlines":"Show all colors";n.title=h,n.setAttribute("aria-label",h),n.setAttribute("aria-pressed",String(r||u)),n.classList.toggle("collecting",c>0),A.textContent=c?u?"Start over":r?"Back":"Show all":h,i.textContent=c+" / "+f;let p=[...e];s.forEach((m,g)=>{m.style.setProperty("--ink",qa[p[g]]||"transparent"),m.classList.toggle("found",g<c)})}function l(){e.clear(),r=o=!1,a()}return a(),{clear:l,shouldRestartForPalette(c,f){return c!==f&&e.size===s.length},get full(){return r||e.size===s.length},get empty(){return!o&&!e.size},visit(c){if(!(!c||this.full||e.has(c))){if(c==="route"){o=!0;return}Object.hasOwn(qa,c)&&(e.add(c),a())}},has(c){return c==="route"?o:e.has(c)},toggle(){if(e.size===s.length)return l();r=!r,a()}}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var pf=0,Tl=1,mf=2;var fr=1,Mf=2,hn=3,bn=0,yA=1,GA=2,rn=0,hi=1,Fl=2,Dl=3,Rl=4,wf=5,Jn=100,Ef=101,Qf=102,vf=103,yf=104,xf=200,If=201,bf=202,Sf=203,to=204,Ao=205,Pf=206,Cf=207,Bf=208,Tf=209,Ff=210,Df=211,Rf=212,zf=213,Lf=214,To=0,Fo=1,Do=2,di=3,Ro=4,zo=5,Lo=6,Uo=7,No=0,Uf=1,Nf=2,Tn=0,Xf=1,Vf=2,Of=3,Wf=4,Yf=5,Jf=6,kf=7;var zl=300,xi=301,Ii=302,Xo=303,Vo=304,ur=306,no=1e3,Yn=1001,io=1002,kA=1003,Hf=1004;var hr=1005;var PA=1006,Oo=1007;var Kn=1008;var on=1009,Ll=1010,Ul=1011,hs=1012,Wo=1013,jn=1014,dn=1015,_n=1016,Yo=1017,Jo=1018,ds=1020,Nl=35902,Xl=35899,Vl=1021,Ol=1022,ZA=1023,ts=1026,gs=1027,dr=1028,ko=1029,Wl=1030,Ho=1031;var qo=1033,gr=33776,pr=33777,mr=33778,Mr=33779,Go=35840,Zo=35841,Ko=35842,jo=35843,_o=36196,$o=37492,ea=37496,ta=37808,Aa=37809,na=37810,ia=37811,sa=37812,ra=37813,oa=37814,aa=37815,la=37816,ca=37817,fa=37818,ua=37819,ha=37820,da=37821,ga=36492,pa=36494,ma=36495,Ma=36283,wa=36284,Ea=36285,Qa=36286;var Us=2300,so=2301,eo=2302,El=2400,Ql=2401,vl=2402;var qf=3200,Gf=3201;var Yl=0,Zf=1,Fn="",vA="srgb",gi="srgb-linear",Ns="linear",Nt="srgb";var fi=7680;var yl=519,Kf=512,jf=513,_f=514,Jl=515,$f=516,eu=517,tu=518,Au=519,ro=35044;var kl="300 es",nn=2e3,Xs=2001;var Sn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let A=this._listeners;A[e]===void 0&&(A[e]=[]),A[e].indexOf(t)===-1&&A[e].push(t)}hasEventListener(e,t){let A=this._listeners;return A===void 0?!1:A[e]!==void 0&&A[e].indexOf(t)!==-1}removeEventListener(e,t){let A=this._listeners;if(A===void 0)return;let i=A[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let A=t[e.type];if(A!==void 0){e.target=this;let i=A.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}},fA=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Oc=1234567,Ds=Math.PI/180,As=180/Math.PI;function cn(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,A=Math.random()*4294967295|0;return(fA[n&255]+fA[n>>8&255]+fA[n>>16&255]+fA[n>>24&255]+"-"+fA[e&255]+fA[e>>8&255]+"-"+fA[e>>16&15|64]+fA[e>>24&255]+"-"+fA[t&63|128]+fA[t>>8&255]+"-"+fA[t>>16&255]+fA[t>>24&255]+fA[A&255]+fA[A>>8&255]+fA[A>>16&255]+fA[A>>24&255]).toLowerCase()}function bt(n,e,t){return Math.max(e,Math.min(t,n))}function Hl(n,e){return(n%e+e)%e}function Eh(n,e,t,A,i){return A+(n-e)*(i-A)/(t-e)}function Qh(n,e,t){return n!==e?(t-n)/(e-n):0}function Rs(n,e,t){return(1-t)*n+t*e}function vh(n,e,t,A){return Rs(n,e,1-Math.exp(-t*A))}function yh(n,e=1){return e-Math.abs(Hl(n,e*2)-e)}function xh(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Ih(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function bh(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Sh(n,e){return n+Math.random()*(e-n)}function Ph(n){return n*(.5-Math.random())}function Ch(n){n!==void 0&&(Oc=n);let e=Oc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Bh(n){return n*Ds}function Th(n){return n*As}function Fh(n){return(n&n-1)===0&&n!==0}function Dh(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Rh(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function zh(n,e,t,A,i){let s=Math.cos,r=Math.sin,o=s(t/2),a=r(t/2),l=s((e+A)/2),c=r((e+A)/2),f=s((e-A)/2),u=r((e-A)/2),h=s((A-e)/2),p=r((A-e)/2);switch(i){case"XYX":n.set(o*c,a*f,a*u,o*l);break;case"YZY":n.set(a*u,o*c,a*f,o*l);break;case"ZXZ":n.set(a*f,a*u,o*c,o*l);break;case"XZX":n.set(o*c,a*p,a*h,o*l);break;case"YXY":n.set(a*h,o*c,a*p,o*l);break;case"ZYZ":n.set(a*p,a*h,o*c,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function An(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ut(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var gA={DEG2RAD:Ds,RAD2DEG:As,generateUUID:cn,clamp:bt,euclideanModulo:Hl,mapLinear:Eh,inverseLerp:Qh,lerp:Rs,damp:vh,pingpong:yh,smoothstep:xh,smootherstep:Ih,randInt:bh,randFloat:Sh,randFloatSpread:Ph,seededRandom:Ch,degToRad:Bh,radToDeg:Th,isPowerOfTwo:Fh,ceilPowerOfTwo:Dh,floorPowerOfTwo:Rh,setQuaternionFromProperEuler:zh,normalize:Ut,denormalize:An},Oe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,A=this.y,i=e.elements;return this.x=i[0]*t+i[3]*A+i[6],this.y=i[1]*t+i[4]*A+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this}clampLength(e,t){let A=this.length();return this.divideScalar(A||1).multiplyScalar(bt(A,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let A=this.dot(e)/t;return Math.acos(bt(A,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,A=this.y-e.y;return t*t+A*A}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,A){return this.x=e.x+(t.x-e.x)*A,this.y=e.y+(t.y-e.y)*A,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let A=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*A-r*i+e.x,this.y=s*i+r*A+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pn=class{constructor(e=0,t=0,A=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=A,this._w=i}static slerpFlat(e,t,A,i,s,r,o){let a=A[i+0],l=A[i+1],c=A[i+2],f=A[i+3],u=s[r+0],h=s[r+1],p=s[r+2],m=s[r+3];if(o===0){e[t+0]=a,e[t+1]=l,e[t+2]=c,e[t+3]=f;return}if(o===1){e[t+0]=u,e[t+1]=h,e[t+2]=p,e[t+3]=m;return}if(f!==m||a!==u||l!==h||c!==p){let g=1-o,d=a*u+l*h+c*p+f*m,b=d>=0?1:-1,x=1-d*d;if(x>Number.EPSILON){let L=Math.sqrt(x),D=Math.atan2(L,d*b);g=Math.sin(g*D)/L,o=Math.sin(o*D)/L}let w=o*b;if(a=a*g+u*w,l=l*g+h*w,c=c*g+p*w,f=f*g+m*w,g===1-o){let L=1/Math.sqrt(a*a+l*l+c*c+f*f);a*=L,l*=L,c*=L,f*=L}}e[t]=a,e[t+1]=l,e[t+2]=c,e[t+3]=f}static multiplyQuaternionsFlat(e,t,A,i,s,r){let o=A[i],a=A[i+1],l=A[i+2],c=A[i+3],f=s[r],u=s[r+1],h=s[r+2],p=s[r+3];return e[t]=o*p+c*f+a*h-l*u,e[t+1]=a*p+c*u+l*f-o*h,e[t+2]=l*p+c*h+o*u-a*f,e[t+3]=c*p-o*f-a*u-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,A,i){return this._x=e,this._y=t,this._z=A,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let A=e._x,i=e._y,s=e._z,r=e._order,o=Math.cos,a=Math.sin,l=o(A/2),c=o(i/2),f=o(s/2),u=a(A/2),h=a(i/2),p=a(s/2);switch(r){case"XYZ":this._x=u*c*f+l*h*p,this._y=l*h*f-u*c*p,this._z=l*c*p+u*h*f,this._w=l*c*f-u*h*p;break;case"YXZ":this._x=u*c*f+l*h*p,this._y=l*h*f-u*c*p,this._z=l*c*p-u*h*f,this._w=l*c*f+u*h*p;break;case"ZXY":this._x=u*c*f-l*h*p,this._y=l*h*f+u*c*p,this._z=l*c*p+u*h*f,this._w=l*c*f-u*h*p;break;case"ZYX":this._x=u*c*f-l*h*p,this._y=l*h*f+u*c*p,this._z=l*c*p-u*h*f,this._w=l*c*f+u*h*p;break;case"YZX":this._x=u*c*f+l*h*p,this._y=l*h*f+u*c*p,this._z=l*c*p-u*h*f,this._w=l*c*f-u*h*p;break;case"XZY":this._x=u*c*f-l*h*p,this._y=l*h*f-u*c*p,this._z=l*c*p+u*h*f,this._w=l*c*f+u*h*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let A=t/2,i=Math.sin(A);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(A),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,A=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],f=t[10],u=A+o+f;if(u>0){let h=.5/Math.sqrt(u+1);this._w=.25/h,this._x=(c-a)*h,this._y=(s-l)*h,this._z=(r-i)*h}else if(A>o&&A>f){let h=2*Math.sqrt(1+A-o-f);this._w=(c-a)/h,this._x=.25*h,this._y=(i+r)/h,this._z=(s+l)/h}else if(o>f){let h=2*Math.sqrt(1+o-A-f);this._w=(s-l)/h,this._x=(i+r)/h,this._y=.25*h,this._z=(a+c)/h}else{let h=2*Math.sqrt(1+f-A-o);this._w=(r-i)/h,this._x=(s+l)/h,this._y=(a+c)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let A=e.dot(t)+1;return A<1e-8?(A=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=A):(this._x=0,this._y=-e.z,this._z=e.y,this._w=A)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=A),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(bt(this.dot(e),-1,1)))}rotateTowards(e,t){let A=this.angleTo(e);if(A===0)return this;let i=Math.min(1,t/A);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let A=e._x,i=e._y,s=e._z,r=e._w,o=t._x,a=t._y,l=t._z,c=t._w;return this._x=A*c+r*o+i*l-s*a,this._y=i*c+r*a+s*o-A*l,this._z=s*c+r*l+A*a-i*o,this._w=r*c-A*o-i*a-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let A=this._x,i=this._y,s=this._z,r=this._w,o=r*e._w+A*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=r,this._x=A,this._y=i,this._z=s,this;let a=1-o*o;if(a<=Number.EPSILON){let h=1-t;return this._w=h*r+t*this._w,this._x=h*A+t*this._x,this._y=h*i+t*this._y,this._z=h*s+t*this._z,this.normalize(),this}let l=Math.sqrt(a),c=Math.atan2(l,o),f=Math.sin((1-t)*c)/l,u=Math.sin(t*c)/l;return this._w=r*f+this._w*u,this._x=A*f+this._x*u,this._y=i*f+this._y*u,this._z=s*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,A){return this.copy(e).slerp(t,A)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),A=Math.random(),i=Math.sqrt(1-A),s=Math.sqrt(A);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class n{constructor(e=0,t=0,A=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=A}set(e,t,A){return A===void 0&&(A=this.z),this.x=e,this.y=t,this.z=A,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,A=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*A+s[6]*i,this.y=s[1]*t+s[4]*A+s[7]*i,this.z=s[2]*t+s[5]*A+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,A=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*A+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*A+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*A+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*A+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,A=this.y,i=this.z,s=e.x,r=e.y,o=e.z,a=e.w,l=2*(r*i-o*A),c=2*(o*t-s*i),f=2*(s*A-r*t);return this.x=t+a*l+r*f-o*c,this.y=A+a*c+o*l-s*f,this.z=i+a*f+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,A=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*A+s[8]*i,this.y=s[1]*t+s[5]*A+s[9]*i,this.z=s[2]*t+s[6]*A+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this.z=bt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this.z=bt(this.z,e,t),this}clampLength(e,t){let A=this.length();return this.divideScalar(A||1).multiplyScalar(bt(A,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,A){return this.x=e.x+(t.x-e.x)*A,this.y=e.y+(t.y-e.y)*A,this.z=e.z+(t.z-e.z)*A,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let A=e.x,i=e.y,s=e.z,r=t.x,o=t.y,a=t.z;return this.x=i*a-s*o,this.y=s*r-A*a,this.z=A*o-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let A=e.dot(this)/t;return this.copy(e).multiplyScalar(A)}projectOnPlane(e){return Ga.copy(this).projectOnVector(e),this.sub(Ga)}reflect(e){return this.sub(Ga.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let A=this.dot(e)/t;return Math.acos(bt(A,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,A=this.y-e.y,i=this.z-e.z;return t*t+A*A+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,A){let i=Math.sin(t)*e;return this.x=i*Math.sin(A),this.y=Math.cos(t)*e,this.z=i*Math.cos(A),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,A){return this.x=e*Math.sin(t),this.y=A,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),A=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=A,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,A=Math.sqrt(1-t*t);return this.x=A*Math.cos(e),this.y=t,this.z=A*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ga=new k,Wc=new Pn,Ct=class n{constructor(e,t,A,i,s,r,o,a,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,A,i,s,r,o,a,l)}set(e,t,A,i,s,r,o,a,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=o,c[3]=t,c[4]=s,c[5]=a,c[6]=A,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,A=e.elements;return t[0]=A[0],t[1]=A[1],t[2]=A[2],t[3]=A[3],t[4]=A[4],t[5]=A[5],t[6]=A[6],t[7]=A[7],t[8]=A[8],this}extractBasis(e,t,A){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),A.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let A=e.elements,i=t.elements,s=this.elements,r=A[0],o=A[3],a=A[6],l=A[1],c=A[4],f=A[7],u=A[2],h=A[5],p=A[8],m=i[0],g=i[3],d=i[6],b=i[1],x=i[4],w=i[7],L=i[2],D=i[5],W=i[8];return s[0]=r*m+o*b+a*L,s[3]=r*g+o*x+a*D,s[6]=r*d+o*w+a*W,s[1]=l*m+c*b+f*L,s[4]=l*g+c*x+f*D,s[7]=l*d+c*w+f*W,s[2]=u*m+h*b+p*L,s[5]=u*g+h*x+p*D,s[8]=u*d+h*w+p*W,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],A=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8];return t*r*c-t*o*l-A*s*c+A*o*a+i*s*l-i*r*a}invert(){let e=this.elements,t=e[0],A=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8],f=c*r-o*l,u=o*a-c*s,h=l*s-r*a,p=t*f+A*u+i*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=f*m,e[1]=(i*l-c*A)*m,e[2]=(o*A-i*r)*m,e[3]=u*m,e[4]=(c*t-i*a)*m,e[5]=(i*s-o*t)*m,e[6]=h*m,e[7]=(A*a-l*t)*m,e[8]=(r*t-A*s)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,A,i,s,r,o){let a=Math.cos(s),l=Math.sin(s);return this.set(A*a,A*l,-A*(a*r+l*o)+r+e,-i*l,i*a,-i*(-l*r+a*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Za.makeScale(e,t)),this}rotate(e){return this.premultiply(Za.makeRotation(-e)),this}translate(e,t){return this.premultiply(Za.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),A=Math.sin(e);return this.set(t,-A,0,A,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,A=e.elements;for(let i=0;i<9;i++)if(t[i]!==A[i])return!1;return!0}fromArray(e,t=0){for(let A=0;A<9;A++)this.elements[A]=e[A+t];return this}toArray(e=[],t=0){let A=this.elements;return e[t]=A[0],e[t+1]=A[1],e[t+2]=A[2],e[t+3]=A[3],e[t+4]=A[4],e[t+5]=A[5],e[t+6]=A[6],e[t+7]=A[7],e[t+8]=A[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Za=new Ct;function ql(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Vs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function nu(){let n=Vs("canvas");return n.style.display="block",n}var Yc={};function ns(n){n in Yc||(Yc[n]=!0,console.warn(n))}function iu(n,e,t){return new Promise(function(A,i){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:i();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:A()}}setTimeout(s,t)})}var Jc=new Ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kc=new Ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lh(){let n={enabled:!0,workingColorSpace:gi,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Nt&&(i.r=In(i.r),i.g=In(i.g),i.b=In(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Nt&&(i.r=es(i.r),i.g=es(i.g),i.b=es(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Fn?Ns:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return ns("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return ns("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],A=[.3127,.329];return n.define({[gi]:{primaries:e,whitePoint:A,transfer:Ns,toXYZ:Jc,fromXYZ:kc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vA},outputColorSpaceConfig:{drawingBufferColorSpace:vA}},[vA]:{primaries:e,whitePoint:A,transfer:Nt,toXYZ:Jc,fromXYZ:kc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vA}}}),n}var zt=Lh();function In(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function es(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Vi,oo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let A;if(e instanceof HTMLCanvasElement)A=e;else{Vi===void 0&&(Vi=Vs("canvas")),Vi.width=e.width,Vi.height=e.height;let i=Vi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),A=Vi}return A.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Vs("canvas");t.width=e.width,t.height=e.height;let A=t.getContext("2d");A.drawImage(e,0,0,e.width,e.height);let i=A.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=In(s[r]/255)*255;return A.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let A=0;A<t.length;A++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[A]=Math.floor(In(t[A]/255)*255):t[A]=In(t[A]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Uh=0,is=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Uh++}),this.uuid=cn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let A={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?s.push(Ka(i[r].image)):s.push(Ka(i[r]))}else s=Ka(i);A.url=s}return t||(e.images[this.uuid]=A),A}};function Ka(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?oo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Nh=0,ja=new k,CA=class n extends Sn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,A=Yn,i=Yn,s=PA,r=Kn,o=ZA,a=on,l=n.DEFAULT_ANISOTROPY,c=Fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nh++}),this.uuid=cn(),this.name="",this.source=new is(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=A,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=a,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ct,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ja).x}get height(){return this.source.getSize(ja).y}get depth(){return this.source.getSize(ja).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let A=e[t];if(A===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&A&&i.isVector2&&A.isVector2||i&&A&&i.isVector3&&A.isVector3||i&&A&&i.isMatrix3&&A.isMatrix3?i.copy(A):this[t]=A}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let A={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(A.userData=this.userData),t||(e.textures[this.uuid]=A),A}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case no:e.x=e.x-Math.floor(e.x);break;case Yn:e.x=e.x<0?0:1;break;case io:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case no:e.y=e.y-Math.floor(e.y);break;case Yn:e.y=e.y<0?0:1;break;case io:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};CA.DEFAULT_IMAGE=null;CA.DEFAULT_MAPPING=zl;CA.DEFAULT_ANISOTROPY=1;var Xt=class n{constructor(e=0,t=0,A=0,i=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=A,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,A,i){return this.x=e,this.y=t,this.z=A,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,A=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*A+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*A+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*A+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*A+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,A,i,s,a=e.elements,l=a[0],c=a[4],f=a[8],u=a[1],h=a[5],p=a[9],m=a[2],g=a[6],d=a[10];if(Math.abs(c-u)<.01&&Math.abs(f-m)<.01&&Math.abs(p-g)<.01){if(Math.abs(c+u)<.1&&Math.abs(f+m)<.1&&Math.abs(p+g)<.1&&Math.abs(l+h+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(l+1)/2,w=(h+1)/2,L=(d+1)/2,D=(c+u)/4,W=(f+m)/4,q=(p+g)/4;return x>w&&x>L?x<.01?(A=0,i=.707106781,s=.707106781):(A=Math.sqrt(x),i=D/A,s=W/A):w>L?w<.01?(A=.707106781,i=0,s=.707106781):(i=Math.sqrt(w),A=D/i,s=q/i):L<.01?(A=.707106781,i=.707106781,s=0):(s=Math.sqrt(L),A=W/s,i=q/s),this.set(A,i,s,t),this}let b=Math.sqrt((g-p)*(g-p)+(f-m)*(f-m)+(u-c)*(u-c));return Math.abs(b)<.001&&(b=1),this.x=(g-p)/b,this.y=(f-m)/b,this.z=(u-c)/b,this.w=Math.acos((l+h+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this.z=bt(this.z,e.z,t.z),this.w=bt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this.z=bt(this.z,e,t),this.w=bt(this.w,e,t),this}clampLength(e,t){let A=this.length();return this.divideScalar(A||1).multiplyScalar(bt(A,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,A){return this.x=e.x+(t.x-e.x)*A,this.y=e.y+(t.y-e.y)*A,this.z=e.z+(t.z-e.z)*A,this.w=e.w+(t.w-e.w)*A,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ao=class extends Sn{constructor(e=1,t=1,A={}){super(),A=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:PA,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},A),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=A.depth,this.scissor=new Xt(0,0,e,t),this.scissorTest=!1,this.viewport=new Xt(0,0,e,t);let i={width:e,height:t,depth:A.depth},s=new CA(i);this.textures=[];let r=A.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(A),this.depthBuffer=A.depthBuffer,this.stencilBuffer=A.stencilBuffer,this.resolveDepthBuffer=A.resolveDepthBuffer,this.resolveStencilBuffer=A.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=A.depthTexture,this.samples=A.samples,this.multiview=A.multiview}_setTextureOptions(e={}){let t={minFilter:PA,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let A=0;A<this.textures.length;A++)this.textures[A].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,A=1){if(this.width!==e||this.height!==t||this.depth!==A){this.width=e,this.height=t,this.depth=A;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=A,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,A=e.textures.length;t<A;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new is(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},BA=class extends ao{constructor(e=1,t=1,A={}){super(e,t,A),this.isWebGLRenderTarget=!0}},Os=class extends CA{constructor(e=null,t=1,A=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:A,depth:i},this.magFilter=kA,this.minFilter=kA,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var lo=class extends CA{constructor(e=null,t=1,A=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:A,depth:i},this.magFilter=kA,this.minFilter=kA,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zA=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,A=e.length;t<A;t+=3)this.expandByPoint($A.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,A=e.count;t<A;t++)this.expandByPoint($A.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,A=e.length;t<A;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let A=$A.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(A),this.max.copy(e).add(A),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let A=e.geometry;if(A!==void 0){let s=A.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,$A):$A.fromBufferAttribute(s,r),$A.applyMatrix4(e.matrixWorld),this.expandByPoint($A);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fr.copy(e.boundingBox)):(A.boundingBox===null&&A.computeBoundingBox(),Fr.copy(A.boundingBox)),Fr.applyMatrix4(e.matrixWorld),this.union(Fr)}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$A),$A.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,A;return e.normal.x>0?(t=e.normal.x*this.min.x,A=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,A=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,A+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,A+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,A+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,A+=e.normal.z*this.min.z),t<=-e.constant&&A>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ps),Dr.subVectors(this.max,Ps),Oi.subVectors(e.a,Ps),Wi.subVectors(e.b,Ps),Yi.subVectors(e.c,Ps),Ln.subVectors(Wi,Oi),Un.subVectors(Yi,Wi),oi.subVectors(Oi,Yi);let t=[0,-Ln.z,Ln.y,0,-Un.z,Un.y,0,-oi.z,oi.y,Ln.z,0,-Ln.x,Un.z,0,-Un.x,oi.z,0,-oi.x,-Ln.y,Ln.x,0,-Un.y,Un.x,0,-oi.y,oi.x,0];return!_a(t,Oi,Wi,Yi,Dr)||(t=[1,0,0,0,1,0,0,0,1],!_a(t,Oi,Wi,Yi,Dr))?!1:(Rr.crossVectors(Ln,Un),t=[Rr.x,Rr.y,Rr.z],_a(t,Oi,Wi,Yi,Dr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$A).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($A).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},wn=[new k,new k,new k,new k,new k,new k,new k,new k],$A=new k,Fr=new zA,Oi=new k,Wi=new k,Yi=new k,Ln=new k,Un=new k,oi=new k,Ps=new k,Dr=new k,Rr=new k,ai=new k;function _a(n,e,t,A,i){for(let s=0,r=n.length-3;s<=r;s+=3){ai.fromArray(n,s);let o=i.x*Math.abs(ai.x)+i.y*Math.abs(ai.y)+i.z*Math.abs(ai.z),a=e.dot(ai),l=t.dot(ai),c=A.dot(ai);if(Math.max(-Math.max(a,l,c),Math.min(a,l,c))>o)return!1}return!0}var Xh=new zA,Cs=new k,$a=new k,fn=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let A=this.center;t!==void 0?A.copy(t):Xh.setFromPoints(e).getCenter(A);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,A.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let A=this.center.distanceToSquared(e);return t.copy(e),A>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Cs.subVectors(e,this.center);let t=Cs.lengthSq();if(t>this.radius*this.radius){let A=Math.sqrt(t),i=(A-this.radius)*.5;this.center.addScaledVector(Cs,i/A),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($a.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Cs.copy(e.center).add($a)),this.expandByPoint(Cs.copy(e.center).sub($a))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},En=new k,el=new k,zr=new k,Nn=new k,tl=new k,Lr=new k,Al=new k,Ws=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,En)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let A=t.dot(this.direction);return A<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,A)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=En.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(En.copy(this.origin).addScaledVector(this.direction,t),En.distanceToSquared(e))}distanceSqToSegment(e,t,A,i){el.copy(e).add(t).multiplyScalar(.5),zr.copy(t).sub(e).normalize(),Nn.copy(this.origin).sub(el);let s=e.distanceTo(t)*.5,r=-this.direction.dot(zr),o=Nn.dot(this.direction),a=-Nn.dot(zr),l=Nn.lengthSq(),c=Math.abs(1-r*r),f,u,h,p;if(c>0)if(f=r*a-o,u=r*o-a,p=s*c,f>=0)if(u>=-p)if(u<=p){let m=1/c;f*=m,u*=m,h=f*(f+r*u+2*o)+u*(r*f+u+2*a)+l}else u=s,f=Math.max(0,-(r*u+o)),h=-f*f+u*(u+2*a)+l;else u=-s,f=Math.max(0,-(r*u+o)),h=-f*f+u*(u+2*a)+l;else u<=-p?(f=Math.max(0,-(-r*s+o)),u=f>0?-s:Math.min(Math.max(-s,-a),s),h=-f*f+u*(u+2*a)+l):u<=p?(f=0,u=Math.min(Math.max(-s,-a),s),h=u*(u+2*a)+l):(f=Math.max(0,-(r*s+o)),u=f>0?s:Math.min(Math.max(-s,-a),s),h=-f*f+u*(u+2*a)+l);else u=r>0?-s:s,f=Math.max(0,-(r*u+o)),h=-f*f+u*(u+2*a)+l;return A&&A.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(el).addScaledVector(zr,u),h}intersectSphere(e,t){En.subVectors(e.center,this.origin);let A=En.dot(this.direction),i=En.dot(En)-A*A,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=A-r,a=A+r;return a<0?null:o<0?this.at(a,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let A=-(this.origin.dot(e.normal)+e.constant)/t;return A>=0?A:null}intersectPlane(e,t){let A=this.distanceToPlane(e);return A===null?null:this.at(A,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let A,i,s,r,o,a,l=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(A=(e.min.x-u.x)*l,i=(e.max.x-u.x)*l):(A=(e.max.x-u.x)*l,i=(e.min.x-u.x)*l),c>=0?(s=(e.min.y-u.y)*c,r=(e.max.y-u.y)*c):(s=(e.max.y-u.y)*c,r=(e.min.y-u.y)*c),A>r||s>i||((s>A||isNaN(A))&&(A=s),(r<i||isNaN(i))&&(i=r),f>=0?(o=(e.min.z-u.z)*f,a=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,a=(e.min.z-u.z)*f),A>a||o>i)||((o>A||A!==A)&&(A=o),(a<i||i!==i)&&(i=a),i<0)?null:this.at(A>=0?A:i,t)}intersectsBox(e){return this.intersectBox(e,En)!==null}intersectTriangle(e,t,A,i,s){tl.subVectors(t,e),Lr.subVectors(A,e),Al.crossVectors(tl,Lr);let r=this.direction.dot(Al),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Nn.subVectors(this.origin,e);let a=o*this.direction.dot(Lr.crossVectors(Nn,Lr));if(a<0)return null;let l=o*this.direction.dot(tl.cross(Nn));if(l<0||a+l>r)return null;let c=-o*Nn.dot(Al);return c<0?null:this.at(c/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wt=class n{constructor(e,t,A,i,s,r,o,a,l,c,f,u,h,p,m,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,A,i,s,r,o,a,l,c,f,u,h,p,m,g)}set(e,t,A,i,s,r,o,a,l,c,f,u,h,p,m,g){let d=this.elements;return d[0]=e,d[4]=t,d[8]=A,d[12]=i,d[1]=s,d[5]=r,d[9]=o,d[13]=a,d[2]=l,d[6]=c,d[10]=f,d[14]=u,d[3]=h,d[7]=p,d[11]=m,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,A=e.elements;return t[0]=A[0],t[1]=A[1],t[2]=A[2],t[3]=A[3],t[4]=A[4],t[5]=A[5],t[6]=A[6],t[7]=A[7],t[8]=A[8],t[9]=A[9],t[10]=A[10],t[11]=A[11],t[12]=A[12],t[13]=A[13],t[14]=A[14],t[15]=A[15],this}copyPosition(e){let t=this.elements,A=e.elements;return t[12]=A[12],t[13]=A[13],t[14]=A[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,A){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),A.setFromMatrixColumn(this,2),this}makeBasis(e,t,A){return this.set(e.x,t.x,A.x,0,e.y,t.y,A.y,0,e.z,t.z,A.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,A=e.elements,i=1/Ji.setFromMatrixColumn(e,0).length(),s=1/Ji.setFromMatrixColumn(e,1).length(),r=1/Ji.setFromMatrixColumn(e,2).length();return t[0]=A[0]*i,t[1]=A[1]*i,t[2]=A[2]*i,t[3]=0,t[4]=A[4]*s,t[5]=A[5]*s,t[6]=A[6]*s,t[7]=0,t[8]=A[8]*r,t[9]=A[9]*r,t[10]=A[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,A=e.x,i=e.y,s=e.z,r=Math.cos(A),o=Math.sin(A),a=Math.cos(i),l=Math.sin(i),c=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let u=r*c,h=r*f,p=o*c,m=o*f;t[0]=a*c,t[4]=-a*f,t[8]=l,t[1]=h+p*l,t[5]=u-m*l,t[9]=-o*a,t[2]=m-u*l,t[6]=p+h*l,t[10]=r*a}else if(e.order==="YXZ"){let u=a*c,h=a*f,p=l*c,m=l*f;t[0]=u+m*o,t[4]=p*o-h,t[8]=r*l,t[1]=r*f,t[5]=r*c,t[9]=-o,t[2]=h*o-p,t[6]=m+u*o,t[10]=r*a}else if(e.order==="ZXY"){let u=a*c,h=a*f,p=l*c,m=l*f;t[0]=u-m*o,t[4]=-r*f,t[8]=p+h*o,t[1]=h+p*o,t[5]=r*c,t[9]=m-u*o,t[2]=-r*l,t[6]=o,t[10]=r*a}else if(e.order==="ZYX"){let u=r*c,h=r*f,p=o*c,m=o*f;t[0]=a*c,t[4]=p*l-h,t[8]=u*l+m,t[1]=a*f,t[5]=m*l+u,t[9]=h*l-p,t[2]=-l,t[6]=o*a,t[10]=r*a}else if(e.order==="YZX"){let u=r*a,h=r*l,p=o*a,m=o*l;t[0]=a*c,t[4]=m-u*f,t[8]=p*f+h,t[1]=f,t[5]=r*c,t[9]=-o*c,t[2]=-l*c,t[6]=h*f+p,t[10]=u-m*f}else if(e.order==="XZY"){let u=r*a,h=r*l,p=o*a,m=o*l;t[0]=a*c,t[4]=-f,t[8]=l*c,t[1]=u*f+m,t[5]=r*c,t[9]=h*f-p,t[2]=p*f-h,t[6]=o*c,t[10]=m*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vh,e,Oh)}lookAt(e,t,A){let i=this.elements;return DA.subVectors(e,t),DA.lengthSq()===0&&(DA.z=1),DA.normalize(),Xn.crossVectors(A,DA),Xn.lengthSq()===0&&(Math.abs(A.z)===1?DA.x+=1e-4:DA.z+=1e-4,DA.normalize(),Xn.crossVectors(A,DA)),Xn.normalize(),Ur.crossVectors(DA,Xn),i[0]=Xn.x,i[4]=Ur.x,i[8]=DA.x,i[1]=Xn.y,i[5]=Ur.y,i[9]=DA.y,i[2]=Xn.z,i[6]=Ur.z,i[10]=DA.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let A=e.elements,i=t.elements,s=this.elements,r=A[0],o=A[4],a=A[8],l=A[12],c=A[1],f=A[5],u=A[9],h=A[13],p=A[2],m=A[6],g=A[10],d=A[14],b=A[3],x=A[7],w=A[11],L=A[15],D=i[0],W=i[4],q=i[8],S=i[12],I=i[1],Y=i[5],te=i[9],re=i[13],le=i[2],he=i[6],ge=i[10],Fe=i[14],fe=i[3],Je=i[7],$e=i[11],Ke=i[15];return s[0]=r*D+o*I+a*le+l*fe,s[4]=r*W+o*Y+a*he+l*Je,s[8]=r*q+o*te+a*ge+l*$e,s[12]=r*S+o*re+a*Fe+l*Ke,s[1]=c*D+f*I+u*le+h*fe,s[5]=c*W+f*Y+u*he+h*Je,s[9]=c*q+f*te+u*ge+h*$e,s[13]=c*S+f*re+u*Fe+h*Ke,s[2]=p*D+m*I+g*le+d*fe,s[6]=p*W+m*Y+g*he+d*Je,s[10]=p*q+m*te+g*ge+d*$e,s[14]=p*S+m*re+g*Fe+d*Ke,s[3]=b*D+x*I+w*le+L*fe,s[7]=b*W+x*Y+w*he+L*Je,s[11]=b*q+x*te+w*ge+L*$e,s[15]=b*S+x*re+w*Fe+L*Ke,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],A=e[4],i=e[8],s=e[12],r=e[1],o=e[5],a=e[9],l=e[13],c=e[2],f=e[6],u=e[10],h=e[14],p=e[3],m=e[7],g=e[11],d=e[15];return p*(+s*a*f-i*l*f-s*o*u+A*l*u+i*o*h-A*a*h)+m*(+t*a*h-t*l*u+s*r*u-i*r*h+i*l*c-s*a*c)+g*(+t*l*f-t*o*h-s*r*f+A*r*h+s*o*c-A*l*c)+d*(-i*o*c-t*a*f+t*o*u+i*r*f-A*r*u+A*a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,A){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=A),this}invert(){let e=this.elements,t=e[0],A=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8],f=e[9],u=e[10],h=e[11],p=e[12],m=e[13],g=e[14],d=e[15],b=f*g*l-m*u*l+m*a*h-o*g*h-f*a*d+o*u*d,x=p*u*l-c*g*l-p*a*h+r*g*h+c*a*d-r*u*d,w=c*m*l-p*f*l+p*o*h-r*m*h-c*o*d+r*f*d,L=p*f*a-c*m*a-p*o*u+r*m*u+c*o*g-r*f*g,D=t*b+A*x+i*w+s*L;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/D;return e[0]=b*W,e[1]=(m*u*s-f*g*s-m*i*h+A*g*h+f*i*d-A*u*d)*W,e[2]=(o*g*s-m*a*s+m*i*l-A*g*l-o*i*d+A*a*d)*W,e[3]=(f*a*s-o*u*s-f*i*l+A*u*l+o*i*h-A*a*h)*W,e[4]=x*W,e[5]=(c*g*s-p*u*s+p*i*h-t*g*h-c*i*d+t*u*d)*W,e[6]=(p*a*s-r*g*s-p*i*l+t*g*l+r*i*d-t*a*d)*W,e[7]=(r*u*s-c*a*s+c*i*l-t*u*l-r*i*h+t*a*h)*W,e[8]=w*W,e[9]=(p*f*s-c*m*s-p*A*h+t*m*h+c*A*d-t*f*d)*W,e[10]=(r*m*s-p*o*s+p*A*l-t*m*l-r*A*d+t*o*d)*W,e[11]=(c*o*s-r*f*s-c*A*l+t*f*l+r*A*h-t*o*h)*W,e[12]=L*W,e[13]=(c*m*i-p*f*i+p*A*u-t*m*u-c*A*g+t*f*g)*W,e[14]=(p*o*i-r*m*i-p*A*a+t*m*a+r*A*g-t*o*g)*W,e[15]=(r*f*i-c*o*i+c*A*a-t*f*a-r*A*u+t*o*u)*W,this}scale(e){let t=this.elements,A=e.x,i=e.y,s=e.z;return t[0]*=A,t[4]*=i,t[8]*=s,t[1]*=A,t[5]*=i,t[9]*=s,t[2]*=A,t[6]*=i,t[10]*=s,t[3]*=A,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],A=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,A,i))}makeTranslation(e,t,A){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,A,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),A=Math.sin(e);return this.set(1,0,0,0,0,t,-A,0,0,A,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),A=Math.sin(e);return this.set(t,0,A,0,0,1,0,0,-A,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),A=Math.sin(e);return this.set(t,-A,0,0,A,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let A=Math.cos(t),i=Math.sin(t),s=1-A,r=e.x,o=e.y,a=e.z,l=s*r,c=s*o;return this.set(l*r+A,l*o-i*a,l*a+i*o,0,l*o+i*a,c*o+A,c*a-i*r,0,l*a-i*o,c*a+i*r,s*a*a+A,0,0,0,0,1),this}makeScale(e,t,A){return this.set(e,0,0,0,0,t,0,0,0,0,A,0,0,0,0,1),this}makeShear(e,t,A,i,s,r){return this.set(1,A,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,A){let i=this.elements,s=t._x,r=t._y,o=t._z,a=t._w,l=s+s,c=r+r,f=o+o,u=s*l,h=s*c,p=s*f,m=r*c,g=r*f,d=o*f,b=a*l,x=a*c,w=a*f,L=A.x,D=A.y,W=A.z;return i[0]=(1-(m+d))*L,i[1]=(h+w)*L,i[2]=(p-x)*L,i[3]=0,i[4]=(h-w)*D,i[5]=(1-(u+d))*D,i[6]=(g+b)*D,i[7]=0,i[8]=(p+x)*W,i[9]=(g-b)*W,i[10]=(1-(u+m))*W,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,A){let i=this.elements,s=Ji.set(i[0],i[1],i[2]).length(),r=Ji.set(i[4],i[5],i[6]).length(),o=Ji.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],en.copy(this);let l=1/s,c=1/r,f=1/o;return en.elements[0]*=l,en.elements[1]*=l,en.elements[2]*=l,en.elements[4]*=c,en.elements[5]*=c,en.elements[6]*=c,en.elements[8]*=f,en.elements[9]*=f,en.elements[10]*=f,t.setFromRotationMatrix(en),A.x=s,A.y=r,A.z=o,this}makePerspective(e,t,A,i,s,r,o=nn,a=!1){let l=this.elements,c=2*s/(t-e),f=2*s/(A-i),u=(t+e)/(t-e),h=(A+i)/(A-i),p,m;if(a)p=s/(r-s),m=r*s/(r-s);else if(o===nn)p=-(r+s)/(r-s),m=-2*r*s/(r-s);else if(o===Xs)p=-r/(r-s),m=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,A,i,s,r,o=nn,a=!1){let l=this.elements,c=2/(t-e),f=2/(A-i),u=-(t+e)/(t-e),h=-(A+i)/(A-i),p,m;if(a)p=1/(r-s),m=r/(r-s);else if(o===nn)p=-2/(r-s),m=-(r+s)/(r-s);else if(o===Xs)p=-1/(r-s),m=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,A=e.elements;for(let i=0;i<16;i++)if(t[i]!==A[i])return!1;return!0}fromArray(e,t=0){for(let A=0;A<16;A++)this.elements[A]=e[A+t];return this}toArray(e=[],t=0){let A=this.elements;return e[t]=A[0],e[t+1]=A[1],e[t+2]=A[2],e[t+3]=A[3],e[t+4]=A[4],e[t+5]=A[5],e[t+6]=A[6],e[t+7]=A[7],e[t+8]=A[8],e[t+9]=A[9],e[t+10]=A[10],e[t+11]=A[11],e[t+12]=A[12],e[t+13]=A[13],e[t+14]=A[14],e[t+15]=A[15],e}},Ji=new k,en=new Wt,Vh=new k(0,0,0),Oh=new k(1,1,1),Xn=new k,Ur=new k,DA=new k,Hc=new Wt,qc=new Pn,sn=class n{constructor(e=0,t=0,A=0,i=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=A,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,A,i=this._order){return this._x=e,this._y=t,this._z=A,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,A=!0){let i=e.elements,s=i[0],r=i[4],o=i[8],a=i[1],l=i[5],c=i[9],f=i[2],u=i[6],h=i[10];switch(t){case"XYZ":this._y=Math.asin(bt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,h),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-bt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(a,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(bt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(a,s));break;case"ZYX":this._y=Math.asin(-bt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,h),this._z=Math.atan2(a,s)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(bt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-bt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-c,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,A===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,A){return Hc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hc,t,A)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qc.setFromEuler(this),this.setFromQuaternion(qc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sn.DEFAULT_ORDER="XYZ";var ss=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Wh=0,Gc=new k,ki=new Pn,Qn=new Wt,Nr=new k,Bs=new k,Yh=new k,Jh=new Pn,Zc=new k(1,0,0),Kc=new k(0,1,0),jc=new k(0,0,1),_c={type:"added"},kh={type:"removed"},Hi={type:"childadded",child:null},nl={type:"childremoved",child:null},dA=class n extends Sn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wh++}),this.uuid=cn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new k,t=new sn,A=new Pn,i=new k(1,1,1);function s(){A.setFromEuler(t,!1)}function r(){t.setFromQuaternion(A,void 0,!1)}t._onChange(s),A._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:A},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Wt},normalMatrix:{value:new Ct}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ss,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ki.setFromAxisAngle(e,t),this.quaternion.multiply(ki),this}rotateOnWorldAxis(e,t){return ki.setFromAxisAngle(e,t),this.quaternion.premultiply(ki),this}rotateX(e){return this.rotateOnAxis(Zc,e)}rotateY(e){return this.rotateOnAxis(Kc,e)}rotateZ(e){return this.rotateOnAxis(jc,e)}translateOnAxis(e,t){return Gc.copy(e).applyQuaternion(this.quaternion),this.position.add(Gc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zc,e)}translateY(e){return this.translateOnAxis(Kc,e)}translateZ(e){return this.translateOnAxis(jc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(e,t,A){e.isVector3?Nr.copy(e):Nr.set(e,t,A);let i=this.parent;this.updateWorldMatrix(!0,!1),Bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(Bs,Nr,this.up):Qn.lookAt(Nr,Bs,this.up),this.quaternion.setFromRotationMatrix(Qn),i&&(Qn.extractRotation(i.matrixWorld),ki.setFromRotationMatrix(Qn),this.quaternion.premultiply(ki.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_c),Hi.child=e,this.dispatchEvent(Hi),Hi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let A=0;A<arguments.length;A++)this.remove(arguments[A]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(kh),nl.child=e,this.dispatchEvent(nl),nl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_c),Hi.child=e,this.dispatchEvent(Hi),Hi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let A=0,i=this.children.length;A<i;A++){let r=this.children[A].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,A=[]){this[e]===t&&A.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,A);return A}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,e,Yh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,Jh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let A=0,i=t.length;A<i;A++)t[A].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let A=0,i=t.length;A<i;A++)t[A].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let A=0,i=t.length;A<i;A++)t[A].updateMatrixWorld(e)}updateWorldMatrix(e,t){let A=this.parent;if(e===!0&&A!==null&&A.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",A={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},A.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,a){return o[a.uuid]===void 0&&(o[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let a=o.shapes;if(Array.isArray(a))for(let l=0,c=a.length;l<c;l++){let f=a[l];s(e.shapes,f)}else s(e.shapes,a)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let a=0,l=this.material.length;a<l;a++)o.push(s(e.materials,this.material[a]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let a=this.animations[o];i.animations.push(s(e.animations,a))}}if(t){let o=r(e.geometries),a=r(e.materials),l=r(e.textures),c=r(e.images),f=r(e.shapes),u=r(e.skeletons),h=r(e.animations),p=r(e.nodes);o.length>0&&(A.geometries=o),a.length>0&&(A.materials=a),l.length>0&&(A.textures=l),c.length>0&&(A.images=c),f.length>0&&(A.shapes=f),u.length>0&&(A.skeletons=u),h.length>0&&(A.animations=h),p.length>0&&(A.nodes=p)}return A.object=i,A;function r(o){let a=[];for(let l in o){let c=o[l];delete c.metadata,a.push(c)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let A=0;A<e.children.length;A++){let i=e.children[A];this.add(i.clone())}return this}};dA.DEFAULT_UP=new k(0,1,0);dA.DEFAULT_MATRIX_AUTO_UPDATE=!0;dA.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var tn=new k,vn=new k,il=new k,yn=new k,qi=new k,Gi=new k,$c=new k,sl=new k,rl=new k,ol=new k,al=new Xt,ll=new Xt,cl=new Xt,Wn=class n{constructor(e=new k,t=new k,A=new k){this.a=e,this.b=t,this.c=A}static getNormal(e,t,A,i){i.subVectors(A,t),tn.subVectors(e,t),i.cross(tn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,A,i,s){tn.subVectors(i,t),vn.subVectors(A,t),il.subVectors(e,t);let r=tn.dot(tn),o=tn.dot(vn),a=tn.dot(il),l=vn.dot(vn),c=vn.dot(il),f=r*l-o*o;if(f===0)return s.set(0,0,0),null;let u=1/f,h=(l*a-o*c)*u,p=(r*c-o*a)*u;return s.set(1-h-p,p,h)}static containsPoint(e,t,A,i){return this.getBarycoord(e,t,A,i,yn)===null?!1:yn.x>=0&&yn.y>=0&&yn.x+yn.y<=1}static getInterpolation(e,t,A,i,s,r,o,a){return this.getBarycoord(e,t,A,i,yn)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(s,yn.x),a.addScaledVector(r,yn.y),a.addScaledVector(o,yn.z),a)}static getInterpolatedAttribute(e,t,A,i,s,r){return al.setScalar(0),ll.setScalar(0),cl.setScalar(0),al.fromBufferAttribute(e,t),ll.fromBufferAttribute(e,A),cl.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(al,s.x),r.addScaledVector(ll,s.y),r.addScaledVector(cl,s.z),r}static isFrontFacing(e,t,A,i){return tn.subVectors(A,t),vn.subVectors(e,t),tn.cross(vn).dot(i)<0}set(e,t,A){return this.a.copy(e),this.b.copy(t),this.c.copy(A),this}setFromPointsAndIndices(e,t,A,i){return this.a.copy(e[t]),this.b.copy(e[A]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,A,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,A),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return tn.subVectors(this.c,this.b),vn.subVectors(this.a,this.b),tn.cross(vn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,A,i,s){return n.getInterpolation(e,this.a,this.b,this.c,t,A,i,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let A=this.a,i=this.b,s=this.c,r,o;qi.subVectors(i,A),Gi.subVectors(s,A),sl.subVectors(e,A);let a=qi.dot(sl),l=Gi.dot(sl);if(a<=0&&l<=0)return t.copy(A);rl.subVectors(e,i);let c=qi.dot(rl),f=Gi.dot(rl);if(c>=0&&f<=c)return t.copy(i);let u=a*f-c*l;if(u<=0&&a>=0&&c<=0)return r=a/(a-c),t.copy(A).addScaledVector(qi,r);ol.subVectors(e,s);let h=qi.dot(ol),p=Gi.dot(ol);if(p>=0&&h<=p)return t.copy(s);let m=h*l-a*p;if(m<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(A).addScaledVector(Gi,o);let g=c*p-h*f;if(g<=0&&f-c>=0&&h-p>=0)return $c.subVectors(s,i),o=(f-c)/(f-c+(h-p)),t.copy(i).addScaledVector($c,o);let d=1/(g+m+u);return r=m*d,o=u*d,t.copy(A).addScaledVector(qi,r).addScaledVector(Gi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},su={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},Xr={h:0,s:0,l:0};function fl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Bt=class{constructor(e,t,A){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,A)}set(e,t,A){if(t===void 0&&A===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,A);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vA){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,zt.colorSpaceToWorking(this,t),this}setRGB(e,t,A,i=zt.workingColorSpace){return this.r=e,this.g=t,this.b=A,zt.colorSpaceToWorking(this,i),this}setHSL(e,t,A,i=zt.workingColorSpace){if(e=Hl(e,1),t=bt(t,0,1),A=bt(A,0,1),t===0)this.r=this.g=this.b=A;else{let s=A<=.5?A*(1+t):A+t-A*t,r=2*A-s;this.r=fl(r,s,e+1/3),this.g=fl(r,s,e),this.b=fl(r,s,e-1/3)}return zt.colorSpaceToWorking(this,i),this}setStyle(e,t=vA){function A(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return A(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return A(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return A(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vA){let A=su[e.toLowerCase()];return A!==void 0?this.setHex(A,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=In(e.r),this.g=In(e.g),this.b=In(e.b),this}copyLinearToSRGB(e){return this.r=es(e.r),this.g=es(e.g),this.b=es(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vA){return zt.workingToColorSpace(uA.copy(this),e),Math.round(bt(uA.r*255,0,255))*65536+Math.round(bt(uA.g*255,0,255))*256+Math.round(bt(uA.b*255,0,255))}getHexString(e=vA){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=zt.workingColorSpace){zt.workingToColorSpace(uA.copy(this),t);let A=uA.r,i=uA.g,s=uA.b,r=Math.max(A,i,s),o=Math.min(A,i,s),a,l,c=(o+r)/2;if(o===r)a=0,l=0;else{let f=r-o;switch(l=c<=.5?f/(r+o):f/(2-r-o),r){case A:a=(i-s)/f+(i<s?6:0);break;case i:a=(s-A)/f+2;break;case s:a=(A-i)/f+4;break}a/=6}return e.h=a,e.s=l,e.l=c,e}getRGB(e,t=zt.workingColorSpace){return zt.workingToColorSpace(uA.copy(this),t),e.r=uA.r,e.g=uA.g,e.b=uA.b,e}getStyle(e=vA){zt.workingToColorSpace(uA.copy(this),e);let t=uA.r,A=uA.g,i=uA.b;return e!==vA?`color(${e} ${t.toFixed(3)} ${A.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(A*255)},${Math.round(i*255)})`}offsetHSL(e,t,A){return this.getHSL(Vn),this.setHSL(Vn.h+e,Vn.s+t,Vn.l+A)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,A){return this.r=e.r+(t.r-e.r)*A,this.g=e.g+(t.g-e.g)*A,this.b=e.b+(t.b-e.b)*A,this}lerpHSL(e,t){this.getHSL(Vn),e.getHSL(Xr);let A=Rs(Vn.h,Xr.h,t),i=Rs(Vn.s,Xr.s,t),s=Rs(Vn.l,Xr.l,t);return this.setHSL(A,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,A=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*A+s[6]*i,this.g=s[1]*t+s[4]*A+s[7]*i,this.b=s[2]*t+s[5]*A+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},uA=new Bt;Bt.NAMES=su;var Hh=0,kn=class extends Sn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hh++}),this.uuid=cn(),this.name="",this.type="Material",this.blending=hi,this.side=bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=to,this.blendDst=Ao,this.blendEquation=Jn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=di,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fi,this.stencilZFail=fi,this.stencilZPass=fi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let A=e[t];if(A===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(A):i&&i.isVector3&&A&&A.isVector3?i.copy(A):this[t]=A}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let A={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};A.uuid=this.uuid,A.type=this.type,this.name!==""&&(A.name=this.name),this.color&&this.color.isColor&&(A.color=this.color.getHex()),this.roughness!==void 0&&(A.roughness=this.roughness),this.metalness!==void 0&&(A.metalness=this.metalness),this.sheen!==void 0&&(A.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(A.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(A.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(A.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(A.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(A.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(A.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(A.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(A.shininess=this.shininess),this.clearcoat!==void 0&&(A.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(A.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(A.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(A.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(A.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,A.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(A.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(A.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(A.dispersion=this.dispersion),this.iridescence!==void 0&&(A.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(A.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(A.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(A.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(A.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(A.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(A.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(A.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(A.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(A.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(A.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(A.lightMap=this.lightMap.toJSON(e).uuid,A.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(A.aoMap=this.aoMap.toJSON(e).uuid,A.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(A.bumpMap=this.bumpMap.toJSON(e).uuid,A.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(A.normalMap=this.normalMap.toJSON(e).uuid,A.normalMapType=this.normalMapType,A.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(A.displacementMap=this.displacementMap.toJSON(e).uuid,A.displacementScale=this.displacementScale,A.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(A.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(A.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(A.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(A.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(A.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(A.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(A.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(A.combine=this.combine)),this.envMapRotation!==void 0&&(A.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(A.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(A.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(A.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(A.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(A.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(A.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(A.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(A.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(A.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(A.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(A.size=this.size),this.shadowSide!==null&&(A.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(A.sizeAttenuation=this.sizeAttenuation),this.blending!==hi&&(A.blending=this.blending),this.side!==bn&&(A.side=this.side),this.vertexColors===!0&&(A.vertexColors=!0),this.opacity<1&&(A.opacity=this.opacity),this.transparent===!0&&(A.transparent=!0),this.blendSrc!==to&&(A.blendSrc=this.blendSrc),this.blendDst!==Ao&&(A.blendDst=this.blendDst),this.blendEquation!==Jn&&(A.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(A.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(A.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(A.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(A.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(A.blendAlpha=this.blendAlpha),this.depthFunc!==di&&(A.depthFunc=this.depthFunc),this.depthTest===!1&&(A.depthTest=this.depthTest),this.depthWrite===!1&&(A.depthWrite=this.depthWrite),this.colorWrite===!1&&(A.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(A.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yl&&(A.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(A.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(A.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fi&&(A.stencilFail=this.stencilFail),this.stencilZFail!==fi&&(A.stencilZFail=this.stencilZFail),this.stencilZPass!==fi&&(A.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(A.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(A.rotation=this.rotation),this.polygonOffset===!0&&(A.polygonOffset=!0),this.polygonOffsetFactor!==0&&(A.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(A.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(A.linewidth=this.linewidth),this.dashSize!==void 0&&(A.dashSize=this.dashSize),this.gapSize!==void 0&&(A.gapSize=this.gapSize),this.scale!==void 0&&(A.scale=this.scale),this.dithering===!0&&(A.dithering=!0),this.alphaTest>0&&(A.alphaTest=this.alphaTest),this.alphaHash===!0&&(A.alphaHash=!0),this.alphaToCoverage===!0&&(A.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(A.premultipliedAlpha=!0),this.forceSinglePass===!0&&(A.forceSinglePass=!0),this.wireframe===!0&&(A.wireframe=!0),this.wireframeLinewidth>1&&(A.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(A.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(A.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(A.flatShading=!0),this.visible===!1&&(A.visible=!1),this.toneMapped===!1&&(A.toneMapped=!1),this.fog===!1&&(A.fog=!1),Object.keys(this.userData).length>0&&(A.userData=this.userData);function i(s){let r=[];for(let o in s){let a=s[o];delete a.metadata,r.push(a)}return r}if(t){let s=i(e.textures),r=i(e.images);s.length>0&&(A.textures=s),r.length>0&&(A.images=r)}return A}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,A=null;if(t!==null){let i=t.length;A=new Array(i);for(let s=0;s!==i;++s)A[s]=t[s].clone()}return this.clippingPlanes=A,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},LA=class extends kn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=No,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var _t=new k,Vr=new Oe,qh=0,Gt=class{constructor(e,t,A=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=A,this.usage=ro,this.updateRanges=[],this.gpuType=dn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,A){e*=this.itemSize,A*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[A+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,A=this.count;t<A;t++)Vr.fromBufferAttribute(this,t),Vr.applyMatrix3(e),this.setXY(t,Vr.x,Vr.y);else if(this.itemSize===3)for(let t=0,A=this.count;t<A;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix3(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyMatrix4(e){for(let t=0,A=this.count;t<A;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix4(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyNormalMatrix(e){for(let t=0,A=this.count;t<A;t++)_t.fromBufferAttribute(this,t),_t.applyNormalMatrix(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}transformDirection(e){for(let t=0,A=this.count;t<A;t++)_t.fromBufferAttribute(this,t),_t.transformDirection(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let A=this.array[e*this.itemSize+t];return this.normalized&&(A=An(A,this.array)),A}setComponent(e,t,A){return this.normalized&&(A=Ut(A,this.array)),this.array[e*this.itemSize+t]=A,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=An(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=An(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=An(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=An(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,A){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),A=Ut(A,this.array)),this.array[e+0]=t,this.array[e+1]=A,this}setXYZ(e,t,A,i){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),A=Ut(A,this.array),i=Ut(i,this.array)),this.array[e+0]=t,this.array[e+1]=A,this.array[e+2]=i,this}setXYZW(e,t,A,i,s){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),A=Ut(A,this.array),i=Ut(i,this.array),s=Ut(s,this.array)),this.array[e+0]=t,this.array[e+1]=A,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ro&&(e.usage=this.usage),e}};var Ys=class extends Gt{constructor(e,t,A){super(new Uint16Array(e),t,A)}};var Js=class extends Gt{constructor(e,t,A){super(new Uint32Array(e),t,A)}};var Pt=class extends Gt{constructor(e,t,A){super(new Float32Array(e),t,A)}},Gh=0,JA=new Wt,ul=new dA,Zi=new k,RA=new zA,Ts=new zA,AA=new k,Jt=class n extends Sn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gh++}),this.uuid=cn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ql(e)?Js:Ys)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,A=0){this.groups.push({start:e,count:t,materialIndex:A})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let A=this.attributes.normal;if(A!==void 0){let s=new Ct().getNormalMatrix(e);A.applyNormalMatrix(s),A.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return JA.makeRotationFromQuaternion(e),this.applyMatrix4(JA),this}rotateX(e){return JA.makeRotationX(e),this.applyMatrix4(JA),this}rotateY(e){return JA.makeRotationY(e),this.applyMatrix4(JA),this}rotateZ(e){return JA.makeRotationZ(e),this.applyMatrix4(JA),this}translate(e,t,A){return JA.makeTranslation(e,t,A),this.applyMatrix4(JA),this}scale(e,t,A){return JA.makeScale(e,t,A),this.applyMatrix4(JA),this}lookAt(e){return ul.lookAt(e),ul.updateMatrix(),this.applyMatrix4(ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zi).negate(),this.translate(Zi.x,Zi.y,Zi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let A=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];A.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Pt(A,3))}else{let A=Math.min(e.length,t.count);for(let i=0;i<A;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zA);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let A=0,i=t.length;A<i;A++){let s=t[A];RA.setFromBufferAttribute(s),this.morphTargetsRelative?(AA.addVectors(this.boundingBox.min,RA.min),this.boundingBox.expandByPoint(AA),AA.addVectors(this.boundingBox.max,RA.max),this.boundingBox.expandByPoint(AA)):(this.boundingBox.expandByPoint(RA.min),this.boundingBox.expandByPoint(RA.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let A=this.boundingSphere.center;if(RA.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let o=t[s];Ts.setFromBufferAttribute(o),this.morphTargetsRelative?(AA.addVectors(RA.min,Ts.min),RA.expandByPoint(AA),AA.addVectors(RA.max,Ts.max),RA.expandByPoint(AA)):(RA.expandByPoint(Ts.min),RA.expandByPoint(Ts.max))}RA.getCenter(A);let i=0;for(let s=0,r=e.count;s<r;s++)AA.fromBufferAttribute(e,s),i=Math.max(i,A.distanceToSquared(AA));if(t)for(let s=0,r=t.length;s<r;s++){let o=t[s],a=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++)AA.fromBufferAttribute(o,l),a&&(Zi.fromBufferAttribute(e,l),AA.add(Zi)),i=Math.max(i,A.distanceToSquared(AA))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let A=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Gt(new Float32Array(4*A.count),4));let r=this.getAttribute("tangent"),o=[],a=[];for(let q=0;q<A.count;q++)o[q]=new k,a[q]=new k;let l=new k,c=new k,f=new k,u=new Oe,h=new Oe,p=new Oe,m=new k,g=new k;function d(q,S,I){l.fromBufferAttribute(A,q),c.fromBufferAttribute(A,S),f.fromBufferAttribute(A,I),u.fromBufferAttribute(s,q),h.fromBufferAttribute(s,S),p.fromBufferAttribute(s,I),c.sub(l),f.sub(l),h.sub(u),p.sub(u);let Y=1/(h.x*p.y-p.x*h.y);isFinite(Y)&&(m.copy(c).multiplyScalar(p.y).addScaledVector(f,-h.y).multiplyScalar(Y),g.copy(f).multiplyScalar(h.x).addScaledVector(c,-p.x).multiplyScalar(Y),o[q].add(m),o[S].add(m),o[I].add(m),a[q].add(g),a[S].add(g),a[I].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let q=0,S=b.length;q<S;++q){let I=b[q],Y=I.start,te=I.count;for(let re=Y,le=Y+te;re<le;re+=3)d(e.getX(re+0),e.getX(re+1),e.getX(re+2))}let x=new k,w=new k,L=new k,D=new k;function W(q){L.fromBufferAttribute(i,q),D.copy(L);let S=o[q];x.copy(S),x.sub(L.multiplyScalar(L.dot(S))).normalize(),w.crossVectors(D,S);let Y=w.dot(a[q])<0?-1:1;r.setXYZW(q,x.x,x.y,x.z,Y)}for(let q=0,S=b.length;q<S;++q){let I=b[q],Y=I.start,te=I.count;for(let re=Y,le=Y+te;re<le;re+=3)W(e.getX(re+0)),W(e.getX(re+1)),W(e.getX(re+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let A=this.getAttribute("normal");if(A===void 0)A=new Gt(new Float32Array(t.count*3),3),this.setAttribute("normal",A);else for(let u=0,h=A.count;u<h;u++)A.setXYZ(u,0,0,0);let i=new k,s=new k,r=new k,o=new k,a=new k,l=new k,c=new k,f=new k;if(e)for(let u=0,h=e.count;u<h;u+=3){let p=e.getX(u+0),m=e.getX(u+1),g=e.getX(u+2);i.fromBufferAttribute(t,p),s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,g),c.subVectors(r,s),f.subVectors(i,s),c.cross(f),o.fromBufferAttribute(A,p),a.fromBufferAttribute(A,m),l.fromBufferAttribute(A,g),o.add(c),a.add(c),l.add(c),A.setXYZ(p,o.x,o.y,o.z),A.setXYZ(m,a.x,a.y,a.z),A.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,h=t.count;u<h;u+=3)i.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),c.subVectors(r,s),f.subVectors(i,s),c.cross(f),A.setXYZ(u+0,c.x,c.y,c.z),A.setXYZ(u+1,c.x,c.y,c.z),A.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),A.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,A=e.count;t<A;t++)AA.fromBufferAttribute(e,t),AA.normalize(),e.setXYZ(t,AA.x,AA.y,AA.z)}toNonIndexed(){function e(o,a){let l=o.array,c=o.itemSize,f=o.normalized,u=new l.constructor(a.length*c),h=0,p=0;for(let m=0,g=a.length;m<g;m++){o.isInterleavedBufferAttribute?h=a[m]*o.data.stride+o.offset:h=a[m]*c;for(let d=0;d<c;d++)u[p++]=l[h++]}return new Gt(u,c,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,A=this.index.array,i=this.attributes;for(let o in i){let a=i[o],l=e(a,A);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let a=[],l=s[o];for(let c=0,f=l.length;c<f;c++){let u=l[c],h=e(u,A);a.push(h)}t.morphAttributes[o]=a}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,a=r.length;o<a;o++){let l=r[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let a=this.parameters;for(let l in a)a[l]!==void 0&&(e[l]=a[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let A=this.attributes;for(let a in A){let l=A[a];e.data.attributes[a]=l.toJSON(e.data)}let i={},s=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],c=[];for(let f=0,u=l.length;f<u;f++){let h=l[f];c.push(h.toJSON(e.data))}c.length>0&&(i[a]=c,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let A=e.index;A!==null&&this.setIndex(A.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],f=s[l];for(let u=0,h=f.length;u<h;u++)c.push(f[u].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let f=r[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ef=new Wt,li=new Ws,Or=new fn,tf=new k,Wr=new k,Yr=new k,Jr=new k,hl=new k,kr=new k,Af=new k,Hr=new k,kt=class extends dA{constructor(e=new Jt,t=new LA){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,A=Object.keys(t);if(A.length>0){let i=t[A[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let A=this.geometry,i=A.attributes.position,s=A.morphAttributes.position,r=A.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){kr.set(0,0,0);for(let a=0,l=s.length;a<l;a++){let c=o[a],f=s[a];c!==0&&(hl.fromBufferAttribute(f,e),r?kr.addScaledVector(hl,c):kr.addScaledVector(hl.sub(t),c))}t.add(kr)}return t}raycast(e,t){let A=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(A.boundingSphere===null&&A.computeBoundingSphere(),Or.copy(A.boundingSphere),Or.applyMatrix4(s),li.copy(e.ray).recast(e.near),!(Or.containsPoint(li.origin)===!1&&(li.intersectSphere(Or,tf)===null||li.origin.distanceToSquared(tf)>(e.far-e.near)**2))&&(ef.copy(s).invert(),li.copy(e.ray).applyMatrix4(ef),!(A.boundingBox!==null&&li.intersectsBox(A.boundingBox)===!1)&&this._computeIntersections(e,t,li)))}_computeIntersections(e,t,A){let i,s=this.geometry,r=this.material,o=s.index,a=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,f=s.attributes.normal,u=s.groups,h=s.drawRange;if(o!==null)if(Array.isArray(r))for(let p=0,m=u.length;p<m;p++){let g=u[p],d=r[g.materialIndex],b=Math.max(g.start,h.start),x=Math.min(o.count,Math.min(g.start+g.count,h.start+h.count));for(let w=b,L=x;w<L;w+=3){let D=o.getX(w),W=o.getX(w+1),q=o.getX(w+2);i=qr(this,d,e,A,l,c,f,D,W,q),i&&(i.faceIndex=Math.floor(w/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,h.start),m=Math.min(o.count,h.start+h.count);for(let g=p,d=m;g<d;g+=3){let b=o.getX(g),x=o.getX(g+1),w=o.getX(g+2);i=qr(this,r,e,A,l,c,f,b,x,w),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(a!==void 0)if(Array.isArray(r))for(let p=0,m=u.length;p<m;p++){let g=u[p],d=r[g.materialIndex],b=Math.max(g.start,h.start),x=Math.min(a.count,Math.min(g.start+g.count,h.start+h.count));for(let w=b,L=x;w<L;w+=3){let D=w,W=w+1,q=w+2;i=qr(this,d,e,A,l,c,f,D,W,q),i&&(i.faceIndex=Math.floor(w/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,h.start),m=Math.min(a.count,h.start+h.count);for(let g=p,d=m;g<d;g+=3){let b=g,x=g+1,w=g+2;i=qr(this,r,e,A,l,c,f,b,x,w),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function Zh(n,e,t,A,i,s,r,o){let a;if(e.side===yA?a=A.intersectTriangle(r,s,i,!0,o):a=A.intersectTriangle(i,s,r,e.side===bn,o),a===null)return null;Hr.copy(o),Hr.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Hr);return l<t.near||l>t.far?null:{distance:l,point:Hr.clone(),object:n}}function qr(n,e,t,A,i,s,r,o,a,l){n.getVertexPosition(o,Wr),n.getVertexPosition(a,Yr),n.getVertexPosition(l,Jr);let c=Zh(n,e,t,A,Wr,Yr,Jr,Af);if(c){let f=new k;Wn.getBarycoord(Af,Wr,Yr,Jr,f),i&&(c.uv=Wn.getInterpolatedAttribute(i,o,a,l,f,new Oe)),s&&(c.uv1=Wn.getInterpolatedAttribute(s,o,a,l,f,new Oe)),r&&(c.normal=Wn.getInterpolatedAttribute(r,o,a,l,f,new k),c.normal.dot(A.direction)>0&&c.normal.multiplyScalar(-1));let u={a:o,b:a,c:l,normal:new k,materialIndex:0};Wn.getNormal(Wr,Yr,Jr,u.normal),c.face=u,c.barycoord=f}return c}var un=class n extends Jt{constructor(e=1,t=1,A=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:A,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let a=[],l=[],c=[],f=[],u=0,h=0;p("z","y","x",-1,-1,A,t,e,r,s,0),p("z","y","x",1,-1,A,t,-e,r,s,1),p("x","z","y",1,1,e,A,t,i,r,2),p("x","z","y",1,-1,e,A,-t,i,r,3),p("x","y","z",1,-1,e,t,A,i,s,4),p("x","y","z",-1,-1,e,t,-A,i,s,5),this.setIndex(a),this.setAttribute("position",new Pt(l,3)),this.setAttribute("normal",new Pt(c,3)),this.setAttribute("uv",new Pt(f,2));function p(m,g,d,b,x,w,L,D,W,q,S){let I=w/W,Y=L/q,te=w/2,re=L/2,le=D/2,he=W+1,ge=q+1,Fe=0,fe=0,Je=new k;for(let $e=0;$e<ge;$e++){let Ke=$e*Y-re;for(let wt=0;wt<he;wt++){let yt=wt*I-te;Je[m]=yt*b,Je[g]=Ke*x,Je[d]=le,l.push(Je.x,Je.y,Je.z),Je[m]=0,Je[g]=0,Je[d]=D>0?1:-1,c.push(Je.x,Je.y,Je.z),f.push(wt/W),f.push(1-$e/q),Fe+=1}}for(let $e=0;$e<q;$e++)for(let Ke=0;Ke<W;Ke++){let wt=u+Ke+he*$e,yt=u+Ke+he*($e+1),mt=u+(Ke+1)+he*($e+1),Qt=u+(Ke+1)+he*$e;a.push(wt,yt,Qt),a.push(yt,mt,Qt),fe+=6}o.addGroup(h,fe,S),h+=fe,u+=Fe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function bi(n){let e={};for(let t in n){e[t]={};for(let A in n[t]){let i=n[t][A];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][A]=null):e[t][A]=i.clone():Array.isArray(i)?e[t][A]=i.slice():e[t][A]=i}}return e}function pA(n){let e={};for(let t=0;t<n.length;t++){let A=bi(n[t]);for(let i in A)e[i]=A[i]}return e}function Kh(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Gl(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:zt.workingColorSpace}var wr={clone:bi,merge:pA},jh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_h=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$t=class extends kn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jh,this.fragmentShader=_h,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bi(e.uniforms),this.uniformsGroups=Kh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let A={};for(let i in this.extensions)this.extensions[i]===!0&&(A[i]=!0);return Object.keys(A).length>0&&(t.extensions=A),t}},ks=class extends dA{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},On=new k,nf=new Oe,sf=new Oe,hA=class extends ks{constructor(e=50,t=1,A=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=A,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=As*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ds*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return As*2*Math.atan(Math.tan(Ds*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,A){On.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(On.x,On.y).multiplyScalar(-e/On.z),On.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),A.set(On.x,On.y).multiplyScalar(-e/On.z)}getViewSize(e,t){return this.getViewBounds(e,nf,sf),t.subVectors(sf,nf)}setViewOffset(e,t,A,i,s,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=A,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ds*.5*this.fov)/this.zoom,A=2*t,i=this.aspect*A,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let a=r.fullWidth,l=r.fullHeight;s+=r.offsetX*i/a,t-=r.offsetY*A/l,i*=r.width/a,A*=r.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-A,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ki=-90,ji=1,co=class extends dA{constructor(e,t,A){super(),this.type="CubeCamera",this.renderTarget=A,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new hA(Ki,ji,e,t);i.layers=this.layers,this.add(i);let s=new hA(Ki,ji,e,t);s.layers=this.layers,this.add(s);let r=new hA(Ki,ji,e,t);r.layers=this.layers,this.add(r);let o=new hA(Ki,ji,e,t);o.layers=this.layers,this.add(o);let a=new hA(Ki,ji,e,t);a.layers=this.layers,this.add(a);let l=new hA(Ki,ji,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[A,i,s,r,o,a]=t;for(let l of t)this.remove(l);if(e===nn)A.up.set(0,1,0),A.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===Xs)A.up.set(0,-1,0),A.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:A,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,r,o,a,l,c]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=A.texture.generateMipmaps;A.texture.generateMipmaps=!1,e.setRenderTarget(A,0,i),e.render(t,s),e.setRenderTarget(A,1,i),e.render(t,r),e.setRenderTarget(A,2,i),e.render(t,o),e.setRenderTarget(A,3,i),e.render(t,a),e.setRenderTarget(A,4,i),e.render(t,l),A.texture.generateMipmaps=m,e.setRenderTarget(A,5,i),e.render(t,c),e.setRenderTarget(f,u,h),e.xr.enabled=p,A.texture.needsPMREMUpdate=!0}},Hs=class extends CA{constructor(e=[],t=xi,A,i,s,r,o,a,l,c){super(e,t,A,i,s,r,o,a,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fo=class extends BA{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let A={width:e,height:e,depth:1},i=[A,A,A,A,A,A];this.texture=new Hs(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let A={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new un(5,5,5),s=new $t({name:"CubemapFromEquirect",uniforms:bi(A.uniforms),vertexShader:A.vertexShader,fragmentShader:A.fragmentShader,side:yA,blending:rn});s.uniforms.tEquirect.value=t;let r=new kt(i,s),o=t.minFilter;return t.minFilter===Kn&&(t.minFilter=PA),new co(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,A=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,A,i);e.setRenderTarget(s)}},xn=class extends dA{constructor(){super(),this.isGroup=!0,this.type="Group"}},$h={type:"move"},rs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let A of e.hand.values())this._getHandJoint(t,A)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,A){let i=null,s=null,r=null,o=this._targetRay,a=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let m of e.hand.values()){let g=t.getJointPose(m,A),d=this._getHandJoint(l,m);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let c=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=c.position.distanceTo(f.position),h=.02,p=.005;l.inputState.pinching&&u>h+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=h-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,A),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,A),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($h)))}return o!==null&&(o.visible=i!==null),a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let A=new xn;A.matrixAutoUpdate=!1,A.visible=!1,e.joints[t.jointName]=A,e.add(A)}return e.joints[t.jointName]}};var Hn=class extends dA{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},qs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ro,this.updateRanges=[],this.version=0,this.uuid=cn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,A){e*=this.stride,A*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[A+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=cn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),A=new this.constructor(t,this.stride);return A.setUsage(this.usage),A}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=cn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},QA=new k,HA=class n{constructor(e,t,A,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=A,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,A=this.data.count;t<A;t++)QA.fromBufferAttribute(this,t),QA.applyMatrix4(e),this.setXYZ(t,QA.x,QA.y,QA.z);return this}applyNormalMatrix(e){for(let t=0,A=this.count;t<A;t++)QA.fromBufferAttribute(this,t),QA.applyNormalMatrix(e),this.setXYZ(t,QA.x,QA.y,QA.z);return this}transformDirection(e){for(let t=0,A=this.count;t<A;t++)QA.fromBufferAttribute(this,t),QA.transformDirection(e),this.setXYZ(t,QA.x,QA.y,QA.z);return this}getComponent(e,t){let A=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(A=An(A,this.array)),A}setComponent(e,t,A){return this.normalized&&(A=Ut(A,this.array)),this.data.array[e*this.data.stride+this.offset+t]=A,this}setX(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=An(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=An(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=An(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=An(t,this.array)),t}setXY(e,t,A){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ut(t,this.array),A=Ut(A,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=A,this}setXYZ(e,t,A,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ut(t,this.array),A=Ut(A,this.array),i=Ut(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=A,this.data.array[e+2]=i,this}setXYZW(e,t,A,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ut(t,this.array),A=Ut(A,this.array),i=Ut(i,this.array),s=Ut(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=A,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let A=0;A<this.count;A++){let i=A*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Gt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let A=0;A<this.count;A++){let i=A*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var dl=new k,ed=new k,td=new Ct,ln=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,A,i){return this.normal.set(e,t,A),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,A){let i=dl.subVectors(A,t).cross(ed.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let A=e.delta(dl),i=this.normal.dot(A);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(A,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),A=this.distanceToPoint(e.end);return t<0&&A>0||A<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let A=t||td.getNormalMatrix(e),i=this.coplanarPoint(dl).applyMatrix4(e),s=this.normal.applyMatrix3(A).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ci=new fn,Ad=new Oe(.5,.5),Gr=new k,os=class{constructor(e=new ln,t=new ln,A=new ln,i=new ln,s=new ln,r=new ln){this.planes=[e,t,A,i,s,r]}set(e,t,A,i,s,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(A),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(e){let t=this.planes;for(let A=0;A<6;A++)t[A].copy(e.planes[A]);return this}setFromProjectionMatrix(e,t=nn,A=!1){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],f=s[5],u=s[6],h=s[7],p=s[8],m=s[9],g=s[10],d=s[11],b=s[12],x=s[13],w=s[14],L=s[15];if(i[0].setComponents(l-r,h-c,d-p,L-b).normalize(),i[1].setComponents(l+r,h+c,d+p,L+b).normalize(),i[2].setComponents(l+o,h+f,d+m,L+x).normalize(),i[3].setComponents(l-o,h-f,d-m,L-x).normalize(),A)i[4].setComponents(a,u,g,w).normalize(),i[5].setComponents(l-a,h-u,d-g,L-w).normalize();else if(i[4].setComponents(l-a,h-u,d-g,L-w).normalize(),t===nn)i[5].setComponents(l+a,h+u,d+g,L+w).normalize();else if(t===Xs)i[5].setComponents(a,u,g,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ci.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ci.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ci)}intersectsSprite(e){ci.center.set(0,0,0);let t=Ad.distanceTo(e.center);return ci.radius=.7071067811865476+t,ci.applyMatrix4(e.matrixWorld),this.intersectsSphere(ci)}intersectsSphere(e){let t=this.planes,A=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(A)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let A=0;A<6;A++){let i=t[A];if(Gr.x=i.normal.x>0?e.max.x:e.min.x,Gr.y=i.normal.y>0?e.max.y:e.min.y,Gr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Gr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let A=0;A<6;A++)if(t[A].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Cn=class extends CA{constructor(e,t,A,i,s,r,o,a,l){super(e,t,A,i,s,r,o,a,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},pi=class extends CA{constructor(e,t,A=jn,i,s,r,o=kA,a=kA,l,c=ts,f=1){if(c!==ts&&c!==gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,i,s,r,o,a,c,A,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new is(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Gs=class extends CA{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var mi=class n extends Jt{constructor(e=1,t=1,A=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:A,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],f=[],u=[],h=[],p=0,m=[],g=A/2,d=0;b(),r===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(c),this.setAttribute("position",new Pt(f,3)),this.setAttribute("normal",new Pt(u,3)),this.setAttribute("uv",new Pt(h,2));function b(){let w=new k,L=new k,D=0,W=(t-e)/A;for(let q=0;q<=s;q++){let S=[],I=q/s,Y=I*(t-e)+e;for(let te=0;te<=i;te++){let re=te/i,le=re*a+o,he=Math.sin(le),ge=Math.cos(le);L.x=Y*he,L.y=-I*A+g,L.z=Y*ge,f.push(L.x,L.y,L.z),w.set(he,W,ge).normalize(),u.push(w.x,w.y,w.z),h.push(re,1-I),S.push(p++)}m.push(S)}for(let q=0;q<i;q++)for(let S=0;S<s;S++){let I=m[S][q],Y=m[S+1][q],te=m[S+1][q+1],re=m[S][q+1];(e>0||S!==0)&&(c.push(I,Y,re),D+=3),(t>0||S!==s-1)&&(c.push(Y,te,re),D+=3)}l.addGroup(d,D,0),d+=D}function x(w){let L=p,D=new Oe,W=new k,q=0,S=w===!0?e:t,I=w===!0?1:-1;for(let te=1;te<=i;te++)f.push(0,g*I,0),u.push(0,I,0),h.push(.5,.5),p++;let Y=p;for(let te=0;te<=i;te++){let le=te/i*a+o,he=Math.cos(le),ge=Math.sin(le);W.x=S*ge,W.y=g*I,W.z=S*he,f.push(W.x,W.y,W.z),u.push(0,I,0),D.x=he*.5+.5,D.y=ge*.5*I+.5,h.push(D.x,D.y),p++}for(let te=0;te<i;te++){let re=L+te,le=Y+te;w===!0?c.push(le,le+1,re):c.push(le+1,le,re),q+=3}l.addGroup(d,q,w===!0?1:2),d+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var uo=class n extends Jt{constructor(e=[],t=[],A=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:A,detail:i};let s=[],r=[];o(i),l(A),c(),this.setAttribute("position",new Pt(s,3)),this.setAttribute("normal",new Pt(s.slice(),3)),this.setAttribute("uv",new Pt(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let x=new k,w=new k,L=new k;for(let D=0;D<t.length;D+=3)h(t[D+0],x),h(t[D+1],w),h(t[D+2],L),a(x,w,L,b)}function a(b,x,w,L){let D=L+1,W=[];for(let q=0;q<=D;q++){W[q]=[];let S=b.clone().lerp(w,q/D),I=x.clone().lerp(w,q/D),Y=D-q;for(let te=0;te<=Y;te++)te===0&&q===D?W[q][te]=S:W[q][te]=S.clone().lerp(I,te/Y)}for(let q=0;q<D;q++)for(let S=0;S<2*(D-q)-1;S++){let I=Math.floor(S/2);S%2===0?(u(W[q][I+1]),u(W[q+1][I]),u(W[q][I])):(u(W[q][I+1]),u(W[q+1][I+1]),u(W[q+1][I]))}}function l(b){let x=new k;for(let w=0;w<s.length;w+=3)x.x=s[w+0],x.y=s[w+1],x.z=s[w+2],x.normalize().multiplyScalar(b),s[w+0]=x.x,s[w+1]=x.y,s[w+2]=x.z}function c(){let b=new k;for(let x=0;x<s.length;x+=3){b.x=s[x+0],b.y=s[x+1],b.z=s[x+2];let w=g(b)/2/Math.PI+.5,L=d(b)/Math.PI+.5;r.push(w,1-L)}p(),f()}function f(){for(let b=0;b<r.length;b+=6){let x=r[b+0],w=r[b+2],L=r[b+4],D=Math.max(x,w,L),W=Math.min(x,w,L);D>.9&&W<.1&&(x<.2&&(r[b+0]+=1),w<.2&&(r[b+2]+=1),L<.2&&(r[b+4]+=1))}}function u(b){s.push(b.x,b.y,b.z)}function h(b,x){let w=b*3;x.x=e[w+0],x.y=e[w+1],x.z=e[w+2]}function p(){let b=new k,x=new k,w=new k,L=new k,D=new Oe,W=new Oe,q=new Oe;for(let S=0,I=0;S<s.length;S+=9,I+=6){b.set(s[S+0],s[S+1],s[S+2]),x.set(s[S+3],s[S+4],s[S+5]),w.set(s[S+6],s[S+7],s[S+8]),D.set(r[I+0],r[I+1]),W.set(r[I+2],r[I+3]),q.set(r[I+4],r[I+5]),L.copy(b).add(x).add(w).divideScalar(3);let Y=g(L);m(D,I+0,b,Y),m(W,I+2,x,Y),m(q,I+4,w,Y)}}function m(b,x,w,L){L<0&&b.x===1&&(r[x]=b.x-1),w.x===0&&w.z===0&&(r[x]=L/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function d(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},as=class n extends uo{constructor(e=1,t=0){let A=(1+Math.sqrt(5))/2,i=1/A,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-A,0,-i,A,0,i,-A,0,i,A,-i,-A,0,-i,A,0,i,-A,0,i,A,0,-A,0,-i,A,0,-i,-A,0,i,A,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var UA=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let A=this.getUtoTmapping(e);return this.getPoint(A,t)}getPoints(e=5){let t=[];for(let A=0;A<=e;A++)t.push(this.getPoint(A/e));return t}getSpacedPoints(e=5){let t=[];for(let A=0;A<=e;A++)t.push(this.getPointAt(A/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],A,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)A=this.getPoint(r/e),s+=A.distanceTo(i),t.push(s),i=A;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let A=this.getLengths(),i=0,s=A.length,r;t?r=t:r=e*A[s-1];let o=0,a=s-1,l;for(;o<=a;)if(i=Math.floor(o+(a-o)/2),l=A[i]-r,l<0)o=i+1;else if(l>0)a=i-1;else{a=i;break}if(i=a,A[i]===r)return i/(s-1);let c=A[i],u=A[i+1]-c,h=(r-c)/u;return(i+h)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let r=this.getPoint(i),o=this.getPoint(s),a=t||(r.isVector2?new Oe:new k);return a.copy(o).sub(r).normalize(),a}getTangentAt(e,t){let A=this.getUtoTmapping(e);return this.getTangent(A,t)}computeFrenetFrames(e,t=!1){let A=new k,i=[],s=[],r=[],o=new k,a=new Wt;for(let h=0;h<=e;h++){let p=h/e;i[h]=this.getTangentAt(p,new k)}s[0]=new k,r[0]=new k;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),f=Math.abs(i[0].y),u=Math.abs(i[0].z);c<=l&&(l=c,A.set(1,0,0)),f<=l&&(l=f,A.set(0,1,0)),u<=l&&A.set(0,0,1),o.crossVectors(i[0],A).normalize(),s[0].crossVectors(i[0],o),r[0].crossVectors(i[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),r[h]=r[h-1].clone(),o.crossVectors(i[h-1],i[h]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(bt(i[h-1].dot(i[h]),-1,1));s[h].applyMatrix4(a.makeRotationAxis(o,p))}r[h].crossVectors(i[h],s[h])}if(t===!0){let h=Math.acos(bt(s[0].dot(s[e]),-1,1));h/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(h=-h);for(let p=1;p<=e;p++)s[p].applyMatrix4(a.makeRotationAxis(i[p],h*p)),r[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ls=class extends UA{constructor(e=0,t=0,A=1,i=1,s=0,r=Math.PI*2,o=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=A,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=a}getPoint(e,t=new Oe){let A=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(r?s=0:s=i),this.aClockwise===!0&&!r&&(s===i?s=-i:s=s-i);let o=this.aStartAngle+e*s,a=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=a-this.aX,h=l-this.aY;a=u*c-h*f+this.aX,l=u*f+h*c+this.aY}return A.set(a,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ho=class extends ls{constructor(e,t,A,i,s,r){super(e,t,A,A,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}};function Zl(){let n=0,e=0,t=0,A=0;function i(s,r,o,a){n=s,e=o,t=-3*s+3*r-2*o-a,A=2*s-2*r+o+a}return{initCatmullRom:function(s,r,o,a,l){i(r,o,l*(o-s),l*(a-r))},initNonuniformCatmullRom:function(s,r,o,a,l,c,f){let u=(r-s)/l-(o-s)/(l+c)+(o-r)/c,h=(o-r)/c-(a-r)/(c+f)+(a-o)/f;u*=c,h*=c,i(r,o,u,h)},calc:function(s){let r=s*s,o=r*s;return n+e*s+t*r+A*o}}}var Zr=new k,gl=new Zl,pl=new Zl,ml=new Zl,qA=class extends UA{constructor(e=[],t=!1,A="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=A,this.tension=i}getPoint(e,t=new k){let A=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,o=Math.floor(r),a=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:a===0&&o===s-1&&(o=s-2,a=1);let l,c;this.closed||o>0?l=i[(o-1)%s]:(Zr.subVectors(i[0],i[1]).add(i[0]),l=Zr);let f=i[o%s],u=i[(o+1)%s];if(this.closed||o+2<s?c=i[(o+2)%s]:(Zr.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=Zr),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(f),h),m=Math.pow(f.distanceToSquared(u),h),g=Math.pow(u.distanceToSquared(c),h);m<1e-4&&(m=1),p<1e-4&&(p=m),g<1e-4&&(g=m),gl.initNonuniformCatmullRom(l.x,f.x,u.x,c.x,p,m,g),pl.initNonuniformCatmullRom(l.y,f.y,u.y,c.y,p,m,g),ml.initNonuniformCatmullRom(l.z,f.z,u.z,c.z,p,m,g)}else this.curveType==="catmullrom"&&(gl.initCatmullRom(l.x,f.x,u.x,c.x,this.tension),pl.initCatmullRom(l.y,f.y,u.y,c.y,this.tension),ml.initCatmullRom(l.z,f.z,u.z,c.z,this.tension));return A.set(gl.calc(a),pl.calc(a),ml.calc(a)),A}copy(e){super.copy(e),this.points=[];for(let t=0,A=e.points.length;t<A;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,A=this.points.length;t<A;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,A=e.points.length;t<A;t++){let i=e.points[t];this.points.push(new k().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function rf(n,e,t,A,i){let s=(A-e)*.5,r=(i-t)*.5,o=n*n,a=n*o;return(2*t-2*A+s+r)*a+(-3*t+3*A-2*s-r)*o+s*n+t}function nd(n,e){let t=1-n;return t*t*e}function id(n,e){return 2*(1-n)*n*e}function sd(n,e){return n*n*e}function zs(n,e,t,A){return nd(n,e)+id(n,t)+sd(n,A)}function rd(n,e){let t=1-n;return t*t*t*e}function od(n,e){let t=1-n;return 3*t*t*n*e}function ad(n,e){return 3*(1-n)*n*n*e}function ld(n,e){return n*n*n*e}function Ls(n,e,t,A,i){return rd(n,e)+od(n,t)+ad(n,A)+ld(n,i)}var Zs=class extends UA{constructor(e=new Oe,t=new Oe,A=new Oe,i=new Oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=A,this.v3=i}getPoint(e,t=new Oe){let A=t,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return A.set(Ls(e,i.x,s.x,r.x,o.x),Ls(e,i.y,s.y,r.y,o.y)),A}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},go=class extends UA{constructor(e=new k,t=new k,A=new k,i=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=A,this.v3=i}getPoint(e,t=new k){let A=t,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return A.set(Ls(e,i.x,s.x,r.x,o.x),Ls(e,i.y,s.y,r.y,o.y),Ls(e,i.z,s.z,r.z,o.z)),A}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ks=class extends UA{constructor(e=new Oe,t=new Oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Oe){let A=t;return e===1?A.copy(this.v2):(A.copy(this.v2).sub(this.v1),A.multiplyScalar(e).add(this.v1)),A}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},po=class extends UA{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let A=t;return e===1?A.copy(this.v2):(A.copy(this.v2).sub(this.v1),A.multiplyScalar(e).add(this.v1)),A}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},js=class extends UA{constructor(e=new Oe,t=new Oe,A=new Oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=A}getPoint(e,t=new Oe){let A=t,i=this.v0,s=this.v1,r=this.v2;return A.set(zs(e,i.x,s.x,r.x),zs(e,i.y,s.y,r.y)),A}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_s=class extends UA{constructor(e=new k,t=new k,A=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=A}getPoint(e,t=new k){let A=t,i=this.v0,s=this.v1,r=this.v2;return A.set(zs(e,i.x,s.x,r.x),zs(e,i.y,s.y,r.y),zs(e,i.z,s.z,r.z)),A}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$s=class extends UA{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Oe){let A=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),o=s-r,a=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],f=i[r>i.length-3?i.length-1:r+2];return A.set(rf(o,a.x,l.x,c.x,f.x),rf(o,a.y,l.y,c.y,f.y)),A}copy(e){super.copy(e),this.points=[];for(let t=0,A=e.points.length;t<A;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,A=this.points.length;t<A;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,A=e.points.length;t<A;t++){let i=e.points[t];this.points.push(new Oe().fromArray(i))}return this}},mo=Object.freeze({__proto__:null,ArcCurve:ho,CatmullRomCurve3:qA,CubicBezierCurve:Zs,CubicBezierCurve3:go,EllipseCurve:ls,LineCurve:Ks,LineCurve3:po,QuadraticBezierCurve:js,QuadraticBezierCurve3:_s,SplineCurve:$s}),Mo=class extends UA{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let A=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new mo[A](t,e))}return this}getPoint(e,t){let A=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=A){let r=i[s]-A,o=this.curves[s],a=o.getLength(),l=a===0?0:1-r/a;return o.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let A=0,i=this.curves.length;A<i;A++)t+=this.curves[A].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let A=0;A<=e;A++)t.push(this.getPoint(A/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],A;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],o=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,a=r.getPoints(o);for(let l=0;l<a.length;l++){let c=a[l];A&&A.equals(c)||(t.push(c),A=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,A=e.curves.length;t<A;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,A=this.curves.length;t<A;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,A=e.curves.length;t<A;t++){let i=e.curves[t];this.curves.push(new mo[i.type]().fromJSON(i))}return this}},er=class extends Mo{constructor(e){super(),this.type="Path",this.currentPoint=new Oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,A=e.length;t<A;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let A=new Ks(this.currentPoint.clone(),new Oe(e,t));return this.curves.push(A),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,A,i){let s=new js(this.currentPoint.clone(),new Oe(e,t),new Oe(A,i));return this.curves.push(s),this.currentPoint.set(A,i),this}bezierCurveTo(e,t,A,i,s,r){let o=new Zs(this.currentPoint.clone(),new Oe(e,t),new Oe(A,i),new Oe(s,r));return this.curves.push(o),this.currentPoint.set(s,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),A=new $s(t);return this.curves.push(A),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,A,i,s,r){let o=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(e+o,t+a,A,i,s,r),this}absarc(e,t,A,i,s,r){return this.absellipse(e,t,A,A,i,s,r),this}ellipse(e,t,A,i,s,r,o,a){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+l,t+c,A,i,s,r,o,a),this}absellipse(e,t,A,i,s,r,o,a){let l=new ls(e,t,A,i,s,r,o,a);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},jt=class extends er{constructor(e){super(e),this.uuid=cn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let A=0,i=this.holes.length;A<i;A++)t[A]=this.holes[A].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,A=e.holes.length;t<A;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,A=this.holes.length;t<A;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,A=e.holes.length;t<A;t++){let i=e.holes[t];this.holes.push(new er().fromJSON(i))}return this}};function cd(n,e,t=2){let A=e&&e.length,i=A?e[0]*t:n.length,s=ru(n,0,i,t,!0),r=[];if(!s||s.next===s.prev)return r;let o,a,l;if(A&&(s=gd(n,e,s,t)),n.length>80*t){o=1/0,a=1/0;let c=-1/0,f=-1/0;for(let u=t;u<i;u+=t){let h=n[u],p=n[u+1];h<o&&(o=h),p<a&&(a=p),h>c&&(c=h),p>f&&(f=p)}l=Math.max(c-o,f-a),l=l!==0?32767/l:0}return tr(s,r,t,o,a,l,0),r}function ru(n,e,t,A,i){let s;if(i===bd(n,e,t,A)>0)for(let r=e;r<t;r+=A)s=of(r/A|0,n[r],n[r+1],s);else for(let r=t-A;r>=e;r-=A)s=of(r/A|0,n[r],n[r+1],s);return s&&cs(s,s.next)&&(nr(s),s=s.next),s}function Mi(n,e){if(!n)return n;e||(e=n);let t=n,A;do if(A=!1,!t.steiner&&(cs(t,t.next)||Kt(t.prev,t,t.next)===0)){if(nr(t),t=e=t.prev,t===t.next)break;A=!0}else t=t.next;while(A||t!==e);return e}function tr(n,e,t,A,i,s,r){if(!n)return;!r&&s&&Ed(n,A,i,s);let o=n;for(;n.prev!==n.next;){let a=n.prev,l=n.next;if(s?ud(n,A,i,s):fd(n)){e.push(a.i,n.i,l.i),nr(n),n=l.next,o=l.next;continue}if(n=l,n===o){r?r===1?(n=hd(Mi(n),e),tr(n,e,t,A,i,s,2)):r===2&&dd(n,e,t,A,i,s):tr(Mi(n),e,t,A,i,s,1);break}}}function fd(n){let e=n.prev,t=n,A=n.next;if(Kt(e,t,A)>=0)return!1;let i=e.x,s=t.x,r=A.x,o=e.y,a=t.y,l=A.y,c=Math.min(i,s,r),f=Math.min(o,a,l),u=Math.max(i,s,r),h=Math.max(o,a,l),p=A.next;for(;p!==e;){if(p.x>=c&&p.x<=u&&p.y>=f&&p.y<=h&&Fs(i,o,s,a,r,l,p.x,p.y)&&Kt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ud(n,e,t,A){let i=n.prev,s=n,r=n.next;if(Kt(i,s,r)>=0)return!1;let o=i.x,a=s.x,l=r.x,c=i.y,f=s.y,u=r.y,h=Math.min(o,a,l),p=Math.min(c,f,u),m=Math.max(o,a,l),g=Math.max(c,f,u),d=xl(h,p,e,t,A),b=xl(m,g,e,t,A),x=n.prevZ,w=n.nextZ;for(;x&&x.z>=d&&w&&w.z<=b;){if(x.x>=h&&x.x<=m&&x.y>=p&&x.y<=g&&x!==i&&x!==r&&Fs(o,c,a,f,l,u,x.x,x.y)&&Kt(x.prev,x,x.next)>=0||(x=x.prevZ,w.x>=h&&w.x<=m&&w.y>=p&&w.y<=g&&w!==i&&w!==r&&Fs(o,c,a,f,l,u,w.x,w.y)&&Kt(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;x&&x.z>=d;){if(x.x>=h&&x.x<=m&&x.y>=p&&x.y<=g&&x!==i&&x!==r&&Fs(o,c,a,f,l,u,x.x,x.y)&&Kt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;w&&w.z<=b;){if(w.x>=h&&w.x<=m&&w.y>=p&&w.y<=g&&w!==i&&w!==r&&Fs(o,c,a,f,l,u,w.x,w.y)&&Kt(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function hd(n,e){let t=n;do{let A=t.prev,i=t.next.next;!cs(A,i)&&au(A,t,t.next,i)&&Ar(A,i)&&Ar(i,A)&&(e.push(A.i,t.i,i.i),nr(t),nr(t.next),t=n=i),t=t.next}while(t!==n);return Mi(t)}function dd(n,e,t,A,i,s){let r=n;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&yd(r,o)){let a=lu(r,o);r=Mi(r,r.next),a=Mi(a,a.next),tr(r,e,t,A,i,s,0),tr(a,e,t,A,i,s,0);return}o=o.next}r=r.next}while(r!==n)}function gd(n,e,t,A){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s]*A,a=s<r-1?e[s+1]*A:n.length,l=ru(n,o,a,A,!1);l===l.next&&(l.steiner=!0),i.push(vd(l))}i.sort(pd);for(let s=0;s<i.length;s++)t=md(i[s],t);return t}function pd(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let A=(n.next.y-n.y)/(n.next.x-n.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=A-i}return t}function md(n,e){let t=Md(n,e);if(!t)return e;let A=lu(t,n);return Mi(A,A.next),Mi(t,t.next)}function Md(n,e){let t=e,A=n.x,i=n.y,s=-1/0,r;if(cs(n,t))return t;do{if(cs(n,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let f=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=A&&f>s&&(s=f,r=t.x<t.next.x?t:t.next,f===A))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,a=r.x,l=r.y,c=1/0;t=r;do{if(A>=t.x&&t.x>=a&&A!==t.x&&ou(i<l?A:s,i,a,l,i<l?s:A,i,t.x,t.y)){let f=Math.abs(i-t.y)/(A-t.x);Ar(t,n)&&(f<c||f===c&&(t.x>r.x||t.x===r.x&&wd(r,t)))&&(r=t,c=f)}t=t.next}while(t!==o);return r}function wd(n,e){return Kt(n.prev,n,e.prev)<0&&Kt(e.next,n,n.next)<0}function Ed(n,e,t,A){let i=n;do i.z===0&&(i.z=xl(i.x,i.y,e,t,A)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==n);i.prevZ.nextZ=null,i.prevZ=null,Qd(i)}function Qd(n){let e,t=1;do{let A=n,i;n=null;let s=null;for(e=0;A;){e++;let r=A,o=0;for(let l=0;l<t&&(o++,r=r.nextZ,!!r);l++);let a=t;for(;o>0||a>0&&r;)o!==0&&(a===0||!r||A.z<=r.z)?(i=A,A=A.nextZ,o--):(i=r,r=r.nextZ,a--),s?s.nextZ=i:n=i,i.prevZ=s,s=i;A=r}s.nextZ=null,t*=2}while(e>1);return n}function xl(n,e,t,A,i){return n=(n-t)*i|0,e=(e-A)*i|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function vd(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function ou(n,e,t,A,i,s,r,o){return(i-r)*(e-o)>=(n-r)*(s-o)&&(n-r)*(A-o)>=(t-r)*(e-o)&&(t-r)*(s-o)>=(i-r)*(A-o)}function Fs(n,e,t,A,i,s,r,o){return!(n===r&&e===o)&&ou(n,e,t,A,i,s,r,o)}function yd(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!xd(n,e)&&(Ar(n,e)&&Ar(e,n)&&Id(n,e)&&(Kt(n.prev,n,e.prev)||Kt(n,e.prev,e))||cs(n,e)&&Kt(n.prev,n,n.next)>0&&Kt(e.prev,e,e.next)>0)}function Kt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function cs(n,e){return n.x===e.x&&n.y===e.y}function au(n,e,t,A){let i=jr(Kt(n,e,t)),s=jr(Kt(n,e,A)),r=jr(Kt(t,A,n)),o=jr(Kt(t,A,e));return!!(i!==s&&r!==o||i===0&&Kr(n,t,e)||s===0&&Kr(n,A,e)||r===0&&Kr(t,n,A)||o===0&&Kr(t,e,A))}function Kr(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function jr(n){return n>0?1:n<0?-1:0}function xd(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&au(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ar(n,e){return Kt(n.prev,n,n.next)<0?Kt(n,e,n.next)>=0&&Kt(n,n.prev,e)>=0:Kt(n,e,n.prev)<0||Kt(n,n.next,e)<0}function Id(n,e){let t=n,A=!1,i=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(A=!A),t=t.next;while(t!==n);return A}function lu(n,e){let t=Il(n.i,n.x,n.y),A=Il(e.i,e.x,e.y),i=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=i,i.prev=t,A.next=t,t.prev=A,s.next=A,A.prev=s,A}function of(n,e,t,A){let i=Il(n,e,t);return A?(i.next=A.next,i.prev=A,A.next.prev=i,A.next=i):(i.prev=i,i.next=i),i}function nr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Il(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function bd(n,e,t,A){let i=0;for(let s=e,r=t-A;s<t;s+=A)i+=(n[r]-n[s])*(n[s+1]+n[r+1]),r=s;return i}var bl=class{static triangulate(e,t,A=2){return cd(e,t,A)}},ui=class n{static area(e){let t=e.length,A=0;for(let i=t-1,s=0;s<t;i=s++)A+=e[i].x*e[s].y-e[s].x*e[i].y;return A*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let A=[],i=[],s=[];af(e),lf(A,e);let r=e.length;t.forEach(af);for(let a=0;a<t.length;a++)i.push(r),r+=t[a].length,lf(A,t[a]);let o=bl.triangulate(A,i);for(let a=0;a<o.length;a+=3)s.push(o.slice(a,a+3));return s}};function af(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function lf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var nA=class n extends Jt{constructor(e=new jt([new Oe(.5,.5),new Oe(-.5,.5),new Oe(-.5,-.5),new Oe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let A=this,i=[],s=[];for(let o=0,a=e.length;o<a;o++){let l=e[o];r(l)}this.setAttribute("position",new Pt(i,3)),this.setAttribute("uv",new Pt(s,2)),this.computeVertexNormals();function r(o){let a=[],l=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:h-.1,m=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:Sd,x,w=!1,L,D,W,q;d&&(x=d.getSpacedPoints(c),w=!0,u=!1,L=d.computeFrenetFrames(c,!1),D=new k,W=new k,q=new k),u||(g=0,h=0,p=0,m=0);let S=o.extractPoints(l),I=S.shape,Y=S.holes;if(!ui.isClockWise(I)){I=I.reverse();for(let xe=0,ae=Y.length;xe<ae;xe++){let ie=Y[xe];ui.isClockWise(ie)&&(Y[xe]=ie.reverse())}}function re(xe){let ie=10000000000000001e-36,Qe=xe[0];for(let Xe=1;Xe<=xe.length;Xe++){let ze=Xe%xe.length,Ne=xe[ze],tt=Ne.x-Qe.x,gt=Ne.y-Qe.y,R=tt*tt+gt*gt,E=Math.max(Math.abs(Ne.x),Math.abs(Ne.y),Math.abs(Qe.x),Math.abs(Qe.y)),ee=ie*E*E;if(R<=ee){xe.splice(ze,1),Xe--;continue}Qe=Ne}}re(I),Y.forEach(re);let le=Y.length,he=I;for(let xe=0;xe<le;xe++){let ae=Y[xe];I=I.concat(ae)}function ge(xe,ae,ie){return ae||console.error("THREE.ExtrudeGeometry: vec does not exist"),xe.clone().addScaledVector(ae,ie)}let Fe=I.length;function fe(xe,ae,ie){let Qe,Xe,ze,Ne=xe.x-ae.x,tt=xe.y-ae.y,gt=ie.x-xe.x,R=ie.y-xe.y,E=Ne*Ne+tt*tt,ee=Ne*R-tt*gt;if(Math.abs(ee)>Number.EPSILON){let pe=Math.sqrt(E),Be=Math.sqrt(gt*gt+R*R),we=ae.x-tt/pe,ot=ae.y+Ne/pe,We=ie.x-R/Be,_e=ie.y+gt/Be,at=((We-we)*R-(_e-ot)*gt)/(Ne*R-tt*gt);Qe=we+Ne*at-xe.x,Xe=ot+tt*at-xe.y;let y=Qe*Qe+Xe*Xe;if(y<=2)return new Oe(Qe,Xe);ze=Math.sqrt(y/2)}else{let pe=!1;Ne>Number.EPSILON?gt>Number.EPSILON&&(pe=!0):Ne<-Number.EPSILON?gt<-Number.EPSILON&&(pe=!0):Math.sign(tt)===Math.sign(R)&&(pe=!0),pe?(Qe=-tt,Xe=Ne,ze=Math.sqrt(E)):(Qe=Ne,Xe=tt,ze=Math.sqrt(E/2))}return new Oe(Qe/ze,Xe/ze)}let Je=[];for(let xe=0,ae=he.length,ie=ae-1,Qe=xe+1;xe<ae;xe++,ie++,Qe++)ie===ae&&(ie=0),Qe===ae&&(Qe=0),Je[xe]=fe(he[xe],he[ie],he[Qe]);let $e=[],Ke,wt=Je.concat();for(let xe=0,ae=le;xe<ae;xe++){let ie=Y[xe];Ke=[];for(let Qe=0,Xe=ie.length,ze=Xe-1,Ne=Qe+1;Qe<Xe;Qe++,ze++,Ne++)ze===Xe&&(ze=0),Ne===Xe&&(Ne=0),Ke[Qe]=fe(ie[Qe],ie[ze],ie[Ne]);$e.push(Ke),wt=wt.concat(Ke)}let yt;if(g===0)yt=ui.triangulateShape(he,Y);else{let xe=[],ae=[];for(let ie=0;ie<g;ie++){let Qe=ie/g,Xe=h*Math.cos(Qe*Math.PI/2),ze=p*Math.sin(Qe*Math.PI/2)+m;for(let Ne=0,tt=he.length;Ne<tt;Ne++){let gt=ge(he[Ne],Je[Ne],ze);se(gt.x,gt.y,-Xe),Qe===0&&xe.push(gt)}for(let Ne=0,tt=le;Ne<tt;Ne++){let gt=Y[Ne];Ke=$e[Ne];let R=[];for(let E=0,ee=gt.length;E<ee;E++){let pe=ge(gt[E],Ke[E],ze);se(pe.x,pe.y,-Xe),Qe===0&&R.push(pe)}Qe===0&&ae.push(R)}}yt=ui.triangulateShape(xe,ae)}let mt=yt.length,Qt=p+m;for(let xe=0;xe<Fe;xe++){let ae=u?ge(I[xe],wt[xe],Qt):I[xe];w?(W.copy(L.normals[0]).multiplyScalar(ae.x),D.copy(L.binormals[0]).multiplyScalar(ae.y),q.copy(x[0]).add(W).add(D),se(q.x,q.y,q.z)):se(ae.x,ae.y,0)}for(let xe=1;xe<=c;xe++)for(let ae=0;ae<Fe;ae++){let ie=u?ge(I[ae],wt[ae],Qt):I[ae];w?(W.copy(L.normals[xe]).multiplyScalar(ie.x),D.copy(L.binormals[xe]).multiplyScalar(ie.y),q.copy(x[xe]).add(W).add(D),se(q.x,q.y,q.z)):se(ie.x,ie.y,f/c*xe)}for(let xe=g-1;xe>=0;xe--){let ae=xe/g,ie=h*Math.cos(ae*Math.PI/2),Qe=p*Math.sin(ae*Math.PI/2)+m;for(let Xe=0,ze=he.length;Xe<ze;Xe++){let Ne=ge(he[Xe],Je[Xe],Qe);se(Ne.x,Ne.y,f+ie)}for(let Xe=0,ze=Y.length;Xe<ze;Xe++){let Ne=Y[Xe];Ke=$e[Xe];for(let tt=0,gt=Ne.length;tt<gt;tt++){let R=ge(Ne[tt],Ke[tt],Qe);w?se(R.x,R.y+x[c-1].y,x[c-1].x+ie):se(R.x,R.y,f+ie)}}}Ee(),Pe();function Ee(){let xe=i.length/3;if(u){let ae=0,ie=Fe*ae;for(let Qe=0;Qe<mt;Qe++){let Xe=yt[Qe];Me(Xe[2]+ie,Xe[1]+ie,Xe[0]+ie)}ae=c+g*2,ie=Fe*ae;for(let Qe=0;Qe<mt;Qe++){let Xe=yt[Qe];Me(Xe[0]+ie,Xe[1]+ie,Xe[2]+ie)}}else{for(let ae=0;ae<mt;ae++){let ie=yt[ae];Me(ie[2],ie[1],ie[0])}for(let ae=0;ae<mt;ae++){let ie=yt[ae];Me(ie[0]+Fe*c,ie[1]+Fe*c,ie[2]+Fe*c)}}A.addGroup(xe,i.length/3-xe,0)}function Pe(){let xe=i.length/3,ae=0;je(he,ae),ae+=he.length;for(let ie=0,Qe=Y.length;ie<Qe;ie++){let Xe=Y[ie];je(Xe,ae),ae+=Xe.length}A.addGroup(xe,i.length/3-xe,1)}function je(xe,ae){let ie=xe.length;for(;--ie>=0;){let Qe=ie,Xe=ie-1;Xe<0&&(Xe=xe.length-1);for(let ze=0,Ne=c+g*2;ze<Ne;ze++){let tt=Fe*ze,gt=Fe*(ze+1),R=ae+Qe+tt,E=ae+Xe+tt,ee=ae+Xe+gt,pe=ae+Qe+gt;Ue(R,E,ee,pe)}}}function se(xe,ae,ie){a.push(xe),a.push(ae),a.push(ie)}function Me(xe,ae,ie){it(xe),it(ae),it(ie);let Qe=i.length/3,Xe=b.generateTopUV(A,i,Qe-3,Qe-2,Qe-1);U(Xe[0]),U(Xe[1]),U(Xe[2])}function Ue(xe,ae,ie,Qe){it(xe),it(ae),it(Qe),it(ae),it(ie),it(Qe);let Xe=i.length/3,ze=b.generateSideWallUV(A,i,Xe-6,Xe-3,Xe-2,Xe-1);U(ze[0]),U(ze[1]),U(ze[3]),U(ze[1]),U(ze[2]),U(ze[3])}function it(xe){i.push(a[xe*3+0]),i.push(a[xe*3+1]),i.push(a[xe*3+2])}function U(xe){s.push(xe.x),s.push(xe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,A=this.parameters.options;return Pd(t,A,e)}static fromJSON(e,t){let A=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];A.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new mo[i.type]().fromJSON(i)),new n(A,e.options)}},Sd={generateTopUV:function(n,e,t,A,i){let s=e[t*3],r=e[t*3+1],o=e[A*3],a=e[A*3+1],l=e[i*3],c=e[i*3+1];return[new Oe(s,r),new Oe(o,a),new Oe(l,c)]},generateSideWallUV:function(n,e,t,A,i,s){let r=e[t*3],o=e[t*3+1],a=e[t*3+2],l=e[A*3],c=e[A*3+1],f=e[A*3+2],u=e[i*3],h=e[i*3+1],p=e[i*3+2],m=e[s*3],g=e[s*3+1],d=e[s*3+2];return Math.abs(o-c)<Math.abs(r-l)?[new Oe(r,1-a),new Oe(l,1-f),new Oe(u,1-p),new Oe(m,1-d)]:[new Oe(o,1-a),new Oe(c,1-f),new Oe(h,1-p),new Oe(g,1-d)]}};function Pd(n,e,t){if(t.shapes=[],Array.isArray(n))for(let A=0,i=n.length;A<i;A++){let s=n[A];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var fs=class n extends Jt{constructor(e=[new Oe(0,-.5),new Oe(.5,0),new Oe(0,.5)],t=12,A=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:A,phiLength:i},t=Math.floor(t),i=bt(i,0,Math.PI*2);let s=[],r=[],o=[],a=[],l=[],c=1/t,f=new k,u=new Oe,h=new k,p=new k,m=new k,g=0,d=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:g=e[b+1].x-e[b].x,d=e[b+1].y-e[b].y,h.x=d*1,h.y=-g,h.z=d*0,m.copy(h),h.normalize(),a.push(h.x,h.y,h.z);break;case e.length-1:a.push(m.x,m.y,m.z);break;default:g=e[b+1].x-e[b].x,d=e[b+1].y-e[b].y,h.x=d*1,h.y=-g,h.z=d*0,p.copy(h),h.x+=m.x,h.y+=m.y,h.z+=m.z,h.normalize(),a.push(h.x,h.y,h.z),m.copy(p)}for(let b=0;b<=t;b++){let x=A+b*c*i,w=Math.sin(x),L=Math.cos(x);for(let D=0;D<=e.length-1;D++){f.x=e[D].x*w,f.y=e[D].y,f.z=e[D].x*L,r.push(f.x,f.y,f.z),u.x=b/t,u.y=D/(e.length-1),o.push(u.x,u.y);let W=a[3*D+0]*w,q=a[3*D+1],S=a[3*D+0]*L;l.push(W,q,S)}}for(let b=0;b<t;b++)for(let x=0;x<e.length-1;x++){let w=x+b*e.length,L=w,D=w+e.length,W=w+e.length+1,q=w+1;s.push(L,D,q),s.push(W,q,D)}this.setIndex(s),this.setAttribute("position",new Pt(r,3)),this.setAttribute("uv",new Pt(o,2)),this.setAttribute("normal",new Pt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var NA=class n extends Jt{constructor(e=1,t=1,A=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:A,heightSegments:i};let s=e/2,r=t/2,o=Math.floor(A),a=Math.floor(i),l=o+1,c=a+1,f=e/o,u=t/a,h=[],p=[],m=[],g=[];for(let d=0;d<c;d++){let b=d*u-r;for(let x=0;x<l;x++){let w=x*f-s;p.push(w,-b,0),m.push(0,0,1),g.push(x/o),g.push(1-d/a)}}for(let d=0;d<a;d++)for(let b=0;b<o;b++){let x=b+l*d,w=b+l*(d+1),L=b+1+l*(d+1),D=b+1+l*d;h.push(x,w,D),h.push(w,L,D)}this.setIndex(h),this.setAttribute("position",new Pt(p,3)),this.setAttribute("normal",new Pt(m,3)),this.setAttribute("uv",new Pt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var ir=class n extends Jt{constructor(e=1,t=32,A=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:A,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),A=Math.max(2,Math.floor(A));let a=Math.min(r+o,Math.PI),l=0,c=[],f=new k,u=new k,h=[],p=[],m=[],g=[];for(let d=0;d<=A;d++){let b=[],x=d/A,w=0;d===0&&r===0?w=.5/t:d===A&&a===Math.PI&&(w=-.5/t);for(let L=0;L<=t;L++){let D=L/t;f.x=-e*Math.cos(i+D*s)*Math.sin(r+x*o),f.y=e*Math.cos(r+x*o),f.z=e*Math.sin(i+D*s)*Math.sin(r+x*o),p.push(f.x,f.y,f.z),u.copy(f).normalize(),m.push(u.x,u.y,u.z),g.push(D+w,1-x),b.push(l++)}c.push(b)}for(let d=0;d<A;d++)for(let b=0;b<t;b++){let x=c[d][b+1],w=c[d][b],L=c[d+1][b],D=c[d+1][b+1];(d!==0||r>0)&&h.push(x,w,D),(d!==A-1||a<Math.PI)&&h.push(w,L,D)}this.setIndex(h),this.setAttribute("position",new Pt(p,3)),this.setAttribute("normal",new Pt(m,3)),this.setAttribute("uv",new Pt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var wi=class n extends Jt{constructor(e=1,t=.4,A=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:A,tubularSegments:i,arc:s},A=Math.floor(A),i=Math.floor(i);let r=[],o=[],a=[],l=[],c=new k,f=new k,u=new k;for(let h=0;h<=A;h++)for(let p=0;p<=i;p++){let m=p/i*s,g=h/A*Math.PI*2;f.x=(e+t*Math.cos(g))*Math.cos(m),f.y=(e+t*Math.cos(g))*Math.sin(m),f.z=t*Math.sin(g),o.push(f.x,f.y,f.z),c.x=e*Math.cos(m),c.y=e*Math.sin(m),u.subVectors(f,c).normalize(),a.push(u.x,u.y,u.z),l.push(p/i),l.push(h/A)}for(let h=1;h<=A;h++)for(let p=1;p<=i;p++){let m=(i+1)*h+p-1,g=(i+1)*(h-1)+p-1,d=(i+1)*(h-1)+p,b=(i+1)*h+p;r.push(m,g,b),r.push(g,d,b)}this.setIndex(r),this.setAttribute("position",new Pt(o,3)),this.setAttribute("normal",new Pt(a,3)),this.setAttribute("uv",new Pt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ei=class n extends Jt{constructor(e=new _s(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,A=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:A,radialSegments:i,closed:s};let r=e.computeFrenetFrames(t,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let o=new k,a=new k,l=new Oe,c=new k,f=[],u=[],h=[],p=[];m(),this.setIndex(p),this.setAttribute("position",new Pt(f,3)),this.setAttribute("normal",new Pt(u,3)),this.setAttribute("uv",new Pt(h,2));function m(){for(let x=0;x<t;x++)g(x);g(s===!1?t:0),b(),d()}function g(x){c=e.getPointAt(x/t,c);let w=r.normals[x],L=r.binormals[x];for(let D=0;D<=i;D++){let W=D/i*Math.PI*2,q=Math.sin(W),S=-Math.cos(W);a.x=S*w.x+q*L.x,a.y=S*w.y+q*L.y,a.z=S*w.z+q*L.z,a.normalize(),u.push(a.x,a.y,a.z),o.x=c.x+A*a.x,o.y=c.y+A*a.y,o.z=c.z+A*a.z,f.push(o.x,o.y,o.z)}}function d(){for(let x=1;x<=t;x++)for(let w=1;w<=i;w++){let L=(i+1)*(x-1)+(w-1),D=(i+1)*x+(w-1),W=(i+1)*x+w,q=(i+1)*(x-1)+w;p.push(L,D,q),p.push(D,W,q)}}function b(){for(let x=0;x<=t;x++)for(let w=0;w<=i;w++)l.x=x/t,l.y=w/i,h.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new mo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},sr=class extends Jt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],A=new Set,i=new k,s=new k;if(e.index!==null){let r=e.attributes.position,o=e.index,a=e.groups;a.length===0&&(a=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,c=a.length;l<c;++l){let f=a[l],u=f.start,h=f.count;for(let p=u,m=u+h;p<m;p+=3)for(let g=0;g<3;g++){let d=o.getX(p+g),b=o.getX(p+(g+1)%3);i.fromBufferAttribute(r,d),s.fromBufferAttribute(r,b),cf(i,s,A)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{let r=e.attributes.position;for(let o=0,a=r.count/3;o<a;o++)for(let l=0;l<3;l++){let c=3*o+l,f=3*o+(l+1)%3;i.fromBufferAttribute(r,c),s.fromBufferAttribute(r,f),cf(i,s,A)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Pt(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function cf(n,e,t){let A=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(A)===!0||t.has(i)===!0?!1:(t.add(A),t.add(i),!0)}var Qi=class extends kn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yl,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=No,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wo=class extends kn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Eo=class extends kn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _r(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Cd(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var vi=class{constructor(e,t,A,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(A),this.sampleValues=t,this.valueSize=A,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,A=this._cachedIndex,i=t[A],s=t[A-1];A:{e:{let r;t:{n:if(!(e<i)){for(let o=A+2;;){if(i===void 0){if(e<s)break n;return A=t.length,this._cachedIndex=A,this.copySampleValue_(A-1)}if(A===o)break;if(s=i,i=t[++A],e<i)break e}r=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(A=2,s=o);for(let a=A-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(A===a)break;if(i=s,s=t[--A-1],e>=s)break e}r=A,A=0;break t}break A}for(;A<r;){let o=A+r>>>1;e<t[o]?r=o:A=o+1}if(i=t[A],s=t[A-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return A=t.length,this._cachedIndex=A,this.copySampleValue_(A-1)}this._cachedIndex=A,this.intervalChanged_(A,s,i)}return this.interpolate_(A,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,A=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=A[s+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Qo=class extends vi{constructor(e,t,A,i){super(e,t,A,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:El,endingEnd:El}}intervalChanged_(e,t,A){let i=this.parameterPositions,s=e-2,r=e+1,o=i[s],a=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case Ql:s=e,o=2*t-A;break;case vl:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=A}if(a===void 0)switch(this.getSettings_().endingEnd){case Ql:r=e,a=2*A-t;break;case vl:r=1,a=A+i[1]-i[0];break;default:r=e-1,a=t}let l=(A-t)*.5,c=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(a-A),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,A,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,h=this._weightNext,p=(A-t)/(i-t),m=p*p,g=m*p,d=-u*g+2*u*m-u*p,b=(1+u)*g+(-1.5-2*u)*m+(-.5+u)*p+1,x=(-1-h)*g+(1.5+h)*m+.5*p,w=h*g-h*m;for(let L=0;L!==o;++L)s[L]=d*r[c+L]+b*r[l+L]+x*r[a+L]+w*r[f+L];return s}},vo=class extends vi{constructor(e,t,A,i){super(e,t,A,i)}interpolate_(e,t,A,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=(A-t)/(i-t),f=1-c;for(let u=0;u!==o;++u)s[u]=r[l+u]*f+r[a+u]*c;return s}},yo=class extends vi{constructor(e,t,A,i){super(e,t,A,i)}interpolate_(e){return this.copySampleValue_(e-1)}},XA=class{constructor(e,t,A,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_r(t,this.TimeBufferType),this.values=_r(A,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,A;if(t.toJSON!==this.toJSON)A=t.toJSON(e);else{A={name:e.name,times:_r(e.times,Array),values:_r(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(A.interpolation=i)}return A.type=e.ValueTypeName,A}InterpolantFactoryMethodDiscrete(e){return new yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Qo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Us:t=this.InterpolantFactoryMethodDiscrete;break;case so:t=this.InterpolantFactoryMethodLinear;break;case eo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let A="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(A);return console.warn("THREE.KeyframeTrack:",A),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Us;case this.InterpolantFactoryMethodLinear:return so;case this.InterpolantFactoryMethodSmooth:return eo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let A=0,i=t.length;A!==i;++A)t[A]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let A=0,i=t.length;A!==i;++A)t[A]*=e}return this}trim(e,t){let A=this.times,i=A.length,s=0,r=i-1;for(;s!==i&&A[s]<e;)++s;for(;r!==-1&&A[r]>t;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=A.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let A=this.times,i=this.values,s=A.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==s;o++){let a=A[o];if(typeof a=="number"&&isNaN(a)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,a),e=!1;break}if(r!==null&&r>a){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,a,r),e=!1;break}r=a}if(i!==void 0&&Cd(i))for(let o=0,a=i.length;o!==a;++o){let l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),A=this.getValueSize(),i=this.getInterpolation()===eo,s=e.length-1,r=1;for(let o=1;o<s;++o){let a=!1,l=e[o],c=e[o+1];if(l!==c&&(o!==1||l!==e[0]))if(i)a=!0;else{let f=o*A,u=f-A,h=f+A;for(let p=0;p!==A;++p){let m=t[f+p];if(m!==t[u+p]||m!==t[h+p]){a=!0;break}}}if(a){if(o!==r){e[r]=e[o];let f=o*A,u=r*A;for(let h=0;h!==A;++h)t[u+h]=t[f+h]}++r}}if(s>0){e[r]=e[s];for(let o=s*A,a=r*A,l=0;l!==A;++l)t[a+l]=t[o+l];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*A)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),A=this.constructor,i=new A(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};XA.prototype.ValueTypeName="";XA.prototype.TimeBufferType=Float32Array;XA.prototype.ValueBufferType=Float32Array;XA.prototype.DefaultInterpolation=so;var qn=class extends XA{constructor(e,t,A){super(e,t,A)}};qn.prototype.ValueTypeName="bool";qn.prototype.ValueBufferType=Array;qn.prototype.DefaultInterpolation=Us;qn.prototype.InterpolantFactoryMethodLinear=void 0;qn.prototype.InterpolantFactoryMethodSmooth=void 0;var xo=class extends XA{constructor(e,t,A,i){super(e,t,A,i)}};xo.prototype.ValueTypeName="color";var Io=class extends XA{constructor(e,t,A,i){super(e,t,A,i)}};Io.prototype.ValueTypeName="number";var bo=class extends vi{constructor(e,t,A,i){super(e,t,A,i)}interpolate_(e,t,A,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=(A-t)/(i-t),l=e*o;for(let c=l+o;l!==c;l+=4)Pn.slerpFlat(s,0,r,l-o,r,l,a);return s}},rr=class extends XA{constructor(e,t,A,i){super(e,t,A,i)}InterpolantFactoryMethodLinear(e){return new bo(this.times,this.values,this.getValueSize(),e)}};rr.prototype.ValueTypeName="quaternion";rr.prototype.InterpolantFactoryMethodSmooth=void 0;var Gn=class extends XA{constructor(e,t,A){super(e,t,A)}};Gn.prototype.ValueTypeName="string";Gn.prototype.ValueBufferType=Array;Gn.prototype.DefaultInterpolation=Us;Gn.prototype.InterpolantFactoryMethodLinear=void 0;Gn.prototype.InterpolantFactoryMethodSmooth=void 0;var So=class extends XA{constructor(e,t,A,i){super(e,t,A,i)}};So.prototype.ValueTypeName="vector";var Po=class{constructor(e,t,A){let i=this,s=!1,r=0,o=0,a,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=A,this.abortController=new AbortController,this.itemStart=function(c){o++,s===!1&&i.onStart!==void 0&&i.onStart(c,r,o),s=!0},this.itemEnd=function(c){r++,i.onProgress!==void 0&&i.onProgress(c,r,o),r===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return a?a(c):c},this.setURLModifier=function(c){return a=c,this},this.addHandler=function(c,f){return l.push(c,f),this},this.removeHandler=function(c){let f=l.indexOf(c);return f!==-1&&l.splice(f,2),this},this.getHandler=function(c){for(let f=0,u=l.length;f<u;f+=2){let h=l[f],p=l[f+1];if(h.global&&(h.lastIndex=0),h.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},cu=new Po,Co=class{constructor(e){this.manager=e!==void 0?e:cu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let A=this;return new Promise(function(i,s){A.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Co.DEFAULT_MATERIAL_NAME="__DEFAULT";var or=class extends dA{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ar=class extends or{constructor(e,t,A){super(e,A),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dA.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ml=new Wt,ff=new k,uf=new k,Sl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Oe(512,512),this.mapType=on,this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new os,this._frameExtents=new Oe(1,1),this._viewportCount=1,this._viewports=[new Xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,A=this.matrix;ff.setFromMatrixPosition(e.matrixWorld),t.position.copy(ff),uf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(uf),t.updateMatrixWorld(),Ml.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ml,t.coordinateSystem,t.reversedDepth),t.reversedDepth?A.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):A.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),A.multiply(Ml)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Bn=class extends ks{constructor(e=-1,t=1,A=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=A,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,A,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=A,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),A=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=A-e,r=A+e,o=i+t,a=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,o-=c*this.view.offsetY,a=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Pl=class extends Sl{constructor(){super(new Bn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},us=class extends or{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dA.DEFAULT_UP),this.updateMatrix(),this.target=new dA,this.shadow=new Pl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var lr=class extends Jt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Bo=class extends hA{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Kl="\\[\\]\\.:\\/",Bd=new RegExp("["+Kl+"]","g"),jl="[^"+Kl+"]",Td="[^"+Kl.replace("\\.","")+"]",Fd=/((?:WC+[\/:])*)/.source.replace("WC",jl),Dd=/(WCOD+)?/.source.replace("WCOD",Td),Rd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jl),zd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jl),Ld=new RegExp("^"+Fd+Dd+Rd+zd+"$"),Ud=["material","materials","bones","map"],Cl=class{constructor(e,t,A){let i=A||qt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let A=this._targetGroup.nCachedObjects_,i=this._bindings[A];i!==void 0&&i.getValue(e,t)}setValue(e,t){let A=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=A.length;i!==s;++i)A[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,A=e.length;t!==A;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,A=e.length;t!==A;++t)e[t].unbind()}},qt=class n{constructor(e,t,A){this.path=t,this.parsedPath=A||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,A){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,A):new n(e,t,A)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Bd,"")}static parseTrackName(e){let t=Ld.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let A={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=A.nodeName&&A.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=A.nodeName.substring(i+1);Ud.indexOf(s)!==-1&&(A.nodeName=A.nodeName.substring(0,i),A.objectName=s)}if(A.propertyName===null||A.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return A}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let A=e.skeleton.getBoneByName(t);if(A!==void 0)return A}if(e.children){let A=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===t||o.uuid===t)return o;let a=A(o.children);if(a)return a}return null},i=A(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let A=this.resolvedProperty;for(let i=0,s=A.length;i!==s;++i)e[t++]=A[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let A=this.resolvedProperty;for(let i=0,s=A.length;i!==s;++i)A[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let A=this.resolvedProperty;for(let i=0,s=A.length;i!==s;++i)A[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let A=this.resolvedProperty;for(let i=0,s=A.length;i!==s;++i)A[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,A=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(A){let l=t.objectIndex;switch(A){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[A]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[A]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}a=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(a=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qt.Composite=Cl;qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qt.prototype.GetterByBindingType=[qt.prototype._getValue_direct,qt.prototype._getValue_array,qt.prototype._getValue_arrayElement,qt.prototype._getValue_toArray];qt.prototype.SetterByBindingTypeAndVersioning=[[qt.prototype._setValue_direct,qt.prototype._setValue_direct_setNeedsUpdate,qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_array,qt.prototype._setValue_array_setNeedsUpdate,qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_arrayElement,qt.prototype._setValue_arrayElement_setNeedsUpdate,qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_fromArray,qt.prototype._setValue_fromArray_setNeedsUpdate,qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var k1=new Float32Array(1);var Zn=class extends qs{constructor(e,t,A=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=A}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var hf=new Wt,yi=class{constructor(e,t,A=0,i=1/0){this.ray=new Ws(e,t),this.near=A,this.far=i,this.camera=null,this.layers=new ss,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return hf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(hf),this}intersectObject(e,t=!0,A=[]){return Bl(e,this,A,t),A.sort(df),A}intersectObjects(e,t=!0,A=[]){for(let i=0,s=e.length;i<s;i++)Bl(e[i],this,A,t);return A.sort(df),A}};function df(n,e){return n.distance-e.distance}function Bl(n,e,t,A){let i=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(i=!1),i===!0&&A===!0){let s=n.children;for(let r=0,o=s.length;r<o;r++)Bl(s[r],e,t,!0)}}var gf=new k,$r=new k,_i=new k,$i=new k,wl=new k,Nd=new k,Xd=new k,cr=class{constructor(e=new k,t=new k){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){gf.subVectors(e,this.start),$r.subVectors(this.end,this.start);let A=$r.dot($r),s=$r.dot(gf)/A;return t&&(s=bt(s,0,1)),s}closestPointToPoint(e,t,A){let i=this.closestPointToPointParameter(e,t);return this.delta(A).multiplyScalar(i).add(this.start)}distanceSqToLine3(e,t=Nd,A=Xd){let i=10000000000000001e-32,s,r,o=this.start,a=e.start,l=this.end,c=e.end;_i.subVectors(l,o),$i.subVectors(c,a),wl.subVectors(o,a);let f=_i.dot(_i),u=$i.dot($i),h=$i.dot(wl);if(f<=i&&u<=i)return t.copy(o),A.copy(a),t.sub(A),t.dot(t);if(f<=i)s=0,r=h/u,r=bt(r,0,1);else{let p=_i.dot(wl);if(u<=i)r=0,s=bt(-p/f,0,1);else{let m=_i.dot($i),g=f*u-m*m;g!==0?s=bt((m*h-p*u)/g,0,1):s=0,r=(m*s+h)/u,r<0?(r=0,s=bt(-p/f,0,1)):r>1&&(r=1,s=bt((m-p)/f,0,1))}}return t.copy(o).add(_i.multiplyScalar(s)),A.copy(a).add($i.multiplyScalar(r)),t.sub(A),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function _l(n,e,t,A){let i=Vd(A);switch(t){case Vl:return n*e;case dr:return n*e/i.components*i.byteLength;case ko:return n*e/i.components*i.byteLength;case Wl:return n*e*2/i.components*i.byteLength;case Ho:return n*e*2/i.components*i.byteLength;case Ol:return n*e*3/i.components*i.byteLength;case ZA:return n*e*4/i.components*i.byteLength;case qo:return n*e*4/i.components*i.byteLength;case gr:case pr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case mr:case Mr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Zo:case jo:return Math.max(n,16)*Math.max(e,8)/4;case Go:case Ko:return Math.max(n,8)*Math.max(e,8)/2;case _o:case $o:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ea:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ta:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Aa:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case na:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ia:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case sa:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ra:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case oa:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case aa:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case la:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ca:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case fa:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ua:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ha:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case da:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ga:case pa:case ma:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ma:case wa:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ea:case Qa:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Vd(n){switch(n){case on:case Ll:return{byteLength:1,components:1};case hs:case Ul:case _n:return{byteLength:2,components:1};case Yo:case Jo:return{byteLength:2,components:4};case jn:case Wo:case dn:return{byteLength:4,components:1};case Nl:case Xl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ru(){let n=null,e=!1,t=null,A=null;function i(s,r){t(s,r),A=n.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(A=n.requestAnimationFrame(i),e=!0)},stop:function(){n.cancelAnimationFrame(A),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Hd(n){let e=new WeakMap;function t(o,a){let l=o.array,c=o.usage,f=l.byteLength,u=n.createBuffer();n.bindBuffer(a,u),n.bufferData(a,l,c),o.onUploadCallback();let h;if(l instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)h=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=n.SHORT;else if(l instanceof Uint32Array)h=n.UNSIGNED_INT;else if(l instanceof Int32Array)h=n.INT;else if(l instanceof Int8Array)h=n.BYTE;else if(l instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function A(o,a,l){let c=a.array,f=a.updateRanges;if(n.bindBuffer(l,o),f.length===0)n.bufferSubData(l,0,c);else{f.sort((h,p)=>h.start-p.start);let u=0;for(let h=1;h<f.length;h++){let p=f[u],m=f[h];m.start<=p.start+p.count+1?p.count=Math.max(p.count,m.start+m.count-p.start):(++u,f[u]=m)}f.length=u+1;for(let h=0,p=f.length;h<p;h++){let m=f[h];n.bufferSubData(l,m.start*c.BYTES_PER_ELEMENT,c,m.start,m.count)}a.clearUpdateRanges()}a.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let a=e.get(o);a&&(n.deleteBuffer(a.buffer),e.delete(o))}function r(o,a){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,a));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");A(l.buffer,o,a),l.version=o.version}}return{get:i,remove:s,update:r}}var qd=`#ifdef USE_ALPHAHASH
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
#endif`,Kd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jd=`#ifdef USE_ALPHATEST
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
#endif`,eg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tg=`#ifdef USE_BATCHING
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
#endif`,Ag=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ng=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ig=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rg=`#ifdef USE_IRIDESCENCE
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
#endif`,og=`#ifdef USE_BUMPMAP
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
#endif`,lg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ug=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,dg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,gg=`#if defined( USE_COLOR_ALPHA )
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
} // validated`,mg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Mg=`vec3 transformedNormal = objectNormal;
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
#endif`,wg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Eg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yg="gl_FragColor = linearToOutputTexel( gl_FragColor );",xg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ig=`#ifdef USE_ENVMAP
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
#endif`,bg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Sg=`#ifdef USE_ENVMAP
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
#endif`,Pg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cg=`#ifdef USE_ENVMAP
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
#endif`,Bg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rg=`#ifdef USE_GRADIENTMAP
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
}`,zg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ng=`uniform bool receiveShadow;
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
#endif`,Xg=`#ifdef USE_ENVMAP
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
#endif`,Vg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jg=`PhysicalMaterial material;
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
#endif`,kg=`struct PhysicalMaterial {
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
#endif`,qg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_g=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$g=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ep=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ap=`#if defined( USE_POINTS_UV )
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
#endif`,np=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ip=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,op=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ap=`#ifdef USE_MORPHTARGETS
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
#endif`,lp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,up=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,gp=`#ifdef USE_NORMALMAP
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
#endif`,pp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ep=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ip=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tp=`float getShadowMask() {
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
}`,Fp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dp=`#ifdef USE_SKINNING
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
#endif`,Rp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zp=`#ifdef USE_SKINNING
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
#endif`,Lp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Up=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Np=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vp=`#ifdef USE_TRANSMISSION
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
#endif`,Op=`#ifdef USE_TRANSMISSION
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
#endif`,Wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qp=`uniform sampler2D t2D;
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
}`,Gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_p=`#include <common>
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
}`,$p=`#if DEPTH_PACKING == 3200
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
}`,u0=`#define NORMAL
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
}`,h0=`#define NORMAL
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
}`,p0=`#define STANDARD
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
}`,M0=`#define TOON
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
}`,w0=`#define TOON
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
}`,E0=`uniform float size;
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
}`,Q0=`uniform vec3 diffuse;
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
}`,v0=`#include <common>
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
}`,x0=`uniform float rotation;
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
}`,I0=`uniform vec3 diffuse;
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
}`,Tt={alphahash_fragment:qd,alphahash_pars_fragment:Gd,alphamap_fragment:Zd,alphamap_pars_fragment:Kd,alphatest_fragment:jd,alphatest_pars_fragment:_d,aomap_fragment:$d,aomap_pars_fragment:eg,batching_pars_vertex:tg,batching_vertex:Ag,begin_vertex:ng,beginnormal_vertex:ig,bsdfs:sg,iridescence_fragment:rg,bumpmap_pars_fragment:og,clipping_planes_fragment:ag,clipping_planes_pars_fragment:lg,clipping_planes_pars_vertex:cg,clipping_planes_vertex:fg,color_fragment:ug,color_pars_fragment:hg,color_pars_vertex:dg,color_vertex:gg,common:pg,cube_uv_reflection_fragment:mg,defaultnormal_vertex:Mg,displacementmap_pars_vertex:wg,displacementmap_vertex:Eg,emissivemap_fragment:Qg,emissivemap_pars_fragment:vg,colorspace_fragment:yg,colorspace_pars_fragment:xg,envmap_fragment:Ig,envmap_common_pars_fragment:bg,envmap_pars_fragment:Sg,envmap_pars_vertex:Pg,envmap_physical_pars_fragment:Xg,envmap_vertex:Cg,fog_vertex:Bg,fog_pars_vertex:Tg,fog_fragment:Fg,fog_pars_fragment:Dg,gradientmap_pars_fragment:Rg,lightmap_pars_fragment:zg,lights_lambert_fragment:Lg,lights_lambert_pars_fragment:Ug,lights_pars_begin:Ng,lights_toon_fragment:Vg,lights_toon_pars_fragment:Og,lights_phong_fragment:Wg,lights_phong_pars_fragment:Yg,lights_physical_fragment:Jg,lights_physical_pars_fragment:kg,lights_fragment_begin:Hg,lights_fragment_maps:qg,lights_fragment_end:Gg,logdepthbuf_fragment:Zg,logdepthbuf_pars_fragment:Kg,logdepthbuf_pars_vertex:jg,logdepthbuf_vertex:_g,map_fragment:$g,map_pars_fragment:ep,map_particle_fragment:tp,map_particle_pars_fragment:Ap,metalnessmap_fragment:np,metalnessmap_pars_fragment:ip,morphinstance_vertex:sp,morphcolor_vertex:rp,morphnormal_vertex:op,morphtarget_pars_vertex:ap,morphtarget_vertex:lp,normal_fragment_begin:cp,normal_fragment_maps:fp,normal_pars_fragment:up,normal_pars_vertex:hp,normal_vertex:dp,normalmap_pars_fragment:gp,clearcoat_normal_fragment_begin:pp,clearcoat_normal_fragment_maps:mp,clearcoat_pars_fragment:Mp,iridescence_pars_fragment:wp,opaque_fragment:Ep,packing:Qp,premultiplied_alpha_fragment:vp,project_vertex:yp,dithering_fragment:xp,dithering_pars_fragment:Ip,roughnessmap_fragment:bp,roughnessmap_pars_fragment:Sp,shadowmap_pars_fragment:Pp,shadowmap_pars_vertex:Cp,shadowmap_vertex:Bp,shadowmask_pars_fragment:Tp,skinbase_vertex:Fp,skinning_pars_vertex:Dp,skinning_vertex:Rp,skinnormal_vertex:zp,specularmap_fragment:Lp,specularmap_pars_fragment:Up,tonemapping_fragment:Np,tonemapping_pars_fragment:Xp,transmission_fragment:Vp,transmission_pars_fragment:Op,uv_pars_fragment:Wp,uv_pars_vertex:Yp,uv_vertex:Jp,worldpos_vertex:kp,background_vert:Hp,background_frag:qp,backgroundCube_vert:Gp,backgroundCube_frag:Zp,cube_vert:Kp,cube_frag:jp,depth_vert:_p,depth_frag:$p,distanceRGBA_vert:e0,distanceRGBA_frag:t0,equirect_vert:A0,equirect_frag:n0,linedashed_vert:i0,linedashed_frag:s0,meshbasic_vert:r0,meshbasic_frag:o0,meshlambert_vert:a0,meshlambert_frag:l0,meshmatcap_vert:c0,meshmatcap_frag:f0,meshnormal_vert:u0,meshnormal_frag:h0,meshphong_vert:d0,meshphong_frag:g0,meshphysical_vert:p0,meshphysical_frag:m0,meshtoon_vert:M0,meshtoon_frag:w0,points_vert:E0,points_frag:Q0,shadow_vert:v0,shadow_frag:y0,sprite_vert:x0,sprite_frag:I0},Ze={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ct},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ct}},envmap:{envMap:{value:null},envMapRotation:{value:new Ct},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ct},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0},uvTransform:{value:new Ct}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ct},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0}}},xA={basic:{uniforms:pA([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.fog]),vertexShader:Tt.meshbasic_vert,fragmentShader:Tt.meshbasic_frag},lambert:{uniforms:pA([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Tt.meshlambert_vert,fragmentShader:Tt.meshlambert_frag},phong:{uniforms:pA([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:Tt.meshphong_vert,fragmentShader:Tt.meshphong_frag},standard:{uniforms:pA([Ze.common,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.roughnessmap,Ze.metalnessmap,Ze.fog,Ze.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag},toon:{uniforms:pA([Ze.common,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.gradientmap,Ze.fog,Ze.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Tt.meshtoon_vert,fragmentShader:Tt.meshtoon_frag},matcap:{uniforms:pA([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,{matcap:{value:null}}]),vertexShader:Tt.meshmatcap_vert,fragmentShader:Tt.meshmatcap_frag},points:{uniforms:pA([Ze.points,Ze.fog]),vertexShader:Tt.points_vert,fragmentShader:Tt.points_frag},dashed:{uniforms:pA([Ze.common,Ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tt.linedashed_vert,fragmentShader:Tt.linedashed_frag},depth:{uniforms:pA([Ze.common,Ze.displacementmap]),vertexShader:Tt.depth_vert,fragmentShader:Tt.depth_frag},normal:{uniforms:pA([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,{opacity:{value:1}}]),vertexShader:Tt.meshnormal_vert,fragmentShader:Tt.meshnormal_frag},sprite:{uniforms:pA([Ze.sprite,Ze.fog]),vertexShader:Tt.sprite_vert,fragmentShader:Tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tt.background_vert,fragmentShader:Tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ct}},vertexShader:Tt.backgroundCube_vert,fragmentShader:Tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tt.cube_vert,fragmentShader:Tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tt.equirect_vert,fragmentShader:Tt.equirect_frag},distanceRGBA:{uniforms:pA([Ze.common,Ze.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tt.distanceRGBA_vert,fragmentShader:Tt.distanceRGBA_frag},shadow:{uniforms:pA([Ze.lights,Ze.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:Tt.shadow_vert,fragmentShader:Tt.shadow_frag}};xA.physical={uniforms:pA([xA.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ct},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ct},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ct},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ct},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ct},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ct},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ct}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag};var va={r:0,b:0,g:0},Si=new sn,b0=new Wt;function S0(n,e,t,A,i,s,r){let o=new Bt(0),a=s===!0?0:1,l,c,f=null,u=0,h=null;function p(x){let w=x.isScene===!0?x.background:null;return w&&w.isTexture&&(w=(x.backgroundBlurriness>0?t:e).get(w)),w}function m(x){let w=!1,L=p(x);L===null?d(o,a):L&&L.isColor&&(d(L,1),w=!0);let D=n.xr.getEnvironmentBlendMode();D==="additive"?A.buffers.color.setClear(0,0,0,1,r):D==="alpha-blend"&&A.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(A.buffers.depth.setTest(!0),A.buffers.depth.setMask(!0),A.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(x,w){let L=p(w);L&&(L.isCubeTexture||L.mapping===ur)?(c===void 0&&(c=new kt(new un(1,1,1),new $t({name:"BackgroundCubeMaterial",uniforms:bi(xA.backgroundCube.uniforms),vertexShader:xA.backgroundCube.vertexShader,fragmentShader:xA.backgroundCube.fragmentShader,side:yA,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(D,W,q){this.matrixWorld.copyPosition(q.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),Si.copy(w.backgroundRotation),Si.x*=-1,Si.y*=-1,Si.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),c.material.uniforms.envMap.value=L,c.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(b0.makeRotationFromEuler(Si)),c.material.toneMapped=zt.getTransfer(L.colorSpace)!==Nt,(f!==L||u!==L.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,f=L,u=L.version,h=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):L&&L.isTexture&&(l===void 0&&(l=new kt(new NA(2,2),new $t({name:"BackgroundMaterial",uniforms:bi(xA.background.uniforms),vertexShader:xA.background.vertexShader,fragmentShader:xA.background.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=L,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=zt.getTransfer(L.colorSpace)!==Nt,L.matrixAutoUpdate===!0&&L.updateMatrix(),l.material.uniforms.uvTransform.value.copy(L.matrix),(f!==L||u!==L.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,f=L,u=L.version,h=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function d(x,w){x.getRGB(va,Gl(n)),A.buffers.color.setClear(va.r,va.g,va.b,w,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,w=1){o.set(x),a=w,d(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,d(o,a)},render:m,addToRenderList:g,dispose:b}}function P0(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),A={},i=u(null),s=i,r=!1;function o(I,Y,te,re,le){let he=!1,ge=f(re,te,Y);s!==ge&&(s=ge,l(s.object)),he=h(I,re,te,le),he&&p(I,re,te,le),le!==null&&e.update(le,n.ELEMENT_ARRAY_BUFFER),(he||r)&&(r=!1,w(I,Y,te,re),le!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(le).buffer))}function a(){return n.createVertexArray()}function l(I){return n.bindVertexArray(I)}function c(I){return n.deleteVertexArray(I)}function f(I,Y,te){let re=te.wireframe===!0,le=A[I.id];le===void 0&&(le={},A[I.id]=le);let he=le[Y.id];he===void 0&&(he={},le[Y.id]=he);let ge=he[re];return ge===void 0&&(ge=u(a()),he[re]=ge),ge}function u(I){let Y=[],te=[],re=[];for(let le=0;le<t;le++)Y[le]=0,te[le]=0,re[le]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:te,attributeDivisors:re,object:I,attributes:{},index:null}}function h(I,Y,te,re){let le=s.attributes,he=Y.attributes,ge=0,Fe=te.getAttributes();for(let fe in Fe)if(Fe[fe].location>=0){let $e=le[fe],Ke=he[fe];if(Ke===void 0&&(fe==="instanceMatrix"&&I.instanceMatrix&&(Ke=I.instanceMatrix),fe==="instanceColor"&&I.instanceColor&&(Ke=I.instanceColor)),$e===void 0||$e.attribute!==Ke||Ke&&$e.data!==Ke.data)return!0;ge++}return s.attributesNum!==ge||s.index!==re}function p(I,Y,te,re){let le={},he=Y.attributes,ge=0,Fe=te.getAttributes();for(let fe in Fe)if(Fe[fe].location>=0){let $e=he[fe];$e===void 0&&(fe==="instanceMatrix"&&I.instanceMatrix&&($e=I.instanceMatrix),fe==="instanceColor"&&I.instanceColor&&($e=I.instanceColor));let Ke={};Ke.attribute=$e,$e&&$e.data&&(Ke.data=$e.data),le[fe]=Ke,ge++}s.attributes=le,s.attributesNum=ge,s.index=re}function m(){let I=s.newAttributes;for(let Y=0,te=I.length;Y<te;Y++)I[Y]=0}function g(I){d(I,0)}function d(I,Y){let te=s.newAttributes,re=s.enabledAttributes,le=s.attributeDivisors;te[I]=1,re[I]===0&&(n.enableVertexAttribArray(I),re[I]=1),le[I]!==Y&&(n.vertexAttribDivisor(I,Y),le[I]=Y)}function b(){let I=s.newAttributes,Y=s.enabledAttributes;for(let te=0,re=Y.length;te<re;te++)Y[te]!==I[te]&&(n.disableVertexAttribArray(te),Y[te]=0)}function x(I,Y,te,re,le,he,ge){ge===!0?n.vertexAttribIPointer(I,Y,te,le,he):n.vertexAttribPointer(I,Y,te,re,le,he)}function w(I,Y,te,re){m();let le=re.attributes,he=te.getAttributes(),ge=Y.defaultAttributeValues;for(let Fe in he){let fe=he[Fe];if(fe.location>=0){let Je=le[Fe];if(Je===void 0&&(Fe==="instanceMatrix"&&I.instanceMatrix&&(Je=I.instanceMatrix),Fe==="instanceColor"&&I.instanceColor&&(Je=I.instanceColor)),Je!==void 0){let $e=Je.normalized,Ke=Je.itemSize,wt=e.get(Je);if(wt===void 0)continue;let yt=wt.buffer,mt=wt.type,Qt=wt.bytesPerElement,Ee=mt===n.INT||mt===n.UNSIGNED_INT||Je.gpuType===Wo;if(Je.isInterleavedBufferAttribute){let Pe=Je.data,je=Pe.stride,se=Je.offset;if(Pe.isInstancedInterleavedBuffer){for(let Me=0;Me<fe.locationSize;Me++)d(fe.location+Me,Pe.meshPerAttribute);I.isInstancedMesh!==!0&&re._maxInstanceCount===void 0&&(re._maxInstanceCount=Pe.meshPerAttribute*Pe.count)}else for(let Me=0;Me<fe.locationSize;Me++)g(fe.location+Me);n.bindBuffer(n.ARRAY_BUFFER,yt);for(let Me=0;Me<fe.locationSize;Me++)x(fe.location+Me,Ke/fe.locationSize,mt,$e,je*Qt,(se+Ke/fe.locationSize*Me)*Qt,Ee)}else{if(Je.isInstancedBufferAttribute){for(let Pe=0;Pe<fe.locationSize;Pe++)d(fe.location+Pe,Je.meshPerAttribute);I.isInstancedMesh!==!0&&re._maxInstanceCount===void 0&&(re._maxInstanceCount=Je.meshPerAttribute*Je.count)}else for(let Pe=0;Pe<fe.locationSize;Pe++)g(fe.location+Pe);n.bindBuffer(n.ARRAY_BUFFER,yt);for(let Pe=0;Pe<fe.locationSize;Pe++)x(fe.location+Pe,Ke/fe.locationSize,mt,$e,Ke*Qt,Ke/fe.locationSize*Pe*Qt,Ee)}}else if(ge!==void 0){let $e=ge[Fe];if($e!==void 0)switch($e.length){case 2:n.vertexAttrib2fv(fe.location,$e);break;case 3:n.vertexAttrib3fv(fe.location,$e);break;case 4:n.vertexAttrib4fv(fe.location,$e);break;default:n.vertexAttrib1fv(fe.location,$e)}}}}b()}function L(){q();for(let I in A){let Y=A[I];for(let te in Y){let re=Y[te];for(let le in re)c(re[le].object),delete re[le];delete Y[te]}delete A[I]}}function D(I){if(A[I.id]===void 0)return;let Y=A[I.id];for(let te in Y){let re=Y[te];for(let le in re)c(re[le].object),delete re[le];delete Y[te]}delete A[I.id]}function W(I){for(let Y in A){let te=A[Y];if(te[I.id]===void 0)continue;let re=te[I.id];for(let le in re)c(re[le].object),delete re[le];delete te[I.id]}}function q(){S(),r=!0,s!==i&&(s=i,l(s.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:q,resetDefaultState:S,dispose:L,releaseStatesOfGeometry:D,releaseStatesOfProgram:W,initAttributes:m,enableAttribute:g,disableUnusedAttributes:b}}function C0(n,e,t){let A;function i(l){A=l}function s(l,c){n.drawArrays(A,l,c),t.update(c,A,1)}function r(l,c,f){f!==0&&(n.drawArraysInstanced(A,l,c,f),t.update(c,A,f))}function o(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(A,l,0,c,0,f);let h=0;for(let p=0;p<f;p++)h+=c[p];t.update(h,A,1)}function a(l,c,f,u){if(f===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let p=0;p<l.length;p++)r(l[p],c[p],u[p]);else{h.multiDrawArraysInstancedWEBGL(A,l,0,c,0,u,0,f);let p=0;for(let m=0;m<f;m++)p+=c[m]*u[m];t.update(p,A,1)}}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=a}function B0(n,e,t,A){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let W=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(W.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(W){return!(W!==ZA&&A.convert(W)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(W){let q=W===_n&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(W!==on&&A.convert(W)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&W!==dn&&!q)}function a(W){if(W==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";W="mediump"}return W==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",c=a(l);c!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);let f=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=p>0,D=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:a,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:h,maxVertexTextures:p,maxTextureSize:m,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:b,maxVaryings:x,maxFragmentUniforms:w,vertexTextures:L,maxSamples:D}}function T0(n){let e=this,t=null,A=0,i=!1,s=!1,r=new ln,o=new Ct,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let h=f.length!==0||u||A!==0||i;return i=u,A=f.length,h},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,u){t=c(f,u,0)},this.setState=function(f,u,h){let p=f.clippingPlanes,m=f.clipIntersection,g=f.clipShadows,d=n.get(f);if(!i||p===null||p.length===0||s&&!g)s?c(null):l();else{let b=s?0:A,x=b*4,w=d.clippingState||null;a.value=w,w=c(p,u,x,h);for(let L=0;L!==x;++L)w[L]=t[L];d.clippingState=w,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=b}};function l(){a.value!==t&&(a.value=t,a.needsUpdate=A>0),e.numPlanes=A,e.numIntersection=0}function c(f,u,h,p){let m=f!==null?f.length:0,g=null;if(m!==0){if(g=a.value,p!==!0||g===null){let d=h+m*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(g===null||g.length<d)&&(g=new Float32Array(d));for(let x=0,w=h;x!==m;++x,w+=4)r.copy(f[x]).applyMatrix4(b,o),r.normal.toArray(g,w),g[w+3]=r.constant}a.value=g,a.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,g}}function F0(n){let e=new WeakMap;function t(r,o){return o===Xo?r.mapping=xi:o===Vo&&(r.mapping=Ii),r}function A(r){if(r&&r.isTexture){let o=r.mapping;if(o===Xo||o===Vo)if(e.has(r)){let a=e.get(r).texture;return t(a,r.mapping)}else{let a=r.image;if(a&&a.height>0){let l=new fo(a.height);return l.fromEquirectangularTexture(n,r),e.set(r,l),r.addEventListener("dispose",i),t(l.texture,r.mapping)}else return null}}return r}function i(r){let o=r.target;o.removeEventListener("dispose",i);let a=e.get(o);a!==void 0&&(e.delete(o),a.dispose())}function s(){e=new WeakMap}return{get:A,dispose:s}}var ms=4,fu=[.125,.215,.35,.446,.526,.582],Bi=20,$l=new Bn,uu=new Bt,ec=null,tc=0,Ac=0,nc=!1,Ci=(1+Math.sqrt(5))/2,ps=1/Ci,hu=[new k(-Ci,ps,0),new k(Ci,ps,0),new k(-ps,0,Ci),new k(ps,0,Ci),new k(0,Ci,-ps),new k(0,Ci,ps),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],D0=new k,Ia=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,A=.1,i=100,s={}){let{size:r=256,position:o=D0}=s;ec=this._renderer.getRenderTarget(),tc=this._renderer.getActiveCubeFace(),Ac=this._renderer.getActiveMipmapLevel(),nc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,A,i,a,o),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ec,tc,Ac),this._renderer.xr.enabled=nc,e.scissorTest=!1,ya(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===xi||e.mapping===Ii?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ec=this._renderer.getRenderTarget(),tc=this._renderer.getActiveCubeFace(),Ac=this._renderer.getActiveMipmapLevel(),nc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let A=t||this._allocateTargets();return this._textureToCubeUV(e,A),this._applyPMREM(A),this._cleanup(A),A}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,A={magFilter:PA,minFilter:PA,generateMipmaps:!1,type:_n,format:ZA,colorSpace:gi,depthBuffer:!1},i=du(e,t,A);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=du(e,t,A);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=R0(s)),this._blurMaterial=z0(s,e,t)}return i}_compileMaterial(e){let t=new kt(this._lodPlanes[0],e);this._renderer.compile(t,$l)}_sceneToCubeUV(e,t,A,i,s){let a=new hA(90,1,t,A),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,h=f.toneMapping;f.getClearColor(uu),f.toneMapping=Tn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(i),f.clearDepth(),f.setRenderTarget(null));let m=new LA({name:"PMREM.Background",side:yA,depthWrite:!1,depthTest:!1}),g=new kt(new un,m),d=!1,b=e.background;b?b.isColor&&(m.color.copy(b),e.background=null,d=!0):(m.color.copy(uu),d=!0);for(let x=0;x<6;x++){let w=x%3;w===0?(a.up.set(0,l[x],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+c[x],s.y,s.z)):w===1?(a.up.set(0,0,l[x]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+c[x],s.z)):(a.up.set(0,l[x],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+c[x]));let L=this._cubeSize;ya(i,w*L,x>2?L:0,L,L),f.setRenderTarget(i),d&&f.render(g,a),f.render(e,a)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=h,f.autoClear=u,e.background=b}_textureToCubeUV(e,t){let A=this._renderer,i=e.mapping===xi||e.mapping===Ii;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=pu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gu());let s=i?this._cubemapMaterial:this._equirectMaterial,r=new kt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let a=this._cubeSize;ya(t,0,0,3*a,2*a),A.setRenderTarget(t),A.render(r,$l)}_applyPMREM(e){let t=this._renderer,A=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=hu[(i-s-1)%hu.length];this._blur(e,s-1,s,r,o)}t.autoClear=A}_blur(e,t,A,i,s){let r=this._pingPongRenderTarget;this._halfBlur(e,r,t,A,i,"latitudinal",s),this._halfBlur(r,e,A,A,i,"longitudinal",s)}_halfBlur(e,t,A,i,s,r,o){let a=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,f=new kt(this._lodPlanes[i],l),u=l.uniforms,h=this._sizeLods[A]-1,p=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*Bi-1),m=s/p,g=isFinite(s)?1+Math.floor(c*m):Bi;g>Bi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Bi}`);let d=[],b=0;for(let W=0;W<Bi;++W){let q=W/m,S=Math.exp(-q*q/2);d.push(S),W===0?b+=S:W<g&&(b+=2*S)}for(let W=0;W<d.length;W++)d[W]=d[W]/b;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=d,u.latitudinal.value=r==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:x}=this;u.dTheta.value=p,u.mipInt.value=x-A;let w=this._sizeLods[i],L=3*w*(i>x-ms?i-x+ms:0),D=4*(this._cubeSize-w);ya(t,L,D,3*w,2*w),a.setRenderTarget(t),a.render(f,$l)}};function R0(n){let e=[],t=[],A=[],i=n,s=n-ms+1+fu.length;for(let r=0;r<s;r++){let o=Math.pow(2,i);t.push(o);let a=1/o;r>n-ms?a=fu[r-n+ms-1]:r===0&&(a=0),A.push(a);let l=1/(o-2),c=-l,f=1+l,u=[c,c,f,c,f,f,c,c,f,f,c,f],h=6,p=6,m=3,g=2,d=1,b=new Float32Array(m*p*h),x=new Float32Array(g*p*h),w=new Float32Array(d*p*h);for(let D=0;D<h;D++){let W=D%3*2/3-1,q=D>2?0:-1,S=[W,q,0,W+2/3,q,0,W+2/3,q+1,0,W,q,0,W+2/3,q+1,0,W,q+1,0];b.set(S,m*p*D),x.set(u,g*p*D);let I=[D,D,D,D,D,D];w.set(I,d*p*D)}let L=new Jt;L.setAttribute("position",new Gt(b,m)),L.setAttribute("uv",new Gt(x,g)),L.setAttribute("faceIndex",new Gt(w,d)),e.push(L),i>ms&&i--}return{lodPlanes:e,sizeLods:t,sigmas:A}}function du(n,e,t){let A=new BA(n,e,t);return A.texture.mapping=ur,A.texture.name="PMREM.cubeUv",A.scissorTest=!0,A}function ya(n,e,t,A,i){n.viewport.set(e,t,A,i),n.scissor.set(e,t,A,i)}function z0(n,e,t){let A=new Float32Array(Bi),i=new k(0,1,0);return new $t({name:"SphericalGaussianBlur",defines:{n:Bi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:A},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:hc(),fragmentShader:`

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
		`,blending:rn,depthTest:!1,depthWrite:!1})}function gu(){return new $t({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hc(),fragmentShader:`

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
		`,blending:rn,depthTest:!1,depthWrite:!1})}function pu(){return new $t({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:rn,depthTest:!1,depthWrite:!1})}function hc(){return`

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
	`}function L0(n){let e=new WeakMap,t=null;function A(o){if(o&&o.isTexture){let a=o.mapping,l=a===Xo||a===Vo,c=a===xi||a===Ii;if(l||c){let f=e.get(o),u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new Ia(n)),f=l?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{let h=o.image;return l&&h&&h.height>0||c&&h&&i(h)?(t===null&&(t=new Ia(n)),f=l?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",s),f.texture):null}}}return o}function i(o){let a=0,l=6;for(let c=0;c<l;c++)o[c]!==void 0&&a++;return a===l}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:A,dispose:r}}function U0(n){let e={};function t(A){if(e[A]!==void 0)return e[A];let i;switch(A){case"WEBGL_depth_texture":i=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=n.getExtension(A)}return e[A]=i,i}return{has:function(A){return t(A)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(A){let i=t(A);return i===null&&ns("THREE.WebGLRenderer: "+A+" extension not supported."),i}}}function N0(n,e,t,A){let i={},s=new WeakMap;function r(f){let u=f.target;u.index!==null&&e.remove(u.index);for(let p in u.attributes)e.remove(u.attributes[p]);u.removeEventListener("dispose",r),delete i[u.id];let h=s.get(u);h&&(e.remove(h),s.delete(u)),A.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(f,u){return i[u.id]===!0||(u.addEventListener("dispose",r),i[u.id]=!0,t.memory.geometries++),u}function a(f){let u=f.attributes;for(let h in u)e.update(u[h],n.ARRAY_BUFFER)}function l(f){let u=[],h=f.index,p=f.attributes.position,m=0;if(h!==null){let b=h.array;m=h.version;for(let x=0,w=b.length;x<w;x+=3){let L=b[x+0],D=b[x+1],W=b[x+2];u.push(L,D,D,W,W,L)}}else if(p!==void 0){let b=p.array;m=p.version;for(let x=0,w=b.length/3-1;x<w;x+=3){let L=x+0,D=x+1,W=x+2;u.push(L,D,D,W,W,L)}}else return;let g=new(ql(u)?Js:Ys)(u,1);g.version=m;let d=s.get(f);d&&e.remove(d),s.set(f,g)}function c(f){let u=s.get(f);if(u){let h=f.index;h!==null&&u.version<h.version&&l(f)}else l(f);return s.get(f)}return{get:o,update:a,getWireframeAttribute:c}}function X0(n,e,t){let A;function i(u){A=u}let s,r;function o(u){s=u.type,r=u.bytesPerElement}function a(u,h){n.drawElements(A,h,s,u*r),t.update(h,A,1)}function l(u,h,p){p!==0&&(n.drawElementsInstanced(A,h,s,u*r,p),t.update(h,A,p))}function c(u,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(A,h,0,s,u,0,p);let g=0;for(let d=0;d<p;d++)g+=h[d];t.update(g,A,1)}function f(u,h,p,m){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<u.length;d++)l(u[d]/r,h[d],m[d]);else{g.multiDrawElementsInstancedWEBGL(A,h,0,s,u,0,m,0,p);let d=0;for(let b=0;b<p;b++)d+=h[b]*m[b];t.update(d,A,1)}}this.setMode=i,this.setIndex=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c,this.renderMultiDrawInstances=f}function V0(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function A(s,r,o){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:A}}function O0(n,e,t){let A=new WeakMap,i=new Xt;function s(r,o,a){let l=r.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=c!==void 0?c.length:0,u=A.get(o);if(u===void 0||u.count!==f){let S=function(){W.dispose(),A.delete(o),o.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let h=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],x=0;h===!0&&(x=1),p===!0&&(x=2),m===!0&&(x=3);let w=o.attributes.position.count*x,L=1;w>e.maxTextureSize&&(L=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let D=new Float32Array(w*L*4*f),W=new Os(D,w,L,f);W.type=dn,W.needsUpdate=!0;let q=x*4;for(let I=0;I<f;I++){let Y=g[I],te=d[I],re=b[I],le=w*L*4*I;for(let he=0;he<Y.count;he++){let ge=he*q;h===!0&&(i.fromBufferAttribute(Y,he),D[le+ge+0]=i.x,D[le+ge+1]=i.y,D[le+ge+2]=i.z,D[le+ge+3]=0),p===!0&&(i.fromBufferAttribute(te,he),D[le+ge+4]=i.x,D[le+ge+5]=i.y,D[le+ge+6]=i.z,D[le+ge+7]=0),m===!0&&(i.fromBufferAttribute(re,he),D[le+ge+8]=i.x,D[le+ge+9]=i.y,D[le+ge+10]=i.z,D[le+ge+11]=re.itemSize===4?i.w:1)}}u={count:f,texture:W,size:new Oe(w,L)},A.set(o,u),o.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)a.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let h=0;for(let m=0;m<l.length;m++)h+=l[m];let p=o.morphTargetsRelative?1:1-h;a.getUniforms().setValue(n,"morphTargetBaseInfluence",p),a.getUniforms().setValue(n,"morphTargetInfluences",l)}a.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),a.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:s}}function W0(n,e,t,A){let i=new WeakMap;function s(a){let l=A.render.frame,c=a.geometry,f=e.get(a,c);if(i.get(f)!==l&&(e.update(f),i.set(f,l)),a.isInstancedMesh&&(a.hasEventListener("dispose",o)===!1&&a.addEventListener("dispose",o),i.get(a)!==l&&(t.update(a.instanceMatrix,n.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,n.ARRAY_BUFFER),i.set(a,l))),a.isSkinnedMesh){let u=a.skeleton;i.get(u)!==l&&(u.update(),i.set(u,l))}return f}function r(){i=new WeakMap}function o(a){let l=a.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:r}}var zu=new CA,mu=new pi(1,1),Lu=new Os,Uu=new lo,Nu=new Hs,Mu=[],wu=[],Eu=new Float32Array(16),Qu=new Float32Array(9),vu=new Float32Array(4);function ws(n,e,t){let A=n[0];if(A<=0||A>0)return n;let i=e*t,s=Mu[i];if(s===void 0&&(s=new Float32Array(i),Mu[i]=s),e!==0){A.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=t,n[r].toArray(s,o)}return s}function eA(n,e){if(n.length!==e.length)return!1;for(let t=0,A=n.length;t<A;t++)if(n[t]!==e[t])return!1;return!0}function tA(n,e){for(let t=0,A=e.length;t<A;t++)n[t]=e[t]}function Sa(n,e){let t=wu[e];t===void 0&&(t=new Int32Array(e),wu[e]=t);for(let A=0;A!==e;++A)t[A]=n.allocateTextureUnit();return t}function Y0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function J0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(eA(t,e))return;n.uniform2fv(this.addr,e),tA(t,e)}}function k0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(eA(t,e))return;n.uniform3fv(this.addr,e),tA(t,e)}}function H0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(eA(t,e))return;n.uniform4fv(this.addr,e),tA(t,e)}}function q0(n,e){let t=this.cache,A=e.elements;if(A===void 0){if(eA(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),tA(t,e)}else{if(eA(t,A))return;vu.set(A),n.uniformMatrix2fv(this.addr,!1,vu),tA(t,A)}}function G0(n,e){let t=this.cache,A=e.elements;if(A===void 0){if(eA(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),tA(t,e)}else{if(eA(t,A))return;Qu.set(A),n.uniformMatrix3fv(this.addr,!1,Qu),tA(t,A)}}function Z0(n,e){let t=this.cache,A=e.elements;if(A===void 0){if(eA(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),tA(t,e)}else{if(eA(t,A))return;Eu.set(A),n.uniformMatrix4fv(this.addr,!1,Eu),tA(t,A)}}function K0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function j0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(eA(t,e))return;n.uniform2iv(this.addr,e),tA(t,e)}}function _0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(eA(t,e))return;n.uniform3iv(this.addr,e),tA(t,e)}}function $0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(eA(t,e))return;n.uniform4iv(this.addr,e),tA(t,e)}}function em(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function tm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(eA(t,e))return;n.uniform2uiv(this.addr,e),tA(t,e)}}function Am(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(eA(t,e))return;n.uniform3uiv(this.addr,e),tA(t,e)}}function nm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(eA(t,e))return;n.uniform4uiv(this.addr,e),tA(t,e)}}function im(n,e,t){let A=this.cache,i=t.allocateTextureUnit();A[0]!==i&&(n.uniform1i(this.addr,i),A[0]=i);let s;this.type===n.SAMPLER_2D_SHADOW?(mu.compareFunction=Jl,s=mu):s=zu,t.setTexture2D(e||s,i)}function sm(n,e,t){let A=this.cache,i=t.allocateTextureUnit();A[0]!==i&&(n.uniform1i(this.addr,i),A[0]=i),t.setTexture3D(e||Uu,i)}function rm(n,e,t){let A=this.cache,i=t.allocateTextureUnit();A[0]!==i&&(n.uniform1i(this.addr,i),A[0]=i),t.setTextureCube(e||Nu,i)}function om(n,e,t){let A=this.cache,i=t.allocateTextureUnit();A[0]!==i&&(n.uniform1i(this.addr,i),A[0]=i),t.setTexture2DArray(e||Lu,i)}function am(n){switch(n){case 5126:return Y0;case 35664:return J0;case 35665:return k0;case 35666:return H0;case 35674:return q0;case 35675:return G0;case 35676:return Z0;case 5124:case 35670:return K0;case 35667:case 35671:return j0;case 35668:case 35672:return _0;case 35669:case 35673:return $0;case 5125:return em;case 36294:return tm;case 36295:return Am;case 36296:return nm;case 35678:case 36198:case 36298:case 36306:case 35682:return im;case 35679:case 36299:case 36307:return sm;case 35680:case 36300:case 36308:case 36293:return rm;case 36289:case 36303:case 36311:case 36292:return om}}function lm(n,e){n.uniform1fv(this.addr,e)}function cm(n,e){let t=ws(e,this.size,2);n.uniform2fv(this.addr,t)}function fm(n,e){let t=ws(e,this.size,3);n.uniform3fv(this.addr,t)}function um(n,e){let t=ws(e,this.size,4);n.uniform4fv(this.addr,t)}function hm(n,e){let t=ws(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function dm(n,e){let t=ws(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function gm(n,e){let t=ws(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function pm(n,e){n.uniform1iv(this.addr,e)}function mm(n,e){n.uniform2iv(this.addr,e)}function Mm(n,e){n.uniform3iv(this.addr,e)}function wm(n,e){n.uniform4iv(this.addr,e)}function Em(n,e){n.uniform1uiv(this.addr,e)}function Qm(n,e){n.uniform2uiv(this.addr,e)}function vm(n,e){n.uniform3uiv(this.addr,e)}function ym(n,e){n.uniform4uiv(this.addr,e)}function xm(n,e,t){let A=this.cache,i=e.length,s=Sa(t,i);eA(A,s)||(n.uniform1iv(this.addr,s),tA(A,s));for(let r=0;r!==i;++r)t.setTexture2D(e[r]||zu,s[r])}function Im(n,e,t){let A=this.cache,i=e.length,s=Sa(t,i);eA(A,s)||(n.uniform1iv(this.addr,s),tA(A,s));for(let r=0;r!==i;++r)t.setTexture3D(e[r]||Uu,s[r])}function bm(n,e,t){let A=this.cache,i=e.length,s=Sa(t,i);eA(A,s)||(n.uniform1iv(this.addr,s),tA(A,s));for(let r=0;r!==i;++r)t.setTextureCube(e[r]||Nu,s[r])}function Sm(n,e,t){let A=this.cache,i=e.length,s=Sa(t,i);eA(A,s)||(n.uniform1iv(this.addr,s),tA(A,s));for(let r=0;r!==i;++r)t.setTexture2DArray(e[r]||Lu,s[r])}function Pm(n){switch(n){case 5126:return lm;case 35664:return cm;case 35665:return fm;case 35666:return um;case 35674:return hm;case 35675:return dm;case 35676:return gm;case 5124:case 35670:return pm;case 35667:case 35671:return mm;case 35668:case 35672:return Mm;case 35669:case 35673:return wm;case 5125:return Em;case 36294:return Qm;case 36295:return vm;case 36296:return ym;case 35678:case 36198:case 36298:case 36306:case 35682:return xm;case 35679:case 36299:case 36307:return Im;case 35680:case 36300:case 36308:case 36293:return bm;case 36289:case 36303:case 36311:case 36292:return Sm}}var sc=class{constructor(e,t,A){this.id=e,this.addr=A,this.cache=[],this.type=t.type,this.setValue=am(t.type)}},rc=class{constructor(e,t,A){this.id=e,this.addr=A,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Pm(t.type)}},oc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,A){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(e,t[o.id],A)}}},ic=/(\w+)(\])?(\[|\.)?/g;function yu(n,e){n.seq.push(e),n.map[e.id]=e}function Cm(n,e,t){let A=n.name,i=A.length;for(ic.lastIndex=0;;){let s=ic.exec(A),r=ic.lastIndex,o=s[1],a=s[2]==="]",l=s[3];if(a&&(o=o|0),l===void 0||l==="["&&r+2===i){yu(t,l===void 0?new sc(o,n,e):new rc(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new oc(o),yu(t,f)),t=f}}}var Ms=class{constructor(e,t){this.seq=[],this.map={};let A=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<A;++i){let s=e.getActiveUniform(t,i),r=e.getUniformLocation(t,s.name);Cm(s,r,this)}}setValue(e,t,A,i){let s=this.map[t];s!==void 0&&s.setValue(e,A,i)}setOptional(e,t,A){let i=t[A];i!==void 0&&this.setValue(e,A,i)}static upload(e,t,A,i){for(let s=0,r=t.length;s!==r;++s){let o=t[s],a=A[o.id];a.needsUpdate!==!1&&o.setValue(e,a.value,i)}}static seqWithValue(e,t){let A=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];r.id in t&&A.push(r)}return A}};function xu(n,e,t){let A=n.createShader(e);return n.shaderSource(A,t),n.compileShader(A),A}var Bm=37297,Tm=0;function Fm(n,e){let t=n.split(`
`),A=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let r=i;r<s;r++){let o=r+1;A.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return A.join(`
`)}var Iu=new Ct;function Dm(n){zt._getMatrix(Iu,zt.workingColorSpace,n);let e=`mat3( ${Iu.elements.map(t=>t.toFixed(4))} )`;switch(zt.getTransfer(n)){case Ns:return[e,"LinearTransferOETF"];case Nt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function bu(n,e,t){let A=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(A&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Fm(n.getShaderSource(e),o)}else return s}function Rm(n,e){let t=Dm(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function zm(n,e){let t;switch(e){case Xf:t="Linear";break;case Vf:t="Reinhard";break;case Of:t="Cineon";break;case Wf:t="ACESFilmic";break;case Jf:t="AgX";break;case kf:t="Neutral";break;case Yf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var xa=new k;function Lm(){zt.getLuminanceCoefficients(xa);let n=xa.x.toFixed(4),e=xa.y.toFixed(4),t=xa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Um(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Er).join(`
`)}function Nm(n){let e=[];for(let t in n){let A=n[t];A!==!1&&e.push("#define "+t+" "+A)}return e.join(`
`)}function Xm(n,e){let t={},A=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let i=0;i<A;i++){let s=n.getActiveAttrib(e,i),r=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[r]={type:s.type,location:n.getAttribLocation(e,r),locationSize:o}}return t}function Er(n){return n!==""}function Su(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Pu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Vm=/^[ \t]*#include +<([\w\d./]+)>/gm;function ac(n){return n.replace(Vm,Wm)}var Om=new Map;function Wm(n,e){let t=Tt[e];if(t===void 0){let A=Om.get(e);if(A!==void 0)t=Tt[A],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,A);else throw new Error("Can not resolve #include <"+e+">")}return ac(t)}var Ym=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cu(n){return n.replace(Ym,Jm)}function Jm(n,e,t,A){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=A.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Bu(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function km(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===fr?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Mf?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===hn&&(e="SHADOWMAP_TYPE_VSM"),e}function Hm(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case xi:case Ii:e="ENVMAP_TYPE_CUBE";break;case ur:e="ENVMAP_TYPE_CUBE_UV";break}return e}function qm(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ii:e="ENVMAP_MODE_REFRACTION";break}return e}function Gm(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case No:e="ENVMAP_BLENDING_MULTIPLY";break;case Uf:e="ENVMAP_BLENDING_MIX";break;case Nf:e="ENVMAP_BLENDING_ADD";break}return e}function Zm(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,A=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:A,maxMip:t}}function Km(n,e,t,A){let i=n.getContext(),s=t.defines,r=t.vertexShader,o=t.fragmentShader,a=km(t),l=Hm(t),c=qm(t),f=Gm(t),u=Zm(t),h=Um(t),p=Nm(s),m=i.createProgram(),g,d,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Er).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Er).join(`
`),d.length>0&&(d+=`
`)):(g=[Bu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Er).join(`
`),d=[Bu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Tn?"#define TONE_MAPPING":"",t.toneMapping!==Tn?Tt.tonemapping_pars_fragment:"",t.toneMapping!==Tn?zm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Tt.colorspace_pars_fragment,Rm("linearToOutputTexel",t.outputColorSpace),Lm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Er).join(`
`)),r=ac(r),r=Su(r,t),r=Pu(r,t),o=ac(o),o=Su(o,t),o=Pu(o,t),r=Cu(r),o=Cu(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",t.glslVersion===kl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===kl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let x=b+g+r,w=b+d+o,L=xu(i,i.VERTEX_SHADER,x),D=xu(i,i.FRAGMENT_SHADER,w);i.attachShader(m,L),i.attachShader(m,D),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function W(Y){if(n.debug.checkShaderErrors){let te=i.getProgramInfoLog(m)||"",re=i.getShaderInfoLog(L)||"",le=i.getShaderInfoLog(D)||"",he=te.trim(),ge=re.trim(),Fe=le.trim(),fe=!0,Je=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(fe=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(i,m,L,D);else{let $e=bu(i,L,"vertex"),Ke=bu(i,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+Y.name+`
Material Type: `+Y.type+`

Program Info Log: `+he+`
`+$e+`
`+Ke)}else he!==""?console.warn("THREE.WebGLProgram: Program Info Log:",he):(ge===""||Fe==="")&&(Je=!1);Je&&(Y.diagnostics={runnable:fe,programLog:he,vertexShader:{log:ge,prefix:g},fragmentShader:{log:Fe,prefix:d}})}i.deleteShader(L),i.deleteShader(D),q=new Ms(i,m),S=Xm(i,m)}let q;this.getUniforms=function(){return q===void 0&&W(this),q};let S;this.getAttributes=function(){return S===void 0&&W(this),S};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=i.getProgramParameter(m,Bm)),I},this.destroy=function(){A.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Tm++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=L,this.fragmentShader=D,this}var jm=0,lc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,A=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(A),r=this._getShaderCacheForMaterial(e);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let A of t)A.usedTimes--,A.usedTimes===0&&this.shaderCache.delete(A.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,A=t.get(e);return A===void 0&&(A=new Set,t.set(e,A)),A}_getShaderStage(e){let t=this.shaderCache,A=t.get(e);return A===void 0&&(A=new cc(e),t.set(e,A)),A}},cc=class{constructor(e){this.id=jm++,this.code=e,this.usedTimes=0}};function _m(n,e,t,A,i,s,r){let o=new ss,a=new lc,l=new Set,c=[],f=i.logarithmicDepthBuffer,u=i.vertexTextures,h=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(S){return l.add(S),S===0?"uv":`uv${S}`}function g(S,I,Y,te,re){let le=te.fog,he=re.geometry,ge=S.isMeshStandardMaterial?te.environment:null,Fe=(S.isMeshStandardMaterial?t:e).get(S.envMap||ge),fe=Fe&&Fe.mapping===ur?Fe.image.height:null,Je=p[S.type];S.precision!==null&&(h=i.getMaxPrecision(S.precision),h!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",h,"instead."));let $e=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,Ke=$e!==void 0?$e.length:0,wt=0;he.morphAttributes.position!==void 0&&(wt=1),he.morphAttributes.normal!==void 0&&(wt=2),he.morphAttributes.color!==void 0&&(wt=3);let yt,mt,Qt,Ee;if(Je){let ne=xA[Je];yt=ne.vertexShader,mt=ne.fragmentShader}else yt=S.vertexShader,mt=S.fragmentShader,a.update(S),Qt=a.getVertexShaderID(S),Ee=a.getFragmentShaderID(S);let Pe=n.getRenderTarget(),je=n.state.buffers.depth.getReversed(),se=re.isInstancedMesh===!0,Me=re.isBatchedMesh===!0,Ue=!!S.map,it=!!S.matcap,U=!!Fe,xe=!!S.aoMap,ae=!!S.lightMap,ie=!!S.bumpMap,Qe=!!S.normalMap,Xe=!!S.displacementMap,ze=!!S.emissiveMap,Ne=!!S.metalnessMap,tt=!!S.roughnessMap,gt=S.anisotropy>0,R=S.clearcoat>0,E=S.dispersion>0,ee=S.iridescence>0,pe=S.sheen>0,Be=S.transmission>0,we=gt&&!!S.anisotropyMap,ot=R&&!!S.clearcoatMap,We=R&&!!S.clearcoatNormalMap,_e=R&&!!S.clearcoatRoughnessMap,at=ee&&!!S.iridescenceMap,y=ee&&!!S.iridescenceThicknessMap,O=pe&&!!S.sheenColorMap,V=pe&&!!S.sheenRoughnessMap,T=!!S.specularMap,C=!!S.specularColorMap,J=!!S.specularIntensityMap,M=Be&&!!S.transmissionMap,P=Be&&!!S.thicknessMap,v=!!S.gradientMap,z=!!S.alphaMap,F=S.alphaTest>0,B=!!S.alphaHash,K=!!S.extensions,H=Tn;S.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(H=n.toneMapping);let Ae={shaderID:Je,shaderType:S.type,shaderName:S.name,vertexShader:yt,fragmentShader:mt,defines:S.defines,customVertexShaderID:Qt,customFragmentShaderID:Ee,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:h,batching:Me,batchingColor:Me&&re._colorsTexture!==null,instancing:se,instancingColor:se&&re.instanceColor!==null,instancingMorph:se&&re.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:Pe===null?n.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:gi,alphaToCoverage:!!S.alphaToCoverage,map:Ue,matcap:it,envMap:U,envMapMode:U&&Fe.mapping,envMapCubeUVHeight:fe,aoMap:xe,lightMap:ae,bumpMap:ie,normalMap:Qe,displacementMap:u&&Xe,emissiveMap:ze,normalMapObjectSpace:Qe&&S.normalMapType===Zf,normalMapTangentSpace:Qe&&S.normalMapType===Yl,metalnessMap:Ne,roughnessMap:tt,anisotropy:gt,anisotropyMap:we,clearcoat:R,clearcoatMap:ot,clearcoatNormalMap:We,clearcoatRoughnessMap:_e,dispersion:E,iridescence:ee,iridescenceMap:at,iridescenceThicknessMap:y,sheen:pe,sheenColorMap:O,sheenRoughnessMap:V,specularMap:T,specularColorMap:C,specularIntensityMap:J,transmission:Be,transmissionMap:M,thicknessMap:P,gradientMap:v,opaque:S.transparent===!1&&S.blending===hi&&S.alphaToCoverage===!1,alphaMap:z,alphaTest:F,alphaHash:B,combine:S.combine,mapUv:Ue&&m(S.map.channel),aoMapUv:xe&&m(S.aoMap.channel),lightMapUv:ae&&m(S.lightMap.channel),bumpMapUv:ie&&m(S.bumpMap.channel),normalMapUv:Qe&&m(S.normalMap.channel),displacementMapUv:Xe&&m(S.displacementMap.channel),emissiveMapUv:ze&&m(S.emissiveMap.channel),metalnessMapUv:Ne&&m(S.metalnessMap.channel),roughnessMapUv:tt&&m(S.roughnessMap.channel),anisotropyMapUv:we&&m(S.anisotropyMap.channel),clearcoatMapUv:ot&&m(S.clearcoatMap.channel),clearcoatNormalMapUv:We&&m(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&m(S.clearcoatRoughnessMap.channel),iridescenceMapUv:at&&m(S.iridescenceMap.channel),iridescenceThicknessMapUv:y&&m(S.iridescenceThicknessMap.channel),sheenColorMapUv:O&&m(S.sheenColorMap.channel),sheenRoughnessMapUv:V&&m(S.sheenRoughnessMap.channel),specularMapUv:T&&m(S.specularMap.channel),specularColorMapUv:C&&m(S.specularColorMap.channel),specularIntensityMapUv:J&&m(S.specularIntensityMap.channel),transmissionMapUv:M&&m(S.transmissionMap.channel),thicknessMapUv:P&&m(S.thicknessMap.channel),alphaMapUv:z&&m(S.alphaMap.channel),vertexTangents:!!he.attributes.tangent&&(Qe||gt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,pointsUvs:re.isPoints===!0&&!!he.attributes.uv&&(Ue||z),fog:!!le,useFog:S.fog===!0,fogExp2:!!le&&le.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:je,skinning:re.isSkinnedMesh===!0,morphTargets:he.morphAttributes.position!==void 0,morphNormals:he.morphAttributes.normal!==void 0,morphColors:he.morphAttributes.color!==void 0,morphTargetsCount:Ke,morphTextureStride:wt,numDirLights:I.directional.length,numPointLights:I.point.length,numSpotLights:I.spot.length,numSpotLightMaps:I.spotLightMap.length,numRectAreaLights:I.rectArea.length,numHemiLights:I.hemi.length,numDirLightShadows:I.directionalShadowMap.length,numPointLightShadows:I.pointShadowMap.length,numSpotLightShadows:I.spotShadowMap.length,numSpotLightShadowsWithMaps:I.numSpotLightShadowsWithMaps,numLightProbes:I.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&Y.length>0,shadowMapType:n.shadowMap.type,toneMapping:H,decodeVideoTexture:Ue&&S.map.isVideoTexture===!0&&zt.getTransfer(S.map.colorSpace)===Nt,decodeVideoTextureEmissive:ze&&S.emissiveMap.isVideoTexture===!0&&zt.getTransfer(S.emissiveMap.colorSpace)===Nt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===GA,flipSided:S.side===yA,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:K&&S.extensions.clipCullDistance===!0&&A.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(K&&S.extensions.multiDraw===!0||Me)&&A.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:A.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ae.vertexUv1s=l.has(1),Ae.vertexUv2s=l.has(2),Ae.vertexUv3s=l.has(3),l.clear(),Ae}function d(S){let I=[];if(S.shaderID?I.push(S.shaderID):(I.push(S.customVertexShaderID),I.push(S.customFragmentShaderID)),S.defines!==void 0)for(let Y in S.defines)I.push(Y),I.push(S.defines[Y]);return S.isRawShaderMaterial===!1&&(b(I,S),x(I,S),I.push(n.outputColorSpace)),I.push(S.customProgramCacheKey),I.join()}function b(S,I){S.push(I.precision),S.push(I.outputColorSpace),S.push(I.envMapMode),S.push(I.envMapCubeUVHeight),S.push(I.mapUv),S.push(I.alphaMapUv),S.push(I.lightMapUv),S.push(I.aoMapUv),S.push(I.bumpMapUv),S.push(I.normalMapUv),S.push(I.displacementMapUv),S.push(I.emissiveMapUv),S.push(I.metalnessMapUv),S.push(I.roughnessMapUv),S.push(I.anisotropyMapUv),S.push(I.clearcoatMapUv),S.push(I.clearcoatNormalMapUv),S.push(I.clearcoatRoughnessMapUv),S.push(I.iridescenceMapUv),S.push(I.iridescenceThicknessMapUv),S.push(I.sheenColorMapUv),S.push(I.sheenRoughnessMapUv),S.push(I.specularMapUv),S.push(I.specularColorMapUv),S.push(I.specularIntensityMapUv),S.push(I.transmissionMapUv),S.push(I.thicknessMapUv),S.push(I.combine),S.push(I.fogExp2),S.push(I.sizeAttenuation),S.push(I.morphTargetsCount),S.push(I.morphAttributeCount),S.push(I.numDirLights),S.push(I.numPointLights),S.push(I.numSpotLights),S.push(I.numSpotLightMaps),S.push(I.numHemiLights),S.push(I.numRectAreaLights),S.push(I.numDirLightShadows),S.push(I.numPointLightShadows),S.push(I.numSpotLightShadows),S.push(I.numSpotLightShadowsWithMaps),S.push(I.numLightProbes),S.push(I.shadowMapType),S.push(I.toneMapping),S.push(I.numClippingPlanes),S.push(I.numClipIntersection),S.push(I.depthPacking)}function x(S,I){o.disableAll(),I.supportsVertexTextures&&o.enable(0),I.instancing&&o.enable(1),I.instancingColor&&o.enable(2),I.instancingMorph&&o.enable(3),I.matcap&&o.enable(4),I.envMap&&o.enable(5),I.normalMapObjectSpace&&o.enable(6),I.normalMapTangentSpace&&o.enable(7),I.clearcoat&&o.enable(8),I.iridescence&&o.enable(9),I.alphaTest&&o.enable(10),I.vertexColors&&o.enable(11),I.vertexAlphas&&o.enable(12),I.vertexUv1s&&o.enable(13),I.vertexUv2s&&o.enable(14),I.vertexUv3s&&o.enable(15),I.vertexTangents&&o.enable(16),I.anisotropy&&o.enable(17),I.alphaHash&&o.enable(18),I.batching&&o.enable(19),I.dispersion&&o.enable(20),I.batchingColor&&o.enable(21),I.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),I.fog&&o.enable(0),I.useFog&&o.enable(1),I.flatShading&&o.enable(2),I.logarithmicDepthBuffer&&o.enable(3),I.reversedDepthBuffer&&o.enable(4),I.skinning&&o.enable(5),I.morphTargets&&o.enable(6),I.morphNormals&&o.enable(7),I.morphColors&&o.enable(8),I.premultipliedAlpha&&o.enable(9),I.shadowMapEnabled&&o.enable(10),I.doubleSided&&o.enable(11),I.flipSided&&o.enable(12),I.useDepthPacking&&o.enable(13),I.dithering&&o.enable(14),I.transmission&&o.enable(15),I.sheen&&o.enable(16),I.opaque&&o.enable(17),I.pointsUvs&&o.enable(18),I.decodeVideoTexture&&o.enable(19),I.decodeVideoTextureEmissive&&o.enable(20),I.alphaToCoverage&&o.enable(21),S.push(o.mask)}function w(S){let I=p[S.type],Y;if(I){let te=xA[I];Y=wr.clone(te.uniforms)}else Y=S.uniforms;return Y}function L(S,I){let Y;for(let te=0,re=c.length;te<re;te++){let le=c[te];if(le.cacheKey===I){Y=le,++Y.usedTimes;break}}return Y===void 0&&(Y=new Km(n,I,S,s),c.push(Y)),Y}function D(S){if(--S.usedTimes===0){let I=c.indexOf(S);c[I]=c[c.length-1],c.pop(),S.destroy()}}function W(S){a.remove(S)}function q(){a.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:w,acquireProgram:L,releaseProgram:D,releaseShaderCache:W,programs:c,dispose:q}}function $m(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function A(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{has:e,get:t,remove:A,update:i,dispose:s}}function e1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Tu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Fu(){let n=[],e=0,t=[],A=[],i=[];function s(){e=0,t.length=0,A.length=0,i.length=0}function r(f,u,h,p,m,g){let d=n[e];return d===void 0?(d={id:f.id,object:f,geometry:u,material:h,groupOrder:p,renderOrder:f.renderOrder,z:m,group:g},n[e]=d):(d.id=f.id,d.object=f,d.geometry=u,d.material=h,d.groupOrder=p,d.renderOrder=f.renderOrder,d.z=m,d.group=g),e++,d}function o(f,u,h,p,m,g){let d=r(f,u,h,p,m,g);h.transmission>0?A.push(d):h.transparent===!0?i.push(d):t.push(d)}function a(f,u,h,p,m,g){let d=r(f,u,h,p,m,g);h.transmission>0?A.unshift(d):h.transparent===!0?i.unshift(d):t.unshift(d)}function l(f,u){t.length>1&&t.sort(f||e1),A.length>1&&A.sort(u||Tu),i.length>1&&i.sort(u||Tu)}function c(){for(let f=e,u=n.length;f<u;f++){let h=n[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:A,transparent:i,init:s,push:o,unshift:a,finish:c,sort:l}}function t1(){let n=new WeakMap;function e(A,i){let s=n.get(A),r;return s===void 0?(r=new Fu,n.set(A,[r])):i>=s.length?(r=new Fu,s.push(r)):r=s[i],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function A1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new Bt};break;case"SpotLight":t={position:new k,direction:new k,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":t={color:new Bt,position:new k,halfWidth:new k,halfHeight:new k};break}return n[e.id]=t,t}}}function n1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var i1=0;function s1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function r1(n){let e=new A1,t=n1(),A={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)A.probe.push(new k);let i=new k,s=new Wt,r=new Wt;function o(l){let c=0,f=0,u=0;for(let S=0;S<9;S++)A.probe[S].set(0,0,0);let h=0,p=0,m=0,g=0,d=0,b=0,x=0,w=0,L=0,D=0,W=0;l.sort(s1);for(let S=0,I=l.length;S<I;S++){let Y=l[S],te=Y.color,re=Y.intensity,le=Y.distance,he=Y.shadow&&Y.shadow.map?Y.shadow.map.texture:null;if(Y.isAmbientLight)c+=te.r*re,f+=te.g*re,u+=te.b*re;else if(Y.isLightProbe){for(let ge=0;ge<9;ge++)A.probe[ge].addScaledVector(Y.sh.coefficients[ge],re);W++}else if(Y.isDirectionalLight){let ge=e.get(Y);if(ge.color.copy(Y.color).multiplyScalar(Y.intensity),Y.castShadow){let Fe=Y.shadow,fe=t.get(Y);fe.shadowIntensity=Fe.intensity,fe.shadowBias=Fe.bias,fe.shadowNormalBias=Fe.normalBias,fe.shadowRadius=Fe.radius,fe.shadowMapSize=Fe.mapSize,A.directionalShadow[h]=fe,A.directionalShadowMap[h]=he,A.directionalShadowMatrix[h]=Y.shadow.matrix,b++}A.directional[h]=ge,h++}else if(Y.isSpotLight){let ge=e.get(Y);ge.position.setFromMatrixPosition(Y.matrixWorld),ge.color.copy(te).multiplyScalar(re),ge.distance=le,ge.coneCos=Math.cos(Y.angle),ge.penumbraCos=Math.cos(Y.angle*(1-Y.penumbra)),ge.decay=Y.decay,A.spot[m]=ge;let Fe=Y.shadow;if(Y.map&&(A.spotLightMap[L]=Y.map,L++,Fe.updateMatrices(Y),Y.castShadow&&D++),A.spotLightMatrix[m]=Fe.matrix,Y.castShadow){let fe=t.get(Y);fe.shadowIntensity=Fe.intensity,fe.shadowBias=Fe.bias,fe.shadowNormalBias=Fe.normalBias,fe.shadowRadius=Fe.radius,fe.shadowMapSize=Fe.mapSize,A.spotShadow[m]=fe,A.spotShadowMap[m]=he,w++}m++}else if(Y.isRectAreaLight){let ge=e.get(Y);ge.color.copy(te).multiplyScalar(re),ge.halfWidth.set(Y.width*.5,0,0),ge.halfHeight.set(0,Y.height*.5,0),A.rectArea[g]=ge,g++}else if(Y.isPointLight){let ge=e.get(Y);if(ge.color.copy(Y.color).multiplyScalar(Y.intensity),ge.distance=Y.distance,ge.decay=Y.decay,Y.castShadow){let Fe=Y.shadow,fe=t.get(Y);fe.shadowIntensity=Fe.intensity,fe.shadowBias=Fe.bias,fe.shadowNormalBias=Fe.normalBias,fe.shadowRadius=Fe.radius,fe.shadowMapSize=Fe.mapSize,fe.shadowCameraNear=Fe.camera.near,fe.shadowCameraFar=Fe.camera.far,A.pointShadow[p]=fe,A.pointShadowMap[p]=he,A.pointShadowMatrix[p]=Y.shadow.matrix,x++}A.point[p]=ge,p++}else if(Y.isHemisphereLight){let ge=e.get(Y);ge.skyColor.copy(Y.color).multiplyScalar(re),ge.groundColor.copy(Y.groundColor).multiplyScalar(re),A.hemi[d]=ge,d++}}g>0&&(n.has("OES_texture_float_linear")===!0?(A.rectAreaLTC1=Ze.LTC_FLOAT_1,A.rectAreaLTC2=Ze.LTC_FLOAT_2):(A.rectAreaLTC1=Ze.LTC_HALF_1,A.rectAreaLTC2=Ze.LTC_HALF_2)),A.ambient[0]=c,A.ambient[1]=f,A.ambient[2]=u;let q=A.hash;(q.directionalLength!==h||q.pointLength!==p||q.spotLength!==m||q.rectAreaLength!==g||q.hemiLength!==d||q.numDirectionalShadows!==b||q.numPointShadows!==x||q.numSpotShadows!==w||q.numSpotMaps!==L||q.numLightProbes!==W)&&(A.directional.length=h,A.spot.length=m,A.rectArea.length=g,A.point.length=p,A.hemi.length=d,A.directionalShadow.length=b,A.directionalShadowMap.length=b,A.pointShadow.length=x,A.pointShadowMap.length=x,A.spotShadow.length=w,A.spotShadowMap.length=w,A.directionalShadowMatrix.length=b,A.pointShadowMatrix.length=x,A.spotLightMatrix.length=w+L-D,A.spotLightMap.length=L,A.numSpotLightShadowsWithMaps=D,A.numLightProbes=W,q.directionalLength=h,q.pointLength=p,q.spotLength=m,q.rectAreaLength=g,q.hemiLength=d,q.numDirectionalShadows=b,q.numPointShadows=x,q.numSpotShadows=w,q.numSpotMaps=L,q.numLightProbes=W,A.version=i1++)}function a(l,c){let f=0,u=0,h=0,p=0,m=0,g=c.matrixWorldInverse;for(let d=0,b=l.length;d<b;d++){let x=l[d];if(x.isDirectionalLight){let w=A.directional[f];w.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(g),f++}else if(x.isSpotLight){let w=A.spot[h];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(g),h++}else if(x.isRectAreaLight){let w=A.rectArea[p];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(g),r.identity(),s.copy(x.matrixWorld),s.premultiply(g),r.extractRotation(s),w.halfWidth.set(x.width*.5,0,0),w.halfHeight.set(0,x.height*.5,0),w.halfWidth.applyMatrix4(r),w.halfHeight.applyMatrix4(r),p++}else if(x.isPointLight){let w=A.point[u];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(g),u++}else if(x.isHemisphereLight){let w=A.hemi[m];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:o,setupView:a,state:A}}function Du(n){let e=new r1(n),t=[],A=[];function i(c){l.camera=c,t.length=0,A.length=0}function s(c){t.push(c)}function r(c){A.push(c)}function o(){e.setup(t)}function a(c){e.setupView(t,c)}let l={lightsArray:t,shadowsArray:A,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:a,pushLight:s,pushShadow:r}}function o1(n){let e=new WeakMap;function t(i,s=0){let r=e.get(i),o;return r===void 0?(o=new Du(n),e.set(i,[o])):s>=r.length?(o=new Du(n),r.push(o)):o=r[s],o}function A(){e=new WeakMap}return{get:t,dispose:A}}var a1=`void main() {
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
}`;function c1(n,e,t){let A=new os,i=new Oe,s=new Oe,r=new Xt,o=new wo({depthPacking:Gf}),a=new Eo,l={},c=t.maxTextureSize,f={[bn]:yA,[yA]:bn,[GA]:GA},u=new $t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:a1,fragmentShader:l1}),h=u.clone();h.defines.HORIZONTAL_PASS=1;let p=new Jt;p.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new kt(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fr;let d=this.type;this.render=function(D,W,q){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||D.length===0)return;let S=n.getRenderTarget(),I=n.getActiveCubeFace(),Y=n.getActiveMipmapLevel(),te=n.state;te.setBlending(rn),te.buffers.depth.getReversed()===!0?te.buffers.color.setClear(0,0,0,0):te.buffers.color.setClear(1,1,1,1),te.buffers.depth.setTest(!0),te.setScissorTest(!1);let re=d!==hn&&this.type===hn,le=d===hn&&this.type!==hn;for(let he=0,ge=D.length;he<ge;he++){let Fe=D[he],fe=Fe.shadow;if(fe===void 0){console.warn("THREE.WebGLShadowMap:",Fe,"has no shadow.");continue}if(fe.autoUpdate===!1&&fe.needsUpdate===!1)continue;i.copy(fe.mapSize);let Je=fe.getFrameExtents();if(i.multiply(Je),s.copy(fe.mapSize),(i.x>c||i.y>c)&&(i.x>c&&(s.x=Math.floor(c/Je.x),i.x=s.x*Je.x,fe.mapSize.x=s.x),i.y>c&&(s.y=Math.floor(c/Je.y),i.y=s.y*Je.y,fe.mapSize.y=s.y)),fe.map===null||re===!0||le===!0){let Ke=this.type!==hn?{minFilter:kA,magFilter:kA}:{};fe.map!==null&&fe.map.dispose(),fe.map=new BA(i.x,i.y,Ke),fe.map.texture.name=Fe.name+".shadowMap",fe.camera.updateProjectionMatrix()}n.setRenderTarget(fe.map),n.clear();let $e=fe.getViewportCount();for(let Ke=0;Ke<$e;Ke++){let wt=fe.getViewport(Ke);r.set(s.x*wt.x,s.y*wt.y,s.x*wt.z,s.y*wt.w),te.viewport(r),fe.updateMatrices(Fe,Ke),A=fe.getFrustum(),w(W,q,fe.camera,Fe,this.type)}fe.isPointLightShadow!==!0&&this.type===hn&&b(fe,q),fe.needsUpdate=!1}d=this.type,g.needsUpdate=!1,n.setRenderTarget(S,I,Y)};function b(D,W){let q=e.update(m);u.defines.VSM_SAMPLES!==D.blurSamples&&(u.defines.VSM_SAMPLES=D.blurSamples,h.defines.VSM_SAMPLES=D.blurSamples,u.needsUpdate=!0,h.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new BA(i.x,i.y)),u.uniforms.shadow_pass.value=D.map.texture,u.uniforms.resolution.value=D.mapSize,u.uniforms.radius.value=D.radius,n.setRenderTarget(D.mapPass),n.clear(),n.renderBufferDirect(W,null,q,u,m,null),h.uniforms.shadow_pass.value=D.mapPass.texture,h.uniforms.resolution.value=D.mapSize,h.uniforms.radius.value=D.radius,n.setRenderTarget(D.map),n.clear(),n.renderBufferDirect(W,null,q,h,m,null)}function x(D,W,q,S){let I=null,Y=q.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(Y!==void 0)I=Y;else if(I=q.isPointLight===!0?a:o,n.localClippingEnabled&&W.clipShadows===!0&&Array.isArray(W.clippingPlanes)&&W.clippingPlanes.length!==0||W.displacementMap&&W.displacementScale!==0||W.alphaMap&&W.alphaTest>0||W.map&&W.alphaTest>0||W.alphaToCoverage===!0){let te=I.uuid,re=W.uuid,le=l[te];le===void 0&&(le={},l[te]=le);let he=le[re];he===void 0&&(he=I.clone(),le[re]=he,W.addEventListener("dispose",L)),I=he}if(I.visible=W.visible,I.wireframe=W.wireframe,S===hn?I.side=W.shadowSide!==null?W.shadowSide:W.side:I.side=W.shadowSide!==null?W.shadowSide:f[W.side],I.alphaMap=W.alphaMap,I.alphaTest=W.alphaToCoverage===!0?.5:W.alphaTest,I.map=W.map,I.clipShadows=W.clipShadows,I.clippingPlanes=W.clippingPlanes,I.clipIntersection=W.clipIntersection,I.displacementMap=W.displacementMap,I.displacementScale=W.displacementScale,I.displacementBias=W.displacementBias,I.wireframeLinewidth=W.wireframeLinewidth,I.linewidth=W.linewidth,q.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let te=n.properties.get(I);te.light=q}return I}function w(D,W,q,S,I){if(D.visible===!1)return;if(D.layers.test(W.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&I===hn)&&(!D.frustumCulled||A.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,D.matrixWorld);let re=e.update(D),le=D.material;if(Array.isArray(le)){let he=re.groups;for(let ge=0,Fe=he.length;ge<Fe;ge++){let fe=he[ge],Je=le[fe.materialIndex];if(Je&&Je.visible){let $e=x(D,Je,S,I);D.onBeforeShadow(n,D,W,q,re,$e,fe),n.renderBufferDirect(q,null,re,$e,D,fe),D.onAfterShadow(n,D,W,q,re,$e,fe)}}}else if(le.visible){let he=x(D,le,S,I);D.onBeforeShadow(n,D,W,q,re,he,null),n.renderBufferDirect(q,null,re,he,D,null),D.onAfterShadow(n,D,W,q,re,he,null)}}let te=D.children;for(let re=0,le=te.length;re<le;re++)w(te[re],W,q,S,I)}function L(D){D.target.removeEventListener("dispose",L);for(let q in l){let S=l[q],I=D.target.uuid;I in S&&(S[I].dispose(),delete S[I])}}}var f1={[To]:Fo,[Do]:Lo,[Ro]:Uo,[di]:zo,[Fo]:To,[Lo]:Do,[Uo]:Ro,[zo]:di};function u1(n,e){function t(){let M=!1,P=new Xt,v=null,z=new Xt(0,0,0,0);return{setMask:function(F){v!==F&&!M&&(n.colorMask(F,F,F,F),v=F)},setLocked:function(F){M=F},setClear:function(F,B,K,H,Ae){Ae===!0&&(F*=H,B*=H,K*=H),P.set(F,B,K,H),z.equals(P)===!1&&(n.clearColor(F,B,K,H),z.copy(P))},reset:function(){M=!1,v=null,z.set(-1,0,0,0)}}}function A(){let M=!1,P=!1,v=null,z=null,F=null;return{setReversed:function(B){if(P!==B){let K=e.get("EXT_clip_control");B?K.clipControlEXT(K.LOWER_LEFT_EXT,K.ZERO_TO_ONE_EXT):K.clipControlEXT(K.LOWER_LEFT_EXT,K.NEGATIVE_ONE_TO_ONE_EXT),P=B;let H=F;F=null,this.setClear(H)}},getReversed:function(){return P},setTest:function(B){B?Pe(n.DEPTH_TEST):je(n.DEPTH_TEST)},setMask:function(B){v!==B&&!M&&(n.depthMask(B),v=B)},setFunc:function(B){if(P&&(B=f1[B]),z!==B){switch(B){case To:n.depthFunc(n.NEVER);break;case Fo:n.depthFunc(n.ALWAYS);break;case Do:n.depthFunc(n.LESS);break;case di:n.depthFunc(n.LEQUAL);break;case Ro:n.depthFunc(n.EQUAL);break;case zo:n.depthFunc(n.GEQUAL);break;case Lo:n.depthFunc(n.GREATER);break;case Uo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}z=B}},setLocked:function(B){M=B},setClear:function(B){F!==B&&(P&&(B=1-B),n.clearDepth(B),F=B)},reset:function(){M=!1,v=null,z=null,F=null,P=!1}}}function i(){let M=!1,P=null,v=null,z=null,F=null,B=null,K=null,H=null,Ae=null;return{setTest:function(ne){M||(ne?Pe(n.STENCIL_TEST):je(n.STENCIL_TEST))},setMask:function(ne){P!==ne&&!M&&(n.stencilMask(ne),P=ne)},setFunc:function(ne,me,De){(v!==ne||z!==me||F!==De)&&(n.stencilFunc(ne,me,De),v=ne,z=me,F=De)},setOp:function(ne,me,De){(B!==ne||K!==me||H!==De)&&(n.stencilOp(ne,me,De),B=ne,K=me,H=De)},setLocked:function(ne){M=ne},setClear:function(ne){Ae!==ne&&(n.clearStencil(ne),Ae=ne)},reset:function(){M=!1,P=null,v=null,z=null,F=null,B=null,K=null,H=null,Ae=null}}}let s=new t,r=new A,o=new i,a=new WeakMap,l=new WeakMap,c={},f={},u=new WeakMap,h=[],p=null,m=!1,g=null,d=null,b=null,x=null,w=null,L=null,D=null,W=new Bt(0,0,0),q=0,S=!1,I=null,Y=null,te=null,re=null,le=null,he=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ge=!1,Fe=0,fe=n.getParameter(n.VERSION);fe.indexOf("WebGL")!==-1?(Fe=parseFloat(/^WebGL (\d)/.exec(fe)[1]),ge=Fe>=1):fe.indexOf("OpenGL ES")!==-1&&(Fe=parseFloat(/^OpenGL ES (\d)/.exec(fe)[1]),ge=Fe>=2);let Je=null,$e={},Ke=n.getParameter(n.SCISSOR_BOX),wt=n.getParameter(n.VIEWPORT),yt=new Xt().fromArray(Ke),mt=new Xt().fromArray(wt);function Qt(M,P,v,z){let F=new Uint8Array(4),B=n.createTexture();n.bindTexture(M,B),n.texParameteri(M,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(M,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let K=0;K<v;K++)M===n.TEXTURE_3D||M===n.TEXTURE_2D_ARRAY?n.texImage3D(P,0,n.RGBA,1,1,z,0,n.RGBA,n.UNSIGNED_BYTE,F):n.texImage2D(P+K,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,F);return B}let Ee={};Ee[n.TEXTURE_2D]=Qt(n.TEXTURE_2D,n.TEXTURE_2D,1),Ee[n.TEXTURE_CUBE_MAP]=Qt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[n.TEXTURE_2D_ARRAY]=Qt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ee[n.TEXTURE_3D]=Qt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),Pe(n.DEPTH_TEST),r.setFunc(di),ie(!1),Qe(Tl),Pe(n.CULL_FACE),xe(rn);function Pe(M){c[M]!==!0&&(n.enable(M),c[M]=!0)}function je(M){c[M]!==!1&&(n.disable(M),c[M]=!1)}function se(M,P){return f[M]!==P?(n.bindFramebuffer(M,P),f[M]=P,M===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=P),M===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=P),!0):!1}function Me(M,P){let v=h,z=!1;if(M){v=u.get(P),v===void 0&&(v=[],u.set(P,v));let F=M.textures;if(v.length!==F.length||v[0]!==n.COLOR_ATTACHMENT0){for(let B=0,K=F.length;B<K;B++)v[B]=n.COLOR_ATTACHMENT0+B;v.length=F.length,z=!0}}else v[0]!==n.BACK&&(v[0]=n.BACK,z=!0);z&&n.drawBuffers(v)}function Ue(M){return p!==M?(n.useProgram(M),p=M,!0):!1}let it={[Jn]:n.FUNC_ADD,[Ef]:n.FUNC_SUBTRACT,[Qf]:n.FUNC_REVERSE_SUBTRACT};it[vf]=n.MIN,it[yf]=n.MAX;let U={[xf]:n.ZERO,[If]:n.ONE,[bf]:n.SRC_COLOR,[to]:n.SRC_ALPHA,[Ff]:n.SRC_ALPHA_SATURATE,[Bf]:n.DST_COLOR,[Pf]:n.DST_ALPHA,[Sf]:n.ONE_MINUS_SRC_COLOR,[Ao]:n.ONE_MINUS_SRC_ALPHA,[Tf]:n.ONE_MINUS_DST_COLOR,[Cf]:n.ONE_MINUS_DST_ALPHA,[Df]:n.CONSTANT_COLOR,[Rf]:n.ONE_MINUS_CONSTANT_COLOR,[zf]:n.CONSTANT_ALPHA,[Lf]:n.ONE_MINUS_CONSTANT_ALPHA};function xe(M,P,v,z,F,B,K,H,Ae,ne){if(M===rn){m===!0&&(je(n.BLEND),m=!1);return}if(m===!1&&(Pe(n.BLEND),m=!0),M!==wf){if(M!==g||ne!==S){if((d!==Jn||w!==Jn)&&(n.blendEquation(n.FUNC_ADD),d=Jn,w=Jn),ne)switch(M){case hi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fl:n.blendFunc(n.ONE,n.ONE);break;case Dl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Rl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",M);break}else switch(M){case hi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Dl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",M);break}b=null,x=null,L=null,D=null,W.set(0,0,0),q=0,g=M,S=ne}return}F=F||P,B=B||v,K=K||z,(P!==d||F!==w)&&(n.blendEquationSeparate(it[P],it[F]),d=P,w=F),(v!==b||z!==x||B!==L||K!==D)&&(n.blendFuncSeparate(U[v],U[z],U[B],U[K]),b=v,x=z,L=B,D=K),(H.equals(W)===!1||Ae!==q)&&(n.blendColor(H.r,H.g,H.b,Ae),W.copy(H),q=Ae),g=M,S=!1}function ae(M,P){M.side===GA?je(n.CULL_FACE):Pe(n.CULL_FACE);let v=M.side===yA;P&&(v=!v),ie(v),M.blending===hi&&M.transparent===!1?xe(rn):xe(M.blending,M.blendEquation,M.blendSrc,M.blendDst,M.blendEquationAlpha,M.blendSrcAlpha,M.blendDstAlpha,M.blendColor,M.blendAlpha,M.premultipliedAlpha),r.setFunc(M.depthFunc),r.setTest(M.depthTest),r.setMask(M.depthWrite),s.setMask(M.colorWrite);let z=M.stencilWrite;o.setTest(z),z&&(o.setMask(M.stencilWriteMask),o.setFunc(M.stencilFunc,M.stencilRef,M.stencilFuncMask),o.setOp(M.stencilFail,M.stencilZFail,M.stencilZPass)),ze(M.polygonOffset,M.polygonOffsetFactor,M.polygonOffsetUnits),M.alphaToCoverage===!0?Pe(n.SAMPLE_ALPHA_TO_COVERAGE):je(n.SAMPLE_ALPHA_TO_COVERAGE)}function ie(M){I!==M&&(M?n.frontFace(n.CW):n.frontFace(n.CCW),I=M)}function Qe(M){M!==pf?(Pe(n.CULL_FACE),M!==Y&&(M===Tl?n.cullFace(n.BACK):M===mf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):je(n.CULL_FACE),Y=M}function Xe(M){M!==te&&(ge&&n.lineWidth(M),te=M)}function ze(M,P,v){M?(Pe(n.POLYGON_OFFSET_FILL),(re!==P||le!==v)&&(n.polygonOffset(P,v),re=P,le=v)):je(n.POLYGON_OFFSET_FILL)}function Ne(M){M?Pe(n.SCISSOR_TEST):je(n.SCISSOR_TEST)}function tt(M){M===void 0&&(M=n.TEXTURE0+he-1),Je!==M&&(n.activeTexture(M),Je=M)}function gt(M,P,v){v===void 0&&(Je===null?v=n.TEXTURE0+he-1:v=Je);let z=$e[v];z===void 0&&(z={type:void 0,texture:void 0},$e[v]=z),(z.type!==M||z.texture!==P)&&(Je!==v&&(n.activeTexture(v),Je=v),n.bindTexture(M,P||Ee[M]),z.type=M,z.texture=P)}function R(){let M=$e[Je];M!==void 0&&M.type!==void 0&&(n.bindTexture(M.type,null),M.type=void 0,M.texture=void 0)}function E(){try{n.compressedTexImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function ee(){try{n.compressedTexImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function pe(){try{n.texSubImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function Be(){try{n.texSubImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function we(){try{n.compressedTexSubImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function ot(){try{n.compressedTexSubImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function We(){try{n.texStorage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function _e(){try{n.texStorage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function at(){try{n.texImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function y(){try{n.texImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function O(M){yt.equals(M)===!1&&(n.scissor(M.x,M.y,M.z,M.w),yt.copy(M))}function V(M){mt.equals(M)===!1&&(n.viewport(M.x,M.y,M.z,M.w),mt.copy(M))}function T(M,P){let v=l.get(P);v===void 0&&(v=new WeakMap,l.set(P,v));let z=v.get(M);z===void 0&&(z=n.getUniformBlockIndex(P,M.name),v.set(M,z))}function C(M,P){let z=l.get(P).get(M);a.get(P)!==z&&(n.uniformBlockBinding(P,z,M.__bindingPointIndex),a.set(P,z))}function J(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},Je=null,$e={},f={},u=new WeakMap,h=[],p=null,m=!1,g=null,d=null,b=null,x=null,w=null,L=null,D=null,W=new Bt(0,0,0),q=0,S=!1,I=null,Y=null,te=null,re=null,le=null,yt.set(0,0,n.canvas.width,n.canvas.height),mt.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:Pe,disable:je,bindFramebuffer:se,drawBuffers:Me,useProgram:Ue,setBlending:xe,setMaterial:ae,setFlipSided:ie,setCullFace:Qe,setLineWidth:Xe,setPolygonOffset:ze,setScissorTest:Ne,activeTexture:tt,bindTexture:gt,unbindTexture:R,compressedTexImage2D:E,compressedTexImage3D:ee,texImage2D:at,texImage3D:y,updateUBOMapping:T,uniformBlockBinding:C,texStorage2D:We,texStorage3D:_e,texSubImage2D:pe,texSubImage3D:Be,compressedTexSubImage2D:we,compressedTexSubImage3D:ot,scissor:O,viewport:V,reset:J}}function h1(n,e,t,A,i,s,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Oe,c=new WeakMap,f,u=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,E){return h?new OffscreenCanvas(R,E):Vs("canvas")}function m(R,E,ee){let pe=1,Be=gt(R);if((Be.width>ee||Be.height>ee)&&(pe=ee/Math.max(Be.width,Be.height)),pe<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let we=Math.floor(pe*Be.width),ot=Math.floor(pe*Be.height);f===void 0&&(f=p(we,ot));let We=E?p(we,ot):f;return We.width=we,We.height=ot,We.getContext("2d").drawImage(R,0,0,we,ot),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Be.width+"x"+Be.height+") to ("+we+"x"+ot+")."),We}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Be.width+"x"+Be.height+")."),R;return R}function g(R){return R.generateMipmaps}function d(R){n.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(R,E,ee,pe,Be=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let we=E;if(E===n.RED&&(ee===n.FLOAT&&(we=n.R32F),ee===n.HALF_FLOAT&&(we=n.R16F),ee===n.UNSIGNED_BYTE&&(we=n.R8)),E===n.RED_INTEGER&&(ee===n.UNSIGNED_BYTE&&(we=n.R8UI),ee===n.UNSIGNED_SHORT&&(we=n.R16UI),ee===n.UNSIGNED_INT&&(we=n.R32UI),ee===n.BYTE&&(we=n.R8I),ee===n.SHORT&&(we=n.R16I),ee===n.INT&&(we=n.R32I)),E===n.RG&&(ee===n.FLOAT&&(we=n.RG32F),ee===n.HALF_FLOAT&&(we=n.RG16F),ee===n.UNSIGNED_BYTE&&(we=n.RG8)),E===n.RG_INTEGER&&(ee===n.UNSIGNED_BYTE&&(we=n.RG8UI),ee===n.UNSIGNED_SHORT&&(we=n.RG16UI),ee===n.UNSIGNED_INT&&(we=n.RG32UI),ee===n.BYTE&&(we=n.RG8I),ee===n.SHORT&&(we=n.RG16I),ee===n.INT&&(we=n.RG32I)),E===n.RGB_INTEGER&&(ee===n.UNSIGNED_BYTE&&(we=n.RGB8UI),ee===n.UNSIGNED_SHORT&&(we=n.RGB16UI),ee===n.UNSIGNED_INT&&(we=n.RGB32UI),ee===n.BYTE&&(we=n.RGB8I),ee===n.SHORT&&(we=n.RGB16I),ee===n.INT&&(we=n.RGB32I)),E===n.RGBA_INTEGER&&(ee===n.UNSIGNED_BYTE&&(we=n.RGBA8UI),ee===n.UNSIGNED_SHORT&&(we=n.RGBA16UI),ee===n.UNSIGNED_INT&&(we=n.RGBA32UI),ee===n.BYTE&&(we=n.RGBA8I),ee===n.SHORT&&(we=n.RGBA16I),ee===n.INT&&(we=n.RGBA32I)),E===n.RGB&&(ee===n.UNSIGNED_INT_5_9_9_9_REV&&(we=n.RGB9_E5),ee===n.UNSIGNED_INT_10F_11F_11F_REV&&(we=n.R11F_G11F_B10F)),E===n.RGBA){let ot=Be?Ns:zt.getTransfer(pe);ee===n.FLOAT&&(we=n.RGBA32F),ee===n.HALF_FLOAT&&(we=n.RGBA16F),ee===n.UNSIGNED_BYTE&&(we=ot===Nt?n.SRGB8_ALPHA8:n.RGBA8),ee===n.UNSIGNED_SHORT_4_4_4_4&&(we=n.RGBA4),ee===n.UNSIGNED_SHORT_5_5_5_1&&(we=n.RGB5_A1)}return(we===n.R16F||we===n.R32F||we===n.RG16F||we===n.RG32F||we===n.RGBA16F||we===n.RGBA32F)&&e.get("EXT_color_buffer_float"),we}function w(R,E){let ee;return R?E===null||E===jn||E===ds?ee=n.DEPTH24_STENCIL8:E===dn?ee=n.DEPTH32F_STENCIL8:E===hs&&(ee=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===jn||E===ds?ee=n.DEPTH_COMPONENT24:E===dn?ee=n.DEPTH_COMPONENT32F:E===hs&&(ee=n.DEPTH_COMPONENT16),ee}function L(R,E){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==kA&&R.minFilter!==PA?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function D(R){let E=R.target;E.removeEventListener("dispose",D),q(E),E.isVideoTexture&&c.delete(E)}function W(R){let E=R.target;E.removeEventListener("dispose",W),I(E)}function q(R){let E=A.get(R);if(E.__webglInit===void 0)return;let ee=R.source,pe=u.get(ee);if(pe){let Be=pe[E.__cacheKey];Be.usedTimes--,Be.usedTimes===0&&S(R),Object.keys(pe).length===0&&u.delete(ee)}A.remove(R)}function S(R){let E=A.get(R);n.deleteTexture(E.__webglTexture);let ee=R.source,pe=u.get(ee);delete pe[E.__cacheKey],r.memory.textures--}function I(R){let E=A.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),A.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(E.__webglFramebuffer[pe]))for(let Be=0;Be<E.__webglFramebuffer[pe].length;Be++)n.deleteFramebuffer(E.__webglFramebuffer[pe][Be]);else n.deleteFramebuffer(E.__webglFramebuffer[pe]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[pe])}else{if(Array.isArray(E.__webglFramebuffer))for(let pe=0;pe<E.__webglFramebuffer.length;pe++)n.deleteFramebuffer(E.__webglFramebuffer[pe]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let pe=0;pe<E.__webglColorRenderbuffer.length;pe++)E.__webglColorRenderbuffer[pe]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[pe]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ee=R.textures;for(let pe=0,Be=ee.length;pe<Be;pe++){let we=A.get(ee[pe]);we.__webglTexture&&(n.deleteTexture(we.__webglTexture),r.memory.textures--),A.remove(ee[pe])}A.remove(R)}let Y=0;function te(){Y=0}function re(){let R=Y;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),Y+=1,R}function le(R){let E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function he(R,E){let ee=A.get(R);if(R.isVideoTexture&&Ne(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&ee.__version!==R.version){let pe=R.image;if(pe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ee(ee,R,E);return}}else R.isExternalTexture&&(ee.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,ee.__webglTexture,n.TEXTURE0+E)}function ge(R,E){let ee=A.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&ee.__version!==R.version){Ee(ee,R,E);return}t.bindTexture(n.TEXTURE_2D_ARRAY,ee.__webglTexture,n.TEXTURE0+E)}function Fe(R,E){let ee=A.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&ee.__version!==R.version){Ee(ee,R,E);return}t.bindTexture(n.TEXTURE_3D,ee.__webglTexture,n.TEXTURE0+E)}function fe(R,E){let ee=A.get(R);if(R.version>0&&ee.__version!==R.version){Pe(ee,R,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture,n.TEXTURE0+E)}let Je={[no]:n.REPEAT,[Yn]:n.CLAMP_TO_EDGE,[io]:n.MIRRORED_REPEAT},$e={[kA]:n.NEAREST,[Hf]:n.NEAREST_MIPMAP_NEAREST,[hr]:n.NEAREST_MIPMAP_LINEAR,[PA]:n.LINEAR,[Oo]:n.LINEAR_MIPMAP_NEAREST,[Kn]:n.LINEAR_MIPMAP_LINEAR},Ke={[Kf]:n.NEVER,[Au]:n.ALWAYS,[jf]:n.LESS,[Jl]:n.LEQUAL,[_f]:n.EQUAL,[tu]:n.GEQUAL,[$f]:n.GREATER,[eu]:n.NOTEQUAL};function wt(R,E){if(E.type===dn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===PA||E.magFilter===Oo||E.magFilter===hr||E.magFilter===Kn||E.minFilter===PA||E.minFilter===Oo||E.minFilter===hr||E.minFilter===Kn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,Je[E.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Je[E.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Je[E.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,$e[E.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,$e[E.minFilter]),E.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Ke[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===kA||E.minFilter!==hr&&E.minFilter!==Kn||E.type===dn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||A.get(E).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),A.get(E).__currentAnisotropy=E.anisotropy}}}function yt(R,E){let ee=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",D));let pe=E.source,Be=u.get(pe);Be===void 0&&(Be={},u.set(pe,Be));let we=le(E);if(we!==R.__cacheKey){Be[we]===void 0&&(Be[we]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,ee=!0),Be[we].usedTimes++;let ot=Be[R.__cacheKey];ot!==void 0&&(Be[R.__cacheKey].usedTimes--,ot.usedTimes===0&&S(E)),R.__cacheKey=we,R.__webglTexture=Be[we].texture}return ee}function mt(R,E,ee){return Math.floor(Math.floor(R/ee)/E)}function Qt(R,E,ee,pe){let we=R.updateRanges;if(we.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,ee,pe,E.data);else{we.sort((y,O)=>y.start-O.start);let ot=0;for(let y=1;y<we.length;y++){let O=we[ot],V=we[y],T=O.start+O.count,C=mt(V.start,E.width,4),J=mt(O.start,E.width,4);V.start<=T+1&&C===J&&mt(V.start+V.count-1,E.width,4)===C?O.count=Math.max(O.count,V.start+V.count-O.start):(++ot,we[ot]=V)}we.length=ot+1;let We=n.getParameter(n.UNPACK_ROW_LENGTH),_e=n.getParameter(n.UNPACK_SKIP_PIXELS),at=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let y=0,O=we.length;y<O;y++){let V=we[y],T=Math.floor(V.start/4),C=Math.ceil(V.count/4),J=T%E.width,M=Math.floor(T/E.width),P=C,v=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,J),n.pixelStorei(n.UNPACK_SKIP_ROWS,M),t.texSubImage2D(n.TEXTURE_2D,0,J,M,P,v,ee,pe,E.data)}R.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,We),n.pixelStorei(n.UNPACK_SKIP_PIXELS,_e),n.pixelStorei(n.UNPACK_SKIP_ROWS,at)}}function Ee(R,E,ee){let pe=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(pe=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(pe=n.TEXTURE_3D);let Be=yt(R,E),we=E.source;t.bindTexture(pe,R.__webglTexture,n.TEXTURE0+ee);let ot=A.get(we);if(we.version!==ot.__version||Be===!0){t.activeTexture(n.TEXTURE0+ee);let We=zt.getPrimaries(zt.workingColorSpace),_e=E.colorSpace===Fn?null:zt.getPrimaries(E.colorSpace),at=E.colorSpace===Fn||We===_e?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let y=m(E.image,!1,i.maxTextureSize);y=tt(E,y);let O=s.convert(E.format,E.colorSpace),V=s.convert(E.type),T=x(E.internalFormat,O,V,E.colorSpace,E.isVideoTexture);wt(pe,E);let C,J=E.mipmaps,M=E.isVideoTexture!==!0,P=ot.__version===void 0||Be===!0,v=we.dataReady,z=L(E,y);if(E.isDepthTexture)T=w(E.format===gs,E.type),P&&(M?t.texStorage2D(n.TEXTURE_2D,1,T,y.width,y.height):t.texImage2D(n.TEXTURE_2D,0,T,y.width,y.height,0,O,V,null));else if(E.isDataTexture)if(J.length>0){M&&P&&t.texStorage2D(n.TEXTURE_2D,z,T,J[0].width,J[0].height);for(let F=0,B=J.length;F<B;F++)C=J[F],M?v&&t.texSubImage2D(n.TEXTURE_2D,F,0,0,C.width,C.height,O,V,C.data):t.texImage2D(n.TEXTURE_2D,F,T,C.width,C.height,0,O,V,C.data);E.generateMipmaps=!1}else M?(P&&t.texStorage2D(n.TEXTURE_2D,z,T,y.width,y.height),v&&Qt(E,y,O,V)):t.texImage2D(n.TEXTURE_2D,0,T,y.width,y.height,0,O,V,y.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){M&&P&&t.texStorage3D(n.TEXTURE_2D_ARRAY,z,T,J[0].width,J[0].height,y.depth);for(let F=0,B=J.length;F<B;F++)if(C=J[F],E.format!==ZA)if(O!==null)if(M){if(v)if(E.layerUpdates.size>0){let K=_l(C.width,C.height,E.format,E.type);for(let H of E.layerUpdates){let Ae=C.data.subarray(H*K/C.data.BYTES_PER_ELEMENT,(H+1)*K/C.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,F,0,0,H,C.width,C.height,1,O,Ae)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,F,0,0,0,C.width,C.height,y.depth,O,C.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,F,T,C.width,C.height,y.depth,0,C.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else M?v&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,F,0,0,0,C.width,C.height,y.depth,O,V,C.data):t.texImage3D(n.TEXTURE_2D_ARRAY,F,T,C.width,C.height,y.depth,0,O,V,C.data)}else{M&&P&&t.texStorage2D(n.TEXTURE_2D,z,T,J[0].width,J[0].height);for(let F=0,B=J.length;F<B;F++)C=J[F],E.format!==ZA?O!==null?M?v&&t.compressedTexSubImage2D(n.TEXTURE_2D,F,0,0,C.width,C.height,O,C.data):t.compressedTexImage2D(n.TEXTURE_2D,F,T,C.width,C.height,0,C.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):M?v&&t.texSubImage2D(n.TEXTURE_2D,F,0,0,C.width,C.height,O,V,C.data):t.texImage2D(n.TEXTURE_2D,F,T,C.width,C.height,0,O,V,C.data)}else if(E.isDataArrayTexture)if(M){if(P&&t.texStorage3D(n.TEXTURE_2D_ARRAY,z,T,y.width,y.height,y.depth),v)if(E.layerUpdates.size>0){let F=_l(y.width,y.height,E.format,E.type);for(let B of E.layerUpdates){let K=y.data.subarray(B*F/y.data.BYTES_PER_ELEMENT,(B+1)*F/y.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,B,y.width,y.height,1,O,V,K)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,y.width,y.height,y.depth,O,V,y.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,T,y.width,y.height,y.depth,0,O,V,y.data);else if(E.isData3DTexture)M?(P&&t.texStorage3D(n.TEXTURE_3D,z,T,y.width,y.height,y.depth),v&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,y.width,y.height,y.depth,O,V,y.data)):t.texImage3D(n.TEXTURE_3D,0,T,y.width,y.height,y.depth,0,O,V,y.data);else if(E.isFramebufferTexture){if(P)if(M)t.texStorage2D(n.TEXTURE_2D,z,T,y.width,y.height);else{let F=y.width,B=y.height;for(let K=0;K<z;K++)t.texImage2D(n.TEXTURE_2D,K,T,F,B,0,O,V,null),F>>=1,B>>=1}}else if(J.length>0){if(M&&P){let F=gt(J[0]);t.texStorage2D(n.TEXTURE_2D,z,T,F.width,F.height)}for(let F=0,B=J.length;F<B;F++)C=J[F],M?v&&t.texSubImage2D(n.TEXTURE_2D,F,0,0,O,V,C):t.texImage2D(n.TEXTURE_2D,F,T,O,V,C);E.generateMipmaps=!1}else if(M){if(P){let F=gt(y);t.texStorage2D(n.TEXTURE_2D,z,T,F.width,F.height)}v&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,O,V,y)}else t.texImage2D(n.TEXTURE_2D,0,T,O,V,y);g(E)&&d(pe),ot.__version=we.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function Pe(R,E,ee){if(E.image.length!==6)return;let pe=yt(R,E),Be=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+ee);let we=A.get(Be);if(Be.version!==we.__version||pe===!0){t.activeTexture(n.TEXTURE0+ee);let ot=zt.getPrimaries(zt.workingColorSpace),We=E.colorSpace===Fn?null:zt.getPrimaries(E.colorSpace),_e=E.colorSpace===Fn||ot===We?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let at=E.isCompressedTexture||E.image[0].isCompressedTexture,y=E.image[0]&&E.image[0].isDataTexture,O=[];for(let B=0;B<6;B++)!at&&!y?O[B]=m(E.image[B],!0,i.maxCubemapSize):O[B]=y?E.image[B].image:E.image[B],O[B]=tt(E,O[B]);let V=O[0],T=s.convert(E.format,E.colorSpace),C=s.convert(E.type),J=x(E.internalFormat,T,C,E.colorSpace),M=E.isVideoTexture!==!0,P=we.__version===void 0||pe===!0,v=Be.dataReady,z=L(E,V);wt(n.TEXTURE_CUBE_MAP,E);let F;if(at){M&&P&&t.texStorage2D(n.TEXTURE_CUBE_MAP,z,J,V.width,V.height);for(let B=0;B<6;B++){F=O[B].mipmaps;for(let K=0;K<F.length;K++){let H=F[K];E.format!==ZA?T!==null?M?v&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,K,0,0,H.width,H.height,T,H.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,K,J,H.width,H.height,0,H.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):M?v&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,K,0,0,H.width,H.height,T,C,H.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,K,J,H.width,H.height,0,T,C,H.data)}}}else{if(F=E.mipmaps,M&&P){F.length>0&&z++;let B=gt(O[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,z,J,B.width,B.height)}for(let B=0;B<6;B++)if(y){M?v&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,0,0,O[B].width,O[B].height,T,C,O[B].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,J,O[B].width,O[B].height,0,T,C,O[B].data);for(let K=0;K<F.length;K++){let Ae=F[K].image[B].image;M?v&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,K+1,0,0,Ae.width,Ae.height,T,C,Ae.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,K+1,J,Ae.width,Ae.height,0,T,C,Ae.data)}}else{M?v&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,0,0,T,C,O[B]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,J,T,C,O[B]);for(let K=0;K<F.length;K++){let H=F[K];M?v&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,K+1,0,0,T,C,H.image[B]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,K+1,J,T,C,H.image[B])}}}g(E)&&d(n.TEXTURE_CUBE_MAP),we.__version=Be.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function je(R,E,ee,pe,Be,we){let ot=s.convert(ee.format,ee.colorSpace),We=s.convert(ee.type),_e=x(ee.internalFormat,ot,We,ee.colorSpace),at=A.get(E),y=A.get(ee);if(y.__renderTarget=E,!at.__hasExternalTextures){let O=Math.max(1,E.width>>we),V=Math.max(1,E.height>>we);Be===n.TEXTURE_3D||Be===n.TEXTURE_2D_ARRAY?t.texImage3D(Be,we,_e,O,V,E.depth,0,ot,We,null):t.texImage2D(Be,we,_e,O,V,0,ot,We,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),ze(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,Be,y.__webglTexture,0,Xe(E)):(Be===n.TEXTURE_2D||Be>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Be<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,pe,Be,y.__webglTexture,we),t.bindFramebuffer(n.FRAMEBUFFER,null)}function se(R,E,ee){if(n.bindRenderbuffer(n.RENDERBUFFER,R),E.depthBuffer){let pe=E.depthTexture,Be=pe&&pe.isDepthTexture?pe.type:null,we=w(E.stencilBuffer,Be),ot=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,We=Xe(E);ze(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,We,we,E.width,E.height):ee?n.renderbufferStorageMultisample(n.RENDERBUFFER,We,we,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,we,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ot,n.RENDERBUFFER,R)}else{let pe=E.textures;for(let Be=0;Be<pe.length;Be++){let we=pe[Be],ot=s.convert(we.format,we.colorSpace),We=s.convert(we.type),_e=x(we.internalFormat,ot,We,we.colorSpace),at=Xe(E);ee&&ze(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,at,_e,E.width,E.height):ze(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,at,_e,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,_e,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Me(R,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let pe=A.get(E.depthTexture);pe.__renderTarget=E,(!pe.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),he(E.depthTexture,0);let Be=pe.__webglTexture,we=Xe(E);if(E.depthTexture.format===ts)ze(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Be,0,we):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Be,0);else if(E.depthTexture.format===gs)ze(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Be,0,we):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Be,0);else throw new Error("Unknown depthTexture format")}function Ue(R){let E=A.get(R),ee=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){let pe=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),pe){let Be=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,pe.removeEventListener("dispose",Be)};pe.addEventListener("dispose",Be),E.__depthDisposeCallback=Be}E.__boundDepthTexture=pe}if(R.depthTexture&&!E.__autoAllocateDepthBuffer){if(ee)throw new Error("target.depthTexture not supported in Cube render targets");let pe=R.texture.mipmaps;pe&&pe.length>0?Me(E.__webglFramebuffer[0],R):Me(E.__webglFramebuffer,R)}else if(ee){E.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[pe]),E.__webglDepthbuffer[pe]===void 0)E.__webglDepthbuffer[pe]=n.createRenderbuffer(),se(E.__webglDepthbuffer[pe],R,!1);else{let Be=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=E.__webglDepthbuffer[pe];n.bindRenderbuffer(n.RENDERBUFFER,we),n.framebufferRenderbuffer(n.FRAMEBUFFER,Be,n.RENDERBUFFER,we)}}else{let pe=R.texture.mipmaps;if(pe&&pe.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),se(E.__webglDepthbuffer,R,!1);else{let Be=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,we),n.framebufferRenderbuffer(n.FRAMEBUFFER,Be,n.RENDERBUFFER,we)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function it(R,E,ee){let pe=A.get(R);E!==void 0&&je(pe.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ee!==void 0&&Ue(R)}function U(R){let E=R.texture,ee=A.get(R),pe=A.get(E);R.addEventListener("dispose",W);let Be=R.textures,we=R.isWebGLCubeRenderTarget===!0,ot=Be.length>1;if(ot||(pe.__webglTexture===void 0&&(pe.__webglTexture=n.createTexture()),pe.__version=E.version,r.memory.textures++),we){ee.__webglFramebuffer=[];for(let We=0;We<6;We++)if(E.mipmaps&&E.mipmaps.length>0){ee.__webglFramebuffer[We]=[];for(let _e=0;_e<E.mipmaps.length;_e++)ee.__webglFramebuffer[We][_e]=n.createFramebuffer()}else ee.__webglFramebuffer[We]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){ee.__webglFramebuffer=[];for(let We=0;We<E.mipmaps.length;We++)ee.__webglFramebuffer[We]=n.createFramebuffer()}else ee.__webglFramebuffer=n.createFramebuffer();if(ot)for(let We=0,_e=Be.length;We<_e;We++){let at=A.get(Be[We]);at.__webglTexture===void 0&&(at.__webglTexture=n.createTexture(),r.memory.textures++)}if(R.samples>0&&ze(R)===!1){ee.__webglMultisampledFramebuffer=n.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let We=0;We<Be.length;We++){let _e=Be[We];ee.__webglColorRenderbuffer[We]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ee.__webglColorRenderbuffer[We]);let at=s.convert(_e.format,_e.colorSpace),y=s.convert(_e.type),O=x(_e.internalFormat,at,y,_e.colorSpace,R.isXRRenderTarget===!0),V=Xe(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,V,O,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+We,n.RENDERBUFFER,ee.__webglColorRenderbuffer[We])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(ee.__webglDepthRenderbuffer=n.createRenderbuffer(),se(ee.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(we){t.bindTexture(n.TEXTURE_CUBE_MAP,pe.__webglTexture),wt(n.TEXTURE_CUBE_MAP,E);for(let We=0;We<6;We++)if(E.mipmaps&&E.mipmaps.length>0)for(let _e=0;_e<E.mipmaps.length;_e++)je(ee.__webglFramebuffer[We][_e],R,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+We,_e);else je(ee.__webglFramebuffer[We],R,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+We,0);g(E)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ot){for(let We=0,_e=Be.length;We<_e;We++){let at=Be[We],y=A.get(at),O=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(O=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(O,y.__webglTexture),wt(O,at),je(ee.__webglFramebuffer,R,at,n.COLOR_ATTACHMENT0+We,O,0),g(at)&&d(O)}t.unbindTexture()}else{let We=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(We=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(We,pe.__webglTexture),wt(We,E),E.mipmaps&&E.mipmaps.length>0)for(let _e=0;_e<E.mipmaps.length;_e++)je(ee.__webglFramebuffer[_e],R,E,n.COLOR_ATTACHMENT0,We,_e);else je(ee.__webglFramebuffer,R,E,n.COLOR_ATTACHMENT0,We,0);g(E)&&d(We),t.unbindTexture()}R.depthBuffer&&Ue(R)}function xe(R){let E=R.textures;for(let ee=0,pe=E.length;ee<pe;ee++){let Be=E[ee];if(g(Be)){let we=b(R),ot=A.get(Be).__webglTexture;t.bindTexture(we,ot),d(we),t.unbindTexture()}}}let ae=[],ie=[];function Qe(R){if(R.samples>0){if(ze(R)===!1){let E=R.textures,ee=R.width,pe=R.height,Be=n.COLOR_BUFFER_BIT,we=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=A.get(R),We=E.length>1;if(We)for(let at=0;at<E.length;at++)t.bindFramebuffer(n.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ot.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ot.__webglMultisampledFramebuffer);let _e=R.texture.mipmaps;_e&&_e.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ot.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let at=0;at<E.length;at++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Be|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Be|=n.STENCIL_BUFFER_BIT)),We){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ot.__webglColorRenderbuffer[at]);let y=A.get(E[at]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,y,0)}n.blitFramebuffer(0,0,ee,pe,0,0,ee,pe,Be,n.NEAREST),a===!0&&(ae.length=0,ie.length=0,ae.push(n.COLOR_ATTACHMENT0+at),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ae.push(we),ie.push(we),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ie)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ae))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),We)for(let at=0;at<E.length;at++){t.bindFramebuffer(n.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.RENDERBUFFER,ot.__webglColorRenderbuffer[at]);let y=A.get(E[at]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ot.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.TEXTURE_2D,y,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ot.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&a){let E=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function Xe(R){return Math.min(i.maxSamples,R.samples)}function ze(R){let E=A.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ne(R){let E=r.render.frame;c.get(R)!==E&&(c.set(R,E),R.update())}function tt(R,E){let ee=R.colorSpace,pe=R.format,Be=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||ee!==gi&&ee!==Fn&&(zt.getTransfer(ee)===Nt?(pe!==ZA||Be!==on)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ee)),E}function gt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=re,this.resetTextureUnits=te,this.setTexture2D=he,this.setTexture2DArray=ge,this.setTexture3D=Fe,this.setTextureCube=fe,this.rebindTextures=it,this.setupRenderTarget=U,this.updateRenderTargetMipmap=xe,this.updateMultisampleRenderTarget=Qe,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=je,this.useMultisampledRTT=ze}function d1(n,e){function t(A,i=Fn){let s,r=zt.getTransfer(i);if(A===on)return n.UNSIGNED_BYTE;if(A===Yo)return n.UNSIGNED_SHORT_4_4_4_4;if(A===Jo)return n.UNSIGNED_SHORT_5_5_5_1;if(A===Nl)return n.UNSIGNED_INT_5_9_9_9_REV;if(A===Xl)return n.UNSIGNED_INT_10F_11F_11F_REV;if(A===Ll)return n.BYTE;if(A===Ul)return n.SHORT;if(A===hs)return n.UNSIGNED_SHORT;if(A===Wo)return n.INT;if(A===jn)return n.UNSIGNED_INT;if(A===dn)return n.FLOAT;if(A===_n)return n.HALF_FLOAT;if(A===Vl)return n.ALPHA;if(A===Ol)return n.RGB;if(A===ZA)return n.RGBA;if(A===ts)return n.DEPTH_COMPONENT;if(A===gs)return n.DEPTH_STENCIL;if(A===dr)return n.RED;if(A===ko)return n.RED_INTEGER;if(A===Wl)return n.RG;if(A===Ho)return n.RG_INTEGER;if(A===qo)return n.RGBA_INTEGER;if(A===gr||A===pr||A===mr||A===Mr)if(r===Nt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(A===gr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(A===pr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(A===mr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(A===Mr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(A===gr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(A===pr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(A===mr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(A===Mr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(A===Go||A===Zo||A===Ko||A===jo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(A===Go)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(A===Zo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(A===Ko)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(A===jo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(A===_o||A===$o||A===ea)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(A===_o||A===$o)return r===Nt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(A===ea)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(A===ta||A===Aa||A===na||A===ia||A===sa||A===ra||A===oa||A===aa||A===la||A===ca||A===fa||A===ua||A===ha||A===da)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(A===ta)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(A===Aa)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(A===na)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(A===ia)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(A===sa)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(A===ra)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(A===oa)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(A===aa)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(A===la)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(A===ca)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(A===fa)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(A===ua)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(A===ha)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(A===da)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(A===ga||A===pa||A===ma)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(A===ga)return r===Nt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(A===pa)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(A===ma)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(A===Ma||A===wa||A===Ea||A===Qa)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(A===Ma)return s.COMPRESSED_RED_RGTC1_EXT;if(A===wa)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(A===Ea)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(A===Qa)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return A===ds?n.UNSIGNED_INT_24_8:n[A]!==void 0?n[A]:null}return{convert:t}}var g1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p1=`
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

}`,fc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let A=new Gs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=A}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,A=new $t({vertexShader:g1,fragmentShader:p1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new kt(new NA(20,20),A)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uc=class extends Sn{constructor(e,t){super();let A=this,i=null,s=1,r=null,o="local-floor",a=1,l=null,c=null,f=null,u=null,h=null,p=null,m=typeof XRWebGLBinding<"u",g=new fc,d={},b=t.getContextAttributes(),x=null,w=null,L=[],D=[],W=new Oe,q=null,S=new hA;S.viewport=new Xt;let I=new hA;I.viewport=new Xt;let Y=[S,I],te=new Bo,re=null,le=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Ee){let Pe=L[Ee];return Pe===void 0&&(Pe=new rs,L[Ee]=Pe),Pe.getTargetRaySpace()},this.getControllerGrip=function(Ee){let Pe=L[Ee];return Pe===void 0&&(Pe=new rs,L[Ee]=Pe),Pe.getGripSpace()},this.getHand=function(Ee){let Pe=L[Ee];return Pe===void 0&&(Pe=new rs,L[Ee]=Pe),Pe.getHandSpace()};function he(Ee){let Pe=D.indexOf(Ee.inputSource);if(Pe===-1)return;let je=L[Pe];je!==void 0&&(je.update(Ee.inputSource,Ee.frame,l||r),je.dispatchEvent({type:Ee.type,data:Ee.inputSource}))}function ge(){i.removeEventListener("select",he),i.removeEventListener("selectstart",he),i.removeEventListener("selectend",he),i.removeEventListener("squeeze",he),i.removeEventListener("squeezestart",he),i.removeEventListener("squeezeend",he),i.removeEventListener("end",ge),i.removeEventListener("inputsourceschange",Fe);for(let Ee=0;Ee<L.length;Ee++){let Pe=D[Ee];Pe!==null&&(D[Ee]=null,L[Ee].disconnect(Pe))}re=null,le=null,g.reset();for(let Ee in d)delete d[Ee];e.setRenderTarget(x),h=null,u=null,f=null,i=null,w=null,Qt.stop(),A.isPresenting=!1,e.setPixelRatio(q),e.setSize(W.width,W.height,!1),A.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Ee){s=Ee,A.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Ee){o=Ee,A.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(Ee){l=Ee},this.getBaseLayer=function(){return u!==null?u:h},this.getBinding=function(){return f===null&&m&&(f=new XRWebGLBinding(i,t)),f},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Ee){if(i=Ee,i!==null){if(x=e.getRenderTarget(),i.addEventListener("select",he),i.addEventListener("selectstart",he),i.addEventListener("selectend",he),i.addEventListener("squeeze",he),i.addEventListener("squeezestart",he),i.addEventListener("squeezeend",he),i.addEventListener("end",ge),i.addEventListener("inputsourceschange",Fe),b.xrCompatible!==!0&&await t.makeXRCompatible(),q=e.getPixelRatio(),e.getSize(W),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let je=null,se=null,Me=null;b.depth&&(Me=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,je=b.stencil?gs:ts,se=b.stencil?ds:jn);let Ue={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:s};f=this.getBinding(),u=f.createProjectionLayer(Ue),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),w=new BA(u.textureWidth,u.textureHeight,{format:ZA,type:on,depthTexture:new pi(u.textureWidth,u.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,je),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let je={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(i,t,je),i.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),w=new BA(h.framebufferWidth,h.framebufferHeight,{format:ZA,type:on,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(a),l=null,r=await i.requestReferenceSpace(o),Qt.setContext(i),Qt.start(),A.isPresenting=!0,A.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Fe(Ee){for(let Pe=0;Pe<Ee.removed.length;Pe++){let je=Ee.removed[Pe],se=D.indexOf(je);se>=0&&(D[se]=null,L[se].disconnect(je))}for(let Pe=0;Pe<Ee.added.length;Pe++){let je=Ee.added[Pe],se=D.indexOf(je);if(se===-1){for(let Ue=0;Ue<L.length;Ue++)if(Ue>=D.length){D.push(je),se=Ue;break}else if(D[Ue]===null){D[Ue]=je,se=Ue;break}if(se===-1)break}let Me=L[se];Me&&Me.connect(je)}}let fe=new k,Je=new k;function $e(Ee,Pe,je){fe.setFromMatrixPosition(Pe.matrixWorld),Je.setFromMatrixPosition(je.matrixWorld);let se=fe.distanceTo(Je),Me=Pe.projectionMatrix.elements,Ue=je.projectionMatrix.elements,it=Me[14]/(Me[10]-1),U=Me[14]/(Me[10]+1),xe=(Me[9]+1)/Me[5],ae=(Me[9]-1)/Me[5],ie=(Me[8]-1)/Me[0],Qe=(Ue[8]+1)/Ue[0],Xe=it*ie,ze=it*Qe,Ne=se/(-ie+Qe),tt=Ne*-ie;if(Pe.matrixWorld.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.translateX(tt),Ee.translateZ(Ne),Ee.matrixWorld.compose(Ee.position,Ee.quaternion,Ee.scale),Ee.matrixWorldInverse.copy(Ee.matrixWorld).invert(),Me[10]===-1)Ee.projectionMatrix.copy(Pe.projectionMatrix),Ee.projectionMatrixInverse.copy(Pe.projectionMatrixInverse);else{let gt=it+Ne,R=U+Ne,E=Xe-tt,ee=ze+(se-tt),pe=xe*U/R*gt,Be=ae*U/R*gt;Ee.projectionMatrix.makePerspective(E,ee,pe,Be,gt,R),Ee.projectionMatrixInverse.copy(Ee.projectionMatrix).invert()}}function Ke(Ee,Pe){Pe===null?Ee.matrixWorld.copy(Ee.matrix):Ee.matrixWorld.multiplyMatrices(Pe.matrixWorld,Ee.matrix),Ee.matrixWorldInverse.copy(Ee.matrixWorld).invert()}this.updateCamera=function(Ee){if(i===null)return;let Pe=Ee.near,je=Ee.far;g.texture!==null&&(g.depthNear>0&&(Pe=g.depthNear),g.depthFar>0&&(je=g.depthFar)),te.near=I.near=S.near=Pe,te.far=I.far=S.far=je,(re!==te.near||le!==te.far)&&(i.updateRenderState({depthNear:te.near,depthFar:te.far}),re=te.near,le=te.far),te.layers.mask=Ee.layers.mask|6,S.layers.mask=te.layers.mask&3,I.layers.mask=te.layers.mask&5;let se=Ee.parent,Me=te.cameras;Ke(te,se);for(let Ue=0;Ue<Me.length;Ue++)Ke(Me[Ue],se);Me.length===2?$e(te,S,I):te.projectionMatrix.copy(S.projectionMatrix),wt(Ee,te,se)};function wt(Ee,Pe,je){je===null?Ee.matrix.copy(Pe.matrixWorld):(Ee.matrix.copy(je.matrixWorld),Ee.matrix.invert(),Ee.matrix.multiply(Pe.matrixWorld)),Ee.matrix.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.updateMatrixWorld(!0),Ee.projectionMatrix.copy(Pe.projectionMatrix),Ee.projectionMatrixInverse.copy(Pe.projectionMatrixInverse),Ee.isPerspectiveCamera&&(Ee.fov=As*2*Math.atan(1/Ee.projectionMatrix.elements[5]),Ee.zoom=1)}this.getCamera=function(){return te},this.getFoveation=function(){if(!(u===null&&h===null))return a},this.setFoveation=function(Ee){a=Ee,u!==null&&(u.fixedFoveation=Ee),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=Ee)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(te)},this.getCameraTexture=function(Ee){return d[Ee]};let yt=null;function mt(Ee,Pe){if(c=Pe.getViewerPose(l||r),p=Pe,c!==null){let je=c.views;h!==null&&(e.setRenderTargetFramebuffer(w,h.framebuffer),e.setRenderTarget(w));let se=!1;je.length!==te.cameras.length&&(te.cameras.length=0,se=!0);for(let U=0;U<je.length;U++){let xe=je[U],ae=null;if(h!==null)ae=h.getViewport(xe);else{let Qe=f.getViewSubImage(u,xe);ae=Qe.viewport,U===0&&(e.setRenderTargetTextures(w,Qe.colorTexture,Qe.depthStencilTexture),e.setRenderTarget(w))}let ie=Y[U];ie===void 0&&(ie=new hA,ie.layers.enable(U),ie.viewport=new Xt,Y[U]=ie),ie.matrix.fromArray(xe.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(xe.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(ae.x,ae.y,ae.width,ae.height),U===0&&(te.matrix.copy(ie.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale)),se===!0&&te.cameras.push(ie)}let Me=i.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&m){f=A.getBinding();let U=f.getDepthInformation(je[0]);U&&U.isValid&&U.texture&&g.init(U,i.renderState)}if(Me&&Me.includes("camera-access")&&m){e.state.unbindTexture(),f=A.getBinding();for(let U=0;U<je.length;U++){let xe=je[U].camera;if(xe){let ae=d[xe];ae||(ae=new Gs,d[xe]=ae);let ie=f.getCameraImage(xe);ae.sourceTexture=ie}}}}for(let je=0;je<L.length;je++){let se=D[je],Me=L[je];se!==null&&Me!==void 0&&Me.update(se,Pe,l||r)}yt&&yt(Ee,Pe),Pe.detectedPlanes&&A.dispatchEvent({type:"planesdetected",data:Pe}),p=null}let Qt=new Ru;Qt.setAnimationLoop(mt),this.setAnimationLoop=function(Ee){yt=Ee},this.dispose=function(){}}},Pi=new sn,m1=new Wt;function M1(n,e){function t(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function A(g,d){d.color.getRGB(g.fogColor.value,Gl(n)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function i(g,d,b,x,w){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(g,d):d.isMeshToonMaterial?(s(g,d),f(g,d)):d.isMeshPhongMaterial?(s(g,d),c(g,d)):d.isMeshStandardMaterial?(s(g,d),u(g,d),d.isMeshPhysicalMaterial&&h(g,d,w)):d.isMeshMatcapMaterial?(s(g,d),p(g,d)):d.isMeshDepthMaterial?s(g,d):d.isMeshDistanceMaterial?(s(g,d),m(g,d)):d.isMeshNormalMaterial?s(g,d):d.isLineBasicMaterial?(r(g,d),d.isLineDashedMaterial&&o(g,d)):d.isPointsMaterial?a(g,d,b,x):d.isSpriteMaterial?l(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,t(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===yA&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,t(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===yA&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,t(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,t(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let b=e.get(d),x=b.envMap,w=b.envMapRotation;x&&(g.envMap.value=x,Pi.copy(w),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),g.envMapRotation.value.setFromMatrix4(m1.makeRotationFromEuler(Pi)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,g.aoMapTransform))}function r(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform))}function o(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function a(g,d,b,x){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*b,g.scale.value=x*.5,d.map&&(g.map.value=d.map,t(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function l(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function f(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function u(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function h(g,d,b){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===yA&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,d){d.matcap&&(g.matcap.value=d.matcap)}function m(g,d){let b=e.get(d).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:A,refreshMaterialUniforms:i}}function w1(n,e,t,A){let i={},s={},r=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function a(b,x){let w=x.program;A.uniformBlockBinding(b,w)}function l(b,x){let w=i[b.id];w===void 0&&(p(b),w=c(b),i[b.id]=w,b.addEventListener("dispose",g));let L=x.program;A.updateUBOMapping(b,L);let D=e.render.frame;s[b.id]!==D&&(u(b),s[b.id]=D)}function c(b){let x=f();b.__bindingPointIndex=x;let w=n.createBuffer(),L=b.__size,D=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,L,D),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,w),w}function f(){for(let b=0;b<o;b++)if(r.indexOf(b)===-1)return r.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let x=i[b.id],w=b.uniforms,L=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let D=0,W=w.length;D<W;D++){let q=Array.isArray(w[D])?w[D]:[w[D]];for(let S=0,I=q.length;S<I;S++){let Y=q[S];if(h(Y,D,S,L)===!0){let te=Y.__offset,re=Array.isArray(Y.value)?Y.value:[Y.value],le=0;for(let he=0;he<re.length;he++){let ge=re[he],Fe=m(ge);typeof ge=="number"||typeof ge=="boolean"?(Y.__data[0]=ge,n.bufferSubData(n.UNIFORM_BUFFER,te+le,Y.__data)):ge.isMatrix3?(Y.__data[0]=ge.elements[0],Y.__data[1]=ge.elements[1],Y.__data[2]=ge.elements[2],Y.__data[3]=0,Y.__data[4]=ge.elements[3],Y.__data[5]=ge.elements[4],Y.__data[6]=ge.elements[5],Y.__data[7]=0,Y.__data[8]=ge.elements[6],Y.__data[9]=ge.elements[7],Y.__data[10]=ge.elements[8],Y.__data[11]=0):(ge.toArray(Y.__data,le),le+=Fe.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,te,Y.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(b,x,w,L){let D=b.value,W=x+"_"+w;if(L[W]===void 0)return typeof D=="number"||typeof D=="boolean"?L[W]=D:L[W]=D.clone(),!0;{let q=L[W];if(typeof D=="number"||typeof D=="boolean"){if(q!==D)return L[W]=D,!0}else if(q.equals(D)===!1)return q.copy(D),!0}return!1}function p(b){let x=b.uniforms,w=0,L=16;for(let W=0,q=x.length;W<q;W++){let S=Array.isArray(x[W])?x[W]:[x[W]];for(let I=0,Y=S.length;I<Y;I++){let te=S[I],re=Array.isArray(te.value)?te.value:[te.value];for(let le=0,he=re.length;le<he;le++){let ge=re[le],Fe=m(ge),fe=w%L,Je=fe%Fe.boundary,$e=fe+Je;w+=Je,$e!==0&&L-$e<Fe.storage&&(w+=L-$e),te.__data=new Float32Array(Fe.storage/Float32Array.BYTES_PER_ELEMENT),te.__offset=w,w+=Fe.storage}}}let D=w%L;return D>0&&(w+=L-D),b.__size=w,b.__cache={},this}function m(b){let x={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(x.boundary=4,x.storage=4):b.isVector2?(x.boundary=8,x.storage=8):b.isVector3||b.isColor?(x.boundary=16,x.storage=12):b.isVector4?(x.boundary=16,x.storage=16):b.isMatrix3?(x.boundary=48,x.storage=48):b.isMatrix4?(x.boundary=64,x.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),x}function g(b){let x=b.target;x.removeEventListener("dispose",g);let w=r.indexOf(x.__bindingPointIndex);r.splice(w,1),n.deleteBuffer(i[x.id]),delete i[x.id],delete s[x.id]}function d(){for(let b in i)n.deleteBuffer(i[b]);r=[],i={},s={}}return{bind:a,update:l,dispose:d}}var ba=class{constructor(e={}){let{canvas:t=nu(),context:A=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let h;if(A!==null){if(typeof WebGLRenderingContext<"u"&&A instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=A.getContextAttributes().alpha}else h=r;let p=new Uint32Array(4),m=new Int32Array(4),g=null,d=null,b=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Tn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,L=!1;this._outputColorSpace=vA;let D=0,W=0,q=null,S=-1,I=null,Y=new Xt,te=new Xt,re=null,le=new Bt(0),he=0,ge=t.width,Fe=t.height,fe=1,Je=null,$e=null,Ke=new Xt(0,0,ge,Fe),wt=new Xt(0,0,ge,Fe),yt=!1,mt=new os,Qt=!1,Ee=!1,Pe=new Wt,je=new k,se=new Xt,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ue=!1;function it(){return q===null?fe:1}let U=A;function xe(Q,N){return t.getContext(Q,N)}try{let Q={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",v,!1),t.addEventListener("webglcontextrestored",z,!1),t.addEventListener("webglcontextcreationerror",F,!1),U===null){let N="webgl2";if(U=xe(N,Q),U===null)throw xe(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(Q){throw console.error("THREE.WebGLRenderer: "+Q.message),Q}let ae,ie,Qe,Xe,ze,Ne,tt,gt,R,E,ee,pe,Be,we,ot,We,_e,at,y,O,V,T,C,J;function M(){ae=new U0(U),ae.init(),T=new d1(U,ae),ie=new B0(U,ae,e,T),Qe=new u1(U,ae),ie.reversedDepthBuffer&&u&&Qe.buffers.depth.setReversed(!0),Xe=new V0(U),ze=new $m,Ne=new h1(U,ae,Qe,ze,ie,T,Xe),tt=new F0(w),gt=new L0(w),R=new Hd(U),C=new P0(U,R),E=new N0(U,R,Xe,C),ee=new W0(U,E,R,Xe),y=new O0(U,ie,Ne),We=new T0(ze),pe=new _m(w,tt,gt,ae,ie,C,We),Be=new M1(w,ze),we=new t1,ot=new o1(ae),at=new S0(w,tt,gt,Qe,ee,h,a),_e=new c1(w,ee,ie),J=new w1(U,Xe,ie,Qe),O=new C0(U,ae,Xe),V=new X0(U,ae,Xe),Xe.programs=pe.programs,w.capabilities=ie,w.extensions=ae,w.properties=ze,w.renderLists=we,w.shadowMap=_e,w.state=Qe,w.info=Xe}M();let P=new uc(w,U);this.xr=P,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let Q=ae.get("WEBGL_lose_context");Q&&Q.loseContext()},this.forceContextRestore=function(){let Q=ae.get("WEBGL_lose_context");Q&&Q.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(Q){Q!==void 0&&(fe=Q,this.setSize(ge,Fe,!1))},this.getSize=function(Q){return Q.set(ge,Fe)},this.setSize=function(Q,N,Z=!0){if(P.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ge=Q,Fe=N,t.width=Math.floor(Q*fe),t.height=Math.floor(N*fe),Z===!0&&(t.style.width=Q+"px",t.style.height=N+"px"),this.setViewport(0,0,Q,N)},this.getDrawingBufferSize=function(Q){return Q.set(ge*fe,Fe*fe).floor()},this.setDrawingBufferSize=function(Q,N,Z){ge=Q,Fe=N,fe=Z,t.width=Math.floor(Q*Z),t.height=Math.floor(N*Z),this.setViewport(0,0,Q,N)},this.getCurrentViewport=function(Q){return Q.copy(Y)},this.getViewport=function(Q){return Q.copy(Ke)},this.setViewport=function(Q,N,Z,j){Q.isVector4?Ke.set(Q.x,Q.y,Q.z,Q.w):Ke.set(Q,N,Z,j),Qe.viewport(Y.copy(Ke).multiplyScalar(fe).round())},this.getScissor=function(Q){return Q.copy(wt)},this.setScissor=function(Q,N,Z,j){Q.isVector4?wt.set(Q.x,Q.y,Q.z,Q.w):wt.set(Q,N,Z,j),Qe.scissor(te.copy(wt).multiplyScalar(fe).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(Q){Qe.setScissorTest(yt=Q)},this.setOpaqueSort=function(Q){Je=Q},this.setTransparentSort=function(Q){$e=Q},this.getClearColor=function(Q){return Q.copy(at.getClearColor())},this.setClearColor=function(){at.setClearColor(...arguments)},this.getClearAlpha=function(){return at.getClearAlpha()},this.setClearAlpha=function(){at.setClearAlpha(...arguments)},this.clear=function(Q=!0,N=!0,Z=!0){let j=0;if(Q){let X=!1;if(q!==null){let ce=q.texture.format;X=ce===qo||ce===Ho||ce===ko}if(X){let ce=q.texture.type,Ce=ce===on||ce===jn||ce===hs||ce===ds||ce===Yo||ce===Jo,Ve=at.getClearColor(),Ye=at.getClearAlpha(),ct=Ve.r,ft=Ve.g,Ie=Ve.b;Ce?(p[0]=ct,p[1]=ft,p[2]=Ie,p[3]=Ye,U.clearBufferuiv(U.COLOR,0,p)):(m[0]=ct,m[1]=ft,m[2]=Ie,m[3]=Ye,U.clearBufferiv(U.COLOR,0,m))}else j|=U.COLOR_BUFFER_BIT}N&&(j|=U.DEPTH_BUFFER_BIT),Z&&(j|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",v,!1),t.removeEventListener("webglcontextrestored",z,!1),t.removeEventListener("webglcontextcreationerror",F,!1),at.dispose(),we.dispose(),ot.dispose(),ze.dispose(),tt.dispose(),gt.dispose(),ee.dispose(),C.dispose(),J.dispose(),pe.dispose(),P.dispose(),P.removeEventListener("sessionstart",De),P.removeEventListener("sessionend",G),de.stop()};function v(Q){Q.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function z(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let Q=Xe.autoReset,N=_e.enabled,Z=_e.autoUpdate,j=_e.needsUpdate,X=_e.type;M(),Xe.autoReset=Q,_e.enabled=N,_e.autoUpdate=Z,_e.needsUpdate=j,_e.type=X}function F(Q){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",Q.statusMessage)}function B(Q){let N=Q.target;N.removeEventListener("dispose",B),K(N)}function K(Q){H(Q),ze.remove(Q)}function H(Q){let N=ze.get(Q).programs;N!==void 0&&(N.forEach(function(Z){pe.releaseProgram(Z)}),Q.isShaderMaterial&&pe.releaseShaderCache(Q))}this.renderBufferDirect=function(Q,N,Z,j,X,ce){N===null&&(N=Me);let Ce=X.isMesh&&X.matrixWorld.determinant()<0,Ve=Re(Q,N,Z,j,X);Qe.setMaterial(j,Ce);let Ye=Z.index,ct=1;if(j.wireframe===!0){if(Ye=E.getWireframeAttribute(Z),Ye===void 0)return;ct=2}let ft=Z.drawRange,Ie=Z.attributes.position,pt=ft.start*ct,xt=(ft.start+ft.count)*ct;ce!==null&&(pt=Math.max(pt,ce.start*ct),xt=Math.min(xt,(ce.start+ce.count)*ct)),Ye!==null?(pt=Math.max(pt,0),xt=Math.min(xt,Ye.count)):Ie!=null&&(pt=Math.max(pt,0),xt=Math.min(xt,Ie.count));let Ge=xt-pt;if(Ge<0||Ge===1/0)return;C.setup(X,j,Ve,Z,Ye);let Et,vt=O;if(Ye!==null&&(Et=R.get(Ye),vt=V,vt.setIndex(Et)),X.isMesh)j.wireframe===!0?(Qe.setLineWidth(j.wireframeLinewidth*it()),vt.setMode(U.LINES)):vt.setMode(U.TRIANGLES);else if(X.isLine){let dt=j.linewidth;dt===void 0&&(dt=1),Qe.setLineWidth(dt*it()),X.isLineSegments?vt.setMode(U.LINES):X.isLineLoop?vt.setMode(U.LINE_LOOP):vt.setMode(U.LINE_STRIP)}else X.isPoints?vt.setMode(U.POINTS):X.isSprite&&vt.setMode(U.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)ns("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),vt.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(ae.get("WEBGL_multi_draw"))vt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let dt=X._multiDrawStarts,Ft=X._multiDrawCounts,It=X._multiDrawCount,Yt=Ye?R.get(Ye).bytesPerElement:1,bA=ze.get(j).currentProgram.getUniforms();for(let cA=0;cA<It;cA++)bA.setValue(U,"_gl_DrawID",cA),vt.render(dt[cA]/Yt,Ft[cA])}else if(X.isInstancedMesh)vt.renderInstances(pt,Ge,X.count);else if(Z.isInstancedBufferGeometry){let dt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ft=Math.min(Z.instanceCount,dt);vt.renderInstances(pt,Ge,Ft)}else vt.render(pt,Ge)};function Ae(Q,N,Z){Q.transparent===!0&&Q.side===GA&&Q.forceSinglePass===!1?(Q.side=yA,Q.needsUpdate=!0,be(Q,N,Z),Q.side=bn,Q.needsUpdate=!0,be(Q,N,Z),Q.side=GA):be(Q,N,Z)}this.compile=function(Q,N,Z=null){Z===null&&(Z=Q),d=ot.get(Z),d.init(N),x.push(d),Z.traverseVisible(function(X){X.isLight&&X.layers.test(N.layers)&&(d.pushLight(X),X.castShadow&&d.pushShadow(X))}),Q!==Z&&Q.traverseVisible(function(X){X.isLight&&X.layers.test(N.layers)&&(d.pushLight(X),X.castShadow&&d.pushShadow(X))}),d.setupLights();let j=new Set;return Q.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let ce=X.material;if(ce)if(Array.isArray(ce))for(let Ce=0;Ce<ce.length;Ce++){let Ve=ce[Ce];Ae(Ve,Z,X),j.add(Ve)}else Ae(ce,Z,X),j.add(ce)}),d=x.pop(),j},this.compileAsync=function(Q,N,Z=null){let j=this.compile(Q,N,Z);return new Promise(X=>{function ce(){if(j.forEach(function(Ce){ze.get(Ce).currentProgram.isReady()&&j.delete(Ce)}),j.size===0){X(Q);return}setTimeout(ce,10)}ae.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let ne=null;function me(Q){ne&&ne(Q)}function De(){de.stop()}function G(){de.start()}let de=new Ru;de.setAnimationLoop(me),typeof self<"u"&&de.setContext(self),this.setAnimationLoop=function(Q){ne=Q,P.setAnimationLoop(Q),Q===null?de.stop():de.start()},P.addEventListener("sessionstart",De),P.addEventListener("sessionend",G),this.render=function(Q,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),P.enabled===!0&&P.isPresenting===!0&&(P.cameraAutoUpdate===!0&&P.updateCamera(N),N=P.getCamera()),Q.isScene===!0&&Q.onBeforeRender(w,Q,N,q),d=ot.get(Q,x.length),d.init(N),x.push(d),Pe.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),mt.setFromProjectionMatrix(Pe,nn,N.reversedDepth),Ee=this.localClippingEnabled,Qt=We.init(this.clippingPlanes,Ee),g=we.get(Q,b.length),g.init(),b.push(g),P.enabled===!0&&P.isPresenting===!0){let ce=w.xr.getDepthSensingMesh();ce!==null&&Te(ce,N,-1/0,w.sortObjects)}Te(Q,N,0,w.sortObjects),g.finish(),w.sortObjects===!0&&g.sort(Je,$e),Ue=P.enabled===!1||P.isPresenting===!1||P.hasDepthSensing()===!1,Ue&&at.addToRenderList(g,Q),this.info.render.frame++,Qt===!0&&We.beginShadows();let Z=d.state.shadowsArray;_e.render(Z,Q,N),Qt===!0&&We.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=g.opaque,X=g.transmissive;if(d.setupLights(),N.isArrayCamera){let ce=N.cameras;if(X.length>0)for(let Ce=0,Ve=ce.length;Ce<Ve;Ce++){let Ye=ce[Ce];$(j,X,Q,Ye)}Ue&&at.render(Q);for(let Ce=0,Ve=ce.length;Ce<Ve;Ce++){let Ye=ce[Ce];qe(g,Q,Ye,Ye.viewport)}}else X.length>0&&$(j,X,Q,N),Ue&&at.render(Q),qe(g,Q,N);q!==null&&W===0&&(Ne.updateMultisampleRenderTarget(q),Ne.updateRenderTargetMipmap(q)),Q.isScene===!0&&Q.onAfterRender(w,Q,N),C.resetDefaultState(),S=-1,I=null,x.pop(),x.length>0?(d=x[x.length-1],Qt===!0&&We.setGlobalState(w.clippingPlanes,d.state.camera)):d=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function Te(Q,N,Z,j){if(Q.visible===!1)return;if(Q.layers.test(N.layers)){if(Q.isGroup)Z=Q.renderOrder;else if(Q.isLOD)Q.autoUpdate===!0&&Q.update(N);else if(Q.isLight)d.pushLight(Q),Q.castShadow&&d.pushShadow(Q);else if(Q.isSprite){if(!Q.frustumCulled||mt.intersectsSprite(Q)){j&&se.setFromMatrixPosition(Q.matrixWorld).applyMatrix4(Pe);let Ce=ee.update(Q),Ve=Q.material;Ve.visible&&g.push(Q,Ce,Ve,Z,se.z,null)}}else if((Q.isMesh||Q.isLine||Q.isPoints)&&(!Q.frustumCulled||mt.intersectsObject(Q))){let Ce=ee.update(Q),Ve=Q.material;if(j&&(Q.boundingSphere!==void 0?(Q.boundingSphere===null&&Q.computeBoundingSphere(),se.copy(Q.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),se.copy(Ce.boundingSphere.center)),se.applyMatrix4(Q.matrixWorld).applyMatrix4(Pe)),Array.isArray(Ve)){let Ye=Ce.groups;for(let ct=0,ft=Ye.length;ct<ft;ct++){let Ie=Ye[ct],pt=Ve[Ie.materialIndex];pt&&pt.visible&&g.push(Q,Ce,pt,Z,se.z,Ie)}}else Ve.visible&&g.push(Q,Ce,Ve,Z,se.z,null)}}let ce=Q.children;for(let Ce=0,Ve=ce.length;Ce<Ve;Ce++)Te(ce[Ce],N,Z,j)}function qe(Q,N,Z,j){let X=Q.opaque,ce=Q.transmissive,Ce=Q.transparent;d.setupLightsView(Z),Qt===!0&&We.setGlobalState(w.clippingPlanes,Z),j&&Qe.viewport(Y.copy(j)),X.length>0&&ve(X,N,Z),ce.length>0&&ve(ce,N,Z),Ce.length>0&&ve(Ce,N,Z),Qe.buffers.depth.setTest(!0),Qe.buffers.depth.setMask(!0),Qe.buffers.color.setMask(!0),Qe.setPolygonOffset(!1)}function $(Q,N,Z,j){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[j.id]===void 0&&(d.state.transmissionRenderTarget[j.id]=new BA(1,1,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float")?_n:on,minFilter:Kn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:zt.workingColorSpace}));let ce=d.state.transmissionRenderTarget[j.id],Ce=j.viewport||Y;ce.setSize(Ce.z*w.transmissionResolutionScale,Ce.w*w.transmissionResolutionScale);let Ve=w.getRenderTarget(),Ye=w.getActiveCubeFace(),ct=w.getActiveMipmapLevel();w.setRenderTarget(ce),w.getClearColor(le),he=w.getClearAlpha(),he<1&&w.setClearColor(16777215,.5),w.clear(),Ue&&at.render(Z);let ft=w.toneMapping;w.toneMapping=Tn;let Ie=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),d.setupLightsView(j),Qt===!0&&We.setGlobalState(w.clippingPlanes,j),ve(Q,Z,j),Ne.updateMultisampleRenderTarget(ce),Ne.updateRenderTargetMipmap(ce),ae.has("WEBGL_multisampled_render_to_texture")===!1){let pt=!1;for(let xt=0,Ge=N.length;xt<Ge;xt++){let Et=N[xt],vt=Et.object,dt=Et.geometry,Ft=Et.material,It=Et.group;if(Ft.side===GA&&vt.layers.test(j.layers)){let Yt=Ft.side;Ft.side=yA,Ft.needsUpdate=!0,ye(vt,Z,j,dt,Ft,It),Ft.side=Yt,Ft.needsUpdate=!0,pt=!0}}pt===!0&&(Ne.updateMultisampleRenderTarget(ce),Ne.updateRenderTargetMipmap(ce))}w.setRenderTarget(Ve,Ye,ct),w.setClearColor(le,he),Ie!==void 0&&(j.viewport=Ie),w.toneMapping=ft}function ve(Q,N,Z){let j=N.isScene===!0?N.overrideMaterial:null;for(let X=0,ce=Q.length;X<ce;X++){let Ce=Q[X],Ve=Ce.object,Ye=Ce.geometry,ct=Ce.group,ft=Ce.material;ft.allowOverride===!0&&j!==null&&(ft=j),Ve.layers.test(Z.layers)&&ye(Ve,N,Z,Ye,ft,ct)}}function ye(Q,N,Z,j,X,ce){Q.onBeforeRender(w,N,Z,j,X,ce),Q.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,Q.matrixWorld),Q.normalMatrix.getNormalMatrix(Q.modelViewMatrix),X.onBeforeRender(w,N,Z,j,Q,ce),X.transparent===!0&&X.side===GA&&X.forceSinglePass===!1?(X.side=yA,X.needsUpdate=!0,w.renderBufferDirect(Z,N,j,X,Q,ce),X.side=bn,X.needsUpdate=!0,w.renderBufferDirect(Z,N,j,X,Q,ce),X.side=GA):w.renderBufferDirect(Z,N,j,X,Q,ce),Q.onAfterRender(w,N,Z,j,X,ce)}function be(Q,N,Z){N.isScene!==!0&&(N=Me);let j=ze.get(Q),X=d.state.lights,ce=d.state.shadowsArray,Ce=X.state.version,Ve=pe.getParameters(Q,X.state,ce,N,Z),Ye=pe.getProgramCacheKey(Ve),ct=j.programs;j.environment=Q.isMeshStandardMaterial?N.environment:null,j.fog=N.fog,j.envMap=(Q.isMeshStandardMaterial?gt:tt).get(Q.envMap||j.environment),j.envMapRotation=j.environment!==null&&Q.envMap===null?N.environmentRotation:Q.envMapRotation,ct===void 0&&(Q.addEventListener("dispose",B),ct=new Map,j.programs=ct);let ft=ct.get(Ye);if(ft!==void 0){if(j.currentProgram===ft&&j.lightsStateVersion===Ce)return Le(Q,Ve),ft}else Ve.uniforms=pe.getUniforms(Q),Q.onBeforeCompile(Ve,w),ft=pe.acquireProgram(Ve,Ye),ct.set(Ye,ft),j.uniforms=Ve.uniforms;let Ie=j.uniforms;return(!Q.isShaderMaterial&&!Q.isRawShaderMaterial||Q.clipping===!0)&&(Ie.clippingPlanes=We.uniform),Le(Q,Ve),j.needsLights=st(Q),j.lightsStateVersion=Ce,j.needsLights&&(Ie.ambientLightColor.value=X.state.ambient,Ie.lightProbe.value=X.state.probe,Ie.directionalLights.value=X.state.directional,Ie.directionalLightShadows.value=X.state.directionalShadow,Ie.spotLights.value=X.state.spot,Ie.spotLightShadows.value=X.state.spotShadow,Ie.rectAreaLights.value=X.state.rectArea,Ie.ltc_1.value=X.state.rectAreaLTC1,Ie.ltc_2.value=X.state.rectAreaLTC2,Ie.pointLights.value=X.state.point,Ie.pointLightShadows.value=X.state.pointShadow,Ie.hemisphereLights.value=X.state.hemi,Ie.directionalShadowMap.value=X.state.directionalShadowMap,Ie.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ie.spotShadowMap.value=X.state.spotShadowMap,Ie.spotLightMatrix.value=X.state.spotLightMatrix,Ie.spotLightMap.value=X.state.spotLightMap,Ie.pointShadowMap.value=X.state.pointShadowMap,Ie.pointShadowMatrix.value=X.state.pointShadowMatrix),j.currentProgram=ft,j.uniformsList=null,ft}function ue(Q){if(Q.uniformsList===null){let N=Q.currentProgram.getUniforms();Q.uniformsList=Ms.seqWithValue(N.seq,Q.uniforms)}return Q.uniformsList}function Le(Q,N){let Z=ze.get(Q);Z.outputColorSpace=N.outputColorSpace,Z.batching=N.batching,Z.batchingColor=N.batchingColor,Z.instancing=N.instancing,Z.instancingColor=N.instancingColor,Z.instancingMorph=N.instancingMorph,Z.skinning=N.skinning,Z.morphTargets=N.morphTargets,Z.morphNormals=N.morphNormals,Z.morphColors=N.morphColors,Z.morphTargetsCount=N.morphTargetsCount,Z.numClippingPlanes=N.numClippingPlanes,Z.numIntersection=N.numClipIntersection,Z.vertexAlphas=N.vertexAlphas,Z.vertexTangents=N.vertexTangents,Z.toneMapping=N.toneMapping}function Re(Q,N,Z,j,X){N.isScene!==!0&&(N=Me),Ne.resetTextureUnits();let ce=N.fog,Ce=j.isMeshStandardMaterial?N.environment:null,Ve=q===null?w.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:gi,Ye=(j.isMeshStandardMaterial?gt:tt).get(j.envMap||Ce),ct=j.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ft=!!Z.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ie=!!Z.morphAttributes.position,pt=!!Z.morphAttributes.normal,xt=!!Z.morphAttributes.color,Ge=Tn;j.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Ge=w.toneMapping);let Et=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,vt=Et!==void 0?Et.length:0,dt=ze.get(j),Ft=d.state.lights;if(Qt===!0&&(Ee===!0||Q!==I)){let EA=Q===I&&j.id===S;We.setState(j,Q,EA)}let It=!1;j.version===dt.__version?(dt.needsLights&&dt.lightsStateVersion!==Ft.state.version||dt.outputColorSpace!==Ve||X.isBatchedMesh&&dt.batching===!1||!X.isBatchedMesh&&dt.batching===!0||X.isBatchedMesh&&dt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&dt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&dt.instancing===!1||!X.isInstancedMesh&&dt.instancing===!0||X.isSkinnedMesh&&dt.skinning===!1||!X.isSkinnedMesh&&dt.skinning===!0||X.isInstancedMesh&&dt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&dt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&dt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&dt.instancingMorph===!1&&X.morphTexture!==null||dt.envMap!==Ye||j.fog===!0&&dt.fog!==ce||dt.numClippingPlanes!==void 0&&(dt.numClippingPlanes!==We.numPlanes||dt.numIntersection!==We.numIntersection)||dt.vertexAlphas!==ct||dt.vertexTangents!==ft||dt.morphTargets!==Ie||dt.morphNormals!==pt||dt.morphColors!==xt||dt.toneMapping!==Ge||dt.morphTargetsCount!==vt)&&(It=!0):(It=!0,dt.__version=j.version);let Yt=dt.currentProgram;It===!0&&(Yt=be(j,N,X));let bA=!1,cA=!1,ii=!1,Zt=Yt.getUniforms(),WA=dt.uniforms;if(Qe.useProgram(Yt.program)&&(bA=!0,cA=!0,ii=!0),j.id!==S&&(S=j.id,cA=!0),bA||I!==Q){Qe.buffers.depth.getReversed()&&Q.reversedDepth!==!0&&(Q._reversedDepth=!0,Q.updateProjectionMatrix()),Zt.setValue(U,"projectionMatrix",Q.projectionMatrix),Zt.setValue(U,"viewMatrix",Q.matrixWorldInverse);let SA=Zt.map.cameraPosition;SA!==void 0&&SA.setValue(U,je.setFromMatrixPosition(Q.matrixWorld)),ie.logarithmicDepthBuffer&&Zt.setValue(U,"logDepthBufFC",2/(Math.log(Q.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Zt.setValue(U,"isOrthographic",Q.isOrthographicCamera===!0),I!==Q&&(I=Q,cA=!0,ii=!0)}if(X.isSkinnedMesh){Zt.setOptional(U,X,"bindMatrix"),Zt.setOptional(U,X,"bindMatrixInverse");let EA=X.skeleton;EA&&(EA.boneTexture===null&&EA.computeBoneTexture(),Zt.setValue(U,"boneTexture",EA.boneTexture,Ne))}X.isBatchedMesh&&(Zt.setOptional(U,X,"batchingTexture"),Zt.setValue(U,"batchingTexture",X._matricesTexture,Ne),Zt.setOptional(U,X,"batchingIdTexture"),Zt.setValue(U,"batchingIdTexture",X._indirectTexture,Ne),Zt.setOptional(U,X,"batchingColorTexture"),X._colorsTexture!==null&&Zt.setValue(U,"batchingColorTexture",X._colorsTexture,Ne));let YA=Z.morphAttributes;if((YA.position!==void 0||YA.normal!==void 0||YA.color!==void 0)&&y.update(X,Z,Yt),(cA||dt.receiveShadow!==X.receiveShadow)&&(dt.receiveShadow=X.receiveShadow,Zt.setValue(U,"receiveShadow",X.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(WA.envMap.value=Ye,WA.flipEnvMap.value=Ye.isCubeTexture&&Ye.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&N.environment!==null&&(WA.envMapIntensity.value=N.environmentIntensity),cA&&(Zt.setValue(U,"toneMappingExposure",w.toneMappingExposure),dt.needsLights&&nt(WA,ii),ce&&j.fog===!0&&Be.refreshFogUniforms(WA,ce),Be.refreshMaterialUniforms(WA,j,fe,Fe,d.state.transmissionRenderTarget[Q.id]),Ms.upload(U,ue(dt),WA,Ne)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Ms.upload(U,ue(dt),WA,Ne),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Zt.setValue(U,"center",X.center),Zt.setValue(U,"modelViewMatrix",X.modelViewMatrix),Zt.setValue(U,"normalMatrix",X.normalMatrix),Zt.setValue(U,"modelMatrix",X.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let EA=j.uniformsGroups;for(let SA=0,Ha=EA.length;SA<Ha;SA++){let si=EA[SA];J.update(si,Yt),J.bind(si,Yt)}}return Yt}function nt(Q,N){Q.ambientLightColor.needsUpdate=N,Q.lightProbe.needsUpdate=N,Q.directionalLights.needsUpdate=N,Q.directionalLightShadows.needsUpdate=N,Q.pointLights.needsUpdate=N,Q.pointLightShadows.needsUpdate=N,Q.spotLights.needsUpdate=N,Q.spotLightShadows.needsUpdate=N,Q.rectAreaLights.needsUpdate=N,Q.hemisphereLights.needsUpdate=N}function st(Q){return Q.isMeshLambertMaterial||Q.isMeshToonMaterial||Q.isMeshPhongMaterial||Q.isMeshStandardMaterial||Q.isShadowMaterial||Q.isShaderMaterial&&Q.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(Q,N,Z){let j=ze.get(Q);j.__autoAllocateDepthBuffer=Q.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),ze.get(Q.texture).__webglTexture=N,ze.get(Q.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:Z,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(Q,N){let Z=ze.get(Q);Z.__webglFramebuffer=N,Z.__useDefaultFramebuffer=N===void 0};let lt=U.createFramebuffer();this.setRenderTarget=function(Q,N=0,Z=0){q=Q,D=N,W=Z;let j=!0,X=null,ce=!1,Ce=!1;if(Q){let Ye=ze.get(Q);if(Ye.__useDefaultFramebuffer!==void 0)Qe.bindFramebuffer(U.FRAMEBUFFER,null),j=!1;else if(Ye.__webglFramebuffer===void 0)Ne.setupRenderTarget(Q);else if(Ye.__hasExternalTextures)Ne.rebindTextures(Q,ze.get(Q.texture).__webglTexture,ze.get(Q.depthTexture).__webglTexture);else if(Q.depthBuffer){let Ie=Q.depthTexture;if(Ye.__boundDepthTexture!==Ie){if(Ie!==null&&ze.has(Ie)&&(Q.width!==Ie.image.width||Q.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ne.setupDepthRenderbuffer(Q)}}let ct=Q.texture;(ct.isData3DTexture||ct.isDataArrayTexture||ct.isCompressedArrayTexture)&&(Ce=!0);let ft=ze.get(Q).__webglFramebuffer;Q.isWebGLCubeRenderTarget?(Array.isArray(ft[N])?X=ft[N][Z]:X=ft[N],ce=!0):Q.samples>0&&Ne.useMultisampledRTT(Q)===!1?X=ze.get(Q).__webglMultisampledFramebuffer:Array.isArray(ft)?X=ft[Z]:X=ft,Y.copy(Q.viewport),te.copy(Q.scissor),re=Q.scissorTest}else Y.copy(Ke).multiplyScalar(fe).floor(),te.copy(wt).multiplyScalar(fe).floor(),re=yt;if(Z!==0&&(X=lt),Qe.bindFramebuffer(U.FRAMEBUFFER,X)&&j&&Qe.drawBuffers(Q,X),Qe.viewport(Y),Qe.scissor(te),Qe.setScissorTest(re),ce){let Ye=ze.get(Q.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,Ye.__webglTexture,Z)}else if(Ce){let Ye=N;for(let ct=0;ct<Q.textures.length;ct++){let ft=ze.get(Q.textures[ct]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+ct,ft.__webglTexture,Z,Ye)}}else if(Q!==null&&Z!==0){let Ye=ze.get(Q.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ye.__webglTexture,Z)}S=-1},this.readRenderTargetPixels=function(Q,N,Z,j,X,ce,Ce,Ve=0){if(!(Q&&Q.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ye=ze.get(Q).__webglFramebuffer;if(Q.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ye=Ye[Ce]),Ye){Qe.bindFramebuffer(U.FRAMEBUFFER,Ye);try{let ct=Q.textures[Ve],ft=ct.format,Ie=ct.type;if(!ie.textureFormatReadable(ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ie.textureTypeReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=Q.width-j&&Z>=0&&Z<=Q.height-X&&(Q.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ve),U.readPixels(N,Z,j,X,T.convert(ft),T.convert(Ie),ce))}finally{let ct=q!==null?ze.get(q).__webglFramebuffer:null;Qe.bindFramebuffer(U.FRAMEBUFFER,ct)}}},this.readRenderTargetPixelsAsync=async function(Q,N,Z,j,X,ce,Ce,Ve=0){if(!(Q&&Q.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ye=ze.get(Q).__webglFramebuffer;if(Q.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ye=Ye[Ce]),Ye)if(N>=0&&N<=Q.width-j&&Z>=0&&Z<=Q.height-X){Qe.bindFramebuffer(U.FRAMEBUFFER,Ye);let ct=Q.textures[Ve],ft=ct.format,Ie=ct.type;if(!ie.textureFormatReadable(ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ie.textureTypeReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,pt),U.bufferData(U.PIXEL_PACK_BUFFER,ce.byteLength,U.STREAM_READ),Q.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ve),U.readPixels(N,Z,j,X,T.convert(ft),T.convert(Ie),0);let xt=q!==null?ze.get(q).__webglFramebuffer:null;Qe.bindFramebuffer(U.FRAMEBUFFER,xt);let Ge=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await iu(U,Ge,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,pt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ce),U.deleteBuffer(pt),U.deleteSync(Ge),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(Q,N=null,Z=0){let j=Math.pow(2,-Z),X=Math.floor(Q.image.width*j),ce=Math.floor(Q.image.height*j),Ce=N!==null?N.x:0,Ve=N!==null?N.y:0;Ne.setTexture2D(Q,0),U.copyTexSubImage2D(U.TEXTURE_2D,Z,0,0,Ce,Ve,X,ce),Qe.unbindTexture()};let ut=U.createFramebuffer(),Mt=U.createFramebuffer();this.copyTextureToTexture=function(Q,N,Z=null,j=null,X=0,ce=null){ce===null&&(X!==0?(ns("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ce=X,X=0):ce=0);let Ce,Ve,Ye,ct,ft,Ie,pt,xt,Ge,Et=Q.isCompressedTexture?Q.mipmaps[ce]:Q.image;if(Z!==null)Ce=Z.max.x-Z.min.x,Ve=Z.max.y-Z.min.y,Ye=Z.isBox3?Z.max.z-Z.min.z:1,ct=Z.min.x,ft=Z.min.y,Ie=Z.isBox3?Z.min.z:0;else{let YA=Math.pow(2,-X);Ce=Math.floor(Et.width*YA),Ve=Math.floor(Et.height*YA),Q.isDataArrayTexture?Ye=Et.depth:Q.isData3DTexture?Ye=Math.floor(Et.depth*YA):Ye=1,ct=0,ft=0,Ie=0}j!==null?(pt=j.x,xt=j.y,Ge=j.z):(pt=0,xt=0,Ge=0);let vt=T.convert(N.format),dt=T.convert(N.type),Ft;N.isData3DTexture?(Ne.setTexture3D(N,0),Ft=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ne.setTexture2DArray(N,0),Ft=U.TEXTURE_2D_ARRAY):(Ne.setTexture2D(N,0),Ft=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);let It=U.getParameter(U.UNPACK_ROW_LENGTH),Yt=U.getParameter(U.UNPACK_IMAGE_HEIGHT),bA=U.getParameter(U.UNPACK_SKIP_PIXELS),cA=U.getParameter(U.UNPACK_SKIP_ROWS),ii=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Et.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Et.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,ct),U.pixelStorei(U.UNPACK_SKIP_ROWS,ft),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ie);let Zt=Q.isDataArrayTexture||Q.isData3DTexture,WA=N.isDataArrayTexture||N.isData3DTexture;if(Q.isDepthTexture){let YA=ze.get(Q),EA=ze.get(N),SA=ze.get(YA.__renderTarget),Ha=ze.get(EA.__renderTarget);Qe.bindFramebuffer(U.READ_FRAMEBUFFER,SA.__webglFramebuffer),Qe.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ha.__webglFramebuffer);for(let si=0;si<Ye;si++)Zt&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ze.get(Q).__webglTexture,X,Ie+si),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ze.get(N).__webglTexture,ce,Ge+si)),U.blitFramebuffer(ct,ft,Ce,Ve,pt,xt,Ce,Ve,U.DEPTH_BUFFER_BIT,U.NEAREST);Qe.bindFramebuffer(U.READ_FRAMEBUFFER,null),Qe.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(X!==0||Q.isRenderTargetTexture||ze.has(Q)){let YA=ze.get(Q),EA=ze.get(N);Qe.bindFramebuffer(U.READ_FRAMEBUFFER,ut),Qe.bindFramebuffer(U.DRAW_FRAMEBUFFER,Mt);for(let SA=0;SA<Ye;SA++)Zt?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,YA.__webglTexture,X,Ie+SA):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,YA.__webglTexture,X),WA?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,EA.__webglTexture,ce,Ge+SA):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,EA.__webglTexture,ce),X!==0?U.blitFramebuffer(ct,ft,Ce,Ve,pt,xt,Ce,Ve,U.COLOR_BUFFER_BIT,U.NEAREST):WA?U.copyTexSubImage3D(Ft,ce,pt,xt,Ge+SA,ct,ft,Ce,Ve):U.copyTexSubImage2D(Ft,ce,pt,xt,ct,ft,Ce,Ve);Qe.bindFramebuffer(U.READ_FRAMEBUFFER,null),Qe.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else WA?Q.isDataTexture||Q.isData3DTexture?U.texSubImage3D(Ft,ce,pt,xt,Ge,Ce,Ve,Ye,vt,dt,Et.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(Ft,ce,pt,xt,Ge,Ce,Ve,Ye,vt,Et.data):U.texSubImage3D(Ft,ce,pt,xt,Ge,Ce,Ve,Ye,vt,dt,Et):Q.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ce,pt,xt,Ce,Ve,vt,dt,Et.data):Q.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ce,pt,xt,Et.width,Et.height,vt,Et.data):U.texSubImage2D(U.TEXTURE_2D,ce,pt,xt,Ce,Ve,vt,dt,Et);U.pixelStorei(U.UNPACK_ROW_LENGTH,It),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Yt),U.pixelStorei(U.UNPACK_SKIP_PIXELS,bA),U.pixelStorei(U.UNPACK_SKIP_ROWS,cA),U.pixelStorei(U.UNPACK_SKIP_IMAGES,ii),ce===0&&N.generateMipmaps&&U.generateMipmap(Ft),Qe.unbindTexture()},this.initRenderTarget=function(Q){ze.get(Q).__webglFramebuffer===void 0&&Ne.setupRenderTarget(Q)},this.initTexture=function(Q){Q.isCubeTexture?Ne.setTextureCube(Q,0):Q.isData3DTexture?Ne.setTexture3D(Q,0):Q.isDataArrayTexture||Q.isCompressedArrayTexture?Ne.setTexture2DArray(Q,0):Ne.setTexture2D(Q,0),Qe.unbindTexture()},this.resetState=function(){D=0,W=0,q=null,Qe.reset(),C.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=zt._getDrawingBufferColorSpace(e),t.unpackColorSpace=zt._getUnpackColorSpace()}};function Xu(n,e,t,A,i){let s=new BA(1,1,{depthBuffer:!1,format:dr,minFilter:PA,magFilter:PA}),r=new Hn,o=new $t({uniforms:{heightMap:{value:t},pxSize:A,extent:i,blend:{value:1}},depthTest:!1,depthWrite:!1,transparent:!0,vertexShader:"varying vec2 uv0;void main(){uv0=uv; gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
  }`});r.add(new kt(new NA(2,2),o));let a=[[-7,1],[-5,-5],[-3,7],[-1,-1],[1,5],[3,-7],[5,3],[7,-3]].map(([f,u])=>[f/16,u/16]),l=new LA({colorWrite:!1});function c(f){o.uniforms.blend.value=1/(f+1),n.setRenderTarget(s),n.autoClear=f===0,n.render(r,e),n.autoClear=!0}return{texture:s.texture,render(f,u,h,p){let{width:m,height:g}=h;s.setSize(m,g);let d=u.projectionMatrix.elements,b=d[12],x=d[13];if(p){let L=n.shadowMap.autoUpdate;n.shadowMap.autoUpdate=!1,f.overrideMaterial=l;for(let D=0;D<a.length;D++)d[12]=b+2*a[D][0]/m,d[13]=x+2*a[D][1]/g,n.setRenderTarget(h),n.render(f,u),c(D);d[12]=b,d[13]=x,f.overrideMaterial=null,n.shadowMap.autoUpdate=L}n.setRenderTarget(h);let w=u.layers.mask;u.layers.enable(1),n.render(f,u),u.layers.mask=w,p||c(0)}}}var Vu=`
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
 }`,Ou=`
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
  }`,Wu=`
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
`;var Qr=.612,E1=2.5*Qr,{abs:Ti,sin:Dn,cos:Fi,max:Rn,min:Ba,sqrt:Q1}=Math;function v1(n,e,t){let A=Rn(t-Ti(n-e),0);return Ba(n,e)-A*A/(4*t)}function Ca(n,e,t){return Q1(Rn(n,0)**2+Rn(e,0)**2)+Ba(Rn(n,e),0)-t}function y1(n,e,t,A,i,s,r,o,a,l){for(let c=0;c<e;c++){let f=i+o*c,u=Rn(-2.5,Ba(2.5,Math.round(f/Qr+.5)-.5)),h=f-u*Qr,p=Ti(h),m=Ti(f)-E1,g=.304+.0035*Fi(9*u),d=.0012*Dn(23*f)+8e-4*Dn(56*f+1)+5e-4*Fi(131*f),b=.0018*Dn(f*33)+.0013*Fi(f*63),x=.0036*(1+Fi(2*Math.PI*f/Qr)),w=.008*(.5+.5*Dn(148*f+Dn(23*f)))**7*(.65+.35*Fi(48*f));for(let L=0;L<t;L++){let D=s+a*L,W=.047*Rn(0,1-Rn(0,D-.01)/.069)**3,q=.07+.006*Dn((D-.108)*14)+.002*Fi(8*u)+W,S=Ti(h+.0015*Dn(31*D+2*u))-.019-W*.21,I=D-g+.056,Y=Ti(D-.088-d+x+w*.5)-.014-w*.5,te=Ti(D-.201+b+x*.61+w*.28)-.012-w*.28;for(let re=0;re<A;re++){let le=Ti(r+l*re),he=Ca(S,le-.022-W*.21,q-.019),ge=Ca(he+.056,I,.056),Fe=Ba(Ca(Y,le-.017,.034),Ca(te,le-.016,.032)),fe=v1(ge,Rn(Fe,m),.029);n[c+e*(L+t*re)]=Rn(.006-D,fe+d*.63)}}}}function Yu(){let r=-1.6829999999999998,o=-.015,a=-32*.009/2,l=new Float32Array(307*47*33);y1(l,307,47,33,r,o,a,.011,.0073,.009);let c=new Int32Array(l.length),f=[],u=[],h=[1,307,307*47],p=[0,1,307,308,307*47,307*47+1,307*47+307,307*47+307+1];for(let d=0;d<32;d++)for(let b=0;b<46;b++)for(let x=0;x<306;x++){let w=x+307*(b+47*d),L=0;for(let Y=0;Y<8;Y++)l[w+p[Y]]<0&&(L|=1<<Y);if(!L||L===255)continue;let D=0,W=0,q=0,S=0;for(let Y=0;Y<7;Y++)for(let te=0;te<3;te++){let re=1<<te;if(Y&re)continue;let le=w+p[Y],he=l[le],ge=l[le+h[te]];if(he<0==ge<0)continue;let Fe=he/(he-ge);D+=(Y&1)+(te===0?Fe:0),W+=(Y>>1&1)+(te===1?Fe:0),q+=(Y>>2)+(te===2?Fe:0),S++}let I=c[w]=f.length/3;f.push(r+.011*(x+D/S),o+.0073*(b+W/S),a+.009*(d+q/S));for(let Y=0;Y<3;Y++){if(l[w]<0==l[w+h[Y]]<0)continue;let te=h[(Y+1)%3],re=h[(Y+2)%3],le=c[w-te],he=c[w-te-re],ge=c[w-re];L&1?u.push(I,le,he,I,he,ge):u.push(I,ge,he,I,he,le)}}let m=new Float32Array(f.length/3*2);for(let d=0;d<f.length;d+=3)m[d/3*2]=f[d],m[d/3*2+1]=f[d+1];let g=new Jt;return g.setAttribute("uv",new Gt(m,2)),g.setAttribute("position",new Pt(f,3)),g.setIndex(u),g.computeVertexNormals(),g}function x1(){let n=document.createElement("canvas");n.width=4096,n.height=512;let e=n.getContext("2d");e.fillStyle="black",e.fillRect(0,0,n.width,n.height),e.translate(2048,512),e.scale(4096/3.6,-512/.45),e.lineJoin="round",e.lineCap="round";function t(i,s,r){e.save(),e.translate(i*Qr,.14);let o=new qA(s.map(([l,c])=>new k(l*.156,c*.082,0))),a=o.getPoint(0);e.strokeStyle="white";for(let l=1;l<=72;l++){let c=l/72,f=o.getPoint(c);e.lineWidth=r*(.67+.29*Dn(Math.PI*c)**.38+.059*Fi(23*c)+.028*Dn(117*c)),e.beginPath(),e.moveTo(a.x,a.y),e.lineTo(f.x,f.y),e.stroke(),a=f}e.restore()}t(-1,[[.54,.41],[.67,.78],[.27,.89],[-.32,.55],[-.6,-.18],[-.54,-.67],[-.23,-.81],[.28,-.63],[.64,-.28]],.035),t(0,[[-.89,-.86],[-.58,.3],[-.36,.89],[-.22,.27],[-.06,-.41],[.32,.27],[.82,.87],[.7,-.11],[.62,-.8]],.032),t(1,[[-.42,.85],[-.58,.04],[-.57,-.58],[-.3,-.78],[.08,-.61],[.46,.19],[.68,.88],[.53,-.22],[.51,-.72],[.69,-.66]],.036),t(-2,[[.02,-.71],[-.53,.19],[-.44,.59],[-.18,.61],[0,.27],[.36,.69],[.57,.47],[.49,.06],[-.03,-.76]],.023),t(2,[[-.48,-.69],[.12,.8],[.31,-.65],[-.61,.25],[.65,.34],[-.53,-.63]],.021);for(let i of[-2,2])for(let s of[-1,1])t(i,[[s*.79,.25],[s*.99,.48]],.014),t(i,[[s*.82,-.22],[s*1.04,-.31]],.012);let A=new Cn(n);return A.anisotropy=4,A}function Ju(){let n;return e=>{n??=x1(),e.uniforms.paintMask={value:n},e.vertexShader=`varying vec2 fencePoint;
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
  `)}}var ku=new zA,Ta=new k,Es=class extends lr{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],A=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(A),this.setAttribute("position",new Pt(e,3)),this.setAttribute("uv",new Pt(t,2))}applyMatrix4(e){let t=this.attributes.instanceStart,A=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),A.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let A=new Zn(t,6,1);return this.setAttribute("instanceStart",new HA(A,3,0)),this.setAttribute("instanceEnd",new HA(A,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let A=new Zn(t,6,1);return this.setAttribute("instanceColorStart",new HA(A,3,0)),this.setAttribute("instanceColorEnd",new HA(A,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new sr(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zA);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),ku.setFromBufferAttribute(t),this.boundingBox.union(ku))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fn),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let A=this.boundingSphere.center;this.boundingBox.getCenter(A);let i=0;for(let s=0,r=e.count;s<r;s++)Ta.fromBufferAttribute(e,s),i=Math.max(i,A.distanceToSquared(Ta)),Ta.fromBufferAttribute(t,s),i=Math.max(i,A.distanceToSquared(Ta));this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}};Ze.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Oe(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};xA.line={uniforms:wr.merge([Ze.common,Ze.fog,Ze.line]),vertexShader:`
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
		`};var Qs=class extends $t{constructor(e){super({type:"LineMaterial",uniforms:wr.clone(xA.line.uniforms),vertexShader:xA.line.vertexShader,fragmentShader:xA.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var dc=new Xt,Hu=new k,qu=new k,oA=new Xt,aA=new Xt,gn=new Xt,gc=new k,pc=new Wt,lA=new cr,Gu=new k,Fa=new zA,Da=new fn,pn=new Xt,mn,Di;function Zu(n,e,t){return pn.set(0,0,-e,1).applyMatrix4(n.projectionMatrix),pn.multiplyScalar(1/pn.w),pn.x=Di/t.width,pn.y=Di/t.height,pn.applyMatrix4(n.projectionMatrixInverse),pn.multiplyScalar(1/pn.w),Math.abs(Math.max(pn.x,pn.y))}function I1(n,e){let t=n.matrixWorld,A=n.geometry,i=A.attributes.instanceStart,s=A.attributes.instanceEnd,r=Math.min(A.instanceCount,i.count);for(let o=0,a=r;o<a;o++){lA.start.fromBufferAttribute(i,o),lA.end.fromBufferAttribute(s,o),lA.applyMatrix4(t);let l=new k,c=new k;mn.distanceSqToSegment(lA.start,lA.end,c,l),c.distanceTo(l)<Di*.5&&e.push({point:c,pointOnLine:l,distance:mn.origin.distanceTo(c),object:n,face:null,faceIndex:o,uv:null,uv1:null})}}function b1(n,e,t){let A=e.projectionMatrix,s=n.material.resolution,r=n.matrixWorld,o=n.geometry,a=o.attributes.instanceStart,l=o.attributes.instanceEnd,c=Math.min(o.instanceCount,a.count),f=-e.near;mn.at(1,gn),gn.w=1,gn.applyMatrix4(e.matrixWorldInverse),gn.applyMatrix4(A),gn.multiplyScalar(1/gn.w),gn.x*=s.x/2,gn.y*=s.y/2,gn.z=0,gc.copy(gn),pc.multiplyMatrices(e.matrixWorldInverse,r);for(let u=0,h=c;u<h;u++){if(oA.fromBufferAttribute(a,u),aA.fromBufferAttribute(l,u),oA.w=1,aA.w=1,oA.applyMatrix4(pc),aA.applyMatrix4(pc),oA.z>f&&aA.z>f)continue;if(oA.z>f){let x=oA.z-aA.z,w=(oA.z-f)/x;oA.lerp(aA,w)}else if(aA.z>f){let x=aA.z-oA.z,w=(aA.z-f)/x;aA.lerp(oA,w)}oA.applyMatrix4(A),aA.applyMatrix4(A),oA.multiplyScalar(1/oA.w),aA.multiplyScalar(1/aA.w),oA.x*=s.x/2,oA.y*=s.y/2,aA.x*=s.x/2,aA.y*=s.y/2,lA.start.copy(oA),lA.start.z=0,lA.end.copy(aA),lA.end.z=0;let m=lA.closestPointToPointParameter(gc,!0);lA.at(m,Gu);let g=gA.lerp(oA.z,aA.z,m),d=g>=-1&&g<=1,b=gc.distanceTo(Gu)<Di*.5;if(d&&b){lA.start.fromBufferAttribute(a,u),lA.end.fromBufferAttribute(l,u),lA.start.applyMatrix4(r),lA.end.applyMatrix4(r);let x=new k,w=new k;mn.distanceSqToSegment(lA.start,lA.end,w,x),t.push({point:w,pointOnLine:x,distance:mn.origin.distanceTo(w),object:n,face:null,faceIndex:u,uv:null,uv1:null})}}}var Ra=class extends kt{constructor(e=new Es,t=new Qs({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,A=e.attributes.instanceEnd,i=new Float32Array(2*t.count);for(let r=0,o=0,a=t.count;r<a;r++,o+=2)Hu.fromBufferAttribute(t,r),qu.fromBufferAttribute(A,r),i[o]=o===0?0:i[o-1],i[o+1]=i[o]+Hu.distanceTo(qu);let s=new Zn(i,2,1);return e.setAttribute("instanceDistanceStart",new HA(s,1,0)),e.setAttribute("instanceDistanceEnd",new HA(s,1,1)),this}raycast(e,t){let A=this.material.worldUnits,i=e.camera;i===null&&!A&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let s=e.params.Line2!==void 0&&e.params.Line2.threshold||0;mn=e.ray;let r=this.matrixWorld,o=this.geometry,a=this.material;Di=a.linewidth+s,o.boundingSphere===null&&o.computeBoundingSphere(),Da.copy(o.boundingSphere).applyMatrix4(r);let l;if(A)l=Di*.5;else{let f=Math.max(i.near,Da.distanceToPoint(mn.origin));l=Zu(i,f,a.resolution)}if(Da.radius+=l,mn.intersectsSphere(Da)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),Fa.copy(o.boundingBox).applyMatrix4(r);let c;if(A)c=Di*.5;else{let f=Math.max(i.near,Fa.distanceToPoint(mn.origin));c=Zu(i,f,a.resolution)}Fa.expandByScalar(c),mn.intersectsBox(Fa)!==!1&&(A?I1(this,t):b1(this,i,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(dc),this.material.uniforms.resolution.value.set(dc.z,dc.w))}};var vr=new k;function KA(n,e,t,A,i,s){let r=2*Math.PI*i/4,o=Math.max(s-2*i,0),a=Math.PI/4;vr.copy(e),vr[A]=0,vr.normalize();let l=.5*r/(r+o),c=1-vr.angleTo(n)/a;return Math.sign(vr[t])===1?c*l:o/(r+o)+l+l*(1-c)}var za=class n extends un{constructor(e=1,t=1,A=1,i=2,s=.1){let r=i*2+1;if(s=Math.min(e/2,t/2,A/2,s),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:A,segments:i,radius:s},r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new k,l=new k,c=new k(e,t,A).divideScalar(2).subScalar(s),f=this.attributes.position.array,u=this.attributes.normal.array,h=this.attributes.uv.array,p=f.length/6,m=new k,g=.5/r;for(let d=0,b=0;d<f.length;d+=3,b+=2)switch(a.fromArray(f,d),l.copy(a),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),f[d+0]=c.x*Math.sign(a.x)+l.x*s,f[d+1]=c.y*Math.sign(a.y)+l.y*s,f[d+2]=c.z*Math.sign(a.z)+l.z*s,u[d+0]=l.x,u[d+1]=l.y,u[d+2]=l.z,Math.floor(d/p)){case 0:m.set(1,0,0),h[b+0]=KA(m,l,"z","y",s,A),h[b+1]=1-KA(m,l,"y","z",s,t);break;case 1:m.set(-1,0,0),h[b+0]=1-KA(m,l,"z","y",s,A),h[b+1]=1-KA(m,l,"y","z",s,t);break;case 2:m.set(0,1,0),h[b+0]=1-KA(m,l,"x","z",s,e),h[b+1]=KA(m,l,"z","x",s,A);break;case 3:m.set(0,-1,0),h[b+0]=1-KA(m,l,"x","z",s,e),h[b+1]=1-KA(m,l,"z","x",s,A);break;case 4:m.set(0,0,1),h[b+0]=1-KA(m,l,"x","y",s,e),h[b+1]=1-KA(m,l,"y","x",s,t);break;case 5:m.set(0,0,-1),h[b+0]=KA(m,l,"x","y",s,e),h[b+1]=1-KA(m,l,"y","x",s,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};function ju(n,e=!1){let t=n[0].index!==null,A=new Set(Object.keys(n[0].attributes)),i=new Set(Object.keys(n[0].morphAttributes)),s={},r={},o=n[0].morphTargetsRelative,a=new Jt,l=0;for(let c=0;c<n.length;++c){let f=n[c],u=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in f.attributes){if(!A.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;s[h]===void 0&&(s[h]=[]),s[h].push(f.attributes[h]),u++}if(u!==A.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in f.morphAttributes){if(!i.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;r[h]===void 0&&(r[h]=[]),r[h].push(f.morphAttributes[h])}if(e){let h;if(t)h=f.index.count;else if(f.attributes.position!==void 0)h=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;a.addGroup(l,h,c),l+=h}}if(t){let c=0,f=[];for(let u=0;u<n.length;++u){let h=n[u].index;for(let p=0;p<h.count;++p)f.push(h.getX(p)+c);c+=n[u].attributes.position.count}a.setIndex(f)}for(let c in s){let f=Ku(s[c]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;a.setAttribute(c,f)}for(let c in r){let f=r[c][0].length;if(f===0)break;a.morphAttributes=a.morphAttributes||{},a.morphAttributes[c]=[];for(let u=0;u<f;++u){let h=[];for(let m=0;m<r[c].length;++m)h.push(r[c][m][u]);let p=Ku(h);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;a.morphAttributes[c].push(p)}}return a}function Ku(n){let e,t,A,i=-1,s=0;for(let l=0;l<n.length;++l){let c=n[l];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(A===void 0&&(A=c.normalized),A!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=c.gpuType),i!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*t}let r=new e(s),o=new Gt(r,t,A),a=0;for(let l=0;l<n.length;++l){let c=n[l];if(c.isInterleavedBufferAttribute){let f=a/t;for(let u=0,h=c.count;u<h;u++)for(let p=0;p<t;p++){let m=c.getComponent(u,p);o.setComponent(u+f,p,m)}}else r.set(c.array,a);a+=c.count*t}return i!==void 0&&(o.gpuType=i),o}var ke=Math.PI,wA=(...n)=>new k(...n),iA=16776954,rt=16777215,Rt=15922422,rA=13555163,Dt=4409685,mc=11715017,Ot=9543078,IA=11195622,mA=16706221,La=16699067,ys=16629969,xs=15189728,FA=10866617,$u=11521689,vs=7518883,sA=16419196,_u={photography:["photography","paris","nyc","rome","tokyo","beijing","balloon"],hk:["hk","boc","ridge","studio","water","ding","ferry"],pit:["pit","mall","gates","grove","fence","skywalk","pausch","bridge"],to:["to","city","cn","maples","ttc"]},P1=n=>Object.keys(_u).find(e=>_u[e].includes(n))||n,Mc={hk:IA,pit:mA,to:La,jewelry:ys,reading:xs,photography:FA,podcast:16761228};function eh(n,e,t){let A=[.35,.05,.46,.18,.53][e],i=new Bt(n).lerp(new Bt(rt),e===t?.55:A);return i.terrace=e,[e%2?16053492:rt,i]}var oe=(n,e=rt)=>[e,n];function He(n,e=0,t=0,A=0,i=0){let s=new xn;return n.add(s),s.position.set(e,t,A),s.rotation.y=i,s}function St(n,...e){let t=He(n,...e);return t.userData.moving=!0,t}var vc=Xi.map(n=>n.colors.map(e=>new Bt(e))),yc={value:vc[0]},th={value:2,set(n){this.value=n,yc.value=vc[n-11]||vc[0]}},Ah={value:new k},C1={fffefa:16775913,ffffff:16776168,f2f4f6:14084589,ced5db:10205905,434955:1651530,b2c1c9:4684962,"919da6":3234161,aad4e6:6926550,feeaad:16760921,fecebb:16768682,fdc0d1:16284253,e7c6e0:8234188,a5cfb9:4621968,afce99:11122008,"72baa3":3246464,fa897c:15029037,b7d491:10599023,add19a:9481586,efd7a2:16372360,"99bed1":4814489,fba792:14575163,"6eab9d":3303291,"575e76":2706019,"84a9c6":5281218,c74e50:13053731,fdd358:16761674,f4b834:14644001,"87bbcf":4553368,"79afc8":3701658,"5091af":2381687,"87bac9":9155786,"547ca9":4618139,"9ad6c1":5743247,"87c6e2":4290967,d59a70:11888184,ffdfad:16760936,"633b34":5911594,ffba93:16755337,ffb345:16755211,ffced0:9879499,e67358:2522535,e5d7ed:12246244,"6677ac":15160876,"9dcfdc":5416909,ff9286:15297091,"2e6574":1655893,"417d84":3040898,"1d4352":1258567,"568a97":5150142,336579:3171462,"83b6be":7713487,"42787c":2117223,"3669aa":2316989,ffdfce:13754851,ffecdd:15068648,ffdaca:16774357,"7a5167":1919077,"80a5ac":2318712,"9a90a9":4286873,"739fa6":3569286,e95854:14825255},B1=new LA;function Lt(n,e,t,A,i,s){let r=new kt(e,B1);return r.userData.tones=Array.isArray(t)?t:[t,t],r.position.set(A,i,s),n.add(r),r}var _=(n,e,t,A,i,s,r,o=rt,a=0)=>Lt(n,a?new za(i,s,r,1,a):new un(i,s,r),o,e,t,A),Se=(n,e,t,A,i,s,r=rt,o=i,a=18)=>Lt(n,new mi(o,i,s,a),r,e,t,A),et=(n,e,t,A,i,s,r,o=rt,a=14)=>{let l=Lt(n,new ir(1,a,Math.max(8,a*.7|0)),o,e,t,A);return l.scale.set(i,s,r),l},ht=(n,e,t,A,i=rt,s=8)=>{let r=wA(...e),o=wA(...t),a=o.clone().sub(r),l=Se(n,...r.lerp(o,.5).toArray(),A,a.length(),i,A,s);return l.quaternion.setFromUnitVectors(wA(0,1,0),a.normalize()),l};function Vt(n,e,t,A=rt,i=28){return Lt(n,new Ei(new qA(e.map(s=>wA(...s))),i,t,7,!1),A,0,0,0)}function jA(n,e,t,A,i,s,r,o=.018){let a=new nA(e,{depth:t,curveSegments:10,bevelEnabled:o>0,bevelSegments:2,bevelSize:o,bevelThickness:o});return a.rotateX(-ke/2),Lt(n,a,r,A,i,s)}function Ri(n,e,t,A,i,s,r=48){return Lt(n,new fs(e.map(o=>new Oe(...o)),r),s,t,A,i)}function ei(n,e,t){let A=Array.from({length:120},(i,s)=>{let r=s/120*ke*2,o=1+.068*Math.cos(3*r+t)+.037*Math.sin(5*r-t)+.02*Math.sin(7*r+t);return new Oe(Math.cos(r)*o*n,Math.sin(r)*o*e)});return new jt(A)}function At(n){return n.userData.level=-1,n}function MA(n){return n.userData.level=1,n}function TA(n,e){(n.userData.strokes??=[]).push(e)}function VA(n,e,t,A,i){At(ht(n,e,t,A,i)),TA(n,[e,t])}var wc=new Qs({color:new Bt().setScalar(-16),opacity:.8,transparent:!0,blending:rn,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1.5,polygonOffsetUnits:-4});function T1(n,e,t,A,i,s,r){let o=At(He(n,e,0,t));MA(jA(n,ei(A,i,s),.71,e,-.71,t,rt,0));for(let a=0;a<5;a++){let l=1-.022*a;jA(o,ei(A*l,i*l,s),.137,0,-.164-a*.176,0,eh(r,a,4),.018)}return o}function Ec(n,e,t,A,i,s,r,o,a=rt){for(let l of[s,Math.ceil(s/2)]){let c=r*s/l,f=(l===s?At:MA)(He(n,e,t,A+(c-r)/2));for(let u=0;u<l;u++){let h=(l-u)*o*s/l;_(f,0,h*.5,c*u,i,h,c+.003,a,.009)}}}function yr(n,e,t,A=.95,i=0,s=0){let r=He(n,e,i,t,s*2.1);Se(r,0,.28*A,0,A*.032,A*.56,11775658,A*.022,9);let o=oe([$u,9358230,FA,10082224,16761813][s%5],s%5===4?16379630:14871013);return s%3===1?et(r,0,A*.685,0,.185*A,.415*A,.185*A,o,28):(MA(et(r,0,A*.69,0,.312*A,.34*A,.312*A,o,32)),At(et(r,0,A*.69,0,.296*A,.323*A,.26*A,o)),At(et(r,-.18*A,A*.6,0,.175*A,.194*A,.169*A,o)),At(et(r,.158*A,A*.62,.074*A,.183*A,.213*A,.175*A,o))),r}function zi(n,e,t,A=0,i=.38,s=mA,r=.32){let o=He(n,e,A,t,r);o.scale.setScalar(i),ht(o,[-.05,.5,0],[-.12,.05,.12],.057,Ot),ht(o,[.05,.5,0],[.1,.05,-.16],.053,Ot),Se(o,0,.542,0,.155,.43,oe(s,rA),.117,10),et(o,0,.883,0,.129,.141,.128,Rt),et(o,0,.94,-.025,.136,.11,.124,8884377)}var Ua=16/3,$n=2*ke;function F1(n,e,t){return gA.clamp(.36+.5*((n??e)-e)/(t-e),0,1)}function D1(n,e,t){let A=gA.damp(n,e,12,Math.min(.05,t));return Math.abs(e-A)<.002?e:A}function Na(n,e,t,A,i,s){if(e!=null){let r=D1(n.progress,F1(e,t,A),i);return r!==n.progress&&(n.returning=r<n.progress),n.phase=null,r}return n.phase??=Math.acos(1-2*n.progress)*(n.returning?-1:1),n.phase+=Math.min(i,.1)*$n/(s==="hk"?8.6:11.2),.5-.5*Math.cos(n.phase)}function xr(n,...e){let t=St(n,...e);return t.userData.decoration=!0,t.visible=!1,t}function Qc(n,e,t,A,i){let s=xr(n,e,t,A),r=new jt;r.moveTo(0,1);for(let[a,l]of[[.78,0],[0,-1],[-.78,0],[0,1]])r.quadraticCurveTo(0,0,a,l);let o=Lt(s,new nA(r,{depth:.026,bevelEnabled:!1,curveSegments:6}),oe(16775358),0,0,0);return o.rotation.x=-.48,(a,l)=>{let c=a*Math.sin(ke*Math.min(1,Math.max(0,l)))**2;s.visible=c>.02,s.scale.setScalar(1e-4+i*c),s.rotation.z=.38*(l-.5)}}function R1(n,e,t){let A=new Map,i=new Map;function s(o,a,l,c=0){o.userData.moving&&(a=o,l=new Wt);for(let f of o.userData.strokes??[]){i.has(a)||i.set(a,[]);let u=f.map(h=>wA(...h).applyMatrix4(l).toArray());for(let h=1;h<u.length;h++)i.get(a).push(...u[h-1],...u[h])}for(let f of[...o.children]){f.updateMatrix();let u=l.clone().multiply(f.matrix),h=f.userData.level??c;if(!f.isMesh){s(f,a,u,h);continue}let p=f.geometry;p.index&&(p=p.toNonIndexed()),p.applyMatrix4(u),e.finish?f.userData.mural||p.setAttribute("uv",new Gt(new Float32Array(p.attributes.position.count*2),2)):p.deleteAttribute("uv");for(let[m,g]of f.userData.tones.entries()){let d=new Float32Array(p.attributes.position.count*3),b=new Bt(g);if(m){let x=Uc(e.id,b,g);p.setAttribute("printRole",new Gt(new Uint8Array(p.attributes.position.count).fill(x),1));let w=[16761761,14786168,16764077,16759443,16746362,1667161].includes(b.getHex())||e.id==="beijing"&&[2315425,1587566,4159674].includes(b.getHex());p.setAttribute("naturalInk",new Gt(new Float32Array(p.attributes.position.count).fill(w?1:0),1))}m||b.setScalar(b.r*.2126+b.g*.7152+b.b*.0722);for(let x=0;x<d.length;x+=3)b.toArray(d,x);if(m){let x=new Bt(C1[b.getHexString()]??b),w=new Float32Array(d.length);for(let L=0;L<d.length;L+=3)x.toArray(w,L);p.setAttribute("pigment",new Gt(w,3))}p.setAttribute(m?"tint":"color",new Gt(d,3))}A.has(a)||A.set(a,[]),A.get(a).push({geom:p,detail:h}),o.remove(f)}}s(n,n,new Wt);for(let[o,a]of i){let l=new Ra(new Es().setPositions(a),wc);l.layers.set(1),l.onBeforeRender=c=>{let{width:f,height:u}=c.getRenderTarget();wc.resolution.set(f,u),wc.linewidth=2.08},l.userData.item=e,l.userData.drawOutline=c=>l.visible=c,l.visible=!1,o.add(l),t.push(l)}let r=new Qi({vertexColors:!0});r.customProgramCacheKey=()=>e.finish?e.id:e.id==="route"?"rail":"district",r.onBeforeCompile=o=>{o.uniforms.highlight=e.shade,o.uniforms.brush=th,o.uniforms.printColors=yc,o.fragmentShader=`varying float vNatural;uniform float highlight;
`+o.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.a=.8-.775*highlight;`),o.vertexShader=`attribute float naturalInk;varying float vNatural;attribute vec3 tint,pigment; uniform float highlight,brush;
`+o.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
vNatural=naturalInk;vColor.xyz=mix(color,mix(tint,pigment,brush==0.?1.:0.),highlight);`),e.id!=="route"&&(o.fragmentShader=o.fragmentShader.replace(".775*highlight;","(.63+.169*vNatural)*highlight;")),e.id==="route"&&(o.uniforms.linked=Ah,o.vertexShader=`varying float railX;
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
`+Vu+`
#include <tonemapping_fragment>`),e.finish?.(o)};for(let[o,a]of A){a.sort((m,g)=>m.detail-g.detail);let l=ju(a.map(m=>m.geom)),c=new kt(l,r),f=0,u=0;for(let{geom:m,detail:g}of a)g<0&&(f+=m.attributes.position.count),g<=0&&(u+=m.attributes.position.count);let h=l.attributes.position.count;(f||u!==h)&&(c.userData.drawOutline=m=>l.setDrawRange(m?f:0,m?h-f:u),c.userData.drawOutline(!1));let p=!1;for(let m=o;m;m=m.parent)if(m.userData.decoration){p=!0;break}c.castShadow=c.receiveShadow=!p,c.userData.item=e,o.add(c),p||t.push(c)}}function nh(n){let e=[],t=[],A=[],i=He(n);function s(y,O,V,T,C,J,M=[0,0,0],P,v){let z={id:y,zone:P1(y),name:T,location:C,tip:J,anchor:wA(...M),color:P,destination:v,root:He(i,O,0,V),shade:{value:0},power:0,speed:0};return t.push(z),z}for(let[y,O,V,T,C,J,M,P]of[["hk",-9.7,4.35,4.22,3.92,1.4,"Hong Kong","Architecture"],["pit",.26,-.05,4.3,4.18,3.2,"Pittsburgh","Carnegie Mellon"],["to",9.75,-3.68,4.03,3.68,4.32,"Toronto","Product design"]]){let v=s(y,O,V,M,P,P,[0,3.23,0],Mc[y],y);v.terrain=!0,v.shoreline=ei(T*.989,C*.989,J).getPoints(),T1(v.root,0,0,T,C,J,Mc[y])}let r=s("ridge",-9.7,4.35,"The Chinese University of Hong Kong campus","Ma Liu Shui, Sha Tin","A pixel city in progress",[.05,3.58,-1.53],IA,"pixel"),o=r.root;for(let y=0;y<13;y++){let O=y/12,V=new jt(ei(3.06-2.42*O,1.78-1.24*O,2.41+.37*O).getPoints().map(T=>{let C=gA.smoothstep(T.x,-1.68,-.12);return T.y+=Math.max(0,.94-T.y)*C*.69,T}));At(jA(o,V,.151,.036-.41*O,.008+y*.177,-1.14-.67*O,oe([8898995,13033401,7648674,11917207][y%4],y%3===1?14870501:rt),.014)),y%3===0&&MA(jA(o,V,(y===12?1:3)*.177-.039,.036-.41*O,.014+y*.177,-1.14-.67*O,rt,.018))}o.updateWorldMatrix(!0,!0),[[-1.17,-.32,.78,.89],[-1.249,-1.96,.862,1.55],[-.928,-.815,.696,1.245],[-.67,-.68,.81,.9],[.503,-2.12,.857,1.8],[.21,-1.987,.758,1.53],[1.5,-1.97,.93,1.936],[1.91,-1.9,.77,1.395],[2.37,-1.64,1.1,.85],[2.73,-1.03,.75,.331],[3.11,-.675,.89,0],[-2.95,-.834,.936,.165],[-3.316,-.27,.836,0],[-.86,.12,.774,.173],[-1.27,.33,.58,.03]].forEach(([y,O,V,T],C)=>{let M=new yi(wA(y-9.7,6,O+4.35),wA(0,-1,0)).intersectObjects(o.children.filter(v=>v.userData.level!==1),!1)[0]?.point.y??0,P=yr(o,y,O,V,M-.018,C%4);r.action??=[],r.action.push(v=>P.rotation.z=v*(.077+.05*Math.sin(C)))});let a=s("boc",-11.99,3.298,"Bank of China Tower","Central, Hong Kong","I. M. Pei\u2019s prismatic skyline",[0,6.94,0],IA,"hk");{let M=function(F,B){let K=new Jt;K.setAttribute("position",new Pt(F.flat(),3)),K.setIndex([0,1,2,2,1,0]),K.computeVertexNormals();let H=K.toNonIndexed();H.computeVertexNormals(),Lt(y,H,B,0,0,0)},y=He(a.root,0,.37,0,.36),O=.989,V=O/2,T=O*315/312;_(y,0,.078,0,1.161,.37,1.161,Rt);let C=[[-V,V],[V,V],[V,-V],[-V,-V]],J=[4,5,3,2],P=[0,.17,0];for(let F=0;F<4;F++){let[B,K]=C[F],[H,Ae]=C[(F+1)%4],ne=J[F],me=[B,.17,K],De=[H,.17,Ae],G=.17+T*ne,de=[B,G+(F>=2?T:0),K],Te=[H,G+(F<2?T:0),Ae],qe=[0,G+T*.5,0],$=oe([7974856,5280175,8895177,5536937][F],[12700624,10202815,14344430,9808055][F]);M([me,De,de],$),M([de,De,Te],$),M([de,Te,qe],oe(9816029,rA));for(let[ye,be]of[[me,de],[De,Te]])M([ye,be,qe],oe(5805747,11188414)),M([ye,qe,P],$),At(ht(y,ye,be,.019)),At(ht(y,be,qe,.026));At(ht(y,P,qe,.018));let ve=(ye,be)=>[B+(H-B)*ye,be,K+(Ae-K)*ye];for(let ye=1;ye<8;ye++){let be=ye/8;At(ht(y,ve(be,.17),ve(be,de[1]*(1-be)+Te[1]*be),.0058,oe(12182511,rA),4))}for(let ye=0;ye<ne;ye++){let be=.17+ye*T;for(let ue of[0,1])VA(y,ve(ue,be),ve(1-ue,be+T),.021,rt);VA(y,ve(0,be),ve(1,be),.014,Rt);for(let ue=1;ue<6;ue++)At(ht(y,ve(0,be+ue*T/6),ve(1,be+ue*T/6),.005,oe(6590652,10070964),4))}VA(y,ve(0,G),ve(1,G),.018,rt),VA(y,de,Te,.025,rt)}let v=St(y),z=.17+6*T;for(let F of[-1,1]){let B=V-.045,K=-V+.165+F*.127;Se(v,B,z+.374,K,.016,1.37,8950945,.011,10),Se(v,B,z+1.067,K,.018,.046,oe(sA,Ot))}a.action=[F=>v.position.y=.055*F]}let l=s("ferry",-12.23,5.76,"Star Ferry","Victoria Harbour","Across the water",[0,.96,0],FA,"ferry");{let y=t.find(ne=>ne.id==="hk"),O=oe(8112859,14739433),V=(ne,me)=>[ne-l.root.position.x,l.root.position.z-me],T=new jt,C=St(l.root,0,.008,0);y.shoreline.slice(60,81).forEach(({x:ne,y:me},De)=>{T[De?"lineTo":"moveTo"](...V(y.root.position.x+ne,y.root.position.z-me))}),T.bezierCurveTo(...V(-11.48,7.95),...V(-11.79,7.02),...V(-11.17,6.9)),T.bezierCurveTo(...V(-10.65,6.8),...V(-9.91,6.56),...V(-9.96,5.84)),T.bezierCurveTo(...V(-10.02,5.26),...V(-11.32,5.12),...V(-11.83,4.61)),T.bezierCurveTo(...V(-12.3,4.18),...V(-13.6,4.65),...V(-13.89,4.35)),T.closePath(),jA(C,T,.028,0,0,0,O,.005);for(let[ne,me,De]of[[-.54,.84,.38],[-.24,.93,.19],[.08,1.28,.42],[.31,1.37,.23],[.48,1.26,.12]])At(ht(C,[ne-De/2,.043,me],[ne+De/2,.043,me],.011,rt));let J=-.56,M=St(l.root,0,.008,0,J),P=St(M);jA(P,ei(1.548,.912,.07),.028,0,0,0,O,.005);let v=St(M,0,.073,0),z=St(M);l.boat=v,l.isolate=ne=>{C.visible=!ne,P.visible=ne,M.rotation.y=ne?.213:J,v.scale.setScalar(ne?1:.9),z.scale.set(ne?1:.9,1,ne?1:.9)},l.isolate(!1);let F=oe(1667161,7765892),B=oe(2638680,8751758),K=(ne,me,De,G,de)=>{let Te=new jt;return Te.moveTo(-ne,0),Te.bezierCurveTo(-ne,.81*me,-.69*ne,me,-.43*ne,me),Te.lineTo(.43*ne,me),Te.bezierCurveTo(.69*ne,me,ne,.81*me,ne,0),Te.bezierCurveTo(ne,-.81*me,.69*ne,-me,.43*ne,-me),Te.lineTo(-.43*ne,-me),Te.bezierCurveTo(-.69*ne,-me,-ne,-.81*me,-ne,0),jA(v,Te,G,0,De,0,de,.007)};K(1.13,.292,-.034,.118,Dt),K(1.186,.322,.061,.132,F),At(K(1.203,.339,.126,.032,Dt)),K(.954,.26,.185,.17,B),K(1.045,.321,.333,.048,F),K(.936,.253,.39,.164,B),K(.992,.304,.543,.052,iA);for(let ne of[-1,1]){At(_(v,0,.397,.277*ne,1.71,.096,.044,rt));for(let me=-6;me<=6;me++){let De=_(v,.138*me,.487,.267*ne,.021,.127,.02,rt);me%2&&At(De),At(_(v,.141*me,.263,.273*ne,.03,.163,.039,F))}for(let me of[-.94,-.65,-.41,.41,.65,.94])At(Lt(v,new wi(.049,.016,5,12),Dt,me,.134,ne*(Math.abs(me)>.75?.275:.339)));_(v,ne*.675,.629,0,.311,.096,.37,rt,.017),_(v,ne*.675,.71,0,.294,.077,.352,B,.016),_(v,ne*.675,.754,0,.35,.023,.408,rt,.011);for(let me of[-1,0,1])At(_(v,ne*.675+.135*me,.711,.181,.018,.086,.025));Se(v,ne*.961,.553,0,.009,.712,Dt),_(v,ne*.961-.089,.843,0,.175,.084,.018,oe(ne>0?sA:F[1],Ot));for(let me=0;me<2;me++){let De=ne*(.415+me*.109),G=1.01-me*.34;At(Vt(z,[[-G,.044,De*.81],[-G*.56,.046,De],[G*.51,.047,De],[G,.047,De*.81]],.011,rt,12))}}Se(v,0,.735,0,.101,.291,iA),Se(v,0,.867,0,.108,.091,F),Se(v,.273,.846,0,.013,.526,Dt);let H=new jt(Array.from({length:10},(ne,me)=>{let De=me*ke/5,G=me%2?.021:.051;return new Oe(Math.sin(De)*G,Math.cos(De)*G)}));Lt(v,new nA(H,{depth:.009,bevelEnabled:!1}),F,0,.739,.101);let Ae=[-1,1].map(ne=>{let me=xr(M);return Vt(me,[[-.35,.001,-.038*ne],[0,.001,.018*ne],[.35,.001,-.038*ne]],.016,iA,14),(De,G,de)=>{let Te=G*4%1,qe=De*Math.abs(de)*Math.sin(ke*Te);me.position.set(v.position.x-Math.sign(de)*(.43+.51*Te),.05,ne*(.41+.2*Te)),me.visible=qe>.02,me.scale.setScalar(qe)}});l.life=(ne,me)=>{let De=me*$n;z.position.x=v.position.x=ne*.62*Math.sin(De),v.position.y=.073+ne*(.012+.014*Math.sin(2*De)),v.rotation.z=.012*ne*Math.cos(2*De+.6);for(let G of Ae)G(ne,me,Math.cos(De))}}let c=s("water",-10.074,2.54,"New Asia Water Tower","CUHK, Hong Kong","The landmark above my campus",[0,5.29,0],FA,"hk");{let y=He(c.root,0,2.291,0,.467),O=oe(10147521);y.scale.setScalar(.853),_(y,0,1.26,0,.657,2.63,.8,O,.022);for(let T of[-1,1])Se(y,T*.236,1.615,.401,.061,3.23,Rt);for(let T=0;T<5;T++)_(y,0,.42+T*.45,.401,.249,.286,.025,Ot);let V=St(y,0,2.41,0);_(V,0,.389,0,1.72,.733,.883,O,.023),_(V,0,.393,.484,.599,.731,.071,O,.014);for(let T of[-1,1]){VA(V,[-.778,.96,T*.445],[.778,.96,T*.445],.012,Ot);for(let C=-.75;C<.78;C+=.373)At(Se(V,C,.865,.445*T,.011,.19,rA)),TA(V,[[C,.77,.445*T],[C,.96,.445*T]]);VA(V,[.778*T,.96,-.445],[.778*T,.96,.445],.012,Ot)}Se(V,.37,1.047,.1,.012,.56,Rt),c.action=[T=>V.position.y=2.41+T*.31]}let f=s("studio",-8.68,3.51,"Lee Shau Kee Architecture Building","CUHK, Hong Kong","Where I learned to design in three dimensions",[0,2.44,0],IA,"hk");{let y=He(f.root,0,.25,.062,-.22);_(y,0,.05,0,2.84,.62,1.66,rt,.015),Ec(y,-.35,-.242,.855,2.02,10,.07,.06);for(let O of[-1.16,0,1.16])for(let V of[-.57,.57])Se(y,O,.71,V,.059,.81,rt);_(y,0,.685,-.31,2.13,.76,.76,oe(10340061,mc));for(let O=0;O<2;O++){let V=St(y,0,1.07+O*.57,0);_(V,0,.264,0,2.88,.48,1.47,oe(8898274,11451332),.03),_(V,0,.062,0,3.07,.212,1.66,oe(IA),.025);for(let T=-1.38;T<1.44;T+=.27)At(_(V,T,.349,.745,.028,.357,.039,Rt));for(let T=-4;T<=4;T++)TA(V,[[T*.307,.165,.74],[T*.307,.501,.74]]);for(let T=-.7;T<.709;T+=.267)for(let C of[-1.45,1.45])At(_(V,C,.348,T,.028,.356,.039,Rt)),TA(V,[[C,.165,T],[C,.501,T]]);O&&(_(V,0,.61,0,3.07,.238,1.66,oe(IA),.02),_(V,0,.72,0,2.93,.04,1.54,Rt),_(V,-.71,.795,-.29,1.14,.184,.44,rt,.015)),f.action??=[],f.action.push(T=>V.position.y=1.07+O*.57+(O+1)*T*.206)}zi(y,.38,1.105,.118,.345,sA),zi(y,-.51,1.477,-.122,.352,FA)}let u=s("mall",-.68,-1.94,"Hamerschlag Hall","Carnegie Mellon","Graduate studies in Pittsburgh",[0,4.76,0],mA,"pit");{let y=He(u.root,0,0,0,.205);_(y,0,.021,2.36,3.54,.086,3.34,oe(13033390,15528425),.04);for(let v of[-1,1]){_(y,v*.66,.068,2.18,.16,.013,3.03).rotation.y=v*.46,_(y,v*1.77,.066,2.19,.163,.02,2.98);for(let z=0;z<4;z++)yr(y,v*1.52,1.05+z*.667,.69+.056*((z+4+v)%4),.07,z+3+v)}_(y,0,.073,2.67,3.6,.026,.14);let O=St(y,-.49,0,1.77),V=St(O,0,.081,0,.32);V.scale.setScalar(.334);let T=[-1,1].map(v=>{let z=St(V,v*.055,.49,0);return ht(z,[0,0,0],[v*.044,-.43,0],.056,Ot),z});Se(V,0,.542,0,.155,.43,oe(IA,rA),.117,10),et(V,0,.883,0,.129,.141,.128,Rt),et(V,0,.94,-.025,.136,.11,.124,8884377),zi(y,.88,2.68,.078,.389,sA),zi(y,.64,2.67,.078,.376,xs);for(let v=-3;v<=3;v++)_(y,v*.49,.065,2.36,.49,.0035,3.32,oe(Math.abs(v)%2?12047505:11391386,Math.abs(v)%2?16119285:15330536));let C=oe(15718306,iA);_(y,0,.764,0,4.06,1.528,1.35,C,.027),_(y,0,1.521,0,4.21,.145,1.48,rt,.02),_(y,0,.175,0,4.134,.347,1.384,Rt),_(y,0,.97,0,4.114,.062,1.399);for(let v of[-1,1]){for(let z=0;z<4;z++)for(let F of[.635,1.237]){let B=v*(.877+z*.31);_(y,B,F,.685,.16,.363,.025,oe(10075857,mc)),At(_(y,B,F,.704,.022,.363,.02)),At(_(y,B,F+.06,.704,.16,.015,.02)),At(_(y,B,F-.186,.698,.196,.036,.062,rt))}_(y,0,1.68,v*.367,4.23,.112,.837,oe(16492434,15000546),.009).rotation.x=v*.26}Ec(y,0,.074,1.04,1.55,6,.09,.05),_(y,0,.895,.719,1.36,1.33,.33,C),_(y,0,.756,.888,.481,.83,.06,mc);for(let v of[-.599,-.351,.351,.599])Se(y,v,.994,1.019,.067,1.31,rt),Se(y,v,1.551,1.019,.095,.091),Se(y,v,.42,1.019,.09,.146);_(y,0,1.688,.874,1.62,.151,.596);for(let v of[-1,1])_(y,v*.39,1.864,.863,.921,.066,.652,rt).rotation.z=-v*.32;let J=new jt([new Oe(-.778,0),new Oe(.778,0),new Oe(0,.258)]);Lt(y,new nA(J,{depth:.53,bevelEnabled:!1}),C,0,1.756,.599),_(y,0,1.741,0,1.24,.447,1.25,C),_(y,0,1.999,0,1.31,.119,1.28),Se(y,0,2.699,0,.514,1.41,C,.449,48);for(let v=0;v<12;v++){let z=At(He(y,0,0,0,v*ke/6));_(z,0,2.77,.472,.058,1.37,.042,oe(15253119,15395562)).rotation.x=-.047}for(let[v,z,F]of[[2.092,.54,.083],[3.27,.508,.089],[3.39,.534,.115],[3.474,.57,.077],[4.141,.579,.103],[4.23,.6,.074]])At(Se(y,0,v,0,z,F,rt,z,48));for(let[v,z,F]of[[3.44,.57,.135],[4.18,.6,.15]])MA(Se(y,0,v,0,z,F,rt,z,64));Se(y,0,3.81,0,.341,.65,oe(5277324,11120563),.344,36);for(let v=0;v<14;v++){let z=At(He(y,0,0,0,v*ke/7));Se(z,0,3.813,.494,.042,.662,C);for(let F of[3.544,4.043])Se(z,0,F,.494,.065,.056,rt)}for(let v=0;v<10;v++){let z=v*ke/5;MA(Se(y,.49*Math.cos(z),3.81,.49*Math.sin(z),.044,.65,C))}let M=St(y,0,4.254,0);Ri(M,[[.582,0],[.54,.076],[.42,.19],[.3,.234],[.141,.29],[0,.312]],0,0,0,oe(7252893,13752278)),Se(M,0,.321,0,.066,.112,Rt,.031),Se(M,0,.475,0,.013,.218,Ot),u.action=[v=>M.position.y=4.254+v*.15];let P=[0,1].map(v=>{let z=xr(u.root),F=oe(3557474);et(z,0,0,0,.042,.032,.075,F,10);let B=[-1,1].map(K=>{let H=St(z),Ae=new jt;return Ae.moveTo(0,0),Ae.quadraticCurveTo(.104,.152,.226,.086),Ae.quadraticCurveTo(.137,.107,.042,-.018),Ae.lineTo(0,-.028),Lt(H,new nA(Ae,{depth:.029,bevelEnabled:!1,curveSegments:7}),F,0,0,-.015),K<0&&(H.rotation.y=ke),H});return(K,H)=>{let Ae=(H+.31-.13*v)%1,ne=$n*(6*Ae+.22*v),me=K*(1-.24*v)*Math.min(1,Math.sin(Ae*ke)*3.4);z.visible=me>.01,z.scale.setScalar(1e-4+me),z.position.set(.71+3.05*Ae,3.79+.328*Math.sin(ke*Ae)-v*.285+.05*Math.cos(ne),.335+.18*Math.cos(Ae*ke)),z.rotation.z=.16*Math.cos(ke*Ae)-.073,z.rotation.y=.26;for(let De of B)De.rotation.z=.41*Math.sin(ne)-.12}});u.life=(v,z)=>{let F=$n*z+.94,B=Math.sin(F),K=.59-Math.cos(F);O.position.x=-.49-.435*v*K,O.position.z=1.77+.878*v*K,V.rotation.y=.32+v*(1.11-1.57*Math.tanh(B*6)-.32);let H=v*B*Math.sin(8*ke*Math.cos(F));V.position.y=.081+Math.abs(H)*.016,T[0].rotation.x=H*.57+.29*(1-v),T[1].rotation.x=-H*.57-.35*(1-v);for(let Ae of P)Ae(v,z)}}let h=s("gates",2.53,-.81,"Gates & Hillman Centers","Carnegie Mellon","Computing and research",[.2,2.94,0],xs,"pit");{let y=He(h.root,0,0,0,.48),O=oe(9948123,12570581);_(y,0,.689,0,1.915,1.378,1.441,O);for(let T=-.95;T<1;T+=.158)_(y,T,.685,.731,.024,1.36,.032,Rt);for(let T of[.469,.553,1.135])_(y,0,T,.738,1.984,.042,.062);Ec(y,-.17,0,1.01,1.427,5,.082,.045);let V=(T,C,J,M,P,v,z,F,B)=>{let K=St(y,T,C,J,z);_(K,0,P/2,0,M,P,v,oe(5725814,12369088),.012),_(K,0,P,0,M+.015,.042,v+.015,Rt),_(K,0,P+.023,0,M-.127,.018,v-.127,oe(9997478,14671843));for(let H of[0,1]){let Ae=He(K,0,0,0,H*ke/2),ne=H?v:M,me=(H?M:v)/2,De=H?Math.ceil(v/.395):B;for(let G=0;G<De;G++)for(let de=0;de<F;de++){let Te=ne*((G+.5)/De-.5),qe=P*(de+.5)/F+Math.sin(G*8.8+de*2.98+H)*.063;if(G===1&&de===1&&H===1)continue;let $=ne/De*.55,ve=P/F*.591;TA(Ae,[[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]].map(([ye,be])=>[Te+$*ye/2,qe+ve*be/2,me+.003])),At(_(Ae,Te,qe,me+.029,$+.046,ve+.046,.089,oe(14603980,rt))),At(_(Ae,Te,qe,me+.076,$,ve,.012,oe((G+2*de)%5===1?mA:8694214,9543076))),At(_(Ae,Te+$*.48,qe,me+.091,.026,ve+.042,.064))}}h.action??=[],h.action.push(H=>{K.position.x=T+H*(F===3?-.075:.082),K.position.y=C+.12*H})};V(-.064,1.377,-.045,2.302,1.42,1.639,.083,3,6),V(.416,.552,.673,1.617,.907,1.012,-.25,2,4),_(y,.235,2.847,-.461,.69,.13,.375,Rt),zi(y,.242,1.55,0,.329,FA)}let p=s("pausch",.897,-.866,"Randy Pausch Bridge","Carnegie Mellon","Art and computing",[.14,1.34,0],ys,"pit");{let y=He(p.root,0,0,0,.07);_(y,0,.838,0,1.79,.133,.358,rt);for(let V of[-1,1])_(y,0,1.109,.169*V,1.79,.036,.027,Ot),Se(y,.44*V,.421,0,.042,.848,Rt);for(let V=0;V<24;V++)_(y,-.839+V*.073,1,.169,.058,.191,.024,oe([ys,mA,FA,IA,xs][Math.floor(V/5)],rA));let O=St(y);zi(O,-.193,0,.904,.317,sA,1.556),p.action=[V=>O.position.x=V*.628]}let m=s("fence",.112,1.648,"The Fence","Carnegie Mellon","Hand-painted on the Cut",[0,.68,0],sA,"fence");{let y=He(m.root,0,.07,0,.205),O=oe(13837888,7829367),V=oe(10296378,3750201);_(y,0,.001,0,3.409,.014,.368,oe(15982527,Rt),.007),Lt(y,Yu(),O,0,0,0).userData.mural=!0,m.finish=Ju();let T=He(y,1.421,.01,.122);Se(T,0,.046,0,.051,.092,O);for(let J of[.009,.093])Se(T,0,J,0,.055,.009,Rt);Se(T,0,.099,0,.047,.007,V);let C=St(T,0,.093,0);ht(C,[0,0,0],[.086,.103,.01],.009,oe(14980174)),_(C,.098,.116,.011,.044,.028,.014,rA).rotation.z=-.66,_(C,.116,.139,.011,.041,.034,.013,O).rotation.z=-.66,m.action=[J=>C.rotation.z=J*.72]}let g=s("skywalk",-2.328,.671,"Walking to the Sky","Carnegie Mellon","Campus art",[-.65,2.68,0],IA,"skywalk");{let J=function(M,P,v){let z=He(V,M,0,0);z.scale.setScalar(v);let F=oe([14439762,3701905,3758460,3685193,14965576,2586485,16035657][P],P%2?6449009:9672091);for(let B of[-1,1]){let K=P%2?-B:B,H=[-.018,.458,B*.062],Ae=[K*.114+.051,.26,B*.065],ne=[K*.215,.047,B*.06];ht(z,H,Ae,.052,T),ht(z,Ae,ne,.039,T),et(z,ne[0]+.032,.029,ne[2],.09,.033,.041,T,9);let me=[-K*.109,.562,B*.114],De=[-K*.217+.046,.422,B*.125];ht(z,[.032,.727,B*.111],me,.036,F),ht(z,me,De,.027,C),et(z,...De,.033,.047,.033,C,8)}Se(z,0,.598,0,.117,.32,F,.126,10).rotation.z=-.141,(P===0||P===3)&&Se(z,-.023,.455,0,.171,.202,F,.104,10),Se(z,.049,.779,0,.046,.094,C),et(z,.066,.89,0,.096,.127,.091,C,10),et(z,.04,.943,0,.105,.097,.1,T,10),et(z,.156,.879,0,.024,.028,.032,C,8),(P===0||P===4)&&et(z,-.063,.882,0,.062,.121,.061,T,9)},y=He(g.root,0,.025,0,ke-.038);Se(y,0,.054,0,.236,.12,Rt);let O=He(y,0,.094,0);O.rotation.z=75*ke/180,ht(O,[0,0,0],[4.56,0,0],.036,oe(10201781,10462380),16);let V=St(O,0,.036,0),T=oe(3094602,5263704),C=oe(14257507,10065810);[.34,.402,.454,.39,.434,.441,.403].forEach((M,P)=>J(.665+P*.529,P,M)),g.action=[M=>V.position.x=M*.147],[[-.339,-.082,.406],[-.826,-.029,.368],[-.598,.131,.259]].forEach(([M,P,v],z)=>{let F=He(y,M,.023,P,1.28);F.scale.setScalar(v);for(let B of[-1,1])ht(F,[B*.069,.04,B*.055],[B*.064,.526,0],.045,T);Se(F,0,.586,0,.143,.384,oe([sA,IA,mA][z],Ot),.131);for(let B of[-1,1])ht(F,[B*.128,.716,0],[B*.184,.404,.072],.037,C);et(F,0,.882,.016,.116,.133,.12,C),et(F,0,.904,-.054,.124,.124,.105,T)})}let d=s("grove",0,0,"Campus walks","Pittsburgh","Architecture and research",[-2.68,1.27,-.52],$u,"pit");[[-2.73,-1.54,1.09],[-2.99,-.711,.84],[-3.35,-.161,.863],[-3.47,.507,1.261],[-3.29,1.218,.573],[-.49,-3.47,1.14],[.35,-3.11,1.418],[.94,-2.86,.994],[3.932,-.211,.839],[3.92,-.83,1.11],[3.38,-1.878,1.18]].forEach(([y,O,V],T)=>{let C=yr(d.root,y,O,V,0,T+1);d.action??=[],d.action.push(J=>C.rotation.z=J*.1*Math.cos(T))});let b=.524,x=Math.cos(b),w=Math.sin(b),L=-4.71,D=4.01,W=5.88,q=y=>L+y*x,S=y=>D-y*w,I=new qA([[-13.56,5.54],[-12.61,6.89],[-11.08,7.49],[-9.48,6.72],[q(-3.25),S(-3.25)],[q(-1.62),S(-1.62)],[q(0),S(0)],[q(1.62),S(1.62)],[q(3.25),S(3.25)],[.163,3.04],[2.27,2.836],[4.86,1.141],[7.31,-.91],[9.53,-1.173],[11.81,-1.84],[12.85,-2.6]].map(([y,O])=>wA(y,.217,O))),te=s("route",0,0,"Three cities, one route","The places I\u2019ve lived","From architecture to product design",[5.33,.65,.55],IA,"about").root,re=(y,O=0,V=0)=>{let T=I.getPointAt(y),C=I.getTangentAt(y);return[T.x-O*C.z,T.y+V,T.z+O*C.x]},le=I.getLength(),he=4.47/le,ge=1-3.46/le,Fe=he*le-1.46,fe=Array.from({length:281},(y,O)=>{let V=gA.lerp(Fe,le,O/280),T=V/le,C=1-gA.smoothstep(Math.min((V-Fe)/1.04,(le-V)/1.36),0,1),J=I.getPointAt(T),M=I.getTangentAt(T);return(P,v)=>[J.x-P*M.z,J.y+v-(.288+.22*Math.abs(P))*C,J.z+P*M.x]});function Je(y,O,V,T,C=.004){let J=V+O/2,M=V-O/2,P=[[-y,J+C],[0,J+C],[y,J+C],[y+C,J],[y+C,M],[y,M-C],[0,M-C],[-y,M-C],[-y-C,M],[-y-C,J]],v=[],z=P.length,F;for(let K of fe){let H=P.map(([Ae,ne])=>K(Ae,ne));if(F)for(let Ae=0;Ae<z;Ae++){let ne=(Ae+1)%z;v.push(...F[Ae],...F[ne],...H[Ae],...H[Ae],...F[ne],...H[ne])}F=H}let B=new Jt;return B.setAttribute("position",new Pt(v,3)),B.computeVertexNormals(),Lt(te,B,T,0,0,0)}At(Je(.456,.145,-.135,Rt)),At(Je(.478,.082,-.048,rt)),At(Je(.313,.016,.009,oe(12182010,15001576))),MA(Je(.478,.176,-.101,rt,.008));for(let y of[-.181,.181]){let O=fe.map(V=>V(y,.03));At(Vt(te,O,.017,Ot,280)),TA(te,O)}for(let y of[.627,.664,.703,.746,.788]){let O=re(y);Se(te,O[0],-.401,O[2],.095,.83,Rt,.138),Se(te,O[0],-.78,O[2],.193,.132)}let $e=s("bridge",L,D,"The yellow bridges","Pittsburgh","A crossing between disciplines",[0,2.19,0],mA,"pit");{let y=He($e.root,0,0,0,b),O=oe(16634712,16775658),V=oe(16037940,15196628);for(let J of[-1,1]){let M=J*1.682;_(y,M,-.345,0,.493,.993,1.46,rt,.06),_(y,M,-.756,0,.658,.278,1.627,Rt,.056);for(let P of[-1,1]){let v=P*.498;_(y,M,1.13,v,.162,1.911,.126,O,.013);for(let z of[.221,.491,1.861,2.106]){let F=_(y,M,z,v,.226,.118,.178,O,.009);(z===.491||z===1.861)&&At(F)}_(y,M,2.194,v,.174,.072,.137,V)}Vt(y,Array.from({length:11},(P,v)=>[M,1.604+.294*Math.sin(v/10*ke),-.479+v*.0958]),.067,O,20),_(y,M,1.976,0,.121,.134,.998,O,.012);for(let P=-3;P<=3;P++)At(_(y,M,1.87,P*.119,.042,.16,.038,O))}let T=J=>Math.abs(J)<=1.682?.98+1.121*(J/1.682)**2:2.1-1.27*(Math.abs(J)-1.682);for(let J of[-1,1]){let M=J*.508;_(y,0,.264,M,W,.131,.075,O),At(_(y,0,.397,M,W,.039,.044,O)),Vt(y,Array.from({length:61},(P,v)=>{let z=(v/60-.5)*W;return[z,T(z),M]}),.053,O,120);for(let P=-16;P<=16;P++){let v=P*.175,z=_(y,v,(T(v)+.313)/2,M,.025,T(v)-.313,.025,V);At(z),P%3===0&&J===1&&TA(y,[[v,.313,M],[v,T(v),M]])}}let C=St(y,0,0,0);for(let J=0;J<2;J++)zi(C,-1.03+J*.249,.375,.22,.317,J?ys:FA,-.3);$e.action=[J=>C.position.x=J*1.64]}let Ke=s("cn",9.31,-4.37,"CN Tower","Toronto","My current home base",[0,5.42,0],ys,"to");{let O=4.489689696925884,V=7.18*447/553.33,T=Ke.root;Se(T,0,.036,0,.786,.093,rt,.76,56),Se(T,0,.122,0,.636,.124,Rt,.633,56),Se(T,0,O*.5,0,.177,O,oe(16768974,Rt),.101,36);for(let M=0;M<3;M++){let P=He(T,0,0,0,M*2*ke/3+.49),v=new jt;v.moveTo(.114,.147),v.lineTo(.465,.147),v.quadraticCurveTo(.247,1.58,.123,O-.056),v.lineTo(.063,O-.056),v.closePath(),Lt(P,new nA(v,{depth:.077,bevelSize:.008,bevelThickness:.008,bevelSegments:2}),oe(La),0,0,-.0385),At(ht(P,[.179,.201,.059],[.095,O-.08,.059],.0117,oe(8559015,10332082))),At(ht(P,[.183,.218,-.061],[.094,O-.08,-.061],.012,Rt))}let C=St(T,0,O,0);Ri(C,[[.097,-.246],[.151,-.172],[.307,-.109],[.308,-.081],[.35,-.071],[.365,-.035],[.365,.036],[.355,.04],[.315,.048],[.294,.138],[.136,.187],[0,.194]],0,0,0,oe(16767690),64);let J=oe(8016231,7831690);for(let[M,P,v]of[[-.086,.314,.041],[.008,.369,.061],[.126,.294,.046]])At(Se(C,0,M,0,P,v,J,P,64));At(Se(C,0,-.039,0,.369,.026,oe(15165538,Rt),.372,64));for(let M=0;M<36;M++){let P=He(C,0,0,0,ke*M/18);At(_(P,0,.008,.373,.012,.064,.009,Rt))}Se(T,0,(O+V)/2,0,.091,V-O,oe(16772321),.065,32),Ri(T,[[.062,-.109],[.136,-.061],[.139,.041],[.097,.068],[.082,.196],[.033,.198]],0,V,0,oe(La),32),Se(T,0,V,0,.141,.051,J,.141,32),Se(T,0,(7.18+V)/2,0,.048,7.18-V,Rt,.012,24);for(let M=0;M<5;M++)At(Se(T,0,V+.234+M*.247,0,.051-.007*M,.095,oe(16674923,12698049)));Ke.action=[M=>{C.rotation.y=M*.499,C.position.y=O+.081*M}]}let wt=s("maples",9.75,-3.68,"Maple grove","Toronto","Personal projects",[1.74,2.41,.36],La,"build");{let J=function(v,z,F,B){let K=He(wt.root,v,.01,z,B*.375);K.scale.setScalar(F),Se(K,0,.267,0,.037,.54,C,.018,10);let H=MA(He(K,0,.713,0,-B*.375)),Ae=new jt;Ae.moveTo(0,-.295),Ae.bezierCurveTo(-.118,-.331,-.318,-.281,-.285,-.159),Ae.bezierCurveTo(-.429,-.115,-.379,.101,-.251,.138),Ae.bezierCurveTo(-.317,.268,-.145,.317,-.1,.297),Ae.bezierCurveTo(.012,.454,.203,.341,.199,.206),Ae.bezierCurveTo(.376,.211,.383,.044,.329,-.019),Ae.bezierCurveTo(.445,-.19,.264,-.287,.174,-.241),Ae.quadraticCurveTo(.139,-.334,0,-.295),Lt(H,new nA(Ae,{depth:.038,bevelEnabled:!1,curveSegments:16}),rt,0,0,-.019),H.rotation.x=-.55,H.rotation.z=.22*Math.sin(2.456*B);for(let ne=0;ne<6;ne++){let me=ne*2.3999,De=ne===5?0:.17,G=At(He(K,0,0,0,me)),de=ne===5?.897:.574+ne*.048;ht(G,[0,.289+ne*.045,0],[De,de,0],.014,C);let Te=V[(B+ne%2)%V.length];Lt(G,new as(.18),Te,De,de,0).scale.set(1,1.024,.897);for(let $=0;$<4;$++){let ve=He(G,De,de,0,$*ke/2+.73);T(ve,0,.016,.149,.135,$%3?Te:V[(B+1)%6]).rotation.set(-.48,0,Math.sin(me+$)*.84)}}},y=[[0,.97],[-.17,.657],[-.323,.767],[-.263,.326],[-.405,.431],[-.49,.579],[-.529,.421],[-.799,.46],[-.722,.206],[-.86,.175],[-.442,-.165],[-.521,-.314],[-.059,-.25],[-.038,-.568]],O=new jt(y.concat(y.slice(1).reverse().map(([v,z])=>[-v,z])).map(([v,z])=>new Oe(v,z))),V=[14827321,16680533,16100158,12792899,16758398,16217172].map((v,z)=>oe(v,[12370369,14211288,15131361,11252661,15197926,13818075][z])),T=(v,z,F,B,K,H)=>{let Ae=Lt(v,new nA(O,{depth:.062,bevelEnabled:!1}),H,z,F,B);return Ae.scale.setScalar(K),Ae},C=oe(9657670,8750730);[[1.118,-.524,1.867,1],[2.34,-.146,2.019,0],[3.12,.63,1.238,2],[.636,.337,1.243,3],[-2.99,-.399,1.576,0],[-2.056,.316,1.084,2],[-1.428,1.252,1.262,1],[-3.313,.682,.91,4]].forEach(v=>J(...v));let M=He(wt.root,1.417,0,.932,.319);for(let v=0;v<3;v++)_(M,0,.21,.088-v*.088,.884,.039,.075,C,.007),v!==2&&_(M,0,.323+v*.09,-.117,.884,.074,.045,C,.007);for(let v of[-1,1])_(M,v*.339,.099,.004,.048,.205,.181,Dt),_(M,v*.339,.31,-.137,.045,.287,.047,Dt);for(let v=0;v<21;v++){let z=1.757+1.44*Math.sin(v*1.73),F=.708+.475*Math.sin(v*3.777);At(T(wt.root,z,.018,F,.061+v%4*.012,V[v%6])).rotation.set(-ke*.5,0,v)}let P=[];for(let v=0;v<5;v++){let z=St(wt.root,0,1,0);T(z,0,0,0,.133,V[v%4]),P.push((F,B)=>{let K=(B*2+v*.37)%1;z.position.set((v%2?2.4:1.2)+Math.sin(K*5+v)*.42,1.81-1.755*K,.3+.725*K),z.rotation.set(-.73*K,.75*Math.sin(K*5+v),v+K*4),z.scale.setScalar(Math.max(1e-4,F*Math.sin(ke*K)))})}wt.life=(v,z)=>{for(let F of P)F(v,z)}}let yt=s("city",9.75,-3.68,"Toronto","Ontario, Canada","Product design and daily life",[-1.96,2.98,-1.45],IA,"to");for(let[y,O,V,T]of[[-2.48,-1.24,1.69,.68],[-1.62,-2.07,2.34,.72],[.44,-2.36,1.33,.59],[1.25,-2.27,2.16,.659],[2.26,-1.49,1.74,.61]]){let C=St(yt.root,y,0,O,.44);_(C,0,V/2,0,T,V,T,oe(IA,13819106),.014);for(let J=0;J<V;J+=.248)At(_(C,0,J,0,T+.035,.057,T+.036));for(let J of[.39,.71]){let M=T/2+.003;TA(C,[[-M,J*V,M],[M,J*V,M],[M,J*V,-M],[-M,J*V,-M],[-M,J*V,M]])}_(C,0,V,0,T+.035,.094,T+.035),_(C,0,V+.062,0,T*.65,.116,T*.6,Rt),yt.action??=[],yt.action.push(J=>C.scale.y=1+J*.061)}function mt(y,O,V){let T=I.getLength(),C=[];return y.cars=[],y.railEnd=wA(...re(O+V/T)),y.drive=J=>{y.progress=J;let M=V*J;for(let{m:P,offset:v}of C){let z=O+(v+M)/T;P.position.set(...re(z,0,.045));let F=I.getTangentAt(z);P.rotation.y=Math.atan2(-F.z,F.x)}},(J,M,P=!1)=>{C.push({m:J,offset:M}),P||y.cars.push(J)}}{let y=he,O=s("ding",0,0,"Ding ding","Hong Kong","Explore Pixel Hong Kong",re(y,0,1.17),vs,"pixel"),V=oe(vs,13954278),T=oe(4744308,10136241),C=St(O.root),J=1.485,M=.61,P=1.224;C.scale.setScalar(.816);for(let F of[-1,1])Se(C,J*.288*F,.109,0,.116,M*.917,Ot,.116).rotation.x=ke/2;_(C,0,P*.5+.137,0,J,P,M,V,.075);let v=F=>{_(C,0,F,0,J+.012,.312,M+.013,T,.041);for(let B of[-1,1]){for(let K=1;K<6;K++)_(C,-J/2+J*K/6,F,B*.31,.039,.323,.037,rt);_(C,B*J/2,F,0,.025,.323,.036,rt);for(let K of[-1,1])_(C,B*(J/2-.033),F,K*.282,.071,.36,.064,V,.013)}};v(.591),v(1.115),_(C,0,.841,0,J+.014,.131,M+.014,rt,.02),_(C,0,P+.155,0,J+.018,.091,M+.047,rt,.044),_(C,0,P+.219,0,J*.49,.064,.36,rA,.017),ht(C,[.16,P+.239,0],[-.23,P+.432,0],.024,Ot),ht(C,[-.23,P+.432,0],[.061,P+.583,0],.022,Ot),ht(C,[.061,P+.583,-.164],[.061,P+.583,.164],.021,Ot);for(let F of[-1,1])Se(C,F*J*.5,.331,0,.06,.034,mA).rotation.z=ke/2;mt(O,y,1.89)(C,0),O.drive(0)}{let y=ge,O=s("ttc",0,0,"TTC streetcar","Toronto","See selected work",re(y,0,.779),sA,"work"),V=oe(15292500,11183781),T=oe(3490912,7567747),C=mt(O,y,-2.17);for(let J=-2;J<=2;J++){let M=St(O.root);C(M,J*.821);let P=He(M,0,0,0,J<0?ke:0),v=Math.abs(J)===2;for(let z of[-.235,.235])Se(P,z,.064,0,.067,.304,Dt,.067,14).rotation.x=ke/2;_(P,0,.114,0,.738,.091,.304,Dt,.026),_(P,0,.197,0,.771,.192,.335,rt,.039),_(P,0,.148,0,.782,.079,.342,V,.024),_(P,0,.339,0,.772,.178,.342,T,.016),_(P,0,.441,0,.774,.078,.363,V,.024),_(P,0,.492,0,.663,.036,.29,Rt,.017);for(let z of[-1,1]){for(let F of[-.27,-.106,.083,.265])_(P,F,.327,.172*z,.013,.153,.013,9738913);if(J%2!==0){_(P,0,.267,.172*z,.272,.284,.013,T);for(let F of[-.129,0,.129])_(P,F,.267,.181*z,.013,.284,.014,Ot)}}if(v){_(P,.393,.202,0,.212,.21,.333,V,.054),_(P,.416,.335,0,.113,.204,.323,T,.029).rotation.z=.378,_(P,.386,.438,0,.108,.076,.338,V,.022);for(let z of[-1,1])_(P,.5,.215,z*.106,.015,.034,.065,mA,.005);_(P,.457,.386,0,.011,.035,.179,oe(16755795),.004).rotation.z=.379}if(J===0){for(let z of[-.067,.067])At(ht(P,[-.17,.497,z],[.154,.616,z],.011,Dt)),At(ht(P,[.154,.616,z],[-.059,.732,z],.012,Dt));TA(P,[[-.17,.497,0],[.154,.616,0],[-.059,.732,0]]),VA(P,[-.059,.73,-.147],[-.059,.73,.147],.013,Dt)}if(J<2){let z=St(O.root);C(z,(J+.5)*.821,!0);for(let F=-1;F<=1;F++)_(z,.029*F,.279,0,.039,.378,.327,F===0?Dt:Ot,.012)}}O.drive(0)}let Qt=oe(2695213,3750208),Ee=oe(1709346,2500137),Pe=oe(16037719,12565686),je=oe(16761761,16316663);function se(y,O,V,T,C,J=!1,M=!1){let P=[],v=[];for(let F=0;F<O.length;F++)for(let B=0;B<=V;B++)if(P.push(...C(O[F],B/V,F)),B&&F){let K=F*(V+1)+B,H=K-V-2,Ae=H+1,ne=K-1;J?v.push(H,ne,Ae,Ae,ne,K):v.push(H,Ae,ne,Ae,K,ne)}let z=new Jt;z.setAttribute("position",new Pt(P,3)),z.setIndex(v),M&&(z=z.toNonIndexed()),z.computeVertexNormals(),Lt(y,z,T,0,0,0)}function Me(y,O,V,T,C=.008){let J=new jt(O.map(([M,P])=>new Oe(M,P)));return Lt(y,new nA(J,{depth:C,bevelEnabled:!1}),V,0,0,T)}function Ue(y,O,V,T=!1){se(y,O,T?14:32,V,([C,J,M,P=0],v)=>[Math.sin(2*ke*v)*J,C,Math.cos(2*ke*v)*M+P],!1,T)}function it(y,O){et(y,0,-.08,-.117,.281,.262,.169,Qt,24);for(let C of[-1,1])et(y,.214*C,-.167,-.094,.085,.161,.127,Qt,20).rotation.z=C*.238,O!==1&&(et(y,.238*C,-.261,-.089,.105,.047,.116,Qt,16).rotation.z=-C*.046);let V=O===2,T=O===1;for(let C of[-1,1]){let v=function([F,B,K,H],Ae,ne){let me=H+(C*ke-H)*Ae,De=Math.sin(Ae*ke),G=T?0:Math.max(0,1-Math.abs(ne-13)/3);return[B*Math.sin(me)-.033*Math.max(0,1-ne/7)*(1-Ae),F+(J?.009:0)*Math.sin(Ae*ke)*Math.max(0,1-ne/8)+G*(.023*Math.cos(Ae*16)+.047*(1-Ae)),-.037+K*Math.cos(me)+G*(.042*De+.012*Math.sin(Ae*18))]},J=C===1,M=T?-.13:-.264,P=[[.354,.003,.003,M],[.347,.081,.095,M],[.322,.164,.169,M],[.275,.229,.222,M],[.223,.267,.265,M],[.193,.285,.284,J?.021:-.523],[.151,.302,.292,J?.445:-.799],[.104,.311,.292,J?.768:-.98],[.033,.314,.301,J?.927:-1.18],[-.051,.309,.29,J?1.05:-1.28],[-.146,.306,.284,J?1.13:-1.3],[-.22,T?.281:.318,.276,J?1.19:-1.31],[-.271,T?.226:.34,.259,J?1.243:-1.312],[-.302,T?.154:V?.405:.374,.25,J?1.41:-1.4],[-.328,T?.145:.257,.234,J?1.56:-1.53],[-.313,.175,.162,J?1.67:-1.69],[-.204,.188,.15,J?1.66:-1.66],[-.08,.209,.21,J?1.17:-1.41],[.125,.217,.207,J?.77:-.943],[.167,.211,.211,M],[.223,.031,.045,M]];se(y,P,V?10:28,Qt,v,C===1,V),se(y,P.slice(4,16),1,Qt,(F,B,K)=>{let H=v(F,0,K+4);return B&&(H[0]*=.697,H[1]-=.017,H[2]-=.088),H},C===-1);for(let F=0;F<(T?1:3);F++){let B=P.slice(1,14).map((K,H)=>{let Ae=v(K,.055+F*.108+.035*Math.sin(H*.46+F),H+1);return[Ae[0]*1.005,Ae[1]+.001,Ae[2]*1.007]});At(Vt(y,B,V?.0036:.0026,oe(F%2?4338759:5258568,4737356),18))}}}function U(y,O,V){let T=O===1,C=O===2,J=V==="clara",M=V==="guest",P=J?je:oe(M?14786168:16764077,15527147),v=M?Ee:oe(5715013,5525847);if(Ue(y,T?[[-.221,.003,.003,.028],[-.217,.095,.108,.024],[-.191,.168,.17,.021],[-.154,.216,.209,.014],[-.086,.251,.232,.008],[0,.267,.245],[.081,.26,.233],[.188,.221,.192],[.26,.164,.122],[.29,.02,.02]]:[[-.252,.005,.005,.037],[-.234,.089,.096,.033],[-.201,.142,.159,.022],[-.142,.2,.194,.017],[-.074,.237,.226,.009],[0,.25,.242],[.092,.242,.224,.004],[.16,.229,.206,.005],[.224,.184,.148],[.272,.12,.1],[.28,.01,.01]],P,C),J)it(y,O);else if(et(y,0,.077,-.093,.286,.291,.24,v,18),M){for(let H=-2;H<=2;H++)et(y,H*.092,.219-.03*Math.abs(H),.119,.109,.104+.018*Math.sin(H*8),.12,v);for(let H of[-1,1])et(y,H*.228,.111,.057,.049,.117,.083,v)}else{for(let H of[-1,1])et(y,H*.222,-.115,-.057,.144,.484,.153,v,20).rotation.z=H*.147,et(y,H*.148,.208,.124,.146,.077,.127,v,18).rotation.z=-H*.54;et(y,0,-.196,-.204,.31,.43,.122,v)}for(let H of[-1,1]){et(y,.245*H,-.064,.008,.045,.073,.041,P,12),J&&H<0&&(et(y,.255*H,-.114,.032,.018,.02,.021,Pe,10),T||et(y,.258*H,-.145,.033,.018,.023,.018,iA,10));let Ae=He(y,H*.107,.001,.215,H*.436);if(T?Vt(Ae,[[-.029,-.008,.007],[-.019,.01,.009],[.001,.015,.009],[.021,.009,.009],[.029,-.008,.007]],.0075,Ee,9):(et(Ae,0,.001,.005,C?.013:.018,C?.029:.024,.012,Ee,14),C||(et(Ae,-.004,.011,.016,.005,.005,.003,rt,8),Vt(Ae,[[-.022*H,.006,.006],[.004*H,.022,.009],[.026*H,.016,.006],[.034*H,.021,.006]],.004,Ee,7))),Vt(Ae,[[-.037*H,.104,-.013],[0,.115,-.016],[.033*H,.105,-.022]],.0065,J?Qt:v,7),et(y,.154*H,-.085,T?.194:.175,T?.052:.038,.017,.009,oe(16746362,15523803),12).rotation.y=.68*H,J){let ne=He(y,.111*H,-.004,.252,.16*H),me=T?.098:.092;At(Lt(ne,new wi(me,C?.013:T?.0085:.0064,7,42),C?oe(7616819,4473924):Ee,0,0,0)),TA(ne,Array.from({length:33},(De,G)=>[me*Math.cos(ke*G/16),me*Math.sin(ke*G/16),0])),et(ne,.097*H,.007,0,.009,.007,.009,Pe,8),Vt(y,[[.207*H,.002,.237],[.24*H,.009,.157],[.273*H,.017,.061],[.27*H,-.012,-.006]],.006,Pe,9)}}J&&Vt(y,[[-.02,.009,.27],[0,.018,.272],[.02,.009,.27]],.006,Pe,7),et(y,0,-.055,.232,.018,.015,.017,P,10);let F=oe(7086641,6572359),B=T?-.104:-.122,K=T?.234:.219;Vt(y,[[-.048,B,K-.005],[-.021,B-.013,K-.002],[.005,B-.015,K-.002],[.031,B-.009,K],[.049,B+.004,K-.005]],T?.007:.006,F,12)}function xe(y,O){Vt(y,Array.from({length:25},(V,T)=>[.341*Math.cos(ke*T/24),.006+.391*Math.sin(ke*T/24),-.03]),.024,Dt,26);for(let V of[-1,1])et(y,.314*V,-.011,-.005,.077,.128,.122,Ee,14),Se(y,.369*V,-.005,-.005,.103,.051,O,.092,24).rotation.z=-V*ke/2,Se(y,.399*V,-.004,-.005,.061,.012,Pe,.061,20).rotation.z=-V*ke/2}function ae(y,O,V,T,C=!1,J=0,M="clara",P=!1,v=!1){let z=He(y,O,0,V,J),F=M==="clara",B=[];if(!C&&!v){Se(z,0,.37,0,.265,.092,Qe,.265,24);for(let me of[-1,1])for(let De of[-1,1])ht(z,[me*.17,0,De*.17],[me*.119,.344,De*.119],.021,tt)}for(let me of[-1,1]){let De=me*.105,G=C?0:.289;ht(z,[De,.479,0],[De,.402,G],.087,Dt),et(z,De,.402,G,.08,.081,.081,Dt,11),ht(z,[De,.402,G],[De,.11,G],.065,Dt),et(z,De,.069,G+.052,.083,.07,.149,Qt,10)}let H=St(z,0,C?.051:0,0),Ae=[-1,1].map(me=>St(H,me*.192,.813,0)),ne=St(H,0,1.162,.021,0);for(let me of F?[0,1,2]:[0]){let De=[],G=(ue,...Le)=>{let Re=St(ue,...Le);return Re.visible=me===0,De.push(Re),Re},de=G(H),Te=me===1,qe=me===2,$=F?qe?oe(2440035,3488074):oe(16774887,16316405):oe(T,12237756),ve=oe(2895938,3619394);if(Ue(de,[[.42,.198,.144],[.489,.195,.151],[.636,.192,.148],[.774,.233,.162],[.832,.219,.142],[.877,.138,.104],[.898,.075,.074],[.898,0,0]],$,qe),Se(de,0,.929,0,.077,.175,F?je:Ne),F&&me===0){for(let ue of[-1,1]){let Le=Me(de,[[.004*ue,.867],[ue*.063,.807],[ue*.121,.877],[ue*.082,.939]],rt,.102);Le.rotation.x=-.619,Le.position.z=.575,Le.position.y=.112}Me(de,[[-.037,.864],[.037,.864],[.02,.808],[.049,.548],[0,.492],[-.049,.548],[-.02,.808]],Ee,.161);for(let ue=-3;ue<=3;ue++)ue&&Vt(de,[[.053*ue,.48,.158-ue*ue*.006],[.054*ue,.63,.149-ue*ue*.005],[.055*ue,.78,.165-ue*ue*.0055]],.0018,oe(14014956,14540253),7)}if(Te){Se(de,0,.871,0,.167,.051,ve,.114),_(de,0,.656,.161,.033,.412,.022,ve);for(let ue=0;ue<4;ue++)et(de,0,.524+ue*.095,.18,.015,.015,.009,Pe,9)}if(qe){Vt(de,[[-.099,.891,.053],[-.062,.828,.137],[0,.782,.169],[.066,.827,.138],[.099,.892,.058]],.005,Pe,14),et(de,0,.767,.173,.014,.022,.009,Pe,10);for(let ue=0;ue<4;ue++)for(let Le=-1;Le<=1;Le++){let Re=Le*.83+(ue%2?.31:-.127),nt=He(de,Math.sin(Re)*.206,.502+ue*.073,Math.cos(Re)*.161,Re);for(let st=0;st<5;st++)et(nt,.017*Math.sin(st*1.257),.017*Math.cos(st*1.257),0,.01,.013,.009,iA,7).rotation.z=-st*1.257;et(nt,0,0,.005,.011,.01,.01,Pe,7)}}if(C){_(de,0,.68,-.208,.39,.45,.191,oe(T,rA),.062);for(let ue of[-1,1])ht(de,[ue*.14,.582,.131],[ue*.161,.874,.017],.019,tt)}let ye=G(ne,0,Te?.039:qe?.034:0,0),be=Te?1.216:qe?.861:F?1:.953;ye.scale.setScalar(be),U(ye,me,M),P&&xe(ye,oe(T,Ot));for(let[ue,Le]of[-1,1].entries()){if(v){let ut=He(de,Le*.193,.815,0),Mt=me===0&&Le===1,Q=me===0?[Le*(Mt?.17:.095),-.284,.135]:[Le*.083,-.256,.113],N=Mt?[.012,.226,.305]:me===0?[Le*.054,-.621,.144]:[Le*(me===1?-.071:-.008),-.043,.294],Z=Te?.09:.072;et(ut,0,0,0,Z,Z,Z,$),ht(ut,[0,0,0],Q,Z,$,16),et(ut,...Q,Z,Z,Z,$),ht(ut,Q,N,Z*.8,$,16),et(ut,...N,.057,Mt?.079:.054,.056,je,16),Mt&&(ht(ut,[.009,.251,.319],[-.028,.342,.246],.021,je,12),et(ut,-.028,.342,.246,.021,.021,.021,je,12),ht(ut,[.034,.159,.284],[.022,.195,.297],.066,rt));continue}let Re=G(Ae[ue]),nt=[Le*.078,-.098,.252],st=[-Le*.069,C?.071:P?-.034:-.016,C?.456:P?.51:.519],lt=Te?.091:qe?.064:.075;et(Re,0,0,0,lt,lt,lt,$,10),ht(Re,[0,0,0],nt,lt,$,12),et(Re,...nt,lt,lt,lt,$,10),ht(Re,nt,st,lt*.82,$,12),Te&&ht(Re,[st[0]+.018*Le,st[1]-.014,st[2]-.044],st,lt*.86,ve,12),et(Re,...st,.06,.053,.064,F?je:Ne,10)}if(v&&Te)Se(de,0,.778,.324,.109,.175,oe(4497041,rA),.121,32),Se(de,0,.867,.324,.109,.005,Qt,.109,32),Lt(de,new wi(.057,.014,8,20),oe(4497041,rA),-.126,.78,.319),et(de,0,.788,.445,.03,.031,.007,rt,12);else if(v&&qe){let ue=He(de,0,.771,.317,.1);_(ue,0,0,0,.358,.192,.129,Dt,.019),_(ue,0,.059,0,.361,.047,.135,rA,.013),_(ue,.029,.104,0,.142,.043,.108,Ee,.008);for(let[Le,Re,nt]of[[.069,.081,Ee],[.103,.071,Ot],[.121,.062,Ee],[.13,.046,4618122]])Se(ue,.023,.003,Le,Re,.03,nt,Re,24).rotation.x=ke/2;et(ue,-.091,.057,.071,.015,.015,.01,sA)}B.push(De)}return F&&e.push(B),(me,De)=>{ne.rotation.x=v?-.027:P?-.022+.058*me*Math.sin(De*3+O*6):C?-.025:.056+me*(.074+.035*Math.sin(De*4)),ne.rotation.y=v?-.169:P?(O?-.16*Math.sign(O):.29)+me*(O?.15:.54)*Math.sin(De*1.49+O*5):C?-.195:-J*.4+.093*me,ne.rotation.z=v?.046:P?.047*Math.sin(O*3.3+1.08):.027,Ae[0].rotation.x=me*(C?-.25:P?-.25-.2*Math.cos(De*3+O*6):-.145+.095*Math.sin(De*4.8)),Ae[1].rotation.x=-me*(C?.25:.039)}}function ie(y,O,V,T,C,J,M,P,v,z){let F=s(y,O,V,M,P,P,[0,v,0],z,y);F.footprint=[T,C];let B=-.3,K=y==="photography"?.066:0;MA(jA(F.root,ei(T,C,J),.458+K,0,B-.458,0,rt,0));for(let H=0;H<4;H++){let Ae=1-H*.038;At(jA(F.root,ei(T*Ae,C*Ae,J),.11,0,B-.126-H*.145,0,eh(Mc[y],H,3),.015))}return F.table=He(F.root,0,B,0),F}let Qe=oe(13998704,13947342),Xe=oe(16768941,15526632),ze=oe(6503220,5592666),Ne=oe(16759443,15657701),tt=oe(16757573,12369087);function gt(y,O,V,T,C=1){let J=He(y,O,V,T);J.scale.setScalar(C),Se(J,0,.111,0,.117,.222,oe(15239526,rA),.155),Se(J,0,.218,0,.169,.052,oe(16426872),.169),Se(J,0,.244,0,.132,.014,ze);for(let M=0;M<9;M++){let P=He(J,0,.211,0,M*2.399),v=oe([5342839,8825449,4102531][M%3],M%3?11845313:10331044),z=M%4*.055;ht(P,[0,0,0],[z,.24,0],.012,v),et(P,z,.21+z*.5,0,.068,.207,.029,v).rotation.z=-z*5}}function R(y,O,V,T,C=1){let J=He(y,O,V,T);J.scale.setScalar(C),Se(J,0,.022,0,.121,.044,tt),ht(J,[0,0,0],[-.077,.429,0],.019,Dt),ht(J,[-.077,.429,0],[.238,.623,0],.019,Dt),et(J,-.077,.429,0,.041,.041,.041,tt);let M=He(J,.268,.554,0);M.rotation.z=.435,Se(M,0,0,0,.153,.163,oe(4355960,Ot),.068,28),et(M,0,-.08,0,.093,.051,.093,mA)}function E(y,O,V,T){let C=He(y,0,0,.012,O);MA(_(C,0,.026,0,2.165,.049,1.757,rt,.008));for(let F=0;F<10;F++)At(_(C,0,.026,(F-4.5)*.176,2.165,.049,.171,F%2?Xe:oe(16771010,Rt),.005));let J=He(C,0,.052,0),M=T?1:-1,P=oe(V,16185076);_(J,0,.856,-.842,2.191,1.732,.083,P,.016),_(J,M*1.053,.767,-.175,.093,1.548,1.357,P,.015),_(J,M*1.053,1.537,-.175,.106,.056,1.392,Xe),_(J,0,1.726,-.842,2.21,.051,.102,Xe);let v=He(J,M*.387,.544,-.789),z=(F,B,K)=>{let H=new jt;return H.moveTo(-F,0),H.lineTo(F,0),H.lineTo(F,.551),H.absarc(0,.551,F,0,ke,!1),H.closePath(),Lt(v,new nA(H,{depth:.022,bevelEnabled:!1,curveSegments:18}),K,0,0,B)};z(.507,0,rt),z(.453,.023,oe(10342364,13555932)),_(v,0,.51,.055,.034,1.023,.035),_(v,0,.54,.056,.953,.042,.038),_(v,0,0,.062,1.08,.071,.183,rt,.01);for(let F of[-1,1])ht(v,[0,.551,.056],[F*.325,.875,.056],.015,rt);return J}function ee(y,O,V,T){let C=He(y,O,0,V);for(let J of[-1,1])for(let M of[-1,1])_(C,J*(T/2-.058),.331,M*.243,.066,.659,.065,Qe,.008);_(C,0,.661,0,T,.08,.63,Qe,.021),_(C,0,.558,.193,T-.073,.127,.18,Xe,.01);for(let J of[-1,1])et(C,J*T*.244,.551,.292,.031,.019,.019,tt);return He(C,0,.707,0)}let pe=ie("jewelry",11.66,4.92,1.625,1.409,1.75,"Jewelry studio","Making by hand",1.69,ys);{let y=E(pe.table,-.39,16764624,!1);_(y,.623,.575,-.639,.673,1.15,.305,Xe,.011);for(let P of[.25,.51,.78,1.05])_(y,.623,P,-.483,.622,.205,.042,Qe,.009),_(y,.623,P,-.449,.126,.025,.05,tt,.01);gt(y,.632,1.144,-.594,.819),gt(y,-.829,0,.678,.836);let O=ae(y,.002,-.213,15102808),V=ee(y,.051,.375,1.66);R(V,-.671,0,-.154,.861),_(V,-.032,.011,-.01,.777,.015,.482,oe(9354684,Rt),.009);let T=St(V,-.059,.039,-.033);for(let P=0;P<=22;P++){let v=P*ke/22;et(T,.246*Math.cos(v),.008,.236*Math.sin(v)-.089,.021,.021,.021,P%3?rt:tt)}et(T,0,.014,.187,.039,.019,.051,oe(16745569,rA));let C=He(V,.543,.009,.038,-.153);Se(C,0,.043,0,.132,.066,oe(4356482,Ot),.137),Se(C,0,.188,0,.083,.247,oe(4356482,Ot),.161),et(C,0,.29,0,.162,.076,.138,oe(4356482,Ot)),Se(C,0,.365,0,.081,.107,oe(4356482,Ot)),Vt(C,[[-.08,.369,-.003],[-.126,.302,.102],[0,.169,.12],[.126,.302,.102],[.08,.369,-.003]],.008,tt),et(C,0,.142,.127,.024,.033,.015,tt);for(let P=0;P<3;P++)Se(V,-.624+P*.103,.048,.171,.047,.092,oe([sA,vs,mA][P],rA));let J=Qc(C,0,.184,.184,.203),M=Qc(T,0,.096,.235,.181);pe.action=[O,P=>T.rotation.x=.48*P],pe.life=(P,v)=>{J(P,v*2%1/.46),M(P,(v*2+.57)%1/.42)}}let Be=ie("reading",-6.54,-5.1,1.596,1.435,3.175,"Reading & writing","Books and papers",1.64,xs);{let y=E(Be.table,.427,15063021,!0),O=He(y,-.562,.01,-.625);for(let M of[-1,1])_(O,M*.409,.808,0,.062,1.61,.305,Qe);for(let M=0;M<5;M++){_(O,0,.032+.385*M,0,.873,.048,.318,Xe);for(let P=0;P<6&&M<4;P++){let v=.194+.1*Math.abs(Math.sin(P*4.35+M*2.659)),z=-.311+.118*P,F=.061+.385*M+v/2,B=[9023420,6577035,14647146,16303477,3043192,9548451][(P+M*5)%6];_(O,z,F,.036,.109,v,.183,oe(B,[11251378,13882841,9869980][(P+M)%3]),.007);for(let K of[1,-1])At(_(O,z,F+K*v*.332,.129,.103,.012,.008,Xe))}}let V=ae(y,.124,-.11,6715308),T=ee(y,.018,.448,1.667);R(T,-.701,.005,-.141,.817);for(let M=0;M<3;M++){let P=He(T,-.414,.044+M*.075,.037,M*.16);_(P,0,0,0,.302,.074,.308,oe([sA,vs,mA][M],rA),.008),_(P,.009,0,.009,.293,.049,.297,iA)}_(T,.133,.014,.03,.531,.027,.318,Rt,.009);let C=St(T,.133,.018,.178);_(C,0,.181,0,.531,.358,.032,oe(9739452,rA),.018),et(C,0,.184,.018,.044,.044,.011,rt),_(T,.617,.008,.06,.285,.012,.358,iA).rotation.y=.163;for(let M=0;M<6;M++)_(T,.617,.017,M*.044-.063,.179,.005,.007,Ot);ht(T,[.436,.022,-.096],[.532,.022,.182],.012,sA),Se(T,.595,.084,-.177,.091,.168,oe(FA)),Se(T,.595,.169,-.177,.078,.003,ze),gt(y,.824,0,.721,.86);let J=[0,1].map(M=>{let P=xr(T),v=Array.from({length:13},(z,F)=>{let B=F/12;return[.058*Math.sin($n*B),.374*B,.015*Math.cos($n*B)]});return Vt(P,v,.025,iA,22),(z,F)=>{let B=(F*3+M*.5)%1;P.visible=z>.01,P.scale.setScalar(.001+z*Math.sin(ke*B)**.71),P.position.set(.573+M*.071+.065*B,.174+.516*B,-.177),P.rotation.y=M*ke+.67*B}});Be.action=[V,M=>C.rotation.x=.124+.239*M],Be.life=(M,P)=>{for(let v of J)v(M,P)}}let we=ie("photography",3.23,-11.91,3.61,2.36,2.19,"Travel & photography","Five places, one camera",1.78,FA);{let H=function($,ve,ye,be,ue,Le,Re,nt,st){let lt=s($,0,0,Re,nt,nt,[ve,ye+Le,be],st,"photography"),ut=St(lt.root,ve,ye,be,ue);return lt.stage=[ve,ye,be,Le],lt.action=[Mt=>ut.position.y=ye+.083*Mt],{it:lt,g:ut}},Ae=function($,ve){let ye=ve?3.127:2.398,be=ve?1.226:1.451,ue=MA(He($)),Le=(nt,st,lt,ut,Mt,Q,N)=>{let Z=wA(st,lt,st),j=wA(ut,Mt,ut),X=j.clone().sub(Z);Se(nt,...Z.lerp(j,.5).toArray(),Q,X.length(),rt,N,4).quaternion.setFromUnitVectors(wA(0,1,0),X.normalize())};for(let nt=0;nt<4;nt++){let st=He(ue,0,0,0,nt*ke/2);ve?(Le(st,.584,.048,.335,.639,.162,.124),Le(st,.329,.626,.183,be,.123,.087),Vt(st,[[-.46,.216,.54],[-.316,.442,.457],[0,.541,.401],[.316,.442,.457],[.46,.216,.54]],.039,rt,24)):(Le(st,.551,.028,.284,.574,.123,.078),Le(st,.284,.568,.121,be,.078,.053))}ve&&_(ue,0,.654,0,.95,.118,.95);let Re=ve?.58:.57;_(ue,0,be,0,Re,ve?.121:.197,Re),Se(ue,0,(be+ye)/2,0,ve?.266:.202,ye-be,rt,.077,4).rotation.y=ke/4,Se(ue,0,ye,0,.142,.146,rt,.119,16),Se(ue,0,(ye+(ve?3.541:3.285))/2,0,.05,(ve?3.541:3.285)-ye,rt,.013)},ne=function($,ve,ye,be,ue,Le,Re,nt=!0){for(let st=0;st<4;st++){let lt=He($,0,0,0,st*ke/2);ht(lt,[-ye,ve,ye],[-ue,be,ue],Le,Re,7),ht(lt,[-ue,be,ue],[ue,be,ue],Le*.78,Re,7),nt&&(ht(lt,[-ye,ve,ye],[ue,be,ue],Le*.565,Re,5),ht(lt,[ye,ve,ye],[-ue,be,ue],Le*.565,Re,5))}},me=function($,ve,ye,be,ue,Le,Re=ue){_($,0,ve,0,ye*1.87,be,ye*1.87,Le);for(let nt of[-1,1])_($,0,ve+nt*be*.509,0,ye*2.01,.033,ye*2.01,Re,.005);for(let nt=0;nt<4;nt++){let st=He($,0,0,0,nt*ke/2);for(let lt=-3;lt<=3;lt++)_(st,lt*ye*.305,ve,ye*.941,.015,be,.013,ue)}},y=we.table,O=oe(2374994,6846339),V=oe(4286585,9608357),T=oe(10147521,15265518),C=oe(16772553,16777215),J=oe(16761397,15657437),M=oe(12940363,12497839),P=oe(10048324,10654864),v=oe(15942960,11119017),z=oe(8754586,13421772),F=oe(7850982,14213604),B=2*ke,K=($,ve,ye,be,ue,Le,Re,nt,st=1)=>jA($,ei(be,ue,st),Re,ve,Le,ye,nt,.009);At(K(y,0,0,3.481,2.234,.005,.055,F,2.19)),K(y,-.24,-.05,3.146,1.977,.069,.066,T,2.38),K(y,-.14,-.59,2.798,1.316,.14,.076,C,2.29),K(y,-2.028,.719,1.35,1.122,.126,.067,C,.49),K(y,2.069,.717,1.143,1.128,.105,.055,T,.96),K(y,-.07,1.162,1.321,1.006,.081,.079,C,.11);for(let $ of[-1,1]){let ve=He(y,$*.956,.159,.907,-$*1.06);for(let ye=0;ye<6;ye++)_(ve,Math.sin(ye*1.6)*.027,.002,(ye-2.5)*.18,.29,.035,.149,iA,.016).rotation.y=.13*Math.sin(ye)}{let{g:$}=H("paris",-1.387,.228,-1.123,.199,3.5,"Eiffel Tower","Paris",15639673);$.scale.setScalar(.98),At($),Ae($,!0);let ve=[[.061,.591,.112],[.344,.452,.091],[.635,.344,.082],[.907,.254,.064],[1.21,.179,.052]];for(let be=0;be<4;be++){let ue=He($,0,0,0,be*ke/2);_(ue,.591,.041,.591,.299,.082,.299,C,.017);for(let Re=1;Re<ve.length;Re++){let[nt,st,lt]=ve[Re-1],[ut,Mt,Q]=ve[Re];for(let N of[-1,1]){for(let Z of[-1,1])ht(ue,[st+N*lt,nt,st+Z*lt],[Mt+N*Q,ut,Mt+Z*Q],.021,P,7);ht(ue,[st+N*lt,nt,st+lt],[Mt-N*Q,ut,Mt+Q],.014,M,6),ht(ue,[st+lt,nt,st+N*lt],[Mt+Q,ut,Mt-N*Q],.014,M,6)}_(ue,Mt,ut,Mt,2*Q+.027,.037,2*Q+.027,M)}let Le=Re=>[.482*Re,.548-.372*(1-Math.sqrt(1-Re*Re)),.397+.153*Re*Re];Vt(ue,Array.from({length:25},(Re,nt)=>Le(Math.sin((nt/24-.5)*ke))),.032,P);for(let Re=-4;Re<=4;Re++)ht(ue,Le(Re*.208),[Re*.091,.607,.411],.013,M);for(let Re of[-1,1])ht(ue,[Re*.294,.717,.342],[0,1.166,.217],.015,M)}me($,.656,.467,.102,P,O,M),me($,1.237,.287,.098,P,M,P);let ye=.192;for(let be=1;be<=11;be++){let ue=.049+.143*Math.pow(1-be/11,2.05);ne($,1.288+(be-1)*.166,ye,1.288+be*.166,ue,.017,P),ye=ue}me($,3.141,.115,.081,P,O,M),Se($,0,3.228,0,.081,.109,P,.054,10),Se($,0,3.405,0,.022,.281,P,.011,9),et($,0,3.548,0,.024,.024,.024,tt,8)}{let{g:$}=H("tokyo",1.398,.227,-1.057,-.31,3.535,"Tokyo Tower","Tokyo",16744550);$.scale.y=1.068,At($),Ae($,!1);let ve=oe(16776692,rt),ye=[[.06,.567],[.307,.41],[.547,.299],[.792,.227],[1.046,.177],[1.268,.147],[1.47,.122],[1.68,.108],[1.87,.091],[2.061,.08],[2.25,.065],[2.428,.056]];for(let be=1;be<ye.length;be++){let[ue,Le]=ye[be-1],[Re,nt]=ye[be],st=[3,4,8,9].includes(be)?ve:v;if(ne($,ue,Le,Re,nt,be<4?.038:be<7?.028:.022,st,be>=3),be<4)for(let lt=0;lt<4;lt++){let ut=He($,0,0,0,lt*ke/2);be===1&&_(ut,Le,.044,Le,.244,.088,.244,Rt,.012);for(let Mt of[1,-1])ht(ut,[Mt*(Le-.123),ue,Le],[Mt*(nt-.069),Re,nt],.021,st),ht(ut,[Mt*Le,ue,Le],[Mt*(nt-.069),Re,nt],.016,st);be===2&&Vt(ut,[[-.382,.267,.407],[-.27,.421,.355],[0,.491,.307],[.27,.421,.355],[.382,.267,.407]],.025,v,14)}}_($,0,.148,0,.718,.291,.714,ve,.015),_($,0,.22,0,.731,.071,.722,O),_($,0,.855,0,.111,1.11,.118,v),me($,1.464,.287,.184,v,O,ve),_($,0,1.459,0,.555,.028,.555,v),Se($,0,2.439,0,.131,.162,ve,.131,14),Se($,0,2.423,0,.137,.082,O,.137,14);for(let be=0;be<8;be++)Se($,0,2.568+.095*be,0,.064-.0063*be,.096,be%2?ve:v,.058-.0063*be,12);et($,0,3.284,0,.022,.027,.022,v,8)}{let{g:$,it:ve}=H("nyc",.015,.225,-1.322,-.18,2.49,"Statue of Liberty","New York",8898487);$.scale.setScalar(.876);let ye=oe(4431760,12174019),be=oe(8572593,15002087),ue=oe(2716774,10397866),Le=oe(14924679,14802651),Re=(Q,N,Z,j,X)=>Se($,0,Q,0,Z*.7071,N,X,j*.7071,4).rotation.y=ke/4,nt=new jt(Array.from({length:22},(Q,N)=>{let Z=N%2?.507:.681;return new Oe(Z*Math.sin(N*ke/11),Z*Math.cos(N*ke/11))}));jA($,nt,.112,0,0,0,Le,.009),Re(.17,.1,.794,.73,C),Re(.295,.18,.671,.61,Le),Re(.41,.051,.68,.68,C),Re(.614,.379,.62,.51,Le),Re(.798,.057,.627,.627,C),Re(.904,.164,.522,.522,Le),Re(1.001,.057,.651,.651,C),Re(1.072,.091,.494,.481,z);for(let Q=0;Q<4;Q++){let N=He($,0,0,0,Q*ke/2);for(let Z=-1;Z<=1;Z++)_(N,.145*Z,.902,.261,.071,.117,.008,V);_(N,0,.585,.292,.163,.248,.019,M).rotation.x=-.144}se($,[[1.109,.23,.19,0],[1.21,.221,.177,-.016],[1.493,.182,.142,.011],[1.637,.145,.119,.007],[1.799,.172,.116,0],[1.914,.224,.109,0],[1.979,.107,.068,0],[1.99,0,0,0]],50,ye,([Q,N,Z,j],X)=>{let ce=B*X,Ce=1+.082*Math.sin(ce*10+1.25*Q);return[j+Math.sin(ce)*N*Ce,Q,Math.cos(ce)*Z*Ce]},!1,!0);for(let Q=0;Q<4;Q++)Vt($,[[.173,1.944-.024*Q,.064],[-.002,1.838-.044*Q,.127],[-.154,1.79-.083*Q,.077]],.017,Q%2?ue:be,9);for(let Q=-1;Q<=1;Q++)Vt($,[[.163,1.693+.088*Q,.046],[-.039+.066*Q,1.38,.153],[-.093+.091*Q,1.12,.166]],.017,be,9);Se($,0,2.008,0,.065,.165,ye),et($,0,2.117,-.037,.145,.166,.133,ue),et($,0,2.103,.043,.117,.14,.109,be),et($,0,2.093,.147,.018,.028,.021,ye,9);for(let Q of[-1,1])ht($,[Q*.035,2.124,.138],[Q*.073,2.13,.125],.009,ue,7);Se($,0,2.202,0,.164,.067,ye,.137,22),Se($,0,2.224,0,.164,.024,be,.158,22);for(let Q=-3;Q<=3;Q++){let N=Q*.443,Z=He($,0,2.129,0);Z.rotation.z=N,Se(Z,0,.225,-.004,.034,.219,be,0,6)}ht($,[.164,1.901,0],[.247,1.57,.038],.091,ye,10);let lt=He($,.23,1.754,.138,.33);lt.rotation.z=-.378,_(lt,0,.029,0,.199,.36,.082,ue,.009),_(lt,0,.044,.044,.164,.291,.009,ye),ht($,[.248,1.59,.048],[.18,1.626,.205],.066,be),et($,-.162,1.883,.015,.099,.106,.106,ye,11),ht($,[-.168,1.89,.012],[-.327,2.071,.001],.096,ye),ht($,[-.313,2.043,.001],[-.335,2.073,.001],.108,be),Vt($,[[-.356,2.044,.075],[-.252,1.913,.121],[-.128,1.861,.092]],.017,be,10),ht($,[-.319,2.024,0],[-.407,2.36,.018],.057,be),et($,-.411,2.344,.021,.069,.079,.066,be);let ut=He($,-.42,2.346,.015);Se(ut,0,.082,0,.032,.319,ye,.061,12),Se(ut,0,.174,0,.128,.042,ue,.128,16),Se(ut,0,.224,0,.069,.085,be,.093,14);let Mt=St(ut,0,.265,0);et(Mt,0,.053,0,.079,.101,.059,J,11),Se(Mt,.015,.144,0,.07,.171,tt,.002,8).rotation.z=-.342,ve.action.push((Q,N)=>Mt.scale.y=1+Q*(.16+.124*Math.sin(6*N)))}{let{g:$}=H("rome",-2.026,.204,.763,.324,1.075,"Colosseum","Rome",16556407),ve=oe(16768425,16316143),ye=oe(14721136,14867158);$.scale.set(1.255,1.064,1.255*156/188),Se($,0,.031,0,1.034,.065,ye,1.034,52),Se($,0,.074,0,.937,.036,M,.932,52),Se($,0,.139,0,.74,.123,P,.74,44),Se($,0,.206,0,.377,.024,ye,.377,40);let be=At(He($));MA(Se($,0,.254,0,.72,.132,rt,.636,48));for(let N=0;N<7;N++){let Z=(N-3)*.087;_(be,Z,.238,0,.034,.049,.58*Math.sqrt(1-Z*Z/.106),ve)}for(let N=0;N<7;N++){let Z=.354+N*.055,j=Z+.055,X=.295+.043*N;Ri(be,[[Z,.116],[j,.116],[j,X],[Z,X],[Z,.116]],0,0,0,N%2?ve:ye,48)}for(let N=0;N<12;N++){let Z=He(be,0,0,0,B*N/12);_(Z,0,.435,.553,.031,.021,.478,C).rotation.x=-.664}let ue=MA(He($)),Le=18,Re=B/Le,nt=(N,Z,j,X)=>{let ce=[[.79,j],[.936,j],[.936,X],[.79,X],[.79,j]],Ce=new fs(ce.map(Ve=>new Oe(...Ve)),(Z-N)*5,(N-.5)*Re,(Z-N)*Re);if(Lt(ue,Ce,rt,0,0,0),Z-N!==Le)for(let Ve of[N,Z]){let Ye=He(ue,0,0,0,(Ve-.5)*Re);_(Ye,0,(X+j)/2,.862,.01,X-j,.146)}};nt(0,Le,.063,.538),nt(4,15,.538,.92);let st=(N,Z)=>[.942*Math.sin(N),Z,.942*Math.cos(N)];for(let N=0;N<Le;N++){let Z=N>=4&&N<15;for(let j=0;j<(Z?3:2);j++){let X=N*Re,ce=.088+j*.228,Ce=Array.from({length:11},(Ve,Ye)=>st(X-.097*Math.cos(ke*Ye/10),ce+.072+.089*Math.sin(ke*Ye/10)));TA(ue,[st(X-.097,ce),...Ce,st(X+.097,ce)])}for(let j of Z?[.3,.53,.76]:[.3])TA(ue,Array.from({length:6},(X,ce)=>st((N-.5+ce/5)*Re,j)))}let lt=24,ut=.923,Mt=2*ut*Math.tan(ke/lt),Q=new jt;Q.moveTo(-Mt/2,0),Q.lineTo(-.077,0),Q.lineTo(-.077,.102),Q.absarc(0,.102,.077,ke,0,!0),Q.lineTo(.077,0),Q.lineTo(Mt/2,0),Q.lineTo(Mt/2,.214),Q.lineTo(-Mt/2,.214),Q.closePath();for(let N=0;N<lt;N++){let Z=At(He($,0,.063,0,B*N/lt)),j=N<5||N>=21?2:N===5||N===20?3:4;for(let X=0;X<j;X++){let ce=X*.236,Ce=X%2?ve:ye;if(X<3)Lt(Z,new nA(Q,{depth:.097,bevelEnabled:!1,curveSegments:5}),Ce,0,ce,ut-.079),At(Se(Z,-Mt/2,ce+.106,ut+.016,.019,.212,ve,.019,7)),At(_(Z,-Mt/2,ce+.178,ut+.015,.053,.023,.051,ve));else{if(_(Z,0,ce+.109,ut-.034,Mt,.221,.105,ve),N%2)for(let Ve of[ut+.021,ut-.09])_(Z,0,ce+.139,Ve,.066,.092,.014,P);_(Z,-Mt/2,ce+.103,ut+.018,.041,.216,.041,ye)}_(Z,0,ce+.223,ut-.033,Mt+.02,.032,.159,ve)}j>=3&&(_(Z,0,.331,.794,.212,.517,.085,ye),_(Z,0,.599,.784,.216,.031,.122,ve),Lt(Z,new nA(Q,{depth:.061,bevelEnabled:!1,curveSegments:5}),ve,0,.526,.731).scale.set(.829,.836,1))}}{let{g:$}=H("beijing",2.105,.167,.71,-.194,1.54,"Temple of Heaven","Beijing",4816832),ve=oe(15658737,rt),ye=oe(2315425,11254226),be=oe(4159674,13226974),ue=oe(1587566,8554388),Le=oe(3246469,10268337),Re=oe(16763731,iA),nt=oe(13121586,12566977),st=oe(8858418,9405315),lt=At(He($)),ut=(j,X,ce,Ce,Ve)=>Se(j,0,ce,0,X,Ce,Ve,X,64),Mt=.068;for(let j=0;j<3;j++){let X=.963*[1,.8781838316722037,.7552602436323367][j],ce=(j+1)*Mt;ut($,X,ce-Mt/2,Mt,ve),ut(lt,X+.012,ce-.008,.017,iA);for(let Ce=0;Ce<4;Ce++){let Ve=He(lt,0,ce,0,Ce*ke/2),Ye=Math.asin(.127/X),ct=(ke/2-2*Ye)/8;for(let Ie=0;Ie<=8;Ie++){let pt=Ye+Ie*ct,xt=He(Ve,0,0,0,pt);if(Se(xt,0,.035,X-.016,.012,.07,iA,.011,8),(Ie===0||Ie===8)&&et(xt,0,.073,X-.016,.014,.016,.014,ve,8),Ie<8){let Ge=He(Ve,0,0,0,pt+ct/2),Et=(X-.016)*2*Math.sin(ct/2),vt=(X-.016)*Math.cos(ct/2);_(Ge,0,.024,vt,Et,.029,.011,ve),_(Ge,0,.051,vt,Et,.01,.014,iA)}}let ft=He($,0,ce-Mt,0,Ce*ke/2);for(let Ie=0;Ie<4;Ie++)_(ft,0,(4-Ie)*Mt/8,X+.012+Ie*.028,.237,(4-Ie)*Mt/4,.029,ve);for(let Ie of[-.121,0,.121])_(ft,Ie,Mt/2+.012,X+.05,Ie?.018:.056,.014,.143,Ie?iA:Rt).rotation.x=.53}}ut($,.532,.223,.044,iA),ut($,.449,.398,.324,st);let Q=B/12;for(let j=0;j<12;j++){let X=He(lt,0,0,0,j*Q);_(X,0,.388,.446,.211,.279,.021,nt);for(let Ce of[-1,1]){_(X,.045*Ce,.411,.459,.078,.141,.009,st),_(X,.045*Ce,.303,.459,.079,.059,.009,st);for(let Ve=-1;Ve<=1;Ve++)_(X,.045*Ce+Ve*.019,.411,.465,.005,.135,.005,nt),_(X,.045*Ce,.411+.036*Ve,.465,.078,.005,.005,nt);et(X,.014*Ce,.327,.466,.006,.006,.007,Re,8)}let ce=He($,0,0,0,(j+.5)*Q);Se(ce,0,.392,.476,.022,.304,nt,.02,10),At(Se(ce,0,.265,.476,.03,.045,iA,.028,10))}let N=[[.6,.608,.384,.12],[.854,.503,.291,.124],[1.117,.392,.043,.286]];for(let[j,[X,ce,Ce,Ve]]of N.entries()){let Ye=[.472,.374,.28][j];ut($,Ye,X-.071,.142,Le),ut(lt,Ye+.009,X-.119,.015,Re),ut(lt,Ye+.011,X-.042,.016,ue);for(let ft=0;ft<24;ft++){let Ie=He(lt,0,X,0,ft*B/24);_(Ie,0,-.067,Ye+.009,.022,.091,.025,ft%2?ue:nt),_(Ie,0,-.041,Ye+.035,.047,.023,.087,Le),_(Ie,0,-.059,Ye+.055,.024,.013,.033,Re)}let ct=Array.from({length:10},(ft,Ie)=>{let pt=Ie/9;return[ce-(ce-Ce)*pt,Ve*(.21*pt+.79*pt*pt)]});Ri($,[[0,-.047],[ce-.04,-.042],[ce,-.011],...ct,[0,Ve]],0,X,0,ye,72),Ri(lt,[[ce-.036,-.044],[ce+.003,-.016],[ce+.003,-.003],[ce,0]],0,X,0,ue,72),ut(lt,ce+.005,X,.009,be);for(let ft=0;ft<48;ft++){let Ie=ft*B/48,pt=ct.map(([xt,Ge])=>[xt*Math.sin(Ie),X+Ge,xt*Math.cos(Ie)]);Vt(lt,pt,.0036,be,10)}}_(lt,0,1.021,.328,.095,.139,.023,Re,.005),_(lt,0,1.021,.345,.081,.126,.012,ue),[[[1,0,2,1],[0,2,3.6,2,2,4.8,0,6.5],[2,4.7,2,10],[2,5,3.7,6.6],[9.6,.4,5,1.6,5,5,4.7,8,3.7,10],[5,4,10,4],[8,4,8,10]],[[3,0,2,2,0,4.2],[2,2,9.7,2],[2.3,7.2,2.3,4.5,9,4.5],[0,7.2,10,7.2],[6,2,6,10]],[[0,10,.8,6,.8,.7,5,.7,5,2.7,.8,2.7],[1,4.7,5.3,4.7],[2.2,3.2,2.2,7],[4,3.2,4,7],[1,7,5.2,7],[2.5,8,1.4,10],[3.8,8,4.8,9.4],[5.6,4,6.5,2.8,6.5,.7,8.8,.7,8.8,3.4,10,3.4],[5.6,5,9.4,5,8.2,7.5,5.5,10],[6.1,5.5,7.6,8,10,10]]].forEach((j,X)=>{let ce=(Ce,Ve)=>[(Ce-5)*.0035,1.078-X*.041-Ve*.00325,.352];for(let Ce of j)for(let Ve=2;Ve<Ce.length;Ve+=2)ht(lt,ce(Ce[Ve-2],Ce[Ve-1]),ce(Ce[Ve],Ce[Ve+1]),.00134,Re,5)}),ut($,.067,1.398,.027,Re),Se($,0,1.427,0,.055,.048,Re,.031,24),et($,0,1.47,0,.058,.054,.058,Re,22),Se($,0,1.526,0,.026,.052,Re,.004,16);for(let[j,X,ce]of[[2.87,-.195,.7],[3.11,.108,.54]])yr(y,j,X,ce,.109,1)}for(let[$,ve,ye,be]of[[-2.901,-.375,.625,.14],[-2.49,-.673,.627,.192],[-.659,.283,.45,.19],[.924,.109,.504,.208],[-.72,-.541,.418,.21],[.54,-.615,.374,.21]])yr(y,$,ve,ye,be,$<0?4:1);for(let[$,ve,ye]of[[-1.527,1.815,.084],[-1.318,1.69,.102],[1.232,1.472,.092],[1.094,1.554,.068],[3.066,.961,.084]]){let be=Lt(y,new as(ye),z,$,.115,ve);be.scale.y=.662}let De=He(y,-.203,.171,1.023,.792);De.scale.setScalar(1.074);let G=ae(De,0,0,3565994,!0),de=He(De,0,0,.591);for(let $=0;$<3;$++){let ve=$*ke*2/3,ye=[.346*Math.sin(ve),.019,.346*Math.cos(ve)];VA(de,[0,.869,0],ye,.018,Dt)}let Te=St(de,0,.913,0);Se(Te,0,-.026,0,.061,.149,Dt),_(Te,0,.099,0,.391,.226,.161,Dt,.027),_(Te,-.061,.231,0,.165,.058,.101,Dt,.014);for(let[$,ve,ye]of[[.093,.106,Ot],[.148,.097,Dt],[.19,.101,Ot],[.202,.087,3688544],[.206,.061,6723246]])Se(Te,0,.099,$,ve,.062,ye,ve,28).rotation.x=ke/2;let qe=Qc(Te,0,.099,.284,.205);we.action=[G,$=>Te.rotation.x=-.145*$],we.life=($,ve)=>qe($,(ve*2+.022)%1/.23)}let ot=s("balloon",-2.546,-3.626,"Up in the air","Travel & photography","",[0,2.93,0],sA,"photography");{let y=St(ot.root),O=[15948630,16772549,16760628,16772549,4898483,16772549,16747362,16772549],V=oe(13468753,12301485),T=oe(9456949,9342863),C=[[.65,.208],[.76,.227],[.938,.346],[1.145,.527],[1.351,.674],[1.578,.768],[1.806,.813],[2.06,.789],[2.265,.691],[2.423,.516],[2.522,.296],[2.553,.116],[2.555,0]],J=16,M=At(He(y)),P=MA(He(y)),v=new qA(C.map(([B,K])=>wA(B,K,0))).getPoints(72);Ri(P,v.map(({x:B,y:K})=>[1.03*K,B]),0,0,0,rt,80);for(let B of[-.535,.535]){let K=v.slice(0,-1).map(({x:H,y:Ae})=>[Math.sin(B)*(Ae*1.03+.012),H,Math.cos(B)*(Ae*1.03+.012)]);TA(P,K)}for(let B=0;B<J;B++){let K=O[B%8],H=([Ae,ne],me)=>{let De=(B+me)*ke*2/J,G=ne*(1+.052*Math.sin(me*ke));return[G*Math.sin(De),Ae,G*Math.cos(De)]};if(se(M,C,8,oe(K,B%2?rt:B%4?14935011:13092807),H),At(Vt(y,C.slice(0,-1).map(Ae=>H(Ae,0)),.0065,oe(16772549,14540253),25)),B%2===0){let Ae=2*ke*B/J,ne=(De,G)=>[De*Math.sin(Ae),G,De*Math.cos(Ae)];ht(B%4===0?M:y,ne(.178,.237),ne(.208,.669),.009,T,6),ht(M,ne(.208,.669),ne(.645,1.316),.007,T,5);let me=Array.from({length:11},(De,G)=>{let de=G/10,Te=Ae+de*ke*4/J,qe=1.31-.149*Math.sin(de*ke),$=(.659-.109*Math.sin(de*ke))*(1+.052*Math.abs(Math.sin(2*de*ke)));return[$*Math.sin(Te),qe,$*Math.cos(Te)]});Vt(M,me,.009,oe(16431960,14737632),16),et(M,...me[0],.024,.024,.024,tt,8)}}Se(y,0,2.555,0,.121,.022,tt,.112,32),Se(y,0,.686,0,.213,.092,oe(14707020,11184288),.239,32),Se(y,0,.644,0,.219,.028,T,.223,32);let z=He(y,0,0,0,.352);_(z,0,.133,0,.31,.259,.31,V,.034),_(z,0,.251,0,.369,.053,.369,T,.027),_(z,0,.277,0,.279,.008,.279,Dt,.004);for(let B=0;B<4;B++){let K=He(z,0,0,0,B*ke/2);ht(K,[.13,.251,.13],[.112,.482,.112],.012,Dt),_(K,0,.479,.112,.244,.022,.024,Dt);for(let H=0;H<4;H++)At(_(K,0,.045+.043*H,.155,.279,.01,.015,tt));et(K,-.09,.168,.17,.049,.068,.045,Xe,10),Se(K,-.09,.226,.17,.023,.04,T)}Se(y,0,.503,0,.077,.091,Dt,.079);let F=St(y,0,.54,0);Se(F,0,.08,0,.042,.16,tt,.009,10),ot.hits=[[ot.root,[[0,.08,0],[0,2.33,0]],.252],[ot.root,[[0,1.49,0],[0,1.878,0]],.721]],ot.life=(B,K)=>{let H=K*$n;y.position.x=.092*B*Math.sin(H),y.position.y=B*(.167-.152*Math.cos(2*H)),y.rotation.y=B*(.188+.157*Math.sin(H)),y.rotation.z=-.053+B*.044*Math.sin(H+.61),F.scale.y=1+B*(.224+.088*Math.sin(H*7))}}function We(y){function O(J,M,P,[v,z],[F,B],K,H){let Ae=s(J,v,z,"","","",[0,0,0],P.color,P.id);Ae.zone=P.id,Ae.landing=M,Ae.arrival=P;let ne=St(Ae.root);return Ae.hits=[],Ae.place=()=>{let me=P.root.position,De=Ae.root.position;H&&De.set(H.root.position.x+v,0,H.root.position.z+z);let G=me.x+F-De.x,de=me.z+B-De.z;Ae.root.rotation.y=-Math.atan2(de,G),ne.scale.x=Math.hypot(G,de)/K},{item:Ae,path:ne}}let V=oe(4356482,9737364);function T(J,M,P,v,{count:z,rest:F,from:B,to:K,period:H,clearance:Ae,end:ne=1},me){let{smoothstep:De,lerp:G}=gA,de=[],Te=J.id==="passage"?.34:.25;J.hits.push([M,Array.from({length:z+1},(Le,Re)=>v(Re/z)),Te]);let[qe,$,ve]=v(F);J.hits.push([M,[[qe,$,ve],[qe,$+(J.id==="passage"?.83:.12),ve]],.36]);for(let Le=0;Le<z;Le++){let Re=(Le+.5)*ne/z,nt=wA(...v(Re)),st=Q=>wA(...v(Q)).sub(nt).toArray(),lt=St(M,...nt.toArray()),ut=st(Re-.235*ne/z),Mt=st(Re+.235*ne/z);VA(lt,ut,Mt,.016,V),de.push({u:Re,dash:lt})}J.trip={craft:P,path:M,curve:v,marks:de,from:B,to:K,rest:F,period:H};let ye=Math.asin((2*F-B-K)/(K-B)),be=ye,ue=0;J.sail=(Le,Re,nt)=>{nt?(be=ye,ue=0):(ue=gA.damp(ue,Le?1:0,Le?14:8,Re),Le&&(be+=Re*2*ke/H),!Le&&ue<.001&&(be=ye,ue=0));let st=G(F,G(B,K,.5+.5*Math.sin(be)),ue),[lt,ut,Mt]=v(st);P.position.set(lt*M.scale.x,ut,Mt);let Q=De(-Math.cos(be),-.39,.39);me(st,ue,be,Q);for(let{dash:N,u:Z}of de){let j=Z-st,X=j<0?Ae[0]:Ae[1],ce=De(Math.abs(j),X-.026,X+.035);N.visible=ce>.012,N.scale.setScalar(ce)}return!nt&&(Le||ue>0)}}function C(J,M,P,v,z){let F=new Jt;F.setAttribute("position",new Pt([...M,...P,...v,...M,...v,...P],3)),F.computeVertexNormals(),Lt(J,F,z,0,0,0)}{let K=function(Ae,ne,me){let De=new jt(Ae.map(([G,de])=>new Oe(G,-de)));jA(v,De,.025,0,me,0,ne,.009)},{item:J,path:M}=O("bookFlight","reading",we,[1.375,-.52],[-3.52,1.055],6.57,Be),P=Ae=>[6.57*Ae,-.46+.736*Math.sin(ke*Ae),-.118*Math.sin(ke*Ae)],v=St(J.root);J.hits.push([v,[[-.34,0,0],[.39,0,0]],.265]);let z=oe(16774363),F=oe(3906974,Rt),B=oe(15751752,Rt);et(v,0,0,0,.486,.072,.076,z,24),et(v,.296,.049,0,.073,.02,.056,oe(3355992,10790052));for(let Ae of[-1,1])K([[.161,0],[-.113,Ae*.466],[-.208,Ae*.456],[-.066,0]],F,-.003),K([[-.286,0],[-.433,Ae*.184],[-.495,Ae*.178],[-.409,0]],B,.015);let H=new jt;H.moveTo(-.294,.032),H.lineTo(-.444,.186),H.lineTo(-.498,.186),H.lineTo(-.439,.02),H.closePath(),Lt(v,new nA(H,{depth:.016,bevelEnabled:!1}),B,0,0,-.008),T(J,M,v,P,{count:17,rest:.461,from:.173,to:.827,period:7.6,clearance:[.098,.099]},(Ae,ne,me,De)=>{let G=ke*Math.cos(Ae*ke)/(6.57*M.scale.x),de=Math.atan(.118*G)-ke*De;v.rotation.set(-.18+.178*ne*Math.sin(me),de,Math.atan(.736*G)*Math.cos(De*ke),"YXZ")})}{let{item:J,path:M}=O("lakeFlight","to",we,[5.86,-5.1],[1.54,2.276],5.28),P=z=>[5.28*z,-.333-.205*z+.256*Math.sin(ke*z),-.415*Math.sin(ke*z)],v=St(J.root);et(v,0,0,0,.075,.075,.075,oe(16077890,13027014),16),T(J,M,v,P,{count:10,rest:.515,from:.143,to:.89,period:5.5,clearance:[.064,.064]},(z,F)=>v.scale.setScalar(.85+.43*F))}{let{item:J,path:M}=O("passage","to",pe,[8.35,-.37],[-1.41,.34],5.64),P=B=>[5.64*B,-.738,1.15*Math.sin(ke*B)],v=St(J.root);J.hits.push([v,[[-.23,.377,0],[.23,.377,0]],.43]);let z=new jt;z.moveTo(-.546,.216),z.lineTo(.606,.26),z.quadraticCurveTo(.407,.013,.294,.013),z.lineTo(-.302,.013),z.quadraticCurveTo(-.469,.026,-.546,.216);let F=new nA(z,{depth:.255,bevelSize:.014,bevelThickness:.011,bevelSegments:2});Lt(v,F,oe(15292500,rt),0,0,-.128),VA(v,[-.026,.222,0],[-.026,1.055,0],.019,Qe),C(v,[-.069,.996,0],[-.069,.334,0],[-.485,.334,.033],oe(mA)),C(v,[.009,.874,0],[.009,.324,0],[.49,.341,-.039],oe(FA)),C(v,[-.026,1.062,0],[-.026,.936,0],[-.256,1.012,0],oe(sA));for(let B of[-1,1])At(Vt(v,[[-.68,.011,B*.306],[-.343,.018,B*.255],[.307,.016,B*.207]],.012,oe(IA,Ot),10));T(J,M,v,P,{count:20,rest:.489,from:.326,to:.813,period:7.4,clearance:[.17,.102]},(B,K,H,Ae)=>{v.position.y+=K*.032*Math.sin(H*4);let ne=.72+.45*(B-.489)+ke*Ae;v.rotation.set(0,gA.lerp(.72,ne,K),.03+K*.054*Math.sin(H*5),"YXZ")})}{let{item:J,path:M}=O("walkway","pit",y,[.823,3.765],[-1.31,-.298],4.31),P=(z,F=0,B=0)=>[4.31*z,.028-.301*z+.289*Math.sin(z*ke)+B,.196*Math.sin(z*ke)+F];J.hits.push([M,Array.from({length:17},(z,F)=>P(F/16,0,.083)),.216]);let v=oe(13998704,15395562);for(let z=0;z<20;z++){let F=P(z/20),B=P((z+1)/20),K=_(M,(F[0]+B[0])/2,(F[1]+B[1])/2,(F[2]+B[2])/2,.227,.074,.356,z%2?Xe:v);K.rotation.z=Math.atan2(B[1]-F[1],B[0]-F[0]),K.rotation.y=-Math.atan2(B[2]-F[2],B[0]-F[0])}for(let z of[-.154,.154]){let F=Array.from({length:17},(B,K)=>P(K/16,z,.208));At(Vt(M,F,.016,v,24)),TA(M,F);for(let B=0;B<=5;B++){let K=P(B/5,z,.028),H=P(B/5,z,.211);VA(M,K,H,.017,v)}}}{let{item:J,path:M}=O("letter","hk",Be,[-8.79,1.62],[.24,1.18],5.59),P=B=>[5.59*B,1.18-1.4*B-.365*B*Math.sin(ke*B),.7*Math.sin(ke*B)],v=St(J.root);J.hits.push([v,[[-.36,0,0],[.37,0,0]],.33]);let z=[.53,.06,0],F=[-.325,-.136,.013];for(let B of[-1,1]){let K=[-.26,.044,B*.056],H=[-.545,.15,B*.421];C(v,z,H,K,oe(B<0?xs:iA,rt)),C(v,z,K,F,oe(8295354,rA))}T(J,M,v,P,{count:14,end:.872,rest:.435,from:.193,to:.637,period:5.2,clearance:[.152,.15]},(B,K,H,Ae)=>{let ne=-.408+.87*(B-.435)-ke*Ae;v.position.y+=K*.047*Math.sin(H*3),v.rotation.set(-.22+K*.34*Math.sin(H),gA.lerp(-.408,ne,K),.194+K*(.085*Math.sin(H*2)-.38*Ae),"YXZ")})}}let _e=ie("podcast",4.23,7.72,1.937,1.604,.651,"HCI Insiders","Podcast studio",2.088,16095608);{let y=He(_e.table,0,0,0,-.043),O=oe(11818560,10854041),V=oe(3101285,6909296);MA(Se(y,0,.046,0,1.45,.089,rt,1.45,80)).scale.z=.9,At(Se(y,0,.026,0,1.47,.043,oe(16770749,16053235),1.473,56)).scale.z=.904,At(Se(y,0,.059,0,1.396,.027,oe(15565675,14606046),1.396,56)).scale.z=.903,At(Se(y,0,.079,0,1.345,.025,oe(16770749,16053235),1.345,56)).scale.z=.9;let T=He(y,0,.09,0);for(let H=-12;H<=12;H++){let Ae=H*.084,ne=He(T,1.57*Math.sin(Ae),0,-1.327*Math.cos(Ae),-Ae),me=2.201-.616*Math.pow(Math.abs(H)/12,2.6);At(_(ne,0,me*.5,0,.129,me,.112,oe(H%2?8295354:5466244,H%2?15132390:13619151),.028)),H%2===0&&MA(_(ne,0,me*.5,0,.251,me,.1,rt,.012))}let C=St(T,-.004,1.887,-.986);C.rotation.x=-.185,_(C,0,0,0,1.81,.361,.118,oe(4207449,rt),.048);for(let H of[-1,1])_(C,H*.532,0,-.132,.054,.135,.194,Dt,.009);let P={value:0},v=(H,Ae)=>{P.value=H*(.52+.48*Math.cos(Ae*4.1))};_e.mountLabel=()=>{let H=document.createElement("canvas");H.width=2048,H.height=416;let Ae=H.getContext("2d");Ae.fillStyle="black",Ae.fillRect(0,0,H.width,H.height),Ae.fillStyle="white",Ae.font='bold 273px "Helvetica Neue",Arial,sans-serif',Ae.textAlign="center";let ne=_e.name,me=Ae.measureText(ne);Ae.translate(1107,208+(me.actualBoundingBoxAscent-me.actualBoundingBoxDescent)/2),Ae.scale(1586/me.width,1),Ae.fillText(ne,0,0);let De=new Cn(H);De.anisotropy=4;let G=new $t({uniforms:{title:{value:De},light:P,amount:_e.shade},vertexShader:`varying vec2 panel;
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
      }`}),de=new kt(new NA(1.76,.324),G);de.position.z=.061,de.userData.item=_e,C.add(de),A.push(de)};let z=He(T,0,0,.178);Se(z,0,.055,0,.413,.077,Dt,.408,32),Se(z,0,.369,0,.111,.548,tt),Se(z,0,.642,0,.792,.099,O,.793,56),Se(z,0,.691,0,.797,.046,Xe,.798,56);let F=[v];for(let[H,[Ae,ne,me,De,G]]of[[-1.043,-.011,.923,5872539,"cohost"],[0,-.765,-.042,16551525,"clara"],[1.041,-.011,-.944,14322748,"guest"]].entries()){F.push(ae(T,Ae,ne,De,!1,me,G,!0));let de=He(T,Ae,.719,ne,me),Te=H===0?-.16:H===1?.431:.164;de.scale.y=H===1?.694:.735,Se(de,Te,.021,.73,.115,.041,Dt,.108,22),VA(de,[Te,.044,.73],[Te,.212,.808],.016,Dt),VA(de,[Te,.212,.808],[Te*.587,.332,.447],.018,Dt),et(de,Te,.212,.808,.032,.032,.032,tt);let qe=He(de,Te*.599,.329,.457);qe.rotation.x=-1.01,qe.rotation.z=Te*.55,Se(qe,0,-.017,0,.047,.181,Dt,.049,16),Se(qe,0,.02,0,.053,.019,Pe),et(qe,0,.098,0,.067,.093,.067,Ee,14),At(Vt(de,[[Te,.04,.719],[Te+.02,.196,.765],[Te*.704,.212,.506],[Te*.584,.304,.517]],.007,Dt,12))}let B=Array.from({length:9},(H,Ae)=>{let ne=xr(T,(Ae-4)*.098,2.139,-1.144);return _(ne,0,0,0,.068,1,.062,oe([vs,FA,sA,mA,sA,mA,sA,FA,vs][Ae]),.024),ne});_e.action=F,_e.life=(H,Ae)=>{let ne=$n*Ae;B.forEach((me,De)=>{let G=.5+.25*Math.sin(ne*7-De*1.31)+.25*Math.sin(ne*11+De*.67),de=(.24+.76*Math.sin(ke*De/8))*(.63+.37*Math.sin(3*ne));me.visible=H>.03,me.scale.y=H*(.045+.218*G*de)})};let K=He(z,-.008,.764,.408,-.109);_(K,0,0,0,.502,.098,.289,V,.021);for(let H=0;H<6;H++){let Ae=(H-2.5)*.073;_(K,Ae,.053,-.045,.013,.009,.121,Dt),_(K,Ae,.061,-.053+Math.sin(H*3.65)*.044,.047,.031,.027,rt),Se(K,Ae,.076,.078,.026,.048,[mA,IA,FA,sA][H%4])}gt(y,1.289,.015,-.679,.759),gt(y,-1.297,.015,-.65,.9)}let at=s("portrait",0,0,"","","",[0,0,0],rt,"about");at.root.visible=!1,at.action=[ae(at.root,0,0,5536937,!1,0,"clara",!1,!0)],We(_e);for(let y of t)R1(y.root,y,A);_e.mountLabel();for(let y of A)y.userData.item===ot&&(y.castShadow=!1);return{items:t,meshes:A,layer:i,surfaceEdition:th,printColors:yc,linked:Ah,characters:e}}function ih(n,e,t,A){let i=n.parentElement,s=document.querySelector(".tip"),r=document.querySelector("#color"),o=document.querySelector("#reset"),a=new ba({canvas:n,alpha:!1,antialias:!1,powerPreference:"low-power"});a.shadowMap.enabled=!0,a.shadowMap.type=fr;let l=new Hn,c=new Bn(-16,16,9,-9,1,109),{items:f,meshes:u,layer:h,surfaceEdition:p,printColors:m,linked:g,characters:d}=nh(l),b=f.filter(G=>G.drive),x=G=>ze||A?.has(G)||G===ie?.zone,w=null,L=new Map;for(let G of f.filter(de=>de.life))L.has(G.zone)||L.set(G.zone,{gain:0,phase:0,members:[]}),L.get(G.zone).members.push(G);function D(G,de){let Te=!1;for(let[qe,$]of L){let ve=!de&&x(qe),ye=ve?1:0;$.gain=de?0:gA.damp($.gain,ye,ve?13:18,G),Math.abs($.gain-ye)<.002&&($.gain=ye),$.phase=$.gain?($.phase+G/Ua)%1:0;for(let be of $.members)be.life($.gain,$.phase);($.gain||ve)&&(Te=!0)}for(let qe of b){let $=!de&&x(qe.zone),ve=qe.zone===ie?.zone?w:null;$||(qe.phase=null,qe.returning=!1);let ye=$?Na(qe,ve,M(qe)[0],M(qe,qe.railEnd)[0],G,qe.zone):0;ye!==qe.progress&&qe.drive(ye),$&&(Te=!0)}return Te}let W=Object.fromEntries(f.filter(G=>G.footprint).map(G=>[G.id,G.root])),q=f.find(G=>G.id==="balloon").root,S=f.filter(G=>G.stage),I=new us(16777215,1.93);I.position.set(-9,18,5),I.castShadow=!0,I.shadow.mapSize.set(2048,2048),Object.assign(I.shadow.camera,{left:-18,right:18,bottom:-15,top:15,near:.1,far:52}),I.shadow.camera.updateProjectionMatrix(),I.shadow.normalBias=.015,I.shadow.bias=-22e-5,I.shadow.intensity=.42,I.shadow.radius=3.4;let Y=new ar(16514043,15066597,1.65),te=new us(15658734,.64);te.position.set(4,6,-8),l.add(I,Y,te);let re=new kt(new NA(160,160),new Qi({color:15987699,emissive:526344}));re.rotation.x=-Math.PI/2,re.position.y=-.885,re.receiveShadow=!0,l.add(re);let le=document.createElement("canvas").getContext("2d");le.canvas.width=le.canvas.height=256;let he=le.createRadialGradient(128,128,0,128,128,127);for(let[G,de]of[[0,.41],[.51,.33],[.66,.18],[.76,.091],[.88,.022],[1,0]])he.addColorStop(G,"rgba(62,62,62,"+de+")");le.fillStyle=he,le.fillRect(0,0,256,256);let ge=new Cn(le.canvas);ge.colorSpace=vA;let Fe=f.filter(G=>G.footprint).map(G=>[G.root.position.x,G.root.position.z,...G.footprint.map(de=>de*3.35),G]);for(let[G,de,Te,qe,$]of[...Fe,[-9.64,4.34,12.65,11.55],[.38,-.05,12.68,12.68],[9.76,-3.68,11.67,10.85],[-4.71,4,7.09,1.83],[5.35,1.18,5.34,1.66]]){let ve=new kt(new NA(Te,qe),new LA({transparent:!0,map:ge,depthWrite:!1}));ve.material.allowOverride=!1,ve.position.set(G,-.876,de),ve.rotation.x=-Math.PI/2,qe<2&&(ve.rotation.z=.565),$?($.shadow=ve,ve.position.x=ve.position.z=0,$.root.add(ve)):h.add(ve)}let fe=new BA(1,1,{depthTexture:new pi(1,1),samples:4,type:_n}),Je=new Hn,$e=new Bn(-1,1,1,-1,0,1),Ke={value:new Oe},wt={value:new Oe(32,18)},yt=Xu(a,$e,fe.depthTexture,Ke,wt),mt=new $t({uniforms:{moving:{value:!1},cutout:{value:0},inkColor:{value:m.value[0]},edition:{value:0},center:{value:.6},tilt:{value:.55},weight:{value:0},pxSize:Ke,extent:wt,coverage:{value:yt.texture},image:{value:fe.texture},heights:{value:fe.depthTexture}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
  ${Ou}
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
    ${Wu}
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
  
 }`});Je.add(new kt(new NA(2,2),mt));let Qt=S.filter(G=>["paris","tokyo"].includes(G.id)).flatMap(G=>{let[de,Te,qe,$]=G.stage;return[[0,.43,.66,.24],[.43,1,.24,.064]].map(([ve,ye,be,ue])=>{let Le=new kt(new mi(ue,be,(ye-ve)*$,10),new LA({visible:!1}));return Le.position.set(de,Te+$*(ve+ye)/2,qe),Le.userData.item=G,G.root.add(Le),Le})});for(let G of f)for(let[de,Te,qe]of G.hits??[]){let $=new qA(Te.map(ye=>new k(...ye))),ve=new kt(new Ei($,Te.length,qe,8),new LA({visible:!1,side:GA}));ve.userData.item=G,de.add(ve),Qt.push(ve)}function Ee(G,de){mt.uniforms.moving.value=!de,it===0?yt.render(l,G,fe,de):(a.setRenderTarget(fe),a.render(l,G)),a.setRenderTarget(null),a.render(Je,$e)}let Pe=new yi,je=new Oe(2,2),se=u.filter(G=>G.userData.drawOutline);function Me(G){for(let de of se){let Te=de.userData.item;de.userData.drawOutline(G&&Te.shade.value<.34)}}let Ue=matchMedia("(prefers-reduced-motion: reduce)"),it=0,U=2,xe=!1,ae=document.querySelector("#base"),ie=null,Qe=0,Xe=0,ze=A?.full??!1,Ne,tt,gt=!1,R=!0,E,ee,pe,Be,we=0,ot=0,We=0,_e=0,at=0,y=0,O=!1,V=gA.clamp,T=!1;function C(){!T&&!Qe&&(R||ie)&&(Qe=requestAnimationFrame(F))}function J(){if(T)return;E=i.clientWidth,ee=i.clientHeight;let G=E/ee;pe=Math.max(32,G*18),Be=pe/G;let de=Math.min(2,3240/E);a.setPixelRatio(de),a.setSize(E,ee,!1),fe.setSize(n.width,n.height),mt.uniforms.pxSize.value.set(1/n.width,1/n.height),mt.uniforms.extent.value.set(pe,Be),Object.assign(c,{left:-pe/2,right:pe/2,top:Be*.598,bottom:-Be*.402}),c.updateProjectionMatrix(),C()}function M(G,de=G.anchor){let Te=de.clone();return G.root.localToWorld(Te),Te.project(c),[(Te.x+1)*E*.5,(1-Te.y)*ee*.5]}function P(G){A.visit(G.zone),ze=A.full}function v(G,de=null){w=de,!(T||ie===G)&&(ie=G,n.style.cursor=G?"pointer":Ne?"grabbing":"grab",s.hidden=!0,G&&(P(G),s.querySelector("b").textContent=G.name,s.querySelector("span").textContent=G.location,s.style.setProperty("--tone","#"+G.color.toString(16).padStart(6,"0"))),C())}function z(G){let de=n.getBoundingClientRect();je.set((G.clientX-de.left)/E*2-1,1-(G.clientY-de.top)/ee*2),Pe.setFromCamera(je,c);let Te=Pe.intersectObjects(u.filter($=>{for(let ve=$;ve;ve=ve.parent)if(!ve.visible)return!1;return!0}),!1),qe=Te[0]?.object.userData.item??Pe.intersectObjects(Qt,!1)[0]?.object.userData.item;if(qe?.arrival)return qe.arrival;if(qe?.id==="route"){let $=Te.find(ve=>ve.object.userData.item.terrain);if($)return $.object.userData.item}return qe?.name?qe:null}function F(G,de=!1){if(Qe=0,!ie&&!Ne&&G-Xe<32){C();return}let Te=V((G-Xe)/1e3,0,.1),qe=V(Te,.001,.045);Xe=G;let $=Ue.matches,ve=1-Math.exp(-qe*(Ne?18:8)),ye=we+($?0:at*.043),be=ot+($?0:y*.025);We+=(ye-We)*ve,_e+=(be-_e)*ve;let ue=.55+_e;h.rotation.y=We;let Le=Math.sin(ue),Re=Math.cos(ue),nt=Math.sin(We),st=Math.cos(We),lt=(Ge,Et,vt)=>Re*vt-Le*(Et*st-Ge*nt),ut=(Ge,Et,vt)=>-lt(Ge,Et,vt),Mt=lt(9.31,-4.37,7.18),Q=lt(-11.54,2.81,7.32),N=ut(-10.81,8.62,-.87),Z=ut(10,.164,-.86)+.873+Re*1.55+Le*.54,j=Z+.88*Re+Le*1.54,X=Math.max(Be,(Mt+N)/.756,(Q+N)/.516,(Q+j)/.505,(Mt+j)/.74),ce=V(.6,Math.max(.123+Mt/X,.36+Q/X),Math.min(.884-N/X,.866-j/X)),Ce=X*E/ee,Ve=(Ge,Et,vt)=>{let dt=vt/Le;Ge.position.set(Et*st-dt*nt,0,dt*st+Et*nt)},Ye=Math.min(3.43+_e*.6-nt*3.92,(ce-.312)*X-1.73*Re),ct=Math.min((ce-.081)*X-3.48*Re-1.05*Le,Math.max(6.59+_e*2.04,lt(2.55,-2.04,3.02)+.86*Re+2.39*Le+.545)),ft=V(3.46-nt*8.4+_e*.8,Z,(.866-ce)*X-.88*Re-Le*1.54);Ve(W.reading,-6.59-nt*2.24,-Ye),Ve(W.photography,3.24-nt*2.13,-ct);for(let Ge of S)Ge.root.position.copy(W.photography.position),Ge.root.position.y=-.3;let Ie=-1.929-nt*1.091;Ve(q,Ie,Re*5.2-(ce-.18)*X+Re*1.46),q.position.y=5.2;let pt=V(4.02-nt*3.45+_e*1.69,ut(4.4,2.04,-.83)+.14+Re*1.54+Le*1.18,(.886-ce)*X-.88*Re-Le*1.54);Ve(W.podcast,4.23+nt*3.4,pt),W.podcast.scale.setScalar(.935),Ve(W.jewelry,11.71+nt*1.8,ft);for(let Ge of f)Ge.place?.();Object.assign(c,{left:-Ce/2,right:Ce/2,top:X*ce,bottom:X*(ce-1)}),c.updateProjectionMatrix(),mt.uniforms.extent.value.set(Ce,X),c.position.set(0,44*Math.sin(ue),44*Math.cos(ue)),c.lookAt(0,0,0),c.updateMatrixWorld();let xt=Math.max(Math.abs(We-ye),Math.abs(_e-be))>1e-4;for(let Ge of f){let dt=x(Ge.zone)&&["podcast","reading","jewelry","photography","nyc"].includes(Ge.id),Ft=!t&&Ge===ie||dt?1:0,It=xe||x(Ge.zone)||Ge.landing&&x(Ge.landing)?1:0;Ge.shade.value=$?It:Ge.shade.value+(It-Ge.shade.value)*(1-Math.exp(-qe*(It?15:21))),Math.abs(Ge.shade.value-It)>.002?xt=!0:Ge.shade.value=It;for(let Yt=0;Yt<4;Yt++){let bA=(Ft-Ge.power)*152-Ge.speed*21;Ge.speed+=bA*qe*.25,Ge.power+=Ge.speed*qe*.25}if($&&(Ge.speed=Ge.power=0),Math.abs(Ge.power-Ft)+Math.abs(Ge.speed)>.002&&!$&&(xt=!0),Ge.action)for(let Yt of Ge.action)Yt(Ge.power,G/1e3);if(Ge.sail){let Yt=x(Ge.zone)||x(Ge.landing);Ge.sail(Yt,Te,$||!1)&&(xt=!0)}}if(D(Te,$||!1)&&(xt=!0),mt.uniforms.weight.value=it,mt.uniforms.edition.value=U,p.set(U),mt.uniforms.inkColor.value=m.value[0],mt.uniforms.tilt.value=ue,mt.uniforms.center.value=ce,g.value.set(f[0].shade.value,f[1].shade.value,f[2].shade.value),Me(it===0),Ee(c,!!t||!xt&&!Ne&&!ze),ie){let[Ge,Et]=M(ie);s.hidden=!1;let vt=s.offsetWidth,dt=s.offsetHeight,Ft=E/Ce;if(ie.zone==="hk"){let[It]=M(f[0]);if(["boc","water","ridge"].includes(ie.id)){let[Yt,bA]=M(f.find(ii=>ii.id==="boc"));Ge=Yt-Ft*1.08-vt/2-10,Et=Math.max(bA+dt+18,ee*.443),Ge<vt/2+8&&(Ge=Math.max(It+Ft*4.93,E*.36),Et=ee*.873)}else Ge=Math.max(It+Ft*4.93,E*.36),Et=ee*.873}else if(ie.zone==="pit"){let[It,Yt]=M(f[1]);ie.id==="bridge"||ie.id==="fence"||ie.id==="pausch"?(Ge=ie.id==="bridge"?E*.395:E*.479,Et=ee*.878):(Ge=V(It,E*.45,E*.498),Et=Math.min(Yt-Ft*2.65,M(f.find(bA=>bA.id==="mall"))[1]-10))}else if(ie.zone==="to"){let[It,Yt]=M(f.find(cA=>cA.id==="cn")),bA=ie.id==="cn"?-1:1;Ge=V(It+bA*(vt/2+Ft*1.01),E*.687,E-vt/2-18),Et=V(Yt+22,ee*.213,ee*.32)}else ie.id==="jewelry"?(Ge+=Ft*1.84+vt/2,Et+=Ft*1.47):ie.id==="reading"?(Ge-=Ft*1.58+vt/2,Et+=Ft*1.05):ie.id==="balloon"?(Ge=E*.411,Et=ee*.342):ie.zone==="photography"?(Ge=E*.292,Et=ee*.224):ie.id==="route"?(Ge=.548*E,Et=ee*.88):ie.id==="podcast"&&(Ge-=Ft*2.03+vt/2,Et+=Ft*2.87);s.style.left=V(Ge,vt/2+12,E-vt/2-12)+"px",s.style.top=V(Et-13,dt+12,ee-12)+"px"}xt&&C()}function B(){A.clear(),ze=!1,v(null),C()}function K(){we=ot=at=y=0,B()}function H(){A.toggle(),ze=A.full,v(null),C()}ae&&(ae.onchange=()=>{it=Number(ae.value),C()}),r.onclick=H,o.onclick=K,n.addEventListener("pointermove",G=>{if(O=!1,Ne){let Te=G.clientX-Ne.x,qe=G.clientY-Ne.y;Math.hypot(Te,qe)>4&&(gt=!0),gt&&(we=V(Ne.a+Te/E*1.47,-.18,.148),ot=V(Ne.b+qe/ee*.83,-.153,.223),v(null),n.style.cursor="grabbing",C());return}let de=z(G);ie&&(!de||de.zone===ie.zone)&&Math.hypot(G.clientX-tt?.x,G.clientY-tt?.y)<(ie.cars?26:4)&&de!==ie&&(de=ie),de!==ie&&(tt={x:G.clientX,y:G.clientY}),v(de,(1+je.x)*E/2),at=je.x,y=-je.y,C()}),n.addEventListener("pointerdown",G=>{G.button===0&&(gt=!1,Ne={x:G.clientX,y:G.clientY,a:we,b:ot,item:ie||z(G)},n.setPointerCapture(G.pointerId))}),n.addEventListener("pointerup",G=>{if(!Ne)return;let de=Ne.item;Ne=null,!gt&&de?(P(de),v(null),C(),e(de.destination)):(n.style.cursor="grab",C())}),n.addEventListener("pointercancel",()=>{Ne=null,v(null)}),n.addEventListener("pointerleave",()=>{Ne||(at=y=0,v(null),C())}),n.addEventListener("keydown",G=>{if(G.key==="Escape"){K();return}if(G.key==="Enter"&&ie){e(ie.destination);return}if(["ArrowLeft","ArrowRight"].includes(G.key)){G.preventDefault();let de=f.filter(qe=>qe.name&&!qe.terrain).sort((qe,$)=>M(qe)[0]-M($)[0]),Te=G.key==="ArrowRight"?1:-1;O=!0,v(de[ie?(de.indexOf(ie)+Te+de.length)%de.length:Te>0?0:de.length-1])}}),n.addEventListener("blur",()=>{O&&v(null)});for(let G of document.querySelectorAll("[data-object]")){let de=f.find(Te=>Te.id===G.dataset.object);for(let Te of["pointerenter","focus"])G.addEventListener(Te,()=>v(de));for(let Te of["pointerleave","blur"])G.addEventListener(Te,()=>v(null))}window.addEventListener("blur",()=>{Ne=null,at=y=0,v(null),C()}),Ue.addEventListener("change",C);let Ae=new ResizeObserver(J),ne=new IntersectionObserver(G=>{R=G[G.length-1].isIntersecting,R?C():(v(null),at=y=0)});Ae.observe(i),ne.observe(n),n.addEventListener("webglcontextlost",()=>{T=!0,cancelAnimationFrame(Qe),Ae.disconnect(),ne.disconnect()},{once:!0}),J();function me(G){for(let de of d)de.forEach((Te,qe)=>Te.forEach($=>$.visible=qe===G));C()}function De(G,de=U,Te=!1,qe=.754,$=!1,ve){let ye=f.find(Ie=>Ie.id===G);if(!ye)return;let be=!!ye.footprint,ue=ye.root.position.clone(),Le=be?5.13:G==="hk"?14.33:G==="to"?14.25:11.43;ue.y=ye.stage||G==="balloon"?ue.y:be?.334:G==="hk"?2.97:G==="to"?2.57:1.48,G==="portrait"&&(Le=1.535,ue.set(.005,1.1,0)),G==="podcast"&&(Le=4.657,ue.y=.461);let Re=q.position.clone();if(G==="photography"&&(Le=9.03,q.position.copy(ue).add(new k(-3.072,.757,-1.632)),ue.x-=.331,ue.y=1.135),ye.stage){let[Ie,pt,xt,Ge]=ye.stage;ue.add(new k(Ie,pt+Ge*.49,xt)),Le={rome:3.26,paris:5.35,beijing:2.66,nyc:3.92,tokyo:5.4}[G]}G==="balloon"&&(Le=4.19,ue.y+=1.24),G==="skywalk"&&(Le=6.979,ue.x-=.35,ue.y=2.238),G==="fence"&&(Le=3.72,ue.y=.213),G==="ferry"&&(Le=3.62,ue.y=.397);let nt=Le*qe,st=$?new hA(22.8,1/qe,.063,109):new Bn(-Le/2,Le/2,nt/2,-nt/2,1,109),lt=h.rotation.y;h.rotation.y=0;let ut=ye.stage?G==="rome"?.49:G==="beijing"?.245:.122:G==="balloon"?.17:G==="photography"?.442:G==="portrait"?.105:G==="fence"?.122:G==="skywalk"?.164:G==="ferry"?.245:G==="podcast"?.251:be?.349:.468;st.position.copy(ue).add(new k(0,44*Math.sin(ut),44*Math.cos(ut))),$?(st.position.copy(ue).add(new k(-2.322,.584,2.073)),st.lookAt(ue.x-.713,ue.y-.096,ue.z+.149),re.position.y=.066):st.lookAt(ue),st.updateMatrixWorld();let Mt=f.map(Ie=>Ie.shade.value),Q=b.map(Ie=>Ie.progress);for(let Ie of f){let pt=G==="photography"&&Ie.id==="balloon";if(Ie.isolate?.(G===Ie.id),Ie.root.visible=Ie.arrival?!1:pt?!0:ye.stage||G==="balloon"?Ie===ye:G==="portrait"?Ie.id==="portrait":G==="fence"?Ie.id==="fence":G==="skywalk"?Ie.id==="skywalk":G==="ferry"?Ie.id==="ferry":Ie.zone===ye.zone||!be&&Ie.id==="route",Ie.shade.value=!Te&&(pt||Ie.zone===ye.zone||mt.uniforms.cutout.value&&Ie.id==="route")?1:0,Ie.action)for(let xt of Ie.action)xt(0,0);Ie.life?.(0,0),Ie.drive?.(0)}for(let Ie of h.children)Ie.isMesh&&(Ie.visible=!1);l.add(I.target),I.target.position.copy(ue),I.position.copy(ue).add(new k(-9,18,5));let N=$?2.25:G==="photography"?4.6:ye.stage||G==="balloon"?2.78:G==="portrait"?1:be?3.19:8;Object.assign(I.shadow.camera,{left:-N,right:N,bottom:-N,top:N}),I.shadow.camera.updateProjectionMatrix(),I.shadow.intensity=.31,I.shadow.radius=4,I.shadow.normalBias=.005;let Z=a.getPixelRatio(),j=n.width,X=n.height,Ce=Math.min(2304,Math.max(1120,Math.ceil(E*2))),Ve=Math.round(Ce*qe);a.setDrawingBufferSize(Ce,Ve,1),fe.setSize(Ce,Ve);let Ye=mt.uniforms;Ye.pxSize.value.set(1/Ce,1/Ve),Ye.extent.value.set(Le,nt),Ye.center.value=.5,Ye.tilt.value=$?-.1:ut,Ye.edition.value=de,Ye.weight.value=it,p.set(de),Ye.inkColor.value=m.value[0],g.value.set(f[0].shade.value,f[1].shade.value,f[2].shade.value),Me(!1);let ct=document.createElement("canvas");ct.width=Ce,ct.height=Ve;let ft=ct.getContext("2d");Ee(st,Te),ft.drawImage(n,0,0),f.forEach((Ie,pt)=>{Ie.isolate?.(!1),Ie.root.visible=Ie.id!=="portrait",Ie.shade.value=Mt[pt]}),b.forEach((Ie,pt)=>Ie.drive(Q[pt]));for(let Ie of h.children)Ie.isMesh&&(Ie.visible=!0);return $&&(re.position.y=-.885),q.position.copy(Re),h.rotation.y=lt,I.target.position.set(0,0,0),I.position.set(-9,18,5),Object.assign(I.shadow.camera,{left:-18,right:18,bottom:-15,top:15}),I.shadow.camera.updateProjectionMatrix(),I.shadow.intensity=.42,I.shadow.radius=3.4,I.shadow.normalBias=.015,a.setDrawingBufferSize(E,ee,Z),fe.setSize(j,X),Ye.pxSize.value.set(1/j,1/X),cancelAnimationFrame(Qe),Xe=0,F(performance.now()),ct}return{closeUp:De,setCharacter:me,setPaint(G,de){if(U=G,de){B();for(let Te of f)Te.shade.value=0}else C()},preview(G){xe=G,C()}}}var Is={w:2660,h:1496,hits:"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3wIZ4gIASgMaTQMAAAAA3gIZ4wIASgMaTgMAAAAA3gIZ4wIASQMaTgMAAAAA3gIZ4wIASQMaTwMAAAAA3gIZ4wIASQMaTwMAAAAA3gIZ4wIASQMaTwMAAAAA3gIZ5AIASQMaTwMAAAAA3gIZ5AIASQMaTwMAAAAA3gIZ5AIASQMaTwMAAAAA3QIZ5AIASQMaTwMAAAAA3QIZ5AIASQMaTwMAAAAA3QIZ5AIASQMaTwMAAAAA3AIZ5QIASAMaTwMAAAAA3AIZ5QIASAMaUAMAAAAA3AIZ5QIASAMaUAMAAAAA3AIZ5gIASAMaUAMAAAAA3AIZ5gIASAMaUAMAAAAA2wIZ5gIASAMaUAMAAAAA2wIZ5gIASAMaUAMAAAAA3AIZ5QIASAMaUAMAAAAA3AIZ5QIASAMaUAMAAAAA3AIZ5QIASAMaUAMAAAAA3AIZ5QIARwMaUAMAAAAA3AIZ5QIARwMaUQMAAAAA3AIZ5QIARwMaUQMAAAAA3AIZ5QIARwMaUQMAAAAA3AIZ5gIARwMaUQMAAAAA3AIZ5gIARwMaUQMAAAAA3AIZ5gIARwMaUQMAAAAA2wIZ5gIARwMaUQMAAAAASgIeWgIA2wIZ5gIACQMbCgMARwMaUQMAAAAARgIeXgIA2wIZ5gIACAMbCgMARwMaUQMAAAAARAIeYQIA2wIZ5gIABwMbCgMARgMaUQMAAAAAQgIeYwIA2wIZ5gIABgMbCwMARgMaUgMAAAAAQAIeZQIA2wIZ5gIABgMbCwMARgMaUgMAAAAAPgIeZgIA2wIZ5gIABgMbCwMALAMYLgMARgMaUgMAAAAAPQIeaAIA2wIZ5wIABgMbDAMAKgMYLgMARgMaUgMAAAAAPAIeaQIA2wIZ5wIABQMbDQMAJwMYLgMARgMaUgMAAAAAOwIeagIA2wIZ5wIABAMbDQMAJQMYLgMARgMaUgMAAAAAOgIeawIA2gIZ5wIABAMbDQMAIgMYLgMARgMaUgMAAAAAOQIebAIA2gIZ5wIABQMbDAMAIAMYLgMARgMaUgMAAAAAOAIebQIA2gIZ5wIABwMbCgMAHQMYLgMARgMaUgMAAAAANwIebgIA2gIZ5wIABwMbCwMAGgMYLgMARgMaUgMAAAAANwIebwIA2gIZ5wIABwMbCwMAEgMbEwMAFgMbFwMAGAMYLgMARQMaUgMAAAAANgIebwIA2gIZ5wIABwMbCwMADgMbDwMAEwMbFAMAFQMYLgMARQMaUwMAAAAANQIecAIA2gIZ5wIABwMbDAMADwMbEQMAEwMYLgMARQMaUwMAAAAANQIecAIA2gIZ6AIACAMbDAMAEAMYLgMARQMaUwMAAAAANQIecQIA2gIZ6AIACAMbDAMADgMYLgMARQMaUwMAAAAANAIecQIA2gIZ6AIACQMbCwMYLgMARQMaUwMAAAAANAIecQIA2QIZ6AIACAMYLgMARQMaUwMAAAAANAIecgIA2QIZ6AIABgMYLgMARQMaUwMAAAAAMwIecgIA2QIZ6AIAAwMYLwMARQMaUwMAAAAAMwIecgIA2QIZ6AIAAQMYLwMARQMaUwMAAAAALAIecwIA2QIZ6AIA/gIYLwMARAMaUwMAAAAALAIecwIA2QIZ6AIA/AIYLwMARAMaVAMAAAAALAIecwIA2QIZ6AIA+QIYLwMARAMaVAMAAAAALAIeeQIA2QIZ6QIA9gIYLwMARAMaVAMAAAAALAIeeQIA2QIZ6QIA9AIYLwMARAMaVAMAAAAALAIeeQIA2QIZ6QIA8QIYLwMAQwMaVAMAAAAALAIeeQIA2AIZ6QIA7wIYLwMAQwMaWgMAAAAALAIeeQIA2AIZ6QIA7AIYLwMAQgMaWgMAAAAALAIeeQIA2AIZ6QIA6gIYLwMAQQMaWgMAAAAALAIeeQIA2AIZ6QIYLwMAQQMaWgMAAAAALAIeeQIA2AIZ6QIYLwMAQAMaWgMAAAAALAIeeQIA2AIZ6QIA6gIYLwMAQAMaWgMAAAAALAIeeQIA2AIZ6gIYLwMAPwMaWgMAAAAALAIeeQIA1wIZ6gIYLwMAPgMaWgMAAAAALAIeeQIA1wIZ6gIYLwMAPgMaWQMA/wMRAAQAAAAALAIeeQIA1wIZ6gIYLwMAPgMaWAMA/wMRAAQAAAAAKwIeeQIA1gIZ6gIYLwMAPgMaWAMA/wMRAQQAAAAAKwIeeQIA1AIZ6gIYLwMAPgMaVwMA/wMRAQQAAAAAKwIeeQIA1AIZ6gIYPQMAPgMaVwMA/wMRAQQAAAAAKwIeeAIA1AIZ6gIYPQMAPgMaVwMA/wMRAQQAAAAAKwIeeAIA1AIZ6gIYPQMAPgMaVwMA/wMRAQQAAAAAKwIeeAIA1AIZ6gIYPQMAQAMaVwMA/wMRAQQAAAAAKwIeeAIA1AIZ6gIYPQMAQAMaWAMA/wMRAQQAAAAAKwIeeAIA1AIZ6gIYPQMAQAMaWAMA/wMRAQQAAAAAKwIeeAIA1AIZ6gIYPQMAPwMaWAMA/wMRAQQAAAAAKwIeeAIA0wIZ6gIYPQMAPwMaWQMA/wMRAQQAAAAAKwIeeAIA0wIZ6AIc6gIYPQMAPwMaWQMA/wMRAQQAAAAAKwIeeAIA0gIZ4gIc6gIYPQMAPwMaWQMA/wMRAQQAAAAAKwIeeAIA0gIZ3QIc6gIYPQMAPgMaWgMA/wMRAQQAAAAAKwIeeAIA0QIZ1wIc6gIYPQMAPgMaWgMA/wMRAQQAAAAAKwIeeAIA0QIc6gIYPQMAPgMaWgMA/wMRAQQAAAAAKwIeeAIAzAIc6gIYPQMaWwMA/wMRAQQAAAAAKgIeeAIAxgIc6wIYPQMaWwMA/wMRAQQAAAAAKgIeeAIAwAIc6wIYPQMaWwMA/wMRAQQAAAAAKgIeeAIAugIc6wIYPQMaXAMA/wMRAQQAAAAAKgIedwIAtQIc6wIYPQMaXAMA/wMRAQQAAAAAKgIedwIArwIc6wIYPQMaXAMA/wMRAQQAAAAAKgIedwIAqQIc6wIYPQMaXQMA/wMRAQQAAAAAKgIedwIApAIc6wIYPQMaXQMA/wMRAQQAAAAAKgIedwIAngIc6wIYPQMaXQMA/wMRAQQAAAAAKgIedwIAmgIc6wIYPQMaXgMA/wMRAQQAAAAAKgIedwIAmQIYmgIc6wIYPQMaXgMA/wMRAQQAAAAAKgIedwIAjQIYjgIAlwIYmgIc6wIYPQMaXgMA/wMRAQQAAAAAKgIedwIAiwIYjgIAlQIYmgIc6wIYPQMaXwMA/wMRAQQAAAAAKgIedwIAgAIYggIAiQIYjgIAkwIYmgIc6wIYPQMaYAMA/wMRAQQAAAAAKgIedwIAfgIYggIAhwIYjgIAkQIYmgIc6wIYPQMaYQMA/wMRAQQAAAAAKgIedwIAfAIYggIAhQIYjgIAjwIYmgIc6wIYPQMaRQMYTgMaYgMA/gMRAQQAAAAAKgIedwIAegIYggIAgwIYmgIc6wIYPQMaRAMYUAMaVQMYWAMaYwMA/gMRAQQAAAAAKQIedwIAeAIYmgIc6wIYPQMaRAMYUAMaVQMYXAMaZAMA/gMRAQQAAAAAKQIedwIYmgIc6wIYPQMaQwMYUAMaVgMYXQMaZQMYZgMA/gMRAgQAAAAAKQIedwIYmgIc6wIYPQMaQwMYUAMaVgMYXgMaZgMYawMA/gMRAgQAAAAAKQIedgIYmgIc6wIYPQMaQgMYUAMaVgMYXwMaZwMdaAMYcAMA/QMRAwQAAAAAKQIedgIYmgIc6wIYPQMaPwMYUAMaVgMYXwMaZQMdaQMYcwMA/QMRAwQAAAAAKQIedgIYmgIc6wIYPQMaPwMYUQMaVwMYYAMaZQMdaQMYdwMA/QMRAwQAAAAAKQIedgIYmgIc7AIYPQMaPgMYUQMaVwMYYQMaZQMdaQMaagMYeQMA/QMRAwQAAAAAKQIedgIYmgIc7AIYPQMaPgMYUQMaVwMYYQMaZQMdagMaawMYfAMA/AMRBAQAAAAAKQIedgIYmgIc7AIYUQMaWAMYYgMaZQMdagMYfgMA+wMRBQQAAAAAKQIedgIYmgIc7AIYUQMaWAMYYwMaZAMdagMYfwMA+wMRBQQAAAAAKQIedgIYmgIc7AIYUgMaWAMYYAMdbgMYgQMA+wMRBQQAAAAAKQIedgIYmgIc7AIYUgMaWQMYXQMdcQMYggMA+wMRBQQAAAAAKQIedgIYmgIc7AIYUgMaWQMYWwMdcwMYhgMA+wMRBQQAAAAAKQIedgIYmgIc7AIYUgMaWQMYWgMddAMYhwMA+wMRBQQAAAAAKQIedgIYmgIc7AIYUgMaWQMddQMYiAMA/AMRBAQAAAAAKQIedgIYmgIc7AIYUgMaWQMddgMYiAMA/QMRAwQAAAAAKAIedgIYmgIc7AIYUwMaWAMddgMYiQMA/QMRAwQAAAAAKAIedgIYmgIc7AIYUwMaWAMddgMYiQMA/QMRAwQAAAAAKAIedgIYmgIc7AIYUwMaWAMddgMYiQMA/QMRAwQAAAAAKAIedQIYmgIc7AIYUwMaWAMddgMYiQMA/QMRAwQAAAAAKAIedQIYmgIc7AIYUwMaVwMddwMYigMA/QMRAwQAAAAAKAIedQIYmgIc7AIYVAMaVgMdeAMYigMA/QMRAwQAAAAAKAIedQIYmgIc7AIYVAMaVQMdeQMYigMA/QMRAwQAAAAAKAIedQIYmgIc7AIYVAMdegMYigMA/QMRAwQAAAAAKAIedQIYmgIc7AIYVAMdegMYigMAjQMYjwMA/QMRAwQAAAAAKAIedQIYmgIc7AIYVAMdewMYigMAjAMYkAMA/QMRAwQAAAAAKAIedQIYmgIc7AIYVAMdewMYigMAiwMYkQMA/QMRAwQAAAAAKAIedQIYmgIc7QIYVAMdegMYkQMA/QMRAwQAAAAAKAIedQIYmgIc7QIYUwMdfAMYkQMA/QMRAwQAAAAAJwIYKAIedQIYmgIc7QIYUgMdfQMYkgMA/QMRAwQAAAAAJgIYKAIedQIYmgIc7QIYUQMdfQMYkgMA/QMRAwQAAAAAJgIYKAIedQIYmgIc7QIYUAMdfgMYkgMA/QMRAwQAAAAAJgIYJwIedQIYmgIc7QIYUAMdfgMYkgMA/QMRAwQAAAAAJAIYJwIedQIYmgIc7QIYUAMdfwMYkgMA/QMRAwQAAAAAIQIYJwIedQIYmgIc7QIYUAMdfwMYkQMA/QMRAwQAAAAAHwIYJwIedAIYmgIc7QIYUAMdfwMYkQMA/QMRAwQAAAAAHQIYJwIedAIYmgIc7QIYUQMdfgMYkgMA/QMRAwQAAAAAGwIYJwIedAIYmgIc7QIYUQMdgAMYkwMA/QMRAwQAAAAAGQIYJwIedAIYmgIc7QIYUgMdggMYlAMA/QMRAwQAAAAAFwIYJwIedAIYmgIc7QIYUgMdhAMYlQMA/QMRAwQAAAAAFQIYJwIedAIYmgIc7QIYUgMdhQMYlwMA/QMRAwQAAAAAEwIYJwIedAIYmgIc7QIYSAMdSQMYUwMdhgMYmAMA/QMRAwQAAAAAEQIYJwIedAIYmgIc7QIYRwMdSQMYUwMdiAMYmQMA/QMRAwQAAAAADgIYJwIedAIYmgIc7QIYRgMdSQMYVAMdiQMYmgMA/QMRAwQAAAAADAIYJwIedAIYmgIc7QIYRQMdSQMYVAMdiQMYmwMA+gMRBgQAAAAACgIYJwIedAIYmgIc7QIYQwMdSQMYVAMdigMYnAMA9wMRCQQAAAAACAIYJwIedAIYmgIc7QIYQgMdSQMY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AQQAOgQWgAQAAAAAkgABmgAEvQAFyQAEDwEIhAEQiQEBjAEEjQEBlAEEngEQqAEBsgEQuQEAvQEQCgIPDAICIgIQNgICsQIfzAICGAMfXwMAtAMW/AMA/wMWAgQAOgQWgAQAAAAAkAABmgAEvQAFxAAEDwEIhAEQiAEBjAEEjgEBlAEEngEQpwEBsgEQuQEAvQEQCgIPDwICHgIQMgICsgIfzAICGAMfXwMAtAMW/AMA/wMWAgQAOgQWgAQAAAAAjwABmgAEvgAFvwAEDwEIgwEQiAEBjAEEjgEBlgEEngEQpwEBsgEQuQEAvQEQCgIPEgICGwIQLwICswIfzAICGAMfXwMAtAMW/QMA/wMWAwQACQQWCgQAOgQWgQQAAAAAjgABmgAEDwEIggEQhwEBjAEEjgEBmAEEngEQpgEBsgEQuQEAvQEQCgIPFQICGAIQLAICtAIfzAICGAMfXwMAtAMW/QMA/wMWAwQACQQWCgQAOgQWgQQAAAAAjQABmgAEDwEIggEQhgEBjAEEjgEBmgEEnAEBngEQpgEBsgEQuQEAvQEQCgIPFQIQLgICtAIfzAICGAMfXwMAtAMW/gMA/wMWBAQACQQWCwQAOgQWgQQAAAAAjAABmgAEDwEIgQEQhgEBjAEEjQEBmgEEnAEBngEQpgEBsgEQuQEAvQEQCgIPEQIQLwICtAIfzAICGAMfXwMAtAMW/gMA/wMWBQQACQQWCwQAOgQWgQQAAAAAiwABmwAEDwEIgQEQhQEBmgEEnAEBngEQpgEBsgEQuQEBugEAvQEQCgIPDgIQMAICtAIfzAICGAMfXwMAtAMWBQQACQQWDAQAOgQWgQQAAAAAigABmwAEDwEIgAEQhQEBmgEEnAEBngEQpgEBsgEQuQEBugEAvAEQCgIPCwIQMQICtAIfzAICGAMfXwMAtAMWBgQACQQWDAQAOgQWgQQAAAAAiQABnAAEDwEIfwEQhAEBmgEEnAEBngEQpgEBsgEQGwIPHgIQMQICtAIfzAICGAMfXwMAtQMWBgQACQQWDQQAOgQWgQQAAAAAiQABnAAEDgEBDwEIfwEQgwEBmgEEnAEBngEQpgEBsgEQGAIPHQIQMQICswIfzAICGAMfXwMAtQMWBwQACQQWDQQAOgQWgQQAAAAAiAABnQAEDAEBDgEIfgEQgwEBmgEEnAEBnQEQpgEBsgEQFQIPHQIQMQICtQIfzAICGAMfXwMAtQMWBwQACQQWDgQAFAQWFQQAOwQWgQQAAAAAhwABnwAECwEBDgEIfQEQggEBmgEEnAEQpgEBrwEQEQIPHQIQMQICtgIfzAICGAMfXwMAtQMWCAQACQQWDgQAFAQWFgQAOwQWhAQAAAAAhgABoQAECgEBDgEIfQEQgQEIggEBmgEEnAEQpgEBrAEQvgEP+gEQDgIPHAIQMQICtgIfzAICGAMfXwMAtQMWCAQACQQWDwQAFAQWFgQAOwQWiAQAAAAAhgABowAECQEBDgEIfAEQgQEBmwEQpgEBqAEQuwEBvwEP9wEQCwIPGQIQMQIANAICswIfzAICFwMfYQMAtQMWDwQAFAQWFwQAOgQWjQQAAAAAhQABowAEpQABpgAECAEBDgEIewEQgAEIgQEBmgEQuQEBwAEP8wEQBwIPCQIQCgIPFgIQMQIANwICswIfzAICFgMfYwMAtQMWEAQAFAQWFwQAOQQWkQQAAAAAhQABoAAGpAAEpQABqAAEBwEBDgEIewEQfwEIgQEBmgEQuQEBwAEP0AEQ0gEP8AEQBAIPCQIQCgIPEgIQMQIAOgICswIfzAICFgMfZQMAtQMWEAQAFAQWGAQAOQQWkQQAAAAAhAABoAAGpgABqgAEBwEBDQEIegEQfwEIgAEBmQEQsQEBsgEQuQEBwQEPzwEQ0gEP7QEQAQIPCQIQCgIPDwIQMQIAPQICswIfzAICFgMfZQMAtQMWEQQAFAQWGAQAOAQWkQQAAAAAgwABoQAGpgABrAAEBwEBDQEIeQEQfgEIgAEBmAEQrgEBsgEQuQEBwgEPyAEQyQEPzwEQ0gEP6QEQ/QEPCQIQCgIPDAIQMQIAQAICtAIfzAICFgMfZQMAtQMWEQQAFAQWGQQANwQWkAQAAAAAgwABowAEpAAGpgABrAAGrwAEBwEBDQEIeQEQfQEIfwEBmAEQqgEBsgEQuQEBwgEPxwEQygEP0AEQ0gEP5gEQ+gEPCAIQMQIAQgICtgIfzAICFgMfZQMAtQMWEgQAFAQWGQQANgQWkAQAAAAAgwABowAEpQAGpgABqwAGsgAEBgEBDQEIeAEQfQEIfwEBlQEQpwEBsgEQuQEBwwEPxwEQygEPzwEQ0gEP4wEQ9wEPBQIQMQIARQICtwIfzAICFAMfZQMAtQMWEgQAFAQWGgQANgQWkAQAAAAAggABowAEpQAGpgABqgAGtQAEBgEBDQEIFQEUFgEIeAEQfAEIfgEBkQEQpwEBsgEQuQEBwwEPxwEQygEPzwEQ0wEP4AEQ9AEPAgIQMQIARwICuAIfzAICEwMfZQMAtQMWEwQAFAQWGgQANQQWkAQAAAAAggABpQAGpgABqQAGtwABuQAE/wABAAEEBQEBDQEIFQEUFwEIdwEQfAEIfgEBjgEQpQEBsgEQuQEBxAEPxwEQygEPzwEQ0wEP3AEQ8AEP/gEQMQIASQICuQIfzAICEQMfZwMAtQMWEwQAFAQWGwQANAQWkAQAAAAAgQABpQAGpgABpwAGtgABvQAE/QABAgEEAwEBDQEIFgEUGQEIdgEQewEIfgEBiwEQnQEBnwEQogEBsgEQuQEBxAEPxwEQygEPzwEQ0wEP2QEQ7QEP+wEQMQIATAICugIfzAICDwMfaQMAtQMWGwQAMwQWkAQAAAAAgQABpQAGtgABvwAGxQAE/AABAgEEAwEBDAEIFgEUGgEIJAEUJQEIeAEQegEIfQEBhwEQmgEBsgEQuQEBxAEPxwEQygEPzwEQ0gEP1gEQ6gEP+AEQMQIATgICuwIfzgICDwMfagMAtQMWHAQAMgQWkAQAAAAAgQABpQAGuQABvgAGxgAByAAE+wABAgEEAwEBDAEIFQEUFwEIGQEUGwEIIQEUJgEIfQEBhAEQmQEBsgEQuQEBxQEPxwEQygEPzwEQ5gEP9QEQMQIAUAICvAIfzwICDwMfbAMAtQMWHAQAMgQWkAQAAAAAgAABgQAGhQABpAAGvAABvgAGxgABzgAE+QABAgEEAwEBDAEIFAEUFgEIGgEUGwEIHQEUKAEIfAEBgQEQmAEBsgEQuQEBxQEPxwEQywEPzwEQ4wEP8QEQMQIAUwICvQIf0AICDwMfbAMAtQMWHQQAMQQWkAQAAAAAgAABgQAGjAABnwAGxgAB1AAE9wABAQEEAwEBDAEIEwEUFQEIGgEUKQEIfAEBfQEQkAEBkwEQlwEBsgEQuQEBxQEPxwEQyAEPyQEQygEPzAEQ4AEP7gEQMQIAVQICvgIf0QICDwMfbAMAtQMWHQQAMAQWkAQAAAAAgAABgQAGygAB2QAE9gABAQEEAwEBDAEIEQEUFAEIFwEUKgEIegEQjQEBkgEQlwEBsgEQuQEBxgEPxwEQ3AEP6wEQMQIAVwICvwIf0gICDQMADwMfbAMAtQMWHgQALwQWkAQAAAAAfwABgQAGzgAB3QAE8wABAgEEAwEBDAEIEAEUEgEIFAEUKwEIdwEQiQEBkQEQlgEBsgEQuQEBxQEQ2QEP5wEQCgIACwIQMQIAWgICwQIf0wICDAMADwMfbAMAtQMWHgQALgQWkAQAAAAAfwABgQAG0QAB4gAE8QAB8gAE8wABCwEIEAEULAEIXAEBXQEIdwEQhgEBkQEQlQEBsgEQuQEBwgEQ1gEP5AEQCgIADAIQMQIAXAICwgIf1AICCgMADgMfbAMAtQMWHwQALgQWkAQAAAAAfwABgAAG0wAB5wAE7QAB8gAE8wABCwEIDgEULgEIXAEBZgEIdwEQgwEBkAEQlQEBsgEQuQEBvgEQ0gEP4QEQCgIADQIQMgIAXwICwwIf1QICCAMADQMfbAMAtQMWHwQALQQWkAQAAAAAfwABgAAG1gAB8gAE8wABCwEULwEIXAEBbgEIdwEQfwEBjwEQlAEBsgEQuQEBuwEQzwEP3QEQCgIADwIQMwIAYQICxAIf1gICBwMADAMfbQMAtQMWIAQALQQWkAQAAAAAfwABgAAG2QAB8gAE8wABCAEULwEIWwEBdwEQfAEBjwEQkwEBsgEQzAEP2gEQCgIAEAIQNAIAZAICxQIf1wICBQMACgMfbgMAtQMWIAQALgQWkAQAAAAAfwABgAAG3AABBQEULwEIWwEBjgEQkwEBsgEQyQEP1wEQCgIAEQIQNQIAZwICxgIf2AICAwMACgMfbwMAtQMWIQQALgQWkAQAAAAAfgABgAAG3wABAgEULwEIWgEBjQEQkgEBsQEQxQEBxwEP0wEQCgIAEgIQNgIAagICxgIf2QICAQMACgMfcAMAtQMWIQQALgQWkAQAAAAAfgABgAAG4QAB/wAULwEIWgEBjQEQkgEBrgEQwgEBxwEP0AEQCgIAEwIQNgIAbQICxgIf2gIC/wIACgMfcQMAtQMWIgQALgQWkAQAAAAAfgABgAAG5QAB/QAULwEIWQEBjAEQkQEBqwEQvwEBxwEPzQEQCgIAFAIQNgIAcAICxgIf2wIC/QIACgMfcQMAtQMWIgQALgQWkAQAAAAAfgABgAAG6QAB/gAULwEIWQEBjAEQkAEBpwEQuwEBxwEPyQEQCgIAFQIQNgIAcwICxgIf3AIC+gIACgMfcQMAtQMWIwQALgQWkAQAAAAAfgABgAAG7gAB/gAULwEBMwEIWQEBiwEQkAEBpAEQvQEBxwEQCgIAFgIQNgIAdwICxgIf3gIC+AIACgMfcQMAtQMWIwQALgQWkAQAAAAAfgABgAAG8gAB/QAULwEBPAEIWAEBigEQjwEBoQEQvwEBxwEQCgIAFwIQNgIAewICxgIf3wIC9QIACgMfcQMAtQMWJAQALgQWkAQAAAAAfgABgAAG9wAB/QAULwEBRAEIWAEBigEQjgEBnQEQsQEBsgEQwAEBxwEQCgIAGAIQNgIAfwICxgIfzAICzQIf4AIC8wIACgMfcQMAtQMWJAQALgQWkAQAAAAAfgABgAAG+wAB/QAULwEBTQEIVwEBjAEQjgEBmgEQrgEBrwEQwAEBxwEQCgIAGgIQNQIAhAICxgIfzAICzgIf4QIC8AIACgMfcQMAtQMWJQQALgQWkAQAAAAAfgABgAAG/QAULwEBVQEIVwEBlwEQqwEBrQEQwQEBxwEQCgIAGwIQMwIAiQICxgIfzAIC0AIf4gIC7AIACgMfcQMAtgMWJQQALgQWkAQAAAAAfgABgAAG/QAULwEBkwEQpwEBrQEQwQEBxwEQCgIAHAIQMAIAjgICxgIfzAIC0QIf4wIC6QIACgMfcQMAtgMWJgQALgQWkAQAAAAAfgABgQAG/QAULwEBkAEQpAEBrQEQwQEBxwEQCgIAHQIQLQIAlAICxgIfzAIC0gIf5AIC5QIf6QIACgMfcQMAtgMWJgQALgQWkAQAAAAAfgABgQAG/QAULwEBjQEQoQEBrQEQwQEBxwEQCgIAHgIQKQIAmgICxgIfzAIC0wIf6gIACgMfcQMAtgMWJwQALgQWkAQAAAAAfgABgQAG/QAULwEBiwEQnQEBrAEQwQEBxwEQCgIAHwIQJgIAogICxgIfzAIC1AIf6wIACgMfcQMAtgMWJwQALgQWkAQAAAAAfgABgQAG/QAULwEBiwEQmgEBrQEQvgEBxwEQCgIAIQIQIwIArQICxgIfzAIC0gIA1QIf7AIACgMfcQMAtgMWKAQALgQWkAQAAAAAfgABggAG/QAULwEBiwEQlwEBrgEQuwEBxwEQCgIAuwIfzAIA1gIf7QIACgMfcQMAtgMWKAQALgQWkAQAAAAAfgABggAG/gAULwEBiwEQlAEBsAEQtwEBxwEQCgIAvAIfzAIA1wIf7gIACgMfcQMAtgMWKQQALgQWkAQAAAAAfgABgwAG/QAULwEBiwEQkAEBsQEQtAEBxwEQCgIAvQIfzAIA2AIf7wIACgMfcQMAtgMWKQQALgQWkAQAAAAAfgABgwAG/QAULwEBjAEQjQEBxwEQCgIAvgIfzAIA2QIf8QIACgMfcQMAtgMWKgQALgQWkAQAAAAAfgABhAAG/QAULwEBxwEAvwIfzAIA2gIf8gIACgMfcQMAtgMWKgQALgQWkAQAAAAAfgABhAAG/QAULwEBxwEAwQIfzAIA2wIf8wIACgMfcQMAtgMWKwQALgQWkAQAAAAAfgABhQAG/QAULwEBxwEAwgIfzAIA3AIf9AIACgMfcQMAtgMWKwQALgQWkAQAAAAAfgABhQAG/QAULwEBxwEAwwIfzAIA3QIf9QIACgMfcQMAtgMWLAQALgQWkAQAAAAAfgABhgAG/QAULwEBxwEAxAIfzAIA3gIf9gIACgMfcQMAtwMWLAQALgQWkAQAAAAAfgABhwAG/QAULwEBxwEAxQIfzAIA3wIf9wIACgMfcQMAugMWLQQALgQWkAQAAAAAfgABiAAG/QAULwEBxwEAxwIfzAIA4AIf+AIACgMfcQMAvQMWLQQALgQWkAQAAAAAfgABiQAG/QAULgEBxwEAyAIfzAIA4QIf+QIACgMfcQMAwAMWkAQAAAAAfgABigAG/QAULgEBxwEAyQIfzAIA4gIf+gIACgMfcQMAwwMWkAQAAAAAfgABiwAG/QAULgEBxwEAygIfzAIA4wIf+wIACgMfcQMAxgMWkAQAAAAAfgABjAAG/QAULgEBxwEAywIfzAIA5AIf/AIACgMfcQMAygMWkAQAAAAAfgABjQAG/gAULgEBxwEA5QIf/QIACgMfcQMAzQMWkAQAAAAAfgABjgAG/gAULgEBxgEA5gIf/gIACgMfcQMA0AMWkAQAAAAAfgABjwAG/gAULQEBxgEA5wIf/wIACgMfcQMA0wMWkAQAAAAAfwABkQAG/gAUKgEBxgEA6AIfAAMACgMfcQMA1gMWkAQAAAAAfwABkgAG/gAUKQEBxgEA6QIfAQMACgMfcQMA2QMWkAQAAAAAfwABlAAG/gAUKQEBxgEA6gIfAgMACgMfcQMA2gMWkAQAAAAAfwABlQAG/wAUKQEBxgEA6wIfAwMACgMfcQMA2gMWkQQAAAAAfwABlwAG/QAB/wAUHgEBIgEUKQEBxQEA7AIfBAMACQMfcQMA2wMWkQQAAAAAgAABmAAG+wABAAEUGwEBJAEUKAEBxQEA7QIfBQMACQMfcQMA2wMWkgQAAAAAgAABmgAG+QABAQEUGAEBxQEA7gIfBgMACgMfcQMA3AMWkgQAAAAAgQABnAAG+AABAwEUFQEBxQEA7wIfBwMACgMfcQMA3AMWkwQAAAAAgQABngAG9wABBAEUEgEBxAEQxQEA8AIfCAMACgMfcQMA3QMWlAQAAAAAggABoAAG9QABBQEUEwEBxAEQxQEA8QIfCQMACgMfcQMA3QMWlQQAAAAAggABogAG8QABBgEUEgEBxAEA8gIfcQMA3gMWlQQAAAAAgwABpAAG6QABCwEUEgEBwwEA8wIfcQMA3gMWlgQAAAAAgwABpgAG5QABDAEUEQEBwwEA9AIfcQMA3wMWlwQAAAAAhAABqQAG4gABDgEUEAEBwwEA9QIfcQMA3wMWmAQAAAAAhQABqwAG4AABwgEA9gIfcgMA4AMWmQQAAAAAhQABrQAG3wABwgEA9wIfdAMA4AMWmQQAAAAAhgABsAAG3gABwQEA+AIfdwMA4QMWmgQAAAAAhwABsgAG3QABwQEA+QIfeQMA4QMWmgQAAAAAiAABtQAG3AABwAEA+gIfewMA4gMWmwQAAAAAiQABtwAG3AABwAEA+wIffQMA4gMWmwQAAAAAigABugAG2wABvwEA/AIffwMA4wMWmwQAAAAAiwABvAAG2wABvwEA/AIfgQMA4wMWmwQAAAAAjQABvwAG2gABvgEA+wIfggMA5AMWmwQAAAAAjgABwQAG2gABvQEA+gIfgwMA5AMWmwQAAAAAjwABxAAG2gABvQEA+QIfhAMA5QMWmwQAAAAAkQABxwAG2QABvAEA+QIfhAMA5QMWmwQAAAAAkgABygAG2QABuwEA+QIfhQMA5gMWmwQAAAAAlAABzQAG2AABugEA+QIfhQMA5gMWmwQAAAAAlQAB0AAG1wABuQEA+QIfhQMA5wMWmwQAAAAAlwABuAEA+QIfhQMA5wMWmwQAAAAAmQABtwEA+QIfhQMA6AMWmwQAAAAAmwABtgEA+QIfhQMA6AMWmwQAAAAAnQABtQEA+QIfhQMA6QMWmwQAAAAAnwABtAEA+QIfhQMA6QMWmwQAAAAAoQABswEA+QIfhQMA6gMWmwQAAAAAowABsQEA+QIfhQMA6gMWmwQAAAAApQABsAEA+QIfhQMA6wMWmwQAAAAApwABrgEA+QIfhQMA6wMWmwQAAAAAqgABrAEA+QIfhQMA7AMWmwQAAAAArAABqwEA+QIfhQMA7AMWmwQAAAAArgABqQEA+QIfhQMA7QMWmgQAAAAAsQABpgEA+QIfhQMA7QMW8AMA8QMWmgQAAAAAswABpAEA+QIfhQMA7gMW8AMA8QMWmgQAAAAAtgABoQEA+QIfhQMA7gMW8AMA8gMWmQQAAAAAuAABngEA+QIfhQMA7wMW8AMA8gMWmAQAAAAAuwABmwEA+gIfhQMA8wMWlwQAAAAAvQABlwEA+gIfhQMA8wMWlwQAAAAAwAABkgEA+gIfhAMA9AMW9wMA+AMWlgQAAAAAwwABjAEA+wIfhAMA9AMW9wMA+QMWlAQAAAAAxgABhAEA+wIfgwMA9QMW9wMA+QMWkwQAAAAAyAABVwEAYQEBbQEA+wIfggMA9QMW9wMA+gMW/gMA/wMWLgQAMQQWkQQAAAAAywABQgEA+wIfggMA9gMW9wMA+gMW/gMA/wMWLgQANAQWjwQAAAAAzgABOwEA/AIfgQMA9gMW9wMA+wMW/gMAAAQWLgQANgQWjAQAAAAA0gABNAEA/AIfgAMA+wMW/gMAAAQWLgQAOQQWiQQAAAAA1QABLwEA/AIfgAMA/AMW/gMAAQQWLgQAPAQWgwQAAAAA2QABKgEA/AIffwMA/AMW/gMAAQQWLgQAPwQWawQAAAAA3QABJAEA/QIffwMA/QMW/gMAAgQWLgQAQwQWYQQAAAAA4QABHwEA/QIffgMA/QMW/gMAAgQWBwQACAQWLgQASAQWWQQAAAAA5gABGQEA/QIffQMAAwQWBwQACQQWLgQAAAAA7QABEQEA/gIffQMAAwQWBwQACQQWLgQAAAAA/QABAwEA/gIffAMABAQWBwQACgQWLgQAAAAA/wIfewMABAQWBwQACgQWLgQAAAAA/wIfegMABQQWBwQACwQWEAQAEQQWLgQAAAAAAAMfeQMABQQWBwQACwQWEAQAEQQWLgQAAAAAAQMfdwMABgQWBwQADAQWEAQAEgQWLgQAAAAAAwMfdQMABgQWBwQADAQWEAQAEgQWLgQAAAAABAMfcwMADQQWEAQAEwQWLgQAAAAABgMfcQMADQQWEAQAFAQWLgQAAAAACAMfbQMADgQWEAQAFAQWGgQAGwQWLgQAAAAACgMfZwMADgQWEAQAFQQWGgQAGwQWLgQAAAAADAMfVwMADwQWEAQAFQQWGgQAHAQWLgQAAAAAEAMfSgMADwQWEAQAFgQWGgQAHAQWLgQAAAAAEwMfRAMAFgQWGgQAHQQWLgQAAAAAGAMfPgMAFwQWGgQAHQQWJAQAJQQWLgQAAAAAHgMfOAMAFwQWGgQAHgQWJAQAJQQWLgQAAAAAGAQWGgQAHgQWJAQAJgQWLgQAAAAAGAQWGgQAHwQWJAQAJgQWLgQAAAAAGQQWGgQAHwQWJAQAJwQWLgQAAAAAGQQWGgQAIAQWJAQAJwQWLgQAAAAAIAQWJAQAKAQWLgQAAAAAIQQWJAQAKAQWLgQAAAAAIQQWJAQAKQQWLgQAAAAAIgQWJAQAKQQWLgQAAAAAIgQWJAQAKgQWLgQAAAAAIwQWJAQAKgQWLgQAAAAAKwQWLgQAAAAAKwQWLgQAAAAALAQWLgQAAAAALAQWLgQAAAAALQQWLgQAAAAALQQWLgQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",points:[{id:"hk",zone:"hk",name:"Hong Kong",location:"Architecture",color:11195622,destination:"hk",terrain:!0,position:[583,869]},{id:"pit",zone:"pit",name:"Pittsburgh",location:"Carnegie Mellon",color:16706221,destination:"pit",terrain:!0,position:[1350,692]},{id:"to",zone:"to",name:"Toronto",location:"Product design",color:16699067,destination:"to",terrain:!0,position:[2081,546]},{id:"ridge",zone:"hk",name:"The Chinese University of Hong Kong campus",location:"Ma Liu Shui, Sha Tin",color:11195622,destination:"pixel",position:[586,785]},{id:"boc",zone:"hk",name:"Bank of China Tower",location:"Central, Hong Kong",color:11195622,destination:"hk",position:[406,583]},{id:"ferry",zone:"hk",name:"Star Ferry",location:"Victoria Harbour",color:10866617,destination:"ferry",position:[388,1075]},{id:"water",zone:"hk",name:"New Asia Water Tower",location:"CUHK, Hong Kong",color:10866617,destination:"hk",position:[554,661]},{id:"studio",zone:"hk",name:"Lee Shau Kee Architecture Building",location:"CUHK, Hong Kong",color:11195622,destination:"hk",position:[661,887]},{id:"mall",zone:"pit",name:"Hamerschlag Hall",location:"Carnegie Mellon",color:16706221,destination:"pit",position:[1278,515]},{id:"gates",zone:"pit",name:"Gates & Hillman Centers",location:"Carnegie Mellon",color:15189728,destination:"pit",position:[1540,680]},{id:"pausch",zone:"pit",name:"Randy Pausch Bridge",location:"Carnegie Mellon",color:16629969,destination:"pit",position:[1410,783]},{id:"fence",zone:"pit",name:"The Fence",location:"Carnegie Mellon",color:16419196,destination:"fence",position:[1339,928]},{id:"skywalk",zone:"pit",name:"Walking to the Sky",location:"Carnegie Mellon",color:11195622,destination:"skywalk",position:[1101,757]},{id:"grove",zone:"pit",name:"Campus walks",location:"Pittsburgh",color:11521689,destination:"pit",position:[1123,802]},{id:"route",zone:"route",name:"Three cities, one route",location:"The places I\u2019ve lived",color:11195622,destination:"about",position:[1741,886]},{id:"bridge",zone:"pit",name:"The yellow bridges",location:"Pittsburgh",color:16706221,destination:"pit",position:[967,924]},{id:"cn",zone:"to",name:"CN Tower",location:"Toronto",color:16629969,destination:"to",position:[2047,374]},{id:"maples",zone:"to",name:"Maple grove",location:"Toronto",color:16699067,destination:"build",position:[2215,614]},{id:"city",zone:"to",name:"Toronto",location:"Ontario, Canada",color:11195622,destination:"to",position:[1930,504]},{id:"ding",zone:"hk",name:"Ding ding",location:"Hong Kong",color:7518883,destination:"pixel",position:[556,1099]},{id:"ttc",zone:"to",name:"TTC streetcar",location:"Toronto",color:16419196,destination:"work",position:[2080,792]},{id:"jewelry",zone:"jewelry",name:"Jewelry studio",location:"Making by hand",color:16629969,destination:"jewelry",position:[2232,1062]},{id:"reading",zone:"reading",name:"Reading & writing",location:"Books and papers",color:15189728,destination:"reading",position:[822,534]},{id:"photography",zone:"photography",name:"Travel & photography",location:"Five places, one camera",color:10866617,destination:"photography",position:[1580,282]},{id:"paris",zone:"photography",name:"Eiffel Tower",location:"Paris",color:15639673,destination:"photography",position:[1473,128]},{id:"tokyo",zone:"photography",name:"Tokyo Tower",location:"Tokyo",color:16744550,destination:"photography",position:[1687,128]},{id:"nyc",zone:"photography",name:"Statue of Liberty",location:"New York",color:8898487,destination:"photography",position:[1581,187]},{id:"rome",zone:"photography",name:"Colosseum",location:"Rome",color:16556407,destination:"photography",position:[1424,365]},{id:"beijing",zone:"photography",name:"Temple of Heaven",location:"Beijing",color:4816832,destination:"photography",position:[1742,335]},{id:"balloon",zone:"photography",name:"Up in the air",location:"Travel & photography",color:16419196,destination:"photography",position:[1181,173]},{id:"podcast",zone:"podcast",name:"HCI Insiders",location:"Podcast studio",color:16095608,destination:"podcast",position:[1656,1077]}],trips:[{sprite:{x:1058,y:500,w:68,h:35,src:"palette-assets/2/trip-0.webp?v=0e760604d5eb"},points:[[928,651],[933,647],[937,643],[942,638],[946,634],[951,630],[955,626],[960,621],[964,617],[969,613],[973,609],[978,605],[982,601],[987,597],[991,593],[996,589],[1001,585],[1005,581],[1010,577],[1014,573],[1019,570],[1023,566],[1028,562],[1033,559],[1037,555],[1042,552],[1047,548],[1051,545],[1056,542],[1060,539],[1065,536],[1070,533],[1074,530],[1079,527],[1084,524],[1089,522],[1093,519],[1098,516],[1103,514],[1107,512],[1112,509],[1117,507],[1122,505],[1126,503],[1131,501],[1136,499],[1141,497],[1146,496],[1151,494],[1155,492],[1160,491],[1165,489],[1170,488],[1175,487],[1180,485],[1185,484],[1189,483],[1194,482],[1199,481],[1204,480],[1209,480],[1214,479],[1219,478],[1224,477],[1229,477],[1234,476],[1239,476],[1244,475],[1249,475],[1254,474],[1259,474],[1264,473],[1269,473],[1273,473],[1278,473],[1283,472],[1288,472],[1293,472],[1298,472],[1303,471],[1308,471]],x:1097,y:517,from:.173,to:.827,rest:.461,period:7.6,zone:"photography",landing:"reading"},{sprite:{x:1701,y:601,w:13,h:13,src:"palette-assets/2/trip-1.webp?v=8fdd29bd4c54"},points:[[1782,723],[1779,720],[1777,717],[1775,714],[1773,711],[1770,708],[1768,705],[1766,702],[1764,699],[1761,696],[1759,693],[1757,690],[1755,687],[1753,684],[1751,681],[1749,678],[1747,675],[1744,672],[1743,670],[1741,667],[1739,664],[1737,661],[1735,658],[1733,655],[1731,653],[1730,650],[1728,647],[1726,644],[1725,642],[1723,639],[1721,636],[1720,634],[1718,631],[1717,628],[1716,626],[1714,623],[1713,621],[1712,618],[1711,616],[1710,613],[1709,611],[1708,608],[1707,606],[1706,603],[1705,601],[1704,599],[1703,596],[1703,594],[1702,592],[1701,589],[1701,587],[1700,585],[1700,583],[1699,580],[1699,578],[1698,576],[1698,574],[1698,572],[1697,569],[1697,567],[1697,565],[1697,563],[1697,561],[1697,559],[1697,557],[1697,555],[1697,553],[1697,551],[1697,549],[1697,547],[1697,545],[1697,543],[1697,541],[1697,539],[1697,537],[1697,535],[1698,533],[1698,531],[1698,529],[1698,527],[1698,525]],x:1707,y:608,from:.143,to:.89,rest:.515,period:5.5,zone:"photography",landing:"to"},{sprite:{x:1903,y:1022,w:104,h:88,src:"palette-assets/2/trip-2.webp?v=bb4abd6c8189"},points:[[1973,940],[1972,944],[1970,948],[1969,952],[1968,956],[1966,961],[1965,965],[1963,969],[1962,973],[1961,977],[1959,981],[1958,985],[1957,989],[1956,994],[1955,998],[1954,1002],[1953,1006],[1952,1010],[1952,1014],[1951,1018],[1950,1022],[1950,1026],[1950,1030],[1949,1034],[1949,1038],[1949,1042],[1949,1046],[1949,1050],[1950,1054],[1950,1058],[1951,1061],[1951,1065],[1952,1069],[1953,1073],[1954,1077],[1955,1081],[1956,1084],[1958,1088],[1959,1092],[1961,1096],[1963,1099],[1965,1103],[1967,1107],[1969,1110],[1972,1114],[1974,1117],[1977,1121],[1979,1125],[1982,1128],[1985,1132],[1988,1135],[1991,1139],[1995,1142],[1998,1146],[2002,1149],[2006,1153],[2009,1156],[2013,1159],[2017,1163],[2021,1166],[2026,1170],[2030,1173],[2034,1176],[2039,1180],[2043,1183],[2048,1186],[2053,1190],[2057,1193],[2062,1196],[2067,1199],[2072,1203],[2077,1206],[2082,1209],[2087,1212],[2092,1216],[2098,1219],[2103,1222],[2108,1225],[2113,1229],[2118,1232],[2124,1235]],x:1961,y:1096,from:.326,to:.813,rest:.489,period:7.4,zone:"jewelry",landing:"to"},{sprite:{x:731,y:803,w:78,h:50,src:"palette-assets/2/trip-3.webp?v=aa74d3a74fc9"},points:[[653,894],[657,892],[661,890],[666,888],[670,886],[674,884],[679,882],[683,880],[687,879],[691,877],[696,875],[700,873],[704,871],[708,869],[712,868],[716,866],[720,864],[724,862],[728,861],[732,859],[736,857],[739,855],[743,854],[747,852],[750,850],[754,848],[757,847],[761,845],[764,843],[767,841],[770,840],[773,838],[776,836],[779,834],[782,832],[785,830],[788,828],[790,826],[793,824],[795,822],[798,820],[800,818],[802,816],[804,814],[806,812],[808,809],[810,807],[812,805],[814,802],[816,800],[817,798],[819,795],[820,793],[822,790],[823,787],[824,785],[825,782],[827,779],[828,776],[829,774],[830,771],[831,768],[831,765],[832,762],[833,759],[834,756],[834,752],[835,749],[836,746],[836,743],[837,739],[837,736],[838,732],[838,729],[838,726],[839,722],[839,718],[840,715],[840,711],[840,708],[841,704]],x:784,y:831,from:.193,to:.637,rest:.435,period:5.2,zone:"reading",landing:"hk"}],detail:{portrait:"palette-assets/2/detail-portrait.webp?v=2307e0f34cfb",hk:"palette-assets/2/detail-hk.webp?v=be55b77c25cf",pit:"palette-assets/2/detail-pit.webp?v=41e80660c617",to:"palette-assets/2/detail-to.webp?v=ffb3061eeb3f",ferry:"palette-assets/2/detail-ferry.webp?v=bfccbe0fe9a9",fence:"palette-assets/2/detail-fence.webp?v=31c77c4bd794",skywalk:"palette-assets/2/detail-skywalk.webp?v=f1d98d768f13",reading:"palette-assets/2/detail-reading.webp?v=73716e8975a6",podcast:"palette-assets/2/detail-podcast.webp?v=35984bc3fb8a",jewelry:"palette-assets/2/detail-jewelry.webp?v=44fa0b515bac",photography:"palette-assets/2/detail-photography.webp?v=ad80827ed42f",paris:"palette-assets/2/detail-paris.webp?v=e8e7170a9a3f",nyc:"palette-assets/2/detail-nyc.webp?v=d94ec99d9fc0",rome:"palette-assets/2/detail-rome.webp?v=2249a60a98ef",tokyo:"palette-assets/2/detail-tokyo.webp?v=af954799c03d",beijing:"palette-assets/2/detail-beijing.webp?v=72019126993c",balloon:"palette-assets/2/detail-balloon.webp?v=fa0a856fad52"},plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/2/hk.webp?v=e63e2dec04bb"},pit:{x:741,y:501,w:1086,h:726,src:"palette-assets/2/pit.webp?v=7fe0009c408e"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/2/to.webp?v=7d83bade70fb"},route:{x:465,y:789,w:1854,h:450,src:"palette-assets/2/route.webp?v=dd0d36f2089d"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/2/jewelry.webp?v=1730d78b1d3f"},reading:{x:681,y:465,w:630,h:402,src:"palette-assets/2/reading.webp?v=20edc6481564"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/2/photography.webp?v=6d064d6d9e53"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/2/podcast.webp?v=d2dfe5a42631"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/2/all.webp?v=823616c749ab"}},motion:{cols:12,rows:8,sheets:[{zone:"hk",x:270,y:1028,w:239,h:166,clipped:!1,src:"palette-assets/2/motion-0.webp?v=5955671819de"},{zone:"pit",x:1313,y:529,w:257,h:94,clipped:!1,src:"palette-assets/2/motion-1.webp?v=fa82b535b6eb"},{zone:"pit",x:1215,y:828,w:81,h:136,clipped:!1,src:"palette-assets/2/motion-2.webp?v=4ad469992511"},{zone:"to",x:2122,y:638,w:216,h:163,clipped:!1,src:"palette-assets/2/motion-3.webp?v=d5aec7461b92"},{zone:"reading",x:848,y:537,w:53,h:78,clipped:!1,src:"palette-assets/2/motion-4.webp?v=dc5a91efeffa"},{zone:"jewelry",x:2201,y:1140,w:68,h:38,clipped:!1,src:"palette-assets/2/motion-5.webp?v=396482423487"},{zone:"podcast",x:1620,y:1032,w:77,h:23,clipped:!1,src:"palette-assets/2/motion-6.webp?v=7b6593acbd18"},{zone:"photography",x:1116,y:159,w:146,h:215,clipped:!1,src:"palette-assets/2/motion-7.webp?v=c33d0924f208"},{zone:"photography",x:1596,y:378,w:44,h:69,clipped:!1,src:"palette-assets/2/motion-8.webp?v=7adde0491368"},{zone:"hk",x:488,y:1002,w:289,h:202,clipped:!1,vehicle:"ding",cols:8,boxes:[[[505,1053,608,1196]],[[507,1052,609,1195]],[[509,1051,611,1195]],[[511,1051,613,1194]],[[512,1050,615,1193]],[[514,1050,617,1193]],[[516,1049,619,1192]],[[518,1048,621,1191]],[[520,1048,623,1191]],[[522,1047,625,1190]],[[524,1047,627,1189]],[[526,1046,629,1189]],[[528,1045,631,1188]],[[530,1045,633,1187]],[[532,1044,635,1187]],[[534,1044,637,1186]],[[536,1043,639,1185]],[[538,1043,641,1184]],[[540,1042,643,1184]],[[542,1042,645,1183]],[[544,1041,648,1182]],[[546,1041,650,1182]],[[548,1041,652,1181]],[[550,1040,654,1180]],[[552,1039,656,1180]],[[554,1039,658,1179]],[[556,1038,660,1179]],[[558,1038,662,1178]],[[560,1037,664,1178]],[[562,1036,666,1177]],[[564,1036,668,1177]],[[566,1035,670,1176]],[[568,1035,672,1176]],[[570,1034,674,1175]],[[572,1033,676,1174]],[[574,1033,678,1174]],[[577,1032,680,1173]],[[579,1032,682,1173]],[[581,1031,684,1172]],[[583,1031,686,1172]],[[585,1030,688,1171]],[[587,1029,690,1171]],[[589,1029,692,1170]],[[591,1028,694,1169]],[[593,1028,696,1169]],[[595,1027,698,1168]],[[597,1026,700,1168]],[[599,1026,703,1167]],[[601,1025,705,1167]],[[603,1025,707,1166]],[[605,1024,709,1165]],[[607,1023,711,1165]],[[609,1023,713,1164]],[[611,1022,715,1164]],[[613,1022,717,1163]],[[615,1021,719,1163]],[[617,1020,721,1162]],[[619,1020,723,1161]],[[621,1019,725,1161]],[[623,1019,727,1160]],[[625,1018,729,1160]],[[627,1017,731,1159]],[[629,1017,733,1158]],[[631,1016,735,1158]]],src:"palette-assets/2/motion-9.webp?v=7eb617f4f6ca"},{zone:"to",x:1760,y:760,w:500,h:148,clipped:!1,vehicle:"ttc",cols:8,boxes:[[[1915,803,1986,854],[1987,803,2048,853],[2048,781,2113,851],[2109,788,2175,844],[2170,776,2244,835]],[[1912,803,1983,854],[1985,803,2046,853],[2045,781,2110,851],[2107,788,2172,844],[2167,776,2242,836]],[[1909,803,1981,855],[1982,803,2043,853],[2043,781,2108,851],[2104,788,2170,845],[2165,777,2239,836]],[[1906,803,1978,855],[1979,803,2040,853],[2040,782,2105,851],[2102,789,2167,845],[2162,777,2237,837]],[[1904,803,1975,855],[1977,803,2038,853],[2038,782,2102,852],[2099,789,2164,845],[2160,778,2234,837]],[[1901,803,1973,856],[1974,803,2035,852],[2035,782,2100,852],[2096,790,2162,846],[2157,778,2232,837]],[[1898,803,1970,856],[1972,803,2032,852],[2032,783,2097,852],[2094,790,2159,846],[2155,779,2229,838]],[[1895,803,1968,857],[1969,803,2030,852],[2030,783,2094,852],[2091,790,2157,846],[2152,779,2226,838]],[[1893,803,1965,857],[1966,803,2027,852],[2027,783,2092,852],[2089,791,2154,846],[2150,780,2224,838]],[[1890,803,1963,858],[1964,803,2024,853],[2025,784,2089,852],[2086,791,2151,847],[2147,780,2221,839]],[[1887,803,1960,858],[1961,803,2022,853],[2022,784,2086,852],[2084,791,2149,847],[2144,781,2219,839]],[[1885,803,1958,859],[1958,803,2019,853],[2020,785,2084,853],[2081,792,2146,847],[2142,781,2216,839]],[[1882,804,1955,859],[1956,803,2016,853],[2017,785,2081,853],[2078,792,2144,848],[2139,782,2214,840]],[[1879,804,1953,860],[1953,803,2014,853],[2015,785,2078,853],[2076,792,2141,848],[2137,782,2211,840]],[[1877,804,1950,860],[1950,803,2011,853],[2012,786,2075,853],[2073,793,2138,848],[2134,783,2209,841]],[[1874,804,1948,861],[1948,803,2008,853],[2010,786,2073,853],[2071,793,2136,848],[2132,783,2206,841]],[[1871,804,1945,862],[1945,803,2006,853],[2007,786,2070,853],[2068,793,2133,849],[2129,784,2204,841]],[[1869,804,1943,862],[1942,803,2003,853],[2005,786,2067,853],[2066,794,2131,849],[2127,784,2201,842]],[[1866,804,1941,863],[1939,803,2001,853],[2002,787,2064,852],[2063,794,2128,849],[2124,784,2198,842]],[[1864,805,1938,864],[1937,803,1998,853],[2e3,787,2062,852],[2060,794,2125,850],[2122,785,2196,842]],[[1861,805,1936,864],[1934,803,1995,853],[1997,787,2059,852],[2058,795,2123,850],[2119,785,2193,843]],[[1859,805,1933,865],[1931,803,1993,854],[1995,787,2056,852],[2055,795,2120,850],[2117,786,2191,843]],[[1856,805,1931,866],[1928,803,1990,854],[1992,787,2053,852],[2053,795,2118,850],[2114,786,2188,843]],[[1854,806,1928,867],[1926,803,1988,854],[1989,788,2051,852],[2050,796,2115,851],[2111,786,2186,843]],[[1851,806,1926,868],[1923,803,1985,854],[1987,788,2048,852],[2047,796,2112,851],[2109,787,2183,844]],[[1849,806,1924,868],[1920,803,1983,854],[1984,788,2045,852],[2045,796,2110,851],[2106,787,2180,844]],[[1847,807,1921,869],[1917,803,1980,855],[1982,788,2043,852],[2042,797,2107,851],[2104,788,2178,844]],[[1844,807,1919,870],[1915,803,1978,855],[1979,788,2040,852],[2040,797,2105,852],[2101,788,2175,845]],[[1842,808,1916,871],[1912,803,1975,855],[1976,788,2037,852],[2037,797,2102,852],[2099,788,2173,845]],[[1840,808,1914,872],[1909,803,1973,856],[1974,788,2034,852],[2034,797,2099,852],[2096,789,2170,845]],[[1837,809,1912,873],[1906,803,1970,856],[1971,788,2032,852],[2032,798,2097,853],[2094,789,2167,846]],[[1835,809,1909,874],[1904,803,1968,856],[1968,788,2029,852],[2029,798,2094,853],[2091,790,2165,846]],[[1833,810,1907,874],[1901,803,1965,857],[1966,788,2026,852],[2027,799,2091,853],[2088,790,2162,846]],[[1831,810,1905,875],[1898,803,1963,857],[1963,788,2024,852],[2024,799,2089,853],[2086,790,2160,847]],[[1829,811,1902,876],[1896,803,1960,857],[1960,788,2021,852],[2022,799,2086,853],[2083,791,2157,847]],[[1827,812,1900,877],[1893,803,1958,858],[1958,788,2018,852],[2019,800,2083,853],[2081,791,2154,847]],[[1824,812,1898,878],[1890,803,1955,858],[1955,788,2016,852],[2017,800,2080,853],[2078,791,2152,847]],[[1822,813,1895,879],[1887,803,1953,859],[1952,788,2013,852],[2014,800,2078,853],[2076,792,2149,848]],[[1820,814,1893,880],[1885,804,1950,859],[1950,788,2011,852],[2012,801,2075,853],[2073,792,2147,848]],[[1818,814,1891,881],[1882,804,1948,860],[1947,788,2008,853],[2009,801,2072,853],[2070,792,2144,848]],[[1816,815,1889,882],[1879,804,1945,861],[1944,788,2005,853],[2007,801,2069,853],[2068,793,2142,849]],[[1814,816,1887,883],[1877,804,1943,861],[1942,788,2003,853],[2004,802,2067,853],[2065,793,2139,849]],[[1812,817,1884,884],[1874,804,1940,862],[1939,788,2e3,853],[2002,802,2064,853],[2063,793,2136,849]],[[1810,817,1882,885],[1871,804,1938,862],[1936,788,1998,853],[1999,802,2061,853],[2060,794,2134,849]],[[1808,818,1880,885],[1869,805,1935,863],[1934,788,1995,853],[1997,802,2058,853],[2057,794,2131,850]],[[1806,819,1878,886],[1866,805,1933,864],[1931,788,1992,853],[1994,802,2056,853],[2055,794,2129,850]],[[1804,820,1876,887],[1864,805,1931,865],[1928,788,1990,854],[1991,802,2053,853],[2052,795,2126,850]],[[1802,820,1874,888],[1861,805,1928,865],[1925,788,1987,854],[1989,803,2050,853],[2050,795,2123,850]],[[1800,821,1871,889],[1859,806,1926,866],[1923,788,1985,854],[1986,803,2047,853],[2047,795,2121,851]],[[1798,822,1869,890],[1856,806,1923,867],[1920,788,1982,854],[1984,803,2045,853],[2045,796,2118,851]],[[1796,823,1867,891],[1854,807,1921,868],[1917,788,1980,854],[1981,803,2042,853],[2042,796,2115,851]],[[1794,824,1865,892],[1852,807,1919,868],[1914,788,1977,855],[1979,803,2039,853],[2039,796,2113,852]],[[1792,825,1863,893],[1849,807,1916,869],[1912,788,1975,855],[1976,803,2037,853],[2037,796,2110,852]],[[1791,826,1861,894],[1847,808,1914,870],[1909,788,1972,855],[1973,803,2034,852],[2034,797,2108,852]],[[1789,826,1859,895],[1845,809,1911,871],[1906,788,1970,856],[1971,803,2031,852],[2032,797,2105,852]],[[1787,827,1857,896],[1842,809,1909,872],[1903,788,1967,856],[1968,803,2029,852],[2029,798,2102,852]],[[1785,828,1855,897],[1840,810,1907,872],[1901,788,1965,856],[1965,803,2026,853],[2027,798,2100,852]],[[1783,829,1853,898],[1838,810,1905,873],[1898,788,1962,857],[1963,803,2023,853],[2024,799,2097,852]],[[1781,830,1851,899],[1836,811,1902,874],[1895,788,1960,857],[1960,803,2021,853],[2022,799,2094,852]],[[1779,831,1849,900],[1834,811,1900,875],[1892,788,1957,858],[1957,803,2018,853],[2019,799,2091,853]],[[1777,832,1847,901],[1831,812,1898,876],[1890,788,1955,858],[1955,803,2015,853],[2017,800,2089,853]],[[1775,833,1845,902],[1829,813,1895,877],[1887,788,1952,859],[1952,803,2013,853],[2014,800,2086,853]],[[1773,834,1843,903],[1827,813,1893,878],[1884,788,1950,859],[1949,803,2010,853],[2012,801,2083,853]],[[1772,835,1841,904],[1825,814,1891,878],[1882,789,1947,860],[1947,803,2008,853],[2009,801,2081,853]]],src:"palette-assets/2/motion-10.webp?v=a11e934667f8"}],crossings:[[339,1092,435,1122],[342,1093,438,1123],[344,1093,441,1124],[347,1094,443,1125],[350,1095,446,1126],[352,1095,449,1127],[355,1096,451,1127],[357,1097,454,1128],[360,1097,456,1129],[362,1098,458,1130],[364,1098,460,1130],[366,1099,463,1131],[368,1100,465,1132],[370,1100,466,1133],[372,1101,468,1133],[373,1101,470,1134],[375,1102,471,1134],[376,1102,472,1135],[377,1103,473,1135],[378,1103,474,1136],[379,1103,475,1136],[379,1104,476,1136],[380,1104,476,1137],[380,1104,476,1137],[380,1104,476,1137],[380,1104,476,1137],[380,1105,476,1137],[379,1105,476,1137],[379,1105,475,1137],[378,1104,474,1136],[377,1104,473,1136],[376,1104,472,1136],[374,1104,471,1135],[373,1103,469,1135],[371,1103,468,1134],[370,1103,466,1134],[368,1102,464,1133],[366,1101,462,1132],[364,1101,460,1131],[362,1100,458,1131],[359,1099,456,1130],[357,1099,453,1129],[355,1098,451,1128],[352,1097,448,1127],[350,1096,446,1126],[347,1095,443,1125],[344,1094,441,1124],[342,1093,438,1123],[339,1092,435,1122],[337,1091,433,1122],[334,1090,430,1121],[331,1089,428,1120],[329,1088,425,1119],[326,1087,423,1118],[324,1086,420,1117],[321,1085,418,1116],[319,1084,416,1116],[317,1083,413,1115],[315,1082,411,1114],[313,1082,409,1114],[311,1081,407,1113],[309,1080,405,1113],[307,1080,404,1112],[306,1079,402,1112],[305,1079,401,1111],[303,1078,400,1111],[302,1078,399,1111],[301,1078,398,1111],[301,1078,397,1110],[300,1078,396,1110],[300,1078,396,1110],[299,1078,396,1110],[299,1078,396,1110],[299,1078,396,1110],[299,1078,396,1111],[300,1079,396,1111],[300,1079,397,1111],[301,1079,397,1111],[302,1080,398,1112],[303,1080,399,1112],[304,1081,401,1112],[306,1081,402,1113],[307,1082,404,1113],[309,1083,405,1114],[311,1083,407,1114],[312,1084,409,1115],[315,1085,411,1115],[317,1085,413,1116],[319,1086,415,1117],[321,1087,418,1117],[324,1088,420,1118],[326,1088,422,1119],[329,1089,425,1119],[331,1090,428,1120],[334,1090,430,1121],[336,1091,433,1122]]}};var xc={"0":{plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/0/hk.webp?v=74ff37d0d395"},pit:{x:741,y:501,w:1086,h:726,src:"palette-assets/0/pit.webp?v=7b30593a358d"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/0/to.webp?v=8df49c9ad0c0"},route:{x:465,y:789,w:1854,h:450,src:"palette-assets/0/route.webp?v=9c538ce78a55"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/0/jewelry.webp?v=f215f3d8599f"},reading:{x:681,y:465,w:630,h:402,src:"palette-assets/0/reading.webp?v=cb681f747796"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/0/photography.webp?v=5d44194475a7"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/0/podcast.webp?v=650f8b908149"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/0/all.webp?v=cecea1b854e2"}},detail:{portrait:"palette-assets/0/detail-portrait.webp?v=e81e4b5c5b9f",hk:"palette-assets/0/detail-hk.webp?v=e95de0f7de6b",pit:"palette-assets/0/detail-pit.webp?v=5d28759a7dd1",to:"palette-assets/0/detail-to.webp?v=d3761af2dddf",ferry:"palette-assets/0/detail-ferry.webp?v=2ca2d0ffab18",fence:"palette-assets/0/detail-fence.webp?v=7a21566cd707",skywalk:"palette-assets/0/detail-skywalk.webp?v=f130241d977e",reading:"palette-assets/0/detail-reading.webp?v=5de4474abd0d",podcast:"palette-assets/0/detail-podcast.webp?v=5bbf29fc6d71",jewelry:"palette-assets/0/detail-jewelry.webp?v=f2c8731dacd3",photography:"palette-assets/0/detail-photography.webp?v=0a54fd5d1899",paris:"palette-assets/0/detail-paris.webp?v=da7ead2a2ec4",nyc:"palette-assets/0/detail-nyc.webp?v=d0f766786618",rome:"palette-assets/0/detail-rome.webp?v=650a76fe62e9",tokyo:"palette-assets/0/detail-tokyo.webp?v=77ca67cadc0d",beijing:"palette-assets/0/detail-beijing.webp?v=ba0a4dc4ea5f",balloon:"palette-assets/0/detail-balloon.webp?v=2cf65f1872c8"},sprites:[{x:1058,y:500,w:68,h:35,src:"palette-assets/0/trip-0.webp?v=2300accc280b"},{x:1701,y:601,w:13,h:13,src:"palette-assets/0/trip-1.webp?v=5e5d8b8fe88d"},{x:1903,y:1022,w:104,h:88,src:"palette-assets/0/trip-2.webp?v=c27c329fda39"},{x:731,y:803,w:78,h:50,src:"palette-assets/0/trip-3.webp?v=3ef33cecb117"}],sheets:[{x:261,y:1029,w:250,h:169,src:"palette-assets/0/motion-0.webp?v=13a4172d150d"},{x:1312,y:529,w:258,h:94,src:"palette-assets/0/motion-1.webp?v=c14e492195ca"},{x:1212,y:833,w:89,h:132,src:"palette-assets/0/motion-2.webp?v=9ed8526d5aad"},{x:2118,y:635,w:204,h:172,src:"palette-assets/0/motion-3.webp?v=a48e85ce045a"},{x:848,y:531,w:54,h:88,src:"palette-assets/0/motion-4.webp?v=be3789c0fda0"},{x:2195,y:1117,w:74,h:62,src:"palette-assets/0/motion-5.webp?v=ca14c21261c4"},{x:1624,y:1033,w:73,h:22,src:"palette-assets/0/motion-6.webp?v=5ded7cf8bc54"},{x:1116,y:159,w:146,h:215,src:"palette-assets/0/motion-7.webp?v=47cee66a96bc"},{x:1605,y:378,w:35,h:67,src:"palette-assets/0/motion-8.webp?v=09ac2c42ba96"},{x:488,y:1002,w:292,h:207,src:"palette-assets/0/motion-9.webp?v=c58545f0006b"},{x:1759,y:759,w:505,h:153,src:"palette-assets/0/motion-10.webp?v=32c2beb3b96d"}]},"3":{plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/3/hk.webp?v=3dcf3408a5bb"},pit:{x:741,y:501,w:1086,h:726,src:"palette-assets/3/pit.webp?v=93dcca406334"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/3/to.webp?v=640d3139ebca"},route:{x:465,y:789,w:1854,h:450,src:"palette-assets/3/route.webp?v=016a525ce5e5"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/3/jewelry.webp?v=d1f2d2a17b53"},reading:{x:681,y:465,w:630,h:402,src:"palette-assets/3/reading.webp?v=4f1b2523fdcb"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/3/photography.webp?v=00ae014795bc"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/3/podcast.webp?v=c61316137fed"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/3/all.webp?v=6a84bc97ef18"}},detail:{portrait:"palette-assets/3/detail-portrait.webp?v=c542085b40b2",hk:"palette-assets/3/detail-hk.webp?v=5f403db8dcd2",pit:"palette-assets/3/detail-pit.webp?v=aa5acfdccf10",to:"palette-assets/3/detail-to.webp?v=a480e0b114f7",ferry:"palette-assets/3/detail-ferry.webp?v=f89c4194bbcd",fence:"palette-assets/3/detail-fence.webp?v=7ffbf1a87893",skywalk:"palette-assets/3/detail-skywalk.webp?v=ec8c6c177e52",reading:"palette-assets/3/detail-reading.webp?v=af53dfc8143f",podcast:"palette-assets/3/detail-podcast.webp?v=7fbd4e798bfa",jewelry:"palette-assets/3/detail-jewelry.webp?v=2d336592fd49",photography:"palette-assets/3/detail-photography.webp?v=356aef90981c",paris:"palette-assets/3/detail-paris.webp?v=f80338a396fa",nyc:"palette-assets/3/detail-nyc.webp?v=74e277cffa2c",rome:"palette-assets/3/detail-rome.webp?v=207ecccdd040",tokyo:"palette-assets/3/detail-tokyo.webp?v=efe4f16563c9",beijing:"palette-assets/3/detail-beijing.webp?v=7654afaff6fa",balloon:"palette-assets/3/detail-balloon.webp?v=dd947511cc8d"},sprites:[{x:1058,y:500,w:68,h:35,src:"palette-assets/3/trip-0.webp?v=c7f542f2c4de"},{x:1701,y:601,w:13,h:13,src:"palette-assets/3/trip-1.webp?v=9ac68e38e21a"},{x:1903,y:1022,w:104,h:88,src:"palette-assets/3/trip-2.webp?v=477501c3cb49"},{x:731,y:803,w:78,h:50,src:"palette-assets/3/trip-3.webp?v=e062bee19025"}],sheets:[{x:262,y:1028,w:249,h:164,src:"palette-assets/3/motion-0.webp?v=f7c8c92cd987"},{x:1312,y:529,w:258,h:94,src:"palette-assets/3/motion-1.webp?v=8b9c3f8749d0"},{x:1213,y:835,w:88,h:129,src:"palette-assets/3/motion-2.webp?v=34692e6193f5"},{x:2118,y:635,w:222,h:172,src:"palette-assets/3/motion-3.webp?v=ce43402f6482"},{x:848,y:533,w:53,h:87,src:"palette-assets/3/motion-4.webp?v=528870f42c36"},{x:2192,y:1119,w:83,h:60,src:"palette-assets/3/motion-5.webp?v=5e61af14e281"},{x:1620,y:1033,w:77,h:22,src:"palette-assets/3/motion-6.webp?v=949b3f57b4e0"},{x:1116,y:159,w:146,h:215,src:"palette-assets/3/motion-7.webp?v=cc05f6e150f0"},{x:1596,y:378,w:44,h:69,src:"palette-assets/3/motion-8.webp?v=9f0672677f59"},{x:488,y:1002,w:289,h:204,src:"palette-assets/3/motion-9.webp?v=b9c288c4feed"},{x:1763,y:758,w:497,h:151,src:"palette-assets/3/motion-10.webp?v=8dced1b9e4b9"}]},"4":{plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/4/hk.webp?v=090c272da7a5"},pit:{x:741,y:501,w:1086,h:726,src:"palette-assets/4/pit.webp?v=3e5b81113a7c"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/4/to.webp?v=867999877f0e"},route:{x:465,y:789,w:1854,h:450,src:"palette-assets/4/route.webp?v=55c54d715484"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/4/jewelry.webp?v=1d2c769d7374"},reading:{x:681,y:465,w:630,h:402,src:"palette-assets/4/reading.webp?v=e640f180e2ff"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/4/photography.webp?v=b62bbddad68e"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/4/podcast.webp?v=cd0f29a4d488"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/4/all.webp?v=40a3ba220b1b"}},detail:{portrait:"palette-assets/4/detail-portrait.webp?v=4de284ca19f3",hk:"palette-assets/4/detail-hk.webp?v=ec9124a8d20f",pit:"palette-assets/4/detail-pit.webp?v=0708c2337c28",to:"palette-assets/4/detail-to.webp?v=16772b9d9a66",ferry:"palette-assets/4/detail-ferry.webp?v=6e5bcfce9498",fence:"palette-assets/4/detail-fence.webp?v=03c2ee72b88a",skywalk:"palette-assets/4/detail-skywalk.webp?v=5500ef38a80b",reading:"palette-assets/4/detail-reading.webp?v=9ab0170421eb",podcast:"palette-assets/4/detail-podcast.webp?v=b917b9aad591",jewelry:"palette-assets/4/detail-jewelry.webp?v=06a70cce824b",photography:"palette-assets/4/detail-photography.webp?v=f51a1ce21713",paris:"palette-assets/4/detail-paris.webp?v=5b4e0f0f5309",nyc:"palette-assets/4/detail-nyc.webp?v=c4f28223953f",rome:"palette-assets/4/detail-rome.webp?v=cbee0953d7b9",tokyo:"palette-assets/4/detail-tokyo.webp?v=64a495c49d18",beijing:"palette-assets/4/detail-beijing.webp?v=59d392d118ce",balloon:"palette-assets/4/detail-balloon.webp?v=b5fa4dbcfb1f"},sprites:[{x:1058,y:500,w:68,h:35,src:"palette-assets/4/trip-0.webp?v=0f1aeb6a73bb"},{x:1701,y:601,w:13,h:13,src:"palette-assets/4/trip-1.webp?v=54638bf1fb4a"},{x:1903,y:1022,w:104,h:88,src:"palette-assets/4/trip-2.webp?v=1fc65c228a28"},{x:731,y:803,w:78,h:50,src:"palette-assets/4/trip-3.webp?v=2e91d06898fe"}],sheets:[{x:269,y:1028,w:239,h:161,src:"palette-assets/4/motion-0.webp?v=9c7d0478a54c"},{x:1312,y:529,w:258,h:94,src:"palette-assets/4/motion-1.webp?v=77e138f7cac1"},{x:1213,y:835,w:87,h:129,src:"palette-assets/4/motion-2.webp?v=6564a3c93e08"},{x:2120,y:636,w:208,h:170,src:"palette-assets/4/motion-3.webp?v=0f65d8c4ae6a"},{x:848,y:533,w:53,h:86,src:"palette-assets/4/motion-4.webp?v=464458a669cc"},{x:2202,y:1122,w:73,h:57,src:"palette-assets/4/motion-5.webp?v=c5163a81e7ca"},{x:1622,y:1033,w:75,h:22,src:"palette-assets/4/motion-6.webp?v=67b4d1482aac"},{x:1116,y:159,w:146,h:215,src:"palette-assets/4/motion-7.webp?v=87706a35cb17"},{x:1601,y:378,w:39,h:69,src:"palette-assets/4/motion-8.webp?v=1ba3b1acbbdd"},{x:488,y:1002,w:289,h:204,src:"palette-assets/4/motion-9.webp?v=90ca65d69d16"},{x:1760,y:760,w:500,h:147,src:"palette-assets/4/motion-10.webp?v=073f0324641d"}]},"11":{plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/11/hk.webp?v=6391780e6405"},pit:{x:741,y:501,w:1086,h:726,src:"palette-assets/11/pit.webp?v=8b3b3fa7120c"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/11/to.webp?v=9b650e9b2776"},route:{x:465,y:789,w:1854,h:450,src:"palette-assets/11/route.webp?v=ed843a561d30"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/11/jewelry.webp?v=476bacc07032"},reading:{x:681,y:465,w:630,h:402,src:"palette-assets/11/reading.webp?v=9bcc73fabb0e"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/11/photography.webp?v=080b52767262"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/11/podcast.webp?v=bd90b9204d14"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/11/all.webp?v=12669cfb5995"}},detail:{portrait:"palette-assets/11/detail-portrait.webp?v=ffd6249f06e9",hk:"palette-assets/11/detail-hk.webp?v=7e71a279e274",pit:"palette-assets/11/detail-pit.webp?v=4e371da1465f",to:"palette-assets/11/detail-to.webp?v=3634cdd6461f",ferry:"palette-assets/11/detail-ferry.webp?v=fd03bf28cfab",fence:"palette-assets/11/detail-fence.webp?v=8c12d078ecd4",skywalk:"palette-assets/11/detail-skywalk.webp?v=78f0e130a499",reading:"palette-assets/11/detail-reading.webp?v=f609c33c174a",podcast:"palette-assets/11/detail-podcast.webp?v=3bc64be2c451",jewelry:"palette-assets/11/detail-jewelry.webp?v=97eeef9ff376",photography:"palette-assets/11/detail-photography.webp?v=2da2adb702ee",paris:"palette-assets/11/detail-paris.webp?v=a8db7bca16a8",nyc:"palette-assets/11/detail-nyc.webp?v=42c12d321785",rome:"palette-assets/11/detail-rome.webp?v=904fd3ae488b",tokyo:"palette-assets/11/detail-tokyo.webp?v=fcd20ddc67fe",beijing:"palette-assets/11/detail-beijing.webp?v=d4e30ac5b436",balloon:"palette-assets/11/detail-balloon.webp?v=8e5256ca6902"},sprites:[{x:1058,y:500,w:68,h:35,src:"palette-assets/11/trip-0.webp?v=8f93a64aadbf"},{x:1701,y:601,w:13,h:13,src:"palette-assets/11/trip-1.webp?v=4066caad8fcc"},{x:1903,y:1022,w:104,h:88,src:"palette-assets/11/trip-2.webp?v=f9ad959fdb83"},{x:731,y:803,w:78,h:50,src:"palette-assets/11/trip-3.webp?v=bb0318dbd2c5"}],sheets:[{x:265,y:1039,w:245,h:148,src:"palette-assets/11/motion-0.webp?v=5ce0ac20c3f0"},{x:1315,y:554,w:255,h:69,src:"palette-assets/11/motion-1.webp?v=eea557b13a61"},{x:1219,y:853,w:70,h:111,src:"palette-assets/11/motion-2.webp?v=e28c6d3a1a50"},{x:2126,y:641,w:189,h:158,src:"palette-assets/11/motion-3.webp?v=3cafac74506d"},{x:859,y:543,w:41,h:72,src:"palette-assets/11/motion-4.webp?v=fc5c4e02b2d5"},{x:2203,y:1141,w:65,h:39,src:"palette-assets/11/motion-5.webp?v=8c024423101f"},{x:1626,y:1032,w:68,h:23,src:"palette-assets/11/motion-6.webp?v=f5911bbf1760"},{x:1116,y:159,w:146,h:215,src:"palette-assets/11/motion-7.webp?v=810d20649554"},{x:1606,y:379,w:31,h:42,src:"palette-assets/11/motion-8.webp?v=6f6d080752d3"},{x:488,y:1005,w:266,h:193,src:"palette-assets/11/motion-9.webp?v=744a8e12fe48"},{x:1759,y:761,w:500,h:146,src:"palette-assets/11/motion-10.webp?v=9f4798cb525d"}]},"12":{plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/12/hk.webp?v=d1b01dab04b5"},pit:{x:741,y:501,w:1086,h:726,src:"palette-assets/12/pit.webp?v=0efcd4574a92"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/12/to.webp?v=ff24f9302a99"},route:{x:465,y:789,w:1854,h:450,src:"palette-assets/12/route.webp?v=db3abcae6137"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/12/jewelry.webp?v=d649ce06b604"},reading:{x:681,y:465,w:630,h:402,src:"palette-assets/12/reading.webp?v=e572d5127c79"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/12/photography.webp?v=d8c22f2c1321"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/12/podcast.webp?v=1959f4d9a099"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/12/all.webp?v=f8468f98854f"}},detail:{portrait:"palette-assets/12/detail-portrait.webp?v=c49655f85aa3",hk:"palette-assets/12/detail-hk.webp?v=43a4ad01cfb0",pit:"palette-assets/12/detail-pit.webp?v=73399927f6c9",to:"palette-assets/12/detail-to.webp?v=09fd89675892",ferry:"palette-assets/12/detail-ferry.webp?v=710ef9352428",fence:"palette-assets/12/detail-fence.webp?v=0e775c12195b",skywalk:"palette-assets/12/detail-skywalk.webp?v=99fc645712a9",reading:"palette-assets/12/detail-reading.webp?v=e46823a4ab6f",podcast:"palette-assets/12/detail-podcast.webp?v=69e11cc23889",jewelry:"palette-assets/12/detail-jewelry.webp?v=7b8ca71d972a",photography:"palette-assets/12/detail-photography.webp?v=23ca8e63b20b",paris:"palette-assets/12/detail-paris.webp?v=939b47749fcd",nyc:"palette-assets/12/detail-nyc.webp?v=258eaa207ca4",rome:"palette-assets/12/detail-rome.webp?v=7c62b99d76d4",tokyo:"palette-assets/12/detail-tokyo.webp?v=b99e0bb4656b",beijing:"palette-assets/12/detail-beijing.webp?v=8bd1b9417930",balloon:"palette-assets/12/detail-balloon.webp?v=6e5a7d2a25f8"},sprites:[{x:1058,y:500,w:68,h:35,src:"palette-assets/12/trip-0.webp?v=cac3b2476efe"},{x:1701,y:601,w:13,h:13,src:"palette-assets/12/trip-1.webp?v=ddae26a1fb31"},{x:1903,y:1022,w:104,h:88,src:"palette-assets/12/trip-2.webp?v=3d1b64111d81"},{x:731,y:803,w:78,h:50,src:"palette-assets/12/trip-3.webp?v=5bbeb2c36624"}],sheets:[{x:263,y:1038,w:246,h:149,src:"palette-assets/12/motion-0.webp?v=0482ecdf4078"},{x:1313,y:554,w:257,h:69,src:"palette-assets/12/motion-1.webp?v=af9d77e1f2e6"},{x:1219,y:853,w:70,h:111,src:"palette-assets/12/motion-2.webp?v=6ce78c507079"},{x:2126,y:641,w:189,h:158,src:"palette-assets/12/motion-3.webp?v=28f6542aa6a5"},{x:859,y:544,w:41,h:71,src:"palette-assets/12/motion-4.webp?v=0342e85423cc"},{x:2203,y:1141,w:65,h:39,src:"palette-assets/12/motion-5.webp?v=e840cfa70129"},{x:1626,y:1033,w:71,h:22,src:"palette-assets/12/motion-6.webp?v=e78a49f1510d"},{x:1116,y:159,w:146,h:215,src:"palette-assets/12/motion-7.webp?v=9b7fda6a83b2"},{x:1605,y:379,w:32,h:42,src:"palette-assets/12/motion-8.webp?v=263efc099ef0"},{x:488,y:1007,w:289,h:191,src:"palette-assets/12/motion-9.webp?v=e85ebba111cc"},{x:1759,y:761,w:500,h:146,src:"palette-assets/12/motion-10.webp?v=d0fea605dd09"}]},"13":{plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/13/hk.webp?v=95daf215de3c"},pit:{x:741,y:501,w:1086,h:726,src:"palette-assets/13/pit.webp?v=cc0981c703fa"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/13/to.webp?v=c6e20156e61a"},route:{x:465,y:789,w:1854,h:450,src:"palette-assets/13/route.webp?v=e77f0cba4937"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/13/jewelry.webp?v=89629c160eb3"},reading:{x:681,y:465,w:630,h:402,src:"palette-assets/13/reading.webp?v=5703fd127dfa"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/13/photography.webp?v=3e7905d5d264"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/13/podcast.webp?v=20cdd29fd8e8"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/13/all.webp?v=a6159535e82d"}},detail:{portrait:"palette-assets/13/detail-portrait.webp?v=732d982b3e33",hk:"palette-assets/13/detail-hk.webp?v=025680866314",pit:"palette-assets/13/detail-pit.webp?v=6d9446a45923",to:"palette-assets/13/detail-to.webp?v=3e1e13dbd0d3",ferry:"palette-assets/13/detail-ferry.webp?v=4a6d5b8ec94e",fence:"palette-assets/13/detail-fence.webp?v=a76268b3fd15",skywalk:"palette-assets/13/detail-skywalk.webp?v=1e7753d8de03",reading:"palette-assets/13/detail-reading.webp?v=a8eab3810946",podcast:"palette-assets/13/detail-podcast.webp?v=cc49fd41bf88",jewelry:"palette-assets/13/detail-jewelry.webp?v=2733cfcf5a24",photography:"palette-assets/13/detail-photography.webp?v=27a967c1f40d",paris:"palette-assets/13/detail-paris.webp?v=3d8db72d484a",nyc:"palette-assets/13/detail-nyc.webp?v=d4bc749baca0",rome:"palette-assets/13/detail-rome.webp?v=e190ebfb1caa",tokyo:"palette-assets/13/detail-tokyo.webp?v=73d511b861b3",beijing:"palette-assets/13/detail-beijing.webp?v=0850013514c7",balloon:"palette-assets/13/detail-balloon.webp?v=361d8c582afb"},sprites:[{x:1058,y:500,w:68,h:35,src:"palette-assets/13/trip-0.webp?v=714d719d5ac3"},{x:1701,y:601,w:13,h:13,src:"palette-assets/13/trip-1.webp?v=ad9ea16c28eb"},{x:1903,y:1022,w:104,h:88,src:"palette-assets/13/trip-2.webp?v=4c343d62752a"},{x:731,y:803,w:78,h:50,src:"palette-assets/13/trip-3.webp?v=d956e753b111"}],sheets:[{x:265,y:1038,w:244,h:149,src:"palette-assets/13/motion-0.webp?v=13e024eb29d4"},{x:1314,y:554,w:256,h:69,src:"palette-assets/13/motion-1.webp?v=be468c4d9cda"},{x:1219,y:853,w:70,h:111,src:"palette-assets/13/motion-2.webp?v=ee3e25acb6f6"},{x:2126,y:641,w:189,h:160,src:"palette-assets/13/motion-3.webp?v=4183395143e1"},{x:859,y:542,w:41,h:73,src:"palette-assets/13/motion-4.webp?v=c01526e8b73c"},{x:2203,y:1141,w:65,h:39,src:"palette-assets/13/motion-5.webp?v=a541a3af7b81"},{x:1626,y:1033,w:68,h:22,src:"palette-assets/13/motion-6.webp?v=2b18a388e53b"},{x:1116,y:159,w:146,h:215,src:"palette-assets/13/motion-7.webp?v=7c0caa066683"},{x:1605,y:379,w:32,h:42,src:"palette-assets/13/motion-8.webp?v=94f3f3da9dd1"},{x:488,y:1011,w:289,h:187,src:"palette-assets/13/motion-9.webp?v=26f6387ce55c"},{x:1759,y:761,w:499,h:146,src:"palette-assets/13/motion-10.webp?v=f7a8e1af147c"}]},"14":{plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/14/hk.webp?v=1c8ff2b823e2"},pit:{x:741,y:501,w:1086,h:726,src:"palette-assets/14/pit.webp?v=5d9270969c2a"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/14/to.webp?v=c89c552b5cdd"},route:{x:465,y:789,w:1854,h:450,src:"palette-assets/14/route.webp?v=a4e72dd137b3"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/14/jewelry.webp?v=33c585cc2642"},reading:{x:681,y:465,w:630,h:402,src:"palette-assets/14/reading.webp?v=08f20151c2c0"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/14/photography.webp?v=c66c76df1d24"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/14/podcast.webp?v=f2bafec10d3d"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/14/all.webp?v=d705b6bcdae6"}},detail:{portrait:"palette-assets/14/detail-portrait.webp?v=be92637029de",hk:"palette-assets/14/detail-hk.webp?v=ff2916d22002",pit:"palette-assets/14/detail-pit.webp?v=263d3dcca4ab",to:"palette-assets/14/detail-to.webp?v=1199695f9af8",ferry:"palette-assets/14/detail-ferry.webp?v=0b2b6985dc8c",fence:"palette-assets/14/detail-fence.webp?v=d252d90f222f",skywalk:"palette-assets/14/detail-skywalk.webp?v=77c0b52dd730",reading:"palette-assets/14/detail-reading.webp?v=5e83551df226",podcast:"palette-assets/14/detail-podcast.webp?v=10dfd7c4abd3",jewelry:"palette-assets/14/detail-jewelry.webp?v=e13cab21532c",photography:"palette-assets/14/detail-photography.webp?v=7fcdc32aa82e",paris:"palette-assets/14/detail-paris.webp?v=e73806f06c05",nyc:"palette-assets/14/detail-nyc.webp?v=3769b2c48c29",rome:"palette-assets/14/detail-rome.webp?v=bd51b366004f",tokyo:"palette-assets/14/detail-tokyo.webp?v=2fed2a52fa88",beijing:"palette-assets/14/detail-beijing.webp?v=234d2cf85296",balloon:"palette-assets/14/detail-balloon.webp?v=3f9229eb1045"},sprites:[{x:1058,y:500,w:68,h:35,src:"palette-assets/14/trip-0.webp?v=e0b70ab75cbd"},{x:1701,y:601,w:13,h:13,src:"palette-assets/14/trip-1.webp?v=0614536335bc"},{x:1903,y:1022,w:104,h:88,src:"palette-assets/14/trip-2.webp?v=9d9f6285449b"},{x:731,y:803,w:78,h:50,src:"palette-assets/14/trip-3.webp?v=f0fffd969010"}],sheets:[{x:266,y:1041,w:243,h:143,src:"palette-assets/14/motion-0.webp?v=2c5810ae8353"},{x:1330,y:554,w:240,h:69,src:"palette-assets/14/motion-1.webp?v=7288fb765512"},{x:1219,y:853,w:70,h:110,src:"palette-assets/14/motion-2.webp?v=38b24ad33531"},{x:2134,y:650,w:170,h:145,src:"palette-assets/14/motion-3.webp?v=c97554f1fbe9"},{x:861,y:550,w:37,h:52,src:"palette-assets/14/motion-4.webp?v=14dd023258b9"},{x:2203,y:1141,w:65,h:39,src:"palette-assets/14/motion-5.webp?v=67614a61487f"},{x:1626,y:1032,w:68,h:23,src:"palette-assets/14/motion-6.webp?v=455850288caa"},{x:1116,y:159,w:146,h:215,src:"palette-assets/14/motion-7.webp?v=93b1dfcf0995"},{x:1606,y:385,w:21,h:34,src:"palette-assets/14/motion-8.webp?v=89cd4347b64b"},{x:502,y:1018,w:252,h:180,src:"palette-assets/14/motion-9.webp?v=35ca57364be2"},{x:1768,y:777,w:490,h:130,src:"palette-assets/14/motion-10.webp?v=7965f581966e"}]},"15":{plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/15/hk.webp?v=84bc425d58e2"},pit:{x:741,y:501,w:1086,h:726,src:"palette-assets/15/pit.webp?v=29c6bdad092c"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/15/to.webp?v=2d393a7dfe88"},route:{x:465,y:789,w:1854,h:450,src:"palette-assets/15/route.webp?v=e62ecb6a8f44"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/15/jewelry.webp?v=f3914a17e62f"},reading:{x:681,y:465,w:630,h:402,src:"palette-assets/15/reading.webp?v=83ddf9587359"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/15/photography.webp?v=4d591e04a966"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/15/podcast.webp?v=e865dd6ec0b9"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/15/all.webp?v=2269f16f4b8e"}},detail:{portrait:"palette-assets/15/detail-portrait.webp?v=a2ac08af601f",hk:"palette-assets/15/detail-hk.webp?v=671edbc0fc7b",pit:"palette-assets/15/detail-pit.webp?v=fbb689691fef",to:"palette-assets/15/detail-to.webp?v=526410a185b7",ferry:"palette-assets/15/detail-ferry.webp?v=666f2052e75b",fence:"palette-assets/15/detail-fence.webp?v=2f173254391a",skywalk:"palette-assets/15/detail-skywalk.webp?v=d4f0f9376215",reading:"palette-assets/15/detail-reading.webp?v=4c1bb2521762",podcast:"palette-assets/15/detail-podcast.webp?v=cc6438273a3d",jewelry:"palette-assets/15/detail-jewelry.webp?v=e307d7ac1ddb",photography:"palette-assets/15/detail-photography.webp?v=b9e6ba26bae6",paris:"palette-assets/15/detail-paris.webp?v=fded84b8189a",nyc:"palette-assets/15/detail-nyc.webp?v=835406b97142",rome:"palette-assets/15/detail-rome.webp?v=360e76de96e6",tokyo:"palette-assets/15/detail-tokyo.webp?v=72f5f4a16155",beijing:"palette-assets/15/detail-beijing.webp?v=2cc8c6ade494",balloon:"palette-assets/15/detail-balloon.webp?v=93614c48b835"},sprites:[{x:1058,y:500,w:68,h:35,src:"palette-assets/15/trip-0.webp?v=721cce99ecc5"},{x:1701,y:601,w:13,h:13,src:"palette-assets/15/trip-1.webp?v=f47a7058d69a"},{x:1903,y:1022,w:104,h:88,src:"palette-assets/15/trip-2.webp?v=4886ea8391df"},{x:731,y:803,w:78,h:50,src:"palette-assets/15/trip-3.webp?v=c8428dae201e"}],sheets:[{x:266,y:1041,w:243,h:143,src:"palette-assets/15/motion-0.webp?v=e360368a75b0"},{x:1330,y:554,w:240,h:69,src:"palette-assets/15/motion-1.webp?v=efb8b9a44d6c"},{x:1220,y:853,w:67,h:110,src:"palette-assets/15/motion-2.webp?v=66dc640e1f50"},{x:2134,y:650,w:170,h:145,src:"palette-assets/15/motion-3.webp?v=4db9dc065b0b"},{x:862,y:551,w:36,h:51,src:"palette-assets/15/motion-4.webp?v=bd720c7abced"},{x:2203,y:1141,w:65,h:39,src:"palette-assets/15/motion-5.webp?v=ad7ea41b5dd5"},{x:1626,y:1032,w:68,h:23,src:"palette-assets/15/motion-6.webp?v=934f4687293e"},{x:1116,y:159,w:146,h:215,src:"palette-assets/15/motion-7.webp?v=cd6c2a66250f"},{x:1606,y:385,w:21,h:34,src:"palette-assets/15/motion-8.webp?v=a5c111833889"},{x:502,y:1018,w:252,h:180,src:"palette-assets/15/motion-9.webp?v=93767c4b326e"},{x:1768,y:777,w:490,h:130,src:"palette-assets/15/motion-10.webp?v=2d9fdab400fc"}]},"16":{plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/16/hk.webp?v=561cdb2fd21c"},pit:{x:741,y:501,w:1086,h:726,src:"palette-assets/16/pit.webp?v=79da3ada09b7"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/16/to.webp?v=814a5cd57aa9"},route:{x:465,y:789,w:1854,h:450,src:"palette-assets/16/route.webp?v=db56a13757ec"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/16/jewelry.webp?v=a8d8b48cc8e0"},reading:{x:681,y:465,w:630,h:402,src:"palette-assets/16/reading.webp?v=cb5336ffb810"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/16/photography.webp?v=7d771f850dbf"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/16/podcast.webp?v=e97522d1b319"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/16/all.webp?v=3c11431f5252"}},detail:{portrait:"palette-assets/16/detail-portrait.webp?v=91ebe5cb0fa6",hk:"palette-assets/16/detail-hk.webp?v=5a24a07931ac",pit:"palette-assets/16/detail-pit.webp?v=096316605795",to:"palette-assets/16/detail-to.webp?v=64c29f13c916",ferry:"palette-assets/16/detail-ferry.webp?v=07504868791b",fence:"palette-assets/16/detail-fence.webp?v=85161e4b4372",skywalk:"palette-assets/16/detail-skywalk.webp?v=9b82c60adebb",reading:"palette-assets/16/detail-reading.webp?v=054a03d4d7e7",podcast:"palette-assets/16/detail-podcast.webp?v=39b587683993",jewelry:"palette-assets/16/detail-jewelry.webp?v=902fbc243a97",photography:"palette-assets/16/detail-photography.webp?v=e4a3622b0b75",paris:"palette-assets/16/detail-paris.webp?v=aae8cb898904",nyc:"palette-assets/16/detail-nyc.webp?v=ae2ba76220d0",rome:"palette-assets/16/detail-rome.webp?v=c6a931b05d50",tokyo:"palette-assets/16/detail-tokyo.webp?v=abe154fb9908",beijing:"palette-assets/16/detail-beijing.webp?v=58a830848f01",balloon:"palette-assets/16/detail-balloon.webp?v=78563bd7e4f6"},sprites:[{x:1058,y:500,w:68,h:35,src:"palette-assets/16/trip-0.webp?v=efebbcd16277"},{x:1701,y:601,w:13,h:13,src:"palette-assets/16/trip-1.webp?v=3d8e5d1fad4f"},{x:1903,y:1022,w:104,h:88,src:"palette-assets/16/trip-2.webp?v=f047492f2f0d"},{x:731,y:803,w:78,h:50,src:"palette-assets/16/trip-3.webp?v=d3b048aa528f"}],sheets:[{x:266,y:1041,w:242,h:143,src:"palette-assets/16/motion-0.webp?v=58d49b259675"},{x:1330,y:554,w:240,h:69,src:"palette-assets/16/motion-1.webp?v=6b2ca08f54df"},{x:1223,y:853,w:64,h:108,src:"palette-assets/16/motion-2.webp?v=b1598a09fa2a"},{x:2134,y:650,w:169,h:145,src:"palette-assets/16/motion-3.webp?v=723eddf18edf"},{x:862,y:551,w:36,h:51,src:"palette-assets/16/motion-4.webp?v=d819267d782d"},{x:2203,y:1141,w:65,h:39,src:"palette-assets/16/motion-5.webp?v=5fd7cfeb285b"},{x:1626,y:1032,w:67,h:23,src:"palette-assets/16/motion-6.webp?v=0787ac40b93a"},{x:1116,y:159,w:146,h:215,src:"palette-assets/16/motion-7.webp?v=054c3b883b95"},{x:1605,y:385,w:22,h:34,src:"palette-assets/16/motion-8.webp?v=e9662cdd84b6"},{x:503,y:1018,w:251,h:179,src:"palette-assets/16/motion-9.webp?v=bb25296abf26"},{x:1770,y:776,w:488,h:130,src:"palette-assets/16/motion-10.webp?v=50217bbee0f8"}]}};var Ic={masks:{hk:"UklGRpQDAABXRUJQVlA4TIgDAAAvpULEEA8QEfMfgnK2/20c58eHB9wWDazNOhzRknO2gXEsw21ki863rSChgjX8KEGPqPkdBuSMxN+SkqgQ0f8JwI4zPQQvU0hz77/b8AI379iXWfY3BQQW/fIuc7BZ1GVu7Zdy5Hfc4T30AofejmKQhxmM99pGvORDuEDpEiNzPG9p6j5U9FbnJ1PmzAsXCsgXJWpKEyqfQ+CWFyqTn2rycy7wek3mHEK+Mgm85PuONBck84rv+wn1jDTQw3my6S9AZvG6lMfu508cWa8fEprcZM47lrWwf0KZjyTZuWcmwS4HZA7MXlFzJbfWxKEGMsJc2+2V3Z6mXkke5zp7TjXx3n+36pHmVrfAMS++MsddaXpF0xuaPtfkJ5TT1FxK2QlViUoTaq3pC0nwE8op8vCKXDudmizJdtPJPNX0TFL9jIpWE6qV5ON0com7CRx3k0mEdzV5NVaTEdVJqteSKk0rSmpPSUQ1vqWkWHBiXNpo/VaZE6TJBYqx3XQya0m1KEpa8XTDh1pKKLlgJo/vabS4vjgscOR9VkvzQyGY54pa80iK/aVUP2qUmFKsxPzW00qp90rt71bJqoR2JSlqaVlKQYkXFXtyOyBw9C71dFKaCWV1cSNLMT2BUurke8LkWe17npGInZSwT57oaU/7WiE+bjwjIMXF0z1FaV9Rk/uyEjugk9INiyrMen+P/8upB2Qp7OswcHxVqUF7JudEDgZ8jgcy/JA3WtuTqSO+9FiHe6tkEVfPKhlNj0HsGuj4aIjVYT8r1UBX6TA9FfAQQr4YMHR8tSs00FJ5SSvPfccTG7W0pUpSBS0+lh5Aiiv4YMUkx32HJKZJbr3fIBk53LfxLWixyXO/6iDGJM86UE298UOjCHu1mtWxfzk5qPnq2CMbOf8eN+1JvRVH/99xlV+BHBqwEmTfclD0hVX03ENRcoo+TZUi/xYkQZIFEGtJnZFTAy0ldZooKWmipKipk/QnSTo5xSnVaDKa7Nwzc6/eIjgR1RadpEAVGJ40rWVUmuoXQCfDvADytKk0QVOlyU4ws7GWUZViA6Clms4B6NQEekWJrJGohqRBVhNJ2pZqMknXqQkcqKIGkCUF6jFA0rSWFCmpkxQoKWuipGNNW9/dA3nWnWni3DvTxLumIOgxWFABedEHIAvxGLiYApAleGy9mNoM4/LY9WIKQBiFx7kvpop5dwZjXnYA",pit:"UklGRqgEAABXRUJQVlA4TJwEAAAvPUS1EA8QEfMfgpK2/3Hb5s+HC+zCC7jFNTrjWp2BzsseIdfILkzHZY9g5gSlOxl+TPG3EEmRIP4/k3JUR/R/AmT9ATBC4RumAkbNRYqAE82T/55640XxnQQwT/477wuAWVUAzJsIROIUL4ueMwRMNRcO4NOLOPXyQQRgJgVMPiVgXn/hYHBSxCr9Yz2ReBHDyPRzhCz+jyUJT/77/y8i8SwGME92CMimv1AQcdkiIKcXCSIuWwRk9vJARH7NSbcVC9gcehoiDS0L4W8afq+eseAqDuQ5WPioNyT0SQTkeFoAgLuSBRQseGGhoqHcHMzZQ0FURN4Chn8uWPidAxcBDmyEk63BcAA89LxMHCtpMPsAYAYCJm4P5dlURcMf5dYAGpwsHZBpIxIwnQdLg9ktysdSM55PmUcYH0yJAIxeH7HQOBJKHjoWDFj4nQbwcKDBvrM5CAt+QsCxXjA0OBZ+pKGk4fl+YTnwMnXvgN8FKnl08fHW4GjALAD8SICenpJ6twh7RXOrlI+8gIZrQgB4CVByBsHm0G0ODQ01DQ0NrUZeRIiJNHScaDlTT0QkAap9MiUAjWKekRr3JDS4r1m4U+r0loaIyIJnofPxZw56R4NlATbWFAS4dluohw76NbBH2jLg42zt5hBp6DwNbuC1fr17mwTYgVcEVCQEVPbotXo1zMDNZtCgHLjTwshsLQoyDurFETUJ6mjoNwewEDaHGrckNPhbnbkb3JDQ4qbUxHbzRbSqXGOJhoTOj1zr8GoJp8zdfL0yhcwHTV4CsqAyZoEA13yjRiVL1keuffWQsl8+W6QZiCqUskwL137jYq3DsjxEPZws3Hk1LEu9U6NaCtZFHbwkEvNXLhVQaSHLGRLqKblfrFHD0VAt1o506sWRfjPoRpB9s1ivhrBgl4MWsnjQwqcD9WrcHiH/KfxNQjPwMwEtboyL9/nzKbTGRRAQtXAJ+Na4XoFquc63Bhom0GthloNvf1BBkrjVwC0X4FtoaJerk/MS1mGSiCoUKaSer0CD8NDT0NGAB5bQUGxPRiScIiKBNy8suFQ8DVWfEGByJvmziVQKFImULDgRcFAq4CUNUcClYUVC9mwaItLM5GU8njQYU3JJXIlIR8Fx17NwRYOQ8M4WAQ5EwoPJJlPTclCrOaXqYOTEMMtxSMNLuicVLDjRqz6hosHuGM3m0O0G4aRZ44iXOcMiXpLeP3w8MnkBzBqqFoATAooGQEWAkwCgIKAUAazo50WkR0mAFZHOCwGFiLSVbnJkJa9xRQUFPeCEBcOCl3zBplXlzKdV5Mt3aVnJF+7SKnN2SOojYSHHk5xyfgzKSZjgzx4AcxZ1UE/iEGAjC7hTTuIY9oYXGbCZaCa4naHOwNXWYCWTgQaJY3YlIR+Bj2otKM5uHH2SjeuVCYpsYGUBb9HwBQv32RCJa/MkSOdIaA4+Hy+G/EpiTuIQChrKlfT5+dOupcrO72uByU65EsmQkbUULFxJRl4OVGvJahiwNDgawENBQ3k2VWwKEYAwGBvAU/BODTgKJDBhORAeOiIqEiINDRGGhBolCdILi+/Q8GZd",to:"UklGRjYDAABXRUJQVlA4TCkDAAAvyUL0EA8QEfMfgo62TY4bp/qhqZAXWHOOjXglZauseuQQ6gQSDiIHRDoGwGhDb2po5g/gGoOfxcYADxjR/wmQPjtMWD/77+QJQI8wZCyecibizwtyLLejDYCeeGbC99BN8hKVU3EcAKycw44RZKyrmzlW63ED2BZgx66UV2Z2xWteGTooLVQGv5aAAVrJPGQI2fe+wRwbl8OhnqPQNnUvdUZMA9YR85ChhKNkL2DDtzNiGjJYPxyDk2tidtDWEkPEMrEJN0DXyijbD0BrBqI2JgZW4nUuY/d1zzQNGYLWEHsgBthgIXnARGI2IZZ5ZazhYGj7piZkiNnDNS8YMSCJZLDUuqEVTMRjNg0ZgJE5mOoj0VSyG2INWlKSEbN2TGzGCyAD2yPJJGS5lmXw3Te1vF47qcXa0BED3bNV+dl/z/479cJkzVMFRJyKyiGdZB4mG++DRDxgedbyAlpizuv1B2LOQaUglFZG4mXCCylmH4g5sY4YeN0Q+0hLxO8JqBT+0Yl94CWHFL5zJuVrwwdi3yP2A7MPvN4SU15zZrJjJltkJoMdrwwfVo12QaXK7OQTpSO2w3XlHhgtM8k9M9k2s47XHLzuQ9bhY8CAlpj/R2zM6t2bTGsxr1qe+2HSzyIdsR4+ag4dMNzHbeMFk7wlle07sQlSoTNeKryMwkMhMJC5PB2UQypzxkHLJGJnxGCyPJcw6WvMJjE7qwtzYk6sKyEenTlSgQyoEHzX8gKvDCeGAo4n3LguyAspGKCiB0MNsffEMGxIIdO6MEu0TFjXhYxFPbkBdnTBsVqPKmSsbYOGNGgAdPgl4scgTMiu+EhscXDWBGoxL0lSF3R4M4uYiHP7SGxK6z3axApoYQFriI2IIWjX0ZIMwKoZoJUhEdN4tX8Q+4uUiAMVDTZYaIhNiSFqY2L/EQOgA4YZMXASEQ/ZhJh85+VYqsMxycw+E/sONMR+Z/U/8B4wRjLBIqccsYxaJuKVLeOM1p+8rv7l9ZoYmP1HrIHQukEiJCK+cBawdM/rDkILSMTOWI2I/UzsAUjhmj0AymoKXHGSjJilTgMGxOxtZdDHDwA=",jewelry:"UklGRlIDAABXRUJQVlA4TEYDAAAvzUFYEA8QEfMfgo62f27c5j8Pium8F7CFazjjSnSnbv5wYqkj8BrOHudSN7BAx3JBJw4fQvgKQNZyfsQqFhH9nwA7zl8XKkHoLSGiUCfziVCWamWGjWpUHMIxZUJZK22Pb9NeCB17YvIjKyslk80EGX9ScrYpmU4nxAaZVLdJrYw/MWWaLUqmQ5BxIdM58S0ae0y1nAtdQ1DhyJq3yJRGHb+EqMLTjyyVlEzVaYXSBhk0h3NW06GyViv0morDOyoDvKEy0r2uk0xkUBp0xqxzUoSo4dHxMUzpTMeFzpTu6bRZ51WhNkOj4hA1PDrsVLJOM0B7sMJh45rZAJ1IvoCkcqWFiE1AEJlnaCS8Ba6F/o4aZ1/DrzsJy2fwa6sxtBPfqdyHD7rDOAdPa+NP0CSN8h00aEyLWWMO0ExBo4emNBKsRAVPDs24k2AxSOSV3MrE3CkM3cKTBGEmGoco3NRIu5gVCkC0KQjMj2gEuFgp9Kk2x1ZGgZysLAaBsTNXmXeWYWe5Pqd9PQPmClx/A7Qa9AB9fcOjOo1TuAJ+ra1wnzTSL6y6HUAY4c/aJtLlwmBX20yyeTGSzGJVdwphXDjEUtcrhWALK3SVWeEyjOzMZqCyuzPBSeY8rM4mgs1E51wlOT00lRUehBk+4Bt2Vh098DXn9Q1rcFFfXrmAh/X5ymqozWZgzxVwXpsDF3t6CIPC1Z4wibBmtZlNcElPZwIZoGenYDNwTpQYgSviiYKz1LAJSKZRgM4ev557BAkHToU+EOqVoj0hfS2zJ5kKsDWO0gxEkZ9lrLiOLRqhuDlZ7c7mXJ/RvCty9YDmbaG7GmYDQSfZiUwnRNgmU8lCzs68EYrbs/+zl4EPNqmxrbFPIKi4UH4oBM1t4dzk7WEzQcXhPaELITapFYKwNeZnOnYq5P+vcMPxOLgrBOFJyIpUmnRoTacTollxbr67NWwUykIFTGWCoPKF2B0RBwjb8/Umna4UFHr4VYhNaoWihplDJ5RkriGK2CfQqvhWpQmZSg9hdgr0IlHoFPhGxDfJZq0aD+McVzbP7FUK/KTiVHnrlCcm3yTLR9dPMv5nnFXMtsmRKbxIYf7SrdVyI9GeZ1r6IZJV+nwE",reading:"UklGRn4CAABXRUJQVlA4THECAAAvdUJkEA8QEfMfQo62/22k/PVscLdzgd3lGlDtlcgZJBE7OMJcg26GipIjxJ71EuUN/gpr8g+NyRH9nwBb8UCkG4HBrq3+dEPEgFOQP8tQaRgxeaDBhUlew6VnYqaVg5ZTNWmlAt04XaPmSMAFm/QSPgiY9iUc4oVEGIKG0YSDVoQLYsxSrr4iwZtESW/U5BeUyPuFJKaX8lrMRnioxanxiEHJMBN15LV4W8IfmPv4Y0nMWs0lMf3Pqlg4zha+bFW5Jebsf2cKLLD6DSzRHamZ+NMgAk7GZy2VLb4/wE9Fd20Kv05YCzxUE3Ukuv0OPU5lS9lDBJrCuaTms5pun+NtSXsHsjpCJqp52OvEwnHW51Rr1Zka+hxvy9sjwFOyRTMIYpwaKJkXarJavC11r9D9dSKqqay/SPyq5G3J1ysW/99//x5hFhZU2e9J2TSnylb2N5lumMnbiv/6c6jmuZqRinyAypSuVymWjysZx0nJmLFhUgOuaMZ6mg01lZJ0VDzOpLxT0/Q6eJP6lntaAq5oRmoQE8pnQ82hE0Ph3DMxvmDCQzUf1ACVkvPgrGBeqKnVJNiQ0mppI1IC7+C1U9LAKymAM42BSFy3hlre0XUqnE9Kuq2YwHMtNSdaTn3SwjktY6pTFcmZtQ0RIQEIamLHmZShlHdahjSAjDFPzyX4LKMmdo5kQHwDRG8Kb9oYHDqS1WxYDZjGeiNhb0/hQMWA/DkVTByISJOqQjmbsCGi5oOFjhMROFSDy5jKQGWA39FBkGJtbl9I92BXRSB7TscoZzLIDmRYC03DjpQT8Dqs7SBkrMbMuFJrSVcuajGT80s3AA==",photography:"UklGRjgEAABXRUJQVlA4TCwEAAAvrUOXEA8QEfMfgpK2f27b5j8PFrPUBeyH10jHlaxVeubvqp19ASe8RnqoNC59g5BO41J0GseN3wKkBEjzE8gITxLR/wmwEmaStZ5JVuyhE4gDYE5zAA3iAJjTvHJklvcvme2xC6e5ySEOT2XOGs9DBkiDYUAaknJaTOcI4hUp8/0aafArsz0OYWU2p6tZZnnQLNn5HSIyy2eKtldzThvNnK1ngDh4lTl9uuJjfrpk7e6rnHOcrsSY5S3JWt5HORczXn0x3685FzlejYn2LwjSgFRmGA5IV1na3Vc5BRyCckoZh54y5az/999/UzsimJkTepZLcYItQ8PWYhyOWYQZighIMTNR0eGmoIXDERyL8ZXDFL5T86fBDGZa5p42jXV8Wjk8p1o3itqJH1jmJsARUkanGjeeq1if4uM0hqxj0VjB6KOHJBHTFbNTmBMmGr5jdpPmn1tcgk1g0xMtC7Ye2mYZ601BC5v/VLPe9F1tUtgaXhEz3mJiHkhytu685t9ISuZq1o3azpoLEa39Cc13RR2qmSDJVxuSqUGZtdhPJvANUc+yEfSsYaaGzY/ETLZMo7WfL1iyVpdbvhOTt9wW82JLZWriUtPmXVgQk0XZhhxN0rJSM2/UxE62+oVI1nYWtW7AgRq0jfrSI1grGlO/kLMEqJeaqrmkZBM5DtTmRDFLIJkTzsPGfH6SddrADBOTN53jS93bAEkPKyAIOtL001TSfEbDCeZRCbpONL18XJuaG/ch2EXNW5Kd3iFY58sHmvIJmKJfFDlprolfSIrGv1ArmmkaTylS7MoeTqHS46OJJo5FNcOFadshdLZitdL0+ImmsFQ0xVzRgiCJ3c9JvLRYeR0uLaNeFRTNgySnkjThdqHq7pKVOI9FUXV1cKNEDrEz609eKOvsBIIgp1C+M/BRLJbNSB0kUZyUa9qRrUt1RN0F5XLqV1ozUsm+Th0Q1+Ni5Q6OOHjHJZ2849HKfG3dCcVyDm60F+GVcj06bO8IXi/X9N1Obt8uFq928vxBsdIrnTCyYtklw1cAoVR1BxRsAlUnT0U9weQYcGhldrpw+CVoqkxSMkUGQZHrqsr1sjWPZXvK49DOhKdFy1C1haqbi1Aqs3kXwQquyiC0473EW5uUr+p/Tm2aKkkTpqFwoS16lJdvEVrI3CZa4aguFaFoZt7STUzQl9iLULhMaOEh15eaRgKqFj5hNFG0pi6cQ1tW9rZeSAitjEQdFM4crrdSiQq9ZXRpWKtKVv526vJ5Ky8IPSpLCKpeOZtChw9FJUXmvWpO8iipFpV61AtVTzW9scQUv5I1fQpBke/GbhL6ks1FOd6rbu7A6FHme6sJVL3J6VfPCTuv4151U1jsSWaWVZmokUnuWQRJzipool/Z7qvuUyeabJE0TUWhqt5bRU33Rbmoa7b7OiM=",podcast:"UklGRtYCAABXRUJQVlA4TMkCAAAvtUFMEA8QEfMfgpK07XHc5mdpwE68gG1ewzOu5J29MuCxl76AK1cJVNpHF8iAzrgUnamRKgjf4idB4v9NZU4i+j8BJPBuLjCk8G5R8hDQcUvL5wcloYs6RjXY60h6vtmYaSfsiQ5vR6gIWjIqRXnoCFCS2txpkNs81vK8AdqU9byWtACAW2C09GuNaDF2VIa1cjO7VmlzRMWpMHSmIlk6K0freLRxdJbNOqERujupXye2OrLjoOInF+06qRVw7sQAZu4n4ALdGuG6EQCDozUS2vUwaxQBQ+l12DzocMnqwOiUvIASg26ZR6OR9TgSF9gAI84zi2FZaEXMwcor4G5ZFIJluVme6hahWZo6WuLbjczBLIntwkTql6R2fiIO4ogh2iVFQGHnTl5mF5CX2A6dELi5yHoc6RiyEReYzb04Yi4NdU8goQDA3laFD3IunLzEdqi7FjGyPndVEBHZoCAwm45q/IUIPzFW7b4RQcxFU+E/hYwCALGvsUVGZt8MVZAxsh9czSshkV3V0CgkMFybiizET/zWVxQhNLEfKr6UUiZsxSdSMnvlKt5LGZlBhRfVF2H+iCIbxD2lwOwzaQfyzIVOGIimjLwCAOe9vMxeOVk8MYMZDzGR9aWjZ8ICG/IRPddgkzxibjTyCgBEF5y0zM7x2eVBWGI/4fIDhI0M6CEtTu1hhYUpoBPmJzJwWxhNABikFS15ZnckDLMvNuKHmY6EJSXpWgs2Cp2sqIXea/E3LNLSawH8TskLUeS1UM0rUb5mp+SgBZtAaWN8xYubkVcyUBQVtKQ5YL8JOy0vlJDX5tRQ1AGrBfttuDrMvBB2CSVfacH8q425kkWUZpp+VMY/IqKWsDH+nRLyag5a8DsBgPt4kN+YeKUFNyJKGxO1+K+UJMi0Wxe0+I1J/0OFvAhD/4zkaNW/uBClNo7W/4sL90sMSf3LAQA=",route:"UklGRtwKAABXRUJQVlA4TM8KAAAvPUdwEA8QEfMfApO07XEjSfpoWGDnvIBn4hpeI6/ktZorgBpjV3mEuEaN7eh513GBtBZq3rXQo2AmOL4FQYCiyvB3jhbR/wnAl+zVYqIWk5mlRCMma5/wICJyKbOQSAkVMbE6iemspcRPnmbxODF5MaUNIx3H7fkTIi+m1DAJJzfgE6GihBSoi4wopUy+p4jYKSYrlkwpFboOSiWQP+qZRu3hAP/dowbtF/NtggnsH7SPeZtAMTzzNolc4g4Ycc8bZXJJfXbIym2+udrTjJjjTSLVTmrEeBtSlX0w4LFibqD3MSOWbhGtI99zVz1gjjdIXO1rMOCxtvQ9I5L0e6kB89wrsvL7nSwGPGzYraetebX3PGJ5g3YVUSwSaR05pxtMA+bY4kmiUG+YGywY8NjAOa7YsOT99IiVrqlGz1tajHWiAiK7fkTOmeTvb6KHSwOpySSS/0ouhTdeMFwzUJqWzINitCMNIu9xHq7ABekeLIY7cQm8Q6tHzN7FghFjvodpzO5xxohd72IaMt6jxpCd72DGeCeSp+O9YtCOf4GQzkpILxoysgZC+jqE9ENICUK6GiFdFWR0nSCj69cw7InHniCjrCEi+wZDf6BlgYzeGcjoPw1E5DhBNvMzHhFJSPAGH21JcbcXfqQgy/1+oiCjj4SRuLuCk5GBNPeDlJSUFkhJS8lCSrOYJiktkJIWE+SZuO8iJi2mSUxKTFpM5lNb+hOnSUxaFo43/JQTPnkqnzjlT5zSJ07x/wFoZRE+cfKf2kpiylLy3PWtRIKYipgopSimJCVHKXkxZTEVKQVKKYqJ+2rAScOJKYkpS8lTSkFMRUyUkhdTElORUqSU0k1E6SglL6Y4Zm/uwHHQnqRUvnK8OGj5eI6jNh3OiymOWlJHc5RSHLaoj5b2ejtAy9EoJT9uPFoatbck7eORPAfNs6oOlEYtHo+Dpre+c5gwZu4f5w3N+Shx0N6bUCOpD1JGbfENPIbnoJ2sazGH4LARLZwP4PbTgBuZcCJKC6fbxVHLJyIfynPg5tRkbpZHLfJEE5toblUGzZHkEto43SZw0PzK+g5zmzxq/85X8hUdnG7hOWjhRJJlKh36Bp6jlmoqd9gbhKE7scypg8t+HLV0reQ59lDt5K7DxuuJryeWOXSddyq83bDyyprv4rTLLykA12f2eObudqDOUx+/1vdc9tseGtb4kx0493ydBxyit3uYhyanOXBRgXxfO+9Ber01Z45cXp1qu09AUEDijV8Gx7GB592OPip5dT3xlcJx/BtyGpvQ8dc7ejdU5ezv6C014EYmbvHEMoc78iOkt36AeD/LWOGe9PD4y9+KaXTelIbX0wyEu1kwON62TYC/Gz060fJCqtqMe5oGx7FN39MChKHJtGSNfJ3uSY9OoS01kt/AHVkMTiy0bJjuyYxOaToR96SwOSiBq8uGqYQ7wQCxVvhOVdJ9mNE5bwH5OqPK+5wGJ5253tCVcB8W68BhKU3pimq+j4fBCVzZjanieZ8YnMIzS1e6j7/WnNVj4sm/klt1T5K2HE7Xnjku575EEsiHQz0Oijs1qZojCcAfTW/995jEXQI5A0A8mNrimOQTSZaOQqoVyqEM2sYzvLZNFc+tcKhpK41J3iWTP6khH2jG4LDNYu1Ii013INWQhyQ1LLxQVwI5byEdxmAz/YhDwsq5Zp1akVQN7jBTA4cktJAXE1eBXNDqD2IxOOnEVzZMl1UidRPyMXTby3j4K5s0vg0AJNEeD2ExOKnnUQMIpO3AIUybxXhyddqweASATM498QAGTQbj6TrmiiOpenC7M5oDBvTvOqBRs+iOt7J6dNzLihVyed4yfSg3WjA6sUO9qYBUO4TbnKeOAXX/3WZhUS3Enrnn2qYxuvFSea1pzDXOu6B0/HeLtRheXl7IreKU3lD7xI6ftHwdA8QG8sOoUE0zdi5tv2n4Icb3B7w2oWHZy7V9v2x9MD7Oti3hGQBmINm94JuurC7FYHxj5Vo76wwAYUaI3A2x6XX1r+YBA3yxJBtQ4YzgbwDP62ohryQ1NUbYd+inRwCel6fgLzcAEm3kknm9XKg0hjhfuEVyWgCg8L+/i9vX/vptjDJXLxtLWHnyP+0BgKfkJzyM0nMHggaQjxP+fsKHo/SGF7t1sv73ABwP88s//v2Ebw7Pg58ABMsLN3ia0wQgkPz9Qf5xAn4wPmn1H7Y0TZV8IAUgTaPzb5wAd65ca+b5CUDgSh0nqvEBkM+WtBuv6g0AZJIWx3wCgKBHxxsA5cyWH6JCkuYgVT8Pz9Q34QFAWKkjOTM61RaSTgFAIWlx6FGyDSauHEnOx/pwkNgwVfIKwvSqcrF5tYRnAJ4kjTSSRiF5WdL1hVedASCtlDTyhs1X8vuokKSBHMMqvrYpPAKIKy2ItCoVay82k5w0ACSSFsLwfNXg2S5xZZ5XgSRnSXyn70VV8mqSxLplyVz8twA4klwgmvnjCUBcKdm406qQtJCme78qlaSdARAokcfUpn6hAOQVheGY35Mb9ik8AACrkzReTy2oxJqSxUuH+yMAsK6l4BQA98JX1rjE+ZcKQJRGbHmtmDhVysYshcvKNy3AEwDPTSOEcAGA0EAueACAuLVIQQMw4YVs8DMAx20rBQVEE1/I0yqTcyU2UAjrtDWt4CcARSKOJlV+COSzwdpTIpFzIvmuph5WsWIhy0LdMmPlKJHAyuupoh9XQSSFVPllIzkDAEUigeSPuIWKp0RSy6sCnAKQJOJJ0teoEADAUyKx4d0qr4JISNKG1amhSCSslnitvCo8AvAUyFPpmLAuEilcm1T7AGtHucy5NlVyTUOUbLN+WlEioabL9YU8zR+vokQc64org0qRxVzxPc+PABxlsVTyxo94JameASBKJHDTrRZUskRix/QIAInCWHtuWke+0BmxhK1lNf9SLrnN4JdqBYFEbptEmvCEarEnaaQOFVDn4mkhScfGOfP7kEtuWQoV1n6Co/LvZFFaWIjqxxN+uUAWz4nt5nkVTvJ4es4d6juraIDfSuPC9iVUigbyLAx26vwEIFADVLJAjyMAkL9HkEbuWJwBEMg4lRmicOx5qwAkMqryIAvfQw3Ak4z6Q8iCu0SSv9eQpesDgCKR0rUACFxBlp7dBkAiaSHMsA9JzsJw3CWupidZ+H0ySYPvyIK7RJJUSKJw+xSSFohKEmWPxZHkDARRcE+bVgC8JPIuVQNhlv2UMBJ3txBm3u1FCSNydwNhJikF7j8JI+5nICUtpQVS0lKykNIsJQt5pp1mgeSdlJQMpKSkdIaUtJggpVlMk5QspKSkZCHU0veBVNgPobo+I5XQp6WSuhZIld2zlCykNEvpRUnJQJiP+ylpfHMjaNexQJhu2Siz79DSCLbmaDpOkzQSa5E2tM2QZuZUKWRqU+Ig9cqz10CajpxXqUuJI5Bmxd4Z4ozkAiB2aXkkkgBSz2mSRyY57TBDntznRcnDr3SfgVBmIHdogaSV6YNA84oLStuDXGyHhVwINhuRlNpP2iBRx/q/NlnRtE9SMpCSFhNk6ndQYoJQQ58W0ySV2DVDqrlrEgt7LaTqux6ktOATH9czyQVC05ASBOvajJiUlCyktIgGLS9KNqXBQLa5QQmHjZCSEROkmzaMeNzGLB6U2iSfXJkh31SBgN1qlhBIWkhJyaiQkHGmFlKaIeSIL7UNAA=="},trams:{ding:{x:717,y:1002,w:63,h:207,src:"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"},ttc:{x:1759,y:759,w:92,h:153,src:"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"}}};var{w:Va,h:Sc,points:Li,trips:sh,plates:Xa}=Is,Pc=Is.detail,bc=n=>n.startsWith("data:")?n:(document.body.dataset.paletteRoot||"")+n;function N1(){let n=Va/2,e=Sc/2,t=new Uint8Array(n*e),A=Li.find(o=>o.id==="balloon"),i=atob(Is.hits),s=-1;for(let o=0;o<i.length;o+=3){let a=i.charCodeAt(o)+256*i.charCodeAt(o+1);a||s++;let l=i.charCodeAt(o+3)+256*i.charCodeAt(o+4)||n;t.fill(i.charCodeAt(o+2),s*n+a,s*n+l)}function r(o,a){if(o>=0&&o<n&&a>=0&&a<e)return Li[t[a*n+o]-1]}return(o,a,l,c)=>{let f=Math.floor((o.clientX-l.left)*n/l.width),u=Math.floor((o.clientY-l.top)*e/l.height);for(let g of a){if(!g.on||!(g.index>0))continue;let{sheet:d,index:b}=g;if(d.boxes[b].some(([x,w,L,D])=>f*2>=x-2&&f*2<=L+2&&u*2>=w-2&&u*2<=D+2))return Li.find(x=>x.id===d.vehicle);if(r(f,u)?.id===d.vehicle)return Li.find(x=>x.id===d.zone)}let h=Is.motion.crossings?.[c];if(h){let[g,d,b,x]=h,w=b-g,L=x-d,D=Math.min(1,Math.max(0,((f*2-g)*w+(u*2-d)*L)/(w*w+L*L)));if(Math.hypot(f*2-g-D*w,u*2-d-D*L)<27)return Li.find(W=>W.id==="ferry")}let p=r(f,u);if(p)return p;if(A&&Math.abs(f*2-A.position[0])<78&&Math.abs(u*2-A.position[1])<140){for(let g=1;g<=11;g++)if(r(f,u+g)===A)return A}let m=Math.min(22,Math.ceil((o.pointerType==="touch"?6:2)*n/l.width));for(let g=1;g<=m;g++){let d=r(f-g,u)||r(f+g,u)||r(f,u-g)||r(f,u+g);if(d)return d}}}function rh({points:n,x:e,y:t,sprite:A,from:i,to:s,rest:r}){let o=Math.asin((2*r-i-s)/(s-i));return Array.from({length:97},(a,l)=>{let f=(i+(s-i)*(.5+.5*Math.sin(o+l*Math.PI/48)))*(n.length-1),u=Math.floor(f),[h,p]=n[u],[m,g]=n[u+1],d=(h+(m-h)*(f-u)-e)*100/A.w,b=(p+(g-p)*(f-u)-t)*100/A.h;return{transform:"translate("+d+"%,"+b+"%)"}})}function oh(n,e,t){let A=n.parentElement,i=A.closest(".stage"),s=A.querySelector(".tip"),r=i.querySelector("#color"),o=matchMedia("(prefers-reduced-motion: reduce)"),a=document.createElement("div");a.className="portable-map",a.tabIndex=0,a.setAttribute("role","group"),a.setAttribute("aria-label","Hover, tap or use arrow keys to light up seven islands. Press Enter to explore or Escape to start over."),n.before(a),a.append(A.querySelector(".poster")),i.classList.add("portable"),s.hidden=!0;let l=N1(),c=[...Li].sort((se,Me)=>se.position[0]-Me.position[0]),f=null,u=!1,h=2,p=se=>t.full||t.has(se);function m(se,{x:Me,y:Ue,w:it,h:U}){return se.classList.add("ink-layer"),Object.assign(se.style,{left:Me/Va*100+"%",top:Ue/Sc*100+"%",width:it/Va*100+"%",height:U/Sc*100+"%"}),se}function g(se,Me){return m(se,Me),a.append(se),se}function d(se,Me=!0){let Ue=new Image;return Ue.alt="",Ue.draggable=!1,Ue.src=bc(se.src),Me?g(Ue,se):m(Ue,se)}let b=d(Xa.all),x=se=>{let Me=new Image;return Me.src="data:image/webp;base64,"+se,Me},w=Object.entries(Ic.masks).map(([se,Me])=>{let Ue=Xa[se],it=g(document.createElement("canvas"),Ue);return it.width=Ue.w,it.height=Ue.h,it.setAttribute("aria-hidden","true"),{id:se,bounds:Ue,surface:it,mask:x(Me)}}),L=Promise.all(w.map(({mask:se})=>se.decode()));function D(se,Me){for(let{surface:Ue,mask:it,bounds:{x:U,y:xe}}of w){let ae=Ue.getContext("2d");ae.globalCompositeOperation="copy",ae.drawImage(it,0,0),ae.globalCompositeOperation="source-in",ae.drawImage(se,Me.x-U,Me.y-xe)}}Promise.all([b.decode(),L]).then(()=>{h===2&&D(b,Xa.all)}).catch(()=>{h===2&&console.warn("Map print unavailable")});let W=sh.map(se=>({trip:se,img:d(se.sprite),frames:rh(se)})),{cols:q,rows:S,sheets:I}=Is.motion,Y=I.map(se=>{let Me=g(document.createElement("canvas"),se);Me.width=se.w,Me.height=se.h,Me.setAttribute("aria-hidden","true"),Me.dataset.zone=se.zone;let Ue={sheet:se,surface:Me,context:Me.getContext("2d")};if(se.vehicle){Me.dataset.vehicle=se.vehicle;let it=Ic.trams[se.vehicle];it&&(Ue.fringe={...it,img:x(it.src)});let U=xe=>{let[ae,,ie]=xe[Math.floor(xe.length/2)];return(ae+ie)/2};Ue.start=U(se.boxes[0]),Ue.end=U(se.boxes.at(-1))}return Ue}),te=0,re=0,le=null,he=!0,ge=Y.filter(se=>se.sheet.vehicle),Fe=Y.find(se=>se.sheet.zone==="hk"&&!se.sheet.vehicle),fe=(se,Me=a.getBoundingClientRect())=>l(se,ge,Me,Fe.on?Fe.index:-1);function Je(se){let Me=Math.min(.1,Math.max(0,se-te)/1e3);te=se;for(let Ue of Y){let{sheet:it,context:U,source:xe}=Ue;if(!Ue.on||!xe?.naturalWidth)continue;let{w:ae,h:ie}=it,Qe=it.cols??q;if(it.vehicle){let gt=f?.zone===it.zone?le:null;Ue.progress=Na(Ue,gt,Ue.start,Ue.end,Me,it.zone)}else Ue.progress=(Ue.progress+Me/Ua)%1;let Xe=it.vehicle?Math.round(Ue.progress*(it.boxes.length-1)):Math.floor(Ue.progress*q*S);if(Ue.index===Xe)continue;Ue.index=Xe,U.clearRect(0,0,ae,ie);let ze=Xe%Qe,Ne=Math.floor(Xe/Qe);U.drawImage(xe,ze*ae,Ne*ie,ae,ie,0,0,ae,ie);let tt=Ue.fringe;tt?.img.naturalWidth&&(U.globalCompositeOperation="destination-out",U.drawImage(tt.img,ze*tt.w,Ne*tt.h,tt.w,tt.h,tt.x-it.x,tt.y-it.y,tt.w,tt.h),U.globalCompositeOperation="source-over")}re=requestAnimationFrame(Je)}function $e(){let se=!1;for(let Me of Y){let Ue=!o.matches&&p(Me.sheet.zone);Ue!==Me.on&&(Me.surface.classList.toggle("lit",Ue),Object.assign(Me,{on:Ue,index:-1,progress:0,phase:null,returning:!1}),Ue&&Me.context.clearRect(0,0,Me.sheet.w,Me.sheet.h)),!(!Ue||!he)&&(se=!0,Me.source||(Me.source=new Image,Me.source.src=bc(Me.sheet.src)))}se&&!re&&(te=performance.now(),re=requestAnimationFrame(Je)),!se&&re&&(cancelAnimationFrame(re),re=0)}function Ke(){$e();let se=t.full||u;b.classList.toggle("lit",se);for(let{id:Me,surface:Ue}of w)Ue.classList.toggle("lit",t.has(Me));for(let Me of W){let{trip:Ue,img:it,frames:U}=Me,xe=p(Ue.zone)||p(Ue.landing);it.classList.toggle("lit",u||xe),xe&&!o.matches?(Me.motion??=it.animate(U,{duration:Ue.period*1e3,iterations:1/0}),he?Me.motion.playState==="paused"&&Me.motion.play():Me.motion.pause()):(Me.motion?.cancel(),Me.motion=null)}}function wt(){if(!f)return;let{zone:se,id:Me}=f,Ue=a.getBoundingClientRect(),it=A.getBoundingClientRect(),U=s.offsetWidth/2+10,xe={photography:[.29,.21],reading:[.19,.39],balloon:[.38,.3],hk:[.39,.86],pit:[.44,.303],to:[.865,.24],podcast:[.485,.824],jewelry:[.89,.65],route:[.52,.85]};["boc","water","ridge"].includes(Me)&&(xe.hk=[.086,.395]),["fence","bridge","pausch"].includes(Me)&&(xe.pit=[.46,.86]);let[ae,ie]=xe[Me==="balloon"?Me:se],Qe=Math.max(U,Math.min(document.documentElement.clientWidth-U,Ue.left+Ue.width*ae));s.style.left=Qe-it.left+"px",s.style.top=Math.max(s.offsetHeight+8,Ue.top-it.top+Ue.height*ie)+"px"}function yt(se,Me=null){le=Me,f!==se&&(f=se,a.style.cursor=se?"pointer":"default",s.hidden=!se,se&&(t.visit(se.zone),s.querySelector("b").textContent=se.name,s.querySelector("span").textContent=se.location,s.style.setProperty("--tone","#"+se.color.toString(16).padStart(6,"0")),wt()),Ke())}let mt=()=>yt(null);function Qt(se){if(!se)return mt();t.visit(se.zone),mt(),Ke(),e(se.destination)}function Ee(){t.clear(),mt(),Ke()}r.onclick=()=>{t.toggle(),mt(),Ke()},i.querySelector("#reset").onclick=Ee,new IntersectionObserver(se=>{he=se.at(-1).isIntersecting,he||mt(),Ke()}).observe(a),Ke(),a.addEventListener("pointermove",se=>{if(se.pointerType==="touch")return;let Me=a.getBoundingClientRect();yt(fe(se,Me),(se.clientX-Me.left)*Va/Me.width)}),a.addEventListener("pointerleave",mt),a.addEventListener("pointercancel",mt),a.addEventListener("click",se=>Qt(se.pointerType==="mouse"&&ge.some(Me=>Me.sheet.vehicle===f?.id)?f:fe(se))),a.addEventListener("blur",mt),a.addEventListener("keydown",se=>{if(se.key==="Escape"){Ee();return}if(se.key==="Enter"||se.key===" "){se.preventDefault(),Qt(f);return}if(!["ArrowLeft","ArrowRight"].includes(se.key))return;se.preventDefault();let Me=se.key==="ArrowLeft"?-1:1,Ue=f?c.indexOf(f):Me===1?-1:0;yt(c[(Ue+Me+c.length)%c.length])});for(let se of i.querySelectorAll("[data-object]")){let Me=Li.find(Ue=>Ue.id===se.dataset.object);for(let Ue of["pointerenter","focus"])se.addEventListener(Ue,()=>yt(Me));for(let Ue of["pointerleave","blur","click"])se.addEventListener(Ue,mt)}window.addEventListener("blur",mt),o.addEventListener("change",Ke),new ResizeObserver(wt).observe(a);let Pe=0;async function je(se,Me){let Ue=++Pe;if(h===se)return!0;let it=se===2?{plates:Xa,sprites:sh.map(ae=>ae.sprite),sheets:I}:xc[se];if(!it)throw Error("Missing palette "+se);let U=d(it.plates.all,!1),xe=it.sprites.map(ae=>d(ae,!1));return await Promise.all([L,U.decode(),...xe.map(ae=>ae.decode())]),Ue!==Pe?!1:(D(U,it.plates.all),b.src=U.src,m(b,it.plates.all),W.forEach((ae,ie)=>{ae.img.src=xe[ie].src,m(ae.img,it.sprites[ie]),ae.frames=rh({...ae.trip,sprite:it.sprites[ie]}),ae.motion?.effect.setKeyframes(ae.frames)}),Y.forEach((ae,ie)=>{ae.sheet={...I[ie],...it.sheets[ie]},ae.source=null,ae.index=-1,m(ae.surface,ae.sheet),ae.surface.width=ae.sheet.w,ae.surface.height=ae.sheet.h}),Me&&t.shouldRestartForPalette(h,se)?Ee():Ke(),h=se,!0)}return{setPaint:je,preview(se){u=se,Ke()},detail(se){return h===2?Pc[se]:bc(xc[h].detail[se])}}}var Ht=document.querySelector("dialog"),Wa={about:["Hi, I\u2019m Clara.","I\u2019m a product designer based in Toronto. I studied architecture in Hong Kong and Pittsburgh. Travel and photography are a big part of my life. I also make jewelry, listen to K-pop and build small tools.",["work","photography","podcast","archive"]],hk:["Hong Kong","I studied architecture at the Chinese University of Hong Kong and later worked at Aedas. Now I\u2019m building a pixel version of the city.",["ferry","pixel","pit"]],pit:["Pittsburgh","I moved to Pittsburgh for graduate school at Carnegie Mellon. This chapter brings together architecture, studio work and research.",["fence","skywalk","to"]],to:["Toronto","I design digital products and make small tools. Here are a few examples of what I work on.",["work","build"]],pixel:["Pixel Hong Kong","An ongoing experiment in recreating the city, one pixel at a time.",["build","hk"]],jewelry:["Jewelry","Small objects I make by hand. A place for sketches, material experiments and finished pieces.",["photography","reading","archive"]],reading:["Reading & writing","Reading notes, research questions and papers on design, architecture and human\u2013computer interaction.",["pit","archive"]],podcast:["HCI Insiders","Three of us sit down with our headphones on. The recording light comes on, and the conversation begins.",["reading","photography","archive"]],fence:["The Fence","Students at Carnegie Mellon repaint these rails by hand. In this model, I drew CMU across both rails.",["pit","skywalk"]],skywalk:["Walking to the Sky","Jonathan Borofsky\u2019s sculpture on the Carnegie Mellon campus. Seven figures walk up the pole while three others watch from below.",["pit","reading"]],ferry:["Star Ferry","A crossing of Victoria Harbour, with Hong Kong\u2019s hillside skyline in view.",["hk","pixel"]],photography:["Travel & photography","Travel is a big part of my life. Here, I get to fit five places into a single frame.",[]],"3bx":["3BX Design System","As the startup\u2019s second designer, I co-developed the design system and designed inventory management and creator profiles for a social platform and NFT marketplace.",["passion","archive"]]},ah=[["photography","The whole island","All five places"],["paris","Paris","Eiffel Tower"],["nyc","New York","Statue of Liberty"],["rome","Rome","Colosseum"],["tokyo","Tokyo","Tokyo Tower"],["beijing","Beijing","Temple of Heaven"],["balloon","Up in the air","Hot air balloon"]],_A,Sr,an,Ja,Tc=Ht.querySelector("figure"),Oa=Ht.querySelector("img"),OA=document.querySelector("#paint"),Ui=Ht.querySelector(".other-styles"),Rc=document.createElement("optgroup");Rc.label="Illustrated palettes";var zc=document.createElement("optgroup");zc.label="Earlier studies";for(let n of[...OA.options])+n.value!=2&&Ui.add(n.cloneNode(!0)),zc.append(n);for(let{name:n,mode:e}of Xi){Rc.append(new Option(n,e));let t=document.createElement("button");t.dataset.sample=e,t.textContent=n,Ui.before(t)}OA.append(Rc,zc);OA.value="2";var Ni=Ht.querySelector("#detail-palette");for(let{name:n,mode:e}of Mn)Ni.add(new Option(n,e));Ni.onchange=()=>Lc(+Ni.value);var bs=Xc(OA,n=>Tr(n,!0));OA.onchange=()=>Tr(+OA.value,!0);Ui.onchange=()=>Lc(+Ui.value);var lh=[...Ht.querySelectorAll("[data-sample]")],Pr=document.querySelector("#character"),Ya=Ht.querySelector('[aria-label="Change character"]'),Fc=Ht.querySelector("#fence-views"),Ss=!1;for(let n of Fc.querySelectorAll("button"))n.onclick=()=>{Ss=n.dataset.view==="oblique",ni(Cr)};var Cr=2,ch=document.getElementById("color"),Ir=Vc(ch),ti=2,br=0,Cc=0,Dc=!1;function zn(){if(Dc=!1,!br)return;clearTimeout(br),br=0,(_A||Sr).preview(!1)}var fh=document.querySelector(".map");fh.addEventListener("pointermove",n=>{(n.movementX||n.movementY)&&zn()});for(let n of["pointerdown","focusin"])fh.addEventListener(n,zn);for(let n of document.querySelectorAll("[data-object]"))for(let e of["pointerenter","focus"])n.addEventListener(e,zn);ch.addEventListener("click",zn);document.querySelector("#reset").addEventListener("click",zn);document.querySelector("#base").addEventListener("change",zn);async function Tr(n,e=!1){let t=++Cc,A=e&&Ir.shouldRestartForPalette(ti,n);Dc=e&&!A,bs.busy(!0);try{if(_A)_A.setPaint(n,A);else if(!await Sr.setPaint(n,A))return;if(t!==Cc)return}catch(i){if(t!==Cc)return;console.warn("Palette unavailable",i),OA.value=Ni.value=ti,bs.busy(!1),bs.error();return}ti=n,OA.value=Ni.value=ti,bs.sync(),bs.busy(!1),Ht.open&&an&&ni(n),Dc&&!Ht.open&&Ir.empty&&!Ir.full&&((_A||Sr).preview(!0),clearTimeout(br),br=setTimeout(zn,3e3))}function uh(n){Pr.value=n,_A?.setCharacter(+n),Ht.open&&!Tc.hidden&&ni(Cr)}Pr.onchange=()=>uh(Pr.value);for(let n of Ya.querySelectorAll("button"))n.onclick=()=>uh(n.dataset.look);function ni(n){if(!an)return;let e=an==="photography"?Ja:an==="about"?"portrait":an,t=ah.find(i=>i[0]===e)?.[2]||Wa[an][0];for(let i of Ht.querySelectorAll("[data-stop]"))i.setAttribute("aria-pressed",String(i.dataset.stop===e));if(!_A){Oa.src=Sr.detail(e),Oa.alt=t+" \xB7 "+OA.selectedOptions[0].textContent,Cr=ti;return}Cr=n,Ya.hidden=an==="photography"&&Ja!=="photography"||!["about","podcast","reading","jewelry","photography"].includes(an);for(let i of Ya.querySelectorAll("button"))i.setAttribute("aria-pressed",String(+i.dataset.look==+Pr.value));Fc.hidden=e!=="fence";for(let i of Fc.querySelectorAll("button"))i.setAttribute("aria-pressed",String(i.dataset.view==="oblique"===Ss));let A=n===2&&!Ss&&document.querySelector("#base").value==="0"&&(Ya.hidden||Pr.selectedOptions[0]?.hasAttribute("data-print"));Oa.src=A?Pc[e]:_A.closeUp(e,Math.max(0,n),n===-1,Ss?.43:void 0,Ss).toDataURL("image/png"),Oa.alt=t+" \xB7 "+(n<0?"Black and white model":OA.querySelector('[value="'+n+'"]').textContent),Ui.value=n>=0&&n<11&&n!==2?String(n):"",Ui.classList.toggle("picked",!!Ui.value),lh.forEach(i=>i.setAttribute("aria-pressed",String(+i.dataset.sample===n)))}function Lc(n){n>=0?Tr(n):ni(n)}lh.forEach(n=>n.onclick=()=>Lc(+n.dataset.sample));var Bc={work:"Selected Work",passion:"Passion Projects"};function ka(n){if(zn(),Bc[n]){Ht.close(),location.hash==="#"+n?document.getElementById(n).scrollIntoView():location.hash=n;return}if(!Wa[n])return;let[e,t,A]=Wa[n];an=["about","hk","pit","to","jewelry","reading","podcast","photography","skywalk","ferry","fence"].includes(n)?n:null,Tc.hidden=!an,Ht.classList.toggle("travel",n==="photography"),Ht.classList.toggle("rails",n==="fence"),Ss=!1,Ja="photography",Ht.scrollTop=0,document.querySelector("#title").textContent=e,Ht.querySelector(".info").innerHTML="<p>"+t+"</p>"+A.map(i=>{let s=document.getElementById(i+"-link");return s?'<a href="'+s.getAttribute("href")+'">'+s.textContent+"<span>\u2197</span></a>":'<button data-page="'+i+'">'+(Bc[i]??Wa[i][0])+"<span>"+(Bc[i]?"\u2193":"\u2197")+"</span></button>"}).join(""),n==="photography"&&Ht.querySelector(".info").insertAdjacentHTML("beforeend",ah.map(([i,s,r])=>'<button data-stop="'+i+'">'+s+"<span>"+r+"</span></button>").join("")),Tc.hidden||ni(+OA.value),Ht.open||Ht.showModal()}document.addEventListener("click",n=>{let e=n.target.closest("[data-stop]");if(e){Ja=e.dataset.stop,ni(Cr);return}let t=n.target.closest("[data-page]");t&&ka(t.dataset.page)});document.querySelector("#close").onclick=()=>Ht.close();Ht.onclick=n=>{if(n.target===Ht){let e=Ht.getBoundingClientRect();(n.clientX<e.left||n.clientX>e.right||n.clientY<e.top||n.clientY>e.bottom)&&Ht.close()}};var Ai=document.querySelector(".tools details");document.addEventListener("pointerdown",n=>{Ai.open&&!Ai.contains(n.target)&&(Ai.open=!1)});Ai.addEventListener("keydown",n=>{n.key==="Escape"&&Ai.open&&(Ai.open=!1,Ai.querySelector("summary").focus())});var Br=document.querySelector("#world");function hh(){if(Br.closest(".portable"))return;zn(),_A=null,Ai.open=!1,Ht.classList.add("portable"),Sr=oh(Br,ka,Ir);let n=ti;ti=2,OA.value=Ni.value=ti,bs.sync(),n!==2&&Mn.some(e=>e.mode===n)&&Tr(n),Ht.open&&an&&ni(2)}Br.addEventListener("webglcontextlost",hh,{once:!0});try{Br.getContext("webgl2",{alpha:!0,antialias:!1,powerPreference:"low-power"})&&(_A=ih(Br,ka,null,Ir))}catch(n){console.warn("3D map unavailable. Using the illustrated map.",n)}_A||hh();{let n=new URLSearchParams(location.search),e=document.getElementById("base"),t=n.get("base");_A&&[...e.options].some(s=>s.value===t)&&(e.value=t,e.onchange());let A=n.get("paint");[...(_A?OA:Ni).options].some(s=>s.value===A)&&Tr(+A),n.get("all")==="1"&&document.getElementById("color").click();let i=n.get("scene");(i==="build"||i==="about")&&location.replace(document.getElementById(i+"-link").href),["pit","hk","photography","fence","to","podcast","reading","jewelry"].includes(i)&&(ka(i),n.has("base")&&!n.has("paint")&&ni(-1))}})();
