(()=>{var ii="ink trim stone wall roof light pane accent red gold wood pine leaf lawn plaza strata sea deep pink iron".split(" "),uu=[["Lagoon","Tangerine roofs, lime foliage and clear mint water.","75503d fff5d7 ebddb0 ebc18c ea8766 b7f5e5 55c8bf 84e7cf e7664a f4c362 c48458 54a06a a9d96c c9de84 eeddb3 67dace 85edcf 537c6d f18a97 b56842"],["Campsite","Stream blue, leafy greens and honey yellow.","593c34 fff1d6 a6beef f9d189 89a6e1 b4eeff 6789c8 f19c77 e96956 f6c166 b97551 51985a 88d676 e6f99c d0ee8e 77ab51 99e8f5 494d81 f4a2ad 845238"],["Sardine","Marine blues with tin highlights, salmon and butter.","14203f fff9df b6cad1 ffe4ae 3089c0 84d6e5 228bb7 44b3d1 f48368 fbd366 b47a4e 498a69 75bdaf b9e8bf f5e3bd 279ecc 65c4dd 1c4972 f6b9a0 23699b"],["Sorbet","Pistachio, peach and blush with a soft russet outline.","90442f fff1d5 f8d8b8 ffe4c2 f6acb2 c5dbea 97b5d0 b1cd75 f38c83 f9d58a d99574 9cac60 c1da83 e0e7a9 fbe2b5 f5b7ac badce2 a17684 f8b8c7 b26c6a"],["Boardwalk","Custard, misty blue and a strawberry red accent.","7f3d29 fff4d6 ffe3a7 ffeeab ee9582 c2d9eb 88b0d3 8dbdd4 e77868 f4bf61 c88a67 799d6b adcc86 cde3ac ffebac cfa070 99d8ce 6d7398 f4b7b4 6a86b1"],["Hotpot","Vermilion, black ink and pale blue with touches of gold.","693e21 fff9e2 f8ddc6 ffe2c4 f45238 bddded 86b9d6 e74a32 f23727 fabe43 d96830 43592e 7c944e c7cd88 f8ddbe 97c5d9 87c3db 161811 f89675 24201a"],["Matsuri","Ivory, gold and lantern red under an indigo sky.","644128 fff7df ead9ac f9ebb9 307f9e b6dddf 428cae d73544 e44449 f0c449 bc8746 406642 76c6af b5df9b f9efcc c49b53 75bcca 16336a e88991 f3bc54"]],du=[["roof","leaf","sea","wall"],["leaf","gold","wood","light"],["deep","pane","wall","red"],["leaf","pink","wall","light"],["wall","roof","pane","ink"],["red","deep","gold","pane"],["deep","red","gold","plaza"]],zi=uu.map(([n,e,t],A)=>{let i=t.split(" ").map(r=>"#"+r);if(i.length!==ii.length)throw Error("Invalid palette "+n);let s=Object.fromEntries(ii.map((r,o)=>[r,i[o]]));return{name:n,description:e,colors:i,mode:A+11,chips:du[A].map(r=>s[r])}}),pu={trim:"fffefa ffffff fffdf4 fff6e7 ffedc5 ffedc9 ffece1",stone:"f2f4f6 ced5db ffdfce dddddd e3bb87 ffe7c2 ded6cc 85959a b2c1c9 f3dfbf",wall:"efd7a2 ffdda9 ffdfad ffdaca ffe6bd",roof:"fba792 ed836b fecebb 6eab9d ff8b62",light:"97cbdb 87c6e2 aad4e6 b9e1fa 9dc6dd 9dcfdc b9e3ef 95c7dd 87bac9 79afc8",pane:"84a9c6 99bed1 8299a7 919da6 88a0a7 7e93ba 87bbcf 5896b3 6490bc",accent:"575e76 9ad6c1 439f90 4abeb3 72baa3 449e91 547ca9 5091af 427982 3669aa",red:"d32640 f34530 f35b56 e0694c e95854 fe706b e76862 fa897c ed716e dc5552 e45b48 e88966",gold:"ffb345 ffc235 ffce5e ffb420 fdd358 f4b834 f4af49 feeaad ffbf34 fabb58 f8c575 ffb67e ffac53 e8be7f",wood:"b3aeaa d59a70 cd8451 e0a070 c5744b 935d46 d98d63 e4944e b45640 995344",pine:"518677 3e9983 41937d 74b5a2 297466 87c9b3",leaf:"a5cfb9 8ecb96 afce99 99d7b0 86aa69 82ceb1 b5d797 9ad6bc",lawn:"b7d491 add19a c6dfae c6dfb9",sea:"7bcadb 77cbe6",deep:"243d52 354f5b 354460 486474 434955 284358 536884 7a5167 50868c 417d84 2e6574 39597c 42787c 416879 277775 387c91 253b63 9baab5",pink:"ffc3d5 e7c6e0 fdc0d1 e5d7ed ffced0",ink:"9d1c3a 29202d 1a1522 2c3042 573445 423447 503d48 633b34 2f384a 383b49 904d35 743933"},gu=Object.fromEntries(Object.entries(pu).flatMap(([n,e])=>e.split(" ").map(t=>[t,n]))),mu={mall:{"6eab9d":"accent",e8be7f:"wood","99d7b0":"pine",a5cfb9:"pine"},gates:{"575e76":"roof","988ca6":"accent","84a9c6":"light","97cbdb":"pane"},studio:{aad4e6:"accent","87c6e2":"pane"},city:{aad4e6:"pane",ffffff:"wall"},water:{"9ad6c1":"stone"},route:{b9e1fa:"light","919da6":"accent"},bridge:{f4b834:"wood"},maples:{fe8655:"roof",f5ab3e:"gold",e23f39:"red",c33443:"red",f77454:"roof"},cn:{fecebb:"accent"},beijing:{"2354a1":"deep","18396e":"ink","3f78ba":"pane",c83832:"red","872b32":"wood",318985:"sea",eeeef1:"trim",ffcb53:"gold"},paris:{c5744b:"iron",995344:"iron"},nyc:{"439f90":"leaf","82ceb1":"lawn"},photography:{"9ad6c1":"lawn"},rome:{e0a070:"wall",ffdda9:"trim",995344:"wood"},balloon:{"4abeb3":"sea",ff8b62:"roof"},podcast:{ffe6bd:"wall",536884:"deep","7e93ba":"pane"}};function Fc(n,e,t){let A=e.getHexString();if(t?.terrace!=null){let r=t.terrace;return ii.indexOf(["plaza","strata","stone","strata","light"][r])}let i=mu[n]?.[A]||gu[A];if(i)return ii.indexOf(i);let s=(e.r+e.g+e.b)/3;return ii.indexOf(s<.083?"ink":s>.68?"trim":e.g>e.r&&e.g>e.b?"leaf":e.b>e.r?"pane":e.r>e.g*1.45?"wood":"stone")}var wu=[[2,"Screen Print","#efa0af","#ffdc87","#77c5c2","#62537a"],[4,"Matcha","#285346","#98b96a","#f5d36b","#ee9080"],[3,"Tide","#273a94","#76c3ee","#eaefef","#f88a6a"],[0,"Gouache","#3e789b","#65af94","#fac460","#e06c56"]].map(([n,e,...t])=>({mode:n,name:e,chips:t})),wn=[...wu,...[16,15,14,13,11,12].map(n=>zi.find(e=>e.mode===n))];function Lc(n){let e=document.createElement("span");e.className="inks",e.setAttribute("aria-hidden","true");for(let t of n){let A=document.createElement("i");A.style.setProperty("--pigment",t),e.append(A)}return e}function Nc(n,e){let t=document.querySelector("#palette"),A=document.querySelector("#palette-menu"),i=document.querySelector("#palette-label"),s=document.querySelector(".palette-status"),r=t.parentElement,o=wn.map(({mode:g,name:w,chips:p})=>{let d=document.createElement("button");return d.type="button",d.tabIndex=-1,d.setAttribute("role","menuitemradio"),d.append(Lc(p),w),d.onclick=()=>{h(!0),e(g)},A.append(d),d});function a(){let g=Number(n.value),w=wn.find(d=>d.mode===g);i.textContent=w?.name||n.selectedOptions[0].textContent,t.setAttribute("aria-label","Palette, "+i.textContent);let p=Lc(w?.chips||[]);p.hidden=!w,t.querySelector(".inks").replaceWith(p),o.forEach((d,Q)=>d.setAttribute("aria-checked",String(wn[Q].mode===g)))}function l(){if(A.hidden)return;let g=t.getBoundingClientRect(),w=g.top-18,p=window.innerHeight-g.bottom-18,d=w<A.scrollHeight+2&&p>w,Q=Math.max(90,d?p:w);A.style.setProperty("--row",Math.max(34,Math.floor((Q-14)/o.length))+"px"),A.classList.toggle("below",d),A.style.setProperty("--available",Q+"px")}function c(g){let w=o[(g+o.length)%o.length];w.focus({preventScroll:!0});let p=w.offsetTop-6,d=w.offsetTop+w.offsetHeight+6;p<A.scrollTop?A.scrollTop=p:d>A.scrollTop+A.clientHeight&&(A.scrollTop=d-A.clientHeight)}function f(){document.querySelector(".tools details").open=!1,A.hidden=!1,t.setAttribute("aria-expanded","true"),l(),c(Math.max(0,wn.findIndex(g=>g.mode===Number(n.value))))}function h(g=!1){A.hidden||(A.hidden=!0,t.setAttribute("aria-expanded","false"),g&&t.focus({preventScroll:!0}))}t.onclick=()=>A.hidden?f():h(),t.onkeydown=g=>{["ArrowUp","ArrowDown"].includes(g.key)&&(g.preventDefault(),f())},A.onkeydown=g=>{let w=o.indexOf(document.activeElement);if(g.key==="Escape"){g.preventDefault(),h(!0);return}if(g.key==="Tab"){h(!0);return}let p={ArrowUp:w-1,ArrowDown:w+1,Home:0,End:o.length-1};if(Object.hasOwn(p,g.key)){g.preventDefault(),c(p[g.key]);return}if(!(!/^[a-z]$/i.test(g.key)||g.metaKey||g.altKey||g.ctrlKey))for(let d=1;d<=o.length;d++){let Q=(w+d)%o.length;if(wn[Q].name[0].toLowerCase()===g.key.toLowerCase()){c(Q);return}}},document.addEventListener("pointerdown",g=>{r.contains(g.target)||h()}),document.addEventListener("focusin",g=>{r.contains(g.target)||h()}),window.addEventListener("resize",l),window.addEventListener("scroll",l,{passive:!0}),a();let u;return{sync:a,busy(g){t.setAttribute("aria-busy",String(g)),s.textContent=""},error(){s.textContent="Couldn\u2019t load this palette. Keep the palette-assets folder next to the page and try again.",clearTimeout(u),u=setTimeout(()=>s.textContent="",6e3)}}}var Ja={hk:"#7aabc9",pit:"#ebbb5f",to:"#f18e81",photography:"#62b9ad",reading:"#aa9ac9",podcast:"#edab76",jewelry:"#df8eaf"};function zc(n){let e=new Set,t=n.querySelector(".stamps"),A=n.querySelector(".color-label"),i=n.querySelector(".count"),s=Object.keys(Ja).map(()=>t.appendChild(document.createElement("i"))),r=!1,o=!1;function a(){let c=e.size,f=s.length,h=c===f,u=h?"Start over":r?c?"Back to collection":"Back to outlines":"Show all colors";n.title=u,n.setAttribute("aria-label",u),n.setAttribute("aria-pressed",String(r||h)),n.classList.toggle("collecting",c>0),A.textContent=c?h?"Start over":r?"Back":"Show all":u,i.textContent=c+" / "+f;let g=[...e];s.forEach((w,p)=>{w.style.setProperty("--ink",Ja[g[p]]||"transparent"),w.classList.toggle("found",p<c)})}function l(){e.clear(),r=o=!1,a()}return a(),{clear:l,get full(){return r||e.size===s.length},get empty(){return!o&&!e.size},visit(c){if(!(!c||this.full||e.has(c))){if(c==="route"){o=!0;return}Object.hasOwn(Ja,c)&&(e.add(c),a())}},has(c){return c==="route"?o:e.has(c)},toggle(){if(e.size===s.length)return l();r=!r,a()}}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var df=0,Tl=1,pf=2;var fr=1,gf=2,hn=3,xn=0,EA=1,GA=2,sn=0,fi=1,Pl=2,Rl=3,Dl=4,mf=5,Yn=100,wf=101,Mf=102,vf=103,If=104,Ef=200,yf=201,Qf=202,bf=203,to=204,Ao=205,xf=206,Cf=207,Sf=208,Bf=209,Tf=210,Pf=211,Rf=212,Df=213,Uf=214,Po=0,Ro=1,Do=2,hi=3,Uo=4,Fo=5,Lo=6,No=7,zo=0,Ff=1,Lf=2,Pn=0,Nf=1,zf=2,kf=3,Wf=4,Vf=5,Of=6,Xf=7;var Ul=300,Ei=301,yi=302,ko=303,Wo=304,hr=306,no=1e3,Xn=1001,io=1002,HA=1003,Yf=1004;var ur=1005;var xA=1006,Vo=1007;var jn=1008;var rn=1009,Fl=1010,Ll=1011,hs=1012,Oo=1013,Kn=1014,un=1015,_n=1016,Xo=1017,Yo=1018,us=1020,Nl=35902,zl=35899,kl=1021,Wl=1022,ZA=1023,es=1026,ds=1027,dr=1028,Ho=1029,Vl=1030,Jo=1031;var qo=1033,pr=33776,gr=33777,mr=33778,wr=33779,Go=35840,Zo=35841,jo=35842,Ko=35843,_o=36196,$o=37492,ea=37496,ta=37808,Aa=37809,na=37810,ia=37811,sa=37812,ra=37813,oa=37814,aa=37815,la=37816,ca=37817,fa=37818,ha=37819,ua=37820,da=37821,pa=36492,ga=36494,ma=36495,wa=36283,Ma=36284,va=36285,Ia=36286;var Ns=2300,so=2301,eo=2302,Ml=2400,vl=2401,Il=2402;var Hf=3200,Jf=3201;var Ol=0,qf=1,Rn="",IA="srgb",ui="srgb-linear",zs="linear",Nt="srgb";var li=7680;var El=519,Gf=512,Zf=513,jf=514,Xl=515,Kf=516,_f=517,$f=518,eh=519,ro=35044;var Yl="300 es",An=2e3,ks=2001;var Cn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let A=this._listeners;A[e]===void 0&&(A[e]=[]),A[e].indexOf(t)===-1&&A[e].push(t)}hasEventListener(e,t){let A=this._listeners;return A===void 0?!1:A[e]!==void 0&&A[e].indexOf(t)!==-1}removeEventListener(e,t){let A=this._listeners;if(A===void 0)return;let i=A[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let A=t[e.type];if(A!==void 0){e.target=this;let i=A.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}},cA=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kc=1234567,Ds=Math.PI/180,ts=180/Math.PI;function ln(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,A=Math.random()*4294967295|0;return(cA[n&255]+cA[n>>8&255]+cA[n>>16&255]+cA[n>>24&255]+"-"+cA[e&255]+cA[e>>8&255]+"-"+cA[e>>16&15|64]+cA[e>>24&255]+"-"+cA[t&63|128]+cA[t>>8&255]+"-"+cA[t>>16&255]+cA[t>>24&255]+cA[A&255]+cA[A>>8&255]+cA[A>>16&255]+cA[A>>24&255]).toLowerCase()}function yt(n,e,t){return Math.max(e,Math.min(t,n))}function Hl(n,e){return(n%e+e)%e}function Mu(n,e,t,A,i){return A+(n-e)*(i-A)/(t-e)}function vu(n,e,t){return n!==e?(t-n)/(e-n):0}function Us(n,e,t){return(1-t)*n+t*e}function Iu(n,e,t,A){return Us(n,e,1-Math.exp(-t*A))}function Eu(n,e=1){return e-Math.abs(Hl(n,e*2)-e)}function yu(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Qu(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function bu(n,e){return n+Math.floor(Math.random()*(e-n+1))}function xu(n,e){return n+Math.random()*(e-n)}function Cu(n){return n*(.5-Math.random())}function Su(n){n!==void 0&&(kc=n);let e=kc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Bu(n){return n*Ds}function Tu(n){return n*ts}function Pu(n){return(n&n-1)===0&&n!==0}function Ru(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Du(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Uu(n,e,t,A,i){let s=Math.cos,r=Math.sin,o=s(t/2),a=r(t/2),l=s((e+A)/2),c=r((e+A)/2),f=s((e-A)/2),h=r((e-A)/2),u=s((A-e)/2),g=r((A-e)/2);switch(i){case"XYX":n.set(o*c,a*f,a*h,o*l);break;case"YZY":n.set(a*h,o*c,a*f,o*l);break;case"ZXZ":n.set(a*f,a*h,o*c,o*l);break;case"XZX":n.set(o*c,a*g,a*u,o*l);break;case"YXY":n.set(a*u,o*c,a*g,o*l);break;case"ZYZ":n.set(a*g,a*u,o*c,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function tn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Lt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var kA={DEG2RAD:Ds,RAD2DEG:ts,generateUUID:ln,clamp:yt,euclideanModulo:Hl,mapLinear:Mu,inverseLerp:vu,lerp:Us,damp:Iu,pingpong:Eu,smoothstep:yu,smootherstep:Qu,randInt:bu,randFloat:xu,randFloatSpread:Cu,seededRandom:Su,degToRad:Bu,radToDeg:Tu,isPowerOfTwo:Pu,ceilPowerOfTwo:Ru,floorPowerOfTwo:Du,setQuaternionFromProperEuler:Uu,normalize:Lt,denormalize:tn},Fe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,A=this.y,i=e.elements;return this.x=i[0]*t+i[3]*A+i[6],this.y=i[1]*t+i[4]*A+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this}clampLength(e,t){let A=this.length();return this.divideScalar(A||1).multiplyScalar(yt(A,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let A=this.dot(e)/t;return Math.acos(yt(A,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,A=this.y-e.y;return t*t+A*A}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,A){return this.x=e.x+(t.x-e.x)*A,this.y=e.y+(t.y-e.y)*A,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let A=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*A-r*i+e.x,this.y=s*i+r*A+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Sn=class{constructor(e=0,t=0,A=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=A,this._w=i}static slerpFlat(e,t,A,i,s,r,o){let a=A[i+0],l=A[i+1],c=A[i+2],f=A[i+3],h=s[r+0],u=s[r+1],g=s[r+2],w=s[r+3];if(o===0){e[t+0]=a,e[t+1]=l,e[t+2]=c,e[t+3]=f;return}if(o===1){e[t+0]=h,e[t+1]=u,e[t+2]=g,e[t+3]=w;return}if(f!==w||a!==h||l!==u||c!==g){let p=1-o,d=a*h+l*u+c*g+f*w,Q=d>=0?1:-1,E=1-d*d;if(E>Number.EPSILON){let F=Math.sqrt(E),P=Math.atan2(F,d*Q);p=Math.sin(p*P)/F,o=Math.sin(o*P)/F}let M=o*Q;if(a=a*p+h*M,l=l*p+u*M,c=c*p+g*M,f=f*p+w*M,p===1-o){let F=1/Math.sqrt(a*a+l*l+c*c+f*f);a*=F,l*=F,c*=F,f*=F}}e[t]=a,e[t+1]=l,e[t+2]=c,e[t+3]=f}static multiplyQuaternionsFlat(e,t,A,i,s,r){let o=A[i],a=A[i+1],l=A[i+2],c=A[i+3],f=s[r],h=s[r+1],u=s[r+2],g=s[r+3];return e[t]=o*g+c*f+a*u-l*h,e[t+1]=a*g+c*h+l*f-o*u,e[t+2]=l*g+c*u+o*h-a*f,e[t+3]=c*g-o*f-a*h-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,A,i){return this._x=e,this._y=t,this._z=A,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let A=e._x,i=e._y,s=e._z,r=e._order,o=Math.cos,a=Math.sin,l=o(A/2),c=o(i/2),f=o(s/2),h=a(A/2),u=a(i/2),g=a(s/2);switch(r){case"XYZ":this._x=h*c*f+l*u*g,this._y=l*u*f-h*c*g,this._z=l*c*g+h*u*f,this._w=l*c*f-h*u*g;break;case"YXZ":this._x=h*c*f+l*u*g,this._y=l*u*f-h*c*g,this._z=l*c*g-h*u*f,this._w=l*c*f+h*u*g;break;case"ZXY":this._x=h*c*f-l*u*g,this._y=l*u*f+h*c*g,this._z=l*c*g+h*u*f,this._w=l*c*f-h*u*g;break;case"ZYX":this._x=h*c*f-l*u*g,this._y=l*u*f+h*c*g,this._z=l*c*g-h*u*f,this._w=l*c*f+h*u*g;break;case"YZX":this._x=h*c*f+l*u*g,this._y=l*u*f+h*c*g,this._z=l*c*g-h*u*f,this._w=l*c*f-h*u*g;break;case"XZY":this._x=h*c*f-l*u*g,this._y=l*u*f-h*c*g,this._z=l*c*g+h*u*f,this._w=l*c*f+h*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let A=t/2,i=Math.sin(A);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(A),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,A=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],f=t[10],h=A+o+f;if(h>0){let u=.5/Math.sqrt(h+1);this._w=.25/u,this._x=(c-a)*u,this._y=(s-l)*u,this._z=(r-i)*u}else if(A>o&&A>f){let u=2*Math.sqrt(1+A-o-f);this._w=(c-a)/u,this._x=.25*u,this._y=(i+r)/u,this._z=(s+l)/u}else if(o>f){let u=2*Math.sqrt(1+o-A-f);this._w=(s-l)/u,this._x=(i+r)/u,this._y=.25*u,this._z=(a+c)/u}else{let u=2*Math.sqrt(1+f-A-o);this._w=(r-i)/u,this._x=(s+l)/u,this._y=(a+c)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let A=e.dot(t)+1;return A<1e-8?(A=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=A):(this._x=0,this._y=-e.z,this._z=e.y,this._w=A)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=A),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,t){let A=this.angleTo(e);if(A===0)return this;let i=Math.min(1,t/A);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let A=e._x,i=e._y,s=e._z,r=e._w,o=t._x,a=t._y,l=t._z,c=t._w;return this._x=A*c+r*o+i*l-s*a,this._y=i*c+r*a+s*o-A*l,this._z=s*c+r*l+A*a-i*o,this._w=r*c-A*o-i*a-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let A=this._x,i=this._y,s=this._z,r=this._w,o=r*e._w+A*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=r,this._x=A,this._y=i,this._z=s,this;let a=1-o*o;if(a<=Number.EPSILON){let u=1-t;return this._w=u*r+t*this._w,this._x=u*A+t*this._x,this._y=u*i+t*this._y,this._z=u*s+t*this._z,this.normalize(),this}let l=Math.sqrt(a),c=Math.atan2(l,o),f=Math.sin((1-t)*c)/l,h=Math.sin(t*c)/l;return this._w=r*f+this._w*h,this._x=A*f+this._x*h,this._y=i*f+this._y*h,this._z=s*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,A){return this.copy(e).slerp(t,A)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),A=Math.random(),i=Math.sqrt(1-A),s=Math.sqrt(A);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class n{constructor(e=0,t=0,A=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=A}set(e,t,A){return A===void 0&&(A=this.z),this.x=e,this.y=t,this.z=A,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,A=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*A+s[6]*i,this.y=s[1]*t+s[4]*A+s[7]*i,this.z=s[2]*t+s[5]*A+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,A=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*A+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*A+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*A+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*A+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,A=this.y,i=this.z,s=e.x,r=e.y,o=e.z,a=e.w,l=2*(r*i-o*A),c=2*(o*t-s*i),f=2*(s*A-r*t);return this.x=t+a*l+r*f-o*c,this.y=A+a*c+o*l-s*f,this.z=i+a*f+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,A=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*A+s[8]*i,this.y=s[1]*t+s[5]*A+s[9]*i,this.z=s[2]*t+s[6]*A+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this}clampLength(e,t){let A=this.length();return this.divideScalar(A||1).multiplyScalar(yt(A,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,A){return this.x=e.x+(t.x-e.x)*A,this.y=e.y+(t.y-e.y)*A,this.z=e.z+(t.z-e.z)*A,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let A=e.x,i=e.y,s=e.z,r=t.x,o=t.y,a=t.z;return this.x=i*a-s*o,this.y=s*r-A*a,this.z=A*o-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let A=e.dot(this)/t;return this.copy(e).multiplyScalar(A)}projectOnPlane(e){return qa.copy(this).projectOnVector(e),this.sub(qa)}reflect(e){return this.sub(qa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let A=this.dot(e)/t;return Math.acos(yt(A,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,A=this.y-e.y,i=this.z-e.z;return t*t+A*A+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,A){let i=Math.sin(t)*e;return this.x=i*Math.sin(A),this.y=Math.cos(t)*e,this.z=i*Math.cos(A),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,A){return this.x=e*Math.sin(t),this.y=A,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),A=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=A,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,A=Math.sqrt(1-t*t);return this.x=A*Math.cos(e),this.y=t,this.z=A*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qa=new Y,Wc=new Sn,xt=class n{constructor(e,t,A,i,s,r,o,a,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,A,i,s,r,o,a,l)}set(e,t,A,i,s,r,o,a,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=o,c[3]=t,c[4]=s,c[5]=a,c[6]=A,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,A=e.elements;return t[0]=A[0],t[1]=A[1],t[2]=A[2],t[3]=A[3],t[4]=A[4],t[5]=A[5],t[6]=A[6],t[7]=A[7],t[8]=A[8],this}extractBasis(e,t,A){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),A.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let A=e.elements,i=t.elements,s=this.elements,r=A[0],o=A[3],a=A[6],l=A[1],c=A[4],f=A[7],h=A[2],u=A[5],g=A[8],w=i[0],p=i[3],d=i[6],Q=i[1],E=i[4],M=i[7],F=i[2],P=i[5],V=i[8];return s[0]=r*w+o*Q+a*F,s[3]=r*p+o*E+a*P,s[6]=r*d+o*M+a*V,s[1]=l*w+c*Q+f*F,s[4]=l*p+c*E+f*P,s[7]=l*d+c*M+f*V,s[2]=h*w+u*Q+g*F,s[5]=h*p+u*E+g*P,s[8]=h*d+u*M+g*V,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],A=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8];return t*r*c-t*o*l-A*s*c+A*o*a+i*s*l-i*r*a}invert(){let e=this.elements,t=e[0],A=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8],f=c*r-o*l,h=o*a-c*s,u=l*s-r*a,g=t*f+A*h+i*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/g;return e[0]=f*w,e[1]=(i*l-c*A)*w,e[2]=(o*A-i*r)*w,e[3]=h*w,e[4]=(c*t-i*a)*w,e[5]=(i*s-o*t)*w,e[6]=u*w,e[7]=(A*a-l*t)*w,e[8]=(r*t-A*s)*w,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,A,i,s,r,o){let a=Math.cos(s),l=Math.sin(s);return this.set(A*a,A*l,-A*(a*r+l*o)+r+e,-i*l,i*a,-i*(-l*r+a*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ga.makeScale(e,t)),this}rotate(e){return this.premultiply(Ga.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ga.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),A=Math.sin(e);return this.set(t,-A,0,A,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,A=e.elements;for(let i=0;i<9;i++)if(t[i]!==A[i])return!1;return!0}fromArray(e,t=0){for(let A=0;A<9;A++)this.elements[A]=e[A+t];return this}toArray(e=[],t=0){let A=this.elements;return e[t]=A[0],e[t+1]=A[1],e[t+2]=A[2],e[t+3]=A[3],e[t+4]=A[4],e[t+5]=A[5],e[t+6]=A[6],e[t+7]=A[7],e[t+8]=A[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ga=new xt;function Jl(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ws(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function th(){let n=Ws("canvas");return n.style.display="block",n}var Vc={};function As(n){n in Vc||(Vc[n]=!0,console.warn(n))}function Ah(n,e,t){return new Promise(function(A,i){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:i();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:A()}}setTimeout(s,t)})}var Oc=new xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xc=new xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fu(){let n={enabled:!0,workingColorSpace:ui,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Nt&&(i.r=bn(i.r),i.g=bn(i.g),i.b=bn(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Nt&&(i.r=$i(i.r),i.g=$i(i.g),i.b=$i(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Rn?zs:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return As("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return As("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],A=[.3127,.329];return n.define({[ui]:{primaries:e,whitePoint:A,transfer:zs,toXYZ:Oc,fromXYZ:Xc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:IA},outputColorSpaceConfig:{drawingBufferColorSpace:IA}},[IA]:{primaries:e,whitePoint:A,transfer:Nt,toXYZ:Oc,fromXYZ:Xc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:IA}}}),n}var Ft=Fu();function bn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function $i(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ki,oo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let A;if(e instanceof HTMLCanvasElement)A=e;else{ki===void 0&&(ki=Ws("canvas")),ki.width=e.width,ki.height=e.height;let i=ki.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),A=ki}return A.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ws("canvas");t.width=e.width,t.height=e.height;let A=t.getContext("2d");A.drawImage(e,0,0,e.width,e.height);let i=A.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=bn(s[r]/255)*255;return A.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let A=0;A<t.length;A++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[A]=Math.floor(bn(t[A]/255)*255):t[A]=bn(t[A]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Lu=0,ns=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=ln(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let A={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?s.push(Za(i[r].image)):s.push(Za(i[r]))}else s=Za(i);A.url=s}return t||(e.images[this.uuid]=A),A}};function Za(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?oo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Nu=0,ja=new Y,CA=class n extends Cn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,A=Xn,i=Xn,s=xA,r=jn,o=ZA,a=rn,l=n.DEFAULT_ANISOTROPY,c=Rn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=ln(),this.name="",this.source=new ns(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=A,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=a,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ja).x}get height(){return this.source.getSize(ja).y}get depth(){return this.source.getSize(ja).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let A=e[t];if(A===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&A&&i.isVector2&&A.isVector2||i&&A&&i.isVector3&&A.isVector3||i&&A&&i.isMatrix3&&A.isMatrix3?i.copy(A):this[t]=A}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let A={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(A.userData=this.userData),t||(e.textures[this.uuid]=A),A}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ul)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case no:e.x=e.x-Math.floor(e.x);break;case Xn:e.x=e.x<0?0:1;break;case io:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case no:e.y=e.y-Math.floor(e.y);break;case Xn:e.y=e.y<0?0:1;break;case io:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};CA.DEFAULT_IMAGE=null;CA.DEFAULT_MAPPING=Ul;CA.DEFAULT_ANISOTROPY=1;var zt=class n{constructor(e=0,t=0,A=0,i=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=A,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,A,i){return this.x=e,this.y=t,this.z=A,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,A=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*A+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*A+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*A+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*A+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,A,i,s,a=e.elements,l=a[0],c=a[4],f=a[8],h=a[1],u=a[5],g=a[9],w=a[2],p=a[6],d=a[10];if(Math.abs(c-h)<.01&&Math.abs(f-w)<.01&&Math.abs(g-p)<.01){if(Math.abs(c+h)<.1&&Math.abs(f+w)<.1&&Math.abs(g+p)<.1&&Math.abs(l+u+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(l+1)/2,M=(u+1)/2,F=(d+1)/2,P=(c+h)/4,V=(f+w)/4,q=(g+p)/4;return E>M&&E>F?E<.01?(A=0,i=.707106781,s=.707106781):(A=Math.sqrt(E),i=P/A,s=V/A):M>F?M<.01?(A=.707106781,i=0,s=.707106781):(i=Math.sqrt(M),A=P/i,s=q/i):F<.01?(A=.707106781,i=.707106781,s=0):(s=Math.sqrt(F),A=V/s,i=q/s),this.set(A,i,s,t),this}let Q=Math.sqrt((p-g)*(p-g)+(f-w)*(f-w)+(h-c)*(h-c));return Math.abs(Q)<.001&&(Q=1),this.x=(p-g)/Q,this.y=(f-w)/Q,this.z=(h-c)/Q,this.w=Math.acos((l+u+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this.w=yt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this.w=yt(this.w,e,t),this}clampLength(e,t){let A=this.length();return this.divideScalar(A||1).multiplyScalar(yt(A,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,A){return this.x=e.x+(t.x-e.x)*A,this.y=e.y+(t.y-e.y)*A,this.z=e.z+(t.z-e.z)*A,this.w=e.w+(t.w-e.w)*A,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ao=class extends Cn{constructor(e=1,t=1,A={}){super(),A=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xA,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},A),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=A.depth,this.scissor=new zt(0,0,e,t),this.scissorTest=!1,this.viewport=new zt(0,0,e,t);let i={width:e,height:t,depth:A.depth},s=new CA(i);this.textures=[];let r=A.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(A),this.depthBuffer=A.depthBuffer,this.stencilBuffer=A.stencilBuffer,this.resolveDepthBuffer=A.resolveDepthBuffer,this.resolveStencilBuffer=A.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=A.depthTexture,this.samples=A.samples,this.multiview=A.multiview}_setTextureOptions(e={}){let t={minFilter:xA,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let A=0;A<this.textures.length;A++)this.textures[A].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,A=1){if(this.width!==e||this.height!==t||this.depth!==A){this.width=e,this.height=t,this.depth=A;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=A,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,A=e.textures.length;t<A;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new ns(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},SA=class extends ao{constructor(e=1,t=1,A={}){super(e,t,A),this.isWebGLRenderTarget=!0}},Vs=class extends CA{constructor(e=null,t=1,A=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:A,depth:i},this.magFilter=HA,this.minFilter=HA,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var lo=class extends CA{constructor(e=null,t=1,A=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:A,depth:i},this.magFilter=HA,this.minFilter=HA,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var UA=class{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,A=e.length;t<A;t+=3)this.expandByPoint(_A.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,A=e.count;t<A;t++)this.expandByPoint(_A.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,A=e.length;t<A;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let A=_A.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(A),this.max.copy(e).add(A),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let A=e.geometry;if(A!==void 0){let s=A.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,_A):_A.fromBufferAttribute(s,r),_A.applyMatrix4(e.matrixWorld),this.expandByPoint(_A);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Rr.copy(e.boundingBox)):(A.boundingBox===null&&A.computeBoundingBox(),Rr.copy(A.boundingBox)),Rr.applyMatrix4(e.matrixWorld),this.union(Rr)}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_A),_A.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,A;return e.normal.x>0?(t=e.normal.x*this.min.x,A=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,A=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,A+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,A+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,A+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,A+=e.normal.z*this.min.z),t<=-e.constant&&A>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ss),Dr.subVectors(this.max,Ss),Wi.subVectors(e.a,Ss),Vi.subVectors(e.b,Ss),Oi.subVectors(e.c,Ss),Ln.subVectors(Vi,Wi),Nn.subVectors(Oi,Vi),si.subVectors(Wi,Oi);let t=[0,-Ln.z,Ln.y,0,-Nn.z,Nn.y,0,-si.z,si.y,Ln.z,0,-Ln.x,Nn.z,0,-Nn.x,si.z,0,-si.x,-Ln.y,Ln.x,0,-Nn.y,Nn.x,0,-si.y,si.x,0];return!Ka(t,Wi,Vi,Oi,Dr)||(t=[1,0,0,0,1,0,0,0,1],!Ka(t,Wi,Vi,Oi,Dr))?!1:(Ur.crossVectors(Ln,Nn),t=[Ur.x,Ur.y,Ur.z],Ka(t,Wi,Vi,Oi,Dr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_A).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_A).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Mn=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],_A=new Y,Rr=new UA,Wi=new Y,Vi=new Y,Oi=new Y,Ln=new Y,Nn=new Y,si=new Y,Ss=new Y,Dr=new Y,Ur=new Y,ri=new Y;function Ka(n,e,t,A,i){for(let s=0,r=n.length-3;s<=r;s+=3){ri.fromArray(n,s);let o=i.x*Math.abs(ri.x)+i.y*Math.abs(ri.y)+i.z*Math.abs(ri.z),a=e.dot(ri),l=t.dot(ri),c=A.dot(ri);if(Math.max(-Math.max(a,l,c),Math.min(a,l,c))>o)return!1}return!0}var zu=new UA,Bs=new Y,_a=new Y,cn=class{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let A=this.center;t!==void 0?A.copy(t):zu.setFromPoints(e).getCenter(A);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,A.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let A=this.center.distanceToSquared(e);return t.copy(e),A>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Bs.subVectors(e,this.center);let t=Bs.lengthSq();if(t>this.radius*this.radius){let A=Math.sqrt(t),i=(A-this.radius)*.5;this.center.addScaledVector(Bs,i/A),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_a.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Bs.copy(e.center).add(_a)),this.expandByPoint(Bs.copy(e.center).sub(_a))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},vn=new Y,$a=new Y,Fr=new Y,zn=new Y,el=new Y,Lr=new Y,tl=new Y,Os=class{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let A=t.dot(this.direction);return A<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,A)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vn.copy(this.origin).addScaledVector(this.direction,t),vn.distanceToSquared(e))}distanceSqToSegment(e,t,A,i){$a.copy(e).add(t).multiplyScalar(.5),Fr.copy(t).sub(e).normalize(),zn.copy(this.origin).sub($a);let s=e.distanceTo(t)*.5,r=-this.direction.dot(Fr),o=zn.dot(this.direction),a=-zn.dot(Fr),l=zn.lengthSq(),c=Math.abs(1-r*r),f,h,u,g;if(c>0)if(f=r*a-o,h=r*o-a,g=s*c,f>=0)if(h>=-g)if(h<=g){let w=1/c;f*=w,h*=w,u=f*(f+r*h+2*o)+h*(r*f+h+2*a)+l}else h=s,f=Math.max(0,-(r*h+o)),u=-f*f+h*(h+2*a)+l;else h=-s,f=Math.max(0,-(r*h+o)),u=-f*f+h*(h+2*a)+l;else h<=-g?(f=Math.max(0,-(-r*s+o)),h=f>0?-s:Math.min(Math.max(-s,-a),s),u=-f*f+h*(h+2*a)+l):h<=g?(f=0,h=Math.min(Math.max(-s,-a),s),u=h*(h+2*a)+l):(f=Math.max(0,-(r*s+o)),h=f>0?s:Math.min(Math.max(-s,-a),s),u=-f*f+h*(h+2*a)+l);else h=r>0?-s:s,f=Math.max(0,-(r*h+o)),u=-f*f+h*(h+2*a)+l;return A&&A.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy($a).addScaledVector(Fr,h),u}intersectSphere(e,t){vn.subVectors(e.center,this.origin);let A=vn.dot(this.direction),i=vn.dot(vn)-A*A,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=A-r,a=A+r;return a<0?null:o<0?this.at(a,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let A=-(this.origin.dot(e.normal)+e.constant)/t;return A>=0?A:null}intersectPlane(e,t){let A=this.distanceToPlane(e);return A===null?null:this.at(A,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let A,i,s,r,o,a,l=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(A=(e.min.x-h.x)*l,i=(e.max.x-h.x)*l):(A=(e.max.x-h.x)*l,i=(e.min.x-h.x)*l),c>=0?(s=(e.min.y-h.y)*c,r=(e.max.y-h.y)*c):(s=(e.max.y-h.y)*c,r=(e.min.y-h.y)*c),A>r||s>i||((s>A||isNaN(A))&&(A=s),(r<i||isNaN(i))&&(i=r),f>=0?(o=(e.min.z-h.z)*f,a=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,a=(e.min.z-h.z)*f),A>a||o>i)||((o>A||A!==A)&&(A=o),(a<i||i!==i)&&(i=a),i<0)?null:this.at(A>=0?A:i,t)}intersectsBox(e){return this.intersectBox(e,vn)!==null}intersectTriangle(e,t,A,i,s){el.subVectors(t,e),Lr.subVectors(A,e),tl.crossVectors(el,Lr);let r=this.direction.dot(tl),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;zn.subVectors(this.origin,e);let a=o*this.direction.dot(Lr.crossVectors(zn,Lr));if(a<0)return null;let l=o*this.direction.dot(el.cross(zn));if(l<0||a+l>r)return null;let c=-o*zn.dot(tl);return c<0?null:this.at(c/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ot=class n{constructor(e,t,A,i,s,r,o,a,l,c,f,h,u,g,w,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,A,i,s,r,o,a,l,c,f,h,u,g,w,p)}set(e,t,A,i,s,r,o,a,l,c,f,h,u,g,w,p){let d=this.elements;return d[0]=e,d[4]=t,d[8]=A,d[12]=i,d[1]=s,d[5]=r,d[9]=o,d[13]=a,d[2]=l,d[6]=c,d[10]=f,d[14]=h,d[3]=u,d[7]=g,d[11]=w,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,A=e.elements;return t[0]=A[0],t[1]=A[1],t[2]=A[2],t[3]=A[3],t[4]=A[4],t[5]=A[5],t[6]=A[6],t[7]=A[7],t[8]=A[8],t[9]=A[9],t[10]=A[10],t[11]=A[11],t[12]=A[12],t[13]=A[13],t[14]=A[14],t[15]=A[15],this}copyPosition(e){let t=this.elements,A=e.elements;return t[12]=A[12],t[13]=A[13],t[14]=A[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,A){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),A.setFromMatrixColumn(this,2),this}makeBasis(e,t,A){return this.set(e.x,t.x,A.x,0,e.y,t.y,A.y,0,e.z,t.z,A.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,A=e.elements,i=1/Xi.setFromMatrixColumn(e,0).length(),s=1/Xi.setFromMatrixColumn(e,1).length(),r=1/Xi.setFromMatrixColumn(e,2).length();return t[0]=A[0]*i,t[1]=A[1]*i,t[2]=A[2]*i,t[3]=0,t[4]=A[4]*s,t[5]=A[5]*s,t[6]=A[6]*s,t[7]=0,t[8]=A[8]*r,t[9]=A[9]*r,t[10]=A[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,A=e.x,i=e.y,s=e.z,r=Math.cos(A),o=Math.sin(A),a=Math.cos(i),l=Math.sin(i),c=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let h=r*c,u=r*f,g=o*c,w=o*f;t[0]=a*c,t[4]=-a*f,t[8]=l,t[1]=u+g*l,t[5]=h-w*l,t[9]=-o*a,t[2]=w-h*l,t[6]=g+u*l,t[10]=r*a}else if(e.order==="YXZ"){let h=a*c,u=a*f,g=l*c,w=l*f;t[0]=h+w*o,t[4]=g*o-u,t[8]=r*l,t[1]=r*f,t[5]=r*c,t[9]=-o,t[2]=u*o-g,t[6]=w+h*o,t[10]=r*a}else if(e.order==="ZXY"){let h=a*c,u=a*f,g=l*c,w=l*f;t[0]=h-w*o,t[4]=-r*f,t[8]=g+u*o,t[1]=u+g*o,t[5]=r*c,t[9]=w-h*o,t[2]=-r*l,t[6]=o,t[10]=r*a}else if(e.order==="ZYX"){let h=r*c,u=r*f,g=o*c,w=o*f;t[0]=a*c,t[4]=g*l-u,t[8]=h*l+w,t[1]=a*f,t[5]=w*l+h,t[9]=u*l-g,t[2]=-l,t[6]=o*a,t[10]=r*a}else if(e.order==="YZX"){let h=r*a,u=r*l,g=o*a,w=o*l;t[0]=a*c,t[4]=w-h*f,t[8]=g*f+u,t[1]=f,t[5]=r*c,t[9]=-o*c,t[2]=-l*c,t[6]=u*f+g,t[10]=h-w*f}else if(e.order==="XZY"){let h=r*a,u=r*l,g=o*a,w=o*l;t[0]=a*c,t[4]=-f,t[8]=l*c,t[1]=h*f+w,t[5]=r*c,t[9]=u*f-g,t[2]=g*f-u,t[6]=o*c,t[10]=w*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ku,e,Wu)}lookAt(e,t,A){let i=this.elements;return RA.subVectors(e,t),RA.lengthSq()===0&&(RA.z=1),RA.normalize(),kn.crossVectors(A,RA),kn.lengthSq()===0&&(Math.abs(A.z)===1?RA.x+=1e-4:RA.z+=1e-4,RA.normalize(),kn.crossVectors(A,RA)),kn.normalize(),Nr.crossVectors(RA,kn),i[0]=kn.x,i[4]=Nr.x,i[8]=RA.x,i[1]=kn.y,i[5]=Nr.y,i[9]=RA.y,i[2]=kn.z,i[6]=Nr.z,i[10]=RA.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let A=e.elements,i=t.elements,s=this.elements,r=A[0],o=A[4],a=A[8],l=A[12],c=A[1],f=A[5],h=A[9],u=A[13],g=A[2],w=A[6],p=A[10],d=A[14],Q=A[3],E=A[7],M=A[11],F=A[15],P=i[0],V=i[4],q=i[8],x=i[12],y=i[1],O=i[5],ne=i[9],re=i[13],ce=i[2],ue=i[6],de=i[10],Be=i[14],fe=i[3],We=i[7],Ve=i[11],it=i[15];return s[0]=r*P+o*y+a*ce+l*fe,s[4]=r*V+o*O+a*ue+l*We,s[8]=r*q+o*ne+a*de+l*Ve,s[12]=r*x+o*re+a*Be+l*it,s[1]=c*P+f*y+h*ce+u*fe,s[5]=c*V+f*O+h*ue+u*We,s[9]=c*q+f*ne+h*de+u*Ve,s[13]=c*x+f*re+h*Be+u*it,s[2]=g*P+w*y+p*ce+d*fe,s[6]=g*V+w*O+p*ue+d*We,s[10]=g*q+w*ne+p*de+d*Ve,s[14]=g*x+w*re+p*Be+d*it,s[3]=Q*P+E*y+M*ce+F*fe,s[7]=Q*V+E*O+M*ue+F*We,s[11]=Q*q+E*ne+M*de+F*Ve,s[15]=Q*x+E*re+M*Be+F*it,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],A=e[4],i=e[8],s=e[12],r=e[1],o=e[5],a=e[9],l=e[13],c=e[2],f=e[6],h=e[10],u=e[14],g=e[3],w=e[7],p=e[11],d=e[15];return g*(+s*a*f-i*l*f-s*o*h+A*l*h+i*o*u-A*a*u)+w*(+t*a*u-t*l*h+s*r*h-i*r*u+i*l*c-s*a*c)+p*(+t*l*f-t*o*u-s*r*f+A*r*u+s*o*c-A*l*c)+d*(-i*o*c-t*a*f+t*o*h+i*r*f-A*r*h+A*a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,A){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=A),this}invert(){let e=this.elements,t=e[0],A=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8],f=e[9],h=e[10],u=e[11],g=e[12],w=e[13],p=e[14],d=e[15],Q=f*p*l-w*h*l+w*a*u-o*p*u-f*a*d+o*h*d,E=g*h*l-c*p*l-g*a*u+r*p*u+c*a*d-r*h*d,M=c*w*l-g*f*l+g*o*u-r*w*u-c*o*d+r*f*d,F=g*f*a-c*w*a-g*o*h+r*w*h+c*o*p-r*f*p,P=t*Q+A*E+i*M+s*F;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/P;return e[0]=Q*V,e[1]=(w*h*s-f*p*s-w*i*u+A*p*u+f*i*d-A*h*d)*V,e[2]=(o*p*s-w*a*s+w*i*l-A*p*l-o*i*d+A*a*d)*V,e[3]=(f*a*s-o*h*s-f*i*l+A*h*l+o*i*u-A*a*u)*V,e[4]=E*V,e[5]=(c*p*s-g*h*s+g*i*u-t*p*u-c*i*d+t*h*d)*V,e[6]=(g*a*s-r*p*s-g*i*l+t*p*l+r*i*d-t*a*d)*V,e[7]=(r*h*s-c*a*s+c*i*l-t*h*l-r*i*u+t*a*u)*V,e[8]=M*V,e[9]=(g*f*s-c*w*s-g*A*u+t*w*u+c*A*d-t*f*d)*V,e[10]=(r*w*s-g*o*s+g*A*l-t*w*l-r*A*d+t*o*d)*V,e[11]=(c*o*s-r*f*s-c*A*l+t*f*l+r*A*u-t*o*u)*V,e[12]=F*V,e[13]=(c*w*i-g*f*i+g*A*h-t*w*h-c*A*p+t*f*p)*V,e[14]=(g*o*i-r*w*i-g*A*a+t*w*a+r*A*p-t*o*p)*V,e[15]=(r*f*i-c*o*i+c*A*a-t*f*a-r*A*h+t*o*h)*V,this}scale(e){let t=this.elements,A=e.x,i=e.y,s=e.z;return t[0]*=A,t[4]*=i,t[8]*=s,t[1]*=A,t[5]*=i,t[9]*=s,t[2]*=A,t[6]*=i,t[10]*=s,t[3]*=A,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],A=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,A,i))}makeTranslation(e,t,A){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,A,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),A=Math.sin(e);return this.set(1,0,0,0,0,t,-A,0,0,A,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),A=Math.sin(e);return this.set(t,0,A,0,0,1,0,0,-A,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),A=Math.sin(e);return this.set(t,-A,0,0,A,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let A=Math.cos(t),i=Math.sin(t),s=1-A,r=e.x,o=e.y,a=e.z,l=s*r,c=s*o;return this.set(l*r+A,l*o-i*a,l*a+i*o,0,l*o+i*a,c*o+A,c*a-i*r,0,l*a-i*o,c*a+i*r,s*a*a+A,0,0,0,0,1),this}makeScale(e,t,A){return this.set(e,0,0,0,0,t,0,0,0,0,A,0,0,0,0,1),this}makeShear(e,t,A,i,s,r){return this.set(1,A,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,A){let i=this.elements,s=t._x,r=t._y,o=t._z,a=t._w,l=s+s,c=r+r,f=o+o,h=s*l,u=s*c,g=s*f,w=r*c,p=r*f,d=o*f,Q=a*l,E=a*c,M=a*f,F=A.x,P=A.y,V=A.z;return i[0]=(1-(w+d))*F,i[1]=(u+M)*F,i[2]=(g-E)*F,i[3]=0,i[4]=(u-M)*P,i[5]=(1-(h+d))*P,i[6]=(p+Q)*P,i[7]=0,i[8]=(g+E)*V,i[9]=(p-Q)*V,i[10]=(1-(h+w))*V,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,A){let i=this.elements,s=Xi.set(i[0],i[1],i[2]).length(),r=Xi.set(i[4],i[5],i[6]).length(),o=Xi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],$A.copy(this);let l=1/s,c=1/r,f=1/o;return $A.elements[0]*=l,$A.elements[1]*=l,$A.elements[2]*=l,$A.elements[4]*=c,$A.elements[5]*=c,$A.elements[6]*=c,$A.elements[8]*=f,$A.elements[9]*=f,$A.elements[10]*=f,t.setFromRotationMatrix($A),A.x=s,A.y=r,A.z=o,this}makePerspective(e,t,A,i,s,r,o=An,a=!1){let l=this.elements,c=2*s/(t-e),f=2*s/(A-i),h=(t+e)/(t-e),u=(A+i)/(A-i),g,w;if(a)g=s/(r-s),w=r*s/(r-s);else if(o===An)g=-(r+s)/(r-s),w=-2*r*s/(r-s);else if(o===ks)g=-r/(r-s),w=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=w,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,A,i,s,r,o=An,a=!1){let l=this.elements,c=2/(t-e),f=2/(A-i),h=-(t+e)/(t-e),u=-(A+i)/(A-i),g,w;if(a)g=1/(r-s),w=r/(r-s);else if(o===An)g=-2/(r-s),w=-(r+s)/(r-s);else if(o===ks)g=-1/(r-s),w=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=g,l[14]=w,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,A=e.elements;for(let i=0;i<16;i++)if(t[i]!==A[i])return!1;return!0}fromArray(e,t=0){for(let A=0;A<16;A++)this.elements[A]=e[A+t];return this}toArray(e=[],t=0){let A=this.elements;return e[t]=A[0],e[t+1]=A[1],e[t+2]=A[2],e[t+3]=A[3],e[t+4]=A[4],e[t+5]=A[5],e[t+6]=A[6],e[t+7]=A[7],e[t+8]=A[8],e[t+9]=A[9],e[t+10]=A[10],e[t+11]=A[11],e[t+12]=A[12],e[t+13]=A[13],e[t+14]=A[14],e[t+15]=A[15],e}},Xi=new Y,$A=new Ot,ku=new Y(0,0,0),Wu=new Y(1,1,1),kn=new Y,Nr=new Y,RA=new Y,Yc=new Ot,Hc=new Sn,nn=class n{constructor(e=0,t=0,A=0,i=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=A,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,A,i=this._order){return this._x=e,this._y=t,this._z=A,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,A=!0){let i=e.elements,s=i[0],r=i[4],o=i[8],a=i[1],l=i[5],c=i[9],f=i[2],h=i[6],u=i[10];switch(t){case"XYZ":this._y=Math.asin(yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,u),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(a,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(a,s));break;case"ZYX":this._y=Math.asin(-yt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,u),this._z=Math.atan2(a,s)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-yt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-c,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,A===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,A){return Yc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yc,t,A)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hc.setFromEuler(this),this.setFromQuaternion(Hc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};nn.DEFAULT_ORDER="XYZ";var is=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Vu=0,Jc=new Y,Yi=new Sn,In=new Ot,zr=new Y,Ts=new Y,Ou=new Y,Xu=new Sn,qc=new Y(1,0,0),Gc=new Y(0,1,0),Zc=new Y(0,0,1),jc={type:"added"},Yu={type:"removed"},Hi={type:"childadded",child:null},Al={type:"childremoved",child:null},uA=class n extends Cn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vu++}),this.uuid=ln(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new Y,t=new nn,A=new Sn,i=new Y(1,1,1);function s(){A.setFromEuler(t,!1)}function r(){t.setFromQuaternion(A,void 0,!1)}t._onChange(s),A._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:A},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ot},normalMatrix:{value:new xt}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new is,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Yi.setFromAxisAngle(e,t),this.quaternion.multiply(Yi),this}rotateOnWorldAxis(e,t){return Yi.setFromAxisAngle(e,t),this.quaternion.premultiply(Yi),this}rotateX(e){return this.rotateOnAxis(qc,e)}rotateY(e){return this.rotateOnAxis(Gc,e)}rotateZ(e){return this.rotateOnAxis(Zc,e)}translateOnAxis(e,t){return Jc.copy(e).applyQuaternion(this.quaternion),this.position.add(Jc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qc,e)}translateY(e){return this.translateOnAxis(Gc,e)}translateZ(e){return this.translateOnAxis(Zc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(e,t,A){e.isVector3?zr.copy(e):zr.set(e,t,A);let i=this.parent;this.updateWorldMatrix(!0,!1),Ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?In.lookAt(Ts,zr,this.up):In.lookAt(zr,Ts,this.up),this.quaternion.setFromRotationMatrix(In),i&&(In.extractRotation(i.matrixWorld),Yi.setFromRotationMatrix(In),this.quaternion.premultiply(Yi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jc),Hi.child=e,this.dispatchEvent(Hi),Hi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let A=0;A<arguments.length;A++)this.remove(arguments[A]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Yu),Al.child=e,this.dispatchEvent(Al),Al.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),In.multiply(e.parent.matrixWorld)),e.applyMatrix4(In),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jc),Hi.child=e,this.dispatchEvent(Hi),Hi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let A=0,i=this.children.length;A<i;A++){let r=this.children[A].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,A=[]){this[e]===t&&A.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,A);return A}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,e,Ou),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,Xu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let A=0,i=t.length;A<i;A++)t[A].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let A=0,i=t.length;A<i;A++)t[A].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let A=0,i=t.length;A<i;A++)t[A].updateMatrixWorld(e)}updateWorldMatrix(e,t){let A=this.parent;if(e===!0&&A!==null&&A.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",A={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},A.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,a){return o[a.uuid]===void 0&&(o[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let a=o.shapes;if(Array.isArray(a))for(let l=0,c=a.length;l<c;l++){let f=a[l];s(e.shapes,f)}else s(e.shapes,a)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let a=0,l=this.material.length;a<l;a++)o.push(s(e.materials,this.material[a]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let a=this.animations[o];i.animations.push(s(e.animations,a))}}if(t){let o=r(e.geometries),a=r(e.materials),l=r(e.textures),c=r(e.images),f=r(e.shapes),h=r(e.skeletons),u=r(e.animations),g=r(e.nodes);o.length>0&&(A.geometries=o),a.length>0&&(A.materials=a),l.length>0&&(A.textures=l),c.length>0&&(A.images=c),f.length>0&&(A.shapes=f),h.length>0&&(A.skeletons=h),u.length>0&&(A.animations=u),g.length>0&&(A.nodes=g)}return A.object=i,A;function r(o){let a=[];for(let l in o){let c=o[l];delete c.metadata,a.push(c)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let A=0;A<e.children.length;A++){let i=e.children[A];this.add(i.clone())}return this}};uA.DEFAULT_UP=new Y(0,1,0);uA.DEFAULT_MATRIX_AUTO_UPDATE=!0;uA.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var en=new Y,En=new Y,nl=new Y,yn=new Y,Ji=new Y,qi=new Y,Kc=new Y,il=new Y,sl=new Y,rl=new Y,ol=new zt,al=new zt,ll=new zt,On=class n{constructor(e=new Y,t=new Y,A=new Y){this.a=e,this.b=t,this.c=A}static getNormal(e,t,A,i){i.subVectors(A,t),en.subVectors(e,t),i.cross(en);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,A,i,s){en.subVectors(i,t),En.subVectors(A,t),nl.subVectors(e,t);let r=en.dot(en),o=en.dot(En),a=en.dot(nl),l=En.dot(En),c=En.dot(nl),f=r*l-o*o;if(f===0)return s.set(0,0,0),null;let h=1/f,u=(l*a-o*c)*h,g=(r*c-o*a)*h;return s.set(1-u-g,g,u)}static containsPoint(e,t,A,i){return this.getBarycoord(e,t,A,i,yn)===null?!1:yn.x>=0&&yn.y>=0&&yn.x+yn.y<=1}static getInterpolation(e,t,A,i,s,r,o,a){return this.getBarycoord(e,t,A,i,yn)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(s,yn.x),a.addScaledVector(r,yn.y),a.addScaledVector(o,yn.z),a)}static getInterpolatedAttribute(e,t,A,i,s,r){return ol.setScalar(0),al.setScalar(0),ll.setScalar(0),ol.fromBufferAttribute(e,t),al.fromBufferAttribute(e,A),ll.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(ol,s.x),r.addScaledVector(al,s.y),r.addScaledVector(ll,s.z),r}static isFrontFacing(e,t,A,i){return en.subVectors(A,t),En.subVectors(e,t),en.cross(En).dot(i)<0}set(e,t,A){return this.a.copy(e),this.b.copy(t),this.c.copy(A),this}setFromPointsAndIndices(e,t,A,i){return this.a.copy(e[t]),this.b.copy(e[A]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,A,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,A),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return en.subVectors(this.c,this.b),En.subVectors(this.a,this.b),en.cross(En).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,A,i,s){return n.getInterpolation(e,this.a,this.b,this.c,t,A,i,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let A=this.a,i=this.b,s=this.c,r,o;Ji.subVectors(i,A),qi.subVectors(s,A),il.subVectors(e,A);let a=Ji.dot(il),l=qi.dot(il);if(a<=0&&l<=0)return t.copy(A);sl.subVectors(e,i);let c=Ji.dot(sl),f=qi.dot(sl);if(c>=0&&f<=c)return t.copy(i);let h=a*f-c*l;if(h<=0&&a>=0&&c<=0)return r=a/(a-c),t.copy(A).addScaledVector(Ji,r);rl.subVectors(e,s);let u=Ji.dot(rl),g=qi.dot(rl);if(g>=0&&u<=g)return t.copy(s);let w=u*l-a*g;if(w<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(A).addScaledVector(qi,o);let p=c*g-u*f;if(p<=0&&f-c>=0&&u-g>=0)return Kc.subVectors(s,i),o=(f-c)/(f-c+(u-g)),t.copy(i).addScaledVector(Kc,o);let d=1/(p+w+h);return r=w*d,o=h*d,t.copy(A).addScaledVector(Ji,r).addScaledVector(qi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},nh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},kr={h:0,s:0,l:0};function cl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ct=class{constructor(e,t,A){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,A)}set(e,t,A){if(t===void 0&&A===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,A);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=IA){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ft.colorSpaceToWorking(this,t),this}setRGB(e,t,A,i=Ft.workingColorSpace){return this.r=e,this.g=t,this.b=A,Ft.colorSpaceToWorking(this,i),this}setHSL(e,t,A,i=Ft.workingColorSpace){if(e=Hl(e,1),t=yt(t,0,1),A=yt(A,0,1),t===0)this.r=this.g=this.b=A;else{let s=A<=.5?A*(1+t):A+t-A*t,r=2*A-s;this.r=cl(r,s,e+1/3),this.g=cl(r,s,e),this.b=cl(r,s,e-1/3)}return Ft.colorSpaceToWorking(this,i),this}setStyle(e,t=IA){function A(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return A(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return A(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return A(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=IA){let A=nh[e.toLowerCase()];return A!==void 0?this.setHex(A,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bn(e.r),this.g=bn(e.g),this.b=bn(e.b),this}copyLinearToSRGB(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=IA){return Ft.workingToColorSpace(fA.copy(this),e),Math.round(yt(fA.r*255,0,255))*65536+Math.round(yt(fA.g*255,0,255))*256+Math.round(yt(fA.b*255,0,255))}getHexString(e=IA){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ft.workingColorSpace){Ft.workingToColorSpace(fA.copy(this),t);let A=fA.r,i=fA.g,s=fA.b,r=Math.max(A,i,s),o=Math.min(A,i,s),a,l,c=(o+r)/2;if(o===r)a=0,l=0;else{let f=r-o;switch(l=c<=.5?f/(r+o):f/(2-r-o),r){case A:a=(i-s)/f+(i<s?6:0);break;case i:a=(s-A)/f+2;break;case s:a=(A-i)/f+4;break}a/=6}return e.h=a,e.s=l,e.l=c,e}getRGB(e,t=Ft.workingColorSpace){return Ft.workingToColorSpace(fA.copy(this),t),e.r=fA.r,e.g=fA.g,e.b=fA.b,e}getStyle(e=IA){Ft.workingToColorSpace(fA.copy(this),e);let t=fA.r,A=fA.g,i=fA.b;return e!==IA?`color(${e} ${t.toFixed(3)} ${A.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(A*255)},${Math.round(i*255)})`}offsetHSL(e,t,A){return this.getHSL(Wn),this.setHSL(Wn.h+e,Wn.s+t,Wn.l+A)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,A){return this.r=e.r+(t.r-e.r)*A,this.g=e.g+(t.g-e.g)*A,this.b=e.b+(t.b-e.b)*A,this}lerpHSL(e,t){this.getHSL(Wn),e.getHSL(kr);let A=Us(Wn.h,kr.h,t),i=Us(Wn.s,kr.s,t),s=Us(Wn.l,kr.l,t);return this.setHSL(A,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,A=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*A+s[6]*i,this.g=s[1]*t+s[4]*A+s[7]*i,this.b=s[2]*t+s[5]*A+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fA=new Ct;Ct.NAMES=nh;var Hu=0,Hn=class extends Cn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hu++}),this.uuid=ln(),this.name="",this.type="Material",this.blending=fi,this.side=xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=to,this.blendDst=Ao,this.blendEquation=Yn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=hi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=El,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=li,this.stencilZFail=li,this.stencilZPass=li,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let A=e[t];if(A===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(A):i&&i.isVector3&&A&&A.isVector3?i.copy(A):this[t]=A}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let A={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};A.uuid=this.uuid,A.type=this.type,this.name!==""&&(A.name=this.name),this.color&&this.color.isColor&&(A.color=this.color.getHex()),this.roughness!==void 0&&(A.roughness=this.roughness),this.metalness!==void 0&&(A.metalness=this.metalness),this.sheen!==void 0&&(A.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(A.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(A.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(A.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(A.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(A.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(A.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(A.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(A.shininess=this.shininess),this.clearcoat!==void 0&&(A.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(A.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(A.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(A.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(A.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,A.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(A.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(A.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(A.dispersion=this.dispersion),this.iridescence!==void 0&&(A.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(A.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(A.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(A.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(A.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(A.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(A.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(A.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(A.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(A.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(A.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(A.lightMap=this.lightMap.toJSON(e).uuid,A.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(A.aoMap=this.aoMap.toJSON(e).uuid,A.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(A.bumpMap=this.bumpMap.toJSON(e).uuid,A.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(A.normalMap=this.normalMap.toJSON(e).uuid,A.normalMapType=this.normalMapType,A.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(A.displacementMap=this.displacementMap.toJSON(e).uuid,A.displacementScale=this.displacementScale,A.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(A.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(A.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(A.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(A.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(A.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(A.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(A.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(A.combine=this.combine)),this.envMapRotation!==void 0&&(A.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(A.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(A.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(A.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(A.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(A.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(A.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(A.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(A.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(A.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(A.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(A.size=this.size),this.shadowSide!==null&&(A.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(A.sizeAttenuation=this.sizeAttenuation),this.blending!==fi&&(A.blending=this.blending),this.side!==xn&&(A.side=this.side),this.vertexColors===!0&&(A.vertexColors=!0),this.opacity<1&&(A.opacity=this.opacity),this.transparent===!0&&(A.transparent=!0),this.blendSrc!==to&&(A.blendSrc=this.blendSrc),this.blendDst!==Ao&&(A.blendDst=this.blendDst),this.blendEquation!==Yn&&(A.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(A.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(A.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(A.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(A.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(A.blendAlpha=this.blendAlpha),this.depthFunc!==hi&&(A.depthFunc=this.depthFunc),this.depthTest===!1&&(A.depthTest=this.depthTest),this.depthWrite===!1&&(A.depthWrite=this.depthWrite),this.colorWrite===!1&&(A.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(A.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==El&&(A.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(A.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(A.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==li&&(A.stencilFail=this.stencilFail),this.stencilZFail!==li&&(A.stencilZFail=this.stencilZFail),this.stencilZPass!==li&&(A.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(A.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(A.rotation=this.rotation),this.polygonOffset===!0&&(A.polygonOffset=!0),this.polygonOffsetFactor!==0&&(A.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(A.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(A.linewidth=this.linewidth),this.dashSize!==void 0&&(A.dashSize=this.dashSize),this.gapSize!==void 0&&(A.gapSize=this.gapSize),this.scale!==void 0&&(A.scale=this.scale),this.dithering===!0&&(A.dithering=!0),this.alphaTest>0&&(A.alphaTest=this.alphaTest),this.alphaHash===!0&&(A.alphaHash=!0),this.alphaToCoverage===!0&&(A.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(A.premultipliedAlpha=!0),this.forceSinglePass===!0&&(A.forceSinglePass=!0),this.wireframe===!0&&(A.wireframe=!0),this.wireframeLinewidth>1&&(A.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(A.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(A.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(A.flatShading=!0),this.visible===!1&&(A.visible=!1),this.toneMapped===!1&&(A.toneMapped=!1),this.fog===!1&&(A.fog=!1),Object.keys(this.userData).length>0&&(A.userData=this.userData);function i(s){let r=[];for(let o in s){let a=s[o];delete a.metadata,r.push(a)}return r}if(t){let s=i(e.textures),r=i(e.images);s.length>0&&(A.textures=s),r.length>0&&(A.images=r)}return A}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,A=null;if(t!==null){let i=t.length;A=new Array(i);for(let s=0;s!==i;++s)A[s]=t[s].clone()}return this.clippingPlanes=A,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},FA=class extends Hn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=zo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var _t=new Y,Wr=new Fe,Ju=0,qt=class{constructor(e,t,A=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ju++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=A,this.usage=ro,this.updateRanges=[],this.gpuType=un,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,A){e*=this.itemSize,A*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[A+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,A=this.count;t<A;t++)Wr.fromBufferAttribute(this,t),Wr.applyMatrix3(e),this.setXY(t,Wr.x,Wr.y);else if(this.itemSize===3)for(let t=0,A=this.count;t<A;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix3(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyMatrix4(e){for(let t=0,A=this.count;t<A;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix4(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyNormalMatrix(e){for(let t=0,A=this.count;t<A;t++)_t.fromBufferAttribute(this,t),_t.applyNormalMatrix(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}transformDirection(e){for(let t=0,A=this.count;t<A;t++)_t.fromBufferAttribute(this,t),_t.transformDirection(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let A=this.array[e*this.itemSize+t];return this.normalized&&(A=tn(A,this.array)),A}setComponent(e,t,A){return this.normalized&&(A=Lt(A,this.array)),this.array[e*this.itemSize+t]=A,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=tn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=tn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=tn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=tn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,A){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),A=Lt(A,this.array)),this.array[e+0]=t,this.array[e+1]=A,this}setXYZ(e,t,A,i){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),A=Lt(A,this.array),i=Lt(i,this.array)),this.array[e+0]=t,this.array[e+1]=A,this.array[e+2]=i,this}setXYZW(e,t,A,i,s){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),A=Lt(A,this.array),i=Lt(i,this.array),s=Lt(s,this.array)),this.array[e+0]=t,this.array[e+1]=A,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ro&&(e.usage=this.usage),e}};var Xs=class extends qt{constructor(e,t,A){super(new Uint16Array(e),t,A)}};var Ys=class extends qt{constructor(e,t,A){super(new Uint32Array(e),t,A)}};var Bt=class extends qt{constructor(e,t,A){super(new Float32Array(e),t,A)}},qu=0,YA=new Ot,fl=new uA,Gi=new Y,DA=new UA,Ps=new UA,AA=new Y,Jt=class n extends Cn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=ln(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Jl(e)?Ys:Xs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,A=0){this.groups.push({start:e,count:t,materialIndex:A})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let A=this.attributes.normal;if(A!==void 0){let s=new xt().getNormalMatrix(e);A.applyNormalMatrix(s),A.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return YA.makeRotationFromQuaternion(e),this.applyMatrix4(YA),this}rotateX(e){return YA.makeRotationX(e),this.applyMatrix4(YA),this}rotateY(e){return YA.makeRotationY(e),this.applyMatrix4(YA),this}rotateZ(e){return YA.makeRotationZ(e),this.applyMatrix4(YA),this}translate(e,t,A){return YA.makeTranslation(e,t,A),this.applyMatrix4(YA),this}scale(e,t,A){return YA.makeScale(e,t,A),this.applyMatrix4(YA),this}lookAt(e){return fl.lookAt(e),fl.updateMatrix(),this.applyMatrix4(fl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gi).negate(),this.translate(Gi.x,Gi.y,Gi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let A=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];A.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Bt(A,3))}else{let A=Math.min(e.length,t.count);for(let i=0;i<A;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new UA);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let A=0,i=t.length;A<i;A++){let s=t[A];DA.setFromBufferAttribute(s),this.morphTargetsRelative?(AA.addVectors(this.boundingBox.min,DA.min),this.boundingBox.expandByPoint(AA),AA.addVectors(this.boundingBox.max,DA.max),this.boundingBox.expandByPoint(AA)):(this.boundingBox.expandByPoint(DA.min),this.boundingBox.expandByPoint(DA.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){let A=this.boundingSphere.center;if(DA.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let o=t[s];Ps.setFromBufferAttribute(o),this.morphTargetsRelative?(AA.addVectors(DA.min,Ps.min),DA.expandByPoint(AA),AA.addVectors(DA.max,Ps.max),DA.expandByPoint(AA)):(DA.expandByPoint(Ps.min),DA.expandByPoint(Ps.max))}DA.getCenter(A);let i=0;for(let s=0,r=e.count;s<r;s++)AA.fromBufferAttribute(e,s),i=Math.max(i,A.distanceToSquared(AA));if(t)for(let s=0,r=t.length;s<r;s++){let o=t[s],a=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++)AA.fromBufferAttribute(o,l),a&&(Gi.fromBufferAttribute(e,l),AA.add(Gi)),i=Math.max(i,A.distanceToSquared(AA))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let A=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qt(new Float32Array(4*A.count),4));let r=this.getAttribute("tangent"),o=[],a=[];for(let q=0;q<A.count;q++)o[q]=new Y,a[q]=new Y;let l=new Y,c=new Y,f=new Y,h=new Fe,u=new Fe,g=new Fe,w=new Y,p=new Y;function d(q,x,y){l.fromBufferAttribute(A,q),c.fromBufferAttribute(A,x),f.fromBufferAttribute(A,y),h.fromBufferAttribute(s,q),u.fromBufferAttribute(s,x),g.fromBufferAttribute(s,y),c.sub(l),f.sub(l),u.sub(h),g.sub(h);let O=1/(u.x*g.y-g.x*u.y);isFinite(O)&&(w.copy(c).multiplyScalar(g.y).addScaledVector(f,-u.y).multiplyScalar(O),p.copy(f).multiplyScalar(u.x).addScaledVector(c,-g.x).multiplyScalar(O),o[q].add(w),o[x].add(w),o[y].add(w),a[q].add(p),a[x].add(p),a[y].add(p))}let Q=this.groups;Q.length===0&&(Q=[{start:0,count:e.count}]);for(let q=0,x=Q.length;q<x;++q){let y=Q[q],O=y.start,ne=y.count;for(let re=O,ce=O+ne;re<ce;re+=3)d(e.getX(re+0),e.getX(re+1),e.getX(re+2))}let E=new Y,M=new Y,F=new Y,P=new Y;function V(q){F.fromBufferAttribute(i,q),P.copy(F);let x=o[q];E.copy(x),E.sub(F.multiplyScalar(F.dot(x))).normalize(),M.crossVectors(P,x);let O=M.dot(a[q])<0?-1:1;r.setXYZW(q,E.x,E.y,E.z,O)}for(let q=0,x=Q.length;q<x;++q){let y=Q[q],O=y.start,ne=y.count;for(let re=O,ce=O+ne;re<ce;re+=3)V(e.getX(re+0)),V(e.getX(re+1)),V(e.getX(re+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let A=this.getAttribute("normal");if(A===void 0)A=new qt(new Float32Array(t.count*3),3),this.setAttribute("normal",A);else for(let h=0,u=A.count;h<u;h++)A.setXYZ(h,0,0,0);let i=new Y,s=new Y,r=new Y,o=new Y,a=new Y,l=new Y,c=new Y,f=new Y;if(e)for(let h=0,u=e.count;h<u;h+=3){let g=e.getX(h+0),w=e.getX(h+1),p=e.getX(h+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,w),r.fromBufferAttribute(t,p),c.subVectors(r,s),f.subVectors(i,s),c.cross(f),o.fromBufferAttribute(A,g),a.fromBufferAttribute(A,w),l.fromBufferAttribute(A,p),o.add(c),a.add(c),l.add(c),A.setXYZ(g,o.x,o.y,o.z),A.setXYZ(w,a.x,a.y,a.z),A.setXYZ(p,l.x,l.y,l.z)}else for(let h=0,u=t.count;h<u;h+=3)i.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),r.fromBufferAttribute(t,h+2),c.subVectors(r,s),f.subVectors(i,s),c.cross(f),A.setXYZ(h+0,c.x,c.y,c.z),A.setXYZ(h+1,c.x,c.y,c.z),A.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),A.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,A=e.count;t<A;t++)AA.fromBufferAttribute(e,t),AA.normalize(),e.setXYZ(t,AA.x,AA.y,AA.z)}toNonIndexed(){function e(o,a){let l=o.array,c=o.itemSize,f=o.normalized,h=new l.constructor(a.length*c),u=0,g=0;for(let w=0,p=a.length;w<p;w++){o.isInterleavedBufferAttribute?u=a[w]*o.data.stride+o.offset:u=a[w]*c;for(let d=0;d<c;d++)h[g++]=l[u++]}return new qt(h,c,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,A=this.index.array,i=this.attributes;for(let o in i){let a=i[o],l=e(a,A);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let a=[],l=s[o];for(let c=0,f=l.length;c<f;c++){let h=l[c],u=e(h,A);a.push(u)}t.morphAttributes[o]=a}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,a=r.length;o<a;o++){let l=r[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let a=this.parameters;for(let l in a)a[l]!==void 0&&(e[l]=a[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let A=this.attributes;for(let a in A){let l=A[a];e.data.attributes[a]=l.toJSON(e.data)}let i={},s=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],c=[];for(let f=0,h=l.length;f<h;f++){let u=l[f];c.push(u.toJSON(e.data))}c.length>0&&(i[a]=c,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let A=e.index;A!==null&&this.setIndex(A.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],f=s[l];for(let h=0,u=f.length;h<u;h++)c.push(f[h].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let f=r[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},_c=new Ot,oi=new Os,Vr=new cn,$c=new Y,Or=new Y,Xr=new Y,Yr=new Y,hl=new Y,Hr=new Y,ef=new Y,Jr=new Y,Xt=class extends uA{constructor(e=new Jt,t=new FA){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,A=Object.keys(t);if(A.length>0){let i=t[A[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let A=this.geometry,i=A.attributes.position,s=A.morphAttributes.position,r=A.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){Hr.set(0,0,0);for(let a=0,l=s.length;a<l;a++){let c=o[a],f=s[a];c!==0&&(hl.fromBufferAttribute(f,e),r?Hr.addScaledVector(hl,c):Hr.addScaledVector(hl.sub(t),c))}t.add(Hr)}return t}raycast(e,t){let A=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(A.boundingSphere===null&&A.computeBoundingSphere(),Vr.copy(A.boundingSphere),Vr.applyMatrix4(s),oi.copy(e.ray).recast(e.near),!(Vr.containsPoint(oi.origin)===!1&&(oi.intersectSphere(Vr,$c)===null||oi.origin.distanceToSquared($c)>(e.far-e.near)**2))&&(_c.copy(s).invert(),oi.copy(e.ray).applyMatrix4(_c),!(A.boundingBox!==null&&oi.intersectsBox(A.boundingBox)===!1)&&this._computeIntersections(e,t,oi)))}_computeIntersections(e,t,A){let i,s=this.geometry,r=this.material,o=s.index,a=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,f=s.attributes.normal,h=s.groups,u=s.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,w=h.length;g<w;g++){let p=h[g],d=r[p.materialIndex],Q=Math.max(p.start,u.start),E=Math.min(o.count,Math.min(p.start+p.count,u.start+u.count));for(let M=Q,F=E;M<F;M+=3){let P=o.getX(M),V=o.getX(M+1),q=o.getX(M+2);i=qr(this,d,e,A,l,c,f,P,V,q),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,u.start),w=Math.min(o.count,u.start+u.count);for(let p=g,d=w;p<d;p+=3){let Q=o.getX(p),E=o.getX(p+1),M=o.getX(p+2);i=qr(this,r,e,A,l,c,f,Q,E,M),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(a!==void 0)if(Array.isArray(r))for(let g=0,w=h.length;g<w;g++){let p=h[g],d=r[p.materialIndex],Q=Math.max(p.start,u.start),E=Math.min(a.count,Math.min(p.start+p.count,u.start+u.count));for(let M=Q,F=E;M<F;M+=3){let P=M,V=M+1,q=M+2;i=qr(this,d,e,A,l,c,f,P,V,q),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,u.start),w=Math.min(a.count,u.start+u.count);for(let p=g,d=w;p<d;p+=3){let Q=p,E=p+1,M=p+2;i=qr(this,r,e,A,l,c,f,Q,E,M),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}};function Gu(n,e,t,A,i,s,r,o){let a;if(e.side===EA?a=A.intersectTriangle(r,s,i,!0,o):a=A.intersectTriangle(i,s,r,e.side===xn,o),a===null)return null;Jr.copy(o),Jr.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Jr);return l<t.near||l>t.far?null:{distance:l,point:Jr.clone(),object:n}}function qr(n,e,t,A,i,s,r,o,a,l){n.getVertexPosition(o,Or),n.getVertexPosition(a,Xr),n.getVertexPosition(l,Yr);let c=Gu(n,e,t,A,Or,Xr,Yr,ef);if(c){let f=new Y;On.getBarycoord(ef,Or,Xr,Yr,f),i&&(c.uv=On.getInterpolatedAttribute(i,o,a,l,f,new Fe)),s&&(c.uv1=On.getInterpolatedAttribute(s,o,a,l,f,new Fe)),r&&(c.normal=On.getInterpolatedAttribute(r,o,a,l,f,new Y),c.normal.dot(A.direction)>0&&c.normal.multiplyScalar(-1));let h={a:o,b:a,c:l,normal:new Y,materialIndex:0};On.getNormal(Or,Xr,Yr,h.normal),c.face=h,c.barycoord=f}return c}var fn=class n extends Jt{constructor(e=1,t=1,A=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:A,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let a=[],l=[],c=[],f=[],h=0,u=0;g("z","y","x",-1,-1,A,t,e,r,s,0),g("z","y","x",1,-1,A,t,-e,r,s,1),g("x","z","y",1,1,e,A,t,i,r,2),g("x","z","y",1,-1,e,A,-t,i,r,3),g("x","y","z",1,-1,e,t,A,i,s,4),g("x","y","z",-1,-1,e,t,-A,i,s,5),this.setIndex(a),this.setAttribute("position",new Bt(l,3)),this.setAttribute("normal",new Bt(c,3)),this.setAttribute("uv",new Bt(f,2));function g(w,p,d,Q,E,M,F,P,V,q,x){let y=M/V,O=F/q,ne=M/2,re=F/2,ce=P/2,ue=V+1,de=q+1,Be=0,fe=0,We=new Y;for(let Ve=0;Ve<de;Ve++){let it=Ve*O-re;for(let wt=0;wt<ue;wt++){let vt=wt*y-ne;We[w]=vt*Q,We[p]=it*E,We[d]=ce,l.push(We.x,We.y,We.z),We[w]=0,We[p]=0,We[d]=P>0?1:-1,c.push(We.x,We.y,We.z),f.push(wt/V),f.push(1-Ve/q),Be+=1}}for(let Ve=0;Ve<q;Ve++)for(let it=0;it<V;it++){let wt=h+it+ue*Ve,vt=h+it+ue*(Ve+1),pt=h+(it+1)+ue*(Ve+1),pe=h+(it+1)+ue*Ve;a.push(wt,vt,pe),a.push(vt,pt,pe),fe+=6}o.addGroup(u,fe,x),u+=fe,h+=Be}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Qi(n){let e={};for(let t in n){e[t]={};for(let A in n[t]){let i=n[t][A];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][A]=null):e[t][A]=i.clone():Array.isArray(i)?e[t][A]=i.slice():e[t][A]=i}}return e}function dA(n){let e={};for(let t=0;t<n.length;t++){let A=Qi(n[t]);for(let i in A)e[i]=A[i]}return e}function Zu(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ql(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ft.workingColorSpace}var Mr={clone:Qi,merge:dA},ju=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ku=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$t=class extends Hn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ju,this.fragmentShader=Ku,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qi(e.uniforms),this.uniformsGroups=Zu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let A={};for(let i in this.extensions)this.extensions[i]===!0&&(A[i]=!0);return Object.keys(A).length>0&&(t.extensions=A),t}},Hs=class extends uA{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ot,this.projectionMatrix=new Ot,this.projectionMatrixInverse=new Ot,this.coordinateSystem=An,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Vn=new Y,tf=new Fe,Af=new Fe,hA=class extends Hs{constructor(e=50,t=1,A=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=A,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ts*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ds*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ts*2*Math.atan(Math.tan(Ds*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,A){Vn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vn.x,Vn.y).multiplyScalar(-e/Vn.z),Vn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),A.set(Vn.x,Vn.y).multiplyScalar(-e/Vn.z)}getViewSize(e,t){return this.getViewBounds(e,tf,Af),t.subVectors(Af,tf)}setViewOffset(e,t,A,i,s,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=A,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ds*.5*this.fov)/this.zoom,A=2*t,i=this.aspect*A,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let a=r.fullWidth,l=r.fullHeight;s+=r.offsetX*i/a,t-=r.offsetY*A/l,i*=r.width/a,A*=r.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-A,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Zi=-90,ji=1,co=class extends uA{constructor(e,t,A){super(),this.type="CubeCamera",this.renderTarget=A,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new hA(Zi,ji,e,t);i.layers=this.layers,this.add(i);let s=new hA(Zi,ji,e,t);s.layers=this.layers,this.add(s);let r=new hA(Zi,ji,e,t);r.layers=this.layers,this.add(r);let o=new hA(Zi,ji,e,t);o.layers=this.layers,this.add(o);let a=new hA(Zi,ji,e,t);a.layers=this.layers,this.add(a);let l=new hA(Zi,ji,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[A,i,s,r,o,a]=t;for(let l of t)this.remove(l);if(e===An)A.up.set(0,1,0),A.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===ks)A.up.set(0,-1,0),A.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:A,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,r,o,a,l,c]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let w=A.texture.generateMipmaps;A.texture.generateMipmaps=!1,e.setRenderTarget(A,0,i),e.render(t,s),e.setRenderTarget(A,1,i),e.render(t,r),e.setRenderTarget(A,2,i),e.render(t,o),e.setRenderTarget(A,3,i),e.render(t,a),e.setRenderTarget(A,4,i),e.render(t,l),A.texture.generateMipmaps=w,e.setRenderTarget(A,5,i),e.render(t,c),e.setRenderTarget(f,h,u),e.xr.enabled=g,A.texture.needsPMREMUpdate=!0}},Js=class extends CA{constructor(e=[],t=Ei,A,i,s,r,o,a,l,c){super(e,t,A,i,s,r,o,a,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fo=class extends SA{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let A={width:e,height:e,depth:1},i=[A,A,A,A,A,A];this.texture=new Js(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let A={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new fn(5,5,5),s=new $t({name:"CubemapFromEquirect",uniforms:Qi(A.uniforms),vertexShader:A.vertexShader,fragmentShader:A.fragmentShader,side:EA,blending:sn});s.uniforms.tEquirect.value=t;let r=new Xt(i,s),o=t.minFilter;return t.minFilter===jn&&(t.minFilter=xA),new co(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,A=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,A,i);e.setRenderTarget(s)}},Qn=class extends uA{constructor(){super(),this.isGroup=!0,this.type="Group"}},_u={type:"move"},ss=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let A of e.hand.values())this._getHandJoint(t,A)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,A){let i=null,s=null,r=null,o=this._targetRay,a=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let w of e.hand.values()){let p=t.getJointPose(w,A),d=this._getHandJoint(l,w);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let c=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=c.position.distanceTo(f.position),u=.02,g=.005;l.inputState.pinching&&h>u+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=u-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,A),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,A),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_u)))}return o!==null&&(o.visible=i!==null),a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let A=new Qn;A.matrixAutoUpdate=!1,A.visible=!1,e.joints[t.jointName]=A,e.add(A)}return e.joints[t.jointName]}};var Jn=class extends uA{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nn,this.environmentIntensity=1,this.environmentRotation=new nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},qs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ro,this.updateRanges=[],this.version=0,this.uuid=ln()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,A){e*=this.stride,A*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[A+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ln()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),A=new this.constructor(t,this.stride);return A.setUsage(this.usage),A}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ln()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},vA=new Y,JA=class n{constructor(e,t,A,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=A,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,A=this.data.count;t<A;t++)vA.fromBufferAttribute(this,t),vA.applyMatrix4(e),this.setXYZ(t,vA.x,vA.y,vA.z);return this}applyNormalMatrix(e){for(let t=0,A=this.count;t<A;t++)vA.fromBufferAttribute(this,t),vA.applyNormalMatrix(e),this.setXYZ(t,vA.x,vA.y,vA.z);return this}transformDirection(e){for(let t=0,A=this.count;t<A;t++)vA.fromBufferAttribute(this,t),vA.transformDirection(e),this.setXYZ(t,vA.x,vA.y,vA.z);return this}getComponent(e,t){let A=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(A=tn(A,this.array)),A}setComponent(e,t,A){return this.normalized&&(A=Lt(A,this.array)),this.data.array[e*this.data.stride+this.offset+t]=A,this}setX(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=tn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=tn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=tn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=tn(t,this.array)),t}setXY(e,t,A){return e=e*this.data.stride+this.offset,this.normalized&&(t=Lt(t,this.array),A=Lt(A,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=A,this}setXYZ(e,t,A,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Lt(t,this.array),A=Lt(A,this.array),i=Lt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=A,this.data.array[e+2]=i,this}setXYZW(e,t,A,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Lt(t,this.array),A=Lt(A,this.array),i=Lt(i,this.array),s=Lt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=A,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let A=0;A<this.count;A++){let i=A*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new qt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let A=0;A<this.count;A++){let i=A*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var ul=new Y,$u=new Y,ed=new xt,an=class{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,A,i){return this.normal.set(e,t,A),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,A){let i=ul.subVectors(A,t).cross($u.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let A=e.delta(ul),i=this.normal.dot(A);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(A,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),A=this.distanceToPoint(e.end);return t<0&&A>0||A<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let A=t||ed.getNormalMatrix(e),i=this.coplanarPoint(ul).applyMatrix4(e),s=this.normal.applyMatrix3(A).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ai=new cn,td=new Fe(.5,.5),Gr=new Y,rs=class{constructor(e=new an,t=new an,A=new an,i=new an,s=new an,r=new an){this.planes=[e,t,A,i,s,r]}set(e,t,A,i,s,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(A),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(e){let t=this.planes;for(let A=0;A<6;A++)t[A].copy(e.planes[A]);return this}setFromProjectionMatrix(e,t=An,A=!1){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],f=s[5],h=s[6],u=s[7],g=s[8],w=s[9],p=s[10],d=s[11],Q=s[12],E=s[13],M=s[14],F=s[15];if(i[0].setComponents(l-r,u-c,d-g,F-Q).normalize(),i[1].setComponents(l+r,u+c,d+g,F+Q).normalize(),i[2].setComponents(l+o,u+f,d+w,F+E).normalize(),i[3].setComponents(l-o,u-f,d-w,F-E).normalize(),A)i[4].setComponents(a,h,p,M).normalize(),i[5].setComponents(l-a,u-h,d-p,F-M).normalize();else if(i[4].setComponents(l-a,u-h,d-p,F-M).normalize(),t===An)i[5].setComponents(l+a,u+h,d+p,F+M).normalize();else if(t===ks)i[5].setComponents(a,h,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ai.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ai.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ai)}intersectsSprite(e){ai.center.set(0,0,0);let t=td.distanceTo(e.center);return ai.radius=.7071067811865476+t,ai.applyMatrix4(e.matrixWorld),this.intersectsSphere(ai)}intersectsSphere(e){let t=this.planes,A=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(A)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let A=0;A<6;A++){let i=t[A];if(Gr.x=i.normal.x>0?e.max.x:e.min.x,Gr.y=i.normal.y>0?e.max.y:e.min.y,Gr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Gr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let A=0;A<6;A++)if(t[A].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Bn=class extends CA{constructor(e,t,A,i,s,r,o,a,l){super(e,t,A,i,s,r,o,a,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},di=class extends CA{constructor(e,t,A=Kn,i,s,r,o=HA,a=HA,l,c=es,f=1){if(c!==es&&c!==ds)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,i,s,r,o,a,c,A,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ns(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Gs=class extends CA{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var pi=class n extends Jt{constructor(e=1,t=1,A=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:A,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],f=[],h=[],u=[],g=0,w=[],p=A/2,d=0;Q(),r===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(c),this.setAttribute("position",new Bt(f,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(u,2));function Q(){let M=new Y,F=new Y,P=0,V=(t-e)/A;for(let q=0;q<=s;q++){let x=[],y=q/s,O=y*(t-e)+e;for(let ne=0;ne<=i;ne++){let re=ne/i,ce=re*a+o,ue=Math.sin(ce),de=Math.cos(ce);F.x=O*ue,F.y=-y*A+p,F.z=O*de,f.push(F.x,F.y,F.z),M.set(ue,V,de).normalize(),h.push(M.x,M.y,M.z),u.push(re,1-y),x.push(g++)}w.push(x)}for(let q=0;q<i;q++)for(let x=0;x<s;x++){let y=w[x][q],O=w[x+1][q],ne=w[x+1][q+1],re=w[x][q+1];(e>0||x!==0)&&(c.push(y,O,re),P+=3),(t>0||x!==s-1)&&(c.push(O,ne,re),P+=3)}l.addGroup(d,P,0),d+=P}function E(M){let F=g,P=new Fe,V=new Y,q=0,x=M===!0?e:t,y=M===!0?1:-1;for(let ne=1;ne<=i;ne++)f.push(0,p*y,0),h.push(0,y,0),u.push(.5,.5),g++;let O=g;for(let ne=0;ne<=i;ne++){let ce=ne/i*a+o,ue=Math.cos(ce),de=Math.sin(ce);V.x=x*de,V.y=p*y,V.z=x*ue,f.push(V.x,V.y,V.z),h.push(0,y,0),P.x=ue*.5+.5,P.y=de*.5*y+.5,u.push(P.x,P.y),g++}for(let ne=0;ne<i;ne++){let re=F+ne,ce=O+ne;M===!0?c.push(ce,ce+1,re):c.push(ce+1,ce,re),q+=3}l.addGroup(d,q,M===!0?1:2),d+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ho=class n extends Jt{constructor(e=[],t=[],A=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:A,detail:i};let s=[],r=[];o(i),l(A),c(),this.setAttribute("position",new Bt(s,3)),this.setAttribute("normal",new Bt(s.slice(),3)),this.setAttribute("uv",new Bt(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(Q){let E=new Y,M=new Y,F=new Y;for(let P=0;P<t.length;P+=3)u(t[P+0],E),u(t[P+1],M),u(t[P+2],F),a(E,M,F,Q)}function a(Q,E,M,F){let P=F+1,V=[];for(let q=0;q<=P;q++){V[q]=[];let x=Q.clone().lerp(M,q/P),y=E.clone().lerp(M,q/P),O=P-q;for(let ne=0;ne<=O;ne++)ne===0&&q===P?V[q][ne]=x:V[q][ne]=x.clone().lerp(y,ne/O)}for(let q=0;q<P;q++)for(let x=0;x<2*(P-q)-1;x++){let y=Math.floor(x/2);x%2===0?(h(V[q][y+1]),h(V[q+1][y]),h(V[q][y])):(h(V[q][y+1]),h(V[q+1][y+1]),h(V[q+1][y]))}}function l(Q){let E=new Y;for(let M=0;M<s.length;M+=3)E.x=s[M+0],E.y=s[M+1],E.z=s[M+2],E.normalize().multiplyScalar(Q),s[M+0]=E.x,s[M+1]=E.y,s[M+2]=E.z}function c(){let Q=new Y;for(let E=0;E<s.length;E+=3){Q.x=s[E+0],Q.y=s[E+1],Q.z=s[E+2];let M=p(Q)/2/Math.PI+.5,F=d(Q)/Math.PI+.5;r.push(M,1-F)}g(),f()}function f(){for(let Q=0;Q<r.length;Q+=6){let E=r[Q+0],M=r[Q+2],F=r[Q+4],P=Math.max(E,M,F),V=Math.min(E,M,F);P>.9&&V<.1&&(E<.2&&(r[Q+0]+=1),M<.2&&(r[Q+2]+=1),F<.2&&(r[Q+4]+=1))}}function h(Q){s.push(Q.x,Q.y,Q.z)}function u(Q,E){let M=Q*3;E.x=e[M+0],E.y=e[M+1],E.z=e[M+2]}function g(){let Q=new Y,E=new Y,M=new Y,F=new Y,P=new Fe,V=new Fe,q=new Fe;for(let x=0,y=0;x<s.length;x+=9,y+=6){Q.set(s[x+0],s[x+1],s[x+2]),E.set(s[x+3],s[x+4],s[x+5]),M.set(s[x+6],s[x+7],s[x+8]),P.set(r[y+0],r[y+1]),V.set(r[y+2],r[y+3]),q.set(r[y+4],r[y+5]),F.copy(Q).add(E).add(M).divideScalar(3);let O=p(F);w(P,y+0,Q,O),w(V,y+2,E,O),w(q,y+4,M,O)}}function w(Q,E,M,F){F<0&&Q.x===1&&(r[E]=Q.x-1),M.x===0&&M.z===0&&(r[E]=F/2/Math.PI+.5)}function p(Q){return Math.atan2(Q.z,-Q.x)}function d(Q){return Math.atan2(-Q.y,Math.sqrt(Q.x*Q.x+Q.z*Q.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},os=class n extends ho{constructor(e=1,t=0){let A=(1+Math.sqrt(5))/2,i=1/A,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-A,0,-i,A,0,i,-A,0,i,A,-i,-A,0,-i,A,0,i,-A,0,i,A,0,-A,0,-i,A,0,-i,-A,0,i,A,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var LA=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let A=this.getUtoTmapping(e);return this.getPoint(A,t)}getPoints(e=5){let t=[];for(let A=0;A<=e;A++)t.push(this.getPoint(A/e));return t}getSpacedPoints(e=5){let t=[];for(let A=0;A<=e;A++)t.push(this.getPointAt(A/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],A,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)A=this.getPoint(r/e),s+=A.distanceTo(i),t.push(s),i=A;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let A=this.getLengths(),i=0,s=A.length,r;t?r=t:r=e*A[s-1];let o=0,a=s-1,l;for(;o<=a;)if(i=Math.floor(o+(a-o)/2),l=A[i]-r,l<0)o=i+1;else if(l>0)a=i-1;else{a=i;break}if(i=a,A[i]===r)return i/(s-1);let c=A[i],h=A[i+1]-c,u=(r-c)/h;return(i+u)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let r=this.getPoint(i),o=this.getPoint(s),a=t||(r.isVector2?new Fe:new Y);return a.copy(o).sub(r).normalize(),a}getTangentAt(e,t){let A=this.getUtoTmapping(e);return this.getTangent(A,t)}computeFrenetFrames(e,t=!1){let A=new Y,i=[],s=[],r=[],o=new Y,a=new Ot;for(let u=0;u<=e;u++){let g=u/e;i[u]=this.getTangentAt(g,new Y)}s[0]=new Y,r[0]=new Y;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),f=Math.abs(i[0].y),h=Math.abs(i[0].z);c<=l&&(l=c,A.set(1,0,0)),f<=l&&(l=f,A.set(0,1,0)),h<=l&&A.set(0,0,1),o.crossVectors(i[0],A).normalize(),s[0].crossVectors(i[0],o),r[0].crossVectors(i[0],s[0]);for(let u=1;u<=e;u++){if(s[u]=s[u-1].clone(),r[u]=r[u-1].clone(),o.crossVectors(i[u-1],i[u]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(yt(i[u-1].dot(i[u]),-1,1));s[u].applyMatrix4(a.makeRotationAxis(o,g))}r[u].crossVectors(i[u],s[u])}if(t===!0){let u=Math.acos(yt(s[0].dot(s[e]),-1,1));u/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(u=-u);for(let g=1;g<=e;g++)s[g].applyMatrix4(a.makeRotationAxis(i[g],u*g)),r[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},as=class extends LA{constructor(e=0,t=0,A=1,i=1,s=0,r=Math.PI*2,o=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=A,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=a}getPoint(e,t=new Fe){let A=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(r?s=0:s=i),this.aClockwise===!0&&!r&&(s===i?s=-i:s=s-i);let o=this.aStartAngle+e*s,a=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=a-this.aX,u=l-this.aY;a=h*c-u*f+this.aX,l=h*f+u*c+this.aY}return A.set(a,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},uo=class extends as{constructor(e,t,A,i,s,r){super(e,t,A,A,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}};function Gl(){let n=0,e=0,t=0,A=0;function i(s,r,o,a){n=s,e=o,t=-3*s+3*r-2*o-a,A=2*s-2*r+o+a}return{initCatmullRom:function(s,r,o,a,l){i(r,o,l*(o-s),l*(a-r))},initNonuniformCatmullRom:function(s,r,o,a,l,c,f){let h=(r-s)/l-(o-s)/(l+c)+(o-r)/c,u=(o-r)/c-(a-r)/(c+f)+(a-o)/f;h*=c,u*=c,i(r,o,h,u)},calc:function(s){let r=s*s,o=r*s;return n+e*s+t*r+A*o}}}var Zr=new Y,dl=new Gl,pl=new Gl,gl=new Gl,qA=class extends LA{constructor(e=[],t=!1,A="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=A,this.tension=i}getPoint(e,t=new Y){let A=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,o=Math.floor(r),a=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:a===0&&o===s-1&&(o=s-2,a=1);let l,c;this.closed||o>0?l=i[(o-1)%s]:(Zr.subVectors(i[0],i[1]).add(i[0]),l=Zr);let f=i[o%s],h=i[(o+1)%s];if(this.closed||o+2<s?c=i[(o+2)%s]:(Zr.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=Zr),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),u),w=Math.pow(f.distanceToSquared(h),u),p=Math.pow(h.distanceToSquared(c),u);w<1e-4&&(w=1),g<1e-4&&(g=w),p<1e-4&&(p=w),dl.initNonuniformCatmullRom(l.x,f.x,h.x,c.x,g,w,p),pl.initNonuniformCatmullRom(l.y,f.y,h.y,c.y,g,w,p),gl.initNonuniformCatmullRom(l.z,f.z,h.z,c.z,g,w,p)}else this.curveType==="catmullrom"&&(dl.initCatmullRom(l.x,f.x,h.x,c.x,this.tension),pl.initCatmullRom(l.y,f.y,h.y,c.y,this.tension),gl.initCatmullRom(l.z,f.z,h.z,c.z,this.tension));return A.set(dl.calc(a),pl.calc(a),gl.calc(a)),A}copy(e){super.copy(e),this.points=[];for(let t=0,A=e.points.length;t<A;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,A=this.points.length;t<A;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,A=e.points.length;t<A;t++){let i=e.points[t];this.points.push(new Y().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function nf(n,e,t,A,i){let s=(A-e)*.5,r=(i-t)*.5,o=n*n,a=n*o;return(2*t-2*A+s+r)*a+(-3*t+3*A-2*s-r)*o+s*n+t}function Ad(n,e){let t=1-n;return t*t*e}function nd(n,e){return 2*(1-n)*n*e}function id(n,e){return n*n*e}function Fs(n,e,t,A){return Ad(n,e)+nd(n,t)+id(n,A)}function sd(n,e){let t=1-n;return t*t*t*e}function rd(n,e){let t=1-n;return 3*t*t*n*e}function od(n,e){return 3*(1-n)*n*n*e}function ad(n,e){return n*n*n*e}function Ls(n,e,t,A,i){return sd(n,e)+rd(n,t)+od(n,A)+ad(n,i)}var Zs=class extends LA{constructor(e=new Fe,t=new Fe,A=new Fe,i=new Fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=A,this.v3=i}getPoint(e,t=new Fe){let A=t,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return A.set(Ls(e,i.x,s.x,r.x,o.x),Ls(e,i.y,s.y,r.y,o.y)),A}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},po=class extends LA{constructor(e=new Y,t=new Y,A=new Y,i=new Y){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=A,this.v3=i}getPoint(e,t=new Y){let A=t,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return A.set(Ls(e,i.x,s.x,r.x,o.x),Ls(e,i.y,s.y,r.y,o.y),Ls(e,i.z,s.z,r.z,o.z)),A}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},js=class extends LA{constructor(e=new Fe,t=new Fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Fe){let A=t;return e===1?A.copy(this.v2):(A.copy(this.v2).sub(this.v1),A.multiplyScalar(e).add(this.v1)),A}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},go=class extends LA{constructor(e=new Y,t=new Y){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new Y){let A=t;return e===1?A.copy(this.v2):(A.copy(this.v2).sub(this.v1),A.multiplyScalar(e).add(this.v1)),A}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Y){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ks=class extends LA{constructor(e=new Fe,t=new Fe,A=new Fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=A}getPoint(e,t=new Fe){let A=t,i=this.v0,s=this.v1,r=this.v2;return A.set(Fs(e,i.x,s.x,r.x),Fs(e,i.y,s.y,r.y)),A}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_s=class extends LA{constructor(e=new Y,t=new Y,A=new Y){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=A}getPoint(e,t=new Y){let A=t,i=this.v0,s=this.v1,r=this.v2;return A.set(Fs(e,i.x,s.x,r.x),Fs(e,i.y,s.y,r.y),Fs(e,i.z,s.z,r.z)),A}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$s=class extends LA{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Fe){let A=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),o=s-r,a=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],f=i[r>i.length-3?i.length-1:r+2];return A.set(nf(o,a.x,l.x,c.x,f.x),nf(o,a.y,l.y,c.y,f.y)),A}copy(e){super.copy(e),this.points=[];for(let t=0,A=e.points.length;t<A;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,A=this.points.length;t<A;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,A=e.points.length;t<A;t++){let i=e.points[t];this.points.push(new Fe().fromArray(i))}return this}},mo=Object.freeze({__proto__:null,ArcCurve:uo,CatmullRomCurve3:qA,CubicBezierCurve:Zs,CubicBezierCurve3:po,EllipseCurve:as,LineCurve:js,LineCurve3:go,QuadraticBezierCurve:Ks,QuadraticBezierCurve3:_s,SplineCurve:$s}),wo=class extends LA{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let A=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new mo[A](t,e))}return this}getPoint(e,t){let A=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=A){let r=i[s]-A,o=this.curves[s],a=o.getLength(),l=a===0?0:1-r/a;return o.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let A=0,i=this.curves.length;A<i;A++)t+=this.curves[A].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let A=0;A<=e;A++)t.push(this.getPoint(A/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],A;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],o=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,a=r.getPoints(o);for(let l=0;l<a.length;l++){let c=a[l];A&&A.equals(c)||(t.push(c),A=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,A=e.curves.length;t<A;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,A=this.curves.length;t<A;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,A=e.curves.length;t<A;t++){let i=e.curves[t];this.curves.push(new mo[i.type]().fromJSON(i))}return this}},er=class extends wo{constructor(e){super(),this.type="Path",this.currentPoint=new Fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,A=e.length;t<A;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let A=new js(this.currentPoint.clone(),new Fe(e,t));return this.curves.push(A),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,A,i){let s=new Ks(this.currentPoint.clone(),new Fe(e,t),new Fe(A,i));return this.curves.push(s),this.currentPoint.set(A,i),this}bezierCurveTo(e,t,A,i,s,r){let o=new Zs(this.currentPoint.clone(),new Fe(e,t),new Fe(A,i),new Fe(s,r));return this.curves.push(o),this.currentPoint.set(s,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),A=new $s(t);return this.curves.push(A),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,A,i,s,r){let o=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(e+o,t+a,A,i,s,r),this}absarc(e,t,A,i,s,r){return this.absellipse(e,t,A,A,i,s,r),this}ellipse(e,t,A,i,s,r,o,a){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+l,t+c,A,i,s,r,o,a),this}absellipse(e,t,A,i,s,r,o,a){let l=new as(e,t,A,i,s,r,o,a);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},jt=class extends er{constructor(e){super(e),this.uuid=ln(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let A=0,i=this.holes.length;A<i;A++)t[A]=this.holes[A].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,A=e.holes.length;t<A;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,A=this.holes.length;t<A;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,A=e.holes.length;t<A;t++){let i=e.holes[t];this.holes.push(new er().fromJSON(i))}return this}};function ld(n,e,t=2){let A=e&&e.length,i=A?e[0]*t:n.length,s=ih(n,0,i,t,!0),r=[];if(!s||s.next===s.prev)return r;let o,a,l;if(A&&(s=dd(n,e,s,t)),n.length>80*t){o=1/0,a=1/0;let c=-1/0,f=-1/0;for(let h=t;h<i;h+=t){let u=n[h],g=n[h+1];u<o&&(o=u),g<a&&(a=g),u>c&&(c=u),g>f&&(f=g)}l=Math.max(c-o,f-a),l=l!==0?32767/l:0}return tr(s,r,t,o,a,l,0),r}function ih(n,e,t,A,i){let s;if(i===bd(n,e,t,A)>0)for(let r=e;r<t;r+=A)s=sf(r/A|0,n[r],n[r+1],s);else for(let r=t-A;r>=e;r-=A)s=sf(r/A|0,n[r],n[r+1],s);return s&&ls(s,s.next)&&(nr(s),s=s.next),s}function gi(n,e){if(!n)return n;e||(e=n);let t=n,A;do if(A=!1,!t.steiner&&(ls(t,t.next)||Zt(t.prev,t,t.next)===0)){if(nr(t),t=e=t.prev,t===t.next)break;A=!0}else t=t.next;while(A||t!==e);return e}function tr(n,e,t,A,i,s,r){if(!n)return;!r&&s&&Md(n,A,i,s);let o=n;for(;n.prev!==n.next;){let a=n.prev,l=n.next;if(s?fd(n,A,i,s):cd(n)){e.push(a.i,n.i,l.i),nr(n),n=l.next,o=l.next;continue}if(n=l,n===o){r?r===1?(n=hd(gi(n),e),tr(n,e,t,A,i,s,2)):r===2&&ud(n,e,t,A,i,s):tr(gi(n),e,t,A,i,s,1);break}}}function cd(n){let e=n.prev,t=n,A=n.next;if(Zt(e,t,A)>=0)return!1;let i=e.x,s=t.x,r=A.x,o=e.y,a=t.y,l=A.y,c=Math.min(i,s,r),f=Math.min(o,a,l),h=Math.max(i,s,r),u=Math.max(o,a,l),g=A.next;for(;g!==e;){if(g.x>=c&&g.x<=h&&g.y>=f&&g.y<=u&&Rs(i,o,s,a,r,l,g.x,g.y)&&Zt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function fd(n,e,t,A){let i=n.prev,s=n,r=n.next;if(Zt(i,s,r)>=0)return!1;let o=i.x,a=s.x,l=r.x,c=i.y,f=s.y,h=r.y,u=Math.min(o,a,l),g=Math.min(c,f,h),w=Math.max(o,a,l),p=Math.max(c,f,h),d=yl(u,g,e,t,A),Q=yl(w,p,e,t,A),E=n.prevZ,M=n.nextZ;for(;E&&E.z>=d&&M&&M.z<=Q;){if(E.x>=u&&E.x<=w&&E.y>=g&&E.y<=p&&E!==i&&E!==r&&Rs(o,c,a,f,l,h,E.x,E.y)&&Zt(E.prev,E,E.next)>=0||(E=E.prevZ,M.x>=u&&M.x<=w&&M.y>=g&&M.y<=p&&M!==i&&M!==r&&Rs(o,c,a,f,l,h,M.x,M.y)&&Zt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;E&&E.z>=d;){if(E.x>=u&&E.x<=w&&E.y>=g&&E.y<=p&&E!==i&&E!==r&&Rs(o,c,a,f,l,h,E.x,E.y)&&Zt(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;M&&M.z<=Q;){if(M.x>=u&&M.x<=w&&M.y>=g&&M.y<=p&&M!==i&&M!==r&&Rs(o,c,a,f,l,h,M.x,M.y)&&Zt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function hd(n,e){let t=n;do{let A=t.prev,i=t.next.next;!ls(A,i)&&rh(A,t,t.next,i)&&Ar(A,i)&&Ar(i,A)&&(e.push(A.i,t.i,i.i),nr(t),nr(t.next),t=n=i),t=t.next}while(t!==n);return gi(t)}function ud(n,e,t,A,i,s){let r=n;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&Ed(r,o)){let a=oh(r,o);r=gi(r,r.next),a=gi(a,a.next),tr(r,e,t,A,i,s,0),tr(a,e,t,A,i,s,0);return}o=o.next}r=r.next}while(r!==n)}function dd(n,e,t,A){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s]*A,a=s<r-1?e[s+1]*A:n.length,l=ih(n,o,a,A,!1);l===l.next&&(l.steiner=!0),i.push(Id(l))}i.sort(pd);for(let s=0;s<i.length;s++)t=gd(i[s],t);return t}function pd(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let A=(n.next.y-n.y)/(n.next.x-n.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=A-i}return t}function gd(n,e){let t=md(n,e);if(!t)return e;let A=oh(t,n);return gi(A,A.next),gi(t,t.next)}function md(n,e){let t=e,A=n.x,i=n.y,s=-1/0,r;if(ls(n,t))return t;do{if(ls(n,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let f=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=A&&f>s&&(s=f,r=t.x<t.next.x?t:t.next,f===A))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,a=r.x,l=r.y,c=1/0;t=r;do{if(A>=t.x&&t.x>=a&&A!==t.x&&sh(i<l?A:s,i,a,l,i<l?s:A,i,t.x,t.y)){let f=Math.abs(i-t.y)/(A-t.x);Ar(t,n)&&(f<c||f===c&&(t.x>r.x||t.x===r.x&&wd(r,t)))&&(r=t,c=f)}t=t.next}while(t!==o);return r}function wd(n,e){return Zt(n.prev,n,e.prev)<0&&Zt(e.next,n,n.next)<0}function Md(n,e,t,A){let i=n;do i.z===0&&(i.z=yl(i.x,i.y,e,t,A)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==n);i.prevZ.nextZ=null,i.prevZ=null,vd(i)}function vd(n){let e,t=1;do{let A=n,i;n=null;let s=null;for(e=0;A;){e++;let r=A,o=0;for(let l=0;l<t&&(o++,r=r.nextZ,!!r);l++);let a=t;for(;o>0||a>0&&r;)o!==0&&(a===0||!r||A.z<=r.z)?(i=A,A=A.nextZ,o--):(i=r,r=r.nextZ,a--),s?s.nextZ=i:n=i,i.prevZ=s,s=i;A=r}s.nextZ=null,t*=2}while(e>1);return n}function yl(n,e,t,A,i){return n=(n-t)*i|0,e=(e-A)*i|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Id(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function sh(n,e,t,A,i,s,r,o){return(i-r)*(e-o)>=(n-r)*(s-o)&&(n-r)*(A-o)>=(t-r)*(e-o)&&(t-r)*(s-o)>=(i-r)*(A-o)}function Rs(n,e,t,A,i,s,r,o){return!(n===r&&e===o)&&sh(n,e,t,A,i,s,r,o)}function Ed(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!yd(n,e)&&(Ar(n,e)&&Ar(e,n)&&Qd(n,e)&&(Zt(n.prev,n,e.prev)||Zt(n,e.prev,e))||ls(n,e)&&Zt(n.prev,n,n.next)>0&&Zt(e.prev,e,e.next)>0)}function Zt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function ls(n,e){return n.x===e.x&&n.y===e.y}function rh(n,e,t,A){let i=Kr(Zt(n,e,t)),s=Kr(Zt(n,e,A)),r=Kr(Zt(t,A,n)),o=Kr(Zt(t,A,e));return!!(i!==s&&r!==o||i===0&&jr(n,t,e)||s===0&&jr(n,A,e)||r===0&&jr(t,n,A)||o===0&&jr(t,e,A))}function jr(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Kr(n){return n>0?1:n<0?-1:0}function yd(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&rh(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ar(n,e){return Zt(n.prev,n,n.next)<0?Zt(n,e,n.next)>=0&&Zt(n,n.prev,e)>=0:Zt(n,e,n.prev)<0||Zt(n,n.next,e)<0}function Qd(n,e){let t=n,A=!1,i=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(A=!A),t=t.next;while(t!==n);return A}function oh(n,e){let t=Ql(n.i,n.x,n.y),A=Ql(e.i,e.x,e.y),i=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=i,i.prev=t,A.next=t,t.prev=A,s.next=A,A.prev=s,A}function sf(n,e,t,A){let i=Ql(n,e,t);return A?(i.next=A.next,i.prev=A,A.next.prev=i,A.next=i):(i.prev=i,i.next=i),i}function nr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ql(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function bd(n,e,t,A){let i=0;for(let s=e,r=t-A;s<t;s+=A)i+=(n[r]-n[s])*(n[s+1]+n[r+1]),r=s;return i}var bl=class{static triangulate(e,t,A=2){return ld(e,t,A)}},ci=class n{static area(e){let t=e.length,A=0;for(let i=t-1,s=0;s<t;i=s++)A+=e[i].x*e[s].y-e[s].x*e[i].y;return A*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let A=[],i=[],s=[];rf(e),of(A,e);let r=e.length;t.forEach(rf);for(let a=0;a<t.length;a++)i.push(r),r+=t[a].length,of(A,t[a]);let o=bl.triangulate(A,i);for(let a=0;a<o.length;a+=3)s.push(o.slice(a,a+3));return s}};function rf(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function of(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var nA=class n extends Jt{constructor(e=new jt([new Fe(.5,.5),new Fe(-.5,.5),new Fe(-.5,-.5),new Fe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let A=this,i=[],s=[];for(let o=0,a=e.length;o<a;o++){let l=e[o];r(l)}this.setAttribute("position",new Bt(i,3)),this.setAttribute("uv",new Bt(s,2)),this.computeVertexNormals();function r(o){let a=[],l=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:u-.1,w=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,Q=t.UVGenerator!==void 0?t.UVGenerator:xd,E,M=!1,F,P,V,q;d&&(E=d.getSpacedPoints(c),M=!0,h=!1,F=d.computeFrenetFrames(c,!1),P=new Y,V=new Y,q=new Y),h||(p=0,u=0,g=0,w=0);let x=o.extractPoints(l),y=x.shape,O=x.holes;if(!ci.isClockWise(y)){y=y.reverse();for(let Pe=0,Qe=O.length;Pe<Qe;Pe++){let oe=O[Pe];ci.isClockWise(oe)&&(O[Pe]=oe.reverse())}}function re(Pe){let oe=10000000000000001e-36,ye=Pe[0];for(let Xe=1;Xe<=Pe.length;Xe++){let Se=Xe%Pe.length,Ue=Pe[Se],Mt=Ue.x-ye.x,gt=Ue.y-ye.y,R=Mt*Mt+gt*gt,v=Math.max(Math.abs(Ue.x),Math.abs(Ue.y),Math.abs(ye.x),Math.abs(ye.y)),te=oe*v*v;if(R<=te){Pe.splice(Se,1),Xe--;continue}ye=Ue}}re(y),O.forEach(re);let ce=O.length,ue=y;for(let Pe=0;Pe<ce;Pe++){let Qe=O[Pe];y=y.concat(Qe)}function de(Pe,Qe,oe){return Qe||console.error("THREE.ExtrudeGeometry: vec does not exist"),Pe.clone().addScaledVector(Qe,oe)}let Be=y.length;function fe(Pe,Qe,oe){let ye,Xe,Se,Ue=Pe.x-Qe.x,Mt=Pe.y-Qe.y,gt=oe.x-Pe.x,R=oe.y-Pe.y,v=Ue*Ue+Mt*Mt,te=Ue*R-Mt*gt;if(Math.abs(te)>Number.EPSILON){let he=Math.sqrt(v),Te=Math.sqrt(gt*gt+R*R),we=Qe.x-Mt/he,nt=Qe.y+Ue/he,ke=oe.x-R/Te,b=oe.y+gt/Te,H=((ke-we)*R-(b-nt)*gt)/(Ue*R-Mt*gt);ye=we+Ue*H-Pe.x,Xe=nt+Mt*H-Pe.y;let D=ye*ye+Xe*Xe;if(D<=2)return new Fe(ye,Xe);Se=Math.sqrt(D/2)}else{let he=!1;Ue>Number.EPSILON?gt>Number.EPSILON&&(he=!0):Ue<-Number.EPSILON?gt<-Number.EPSILON&&(he=!0):Math.sign(Mt)===Math.sign(R)&&(he=!0),he?(ye=-Mt,Xe=Ue,Se=Math.sqrt(v)):(ye=Ue,Xe=Mt,Se=Math.sqrt(v/2))}return new Fe(ye/Se,Xe/Se)}let We=[];for(let Pe=0,Qe=ue.length,oe=Qe-1,ye=Pe+1;Pe<Qe;Pe++,oe++,ye++)oe===Qe&&(oe=0),ye===Qe&&(ye=0),We[Pe]=fe(ue[Pe],ue[oe],ue[ye]);let Ve=[],it,wt=We.concat();for(let Pe=0,Qe=ce;Pe<Qe;Pe++){let oe=O[Pe];it=[];for(let ye=0,Xe=oe.length,Se=Xe-1,Ue=ye+1;ye<Xe;ye++,Se++,Ue++)Se===Xe&&(Se=0),Ue===Xe&&(Ue=0),it[ye]=fe(oe[ye],oe[Se],oe[Ue]);Ve.push(it),wt=wt.concat(it)}let vt;if(p===0)vt=ci.triangulateShape(ue,O);else{let Pe=[],Qe=[];for(let oe=0;oe<p;oe++){let ye=oe/p,Xe=u*Math.cos(ye*Math.PI/2),Se=g*Math.sin(ye*Math.PI/2)+w;for(let Ue=0,Mt=ue.length;Ue<Mt;Ue++){let gt=de(ue[Ue],We[Ue],Se);tt(gt.x,gt.y,-Xe),ye===0&&Pe.push(gt)}for(let Ue=0,Mt=ce;Ue<Mt;Ue++){let gt=O[Ue];it=Ve[Ue];let R=[];for(let v=0,te=gt.length;v<te;v++){let he=de(gt[v],it[v],Se);tt(he.x,he.y,-Xe),ye===0&&R.push(he)}ye===0&&Qe.push(R)}}vt=ci.triangulateShape(Pe,Qe)}let pt=vt.length,pe=g+w;for(let Pe=0;Pe<Be;Pe++){let Qe=h?de(y[Pe],wt[Pe],pe):y[Pe];M?(V.copy(F.normals[0]).multiplyScalar(Qe.x),P.copy(F.binormals[0]).multiplyScalar(Qe.y),q.copy(E[0]).add(V).add(P),tt(q.x,q.y,q.z)):tt(Qe.x,Qe.y,0)}for(let Pe=1;Pe<=c;Pe++)for(let Qe=0;Qe<Be;Qe++){let oe=h?de(y[Qe],wt[Qe],pe):y[Qe];M?(V.copy(F.normals[Pe]).multiplyScalar(oe.x),P.copy(F.binormals[Pe]).multiplyScalar(oe.y),q.copy(E[Pe]).add(V).add(P),tt(q.x,q.y,q.z)):tt(oe.x,oe.y,f/c*Pe)}for(let Pe=p-1;Pe>=0;Pe--){let Qe=Pe/p,oe=u*Math.cos(Qe*Math.PI/2),ye=g*Math.sin(Qe*Math.PI/2)+w;for(let Xe=0,Se=ue.length;Xe<Se;Xe++){let Ue=de(ue[Xe],We[Xe],ye);tt(Ue.x,Ue.y,f+oe)}for(let Xe=0,Se=O.length;Xe<Se;Xe++){let Ue=O[Xe];it=Ve[Xe];for(let Mt=0,gt=Ue.length;Mt<gt;Mt++){let R=de(Ue[Mt],it[Mt],ye);M?tt(R.x,R.y+E[c-1].y,E[c-1].x+oe):tt(R.x,R.y,f+oe)}}}ee(),se();function ee(){let Pe=i.length/3;if(h){let Qe=0,oe=Be*Qe;for(let ye=0;ye<pt;ye++){let Xe=vt[ye];De(Xe[2]+oe,Xe[1]+oe,Xe[0]+oe)}Qe=c+p*2,oe=Be*Qe;for(let ye=0;ye<pt;ye++){let Xe=vt[ye];De(Xe[0]+oe,Xe[1]+oe,Xe[2]+oe)}}else{for(let Qe=0;Qe<pt;Qe++){let oe=vt[Qe];De(oe[2],oe[1],oe[0])}for(let Qe=0;Qe<pt;Qe++){let oe=vt[Qe];De(oe[0]+Be*c,oe[1]+Be*c,oe[2]+Be*c)}}A.addGroup(Pe,i.length/3-Pe,0)}function se(){let Pe=i.length/3,Qe=0;ze(ue,Qe),Qe+=ue.length;for(let oe=0,ye=O.length;oe<ye;oe++){let Xe=O[oe];ze(Xe,Qe),Qe+=Xe.length}A.addGroup(Pe,i.length/3-Pe,1)}function ze(Pe,Qe){let oe=Pe.length;for(;--oe>=0;){let ye=oe,Xe=oe-1;Xe<0&&(Xe=Pe.length-1);for(let Se=0,Ue=c+p*2;Se<Ue;Se++){let Mt=Be*Se,gt=Be*(Se+1),R=Qe+ye+Mt,v=Qe+Xe+Mt,te=Qe+Xe+gt,he=Qe+ye+gt;ht(R,v,te,he)}}}function tt(Pe,Qe,oe){a.push(Pe),a.push(Qe),a.push(oe)}function De(Pe,Qe,oe){St(Pe),St(Qe),St(oe);let ye=i.length/3,Xe=Q.generateTopUV(A,i,ye-3,ye-2,ye-1);k(Xe[0]),k(Xe[1]),k(Xe[2])}function ht(Pe,Qe,oe,ye){St(Pe),St(Qe),St(ye),St(Qe),St(oe),St(ye);let Xe=i.length/3,Se=Q.generateSideWallUV(A,i,Xe-6,Xe-3,Xe-2,Xe-1);k(Se[0]),k(Se[1]),k(Se[3]),k(Se[1]),k(Se[2]),k(Se[3])}function St(Pe){i.push(a[Pe*3+0]),i.push(a[Pe*3+1]),i.push(a[Pe*3+2])}function k(Pe){s.push(Pe.x),s.push(Pe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,A=this.parameters.options;return Cd(t,A,e)}static fromJSON(e,t){let A=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];A.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new mo[i.type]().fromJSON(i)),new n(A,e.options)}},xd={generateTopUV:function(n,e,t,A,i){let s=e[t*3],r=e[t*3+1],o=e[A*3],a=e[A*3+1],l=e[i*3],c=e[i*3+1];return[new Fe(s,r),new Fe(o,a),new Fe(l,c)]},generateSideWallUV:function(n,e,t,A,i,s){let r=e[t*3],o=e[t*3+1],a=e[t*3+2],l=e[A*3],c=e[A*3+1],f=e[A*3+2],h=e[i*3],u=e[i*3+1],g=e[i*3+2],w=e[s*3],p=e[s*3+1],d=e[s*3+2];return Math.abs(o-c)<Math.abs(r-l)?[new Fe(r,1-a),new Fe(l,1-f),new Fe(h,1-g),new Fe(w,1-d)]:[new Fe(o,1-a),new Fe(c,1-f),new Fe(u,1-g),new Fe(p,1-d)]}};function Cd(n,e,t){if(t.shapes=[],Array.isArray(n))for(let A=0,i=n.length;A<i;A++){let s=n[A];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var cs=class n extends Jt{constructor(e=[new Fe(0,-.5),new Fe(.5,0),new Fe(0,.5)],t=12,A=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:A,phiLength:i},t=Math.floor(t),i=yt(i,0,Math.PI*2);let s=[],r=[],o=[],a=[],l=[],c=1/t,f=new Y,h=new Fe,u=new Y,g=new Y,w=new Y,p=0,d=0;for(let Q=0;Q<=e.length-1;Q++)switch(Q){case 0:p=e[Q+1].x-e[Q].x,d=e[Q+1].y-e[Q].y,u.x=d*1,u.y=-p,u.z=d*0,w.copy(u),u.normalize(),a.push(u.x,u.y,u.z);break;case e.length-1:a.push(w.x,w.y,w.z);break;default:p=e[Q+1].x-e[Q].x,d=e[Q+1].y-e[Q].y,u.x=d*1,u.y=-p,u.z=d*0,g.copy(u),u.x+=w.x,u.y+=w.y,u.z+=w.z,u.normalize(),a.push(u.x,u.y,u.z),w.copy(g)}for(let Q=0;Q<=t;Q++){let E=A+Q*c*i,M=Math.sin(E),F=Math.cos(E);for(let P=0;P<=e.length-1;P++){f.x=e[P].x*M,f.y=e[P].y,f.z=e[P].x*F,r.push(f.x,f.y,f.z),h.x=Q/t,h.y=P/(e.length-1),o.push(h.x,h.y);let V=a[3*P+0]*M,q=a[3*P+1],x=a[3*P+0]*F;l.push(V,q,x)}}for(let Q=0;Q<t;Q++)for(let E=0;E<e.length-1;E++){let M=E+Q*e.length,F=M,P=M+e.length,V=M+e.length+1,q=M+1;s.push(F,P,q),s.push(V,q,P)}this.setIndex(s),this.setAttribute("position",new Bt(r,3)),this.setAttribute("uv",new Bt(o,2)),this.setAttribute("normal",new Bt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var NA=class n extends Jt{constructor(e=1,t=1,A=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:A,heightSegments:i};let s=e/2,r=t/2,o=Math.floor(A),a=Math.floor(i),l=o+1,c=a+1,f=e/o,h=t/a,u=[],g=[],w=[],p=[];for(let d=0;d<c;d++){let Q=d*h-r;for(let E=0;E<l;E++){let M=E*f-s;g.push(M,-Q,0),w.push(0,0,1),p.push(E/o),p.push(1-d/a)}}for(let d=0;d<a;d++)for(let Q=0;Q<o;Q++){let E=Q+l*d,M=Q+l*(d+1),F=Q+1+l*(d+1),P=Q+1+l*d;u.push(E,M,P),u.push(M,F,P)}this.setIndex(u),this.setAttribute("position",new Bt(g,3)),this.setAttribute("normal",new Bt(w,3)),this.setAttribute("uv",new Bt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var ir=class n extends Jt{constructor(e=1,t=32,A=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:A,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),A=Math.max(2,Math.floor(A));let a=Math.min(r+o,Math.PI),l=0,c=[],f=new Y,h=new Y,u=[],g=[],w=[],p=[];for(let d=0;d<=A;d++){let Q=[],E=d/A,M=0;d===0&&r===0?M=.5/t:d===A&&a===Math.PI&&(M=-.5/t);for(let F=0;F<=t;F++){let P=F/t;f.x=-e*Math.cos(i+P*s)*Math.sin(r+E*o),f.y=e*Math.cos(r+E*o),f.z=e*Math.sin(i+P*s)*Math.sin(r+E*o),g.push(f.x,f.y,f.z),h.copy(f).normalize(),w.push(h.x,h.y,h.z),p.push(P+M,1-E),Q.push(l++)}c.push(Q)}for(let d=0;d<A;d++)for(let Q=0;Q<t;Q++){let E=c[d][Q+1],M=c[d][Q],F=c[d+1][Q],P=c[d+1][Q+1];(d!==0||r>0)&&u.push(E,M,P),(d!==A-1||a<Math.PI)&&u.push(M,F,P)}this.setIndex(u),this.setAttribute("position",new Bt(g,3)),this.setAttribute("normal",new Bt(w,3)),this.setAttribute("uv",new Bt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var mi=class n extends Jt{constructor(e=1,t=.4,A=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:A,tubularSegments:i,arc:s},A=Math.floor(A),i=Math.floor(i);let r=[],o=[],a=[],l=[],c=new Y,f=new Y,h=new Y;for(let u=0;u<=A;u++)for(let g=0;g<=i;g++){let w=g/i*s,p=u/A*Math.PI*2;f.x=(e+t*Math.cos(p))*Math.cos(w),f.y=(e+t*Math.cos(p))*Math.sin(w),f.z=t*Math.sin(p),o.push(f.x,f.y,f.z),c.x=e*Math.cos(w),c.y=e*Math.sin(w),h.subVectors(f,c).normalize(),a.push(h.x,h.y,h.z),l.push(g/i),l.push(u/A)}for(let u=1;u<=A;u++)for(let g=1;g<=i;g++){let w=(i+1)*u+g-1,p=(i+1)*(u-1)+g-1,d=(i+1)*(u-1)+g,Q=(i+1)*u+g;r.push(w,p,Q),r.push(p,d,Q)}this.setIndex(r),this.setAttribute("position",new Bt(o,3)),this.setAttribute("normal",new Bt(a,3)),this.setAttribute("uv",new Bt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var wi=class n extends Jt{constructor(e=new _s(new Y(-1,-1,0),new Y(-1,1,0),new Y(1,1,0)),t=64,A=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:A,radialSegments:i,closed:s};let r=e.computeFrenetFrames(t,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let o=new Y,a=new Y,l=new Fe,c=new Y,f=[],h=[],u=[],g=[];w(),this.setIndex(g),this.setAttribute("position",new Bt(f,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(u,2));function w(){for(let E=0;E<t;E++)p(E);p(s===!1?t:0),Q(),d()}function p(E){c=e.getPointAt(E/t,c);let M=r.normals[E],F=r.binormals[E];for(let P=0;P<=i;P++){let V=P/i*Math.PI*2,q=Math.sin(V),x=-Math.cos(V);a.x=x*M.x+q*F.x,a.y=x*M.y+q*F.y,a.z=x*M.z+q*F.z,a.normalize(),h.push(a.x,a.y,a.z),o.x=c.x+A*a.x,o.y=c.y+A*a.y,o.z=c.z+A*a.z,f.push(o.x,o.y,o.z)}}function d(){for(let E=1;E<=t;E++)for(let M=1;M<=i;M++){let F=(i+1)*(E-1)+(M-1),P=(i+1)*E+(M-1),V=(i+1)*E+M,q=(i+1)*(E-1)+M;g.push(F,P,q),g.push(P,V,q)}}function Q(){for(let E=0;E<=t;E++)for(let M=0;M<=i;M++)l.x=E/t,l.y=M/i,u.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new mo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},sr=class extends Jt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],A=new Set,i=new Y,s=new Y;if(e.index!==null){let r=e.attributes.position,o=e.index,a=e.groups;a.length===0&&(a=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,c=a.length;l<c;++l){let f=a[l],h=f.start,u=f.count;for(let g=h,w=h+u;g<w;g+=3)for(let p=0;p<3;p++){let d=o.getX(g+p),Q=o.getX(g+(p+1)%3);i.fromBufferAttribute(r,d),s.fromBufferAttribute(r,Q),af(i,s,A)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{let r=e.attributes.position;for(let o=0,a=r.count/3;o<a;o++)for(let l=0;l<3;l++){let c=3*o+l,f=3*o+(l+1)%3;i.fromBufferAttribute(r,c),s.fromBufferAttribute(r,f),af(i,s,A)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Bt(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function af(n,e,t){let A=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(A)===!0||t.has(i)===!0?!1:(t.add(A),t.add(i),!0)}var Mi=class extends Hn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ol,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=zo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Mo=class extends Hn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vo=class extends Hn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _r(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Sd(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var vi=class{constructor(e,t,A,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(A),this.sampleValues=t,this.valueSize=A,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,A=this._cachedIndex,i=t[A],s=t[A-1];A:{e:{let r;t:{n:if(!(e<i)){for(let o=A+2;;){if(i===void 0){if(e<s)break n;return A=t.length,this._cachedIndex=A,this.copySampleValue_(A-1)}if(A===o)break;if(s=i,i=t[++A],e<i)break e}r=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(A=2,s=o);for(let a=A-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(A===a)break;if(i=s,s=t[--A-1],e>=s)break e}r=A,A=0;break t}break A}for(;A<r;){let o=A+r>>>1;e<t[o]?r=o:A=o+1}if(i=t[A],s=t[A-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return A=t.length,this._cachedIndex=A,this.copySampleValue_(A-1)}this._cachedIndex=A,this.intervalChanged_(A,s,i)}return this.interpolate_(A,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,A=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=A[s+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Io=class extends vi{constructor(e,t,A,i){super(e,t,A,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ml,endingEnd:Ml}}intervalChanged_(e,t,A){let i=this.parameterPositions,s=e-2,r=e+1,o=i[s],a=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case vl:s=e,o=2*t-A;break;case Il:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=A}if(a===void 0)switch(this.getSettings_().endingEnd){case vl:r=e,a=2*A-t;break;case Il:r=1,a=A+i[1]-i[0];break;default:r=e-1,a=t}let l=(A-t)*.5,c=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(a-A),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,A,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,u=this._weightNext,g=(A-t)/(i-t),w=g*g,p=w*g,d=-h*p+2*h*w-h*g,Q=(1+h)*p+(-1.5-2*h)*w+(-.5+h)*g+1,E=(-1-u)*p+(1.5+u)*w+.5*g,M=u*p-u*w;for(let F=0;F!==o;++F)s[F]=d*r[c+F]+Q*r[l+F]+E*r[a+F]+M*r[f+F];return s}},Eo=class extends vi{constructor(e,t,A,i){super(e,t,A,i)}interpolate_(e,t,A,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=(A-t)/(i-t),f=1-c;for(let h=0;h!==o;++h)s[h]=r[l+h]*f+r[a+h]*c;return s}},yo=class extends vi{constructor(e,t,A,i){super(e,t,A,i)}interpolate_(e){return this.copySampleValue_(e-1)}},zA=class{constructor(e,t,A,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_r(t,this.TimeBufferType),this.values=_r(A,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,A;if(t.toJSON!==this.toJSON)A=t.toJSON(e);else{A={name:e.name,times:_r(e.times,Array),values:_r(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(A.interpolation=i)}return A.type=e.ValueTypeName,A}InterpolantFactoryMethodDiscrete(e){return new yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Eo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Io(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ns:t=this.InterpolantFactoryMethodDiscrete;break;case so:t=this.InterpolantFactoryMethodLinear;break;case eo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let A="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(A);return console.warn("THREE.KeyframeTrack:",A),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ns;case this.InterpolantFactoryMethodLinear:return so;case this.InterpolantFactoryMethodSmooth:return eo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let A=0,i=t.length;A!==i;++A)t[A]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let A=0,i=t.length;A!==i;++A)t[A]*=e}return this}trim(e,t){let A=this.times,i=A.length,s=0,r=i-1;for(;s!==i&&A[s]<e;)++s;for(;r!==-1&&A[r]>t;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=A.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let A=this.times,i=this.values,s=A.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==s;o++){let a=A[o];if(typeof a=="number"&&isNaN(a)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,a),e=!1;break}if(r!==null&&r>a){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,a,r),e=!1;break}r=a}if(i!==void 0&&Sd(i))for(let o=0,a=i.length;o!==a;++o){let l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),A=this.getValueSize(),i=this.getInterpolation()===eo,s=e.length-1,r=1;for(let o=1;o<s;++o){let a=!1,l=e[o],c=e[o+1];if(l!==c&&(o!==1||l!==e[0]))if(i)a=!0;else{let f=o*A,h=f-A,u=f+A;for(let g=0;g!==A;++g){let w=t[f+g];if(w!==t[h+g]||w!==t[u+g]){a=!0;break}}}if(a){if(o!==r){e[r]=e[o];let f=o*A,h=r*A;for(let u=0;u!==A;++u)t[h+u]=t[f+u]}++r}}if(s>0){e[r]=e[s];for(let o=s*A,a=r*A,l=0;l!==A;++l)t[a+l]=t[o+l];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*A)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),A=this.constructor,i=new A(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};zA.prototype.ValueTypeName="";zA.prototype.TimeBufferType=Float32Array;zA.prototype.ValueBufferType=Float32Array;zA.prototype.DefaultInterpolation=so;var qn=class extends zA{constructor(e,t,A){super(e,t,A)}};qn.prototype.ValueTypeName="bool";qn.prototype.ValueBufferType=Array;qn.prototype.DefaultInterpolation=Ns;qn.prototype.InterpolantFactoryMethodLinear=void 0;qn.prototype.InterpolantFactoryMethodSmooth=void 0;var Qo=class extends zA{constructor(e,t,A,i){super(e,t,A,i)}};Qo.prototype.ValueTypeName="color";var bo=class extends zA{constructor(e,t,A,i){super(e,t,A,i)}};bo.prototype.ValueTypeName="number";var xo=class extends vi{constructor(e,t,A,i){super(e,t,A,i)}interpolate_(e,t,A,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=(A-t)/(i-t),l=e*o;for(let c=l+o;l!==c;l+=4)Sn.slerpFlat(s,0,r,l-o,r,l,a);return s}},rr=class extends zA{constructor(e,t,A,i){super(e,t,A,i)}InterpolantFactoryMethodLinear(e){return new xo(this.times,this.values,this.getValueSize(),e)}};rr.prototype.ValueTypeName="quaternion";rr.prototype.InterpolantFactoryMethodSmooth=void 0;var Gn=class extends zA{constructor(e,t,A){super(e,t,A)}};Gn.prototype.ValueTypeName="string";Gn.prototype.ValueBufferType=Array;Gn.prototype.DefaultInterpolation=Ns;Gn.prototype.InterpolantFactoryMethodLinear=void 0;Gn.prototype.InterpolantFactoryMethodSmooth=void 0;var Co=class extends zA{constructor(e,t,A,i){super(e,t,A,i)}};Co.prototype.ValueTypeName="vector";var So=class{constructor(e,t,A){let i=this,s=!1,r=0,o=0,a,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=A,this.abortController=new AbortController,this.itemStart=function(c){o++,s===!1&&i.onStart!==void 0&&i.onStart(c,r,o),s=!0},this.itemEnd=function(c){r++,i.onProgress!==void 0&&i.onProgress(c,r,o),r===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return a?a(c):c},this.setURLModifier=function(c){return a=c,this},this.addHandler=function(c,f){return l.push(c,f),this},this.removeHandler=function(c){let f=l.indexOf(c);return f!==-1&&l.splice(f,2),this},this.getHandler=function(c){for(let f=0,h=l.length;f<h;f+=2){let u=l[f],g=l[f+1];if(u.global&&(u.lastIndex=0),u.test(c))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ah=new So,Bo=class{constructor(e){this.manager=e!==void 0?e:ah,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let A=this;return new Promise(function(i,s){A.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Bo.DEFAULT_MATERIAL_NAME="__DEFAULT";var or=class extends uA{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ct(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ar=class extends or{constructor(e,t,A){super(e,A),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(uA.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ct(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ml=new Ot,lf=new Y,cf=new Y,xl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.mapType=rn,this.map=null,this.mapPass=null,this.matrix=new Ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rs,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,A=this.matrix;lf.setFromMatrixPosition(e.matrixWorld),t.position.copy(lf),cf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(cf),t.updateMatrixWorld(),ml.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ml,t.coordinateSystem,t.reversedDepth),t.reversedDepth?A.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):A.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),A.multiply(ml)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Tn=class extends Hs{constructor(e=-1,t=1,A=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=A,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,A,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=A,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),A=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=A-e,r=A+e,o=i+t,a=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,o-=c*this.view.offsetY,a=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Cl=class extends xl{constructor(){super(new Tn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fs=class extends or{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(uA.DEFAULT_UP),this.updateMatrix(),this.target=new uA,this.shadow=new Cl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var lr=class extends Jt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var To=class extends hA{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Zl="\\[\\]\\.:\\/",Bd=new RegExp("["+Zl+"]","g"),jl="[^"+Zl+"]",Td="[^"+Zl.replace("\\.","")+"]",Pd=/((?:WC+[\/:])*)/.source.replace("WC",jl),Rd=/(WCOD+)?/.source.replace("WCOD",Td),Dd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jl),Ud=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jl),Fd=new RegExp("^"+Pd+Rd+Dd+Ud+"$"),Ld=["material","materials","bones","map"],Sl=class{constructor(e,t,A){let i=A||Ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let A=this._targetGroup.nCachedObjects_,i=this._bindings[A];i!==void 0&&i.getValue(e,t)}setValue(e,t){let A=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=A.length;i!==s;++i)A[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,A=e.length;t!==A;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,A=e.length;t!==A;++t)e[t].unbind()}},Ht=class n{constructor(e,t,A){this.path=t,this.parsedPath=A||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,A){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,A):new n(e,t,A)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Bd,"")}static parseTrackName(e){let t=Fd.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let A={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=A.nodeName&&A.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=A.nodeName.substring(i+1);Ld.indexOf(s)!==-1&&(A.nodeName=A.nodeName.substring(0,i),A.objectName=s)}if(A.propertyName===null||A.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return A}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let A=e.skeleton.getBoneByName(t);if(A!==void 0)return A}if(e.children){let A=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===t||o.uuid===t)return o;let a=A(o.children);if(a)return a}return null},i=A(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let A=this.resolvedProperty;for(let i=0,s=A.length;i!==s;++i)e[t++]=A[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let A=this.resolvedProperty;for(let i=0,s=A.length;i!==s;++i)A[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let A=this.resolvedProperty;for(let i=0,s=A.length;i!==s;++i)A[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let A=this.resolvedProperty;for(let i=0,s=A.length;i!==s;++i)A[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,A=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(A){let l=t.objectIndex;switch(A){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[A]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[A]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}a=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(a=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ht.Composite=Sl;Ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ht.prototype.GetterByBindingType=[Ht.prototype._getValue_direct,Ht.prototype._getValue_array,Ht.prototype._getValue_arrayElement,Ht.prototype._getValue_toArray];Ht.prototype.SetterByBindingTypeAndVersioning=[[Ht.prototype._setValue_direct,Ht.prototype._setValue_direct_setNeedsUpdate,Ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_array,Ht.prototype._setValue_array_setNeedsUpdate,Ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_arrayElement,Ht.prototype._setValue_arrayElement_setNeedsUpdate,Ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_fromArray,Ht.prototype._setValue_fromArray_setNeedsUpdate,Ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var X1=new Float32Array(1);var Zn=class extends qs{constructor(e,t,A=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=A}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var ff=new Ot,Ii=class{constructor(e,t,A=0,i=1/0){this.ray=new Os(e,t),this.near=A,this.far=i,this.camera=null,this.layers=new is,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ff.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ff),this}intersectObject(e,t=!0,A=[]){return Bl(e,this,A,t),A.sort(hf),A}intersectObjects(e,t=!0,A=[]){for(let i=0,s=e.length;i<s;i++)Bl(e[i],this,A,t);return A.sort(hf),A}};function hf(n,e){return n.distance-e.distance}function Bl(n,e,t,A){let i=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(i=!1),i===!0&&A===!0){let s=n.children;for(let r=0,o=s.length;r<o;r++)Bl(s[r],e,t,!0)}}var uf=new Y,$r=new Y,Ki=new Y,_i=new Y,wl=new Y,Nd=new Y,zd=new Y,cr=class{constructor(e=new Y,t=new Y){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){uf.subVectors(e,this.start),$r.subVectors(this.end,this.start);let A=$r.dot($r),s=$r.dot(uf)/A;return t&&(s=yt(s,0,1)),s}closestPointToPoint(e,t,A){let i=this.closestPointToPointParameter(e,t);return this.delta(A).multiplyScalar(i).add(this.start)}distanceSqToLine3(e,t=Nd,A=zd){let i=10000000000000001e-32,s,r,o=this.start,a=e.start,l=this.end,c=e.end;Ki.subVectors(l,o),_i.subVectors(c,a),wl.subVectors(o,a);let f=Ki.dot(Ki),h=_i.dot(_i),u=_i.dot(wl);if(f<=i&&h<=i)return t.copy(o),A.copy(a),t.sub(A),t.dot(t);if(f<=i)s=0,r=u/h,r=yt(r,0,1);else{let g=Ki.dot(wl);if(h<=i)r=0,s=yt(-g/f,0,1);else{let w=Ki.dot(_i),p=f*h-w*w;p!==0?s=yt((w*u-g*h)/p,0,1):s=0,r=(w*s+u)/h,r<0?(r=0,s=yt(-g/f,0,1)):r>1&&(r=1,s=yt((w-g)/f,0,1))}}return t.copy(o).add(Ki.multiplyScalar(s)),A.copy(a).add(_i.multiplyScalar(r)),t.sub(A),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function Kl(n,e,t,A){let i=kd(A);switch(t){case kl:return n*e;case dr:return n*e/i.components*i.byteLength;case Ho:return n*e/i.components*i.byteLength;case Vl:return n*e*2/i.components*i.byteLength;case Jo:return n*e*2/i.components*i.byteLength;case Wl:return n*e*3/i.components*i.byteLength;case ZA:return n*e*4/i.components*i.byteLength;case qo:return n*e*4/i.components*i.byteLength;case pr:case gr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case mr:case wr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Zo:case Ko:return Math.max(n,16)*Math.max(e,8)/4;case Go:case jo:return Math.max(n,8)*Math.max(e,8)/2;case _o:case $o:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ea:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ta:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Aa:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case na:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ia:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case sa:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ra:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case oa:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case aa:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case la:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ca:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case fa:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ha:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ua:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case da:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case pa:case ga:case ma:return Math.ceil(n/4)*Math.ceil(e/4)*16;case wa:case Ma:return Math.ceil(n/4)*Math.ceil(e/4)*8;case va:case Ia:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function kd(n){switch(n){case rn:case Fl:return{byteLength:1,components:1};case hs:case Ll:case _n:return{byteLength:2,components:1};case Xo:case Yo:return{byteLength:2,components:4};case Kn:case Oo:case un:return{byteLength:4,components:1};case Nl:case zl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Rh(){let n=null,e=!1,t=null,A=null;function i(s,r){t(s,r),A=n.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(A=n.requestAnimationFrame(i),e=!0)},stop:function(){n.cancelAnimationFrame(A),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Hd(n){let e=new WeakMap;function t(o,a){let l=o.array,c=o.usage,f=l.byteLength,h=n.createBuffer();n.bindBuffer(a,h),n.bufferData(a,l,c),o.onUploadCallback();let u;if(l instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=n.SHORT;else if(l instanceof Uint32Array)u=n.UNSIGNED_INT;else if(l instanceof Int32Array)u=n.INT;else if(l instanceof Int8Array)u=n.BYTE;else if(l instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function A(o,a,l){let c=a.array,f=a.updateRanges;if(n.bindBuffer(l,o),f.length===0)n.bufferSubData(l,0,c);else{f.sort((u,g)=>u.start-g.start);let h=0;for(let u=1;u<f.length;u++){let g=f[h],w=f[u];w.start<=g.start+g.count+1?g.count=Math.max(g.count,w.start+w.count-g.start):(++h,f[h]=w)}f.length=h+1;for(let u=0,g=f.length;u<g;u++){let w=f[u];n.bufferSubData(l,w.start*c.BYTES_PER_ELEMENT,c,w.start,w.count)}a.clearUpdateRanges()}a.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let a=e.get(o);a&&(n.deleteBuffer(a.buffer),e.delete(o))}function r(o,a){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,a));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");A(l.buffer,o,a),l.version=o.version}}return{get:i,remove:s,update:r}}var Jd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qd=`#ifdef USE_ALPHAHASH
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
#endif`,Gd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_d=`#ifdef USE_AOMAP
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
#endif`,$d=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ep=`#ifdef USE_BATCHING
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
#endif`,tp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ap=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,np=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ip=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sp=`#ifdef USE_IRIDESCENCE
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
#endif`,rp=`#ifdef USE_BUMPMAP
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
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,up=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,dp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,pp=`#define PI 3.141592653589793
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
} // validated`,gp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,mp=`vec3 transformedNormal = objectNormal;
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
#endif`,wp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ip=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ep="gl_FragColor = linearToOutputTexel( gl_FragColor );",yp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qp=`#ifdef USE_ENVMAP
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
#endif`,bp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,xp=`#ifdef USE_ENVMAP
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
#endif`,Cp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sp=`#ifdef USE_ENVMAP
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
#endif`,Bp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dp=`#ifdef USE_GRADIENTMAP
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
}`,Up=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Np=`uniform bool receiveShadow;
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
#endif`,kp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xp=`PhysicalMaterial material;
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
#endif`,Yp=`struct PhysicalMaterial {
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
#endif`,Jp=`#if defined( RE_IndirectDiffuse )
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
#endif`,qp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_p=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$p=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,eg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tg=`#if defined( USE_POINTS_UV )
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
#endif`,Ag=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ng=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ig=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,og=`#ifdef USE_MORPHTARGETS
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
#endif`,ag=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ug=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dg=`#ifdef USE_NORMALMAP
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
#endif`,pg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wg=`#ifdef USE_IRIDESCENCEMAP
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
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ig=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Eg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xg=`#ifdef USE_ROUGHNESSMAP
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
#endif`,Sg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tg=`float getShadowMask() {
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
}`,Pg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rg=`#ifdef USE_SKINNING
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
#endif`,Dg=`#ifdef USE_SKINNING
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
#endif`,Lg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ng=`#if defined( TONE_MAPPING )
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kg=`#ifdef USE_TRANSMISSION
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
#endif`,Wg=`#ifdef USE_TRANSMISSION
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
#endif`,Vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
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
}`,Jg=`uniform sampler2D t2D;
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
}`,qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Zg=`varying vec3 vWorldDirection;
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
}`,Kg=`#include <common>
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
}`,_g=`#if DEPTH_PACKING == 3200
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
}`,$g=`#define DISTANCE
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
}`,e0=`#define DISTANCE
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
}`,t0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,A0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n0=`uniform float scale;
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
}`,i0=`uniform vec3 diffuse;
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
}`,s0=`#include <common>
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
}`,r0=`uniform vec3 diffuse;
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
}`,o0=`#define LAMBERT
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
}`,a0=`#define LAMBERT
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
}`,l0=`#define MATCAP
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
}`,c0=`#define MATCAP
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
}`,u0=`#define PHONG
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
}`,d0=`#define PHONG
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
}`,g0=`#define STANDARD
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
}`,m0=`#define TOON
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
}`,v0=`uniform vec3 diffuse;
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
}`,I0=`#include <common>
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
}`,y0=`uniform float rotation;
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
}`,Q0=`uniform vec3 diffuse;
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
}`,Tt={alphahash_fragment:Jd,alphahash_pars_fragment:qd,alphamap_fragment:Gd,alphamap_pars_fragment:Zd,alphatest_fragment:jd,alphatest_pars_fragment:Kd,aomap_fragment:_d,aomap_pars_fragment:$d,batching_pars_vertex:ep,batching_vertex:tp,begin_vertex:Ap,beginnormal_vertex:np,bsdfs:ip,iridescence_fragment:sp,bumpmap_pars_fragment:rp,clipping_planes_fragment:op,clipping_planes_pars_fragment:ap,clipping_planes_pars_vertex:lp,clipping_planes_vertex:cp,color_fragment:fp,color_pars_fragment:hp,color_pars_vertex:up,color_vertex:dp,common:pp,cube_uv_reflection_fragment:gp,defaultnormal_vertex:mp,displacementmap_pars_vertex:wp,displacementmap_vertex:Mp,emissivemap_fragment:vp,emissivemap_pars_fragment:Ip,colorspace_fragment:Ep,colorspace_pars_fragment:yp,envmap_fragment:Qp,envmap_common_pars_fragment:bp,envmap_pars_fragment:xp,envmap_pars_vertex:Cp,envmap_physical_pars_fragment:zp,envmap_vertex:Sp,fog_vertex:Bp,fog_pars_vertex:Tp,fog_fragment:Pp,fog_pars_fragment:Rp,gradientmap_pars_fragment:Dp,lightmap_pars_fragment:Up,lights_lambert_fragment:Fp,lights_lambert_pars_fragment:Lp,lights_pars_begin:Np,lights_toon_fragment:kp,lights_toon_pars_fragment:Wp,lights_phong_fragment:Vp,lights_phong_pars_fragment:Op,lights_physical_fragment:Xp,lights_physical_pars_fragment:Yp,lights_fragment_begin:Hp,lights_fragment_maps:Jp,lights_fragment_end:qp,logdepthbuf_fragment:Gp,logdepthbuf_pars_fragment:Zp,logdepthbuf_pars_vertex:jp,logdepthbuf_vertex:Kp,map_fragment:_p,map_pars_fragment:$p,map_particle_fragment:eg,map_particle_pars_fragment:tg,metalnessmap_fragment:Ag,metalnessmap_pars_fragment:ng,morphinstance_vertex:ig,morphcolor_vertex:sg,morphnormal_vertex:rg,morphtarget_pars_vertex:og,morphtarget_vertex:ag,normal_fragment_begin:lg,normal_fragment_maps:cg,normal_pars_fragment:fg,normal_pars_vertex:hg,normal_vertex:ug,normalmap_pars_fragment:dg,clearcoat_normal_fragment_begin:pg,clearcoat_normal_fragment_maps:gg,clearcoat_pars_fragment:mg,iridescence_pars_fragment:wg,opaque_fragment:Mg,packing:vg,premultiplied_alpha_fragment:Ig,project_vertex:Eg,dithering_fragment:yg,dithering_pars_fragment:Qg,roughnessmap_fragment:bg,roughnessmap_pars_fragment:xg,shadowmap_pars_fragment:Cg,shadowmap_pars_vertex:Sg,shadowmap_vertex:Bg,shadowmask_pars_fragment:Tg,skinbase_vertex:Pg,skinning_pars_vertex:Rg,skinning_vertex:Dg,skinnormal_vertex:Ug,specularmap_fragment:Fg,specularmap_pars_fragment:Lg,tonemapping_fragment:Ng,tonemapping_pars_fragment:zg,transmission_fragment:kg,transmission_pars_fragment:Wg,uv_pars_fragment:Vg,uv_pars_vertex:Og,uv_vertex:Xg,worldpos_vertex:Yg,background_vert:Hg,background_frag:Jg,backgroundCube_vert:qg,backgroundCube_frag:Gg,cube_vert:Zg,cube_frag:jg,depth_vert:Kg,depth_frag:_g,distanceRGBA_vert:$g,distanceRGBA_frag:e0,equirect_vert:t0,equirect_frag:A0,linedashed_vert:n0,linedashed_frag:i0,meshbasic_vert:s0,meshbasic_frag:r0,meshlambert_vert:o0,meshlambert_frag:a0,meshmatcap_vert:l0,meshmatcap_frag:c0,meshnormal_vert:f0,meshnormal_frag:h0,meshphong_vert:u0,meshphong_frag:d0,meshphysical_vert:p0,meshphysical_frag:g0,meshtoon_vert:m0,meshtoon_frag:w0,points_vert:M0,points_frag:v0,shadow_vert:I0,shadow_frag:E0,sprite_vert:y0,sprite_frag:Q0},je={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xt}},envmap:{envMap:{value:null},envMapRotation:{value:new xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xt},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0},uvTransform:{value:new xt}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}}},yA={basic:{uniforms:dA([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.fog]),vertexShader:Tt.meshbasic_vert,fragmentShader:Tt.meshbasic_frag},lambert:{uniforms:dA([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.fog,je.lights,{emissive:{value:new Ct(0)}}]),vertexShader:Tt.meshlambert_vert,fragmentShader:Tt.meshlambert_frag},phong:{uniforms:dA([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.fog,je.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30}}]),vertexShader:Tt.meshphong_vert,fragmentShader:Tt.meshphong_frag},standard:{uniforms:dA([je.common,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.roughnessmap,je.metalnessmap,je.fog,je.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag},toon:{uniforms:dA([je.common,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.gradientmap,je.fog,je.lights,{emissive:{value:new Ct(0)}}]),vertexShader:Tt.meshtoon_vert,fragmentShader:Tt.meshtoon_frag},matcap:{uniforms:dA([je.common,je.bumpmap,je.normalmap,je.displacementmap,je.fog,{matcap:{value:null}}]),vertexShader:Tt.meshmatcap_vert,fragmentShader:Tt.meshmatcap_frag},points:{uniforms:dA([je.points,je.fog]),vertexShader:Tt.points_vert,fragmentShader:Tt.points_frag},dashed:{uniforms:dA([je.common,je.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tt.linedashed_vert,fragmentShader:Tt.linedashed_frag},depth:{uniforms:dA([je.common,je.displacementmap]),vertexShader:Tt.depth_vert,fragmentShader:Tt.depth_frag},normal:{uniforms:dA([je.common,je.bumpmap,je.normalmap,je.displacementmap,{opacity:{value:1}}]),vertexShader:Tt.meshnormal_vert,fragmentShader:Tt.meshnormal_frag},sprite:{uniforms:dA([je.sprite,je.fog]),vertexShader:Tt.sprite_vert,fragmentShader:Tt.sprite_frag},background:{uniforms:{uvTransform:{value:new xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tt.background_vert,fragmentShader:Tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xt}},vertexShader:Tt.backgroundCube_vert,fragmentShader:Tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tt.cube_vert,fragmentShader:Tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tt.equirect_vert,fragmentShader:Tt.equirect_frag},distanceRGBA:{uniforms:dA([je.common,je.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tt.distanceRGBA_vert,fragmentShader:Tt.distanceRGBA_frag},shadow:{uniforms:dA([je.lights,je.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:Tt.shadow_vert,fragmentShader:Tt.shadow_frag}};yA.physical={uniforms:dA([yA.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xt},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xt},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xt},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xt},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xt},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xt}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag};var Ea={r:0,b:0,g:0},bi=new nn,b0=new Ot;function x0(n,e,t,A,i,s,r){let o=new Ct(0),a=s===!0?0:1,l,c,f=null,h=0,u=null;function g(E){let M=E.isScene===!0?E.background:null;return M&&M.isTexture&&(M=(E.backgroundBlurriness>0?t:e).get(M)),M}function w(E){let M=!1,F=g(E);F===null?d(o,a):F&&F.isColor&&(d(F,1),M=!0);let P=n.xr.getEnvironmentBlendMode();P==="additive"?A.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&A.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(A.buffers.depth.setTest(!0),A.buffers.depth.setMask(!0),A.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(E,M){let F=g(M);F&&(F.isCubeTexture||F.mapping===hr)?(c===void 0&&(c=new Xt(new fn(1,1,1),new $t({name:"BackgroundCubeMaterial",uniforms:Qi(yA.backgroundCube.uniforms),vertexShader:yA.backgroundCube.vertexShader,fragmentShader:yA.backgroundCube.fragmentShader,side:EA,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(P,V,q){this.matrixWorld.copyPosition(q.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),bi.copy(M.backgroundRotation),bi.x*=-1,bi.y*=-1,bi.z*=-1,F.isCubeTexture&&F.isRenderTargetTexture===!1&&(bi.y*=-1,bi.z*=-1),c.material.uniforms.envMap.value=F,c.material.uniforms.flipEnvMap.value=F.isCubeTexture&&F.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(b0.makeRotationFromEuler(bi)),c.material.toneMapped=Ft.getTransfer(F.colorSpace)!==Nt,(f!==F||h!==F.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,f=F,h=F.version,u=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):F&&F.isTexture&&(l===void 0&&(l=new Xt(new NA(2,2),new $t({name:"BackgroundMaterial",uniforms:Qi(yA.background.uniforms),vertexShader:yA.background.vertexShader,fragmentShader:yA.background.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=F,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Ft.getTransfer(F.colorSpace)!==Nt,F.matrixAutoUpdate===!0&&F.updateMatrix(),l.material.uniforms.uvTransform.value.copy(F.matrix),(f!==F||h!==F.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=F,h=F.version,u=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function d(E,M){E.getRGB(Ea,ql(n)),A.buffers.color.setClear(Ea.r,Ea.g,Ea.b,M,r)}function Q(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(E,M=1){o.set(E),a=M,d(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,d(o,a)},render:w,addToRenderList:p,dispose:Q}}function C0(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),A={},i=h(null),s=i,r=!1;function o(y,O,ne,re,ce){let ue=!1,de=f(re,ne,O);s!==de&&(s=de,l(s.object)),ue=u(y,re,ne,ce),ue&&g(y,re,ne,ce),ce!==null&&e.update(ce,n.ELEMENT_ARRAY_BUFFER),(ue||r)&&(r=!1,M(y,O,ne,re),ce!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(ce).buffer))}function a(){return n.createVertexArray()}function l(y){return n.bindVertexArray(y)}function c(y){return n.deleteVertexArray(y)}function f(y,O,ne){let re=ne.wireframe===!0,ce=A[y.id];ce===void 0&&(ce={},A[y.id]=ce);let ue=ce[O.id];ue===void 0&&(ue={},ce[O.id]=ue);let de=ue[re];return de===void 0&&(de=h(a()),ue[re]=de),de}function h(y){let O=[],ne=[],re=[];for(let ce=0;ce<t;ce++)O[ce]=0,ne[ce]=0,re[ce]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:ne,attributeDivisors:re,object:y,attributes:{},index:null}}function u(y,O,ne,re){let ce=s.attributes,ue=O.attributes,de=0,Be=ne.getAttributes();for(let fe in Be)if(Be[fe].location>=0){let Ve=ce[fe],it=ue[fe];if(it===void 0&&(fe==="instanceMatrix"&&y.instanceMatrix&&(it=y.instanceMatrix),fe==="instanceColor"&&y.instanceColor&&(it=y.instanceColor)),Ve===void 0||Ve.attribute!==it||it&&Ve.data!==it.data)return!0;de++}return s.attributesNum!==de||s.index!==re}function g(y,O,ne,re){let ce={},ue=O.attributes,de=0,Be=ne.getAttributes();for(let fe in Be)if(Be[fe].location>=0){let Ve=ue[fe];Ve===void 0&&(fe==="instanceMatrix"&&y.instanceMatrix&&(Ve=y.instanceMatrix),fe==="instanceColor"&&y.instanceColor&&(Ve=y.instanceColor));let it={};it.attribute=Ve,Ve&&Ve.data&&(it.data=Ve.data),ce[fe]=it,de++}s.attributes=ce,s.attributesNum=de,s.index=re}function w(){let y=s.newAttributes;for(let O=0,ne=y.length;O<ne;O++)y[O]=0}function p(y){d(y,0)}function d(y,O){let ne=s.newAttributes,re=s.enabledAttributes,ce=s.attributeDivisors;ne[y]=1,re[y]===0&&(n.enableVertexAttribArray(y),re[y]=1),ce[y]!==O&&(n.vertexAttribDivisor(y,O),ce[y]=O)}function Q(){let y=s.newAttributes,O=s.enabledAttributes;for(let ne=0,re=O.length;ne<re;ne++)O[ne]!==y[ne]&&(n.disableVertexAttribArray(ne),O[ne]=0)}function E(y,O,ne,re,ce,ue,de){de===!0?n.vertexAttribIPointer(y,O,ne,ce,ue):n.vertexAttribPointer(y,O,ne,re,ce,ue)}function M(y,O,ne,re){w();let ce=re.attributes,ue=ne.getAttributes(),de=O.defaultAttributeValues;for(let Be in ue){let fe=ue[Be];if(fe.location>=0){let We=ce[Be];if(We===void 0&&(Be==="instanceMatrix"&&y.instanceMatrix&&(We=y.instanceMatrix),Be==="instanceColor"&&y.instanceColor&&(We=y.instanceColor)),We!==void 0){let Ve=We.normalized,it=We.itemSize,wt=e.get(We);if(wt===void 0)continue;let vt=wt.buffer,pt=wt.type,pe=wt.bytesPerElement,ee=pt===n.INT||pt===n.UNSIGNED_INT||We.gpuType===Oo;if(We.isInterleavedBufferAttribute){let se=We.data,ze=se.stride,tt=We.offset;if(se.isInstancedInterleavedBuffer){for(let De=0;De<fe.locationSize;De++)d(fe.location+De,se.meshPerAttribute);y.isInstancedMesh!==!0&&re._maxInstanceCount===void 0&&(re._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let De=0;De<fe.locationSize;De++)p(fe.location+De);n.bindBuffer(n.ARRAY_BUFFER,vt);for(let De=0;De<fe.locationSize;De++)E(fe.location+De,it/fe.locationSize,pt,Ve,ze*pe,(tt+it/fe.locationSize*De)*pe,ee)}else{if(We.isInstancedBufferAttribute){for(let se=0;se<fe.locationSize;se++)d(fe.location+se,We.meshPerAttribute);y.isInstancedMesh!==!0&&re._maxInstanceCount===void 0&&(re._maxInstanceCount=We.meshPerAttribute*We.count)}else for(let se=0;se<fe.locationSize;se++)p(fe.location+se);n.bindBuffer(n.ARRAY_BUFFER,vt);for(let se=0;se<fe.locationSize;se++)E(fe.location+se,it/fe.locationSize,pt,Ve,it*pe,it/fe.locationSize*se*pe,ee)}}else if(de!==void 0){let Ve=de[Be];if(Ve!==void 0)switch(Ve.length){case 2:n.vertexAttrib2fv(fe.location,Ve);break;case 3:n.vertexAttrib3fv(fe.location,Ve);break;case 4:n.vertexAttrib4fv(fe.location,Ve);break;default:n.vertexAttrib1fv(fe.location,Ve)}}}}Q()}function F(){q();for(let y in A){let O=A[y];for(let ne in O){let re=O[ne];for(let ce in re)c(re[ce].object),delete re[ce];delete O[ne]}delete A[y]}}function P(y){if(A[y.id]===void 0)return;let O=A[y.id];for(let ne in O){let re=O[ne];for(let ce in re)c(re[ce].object),delete re[ce];delete O[ne]}delete A[y.id]}function V(y){for(let O in A){let ne=A[O];if(ne[y.id]===void 0)continue;let re=ne[y.id];for(let ce in re)c(re[ce].object),delete re[ce];delete ne[y.id]}}function q(){x(),r=!0,s!==i&&(s=i,l(s.object))}function x(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:q,resetDefaultState:x,dispose:F,releaseStatesOfGeometry:P,releaseStatesOfProgram:V,initAttributes:w,enableAttribute:p,disableUnusedAttributes:Q}}function S0(n,e,t){let A;function i(l){A=l}function s(l,c){n.drawArrays(A,l,c),t.update(c,A,1)}function r(l,c,f){f!==0&&(n.drawArraysInstanced(A,l,c,f),t.update(c,A,f))}function o(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(A,l,0,c,0,f);let u=0;for(let g=0;g<f;g++)u+=c[g];t.update(u,A,1)}function a(l,c,f,h){if(f===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<l.length;g++)r(l[g],c[g],h[g]);else{u.multiDrawArraysInstancedWEBGL(A,l,0,c,0,h,0,f);let g=0;for(let w=0;w<f;w++)g+=c[w]*h[w];t.update(g,A,1)}}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=a}function B0(n,e,t,A){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let V=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(V.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(V){return!(V!==ZA&&A.convert(V)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(V){let q=V===_n&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(V!==rn&&A.convert(V)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&V!==un&&!q)}function a(V){if(V==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";V="mediump"}return V==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",c=a(l);c!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);let f=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),Q=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),F=g>0,P=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:a,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:u,maxVertexTextures:g,maxTextureSize:w,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:Q,maxVaryings:E,maxFragmentUniforms:M,vertexTextures:F,maxSamples:P}}function T0(n){let e=this,t=null,A=0,i=!1,s=!1,r=new an,o=new xt,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let u=f.length!==0||h||A!==0||i;return i=h,A=f.length,u},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=c(f,h,0)},this.setState=function(f,h,u){let g=f.clippingPlanes,w=f.clipIntersection,p=f.clipShadows,d=n.get(f);if(!i||g===null||g.length===0||s&&!p)s?c(null):l();else{let Q=s?0:A,E=Q*4,M=d.clippingState||null;a.value=M,M=c(g,h,E,u);for(let F=0;F!==E;++F)M[F]=t[F];d.clippingState=M,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=Q}};function l(){a.value!==t&&(a.value=t,a.needsUpdate=A>0),e.numPlanes=A,e.numIntersection=0}function c(f,h,u,g){let w=f!==null?f.length:0,p=null;if(w!==0){if(p=a.value,g!==!0||p===null){let d=u+w*4,Q=h.matrixWorldInverse;o.getNormalMatrix(Q),(p===null||p.length<d)&&(p=new Float32Array(d));for(let E=0,M=u;E!==w;++E,M+=4)r.copy(f[E]).applyMatrix4(Q,o),r.normal.toArray(p,M),p[M+3]=r.constant}a.value=p,a.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,p}}function P0(n){let e=new WeakMap;function t(r,o){return o===ko?r.mapping=Ei:o===Wo&&(r.mapping=yi),r}function A(r){if(r&&r.isTexture){let o=r.mapping;if(o===ko||o===Wo)if(e.has(r)){let a=e.get(r).texture;return t(a,r.mapping)}else{let a=r.image;if(a&&a.height>0){let l=new fo(a.height);return l.fromEquirectangularTexture(n,r),e.set(r,l),r.addEventListener("dispose",i),t(l.texture,r.mapping)}else return null}}return r}function i(r){let o=r.target;o.removeEventListener("dispose",i);let a=e.get(o);a!==void 0&&(e.delete(o),a.dispose())}function s(){e=new WeakMap}return{get:A,dispose:s}}var gs=4,lh=[.125,.215,.35,.446,.526,.582],Si=20,_l=new Tn,ch=new Ct,$l=null,ec=0,tc=0,Ac=!1,Ci=(1+Math.sqrt(5))/2,ps=1/Ci,fh=[new Y(-Ci,ps,0),new Y(Ci,ps,0),new Y(-ps,0,Ci),new Y(ps,0,Ci),new Y(0,Ci,-ps),new Y(0,Ci,ps),new Y(-1,1,-1),new Y(1,1,-1),new Y(-1,1,1),new Y(1,1,1)],R0=new Y,ba=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,A=.1,i=100,s={}){let{size:r=256,position:o=R0}=s;$l=this._renderer.getRenderTarget(),ec=this._renderer.getActiveCubeFace(),tc=this._renderer.getActiveMipmapLevel(),Ac=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,A,i,a,o),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget($l,ec,tc),this._renderer.xr.enabled=Ac,e.scissorTest=!1,ya(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ei||e.mapping===yi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),$l=this._renderer.getRenderTarget(),ec=this._renderer.getActiveCubeFace(),tc=this._renderer.getActiveMipmapLevel(),Ac=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let A=t||this._allocateTargets();return this._textureToCubeUV(e,A),this._applyPMREM(A),this._cleanup(A),A}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,A={magFilter:xA,minFilter:xA,generateMipmaps:!1,type:_n,format:ZA,colorSpace:ui,depthBuffer:!1},i=hh(e,t,A);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hh(e,t,A);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=D0(s)),this._blurMaterial=U0(s,e,t)}return i}_compileMaterial(e){let t=new Xt(this._lodPlanes[0],e);this._renderer.compile(t,_l)}_sceneToCubeUV(e,t,A,i,s){let a=new hA(90,1,t,A),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,u=f.toneMapping;f.getClearColor(ch),f.toneMapping=Pn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(i),f.clearDepth(),f.setRenderTarget(null));let w=new FA({name:"PMREM.Background",side:EA,depthWrite:!1,depthTest:!1}),p=new Xt(new fn,w),d=!1,Q=e.background;Q?Q.isColor&&(w.color.copy(Q),e.background=null,d=!0):(w.color.copy(ch),d=!0);for(let E=0;E<6;E++){let M=E%3;M===0?(a.up.set(0,l[E],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+c[E],s.y,s.z)):M===1?(a.up.set(0,0,l[E]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+c[E],s.z)):(a.up.set(0,l[E],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+c[E]));let F=this._cubeSize;ya(i,M*F,E>2?F:0,F,F),f.setRenderTarget(i),d&&f.render(p,a),f.render(e,a)}p.geometry.dispose(),p.material.dispose(),f.toneMapping=u,f.autoClear=h,e.background=Q}_textureToCubeUV(e,t){let A=this._renderer,i=e.mapping===Ei||e.mapping===yi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=dh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=uh());let s=i?this._cubemapMaterial:this._equirectMaterial,r=new Xt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let a=this._cubeSize;ya(t,0,0,3*a,2*a),A.setRenderTarget(t),A.render(r,_l)}_applyPMREM(e){let t=this._renderer,A=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=fh[(i-s-1)%fh.length];this._blur(e,s-1,s,r,o)}t.autoClear=A}_blur(e,t,A,i,s){let r=this._pingPongRenderTarget;this._halfBlur(e,r,t,A,i,"latitudinal",s),this._halfBlur(r,e,A,A,i,"longitudinal",s)}_halfBlur(e,t,A,i,s,r,o){let a=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,f=new Xt(this._lodPlanes[i],l),h=l.uniforms,u=this._sizeLods[A]-1,g=isFinite(s)?Math.PI/(2*u):2*Math.PI/(2*Si-1),w=s/g,p=isFinite(s)?1+Math.floor(c*w):Si;p>Si&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Si}`);let d=[],Q=0;for(let V=0;V<Si;++V){let q=V/w,x=Math.exp(-q*q/2);d.push(x),V===0?Q+=x:V<p&&(Q+=2*x)}for(let V=0;V<d.length;V++)d[V]=d[V]/Q;h.envMap.value=e.texture,h.samples.value=p,h.weights.value=d,h.latitudinal.value=r==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:E}=this;h.dTheta.value=g,h.mipInt.value=E-A;let M=this._sizeLods[i],F=3*M*(i>E-gs?i-E+gs:0),P=4*(this._cubeSize-M);ya(t,F,P,3*M,2*M),a.setRenderTarget(t),a.render(f,_l)}};function D0(n){let e=[],t=[],A=[],i=n,s=n-gs+1+lh.length;for(let r=0;r<s;r++){let o=Math.pow(2,i);t.push(o);let a=1/o;r>n-gs?a=lh[r-n+gs-1]:r===0&&(a=0),A.push(a);let l=1/(o-2),c=-l,f=1+l,h=[c,c,f,c,f,f,c,c,f,f,c,f],u=6,g=6,w=3,p=2,d=1,Q=new Float32Array(w*g*u),E=new Float32Array(p*g*u),M=new Float32Array(d*g*u);for(let P=0;P<u;P++){let V=P%3*2/3-1,q=P>2?0:-1,x=[V,q,0,V+2/3,q,0,V+2/3,q+1,0,V,q,0,V+2/3,q+1,0,V,q+1,0];Q.set(x,w*g*P),E.set(h,p*g*P);let y=[P,P,P,P,P,P];M.set(y,d*g*P)}let F=new Jt;F.setAttribute("position",new qt(Q,w)),F.setAttribute("uv",new qt(E,p)),F.setAttribute("faceIndex",new qt(M,d)),e.push(F),i>gs&&i--}return{lodPlanes:e,sizeLods:t,sigmas:A}}function hh(n,e,t){let A=new SA(n,e,t);return A.texture.mapping=hr,A.texture.name="PMREM.cubeUv",A.scissorTest=!0,A}function ya(n,e,t,A,i){n.viewport.set(e,t,A,i),n.scissor.set(e,t,A,i)}function U0(n,e,t){let A=new Float32Array(Si),i=new Y(0,1,0);return new $t({name:"SphericalGaussianBlur",defines:{n:Si,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:A},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:hc(),fragmentShader:`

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
		`,blending:sn,depthTest:!1,depthWrite:!1})}function uh(){return new $t({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hc(),fragmentShader:`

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
		`,blending:sn,depthTest:!1,depthWrite:!1})}function dh(){return new $t({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:sn,depthTest:!1,depthWrite:!1})}function hc(){return`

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
	`}function F0(n){let e=new WeakMap,t=null;function A(o){if(o&&o.isTexture){let a=o.mapping,l=a===ko||a===Wo,c=a===Ei||a===yi;if(l||c){let f=e.get(o),h=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new ba(n)),f=l?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{let u=o.image;return l&&u&&u.height>0||c&&u&&i(u)?(t===null&&(t=new ba(n)),f=l?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",s),f.texture):null}}}return o}function i(o){let a=0,l=6;for(let c=0;c<l;c++)o[c]!==void 0&&a++;return a===l}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:A,dispose:r}}function L0(n){let e={};function t(A){if(e[A]!==void 0)return e[A];let i;switch(A){case"WEBGL_depth_texture":i=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=n.getExtension(A)}return e[A]=i,i}return{has:function(A){return t(A)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(A){let i=t(A);return i===null&&As("THREE.WebGLRenderer: "+A+" extension not supported."),i}}}function N0(n,e,t,A){let i={},s=new WeakMap;function r(f){let h=f.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",r),delete i[h.id];let u=s.get(h);u&&(e.remove(u),s.delete(h)),A.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(f,h){return i[h.id]===!0||(h.addEventListener("dispose",r),i[h.id]=!0,t.memory.geometries++),h}function a(f){let h=f.attributes;for(let u in h)e.update(h[u],n.ARRAY_BUFFER)}function l(f){let h=[],u=f.index,g=f.attributes.position,w=0;if(u!==null){let Q=u.array;w=u.version;for(let E=0,M=Q.length;E<M;E+=3){let F=Q[E+0],P=Q[E+1],V=Q[E+2];h.push(F,P,P,V,V,F)}}else if(g!==void 0){let Q=g.array;w=g.version;for(let E=0,M=Q.length/3-1;E<M;E+=3){let F=E+0,P=E+1,V=E+2;h.push(F,P,P,V,V,F)}}else return;let p=new(Jl(h)?Ys:Xs)(h,1);p.version=w;let d=s.get(f);d&&e.remove(d),s.set(f,p)}function c(f){let h=s.get(f);if(h){let u=f.index;u!==null&&h.version<u.version&&l(f)}else l(f);return s.get(f)}return{get:o,update:a,getWireframeAttribute:c}}function z0(n,e,t){let A;function i(h){A=h}let s,r;function o(h){s=h.type,r=h.bytesPerElement}function a(h,u){n.drawElements(A,u,s,h*r),t.update(u,A,1)}function l(h,u,g){g!==0&&(n.drawElementsInstanced(A,u,s,h*r,g),t.update(u,A,g))}function c(h,u,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(A,u,0,s,h,0,g);let p=0;for(let d=0;d<g;d++)p+=u[d];t.update(p,A,1)}function f(h,u,g,w){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<h.length;d++)l(h[d]/r,u[d],w[d]);else{p.multiDrawElementsInstancedWEBGL(A,u,0,s,h,0,w,0,g);let d=0;for(let Q=0;Q<g;Q++)d+=u[Q]*w[Q];t.update(d,A,1)}}this.setMode=i,this.setIndex=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c,this.renderMultiDrawInstances=f}function k0(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function A(s,r,o){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:A}}function W0(n,e,t){let A=new WeakMap,i=new zt;function s(r,o,a){let l=r.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=c!==void 0?c.length:0,h=A.get(o);if(h===void 0||h.count!==f){let x=function(){V.dispose(),A.delete(o),o.removeEventListener("dispose",x)};h!==void 0&&h.texture.dispose();let u=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,w=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],Q=o.morphAttributes.color||[],E=0;u===!0&&(E=1),g===!0&&(E=2),w===!0&&(E=3);let M=o.attributes.position.count*E,F=1;M>e.maxTextureSize&&(F=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let P=new Float32Array(M*F*4*f),V=new Vs(P,M,F,f);V.type=un,V.needsUpdate=!0;let q=E*4;for(let y=0;y<f;y++){let O=p[y],ne=d[y],re=Q[y],ce=M*F*4*y;for(let ue=0;ue<O.count;ue++){let de=ue*q;u===!0&&(i.fromBufferAttribute(O,ue),P[ce+de+0]=i.x,P[ce+de+1]=i.y,P[ce+de+2]=i.z,P[ce+de+3]=0),g===!0&&(i.fromBufferAttribute(ne,ue),P[ce+de+4]=i.x,P[ce+de+5]=i.y,P[ce+de+6]=i.z,P[ce+de+7]=0),w===!0&&(i.fromBufferAttribute(re,ue),P[ce+de+8]=i.x,P[ce+de+9]=i.y,P[ce+de+10]=i.z,P[ce+de+11]=re.itemSize===4?i.w:1)}}h={count:f,texture:V,size:new Fe(M,F)},A.set(o,h),o.addEventListener("dispose",x)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)a.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let u=0;for(let w=0;w<l.length;w++)u+=l[w];let g=o.morphTargetsRelative?1:1-u;a.getUniforms().setValue(n,"morphTargetBaseInfluence",g),a.getUniforms().setValue(n,"morphTargetInfluences",l)}a.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),a.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function V0(n,e,t,A){let i=new WeakMap;function s(a){let l=A.render.frame,c=a.geometry,f=e.get(a,c);if(i.get(f)!==l&&(e.update(f),i.set(f,l)),a.isInstancedMesh&&(a.hasEventListener("dispose",o)===!1&&a.addEventListener("dispose",o),i.get(a)!==l&&(t.update(a.instanceMatrix,n.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,n.ARRAY_BUFFER),i.set(a,l))),a.isSkinnedMesh){let h=a.skeleton;i.get(h)!==l&&(h.update(),i.set(h,l))}return f}function r(){i=new WeakMap}function o(a){let l=a.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:r}}var Dh=new CA,ph=new di(1,1),Uh=new Vs,Fh=new lo,Lh=new Js,gh=[],mh=[],wh=new Float32Array(16),Mh=new Float32Array(9),vh=new Float32Array(4);function ws(n,e,t){let A=n[0];if(A<=0||A>0)return n;let i=e*t,s=gh[i];if(s===void 0&&(s=new Float32Array(i),gh[i]=s),e!==0){A.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=t,n[r].toArray(s,o)}return s}function eA(n,e){if(n.length!==e.length)return!1;for(let t=0,A=n.length;t<A;t++)if(n[t]!==e[t])return!1;return!0}function tA(n,e){for(let t=0,A=e.length;t<A;t++)n[t]=e[t]}function Ca(n,e){let t=mh[e];t===void 0&&(t=new Int32Array(e),mh[e]=t);for(let A=0;A!==e;++A)t[A]=n.allocateTextureUnit();return t}function O0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function X0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(eA(t,e))return;n.uniform2fv(this.addr,e),tA(t,e)}}function Y0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(eA(t,e))return;n.uniform3fv(this.addr,e),tA(t,e)}}function H0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(eA(t,e))return;n.uniform4fv(this.addr,e),tA(t,e)}}function J0(n,e){let t=this.cache,A=e.elements;if(A===void 0){if(eA(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),tA(t,e)}else{if(eA(t,A))return;vh.set(A),n.uniformMatrix2fv(this.addr,!1,vh),tA(t,A)}}function q0(n,e){let t=this.cache,A=e.elements;if(A===void 0){if(eA(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),tA(t,e)}else{if(eA(t,A))return;Mh.set(A),n.uniformMatrix3fv(this.addr,!1,Mh),tA(t,A)}}function G0(n,e){let t=this.cache,A=e.elements;if(A===void 0){if(eA(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),tA(t,e)}else{if(eA(t,A))return;wh.set(A),n.uniformMatrix4fv(this.addr,!1,wh),tA(t,A)}}function Z0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function j0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(eA(t,e))return;n.uniform2iv(this.addr,e),tA(t,e)}}function K0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(eA(t,e))return;n.uniform3iv(this.addr,e),tA(t,e)}}function _0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(eA(t,e))return;n.uniform4iv(this.addr,e),tA(t,e)}}function $0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function em(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(eA(t,e))return;n.uniform2uiv(this.addr,e),tA(t,e)}}function tm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(eA(t,e))return;n.uniform3uiv(this.addr,e),tA(t,e)}}function Am(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(eA(t,e))return;n.uniform4uiv(this.addr,e),tA(t,e)}}function nm(n,e,t){let A=this.cache,i=t.allocateTextureUnit();A[0]!==i&&(n.uniform1i(this.addr,i),A[0]=i);let s;this.type===n.SAMPLER_2D_SHADOW?(ph.compareFunction=Xl,s=ph):s=Dh,t.setTexture2D(e||s,i)}function im(n,e,t){let A=this.cache,i=t.allocateTextureUnit();A[0]!==i&&(n.uniform1i(this.addr,i),A[0]=i),t.setTexture3D(e||Fh,i)}function sm(n,e,t){let A=this.cache,i=t.allocateTextureUnit();A[0]!==i&&(n.uniform1i(this.addr,i),A[0]=i),t.setTextureCube(e||Lh,i)}function rm(n,e,t){let A=this.cache,i=t.allocateTextureUnit();A[0]!==i&&(n.uniform1i(this.addr,i),A[0]=i),t.setTexture2DArray(e||Uh,i)}function om(n){switch(n){case 5126:return O0;case 35664:return X0;case 35665:return Y0;case 35666:return H0;case 35674:return J0;case 35675:return q0;case 35676:return G0;case 5124:case 35670:return Z0;case 35667:case 35671:return j0;case 35668:case 35672:return K0;case 35669:case 35673:return _0;case 5125:return $0;case 36294:return em;case 36295:return tm;case 36296:return Am;case 35678:case 36198:case 36298:case 36306:case 35682:return nm;case 35679:case 36299:case 36307:return im;case 35680:case 36300:case 36308:case 36293:return sm;case 36289:case 36303:case 36311:case 36292:return rm}}function am(n,e){n.uniform1fv(this.addr,e)}function lm(n,e){let t=ws(e,this.size,2);n.uniform2fv(this.addr,t)}function cm(n,e){let t=ws(e,this.size,3);n.uniform3fv(this.addr,t)}function fm(n,e){let t=ws(e,this.size,4);n.uniform4fv(this.addr,t)}function hm(n,e){let t=ws(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function um(n,e){let t=ws(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function dm(n,e){let t=ws(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function pm(n,e){n.uniform1iv(this.addr,e)}function gm(n,e){n.uniform2iv(this.addr,e)}function mm(n,e){n.uniform3iv(this.addr,e)}function wm(n,e){n.uniform4iv(this.addr,e)}function Mm(n,e){n.uniform1uiv(this.addr,e)}function vm(n,e){n.uniform2uiv(this.addr,e)}function Im(n,e){n.uniform3uiv(this.addr,e)}function Em(n,e){n.uniform4uiv(this.addr,e)}function ym(n,e,t){let A=this.cache,i=e.length,s=Ca(t,i);eA(A,s)||(n.uniform1iv(this.addr,s),tA(A,s));for(let r=0;r!==i;++r)t.setTexture2D(e[r]||Dh,s[r])}function Qm(n,e,t){let A=this.cache,i=e.length,s=Ca(t,i);eA(A,s)||(n.uniform1iv(this.addr,s),tA(A,s));for(let r=0;r!==i;++r)t.setTexture3D(e[r]||Fh,s[r])}function bm(n,e,t){let A=this.cache,i=e.length,s=Ca(t,i);eA(A,s)||(n.uniform1iv(this.addr,s),tA(A,s));for(let r=0;r!==i;++r)t.setTextureCube(e[r]||Lh,s[r])}function xm(n,e,t){let A=this.cache,i=e.length,s=Ca(t,i);eA(A,s)||(n.uniform1iv(this.addr,s),tA(A,s));for(let r=0;r!==i;++r)t.setTexture2DArray(e[r]||Uh,s[r])}function Cm(n){switch(n){case 5126:return am;case 35664:return lm;case 35665:return cm;case 35666:return fm;case 35674:return hm;case 35675:return um;case 35676:return dm;case 5124:case 35670:return pm;case 35667:case 35671:return gm;case 35668:case 35672:return mm;case 35669:case 35673:return wm;case 5125:return Mm;case 36294:return vm;case 36295:return Im;case 36296:return Em;case 35678:case 36198:case 36298:case 36306:case 35682:return ym;case 35679:case 36299:case 36307:return Qm;case 35680:case 36300:case 36308:case 36293:return bm;case 36289:case 36303:case 36311:case 36292:return xm}}var ic=class{constructor(e,t,A){this.id=e,this.addr=A,this.cache=[],this.type=t.type,this.setValue=om(t.type)}},sc=class{constructor(e,t,A){this.id=e,this.addr=A,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Cm(t.type)}},rc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,A){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(e,t[o.id],A)}}},nc=/(\w+)(\])?(\[|\.)?/g;function Ih(n,e){n.seq.push(e),n.map[e.id]=e}function Sm(n,e,t){let A=n.name,i=A.length;for(nc.lastIndex=0;;){let s=nc.exec(A),r=nc.lastIndex,o=s[1],a=s[2]==="]",l=s[3];if(a&&(o=o|0),l===void 0||l==="["&&r+2===i){Ih(t,l===void 0?new ic(o,n,e):new sc(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new rc(o),Ih(t,f)),t=f}}}var ms=class{constructor(e,t){this.seq=[],this.map={};let A=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<A;++i){let s=e.getActiveUniform(t,i),r=e.getUniformLocation(t,s.name);Sm(s,r,this)}}setValue(e,t,A,i){let s=this.map[t];s!==void 0&&s.setValue(e,A,i)}setOptional(e,t,A){let i=t[A];i!==void 0&&this.setValue(e,A,i)}static upload(e,t,A,i){for(let s=0,r=t.length;s!==r;++s){let o=t[s],a=A[o.id];a.needsUpdate!==!1&&o.setValue(e,a.value,i)}}static seqWithValue(e,t){let A=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];r.id in t&&A.push(r)}return A}};function Eh(n,e,t){let A=n.createShader(e);return n.shaderSource(A,t),n.compileShader(A),A}var Bm=37297,Tm=0;function Pm(n,e){let t=n.split(`
`),A=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let r=i;r<s;r++){let o=r+1;A.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return A.join(`
`)}var yh=new xt;function Rm(n){Ft._getMatrix(yh,Ft.workingColorSpace,n);let e=`mat3( ${yh.elements.map(t=>t.toFixed(4))} )`;switch(Ft.getTransfer(n)){case zs:return[e,"LinearTransferOETF"];case Nt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Qh(n,e,t){let A=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(A&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Pm(n.getShaderSource(e),o)}else return s}function Dm(n,e){let t=Rm(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Um(n,e){let t;switch(e){case Nf:t="Linear";break;case zf:t="Reinhard";break;case kf:t="Cineon";break;case Wf:t="ACESFilmic";break;case Of:t="AgX";break;case Xf:t="Neutral";break;case Vf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Qa=new Y;function Fm(){Ft.getLuminanceCoefficients(Qa);let n=Qa.x.toFixed(4),e=Qa.y.toFixed(4),t=Qa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lm(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vr).join(`
`)}function Nm(n){let e=[];for(let t in n){let A=n[t];A!==!1&&e.push("#define "+t+" "+A)}return e.join(`
`)}function zm(n,e){let t={},A=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let i=0;i<A;i++){let s=n.getActiveAttrib(e,i),r=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[r]={type:s.type,location:n.getAttribLocation(e,r),locationSize:o}}return t}function vr(n){return n!==""}function bh(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function xh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var km=/^[ \t]*#include +<([\w\d./]+)>/gm;function oc(n){return n.replace(km,Vm)}var Wm=new Map;function Vm(n,e){let t=Tt[e];if(t===void 0){let A=Wm.get(e);if(A!==void 0)t=Tt[A],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,A);else throw new Error("Can not resolve #include <"+e+">")}return oc(t)}var Om=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ch(n){return n.replace(Om,Xm)}function Xm(n,e,t,A){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=A.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Sh(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Ym(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===fr?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===gf?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===hn&&(e="SHADOWMAP_TYPE_VSM"),e}function Hm(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ei:case yi:e="ENVMAP_TYPE_CUBE";break;case hr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Jm(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case yi:e="ENVMAP_MODE_REFRACTION";break}return e}function qm(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case zo:e="ENVMAP_BLENDING_MULTIPLY";break;case Ff:e="ENVMAP_BLENDING_MIX";break;case Lf:e="ENVMAP_BLENDING_ADD";break}return e}function Gm(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,A=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:A,maxMip:t}}function Zm(n,e,t,A){let i=n.getContext(),s=t.defines,r=t.vertexShader,o=t.fragmentShader,a=Ym(t),l=Hm(t),c=Jm(t),f=qm(t),h=Gm(t),u=Lm(t),g=Nm(s),w=i.createProgram(),p,d,Q=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(vr).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(vr).join(`
`),d.length>0&&(d+=`
`)):(p=[Sh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vr).join(`
`),d=[Sh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pn?"#define TONE_MAPPING":"",t.toneMapping!==Pn?Tt.tonemapping_pars_fragment:"",t.toneMapping!==Pn?Um("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Tt.colorspace_pars_fragment,Dm("linearToOutputTexel",t.outputColorSpace),Fm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(vr).join(`
`)),r=oc(r),r=bh(r,t),r=xh(r,t),o=oc(o),o=bh(o,t),o=xh(o,t),r=Ch(r),o=Ch(o),t.isRawShaderMaterial!==!0&&(Q=`#version 300 es
`,p=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",t.glslVersion===Yl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Yl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let E=Q+p+r,M=Q+d+o,F=Eh(i,i.VERTEX_SHADER,E),P=Eh(i,i.FRAGMENT_SHADER,M);i.attachShader(w,F),i.attachShader(w,P),t.index0AttributeName!==void 0?i.bindAttribLocation(w,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(w,0,"position"),i.linkProgram(w);function V(O){if(n.debug.checkShaderErrors){let ne=i.getProgramInfoLog(w)||"",re=i.getShaderInfoLog(F)||"",ce=i.getShaderInfoLog(P)||"",ue=ne.trim(),de=re.trim(),Be=ce.trim(),fe=!0,We=!0;if(i.getProgramParameter(w,i.LINK_STATUS)===!1)if(fe=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(i,w,F,P);else{let Ve=Qh(i,F,"vertex"),it=Qh(i,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(w,i.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+ue+`
`+Ve+`
`+it)}else ue!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ue):(de===""||Be==="")&&(We=!1);We&&(O.diagnostics={runnable:fe,programLog:ue,vertexShader:{log:de,prefix:p},fragmentShader:{log:Be,prefix:d}})}i.deleteShader(F),i.deleteShader(P),q=new ms(i,w),x=zm(i,w)}let q;this.getUniforms=function(){return q===void 0&&V(this),q};let x;this.getAttributes=function(){return x===void 0&&V(this),x};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(w,Bm)),y},this.destroy=function(){A.releaseStatesOfProgram(this),i.deleteProgram(w),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Tm++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=F,this.fragmentShader=P,this}var jm=0,ac=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,A=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(A),r=this._getShaderCacheForMaterial(e);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let A of t)A.usedTimes--,A.usedTimes===0&&this.shaderCache.delete(A.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,A=t.get(e);return A===void 0&&(A=new Set,t.set(e,A)),A}_getShaderStage(e){let t=this.shaderCache,A=t.get(e);return A===void 0&&(A=new lc(e),t.set(e,A)),A}},lc=class{constructor(e){this.id=jm++,this.code=e,this.usedTimes=0}};function Km(n,e,t,A,i,s,r){let o=new is,a=new ac,l=new Set,c=[],f=i.logarithmicDepthBuffer,h=i.vertexTextures,u=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,y,O,ne,re){let ce=ne.fog,ue=re.geometry,de=x.isMeshStandardMaterial?ne.environment:null,Be=(x.isMeshStandardMaterial?t:e).get(x.envMap||de),fe=Be&&Be.mapping===hr?Be.image.height:null,We=g[x.type];x.precision!==null&&(u=i.getMaxPrecision(x.precision),u!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",u,"instead."));let Ve=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,it=Ve!==void 0?Ve.length:0,wt=0;ue.morphAttributes.position!==void 0&&(wt=1),ue.morphAttributes.normal!==void 0&&(wt=2),ue.morphAttributes.color!==void 0&&(wt=3);let vt,pt,pe,ee;if(We){let Ee=yA[We];vt=Ee.vertexShader,pt=Ee.fragmentShader}else vt=x.vertexShader,pt=x.fragmentShader,a.update(x),pe=a.getVertexShaderID(x),ee=a.getFragmentShaderID(x);let se=n.getRenderTarget(),ze=n.state.buffers.depth.getReversed(),tt=re.isInstancedMesh===!0,De=re.isBatchedMesh===!0,ht=!!x.map,St=!!x.matcap,k=!!Be,Pe=!!x.aoMap,Qe=!!x.lightMap,oe=!!x.bumpMap,ye=!!x.normalMap,Xe=!!x.displacementMap,Se=!!x.emissiveMap,Ue=!!x.metalnessMap,Mt=!!x.roughnessMap,gt=x.anisotropy>0,R=x.clearcoat>0,v=x.dispersion>0,te=x.iridescence>0,he=x.sheen>0,Te=x.transmission>0,we=gt&&!!x.anisotropyMap,nt=R&&!!x.clearcoatMap,ke=R&&!!x.clearcoatNormalMap,b=R&&!!x.clearcoatRoughnessMap,H=te&&!!x.iridescenceMap,D=te&&!!x.iridescenceThicknessMap,T=he&&!!x.sheenColorMap,N=he&&!!x.sheenRoughnessMap,z=!!x.specularMap,C=!!x.specularColorMap,L=!!x.specularIntensityMap,m=Te&&!!x.transmissionMap,S=Te&&!!x.thicknessMap,U=!!x.gradientMap,W=!!x.alphaMap,X=x.alphaTest>0,B=!!x.alphaHash,K=!!x.extensions,ie=Pn;x.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(ie=n.toneMapping);let ae={shaderID:We,shaderType:x.type,shaderName:x.name,vertexShader:vt,fragmentShader:pt,defines:x.defines,customVertexShaderID:pe,customFragmentShaderID:ee,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:u,batching:De,batchingColor:De&&re._colorsTexture!==null,instancing:tt,instancingColor:tt&&re.instanceColor!==null,instancingMorph:tt&&re.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:se===null?n.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:ui,alphaToCoverage:!!x.alphaToCoverage,map:ht,matcap:St,envMap:k,envMapMode:k&&Be.mapping,envMapCubeUVHeight:fe,aoMap:Pe,lightMap:Qe,bumpMap:oe,normalMap:ye,displacementMap:h&&Xe,emissiveMap:Se,normalMapObjectSpace:ye&&x.normalMapType===qf,normalMapTangentSpace:ye&&x.normalMapType===Ol,metalnessMap:Ue,roughnessMap:Mt,anisotropy:gt,anisotropyMap:we,clearcoat:R,clearcoatMap:nt,clearcoatNormalMap:ke,clearcoatRoughnessMap:b,dispersion:v,iridescence:te,iridescenceMap:H,iridescenceThicknessMap:D,sheen:he,sheenColorMap:T,sheenRoughnessMap:N,specularMap:z,specularColorMap:C,specularIntensityMap:L,transmission:Te,transmissionMap:m,thicknessMap:S,gradientMap:U,opaque:x.transparent===!1&&x.blending===fi&&x.alphaToCoverage===!1,alphaMap:W,alphaTest:X,alphaHash:B,combine:x.combine,mapUv:ht&&w(x.map.channel),aoMapUv:Pe&&w(x.aoMap.channel),lightMapUv:Qe&&w(x.lightMap.channel),bumpMapUv:oe&&w(x.bumpMap.channel),normalMapUv:ye&&w(x.normalMap.channel),displacementMapUv:Xe&&w(x.displacementMap.channel),emissiveMapUv:Se&&w(x.emissiveMap.channel),metalnessMapUv:Ue&&w(x.metalnessMap.channel),roughnessMapUv:Mt&&w(x.roughnessMap.channel),anisotropyMapUv:we&&w(x.anisotropyMap.channel),clearcoatMapUv:nt&&w(x.clearcoatMap.channel),clearcoatNormalMapUv:ke&&w(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:b&&w(x.clearcoatRoughnessMap.channel),iridescenceMapUv:H&&w(x.iridescenceMap.channel),iridescenceThicknessMapUv:D&&w(x.iridescenceThicknessMap.channel),sheenColorMapUv:T&&w(x.sheenColorMap.channel),sheenRoughnessMapUv:N&&w(x.sheenRoughnessMap.channel),specularMapUv:z&&w(x.specularMap.channel),specularColorMapUv:C&&w(x.specularColorMap.channel),specularIntensityMapUv:L&&w(x.specularIntensityMap.channel),transmissionMapUv:m&&w(x.transmissionMap.channel),thicknessMapUv:S&&w(x.thicknessMap.channel),alphaMapUv:W&&w(x.alphaMap.channel),vertexTangents:!!ue.attributes.tangent&&(ye||gt),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,pointsUvs:re.isPoints===!0&&!!ue.attributes.uv&&(ht||W),fog:!!ce,useFog:x.fog===!0,fogExp2:!!ce&&ce.isFogExp2,flatShading:x.flatShading===!0&&x.wireframe===!1,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ze,skinning:re.isSkinnedMesh===!0,morphTargets:ue.morphAttributes.position!==void 0,morphNormals:ue.morphAttributes.normal!==void 0,morphColors:ue.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:wt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&O.length>0,shadowMapType:n.shadowMap.type,toneMapping:ie,decodeVideoTexture:ht&&x.map.isVideoTexture===!0&&Ft.getTransfer(x.map.colorSpace)===Nt,decodeVideoTextureEmissive:Se&&x.emissiveMap.isVideoTexture===!0&&Ft.getTransfer(x.emissiveMap.colorSpace)===Nt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===GA,flipSided:x.side===EA,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:K&&x.extensions.clipCullDistance===!0&&A.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(K&&x.extensions.multiDraw===!0||De)&&A.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:A.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ae.vertexUv1s=l.has(1),ae.vertexUv2s=l.has(2),ae.vertexUv3s=l.has(3),l.clear(),ae}function d(x){let y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(let O in x.defines)y.push(O),y.push(x.defines[O]);return x.isRawShaderMaterial===!1&&(Q(y,x),E(y,x),y.push(n.outputColorSpace)),y.push(x.customProgramCacheKey),y.join()}function Q(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapCubeUVHeight),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.morphAttributeCount),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbes),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function E(x,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),x.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),x.push(o.mask)}function M(x){let y=g[x.type],O;if(y){let ne=yA[y];O=Mr.clone(ne.uniforms)}else O=x.uniforms;return O}function F(x,y){let O;for(let ne=0,re=c.length;ne<re;ne++){let ce=c[ne];if(ce.cacheKey===y){O=ce,++O.usedTimes;break}}return O===void 0&&(O=new Zm(n,y,x,s),c.push(O)),O}function P(x){if(--x.usedTimes===0){let y=c.indexOf(x);c[y]=c[c.length-1],c.pop(),x.destroy()}}function V(x){a.remove(x)}function q(){a.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:M,acquireProgram:F,releaseProgram:P,releaseShaderCache:V,programs:c,dispose:q}}function _m(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function A(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{has:e,get:t,remove:A,update:i,dispose:s}}function $m(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Bh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Th(){let n=[],e=0,t=[],A=[],i=[];function s(){e=0,t.length=0,A.length=0,i.length=0}function r(f,h,u,g,w,p){let d=n[e];return d===void 0?(d={id:f.id,object:f,geometry:h,material:u,groupOrder:g,renderOrder:f.renderOrder,z:w,group:p},n[e]=d):(d.id=f.id,d.object=f,d.geometry=h,d.material=u,d.groupOrder=g,d.renderOrder=f.renderOrder,d.z=w,d.group=p),e++,d}function o(f,h,u,g,w,p){let d=r(f,h,u,g,w,p);u.transmission>0?A.push(d):u.transparent===!0?i.push(d):t.push(d)}function a(f,h,u,g,w,p){let d=r(f,h,u,g,w,p);u.transmission>0?A.unshift(d):u.transparent===!0?i.unshift(d):t.unshift(d)}function l(f,h){t.length>1&&t.sort(f||$m),A.length>1&&A.sort(h||Bh),i.length>1&&i.sort(h||Bh)}function c(){for(let f=e,h=n.length;f<h;f++){let u=n[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:A,transparent:i,init:s,push:o,unshift:a,finish:c,sort:l}}function e1(){let n=new WeakMap;function e(A,i){let s=n.get(A),r;return s===void 0?(r=new Th,n.set(A,[r])):i>=s.length?(r=new Th,s.push(r)):r=s[i],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function t1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Y,color:new Ct};break;case"SpotLight":t={position:new Y,direction:new Y,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Y,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Y,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":t={color:new Ct,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return n[e.id]=t,t}}}function A1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var n1=0;function i1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function s1(n){let e=new t1,t=A1(),A={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)A.probe.push(new Y);let i=new Y,s=new Ot,r=new Ot;function o(l){let c=0,f=0,h=0;for(let x=0;x<9;x++)A.probe[x].set(0,0,0);let u=0,g=0,w=0,p=0,d=0,Q=0,E=0,M=0,F=0,P=0,V=0;l.sort(i1);for(let x=0,y=l.length;x<y;x++){let O=l[x],ne=O.color,re=O.intensity,ce=O.distance,ue=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)c+=ne.r*re,f+=ne.g*re,h+=ne.b*re;else if(O.isLightProbe){for(let de=0;de<9;de++)A.probe[de].addScaledVector(O.sh.coefficients[de],re);V++}else if(O.isDirectionalLight){let de=e.get(O);if(de.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let Be=O.shadow,fe=t.get(O);fe.shadowIntensity=Be.intensity,fe.shadowBias=Be.bias,fe.shadowNormalBias=Be.normalBias,fe.shadowRadius=Be.radius,fe.shadowMapSize=Be.mapSize,A.directionalShadow[u]=fe,A.directionalShadowMap[u]=ue,A.directionalShadowMatrix[u]=O.shadow.matrix,Q++}A.directional[u]=de,u++}else if(O.isSpotLight){let de=e.get(O);de.position.setFromMatrixPosition(O.matrixWorld),de.color.copy(ne).multiplyScalar(re),de.distance=ce,de.coneCos=Math.cos(O.angle),de.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),de.decay=O.decay,A.spot[w]=de;let Be=O.shadow;if(O.map&&(A.spotLightMap[F]=O.map,F++,Be.updateMatrices(O),O.castShadow&&P++),A.spotLightMatrix[w]=Be.matrix,O.castShadow){let fe=t.get(O);fe.shadowIntensity=Be.intensity,fe.shadowBias=Be.bias,fe.shadowNormalBias=Be.normalBias,fe.shadowRadius=Be.radius,fe.shadowMapSize=Be.mapSize,A.spotShadow[w]=fe,A.spotShadowMap[w]=ue,M++}w++}else if(O.isRectAreaLight){let de=e.get(O);de.color.copy(ne).multiplyScalar(re),de.halfWidth.set(O.width*.5,0,0),de.halfHeight.set(0,O.height*.5,0),A.rectArea[p]=de,p++}else if(O.isPointLight){let de=e.get(O);if(de.color.copy(O.color).multiplyScalar(O.intensity),de.distance=O.distance,de.decay=O.decay,O.castShadow){let Be=O.shadow,fe=t.get(O);fe.shadowIntensity=Be.intensity,fe.shadowBias=Be.bias,fe.shadowNormalBias=Be.normalBias,fe.shadowRadius=Be.radius,fe.shadowMapSize=Be.mapSize,fe.shadowCameraNear=Be.camera.near,fe.shadowCameraFar=Be.camera.far,A.pointShadow[g]=fe,A.pointShadowMap[g]=ue,A.pointShadowMatrix[g]=O.shadow.matrix,E++}A.point[g]=de,g++}else if(O.isHemisphereLight){let de=e.get(O);de.skyColor.copy(O.color).multiplyScalar(re),de.groundColor.copy(O.groundColor).multiplyScalar(re),A.hemi[d]=de,d++}}p>0&&(n.has("OES_texture_float_linear")===!0?(A.rectAreaLTC1=je.LTC_FLOAT_1,A.rectAreaLTC2=je.LTC_FLOAT_2):(A.rectAreaLTC1=je.LTC_HALF_1,A.rectAreaLTC2=je.LTC_HALF_2)),A.ambient[0]=c,A.ambient[1]=f,A.ambient[2]=h;let q=A.hash;(q.directionalLength!==u||q.pointLength!==g||q.spotLength!==w||q.rectAreaLength!==p||q.hemiLength!==d||q.numDirectionalShadows!==Q||q.numPointShadows!==E||q.numSpotShadows!==M||q.numSpotMaps!==F||q.numLightProbes!==V)&&(A.directional.length=u,A.spot.length=w,A.rectArea.length=p,A.point.length=g,A.hemi.length=d,A.directionalShadow.length=Q,A.directionalShadowMap.length=Q,A.pointShadow.length=E,A.pointShadowMap.length=E,A.spotShadow.length=M,A.spotShadowMap.length=M,A.directionalShadowMatrix.length=Q,A.pointShadowMatrix.length=E,A.spotLightMatrix.length=M+F-P,A.spotLightMap.length=F,A.numSpotLightShadowsWithMaps=P,A.numLightProbes=V,q.directionalLength=u,q.pointLength=g,q.spotLength=w,q.rectAreaLength=p,q.hemiLength=d,q.numDirectionalShadows=Q,q.numPointShadows=E,q.numSpotShadows=M,q.numSpotMaps=F,q.numLightProbes=V,A.version=n1++)}function a(l,c){let f=0,h=0,u=0,g=0,w=0,p=c.matrixWorldInverse;for(let d=0,Q=l.length;d<Q;d++){let E=l[d];if(E.isDirectionalLight){let M=A.directional[f];M.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(p),f++}else if(E.isSpotLight){let M=A.spot[u];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(p),u++}else if(E.isRectAreaLight){let M=A.rectArea[g];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(p),r.identity(),s.copy(E.matrixWorld),s.premultiply(p),r.extractRotation(s),M.halfWidth.set(E.width*.5,0,0),M.halfHeight.set(0,E.height*.5,0),M.halfWidth.applyMatrix4(r),M.halfHeight.applyMatrix4(r),g++}else if(E.isPointLight){let M=A.point[h];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(p),h++}else if(E.isHemisphereLight){let M=A.hemi[w];M.direction.setFromMatrixPosition(E.matrixWorld),M.direction.transformDirection(p),w++}}}return{setup:o,setupView:a,state:A}}function Ph(n){let e=new s1(n),t=[],A=[];function i(c){l.camera=c,t.length=0,A.length=0}function s(c){t.push(c)}function r(c){A.push(c)}function o(){e.setup(t)}function a(c){e.setupView(t,c)}let l={lightsArray:t,shadowsArray:A,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:a,pushLight:s,pushShadow:r}}function r1(n){let e=new WeakMap;function t(i,s=0){let r=e.get(i),o;return r===void 0?(o=new Ph(n),e.set(i,[o])):s>=r.length?(o=new Ph(n),r.push(o)):o=r[s],o}function A(){e=new WeakMap}return{get:t,dispose:A}}var o1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a1=`uniform sampler2D shadow_pass;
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
}`;function l1(n,e,t){let A=new rs,i=new Fe,s=new Fe,r=new zt,o=new Mo({depthPacking:Jf}),a=new vo,l={},c=t.maxTextureSize,f={[xn]:EA,[EA]:xn,[GA]:GA},h=new $t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:o1,fragmentShader:a1}),u=h.clone();u.defines.HORIZONTAL_PASS=1;let g=new Jt;g.setAttribute("position",new qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new Xt(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fr;let d=this.type;this.render=function(P,V,q){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||P.length===0)return;let x=n.getRenderTarget(),y=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),ne=n.state;ne.setBlending(sn),ne.buffers.depth.getReversed()===!0?ne.buffers.color.setClear(0,0,0,0):ne.buffers.color.setClear(1,1,1,1),ne.buffers.depth.setTest(!0),ne.setScissorTest(!1);let re=d!==hn&&this.type===hn,ce=d===hn&&this.type!==hn;for(let ue=0,de=P.length;ue<de;ue++){let Be=P[ue],fe=Be.shadow;if(fe===void 0){console.warn("THREE.WebGLShadowMap:",Be,"has no shadow.");continue}if(fe.autoUpdate===!1&&fe.needsUpdate===!1)continue;i.copy(fe.mapSize);let We=fe.getFrameExtents();if(i.multiply(We),s.copy(fe.mapSize),(i.x>c||i.y>c)&&(i.x>c&&(s.x=Math.floor(c/We.x),i.x=s.x*We.x,fe.mapSize.x=s.x),i.y>c&&(s.y=Math.floor(c/We.y),i.y=s.y*We.y,fe.mapSize.y=s.y)),fe.map===null||re===!0||ce===!0){let it=this.type!==hn?{minFilter:HA,magFilter:HA}:{};fe.map!==null&&fe.map.dispose(),fe.map=new SA(i.x,i.y,it),fe.map.texture.name=Be.name+".shadowMap",fe.camera.updateProjectionMatrix()}n.setRenderTarget(fe.map),n.clear();let Ve=fe.getViewportCount();for(let it=0;it<Ve;it++){let wt=fe.getViewport(it);r.set(s.x*wt.x,s.y*wt.y,s.x*wt.z,s.y*wt.w),ne.viewport(r),fe.updateMatrices(Be,it),A=fe.getFrustum(),M(V,q,fe.camera,Be,this.type)}fe.isPointLightShadow!==!0&&this.type===hn&&Q(fe,q),fe.needsUpdate=!1}d=this.type,p.needsUpdate=!1,n.setRenderTarget(x,y,O)};function Q(P,V){let q=e.update(w);h.defines.VSM_SAMPLES!==P.blurSamples&&(h.defines.VSM_SAMPLES=P.blurSamples,u.defines.VSM_SAMPLES=P.blurSamples,h.needsUpdate=!0,u.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new SA(i.x,i.y)),h.uniforms.shadow_pass.value=P.map.texture,h.uniforms.resolution.value=P.mapSize,h.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(V,null,q,h,w,null),u.uniforms.shadow_pass.value=P.mapPass.texture,u.uniforms.resolution.value=P.mapSize,u.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(V,null,q,u,w,null)}function E(P,V,q,x){let y=null,O=q.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(O!==void 0)y=O;else if(y=q.isPointLight===!0?a:o,n.localClippingEnabled&&V.clipShadows===!0&&Array.isArray(V.clippingPlanes)&&V.clippingPlanes.length!==0||V.displacementMap&&V.displacementScale!==0||V.alphaMap&&V.alphaTest>0||V.map&&V.alphaTest>0||V.alphaToCoverage===!0){let ne=y.uuid,re=V.uuid,ce=l[ne];ce===void 0&&(ce={},l[ne]=ce);let ue=ce[re];ue===void 0&&(ue=y.clone(),ce[re]=ue,V.addEventListener("dispose",F)),y=ue}if(y.visible=V.visible,y.wireframe=V.wireframe,x===hn?y.side=V.shadowSide!==null?V.shadowSide:V.side:y.side=V.shadowSide!==null?V.shadowSide:f[V.side],y.alphaMap=V.alphaMap,y.alphaTest=V.alphaToCoverage===!0?.5:V.alphaTest,y.map=V.map,y.clipShadows=V.clipShadows,y.clippingPlanes=V.clippingPlanes,y.clipIntersection=V.clipIntersection,y.displacementMap=V.displacementMap,y.displacementScale=V.displacementScale,y.displacementBias=V.displacementBias,y.wireframeLinewidth=V.wireframeLinewidth,y.linewidth=V.linewidth,q.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let ne=n.properties.get(y);ne.light=q}return y}function M(P,V,q,x,y){if(P.visible===!1)return;if(P.layers.test(V.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&y===hn)&&(!P.frustumCulled||A.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,P.matrixWorld);let re=e.update(P),ce=P.material;if(Array.isArray(ce)){let ue=re.groups;for(let de=0,Be=ue.length;de<Be;de++){let fe=ue[de],We=ce[fe.materialIndex];if(We&&We.visible){let Ve=E(P,We,x,y);P.onBeforeShadow(n,P,V,q,re,Ve,fe),n.renderBufferDirect(q,null,re,Ve,P,fe),P.onAfterShadow(n,P,V,q,re,Ve,fe)}}}else if(ce.visible){let ue=E(P,ce,x,y);P.onBeforeShadow(n,P,V,q,re,ue,null),n.renderBufferDirect(q,null,re,ue,P,null),P.onAfterShadow(n,P,V,q,re,ue,null)}}let ne=P.children;for(let re=0,ce=ne.length;re<ce;re++)M(ne[re],V,q,x,y)}function F(P){P.target.removeEventListener("dispose",F);for(let q in l){let x=l[q],y=P.target.uuid;y in x&&(x[y].dispose(),delete x[y])}}}var c1={[Po]:Ro,[Do]:Lo,[Uo]:No,[hi]:Fo,[Ro]:Po,[Lo]:Do,[No]:Uo,[Fo]:hi};function f1(n,e){function t(){let m=!1,S=new zt,U=null,W=new zt(0,0,0,0);return{setMask:function(X){U!==X&&!m&&(n.colorMask(X,X,X,X),U=X)},setLocked:function(X){m=X},setClear:function(X,B,K,ie,ae){ae===!0&&(X*=ie,B*=ie,K*=ie),S.set(X,B,K,ie),W.equals(S)===!1&&(n.clearColor(X,B,K,ie),W.copy(S))},reset:function(){m=!1,U=null,W.set(-1,0,0,0)}}}function A(){let m=!1,S=!1,U=null,W=null,X=null;return{setReversed:function(B){if(S!==B){let K=e.get("EXT_clip_control");B?K.clipControlEXT(K.LOWER_LEFT_EXT,K.ZERO_TO_ONE_EXT):K.clipControlEXT(K.LOWER_LEFT_EXT,K.NEGATIVE_ONE_TO_ONE_EXT),S=B;let ie=X;X=null,this.setClear(ie)}},getReversed:function(){return S},setTest:function(B){B?se(n.DEPTH_TEST):ze(n.DEPTH_TEST)},setMask:function(B){U!==B&&!m&&(n.depthMask(B),U=B)},setFunc:function(B){if(S&&(B=c1[B]),W!==B){switch(B){case Po:n.depthFunc(n.NEVER);break;case Ro:n.depthFunc(n.ALWAYS);break;case Do:n.depthFunc(n.LESS);break;case hi:n.depthFunc(n.LEQUAL);break;case Uo:n.depthFunc(n.EQUAL);break;case Fo:n.depthFunc(n.GEQUAL);break;case Lo:n.depthFunc(n.GREATER);break;case No:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}W=B}},setLocked:function(B){m=B},setClear:function(B){X!==B&&(S&&(B=1-B),n.clearDepth(B),X=B)},reset:function(){m=!1,U=null,W=null,X=null,S=!1}}}function i(){let m=!1,S=null,U=null,W=null,X=null,B=null,K=null,ie=null,ae=null;return{setTest:function(Ee){m||(Ee?se(n.STENCIL_TEST):ze(n.STENCIL_TEST))},setMask:function(Ee){S!==Ee&&!m&&(n.stencilMask(Ee),S=Ee)},setFunc:function(Ee,Ge,J){(U!==Ee||W!==Ge||X!==J)&&(n.stencilFunc(Ee,Ge,J),U=Ee,W=Ge,X=J)},setOp:function(Ee,Ge,J){(B!==Ee||K!==Ge||ie!==J)&&(n.stencilOp(Ee,Ge,J),B=Ee,K=Ge,ie=J)},setLocked:function(Ee){m=Ee},setClear:function(Ee){ae!==Ee&&(n.clearStencil(Ee),ae=Ee)},reset:function(){m=!1,S=null,U=null,W=null,X=null,B=null,K=null,ie=null,ae=null}}}let s=new t,r=new A,o=new i,a=new WeakMap,l=new WeakMap,c={},f={},h=new WeakMap,u=[],g=null,w=!1,p=null,d=null,Q=null,E=null,M=null,F=null,P=null,V=new Ct(0,0,0),q=0,x=!1,y=null,O=null,ne=null,re=null,ce=null,ue=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),de=!1,Be=0,fe=n.getParameter(n.VERSION);fe.indexOf("WebGL")!==-1?(Be=parseFloat(/^WebGL (\d)/.exec(fe)[1]),de=Be>=1):fe.indexOf("OpenGL ES")!==-1&&(Be=parseFloat(/^OpenGL ES (\d)/.exec(fe)[1]),de=Be>=2);let We=null,Ve={},it=n.getParameter(n.SCISSOR_BOX),wt=n.getParameter(n.VIEWPORT),vt=new zt().fromArray(it),pt=new zt().fromArray(wt);function pe(m,S,U,W){let X=new Uint8Array(4),B=n.createTexture();n.bindTexture(m,B),n.texParameteri(m,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(m,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let K=0;K<U;K++)m===n.TEXTURE_3D||m===n.TEXTURE_2D_ARRAY?n.texImage3D(S,0,n.RGBA,1,1,W,0,n.RGBA,n.UNSIGNED_BYTE,X):n.texImage2D(S+K,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,X);return B}let ee={};ee[n.TEXTURE_2D]=pe(n.TEXTURE_2D,n.TEXTURE_2D,1),ee[n.TEXTURE_CUBE_MAP]=pe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[n.TEXTURE_2D_ARRAY]=pe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ee[n.TEXTURE_3D]=pe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),se(n.DEPTH_TEST),r.setFunc(hi),oe(!1),ye(Tl),se(n.CULL_FACE),Pe(sn);function se(m){c[m]!==!0&&(n.enable(m),c[m]=!0)}function ze(m){c[m]!==!1&&(n.disable(m),c[m]=!1)}function tt(m,S){return f[m]!==S?(n.bindFramebuffer(m,S),f[m]=S,m===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=S),m===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=S),!0):!1}function De(m,S){let U=u,W=!1;if(m){U=h.get(S),U===void 0&&(U=[],h.set(S,U));let X=m.textures;if(U.length!==X.length||U[0]!==n.COLOR_ATTACHMENT0){for(let B=0,K=X.length;B<K;B++)U[B]=n.COLOR_ATTACHMENT0+B;U.length=X.length,W=!0}}else U[0]!==n.BACK&&(U[0]=n.BACK,W=!0);W&&n.drawBuffers(U)}function ht(m){return g!==m?(n.useProgram(m),g=m,!0):!1}let St={[Yn]:n.FUNC_ADD,[wf]:n.FUNC_SUBTRACT,[Mf]:n.FUNC_REVERSE_SUBTRACT};St[vf]=n.MIN,St[If]=n.MAX;let k={[Ef]:n.ZERO,[yf]:n.ONE,[Qf]:n.SRC_COLOR,[to]:n.SRC_ALPHA,[Tf]:n.SRC_ALPHA_SATURATE,[Sf]:n.DST_COLOR,[xf]:n.DST_ALPHA,[bf]:n.ONE_MINUS_SRC_COLOR,[Ao]:n.ONE_MINUS_SRC_ALPHA,[Bf]:n.ONE_MINUS_DST_COLOR,[Cf]:n.ONE_MINUS_DST_ALPHA,[Pf]:n.CONSTANT_COLOR,[Rf]:n.ONE_MINUS_CONSTANT_COLOR,[Df]:n.CONSTANT_ALPHA,[Uf]:n.ONE_MINUS_CONSTANT_ALPHA};function Pe(m,S,U,W,X,B,K,ie,ae,Ee){if(m===sn){w===!0&&(ze(n.BLEND),w=!1);return}if(w===!1&&(se(n.BLEND),w=!0),m!==mf){if(m!==p||Ee!==x){if((d!==Yn||M!==Yn)&&(n.blendEquation(n.FUNC_ADD),d=Yn,M=Yn),Ee)switch(m){case fi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Pl:n.blendFunc(n.ONE,n.ONE);break;case Rl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Dl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",m);break}else switch(m){case fi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Pl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Rl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",m);break}Q=null,E=null,F=null,P=null,V.set(0,0,0),q=0,p=m,x=Ee}return}X=X||S,B=B||U,K=K||W,(S!==d||X!==M)&&(n.blendEquationSeparate(St[S],St[X]),d=S,M=X),(U!==Q||W!==E||B!==F||K!==P)&&(n.blendFuncSeparate(k[U],k[W],k[B],k[K]),Q=U,E=W,F=B,P=K),(ie.equals(V)===!1||ae!==q)&&(n.blendColor(ie.r,ie.g,ie.b,ae),V.copy(ie),q=ae),p=m,x=!1}function Qe(m,S){m.side===GA?ze(n.CULL_FACE):se(n.CULL_FACE);let U=m.side===EA;S&&(U=!U),oe(U),m.blending===fi&&m.transparent===!1?Pe(sn):Pe(m.blending,m.blendEquation,m.blendSrc,m.blendDst,m.blendEquationAlpha,m.blendSrcAlpha,m.blendDstAlpha,m.blendColor,m.blendAlpha,m.premultipliedAlpha),r.setFunc(m.depthFunc),r.setTest(m.depthTest),r.setMask(m.depthWrite),s.setMask(m.colorWrite);let W=m.stencilWrite;o.setTest(W),W&&(o.setMask(m.stencilWriteMask),o.setFunc(m.stencilFunc,m.stencilRef,m.stencilFuncMask),o.setOp(m.stencilFail,m.stencilZFail,m.stencilZPass)),Se(m.polygonOffset,m.polygonOffsetFactor,m.polygonOffsetUnits),m.alphaToCoverage===!0?se(n.SAMPLE_ALPHA_TO_COVERAGE):ze(n.SAMPLE_ALPHA_TO_COVERAGE)}function oe(m){y!==m&&(m?n.frontFace(n.CW):n.frontFace(n.CCW),y=m)}function ye(m){m!==df?(se(n.CULL_FACE),m!==O&&(m===Tl?n.cullFace(n.BACK):m===pf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ze(n.CULL_FACE),O=m}function Xe(m){m!==ne&&(de&&n.lineWidth(m),ne=m)}function Se(m,S,U){m?(se(n.POLYGON_OFFSET_FILL),(re!==S||ce!==U)&&(n.polygonOffset(S,U),re=S,ce=U)):ze(n.POLYGON_OFFSET_FILL)}function Ue(m){m?se(n.SCISSOR_TEST):ze(n.SCISSOR_TEST)}function Mt(m){m===void 0&&(m=n.TEXTURE0+ue-1),We!==m&&(n.activeTexture(m),We=m)}function gt(m,S,U){U===void 0&&(We===null?U=n.TEXTURE0+ue-1:U=We);let W=Ve[U];W===void 0&&(W={type:void 0,texture:void 0},Ve[U]=W),(W.type!==m||W.texture!==S)&&(We!==U&&(n.activeTexture(U),We=U),n.bindTexture(m,S||ee[m]),W.type=m,W.texture=S)}function R(){let m=Ve[We];m!==void 0&&m.type!==void 0&&(n.bindTexture(m.type,null),m.type=void 0,m.texture=void 0)}function v(){try{n.compressedTexImage2D(...arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function te(){try{n.compressedTexImage3D(...arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function he(){try{n.texSubImage2D(...arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function Te(){try{n.texSubImage3D(...arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function we(){try{n.compressedTexSubImage2D(...arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function nt(){try{n.compressedTexSubImage3D(...arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function ke(){try{n.texStorage2D(...arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function b(){try{n.texStorage3D(...arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function H(){try{n.texImage2D(...arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function D(){try{n.texImage3D(...arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function T(m){vt.equals(m)===!1&&(n.scissor(m.x,m.y,m.z,m.w),vt.copy(m))}function N(m){pt.equals(m)===!1&&(n.viewport(m.x,m.y,m.z,m.w),pt.copy(m))}function z(m,S){let U=l.get(S);U===void 0&&(U=new WeakMap,l.set(S,U));let W=U.get(m);W===void 0&&(W=n.getUniformBlockIndex(S,m.name),U.set(m,W))}function C(m,S){let W=l.get(S).get(m);a.get(S)!==W&&(n.uniformBlockBinding(S,W,m.__bindingPointIndex),a.set(S,W))}function L(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},We=null,Ve={},f={},h=new WeakMap,u=[],g=null,w=!1,p=null,d=null,Q=null,E=null,M=null,F=null,P=null,V=new Ct(0,0,0),q=0,x=!1,y=null,O=null,ne=null,re=null,ce=null,vt.set(0,0,n.canvas.width,n.canvas.height),pt.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:se,disable:ze,bindFramebuffer:tt,drawBuffers:De,useProgram:ht,setBlending:Pe,setMaterial:Qe,setFlipSided:oe,setCullFace:ye,setLineWidth:Xe,setPolygonOffset:Se,setScissorTest:Ue,activeTexture:Mt,bindTexture:gt,unbindTexture:R,compressedTexImage2D:v,compressedTexImage3D:te,texImage2D:H,texImage3D:D,updateUBOMapping:z,uniformBlockBinding:C,texStorage2D:ke,texStorage3D:b,texSubImage2D:he,texSubImage3D:Te,compressedTexSubImage2D:we,compressedTexSubImage3D:nt,scissor:T,viewport:N,reset:L}}function h1(n,e,t,A,i,s,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Fe,c=new WeakMap,f,h=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,v){return u?new OffscreenCanvas(R,v):Ws("canvas")}function w(R,v,te){let he=1,Te=gt(R);if((Te.width>te||Te.height>te)&&(he=te/Math.max(Te.width,Te.height)),he<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let we=Math.floor(he*Te.width),nt=Math.floor(he*Te.height);f===void 0&&(f=g(we,nt));let ke=v?g(we,nt):f;return ke.width=we,ke.height=nt,ke.getContext("2d").drawImage(R,0,0,we,nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Te.width+"x"+Te.height+") to ("+we+"x"+nt+")."),ke}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Te.width+"x"+Te.height+")."),R;return R}function p(R){return R.generateMipmaps}function d(R){n.generateMipmap(R)}function Q(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(R,v,te,he,Te=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let we=v;if(v===n.RED&&(te===n.FLOAT&&(we=n.R32F),te===n.HALF_FLOAT&&(we=n.R16F),te===n.UNSIGNED_BYTE&&(we=n.R8)),v===n.RED_INTEGER&&(te===n.UNSIGNED_BYTE&&(we=n.R8UI),te===n.UNSIGNED_SHORT&&(we=n.R16UI),te===n.UNSIGNED_INT&&(we=n.R32UI),te===n.BYTE&&(we=n.R8I),te===n.SHORT&&(we=n.R16I),te===n.INT&&(we=n.R32I)),v===n.RG&&(te===n.FLOAT&&(we=n.RG32F),te===n.HALF_FLOAT&&(we=n.RG16F),te===n.UNSIGNED_BYTE&&(we=n.RG8)),v===n.RG_INTEGER&&(te===n.UNSIGNED_BYTE&&(we=n.RG8UI),te===n.UNSIGNED_SHORT&&(we=n.RG16UI),te===n.UNSIGNED_INT&&(we=n.RG32UI),te===n.BYTE&&(we=n.RG8I),te===n.SHORT&&(we=n.RG16I),te===n.INT&&(we=n.RG32I)),v===n.RGB_INTEGER&&(te===n.UNSIGNED_BYTE&&(we=n.RGB8UI),te===n.UNSIGNED_SHORT&&(we=n.RGB16UI),te===n.UNSIGNED_INT&&(we=n.RGB32UI),te===n.BYTE&&(we=n.RGB8I),te===n.SHORT&&(we=n.RGB16I),te===n.INT&&(we=n.RGB32I)),v===n.RGBA_INTEGER&&(te===n.UNSIGNED_BYTE&&(we=n.RGBA8UI),te===n.UNSIGNED_SHORT&&(we=n.RGBA16UI),te===n.UNSIGNED_INT&&(we=n.RGBA32UI),te===n.BYTE&&(we=n.RGBA8I),te===n.SHORT&&(we=n.RGBA16I),te===n.INT&&(we=n.RGBA32I)),v===n.RGB&&(te===n.UNSIGNED_INT_5_9_9_9_REV&&(we=n.RGB9_E5),te===n.UNSIGNED_INT_10F_11F_11F_REV&&(we=n.R11F_G11F_B10F)),v===n.RGBA){let nt=Te?zs:Ft.getTransfer(he);te===n.FLOAT&&(we=n.RGBA32F),te===n.HALF_FLOAT&&(we=n.RGBA16F),te===n.UNSIGNED_BYTE&&(we=nt===Nt?n.SRGB8_ALPHA8:n.RGBA8),te===n.UNSIGNED_SHORT_4_4_4_4&&(we=n.RGBA4),te===n.UNSIGNED_SHORT_5_5_5_1&&(we=n.RGB5_A1)}return(we===n.R16F||we===n.R32F||we===n.RG16F||we===n.RG32F||we===n.RGBA16F||we===n.RGBA32F)&&e.get("EXT_color_buffer_float"),we}function M(R,v){let te;return R?v===null||v===Kn||v===us?te=n.DEPTH24_STENCIL8:v===un?te=n.DEPTH32F_STENCIL8:v===hs&&(te=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Kn||v===us?te=n.DEPTH_COMPONENT24:v===un?te=n.DEPTH_COMPONENT32F:v===hs&&(te=n.DEPTH_COMPONENT16),te}function F(R,v){return p(R)===!0||R.isFramebufferTexture&&R.minFilter!==HA&&R.minFilter!==xA?Math.log2(Math.max(v.width,v.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?v.mipmaps.length:1}function P(R){let v=R.target;v.removeEventListener("dispose",P),q(v),v.isVideoTexture&&c.delete(v)}function V(R){let v=R.target;v.removeEventListener("dispose",V),y(v)}function q(R){let v=A.get(R);if(v.__webglInit===void 0)return;let te=R.source,he=h.get(te);if(he){let Te=he[v.__cacheKey];Te.usedTimes--,Te.usedTimes===0&&x(R),Object.keys(he).length===0&&h.delete(te)}A.remove(R)}function x(R){let v=A.get(R);n.deleteTexture(v.__webglTexture);let te=R.source,he=h.get(te);delete he[v.__cacheKey],r.memory.textures--}function y(R){let v=A.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),A.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(v.__webglFramebuffer[he]))for(let Te=0;Te<v.__webglFramebuffer[he].length;Te++)n.deleteFramebuffer(v.__webglFramebuffer[he][Te]);else n.deleteFramebuffer(v.__webglFramebuffer[he]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[he])}else{if(Array.isArray(v.__webglFramebuffer))for(let he=0;he<v.__webglFramebuffer.length;he++)n.deleteFramebuffer(v.__webglFramebuffer[he]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let he=0;he<v.__webglColorRenderbuffer.length;he++)v.__webglColorRenderbuffer[he]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[he]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let te=R.textures;for(let he=0,Te=te.length;he<Te;he++){let we=A.get(te[he]);we.__webglTexture&&(n.deleteTexture(we.__webglTexture),r.memory.textures--),A.remove(te[he])}A.remove(R)}let O=0;function ne(){O=0}function re(){let R=O;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),O+=1,R}function ce(R){let v=[];return v.push(R.wrapS),v.push(R.wrapT),v.push(R.wrapR||0),v.push(R.magFilter),v.push(R.minFilter),v.push(R.anisotropy),v.push(R.internalFormat),v.push(R.format),v.push(R.type),v.push(R.generateMipmaps),v.push(R.premultiplyAlpha),v.push(R.flipY),v.push(R.unpackAlignment),v.push(R.colorSpace),v.join()}function ue(R,v){let te=A.get(R);if(R.isVideoTexture&&Ue(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&te.__version!==R.version){let he=R.image;if(he===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee(te,R,v);return}}else R.isExternalTexture&&(te.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,te.__webglTexture,n.TEXTURE0+v)}function de(R,v){let te=A.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&te.__version!==R.version){ee(te,R,v);return}t.bindTexture(n.TEXTURE_2D_ARRAY,te.__webglTexture,n.TEXTURE0+v)}function Be(R,v){let te=A.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&te.__version!==R.version){ee(te,R,v);return}t.bindTexture(n.TEXTURE_3D,te.__webglTexture,n.TEXTURE0+v)}function fe(R,v){let te=A.get(R);if(R.version>0&&te.__version!==R.version){se(te,R,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture,n.TEXTURE0+v)}let We={[no]:n.REPEAT,[Xn]:n.CLAMP_TO_EDGE,[io]:n.MIRRORED_REPEAT},Ve={[HA]:n.NEAREST,[Yf]:n.NEAREST_MIPMAP_NEAREST,[ur]:n.NEAREST_MIPMAP_LINEAR,[xA]:n.LINEAR,[Vo]:n.LINEAR_MIPMAP_NEAREST,[jn]:n.LINEAR_MIPMAP_LINEAR},it={[Gf]:n.NEVER,[eh]:n.ALWAYS,[Zf]:n.LESS,[Xl]:n.LEQUAL,[jf]:n.EQUAL,[$f]:n.GEQUAL,[Kf]:n.GREATER,[_f]:n.NOTEQUAL};function wt(R,v){if(v.type===un&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===xA||v.magFilter===Vo||v.magFilter===ur||v.magFilter===jn||v.minFilter===xA||v.minFilter===Vo||v.minFilter===ur||v.minFilter===jn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,We[v.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,We[v.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,We[v.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Ve[v.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Ve[v.minFilter]),v.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,it[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===HA||v.minFilter!==ur&&v.minFilter!==jn||v.type===un&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||A.get(v).__currentAnisotropy){let te=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,i.getMaxAnisotropy())),A.get(v).__currentAnisotropy=v.anisotropy}}}function vt(R,v){let te=!1;R.__webglInit===void 0&&(R.__webglInit=!0,v.addEventListener("dispose",P));let he=v.source,Te=h.get(he);Te===void 0&&(Te={},h.set(he,Te));let we=ce(v);if(we!==R.__cacheKey){Te[we]===void 0&&(Te[we]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,te=!0),Te[we].usedTimes++;let nt=Te[R.__cacheKey];nt!==void 0&&(Te[R.__cacheKey].usedTimes--,nt.usedTimes===0&&x(v)),R.__cacheKey=we,R.__webglTexture=Te[we].texture}return te}function pt(R,v,te){return Math.floor(Math.floor(R/te)/v)}function pe(R,v,te,he){let we=R.updateRanges;if(we.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,te,he,v.data);else{we.sort((D,T)=>D.start-T.start);let nt=0;for(let D=1;D<we.length;D++){let T=we[nt],N=we[D],z=T.start+T.count,C=pt(N.start,v.width,4),L=pt(T.start,v.width,4);N.start<=z+1&&C===L&&pt(N.start+N.count-1,v.width,4)===C?T.count=Math.max(T.count,N.start+N.count-T.start):(++nt,we[nt]=N)}we.length=nt+1;let ke=n.getParameter(n.UNPACK_ROW_LENGTH),b=n.getParameter(n.UNPACK_SKIP_PIXELS),H=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let D=0,T=we.length;D<T;D++){let N=we[D],z=Math.floor(N.start/4),C=Math.ceil(N.count/4),L=z%v.width,m=Math.floor(z/v.width),S=C,U=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,L),n.pixelStorei(n.UNPACK_SKIP_ROWS,m),t.texSubImage2D(n.TEXTURE_2D,0,L,m,S,U,te,he,v.data)}R.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ke),n.pixelStorei(n.UNPACK_SKIP_PIXELS,b),n.pixelStorei(n.UNPACK_SKIP_ROWS,H)}}function ee(R,v,te){let he=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(he=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(he=n.TEXTURE_3D);let Te=vt(R,v),we=v.source;t.bindTexture(he,R.__webglTexture,n.TEXTURE0+te);let nt=A.get(we);if(we.version!==nt.__version||Te===!0){t.activeTexture(n.TEXTURE0+te);let ke=Ft.getPrimaries(Ft.workingColorSpace),b=v.colorSpace===Rn?null:Ft.getPrimaries(v.colorSpace),H=v.colorSpace===Rn||ke===b?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,H);let D=w(v.image,!1,i.maxTextureSize);D=Mt(v,D);let T=s.convert(v.format,v.colorSpace),N=s.convert(v.type),z=E(v.internalFormat,T,N,v.colorSpace,v.isVideoTexture);wt(he,v);let C,L=v.mipmaps,m=v.isVideoTexture!==!0,S=nt.__version===void 0||Te===!0,U=we.dataReady,W=F(v,D);if(v.isDepthTexture)z=M(v.format===ds,v.type),S&&(m?t.texStorage2D(n.TEXTURE_2D,1,z,D.width,D.height):t.texImage2D(n.TEXTURE_2D,0,z,D.width,D.height,0,T,N,null));else if(v.isDataTexture)if(L.length>0){m&&S&&t.texStorage2D(n.TEXTURE_2D,W,z,L[0].width,L[0].height);for(let X=0,B=L.length;X<B;X++)C=L[X],m?U&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,C.width,C.height,T,N,C.data):t.texImage2D(n.TEXTURE_2D,X,z,C.width,C.height,0,T,N,C.data);v.generateMipmaps=!1}else m?(S&&t.texStorage2D(n.TEXTURE_2D,W,z,D.width,D.height),U&&pe(v,D,T,N)):t.texImage2D(n.TEXTURE_2D,0,z,D.width,D.height,0,T,N,D.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){m&&S&&t.texStorage3D(n.TEXTURE_2D_ARRAY,W,z,L[0].width,L[0].height,D.depth);for(let X=0,B=L.length;X<B;X++)if(C=L[X],v.format!==ZA)if(T!==null)if(m){if(U)if(v.layerUpdates.size>0){let K=Kl(C.width,C.height,v.format,v.type);for(let ie of v.layerUpdates){let ae=C.data.subarray(ie*K/C.data.BYTES_PER_ELEMENT,(ie+1)*K/C.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,ie,C.width,C.height,1,T,ae)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,C.width,C.height,D.depth,T,C.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,X,z,C.width,C.height,D.depth,0,C.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else m?U&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,C.width,C.height,D.depth,T,N,C.data):t.texImage3D(n.TEXTURE_2D_ARRAY,X,z,C.width,C.height,D.depth,0,T,N,C.data)}else{m&&S&&t.texStorage2D(n.TEXTURE_2D,W,z,L[0].width,L[0].height);for(let X=0,B=L.length;X<B;X++)C=L[X],v.format!==ZA?T!==null?m?U&&t.compressedTexSubImage2D(n.TEXTURE_2D,X,0,0,C.width,C.height,T,C.data):t.compressedTexImage2D(n.TEXTURE_2D,X,z,C.width,C.height,0,C.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):m?U&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,C.width,C.height,T,N,C.data):t.texImage2D(n.TEXTURE_2D,X,z,C.width,C.height,0,T,N,C.data)}else if(v.isDataArrayTexture)if(m){if(S&&t.texStorage3D(n.TEXTURE_2D_ARRAY,W,z,D.width,D.height,D.depth),U)if(v.layerUpdates.size>0){let X=Kl(D.width,D.height,v.format,v.type);for(let B of v.layerUpdates){let K=D.data.subarray(B*X/D.data.BYTES_PER_ELEMENT,(B+1)*X/D.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,B,D.width,D.height,1,T,N,K)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,D.width,D.height,D.depth,T,N,D.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,z,D.width,D.height,D.depth,0,T,N,D.data);else if(v.isData3DTexture)m?(S&&t.texStorage3D(n.TEXTURE_3D,W,z,D.width,D.height,D.depth),U&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,D.width,D.height,D.depth,T,N,D.data)):t.texImage3D(n.TEXTURE_3D,0,z,D.width,D.height,D.depth,0,T,N,D.data);else if(v.isFramebufferTexture){if(S)if(m)t.texStorage2D(n.TEXTURE_2D,W,z,D.width,D.height);else{let X=D.width,B=D.height;for(let K=0;K<W;K++)t.texImage2D(n.TEXTURE_2D,K,z,X,B,0,T,N,null),X>>=1,B>>=1}}else if(L.length>0){if(m&&S){let X=gt(L[0]);t.texStorage2D(n.TEXTURE_2D,W,z,X.width,X.height)}for(let X=0,B=L.length;X<B;X++)C=L[X],m?U&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,T,N,C):t.texImage2D(n.TEXTURE_2D,X,z,T,N,C);v.generateMipmaps=!1}else if(m){if(S){let X=gt(D);t.texStorage2D(n.TEXTURE_2D,W,z,X.width,X.height)}U&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,T,N,D)}else t.texImage2D(n.TEXTURE_2D,0,z,T,N,D);p(v)&&d(he),nt.__version=we.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function se(R,v,te){if(v.image.length!==6)return;let he=vt(R,v),Te=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+te);let we=A.get(Te);if(Te.version!==we.__version||he===!0){t.activeTexture(n.TEXTURE0+te);let nt=Ft.getPrimaries(Ft.workingColorSpace),ke=v.colorSpace===Rn?null:Ft.getPrimaries(v.colorSpace),b=v.colorSpace===Rn||nt===ke?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,b);let H=v.isCompressedTexture||v.image[0].isCompressedTexture,D=v.image[0]&&v.image[0].isDataTexture,T=[];for(let B=0;B<6;B++)!H&&!D?T[B]=w(v.image[B],!0,i.maxCubemapSize):T[B]=D?v.image[B].image:v.image[B],T[B]=Mt(v,T[B]);let N=T[0],z=s.convert(v.format,v.colorSpace),C=s.convert(v.type),L=E(v.internalFormat,z,C,v.colorSpace),m=v.isVideoTexture!==!0,S=we.__version===void 0||he===!0,U=Te.dataReady,W=F(v,N);wt(n.TEXTURE_CUBE_MAP,v);let X;if(H){m&&S&&t.texStorage2D(n.TEXTURE_CUBE_MAP,W,L,N.width,N.height);for(let B=0;B<6;B++){X=T[B].mipmaps;for(let K=0;K<X.length;K++){let ie=X[K];v.format!==ZA?z!==null?m?U&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,K,0,0,ie.width,ie.height,z,ie.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,K,L,ie.width,ie.height,0,ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):m?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,K,0,0,ie.width,ie.height,z,C,ie.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,K,L,ie.width,ie.height,0,z,C,ie.data)}}}else{if(X=v.mipmaps,m&&S){X.length>0&&W++;let B=gt(T[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,W,L,B.width,B.height)}for(let B=0;B<6;B++)if(D){m?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,0,0,T[B].width,T[B].height,z,C,T[B].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,L,T[B].width,T[B].height,0,z,C,T[B].data);for(let K=0;K<X.length;K++){let ae=X[K].image[B].image;m?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,K+1,0,0,ae.width,ae.height,z,C,ae.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,K+1,L,ae.width,ae.height,0,z,C,ae.data)}}else{m?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,0,0,z,C,T[B]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,L,z,C,T[B]);for(let K=0;K<X.length;K++){let ie=X[K];m?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,K+1,0,0,z,C,ie.image[B]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,K+1,L,z,C,ie.image[B])}}}p(v)&&d(n.TEXTURE_CUBE_MAP),we.__version=Te.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function ze(R,v,te,he,Te,we){let nt=s.convert(te.format,te.colorSpace),ke=s.convert(te.type),b=E(te.internalFormat,nt,ke,te.colorSpace),H=A.get(v),D=A.get(te);if(D.__renderTarget=v,!H.__hasExternalTextures){let T=Math.max(1,v.width>>we),N=Math.max(1,v.height>>we);Te===n.TEXTURE_3D||Te===n.TEXTURE_2D_ARRAY?t.texImage3D(Te,we,b,T,N,v.depth,0,nt,ke,null):t.texImage2D(Te,we,b,T,N,0,nt,ke,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),Se(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,Te,D.__webglTexture,0,Xe(v)):(Te===n.TEXTURE_2D||Te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,he,Te,D.__webglTexture,we),t.bindFramebuffer(n.FRAMEBUFFER,null)}function tt(R,v,te){if(n.bindRenderbuffer(n.RENDERBUFFER,R),v.depthBuffer){let he=v.depthTexture,Te=he&&he.isDepthTexture?he.type:null,we=M(v.stencilBuffer,Te),nt=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ke=Xe(v);Se(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ke,we,v.width,v.height):te?n.renderbufferStorageMultisample(n.RENDERBUFFER,ke,we,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,we,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,R)}else{let he=v.textures;for(let Te=0;Te<he.length;Te++){let we=he[Te],nt=s.convert(we.format,we.colorSpace),ke=s.convert(we.type),b=E(we.internalFormat,nt,ke,we.colorSpace),H=Xe(v);te&&Se(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,H,b,v.width,v.height):Se(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,H,b,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,b,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function De(R,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let he=A.get(v.depthTexture);he.__renderTarget=v,(!he.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),ue(v.depthTexture,0);let Te=he.__webglTexture,we=Xe(v);if(v.depthTexture.format===es)Se(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Te,0,we):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Te,0);else if(v.depthTexture.format===ds)Se(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Te,0,we):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Te,0);else throw new Error("Unknown depthTexture format")}function ht(R){let v=A.get(R),te=R.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==R.depthTexture){let he=R.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),he){let Te=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,he.removeEventListener("dispose",Te)};he.addEventListener("dispose",Te),v.__depthDisposeCallback=Te}v.__boundDepthTexture=he}if(R.depthTexture&&!v.__autoAllocateDepthBuffer){if(te)throw new Error("target.depthTexture not supported in Cube render targets");let he=R.texture.mipmaps;he&&he.length>0?De(v.__webglFramebuffer[0],R):De(v.__webglFramebuffer,R)}else if(te){v.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[he]),v.__webglDepthbuffer[he]===void 0)v.__webglDepthbuffer[he]=n.createRenderbuffer(),tt(v.__webglDepthbuffer[he],R,!1);else{let Te=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=v.__webglDepthbuffer[he];n.bindRenderbuffer(n.RENDERBUFFER,we),n.framebufferRenderbuffer(n.FRAMEBUFFER,Te,n.RENDERBUFFER,we)}}else{let he=R.texture.mipmaps;if(he&&he.length>0?t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),tt(v.__webglDepthbuffer,R,!1);else{let Te=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,we),n.framebufferRenderbuffer(n.FRAMEBUFFER,Te,n.RENDERBUFFER,we)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function St(R,v,te){let he=A.get(R);v!==void 0&&ze(he.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),te!==void 0&&ht(R)}function k(R){let v=R.texture,te=A.get(R),he=A.get(v);R.addEventListener("dispose",V);let Te=R.textures,we=R.isWebGLCubeRenderTarget===!0,nt=Te.length>1;if(nt||(he.__webglTexture===void 0&&(he.__webglTexture=n.createTexture()),he.__version=v.version,r.memory.textures++),we){te.__webglFramebuffer=[];for(let ke=0;ke<6;ke++)if(v.mipmaps&&v.mipmaps.length>0){te.__webglFramebuffer[ke]=[];for(let b=0;b<v.mipmaps.length;b++)te.__webglFramebuffer[ke][b]=n.createFramebuffer()}else te.__webglFramebuffer[ke]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){te.__webglFramebuffer=[];for(let ke=0;ke<v.mipmaps.length;ke++)te.__webglFramebuffer[ke]=n.createFramebuffer()}else te.__webglFramebuffer=n.createFramebuffer();if(nt)for(let ke=0,b=Te.length;ke<b;ke++){let H=A.get(Te[ke]);H.__webglTexture===void 0&&(H.__webglTexture=n.createTexture(),r.memory.textures++)}if(R.samples>0&&Se(R)===!1){te.__webglMultisampledFramebuffer=n.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let ke=0;ke<Te.length;ke++){let b=Te[ke];te.__webglColorRenderbuffer[ke]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,te.__webglColorRenderbuffer[ke]);let H=s.convert(b.format,b.colorSpace),D=s.convert(b.type),T=E(b.internalFormat,H,D,b.colorSpace,R.isXRRenderTarget===!0),N=Xe(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,N,T,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.RENDERBUFFER,te.__webglColorRenderbuffer[ke])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(te.__webglDepthRenderbuffer=n.createRenderbuffer(),tt(te.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(we){t.bindTexture(n.TEXTURE_CUBE_MAP,he.__webglTexture),wt(n.TEXTURE_CUBE_MAP,v);for(let ke=0;ke<6;ke++)if(v.mipmaps&&v.mipmaps.length>0)for(let b=0;b<v.mipmaps.length;b++)ze(te.__webglFramebuffer[ke][b],R,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,b);else ze(te.__webglFramebuffer[ke],R,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0);p(v)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(nt){for(let ke=0,b=Te.length;ke<b;ke++){let H=Te[ke],D=A.get(H),T=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(T=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(T,D.__webglTexture),wt(T,H),ze(te.__webglFramebuffer,R,H,n.COLOR_ATTACHMENT0+ke,T,0),p(H)&&d(T)}t.unbindTexture()}else{let ke=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ke=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ke,he.__webglTexture),wt(ke,v),v.mipmaps&&v.mipmaps.length>0)for(let b=0;b<v.mipmaps.length;b++)ze(te.__webglFramebuffer[b],R,v,n.COLOR_ATTACHMENT0,ke,b);else ze(te.__webglFramebuffer,R,v,n.COLOR_ATTACHMENT0,ke,0);p(v)&&d(ke),t.unbindTexture()}R.depthBuffer&&ht(R)}function Pe(R){let v=R.textures;for(let te=0,he=v.length;te<he;te++){let Te=v[te];if(p(Te)){let we=Q(R),nt=A.get(Te).__webglTexture;t.bindTexture(we,nt),d(we),t.unbindTexture()}}}let Qe=[],oe=[];function ye(R){if(R.samples>0){if(Se(R)===!1){let v=R.textures,te=R.width,he=R.height,Te=n.COLOR_BUFFER_BIT,we=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=A.get(R),ke=v.length>1;if(ke)for(let H=0;H<v.length;H++)t.bindFramebuffer(n.FRAMEBUFFER,nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+H,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+H,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,nt.__webglMultisampledFramebuffer);let b=R.texture.mipmaps;b&&b.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,nt.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,nt.__webglFramebuffer);for(let H=0;H<v.length;H++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Te|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Te|=n.STENCIL_BUFFER_BIT)),ke){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,nt.__webglColorRenderbuffer[H]);let D=A.get(v[H]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,D,0)}n.blitFramebuffer(0,0,te,he,0,0,te,he,Te,n.NEAREST),a===!0&&(Qe.length=0,oe.length=0,Qe.push(n.COLOR_ATTACHMENT0+H),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Qe.push(we),oe.push(we),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,oe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Qe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ke)for(let H=0;H<v.length;H++){t.bindFramebuffer(n.FRAMEBUFFER,nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+H,n.RENDERBUFFER,nt.__webglColorRenderbuffer[H]);let D=A.get(v[H]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+H,n.TEXTURE_2D,D,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,nt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&a){let v=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function Xe(R){return Math.min(i.maxSamples,R.samples)}function Se(R){let v=A.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ue(R){let v=r.render.frame;c.get(R)!==v&&(c.set(R,v),R.update())}function Mt(R,v){let te=R.colorSpace,he=R.format,Te=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||te!==ui&&te!==Rn&&(Ft.getTransfer(te)===Nt?(he!==ZA||Te!==rn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",te)),v}function gt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=re,this.resetTextureUnits=ne,this.setTexture2D=ue,this.setTexture2DArray=de,this.setTexture3D=Be,this.setTextureCube=fe,this.rebindTextures=St,this.setupRenderTarget=k,this.updateRenderTargetMipmap=Pe,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=ht,this.setupFrameBufferTexture=ze,this.useMultisampledRTT=Se}function u1(n,e){function t(A,i=Rn){let s,r=Ft.getTransfer(i);if(A===rn)return n.UNSIGNED_BYTE;if(A===Xo)return n.UNSIGNED_SHORT_4_4_4_4;if(A===Yo)return n.UNSIGNED_SHORT_5_5_5_1;if(A===Nl)return n.UNSIGNED_INT_5_9_9_9_REV;if(A===zl)return n.UNSIGNED_INT_10F_11F_11F_REV;if(A===Fl)return n.BYTE;if(A===Ll)return n.SHORT;if(A===hs)return n.UNSIGNED_SHORT;if(A===Oo)return n.INT;if(A===Kn)return n.UNSIGNED_INT;if(A===un)return n.FLOAT;if(A===_n)return n.HALF_FLOAT;if(A===kl)return n.ALPHA;if(A===Wl)return n.RGB;if(A===ZA)return n.RGBA;if(A===es)return n.DEPTH_COMPONENT;if(A===ds)return n.DEPTH_STENCIL;if(A===dr)return n.RED;if(A===Ho)return n.RED_INTEGER;if(A===Vl)return n.RG;if(A===Jo)return n.RG_INTEGER;if(A===qo)return n.RGBA_INTEGER;if(A===pr||A===gr||A===mr||A===wr)if(r===Nt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(A===pr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(A===gr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(A===mr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(A===wr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(A===pr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(A===gr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(A===mr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(A===wr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(A===Go||A===Zo||A===jo||A===Ko)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(A===Go)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(A===Zo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(A===jo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(A===Ko)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(A===_o||A===$o||A===ea)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(A===_o||A===$o)return r===Nt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(A===ea)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(A===ta||A===Aa||A===na||A===ia||A===sa||A===ra||A===oa||A===aa||A===la||A===ca||A===fa||A===ha||A===ua||A===da)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(A===ta)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(A===Aa)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(A===na)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(A===ia)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(A===sa)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(A===ra)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(A===oa)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(A===aa)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(A===la)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(A===ca)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(A===fa)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(A===ha)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(A===ua)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(A===da)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(A===pa||A===ga||A===ma)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(A===pa)return r===Nt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(A===ga)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(A===ma)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(A===wa||A===Ma||A===va||A===Ia)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(A===wa)return s.COMPRESSED_RED_RGTC1_EXT;if(A===Ma)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(A===va)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(A===Ia)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return A===us?n.UNSIGNED_INT_24_8:n[A]!==void 0?n[A]:null}return{convert:t}}var d1=`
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

}`,cc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let A=new Gs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=A}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,A=new $t({vertexShader:d1,fragmentShader:p1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xt(new NA(20,20),A)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fc=class extends Cn{constructor(e,t){super();let A=this,i=null,s=1,r=null,o="local-floor",a=1,l=null,c=null,f=null,h=null,u=null,g=null,w=typeof XRWebGLBinding<"u",p=new cc,d={},Q=t.getContextAttributes(),E=null,M=null,F=[],P=[],V=new Fe,q=null,x=new hA;x.viewport=new zt;let y=new hA;y.viewport=new zt;let O=[x,y],ne=new To,re=null,ce=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let se=F[ee];return se===void 0&&(se=new ss,F[ee]=se),se.getTargetRaySpace()},this.getControllerGrip=function(ee){let se=F[ee];return se===void 0&&(se=new ss,F[ee]=se),se.getGripSpace()},this.getHand=function(ee){let se=F[ee];return se===void 0&&(se=new ss,F[ee]=se),se.getHandSpace()};function ue(ee){let se=P.indexOf(ee.inputSource);if(se===-1)return;let ze=F[se];ze!==void 0&&(ze.update(ee.inputSource,ee.frame,l||r),ze.dispatchEvent({type:ee.type,data:ee.inputSource}))}function de(){i.removeEventListener("select",ue),i.removeEventListener("selectstart",ue),i.removeEventListener("selectend",ue),i.removeEventListener("squeeze",ue),i.removeEventListener("squeezestart",ue),i.removeEventListener("squeezeend",ue),i.removeEventListener("end",de),i.removeEventListener("inputsourceschange",Be);for(let ee=0;ee<F.length;ee++){let se=P[ee];se!==null&&(P[ee]=null,F[ee].disconnect(se))}re=null,ce=null,p.reset();for(let ee in d)delete d[ee];e.setRenderTarget(E),u=null,h=null,f=null,i=null,M=null,pe.stop(),A.isPresenting=!1,e.setPixelRatio(q),e.setSize(V.width,V.height,!1),A.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){s=ee,A.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){o=ee,A.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(ee){l=ee},this.getBaseLayer=function(){return h!==null?h:u},this.getBinding=function(){return f===null&&w&&(f=new XRWebGLBinding(i,t)),f},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(ee){if(i=ee,i!==null){if(E=e.getRenderTarget(),i.addEventListener("select",ue),i.addEventListener("selectstart",ue),i.addEventListener("selectend",ue),i.addEventListener("squeeze",ue),i.addEventListener("squeezestart",ue),i.addEventListener("squeezeend",ue),i.addEventListener("end",de),i.addEventListener("inputsourceschange",Be),Q.xrCompatible!==!0&&await t.makeXRCompatible(),q=e.getPixelRatio(),e.getSize(V),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let ze=null,tt=null,De=null;Q.depth&&(De=Q.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ze=Q.stencil?ds:es,tt=Q.stencil?us:Kn);let ht={colorFormat:t.RGBA8,depthFormat:De,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(ht),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new SA(h.textureWidth,h.textureHeight,{format:ZA,type:rn,depthTexture:new di(h.textureWidth,h.textureHeight,tt,void 0,void 0,void 0,void 0,void 0,void 0,ze),stencilBuffer:Q.stencil,colorSpace:e.outputColorSpace,samples:Q.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let ze={antialias:Q.antialias,alpha:!0,depth:Q.depth,stencil:Q.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,t,ze),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new SA(u.framebufferWidth,u.framebufferHeight,{format:ZA,type:rn,colorSpace:e.outputColorSpace,stencilBuffer:Q.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(a),l=null,r=await i.requestReferenceSpace(o),pe.setContext(i),pe.start(),A.isPresenting=!0,A.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Be(ee){for(let se=0;se<ee.removed.length;se++){let ze=ee.removed[se],tt=P.indexOf(ze);tt>=0&&(P[tt]=null,F[tt].disconnect(ze))}for(let se=0;se<ee.added.length;se++){let ze=ee.added[se],tt=P.indexOf(ze);if(tt===-1){for(let ht=0;ht<F.length;ht++)if(ht>=P.length){P.push(ze),tt=ht;break}else if(P[ht]===null){P[ht]=ze,tt=ht;break}if(tt===-1)break}let De=F[tt];De&&De.connect(ze)}}let fe=new Y,We=new Y;function Ve(ee,se,ze){fe.setFromMatrixPosition(se.matrixWorld),We.setFromMatrixPosition(ze.matrixWorld);let tt=fe.distanceTo(We),De=se.projectionMatrix.elements,ht=ze.projectionMatrix.elements,St=De[14]/(De[10]-1),k=De[14]/(De[10]+1),Pe=(De[9]+1)/De[5],Qe=(De[9]-1)/De[5],oe=(De[8]-1)/De[0],ye=(ht[8]+1)/ht[0],Xe=St*oe,Se=St*ye,Ue=tt/(-oe+ye),Mt=Ue*-oe;if(se.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(Mt),ee.translateZ(Ue),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),De[10]===-1)ee.projectionMatrix.copy(se.projectionMatrix),ee.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{let gt=St+Ue,R=k+Ue,v=Xe-Mt,te=Se+(tt-Mt),he=Pe*k/R*gt,Te=Qe*k/R*gt;ee.projectionMatrix.makePerspective(v,te,he,Te,gt,R),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function it(ee,se){se===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(se.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(i===null)return;let se=ee.near,ze=ee.far;p.texture!==null&&(p.depthNear>0&&(se=p.depthNear),p.depthFar>0&&(ze=p.depthFar)),ne.near=y.near=x.near=se,ne.far=y.far=x.far=ze,(re!==ne.near||ce!==ne.far)&&(i.updateRenderState({depthNear:ne.near,depthFar:ne.far}),re=ne.near,ce=ne.far),ne.layers.mask=ee.layers.mask|6,x.layers.mask=ne.layers.mask&3,y.layers.mask=ne.layers.mask&5;let tt=ee.parent,De=ne.cameras;it(ne,tt);for(let ht=0;ht<De.length;ht++)it(De[ht],tt);De.length===2?Ve(ne,x,y):ne.projectionMatrix.copy(x.projectionMatrix),wt(ee,ne,tt)};function wt(ee,se,ze){ze===null?ee.matrix.copy(se.matrixWorld):(ee.matrix.copy(ze.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(se.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(se.projectionMatrix),ee.projectionMatrixInverse.copy(se.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=ts*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return ne},this.getFoveation=function(){if(!(h===null&&u===null))return a},this.setFoveation=function(ee){a=ee,h!==null&&(h.fixedFoveation=ee),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=ee)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(ne)},this.getCameraTexture=function(ee){return d[ee]};let vt=null;function pt(ee,se){if(c=se.getViewerPose(l||r),g=se,c!==null){let ze=c.views;u!==null&&(e.setRenderTargetFramebuffer(M,u.framebuffer),e.setRenderTarget(M));let tt=!1;ze.length!==ne.cameras.length&&(ne.cameras.length=0,tt=!0);for(let k=0;k<ze.length;k++){let Pe=ze[k],Qe=null;if(u!==null)Qe=u.getViewport(Pe);else{let ye=f.getViewSubImage(h,Pe);Qe=ye.viewport,k===0&&(e.setRenderTargetTextures(M,ye.colorTexture,ye.depthStencilTexture),e.setRenderTarget(M))}let oe=O[k];oe===void 0&&(oe=new hA,oe.layers.enable(k),oe.viewport=new zt,O[k]=oe),oe.matrix.fromArray(Pe.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(Pe.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(Qe.x,Qe.y,Qe.width,Qe.height),k===0&&(ne.matrix.copy(oe.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale)),tt===!0&&ne.cameras.push(oe)}let De=i.enabledFeatures;if(De&&De.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&w){f=A.getBinding();let k=f.getDepthInformation(ze[0]);k&&k.isValid&&k.texture&&p.init(k,i.renderState)}if(De&&De.includes("camera-access")&&w){e.state.unbindTexture(),f=A.getBinding();for(let k=0;k<ze.length;k++){let Pe=ze[k].camera;if(Pe){let Qe=d[Pe];Qe||(Qe=new Gs,d[Pe]=Qe);let oe=f.getCameraImage(Pe);Qe.sourceTexture=oe}}}}for(let ze=0;ze<F.length;ze++){let tt=P[ze],De=F[ze];tt!==null&&De!==void 0&&De.update(tt,se,l||r)}vt&&vt(ee,se),se.detectedPlanes&&A.dispatchEvent({type:"planesdetected",data:se}),g=null}let pe=new Rh;pe.setAnimationLoop(pt),this.setAnimationLoop=function(ee){vt=ee},this.dispose=function(){}}},xi=new nn,g1=new Ot;function m1(n,e){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function A(p,d){d.color.getRGB(p.fogColor.value,ql(n)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function i(p,d,Q,E,M){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(p,d):d.isMeshToonMaterial?(s(p,d),f(p,d)):d.isMeshPhongMaterial?(s(p,d),c(p,d)):d.isMeshStandardMaterial?(s(p,d),h(p,d),d.isMeshPhysicalMaterial&&u(p,d,M)):d.isMeshMatcapMaterial?(s(p,d),g(p,d)):d.isMeshDepthMaterial?s(p,d):d.isMeshDistanceMaterial?(s(p,d),w(p,d)):d.isMeshNormalMaterial?s(p,d):d.isLineBasicMaterial?(r(p,d),d.isLineDashedMaterial&&o(p,d)):d.isPointsMaterial?a(p,d,Q,E):d.isSpriteMaterial?l(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===EA&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===EA&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let Q=e.get(d),E=Q.envMap,M=Q.envMapRotation;E&&(p.envMap.value=E,xi.copy(M),xi.x*=-1,xi.y*=-1,xi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(xi.y*=-1,xi.z*=-1),p.envMapRotation.value.setFromMatrix4(g1.makeRotationFromEuler(xi)),p.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function r(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function o(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function a(p,d,Q,E){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*Q,p.scale.value=E*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function l(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function f(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function h(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function u(p,d,Q){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===EA&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=Q.texture,p.transmissionSamplerSize.value.set(Q.width,Q.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function w(p,d){let Q=e.get(d).light;p.referencePosition.value.setFromMatrixPosition(Q.matrixWorld),p.nearDistance.value=Q.shadow.camera.near,p.farDistance.value=Q.shadow.camera.far}return{refreshFogUniforms:A,refreshMaterialUniforms:i}}function w1(n,e,t,A){let i={},s={},r=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function a(Q,E){let M=E.program;A.uniformBlockBinding(Q,M)}function l(Q,E){let M=i[Q.id];M===void 0&&(g(Q),M=c(Q),i[Q.id]=M,Q.addEventListener("dispose",p));let F=E.program;A.updateUBOMapping(Q,F);let P=e.render.frame;s[Q.id]!==P&&(h(Q),s[Q.id]=P)}function c(Q){let E=f();Q.__bindingPointIndex=E;let M=n.createBuffer(),F=Q.__size,P=Q.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,F,P),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,E,M),M}function f(){for(let Q=0;Q<o;Q++)if(r.indexOf(Q)===-1)return r.push(Q),Q;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(Q){let E=i[Q.id],M=Q.uniforms,F=Q.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let P=0,V=M.length;P<V;P++){let q=Array.isArray(M[P])?M[P]:[M[P]];for(let x=0,y=q.length;x<y;x++){let O=q[x];if(u(O,P,x,F)===!0){let ne=O.__offset,re=Array.isArray(O.value)?O.value:[O.value],ce=0;for(let ue=0;ue<re.length;ue++){let de=re[ue],Be=w(de);typeof de=="number"||typeof de=="boolean"?(O.__data[0]=de,n.bufferSubData(n.UNIFORM_BUFFER,ne+ce,O.__data)):de.isMatrix3?(O.__data[0]=de.elements[0],O.__data[1]=de.elements[1],O.__data[2]=de.elements[2],O.__data[3]=0,O.__data[4]=de.elements[3],O.__data[5]=de.elements[4],O.__data[6]=de.elements[5],O.__data[7]=0,O.__data[8]=de.elements[6],O.__data[9]=de.elements[7],O.__data[10]=de.elements[8],O.__data[11]=0):(de.toArray(O.__data,ce),ce+=Be.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,ne,O.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(Q,E,M,F){let P=Q.value,V=E+"_"+M;if(F[V]===void 0)return typeof P=="number"||typeof P=="boolean"?F[V]=P:F[V]=P.clone(),!0;{let q=F[V];if(typeof P=="number"||typeof P=="boolean"){if(q!==P)return F[V]=P,!0}else if(q.equals(P)===!1)return q.copy(P),!0}return!1}function g(Q){let E=Q.uniforms,M=0,F=16;for(let V=0,q=E.length;V<q;V++){let x=Array.isArray(E[V])?E[V]:[E[V]];for(let y=0,O=x.length;y<O;y++){let ne=x[y],re=Array.isArray(ne.value)?ne.value:[ne.value];for(let ce=0,ue=re.length;ce<ue;ce++){let de=re[ce],Be=w(de),fe=M%F,We=fe%Be.boundary,Ve=fe+We;M+=We,Ve!==0&&F-Ve<Be.storage&&(M+=F-Ve),ne.__data=new Float32Array(Be.storage/Float32Array.BYTES_PER_ELEMENT),ne.__offset=M,M+=Be.storage}}}let P=M%F;return P>0&&(M+=F-P),Q.__size=M,Q.__cache={},this}function w(Q){let E={boundary:0,storage:0};return typeof Q=="number"||typeof Q=="boolean"?(E.boundary=4,E.storage=4):Q.isVector2?(E.boundary=8,E.storage=8):Q.isVector3||Q.isColor?(E.boundary=16,E.storage=12):Q.isVector4?(E.boundary=16,E.storage=16):Q.isMatrix3?(E.boundary=48,E.storage=48):Q.isMatrix4?(E.boundary=64,E.storage=64):Q.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",Q),E}function p(Q){let E=Q.target;E.removeEventListener("dispose",p);let M=r.indexOf(E.__bindingPointIndex);r.splice(M,1),n.deleteBuffer(i[E.id]),delete i[E.id],delete s[E.id]}function d(){for(let Q in i)n.deleteBuffer(i[Q]);r=[],i={},s={}}return{bind:a,update:l,dispose:d}}var xa=class{constructor(e={}){let{canvas:t=th(),context:A=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let u;if(A!==null){if(typeof WebGLRenderingContext<"u"&&A instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=A.getContextAttributes().alpha}else u=r;let g=new Uint32Array(4),w=new Int32Array(4),p=null,d=null,Q=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,F=!1;this._outputColorSpace=IA;let P=0,V=0,q=null,x=-1,y=null,O=new zt,ne=new zt,re=null,ce=new Ct(0),ue=0,de=t.width,Be=t.height,fe=1,We=null,Ve=null,it=new zt(0,0,de,Be),wt=new zt(0,0,de,Be),vt=!1,pt=new rs,pe=!1,ee=!1,se=new Ot,ze=new Y,tt=new zt,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ht=!1;function St(){return q===null?fe:1}let k=A;function Pe(I,G){return t.getContext(I,G)}try{let I={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",U,!1),t.addEventListener("webglcontextrestored",W,!1),t.addEventListener("webglcontextcreationerror",X,!1),k===null){let G="webgl2";if(k=Pe(G,I),k===null)throw Pe(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let Qe,oe,ye,Xe,Se,Ue,Mt,gt,R,v,te,he,Te,we,nt,ke,b,H,D,T,N,z,C,L;function m(){Qe=new L0(k),Qe.init(),z=new u1(k,Qe),oe=new B0(k,Qe,e,z),ye=new f1(k,Qe),oe.reversedDepthBuffer&&h&&ye.buffers.depth.setReversed(!0),Xe=new k0(k),Se=new _m,Ue=new h1(k,Qe,ye,Se,oe,z,Xe),Mt=new P0(M),gt=new F0(M),R=new Hd(k),C=new C0(k,R),v=new N0(k,R,Xe,C),te=new V0(k,v,R,Xe),D=new W0(k,oe,Ue),ke=new T0(Se),he=new Km(M,Mt,gt,Qe,oe,C,ke),Te=new m1(M,Se),we=new e1,nt=new r1(Qe),H=new x0(M,Mt,gt,ye,te,u,a),b=new l1(M,te,oe),L=new w1(k,Xe,oe,ye),T=new S0(k,Qe,Xe),N=new z0(k,Qe,Xe),Xe.programs=he.programs,M.capabilities=oe,M.extensions=Qe,M.properties=Se,M.renderLists=we,M.shadowMap=b,M.state=ye,M.info=Xe}m();let S=new fc(M,k);this.xr=S,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let I=Qe.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Qe.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(I){I!==void 0&&(fe=I,this.setSize(de,Be,!1))},this.getSize=function(I){return I.set(de,Be)},this.setSize=function(I,G,j=!0){if(S.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}de=I,Be=G,t.width=Math.floor(I*fe),t.height=Math.floor(G*fe),j===!0&&(t.style.width=I+"px",t.style.height=G+"px"),this.setViewport(0,0,I,G)},this.getDrawingBufferSize=function(I){return I.set(de*fe,Be*fe).floor()},this.setDrawingBufferSize=function(I,G,j){de=I,Be=G,fe=j,t.width=Math.floor(I*j),t.height=Math.floor(G*j),this.setViewport(0,0,I,G)},this.getCurrentViewport=function(I){return I.copy(O)},this.getViewport=function(I){return I.copy(it)},this.setViewport=function(I,G,j,_){I.isVector4?it.set(I.x,I.y,I.z,I.w):it.set(I,G,j,_),ye.viewport(O.copy(it).multiplyScalar(fe).round())},this.getScissor=function(I){return I.copy(wt)},this.setScissor=function(I,G,j,_){I.isVector4?wt.set(I.x,I.y,I.z,I.w):wt.set(I,G,j,_),ye.scissor(ne.copy(wt).multiplyScalar(fe).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(I){ye.setScissorTest(vt=I)},this.setOpaqueSort=function(I){We=I},this.setTransparentSort=function(I){Ve=I},this.getClearColor=function(I){return I.copy(H.getClearColor())},this.setClearColor=function(){H.setClearColor(...arguments)},this.getClearAlpha=function(){return H.getClearAlpha()},this.setClearAlpha=function(){H.setClearAlpha(...arguments)},this.clear=function(I=!0,G=!0,j=!0){let _=0;if(I){let Z=!1;if(q!==null){let Ie=q.texture.format;Z=Ie===qo||Ie===Jo||Ie===Ho}if(Z){let Ie=q.texture.type,Ne=Ie===rn||Ie===Kn||Ie===hs||Ie===us||Ie===Xo||Ie===Yo,Ze=H.getClearColor(),qe=H.getClearAlpha(),Ke=Ze.r,Le=Ze.g,lt=Ze.b;Ne?(g[0]=Ke,g[1]=Le,g[2]=lt,g[3]=qe,k.clearBufferuiv(k.COLOR,0,g)):(w[0]=Ke,w[1]=Le,w[2]=lt,w[3]=qe,k.clearBufferiv(k.COLOR,0,w))}else _|=k.COLOR_BUFFER_BIT}G&&(_|=k.DEPTH_BUFFER_BIT),j&&(_|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(_)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",U,!1),t.removeEventListener("webglcontextrestored",W,!1),t.removeEventListener("webglcontextcreationerror",X,!1),H.dispose(),we.dispose(),nt.dispose(),Se.dispose(),Mt.dispose(),gt.dispose(),te.dispose(),C.dispose(),L.dispose(),he.dispose(),S.dispose(),S.removeEventListener("sessionstart",J),S.removeEventListener("sessionend",be),He.stop()};function U(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function W(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;let I=Xe.autoReset,G=b.enabled,j=b.autoUpdate,_=b.needsUpdate,Z=b.type;m(),Xe.autoReset=I,b.enabled=G,b.autoUpdate=j,b.needsUpdate=_,b.type=Z}function X(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function B(I){let G=I.target;G.removeEventListener("dispose",B),K(G)}function K(I){ie(I),Se.remove(I)}function ie(I){let G=Se.get(I).programs;G!==void 0&&(G.forEach(function(j){he.releaseProgram(j)}),I.isShaderMaterial&&he.releaseShaderCache(I))}this.renderBufferDirect=function(I,G,j,_,Z,Ie){G===null&&(G=De);let Ne=Z.isMesh&&Z.matrixWorld.determinant()<0,Ze=et(I,G,j,_,Z);ye.setMaterial(_,Ne);let qe=j.index,Ke=1;if(_.wireframe===!0){if(qe=v.getWireframeAttribute(j),qe===void 0)return;Ke=2}let Le=j.drawRange,lt=j.attributes.position,mt=Le.start*Ke,Ye=(Le.start+Le.count)*Ke;Ie!==null&&(mt=Math.max(mt,Ie.start*Ke),Ye=Math.min(Ye,(Ie.start+Ie.count)*Ke)),qe!==null?(mt=Math.max(mt,0),Ye=Math.min(Ye,qe.count)):lt!=null&&(mt=Math.max(mt,0),Ye=Math.min(Ye,lt.count));let It=Ye-mt;if(It<0||It===1/0)return;C.setup(Z,_,Ze,j,qe);let Qt,Ut=T;if(qe!==null&&(Qt=R.get(qe),Ut=N,Ut.setIndex(Qt)),Z.isMesh)_.wireframe===!0?(ye.setLineWidth(_.wireframeLinewidth*St()),Ut.setMode(k.LINES)):Ut.setMode(k.TRIANGLES);else if(Z.isLine){let ct=_.linewidth;ct===void 0&&(ct=1),ye.setLineWidth(ct*St()),Z.isLineSegments?Ut.setMode(k.LINES):Z.isLineLoop?Ut.setMode(k.LINE_LOOP):Ut.setMode(k.LINE_STRIP)}else Z.isPoints?Ut.setMode(k.POINTS):Z.isSprite&&Ut.setMode(k.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)As("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ut.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(Qe.get("WEBGL_multi_draw"))Ut.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let ct=Z._multiDrawStarts,Rt=Z._multiDrawCounts,Et=Z._multiDrawCount,Kt=qe?R.get(qe).bytesPerElement:1,mn=Se.get(_).currentProgram.getUniforms();for(let wA=0;wA<Et;wA++)mn.setValue(k,"_gl_DrawID",wA),Ut.render(ct[wA]/Kt,Rt[wA])}else if(Z.isInstancedMesh)Ut.renderInstances(mt,It,Z.count);else if(j.isInstancedBufferGeometry){let ct=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Rt=Math.min(j.instanceCount,ct);Ut.renderInstances(mt,It,Rt)}else Ut.render(mt,It)};function ae(I,G,j){I.transparent===!0&&I.side===GA&&I.forceSinglePass===!1?(I.side=EA,I.needsUpdate=!0,Re(I,G,j),I.side=xn,I.needsUpdate=!0,Re(I,G,j),I.side=GA):Re(I,G,j)}this.compile=function(I,G,j=null){j===null&&(j=I),d=nt.get(j),d.init(G),E.push(d),j.traverseVisible(function(Z){Z.isLight&&Z.layers.test(G.layers)&&(d.pushLight(Z),Z.castShadow&&d.pushShadow(Z))}),I!==j&&I.traverseVisible(function(Z){Z.isLight&&Z.layers.test(G.layers)&&(d.pushLight(Z),Z.castShadow&&d.pushShadow(Z))}),d.setupLights();let _=new Set;return I.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Ie=Z.material;if(Ie)if(Array.isArray(Ie))for(let Ne=0;Ne<Ie.length;Ne++){let Ze=Ie[Ne];ae(Ze,j,Z),_.add(Ze)}else ae(Ie,j,Z),_.add(Ie)}),d=E.pop(),_},this.compileAsync=function(I,G,j=null){let _=this.compile(I,G,j);return new Promise(Z=>{function Ie(){if(_.forEach(function(Ne){Se.get(Ne).currentProgram.isReady()&&_.delete(Ne)}),_.size===0){Z(I);return}setTimeout(Ie,10)}Qe.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let Ee=null;function Ge(I){Ee&&Ee(I)}function J(){He.stop()}function be(){He.start()}let He=new Rh;He.setAnimationLoop(Ge),typeof self<"u"&&He.setContext(self),this.setAnimationLoop=function(I){Ee=I,S.setAnimationLoop(I),I===null?He.stop():He.start()},S.addEventListener("sessionstart",J),S.addEventListener("sessionend",be),this.render=function(I,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),S.enabled===!0&&S.isPresenting===!0&&(S.cameraAutoUpdate===!0&&S.updateCamera(G),G=S.getCamera()),I.isScene===!0&&I.onBeforeRender(M,I,G,q),d=nt.get(I,E.length),d.init(G),E.push(d),se.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),pt.setFromProjectionMatrix(se,An,G.reversedDepth),ee=this.localClippingEnabled,pe=ke.init(this.clippingPlanes,ee),p=we.get(I,Q.length),p.init(),Q.push(p),S.enabled===!0&&S.isPresenting===!0){let Ie=M.xr.getDepthSensingMesh();Ie!==null&&Ae(Ie,G,-1/0,M.sortObjects)}Ae(I,G,0,M.sortObjects),p.finish(),M.sortObjects===!0&&p.sort(We,Ve),ht=S.enabled===!1||S.isPresenting===!1||S.hasDepthSensing()===!1,ht&&H.addToRenderList(p,I),this.info.render.frame++,pe===!0&&ke.beginShadows();let j=d.state.shadowsArray;b.render(j,I,G),pe===!0&&ke.endShadows(),this.info.autoReset===!0&&this.info.reset();let _=p.opaque,Z=p.transmissive;if(d.setupLights(),G.isArrayCamera){let Ie=G.cameras;if(Z.length>0)for(let Ne=0,Ze=Ie.length;Ne<Ze;Ne++){let qe=Ie[Ne];ve(_,Z,I,qe)}ht&&H.render(I);for(let Ne=0,Ze=Ie.length;Ne<Ze;Ne++){let qe=Ie[Ne];ge(p,I,qe,qe.viewport)}}else Z.length>0&&ve(_,Z,I,G),ht&&H.render(I),ge(p,I,G);q!==null&&V===0&&(Ue.updateMultisampleRenderTarget(q),Ue.updateRenderTargetMipmap(q)),I.isScene===!0&&I.onAfterRender(M,I,G),C.resetDefaultState(),x=-1,y=null,E.pop(),E.length>0?(d=E[E.length-1],pe===!0&&ke.setGlobalState(M.clippingPlanes,d.state.camera)):d=null,Q.pop(),Q.length>0?p=Q[Q.length-1]:p=null};function Ae(I,G,j,_){if(I.visible===!1)return;if(I.layers.test(G.layers)){if(I.isGroup)j=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(G);else if(I.isLight)d.pushLight(I),I.castShadow&&d.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||pt.intersectsSprite(I)){_&&tt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(se);let Ne=te.update(I),Ze=I.material;Ze.visible&&p.push(I,Ne,Ze,j,tt.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||pt.intersectsObject(I))){let Ne=te.update(I),Ze=I.material;if(_&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),tt.copy(I.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),tt.copy(Ne.boundingSphere.center)),tt.applyMatrix4(I.matrixWorld).applyMatrix4(se)),Array.isArray(Ze)){let qe=Ne.groups;for(let Ke=0,Le=qe.length;Ke<Le;Ke++){let lt=qe[Ke],mt=Ze[lt.materialIndex];mt&&mt.visible&&p.push(I,Ne,mt,j,tt.z,lt)}}else Ze.visible&&p.push(I,Ne,Ze,j,tt.z,null)}}let Ie=I.children;for(let Ne=0,Ze=Ie.length;Ne<Ze;Ne++)Ae(Ie[Ne],G,j,_)}function ge(I,G,j,_){let Z=I.opaque,Ie=I.transmissive,Ne=I.transparent;d.setupLightsView(j),pe===!0&&ke.setGlobalState(M.clippingPlanes,j),_&&ye.viewport(O.copy(_)),Z.length>0&&me(Z,G,j),Ie.length>0&&me(Ie,G,j),Ne.length>0&&me(Ne,G,j),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function ve(I,G,j,_){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[_.id]===void 0&&(d.state.transmissionRenderTarget[_.id]=new SA(1,1,{generateMipmaps:!0,type:Qe.has("EXT_color_buffer_half_float")||Qe.has("EXT_color_buffer_float")?_n:rn,minFilter:jn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ft.workingColorSpace}));let Ie=d.state.transmissionRenderTarget[_.id],Ne=_.viewport||O;Ie.setSize(Ne.z*M.transmissionResolutionScale,Ne.w*M.transmissionResolutionScale);let Ze=M.getRenderTarget(),qe=M.getActiveCubeFace(),Ke=M.getActiveMipmapLevel();M.setRenderTarget(Ie),M.getClearColor(ce),ue=M.getClearAlpha(),ue<1&&M.setClearColor(16777215,.5),M.clear(),ht&&H.render(j);let Le=M.toneMapping;M.toneMapping=Pn;let lt=_.viewport;if(_.viewport!==void 0&&(_.viewport=void 0),d.setupLightsView(_),pe===!0&&ke.setGlobalState(M.clippingPlanes,_),me(I,j,_),Ue.updateMultisampleRenderTarget(Ie),Ue.updateRenderTargetMipmap(Ie),Qe.has("WEBGL_multisampled_render_to_texture")===!1){let mt=!1;for(let Ye=0,It=G.length;Ye<It;Ye++){let Qt=G[Ye],Ut=Qt.object,ct=Qt.geometry,Rt=Qt.material,Et=Qt.group;if(Rt.side===GA&&Ut.layers.test(_.layers)){let Kt=Rt.side;Rt.side=EA,Rt.needsUpdate=!0,Me(Ut,j,_,ct,Rt,Et),Rt.side=Kt,Rt.needsUpdate=!0,mt=!0}}mt===!0&&(Ue.updateMultisampleRenderTarget(Ie),Ue.updateRenderTargetMipmap(Ie))}M.setRenderTarget(Ze,qe,Ke),M.setClearColor(ce,ue),lt!==void 0&&(_.viewport=lt),M.toneMapping=Le}function me(I,G,j){let _=G.isScene===!0?G.overrideMaterial:null;for(let Z=0,Ie=I.length;Z<Ie;Z++){let Ne=I[Z],Ze=Ne.object,qe=Ne.geometry,Ke=Ne.group,Le=Ne.material;Le.allowOverride===!0&&_!==null&&(Le=_),Ze.layers.test(j.layers)&&Me(Ze,G,j,qe,Le,Ke)}}function Me(I,G,j,_,Z,Ie){I.onBeforeRender(M,G,j,_,Z,Ie),I.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),Z.onBeforeRender(M,G,j,_,I,Ie),Z.transparent===!0&&Z.side===GA&&Z.forceSinglePass===!1?(Z.side=EA,Z.needsUpdate=!0,M.renderBufferDirect(j,G,_,Z,I,Ie),Z.side=xn,Z.needsUpdate=!0,M.renderBufferDirect(j,G,_,Z,I,Ie),Z.side=GA):M.renderBufferDirect(j,G,_,Z,I,Ie),I.onAfterRender(M,G,j,_,Z,Ie)}function Re(I,G,j){G.isScene!==!0&&(G=De);let _=Se.get(I),Z=d.state.lights,Ie=d.state.shadowsArray,Ne=Z.state.version,Ze=he.getParameters(I,Z.state,Ie,G,j),qe=he.getProgramCacheKey(Ze),Ke=_.programs;_.environment=I.isMeshStandardMaterial?G.environment:null,_.fog=G.fog,_.envMap=(I.isMeshStandardMaterial?gt:Mt).get(I.envMap||_.environment),_.envMapRotation=_.environment!==null&&I.envMap===null?G.environmentRotation:I.envMapRotation,Ke===void 0&&(I.addEventListener("dispose",B),Ke=new Map,_.programs=Ke);let Le=Ke.get(qe);if(Le!==void 0){if(_.currentProgram===Le&&_.lightsStateVersion===Ne)return st(I,Ze),Le}else Ze.uniforms=he.getUniforms(I),I.onBeforeCompile(Ze,M),Le=he.acquireProgram(Ze,qe),Ke.set(qe,Le),_.uniforms=Ze.uniforms;let lt=_.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(lt.clippingPlanes=ke.uniform),st(I,Ze),_.needsLights=ut(I),_.lightsStateVersion=Ne,_.needsLights&&(lt.ambientLightColor.value=Z.state.ambient,lt.lightProbe.value=Z.state.probe,lt.directionalLights.value=Z.state.directional,lt.directionalLightShadows.value=Z.state.directionalShadow,lt.spotLights.value=Z.state.spot,lt.spotLightShadows.value=Z.state.spotShadow,lt.rectAreaLights.value=Z.state.rectArea,lt.ltc_1.value=Z.state.rectAreaLTC1,lt.ltc_2.value=Z.state.rectAreaLTC2,lt.pointLights.value=Z.state.point,lt.pointLightShadows.value=Z.state.pointShadow,lt.hemisphereLights.value=Z.state.hemi,lt.directionalShadowMap.value=Z.state.directionalShadowMap,lt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,lt.spotShadowMap.value=Z.state.spotShadowMap,lt.spotLightMatrix.value=Z.state.spotLightMatrix,lt.spotLightMap.value=Z.state.spotLightMap,lt.pointShadowMap.value=Z.state.pointShadowMap,lt.pointShadowMatrix.value=Z.state.pointShadowMatrix),_.currentProgram=Le,_.uniformsList=null,Le}function xe(I){if(I.uniformsList===null){let G=I.currentProgram.getUniforms();I.uniformsList=ms.seqWithValue(G.seq,I.uniforms)}return I.uniformsList}function st(I,G){let j=Se.get(I);j.outputColorSpace=G.outputColorSpace,j.batching=G.batching,j.batchingColor=G.batchingColor,j.instancing=G.instancing,j.instancingColor=G.instancingColor,j.instancingMorph=G.instancingMorph,j.skinning=G.skinning,j.morphTargets=G.morphTargets,j.morphNormals=G.morphNormals,j.morphColors=G.morphColors,j.morphTargetsCount=G.morphTargetsCount,j.numClippingPlanes=G.numClippingPlanes,j.numIntersection=G.numClipIntersection,j.vertexAlphas=G.vertexAlphas,j.vertexTangents=G.vertexTangents,j.toneMapping=G.toneMapping}function et(I,G,j,_,Z){G.isScene!==!0&&(G=De),Ue.resetTextureUnits();let Ie=G.fog,Ne=_.isMeshStandardMaterial?G.environment:null,Ze=q===null?M.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:ui,qe=(_.isMeshStandardMaterial?gt:Mt).get(_.envMap||Ne),Ke=_.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Le=!!j.attributes.tangent&&(!!_.normalMap||_.anisotropy>0),lt=!!j.morphAttributes.position,mt=!!j.morphAttributes.normal,Ye=!!j.morphAttributes.color,It=Pn;_.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(It=M.toneMapping);let Qt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Ut=Qt!==void 0?Qt.length:0,ct=Se.get(_),Rt=d.state.lights;if(pe===!0&&(ee===!0||I!==y)){let MA=I===y&&_.id===x;ke.setState(_,I,MA)}let Et=!1;_.version===ct.__version?(ct.needsLights&&ct.lightsStateVersion!==Rt.state.version||ct.outputColorSpace!==Ze||Z.isBatchedMesh&&ct.batching===!1||!Z.isBatchedMesh&&ct.batching===!0||Z.isBatchedMesh&&ct.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&ct.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&ct.instancing===!1||!Z.isInstancedMesh&&ct.instancing===!0||Z.isSkinnedMesh&&ct.skinning===!1||!Z.isSkinnedMesh&&ct.skinning===!0||Z.isInstancedMesh&&ct.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&ct.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&ct.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&ct.instancingMorph===!1&&Z.morphTexture!==null||ct.envMap!==qe||_.fog===!0&&ct.fog!==Ie||ct.numClippingPlanes!==void 0&&(ct.numClippingPlanes!==ke.numPlanes||ct.numIntersection!==ke.numIntersection)||ct.vertexAlphas!==Ke||ct.vertexTangents!==Le||ct.morphTargets!==lt||ct.morphNormals!==mt||ct.morphColors!==Ye||ct.toneMapping!==It||ct.morphTargetsCount!==Ut)&&(Et=!0):(Et=!0,ct.__version=_.version);let Kt=ct.currentProgram;Et===!0&&(Kt=Re(_,G,Z));let mn=!1,wA=!1,Cs=!1,Gt=Kt.getUniforms(),OA=ct.uniforms;if(ye.useProgram(Kt.program)&&(mn=!0,wA=!0,Cs=!0),_.id!==x&&(x=_.id,wA=!0),mn||y!==I){ye.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Gt.setValue(k,"projectionMatrix",I.projectionMatrix),Gt.setValue(k,"viewMatrix",I.matrixWorldInverse);let bA=Gt.map.cameraPosition;bA!==void 0&&bA.setValue(k,ze.setFromMatrixPosition(I.matrixWorld)),oe.logarithmicDepthBuffer&&Gt.setValue(k,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(_.isMeshPhongMaterial||_.isMeshToonMaterial||_.isMeshLambertMaterial||_.isMeshBasicMaterial||_.isMeshStandardMaterial||_.isShaderMaterial)&&Gt.setValue(k,"isOrthographic",I.isOrthographicCamera===!0),y!==I&&(y=I,wA=!0,Cs=!0)}if(Z.isSkinnedMesh){Gt.setOptional(k,Z,"bindMatrix"),Gt.setOptional(k,Z,"bindMatrixInverse");let MA=Z.skeleton;MA&&(MA.boneTexture===null&&MA.computeBoneTexture(),Gt.setValue(k,"boneTexture",MA.boneTexture,Ue))}Z.isBatchedMesh&&(Gt.setOptional(k,Z,"batchingTexture"),Gt.setValue(k,"batchingTexture",Z._matricesTexture,Ue),Gt.setOptional(k,Z,"batchingIdTexture"),Gt.setValue(k,"batchingIdTexture",Z._indirectTexture,Ue),Gt.setOptional(k,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Gt.setValue(k,"batchingColorTexture",Z._colorsTexture,Ue));let XA=j.morphAttributes;if((XA.position!==void 0||XA.normal!==void 0||XA.color!==void 0)&&D.update(Z,j,Kt),(wA||ct.receiveShadow!==Z.receiveShadow)&&(ct.receiveShadow=Z.receiveShadow,Gt.setValue(k,"receiveShadow",Z.receiveShadow)),_.isMeshGouraudMaterial&&_.envMap!==null&&(OA.envMap.value=qe,OA.flipEnvMap.value=qe.isCubeTexture&&qe.isRenderTargetTexture===!1?-1:1),_.isMeshStandardMaterial&&_.envMap===null&&G.environment!==null&&(OA.envMapIntensity.value=G.environmentIntensity),wA&&(Gt.setValue(k,"toneMappingExposure",M.toneMappingExposure),ct.needsLights&&At(OA,Cs),Ie&&_.fog===!0&&Te.refreshFogUniforms(OA,Ie),Te.refreshMaterialUniforms(OA,_,fe,Be,d.state.transmissionRenderTarget[I.id]),ms.upload(k,xe(ct),OA,Ue)),_.isShaderMaterial&&_.uniformsNeedUpdate===!0&&(ms.upload(k,xe(ct),OA,Ue),_.uniformsNeedUpdate=!1),_.isSpriteMaterial&&Gt.setValue(k,"center",Z.center),Gt.setValue(k,"modelViewMatrix",Z.modelViewMatrix),Gt.setValue(k,"normalMatrix",Z.normalMatrix),Gt.setValue(k,"modelMatrix",Z.matrixWorld),_.isShaderMaterial||_.isRawShaderMaterial){let MA=_.uniformsGroups;for(let bA=0,Ha=MA.length;bA<Ha;bA++){let ni=MA[bA];L.update(ni,Kt),L.bind(ni,Kt)}}return Kt}function At(I,G){I.ambientLightColor.needsUpdate=G,I.lightProbe.needsUpdate=G,I.directionalLights.needsUpdate=G,I.directionalLightShadows.needsUpdate=G,I.pointLights.needsUpdate=G,I.pointLightShadows.needsUpdate=G,I.spotLights.needsUpdate=G,I.spotLightShadows.needsUpdate=G,I.rectAreaLights.needsUpdate=G,I.hemisphereLights.needsUpdate=G}function ut(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(I,G,j){let _=Se.get(I);_.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,_.__autoAllocateDepthBuffer===!1&&(_.__useRenderToTexture=!1),Se.get(I.texture).__webglTexture=G,Se.get(I.depthTexture).__webglTexture=_.__autoAllocateDepthBuffer?void 0:j,_.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,G){let j=Se.get(I);j.__webglFramebuffer=G,j.__useDefaultFramebuffer=G===void 0};let dt=k.createFramebuffer();this.setRenderTarget=function(I,G=0,j=0){q=I,P=G,V=j;let _=!0,Z=null,Ie=!1,Ne=!1;if(I){let qe=Se.get(I);if(qe.__useDefaultFramebuffer!==void 0)ye.bindFramebuffer(k.FRAMEBUFFER,null),_=!1;else if(qe.__webglFramebuffer===void 0)Ue.setupRenderTarget(I);else if(qe.__hasExternalTextures)Ue.rebindTextures(I,Se.get(I.texture).__webglTexture,Se.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let lt=I.depthTexture;if(qe.__boundDepthTexture!==lt){if(lt!==null&&Se.has(lt)&&(I.width!==lt.image.width||I.height!==lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ue.setupDepthRenderbuffer(I)}}let Ke=I.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(Ne=!0);let Le=Se.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Le[G])?Z=Le[G][j]:Z=Le[G],Ie=!0):I.samples>0&&Ue.useMultisampledRTT(I)===!1?Z=Se.get(I).__webglMultisampledFramebuffer:Array.isArray(Le)?Z=Le[j]:Z=Le,O.copy(I.viewport),ne.copy(I.scissor),re=I.scissorTest}else O.copy(it).multiplyScalar(fe).floor(),ne.copy(wt).multiplyScalar(fe).floor(),re=vt;if(j!==0&&(Z=dt),ye.bindFramebuffer(k.FRAMEBUFFER,Z)&&_&&ye.drawBuffers(I,Z),ye.viewport(O),ye.scissor(ne),ye.setScissorTest(re),Ie){let qe=Se.get(I.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+G,qe.__webglTexture,j)}else if(Ne){let qe=G;for(let Ke=0;Ke<I.textures.length;Ke++){let Le=Se.get(I.textures[Ke]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ke,Le.__webglTexture,j,qe)}}else if(I!==null&&j!==0){let qe=Se.get(I.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,qe.__webglTexture,j)}x=-1},this.readRenderTargetPixels=function(I,G,j,_,Z,Ie,Ne,Ze=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=Se.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ne!==void 0&&(qe=qe[Ne]),qe){ye.bindFramebuffer(k.FRAMEBUFFER,qe);try{let Ke=I.textures[Ze],Le=Ke.format,lt=Ke.type;if(!oe.textureFormatReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!oe.textureTypeReadable(lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=I.width-_&&j>=0&&j<=I.height-Z&&(I.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ze),k.readPixels(G,j,_,Z,z.convert(Le),z.convert(lt),Ie))}finally{let Ke=q!==null?Se.get(q).__webglFramebuffer:null;ye.bindFramebuffer(k.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(I,G,j,_,Z,Ie,Ne,Ze=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qe=Se.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ne!==void 0&&(qe=qe[Ne]),qe)if(G>=0&&G<=I.width-_&&j>=0&&j<=I.height-Z){ye.bindFramebuffer(k.FRAMEBUFFER,qe);let Ke=I.textures[Ze],Le=Ke.format,lt=Ke.type;if(!oe.textureFormatReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!oe.textureTypeReadable(lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,mt),k.bufferData(k.PIXEL_PACK_BUFFER,Ie.byteLength,k.STREAM_READ),I.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ze),k.readPixels(G,j,_,Z,z.convert(Le),z.convert(lt),0);let Ye=q!==null?Se.get(q).__webglFramebuffer:null;ye.bindFramebuffer(k.FRAMEBUFFER,Ye);let It=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Ah(k,It,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,mt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Ie),k.deleteBuffer(mt),k.deleteSync(It),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,G=null,j=0){let _=Math.pow(2,-j),Z=Math.floor(I.image.width*_),Ie=Math.floor(I.image.height*_),Ne=G!==null?G.x:0,Ze=G!==null?G.y:0;Ue.setTexture2D(I,0),k.copyTexSubImage2D(k.TEXTURE_2D,j,0,0,Ne,Ze,Z,Ie),ye.unbindTexture()};let rt=k.createFramebuffer(),_e=k.createFramebuffer();this.copyTextureToTexture=function(I,G,j=null,_=null,Z=0,Ie=null){Ie===null&&(Z!==0?(As("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ie=Z,Z=0):Ie=0);let Ne,Ze,qe,Ke,Le,lt,mt,Ye,It,Qt=I.isCompressedTexture?I.mipmaps[Ie]:I.image;if(j!==null)Ne=j.max.x-j.min.x,Ze=j.max.y-j.min.y,qe=j.isBox3?j.max.z-j.min.z:1,Ke=j.min.x,Le=j.min.y,lt=j.isBox3?j.min.z:0;else{let XA=Math.pow(2,-Z);Ne=Math.floor(Qt.width*XA),Ze=Math.floor(Qt.height*XA),I.isDataArrayTexture?qe=Qt.depth:I.isData3DTexture?qe=Math.floor(Qt.depth*XA):qe=1,Ke=0,Le=0,lt=0}_!==null?(mt=_.x,Ye=_.y,It=_.z):(mt=0,Ye=0,It=0);let Ut=z.convert(G.format),ct=z.convert(G.type),Rt;G.isData3DTexture?(Ue.setTexture3D(G,0),Rt=k.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Ue.setTexture2DArray(G,0),Rt=k.TEXTURE_2D_ARRAY):(Ue.setTexture2D(G,0),Rt=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,G.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,G.unpackAlignment);let Et=k.getParameter(k.UNPACK_ROW_LENGTH),Kt=k.getParameter(k.UNPACK_IMAGE_HEIGHT),mn=k.getParameter(k.UNPACK_SKIP_PIXELS),wA=k.getParameter(k.UNPACK_SKIP_ROWS),Cs=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,Qt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Qt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Ke),k.pixelStorei(k.UNPACK_SKIP_ROWS,Le),k.pixelStorei(k.UNPACK_SKIP_IMAGES,lt);let Gt=I.isDataArrayTexture||I.isData3DTexture,OA=G.isDataArrayTexture||G.isData3DTexture;if(I.isDepthTexture){let XA=Se.get(I),MA=Se.get(G),bA=Se.get(XA.__renderTarget),Ha=Se.get(MA.__renderTarget);ye.bindFramebuffer(k.READ_FRAMEBUFFER,bA.__webglFramebuffer),ye.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ha.__webglFramebuffer);for(let ni=0;ni<qe;ni++)Gt&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Se.get(I).__webglTexture,Z,lt+ni),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Se.get(G).__webglTexture,Ie,It+ni)),k.blitFramebuffer(Ke,Le,Ne,Ze,mt,Ye,Ne,Ze,k.DEPTH_BUFFER_BIT,k.NEAREST);ye.bindFramebuffer(k.READ_FRAMEBUFFER,null),ye.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(Z!==0||I.isRenderTargetTexture||Se.has(I)){let XA=Se.get(I),MA=Se.get(G);ye.bindFramebuffer(k.READ_FRAMEBUFFER,rt),ye.bindFramebuffer(k.DRAW_FRAMEBUFFER,_e);for(let bA=0;bA<qe;bA++)Gt?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,XA.__webglTexture,Z,lt+bA):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,XA.__webglTexture,Z),OA?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,MA.__webglTexture,Ie,It+bA):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,MA.__webglTexture,Ie),Z!==0?k.blitFramebuffer(Ke,Le,Ne,Ze,mt,Ye,Ne,Ze,k.COLOR_BUFFER_BIT,k.NEAREST):OA?k.copyTexSubImage3D(Rt,Ie,mt,Ye,It+bA,Ke,Le,Ne,Ze):k.copyTexSubImage2D(Rt,Ie,mt,Ye,Ke,Le,Ne,Ze);ye.bindFramebuffer(k.READ_FRAMEBUFFER,null),ye.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else OA?I.isDataTexture||I.isData3DTexture?k.texSubImage3D(Rt,Ie,mt,Ye,It,Ne,Ze,qe,Ut,ct,Qt.data):G.isCompressedArrayTexture?k.compressedTexSubImage3D(Rt,Ie,mt,Ye,It,Ne,Ze,qe,Ut,Qt.data):k.texSubImage3D(Rt,Ie,mt,Ye,It,Ne,Ze,qe,Ut,ct,Qt):I.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Ie,mt,Ye,Ne,Ze,Ut,ct,Qt.data):I.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Ie,mt,Ye,Qt.width,Qt.height,Ut,Qt.data):k.texSubImage2D(k.TEXTURE_2D,Ie,mt,Ye,Ne,Ze,Ut,ct,Qt);k.pixelStorei(k.UNPACK_ROW_LENGTH,Et),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Kt),k.pixelStorei(k.UNPACK_SKIP_PIXELS,mn),k.pixelStorei(k.UNPACK_SKIP_ROWS,wA),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Cs),Ie===0&&G.generateMipmaps&&k.generateMipmap(Rt),ye.unbindTexture()},this.initRenderTarget=function(I){Se.get(I).__webglFramebuffer===void 0&&Ue.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Ue.setTextureCube(I,0):I.isData3DTexture?Ue.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Ue.setTexture2DArray(I,0):Ue.setTexture2D(I,0),ye.unbindTexture()},this.resetState=function(){P=0,V=0,q=null,ye.reset(),C.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ft._getUnpackColorSpace()}};function Nh(n,e,t,A,i){let s=new SA(1,1,{depthBuffer:!1,format:dr,minFilter:xA,magFilter:xA}),r=new Jn,o=new $t({uniforms:{heightMap:{value:t},pxSize:A,extent:i,blend:{value:1}},depthTest:!1,depthWrite:!1,transparent:!0,vertexShader:"varying vec2 uv0;void main(){uv0=uv; gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
  }`});r.add(new Xt(new NA(2,2),o));let a=[[-7,1],[-5,-5],[-3,7],[-1,-1],[1,5],[3,-7],[5,3],[7,-3]].map(([f,h])=>[f/16,h/16]),l=new FA({colorWrite:!1});function c(f){o.uniforms.blend.value=1/(f+1),n.setRenderTarget(s),n.autoClear=f===0,n.render(r,e),n.autoClear=!0}return{texture:s.texture,render(f,h,u,g){let{width:w,height:p}=u;s.setSize(w,p);let d=h.projectionMatrix.elements,Q=d[12],E=d[13];if(g){let F=n.shadowMap.autoUpdate;n.shadowMap.autoUpdate=!1,f.overrideMaterial=l;for(let P=0;P<a.length;P++)d[12]=Q+2*a[P][0]/w,d[13]=E+2*a[P][1]/p,n.setRenderTarget(u),n.render(f,h),c(P);d[12]=Q,d[13]=E,f.overrideMaterial=null,n.shadowMap.autoUpdate=F}n.setRenderTarget(u);let M=h.layers.mask;h.layers.enable(1),n.render(f,h),h.layers.mask=M,g||c(0)}}}var zh=`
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
 }`,kh=`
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
  }`,Wh=`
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
`;var Ir=.612,M1=2.5*Ir,{abs:Bi,sin:Dn,cos:Ti,max:Un,min:Ta,sqrt:v1}=Math;function I1(n,e,t){let A=Un(t-Bi(n-e),0);return Ta(n,e)-A*A/(4*t)}function Ba(n,e,t){return v1(Un(n,0)**2+Un(e,0)**2)+Ta(Un(n,e),0)-t}function E1(n,e,t,A,i,s,r,o,a,l){for(let c=0;c<e;c++){let f=i+o*c,h=Un(-2.5,Ta(2.5,Math.round(f/Ir+.5)-.5)),u=f-h*Ir,g=Bi(u),w=Bi(f)-M1,p=.304+.0035*Ti(9*h),d=.0012*Dn(23*f)+8e-4*Dn(56*f+1)+5e-4*Ti(131*f),Q=.0018*Dn(f*33)+.0013*Ti(f*63),E=.0036*(1+Ti(2*Math.PI*f/Ir)),M=.008*(.5+.5*Dn(148*f+Dn(23*f)))**7*(.65+.35*Ti(48*f));for(let F=0;F<t;F++){let P=s+a*F,V=.047*Un(0,1-Un(0,P-.01)/.069)**3,q=.07+.006*Dn((P-.108)*14)+.002*Ti(8*h)+V,x=Bi(u+.0015*Dn(31*P+2*h))-.019-V*.21,y=P-p+.056,O=Bi(P-.088-d+E+M*.5)-.014-M*.5,ne=Bi(P-.201+Q+E*.61+M*.28)-.012-M*.28;for(let re=0;re<A;re++){let ce=Bi(r+l*re),ue=Ba(x,ce-.022-V*.21,q-.019),de=Ba(ue+.056,y,.056),Be=Ta(Ba(O,ce-.017,.034),Ba(ne,ce-.016,.032)),fe=I1(de,Un(Be,w),.029);n[c+e*(F+t*re)]=Un(.006-P,fe+d*.63)}}}}function Vh(){let r=-1.6829999999999998,o=-.015,a=-32*.009/2,l=new Float32Array(307*47*33);E1(l,307,47,33,r,o,a,.011,.0073,.009);let c=new Int32Array(l.length),f=[],h=[],u=[1,307,307*47],g=[0,1,307,308,307*47,307*47+1,307*47+307,307*47+307+1];for(let d=0;d<32;d++)for(let Q=0;Q<46;Q++)for(let E=0;E<306;E++){let M=E+307*(Q+47*d),F=0;for(let O=0;O<8;O++)l[M+g[O]]<0&&(F|=1<<O);if(!F||F===255)continue;let P=0,V=0,q=0,x=0;for(let O=0;O<7;O++)for(let ne=0;ne<3;ne++){let re=1<<ne;if(O&re)continue;let ce=M+g[O],ue=l[ce],de=l[ce+u[ne]];if(ue<0==de<0)continue;let Be=ue/(ue-de);P+=(O&1)+(ne===0?Be:0),V+=(O>>1&1)+(ne===1?Be:0),q+=(O>>2)+(ne===2?Be:0),x++}let y=c[M]=f.length/3;f.push(r+.011*(E+P/x),o+.0073*(Q+V/x),a+.009*(d+q/x));for(let O=0;O<3;O++){if(l[M]<0==l[M+u[O]]<0)continue;let ne=u[(O+1)%3],re=u[(O+2)%3],ce=c[M-ne],ue=c[M-ne-re],de=c[M-re];F&1?h.push(y,ce,ue,y,ue,de):h.push(y,de,ue,y,ue,ce)}}let w=new Float32Array(f.length/3*2);for(let d=0;d<f.length;d+=3)w[d/3*2]=f[d],w[d/3*2+1]=f[d+1];let p=new Jt;return p.setAttribute("uv",new qt(w,2)),p.setAttribute("position",new Bt(f,3)),p.setIndex(h),p.computeVertexNormals(),p}function y1(){let n=document.createElement("canvas");n.width=4096,n.height=512;let e=n.getContext("2d");e.fillStyle="black",e.fillRect(0,0,n.width,n.height),e.translate(2048,512),e.scale(4096/3.6,-512/.45),e.lineJoin="round",e.lineCap="round";function t(i,s,r){e.save(),e.translate(i*Ir,.14);let o=new qA(s.map(([l,c])=>new Y(l*.156,c*.082,0))),a=o.getPoint(0);e.strokeStyle="white";for(let l=1;l<=72;l++){let c=l/72,f=o.getPoint(c);e.lineWidth=r*(.67+.29*Dn(Math.PI*c)**.38+.059*Ti(23*c)+.028*Dn(117*c)),e.beginPath(),e.moveTo(a.x,a.y),e.lineTo(f.x,f.y),e.stroke(),a=f}e.restore()}t(-1,[[.54,.41],[.67,.78],[.27,.89],[-.32,.55],[-.6,-.18],[-.54,-.67],[-.23,-.81],[.28,-.63],[.64,-.28]],.035),t(0,[[-.89,-.86],[-.58,.3],[-.36,.89],[-.22,.27],[-.06,-.41],[.32,.27],[.82,.87],[.7,-.11],[.62,-.8]],.032),t(1,[[-.42,.85],[-.58,.04],[-.57,-.58],[-.3,-.78],[.08,-.61],[.46,.19],[.68,.88],[.53,-.22],[.51,-.72],[.69,-.66]],.036),t(-2,[[.02,-.71],[-.53,.19],[-.44,.59],[-.18,.61],[0,.27],[.36,.69],[.57,.47],[.49,.06],[-.03,-.76]],.023),t(2,[[-.48,-.69],[.12,.8],[.31,-.65],[-.61,.25],[.65,.34],[-.53,-.63]],.021);for(let i of[-2,2])for(let s of[-1,1])t(i,[[s*.79,.25],[s*.99,.48]],.014),t(i,[[s*.82,-.22],[s*1.04,-.31]],.012);let A=new Bn(n);return A.anisotropy=4,A}function Oh(){let n;return e=>{n??=y1(),e.uniforms.paintMask={value:n},e.vertexShader=`varying vec2 fencePoint;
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
  `)}}var Xh=new UA,Pa=new Y,Ms=class extends lr{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],A=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(A),this.setAttribute("position",new Bt(e,3)),this.setAttribute("uv",new Bt(t,2))}applyMatrix4(e){let t=this.attributes.instanceStart,A=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),A.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let A=new Zn(t,6,1);return this.setAttribute("instanceStart",new JA(A,3,0)),this.setAttribute("instanceEnd",new JA(A,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let A=new Zn(t,6,1);return this.setAttribute("instanceColorStart",new JA(A,3,0)),this.setAttribute("instanceColorEnd",new JA(A,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new sr(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new UA);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Xh.setFromBufferAttribute(t),this.boundingBox.union(Xh))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cn),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let A=this.boundingSphere.center;this.boundingBox.getCenter(A);let i=0;for(let s=0,r=e.count;s<r;s++)Pa.fromBufferAttribute(e,s),i=Math.max(i,A.distanceToSquared(Pa)),Pa.fromBufferAttribute(t,s),i=Math.max(i,A.distanceToSquared(Pa));this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}};je.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Fe(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};yA.line={uniforms:Mr.merge([je.common,je.fog,je.line]),vertexShader:`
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
		`};var vs=class extends $t{constructor(e){super({type:"LineMaterial",uniforms:Mr.clone(yA.line.uniforms),vertexShader:yA.line.vertexShader,fragmentShader:yA.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var uc=new zt,Yh=new Y,Hh=new Y,oA=new zt,aA=new zt,dn=new zt,dc=new Y,pc=new Ot,lA=new cr,Jh=new Y,Ra=new UA,Da=new cn,pn=new zt,gn,Pi;function qh(n,e,t){return pn.set(0,0,-e,1).applyMatrix4(n.projectionMatrix),pn.multiplyScalar(1/pn.w),pn.x=Pi/t.width,pn.y=Pi/t.height,pn.applyMatrix4(n.projectionMatrixInverse),pn.multiplyScalar(1/pn.w),Math.abs(Math.max(pn.x,pn.y))}function Q1(n,e){let t=n.matrixWorld,A=n.geometry,i=A.attributes.instanceStart,s=A.attributes.instanceEnd,r=Math.min(A.instanceCount,i.count);for(let o=0,a=r;o<a;o++){lA.start.fromBufferAttribute(i,o),lA.end.fromBufferAttribute(s,o),lA.applyMatrix4(t);let l=new Y,c=new Y;gn.distanceSqToSegment(lA.start,lA.end,c,l),c.distanceTo(l)<Pi*.5&&e.push({point:c,pointOnLine:l,distance:gn.origin.distanceTo(c),object:n,face:null,faceIndex:o,uv:null,uv1:null})}}function b1(n,e,t){let A=e.projectionMatrix,s=n.material.resolution,r=n.matrixWorld,o=n.geometry,a=o.attributes.instanceStart,l=o.attributes.instanceEnd,c=Math.min(o.instanceCount,a.count),f=-e.near;gn.at(1,dn),dn.w=1,dn.applyMatrix4(e.matrixWorldInverse),dn.applyMatrix4(A),dn.multiplyScalar(1/dn.w),dn.x*=s.x/2,dn.y*=s.y/2,dn.z=0,dc.copy(dn),pc.multiplyMatrices(e.matrixWorldInverse,r);for(let h=0,u=c;h<u;h++){if(oA.fromBufferAttribute(a,h),aA.fromBufferAttribute(l,h),oA.w=1,aA.w=1,oA.applyMatrix4(pc),aA.applyMatrix4(pc),oA.z>f&&aA.z>f)continue;if(oA.z>f){let E=oA.z-aA.z,M=(oA.z-f)/E;oA.lerp(aA,M)}else if(aA.z>f){let E=aA.z-oA.z,M=(aA.z-f)/E;aA.lerp(oA,M)}oA.applyMatrix4(A),aA.applyMatrix4(A),oA.multiplyScalar(1/oA.w),aA.multiplyScalar(1/aA.w),oA.x*=s.x/2,oA.y*=s.y/2,aA.x*=s.x/2,aA.y*=s.y/2,lA.start.copy(oA),lA.start.z=0,lA.end.copy(aA),lA.end.z=0;let w=lA.closestPointToPointParameter(dc,!0);lA.at(w,Jh);let p=kA.lerp(oA.z,aA.z,w),d=p>=-1&&p<=1,Q=dc.distanceTo(Jh)<Pi*.5;if(d&&Q){lA.start.fromBufferAttribute(a,h),lA.end.fromBufferAttribute(l,h),lA.start.applyMatrix4(r),lA.end.applyMatrix4(r);let E=new Y,M=new Y;gn.distanceSqToSegment(lA.start,lA.end,M,E),t.push({point:M,pointOnLine:E,distance:gn.origin.distanceTo(M),object:n,face:null,faceIndex:h,uv:null,uv1:null})}}}var Ua=class extends Xt{constructor(e=new Ms,t=new vs({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,A=e.attributes.instanceEnd,i=new Float32Array(2*t.count);for(let r=0,o=0,a=t.count;r<a;r++,o+=2)Yh.fromBufferAttribute(t,r),Hh.fromBufferAttribute(A,r),i[o]=o===0?0:i[o-1],i[o+1]=i[o]+Yh.distanceTo(Hh);let s=new Zn(i,2,1);return e.setAttribute("instanceDistanceStart",new JA(s,1,0)),e.setAttribute("instanceDistanceEnd",new JA(s,1,1)),this}raycast(e,t){let A=this.material.worldUnits,i=e.camera;i===null&&!A&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let s=e.params.Line2!==void 0&&e.params.Line2.threshold||0;gn=e.ray;let r=this.matrixWorld,o=this.geometry,a=this.material;Pi=a.linewidth+s,o.boundingSphere===null&&o.computeBoundingSphere(),Da.copy(o.boundingSphere).applyMatrix4(r);let l;if(A)l=Pi*.5;else{let f=Math.max(i.near,Da.distanceToPoint(gn.origin));l=qh(i,f,a.resolution)}if(Da.radius+=l,gn.intersectsSphere(Da)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),Ra.copy(o.boundingBox).applyMatrix4(r);let c;if(A)c=Pi*.5;else{let f=Math.max(i.near,Ra.distanceToPoint(gn.origin));c=qh(i,f,a.resolution)}Ra.expandByScalar(c),gn.intersectsBox(Ra)!==!1&&(A?Q1(this,t):b1(this,i,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(uc),this.material.uniforms.resolution.value.set(uc.z,uc.w))}};var Er=new Y;function jA(n,e,t,A,i,s){let r=2*Math.PI*i/4,o=Math.max(s-2*i,0),a=Math.PI/4;Er.copy(e),Er[A]=0,Er.normalize();let l=.5*r/(r+o),c=1-Er.angleTo(n)/a;return Math.sign(Er[t])===1?c*l:o/(r+o)+l+l*(1-c)}var Fa=class n extends fn{constructor(e=1,t=1,A=1,i=2,s=.1){let r=i*2+1;if(s=Math.min(e/2,t/2,A/2,s),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:A,segments:i,radius:s},r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new Y,l=new Y,c=new Y(e,t,A).divideScalar(2).subScalar(s),f=this.attributes.position.array,h=this.attributes.normal.array,u=this.attributes.uv.array,g=f.length/6,w=new Y,p=.5/r;for(let d=0,Q=0;d<f.length;d+=3,Q+=2)switch(a.fromArray(f,d),l.copy(a),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),f[d+0]=c.x*Math.sign(a.x)+l.x*s,f[d+1]=c.y*Math.sign(a.y)+l.y*s,f[d+2]=c.z*Math.sign(a.z)+l.z*s,h[d+0]=l.x,h[d+1]=l.y,h[d+2]=l.z,Math.floor(d/g)){case 0:w.set(1,0,0),u[Q+0]=jA(w,l,"z","y",s,A),u[Q+1]=1-jA(w,l,"y","z",s,t);break;case 1:w.set(-1,0,0),u[Q+0]=1-jA(w,l,"z","y",s,A),u[Q+1]=1-jA(w,l,"y","z",s,t);break;case 2:w.set(0,1,0),u[Q+0]=1-jA(w,l,"x","z",s,e),u[Q+1]=jA(w,l,"z","x",s,A);break;case 3:w.set(0,-1,0),u[Q+0]=1-jA(w,l,"x","z",s,e),u[Q+1]=1-jA(w,l,"z","x",s,A);break;case 4:w.set(0,0,1),u[Q+0]=1-jA(w,l,"x","y",s,e),u[Q+1]=1-jA(w,l,"y","x",s,t);break;case 5:w.set(0,0,-1),u[Q+0]=jA(w,l,"x","y",s,e),u[Q+1]=1-jA(w,l,"y","x",s,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};function Zh(n,e=!1){let t=n[0].index!==null,A=new Set(Object.keys(n[0].attributes)),i=new Set(Object.keys(n[0].morphAttributes)),s={},r={},o=n[0].morphTargetsRelative,a=new Jt,l=0;for(let c=0;c<n.length;++c){let f=n[c],h=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in f.attributes){if(!A.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;s[u]===void 0&&(s[u]=[]),s[u].push(f.attributes[u]),h++}if(h!==A.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in f.morphAttributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;r[u]===void 0&&(r[u]=[]),r[u].push(f.morphAttributes[u])}if(e){let u;if(t)u=f.index.count;else if(f.attributes.position!==void 0)u=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;a.addGroup(l,u,c),l+=u}}if(t){let c=0,f=[];for(let h=0;h<n.length;++h){let u=n[h].index;for(let g=0;g<u.count;++g)f.push(u.getX(g)+c);c+=n[h].attributes.position.count}a.setIndex(f)}for(let c in s){let f=Gh(s[c]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;a.setAttribute(c,f)}for(let c in r){let f=r[c][0].length;if(f===0)break;a.morphAttributes=a.morphAttributes||{},a.morphAttributes[c]=[];for(let h=0;h<f;++h){let u=[];for(let w=0;w<r[c].length;++w)u.push(r[c][w][h]);let g=Gh(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;a.morphAttributes[c].push(g)}}return a}function Gh(n){let e,t,A,i=-1,s=0;for(let l=0;l<n.length;++l){let c=n[l];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(A===void 0&&(A=c.normalized),A!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=c.gpuType),i!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*t}let r=new e(s),o=new qt(r,t,A),a=0;for(let l=0;l<n.length;++l){let c=n[l];if(c.isInterleavedBufferAttribute){let f=a/t;for(let h=0,u=c.count;h<u;h++)for(let g=0;g<t;g++){let w=c.getComponent(h,g);o.setComponent(h+f,g,w)}}else r.set(c.array,a);a+=c.count*t}return i!==void 0&&(o.gpuType=i),o}var Oe=Math.PI,mA=(...n)=>new Y(...n),iA=16776954,at=16777215,Dt=15922422,rA=13555163,Pt=4409685,gc=11715017,Wt=9543078,QA=11195622,pA=16706221,La=16699067,Es=16629969,ys=15189728,TA=10866617,Kh=11521689,Is=7518883,sA=16419196,jh={photography:["photography","paris","nyc","rome","tokyo","beijing","balloon"],hk:["hk","boc","ridge","studio","water","ding","ferry"],pit:["pit","mall","gates","grove","fence","skywalk","pausch","bridge"],to:["to","city","cn","maples","ttc"]},C1=n=>Object.keys(jh).find(e=>jh[e].includes(n))||n,mc={hk:QA,pit:pA,to:La,jewelry:Es,reading:ys,photography:TA,podcast:16761228};function _h(n,e,t){let A=[.35,.05,.46,.18,.53][e],i=new Ct(n).lerp(new Ct(at),e===t?.55:A);return i.terrace=e,[e%2?16053492:at,i]}var le=(n,e=at)=>[e,n];function Je(n,e=0,t=0,A=0,i=0){let s=new Qn;return n.add(s),s.position.set(e,t,A),s.rotation.y=i,s}function bt(n,...e){let t=Je(n,...e);return t.userData.moving=!0,t}var Ic=zi.map(n=>n.colors.map(e=>new Ct(e))),Ec={value:Ic[0]},$h={value:2,set(n){this.value=n,Ec.value=Ic[n-11]||Ic[0]}},eu={value:new Y},S1={fffefa:16775913,ffffff:16776168,f2f4f6:14084589,ced5db:10205905,434955:1651530,b2c1c9:4684962,"919da6":3234161,aad4e6:6926550,feeaad:16760921,fecebb:16768682,fdc0d1:16284253,e7c6e0:8234188,a5cfb9:4621968,afce99:11122008,"72baa3":3246464,fa897c:15029037,b7d491:10599023,add19a:9481586,efd7a2:16372360,"99bed1":4814489,fba792:14575163,"6eab9d":3303291,"575e76":2706019,"84a9c6":5281218,c74e50:13053731,fdd358:16761674,f4b834:14644001,"87bbcf":4553368,"79afc8":3701658,"5091af":2381687,"87bac9":9155786,"547ca9":4618139,"9ad6c1":5743247,"87c6e2":4290967,d59a70:11888184,ffdfad:16760936,"633b34":5911594,ffba93:16755337,ffb345:16755211,ffced0:9879499,e67358:2522535,e5d7ed:12246244,"6677ac":15160876,"9dcfdc":5416909,ff9286:15297091,"2e6574":1655893,"417d84":3040898,"1d4352":1258567,"568a97":5150142,336579:3171462,"83b6be":7713487,"42787c":2117223,"3669aa":2316989,ffdfce:13754851,ffecdd:15068648,ffdaca:16774357,"7a5167":1919077,"80a5ac":2318712,"9a90a9":4286873,"739fa6":3569286,e95854:14825255},B1=new FA;function Vt(n,e,t,A,i,s){let r=new Xt(e,B1);return r.userData.tones=Array.isArray(t)?t:[t,t],r.position.set(A,i,s),n.add(r),r}var $=(n,e,t,A,i,s,r,o=at,a=0)=>Vt(n,a?new Fa(i,s,r,1,a):new fn(i,s,r),o,e,t,A),Ce=(n,e,t,A,i,s,r=at,o=i,a=18)=>Vt(n,new pi(o,i,s,a),r,e,t,A),$e=(n,e,t,A,i,s,r,o=at,a=14)=>{let l=Vt(n,new ir(1,a,Math.max(8,a*.7|0)),o,e,t,A);return l.scale.set(i,s,r),l},ft=(n,e,t,A,i=at,s=8)=>{let r=mA(...e),o=mA(...t),a=o.clone().sub(r),l=Ce(n,...r.lerp(o,.5).toArray(),A,a.length(),i,A,s);return l.quaternion.setFromUnitVectors(mA(0,1,0),a.normalize()),l};function kt(n,e,t,A=at,i=28){return Vt(n,new wi(new qA(e.map(s=>mA(...s))),i,t,7,!1),A,0,0,0)}function PA(n,e,t,A,i,s,r,o=.018){let a=new nA(e,{depth:t,curveSegments:10,bevelEnabled:o>0,bevelSegments:2,bevelSize:o,bevelThickness:o});return a.rotateX(-Oe/2),Vt(n,a,r,A,i,s)}function Ri(n,e,t,A,i,s,r=48){return Vt(n,new cs(e.map(o=>new Fe(...o)),r),s,t,A,i)}function ei(n,e,t){let A=Array.from({length:120},(i,s)=>{let r=s/120*Oe*2,o=1+.068*Math.cos(3*r+t)+.037*Math.sin(5*r-t)+.02*Math.sin(7*r+t);return new Fe(Math.cos(r)*o*n,Math.sin(r)*o*e)});return new jt(A)}function ot(n){return n.userData.level=-1,n}function gA(n){return n.userData.level=1,n}function BA(n,e){(n.userData.strokes??=[]).push(e)}function WA(n,e,t,A,i){ot(ft(n,e,t,A,i)),BA(n,[e,t])}var wc=new vs({color:new Ct().setScalar(-16),opacity:.8,transparent:!0,blending:sn,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1.5,polygonOffsetUnits:-4});function T1(n,e,t,A,i,s,r){let o=ot(Je(n,e,0,t));gA(PA(n,ei(A,i,s),.71,e,-.71,t,at,0));for(let a=0;a<5;a++){let l=1-.022*a;PA(o,ei(A*l,i*l,s),.137,0,-.164-a*.176,0,_h(r,a,4),.018)}return o}function Mc(n,e,t,A,i,s,r,o,a=at){for(let l of[s,Math.ceil(s/2)]){let c=r*s/l,f=(l===s?ot:gA)(Je(n,e,t,A+(c-r)/2));for(let h=0;h<l;h++){let u=(l-h)*o*s/l;$(f,0,u*.5,c*h,i,u,c+.003,a,.009)}}}function yr(n,e,t,A=.95,i=0,s=0){let r=Je(n,e,i,t,s*2.1);Ce(r,0,.28*A,0,A*.032,A*.56,11775658,A*.022,9);let o=le([Kh,9358230,TA,10082224,16761813][s%5],s%5===4?16379630:14871013);return s%3===1?$e(r,0,A*.685,0,.185*A,.415*A,.185*A,o,28):(gA($e(r,0,A*.69,0,.312*A,.34*A,.312*A,o,32)),ot($e(r,0,A*.69,0,.296*A,.323*A,.26*A,o)),ot($e(r,-.18*A,A*.6,0,.175*A,.194*A,.169*A,o)),ot($e(r,.158*A,A*.62,.074*A,.183*A,.213*A,.175*A,o))),r}function Di(n,e,t,A=0,i=.38,s=pA,r=.32){let o=Je(n,e,A,t,r);o.scale.setScalar(i),ft(o,[-.05,.5,0],[-.12,.05,.12],.057,Wt),ft(o,[.05,.5,0],[.1,.05,-.16],.053,Wt),Ce(o,0,.542,0,.155,.43,le(s,rA),.117,10),$e(o,0,.883,0,.129,.141,.128,Dt),$e(o,0,.94,-.025,.136,.11,.124,8884377)}var Na=16/3,$n=2*Oe;function P1(n,e,t){return kA.clamp(.36+.5*((n??e)-e)/(t-e),0,1)}function R1(n,e,t){let A=kA.damp(n,e,12,Math.min(.05,t));return Math.abs(e-A)<.002?e:A}function za(n,e,t,A,i,s){if(e!=null){let r=R1(n.progress,P1(e,t,A),i);return r!==n.progress&&(n.returning=r<n.progress),n.phase=null,r}return n.phase??=Math.acos(1-2*n.progress)*(n.returning?-1:1),n.phase+=Math.min(i,.1)*$n/(s==="hk"?8.6:11.2),.5-.5*Math.cos(n.phase)}function Qr(n,...e){let t=bt(n,...e);return t.userData.decoration=!0,t.visible=!1,t}function vc(n,e,t,A,i){let s=Qr(n,e,t,A),r=new jt;r.moveTo(0,1);for(let[a,l]of[[.78,0],[0,-1],[-.78,0],[0,1]])r.quadraticCurveTo(0,0,a,l);let o=Vt(s,new nA(r,{depth:.026,bevelEnabled:!1,curveSegments:6}),le(16775358),0,0,0);return o.rotation.x=-.48,(a,l)=>{let c=a*Math.sin(Oe*Math.min(1,Math.max(0,l)))**2;s.visible=c>.02,s.scale.setScalar(1e-4+i*c),s.rotation.z=.38*(l-.5)}}function D1(n,e,t){let A=new Map,i=new Map;function s(o,a,l,c=0){o.userData.moving&&(a=o,l=new Ot);for(let f of o.userData.strokes??[]){i.has(a)||i.set(a,[]);let h=f.map(u=>mA(...u).applyMatrix4(l).toArray());for(let u=1;u<h.length;u++)i.get(a).push(...h[u-1],...h[u])}for(let f of[...o.children]){f.updateMatrix();let h=l.clone().multiply(f.matrix),u=f.userData.level??c;if(!f.isMesh){s(f,a,h,u);continue}let g=f.geometry;g.index&&(g=g.toNonIndexed()),g.applyMatrix4(h),e.finish?f.userData.mural||g.setAttribute("uv",new qt(new Float32Array(g.attributes.position.count*2),2)):g.deleteAttribute("uv");for(let[w,p]of f.userData.tones.entries()){let d=new Float32Array(g.attributes.position.count*3),Q=new Ct(p);if(w){let E=Fc(e.id,Q,p);g.setAttribute("printRole",new qt(new Uint8Array(g.attributes.position.count).fill(E),1));let M=[16761761,14786168,16764077,16759443,16746362,1667161].includes(Q.getHex())||e.id==="beijing"&&[2315425,1587566,4159674].includes(Q.getHex());g.setAttribute("naturalInk",new qt(new Float32Array(g.attributes.position.count).fill(M?1:0),1))}w||Q.setScalar(Q.r*.2126+Q.g*.7152+Q.b*.0722);for(let E=0;E<d.length;E+=3)Q.toArray(d,E);if(w){let E=new Ct(S1[Q.getHexString()]??Q),M=new Float32Array(d.length);for(let F=0;F<d.length;F+=3)E.toArray(M,F);g.setAttribute("pigment",new qt(M,3))}g.setAttribute(w?"tint":"color",new qt(d,3))}A.has(a)||A.set(a,[]),A.get(a).push({geom:g,detail:u}),o.remove(f)}}s(n,n,new Ot);for(let[o,a]of i){let l=new Ua(new Ms().setPositions(a),wc);l.layers.set(1),l.onBeforeRender=c=>{let{width:f,height:h}=c.getRenderTarget();wc.resolution.set(f,h),wc.linewidth=2.08},l.userData.item=e,l.userData.drawOutline=c=>l.visible=c,l.visible=!1,o.add(l),t.push(l)}let r=new Mi({vertexColors:!0});r.customProgramCacheKey=()=>e.finish?e.id:e.id==="route"?"rail":"district",r.onBeforeCompile=o=>{o.uniforms.highlight=e.shade,o.uniforms.brush=$h,o.uniforms.printColors=Ec,o.fragmentShader=`varying float vNatural;uniform float highlight;
`+o.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.a=.8-.775*highlight;`),o.vertexShader=`attribute float naturalInk;varying float vNatural;attribute vec3 tint,pigment; uniform float highlight,brush;
`+o.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
vNatural=naturalInk;vColor.xyz=mix(color,mix(tint,pigment,brush==0.?1.:0.),highlight);`),e.id!=="route"&&(o.fragmentShader=o.fragmentShader.replace(".775*highlight;","(.63+.169*vNatural)*highlight;")),e.id==="route"&&(o.uniforms.linked=eu,o.vertexShader=`varying float railX;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
railX=position.x;`),o.fragmentShader=`varying float railX;uniform vec3 linked;
`+o.fragmentShader.replace("gl_FragColor.a=.8-.775*highlight;",`
     float crossing=smoothstep(-7.14,-6.85,railX);
     float shore=smoothstep(5.64,6.72,railX);
     float pigmentLevel=max(highlight,mix(mix(linked.x,linked.y,crossing),linked.z,shore));
     gl_FragColor.rgb=mix(gl_FragColor.rgb,gl_FragColor.rgb*vec3(.69,.856,.92),pigmentLevel*(1.-highlight));
     gl_FragColor.a=.8-.63*pigmentLevel;`)),o.vertexShader=`attribute float printRole;
   uniform vec3 printColors[${ii.length}];
   varying vec3 modelTint;
  `+o.vertexShader.replace("vNatural=naturalInk;","modelTint=brush>10.5?printColors[int(printRole)]:tint;vNatural=naturalInk;"),o.fragmentShader=`varying vec3 modelTint;uniform float brush;
`+o.fragmentShader.replace("#include <tonemapping_fragment>",`vec3 rawTint=modelTint;
`+zh+`
#include <tonemapping_fragment>`),e.finish?.(o)};for(let[o,a]of A){a.sort((w,p)=>w.detail-p.detail);let l=Zh(a.map(w=>w.geom)),c=new Xt(l,r),f=0,h=0;for(let{geom:w,detail:p}of a)p<0&&(f+=w.attributes.position.count),p<=0&&(h+=w.attributes.position.count);let u=l.attributes.position.count;(f||h!==u)&&(c.userData.drawOutline=w=>l.setDrawRange(w?f:0,w?u-f:h),c.userData.drawOutline(!1));let g=!1;for(let w=o;w;w=w.parent)if(w.userData.decoration){g=!0;break}c.castShadow=c.receiveShadow=!g,c.userData.item=e,o.add(c),g||t.push(c)}}function tu(n){let e=[],t=[],A=[],i=Je(n);function s(b,H,D,T,N,z,C=[0,0,0],L,m){let S={id:b,zone:C1(b),name:T,location:N,tip:z,anchor:mA(...C),color:L,destination:m,root:Je(i,H,0,D),shade:{value:0},power:0,speed:0};return t.push(S),S}for(let[b,H,D,T,N,z,C,L]of[["hk",-9.7,4.35,4.22,3.92,1.4,"Hong Kong","Architecture"],["pit",.26,-.05,4.3,4.18,3.2,"Pittsburgh","Carnegie Mellon"],["to",9.75,-3.68,4.03,3.68,4.32,"Toronto","Product design"]]){let m=s(b,H,D,C,L,L,[0,3.23,0],mc[b],b);m.terrain=!0,m.shoreline=ei(T*.989,N*.989,z).getPoints(),T1(m.root,0,0,T,N,z,mc[b])}let r=s("ridge",-9.7,4.35,"The hillside","Hong Kong","A pixel city in progress",[.05,3.58,-1.53],QA,"pixel"),o=r.root;for(let b=0;b<13;b++){let H=b/12,D=ei(3.06-2.42*H,1.78-1.24*H,2.41+.37*H);ot(PA(o,D,.151,.036-.41*H,.008+b*.177,-1.14-.67*H,le([8898995,13033401,7648674,11917207][b%4],b%3===1?14870501:at),.014)),b%3===0&&gA(PA(o,D,(b===12?1:3)*.177-.039,.036-.41*H,.014+b*.177,-1.14-.67*H,at,.018))}o.updateWorldMatrix(!0,!0),[[-1.17,-.32,.78,.89],[-1.249,-1.96,.862,1.55],[-.928,-.815,.696,1.245],[-.31,-.41,.81,.9],[.503,-1.893,.857,1.8],[.436,-1.25,.758,1.53],[1.5,-1.59,.93,1.936],[1.91,-1.9,.77,1.395],[2.37,-1.22,1.1,.85],[2.621,-.679,.75,.331],[3.11,-.675,.89,0],[-2.95,-.834,.936,.165],[-3.316,-.27,.836,0],[-.557,.249,.774,.173],[-.955,.33,.58,.03]].forEach(([b,H,D,T],N)=>{let C=new Ii(mA(b-9.7,6,H+4.35),mA(0,-1,0)).intersectObjects(o.children.filter(m=>m.userData.level!==1),!1)[0]?.point.y??0,L=yr(o,b,H,D,C-.018,N%4);r.action??=[],r.action.push(m=>L.rotation.z=m*(.077+.05*Math.sin(N)))});let a=s("boc",-11.99,3.298,"Bank of China Tower","Central, Hong Kong","I. M. Pei\u2019s prismatic skyline",[0,6.94,0],QA,"hk");{let C=function(U,W){let X=new Jt;X.setAttribute("position",new Bt(U.flat(),3)),X.setIndex([0,1,2,2,1,0]),X.computeVertexNormals();let B=X.toNonIndexed();B.computeVertexNormals(),Vt(b,B,W,0,0,0)},b=Je(a.root,0,.37,0,.36),H=.989,D=H/2,T=H*315/312;$(b,0,.078,0,1.161,.37,1.161,Dt);let N=[[-D,D],[D,D],[D,-D],[-D,-D]],z=[4,5,3,2],L=[0,.17,0];for(let U=0;U<4;U++){let[W,X]=N[U],[B,K]=N[(U+1)%4],ie=z[U],ae=[W,.17,X],Ee=[B,.17,K],Ge=.17+T*ie,J=[W,Ge+(U>=2?T:0),X],be=[B,Ge+(U<2?T:0),K],He=[0,Ge+T*.5,0],Ae=le([7974856,5280175,8895177,5536937][U],[12700624,10202815,14344430,9808055][U]);C([ae,Ee,J],Ae),C([J,Ee,be],Ae),C([J,be,He],le(9816029,rA));for(let[ve,me]of[[ae,J],[Ee,be]])C([ve,me,He],le(5805747,11188414)),C([ve,He,L],Ae),ot(ft(b,ve,me,.019)),ot(ft(b,me,He,.026));ot(ft(b,L,He,.018));let ge=(ve,me)=>[W+(B-W)*ve,me,X+(K-X)*ve];for(let ve=1;ve<8;ve++){let me=ve/8;ot(ft(b,ge(me,.17),ge(me,J[1]*(1-me)+be[1]*me),.0058,le(12182511,rA),4))}for(let ve=0;ve<ie;ve++){let me=.17+ve*T;for(let Me of[0,1])WA(b,ge(Me,me),ge(1-Me,me+T),.021,at);WA(b,ge(0,me),ge(1,me),.014,Dt);for(let Me=1;Me<6;Me++)ot(ft(b,ge(0,me+Me*T/6),ge(1,me+Me*T/6),.005,le(6590652,10070964),4))}WA(b,ge(0,Ge),ge(1,Ge),.018,at),WA(b,J,be,.025,at)}let m=bt(b),S=.17+6*T;for(let U of[-1,1]){let W=D-.045,X=-D+.165+U*.127;Ce(m,W,S+.374,X,.016,1.37,8950945,.011,10),Ce(m,W,S+1.067,X,.018,.046,le(sA,Wt))}a.action=[U=>m.position.y=.055*U]}let l=s("ferry",-12.23,5.76,"Star Ferry","Victoria Harbour","Across the water",[0,.96,0],TA,"ferry");{let b=t.find(ie=>ie.id==="hk"),H=le(8112859,14739433),D=(ie,ae)=>[ie-l.root.position.x,l.root.position.z-ae],T=new jt,N=bt(l.root,0,.008,0);b.shoreline.slice(60,86).forEach(({x:ie,y:ae},Ee)=>{T[Ee?"lineTo":"moveTo"](...D(b.root.position.x+ie,b.root.position.z-ae))}),T.bezierCurveTo(...D(-10.51,8.18),...D(-11.18,7.52),...D(-11.05,7.08)),T.bezierCurveTo(...D(-10.97,6.78),...D(-9.91,6.56),...D(-9.96,5.84)),T.bezierCurveTo(...D(-10.02,5.26),...D(-11.32,5.12),...D(-11.83,4.61)),T.bezierCurveTo(...D(-12.3,4.18),...D(-13.6,4.65),...D(-13.89,4.35)),T.closePath(),PA(N,T,.028,0,0,0,H,.005);for(let[ie,ae,Ee]of[[-.54,.84,.38],[-.24,.93,.19],[.37,1.37,.42],[.62,1.46,.23],[.91,1.35,.12]])ot(ft(N,[ie-Ee/2,.043,ae],[ie+Ee/2,.043,ae],.011,at));let z=-.56,C=bt(l.root,0,.008,0,z),L=bt(C);PA(L,ei(1.548,.912,.07),.028,0,0,0,H,.005);let m=bt(C,0,.073,0),S=bt(C);l.boat=m,l.isolate=ie=>{N.visible=!ie,L.visible=ie,C.rotation.y=ie?.213:z,m.scale.setScalar(ie?1:.9),S.scale.set(ie?1:.9,1,ie?1:.9)},l.isolate(!1);let U=le(1667161,7765892),W=le(2638680,8751758),X=(ie,ae,Ee,Ge,J)=>{let be=new jt;return be.moveTo(-ie,0),be.bezierCurveTo(-ie,.81*ae,-.69*ie,ae,-.43*ie,ae),be.lineTo(.43*ie,ae),be.bezierCurveTo(.69*ie,ae,ie,.81*ae,ie,0),be.bezierCurveTo(ie,-.81*ae,.69*ie,-ae,.43*ie,-ae),be.lineTo(-.43*ie,-ae),be.bezierCurveTo(-.69*ie,-ae,-ie,-.81*ae,-ie,0),PA(m,be,Ge,0,Ee,0,J,.007)};X(1.13,.292,-.034,.118,Pt),X(1.186,.322,.061,.132,U),ot(X(1.203,.339,.126,.032,Pt)),X(.954,.26,.185,.17,W),X(1.045,.321,.333,.048,U),X(.936,.253,.39,.164,W),X(.992,.304,.543,.052,iA);for(let ie of[-1,1]){ot($(m,0,.397,.277*ie,1.71,.096,.044,at));for(let ae=-6;ae<=6;ae++){let Ee=$(m,.138*ae,.487,.267*ie,.021,.127,.02,at);ae%2&&ot(Ee),ot($(m,.141*ae,.263,.273*ie,.03,.163,.039,U))}for(let ae of[-.94,-.65,-.41,.41,.65,.94])ot(Vt(m,new mi(.049,.016,5,12),Pt,ae,.134,ie*(Math.abs(ae)>.75?.275:.339)));$(m,ie*.675,.629,0,.311,.096,.37,at,.017),$(m,ie*.675,.71,0,.294,.077,.352,W,.016),$(m,ie*.675,.754,0,.35,.023,.408,at,.011);for(let ae of[-1,0,1])ot($(m,ie*.675+.135*ae,.711,.181,.018,.086,.025));Ce(m,ie*.961,.553,0,.009,.712,Pt),$(m,ie*.961-.089,.843,0,.175,.084,.018,le(ie>0?sA:U[1],Wt));for(let ae=0;ae<2;ae++){let Ee=ie*(.415+ae*.109),Ge=1.01-ae*.34;ot(kt(S,[[-Ge,.044,Ee*.81],[-Ge*.56,.046,Ee],[Ge*.51,.047,Ee],[Ge,.047,Ee*.81]],.011,at,12))}}Ce(m,0,.735,0,.101,.291,iA),Ce(m,0,.867,0,.108,.091,U),Ce(m,.273,.846,0,.013,.526,Pt);let B=new jt(Array.from({length:10},(ie,ae)=>{let Ee=ae*Oe/5,Ge=ae%2?.021:.051;return new Fe(Math.sin(Ee)*Ge,Math.cos(Ee)*Ge)}));Vt(m,new nA(B,{depth:.009,bevelEnabled:!1}),U,0,.739,.101);let K=[-1,1].map(ie=>{let ae=Qr(C);return kt(ae,[[-.35,.001,-.038*ie],[0,.001,.018*ie],[.35,.001,-.038*ie]],.016,iA,14),(Ee,Ge,J)=>{let be=Ge*4%1,He=Ee*Math.abs(J)*Math.sin(Oe*be);ae.position.set(m.position.x-Math.sign(J)*(.43+.51*be),.05,ie*(.41+.2*be)),ae.visible=He>.02,ae.scale.setScalar(He)}});l.life=(ie,ae)=>{let Ee=ae*$n;S.position.x=m.position.x=ie*.62*Math.sin(Ee),m.position.y=.073+ie*(.012+.014*Math.sin(2*Ee)),m.rotation.z=.012*ie*Math.cos(2*Ee+.6);for(let Ge of K)Ge(ie,ae,Math.cos(Ee))}}let c=s("water",-10.074,2.54,"New Asia Water Tower","CUHK, Hong Kong","The landmark above my campus",[0,5.29,0],TA,"hk");{let b=Je(c.root,0,2.291,0,.467),H=le(10147521);b.scale.setScalar(.853),$(b,0,1.26,0,.657,2.63,.8,H,.022);for(let T of[-1,1])Ce(b,T*.236,1.615,.401,.061,3.23,Dt);for(let T=0;T<5;T++)$(b,0,.42+T*.45,.401,.249,.286,.025,Wt);let D=bt(b,0,2.41,0);$(D,0,.389,0,1.72,.733,.883,H,.023),$(D,0,.393,.484,.599,.731,.071,H,.014);for(let T of[-1,1]){WA(D,[-.778,.96,T*.445],[.778,.96,T*.445],.012,Wt);for(let N=-.75;N<.78;N+=.373)ot(Ce(D,N,.865,.445*T,.011,.19,rA)),BA(D,[[N,.77,.445*T],[N,.96,.445*T]]);WA(D,[.778*T,.96,-.445],[.778*T,.96,.445],.012,Wt)}Ce(D,.37,1.047,.1,.012,.56,Dt),c.action=[T=>D.position.y=2.41+T*.31]}let f=s("studio",-8.334,4.4,"Architecture studio","CUHK, Hong Kong","Where I learned to design in three dimensions",[0,2.44,0],QA,"hk");{let b=Je(f.root,0,.25,.062,-.395);$(b,0,.18,0,2.84,.36,1.66,at,.015),Mc(b,0,-.242,.855,2.45,10,.087,.06);for(let H of[-1.16,0,1.16])for(let D of[-.57,.57])Ce(b,H,.71,D,.059,.81,at);$(b,0,.685,-.31,2.13,.76,.76,le(10340061,gc));for(let H=0;H<2;H++){let D=bt(b,0,1.07+H*.57,0);$(D,0,.264,0,2.88,.48,1.47,le(8898274,11451332),.03),$(D,0,.062,0,3.07,.212,1.66,le(QA),.025);for(let T=-1.38;T<1.44;T+=.27)ot($(D,T,.349,.745,.028,.357,.039,Dt));for(let T=-4;T<=4;T++)BA(D,[[T*.307,.165,.74],[T*.307,.501,.74]]);for(let T=-.7;T<.709;T+=.267)for(let N of[-1.45,1.45])ot($(D,N,.348,T,.028,.356,.039,Dt)),BA(D,[[N,.165,T],[N,.501,T]]);H&&($(D,0,.61,0,3.07,.238,1.66,le(QA),.02),$(D,0,.72,0,2.93,.04,1.54,Dt),$(D,-.71,.795,-.29,1.14,.184,.44,at,.015)),f.action??=[],f.action.push(T=>D.position.y=1.07+H*.57+(H+1)*T*.206)}Di(b,.83,1.14,.18,.345,sA),Di(b,-.51,1.51,-.06,.352,TA)}let h=s("mall",-.68,-1.94,"Hamerschlag Hall","Carnegie Mellon","Graduate studies in Pittsburgh",[0,4.76,0],pA,"pit");{let b=Je(h.root,0,0,0,.205);$(b,0,.021,2.36,3.54,.086,3.34,le(13033390,15528425),.04);for(let m of[-1,1]){$(b,m*.66,.068,2.18,.16,.013,3.03).rotation.y=m*.46,$(b,m*1.77,.066,2.19,.163,.02,2.98);for(let S=0;S<4;S++)yr(b,m*1.52,1.05+S*.667,.69+.056*((S+4+m)%4),.07,S+3+m)}$(b,0,.073,2.67,3.6,.026,.14);let H=bt(b,-.49,0,1.77),D=bt(H,0,.081,0,.32);D.scale.setScalar(.334);let T=[-1,1].map(m=>{let S=bt(D,m*.055,.49,0);return ft(S,[0,0,0],[m*.044,-.43,0],.056,Wt),S});Ce(D,0,.542,0,.155,.43,le(QA,rA),.117,10),$e(D,0,.883,0,.129,.141,.128,Dt),$e(D,0,.94,-.025,.136,.11,.124,8884377),Di(b,.88,2.68,.078,.389,sA),Di(b,.64,2.67,.078,.376,ys);for(let m=-3;m<=3;m++)$(b,m*.49,.065,2.36,.49,.0035,3.32,le(Math.abs(m)%2?12047505:11391386,Math.abs(m)%2?16119285:15330536));let N=le(15718306,iA);$(b,0,.764,0,4.06,1.528,1.35,N,.027),$(b,0,1.521,0,4.21,.145,1.48,at,.02),$(b,0,.175,0,4.134,.347,1.384,Dt),$(b,0,.97,0,4.114,.062,1.399);for(let m of[-1,1]){for(let S=0;S<4;S++)for(let U of[.635,1.237]){let W=m*(.877+S*.31);$(b,W,U,.685,.16,.363,.025,le(10075857,gc)),ot($(b,W,U,.704,.022,.363,.02)),ot($(b,W,U+.06,.704,.16,.015,.02)),ot($(b,W,U-.186,.698,.196,.036,.062,at))}$(b,0,1.68,m*.367,4.23,.112,.837,le(16492434,15000546),.009).rotation.x=m*.26}Mc(b,0,.074,1.04,1.55,6,.09,.05),$(b,0,.895,.719,1.36,1.33,.33,N),$(b,0,.756,.888,.481,.83,.06,gc);for(let m of[-.599,-.351,.351,.599])Ce(b,m,.994,1.019,.067,1.31,at),Ce(b,m,1.551,1.019,.095,.091),Ce(b,m,.42,1.019,.09,.146);$(b,0,1.688,.874,1.62,.151,.596);for(let m of[-1,1])$(b,m*.39,1.864,.863,.921,.066,.652,at).rotation.z=-m*.32;let z=new jt([new Fe(-.778,0),new Fe(.778,0),new Fe(0,.258)]);Vt(b,new nA(z,{depth:.53,bevelEnabled:!1}),N,0,1.756,.599),$(b,0,1.741,0,1.24,.447,1.25,N),$(b,0,1.999,0,1.31,.119,1.28),Ce(b,0,2.699,0,.514,1.41,N,.449,48);for(let m=0;m<12;m++){let S=ot(Je(b,0,0,0,m*Oe/6));$(S,0,2.77,.472,.058,1.37,.042,le(15253119,15395562)).rotation.x=-.047}for(let[m,S,U]of[[2.092,.54,.083],[3.27,.508,.089],[3.39,.534,.115],[3.474,.57,.077],[4.141,.579,.103],[4.23,.6,.074]])ot(Ce(b,0,m,0,S,U,at,S,48));for(let[m,S,U]of[[3.44,.57,.135],[4.18,.6,.15]])gA(Ce(b,0,m,0,S,U,at,S,64));Ce(b,0,3.81,0,.341,.65,le(5277324,11120563),.344,36);for(let m=0;m<14;m++){let S=ot(Je(b,0,0,0,m*Oe/7));Ce(S,0,3.813,.494,.042,.662,N);for(let U of[3.544,4.043])Ce(S,0,U,.494,.065,.056,at)}for(let m=0;m<10;m++){let S=m*Oe/5;gA(Ce(b,.49*Math.cos(S),3.81,.49*Math.sin(S),.044,.65,N))}let C=bt(b,0,4.254,0);Ri(C,[[.582,0],[.54,.076],[.42,.19],[.3,.234],[.141,.29],[0,.312]],0,0,0,le(7252893,13752278)),Ce(C,0,.321,0,.066,.112,Dt,.031),Ce(C,0,.475,0,.013,.218,Wt),h.action=[m=>C.position.y=4.254+m*.15];let L=[0,1].map(m=>{let S=Qr(h.root),U=le(3557474);$e(S,0,0,0,.042,.032,.075,U,10);let W=[-1,1].map(X=>{let B=bt(S),K=new jt;return K.moveTo(0,0),K.quadraticCurveTo(.104,.152,.226,.086),K.quadraticCurveTo(.137,.107,.042,-.018),K.lineTo(0,-.028),Vt(B,new nA(K,{depth:.029,bevelEnabled:!1,curveSegments:7}),U,0,0,-.015),X<0&&(B.rotation.y=Oe),B});return(X,B)=>{let K=(B+.31-.13*m)%1,ie=$n*(6*K+.22*m),ae=X*(1-.24*m)*Math.min(1,Math.sin(K*Oe)*3.4);S.visible=ae>.01,S.scale.setScalar(1e-4+ae),S.position.set(.71+3.05*K,3.79+.328*Math.sin(Oe*K)-m*.285+.05*Math.cos(ie),.335+.18*Math.cos(K*Oe)),S.rotation.z=.16*Math.cos(Oe*K)-.073,S.rotation.y=.26;for(let Ee of W)Ee.rotation.z=.41*Math.sin(ie)-.12}});h.life=(m,S)=>{let U=$n*S+.94,W=Math.sin(U),X=.59-Math.cos(U);H.position.x=-.49-.435*m*X,H.position.z=1.77+.878*m*X,D.rotation.y=.32+m*(1.11-1.57*Math.tanh(W*6)-.32);let B=m*W*Math.sin(8*Oe*Math.cos(U));D.position.y=.081+Math.abs(B)*.016,T[0].rotation.x=B*.57+.29*(1-m),T[1].rotation.x=-B*.57-.35*(1-m);for(let K of L)K(m,S)}}let u=s("gates",2.53,-.81,"Gates & Hillman Centers","Carnegie Mellon","Computing and research",[.2,2.94,0],ys,"pit");{let b=Je(u.root,0,0,0,.48),H=le(9948123,12570581);$(b,0,.689,0,1.915,1.378,1.441,H);for(let T=-.95;T<1;T+=.158)$(b,T,.685,.731,.024,1.36,.032,Dt);for(let T of[.469,.553,1.135])$(b,0,T,.738,1.984,.042,.062);Mc(b,-.17,0,1.01,1.427,5,.082,.045);let D=(T,N,z,C,L,m,S,U,W)=>{let X=bt(b,T,N,z,S);$(X,0,L/2,0,C,L,m,le(5725814,12369088),.012),$(X,0,L,0,C+.015,.042,m+.015,Dt),$(X,0,L+.023,0,C-.127,.018,m-.127,le(9997478,14671843));for(let B of[0,1]){let K=Je(X,0,0,0,B*Oe/2),ie=B?m:C,ae=(B?C:m)/2,Ee=B?Math.ceil(m/.395):W;for(let Ge=0;Ge<Ee;Ge++)for(let J=0;J<U;J++){let be=ie*((Ge+.5)/Ee-.5),He=L*(J+.5)/U+Math.sin(Ge*8.8+J*2.98+B)*.063;if(Ge===1&&J===1&&B===1)continue;let Ae=ie/Ee*.55,ge=L/U*.591;BA(K,[[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]].map(([ve,me])=>[be+Ae*ve/2,He+ge*me/2,ae+.003])),ot($(K,be,He,ae+.029,Ae+.046,ge+.046,.089,le(14603980,at))),ot($(K,be,He,ae+.076,Ae,ge,.012,le((Ge+2*J)%5===1?pA:8694214,9543076))),ot($(K,be+Ae*.48,He,ae+.091,.026,ge+.042,.064))}}u.action??=[],u.action.push(B=>{X.position.x=T+B*(U===3?-.075:.082),X.position.y=N+.12*B})};D(-.064,1.377,-.045,2.302,1.42,1.639,.083,3,6),D(.416,.552,.673,1.617,.907,1.012,-.25,2,4),$(b,.235,2.847,-.461,.69,.13,.375,Dt),Di(b,.242,1.55,0,.329,TA)}let g=s("pausch",.897,-.866,"Randy Pausch Bridge","Carnegie Mellon","Art and computing",[.14,1.34,0],Es,"pit");{let b=Je(g.root,0,0,0,.07);$(b,0,.838,0,1.79,.133,.358,at);for(let D of[-1,1])$(b,0,1.109,.169*D,1.79,.036,.027,Wt),Ce(b,.44*D,.421,0,.042,.848,Dt);for(let D=0;D<24;D++)$(b,-.839+D*.073,1,.169,.058,.191,.024,le([Es,pA,TA,QA,ys][Math.floor(D/5)],rA));let H=bt(b);Di(H,-.193,0,.904,.317,sA,1.556),g.action=[D=>H.position.x=D*.628]}let w=s("fence",.112,1.648,"The Fence","Carnegie Mellon","Hand-painted on the Cut",[0,.68,0],sA,"fence");{let b=Je(w.root,0,.07,0,.205),H=le(13837888,7829367),D=le(10296378,3750201);$(b,0,.001,0,3.409,.014,.368,le(15982527,Dt),.007),Vt(b,Vh(),H,0,0,0).userData.mural=!0,w.finish=Oh();let T=Je(b,1.421,.01,.122);Ce(T,0,.046,0,.051,.092,H);for(let z of[.009,.093])Ce(T,0,z,0,.055,.009,Dt);Ce(T,0,.099,0,.047,.007,D);let N=bt(T,0,.093,0);ft(N,[0,0,0],[.086,.103,.01],.009,le(14980174)),$(N,.098,.116,.011,.044,.028,.014,rA).rotation.z=-.66,$(N,.116,.139,.011,.041,.034,.013,H).rotation.z=-.66,w.action=[z=>N.rotation.z=z*.72]}let p=s("skywalk",-2.328,.671,"Walking to the Sky","Carnegie Mellon","Campus art",[-.65,2.68,0],QA,"skywalk");{let z=function(C,L,m){let S=Je(D,C,0,0);S.scale.setScalar(m);let U=le([14439762,3701905,3758460,3685193,14965576,2586485,16035657][L],L%2?6449009:9672091);for(let W of[-1,1]){let X=L%2?-W:W,B=[-.018,.458,W*.062],K=[X*.114+.051,.26,W*.065],ie=[X*.215,.047,W*.06];ft(S,B,K,.052,T),ft(S,K,ie,.039,T),$e(S,ie[0]+.032,.029,ie[2],.09,.033,.041,T,9);let ae=[-X*.109,.562,W*.114],Ee=[-X*.217+.046,.422,W*.125];ft(S,[.032,.727,W*.111],ae,.036,U),ft(S,ae,Ee,.027,N),$e(S,...Ee,.033,.047,.033,N,8)}Ce(S,0,.598,0,.117,.32,U,.126,10).rotation.z=-.141,(L===0||L===3)&&Ce(S,-.023,.455,0,.171,.202,U,.104,10),Ce(S,.049,.779,0,.046,.094,N),$e(S,.066,.89,0,.096,.127,.091,N,10),$e(S,.04,.943,0,.105,.097,.1,T,10),$e(S,.156,.879,0,.024,.028,.032,N,8),(L===0||L===4)&&$e(S,-.063,.882,0,.062,.121,.061,T,9)},b=Je(p.root,0,.025,0,Oe-.038);Ce(b,0,.054,0,.236,.12,Dt);let H=Je(b,0,.094,0);H.rotation.z=75*Oe/180,ft(H,[0,0,0],[4.56,0,0],.036,le(10201781,10462380),16);let D=bt(H,0,.036,0),T=le(3094602,5263704),N=le(14257507,10065810);[.34,.402,.454,.39,.434,.441,.403].forEach((C,L)=>z(.665+L*.529,L,C)),p.action=[C=>D.position.x=C*.147],[[-.339,-.082,.406],[-.826,-.029,.368],[-.598,.131,.259]].forEach(([C,L,m],S)=>{let U=Je(b,C,.023,L,1.28);U.scale.setScalar(m);for(let W of[-1,1])ft(U,[W*.069,.04,W*.055],[W*.064,.526,0],.045,T);Ce(U,0,.586,0,.143,.384,le([sA,QA,pA][S],Wt),.131);for(let W of[-1,1])ft(U,[W*.128,.716,0],[W*.184,.404,.072],.037,N);$e(U,0,.882,.016,.116,.133,.12,N),$e(U,0,.904,-.054,.124,.124,.105,T)})}let d=s("grove",0,0,"Campus walks","Pittsburgh","Architecture and research",[-2.68,1.27,-.52],Kh,"pit");[[-2.73,-1.54,1.09],[-2.99,-.711,.84],[-3.35,-.161,.863],[-3.47,.507,1.261],[-3.29,1.218,.573],[-.49,-3.47,1.14],[.35,-3.11,1.418],[.94,-2.86,.994],[3.932,-.211,.839],[3.92,-.83,1.11],[3.38,-1.878,1.18]].forEach(([b,H,D],T)=>{let N=yr(d.root,b,H,D,0,T+1);d.action??=[],d.action.push(z=>N.rotation.z=z*.1*Math.cos(T))});let Q=.524,E=Math.cos(Q),M=Math.sin(Q),F=-4.71,P=4.01,V=5.88,q=b=>F+b*E,x=b=>P-b*M,y=new qA([[-13.56,5.54],[-12.61,6.89],[-11.08,7.49],[-9.48,6.72],[q(-3.25),x(-3.25)],[q(-1.62),x(-1.62)],[q(0),x(0)],[q(1.62),x(1.62)],[q(3.25),x(3.25)],[.163,3.04],[2.27,2.836],[4.86,1.141],[7.31,-.91],[9.53,-1.173],[12.04,-1.611],[13.45,-2.936]].map(([b,H])=>mA(b,.217,H))),ne=s("route",0,0,"Three cities, one route","The places I\u2019ve lived","From architecture to product design",[5.33,.65,.55],QA,"about").root,re=(b,H=0,D=0)=>{let T=y.getPointAt(b),N=y.getTangentAt(b);return[T.x-H*N.z,T.y+D,T.z+H*N.x]},ce=.143,ue=ce-.86/y.getLength(),de=b=>[ue,...Array.from({length:b},(H,D)=>(D+1)/b).filter(H=>H>ue)],Be=de(200);for(let[b,H,D,T]of[[.456,.145,-.135,Dt],[.478,.082,-.048,at],[.313,.016,.009,le(12182010,15001576)]]){let N=[],z=[];for(let L of Be){let m=re(L,b),S=re(L,-b);N.push(new Fe(m[0],-m[2])),z.unshift(new Fe(S[0],-S[2]))}let C=new jt(N.concat(z));ot(PA(ne,C,H,0,.217+D-H/2,0,T,.004)),T===at&&gA(PA(ne,C,.176,0,.028,0,at,.008))}for(let b of[-.181,.181]){let H=de(129).map(D=>re(D,b,.03));ot(kt(ne,H,.017,Wt,220)),BA(ne,H)}for(let b of[.627,.664,.703,.746,.788]){let H=re(b);Ce(ne,H[0],-.401,H[2],.095,.83,Dt,.138),Ce(ne,H[0],-.78,H[2],.193,.132)}let fe=s("bridge",F,P,"The yellow bridges","Pittsburgh","A crossing between disciplines",[0,2.19,0],pA,"pit");{let b=Je(fe.root,0,0,0,Q),H=le(16634712,16775658),D=le(16037940,15196628);for(let z of[-1,1]){let C=z*1.682;$(b,C,-.345,0,.493,.993,1.46,at,.06),$(b,C,-.756,0,.658,.278,1.627,Dt,.056);for(let L of[-1,1]){let m=L*.498;$(b,C,1.13,m,.162,1.911,.126,H,.013);for(let S of[.221,.491,1.861,2.106]){let U=$(b,C,S,m,.226,.118,.178,H,.009);(S===.491||S===1.861)&&ot(U)}$(b,C,2.194,m,.174,.072,.137,D)}kt(b,Array.from({length:11},(L,m)=>[C,1.604+.294*Math.sin(m/10*Oe),-.479+m*.0958]),.067,H,20),$(b,C,1.976,0,.121,.134,.998,H,.012);for(let L=-3;L<=3;L++)ot($(b,C,1.87,L*.119,.042,.16,.038,H))}let T=z=>Math.abs(z)<=1.682?.98+1.121*(z/1.682)**2:2.1-1.27*(Math.abs(z)-1.682);for(let z of[-1,1]){let C=z*.508;$(b,0,.264,C,V,.131,.075,H),ot($(b,0,.397,C,V,.039,.044,H)),kt(b,Array.from({length:61},(L,m)=>{let S=(m/60-.5)*V;return[S,T(S),C]}),.053,H,120);for(let L=-16;L<=16;L++){let m=L*.175,S=$(b,m,(T(m)+.313)/2,C,.025,T(m)-.313,.025,D);ot(S),L%3===0&&z===1&&BA(b,[[m,.313,C],[m,T(m),C]])}}let N=bt(b,0,0,0);for(let z=0;z<2;z++)Di(N,-1.03+z*.249,.375,.22,.317,z?Es:TA,-.3);fe.action=[z=>N.position.x=z*1.64]}let We=s("cn",9.31,-4.37,"CN Tower","Toronto","My current home base",[0,5.42,0],Es,"to");{let H=4.489689696925884,D=7.18*447/553.33,T=We.root;Ce(T,0,.036,0,.786,.093,at,.76,56),Ce(T,0,.122,0,.636,.124,Dt,.633,56),Ce(T,0,H*.5,0,.177,H,le(16768974,Dt),.101,36);for(let C=0;C<3;C++){let L=Je(T,0,0,0,C*2*Oe/3+.49),m=new jt;m.moveTo(.114,.147),m.lineTo(.465,.147),m.quadraticCurveTo(.247,1.58,.123,H-.056),m.lineTo(.063,H-.056),m.closePath(),Vt(L,new nA(m,{depth:.077,bevelSize:.008,bevelThickness:.008,bevelSegments:2}),le(La),0,0,-.0385),ot(ft(L,[.179,.201,.059],[.095,H-.08,.059],.0117,le(8559015,10332082))),ot(ft(L,[.183,.218,-.061],[.094,H-.08,-.061],.012,Dt))}let N=bt(T,0,H,0);Ri(N,[[.097,-.246],[.151,-.172],[.307,-.109],[.308,-.081],[.35,-.071],[.365,-.035],[.365,.036],[.355,.04],[.315,.048],[.294,.138],[.136,.187],[0,.194]],0,0,0,le(16767690),64);let z=le(8016231,7831690);for(let[C,L,m]of[[-.086,.314,.041],[.008,.369,.061],[.126,.294,.046]])ot(Ce(N,0,C,0,L,m,z,L,64));ot(Ce(N,0,-.039,0,.369,.026,le(15165538,Dt),.372,64));for(let C=0;C<36;C++){let L=Je(N,0,0,0,Oe*C/18);ot($(L,0,.008,.373,.012,.064,.009,Dt))}Ce(T,0,(H+D)/2,0,.091,D-H,le(16772321),.065,32),Ri(T,[[.062,-.109],[.136,-.061],[.139,.041],[.097,.068],[.082,.196],[.033,.198]],0,D,0,le(La),32),Ce(T,0,D,0,.141,.051,z,.141,32),Ce(T,0,(7.18+D)/2,0,.048,7.18-D,Dt,.012,24);for(let C=0;C<5;C++)ot(Ce(T,0,D+.234+C*.247,0,.051-.007*C,.095,le(16674923,12698049)));We.action=[C=>{N.rotation.y=C*.499,N.position.y=H+.081*C}]}let Ve=s("maples",9.75,-3.68,"Maple grove","Toronto","Personal projects",[1.74,2.41,.36],La,"build");{let z=function(m,S,U,W){let X=Je(Ve.root,m,.01,S,W*.375);X.scale.setScalar(U),Ce(X,0,.267,0,.037,.54,N,.018,10);let B=gA(Je(X,0,.713,0,-W*.375)),K=new jt;K.moveTo(0,-.295),K.bezierCurveTo(-.118,-.331,-.318,-.281,-.285,-.159),K.bezierCurveTo(-.429,-.115,-.379,.101,-.251,.138),K.bezierCurveTo(-.317,.268,-.145,.317,-.1,.297),K.bezierCurveTo(.012,.454,.203,.341,.199,.206),K.bezierCurveTo(.376,.211,.383,.044,.329,-.019),K.bezierCurveTo(.445,-.19,.264,-.287,.174,-.241),K.quadraticCurveTo(.139,-.334,0,-.295),Vt(B,new nA(K,{depth:.038,bevelEnabled:!1,curveSegments:16}),at,0,0,-.019),B.rotation.x=-.55,B.rotation.z=.22*Math.sin(2.456*W);for(let ie=0;ie<6;ie++){let ae=ie*2.3999,Ee=ie===5?0:.17,Ge=ot(Je(X,0,0,0,ae)),J=ie===5?.897:.574+ie*.048;ft(Ge,[0,.289+ie*.045,0],[Ee,J,0],.014,N);let be=D[(W+ie%2)%D.length];Vt(Ge,new os(.18),be,Ee,J,0).scale.set(1,1.024,.897);for(let Ae=0;Ae<4;Ae++){let ge=Je(Ge,Ee,J,0,Ae*Oe/2+.73);T(ge,0,.016,.149,.135,Ae%3?be:D[(W+1)%6]).rotation.set(-.48,0,Math.sin(ae+Ae)*.84)}}},b=[[0,.97],[-.17,.657],[-.323,.767],[-.263,.326],[-.405,.431],[-.49,.579],[-.529,.421],[-.799,.46],[-.722,.206],[-.86,.175],[-.442,-.165],[-.521,-.314],[-.059,-.25],[-.038,-.568]],H=new jt(b.concat(b.slice(1).reverse().map(([m,S])=>[-m,S])).map(([m,S])=>new Fe(m,S))),D=[14827321,16680533,16100158,12792899,16758398,16217172].map((m,S)=>le(m,[12370369,14211288,15131361,11252661,15197926,13818075][S])),T=(m,S,U,W,X,B)=>{let K=Vt(m,new nA(H,{depth:.062,bevelEnabled:!1}),B,S,U,W);return K.scale.setScalar(X),K},N=le(9657670,8750730);[[1.118,-.524,1.867,1],[2.34,-.146,2.019,0],[3.12,.63,1.238,2],[.636,.337,1.243,3],[-2.99,-.399,1.576,0],[-2.056,.316,1.084,2],[-1.428,1.252,1.262,1],[-3.313,.682,.91,4]].forEach(m=>z(...m));let C=Je(Ve.root,1.417,0,.932,.319);for(let m=0;m<3;m++)$(C,0,.21,.088-m*.088,.884,.039,.075,N,.007),m!==2&&$(C,0,.323+m*.09,-.117,.884,.074,.045,N,.007);for(let m of[-1,1])$(C,m*.339,.099,.004,.048,.205,.181,Pt),$(C,m*.339,.31,-.137,.045,.287,.047,Pt);for(let m=0;m<21;m++){let S=1.757+1.44*Math.sin(m*1.73),U=.708+.475*Math.sin(m*3.777);ot(T(Ve.root,S,.018,U,.061+m%4*.012,D[m%6])).rotation.set(-Oe*.5,0,m)}let L=[];for(let m=0;m<5;m++){let S=bt(Ve.root,0,1,0);T(S,0,0,0,.133,D[m%4]),L.push((U,W)=>{let X=(W*2+m*.37)%1;S.position.set((m%2?2.4:1.2)+Math.sin(X*5+m)*.42,1.81-1.755*X,.3+.725*X),S.rotation.set(-.73*X,.75*Math.sin(X*5+m),m+X*4),S.scale.setScalar(Math.max(1e-4,U*Math.sin(Oe*X)))})}Ve.life=(m,S)=>{for(let U of L)U(m,S)}}let it=s("city",9.75,-3.68,"Toronto","Ontario, Canada","Product design and daily life",[-1.96,2.98,-1.45],QA,"to");for(let[b,H,D,T]of[[-2.48,-1.24,1.69,.68],[-1.62,-2.07,2.34,.72],[.44,-2.36,1.33,.59],[1.25,-2.27,2.16,.659],[2.26,-1.49,1.74,.61]]){let N=bt(it.root,b,0,H,.44);$(N,0,D/2,0,T,D,T,le(QA,13819106),.014);for(let z=0;z<D;z+=.248)ot($(N,0,z,0,T+.035,.057,T+.036));for(let z of[.39,.71]){let C=T/2+.003;BA(N,[[-C,z*D,C],[C,z*D,C],[C,z*D,-C],[-C,z*D,-C],[-C,z*D,C]])}$(N,0,D,0,T+.035,.094,T+.035),$(N,0,D+.062,0,T*.65,.116,T*.6,Dt),it.action??=[],it.action.push(z=>N.scale.y=1+z*.061)}function wt(b,H,D){let T=y.getLength(),N=[];return b.cars=[],b.railEnd=mA(...re(H+D/T)),b.drive=z=>{b.progress=z;let C=D*z;for(let{m:L,offset:m}of N){let S=H+(m+C)/T;L.position.set(...re(S,0,.045));let U=y.getTangentAt(S);L.rotation.y=Math.atan2(-U.z,U.x)}},(z,C,L=!1)=>{N.push({m:z,offset:C}),L||b.cars.push(z)}}{let b=ce,H=s("ding",0,0,"Ding ding","Hong Kong","Explore Pixel Hong Kong",re(b,0,1.17),Is,"pixel"),D=le(Is,13954278),T=le(4744308,10136241),N=bt(H.root),z=1.485,C=.61,L=1.224;N.scale.setScalar(.816);for(let U of[-1,1])Ce(N,z*.288*U,.109,0,.116,C*.917,Wt,.116).rotation.x=Oe/2;$(N,0,L*.5+.137,0,z,L,C,D,.075);let m=U=>{$(N,0,U,0,z+.012,.312,C+.013,T,.041);for(let W of[-1,1]){for(let X=1;X<6;X++)$(N,-z/2+z*X/6,U,W*.31,.039,.323,.037,at);$(N,W*z/2,U,0,.025,.323,.036,at);for(let X of[-1,1])$(N,W*(z/2-.033),U,X*.282,.071,.36,.064,D,.013)}};m(.591),m(1.115),$(N,0,.841,0,z+.014,.131,C+.014,at,.02),$(N,0,L+.155,0,z+.018,.091,C+.047,at,.044),$(N,0,L+.219,0,z*.49,.064,.36,rA,.017),ft(N,[.16,L+.239,0],[-.23,L+.432,0],.024,Wt),ft(N,[-.23,L+.432,0],[.061,L+.583,0],.022,Wt),ft(N,[.061,L+.583,-.164],[.061,L+.583,.164],.021,Wt);for(let U of[-1,1])Ce(N,U*z*.5,.331,0,.06,.034,pA).rotation.z=Oe/2;wt(H,b,1.89)(N,0),H.drive(0)}{let H=s("ttc",0,0,"TTC streetcar","Toronto","See selected work",re(.874,0,.779),sA,"work"),D=le(15292500,11183781),T=le(3490912,7567747),N=wt(H,.874,-2.17);for(let z=-2;z<=2;z++){let C=bt(H.root);N(C,z*.821);let L=Je(C,0,0,0,z<0?Oe:0),m=Math.abs(z)===2;for(let S of[-.235,.235])Ce(L,S,.064,0,.067,.304,Pt,.067,14).rotation.x=Oe/2;$(L,0,.114,0,.738,.091,.304,Pt,.026),$(L,0,.197,0,.771,.192,.335,at,.039),$(L,0,.148,0,.782,.079,.342,D,.024),$(L,0,.339,0,.772,.178,.342,T,.016),$(L,0,.441,0,.774,.078,.363,D,.024),$(L,0,.492,0,.663,.036,.29,Dt,.017);for(let S of[-1,1]){for(let U of[-.27,-.106,.083,.265])$(L,U,.327,.172*S,.013,.153,.013,9738913);if(z%2!==0){$(L,0,.267,.172*S,.272,.284,.013,T);for(let U of[-.129,0,.129])$(L,U,.267,.181*S,.013,.284,.014,Wt)}}if(m){$(L,.393,.202,0,.212,.21,.333,D,.054),$(L,.416,.335,0,.113,.204,.323,T,.029).rotation.z=.378,$(L,.386,.438,0,.108,.076,.338,D,.022);for(let S of[-1,1])$(L,.5,.215,S*.106,.015,.034,.065,pA,.005);$(L,.457,.386,0,.011,.035,.179,le(16755795),.004).rotation.z=.379}if(z===0){for(let S of[-.067,.067])ot(ft(L,[-.17,.497,S],[.154,.616,S],.011,Pt)),ot(ft(L,[.154,.616,S],[-.059,.732,S],.012,Pt));BA(L,[[-.17,.497,0],[.154,.616,0],[-.059,.732,0]]),WA(L,[-.059,.73,-.147],[-.059,.73,.147],.013,Pt)}if(z<2){let S=bt(H.root);N(S,(z+.5)*.821,!0);for(let U=-1;U<=1;U++)$(S,.029*U,.279,0,.039,.378,.327,U===0?Pt:Wt,.012)}}H.drive(0)}let vt=le(2695213,3750208),pt=le(1709346,2500137),pe=le(16037719,12565686),ee=le(16761761,16316663);function se(b,H,D,T,N,z=!1,C=!1){let L=[],m=[];for(let U=0;U<H.length;U++)for(let W=0;W<=D;W++)if(L.push(...N(H[U],W/D,U)),W&&U){let X=U*(D+1)+W,B=X-D-2,K=B+1,ie=X-1;z?m.push(B,ie,K,K,ie,X):m.push(B,K,ie,K,X,ie)}let S=new Jt;S.setAttribute("position",new Bt(L,3)),S.setIndex(m),C&&(S=S.toNonIndexed()),S.computeVertexNormals(),Vt(b,S,T,0,0,0)}function ze(b,H,D,T,N=.008){let z=new jt(H.map(([C,L])=>new Fe(C,L)));return Vt(b,new nA(z,{depth:N,bevelEnabled:!1}),D,0,0,T)}function tt(b,H,D,T=!1){se(b,H,T?14:32,D,([N,z,C,L=0],m)=>[Math.sin(2*Oe*m)*z,N,Math.cos(2*Oe*m)*C+L],!1,T)}function De(b,H){$e(b,0,-.08,-.117,.281,.262,.169,vt,24);for(let N of[-1,1])$e(b,.214*N,-.167,-.094,.085,.161,.127,vt,20).rotation.z=N*.238,H!==1&&($e(b,.238*N,-.261,-.089,.105,.047,.116,vt,16).rotation.z=-N*.046);let D=H===2,T=H===1;for(let N of[-1,1]){let m=function([U,W,X,B],K,ie){let ae=B+(N*Oe-B)*K,Ee=Math.sin(K*Oe),Ge=T?0:Math.max(0,1-Math.abs(ie-13)/3);return[W*Math.sin(ae)-.033*Math.max(0,1-ie/7)*(1-K),U+(z?.009:0)*Math.sin(K*Oe)*Math.max(0,1-ie/8)+Ge*(.023*Math.cos(K*16)+.047*(1-K)),-.037+X*Math.cos(ae)+Ge*(.042*Ee+.012*Math.sin(K*18))]},z=N===1,C=T?-.13:-.264,L=[[.354,.003,.003,C],[.347,.081,.095,C],[.322,.164,.169,C],[.275,.229,.222,C],[.223,.267,.265,C],[.193,.285,.284,z?.021:-.523],[.151,.302,.292,z?.445:-.799],[.104,.311,.292,z?.768:-.98],[.033,.314,.301,z?.927:-1.18],[-.051,.309,.29,z?1.05:-1.28],[-.146,.306,.284,z?1.13:-1.3],[-.22,T?.281:.318,.276,z?1.19:-1.31],[-.271,T?.226:.34,.259,z?1.243:-1.312],[-.302,T?.154:D?.405:.374,.25,z?1.41:-1.4],[-.328,T?.145:.257,.234,z?1.56:-1.53],[-.313,.175,.162,z?1.67:-1.69],[-.204,.188,.15,z?1.66:-1.66],[-.08,.209,.21,z?1.17:-1.41],[.125,.217,.207,z?.77:-.943],[.167,.211,.211,C],[.223,.031,.045,C]];se(b,L,D?10:28,vt,m,N===1,D),se(b,L.slice(4,16),1,vt,(U,W,X)=>{let B=m(U,0,X+4);return W&&(B[0]*=.697,B[1]-=.017,B[2]-=.088),B},N===-1);for(let U=0;U<(T?1:3);U++){let W=L.slice(1,14).map((X,B)=>{let K=m(X,.055+U*.108+.035*Math.sin(B*.46+U),B+1);return[K[0]*1.005,K[1]+.001,K[2]*1.007]});ot(kt(b,W,D?.0036:.0026,le(U%2?4338759:5258568,4737356),18))}}}function ht(b,H,D){let T=H===1,N=H===2,z=D==="clara",C=D==="guest",L=z?ee:le(C?14786168:16764077,15527147),m=C?pt:le(5715013,5525847);if(tt(b,T?[[-.221,.003,.003,.028],[-.217,.095,.108,.024],[-.191,.168,.17,.021],[-.154,.216,.209,.014],[-.086,.251,.232,.008],[0,.267,.245],[.081,.26,.233],[.188,.221,.192],[.26,.164,.122],[.29,.02,.02]]:[[-.252,.005,.005,.037],[-.234,.089,.096,.033],[-.201,.142,.159,.022],[-.142,.2,.194,.017],[-.074,.237,.226,.009],[0,.25,.242],[.092,.242,.224,.004],[.16,.229,.206,.005],[.224,.184,.148],[.272,.12,.1],[.28,.01,.01]],L,N),z)De(b,H);else if($e(b,0,.077,-.093,.286,.291,.24,m,18),C){for(let B=-2;B<=2;B++)$e(b,B*.092,.219-.03*Math.abs(B),.119,.109,.104+.018*Math.sin(B*8),.12,m);for(let B of[-1,1])$e(b,B*.228,.111,.057,.049,.117,.083,m)}else{for(let B of[-1,1])$e(b,B*.222,-.115,-.057,.144,.484,.153,m,20).rotation.z=B*.147,$e(b,B*.148,.208,.124,.146,.077,.127,m,18).rotation.z=-B*.54;$e(b,0,-.196,-.204,.31,.43,.122,m)}for(let B of[-1,1]){$e(b,.245*B,-.064,.008,.045,.073,.041,L,12),z&&B<0&&($e(b,.255*B,-.114,.032,.018,.02,.021,pe,10),T||$e(b,.258*B,-.145,.033,.018,.023,.018,iA,10));let K=Je(b,B*.107,.001,.215,B*.436);if(T?kt(K,[[-.029,-.008,.007],[-.019,.01,.009],[.001,.015,.009],[.021,.009,.009],[.029,-.008,.007]],.0075,pt,9):($e(K,0,.001,.005,N?.013:.018,N?.029:.024,.012,pt,14),N||($e(K,-.004,.011,.016,.005,.005,.003,at,8),kt(K,[[-.022*B,.006,.006],[.004*B,.022,.009],[.026*B,.016,.006],[.034*B,.021,.006]],.004,pt,7))),kt(K,[[-.037*B,.104,-.013],[0,.115,-.016],[.033*B,.105,-.022]],.0065,z?vt:m,7),$e(b,.154*B,-.085,T?.194:.175,T?.052:.038,.017,.009,le(16746362,15523803),12).rotation.y=.68*B,z){let ie=Je(b,.111*B,-.004,.252,.16*B),ae=T?.098:.092;ot(Vt(ie,new mi(ae,N?.013:T?.0085:.0064,7,42),N?le(7616819,4473924):pt,0,0,0)),BA(ie,Array.from({length:33},(Ee,Ge)=>[ae*Math.cos(Oe*Ge/16),ae*Math.sin(Oe*Ge/16),0])),$e(ie,.097*B,.007,0,.009,.007,.009,pe,8),kt(b,[[.207*B,.002,.237],[.24*B,.009,.157],[.273*B,.017,.061],[.27*B,-.012,-.006]],.006,pe,9)}}z&&kt(b,[[-.02,.009,.27],[0,.018,.272],[.02,.009,.27]],.006,pe,7),$e(b,0,-.055,.232,.018,.015,.017,L,10);let U=le(7086641,6572359),W=T?-.104:-.122,X=T?.234:.219;kt(b,[[-.048,W,X-.005],[-.021,W-.013,X-.002],[.005,W-.015,X-.002],[.031,W-.009,X],[.049,W+.004,X-.005]],T?.007:.006,U,12)}function St(b,H){kt(b,Array.from({length:25},(D,T)=>[.341*Math.cos(Oe*T/24),.006+.391*Math.sin(Oe*T/24),-.03]),.024,Pt,26);for(let D of[-1,1])$e(b,.314*D,-.011,-.005,.077,.128,.122,pt,14),Ce(b,.369*D,-.005,-.005,.103,.051,H,.092,24).rotation.z=-D*Oe/2,Ce(b,.399*D,-.004,-.005,.061,.012,pe,.061,20).rotation.z=-D*Oe/2}function k(b,H,D,T,N=!1,z=0,C="clara",L=!1,m=!1){let S=Je(b,H,0,D,z),U=C==="clara",W=[];if(!N&&!m){Ce(S,0,.37,0,.265,.092,Qe,.265,24);for(let ae of[-1,1])for(let Ee of[-1,1])ft(S,[ae*.17,0,Ee*.17],[ae*.119,.344,Ee*.119],.021,Se)}for(let ae of[-1,1]){let Ee=ae*.105,Ge=N?0:.289;ft(S,[Ee,.479,0],[Ee,.402,Ge],.087,Pt),$e(S,Ee,.402,Ge,.08,.081,.081,Pt,11),ft(S,[Ee,.402,Ge],[Ee,.11,Ge],.065,Pt),$e(S,Ee,.069,Ge+.052,.083,.07,.149,vt,10)}let B=bt(S,0,N?.051:0,0),K=[-1,1].map(ae=>bt(B,ae*.192,.813,0)),ie=bt(B,0,1.162,.021,0);for(let ae of U?[0,1,2]:[0]){let Ee=[],Ge=(Me,...Re)=>{let xe=bt(Me,...Re);return xe.visible=ae===0,Ee.push(xe),xe},J=Ge(B),be=ae===1,He=ae===2,Ae=U?He?le(2440035,3488074):le(16774887,16316405):le(T,12237756),ge=le(2895938,3619394);if(tt(J,[[.42,.198,.144],[.489,.195,.151],[.636,.192,.148],[.774,.233,.162],[.832,.219,.142],[.877,.138,.104],[.898,.075,.074],[.898,0,0]],Ae,He),Ce(J,0,.929,0,.077,.175,U?ee:Xe),U&&ae===0){for(let Me of[-1,1]){let Re=ze(J,[[.004*Me,.867],[Me*.063,.807],[Me*.121,.877],[Me*.082,.939]],at,.102);Re.rotation.x=-.619,Re.position.z=.575,Re.position.y=.112}ze(J,[[-.037,.864],[.037,.864],[.02,.808],[.049,.548],[0,.492],[-.049,.548],[-.02,.808]],pt,.161);for(let Me=-3;Me<=3;Me++)Me&&kt(J,[[.053*Me,.48,.158-Me*Me*.006],[.054*Me,.63,.149-Me*Me*.005],[.055*Me,.78,.165-Me*Me*.0055]],.0018,le(14014956,14540253),7)}if(be){Ce(J,0,.871,0,.167,.051,ge,.114),$(J,0,.656,.161,.033,.412,.022,ge);for(let Me=0;Me<4;Me++)$e(J,0,.524+Me*.095,.18,.015,.015,.009,pe,9)}if(He){kt(J,[[-.099,.891,.053],[-.062,.828,.137],[0,.782,.169],[.066,.827,.138],[.099,.892,.058]],.005,pe,14),$e(J,0,.767,.173,.014,.022,.009,pe,10);for(let Me=0;Me<4;Me++)for(let Re=-1;Re<=1;Re++){let xe=Re*.83+(Me%2?.31:-.127),st=Je(J,Math.sin(xe)*.206,.502+Me*.073,Math.cos(xe)*.161,xe);for(let et=0;et<5;et++)$e(st,.017*Math.sin(et*1.257),.017*Math.cos(et*1.257),0,.01,.013,.009,iA,7).rotation.z=-et*1.257;$e(st,0,0,.005,.011,.01,.01,pe,7)}}if(N){$(J,0,.68,-.208,.39,.45,.191,le(T,rA),.062);for(let Me of[-1,1])ft(J,[Me*.14,.582,.131],[Me*.161,.874,.017],.019,Se)}let ve=Ge(ie,0,be?.039:He?.034:0,0),me=be?1.216:He?.861:U?1:.953;ve.scale.setScalar(me),ht(ve,ae,C),L&&St(ve,le(T,Wt));for(let[Me,Re]of[-1,1].entries()){if(m){let ut=Je(J,Re*.193,.815,0),dt=ae===0&&Re===1,rt=ae===0?[Re*(dt?.17:.095),-.284,.135]:[Re*.083,-.256,.113],_e=dt?[.012,.226,.305]:ae===0?[Re*.054,-.621,.144]:[Re*(ae===1?-.071:-.008),-.043,.294],I=be?.09:.072;$e(ut,0,0,0,I,I,I,Ae),ft(ut,[0,0,0],rt,I,Ae,16),$e(ut,...rt,I,I,I,Ae),ft(ut,rt,_e,I*.8,Ae,16),$e(ut,..._e,.057,dt?.079:.054,.056,ee,16),dt&&(ft(ut,[.009,.251,.319],[-.028,.342,.246],.021,ee,12),$e(ut,-.028,.342,.246,.021,.021,.021,ee,12),ft(ut,[.034,.159,.284],[.022,.195,.297],.066,at));continue}let xe=Ge(K[Me]),st=[Re*.078,-.098,.252],et=[-Re*.069,N?.071:L?-.034:-.016,N?.456:L?.51:.519],At=be?.091:He?.064:.075;$e(xe,0,0,0,At,At,At,Ae,10),ft(xe,[0,0,0],st,At,Ae,12),$e(xe,...st,At,At,At,Ae,10),ft(xe,st,et,At*.82,Ae,12),be&&ft(xe,[et[0]+.018*Re,et[1]-.014,et[2]-.044],et,At*.86,ge,12),$e(xe,...et,.06,.053,.064,U?ee:Xe,10)}if(m&&be)Ce(J,0,.778,.324,.109,.175,le(4497041,rA),.121,32),Ce(J,0,.867,.324,.109,.005,vt,.109,32),Vt(J,new mi(.057,.014,8,20),le(4497041,rA),-.126,.78,.319),$e(J,0,.788,.445,.03,.031,.007,at,12);else if(m&&He){let Me=Je(J,0,.771,.317,.1);$(Me,0,0,0,.358,.192,.129,Pt,.019),$(Me,0,.059,0,.361,.047,.135,rA,.013),$(Me,.029,.104,0,.142,.043,.108,pt,.008);for(let[Re,xe,st]of[[.069,.081,pt],[.103,.071,Wt],[.121,.062,pt],[.13,.046,4618122]])Ce(Me,.023,.003,Re,xe,.03,st,xe,24).rotation.x=Oe/2;$e(Me,-.091,.057,.071,.015,.015,.01,sA)}W.push(Ee)}return U&&e.push(W),(ae,Ee)=>{ie.rotation.x=m?-.027:L?-.022+.058*ae*Math.sin(Ee*3+H*6):N?-.025:.056+ae*(.074+.035*Math.sin(Ee*4)),ie.rotation.y=m?-.169:L?(H?-.16*Math.sign(H):.29)+ae*(H?.15:.54)*Math.sin(Ee*1.49+H*5):N?-.195:-z*.4+.093*ae,ie.rotation.z=m?.046:L?.047*Math.sin(H*3.3+1.08):.027,K[0].rotation.x=ae*(N?-.25:L?-.25-.2*Math.cos(Ee*3+H*6):-.145+.095*Math.sin(Ee*4.8)),K[1].rotation.x=-ae*(N?.25:.039)}}function Pe(b,H,D,T,N,z,C,L,m,S){let U=s(b,H,D,C,L,L,[0,m,0],S,b);U.footprint=[T,N];let W=-.3,X=b==="photography"?.066:0;gA(PA(U.root,ei(T,N,z),.458+X,0,W-.458,0,at,0));for(let B=0;B<4;B++){let K=1-B*.038;ot(PA(U.root,ei(T*K,N*K,z),.11,0,W-.126-B*.145,0,_h(mc[b],B,3),.015))}return U.table=Je(U.root,0,W,0),U}let Qe=le(13998704,13947342),oe=le(16768941,15526632),ye=le(6503220,5592666),Xe=le(16759443,15657701),Se=le(16757573,12369087);function Ue(b,H,D,T,N=1){let z=Je(b,H,D,T);z.scale.setScalar(N),Ce(z,0,.111,0,.117,.222,le(15239526,rA),.155),Ce(z,0,.218,0,.169,.052,le(16426872),.169),Ce(z,0,.244,0,.132,.014,ye);for(let C=0;C<9;C++){let L=Je(z,0,.211,0,C*2.399),m=le([5342839,8825449,4102531][C%3],C%3?11845313:10331044),S=C%4*.055;ft(L,[0,0,0],[S,.24,0],.012,m),$e(L,S,.21+S*.5,0,.068,.207,.029,m).rotation.z=-S*5}}function Mt(b,H,D,T,N=1){let z=Je(b,H,D,T);z.scale.setScalar(N),Ce(z,0,.022,0,.121,.044,Se),ft(z,[0,0,0],[-.077,.429,0],.019,Pt),ft(z,[-.077,.429,0],[.238,.623,0],.019,Pt),$e(z,-.077,.429,0,.041,.041,.041,Se);let C=Je(z,.268,.554,0);C.rotation.z=.435,Ce(C,0,0,0,.153,.163,le(4355960,Wt),.068,28),$e(C,0,-.08,0,.093,.051,.093,pA)}function gt(b,H,D,T){let N=Je(b,0,0,.012,H);gA($(N,0,.026,0,2.165,.049,1.757,at,.008));for(let U=0;U<10;U++)ot($(N,0,.026,(U-4.5)*.176,2.165,.049,.171,U%2?oe:le(16771010,Dt),.005));let z=Je(N,0,.052,0),C=T?1:-1,L=le(D,16185076);$(z,0,.856,-.842,2.191,1.732,.083,L,.016),$(z,C*1.053,.767,-.175,.093,1.548,1.357,L,.015),$(z,C*1.053,1.537,-.175,.106,.056,1.392,oe),$(z,0,1.726,-.842,2.21,.051,.102,oe);let m=Je(z,C*.387,.544,-.789),S=(U,W,X)=>{let B=new jt;return B.moveTo(-U,0),B.lineTo(U,0),B.lineTo(U,.551),B.absarc(0,.551,U,0,Oe,!1),B.closePath(),Vt(m,new nA(B,{depth:.022,bevelEnabled:!1,curveSegments:18}),X,0,0,W)};S(.507,0,at),S(.453,.023,le(10342364,13555932)),$(m,0,.51,.055,.034,1.023,.035),$(m,0,.54,.056,.953,.042,.038),$(m,0,0,.062,1.08,.071,.183,at,.01);for(let U of[-1,1])ft(m,[0,.551,.056],[U*.325,.875,.056],.015,at);return z}function R(b,H,D,T){let N=Je(b,H,0,D);for(let z of[-1,1])for(let C of[-1,1])$(N,z*(T/2-.058),.331,C*.243,.066,.659,.065,Qe,.008);$(N,0,.661,0,T,.08,.63,Qe,.021),$(N,0,.558,.193,T-.073,.127,.18,oe,.01);for(let z of[-1,1])$e(N,z*T*.244,.551,.292,.031,.019,.019,Se);return Je(N,0,.707,0)}let v=Pe("jewelry",11.66,4.92,1.625,1.409,1.75,"Jewelry studio","Making by hand",1.69,Es);{let b=gt(v.table,-.39,16764624,!1);$(b,.623,.575,-.639,.673,1.15,.305,oe,.011);for(let L of[.25,.51,.78,1.05])$(b,.623,L,-.483,.622,.205,.042,Qe,.009),$(b,.623,L,-.449,.126,.025,.05,Se,.01);Ue(b,.632,1.144,-.594,.819),Ue(b,-.829,0,.678,.836);let H=k(b,.002,-.213,15102808),D=R(b,.051,.375,1.66);Mt(D,-.671,0,-.154,.861),$(D,-.032,.011,-.01,.777,.015,.482,le(9354684,Dt),.009);let T=bt(D,-.059,.039,-.033);for(let L=0;L<=22;L++){let m=L*Oe/22;$e(T,.246*Math.cos(m),.008,.236*Math.sin(m)-.089,.021,.021,.021,L%3?at:Se)}$e(T,0,.014,.187,.039,.019,.051,le(16745569,rA));let N=Je(D,.543,.009,.038,-.153);Ce(N,0,.043,0,.132,.066,le(4356482,Wt),.137),Ce(N,0,.188,0,.083,.247,le(4356482,Wt),.161),$e(N,0,.29,0,.162,.076,.138,le(4356482,Wt)),Ce(N,0,.365,0,.081,.107,le(4356482,Wt)),kt(N,[[-.08,.369,-.003],[-.126,.302,.102],[0,.169,.12],[.126,.302,.102],[.08,.369,-.003]],.008,Se),$e(N,0,.142,.127,.024,.033,.015,Se);for(let L=0;L<3;L++)Ce(D,-.624+L*.103,.048,.171,.047,.092,le([sA,Is,pA][L],rA));let z=vc(N,0,.184,.184,.203),C=vc(T,0,.096,.235,.181);v.action=[H,L=>T.rotation.x=.48*L],v.life=(L,m)=>{z(L,m*2%1/.46),C(L,(m*2+.57)%1/.42)}}let te=Pe("reading",-6.54,-5.1,1.596,1.435,3.175,"Reading & writing","Books and papers",1.64,ys);{let b=gt(te.table,.427,15063021,!0),H=Je(b,-.562,.01,-.625);for(let C of[-1,1])$(H,C*.409,.808,0,.062,1.61,.305,Qe);for(let C=0;C<5;C++){$(H,0,.032+.385*C,0,.873,.048,.318,oe);for(let L=0;L<6&&C<4;L++){let m=.194+.1*Math.abs(Math.sin(L*4.35+C*2.659)),S=-.311+.118*L,U=.061+.385*C+m/2,W=[9023420,6577035,14647146,16303477,3043192,9548451][(L+C*5)%6];$(H,S,U,.036,.109,m,.183,le(W,[11251378,13882841,9869980][(L+C)%3]),.007);for(let X of[1,-1])ot($(H,S,U+X*m*.332,.129,.103,.012,.008,oe))}}let D=k(b,.124,-.11,6715308),T=R(b,.018,.448,1.667);Mt(T,-.701,.005,-.141,.817);for(let C=0;C<3;C++){let L=Je(T,-.414,.044+C*.075,.037,C*.16);$(L,0,0,0,.302,.074,.308,le([sA,Is,pA][C],rA),.008),$(L,.009,0,.009,.293,.049,.297,iA)}$(T,.133,.014,.03,.531,.027,.318,Dt,.009);let N=bt(T,.133,.018,.178);$(N,0,.181,0,.531,.358,.032,le(9739452,rA),.018),$e(N,0,.184,.018,.044,.044,.011,at),$(T,.617,.008,.06,.285,.012,.358,iA).rotation.y=.163;for(let C=0;C<6;C++)$(T,.617,.017,C*.044-.063,.179,.005,.007,Wt);ft(T,[.436,.022,-.096],[.532,.022,.182],.012,sA),Ce(T,.595,.084,-.177,.091,.168,le(TA)),Ce(T,.595,.169,-.177,.078,.003,ye),Ue(b,.824,0,.721,.86);let z=[0,1].map(C=>{let L=Qr(T),m=Array.from({length:13},(S,U)=>{let W=U/12;return[.058*Math.sin($n*W),.374*W,.015*Math.cos($n*W)]});return kt(L,m,.025,iA,22),(S,U)=>{let W=(U*3+C*.5)%1;L.visible=S>.01,L.scale.setScalar(.001+S*Math.sin(Oe*W)**.71),L.position.set(.573+C*.071+.065*W,.174+.516*W,-.177),L.rotation.y=C*Oe+.67*W}});te.action=[D,C=>N.rotation.x=.124+.239*C],te.life=(C,L)=>{for(let m of z)m(C,L)}}let he=Pe("photography",3.23,-11.91,3.61,2.36,2.19,"Travel & photography","Five places, one camera",1.78,TA);{let B=function(Ae,ge,ve,me,Me,Re,xe,st,et){let At=s(Ae,0,0,xe,st,st,[ge,ve+Re,me],et,"photography"),ut=bt(At.root,ge,ve,me,Me);return At.stage=[ge,ve,me,Re],At.action=[dt=>ut.position.y=ve+.083*dt],{it:At,g:ut}},K=function(Ae,ge){let ve=ge?3.127:2.398,me=ge?1.226:1.451,Me=gA(Je(Ae)),Re=(st,et,At,ut,dt,rt,_e)=>{let I=mA(et,At,et),G=mA(ut,dt,ut),j=G.clone().sub(I);Ce(st,...I.lerp(G,.5).toArray(),rt,j.length(),at,_e,4).quaternion.setFromUnitVectors(mA(0,1,0),j.normalize())};for(let st=0;st<4;st++){let et=Je(Me,0,0,0,st*Oe/2);ge?(Re(et,.584,.048,.335,.639,.162,.124),Re(et,.329,.626,.183,me,.123,.087),kt(et,[[-.46,.216,.54],[-.316,.442,.457],[0,.541,.401],[.316,.442,.457],[.46,.216,.54]],.039,at,24)):(Re(et,.551,.028,.284,.574,.123,.078),Re(et,.284,.568,.121,me,.078,.053))}ge&&$(Me,0,.654,0,.95,.118,.95);let xe=ge?.58:.57;$(Me,0,me,0,xe,ge?.121:.197,xe),Ce(Me,0,(me+ve)/2,0,ge?.266:.202,ve-me,at,.077,4).rotation.y=Oe/4,Ce(Me,0,ve,0,.142,.146,at,.119,16),Ce(Me,0,(ve+(ge?3.541:3.285))/2,0,.05,(ge?3.541:3.285)-ve,at,.013)},ie=function(Ae,ge,ve,me,Me,Re,xe,st=!0){for(let et=0;et<4;et++){let At=Je(Ae,0,0,0,et*Oe/2);ft(At,[-ve,ge,ve],[-Me,me,Me],Re,xe,7),ft(At,[-Me,me,Me],[Me,me,Me],Re*.78,xe,7),st&&(ft(At,[-ve,ge,ve],[Me,me,Me],Re*.565,xe,5),ft(At,[ve,ge,ve],[-Me,me,Me],Re*.565,xe,5))}},ae=function(Ae,ge,ve,me,Me,Re,xe=Me){$(Ae,0,ge,0,ve*1.87,me,ve*1.87,Re);for(let st of[-1,1])$(Ae,0,ge+st*me*.509,0,ve*2.01,.033,ve*2.01,xe,.005);for(let st=0;st<4;st++){let et=Je(Ae,0,0,0,st*Oe/2);for(let At=-3;At<=3;At++)$(et,At*ve*.305,ge,ve*.941,.015,me,.013,Me)}},b=he.table,H=le(2374994,6846339),D=le(4286585,9608357),T=le(10147521,15265518),N=le(16772553,16777215),z=le(16761397,15657437),C=le(12940363,12497839),L=le(10048324,10654864),m=le(15942960,11119017),S=le(8754586,13421772),U=le(7850982,14213604),W=2*Oe,X=(Ae,ge,ve,me,Me,Re,xe,st,et=1)=>PA(Ae,ei(me,Me,et),xe,ge,Re,ve,st,.009);ot(X(b,0,0,3.481,2.234,.005,.055,U,2.19)),X(b,-.24,-.05,3.146,1.977,.069,.066,T,2.38),X(b,-.14,-.59,2.798,1.316,.14,.076,N,2.29),X(b,-2.028,.719,1.35,1.122,.126,.067,N,.49),X(b,2.069,.717,1.143,1.128,.105,.055,T,.96),X(b,-.07,1.162,1.321,1.006,.081,.079,N,.11);for(let Ae of[-1,1]){let ge=Je(b,Ae*.956,.159,.907,-Ae*1.06);for(let ve=0;ve<6;ve++)$(ge,Math.sin(ve*1.6)*.027,.002,(ve-2.5)*.18,.29,.035,.149,iA,.016).rotation.y=.13*Math.sin(ve)}{let{g:Ae}=B("paris",-1.387,.228,-1.123,.199,3.5,"Eiffel Tower","Paris",15639673);Ae.scale.setScalar(.98),ot(Ae),K(Ae,!0);let ge=[[.061,.591,.112],[.344,.452,.091],[.635,.344,.082],[.907,.254,.064],[1.21,.179,.052]];for(let me=0;me<4;me++){let Me=Je(Ae,0,0,0,me*Oe/2);$(Me,.591,.041,.591,.299,.082,.299,N,.017);for(let xe=1;xe<ge.length;xe++){let[st,et,At]=ge[xe-1],[ut,dt,rt]=ge[xe];for(let _e of[-1,1]){for(let I of[-1,1])ft(Me,[et+_e*At,st,et+I*At],[dt+_e*rt,ut,dt+I*rt],.021,L,7);ft(Me,[et+_e*At,st,et+At],[dt-_e*rt,ut,dt+rt],.014,C,6),ft(Me,[et+At,st,et+_e*At],[dt+rt,ut,dt-_e*rt],.014,C,6)}$(Me,dt,ut,dt,2*rt+.027,.037,2*rt+.027,C)}let Re=xe=>[.482*xe,.548-.372*(1-Math.sqrt(1-xe*xe)),.397+.153*xe*xe];kt(Me,Array.from({length:25},(xe,st)=>Re(Math.sin((st/24-.5)*Oe))),.032,L);for(let xe=-4;xe<=4;xe++)ft(Me,Re(xe*.208),[xe*.091,.607,.411],.013,C);for(let xe of[-1,1])ft(Me,[xe*.294,.717,.342],[0,1.166,.217],.015,C)}ae(Ae,.656,.467,.102,L,H,C),ae(Ae,1.237,.287,.098,L,C,L);let ve=.192;for(let me=1;me<=11;me++){let Me=.049+.143*Math.pow(1-me/11,2.05);ie(Ae,1.288+(me-1)*.166,ve,1.288+me*.166,Me,.017,L),ve=Me}ae(Ae,3.141,.115,.081,L,H,C),Ce(Ae,0,3.228,0,.081,.109,L,.054,10),Ce(Ae,0,3.405,0,.022,.281,L,.011,9),$e(Ae,0,3.548,0,.024,.024,.024,Se,8)}{let{g:Ae}=B("tokyo",1.398,.227,-1.057,-.31,3.535,"Tokyo Tower","Tokyo",16744550);Ae.scale.y=1.068,ot(Ae),K(Ae,!1);let ge=le(16776692,at),ve=[[.06,.567],[.307,.41],[.547,.299],[.792,.227],[1.046,.177],[1.268,.147],[1.47,.122],[1.68,.108],[1.87,.091],[2.061,.08],[2.25,.065],[2.428,.056]];for(let me=1;me<ve.length;me++){let[Me,Re]=ve[me-1],[xe,st]=ve[me],et=[3,4,8,9].includes(me)?ge:m;if(ie(Ae,Me,Re,xe,st,me<4?.038:me<7?.028:.022,et,me>=3),me<4)for(let At=0;At<4;At++){let ut=Je(Ae,0,0,0,At*Oe/2);me===1&&$(ut,Re,.044,Re,.244,.088,.244,Dt,.012);for(let dt of[1,-1])ft(ut,[dt*(Re-.123),Me,Re],[dt*(st-.069),xe,st],.021,et),ft(ut,[dt*Re,Me,Re],[dt*(st-.069),xe,st],.016,et);me===2&&kt(ut,[[-.382,.267,.407],[-.27,.421,.355],[0,.491,.307],[.27,.421,.355],[.382,.267,.407]],.025,m,14)}}$(Ae,0,.148,0,.718,.291,.714,ge,.015),$(Ae,0,.22,0,.731,.071,.722,H),$(Ae,0,.855,0,.111,1.11,.118,m),ae(Ae,1.464,.287,.184,m,H,ge),$(Ae,0,1.459,0,.555,.028,.555,m),Ce(Ae,0,2.439,0,.131,.162,ge,.131,14),Ce(Ae,0,2.423,0,.137,.082,H,.137,14);for(let me=0;me<8;me++)Ce(Ae,0,2.568+.095*me,0,.064-.0063*me,.096,me%2?ge:m,.058-.0063*me,12);$e(Ae,0,3.284,0,.022,.027,.022,m,8)}{let{g:Ae,it:ge}=B("nyc",.015,.225,-1.322,-.18,2.49,"Statue of Liberty","New York",8898487);Ae.scale.setScalar(.876);let ve=le(4431760,12174019),me=le(8572593,15002087),Me=le(2716774,10397866),Re=le(14924679,14802651),xe=(rt,_e,I,G,j)=>Ce(Ae,0,rt,0,I*.7071,_e,j,G*.7071,4).rotation.y=Oe/4,st=new jt(Array.from({length:22},(rt,_e)=>{let I=_e%2?.507:.681;return new Fe(I*Math.sin(_e*Oe/11),I*Math.cos(_e*Oe/11))}));PA(Ae,st,.112,0,0,0,Re,.009),xe(.17,.1,.794,.73,N),xe(.295,.18,.671,.61,Re),xe(.41,.051,.68,.68,N),xe(.614,.379,.62,.51,Re),xe(.798,.057,.627,.627,N),xe(.904,.164,.522,.522,Re),xe(1.001,.057,.651,.651,N),xe(1.072,.091,.494,.481,S);for(let rt=0;rt<4;rt++){let _e=Je(Ae,0,0,0,rt*Oe/2);for(let I=-1;I<=1;I++)$(_e,.145*I,.902,.261,.071,.117,.008,D);$(_e,0,.585,.292,.163,.248,.019,C).rotation.x=-.144}se(Ae,[[1.109,.23,.19,0],[1.21,.221,.177,-.016],[1.493,.182,.142,.011],[1.637,.145,.119,.007],[1.799,.172,.116,0],[1.914,.224,.109,0],[1.979,.107,.068,0],[1.99,0,0,0]],50,ve,([rt,_e,I,G],j)=>{let _=W*j,Z=1+.082*Math.sin(_*10+1.25*rt);return[G+Math.sin(_)*_e*Z,rt,Math.cos(_)*I*Z]},!1,!0);for(let rt=0;rt<4;rt++)kt(Ae,[[.173,1.944-.024*rt,.064],[-.002,1.838-.044*rt,.127],[-.154,1.79-.083*rt,.077]],.017,rt%2?Me:me,9);for(let rt=-1;rt<=1;rt++)kt(Ae,[[.163,1.693+.088*rt,.046],[-.039+.066*rt,1.38,.153],[-.093+.091*rt,1.12,.166]],.017,me,9);Ce(Ae,0,2.008,0,.065,.165,ve),$e(Ae,0,2.117,-.037,.145,.166,.133,Me),$e(Ae,0,2.103,.043,.117,.14,.109,me),$e(Ae,0,2.093,.147,.018,.028,.021,ve,9);for(let rt of[-1,1])ft(Ae,[rt*.035,2.124,.138],[rt*.073,2.13,.125],.009,Me,7);Ce(Ae,0,2.202,0,.164,.067,ve,.137,22),Ce(Ae,0,2.224,0,.164,.024,me,.158,22);for(let rt=-3;rt<=3;rt++){let _e=rt*.443,I=Je(Ae,0,2.129,0);I.rotation.z=_e,Ce(I,0,.225,-.004,.034,.219,me,0,6)}ft(Ae,[.164,1.901,0],[.247,1.57,.038],.091,ve,10);let At=Je(Ae,.23,1.754,.138,.33);At.rotation.z=-.378,$(At,0,.029,0,.199,.36,.082,Me,.009),$(At,0,.044,.044,.164,.291,.009,ve),ft(Ae,[.248,1.59,.048],[.18,1.626,.205],.066,me),$e(Ae,-.162,1.883,.015,.099,.106,.106,ve,11),ft(Ae,[-.168,1.89,.012],[-.327,2.071,.001],.096,ve),ft(Ae,[-.313,2.043,.001],[-.335,2.073,.001],.108,me),kt(Ae,[[-.356,2.044,.075],[-.252,1.913,.121],[-.128,1.861,.092]],.017,me,10),ft(Ae,[-.319,2.024,0],[-.407,2.36,.018],.057,me),$e(Ae,-.411,2.344,.021,.069,.079,.066,me);let ut=Je(Ae,-.42,2.346,.015);Ce(ut,0,.082,0,.032,.319,ve,.061,12),Ce(ut,0,.174,0,.128,.042,Me,.128,16),Ce(ut,0,.224,0,.069,.085,me,.093,14);let dt=bt(ut,0,.265,0);$e(dt,0,.053,0,.079,.101,.059,z,11),Ce(dt,.015,.144,0,.07,.171,Se,.002,8).rotation.z=-.342,ge.action.push((rt,_e)=>dt.scale.y=1+rt*(.16+.124*Math.sin(6*_e)))}{let{g:Ae}=B("rome",-2.026,.204,.763,.324,1.075,"Colosseum","Rome",16556407),ge=le(16768425,16316143),ve=le(14721136,14867158);Ae.scale.set(1.255,1.064,1.255*156/188),Ce(Ae,0,.031,0,1.034,.065,ve,1.034,52),Ce(Ae,0,.074,0,.937,.036,C,.932,52),Ce(Ae,0,.139,0,.74,.123,L,.74,44),Ce(Ae,0,.206,0,.377,.024,ve,.377,40);let me=ot(Je(Ae));gA(Ce(Ae,0,.254,0,.72,.132,at,.636,48));for(let _e=0;_e<7;_e++){let I=(_e-3)*.087;$(me,I,.238,0,.034,.049,.58*Math.sqrt(1-I*I/.106),ge)}for(let _e=0;_e<7;_e++){let I=.354+_e*.055,G=I+.055,j=.295+.043*_e;Ri(me,[[I,.116],[G,.116],[G,j],[I,j],[I,.116]],0,0,0,_e%2?ge:ve,48)}for(let _e=0;_e<12;_e++){let I=Je(me,0,0,0,W*_e/12);$(I,0,.435,.553,.031,.021,.478,N).rotation.x=-.664}let Me=gA(Je(Ae)),Re=18,xe=W/Re,st=(_e,I,G,j)=>{let _=[[.79,G],[.936,G],[.936,j],[.79,j],[.79,G]],Z=new cs(_.map(Ie=>new Fe(...Ie)),(I-_e)*5,(_e-.5)*xe,(I-_e)*xe);if(Vt(Me,Z,at,0,0,0),I-_e!==Re)for(let Ie of[_e,I]){let Ne=Je(Me,0,0,0,(Ie-.5)*xe);$(Ne,0,(j+G)/2,.862,.01,j-G,.146)}};st(0,Re,.063,.538),st(4,15,.538,.92);let et=(_e,I)=>[.942*Math.sin(_e),I,.942*Math.cos(_e)];for(let _e=0;_e<Re;_e++){let I=_e>=4&&_e<15;for(let G=0;G<(I?3:2);G++){let j=_e*xe,_=.088+G*.228,Z=Array.from({length:11},(Ie,Ne)=>et(j-.097*Math.cos(Oe*Ne/10),_+.072+.089*Math.sin(Oe*Ne/10)));BA(Me,[et(j-.097,_),...Z,et(j+.097,_)])}for(let G of I?[.3,.53,.76]:[.3])BA(Me,Array.from({length:6},(j,_)=>et((_e-.5+_/5)*xe,G)))}let At=24,ut=.923,dt=2*ut*Math.tan(Oe/At),rt=new jt;rt.moveTo(-dt/2,0),rt.lineTo(-.077,0),rt.lineTo(-.077,.102),rt.absarc(0,.102,.077,Oe,0,!0),rt.lineTo(.077,0),rt.lineTo(dt/2,0),rt.lineTo(dt/2,.214),rt.lineTo(-dt/2,.214),rt.closePath();for(let _e=0;_e<At;_e++){let I=ot(Je(Ae,0,.063,0,W*_e/At)),G=_e<5||_e>=21?2:_e===5||_e===20?3:4;for(let j=0;j<G;j++){let _=j*.236,Z=j%2?ge:ve;if(j<3)Vt(I,new nA(rt,{depth:.097,bevelEnabled:!1,curveSegments:5}),Z,0,_,ut-.079),ot(Ce(I,-dt/2,_+.106,ut+.016,.019,.212,ge,.019,7)),ot($(I,-dt/2,_+.178,ut+.015,.053,.023,.051,ge));else{if($(I,0,_+.109,ut-.034,dt,.221,.105,ge),_e%2)for(let Ie of[ut+.021,ut-.09])$(I,0,_+.139,Ie,.066,.092,.014,L);$(I,-dt/2,_+.103,ut+.018,.041,.216,.041,ve)}$(I,0,_+.223,ut-.033,dt+.02,.032,.159,ge)}G>=3&&($(I,0,.331,.794,.212,.517,.085,ve),$(I,0,.599,.784,.216,.031,.122,ge),Vt(I,new nA(rt,{depth:.061,bevelEnabled:!1,curveSegments:5}),ge,0,.526,.731).scale.set(.829,.836,1))}}{let{g:Ae}=B("beijing",2.105,.167,.71,-.194,1.54,"Temple of Heaven","Beijing",4816832),ge=le(15658737,at),ve=le(2315425,11254226),me=le(4159674,13226974),Me=le(1587566,8554388),Re=le(3246469,10268337),xe=le(16763731,iA),st=le(13121586,12566977),et=le(8858418,9405315),At=ot(Je(Ae)),ut=(G,j,_,Z,Ie)=>Ce(G,0,_,0,j,Z,Ie,j,64),dt=.068;for(let G=0;G<3;G++){let j=.963*[1,.8781838316722037,.7552602436323367][G],_=(G+1)*dt;ut(Ae,j,_-dt/2,dt,ge),ut(At,j+.012,_-.008,.017,iA);for(let Z=0;Z<4;Z++){let Ie=Je(At,0,_,0,Z*Oe/2),Ne=Math.asin(.127/j),Ze=(Oe/2-2*Ne)/8;for(let Ke=0;Ke<=8;Ke++){let Le=Ne+Ke*Ze,lt=Je(Ie,0,0,0,Le);if(Ce(lt,0,.035,j-.016,.012,.07,iA,.011,8),(Ke===0||Ke===8)&&$e(lt,0,.073,j-.016,.014,.016,.014,ge,8),Ke<8){let mt=Je(Ie,0,0,0,Le+Ze/2),Ye=(j-.016)*2*Math.sin(Ze/2),It=(j-.016)*Math.cos(Ze/2);$(mt,0,.024,It,Ye,.029,.011,ge),$(mt,0,.051,It,Ye,.01,.014,iA)}}let qe=Je(Ae,0,_-dt,0,Z*Oe/2);for(let Ke=0;Ke<4;Ke++)$(qe,0,(4-Ke)*dt/8,j+.012+Ke*.028,.237,(4-Ke)*dt/4,.029,ge);for(let Ke of[-.121,0,.121])$(qe,Ke,dt/2+.012,j+.05,Ke?.018:.056,.014,.143,Ke?iA:Dt).rotation.x=.53}}ut(Ae,.532,.223,.044,iA),ut(Ae,.449,.398,.324,et);let rt=W/12;for(let G=0;G<12;G++){let j=Je(At,0,0,0,G*rt);$(j,0,.388,.446,.211,.279,.021,st);for(let Z of[-1,1]){$(j,.045*Z,.411,.459,.078,.141,.009,et),$(j,.045*Z,.303,.459,.079,.059,.009,et);for(let Ie=-1;Ie<=1;Ie++)$(j,.045*Z+Ie*.019,.411,.465,.005,.135,.005,st),$(j,.045*Z,.411+.036*Ie,.465,.078,.005,.005,st);$e(j,.014*Z,.327,.466,.006,.006,.007,xe,8)}let _=Je(Ae,0,0,0,(G+.5)*rt);Ce(_,0,.392,.476,.022,.304,st,.02,10),ot(Ce(_,0,.265,.476,.03,.045,iA,.028,10))}let _e=[[.6,.608,.384,.12],[.854,.503,.291,.124],[1.117,.392,.043,.286]];for(let[G,[j,_,Z,Ie]]of _e.entries()){let Ne=[.472,.374,.28][G];ut(Ae,Ne,j-.071,.142,Re),ut(At,Ne+.009,j-.119,.015,xe),ut(At,Ne+.011,j-.042,.016,Me);for(let qe=0;qe<24;qe++){let Ke=Je(At,0,j,0,qe*W/24);$(Ke,0,-.067,Ne+.009,.022,.091,.025,qe%2?Me:st),$(Ke,0,-.041,Ne+.035,.047,.023,.087,Re),$(Ke,0,-.059,Ne+.055,.024,.013,.033,xe)}let Ze=Array.from({length:10},(qe,Ke)=>{let Le=Ke/9;return[_-(_-Z)*Le,Ie*(.21*Le+.79*Le*Le)]});Ri(Ae,[[0,-.047],[_-.04,-.042],[_,-.011],...Ze,[0,Ie]],0,j,0,ve,72),Ri(At,[[_-.036,-.044],[_+.003,-.016],[_+.003,-.003],[_,0]],0,j,0,Me,72),ut(At,_+.005,j,.009,me);for(let qe=0;qe<48;qe++){let Ke=qe*W/48,Le=Ze.map(([lt,mt])=>[lt*Math.sin(Ke),j+mt,lt*Math.cos(Ke)]);kt(At,Le,.0036,me,10)}}$(At,0,1.021,.328,.095,.139,.023,xe,.005),$(At,0,1.021,.345,.081,.126,.012,Me),[[[1,0,2,1],[0,2,3.6,2,2,4.8,0,6.5],[2,4.7,2,10],[2,5,3.7,6.6],[9.6,.4,5,1.6,5,5,4.7,8,3.7,10],[5,4,10,4],[8,4,8,10]],[[3,0,2,2,0,4.2],[2,2,9.7,2],[2.3,7.2,2.3,4.5,9,4.5],[0,7.2,10,7.2],[6,2,6,10]],[[0,10,.8,6,.8,.7,5,.7,5,2.7,.8,2.7],[1,4.7,5.3,4.7],[2.2,3.2,2.2,7],[4,3.2,4,7],[1,7,5.2,7],[2.5,8,1.4,10],[3.8,8,4.8,9.4],[5.6,4,6.5,2.8,6.5,.7,8.8,.7,8.8,3.4,10,3.4],[5.6,5,9.4,5,8.2,7.5,5.5,10],[6.1,5.5,7.6,8,10,10]]].forEach((G,j)=>{let _=(Z,Ie)=>[(Z-5)*.0035,1.078-j*.041-Ie*.00325,.352];for(let Z of G)for(let Ie=2;Ie<Z.length;Ie+=2)ft(At,_(Z[Ie-2],Z[Ie-1]),_(Z[Ie],Z[Ie+1]),.00134,xe,5)}),ut(Ae,.067,1.398,.027,xe),Ce(Ae,0,1.427,0,.055,.048,xe,.031,24),$e(Ae,0,1.47,0,.058,.054,.058,xe,22),Ce(Ae,0,1.526,0,.026,.052,xe,.004,16);for(let[G,j,_]of[[2.87,-.195,.7],[3.11,.108,.54]])yr(b,G,j,_,.109,1)}for(let[Ae,ge,ve,me]of[[-2.901,-.375,.625,.14],[-2.49,-.673,.627,.192],[-.659,.283,.45,.19],[.924,.109,.504,.208],[-.72,-.541,.418,.21],[.54,-.615,.374,.21]])yr(b,Ae,ge,ve,me,Ae<0?4:1);for(let[Ae,ge,ve]of[[-1.527,1.815,.084],[-1.318,1.69,.102],[1.232,1.472,.092],[1.094,1.554,.068],[3.066,.961,.084]]){let me=Vt(b,new os(ve),S,Ae,.115,ge);me.scale.y=.662}let Ee=Je(b,-.203,.171,1.023,.792);Ee.scale.setScalar(1.074);let Ge=k(Ee,0,0,3565994,!0),J=Je(Ee,0,0,.591);for(let Ae=0;Ae<3;Ae++){let ge=Ae*Oe*2/3,ve=[.346*Math.sin(ge),.019,.346*Math.cos(ge)];WA(J,[0,.869,0],ve,.018,Pt)}let be=bt(J,0,.913,0);Ce(be,0,-.026,0,.061,.149,Pt),$(be,0,.099,0,.391,.226,.161,Pt,.027),$(be,-.061,.231,0,.165,.058,.101,Pt,.014);for(let[Ae,ge,ve]of[[.093,.106,Wt],[.148,.097,Pt],[.19,.101,Wt],[.202,.087,3688544],[.206,.061,6723246]])Ce(be,0,.099,Ae,ge,.062,ve,ge,28).rotation.x=Oe/2;let He=vc(be,0,.099,.284,.205);he.action=[Ge,Ae=>be.rotation.x=-.145*Ae],he.life=(Ae,ge)=>He(Ae,(ge*2+.022)%1/.23)}let Te=s("balloon",-2.546,-3.626,"Up in the air","Travel & photography","",[0,2.93,0],sA,"photography");{let b=bt(Te.root),H=[15948630,16772549,16760628,16772549,4898483,16772549,16747362,16772549],D=le(13468753,12301485),T=le(9456949,9342863),N=[[.65,.208],[.76,.227],[.938,.346],[1.145,.527],[1.351,.674],[1.578,.768],[1.806,.813],[2.06,.789],[2.265,.691],[2.423,.516],[2.522,.296],[2.553,.116],[2.555,0]],z=16,C=ot(Je(b)),L=gA(Je(b)),m=new qA(N.map(([W,X])=>mA(W,X,0))).getPoints(72);Ri(L,m.map(({x:W,y:X})=>[1.03*X,W]),0,0,0,at,80);for(let W of[-.535,.535]){let X=m.slice(0,-1).map(({x:B,y:K})=>[Math.sin(W)*(K*1.03+.012),B,Math.cos(W)*(K*1.03+.012)]);BA(L,X)}for(let W=0;W<z;W++){let X=H[W%8],B=([K,ie],ae)=>{let Ee=(W+ae)*Oe*2/z,Ge=ie*(1+.052*Math.sin(ae*Oe));return[Ge*Math.sin(Ee),K,Ge*Math.cos(Ee)]};if(se(C,N,8,le(X,W%2?at:W%4?14935011:13092807),B),ot(kt(b,N.slice(0,-1).map(K=>B(K,0)),.0065,le(16772549,14540253),25)),W%2===0){let K=2*Oe*W/z,ie=(Ee,Ge)=>[Ee*Math.sin(K),Ge,Ee*Math.cos(K)];ft(W%4===0?C:b,ie(.178,.237),ie(.208,.669),.009,T,6),ft(C,ie(.208,.669),ie(.645,1.316),.007,T,5);let ae=Array.from({length:11},(Ee,Ge)=>{let J=Ge/10,be=K+J*Oe*4/z,He=1.31-.149*Math.sin(J*Oe),Ae=(.659-.109*Math.sin(J*Oe))*(1+.052*Math.abs(Math.sin(2*J*Oe)));return[Ae*Math.sin(be),He,Ae*Math.cos(be)]});kt(C,ae,.009,le(16431960,14737632),16),$e(C,...ae[0],.024,.024,.024,Se,8)}}Ce(b,0,2.555,0,.121,.022,Se,.112,32),Ce(b,0,.686,0,.213,.092,le(14707020,11184288),.239,32),Ce(b,0,.644,0,.219,.028,T,.223,32);let S=Je(b,0,0,0,.352);$(S,0,.133,0,.31,.259,.31,D,.034),$(S,0,.251,0,.369,.053,.369,T,.027),$(S,0,.277,0,.279,.008,.279,Pt,.004);for(let W=0;W<4;W++){let X=Je(S,0,0,0,W*Oe/2);ft(X,[.13,.251,.13],[.112,.482,.112],.012,Pt),$(X,0,.479,.112,.244,.022,.024,Pt);for(let B=0;B<4;B++)ot($(X,0,.045+.043*B,.155,.279,.01,.015,Se));$e(X,-.09,.168,.17,.049,.068,.045,oe,10),Ce(X,-.09,.226,.17,.023,.04,T)}Ce(b,0,.503,0,.077,.091,Pt,.079);let U=bt(b,0,.54,0);Ce(U,0,.08,0,.042,.16,Se,.009,10),Te.hits=[[Te.root,[[0,.08,0],[0,2.33,0]],.252],[Te.root,[[0,1.49,0],[0,1.878,0]],.721]],Te.life=(W,X)=>{let B=X*$n;b.position.x=.092*W*Math.sin(B),b.position.y=W*(.167-.152*Math.cos(2*B)),b.rotation.y=W*(.188+.157*Math.sin(B)),b.rotation.z=-.053+W*.044*Math.sin(B+.61),U.scale.y=1+W*(.224+.088*Math.sin(B*7))}}function we(b){function H(z,C,L,[m,S],[U,W],X,B){let K=s(z,m,S,"","","",[0,0,0],L.color,L.id);K.zone=L.id,K.landing=C,K.arrival=L;let ie=bt(K.root);return K.hits=[],K.place=()=>{let ae=L.root.position,Ee=K.root.position;B&&Ee.set(B.root.position.x+m,0,B.root.position.z+S);let Ge=ae.x+U-Ee.x,J=ae.z+W-Ee.z;K.root.rotation.y=-Math.atan2(J,Ge),ie.scale.x=Math.hypot(Ge,J)/X},{item:K,path:ie}}let D=le(4356482,9737364);function T(z,C,L,m,{count:S,rest:U,from:W,to:X,period:B,clearance:K,end:ie=1},ae){let{smoothstep:Ee,lerp:Ge}=kA,J=[],be=z.id==="passage"?.34:.25;z.hits.push([C,Array.from({length:S+1},(Re,xe)=>m(xe/S)),be]);let[He,Ae,ge]=m(U);z.hits.push([C,[[He,Ae,ge],[He,Ae+(z.id==="passage"?.83:.12),ge]],.36]);for(let Re=0;Re<S;Re++){let xe=(Re+.5)*ie/S,st=mA(...m(xe)),et=rt=>mA(...m(rt)).sub(st).toArray(),At=bt(C,...st.toArray()),ut=et(xe-.235*ie/S),dt=et(xe+.235*ie/S);WA(At,ut,dt,.016,D),J.push({u:xe,dash:At})}z.trip={craft:L,path:C,curve:m,marks:J,from:W,to:X,rest:U,period:B};let ve=Math.asin((2*U-W-X)/(X-W)),me=ve,Me=0;z.sail=(Re,xe,st)=>{st?(me=ve,Me=0):(Me=kA.damp(Me,Re?1:0,Re?14:8,xe),Re&&(me+=xe*2*Oe/B),!Re&&Me<.001&&(me=ve,Me=0));let et=Ge(U,Ge(W,X,.5+.5*Math.sin(me)),Me),[At,ut,dt]=m(et);L.position.set(At*C.scale.x,ut,dt);let rt=Ee(-Math.cos(me),-.39,.39);ae(et,Me,me,rt);for(let{dash:_e,u:I}of J){let G=I-et,j=G<0?K[0]:K[1],_=Ee(Math.abs(G),j-.026,j+.035);_e.visible=_>.012,_e.scale.setScalar(_)}return!st&&(Re||Me>0)}}function N(z,C,L,m,S){let U=new Jt;U.setAttribute("position",new Bt([...C,...L,...m,...C,...m,...L],3)),U.computeVertexNormals(),Vt(z,U,S,0,0,0)}{let X=function(K,ie,ae){let Ee=new jt(K.map(([Ge,J])=>new Fe(Ge,-J)));PA(m,Ee,.025,0,ae,0,ie,.009)},{item:z,path:C}=H("bookFlight","reading",he,[1.375,-.52],[-3.52,1.055],6.57,te),L=K=>[6.57*K,-.46+.736*Math.sin(Oe*K),-.118*Math.sin(Oe*K)],m=bt(z.root);z.hits.push([m,[[-.34,0,0],[.39,0,0]],.265]);let S=le(16774363),U=le(3906974,Dt),W=le(15751752,Dt);$e(m,0,0,0,.486,.072,.076,S,24),$e(m,.296,.049,0,.073,.02,.056,le(3355992,10790052));for(let K of[-1,1])X([[.161,0],[-.113,K*.466],[-.208,K*.456],[-.066,0]],U,-.003),X([[-.286,0],[-.433,K*.184],[-.495,K*.178],[-.409,0]],W,.015);let B=new jt;B.moveTo(-.294,.032),B.lineTo(-.444,.186),B.lineTo(-.498,.186),B.lineTo(-.439,.02),B.closePath(),Vt(m,new nA(B,{depth:.016,bevelEnabled:!1}),W,0,0,-.008),T(z,C,m,L,{count:17,rest:.461,from:.173,to:.827,period:7.6,clearance:[.098,.099]},(K,ie,ae,Ee)=>{let Ge=Oe*Math.cos(K*Oe)/(6.57*C.scale.x),J=Math.atan(.118*Ge)-Oe*Ee;m.rotation.set(-.18+.178*ie*Math.sin(ae),J,Math.atan(.736*Ge)*Math.cos(Ee*Oe),"YXZ")})}{let{item:z,path:C}=H("lakeFlight","to",he,[5.86,-5.1],[1.54,2.276],5.28),L=S=>[5.28*S,-.333-.205*S+.256*Math.sin(Oe*S),-.415*Math.sin(Oe*S)],m=bt(z.root);$e(m,0,0,0,.075,.075,.075,le(16077890,13027014),16),T(z,C,m,L,{count:10,rest:.515,from:.143,to:.89,period:5.5,clearance:[.064,.064]},(S,U)=>m.scale.setScalar(.85+.43*U))}{let{item:z,path:C}=H("passage","to",v,[8.35,-.37],[-1.41,.34],5.64),L=W=>[5.64*W,-.738,1.15*Math.sin(Oe*W)],m=bt(z.root);z.hits.push([m,[[-.23,.377,0],[.23,.377,0]],.43]);let S=new jt;S.moveTo(-.546,.216),S.lineTo(.606,.26),S.quadraticCurveTo(.407,.013,.294,.013),S.lineTo(-.302,.013),S.quadraticCurveTo(-.469,.026,-.546,.216);let U=new nA(S,{depth:.255,bevelSize:.014,bevelThickness:.011,bevelSegments:2});Vt(m,U,le(15292500,at),0,0,-.128),WA(m,[-.026,.222,0],[-.026,1.055,0],.019,Qe),N(m,[-.069,.996,0],[-.069,.334,0],[-.485,.334,.033],le(pA)),N(m,[.009,.874,0],[.009,.324,0],[.49,.341,-.039],le(TA)),N(m,[-.026,1.062,0],[-.026,.936,0],[-.256,1.012,0],le(sA));for(let W of[-1,1])ot(kt(m,[[-.68,.011,W*.306],[-.343,.018,W*.255],[.307,.016,W*.207]],.012,le(QA,Wt),10));T(z,C,m,L,{count:20,rest:.489,from:.326,to:.813,period:7.4,clearance:[.17,.102]},(W,X,B,K)=>{m.position.y+=X*.032*Math.sin(B*4);let ie=.72+.45*(W-.489)+Oe*K;m.rotation.set(0,kA.lerp(.72,ie,X),.03+X*.054*Math.sin(B*5),"YXZ")})}{let{item:z,path:C}=H("walkway","pit",b,[.823,3.765],[-1.31,-.298],4.31),L=(S,U=0,W=0)=>[4.31*S,.028-.301*S+.289*Math.sin(S*Oe)+W,.196*Math.sin(S*Oe)+U];z.hits.push([C,Array.from({length:17},(S,U)=>L(U/16,0,.083)),.216]);let m=le(13998704,15395562);for(let S=0;S<20;S++){let U=L(S/20),W=L((S+1)/20),X=$(C,(U[0]+W[0])/2,(U[1]+W[1])/2,(U[2]+W[2])/2,.227,.074,.356,S%2?oe:m);X.rotation.z=Math.atan2(W[1]-U[1],W[0]-U[0]),X.rotation.y=-Math.atan2(W[2]-U[2],W[0]-U[0])}for(let S of[-.154,.154]){let U=Array.from({length:17},(W,X)=>L(X/16,S,.208));ot(kt(C,U,.016,m,24)),BA(C,U);for(let W=0;W<=5;W++){let X=L(W/5,S,.028),B=L(W/5,S,.211);WA(C,X,B,.017,m)}}}{let{item:z,path:C}=H("letter","hk",te,[-8.79,1.62],[.24,1.18],5.59),L=W=>[5.59*W,1.18-1.4*W-.365*W*Math.sin(Oe*W),.7*Math.sin(Oe*W)],m=bt(z.root);z.hits.push([m,[[-.36,0,0],[.37,0,0]],.33]);let S=[.53,.06,0],U=[-.325,-.136,.013];for(let W of[-1,1]){let X=[-.26,.044,W*.056],B=[-.545,.15,W*.421];N(m,S,B,X,le(W<0?ys:iA,at)),N(m,S,X,U,le(8295354,rA))}T(z,C,m,L,{count:14,end:.872,rest:.435,from:.193,to:.637,period:5.2,clearance:[.152,.15]},(W,X,B,K)=>{let ie=-.408+.87*(W-.435)-Oe*K;m.position.y+=X*.047*Math.sin(B*3),m.rotation.set(-.22+X*.34*Math.sin(B),kA.lerp(-.408,ie,X),.194+X*(.085*Math.sin(B*2)-.38*K),"YXZ")})}}let nt=Pe("podcast",4.23,7.72,1.937,1.604,.651,"HCI Insiders","Podcast studio",2.088,16095608);{let b=Je(nt.table,0,0,0,-.043),H=le(11818560,10854041),D=le(3101285,6909296);gA(Ce(b,0,.046,0,1.45,.089,at,1.45,80)).scale.z=.9,ot(Ce(b,0,.026,0,1.47,.043,le(16770749,16053235),1.473,56)).scale.z=.904,ot(Ce(b,0,.059,0,1.396,.027,le(15565675,14606046),1.396,56)).scale.z=.903,ot(Ce(b,0,.079,0,1.345,.025,le(16770749,16053235),1.345,56)).scale.z=.9;let T=Je(b,0,.09,0);for(let B=-12;B<=12;B++){let K=B*.084,ie=Je(T,1.57*Math.sin(K),0,-1.327*Math.cos(K),-K),ae=2.201-.616*Math.pow(Math.abs(B)/12,2.6);ot($(ie,0,ae*.5,0,.129,ae,.112,le(B%2?8295354:5466244,B%2?15132390:13619151),.028)),B%2===0&&gA($(ie,0,ae*.5,0,.251,ae,.1,at,.012))}let N=bt(T,-.004,1.887,-.986);N.rotation.x=-.185,$(N,0,0,0,1.81,.361,.118,le(4207449,at),.048);for(let B of[-1,1])$(N,B*.532,0,-.132,.054,.135,.194,Pt,.009);let L={value:0},m=(B,K)=>{L.value=B*(.52+.48*Math.cos(K*4.1))};nt.mountLabel=()=>{let B=document.createElement("canvas");B.width=2048,B.height=416;let K=B.getContext("2d");K.fillStyle="black",K.fillRect(0,0,B.width,B.height),K.fillStyle="white",K.font='bold 273px "Helvetica Neue",Arial,sans-serif',K.textAlign="center";let ie=nt.name,ae=K.measureText(ie);K.translate(1107,208+(ae.actualBoundingBoxAscent-ae.actualBoundingBoxDescent)/2),K.scale(1586/ae.width,1),K.fillText(ie,0,0);let Ee=new Bn(B);Ee.anisotropy=4;let Ge=new $t({uniforms:{title:{value:Ee},light:L,amount:nt.shade},vertexShader:`varying vec2 panel;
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
      }`}),J=new Xt(new NA(1.76,.324),Ge);J.position.z=.061,J.userData.item=nt,N.add(J),A.push(J)};let S=Je(T,0,0,.178);Ce(S,0,.055,0,.413,.077,Pt,.408,32),Ce(S,0,.369,0,.111,.548,Se),Ce(S,0,.642,0,.792,.099,H,.793,56),Ce(S,0,.691,0,.797,.046,oe,.798,56);let U=[m];for(let[B,[K,ie,ae,Ee,Ge]]of[[-1.043,-.011,.923,5872539,"cohost"],[0,-.765,-.042,16551525,"clara"],[1.041,-.011,-.944,14322748,"guest"]].entries()){U.push(k(T,K,ie,Ee,!1,ae,Ge,!0));let J=Je(T,K,.719,ie,ae),be=B===0?-.16:B===1?.431:.164;J.scale.y=B===1?.694:.735,Ce(J,be,.021,.73,.115,.041,Pt,.108,22),WA(J,[be,.044,.73],[be,.212,.808],.016,Pt),WA(J,[be,.212,.808],[be*.587,.332,.447],.018,Pt),$e(J,be,.212,.808,.032,.032,.032,Se);let He=Je(J,be*.599,.329,.457);He.rotation.x=-1.01,He.rotation.z=be*.55,Ce(He,0,-.017,0,.047,.181,Pt,.049,16),Ce(He,0,.02,0,.053,.019,pe),$e(He,0,.098,0,.067,.093,.067,pt,14),ot(kt(J,[[be,.04,.719],[be+.02,.196,.765],[be*.704,.212,.506],[be*.584,.304,.517]],.007,Pt,12))}let W=Array.from({length:9},(B,K)=>{let ie=Qr(T,(K-4)*.098,2.139,-1.144);return $(ie,0,0,0,.068,1,.062,le([Is,TA,sA,pA,sA,pA,sA,TA,Is][K]),.024),ie});nt.action=U,nt.life=(B,K)=>{let ie=$n*K;W.forEach((ae,Ee)=>{let Ge=.5+.25*Math.sin(ie*7-Ee*1.31)+.25*Math.sin(ie*11+Ee*.67),J=(.24+.76*Math.sin(Oe*Ee/8))*(.63+.37*Math.sin(3*ie));ae.visible=B>.03,ae.scale.y=B*(.045+.218*Ge*J)})};let X=Je(S,-.008,.764,.408,-.109);$(X,0,0,0,.502,.098,.289,D,.021);for(let B=0;B<6;B++){let K=(B-2.5)*.073;$(X,K,.053,-.045,.013,.009,.121,Pt),$(X,K,.061,-.053+Math.sin(B*3.65)*.044,.047,.031,.027,at),Ce(X,K,.076,.078,.026,.048,[pA,QA,TA,sA][B%4])}Ue(b,1.289,.015,-.679,.759),Ue(b,-1.297,.015,-.65,.9)}let ke=s("portrait",0,0,"","","",[0,0,0],at,"about");ke.root.visible=!1,ke.action=[k(ke.root,0,0,5536937,!1,0,"clara",!1,!0)],we(nt);for(let b of t)D1(b.root,b,A);nt.mountLabel();for(let b of A)b.userData.item===Te&&(b.castShadow=!1);return{items:t,meshes:A,layer:i,surfaceEdition:$h,printColors:Ec,linked:eu,characters:e}}function Au(n,e,t,A){let i=n.parentElement,s=document.querySelector(".tip"),r=document.querySelector("#color"),o=document.querySelector("#reset"),a=new xa({canvas:n,alpha:!1,antialias:!1,powerPreference:"low-power"});a.shadowMap.enabled=!0,a.shadowMap.type=fr;let l=new Jn,c=new Tn(-16,16,9,-9,1,109),{items:f,meshes:h,layer:u,surfaceEdition:g,printColors:w,linked:p,characters:d}=tu(l),Q=f.filter(J=>J.drive),E=J=>Se||A?.has(J)||J===oe?.zone,M=null,F=new Map;for(let J of f.filter(be=>be.life))F.has(J.zone)||F.set(J.zone,{gain:0,phase:0,members:[]}),F.get(J.zone).members.push(J);function P(J,be){let He=!1;for(let[Ae,ge]of F){let ve=!be&&E(Ae),me=ve?1:0;ge.gain=be?0:kA.damp(ge.gain,me,ve?13:18,J),Math.abs(ge.gain-me)<.002&&(ge.gain=me),ge.phase=ge.gain?(ge.phase+J/Na)%1:0;for(let Me of ge.members)Me.life(ge.gain,ge.phase);(ge.gain||ve)&&(He=!0)}for(let Ae of Q){let ge=!be&&E(Ae.zone),ve=Ae.zone===oe?.zone?M:null;ge||(Ae.phase=null,Ae.returning=!1);let me=ge?za(Ae,ve,m(Ae)[0],m(Ae,Ae.railEnd)[0],J,Ae.zone):0;me!==Ae.progress&&Ae.drive(me),ge&&(He=!0)}return He}let V=Object.fromEntries(f.filter(J=>J.footprint).map(J=>[J.id,J.root])),q=f.find(J=>J.id==="balloon").root,x=f.filter(J=>J.stage),y=new fs(16777215,1.93);y.position.set(-9,18,5),y.castShadow=!0,y.shadow.mapSize.set(2048,2048),Object.assign(y.shadow.camera,{left:-18,right:18,bottom:-15,top:15,near:.1,far:52}),y.shadow.camera.updateProjectionMatrix(),y.shadow.normalBias=.015,y.shadow.bias=-22e-5,y.shadow.intensity=.42,y.shadow.radius=3.4;let O=new ar(16514043,15066597,1.65),ne=new fs(15658734,.64);ne.position.set(4,6,-8),l.add(y,O,ne);let re=new Xt(new NA(160,160),new Mi({color:15987699,emissive:526344}));re.rotation.x=-Math.PI/2,re.position.y=-.885,re.receiveShadow=!0,l.add(re);let ce=document.createElement("canvas").getContext("2d");ce.canvas.width=ce.canvas.height=256;let ue=ce.createRadialGradient(128,128,0,128,128,127);for(let[J,be]of[[0,.41],[.51,.33],[.66,.18],[.76,.091],[.88,.022],[1,0]])ue.addColorStop(J,"rgba(62,62,62,"+be+")");ce.fillStyle=ue,ce.fillRect(0,0,256,256);let de=new Bn(ce.canvas);de.colorSpace=IA;let Be=f.filter(J=>J.footprint).map(J=>[J.root.position.x,J.root.position.z,...J.footprint.map(be=>be*3.35),J]);for(let[J,be,He,Ae,ge]of[...Be,[-9.64,4.34,12.65,11.55],[.38,-.05,12.68,12.68],[9.76,-3.68,11.67,10.85],[-4.71,4,7.09,1.83],[5.35,1.18,5.34,1.66]]){let ve=new Xt(new NA(He,Ae),new FA({transparent:!0,map:de,depthWrite:!1}));ve.material.allowOverride=!1,ve.position.set(J,-.876,be),ve.rotation.x=-Math.PI/2,Ae<2&&(ve.rotation.z=.565),ge?(ge.shadow=ve,ve.position.x=ve.position.z=0,ge.root.add(ve)):u.add(ve)}let fe=new SA(1,1,{depthTexture:new di(1,1),samples:4,type:_n}),We=new Jn,Ve=new Tn(-1,1,1,-1,0,1),it={value:new Fe},wt={value:new Fe(32,18)},vt=Nh(a,Ve,fe.depthTexture,it,wt),pt=new $t({uniforms:{moving:{value:!1},cutout:{value:0},inkColor:{value:w.value[0]},edition:{value:0},center:{value:.6},tilt:{value:.55},weight:{value:0},pxSize:it,extent:wt,coverage:{value:vt.texture},image:{value:fe.texture},heights:{value:fe.depthTexture}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
  ${kh}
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
    ${Wh}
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
  
 }`});We.add(new Xt(new NA(2,2),pt));let pe=x.filter(J=>["paris","tokyo"].includes(J.id)).flatMap(J=>{let[be,He,Ae,ge]=J.stage;return[[0,.43,.66,.24],[.43,1,.24,.064]].map(([ve,me,Me,Re])=>{let xe=new Xt(new pi(Re,Me,(me-ve)*ge,10),new FA({visible:!1}));return xe.position.set(be,He+ge*(ve+me)/2,Ae),xe.userData.item=J,J.root.add(xe),xe})});for(let J of f)for(let[be,He,Ae]of J.hits??[]){let ge=new qA(He.map(me=>new Y(...me))),ve=new Xt(new wi(ge,He.length,Ae,8),new FA({visible:!1,side:GA}));ve.userData.item=J,be.add(ve),pe.push(ve)}function ee(J,be){pt.uniforms.moving.value=!be,St===0?vt.render(l,J,fe,be):(a.setRenderTarget(fe),a.render(l,J)),a.setRenderTarget(null),a.render(We,Ve)}let se=new Ii,ze=new Fe(2,2),tt=h.filter(J=>J.userData.drawOutline);function De(J){for(let be of tt){let He=be.userData.item;be.userData.drawOutline(J&&He.shade.value<.34)}}let ht=matchMedia("(prefers-reduced-motion: reduce)"),St=0,k=2,Pe=!1,Qe=document.querySelector("#base"),oe=null,ye=0,Xe=0,Se=A?.full??!1,Ue,Mt,gt=!1,R=!0,v,te,he,Te,we=0,nt=0,ke=0,b=0,H=0,D=0,T=!1,N=kA.clamp,z=!1;function C(){!z&&!ye&&(R||oe)&&(ye=requestAnimationFrame(X))}function L(){if(z)return;v=i.clientWidth,te=i.clientHeight;let J=v/te;he=Math.max(32,J*18),Te=he/J;let be=Math.min(2,3240/v);a.setPixelRatio(be),a.setSize(v,te,!1),fe.setSize(n.width,n.height),pt.uniforms.pxSize.value.set(1/n.width,1/n.height),pt.uniforms.extent.value.set(he,Te),Object.assign(c,{left:-he/2,right:he/2,top:Te*.598,bottom:-Te*.402}),c.updateProjectionMatrix(),C()}function m(J,be=J.anchor){let He=be.clone();return J.root.localToWorld(He),He.project(c),[(He.x+1)*v*.5,(1-He.y)*te*.5]}function S(J){A.visit(J.zone),Se=A.full}function U(J,be=null){M=be,!(z||oe===J)&&(oe=J,n.style.cursor=J?"pointer":Ue?"grabbing":"grab",s.hidden=!0,J&&(S(J),s.querySelector("b").textContent=J.name,s.querySelector("span").textContent=J.location,s.style.setProperty("--tone","#"+J.color.toString(16).padStart(6,"0"))),C())}function W(J){let be=n.getBoundingClientRect();ze.set((J.clientX-be.left)/v*2-1,1-(J.clientY-be.top)/te*2),se.setFromCamera(ze,c);let He=se.intersectObjects(h.filter(ge=>{for(let ve=ge;ve;ve=ve.parent)if(!ve.visible)return!1;return!0}),!1),Ae=He[0]?.object.userData.item??se.intersectObjects(pe,!1)[0]?.object.userData.item;if(Ae?.arrival)return Ae.arrival;if(Ae?.id==="route"){let ge=He.find(ve=>ve.object.userData.item.terrain);if(ge)return ge.object.userData.item}return Ae?.name?Ae:null}function X(J,be=!1){if(ye=0,!oe&&!Ue&&J-Xe<32){C();return}let He=N((J-Xe)/1e3,0,.1),Ae=N(He,.001,.045);Xe=J;let ge=ht.matches,ve=1-Math.exp(-Ae*(Ue?18:8)),me=we+(ge?0:H*.043),Me=nt+(ge?0:D*.025);ke+=(me-ke)*ve,b+=(Me-b)*ve;let Re=.55+b;u.rotation.y=ke;let xe=Math.sin(Re),st=Math.cos(Re),et=Math.sin(ke),At=Math.cos(ke),ut=(Ye,It,Qt)=>st*Qt-xe*(It*At-Ye*et),dt=(Ye,It,Qt)=>-ut(Ye,It,Qt),rt=ut(9.31,-4.37,7.18),_e=ut(-11.54,2.81,7.32),I=dt(-10.81,8.62,-.87),G=dt(10,.164,-.86)+.873+st*1.55+xe*.54,j=G+.88*st+xe*1.54,_=Math.max(Te,(rt+I)/.756,(_e+I)/.516,(_e+j)/.505,(rt+j)/.74),Z=N(.6,Math.max(.123+rt/_,.36+_e/_),Math.min(.884-I/_,.866-j/_)),Ie=_*v/te,Ne=(Ye,It,Qt)=>{let Ut=Qt/xe;Ye.position.set(It*At-Ut*et,0,Ut*At+It*et)},Ze=Math.min(3.43+b*.6-et*3.92,(Z-.312)*_-1.73*st),qe=Math.min((Z-.081)*_-3.48*st-1.05*xe,Math.max(6.59+b*2.04,ut(2.55,-2.04,3.02)+.86*st+2.39*xe+.545)),Ke=N(3.46-et*8.4+b*.8,G,(.866-Z)*_-.88*st-xe*1.54);Ne(V.reading,-6.59-et*2.24,-Ze),Ne(V.photography,3.24-et*2.13,-qe);for(let Ye of x)Ye.root.position.copy(V.photography.position),Ye.root.position.y=-.3;let Le=-1.929-et*1.091;Ne(q,Le,st*5.2-(Z-.18)*_+st*1.46),q.position.y=5.2;let lt=N(4.02-et*3.45+b*1.69,dt(4.4,2.04,-.83)+.14+st*1.54+xe*1.18,(.886-Z)*_-.88*st-xe*1.54);Ne(V.podcast,4.23+et*3.4,lt),V.podcast.scale.setScalar(.935),Ne(V.jewelry,11.71+et*1.8,Ke);for(let Ye of f)Ye.place?.();Object.assign(c,{left:-Ie/2,right:Ie/2,top:_*Z,bottom:_*(Z-1)}),c.updateProjectionMatrix(),pt.uniforms.extent.value.set(Ie,_),c.position.set(0,44*Math.sin(Re),44*Math.cos(Re)),c.lookAt(0,0,0),c.updateMatrixWorld();let mt=Math.max(Math.abs(ke-me),Math.abs(b-Me))>1e-4;for(let Ye of f){let Ut=E(Ye.zone)&&["podcast","reading","jewelry","photography","nyc"].includes(Ye.id),ct=!t&&Ye===oe||Ut?1:0,Rt=Pe||E(Ye.zone)||Ye.landing&&E(Ye.landing)?1:0;Ye.shade.value=ge?Rt:Ye.shade.value+(Rt-Ye.shade.value)*(1-Math.exp(-Ae*(Rt?15:21))),Math.abs(Ye.shade.value-Rt)>.002?mt=!0:Ye.shade.value=Rt;for(let Et=0;Et<4;Et++){let Kt=(ct-Ye.power)*152-Ye.speed*21;Ye.speed+=Kt*Ae*.25,Ye.power+=Ye.speed*Ae*.25}if(ge&&(Ye.speed=Ye.power=0),Math.abs(Ye.power-ct)+Math.abs(Ye.speed)>.002&&!ge&&(mt=!0),Ye.action)for(let Et of Ye.action)Et(Ye.power,J/1e3);if(Ye.sail){let Et=E(Ye.zone)||E(Ye.landing);Ye.sail(Et,He,ge||!1)&&(mt=!0)}}if(P(He,ge||!1)&&(mt=!0),pt.uniforms.weight.value=St,pt.uniforms.edition.value=k,g.set(k),pt.uniforms.inkColor.value=w.value[0],pt.uniforms.tilt.value=Re,pt.uniforms.center.value=Z,p.value.set(f[0].shade.value,f[1].shade.value,f[2].shade.value),De(St===0),ee(c,!!t||!mt&&!Ue&&!Se),oe){let[Ye,It]=m(oe);s.hidden=!1;let Qt=s.offsetWidth,Ut=s.offsetHeight,ct=v/Ie;if(oe.zone==="hk"){let[Rt]=m(f[0]);if(["boc","water","ridge"].includes(oe.id)){let[Et,Kt]=m(f.find(wA=>wA.id==="boc"));Ye=Et-ct*1.08-Qt/2-10,It=Math.max(Kt+Ut+18,te*.443),Ye<Qt/2+8&&(Ye=Math.max(Rt+ct*4.93,v*.36),It=te*.873)}else Ye=Math.max(Rt+ct*4.93,v*.36),It=te*.873}else if(oe.zone==="pit"){let[Rt,Et]=m(f[1]);oe.id==="bridge"||oe.id==="fence"||oe.id==="pausch"?(Ye=oe.id==="bridge"?v*.395:v*.479,It=te*.878):(Ye=N(Rt,v*.45,v*.498),It=Math.min(Et-ct*2.65,m(f.find(Kt=>Kt.id==="mall"))[1]-10))}else if(oe.zone==="to"){let[Rt,Et]=m(f.find(mn=>mn.id==="cn")),Kt=oe.id==="cn"?-1:1;Ye=N(Rt+Kt*(Qt/2+ct*1.01),v*.687,v-Qt/2-18),It=N(Et+22,te*.213,te*.32)}else oe.id==="jewelry"?(Ye+=ct*1.84+Qt/2,It+=ct*1.47):oe.id==="reading"?(Ye-=ct*1.58+Qt/2,It+=ct*1.05):oe.id==="balloon"?(Ye=v*.411,It=te*.342):oe.zone==="photography"?(Ye=v*.292,It=te*.224):oe.id==="route"?(Ye=.548*v,It=te*.88):oe.id==="podcast"&&(Ye-=ct*2.03+Qt/2,It+=ct*2.87);s.style.left=N(Ye,Qt/2+12,v-Qt/2-12)+"px",s.style.top=N(It-13,Ut+12,te-12)+"px"}mt&&C()}function B(){A.clear(),Se=!1,we=nt=H=D=0,U(null),C()}function K(){A.toggle(),Se=A.full,U(null),C()}Qe&&(Qe.onchange=()=>{St=Number(Qe.value),C()}),r.onclick=K,o.onclick=B,n.addEventListener("pointermove",J=>{if(T=!1,Ue){let He=J.clientX-Ue.x,Ae=J.clientY-Ue.y;Math.hypot(He,Ae)>4&&(gt=!0),gt&&(we=N(Ue.a+He/v*1.47,-.18,.148),nt=N(Ue.b+Ae/te*.83,-.153,.223),U(null),n.style.cursor="grabbing",C());return}let be=W(J);oe&&(!be||be.zone===oe.zone)&&Math.hypot(J.clientX-Mt?.x,J.clientY-Mt?.y)<(oe.cars?26:4)&&be!==oe&&(be=oe),be!==oe&&(Mt={x:J.clientX,y:J.clientY}),U(be,(1+ze.x)*v/2),H=ze.x,D=-ze.y,C()}),n.addEventListener("pointerdown",J=>{J.button===0&&(gt=!1,Ue={x:J.clientX,y:J.clientY,a:we,b:nt,item:oe||W(J)},n.setPointerCapture(J.pointerId))}),n.addEventListener("pointerup",J=>{if(!Ue)return;let be=Ue.item;Ue=null,!gt&&be?(S(be),U(null),C(),e(be.destination)):(n.style.cursor="grab",C())}),n.addEventListener("pointercancel",()=>{Ue=null,U(null)}),n.addEventListener("pointerleave",()=>{Ue||(H=D=0,U(null),C())}),n.addEventListener("keydown",J=>{if(J.key==="Escape"){B();return}if(J.key==="Enter"&&oe){e(oe.destination);return}if(["ArrowLeft","ArrowRight"].includes(J.key)){J.preventDefault();let be=f.filter(Ae=>Ae.name&&!Ae.terrain).sort((Ae,ge)=>m(Ae)[0]-m(ge)[0]),He=J.key==="ArrowRight"?1:-1;T=!0,U(be[oe?(be.indexOf(oe)+He+be.length)%be.length:He>0?0:be.length-1])}}),n.addEventListener("blur",()=>{T&&U(null)});for(let J of document.querySelectorAll("[data-object]")){let be=f.find(He=>He.id===J.dataset.object);for(let He of["pointerenter","focus"])J.addEventListener(He,()=>U(be));for(let He of["pointerleave","blur"])J.addEventListener(He,()=>U(null))}window.addEventListener("blur",()=>{Ue=null,H=D=0,U(null),C()}),ht.addEventListener("change",C);let ie=new ResizeObserver(L),ae=new IntersectionObserver(J=>{R=J[J.length-1].isIntersecting,R?C():(U(null),H=D=0)});ie.observe(i),ae.observe(n),n.addEventListener("webglcontextlost",()=>{z=!0,cancelAnimationFrame(ye),ie.disconnect(),ae.disconnect()},{once:!0}),L();function Ee(J){for(let be of d)be.forEach((He,Ae)=>He.forEach(ge=>ge.visible=Ae===J));C()}function Ge(J,be=k,He=!1,Ae=.754,ge=!1,ve){let me=f.find(Le=>Le.id===J);if(!me)return;let Me=!!me.footprint,Re=me.root.position.clone(),xe=Me?5.13:J==="hk"?14.33:J==="to"?14.25:11.43;Re.y=me.stage||J==="balloon"?Re.y:Me?.334:J==="hk"?2.97:J==="to"?2.57:1.48,J==="portrait"&&(xe=1.535,Re.set(.005,1.1,0)),J==="podcast"&&(xe=4.657,Re.y=.461);let st=q.position.clone();if(J==="photography"&&(xe=9.03,q.position.copy(Re).add(new Y(-3.072,.757,-1.632)),Re.x-=.331,Re.y=1.135),me.stage){let[Le,lt,mt,Ye]=me.stage;Re.add(new Y(Le,lt+Ye*.49,mt)),xe={rome:3.26,paris:5.35,beijing:2.66,nyc:3.92,tokyo:5.4}[J]}J==="balloon"&&(xe=4.19,Re.y+=1.24),J==="skywalk"&&(xe=6.979,Re.x-=.35,Re.y=2.238),J==="fence"&&(xe=3.72,Re.y=.213),J==="ferry"&&(xe=3.62,Re.y=.397);let et=xe*Ae,At=ge?new hA(22.8,1/Ae,.063,109):new Tn(-xe/2,xe/2,et/2,-et/2,1,109),ut=u.rotation.y;u.rotation.y=0;let dt=me.stage?J==="rome"?.49:J==="beijing"?.245:.122:J==="balloon"?.17:J==="photography"?.442:J==="portrait"?.105:J==="fence"?.122:J==="skywalk"?.164:J==="ferry"?.245:J==="podcast"?.251:Me?.349:.468;At.position.copy(Re).add(new Y(0,44*Math.sin(dt),44*Math.cos(dt))),ge?(At.position.copy(Re).add(new Y(-2.322,.584,2.073)),At.lookAt(Re.x-.713,Re.y-.096,Re.z+.149),re.position.y=.066):At.lookAt(Re),At.updateMatrixWorld();let rt=f.map(Le=>Le.shade.value),_e=Q.map(Le=>Le.progress);for(let Le of f){let lt=J==="photography"&&Le.id==="balloon";if(Le.isolate?.(J===Le.id),Le.root.visible=Le.arrival?!1:lt?!0:me.stage||J==="balloon"?Le===me:J==="portrait"?Le.id==="portrait":J==="fence"?Le.id==="fence":J==="skywalk"?Le.id==="skywalk":J==="ferry"?Le.id==="ferry":Le.zone===me.zone||!Me&&Le.id==="route",Le.shade.value=!He&&(lt||Le.zone===me.zone||pt.uniforms.cutout.value&&Le.id==="route")?1:0,Le.action)for(let mt of Le.action)mt(0,0);Le.life?.(0,0),Le.drive?.(0)}for(let Le of u.children)Le.isMesh&&(Le.visible=!1);l.add(y.target),y.target.position.copy(Re),y.position.copy(Re).add(new Y(-9,18,5));let I=ge?2.25:J==="photography"?4.6:me.stage||J==="balloon"?2.78:J==="portrait"?1:Me?3.19:8;Object.assign(y.shadow.camera,{left:-I,right:I,bottom:-I,top:I}),y.shadow.camera.updateProjectionMatrix(),y.shadow.intensity=.31,y.shadow.radius=4,y.shadow.normalBias=.005;let G=a.getPixelRatio(),j=n.width,_=n.height,Ie=Math.min(2304,Math.max(1120,Math.ceil(v*2))),Ne=Math.round(Ie*Ae);a.setDrawingBufferSize(Ie,Ne,1),fe.setSize(Ie,Ne);let Ze=pt.uniforms;Ze.pxSize.value.set(1/Ie,1/Ne),Ze.extent.value.set(xe,et),Ze.center.value=.5,Ze.tilt.value=ge?-.1:dt,Ze.edition.value=be,Ze.weight.value=St,g.set(be),Ze.inkColor.value=w.value[0],p.value.set(f[0].shade.value,f[1].shade.value,f[2].shade.value),De(!1);let qe=document.createElement("canvas");qe.width=Ie,qe.height=Ne;let Ke=qe.getContext("2d");ee(At,He),Ke.drawImage(n,0,0),f.forEach((Le,lt)=>{Le.isolate?.(!1),Le.root.visible=Le.id!=="portrait",Le.shade.value=rt[lt]}),Q.forEach((Le,lt)=>Le.drive(_e[lt]));for(let Le of u.children)Le.isMesh&&(Le.visible=!0);return ge&&(re.position.y=-.885),q.position.copy(st),u.rotation.y=ut,y.target.position.set(0,0,0),y.position.set(-9,18,5),Object.assign(y.shadow.camera,{left:-18,right:18,bottom:-15,top:15}),y.shadow.camera.updateProjectionMatrix(),y.shadow.intensity=.42,y.shadow.radius=3.4,y.shadow.normalBias=.015,a.setDrawingBufferSize(v,te,G),fe.setSize(j,_),Ze.pxSize.value.set(1/j,1/_),cancelAnimationFrame(ye),Xe=0,X(performance.now()),qe}return{closeUp:Ge,setCharacter:Ee,setPaint(J){k=J,C()},preview(J){Pe=J,C()}}}var Qs={w:2660,h:1496,hits:"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3wIZ4gIASgMaTQMAAAAA3gIZ4wIASgMaTgMAAAAA3gIZ4wIASQMaTgMAAAAA3gIZ4wIASQMaTwMAAAAA3gIZ4wIASQMaTwMAAAAA3gIZ4wIASQMaTwMAAAAA3gIZ5AIASQMaTwMAAAAA3gIZ5AIASQMaTwMAAAAA3gIZ5AIASQMaTwMAAAAA3QIZ5AIASQMaTwMAAAAA3QIZ5AIASQMaTwMAAAAA3QIZ5AIASQMaTwMAAAAA3AIZ5QIASAMaTwMAAAAA3AIZ5QIASAMaUAMAAAAA3AIZ5QIASAMaUAMAAAAA3AIZ5gIASAMaUAMAAAAA3AIZ5gIASAMaUAMAAAAA2wIZ5gIASAMaUAMAAAAA2wIZ5gIASAMaUAMAAAAA3AIZ5QIASAMaUAMAAAAA3AIZ5QIASAMaUAMAAAAA3AIZ5QIASAMaUAMAAAAA3AIZ5QIARwMaUAMAAAAA3AIZ5QIARwMaUQMAAAAA3AIZ5QIARwMaUQMAAAAA3AIZ5QIARwMaUQMAAAAA3AIZ5gIARwMaUQMAAAAA3AIZ5gIARwMaUQMAAAAA3AIZ5gIARwMaUQMAAAAA2wIZ5gIARwMaUQMAAAAASgIeWgIA2wIZ5gIACQMbCgMARwMaUQMAAAAARgIeXgIA2wIZ5gIACAMbCgMARwMaUQMAAAAARAIeYQIA2wIZ5gIABwMbCgMARgMaUQMAAAAAQgIeYwIA2wIZ5gIABgMbCwMARgMaUgMAAAAAQAIeZQIA2wIZ5gIABgMbCwMARgMaUgMAAAAAPgIeZgIA2wIZ5gIABgMbCwMALAMYLgMARgMaUgMAAAAAPQIeaAIA2wIZ5wIABgMbDAMAKgMYLgMARgMaUgMAAAAAPAIeaQIA2wIZ5wIABQMbDQMAJwMYLgMARgMaUgMAAAAAOwIeagIA2wIZ5wIABAMbDQMAJQMYLgMARgMaUgMAAAAAOgIeawIA2gIZ5wIABAMbDQMAIgMYLgMARgMaUgMAAAAAOQIebAIA2gIZ5wIABQMbDAMAIAMYLgMARgMaUgMAAAAAOAIebQIA2gIZ5wIABwMbCgMAHQMYLgMARgMaUgMAAAAANwIebgIA2gIZ5wIABwMbCwMAGgMYLgMARgMaUgMAAAAANwIebwIA2gIZ5wIABwMbCwMAEgMbEwMAFgMbFwMAGAMYLgMARQMaUgMAAAAANgIebwIA2gIZ5wIABwMbCwMADgMbDwMAEwMbFAMAFQMYLgMARQMaUwMAAAAANQIecAIA2gIZ5wIABwMbDAMADwMbEQMAEwMYLgMARQMaUwMAAAAANQIecAIA2gIZ6AIACAMbDAMAEAMYLgMARQMaUwMAAAAANQIecQIA2gIZ6AIACAMbDAMADgMYLgMARQMaUwMAAAAANAIecQIA2gIZ6AIACQMbCwMYLgMARQMaUwMAAAAANAIecQIA2QIZ6AIACAMYLgMARQMaUwMAAAAANAIecgIA2QIZ6AIABgMYLgMARQMaUwMAAAAAMwIecgIA2QIZ6AIAAwMYLwMARQMaUwMAAAAAMwIecgIA2QIZ6AIAAQMYLwMARQMaUwMAAAAALAIecwIA2QIZ6AIA/gIYLwMARAMaUwMAAAAALAIecwIA2QIZ6AIA/AIYLwMARAMaVAMAAAAALAIecwIA2QIZ6AIA+QIYLwMARAMaVAMAAAAALAIeeQIA2QIZ6QIA9gIYLwMARAMaVAMAAAAALAIeeQIA2QIZ6QIA9AIYLwMARAMaVAMAAAAALAIeeQIA2QIZ6QIA8QIYLwMAQwMaVAMAAAAALAIeeQIA2AIZ6QIA7wIYLwMAQwMaWgMAAAAALAIeeQIA2AIZ6QIA7AIYLwMAQgMaWgMAAAAALAIeeQIA2AIZ6QIA6gIYLwMAQQMaWgMAAAAALAIeeQIA2AIZ6QIYLwMAQQMaWgMAAAAALAIeeQIA2AIZ6QIYLwMAQAMaWgMAAAAALAIeeQIA2AIZ6QIA6gIYLwMAQAMaWgMAAAAALAIeeQIA2AIZ6gIYLwMAPwMaWgMAAAAALAIeeQIA1wIZ6gIYLwMAPgMaWgMAAAAALAIeeQIA1wIZ6gIYLwMAPgMaWQMA/wMRAAQAAAAALAIeeQIA1wIZ6gIYLwMAPgMaWAMA/wMRAAQAAAAAKwIeeQIA1gIZ6gIYLwMAPgMaWAMA/wMRAQQAAAAAKwIeeQIA1AIZ6gIYLwMAPgMaVwMA/wMRAQQAAAAAKwIeeQIA1AIZ6gIYPQMAPgMaVwMA/wMRAQQAAAAAKwIeeAIA1AIZ6gIYPQMAPgMaVwMA/wMRAQQAAAAAKwIeeAIA1AIZ6gIYPQMAPgMaVwMA/wMRAQQAAAAAKwIeeAIA1AIZ6gIYPQMAQAMaVwMA/wMRAQQAAAAAKwIeeAIA1AIZ6gIYPQMAQAMaWAMA/wMRAQQAAAAAKwIeeAIA1AIZ6gIYPQMAQAMaWAMA/wMRAQQAAAAAKwIeeAIA1AIZ6gIYPQMAPwMaWAMA/wMRAQQAAAAAKwIeeAIA0wIZ6gIYPQMAPwMaWQMA/wMRAQQAAAAAKwIeeAIA0wIZ6AIc6gIYPQMAPwMaWQMA/wMRAQQAAAAAKwIeeAIA0gIZ4gIc6gIYPQMAPwMaWQMA/wMRAQQAAAAAKwIeeAIA0gIZ3QIc6gIYPQMAPgMaWgMA/wMRAQQAAAAAKwIeeAIA0QIZ1wIc6gIYPQMAPgMaWgMA/wMRAQQAAAAAKwIeeAIA0QIc6gIYPQMAPgMaWgMA/wMRAQQAAAAAKwIeeAIAzAIc6gIYPQMaWwMA/wMRAQQAAAAAKgIeeAIAxgIc6wIYPQMaWwMA/wMRAQQAAAAAKgIeeAIAwAIc6wIYPQMaWwMA/wMRAQQAAAAAKgIeeAIAugIc6wIYPQMaXAMA/wMRAQQAAAAAKgIedwIAtQIc6wIYPQMaXAMA/wMRAQQAAAAAKgIedwIArwIc6wIYPQMaXAMA/wMRAQQAAAAAKgIedwIAqQIc6wIYPQMaXQMA/wMRAQQAAAAAKgIedwIApAIc6wIYPQMaXQMA/wMRAQQAAAAAKgIedwIAngIc6wIYPQMaXQMA/wMRAQQAAAAAKgIedwIAmgIc6wIYPQMaXgMA/wMRAQQAAAAAKgIedwIAmQIYmgIc6wIYPQMaXgMA/wMRAQQAAAAAKgIedwIAjQIYjgIAlwIYmgIc6wIYPQMaXgMA/wMRAQQAAAAAKgIedwIAiwIYjgIAlQIYmgIc6wIYPQMaXwMA/wMRAQQAAAAAKgIedwIAgAIYggIAiQIYjgIAkwIYmgIc6wIYPQMaYAMA/wMRAQQAAAAAKgIedwIAfgIYggIAhwIYjgIAkQIYmgIc6wIYPQMaYQMA/wMRAQQAAAAAKgIedwIAfAIYggIAhQIYjgIAjwIYmgIc6wIYPQMaRQMYTgMaYgMA/gMRAQQAAAAAKgIedwIAegIYggIAgwIYmgIc6wIYPQMaRAMYUAMaVQMYWAMaYwMA/gMRAQQAAAAAKQIedwIAeAIYmgIc6wIYPQMaRAMYUAMaVQMYXAMaZAMA/gMRAQQAAAAAKQIedwIYmgIc6wIYPQMaQwMYUAMaVgMYXQMaZQMYZgMA/gMRAgQAAAAAKQIedwIYmgIc6wIYPQMaQwMYUAMaVgMYXgMaZgMYawMA/gMRAgQAAAAAKQIedgIYmgIc6wIYPQMaQgMYUAMaVgMYXwMaZwMdaAMYcAMA/QMRAwQAAAAAKQIedgIYmgIc6wIYPQMaPwMYUAMaVgMYXwMaZQMdaQMYcwMA/QMRAwQAAAAAKQIedgIYmgIc6wIYPQMaPwMYUQMaVwMYYAMaZQMdaQMYdwMA/QMRAwQAAAAAKQIedgIYmgIc7AIYPQMaPgMYUQMaVwMYYQMaZQMdaQMaagMYeQMA/QMRAwQAAAAAKQIedgIYmgIc7AIYPQMaPgMYUQMaVwMYYQMaZQMdagMaawMYfAMA/AMRBAQAAAAAKQIedgIYmgIc7AIYUQMaWAMYYgMaZQMdagMYfgMA+wMRBQQAAAAAKQIedgIYmgIc7AIYUQMaWAMYYwMaZAMdagMYfwMA+wMRBQQAAAAAKQIedgIYmgIc7AIYUgMaWAMYYAMdbgMYgQMA+wMRBQQAAAAAKQIedgIYmgIc7AIYUgMaWQMYXQMdcQMYggMA+wMRBQQAAAAAKQIedgIYmgIc7AIYUgMaWQMYWwMdcwMYhgMA+wMRBQQAAAAAKQIedgIYmgIc7AIYUgMaWQMYWgMddAMYhwMA+wMRBQQAAAAAKQIedgIYmgIc7AIYUgMaWQMddQMYiAMA/AMRBAQAAAAAKQIedgIYmgIc7AIYUgMaWQMddgMYiAMA/QMRAwQAAAAAKAIedgIYmgIc7AIYUwMaWAMddgMYiQMA/QMRAwQAAAAAKAIedgIYmgIc7AIYUwMaWAMddgMYiQMA/QMRAwQAAAAAKAIedgIYmgIc7AIYUwMaWAMddgMYiQMA/QMRAwQAAAAAKAIedQIYmgIc7AIYUwMaWAMddgMYiQMA/QMRAwQAAAAAKAIedQIYmgIc7AIYUwMaVwMddwMYigMA/QMRAwQAAAAAKAIedQIYmgIc7AIYVAMaVgMdeAMYigMA/QMRAwQAAAAAKAIedQIYmgIc7AIYVAMaVQMdeQMYigMA/QMRAwQAAAAAKAIedQIYmgIc7AIYVAMdegMYigMA/QMRAwQAAAAAKAIedQIYmgIc7AIYVAMdegMYigMAjQMYjwMA/QMRAwQAAAAAKAIedQIYmgIc7AIYVAMdewMYigMAjAMYkAMA/QMRAwQAAAAAKAIedQIYmgIc7AIYVAMdewMYigMAiwMYkQMA/QMRAwQAAAAAKAIedQIYmgIc7QIYVAMdegMYkQMA/QMRAwQAAAAAKAIedQIYmgIc7QIYUwMdfAMYkQMA/QMRAwQAAAAAJwIYKAIedQIYmgIc7QIYUgMdfQMYkgMA/QMRAwQAAAAAJgIYKAIedQIYmgIc7QIYUQMdfQMYkgMA/QMRAwQAAAAAJgIYKAIedQIYmgIc7QIYUAMdfgMYkgMA/QMRAwQAAAAAJgIYJwIedQIYmgIc7QIYUAMdfgMYkgMA/QMRAwQAAAAAJAIYJwIedQIYmgIc7QIYUAMdfwMYkgMA/QMRAwQAAAAAIQIYJwIedQIYmgIc7QIYUAMdfwMYkQMA/QMRAwQAAAAAHwIYJwIedAIYmgIc7QIYUAMdfwMYkQMA/QMRAwQAAAAAHQIYJwIedAIYmgIc7QIYUQMdfgMYkgMA/QMRAwQAAAAAGwIYJwIedAIYmgIc7QIYUQMdgAMYkwMA/QMRAwQAAAAAGQIYJwIedAIYmgIc7QIYUgMdggMYlAMA/QMRAwQAAAAAFwIYJwIedAIYmgIc7QIYUgMdhAMYlQMA/QMRAwQAAAAAFQIYJwIedAIYmgIc7QIYUgMdhQMYlwMA/QMRAwQAAAAAEwIYJwIedAIYmgIc7QIYSAMdSQMYUwMdhgMYmAMA/QMRAwQAAAAAEQIYJwIedAIYmgIc7QIYRwMdSQMYUwMdiAMYmQMA/QMRAwQAAAAADgIYJwIedAIYmgIc7QIYRgMdSQMYVAMdiQMYmgMA/QMRAwQAAAAADAIYJwIedAIYmgIc7QIYRQMdSQMYVAMdiQMYmwMA+gMRBgQAAAAACgIYJwIedAIYmgIc7QIYQwMdSQMYVAMdigMYnAMA9wMRCQQAAAAACAIYJwIedAIYmgIc7QIYQgMdSQMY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AAAAswAF5AAA8AAECAEHJAEENQEIfAEXmwEABgICCwIOLAICMwINNgIJcwICwAIJ1AIKLAMOOwMAhQMDwgMW5AMDmwQAAAAAswAF5AAA8AAECQEHJAEENQEIfAEXmgEABQICCwIOKwICNAINNwIJcwICwAIJ1QIKLAMOOwMAhgMDwgMW5AMDmQQAAAAAswAF5AAA8AAECgEHJAEELgEILwEENQEIfAEXmgEABAICCwIOIwICJAIOKAICNAINNwIJcwICwAIJ1QIKKwMOOwMAhwMDwgMW5QMDmAQAAAAAswAF5AAA7wAECwEHJAEELQEIMQEENQEIfAEXiQEAigEXmQEAAwICCwIOIgICJQIOJwICNAINNwIJcwICwAIJ1QIKKwMOOwMAiAMPiQMDwgMW5QMDlwQAAAAAswAF5AAA7QAEDAEHJAEELAEIfAEXfwEAgQEXhwEAigEXmAEAAgICCwIOIgICJQIOJwICNQINNwIJcwICwAIJ1QIKKgMOOwMAhgMPigMDwgMW5gMDlQQAAAAAswAF5AAA7AAEDQEHJAEEKwEIfAEXfQEAgwEXhAEAigEXmAEAAgICCwIOEwIQFAIOIgICJQIOJwICNQINOAIJcwICwAIJ1QIKKgMOOgMAhAMPiwMDwgMW5gMDkwQAAAAAswAF5AAA6wAEDgEHHgEEIQEHIgEEKwEIfAEAigEXlwEAAQICCwIODwIQFQIOIgICJQIOJwICNQINOAIJcwICwAIJ1QIKKgMOOgMAgQMPjAMDwgMW5wMDkgQAAAAAswAF5AAA6QAEDwEHGgEEKgEIfAEAigEXlgEAAAICCwIODgIQFgIOIQICJQIOJwICNgINOAIJPgICPwIJcwICwAIJ1QIKKAMOOQMKOgMAfwMPjgMDwgMW5wMDkAQAAAAAswAF5AAA6AAEEAEHFgEEKQEIfAEAigEXlgEA/wECCwIODgIQFwIOIQICJQIOJwICNgINOQICQAIJcwICwAIJ1QIKKQMOOQMKOgMAfQMPjwMDwgMW5wMDjgQAAAAAswAF5AAA5gAEEQEHFgEEKAEIfAEAigEXlQEA/gECCwIODQIQFwIOIAICJQIOJwICNgINOgICQAIJRAINRwIJcwICwAIJ1QIKKQMOOAMKOgMAewMPkAMDwgMW5wMDjAQAAAAAswAF5AAA5QAEJwEIfAEAigEXlAEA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",points:[{id:"hk",zone:"hk",name:"Hong Kong",location:"Architecture",color:11195622,destination:"hk",terrain:!0,position:[583,869]},{id:"pit",zone:"pit",name:"Pittsburgh",location:"Carnegie Mellon",color:16706221,destination:"pit",terrain:!0,position:[1350,692]},{id:"to",zone:"to",name:"Toronto",location:"Product design",color:16699067,destination:"to",terrain:!0,position:[2081,546]},{id:"ridge",zone:"hk",name:"The hillside",location:"Hong Kong",color:11195622,destination:"pixel",position:[586,785]},{id:"boc",zone:"hk",name:"Bank of China Tower",location:"Central, Hong Kong",color:11195622,destination:"hk",position:[406,583]},{id:"ferry",zone:"hk",name:"Star Ferry",location:"Victoria Harbour",color:10866617,destination:"ferry",position:[388,1075]},{id:"water",zone:"hk",name:"New Asia Water Tower",location:"CUHK, Hong Kong",color:10866617,destination:"hk",position:[554,661]},{id:"studio",zone:"hk",name:"Architecture studio",location:"CUHK, Hong Kong",color:11195622,destination:"hk",position:[688,923]},{id:"mall",zone:"pit",name:"Hamerschlag Hall",location:"Carnegie Mellon",color:16706221,destination:"pit",position:[1278,515]},{id:"gates",zone:"pit",name:"Gates & Hillman Centers",location:"Carnegie Mellon",color:15189728,destination:"pit",position:[1540,680]},{id:"pausch",zone:"pit",name:"Randy Pausch Bridge",location:"Carnegie Mellon",color:16629969,destination:"pit",position:[1410,783]},{id:"fence",zone:"pit",name:"The Fence",location:"Carnegie Mellon",color:16419196,destination:"fence",position:[1339,928]},{id:"skywalk",zone:"pit",name:"Walking to the Sky",location:"Carnegie Mellon",color:11195622,destination:"skywalk",position:[1101,757]},{id:"grove",zone:"pit",name:"Campus walks",location:"Pittsburgh",color:11521689,destination:"pit",position:[1123,802]},{id:"route",zone:"route",name:"Three cities, one route",location:"The places I\u2019ve lived",color:11195622,destination:"about",position:[1741,886]},{id:"bridge",zone:"pit",name:"The yellow bridges",location:"Pittsburgh",color:16706221,destination:"pit",position:[967,924]},{id:"cn",zone:"to",name:"CN Tower",location:"Toronto",color:16629969,destination:"to",position:[2047,374]},{id:"maples",zone:"to",name:"Maple grove",location:"Toronto",color:16699067,destination:"build",position:[2215,614]},{id:"city",zone:"to",name:"Toronto",location:"Ontario, Canada",color:11195622,destination:"to",position:[1930,504]},{id:"ding",zone:"hk",name:"Ding ding",location:"Hong Kong",color:7518883,destination:"pixel",position:[556,1099]},{id:"ttc",zone:"to",name:"TTC streetcar",location:"Toronto",color:16419196,destination:"work",position:[2108,791]},{id:"jewelry",zone:"jewelry",name:"Jewelry studio",location:"Making by hand",color:16629969,destination:"jewelry",position:[2232,1062]},{id:"reading",zone:"reading",name:"Reading & writing",location:"Books and papers",color:15189728,destination:"reading",position:[822,534]},{id:"photography",zone:"photography",name:"Travel & photography",location:"Five places, one camera",color:10866617,destination:"photography",position:[1580,282]},{id:"paris",zone:"photography",name:"Eiffel Tower",location:"Paris",color:15639673,destination:"photography",position:[1473,128]},{id:"tokyo",zone:"photography",name:"Tokyo Tower",location:"Tokyo",color:16744550,destination:"photography",position:[1687,128]},{id:"nyc",zone:"photography",name:"Statue of Liberty",location:"New York",color:8898487,destination:"photography",position:[1581,187]},{id:"rome",zone:"photography",name:"Colosseum",location:"Rome",color:16556407,destination:"photography",position:[1424,365]},{id:"beijing",zone:"photography",name:"Temple of Heaven",location:"Beijing",color:4816832,destination:"photography",position:[1742,335]},{id:"balloon",zone:"photography",name:"Up in the air",location:"Travel & photography",color:16419196,destination:"photography",position:[1181,173]},{id:"podcast",zone:"podcast",name:"HCI Insiders",location:"Podcast studio",color:16095608,destination:"podcast",position:[1656,1077]}],trips:[{sprite:{x:1058,y:500,w:68,h:35,src:"palette-assets/2/trip-0.webp?v=0e760604d5eb"},points:[[928,651],[933,647],[937,643],[942,638],[946,634],[951,630],[955,626],[960,621],[964,617],[969,613],[973,609],[978,605],[982,601],[987,597],[991,593],[996,589],[1001,585],[1005,581],[1010,577],[1014,573],[1019,570],[1023,566],[1028,562],[1033,559],[1037,555],[1042,552],[1047,548],[1051,545],[1056,542],[1060,539],[1065,536],[1070,533],[1074,530],[1079,527],[1084,524],[1089,522],[1093,519],[1098,516],[1103,514],[1107,512],[1112,509],[1117,507],[1122,505],[1126,503],[1131,501],[1136,499],[1141,497],[1146,496],[1151,494],[1155,492],[1160,491],[1165,489],[1170,488],[1175,487],[1180,485],[1185,484],[1189,483],[1194,482],[1199,481],[1204,480],[1209,480],[1214,479],[1219,478],[1224,477],[1229,477],[1234,476],[1239,476],[1244,475],[1249,475],[1254,474],[1259,474],[1264,473],[1269,473],[1273,473],[1278,473],[1283,472],[1288,472],[1293,472],[1298,472],[1303,471],[1308,471]],x:1097,y:517,from:.173,to:.827,rest:.461,period:7.6,zone:"photography",landing:"reading"},{sprite:{x:1701,y:601,w:13,h:13,src:"palette-assets/2/trip-1.webp?v=8fdd29bd4c54"},points:[[1782,723],[1779,720],[1777,717],[1775,714],[1773,711],[1770,708],[1768,705],[1766,702],[1764,699],[1761,696],[1759,693],[1757,690],[1755,687],[1753,684],[1751,681],[1749,678],[1747,675],[1744,672],[1743,670],[1741,667],[1739,664],[1737,661],[1735,658],[1733,655],[1731,653],[1730,650],[1728,647],[1726,644],[1725,642],[1723,639],[1721,636],[1720,634],[1718,631],[1717,628],[1716,626],[1714,623],[1713,621],[1712,618],[1711,616],[1710,613],[1709,611],[1708,608],[1707,606],[1706,603],[1705,601],[1704,599],[1703,596],[1703,594],[1702,592],[1701,589],[1701,587],[1700,585],[1700,583],[1699,580],[1699,578],[1698,576],[1698,574],[1698,572],[1697,569],[1697,567],[1697,565],[1697,563],[1697,561],[1697,559],[1697,557],[1697,555],[1697,553],[1697,551],[1697,549],[1697,547],[1697,545],[1697,543],[1697,541],[1697,539],[1697,537],[1697,535],[1698,533],[1698,531],[1698,529],[1698,527],[1698,525]],x:1707,y:608,from:.143,to:.89,rest:.515,period:5.5,zone:"photography",landing:"to"},{sprite:{x:1903,y:1022,w:104,h:88,src:"palette-assets/2/trip-2.webp?v=bb4abd6c8189"},points:[[1973,940],[1972,944],[1970,948],[1969,952],[1968,956],[1966,961],[1965,965],[1963,969],[1962,973],[1961,977],[1959,981],[1958,985],[1957,989],[1956,994],[1955,998],[1954,1002],[1953,1006],[1952,1010],[1952,1014],[1951,1018],[1950,1022],[1950,1026],[1950,1030],[1949,1034],[1949,1038],[1949,1042],[1949,1046],[1949,1050],[1950,1054],[1950,1058],[1951,1061],[1951,1065],[1952,1069],[1953,1073],[1954,1077],[1955,1081],[1956,1084],[1958,1088],[1959,1092],[1961,1096],[1963,1099],[1965,1103],[1967,1107],[1969,1110],[1972,1114],[1974,1117],[1977,1121],[1979,1125],[1982,1128],[1985,1132],[1988,1135],[1991,1139],[1995,1142],[1998,1146],[2002,1149],[2006,1153],[2009,1156],[2013,1159],[2017,1163],[2021,1166],[2026,1170],[2030,1173],[2034,1176],[2039,1180],[2043,1183],[2048,1186],[2053,1190],[2057,1193],[2062,1196],[2067,1199],[2072,1203],[2077,1206],[2082,1209],[2087,1212],[2092,1216],[2098,1219],[2103,1222],[2108,1225],[2113,1229],[2118,1232],[2124,1235]],x:1961,y:1096,from:.326,to:.813,rest:.489,period:7.4,zone:"jewelry",landing:"to"},{sprite:{x:731,y:803,w:78,h:50,src:"palette-assets/2/trip-3.webp?v=aa74d3a74fc9"},points:[[653,894],[657,892],[661,890],[666,888],[670,886],[674,884],[679,882],[683,880],[687,879],[691,877],[696,875],[700,873],[704,871],[708,869],[712,868],[716,866],[720,864],[724,862],[728,861],[732,859],[736,857],[739,855],[743,854],[747,852],[750,850],[754,848],[757,847],[761,845],[764,843],[767,841],[770,840],[773,838],[776,836],[779,834],[782,832],[785,830],[788,828],[790,826],[793,824],[795,822],[798,820],[800,818],[802,816],[804,814],[806,812],[808,809],[810,807],[812,805],[814,802],[816,800],[817,798],[819,795],[820,793],[822,790],[823,787],[824,785],[825,782],[827,779],[828,776],[829,774],[830,771],[831,768],[831,765],[832,762],[833,759],[834,756],[834,752],[835,749],[836,746],[836,743],[837,739],[837,736],[838,732],[838,729],[838,726],[839,722],[839,718],[840,715],[840,711],[840,708],[841,704]],x:784,y:831,from:.193,to:.637,rest:.435,period:5.2,zone:"reading",landing:"hk"}],detail:{portrait:"palette-assets/2/detail-portrait.webp?v=2307e0f34cfb",hk:"palette-assets/2/detail-hk.webp?v=d92de7c3008f",pit:"palette-assets/2/detail-pit.webp?v=8a0b6623980f",to:"palette-assets/2/detail-to.webp?v=c004020b7cbb",ferry:"palette-assets/2/detail-ferry.webp?v=bfccbe0fe9a9",fence:"palette-assets/2/detail-fence.webp?v=31c77c4bd794",skywalk:"palette-assets/2/detail-skywalk.webp?v=f1d98d768f13",reading:"palette-assets/2/detail-reading.webp?v=73716e8975a6",podcast:"palette-assets/2/detail-podcast.webp?v=35984bc3fb8a",jewelry:"palette-assets/2/detail-jewelry.webp?v=44fa0b515bac",photography:"palette-assets/2/detail-photography.webp?v=ad80827ed42f",paris:"palette-assets/2/detail-paris.webp?v=e8e7170a9a3f",nyc:"palette-assets/2/detail-nyc.webp?v=d94ec99d9fc0",rome:"palette-assets/2/detail-rome.webp?v=2249a60a98ef",tokyo:"palette-assets/2/detail-tokyo.webp?v=af954799c03d",beijing:"palette-assets/2/detail-beijing.webp?v=72019126993c",balloon:"palette-assets/2/detail-balloon.webp?v=fa0a856fad52"},plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/2/hk.webp?v=8aaeb7731c93"},pit:{x:753,y:501,w:1074,h:726,src:"palette-assets/2/pit.webp?v=f240ff153644"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/2/to.webp?v=168e85a4cee5"},route:{x:477,y:753,w:1926,h:474,src:"palette-assets/2/route.webp?v=e4f64e7ff0a8"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/2/jewelry.webp?v=1730d78b1d3f"},reading:{x:681,y:465,w:630,h:426,src:"palette-assets/2/reading.webp?v=afcb77a5a8c9"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/2/photography.webp?v=6d064d6d9e53"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/2/podcast.webp?v=27939fb2cd7e"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/2/all.webp?v=a21ca775eda4"}},motion:{cols:12,rows:8,sheets:[{zone:"hk",x:270,y:1028,w:241,h:161,clipped:!1,src:"palette-assets/2/motion-0.webp?v=67b542f62e59"},{zone:"pit",x:1313,y:529,w:257,h:94,clipped:!1,src:"palette-assets/2/motion-1.webp?v=fa82b535b6eb"},{zone:"pit",x:1215,y:828,w:81,h:136,clipped:!1,src:"palette-assets/2/motion-2.webp?v=0e1a2d121dcd"},{zone:"to",x:2122,y:638,w:206,h:163,clipped:!1,src:"palette-assets/2/motion-3.webp?v=ed8d4d92257f"},{zone:"reading",x:848,y:537,w:53,h:78,clipped:!1,src:"palette-assets/2/motion-4.webp?v=dc5a91efeffa"},{zone:"jewelry",x:2201,y:1140,w:68,h:38,clipped:!1,src:"palette-assets/2/motion-5.webp?v=396482423487"},{zone:"podcast",x:1620,y:1032,w:77,h:23,clipped:!1,src:"palette-assets/2/motion-6.webp?v=928c9d471063"},{zone:"photography",x:1116,y:159,w:146,h:215,clipped:!1,src:"palette-assets/2/motion-7.webp?v=c33d0924f208"},{zone:"photography",x:1596,y:378,w:44,h:69,clipped:!1,src:"palette-assets/2/motion-8.webp?v=7adde0491368"},{zone:"hk",x:490,y:1002,w:291,h:203,clipped:!1,vehicle:"ding",cols:8,boxes:[[[505,1053,608,1196]],[[507,1052,609,1195]],[[509,1051,611,1195]],[[511,1051,613,1194]],[[513,1050,615,1193]],[[514,1050,617,1193]],[[516,1049,619,1192]],[[518,1048,621,1191]],[[520,1048,623,1191]],[[522,1047,625,1190]],[[524,1046,627,1189]],[[526,1046,629,1189]],[[528,1045,631,1188]],[[530,1045,633,1187]],[[532,1044,635,1187]],[[534,1044,637,1186]],[[536,1043,639,1185]],[[538,1043,641,1184]],[[540,1042,643,1184]],[[542,1042,646,1183]],[[544,1041,648,1182]],[[546,1041,650,1182]],[[548,1040,652,1181]],[[550,1040,654,1180]],[[552,1039,656,1180]],[[554,1039,658,1179]],[[556,1038,660,1179]],[[558,1038,662,1178]],[[560,1037,664,1178]],[[562,1036,666,1177]],[[564,1036,668,1177]],[[566,1035,670,1176]],[[568,1035,672,1176]],[[570,1034,674,1175]],[[572,1033,676,1174]],[[575,1033,678,1174]],[[577,1032,680,1173]],[[579,1032,682,1173]],[[581,1031,684,1172]],[[583,1031,686,1172]],[[585,1030,688,1171]],[[587,1029,690,1171]],[[589,1029,692,1170]],[[591,1028,694,1169]],[[593,1028,696,1169]],[[595,1027,699,1168]],[[597,1026,701,1168]],[[599,1026,703,1167]],[[601,1025,705,1167]],[[603,1025,707,1166]],[[605,1024,709,1165]],[[607,1023,711,1165]],[[609,1023,713,1164]],[[611,1022,715,1164]],[[613,1022,717,1163]],[[615,1021,719,1163]],[[617,1020,721,1162]],[[619,1020,723,1161]],[[621,1019,725,1161]],[[623,1019,727,1160]],[[625,1018,729,1160]],[[627,1017,731,1159]],[[629,1017,733,1158]],[[631,1016,735,1158]]],src:"palette-assets/2/motion-9.webp?v=087a3b0af4a2"},{zone:"to",x:1790,y:756,w:504,h:140,clipped:!1,vehicle:"ttc",cols:8,boxes:[[[1942,803,2012,852],[2014,801,2076,852],[2076,782,2139,848],[2139,793,2202,846],[2200,783,2274,841]],[[1939,803,2010,852],[2011,801,2073,852],[2074,782,2136,848],[2136,793,2200,846],[2197,783,2272,842]],[[1937,803,2007,852],[2009,801,2071,852],[2071,782,2134,848],[2134,793,2197,846],[2195,784,2269,842]],[[1934,803,2004,853],[2006,801,2068,852],[2068,782,2131,849],[2131,794,2194,846],[2192,785,2266,842]],[[1931,803,2002,853],[2003,801,2065,852],[2066,782,2129,849],[2129,794,2192,846],[2190,785,2264,842]],[[1929,803,1999,853],[2001,802,2062,852],[2063,782,2126,849],[2126,794,2189,846],[2187,786,2261,842]],[[1926,803,1997,853],[1998,802,2060,852],[2061,782,2123,849],[2123,794,2186,846],[2185,786,2259,843]],[[1923,803,1994,853],[1996,802,2057,852],[2058,782,2121,849],[2121,794,2184,846],[2182,787,2256,843]],[[1920,803,1992,854],[1993,802,2054,852],[2055,783,2118,849],[2118,795,2181,846],[2180,787,2253,843]],[[1918,803,1989,854],[1991,802,2052,852],[2052,783,2115,850],[2116,795,2178,847],[2177,788,2251,843]],[[1915,803,1986,854],[1988,802,2049,852],[2050,783,2113,850],[2113,795,2176,847],[2175,788,2248,843]],[[1912,803,1984,854],[1985,802,2046,852],[2047,783,2110,850],[2110,795,2173,847],[2172,788,2246,844]],[[1910,803,1981,855],[1983,802,2044,852],[2044,783,2108,850],[2108,795,2170,847],[2170,789,2243,844]],[[1907,803,1979,855],[1980,802,2041,852],[2042,783,2105,851],[2105,795,2168,847],[2167,789,2240,844]],[[1904,803,1976,855],[1977,802,2038,852],[2039,783,2102,851],[2102,795,2165,847],[2164,790,2238,844]],[[1901,803,1974,856],[1975,802,2036,852],[2036,783,2100,851],[2100,796,2162,847],[2162,790,2235,844]],[[1899,803,1971,856],[1972,802,2033,852],[2034,783,2097,851],[2097,796,2160,847],[2159,790,2232,844]],[[1896,803,1969,857],[1969,802,2030,852],[2031,784,2095,852],[2095,796,2157,847],[2157,791,2230,844]],[[1893,803,1966,857],[1967,802,2028,852],[2029,784,2092,852],[2092,796,2155,848],[2154,791,2227,845]],[[1891,803,1964,857],[1964,802,2025,852],[2026,784,2089,852],[2089,796,2152,848],[2152,791,2224,845]],[[1888,803,1961,858],[1961,802,2022,852],[2024,785,2087,852],[2087,796,2149,848],[2149,792,2222,845]],[[1885,803,1959,858],[1959,802,2020,852],[2021,785,2084,852],[2084,796,2147,848],[2146,792,2219,845]],[[1883,803,1956,859],[1956,802,2017,852],[2018,785,2081,852],[2081,796,2144,848],[2144,792,2216,845]],[[1880,803,1954,860],[1953,802,2014,852],[2016,785,2078,852],[2079,797,2141,848],[2141,792,2214,845]],[[1877,803,1951,860],[1951,802,2012,852],[2013,786,2076,852],[2076,797,2139,848],[2139,793,2211,845]],[[1875,804,1949,861],[1948,802,2009,852],[2011,786,2073,852],[2073,797,2136,849],[2136,793,2208,845]],[[1872,804,1946,861],[1945,802,2007,852],[2008,786,2070,852],[2071,797,2133,849],[2133,793,2206,846]],[[1869,804,1944,862],[1943,802,2004,853],[2006,786,2067,852],[2068,797,2131,849],[2131,793,2203,846]],[[1867,804,1941,863],[1940,802,2001,853],[2003,786,2065,852],[2065,797,2128,849],[2128,794,2200,846]],[[1864,804,1939,863],[1937,802,1999,853],[2e3,786,2062,852],[2063,797,2126,849],[2126,794,2198,846]],[[1862,805,1936,864],[1934,802,1996,853],[1998,787,2059,852],[2060,797,2123,849],[2123,794,2195,846]],[[1859,805,1934,865],[1932,802,1994,853],[1995,787,2057,852],[2057,797,2120,850],[2120,794,2192,846]],[[1857,805,1932,866],[1929,802,1991,853],[1993,787,2054,852],[2055,798,2118,850],[2118,794,2190,846]],[[1854,806,1929,867],[1926,802,1989,854],[1990,787,2051,852],[2052,798,2115,850],[2115,795,2187,846]],[[1852,806,1927,867],[1923,802,1986,854],[1987,787,2048,852],[2049,798,2113,850],[2113,795,2184,846]],[[1850,806,1924,868],[1921,802,1984,854],[1985,787,2046,852],[2047,798,2110,850],[2110,795,2182,847]],[[1847,807,1922,869],[1918,802,1981,854],[1982,787,2043,852],[2044,798,2107,851],[2107,795,2179,847]],[[1845,807,1919,870],[1915,802,1978,855],[1980,787,2040,852],[2041,798,2105,851],[2105,795,2176,847]],[[1843,807,1917,871],[1913,802,1976,855],[1977,787,2038,852],[2039,798,2102,851],[2102,795,2174,847]],[[1840,808,1915,872],[1910,802,1973,855],[1974,787,2035,852],[2036,798,2099,851],[2099,795,2171,847]],[[1838,808,1912,872],[1907,802,1971,856],[1972,787,2032,852],[2033,798,2097,852],[2097,796,2168,847]],[[1836,809,1910,873],[1904,803,1968,856],[1969,787,2030,852],[2031,799,2094,852],[2094,796,2166,847]],[[1834,810,1908,874],[1902,803,1966,857],[1966,787,2027,852],[2028,799,2092,852],[2092,796,2163,847]],[[1832,810,1905,875],[1899,803,1963,857],[1964,787,2025,852],[2026,799,2089,852],[2089,796,2160,847]],[[1829,811,1903,876],[1896,803,1961,857],[1961,787,2022,852],[2023,800,2086,852],[2086,796,2158,848]],[[1827,811,1901,877],[1893,803,1958,858],[1958,787,2019,852],[2021,800,2083,852],[2084,796,2155,848]],[[1825,812,1898,878],[1891,803,1956,858],[1956,787,2017,852],[2018,800,2081,852],[2081,796,2152,848]],[[1823,813,1896,879],[1888,803,1953,859],[1953,787,2014,852],[2015,800,2078,852],[2078,796,2150,848]],[[1821,813,1894,880],[1885,803,1951,859],[1950,787,2011,852],[2013,801,2075,852],[2076,797,2147,848]],[[1819,814,1892,881],[1883,803,1948,860],[1948,787,2009,852],[2010,801,2072,852],[2073,797,2145,848]],[[1817,815,1889,881],[1880,804,1946,861],[1945,787,2006,852],[2008,801,2070,852],[2070,797,2142,848]],[[1815,816,1887,882],[1877,804,1944,861],[1942,787,2004,852],[2005,801,2067,852],[2068,797,2139,849]],[[1813,816,1885,883],[1875,804,1941,862],[1939,787,2001,853],[2003,801,2064,852],[2065,797,2137,849]],[[1811,817,1883,884],[1872,804,1939,862],[1937,787,1998,853],[2e3,802,2062,852],[2062,797,2134,849]],[[1809,818,1881,885],[1870,804,1936,863],[1934,787,1996,853],[1997,802,2059,852],[2060,797,2131,849]],[[1807,819,1879,886],[1867,805,1934,864],[1931,787,1993,853],[1995,802,2056,852],[2057,797,2129,849]],[[1805,819,1876,887],[1865,805,1931,864],[1929,787,1991,853],[1992,802,2053,852],[2054,797,2126,850]],[[1803,820,1874,888],[1862,805,1929,865],[1926,787,1988,853],[1990,802,2051,852],[2052,797,2124,850]],[[1801,821,1872,889],[1860,806,1926,866],[1923,787,1986,854],[1987,802,2048,852],[2049,798,2121,850]],[[1799,822,1870,890],[1857,806,1924,867],[1920,787,1983,854],[1984,802,2045,852],[2046,798,2118,850]],[[1797,823,1868,891],[1855,806,1922,867],[1918,787,1981,854],[1982,802,2043,852],[2044,798,2116,850]],[[1795,824,1866,892],[1852,807,1919,868],[1915,787,1978,855],[1979,802,2040,852],[2041,798,2113,851]],[[1793,824,1864,893],[1850,807,1917,869],[1912,787,1975,855],[1977,802,2037,852],[2038,798,2110,851]],[[1791,825,1862,894],[1848,808,1915,870],[1909,787,1973,855],[1974,802,2035,852],[2035,798,2108,851]]],src:"palette-assets/2/motion-10.webp?v=6415efafd5ea"}],crossings:[[339,1092,435,1122],[342,1093,438,1123],[344,1093,441,1124],[347,1094,443,1125],[350,1095,446,1126],[352,1095,449,1127],[355,1096,451,1127],[357,1097,454,1128],[360,1097,456,1129],[362,1098,458,1130],[364,1098,460,1130],[366,1099,463,1131],[368,1100,465,1132],[370,1100,466,1133],[372,1101,468,1133],[373,1101,470,1134],[375,1102,471,1134],[376,1102,472,1135],[377,1103,473,1135],[378,1103,474,1136],[379,1103,475,1136],[379,1104,476,1136],[380,1104,476,1137],[380,1104,476,1137],[380,1104,476,1137],[380,1104,476,1137],[380,1105,476,1137],[379,1105,476,1137],[379,1105,475,1137],[378,1104,474,1136],[377,1104,473,1136],[376,1104,472,1136],[374,1104,471,1135],[373,1103,469,1135],[371,1103,468,1134],[370,1103,466,1134],[368,1102,464,1133],[366,1101,462,1132],[364,1101,460,1131],[362,1100,458,1131],[359,1099,456,1130],[357,1099,453,1129],[355,1098,451,1128],[352,1097,448,1127],[350,1096,446,1126],[347,1095,443,1125],[344,1094,441,1124],[342,1093,438,1123],[339,1092,435,1122],[337,1091,433,1122],[334,1090,430,1121],[331,1089,428,1120],[329,1088,425,1119],[326,1087,423,1118],[324,1086,420,1117],[321,1085,418,1116],[319,1084,416,1116],[317,1083,413,1115],[315,1082,411,1114],[313,1082,409,1114],[311,1081,407,1113],[309,1080,405,1113],[307,1080,404,1112],[306,1079,402,1112],[305,1079,401,1111],[303,1078,400,1111],[302,1078,399,1111],[301,1078,398,1111],[301,1078,397,1110],[300,1078,396,1110],[300,1078,396,1110],[299,1078,396,1110],[299,1078,396,1110],[299,1078,396,1110],[299,1078,396,1111],[300,1079,396,1111],[300,1079,397,1111],[301,1079,397,1111],[302,1080,398,1112],[303,1080,399,1112],[304,1081,401,1112],[306,1081,402,1113],[307,1082,404,1113],[309,1083,405,1114],[311,1083,407,1114],[312,1084,409,1115],[315,1085,411,1115],[317,1085,413,1116],[319,1086,415,1117],[321,1087,418,1117],[324,1088,420,1118],[326,1088,422,1119],[329,1089,425,1119],[331,1090,428,1120],[334,1090,430,1121],[336,1091,433,1122]]}};var yc={"0":{plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/0/hk.webp?v=37374c241908"},pit:{x:753,y:501,w:1074,h:726,src:"palette-assets/0/pit.webp?v=cdcdb84204f7"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/0/to.webp?v=2e069882bbfa"},route:{x:477,y:753,w:1926,h:474,src:"palette-assets/0/route.webp?v=41790b82718f"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/0/jewelry.webp?v=f215f3d8599f"},reading:{x:681,y:465,w:630,h:426,src:"palette-assets/0/reading.webp?v=369343af1d23"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/0/photography.webp?v=5d44194475a7"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/0/podcast.webp?v=e764423e8d9b"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/0/all.webp?v=57ef665e53fe"}},detail:{portrait:"palette-assets/0/detail-portrait.webp?v=e81e4b5c5b9f",hk:"palette-assets/0/detail-hk.webp?v=50f0e17905f2",pit:"palette-assets/0/detail-pit.webp?v=639f4f27e61b",to:"palette-assets/0/detail-to.webp?v=87ba89fbe4dc",ferry:"palette-assets/0/detail-ferry.webp?v=2ca2d0ffab18",fence:"palette-assets/0/detail-fence.webp?v=7a21566cd707",skywalk:"palette-assets/0/detail-skywalk.webp?v=f130241d977e",reading:"palette-assets/0/detail-reading.webp?v=5de4474abd0d",podcast:"palette-assets/0/detail-podcast.webp?v=5bbf29fc6d71",jewelry:"palette-assets/0/detail-jewelry.webp?v=f2c8731dacd3",photography:"palette-assets/0/detail-photography.webp?v=0a54fd5d1899",paris:"palette-assets/0/detail-paris.webp?v=da7ead2a2ec4",nyc:"palette-assets/0/detail-nyc.webp?v=d0f766786618",rome:"palette-assets/0/detail-rome.webp?v=650a76fe62e9",tokyo:"palette-assets/0/detail-tokyo.webp?v=77ca67cadc0d",beijing:"palette-assets/0/detail-beijing.webp?v=ba0a4dc4ea5f",balloon:"palette-assets/0/detail-balloon.webp?v=2cf65f1872c8"},sprites:[{x:1058,y:500,w:68,h:35,src:"palette-assets/0/trip-0.webp?v=2300accc280b"},{x:1701,y:601,w:13,h:13,src:"palette-assets/0/trip-1.webp?v=5e5d8b8fe88d"},{x:1903,y:1022,w:104,h:88,src:"palette-assets/0/trip-2.webp?v=c27c329fda39"},{x:731,y:803,w:78,h:50,src:"palette-assets/0/trip-3.webp?v=3ef33cecb117"}],sheets:[{x:261,y:1029,w:250,h:162,src:"palette-assets/0/motion-0.webp?v=e23c0091bb45"},{x:1312,y:529,w:258,h:94,src:"palette-assets/0/motion-1.webp?v=c14e492195ca"},{x:1212,y:833,w:89,h:132,src:"palette-assets/0/motion-2.webp?v=8985461e2433"},{x:2118,y:635,w:204,h:161,src:"palette-assets/0/motion-3.webp?v=a3887d564abd"},{x:848,y:531,w:54,h:88,src:"palette-assets/0/motion-4.webp?v=be3789c0fda0"},{x:2195,y:1117,w:74,h:62,src:"palette-assets/0/motion-5.webp?v=ca14c21261c4"},{x:1624,y:1033,w:73,h:22,src:"palette-assets/0/motion-6.webp?v=b4f67708d0e5"},{x:1116,y:159,w:146,h:215,src:"palette-assets/0/motion-7.webp?v=47cee66a96bc"},{x:1605,y:378,w:35,h:67,src:"palette-assets/0/motion-8.webp?v=09ac2c42ba96"},{x:488,y:1002,w:293,h:208,src:"palette-assets/0/motion-9.webp?v=b245b3b59362"},{x:1790,y:754,w:505,h:145,src:"palette-assets/0/motion-10.webp?v=bf14361884fc"}]},"3":{plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/3/hk.webp?v=2afb87e74deb"},pit:{x:753,y:501,w:1074,h:726,src:"palette-assets/3/pit.webp?v=7c593cfd5fce"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/3/to.webp?v=6f2c0e417286"},route:{x:477,y:753,w:1926,h:474,src:"palette-assets/3/route.webp?v=3cf694cfbede"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/3/jewelry.webp?v=d1f2d2a17b53"},reading:{x:681,y:465,w:630,h:426,src:"palette-assets/3/reading.webp?v=5e8465a0492b"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/3/photography.webp?v=00ae014795bc"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/3/podcast.webp?v=4e952717d4cf"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/3/all.webp?v=32ff1a2bfe6d"}},detail:{portrait:"palette-assets/3/detail-portrait.webp?v=c542085b40b2",hk:"palette-assets/3/detail-hk.webp?v=f856922765f7",pit:"palette-assets/3/detail-pit.webp?v=30fe879fc9b7",to:"palette-assets/3/detail-to.webp?v=ada5cd1b7ed2",ferry:"palette-assets/3/detail-ferry.webp?v=f89c4194bbcd",fence:"palette-assets/3/detail-fence.webp?v=7ffbf1a87893",skywalk:"palette-assets/3/detail-skywalk.webp?v=ec8c6c177e52",reading:"palette-assets/3/detail-reading.webp?v=af53dfc8143f",podcast:"palette-assets/3/detail-podcast.webp?v=7fbd4e798bfa",jewelry:"palette-assets/3/detail-jewelry.webp?v=2d336592fd49",photography:"palette-assets/3/detail-photography.webp?v=356aef90981c",paris:"palette-assets/3/detail-paris.webp?v=f80338a396fa",nyc:"palette-assets/3/detail-nyc.webp?v=74e277cffa2c",rome:"palette-assets/3/detail-rome.webp?v=207ecccdd040",tokyo:"palette-assets/3/detail-tokyo.webp?v=efe4f16563c9",beijing:"palette-assets/3/detail-beijing.webp?v=7654afaff6fa",balloon:"palette-assets/3/detail-balloon.webp?v=dd947511cc8d"},sprites:[{x:1058,y:500,w:68,h:35,src:"palette-assets/3/trip-0.webp?v=c7f542f2c4de"},{x:1701,y:601,w:13,h:13,src:"palette-assets/3/trip-1.webp?v=9ac68e38e21a"},{x:1903,y:1022,w:104,h:88,src:"palette-assets/3/trip-2.webp?v=477501c3cb49"},{x:731,y:803,w:78,h:50,src:"palette-assets/3/trip-3.webp?v=e062bee19025"}],sheets:[{x:262,y:1028,w:249,h:164,src:"palette-assets/3/motion-0.webp?v=e348cd14817a"},{x:1312,y:529,w:258,h:94,src:"palette-assets/3/motion-1.webp?v=8b9c3f8749d0"},{x:1213,y:835,w:88,h:129,src:"palette-assets/3/motion-2.webp?v=3b8cf20631e2"},{x:2118,y:635,w:212,h:166,src:"palette-assets/3/motion-3.webp?v=badbce291a01"},{x:848,y:533,w:53,h:87,src:"palette-assets/3/motion-4.webp?v=528870f42c36"},{x:2192,y:1119,w:83,h:60,src:"palette-assets/3/motion-5.webp?v=5e61af14e281"},{x:1620,y:1033,w:77,h:22,src:"palette-assets/3/motion-6.webp?v=41174446f40b"},{x:1116,y:159,w:146,h:215,src:"palette-assets/3/motion-7.webp?v=cc05f6e150f0"},{x:1596,y:378,w:44,h:69,src:"palette-assets/3/motion-8.webp?v=9f0672677f59"},{x:488,y:1002,w:292,h:200,src:"palette-assets/3/motion-9.webp?v=9d4f018df567"},{x:1790,y:754,w:504,h:141,src:"palette-assets/3/motion-10.webp?v=d2a54665d9e2"}]},"4":{plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/4/hk.webp?v=2c58e9ac7d7e"},pit:{x:753,y:501,w:1074,h:726,src:"palette-assets/4/pit.webp?v=6ada034e0fce"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/4/to.webp?v=b45a45944446"},route:{x:477,y:753,w:1926,h:474,src:"palette-assets/4/route.webp?v=fa8e11ccee24"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/4/jewelry.webp?v=1d2c769d7374"},reading:{x:681,y:465,w:630,h:426,src:"palette-assets/4/reading.webp?v=c5c361bd03f2"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/4/photography.webp?v=b62bbddad68e"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/4/podcast.webp?v=dfd57a730a68"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/4/all.webp?v=7bf9ca923875"}},detail:{portrait:"palette-assets/4/detail-portrait.webp?v=4de284ca19f3",hk:"palette-assets/4/detail-hk.webp?v=106d54c55b2b",pit:"palette-assets/4/detail-pit.webp?v=8741f9f1591a",to:"palette-assets/4/detail-to.webp?v=63bdeab52080",ferry:"palette-assets/4/detail-ferry.webp?v=6e5bcfce9498",fence:"palette-assets/4/detail-fence.webp?v=03c2ee72b88a",skywalk:"palette-assets/4/detail-skywalk.webp?v=5500ef38a80b",reading:"palette-assets/4/detail-reading.webp?v=9ab0170421eb",podcast:"palette-assets/4/detail-podcast.webp?v=b917b9aad591",jewelry:"palette-assets/4/detail-jewelry.webp?v=06a70cce824b",photography:"palette-assets/4/detail-photography.webp?v=f51a1ce21713",paris:"palette-assets/4/detail-paris.webp?v=5b4e0f0f5309",nyc:"palette-assets/4/detail-nyc.webp?v=c4f28223953f",rome:"palette-assets/4/detail-rome.webp?v=cbee0953d7b9",tokyo:"palette-assets/4/detail-tokyo.webp?v=64a495c49d18",beijing:"palette-assets/4/detail-beijing.webp?v=59d392d118ce",balloon:"palette-assets/4/detail-balloon.webp?v=b5fa4dbcfb1f"},sprites:[{x:1058,y:500,w:68,h:35,src:"palette-assets/4/trip-0.webp?v=0f1aeb6a73bb"},{x:1701,y:601,w:13,h:13,src:"palette-assets/4/trip-1.webp?v=54638bf1fb4a"},{x:1903,y:1022,w:104,h:88,src:"palette-assets/4/trip-2.webp?v=1fc65c228a28"},{x:731,y:803,w:78,h:50,src:"palette-assets/4/trip-3.webp?v=2e91d06898fe"}],sheets:[{x:269,y:1028,w:239,h:163,src:"palette-assets/4/motion-0.webp?v=72a56972b03e"},{x:1312,y:529,w:258,h:94,src:"palette-assets/4/motion-1.webp?v=77e138f7cac1"},{x:1213,y:835,w:87,h:129,src:"palette-assets/4/motion-2.webp?v=3ae702fd4678"},{x:2120,y:636,w:208,h:164,src:"palette-assets/4/motion-3.webp?v=15651e3ead5e"},{x:848,y:533,w:53,h:86,src:"palette-assets/4/motion-4.webp?v=464458a669cc"},{x:2202,y:1122,w:73,h:57,src:"palette-assets/4/motion-5.webp?v=c5163a81e7ca"},{x:1622,y:1033,w:75,h:22,src:"palette-assets/4/motion-6.webp?v=c2f5864bc504"},{x:1116,y:159,w:146,h:215,src:"palette-assets/4/motion-7.webp?v=87706a35cb17"},{x:1601,y:378,w:39,h:69,src:"palette-assets/4/motion-8.webp?v=1ba3b1acbbdd"},{x:488,y:1002,w:289,h:198,src:"palette-assets/4/motion-9.webp?v=4ee973df38e8"},{x:1790,y:754,w:503,h:142,src:"palette-assets/4/motion-10.webp?v=3f1f5629b1ec"}]},"11":{plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/11/hk.webp?v=1d32e9eaa894"},pit:{x:753,y:501,w:1074,h:726,src:"palette-assets/11/pit.webp?v=31194d7113df"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/11/to.webp?v=ca8cebf62b5b"},route:{x:477,y:753,w:1926,h:474,src:"palette-assets/11/route.webp?v=06f0adecc9d7"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/11/jewelry.webp?v=476bacc07032"},reading:{x:681,y:465,w:630,h:426,src:"palette-assets/11/reading.webp?v=e7f27ad7834b"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/11/photography.webp?v=080b52767262"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/11/podcast.webp?v=a8f4828ec7a4"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/11/all.webp?v=393a6eabf3a8"}},detail:{portrait:"palette-assets/11/detail-portrait.webp?v=ffd6249f06e9",hk:"palette-assets/11/detail-hk.webp?v=b508ea53f6ca",pit:"palette-assets/11/detail-pit.webp?v=d41d95982abe",to:"palette-assets/11/detail-to.webp?v=cd4c2abbb031",ferry:"palette-assets/11/detail-ferry.webp?v=fd03bf28cfab",fence:"palette-assets/11/detail-fence.webp?v=8c12d078ecd4",skywalk:"palette-assets/11/detail-skywalk.webp?v=78f0e130a499",reading:"palette-assets/11/detail-reading.webp?v=f609c33c174a",podcast:"palette-assets/11/detail-podcast.webp?v=3bc64be2c451",jewelry:"palette-assets/11/detail-jewelry.webp?v=97eeef9ff376",photography:"palette-assets/11/detail-photography.webp?v=2da2adb702ee",paris:"palette-assets/11/detail-paris.webp?v=a8db7bca16a8",nyc:"palette-assets/11/detail-nyc.webp?v=42c12d321785",rome:"palette-assets/11/detail-rome.webp?v=904fd3ae488b",tokyo:"palette-assets/11/detail-tokyo.webp?v=fcd20ddc67fe",beijing:"palette-assets/11/detail-beijing.webp?v=d4e30ac5b436",balloon:"palette-assets/11/detail-balloon.webp?v=8e5256ca6902"},sprites:[{x:1058,y:500,w:68,h:35,src:"palette-assets/11/trip-0.webp?v=8f93a64aadbf"},{x:1701,y:601,w:13,h:13,src:"palette-assets/11/trip-1.webp?v=4066caad8fcc"},{x:1903,y:1022,w:104,h:88,src:"palette-assets/11/trip-2.webp?v=f9ad959fdb83"},{x:731,y:803,w:78,h:50,src:"palette-assets/11/trip-3.webp?v=bb0318dbd2c5"}],sheets:[{x:265,y:1039,w:245,h:146,src:"palette-assets/11/motion-0.webp?v=085052d66f23"},{x:1315,y:554,w:255,h:69,src:"palette-assets/11/motion-1.webp?v=eea557b13a61"},{x:1219,y:853,w:70,h:111,src:"palette-assets/11/motion-2.webp?v=e28c6d3a1a50"},{x:2126,y:641,w:180,h:155,src:"palette-assets/11/motion-3.webp?v=9959c1709645"},{x:859,y:543,w:41,h:72,src:"palette-assets/11/motion-4.webp?v=fc5c4e02b2d5"},{x:2203,y:1141,w:65,h:39,src:"palette-assets/11/motion-5.webp?v=8c024423101f"},{x:1626,y:1032,w:68,h:23,src:"palette-assets/11/motion-6.webp?v=4d837337994f"},{x:1116,y:159,w:146,h:215,src:"palette-assets/11/motion-7.webp?v=810d20649554"},{x:1606,y:379,w:31,h:42,src:"palette-assets/11/motion-8.webp?v=6f6d080752d3"},{x:499,y:1015,w:282,h:185,src:"palette-assets/11/motion-9.webp?v=f28859959adb"},{x:1790,y:754,w:500,h:143,src:"palette-assets/11/motion-10.webp?v=9fbfafc7aabd"}]},"12":{plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/12/hk.webp?v=b0af3cd61423"},pit:{x:753,y:501,w:1074,h:726,src:"palette-assets/12/pit.webp?v=870d6538c9c2"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/12/to.webp?v=83de2db57e4f"},route:{x:477,y:753,w:1926,h:474,src:"palette-assets/12/route.webp?v=18fb7399f74b"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/12/jewelry.webp?v=d649ce06b604"},reading:{x:681,y:465,w:630,h:426,src:"palette-assets/12/reading.webp?v=7ef614647335"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/12/photography.webp?v=d8c22f2c1321"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/12/podcast.webp?v=a2a508338d90"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/12/all.webp?v=dcf27ef20714"}},detail:{portrait:"palette-assets/12/detail-portrait.webp?v=c49655f85aa3",hk:"palette-assets/12/detail-hk.webp?v=55c57bc3f89a",pit:"palette-assets/12/detail-pit.webp?v=4872e1e00509",to:"palette-assets/12/detail-to.webp?v=352d50e3182b",ferry:"palette-assets/12/detail-ferry.webp?v=710ef9352428",fence:"palette-assets/12/detail-fence.webp?v=0e775c12195b",skywalk:"palette-assets/12/detail-skywalk.webp?v=99fc645712a9",reading:"palette-assets/12/detail-reading.webp?v=e46823a4ab6f",podcast:"palette-assets/12/detail-podcast.webp?v=69e11cc23889",jewelry:"palette-assets/12/detail-jewelry.webp?v=7b8ca71d972a",photography:"palette-assets/12/detail-photography.webp?v=23ca8e63b20b",paris:"palette-assets/12/detail-paris.webp?v=939b47749fcd",nyc:"palette-assets/12/detail-nyc.webp?v=258eaa207ca4",rome:"palette-assets/12/detail-rome.webp?v=7c62b99d76d4",tokyo:"palette-assets/12/detail-tokyo.webp?v=b99e0bb4656b",beijing:"palette-assets/12/detail-beijing.webp?v=8bd1b9417930",balloon:"palette-assets/12/detail-balloon.webp?v=6e5a7d2a25f8"},sprites:[{x:1058,y:500,w:68,h:35,src:"palette-assets/12/trip-0.webp?v=cac3b2476efe"},{x:1701,y:601,w:13,h:13,src:"palette-assets/12/trip-1.webp?v=ddae26a1fb31"},{x:1903,y:1022,w:104,h:88,src:"palette-assets/12/trip-2.webp?v=3d1b64111d81"},{x:731,y:803,w:78,h:50,src:"palette-assets/12/trip-3.webp?v=5bbeb2c36624"}],sheets:[{x:263,y:1038,w:246,h:147,src:"palette-assets/12/motion-0.webp?v=9ada8ad11a4f"},{x:1313,y:554,w:257,h:69,src:"palette-assets/12/motion-1.webp?v=af9d77e1f2e6"},{x:1219,y:853,w:70,h:111,src:"palette-assets/12/motion-2.webp?v=1ea3e1b46a80"},{x:2126,y:641,w:180,h:155,src:"palette-assets/12/motion-3.webp?v=64d26ec0520f"},{x:859,y:544,w:41,h:71,src:"palette-assets/12/motion-4.webp?v=0342e85423cc"},{x:2203,y:1141,w:65,h:39,src:"palette-assets/12/motion-5.webp?v=e840cfa70129"},{x:1626,y:1033,w:71,h:22,src:"palette-assets/12/motion-6.webp?v=9fd0b239aa47"},{x:1116,y:159,w:146,h:215,src:"palette-assets/12/motion-7.webp?v=9b7fda6a83b2"},{x:1605,y:379,w:32,h:42,src:"palette-assets/12/motion-8.webp?v=263efc099ef0"},{x:499,y:1012,w:283,h:188,src:"palette-assets/12/motion-9.webp?v=7c7b7065bf6a"},{x:1790,y:754,w:502,h:143,src:"palette-assets/12/motion-10.webp?v=07d74b6accde"}]},"13":{plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/13/hk.webp?v=6c8406629140"},pit:{x:753,y:501,w:1074,h:726,src:"palette-assets/13/pit.webp?v=d04a354d7a02"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/13/to.webp?v=44e5e7ed5de8"},route:{x:477,y:753,w:1926,h:474,src:"palette-assets/13/route.webp?v=8aa6d63adec0"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/13/jewelry.webp?v=89629c160eb3"},reading:{x:681,y:465,w:630,h:426,src:"palette-assets/13/reading.webp?v=9ad417392eeb"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/13/photography.webp?v=3e7905d5d264"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/13/podcast.webp?v=0433157a501a"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/13/all.webp?v=6077225c99b4"}},detail:{portrait:"palette-assets/13/detail-portrait.webp?v=732d982b3e33",hk:"palette-assets/13/detail-hk.webp?v=700c328a9ed8",pit:"palette-assets/13/detail-pit.webp?v=1abc7ae5642f",to:"palette-assets/13/detail-to.webp?v=dae3aa4e9b72",ferry:"palette-assets/13/detail-ferry.webp?v=4a6d5b8ec94e",fence:"palette-assets/13/detail-fence.webp?v=a76268b3fd15",skywalk:"palette-assets/13/detail-skywalk.webp?v=1e7753d8de03",reading:"palette-assets/13/detail-reading.webp?v=a8eab3810946",podcast:"palette-assets/13/detail-podcast.webp?v=cc49fd41bf88",jewelry:"palette-assets/13/detail-jewelry.webp?v=2733cfcf5a24",photography:"palette-assets/13/detail-photography.webp?v=27a967c1f40d",paris:"palette-assets/13/detail-paris.webp?v=3d8db72d484a",nyc:"palette-assets/13/detail-nyc.webp?v=d4bc749baca0",rome:"palette-assets/13/detail-rome.webp?v=e190ebfb1caa",tokyo:"palette-assets/13/detail-tokyo.webp?v=73d511b861b3",beijing:"palette-assets/13/detail-beijing.webp?v=0850013514c7",balloon:"palette-assets/13/detail-balloon.webp?v=361d8c582afb"},sprites:[{x:1058,y:500,w:68,h:35,src:"palette-assets/13/trip-0.webp?v=714d719d5ac3"},{x:1701,y:601,w:13,h:13,src:"palette-assets/13/trip-1.webp?v=ad9ea16c28eb"},{x:1903,y:1022,w:104,h:88,src:"palette-assets/13/trip-2.webp?v=4c343d62752a"},{x:731,y:803,w:78,h:50,src:"palette-assets/13/trip-3.webp?v=d956e753b111"}],sheets:[{x:265,y:1038,w:244,h:147,src:"palette-assets/13/motion-0.webp?v=5aff95787214"},{x:1314,y:554,w:256,h:69,src:"palette-assets/13/motion-1.webp?v=be468c4d9cda"},{x:1219,y:853,w:70,h:111,src:"palette-assets/13/motion-2.webp?v=b604267ab66e"},{x:2126,y:641,w:181,h:155,src:"palette-assets/13/motion-3.webp?v=43e7558074a7"},{x:859,y:542,w:41,h:73,src:"palette-assets/13/motion-4.webp?v=c01526e8b73c"},{x:2203,y:1141,w:65,h:39,src:"palette-assets/13/motion-5.webp?v=a541a3af7b81"},{x:1626,y:1033,w:68,h:22,src:"palette-assets/13/motion-6.webp?v=ebb0e0adba31"},{x:1116,y:159,w:146,h:215,src:"palette-assets/13/motion-7.webp?v=7c0caa066683"},{x:1605,y:379,w:32,h:42,src:"palette-assets/13/motion-8.webp?v=94f3f3da9dd1"},{x:499,y:1018,w:283,h:182,src:"palette-assets/13/motion-9.webp?v=251b902a6ede"},{x:1790,y:754,w:502,h:143,src:"palette-assets/13/motion-10.webp?v=9d77a3f06edc"}]},"14":{plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/14/hk.webp?v=a50a868e977d"},pit:{x:753,y:501,w:1074,h:726,src:"palette-assets/14/pit.webp?v=0a9e847eb6a8"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/14/to.webp?v=4540f227e714"},route:{x:477,y:753,w:1926,h:474,src:"palette-assets/14/route.webp?v=b5c8c1258dc4"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/14/jewelry.webp?v=33c585cc2642"},reading:{x:681,y:465,w:630,h:426,src:"palette-assets/14/reading.webp?v=c47cb9dd4a15"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/14/photography.webp?v=c66c76df1d24"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/14/podcast.webp?v=ac8212220a0a"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/14/all.webp?v=ef341ba8a86d"}},detail:{portrait:"palette-assets/14/detail-portrait.webp?v=be92637029de",hk:"palette-assets/14/detail-hk.webp?v=56764a0b7133",pit:"palette-assets/14/detail-pit.webp?v=2f376b154f94",to:"palette-assets/14/detail-to.webp?v=4c68536a47ea",ferry:"palette-assets/14/detail-ferry.webp?v=0b2b6985dc8c",fence:"palette-assets/14/detail-fence.webp?v=d252d90f222f",skywalk:"palette-assets/14/detail-skywalk.webp?v=77c0b52dd730",reading:"palette-assets/14/detail-reading.webp?v=5e83551df226",podcast:"palette-assets/14/detail-podcast.webp?v=10dfd7c4abd3",jewelry:"palette-assets/14/detail-jewelry.webp?v=e13cab21532c",photography:"palette-assets/14/detail-photography.webp?v=7fcdc32aa82e",paris:"palette-assets/14/detail-paris.webp?v=e73806f06c05",nyc:"palette-assets/14/detail-nyc.webp?v=3769b2c48c29",rome:"palette-assets/14/detail-rome.webp?v=bd51b366004f",tokyo:"palette-assets/14/detail-tokyo.webp?v=2fed2a52fa88",beijing:"palette-assets/14/detail-beijing.webp?v=234d2cf85296",balloon:"palette-assets/14/detail-balloon.webp?v=3f9229eb1045"},sprites:[{x:1058,y:500,w:68,h:35,src:"palette-assets/14/trip-0.webp?v=e0b70ab75cbd"},{x:1701,y:601,w:13,h:13,src:"palette-assets/14/trip-1.webp?v=0614536335bc"},{x:1903,y:1022,w:104,h:88,src:"palette-assets/14/trip-2.webp?v=9d9f6285449b"},{x:731,y:803,w:78,h:50,src:"palette-assets/14/trip-3.webp?v=f0fffd969010"}],sheets:[{x:266,y:1041,w:243,h:143,src:"palette-assets/14/motion-0.webp?v=132358a8911f"},{x:1330,y:554,w:240,h:69,src:"palette-assets/14/motion-1.webp?v=7288fb765512"},{x:1219,y:853,w:70,h:110,src:"palette-assets/14/motion-2.webp?v=38b24ad33531"},{x:2134,y:650,w:170,h:145,src:"palette-assets/14/motion-3.webp?v=0ff51c110659"},{x:861,y:550,w:37,h:52,src:"palette-assets/14/motion-4.webp?v=14dd023258b9"},{x:2203,y:1141,w:65,h:39,src:"palette-assets/14/motion-5.webp?v=67614a61487f"},{x:1626,y:1032,w:68,h:23,src:"palette-assets/14/motion-6.webp?v=da0863b0e65c"},{x:1116,y:159,w:146,h:215,src:"palette-assets/14/motion-7.webp?v=93b1dfcf0995"},{x:1606,y:385,w:21,h:34,src:"palette-assets/14/motion-8.webp?v=89cd4347b64b"},{x:502,y:1021,w:276,h:177,src:"palette-assets/14/motion-9.webp?v=a536896bacb4"},{x:1790,y:776,w:500,h:120,src:"palette-assets/14/motion-10.webp?v=65b9b645524d"}]},"15":{plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/15/hk.webp?v=530f5288e00c"},pit:{x:753,y:501,w:1074,h:726,src:"palette-assets/15/pit.webp?v=aab69a1e69c5"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/15/to.webp?v=9cb3eca812e7"},route:{x:477,y:753,w:1926,h:474,src:"palette-assets/15/route.webp?v=1d976bef0d82"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/15/jewelry.webp?v=f3914a17e62f"},reading:{x:681,y:465,w:630,h:426,src:"palette-assets/15/reading.webp?v=ac71b08a212e"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/15/photography.webp?v=4d591e04a966"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/15/podcast.webp?v=a08ddc722fe2"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/15/all.webp?v=45b1c3b6692e"}},detail:{portrait:"palette-assets/15/detail-portrait.webp?v=a2ac08af601f",hk:"palette-assets/15/detail-hk.webp?v=740d155b6d1a",pit:"palette-assets/15/detail-pit.webp?v=33ba82e7fb58",to:"palette-assets/15/detail-to.webp?v=8580f3f6f94b",ferry:"palette-assets/15/detail-ferry.webp?v=666f2052e75b",fence:"palette-assets/15/detail-fence.webp?v=2f173254391a",skywalk:"palette-assets/15/detail-skywalk.webp?v=d4f0f9376215",reading:"palette-assets/15/detail-reading.webp?v=4c1bb2521762",podcast:"palette-assets/15/detail-podcast.webp?v=cc6438273a3d",jewelry:"palette-assets/15/detail-jewelry.webp?v=e307d7ac1ddb",photography:"palette-assets/15/detail-photography.webp?v=b9e6ba26bae6",paris:"palette-assets/15/detail-paris.webp?v=fded84b8189a",nyc:"palette-assets/15/detail-nyc.webp?v=835406b97142",rome:"palette-assets/15/detail-rome.webp?v=360e76de96e6",tokyo:"palette-assets/15/detail-tokyo.webp?v=72f5f4a16155",beijing:"palette-assets/15/detail-beijing.webp?v=2cc8c6ade494",balloon:"palette-assets/15/detail-balloon.webp?v=93614c48b835"},sprites:[{x:1058,y:500,w:68,h:35,src:"palette-assets/15/trip-0.webp?v=721cce99ecc5"},{x:1701,y:601,w:13,h:13,src:"palette-assets/15/trip-1.webp?v=f47a7058d69a"},{x:1903,y:1022,w:104,h:88,src:"palette-assets/15/trip-2.webp?v=4886ea8391df"},{x:731,y:803,w:78,h:50,src:"palette-assets/15/trip-3.webp?v=c8428dae201e"}],sheets:[{x:266,y:1041,w:242,h:143,src:"palette-assets/15/motion-0.webp?v=09bb11245a40"},{x:1330,y:554,w:240,h:69,src:"palette-assets/15/motion-1.webp?v=efb8b9a44d6c"},{x:1220,y:853,w:67,h:110,src:"palette-assets/15/motion-2.webp?v=3fea216e1186"},{x:2134,y:650,w:170,h:145,src:"palette-assets/15/motion-3.webp?v=779d516a936a"},{x:862,y:551,w:36,h:51,src:"palette-assets/15/motion-4.webp?v=bd720c7abced"},{x:2203,y:1141,w:65,h:39,src:"palette-assets/15/motion-5.webp?v=ad7ea41b5dd5"},{x:1626,y:1032,w:68,h:23,src:"palette-assets/15/motion-6.webp?v=49da544ad35d"},{x:1116,y:159,w:146,h:215,src:"palette-assets/15/motion-7.webp?v=cd6c2a66250f"},{x:1606,y:385,w:21,h:34,src:"palette-assets/15/motion-8.webp?v=a5c111833889"},{x:502,y:1021,w:276,h:177,src:"palette-assets/15/motion-9.webp?v=79a6fb4aa203"},{x:1790,y:776,w:500,h:120,src:"palette-assets/15/motion-10.webp?v=fa01ce5da3fa"}]},"16":{plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/16/hk.webp?v=b3ca1ab73c98"},pit:{x:753,y:501,w:1074,h:726,src:"palette-assets/16/pit.webp?v=210b94ff0225"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/16/to.webp?v=391637668201"},route:{x:477,y:753,w:1926,h:474,src:"palette-assets/16/route.webp?v=36c67edaedab"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/16/jewelry.webp?v=a8d8b48cc8e0"},reading:{x:681,y:465,w:630,h:426,src:"palette-assets/16/reading.webp?v=c79a34ed6e95"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/16/photography.webp?v=7d771f850dbf"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/16/podcast.webp?v=e74f75d45875"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/16/all.webp?v=283ae510de59"}},detail:{portrait:"palette-assets/16/detail-portrait.webp?v=91ebe5cb0fa6",hk:"palette-assets/16/detail-hk.webp?v=937b01fd191b",pit:"palette-assets/16/detail-pit.webp?v=94430fe459db",to:"palette-assets/16/detail-to.webp?v=a5eb42ac9956",ferry:"palette-assets/16/detail-ferry.webp?v=07504868791b",fence:"palette-assets/16/detail-fence.webp?v=85161e4b4372",skywalk:"palette-assets/16/detail-skywalk.webp?v=9b82c60adebb",reading:"palette-assets/16/detail-reading.webp?v=054a03d4d7e7",podcast:"palette-assets/16/detail-podcast.webp?v=39b587683993",jewelry:"palette-assets/16/detail-jewelry.webp?v=902fbc243a97",photography:"palette-assets/16/detail-photography.webp?v=e4a3622b0b75",paris:"palette-assets/16/detail-paris.webp?v=aae8cb898904",nyc:"palette-assets/16/detail-nyc.webp?v=ae2ba76220d0",rome:"palette-assets/16/detail-rome.webp?v=c6a931b05d50",tokyo:"palette-assets/16/detail-tokyo.webp?v=abe154fb9908",beijing:"palette-assets/16/detail-beijing.webp?v=58a830848f01",balloon:"palette-assets/16/detail-balloon.webp?v=78563bd7e4f6"},sprites:[{x:1058,y:500,w:68,h:35,src:"palette-assets/16/trip-0.webp?v=efebbcd16277"},{x:1701,y:601,w:13,h:13,src:"palette-assets/16/trip-1.webp?v=3d8e5d1fad4f"},{x:1903,y:1022,w:104,h:88,src:"palette-assets/16/trip-2.webp?v=f047492f2f0d"},{x:731,y:803,w:78,h:50,src:"palette-assets/16/trip-3.webp?v=d3b048aa528f"}],sheets:[{x:266,y:1041,w:242,h:143,src:"palette-assets/16/motion-0.webp?v=4b4b6f045b7b"},{x:1330,y:554,w:240,h:69,src:"palette-assets/16/motion-1.webp?v=6b2ca08f54df"},{x:1223,y:853,w:64,h:108,src:"palette-assets/16/motion-2.webp?v=b1598a09fa2a"},{x:2134,y:650,w:169,h:145,src:"palette-assets/16/motion-3.webp?v=b211306875c5"},{x:862,y:551,w:36,h:51,src:"palette-assets/16/motion-4.webp?v=d819267d782d"},{x:2203,y:1141,w:65,h:39,src:"palette-assets/16/motion-5.webp?v=5fd7cfeb285b"},{x:1626,y:1032,w:67,h:23,src:"palette-assets/16/motion-6.webp?v=53f6f02b9cde"},{x:1116,y:159,w:146,h:215,src:"palette-assets/16/motion-7.webp?v=054c3b883b95"},{x:1605,y:385,w:22,h:34,src:"palette-assets/16/motion-8.webp?v=e9662cdd84b6"},{x:503,y:1021,w:278,h:177,src:"palette-assets/16/motion-9.webp?v=bf9a3bee4d6d"},{x:1790,y:780,w:500,h:116,src:"palette-assets/16/motion-10.webp?v=b72fdf3e938f"}]}};var{w:ka,h:bc,points:Ui,trips:nu,plates:iu}=Qs,xc=Qs.detail,Qc=n=>n.startsWith("data:")?n:(document.body.dataset.paletteRoot||"")+n;function L1(){let n=ka/2,e=bc/2,t=new Uint8Array(n*e),A=Ui.find(o=>o.id==="balloon"),i=atob(Qs.hits),s=-1;for(let o=0;o<i.length;o+=3){let a=i.charCodeAt(o)+256*i.charCodeAt(o+1);a||s++;let l=i.charCodeAt(o+3)+256*i.charCodeAt(o+4)||n;t.fill(i.charCodeAt(o+2),s*n+a,s*n+l)}function r(o,a){if(o>=0&&o<n&&a>=0&&a<e)return Ui[t[a*n+o]-1]}return(o,a,l,c)=>{let f=Math.floor((o.clientX-l.left)*n/l.width),h=Math.floor((o.clientY-l.top)*e/l.height);for(let p of a){if(!p.on||!(p.index>0))continue;let{sheet:d,index:Q}=p;if(d.boxes[Q].some(([E,M,F,P])=>f*2>=E-2&&f*2<=F+2&&h*2>=M-2&&h*2<=P+2))return Ui.find(E=>E.id===d.vehicle);if(r(f,h)?.id===d.vehicle)return Ui.find(E=>E.id===d.zone)}let u=Qs.motion.crossings?.[c];if(u){let[p,d,Q,E]=u,M=Q-p,F=E-d,P=Math.min(1,Math.max(0,((f*2-p)*M+(h*2-d)*F)/(M*M+F*F)));if(Math.hypot(f*2-p-P*M,h*2-d-P*F)<27)return Ui.find(V=>V.id==="ferry")}let g=r(f,h);if(g)return g;if(A&&Math.abs(f*2-A.position[0])<78&&Math.abs(h*2-A.position[1])<140){for(let p=1;p<=11;p++)if(r(f,h+p)===A)return A}let w=Math.min(22,Math.ceil((o.pointerType==="touch"?6:2)*n/l.width));for(let p=1;p<=w;p++){let d=r(f-p,h)||r(f+p,h)||r(f,h-p)||r(f,h+p);if(d)return d}}}function su({points:n,x:e,y:t,sprite:A,from:i,to:s,rest:r}){let o=Math.asin((2*r-i-s)/(s-i));return Array.from({length:97},(a,l)=>{let f=(i+(s-i)*(.5+.5*Math.sin(o+l*Math.PI/48)))*(n.length-1),h=Math.floor(f),[u,g]=n[h],[w,p]=n[h+1],d=(u+(w-u)*(f-h)-e)*100/A.w,Q=(g+(p-g)*(f-h)-t)*100/A.h;return{transform:"translate("+d+"%,"+Q+"%)"}})}function ru(n,e,t){let A=n.parentElement,i=A.closest(".stage"),s=A.querySelector(".tip"),r=i.querySelector("#color"),o=matchMedia("(prefers-reduced-motion: reduce)"),a=document.createElement("div");a.className="portable-map",a.tabIndex=0,a.setAttribute("role","group"),a.setAttribute("aria-label","Hover, tap or use arrow keys to light up seven islands. Press Enter to explore or Escape to start over."),n.before(a),a.append(A.querySelector(".poster")),i.classList.add("portable"),s.hidden=!0;let l=L1(),c=[...Ui].sort((pe,ee)=>pe.position[0]-ee.position[0]),f=new Map,h=null,u=!1,g=2,w=pe=>t.full||t.has(pe);function p(pe,{x:ee,y:se,w:ze,h:tt}){return pe.classList.add("ink-layer"),Object.assign(pe.style,{left:ee/ka*100+"%",top:se/bc*100+"%",width:ze/ka*100+"%",height:tt/bc*100+"%"}),pe}function d(pe,ee){return p(pe,ee),a.append(pe),pe}function Q(pe,ee=!0){let se=new Image;return se.alt="",se.draggable=!1,se.src=Qc(pe.src),ee?d(se,pe):p(se,pe)}for(let[pe,ee]of Object.entries(iu))f.set(pe,Q(ee));let E=nu.map(pe=>({trip:pe,img:Q(pe.sprite),frames:su(pe)})),{cols:M,rows:F,sheets:P}=Qs.motion,V=P.map(pe=>{let ee=d(document.createElement("canvas"),pe);ee.width=pe.w,ee.height=pe.h,ee.setAttribute("aria-hidden","true"),ee.dataset.zone=pe.zone;let se={sheet:pe,surface:ee,context:ee.getContext("2d")};if(pe.vehicle){ee.dataset.vehicle=pe.vehicle;let ze=tt=>{let[De,,ht]=tt[Math.floor(tt.length/2)];return(De+ht)/2};se.start=ze(pe.boxes[0]),se.end=ze(pe.boxes.at(-1))}return se}),q=0,x=0,y=null,O=!0,ne=V.filter(pe=>pe.sheet.vehicle),re=V.find(pe=>pe.sheet.zone==="hk"&&!pe.sheet.vehicle),ce=(pe,ee=a.getBoundingClientRect())=>l(pe,ne,ee,re.on?re.index:-1);function ue(pe){let ee=Math.min(.1,Math.max(0,pe-q)/1e3);q=pe;for(let se of V){let{sheet:ze,context:tt,source:De}=se;if(!se.on||!De?.naturalWidth)continue;let{w:ht,h:St}=ze,k=ze.cols??M;if(ze.vehicle){let Qe=h?.zone===ze.zone?y:null;se.progress=za(se,Qe,se.start,se.end,ee,ze.zone)}else se.progress=(se.progress+ee/Na)%1;let Pe=ze.vehicle?Math.round(se.progress*(ze.boxes.length-1)):Math.floor(se.progress*M*F);se.index!==Pe&&(se.index=Pe,tt.clearRect(0,0,ht,St),tt.drawImage(De,Pe%k*ht,Math.floor(Pe/k)*St,ht,St,0,0,ht,St))}x=requestAnimationFrame(ue)}function de(){let pe=!1;for(let ee of V){let se=!o.matches&&w(ee.sheet.zone);se!==ee.on&&(ee.surface.classList.toggle("lit",se),Object.assign(ee,{on:se,index:-1,progress:0,phase:null,returning:!1}),se&&ee.context.clearRect(0,0,ee.sheet.w,ee.sheet.h)),!(!se||!O)&&(pe=!0,ee.source||(ee.source=new Image,ee.source.src=Qc(ee.sheet.src)))}pe&&!x&&(q=performance.now(),x=requestAnimationFrame(ue)),!pe&&x&&(cancelAnimationFrame(x),x=0)}function Be(){de();let pe=t.full||u;for(let[ee,se]of f)se.classList.toggle("lit",pe?ee==="all":t.has(ee));for(let ee of E){let{trip:se,img:ze,frames:tt}=ee,De=w(se.zone)||w(se.landing);ze.classList.toggle("lit",u||De),De&&!o.matches?(ee.motion??=ze.animate(tt,{duration:se.period*1e3,iterations:1/0}),O?ee.motion.playState==="paused"&&ee.motion.play():ee.motion.pause()):(ee.motion?.cancel(),ee.motion=null)}}function fe(){if(!h)return;let{zone:pe,id:ee}=h,se=a.getBoundingClientRect(),ze=A.getBoundingClientRect(),tt=s.offsetWidth/2+10,De={photography:[.29,.21],reading:[.19,.39],balloon:[.38,.3],hk:[.39,.86],pit:[.44,.303],to:[.865,.24],podcast:[.485,.824],jewelry:[.89,.65],route:[.52,.85]};["boc","water","ridge"].includes(ee)&&(De.hk=[.086,.395]),["fence","bridge","pausch"].includes(ee)&&(De.pit=[.46,.86]);let[ht,St]=De[ee==="balloon"?ee:pe],k=Math.max(tt,Math.min(document.documentElement.clientWidth-tt,se.left+se.width*ht));s.style.left=k-ze.left+"px",s.style.top=Math.max(s.offsetHeight+8,se.top-ze.top+se.height*St)+"px"}function We(pe,ee=null){y=ee,h!==pe&&(h=pe,a.style.cursor=pe?"pointer":"default",s.hidden=!pe,pe&&(t.visit(pe.zone),s.querySelector("b").textContent=pe.name,s.querySelector("span").textContent=pe.location,s.style.setProperty("--tone","#"+pe.color.toString(16).padStart(6,"0")),fe()),Be())}let Ve=()=>We(null);function it(pe){if(!pe)return Ve();t.visit(pe.zone),Ve(),Be(),e(pe.destination)}function wt(){t.clear(),Ve(),Be()}r.onclick=()=>{t.toggle(),Ve(),Be()},i.querySelector("#reset").onclick=wt,new IntersectionObserver(pe=>{O=pe.at(-1).isIntersecting,O||Ve(),Be()}).observe(a),Be(),a.addEventListener("pointermove",pe=>{if(pe.pointerType==="touch")return;let ee=a.getBoundingClientRect();We(ce(pe,ee),(pe.clientX-ee.left)*ka/ee.width)}),a.addEventListener("pointerleave",Ve),a.addEventListener("pointercancel",Ve),a.addEventListener("click",pe=>it(pe.pointerType==="mouse"&&ne.some(ee=>ee.sheet.vehicle===h?.id)?h:ce(pe))),a.addEventListener("blur",Ve),a.addEventListener("keydown",pe=>{if(pe.key==="Escape"){wt();return}if(pe.key==="Enter"||pe.key===" "){pe.preventDefault(),it(h);return}if(!["ArrowLeft","ArrowRight"].includes(pe.key))return;pe.preventDefault();let ee=pe.key==="ArrowLeft"?-1:1,se=h?c.indexOf(h):ee===1?-1:0;We(c[(se+ee+c.length)%c.length])});for(let pe of i.querySelectorAll("[data-object]")){let ee=Ui.find(se=>se.id===pe.dataset.object);for(let se of["pointerenter","focus"])pe.addEventListener(se,()=>We(ee));for(let se of["pointerleave","blur","click"])pe.addEventListener(se,Ve)}window.addEventListener("blur",Ve),o.addEventListener("change",Be),new ResizeObserver(fe).observe(a);let vt=0;async function pt(pe){let ee=++vt;if(g===pe)return!0;let se=pe===2?{plates:iu,sprites:nu.map(De=>De.sprite),sheets:P}:yc[pe];if(!se)throw Error("Missing palette "+pe);let ze=Object.entries(se.plates).map(([De,ht])=>[De,Q(ht,!1)]),tt=se.sprites.map(De=>Q(De,!1));if(await Promise.all([...ze.map(([,De])=>De),...tt].map(De=>De.decode())),ee!==vt)return!1;for(let[De,ht]of ze)f.get(De).replaceWith(ht),f.set(De,ht);return E.forEach((De,ht)=>{De.img.src=tt[ht].src,p(De.img,se.sprites[ht]),De.frames=su({...De.trip,sprite:se.sprites[ht]}),De.motion?.effect.setKeyframes(De.frames)}),V.forEach((De,ht)=>{De.sheet={...P[ht],...se.sheets[ht]},De.source=null,De.index=-1,p(De.surface,De.sheet),De.surface.width=De.sheet.w,De.surface.height=De.sheet.h}),g=pe,Be(),!0}return{setPaint:pt,preview(pe){u=pe,Be()},detail(pe){return g===2?xc[pe]:Qc(yc[g].detail[pe])}}}var Yt=document.querySelector("dialog"),Va={about:["Hi, I\u2019m Clara.","I\u2019m a product designer based in Toronto. I studied architecture in Hong Kong and Pittsburgh. Travel and photography are a big part of my life. I also make jewelry, listen to K-pop and build small tools.",["work","photography","podcast","archive"]],hk:["Hong Kong","I studied architecture at the Chinese University of Hong Kong and later worked at Aedas. Now I\u2019m building a pixel version of the city.",["ferry","pixel","pit"]],pit:["Pittsburgh","I moved to Pittsburgh for graduate school at Carnegie Mellon. This chapter brings together architecture, studio work and research.",["fence","skywalk","to"]],to:["Toronto","I design digital products and make small tools. Here are a few examples of what I work on.",["work","build"]],pixel:["Pixel Hong Kong","An ongoing experiment in recreating the city, one pixel at a time.",["build","hk"]],build:["Build","Experiments in code, from small personal tools to collaborative products.",["pixel"],["StoryForge","MemoBook","Design Atlas"]],jewelry:["Jewelry","Small objects I make by hand. A place for sketches, material experiments and finished pieces.",["photography","reading","archive"]],reading:["Reading & writing","Reading notes, research questions and papers on design, architecture and human\u2013computer interaction.",["pit","archive"]],podcast:["HCI Insiders","Three of us sit down with our headphones on. The recording light comes on, and the conversation begins.",["reading","photography","archive"]],fence:["The Fence","Students at Carnegie Mellon repaint these rails by hand. In this model, I drew CMU across both rails.",["pit","skywalk"]],skywalk:["Walking to the Sky","Jonathan Borofsky\u2019s sculpture on the Carnegie Mellon campus. Seven figures walk up the pole while three others watch from below.",["pit","reading"]],ferry:["Star Ferry","A crossing of Victoria Harbour, with Hong Kong\u2019s hillside skyline in view.",["hk","pixel"]],photography:["Travel & photography","Travel is a big part of my life. Here, I get to fit five places into a single frame.",[]],"3bx":["3BX Design System","As the startup\u2019s second designer, I co-developed the design system and designed inventory management and creator profiles for a social platform and NFT marketplace.",["passion","archive"]]},ou=[["photography","The whole island","All five places"],["paris","Paris","Eiffel Tower"],["nyc","New York","Statue of Liberty"],["rome","Rome","Colosseum"],["tokyo","Tokyo","Tokyo Tower"],["beijing","Beijing","Temple of Heaven"],["balloon","Up in the air","Hot air balloon"]],KA,xr,on,Xa,Bc=Yt.querySelector("figure"),Wa=Yt.querySelector("img"),VA=document.querySelector("#paint"),Fi=Yt.querySelector(".other-styles"),Rc=document.createElement("optgroup");Rc.label="Illustrated palettes";var Dc=document.createElement("optgroup");Dc.label="Earlier studies";for(let n of[...VA.options])+n.value!=2&&Fi.add(n.cloneNode(!0)),Dc.append(n);for(let{name:n,mode:e}of zi){Rc.append(new Option(n,e));let t=document.createElement("button");t.dataset.sample=e,t.textContent=n,Fi.before(t)}VA.append(Rc,Dc);VA.value="2";var Ni=Yt.querySelector("#detail-palette");for(let{name:n,mode:e}of wn)Ni.add(new Option(n,e));Ni.onchange=()=>Uc(+Ni.value);var bs=Nc(VA,n=>Pr(n,!0));VA.onchange=()=>Pr(+VA.value,!0);Fi.onchange=()=>Uc(+Fi.value);var au=[...Yt.querySelectorAll("[data-sample]")],Cr=document.querySelector("#character"),Oa=Yt.querySelector('[aria-label="Change character"]'),Tc=Yt.querySelector("#fence-views"),xs=!1;for(let n of Tc.querySelectorAll("button"))n.onclick=()=>{xs=n.dataset.view==="oblique",Ai(Sr)};var Sr=2,lu=document.getElementById("color"),Ya=zc(lu),Li=2,br=0,Cc=0,Pc=!1;function Fn(){if(Pc=!1,!br)return;clearTimeout(br),br=0,(KA||xr).preview(!1)}var cu=document.querySelector(".map");cu.addEventListener("pointermove",n=>{(n.movementX||n.movementY)&&Fn()});for(let n of["pointerdown","focusin"])cu.addEventListener(n,Fn);for(let n of document.querySelectorAll("[data-object]"))for(let e of["pointerenter","focus"])n.addEventListener(e,Fn);lu.addEventListener("click",Fn);document.querySelector("#reset").addEventListener("click",Fn);document.querySelector("#base").addEventListener("change",Fn);async function Pr(n,e=!1){let t=++Cc;Pc=e,bs.busy(!0);try{if(KA)KA.setPaint(n);else if(!await xr.setPaint(n))return;if(t!==Cc)return}catch(A){if(t!==Cc)return;console.warn("Palette unavailable",A),VA.value=Ni.value=Li,bs.busy(!1),bs.error();return}Li=n,VA.value=Ni.value=Li,bs.sync(),bs.busy(!1),Yt.open&&on&&Ai(n),Pc&&!Yt.open&&Ya.empty&&!Ya.full&&((KA||xr).preview(!0),clearTimeout(br),br=setTimeout(Fn,3e3))}function fu(n){Cr.value=n,KA?.setCharacter(+n),Yt.open&&!Bc.hidden&&Ai(Sr)}Cr.onchange=()=>fu(Cr.value);for(let n of Oa.querySelectorAll("button"))n.onclick=()=>fu(n.dataset.look);function Ai(n){if(!on)return;let e=on==="photography"?Xa:on==="about"?"portrait":on,t=ou.find(i=>i[0]===e)?.[2]||Va[on][0];for(let i of Yt.querySelectorAll("[data-stop]"))i.setAttribute("aria-pressed",String(i.dataset.stop===e));if(!KA){Wa.src=xr.detail(e),Wa.alt=t+" \xB7 "+VA.selectedOptions[0].textContent,Sr=Li;return}Sr=n,Oa.hidden=on==="photography"&&Xa!=="photography"||!["about","podcast","reading","jewelry","photography"].includes(on);for(let i of Oa.querySelectorAll("button"))i.setAttribute("aria-pressed",String(+i.dataset.look==+Cr.value));Tc.hidden=e!=="fence";for(let i of Tc.querySelectorAll("button"))i.setAttribute("aria-pressed",String(i.dataset.view==="oblique"===xs));let A=n===2&&!xs&&document.querySelector("#base").value==="0"&&(Oa.hidden||Cr.selectedOptions[0]?.hasAttribute("data-print"));Wa.src=A?xc[e]:KA.closeUp(e,Math.max(0,n),n===-1,xs?.43:void 0,xs).toDataURL("image/png"),Wa.alt=t+" \xB7 "+(n<0?"Black and white model":VA.querySelector('[value="'+n+'"]').textContent),Fi.value=n>=0&&n<11&&n!==2?String(n):"",Fi.classList.toggle("picked",!!Fi.value),au.forEach(i=>i.setAttribute("aria-pressed",String(+i.dataset.sample===n)))}function Uc(n){n>=0?Pr(n):Ai(n)}au.forEach(n=>n.onclick=()=>Uc(+n.dataset.sample));var Sc={work:"Selected Work",passion:"Passion Projects"};function Br(n){if(Fn(),Sc[n]){Yt.close(),location.hash==="#"+n?document.getElementById(n).scrollIntoView():location.hash=n;return}if(!Va[n])return;let[e,t,A,i=[]]=Va[n];on=["about","hk","pit","to","jewelry","reading","podcast","photography","skywalk","ferry","fence"].includes(n)?n:null,Bc.hidden=!on,Yt.classList.toggle("travel",n==="photography"),Yt.classList.toggle("rails",n==="fence"),xs=!1,Xa="photography",Yt.scrollTop=0,document.querySelector("#title").textContent=e,Yt.querySelector(".info").innerHTML="<p>"+t+"</p>"+A.map(s=>s==="archive"?'<a href="'+document.querySelector("#archive-link").getAttribute("href")+'">Archive<span>\u2197</span></a>':'<button data-page="'+s+'">'+(Sc[s]??Va[s][0])+"<span>"+(Sc[s]?"\u2193":"\u2197")+"</span></button>").join("")+i.map(s=>"<div>"+s+"</div>").join(""),n==="photography"&&Yt.querySelector(".info").insertAdjacentHTML("beforeend",ou.map(([s,r,o])=>'<button data-stop="'+s+'">'+r+"<span>"+o+"</span></button>").join("")),Bc.hidden||Ai(+VA.value),Yt.open||Yt.showModal()}document.addEventListener("click",n=>{let e=n.target.closest("[data-stop]");if(e){Xa=e.dataset.stop,Ai(Sr);return}let t=n.target.closest("[data-page]");t&&Br(t.dataset.page)});document.querySelector("#close").onclick=()=>Yt.close();Yt.onclick=n=>{if(n.target===Yt){let e=Yt.getBoundingClientRect();(n.clientX<e.left||n.clientX>e.right||n.clientY<e.top||n.clientY>e.bottom)&&Yt.close()}};var ti=document.querySelector(".tools details");document.addEventListener("pointerdown",n=>{ti.open&&!ti.contains(n.target)&&(ti.open=!1)});ti.addEventListener("keydown",n=>{n.key==="Escape"&&ti.open&&(ti.open=!1,ti.querySelector("summary").focus())});var Tr=document.querySelector("#world");function hu(){if(Tr.closest(".portable"))return;Fn(),KA=null,ti.open=!1,Yt.classList.add("portable"),xr=ru(Tr,Br,Ya);let n=Li;Li=2,VA.value=Ni.value=Li,bs.sync(),n!==2&&wn.some(e=>e.mode===n)&&Pr(n),Yt.open&&on&&Ai(2)}Tr.addEventListener("webglcontextlost",hu,{once:!0});try{Tr.getContext("webgl2",{alpha:!0,antialias:!1,powerPreference:"low-power"})&&(KA=Au(Tr,Br,null,Ya))}catch(n){console.warn("3D map unavailable. Using the illustrated map.",n)}KA||hu();{let n=new URLSearchParams(location.search),e=document.getElementById("base"),t=n.get("base");KA&&[...e.options].some(s=>s.value===t)&&(e.value=t,e.onchange());let A=n.get("paint");[...(KA?VA:Ni).options].some(s=>s.value===A)&&Pr(+A),n.get("all")==="1"&&document.getElementById("color").click();let i=n.get("scene");(i==="build"||i==="about")&&Br(i),["pit","hk","photography","fence","to","podcast","reading","jewelry"].includes(i)&&(Br(i),n.has("base")&&!n.has("paint")&&Ai(-1))}})();
