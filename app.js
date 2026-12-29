(()=>{function ge(s){const y=r=>s.querySelector(".dp-"+r),L=[...s.querySelectorAll(".dp-frame")].map(r=>({el:r,x:r.transform.baseVal[0].matrix.e,name:r.querySelector(".dp-name"),outline:r.querySelector(".dp-outline"),note:r.querySelector(".dp-note")})),o=y("panel"),E=[...s.querySelectorAll(".dp-view")],m=y("pointer"),x=m.querySelector("circle"),g=y("tools"),i=y("drag"),I=y("empty"),A=y("selected"),q=y("bullets"),M=y("progress"),b=y("generating"),h=(r,d,t,C=1)=>r.setAttribute("transform","translate("+d+" "+t+") scale("+C+")"),c=(r,d)=>r.setAttribute("opacity",d),u=r=>{const d=Math.max(0,Math.min(1,r));return d*d*(3-2*d)},N=(r,d,t)=>r+(d-r)*t,e=1.55,n=2.55,p=3.75,B=4.85,Q=6.45,w=7.65,k=8.85,P=10.65,F=12.65,v=14.6,z=18.65,D=[[0,250,200,"idle"],[e,395,431],[n,24,115,"drag"],[p,497,461,"drag"],[B,380,431],[Q,126,348],[w,380,431],[k+.15,329,232,"idle"],[P,385,431],[P+.83,286,312,"idle"],[F,385,431],[F+.83,244,355,"idle"],[v,391,431],[v+.7,405,462,"idle"]],U=[0,e,B,k,P,F];return r=>{const d=r%20,t=(l,a)=>u((d-l)/a),C=t(z,.88),S=t(v+.08,.7)-C,f=t(B,.74)-t(v,.65),O=1+.19*f-.09*S,X=522-127*f+117*S,Y=300-233*O;h(o,X,Y,O),c(o,1-t(v+.08,.45)+t(z+.34,.62)),c(g,(1-f)*(1-S));const j=d>=z?0:U.findLastIndex(l=>d>=l),J=j?t(U[j],.22):1;E.forEach((l,a)=>{c(l,j===a?J:a===j-1?1-J:0),j===a&&h(l,9*(1-J),0)});const Z=t(p,.18);c(I,1-Z),c(A,Z),c(q,t(Q,.16)*(1-t(k,.25))),c(b,t(w,.14)),M.setAttribute("width",200*t(w,k-w));const K=d>=n&&d<p;for(const[l,a]of L.entries()){const T=l-t(P,.38)-t(F,.38),ye=1+.47*f,he=N(a.x,201+T*320,f)+(190+310*l-a.x)*S,me=164-66*f+108*S;h(a.el,he,me,ye),c(a.el,1-f*Math.min(1,Math.abs(T))),c(a.name,(1-S)*(1-f)),c(a.outline,t(p,.12)*(1-t(v,.23)));const ne=t(v+.61+.23*l,.53)-t(z,.3);c(a.note,ne),h(a.note,-135,-156-34*ne)}const R=D.findLastIndex(l=>d>=l[0]),[oe,re,ie,_]=D[R],[ce,ae,de,le]=D[R+1]||D[R],$=(l,a,T)=>T==="drag"?[l,a]:[X+O*l,Y+O*a],[V,W]=$(re,ie,_),[ue,pe]=$(ae,de,le),ee=K?t(n,p-n):t(ce-.68,.68),te=N(V,ue,ee),se=N(W,pe,ee);K&&(i.setAttribute("x",V),i.setAttribute("y",W),i.setAttribute("width",te-V),i.setAttribute("height",se-W)),c(i,Number(K));const G=_?1:t(oe,.4);x.setAttribute("r",6+23*G),c(x,1-G),h(m,te,se,1-.23*Math.sin(G*Math.PI)),c(m,t(.4,.5)*(1-t(v+.08,.34))*(1-t(w+.18,.33)+t(P-.9,.35)))}}const H=matchMedia("(prefers-reduced-motion: reduce)");function be(s,y){const L=s.querySelector(".cj-pause"),o=s.querySelector("video"),E=s.classList.contains("cj-map"),m=s.querySelector(".at-sheet"),x=s.classList.contains("cj-photos"),g=y(s,E,m,x);let i=H.matches,I=!1,A=!E&&!m&&!x,q=!1,M,b,h=i&&s.classList.contains("cj-doc")?17:i&&!m&&!x?2.5:0;function c(e){b||(b=e),e-b>=32&&(h+=Math.min(e-b,100)/1e3,b=e,g(h)),M=requestAnimationFrame(c)}function u(){const e=!I||document.hidden;s.classList.toggle("cj-away",e),s.classList.toggle("cj-paused",i),s.classList.toggle("is-playing",!i),L.classList.toggle("is-paused",i),L.setAttribute("aria-label",(i?"Play ":"Pause ")+s.closest("article").dataset.name+" demo"),L.hidden=!A,cancelAnimationFrame(M),b=0;const n=A&&!e&&!i&&!q;n&&g&&(M=requestAnimationFrame(c)),o&&(n?o.play().catch(p=>{p.name!=="AbortError"&&(i=!0,u())}):o.pause())}if(L.addEventListener("click",()=>{i=!i,u()}),H.addEventListener("change",()=>{i=H.matches,u()}),document.addEventListener("visibilitychange",u),new IntersectionObserver(e=>{I=e[e.length-1].intersectionRatio>=.2,u()},{threshold:.2}).observe(s),o){let n=function(){o.duration&&(q||(e.value=o.currentTime),e.style.setProperty("--p",100*e.valueAsNumber/o.duration+"%"),e.setAttribute("aria-valuetext",Math.round(e.valueAsNumber)+" seconds"))};var N=n;const e=s.querySelector(".sf-scrub");o.muted=!0,o.addEventListener("loadedmetadata",()=>{e.max=o.duration,e.hidden=!1,n()}),o.addEventListener("timeupdate",n),o.addEventListener("error",()=>{A=!1,e.hidden=!0,u()}),e.addEventListener("pointerdown",p=>{e.setPointerCapture(p.pointerId),q=!0,o.pause()}),e.addEventListener("input",()=>{o.currentTime=Math.min(e.valueAsNumber,o.duration-.04),n()}),e.addEventListener("lostpointercapture",()=>{q=!1,u()})}else if(m)m.decode().then(()=>{s.style.setProperty("--atlas-art","url("+JSON.stringify(m.currentSrc)+")"),s.classList.add("at-ready"),A=!0,g(h),u()},()=>{});else if(E||x){const e=Array.from(s.querySelectorAll("img"));Promise.all(e.map(n=>n.complete?n.naturalWidth>0:new Promise(p=>{n.onload=()=>p(!0),n.onerror=()=>p(!1)}))).then(n=>{n.every(Boolean)&&(A=!0,g(h),u())})}else g&&g(h);u()}be(document.querySelector(".pilot-card .cj-doc"),ge);})();
(()=>{var ei="ink trim stone wall roof light pane accent red gold wood pine leaf lawn plaza strata sea deep pink iron".split(" "),lh=[["Lagoon","Tangerine roofs, lime foliage and clear mint water.","75503d fff5d7 ebddb0 ebc18c ea8766 b7f5e5 55c8bf 84e7cf e7664a f4c362 c48458 54a06a a9d96c c9de84 eeddb3 67dace 85edcf 537c6d f18a97 b56842"],["Campsite","Stream blue, leafy greens and honey yellow.","593c34 fff1d6 a6beef f9d189 89a6e1 b4eeff 6789c8 f19c77 e96956 f6c166 b97551 51985a 88d676 e6f99c d0ee8e 77ab51 99e8f5 494d81 f4a2ad 845238"],["Sardine","Marine blues with tin highlights, salmon and butter.","14203f fff9df b6cad1 ffe4ae 3089c0 84d6e5 228bb7 44b3d1 f48368 fbd366 b47a4e 498a69 75bdaf b9e8bf f5e3bd 279ecc 65c4dd 1c4972 f6b9a0 23699b"],["Sorbet","Pistachio, peach and blush with a soft russet outline.","90442f fff1d5 f8d8b8 ffe4c2 f6acb2 c5dbea 97b5d0 b1cd75 f38c83 f9d58a d99574 9cac60 c1da83 e0e7a9 fbe2b5 f5b7ac badce2 a17684 f8b8c7 b26c6a"],["Boardwalk","Custard, misty blue and a strawberry red accent.","7f3d29 fff4d6 ffe3a7 ffeeab ee9582 c2d9eb 88b0d3 8dbdd4 e77868 f4bf61 c88a67 799d6b adcc86 cde3ac ffebac cfa070 99d8ce 6d7398 f4b7b4 6a86b1"],["Hotpot","Vermilion, black ink and pale blue with touches of gold.","693e21 fff9e2 f8ddc6 ffe2c4 f45238 bddded 86b9d6 e74a32 f23727 fabe43 d96830 43592e 7c944e c7cd88 f8ddbe 97c5d9 87c3db 161811 f89675 24201a"],["Matsuri","Ivory, gold and lantern red under an indigo sky.","644128 fff7df ead9ac f9ebb9 307f9e b6dddf 428cae d73544 e44449 f0c449 bc8746 406642 76c6af b5df9b f9efcc c49b53 75bcca 16336a e88991 f3bc54"]],ch=[["roof","leaf","sea","wall"],["leaf","gold","wood","light"],["deep","pane","wall","red"],["leaf","pink","wall","light"],["wall","roof","pane","ink"],["red","deep","gold","pane"],["deep","red","gold","plaza"]],ti=lh.map(([n,e,t],A)=>{let i=t.split(" ").map(r=>"#"+r);if(i.length!==ei.length)throw Error("Invalid palette "+n);let s=Object.fromEntries(ei.map((r,o)=>[r,i[o]]));return{name:n,description:e,colors:i,mode:A+11,chips:ch[A].map(r=>s[r])}}),fh={trim:"fffefa ffffff fffdf4 fff6e7 ffedc5 ffedc9 ffece1",stone:"f2f4f6 ced5db ffdfce dddddd e3bb87 ffe7c2 ded6cc 85959a b2c1c9 f3dfbf",wall:"efd7a2 ffdda9 ffdfad ffdaca ffe6bd",roof:"fba792 ed836b fecebb 6eab9d ff8b62",light:"97cbdb 87c6e2 aad4e6 b9e1fa 9dc6dd 9dcfdc b9e3ef 95c7dd 87bac9 79afc8",pane:"84a9c6 99bed1 8299a7 919da6 88a0a7 7e93ba 87bbcf 5896b3 6490bc",accent:"575e76 9ad6c1 439f90 4abeb3 72baa3 449e91 547ca9 5091af 427982 3669aa",red:"d32640 f34530 f35b56 e0694c e95854 fe706b e76862 fa897c ed716e dc5552 e45b48 e88966",gold:"ffb345 ffc235 ffce5e ffb420 fdd358 f4b834 f4af49 feeaad ffbf34 fabb58 f8c575 ffb67e ffac53 e8be7f",wood:"b3aeaa d59a70 cd8451 e0a070 c5744b 935d46 d98d63 e4944e b45640 995344",pine:"518677 3e9983 41937d 74b5a2 297466 87c9b3",leaf:"a5cfb9 8ecb96 afce99 99d7b0 86aa69 82ceb1 b5d797 9ad6bc",lawn:"b7d491 add19a c6dfae c6dfb9",sea:"7bcadb 77cbe6",deep:"243d52 354f5b 354460 486474 434955 284358 536884 7a5167 50868c 417d84 2e6574 39597c 42787c 416879 277775 387c91 253b63 9baab5",pink:"ffc3d5 e7c6e0 fdc0d1 e5d7ed ffced0",ink:"9d1c3a 29202d 1a1522 2c3042 573445 423447 503d48 633b34 2f384a 383b49 904d35 743933"},uh=Object.fromEntries(Object.entries(fh).flatMap(([n,e])=>e.split(" ").map(t=>[t,n]))),hh={mall:{"6eab9d":"accent",e8be7f:"wood","99d7b0":"pine",a5cfb9:"pine"},gates:{"575e76":"roof","988ca6":"accent","84a9c6":"light","97cbdb":"pane"},studio:{aad4e6:"accent","87c6e2":"pane"},city:{aad4e6:"pane",ffffff:"wall"},water:{"9ad6c1":"stone"},route:{b9e1fa:"light","919da6":"accent"},bridge:{f4b834:"wood"},maples:{fe8655:"roof",f5ab3e:"gold",e23f39:"red",c33443:"red",f77454:"roof"},cn:{fecebb:"accent"},beijing:{"2354a1":"deep","18396e":"ink","3f78ba":"pane",c83832:"red","872b32":"wood",318985:"sea",eeeef1:"trim",ffcb53:"gold"},paris:{c5744b:"iron",995344:"iron"},nyc:{"439f90":"leaf","82ceb1":"lawn"},photography:{"9ad6c1":"lawn"},rome:{e0a070:"wall",ffdda9:"trim",995344:"wood"},balloon:{"4abeb3":"sea",ff8b62:"roof"},podcast:{ffe6bd:"wall",536884:"deep","7e93ba":"pane"}};function Tc(n,e,t){let A=e.getHexString();if(t?.terrace!=null){let r=t.terrace;return ei.indexOf(["plaza","strata","stone","strata","light"][r])}let i=hh[n]?.[A]||uh[A];if(i)return ei.indexOf(i);let s=(e.r+e.g+e.b)/3;return ei.indexOf(s<.083?"ink":s>.68?"trim":e.g>e.r&&e.g>e.b?"leaf":e.b>e.r?"pane":e.r>e.g*1.45?"wood":"stone")}var Br=["Gouache","Macaron","Screen Print","Tide","Matcha","Blue hour","Opal","Papercut","Hibiscus","Blueprint","Lantern"],Ai=[...Br,...ti.map(n=>n.name)],dh=[[2,"#efa0af","#ffdc87","#77c5c2","#62537a"],[4,"#285346","#98b96a","#f5d36b","#ee9080"],[3,"#273a94","#76c3ee","#eaefef","#f88a6a"],[0,"#3e789b","#65af94","#fac460","#e06c56"]].map(([n,...e])=>({mode:n,name:Ai[n],chips:e})),on=[...dh,...[16,15,14,13,11,12].map(n=>ti.find(e=>e.mode===n))];function gh(n,e=Math.random){let t=on.filter(A=>String(A.mode)!==n);return t[Math.floor(e()*t.length)].mode}var Fc="portfolio27.islandPalette";function Dc(){let n;try{n=sessionStorage.getItem(Fc)}catch{}return gh(n)}function Ya(n){try{sessionStorage.setItem(Fc,String(n))}catch{}}function Rc(n){let e=document.createElement("span");e.className="inks",e.setAttribute("aria-hidden","true");for(let t of n){let A=document.createElement("i");A.style.setProperty("--pigment",t),e.append(A)}return e}function zc(n,e){let t=document.querySelector("#palette"),A=document.querySelector("#palette-menu"),i=document.querySelector("#palette-label"),s=document.querySelector(".palette-status"),r=t.parentElement,o=document.querySelector(".site-header"),a=on.map(({mode:g,name:d,chips:x})=>{let E=document.createElement("button");return E.type="button",E.tabIndex=-1,E.setAttribute("role","menuitemradio"),E.append(Rc(x),d),E.onclick=()=>{p(!0),e(g)},A.append(E),E}),l;function c(g){l=g;let d=on.find(E=>E.mode===l);i.textContent=Ai[l],t.setAttribute("aria-label","Palette, "+i.textContent);let x=Rc(d?.chips||[]);x.hidden=!d,t.querySelector(".inks").replaceWith(x),a.forEach((E,m)=>E.setAttribute("aria-checked",String(on[m].mode===l)))}function f(){if(A.hidden)return;let g=t.getBoundingClientRect(),d=g.top-(o?.offsetHeight||0)-16,x=window.innerHeight-g.bottom-16,E=d<38*a.length+14&&x>d,m=Math.max(90,E?x:d);A.style.setProperty("--row",Math.max(34,Math.floor((m-14)/a.length))+"px"),A.classList.toggle("below",E),A.style.setProperty("--available",m+"px")}function u(g){let d=a[(g+a.length)%a.length];d.focus({preventScroll:!0});let x=d.offsetTop-6,E=d.offsetTop+d.offsetHeight+6;x<A.scrollTop?A.scrollTop=x:E>A.scrollTop+A.clientHeight&&(A.scrollTop=E-A.clientHeight)}function h(){A.hidden=!1,t.setAttribute("aria-expanded","true"),f(),u(Math.max(0,on.findIndex(g=>g.mode===l)))}function p(g=!1){A.hidden||(A.hidden=!0,t.setAttribute("aria-expanded","false"),g&&t.focus({preventScroll:!0}))}t.onclick=()=>A.hidden?h():p(),t.onkeydown=g=>{["ArrowUp","ArrowDown"].includes(g.key)&&(g.preventDefault(),h())},A.onkeydown=g=>{let d=a.indexOf(document.activeElement);if(g.key==="Escape"){g.preventDefault(),p(!0);return}if(g.key==="Tab"){p(!0);return}let x={ArrowUp:d-1,ArrowDown:d+1,Home:0,End:a.length-1};if(Object.hasOwn(x,g.key)){g.preventDefault(),u(x[g.key]);return}if(!(!/^[a-z]$/i.test(g.key)||g.metaKey||g.altKey||g.ctrlKey))for(let E=1;E<=a.length;E++){let m=(d+E)%a.length;if(on[m].name[0].toLowerCase()===g.key.toLowerCase()){u(m);return}}},document.addEventListener("pointerdown",g=>{r.contains(g.target)||p()}),document.addEventListener("focusin",g=>{r.contains(g.target)||p()}),window.addEventListener("resize",f),window.addEventListener("scroll",f,{passive:!0}),c(n);let M;return{sync:c,busy(g){t.setAttribute("aria-busy",String(g)),s.textContent=""},error(){s.textContent="Couldn\u2019t load this palette. Keep the palette-assets folder next to the page and try again.",clearTimeout(M),M=setTimeout(()=>s.textContent="",6e3)}}}function Tr(n){return n.pointerType==="mouse"&&n.movementX===0&&n.movementY===0}var Ja=new Set(["hk","pit","to","photography","reading","podcast","jewelry"]);function Lc(){let n=new Set,e=!1,t=!1;return{clear(){n.clear(),e=t=!1},reveal(){e=!0},shouldRestartForPalette(A,i){return A!==i&&n.size===Ja.size},get full(){return e||n.size===Ja.size},get empty(){return!t&&!n.size},visit(A){this.full||(A==="route"?t=!0:Ja.has(A)&&n.add(A))},has(A){return A==="route"?t:n.has(A)}}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var uf=0,Pl=1,hf=2;var ur=1,df=2,un=3,yn=0,xA=1,GA=2,sn=0,li=1,Cl=2,Bl=3,Tl=4,gf=5,Wn=100,pf=101,mf=102,Mf=103,wf=104,Ef=200,Qf=201,vf=202,xf=203,to=204,Ao=205,yf=206,If=207,bf=208,Sf=209,Pf=210,Cf=211,Bf=212,Tf=213,Ff=214,To=0,Fo=1,Do=2,ci=3,Ro=4,zo=5,Lo=6,Uo=7,No=0,Df=1,Rf=2,Cn=0,zf=1,Lf=2,Uf=3,Nf=4,Xf=5,Vf=6,Of=7;var Fl=300,Ei=301,Qi=302,Xo=303,Vo=304,hr=306,no=1e3,On=1001,io=1002,kA=1003,Wf=1004;var dr=1005;var SA=1006,Oo=1007;var Gn=1008;var rn=1009,Dl=1010,Rl=1011,fs=1012,Wo=1013,Zn=1014,hn=1015,Kn=1016,Yo=1017,Jo=1018,us=1020,zl=35902,Ll=35899,Ul=1021,Nl=1022,ZA=1023,$i=1026,hs=1027,gr=1028,ko=1029,Xl=1030,Ho=1031;var qo=1033,pr=33776,mr=33777,Mr=33778,wr=33779,Go=35840,Zo=35841,Ko=35842,jo=35843,_o=36196,$o=37492,ea=37496,ta=37808,Aa=37809,na=37810,ia=37811,sa=37812,ra=37813,oa=37814,aa=37815,la=37816,ca=37817,fa=37818,ua=37819,ha=37820,da=37821,ga=36492,pa=36494,ma=36495,Ma=36283,wa=36284,Ea=36285,Qa=36286;var Ns=2300,so=2301,eo=2302,ml=2400,Ml=2401,wl=2402;var Yf=3200,Jf=3201;var Vl=0,kf=1,Bn="",vA="srgb",fi="srgb-linear",Xs="linear",Nt="srgb";var oi=7680;var El=519,Hf=512,qf=513,Gf=514,Ol=515,Zf=516,Kf=517,jf=518,_f=519,ro=35044;var Wl="300 es",An=2e3,Vs=2001;var In=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let A=this._listeners;A[e]===void 0&&(A[e]=[]),A[e].indexOf(t)===-1&&A[e].push(t)}hasEventListener(e,t){let A=this._listeners;return A===void 0?!1:A[e]!==void 0&&A[e].indexOf(t)!==-1}removeEventListener(e,t){let A=this._listeners;if(A===void 0)return;let i=A[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let A=t[e.type];if(A!==void 0){e.target=this;let i=A.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}},cA=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Uc=1234567,Rs=Math.PI/180,es=180/Math.PI;function ln(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,A=Math.random()*4294967295|0;return(cA[n&255]+cA[n>>8&255]+cA[n>>16&255]+cA[n>>24&255]+"-"+cA[e&255]+cA[e>>8&255]+"-"+cA[e>>16&15|64]+cA[e>>24&255]+"-"+cA[t&63|128]+cA[t>>8&255]+"-"+cA[t>>16&255]+cA[t>>24&255]+cA[A&255]+cA[A>>8&255]+cA[A>>16&255]+cA[A>>24&255]).toLowerCase()}function Qt(n,e,t){return Math.max(e,Math.min(t,n))}function Yl(n,e){return(n%e+e)%e}function ph(n,e,t,A,i){return A+(n-e)*(i-A)/(t-e)}function mh(n,e,t){return n!==e?(t-n)/(e-n):0}function zs(n,e,t){return(1-t)*n+t*e}function Mh(n,e,t,A){return zs(n,e,1-Math.exp(-t*A))}function wh(n,e=1){return e-Math.abs(Yl(n,e*2)-e)}function Eh(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Qh(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function vh(n,e){return n+Math.floor(Math.random()*(e-n+1))}function xh(n,e){return n+Math.random()*(e-n)}function yh(n){return n*(.5-Math.random())}function Ih(n){n!==void 0&&(Uc=n);let e=Uc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function bh(n){return n*Rs}function Sh(n){return n*es}function Ph(n){return(n&n-1)===0&&n!==0}function Ch(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Bh(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Th(n,e,t,A,i){let s=Math.cos,r=Math.sin,o=s(t/2),a=r(t/2),l=s((e+A)/2),c=r((e+A)/2),f=s((e-A)/2),u=r((e-A)/2),h=s((A-e)/2),p=r((A-e)/2);switch(i){case"XYX":n.set(o*c,a*f,a*u,o*l);break;case"YZY":n.set(a*u,o*c,a*f,o*l);break;case"ZXZ":n.set(a*f,a*u,o*c,o*l);break;case"XZX":n.set(o*c,a*p,a*h,o*l);break;case"YXY":n.set(a*h,o*c,a*p,o*l);break;case"ZYZ":n.set(a*p,a*h,o*c,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function tn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ut(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var dA={DEG2RAD:Rs,RAD2DEG:es,generateUUID:ln,clamp:Qt,euclideanModulo:Yl,mapLinear:ph,inverseLerp:mh,lerp:zs,damp:Mh,pingpong:wh,smoothstep:Eh,smootherstep:Qh,randInt:vh,randFloat:xh,randFloatSpread:yh,seededRandom:Ih,degToRad:bh,radToDeg:Sh,isPowerOfTwo:Ph,ceilPowerOfTwo:Ch,floorPowerOfTwo:Bh,setQuaternionFromProperEuler:Th,normalize:Ut,denormalize:tn},Le=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,A=this.y,i=e.elements;return this.x=i[0]*t+i[3]*A+i[6],this.y=i[1]*t+i[4]*A+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qt(this.x,e.x,t.x),this.y=Qt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qt(this.x,e,t),this.y=Qt(this.y,e,t),this}clampLength(e,t){let A=this.length();return this.divideScalar(A||1).multiplyScalar(Qt(A,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let A=this.dot(e)/t;return Math.acos(Qt(A,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,A=this.y-e.y;return t*t+A*A}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,A){return this.x=e.x+(t.x-e.x)*A,this.y=e.y+(t.y-e.y)*A,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let A=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*A-r*i+e.x,this.y=s*i+r*A+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bn=class{constructor(e=0,t=0,A=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=A,this._w=i}static slerpFlat(e,t,A,i,s,r,o){let a=A[i+0],l=A[i+1],c=A[i+2],f=A[i+3],u=s[r+0],h=s[r+1],p=s[r+2],M=s[r+3];if(o===0){e[t+0]=a,e[t+1]=l,e[t+2]=c,e[t+3]=f;return}if(o===1){e[t+0]=u,e[t+1]=h,e[t+2]=p,e[t+3]=M;return}if(f!==M||a!==u||l!==h||c!==p){let g=1-o,d=a*u+l*h+c*p+f*M,x=d>=0?1:-1,E=1-d*d;if(E>Number.EPSILON){let B=Math.sqrt(E),z=Math.atan2(B,d*x);g=Math.sin(g*z)/B,o=Math.sin(o*z)/B}let m=o*x;if(a=a*g+u*m,l=l*g+h*m,c=c*g+p*m,f=f*g+M*m,g===1-o){let B=1/Math.sqrt(a*a+l*l+c*c+f*f);a*=B,l*=B,c*=B,f*=B}}e[t]=a,e[t+1]=l,e[t+2]=c,e[t+3]=f}static multiplyQuaternionsFlat(e,t,A,i,s,r){let o=A[i],a=A[i+1],l=A[i+2],c=A[i+3],f=s[r],u=s[r+1],h=s[r+2],p=s[r+3];return e[t]=o*p+c*f+a*h-l*u,e[t+1]=a*p+c*u+l*f-o*h,e[t+2]=l*p+c*h+o*u-a*f,e[t+3]=c*p-o*f-a*u-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,A,i){return this._x=e,this._y=t,this._z=A,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let A=e._x,i=e._y,s=e._z,r=e._order,o=Math.cos,a=Math.sin,l=o(A/2),c=o(i/2),f=o(s/2),u=a(A/2),h=a(i/2),p=a(s/2);switch(r){case"XYZ":this._x=u*c*f+l*h*p,this._y=l*h*f-u*c*p,this._z=l*c*p+u*h*f,this._w=l*c*f-u*h*p;break;case"YXZ":this._x=u*c*f+l*h*p,this._y=l*h*f-u*c*p,this._z=l*c*p-u*h*f,this._w=l*c*f+u*h*p;break;case"ZXY":this._x=u*c*f-l*h*p,this._y=l*h*f+u*c*p,this._z=l*c*p+u*h*f,this._w=l*c*f-u*h*p;break;case"ZYX":this._x=u*c*f-l*h*p,this._y=l*h*f+u*c*p,this._z=l*c*p-u*h*f,this._w=l*c*f+u*h*p;break;case"YZX":this._x=u*c*f+l*h*p,this._y=l*h*f+u*c*p,this._z=l*c*p-u*h*f,this._w=l*c*f-u*h*p;break;case"XZY":this._x=u*c*f-l*h*p,this._y=l*h*f-u*c*p,this._z=l*c*p+u*h*f,this._w=l*c*f+u*h*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let A=t/2,i=Math.sin(A);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(A),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,A=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],f=t[10],u=A+o+f;if(u>0){let h=.5/Math.sqrt(u+1);this._w=.25/h,this._x=(c-a)*h,this._y=(s-l)*h,this._z=(r-i)*h}else if(A>o&&A>f){let h=2*Math.sqrt(1+A-o-f);this._w=(c-a)/h,this._x=.25*h,this._y=(i+r)/h,this._z=(s+l)/h}else if(o>f){let h=2*Math.sqrt(1+o-A-f);this._w=(s-l)/h,this._x=(i+r)/h,this._y=.25*h,this._z=(a+c)/h}else{let h=2*Math.sqrt(1+f-A-o);this._w=(r-i)/h,this._x=(s+l)/h,this._y=(a+c)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let A=e.dot(t)+1;return A<1e-8?(A=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=A):(this._x=0,this._y=-e.z,this._z=e.y,this._w=A)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=A),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qt(this.dot(e),-1,1)))}rotateTowards(e,t){let A=this.angleTo(e);if(A===0)return this;let i=Math.min(1,t/A);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let A=e._x,i=e._y,s=e._z,r=e._w,o=t._x,a=t._y,l=t._z,c=t._w;return this._x=A*c+r*o+i*l-s*a,this._y=i*c+r*a+s*o-A*l,this._z=s*c+r*l+A*a-i*o,this._w=r*c-A*o-i*a-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let A=this._x,i=this._y,s=this._z,r=this._w,o=r*e._w+A*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=r,this._x=A,this._y=i,this._z=s,this;let a=1-o*o;if(a<=Number.EPSILON){let h=1-t;return this._w=h*r+t*this._w,this._x=h*A+t*this._x,this._y=h*i+t*this._y,this._z=h*s+t*this._z,this.normalize(),this}let l=Math.sqrt(a),c=Math.atan2(l,o),f=Math.sin((1-t)*c)/l,u=Math.sin(t*c)/l;return this._w=r*f+this._w*u,this._x=A*f+this._x*u,this._y=i*f+this._y*u,this._z=s*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,A){return this.copy(e).slerp(t,A)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),A=Math.random(),i=Math.sqrt(1-A),s=Math.sqrt(A);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class n{constructor(e=0,t=0,A=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=A}set(e,t,A){return A===void 0&&(A=this.z),this.x=e,this.y=t,this.z=A,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Nc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Nc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,A=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*A+s[6]*i,this.y=s[1]*t+s[4]*A+s[7]*i,this.z=s[2]*t+s[5]*A+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,A=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*A+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*A+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*A+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*A+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,A=this.y,i=this.z,s=e.x,r=e.y,o=e.z,a=e.w,l=2*(r*i-o*A),c=2*(o*t-s*i),f=2*(s*A-r*t);return this.x=t+a*l+r*f-o*c,this.y=A+a*c+o*l-s*f,this.z=i+a*f+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,A=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*A+s[8]*i,this.y=s[1]*t+s[5]*A+s[9]*i,this.z=s[2]*t+s[6]*A+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qt(this.x,e.x,t.x),this.y=Qt(this.y,e.y,t.y),this.z=Qt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qt(this.x,e,t),this.y=Qt(this.y,e,t),this.z=Qt(this.z,e,t),this}clampLength(e,t){let A=this.length();return this.divideScalar(A||1).multiplyScalar(Qt(A,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,A){return this.x=e.x+(t.x-e.x)*A,this.y=e.y+(t.y-e.y)*A,this.z=e.z+(t.z-e.z)*A,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let A=e.x,i=e.y,s=e.z,r=t.x,o=t.y,a=t.z;return this.x=i*a-s*o,this.y=s*r-A*a,this.z=A*o-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let A=e.dot(this)/t;return this.copy(e).multiplyScalar(A)}projectOnPlane(e){return ka.copy(this).projectOnVector(e),this.sub(ka)}reflect(e){return this.sub(ka.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let A=this.dot(e)/t;return Math.acos(Qt(A,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,A=this.y-e.y,i=this.z-e.z;return t*t+A*A+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,A){let i=Math.sin(t)*e;return this.x=i*Math.sin(A),this.y=Math.cos(t)*e,this.z=i*Math.cos(A),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,A){return this.x=e*Math.sin(t),this.y=A,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),A=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=A,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,A=Math.sqrt(1-t*t);return this.x=A*Math.cos(e),this.y=t,this.z=A*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ka=new J,Nc=new bn,It=class n{constructor(e,t,A,i,s,r,o,a,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,A,i,s,r,o,a,l)}set(e,t,A,i,s,r,o,a,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=o,c[3]=t,c[4]=s,c[5]=a,c[6]=A,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,A=e.elements;return t[0]=A[0],t[1]=A[1],t[2]=A[2],t[3]=A[3],t[4]=A[4],t[5]=A[5],t[6]=A[6],t[7]=A[7],t[8]=A[8],this}extractBasis(e,t,A){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),A.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let A=e.elements,i=t.elements,s=this.elements,r=A[0],o=A[3],a=A[6],l=A[1],c=A[4],f=A[7],u=A[2],h=A[5],p=A[8],M=i[0],g=i[3],d=i[6],x=i[1],E=i[4],m=i[7],B=i[2],z=i[5],Y=i[8];return s[0]=r*M+o*x+a*B,s[3]=r*g+o*E+a*z,s[6]=r*d+o*m+a*Y,s[1]=l*M+c*x+f*B,s[4]=l*g+c*E+f*z,s[7]=l*d+c*m+f*Y,s[2]=u*M+h*x+p*B,s[5]=u*g+h*E+p*z,s[8]=u*d+h*m+p*Y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],A=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8];return t*r*c-t*o*l-A*s*c+A*o*a+i*s*l-i*r*a}invert(){let e=this.elements,t=e[0],A=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8],f=c*r-o*l,u=o*a-c*s,h=l*s-r*a,p=t*f+A*u+i*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/p;return e[0]=f*M,e[1]=(i*l-c*A)*M,e[2]=(o*A-i*r)*M,e[3]=u*M,e[4]=(c*t-i*a)*M,e[5]=(i*s-o*t)*M,e[6]=h*M,e[7]=(A*a-l*t)*M,e[8]=(r*t-A*s)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,A,i,s,r,o){let a=Math.cos(s),l=Math.sin(s);return this.set(A*a,A*l,-A*(a*r+l*o)+r+e,-i*l,i*a,-i*(-l*r+a*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ha.makeScale(e,t)),this}rotate(e){return this.premultiply(Ha.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ha.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),A=Math.sin(e);return this.set(t,-A,0,A,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,A=e.elements;for(let i=0;i<9;i++)if(t[i]!==A[i])return!1;return!0}fromArray(e,t=0){for(let A=0;A<9;A++)this.elements[A]=e[A+t];return this}toArray(e=[],t=0){let A=this.elements;return e[t]=A[0],e[t+1]=A[1],e[t+2]=A[2],e[t+3]=A[3],e[t+4]=A[4],e[t+5]=A[5],e[t+6]=A[6],e[t+7]=A[7],e[t+8]=A[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ha=new It;function Jl(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Os(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function $f(){let n=Os("canvas");return n.style.display="block",n}var Xc={};function ts(n){n in Xc||(Xc[n]=!0,console.warn(n))}function eu(n,e,t){return new Promise(function(A,i){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:i();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:A()}}setTimeout(s,t)})}var Vc=new It().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Oc=new It().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fh(){let n={enabled:!0,workingColorSpace:fi,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Nt&&(i.r=xn(i.r),i.g=xn(i.g),i.b=xn(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Nt&&(i.r=_i(i.r),i.g=_i(i.g),i.b=_i(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Bn?Xs:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return ts("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return ts("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],A=[.3127,.329];return n.define({[fi]:{primaries:e,whitePoint:A,transfer:Xs,toXYZ:Vc,fromXYZ:Oc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vA},outputColorSpaceConfig:{drawingBufferColorSpace:vA}},[vA]:{primaries:e,whitePoint:A,transfer:Nt,toXYZ:Vc,fromXYZ:Oc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vA}}}),n}var Rt=Fh();function xn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function _i(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ni,oo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let A;if(e instanceof HTMLCanvasElement)A=e;else{Ni===void 0&&(Ni=Os("canvas")),Ni.width=e.width,Ni.height=e.height;let i=Ni.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),A=Ni}return A.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Os("canvas");t.width=e.width,t.height=e.height;let A=t.getContext("2d");A.drawImage(e,0,0,e.width,e.height);let i=A.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=xn(s[r]/255)*255;return A.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let A=0;A<t.length;A++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[A]=Math.floor(xn(t[A]/255)*255):t[A]=xn(t[A]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Dh=0,As=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Dh++}),this.uuid=ln(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let A={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?s.push(qa(i[r].image)):s.push(qa(i[r]))}else s=qa(i);A.url=s}return t||(e.images[this.uuid]=A),A}};function qa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?oo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Rh=0,Ga=new J,PA=class n extends In{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,A=On,i=On,s=SA,r=Gn,o=ZA,a=rn,l=n.DEFAULT_ANISOTROPY,c=Bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rh++}),this.uuid=ln(),this.name="",this.source=new As(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=A,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=a,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new It,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ga).x}get height(){return this.source.getSize(Ga).y}get depth(){return this.source.getSize(Ga).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let A=e[t];if(A===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&A&&i.isVector2&&A.isVector2||i&&A&&i.isVector3&&A.isVector3||i&&A&&i.isMatrix3&&A.isMatrix3?i.copy(A):this[t]=A}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let A={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(A.userData=this.userData),t||(e.textures[this.uuid]=A),A}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case no:e.x=e.x-Math.floor(e.x);break;case On:e.x=e.x<0?0:1;break;case io:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case no:e.y=e.y-Math.floor(e.y);break;case On:e.y=e.y<0?0:1;break;case io:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};PA.DEFAULT_IMAGE=null;PA.DEFAULT_MAPPING=Fl;PA.DEFAULT_ANISOTROPY=1;var Xt=class n{constructor(e=0,t=0,A=0,i=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=A,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,A,i){return this.x=e,this.y=t,this.z=A,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,A=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*A+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*A+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*A+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*A+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,A,i,s,a=e.elements,l=a[0],c=a[4],f=a[8],u=a[1],h=a[5],p=a[9],M=a[2],g=a[6],d=a[10];if(Math.abs(c-u)<.01&&Math.abs(f-M)<.01&&Math.abs(p-g)<.01){if(Math.abs(c+u)<.1&&Math.abs(f+M)<.1&&Math.abs(p+g)<.1&&Math.abs(l+h+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(l+1)/2,m=(h+1)/2,B=(d+1)/2,z=(c+u)/4,Y=(f+M)/4,H=(p+g)/4;return E>m&&E>B?E<.01?(A=0,i=.707106781,s=.707106781):(A=Math.sqrt(E),i=z/A,s=Y/A):m>B?m<.01?(A=.707106781,i=0,s=.707106781):(i=Math.sqrt(m),A=z/i,s=H/i):B<.01?(A=.707106781,i=.707106781,s=0):(s=Math.sqrt(B),A=Y/s,i=H/s),this.set(A,i,s,t),this}let x=Math.sqrt((g-p)*(g-p)+(f-M)*(f-M)+(u-c)*(u-c));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(f-M)/x,this.z=(u-c)/x,this.w=Math.acos((l+h+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qt(this.x,e.x,t.x),this.y=Qt(this.y,e.y,t.y),this.z=Qt(this.z,e.z,t.z),this.w=Qt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qt(this.x,e,t),this.y=Qt(this.y,e,t),this.z=Qt(this.z,e,t),this.w=Qt(this.w,e,t),this}clampLength(e,t){let A=this.length();return this.divideScalar(A||1).multiplyScalar(Qt(A,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,A){return this.x=e.x+(t.x-e.x)*A,this.y=e.y+(t.y-e.y)*A,this.z=e.z+(t.z-e.z)*A,this.w=e.w+(t.w-e.w)*A,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ao=class extends In{constructor(e=1,t=1,A={}){super(),A=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:SA,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},A),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=A.depth,this.scissor=new Xt(0,0,e,t),this.scissorTest=!1,this.viewport=new Xt(0,0,e,t);let i={width:e,height:t,depth:A.depth},s=new PA(i);this.textures=[];let r=A.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(A),this.depthBuffer=A.depthBuffer,this.stencilBuffer=A.stencilBuffer,this.resolveDepthBuffer=A.resolveDepthBuffer,this.resolveStencilBuffer=A.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=A.depthTexture,this.samples=A.samples,this.multiview=A.multiview}_setTextureOptions(e={}){let t={minFilter:SA,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let A=0;A<this.textures.length;A++)this.textures[A].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,A=1){if(this.width!==e||this.height!==t||this.depth!==A){this.width=e,this.height=t,this.depth=A;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=A,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,A=e.textures.length;t<A;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new As(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},CA=class extends ao{constructor(e=1,t=1,A={}){super(e,t,A),this.isWebGLRenderTarget=!0}},Ws=class extends PA{constructor(e=null,t=1,A=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:A,depth:i},this.magFilter=kA,this.minFilter=kA,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var lo=class extends PA{constructor(e=null,t=1,A=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:A,depth:i},this.magFilter=kA,this.minFilter=kA,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var LA=class{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,A=e.length;t<A;t+=3)this.expandByPoint(_A.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,A=e.count;t<A;t++)this.expandByPoint(_A.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,A=e.length;t<A;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let A=_A.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(A),this.max.copy(e).add(A),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let A=e.geometry;if(A!==void 0){let s=A.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,_A):_A.fromBufferAttribute(s,r),_A.applyMatrix4(e.matrixWorld),this.expandByPoint(_A);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fr.copy(e.boundingBox)):(A.boundingBox===null&&A.computeBoundingBox(),Fr.copy(A.boundingBox)),Fr.applyMatrix4(e.matrixWorld),this.union(Fr)}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_A),_A.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,A;return e.normal.x>0?(t=e.normal.x*this.min.x,A=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,A=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,A+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,A+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,A+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,A+=e.normal.z*this.min.z),t<=-e.constant&&A>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Cs),Dr.subVectors(this.max,Cs),Xi.subVectors(e.a,Cs),Vi.subVectors(e.b,Cs),Oi.subVectors(e.c,Cs),Rn.subVectors(Vi,Xi),zn.subVectors(Oi,Vi),ni.subVectors(Xi,Oi);let t=[0,-Rn.z,Rn.y,0,-zn.z,zn.y,0,-ni.z,ni.y,Rn.z,0,-Rn.x,zn.z,0,-zn.x,ni.z,0,-ni.x,-Rn.y,Rn.x,0,-zn.y,zn.x,0,-ni.y,ni.x,0];return!Za(t,Xi,Vi,Oi,Dr)||(t=[1,0,0,0,1,0,0,0,1],!Za(t,Xi,Vi,Oi,Dr))?!1:(Rr.crossVectors(Rn,zn),t=[Rr.x,Rr.y,Rr.z],Za(t,Xi,Vi,Oi,Dr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_A).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_A).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},mn=[new J,new J,new J,new J,new J,new J,new J,new J],_A=new J,Fr=new LA,Xi=new J,Vi=new J,Oi=new J,Rn=new J,zn=new J,ni=new J,Cs=new J,Dr=new J,Rr=new J,ii=new J;function Za(n,e,t,A,i){for(let s=0,r=n.length-3;s<=r;s+=3){ii.fromArray(n,s);let o=i.x*Math.abs(ii.x)+i.y*Math.abs(ii.y)+i.z*Math.abs(ii.z),a=e.dot(ii),l=t.dot(ii),c=A.dot(ii);if(Math.max(-Math.max(a,l,c),Math.min(a,l,c))>o)return!1}return!0}var zh=new LA,Bs=new J,Ka=new J,cn=class{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let A=this.center;t!==void 0?A.copy(t):zh.setFromPoints(e).getCenter(A);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,A.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let A=this.center.distanceToSquared(e);return t.copy(e),A>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Bs.subVectors(e,this.center);let t=Bs.lengthSq();if(t>this.radius*this.radius){let A=Math.sqrt(t),i=(A-this.radius)*.5;this.center.addScaledVector(Bs,i/A),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ka.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Bs.copy(e.center).add(Ka)),this.expandByPoint(Bs.copy(e.center).sub(Ka))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Mn=new J,ja=new J,zr=new J,Ln=new J,_a=new J,Lr=new J,$a=new J,Ys=class{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let A=t.dot(this.direction);return A<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,A)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Mn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mn.copy(this.origin).addScaledVector(this.direction,t),Mn.distanceToSquared(e))}distanceSqToSegment(e,t,A,i){ja.copy(e).add(t).multiplyScalar(.5),zr.copy(t).sub(e).normalize(),Ln.copy(this.origin).sub(ja);let s=e.distanceTo(t)*.5,r=-this.direction.dot(zr),o=Ln.dot(this.direction),a=-Ln.dot(zr),l=Ln.lengthSq(),c=Math.abs(1-r*r),f,u,h,p;if(c>0)if(f=r*a-o,u=r*o-a,p=s*c,f>=0)if(u>=-p)if(u<=p){let M=1/c;f*=M,u*=M,h=f*(f+r*u+2*o)+u*(r*f+u+2*a)+l}else u=s,f=Math.max(0,-(r*u+o)),h=-f*f+u*(u+2*a)+l;else u=-s,f=Math.max(0,-(r*u+o)),h=-f*f+u*(u+2*a)+l;else u<=-p?(f=Math.max(0,-(-r*s+o)),u=f>0?-s:Math.min(Math.max(-s,-a),s),h=-f*f+u*(u+2*a)+l):u<=p?(f=0,u=Math.min(Math.max(-s,-a),s),h=u*(u+2*a)+l):(f=Math.max(0,-(r*s+o)),u=f>0?s:Math.min(Math.max(-s,-a),s),h=-f*f+u*(u+2*a)+l);else u=r>0?-s:s,f=Math.max(0,-(r*u+o)),h=-f*f+u*(u+2*a)+l;return A&&A.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(ja).addScaledVector(zr,u),h}intersectSphere(e,t){Mn.subVectors(e.center,this.origin);let A=Mn.dot(this.direction),i=Mn.dot(Mn)-A*A,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=A-r,a=A+r;return a<0?null:o<0?this.at(a,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let A=-(this.origin.dot(e.normal)+e.constant)/t;return A>=0?A:null}intersectPlane(e,t){let A=this.distanceToPlane(e);return A===null?null:this.at(A,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let A,i,s,r,o,a,l=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(A=(e.min.x-u.x)*l,i=(e.max.x-u.x)*l):(A=(e.max.x-u.x)*l,i=(e.min.x-u.x)*l),c>=0?(s=(e.min.y-u.y)*c,r=(e.max.y-u.y)*c):(s=(e.max.y-u.y)*c,r=(e.min.y-u.y)*c),A>r||s>i||((s>A||isNaN(A))&&(A=s),(r<i||isNaN(i))&&(i=r),f>=0?(o=(e.min.z-u.z)*f,a=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,a=(e.min.z-u.z)*f),A>a||o>i)||((o>A||A!==A)&&(A=o),(a<i||i!==i)&&(i=a),i<0)?null:this.at(A>=0?A:i,t)}intersectsBox(e){return this.intersectBox(e,Mn)!==null}intersectTriangle(e,t,A,i,s){_a.subVectors(t,e),Lr.subVectors(A,e),$a.crossVectors(_a,Lr);let r=this.direction.dot($a),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Ln.subVectors(this.origin,e);let a=o*this.direction.dot(Lr.crossVectors(Ln,Lr));if(a<0)return null;let l=o*this.direction.dot(_a.cross(Ln));if(l<0||a+l>r)return null;let c=-o*Ln.dot($a);return c<0?null:this.at(c/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wt=class n{constructor(e,t,A,i,s,r,o,a,l,c,f,u,h,p,M,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,A,i,s,r,o,a,l,c,f,u,h,p,M,g)}set(e,t,A,i,s,r,o,a,l,c,f,u,h,p,M,g){let d=this.elements;return d[0]=e,d[4]=t,d[8]=A,d[12]=i,d[1]=s,d[5]=r,d[9]=o,d[13]=a,d[2]=l,d[6]=c,d[10]=f,d[14]=u,d[3]=h,d[7]=p,d[11]=M,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,A=e.elements;return t[0]=A[0],t[1]=A[1],t[2]=A[2],t[3]=A[3],t[4]=A[4],t[5]=A[5],t[6]=A[6],t[7]=A[7],t[8]=A[8],t[9]=A[9],t[10]=A[10],t[11]=A[11],t[12]=A[12],t[13]=A[13],t[14]=A[14],t[15]=A[15],this}copyPosition(e){let t=this.elements,A=e.elements;return t[12]=A[12],t[13]=A[13],t[14]=A[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,A){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),A.setFromMatrixColumn(this,2),this}makeBasis(e,t,A){return this.set(e.x,t.x,A.x,0,e.y,t.y,A.y,0,e.z,t.z,A.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,A=e.elements,i=1/Wi.setFromMatrixColumn(e,0).length(),s=1/Wi.setFromMatrixColumn(e,1).length(),r=1/Wi.setFromMatrixColumn(e,2).length();return t[0]=A[0]*i,t[1]=A[1]*i,t[2]=A[2]*i,t[3]=0,t[4]=A[4]*s,t[5]=A[5]*s,t[6]=A[6]*s,t[7]=0,t[8]=A[8]*r,t[9]=A[9]*r,t[10]=A[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,A=e.x,i=e.y,s=e.z,r=Math.cos(A),o=Math.sin(A),a=Math.cos(i),l=Math.sin(i),c=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let u=r*c,h=r*f,p=o*c,M=o*f;t[0]=a*c,t[4]=-a*f,t[8]=l,t[1]=h+p*l,t[5]=u-M*l,t[9]=-o*a,t[2]=M-u*l,t[6]=p+h*l,t[10]=r*a}else if(e.order==="YXZ"){let u=a*c,h=a*f,p=l*c,M=l*f;t[0]=u+M*o,t[4]=p*o-h,t[8]=r*l,t[1]=r*f,t[5]=r*c,t[9]=-o,t[2]=h*o-p,t[6]=M+u*o,t[10]=r*a}else if(e.order==="ZXY"){let u=a*c,h=a*f,p=l*c,M=l*f;t[0]=u-M*o,t[4]=-r*f,t[8]=p+h*o,t[1]=h+p*o,t[5]=r*c,t[9]=M-u*o,t[2]=-r*l,t[6]=o,t[10]=r*a}else if(e.order==="ZYX"){let u=r*c,h=r*f,p=o*c,M=o*f;t[0]=a*c,t[4]=p*l-h,t[8]=u*l+M,t[1]=a*f,t[5]=M*l+u,t[9]=h*l-p,t[2]=-l,t[6]=o*a,t[10]=r*a}else if(e.order==="YZX"){let u=r*a,h=r*l,p=o*a,M=o*l;t[0]=a*c,t[4]=M-u*f,t[8]=p*f+h,t[1]=f,t[5]=r*c,t[9]=-o*c,t[2]=-l*c,t[6]=h*f+p,t[10]=u-M*f}else if(e.order==="XZY"){let u=r*a,h=r*l,p=o*a,M=o*l;t[0]=a*c,t[4]=-f,t[8]=l*c,t[1]=u*f+M,t[5]=r*c,t[9]=h*f-p,t[2]=p*f-h,t[6]=o*c,t[10]=M*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Lh,e,Uh)}lookAt(e,t,A){let i=this.elements;return RA.subVectors(e,t),RA.lengthSq()===0&&(RA.z=1),RA.normalize(),Un.crossVectors(A,RA),Un.lengthSq()===0&&(Math.abs(A.z)===1?RA.x+=1e-4:RA.z+=1e-4,RA.normalize(),Un.crossVectors(A,RA)),Un.normalize(),Ur.crossVectors(RA,Un),i[0]=Un.x,i[4]=Ur.x,i[8]=RA.x,i[1]=Un.y,i[5]=Ur.y,i[9]=RA.y,i[2]=Un.z,i[6]=Ur.z,i[10]=RA.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let A=e.elements,i=t.elements,s=this.elements,r=A[0],o=A[4],a=A[8],l=A[12],c=A[1],f=A[5],u=A[9],h=A[13],p=A[2],M=A[6],g=A[10],d=A[14],x=A[3],E=A[7],m=A[11],B=A[15],z=i[0],Y=i[4],H=i[8],I=i[12],S=i[1],X=i[5],te=i[9],ae=i[13],fe=i[2],ce=i[6],he=i[10],Be=i[14],me=i[3],Oe=i[7],Ge=i[11],nt=i[15];return s[0]=r*z+o*S+a*fe+l*me,s[4]=r*Y+o*X+a*ce+l*Oe,s[8]=r*H+o*te+a*he+l*Ge,s[12]=r*I+o*ae+a*Be+l*nt,s[1]=c*z+f*S+u*fe+h*me,s[5]=c*Y+f*X+u*ce+h*Oe,s[9]=c*H+f*te+u*he+h*Ge,s[13]=c*I+f*ae+u*Be+h*nt,s[2]=p*z+M*S+g*fe+d*me,s[6]=p*Y+M*X+g*ce+d*Oe,s[10]=p*H+M*te+g*he+d*Ge,s[14]=p*I+M*ae+g*Be+d*nt,s[3]=x*z+E*S+m*fe+B*me,s[7]=x*Y+E*X+m*ce+B*Oe,s[11]=x*H+E*te+m*he+B*Ge,s[15]=x*I+E*ae+m*Be+B*nt,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],A=e[4],i=e[8],s=e[12],r=e[1],o=e[5],a=e[9],l=e[13],c=e[2],f=e[6],u=e[10],h=e[14],p=e[3],M=e[7],g=e[11],d=e[15];return p*(+s*a*f-i*l*f-s*o*u+A*l*u+i*o*h-A*a*h)+M*(+t*a*h-t*l*u+s*r*u-i*r*h+i*l*c-s*a*c)+g*(+t*l*f-t*o*h-s*r*f+A*r*h+s*o*c-A*l*c)+d*(-i*o*c-t*a*f+t*o*u+i*r*f-A*r*u+A*a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,A){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=A),this}invert(){let e=this.elements,t=e[0],A=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8],f=e[9],u=e[10],h=e[11],p=e[12],M=e[13],g=e[14],d=e[15],x=f*g*l-M*u*l+M*a*h-o*g*h-f*a*d+o*u*d,E=p*u*l-c*g*l-p*a*h+r*g*h+c*a*d-r*u*d,m=c*M*l-p*f*l+p*o*h-r*M*h-c*o*d+r*f*d,B=p*f*a-c*M*a-p*o*u+r*M*u+c*o*g-r*f*g,z=t*x+A*E+i*m+s*B;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/z;return e[0]=x*Y,e[1]=(M*u*s-f*g*s-M*i*h+A*g*h+f*i*d-A*u*d)*Y,e[2]=(o*g*s-M*a*s+M*i*l-A*g*l-o*i*d+A*a*d)*Y,e[3]=(f*a*s-o*u*s-f*i*l+A*u*l+o*i*h-A*a*h)*Y,e[4]=E*Y,e[5]=(c*g*s-p*u*s+p*i*h-t*g*h-c*i*d+t*u*d)*Y,e[6]=(p*a*s-r*g*s-p*i*l+t*g*l+r*i*d-t*a*d)*Y,e[7]=(r*u*s-c*a*s+c*i*l-t*u*l-r*i*h+t*a*h)*Y,e[8]=m*Y,e[9]=(p*f*s-c*M*s-p*A*h+t*M*h+c*A*d-t*f*d)*Y,e[10]=(r*M*s-p*o*s+p*A*l-t*M*l-r*A*d+t*o*d)*Y,e[11]=(c*o*s-r*f*s-c*A*l+t*f*l+r*A*h-t*o*h)*Y,e[12]=B*Y,e[13]=(c*M*i-p*f*i+p*A*u-t*M*u-c*A*g+t*f*g)*Y,e[14]=(p*o*i-r*M*i-p*A*a+t*M*a+r*A*g-t*o*g)*Y,e[15]=(r*f*i-c*o*i+c*A*a-t*f*a-r*A*u+t*o*u)*Y,this}scale(e){let t=this.elements,A=e.x,i=e.y,s=e.z;return t[0]*=A,t[4]*=i,t[8]*=s,t[1]*=A,t[5]*=i,t[9]*=s,t[2]*=A,t[6]*=i,t[10]*=s,t[3]*=A,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],A=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,A,i))}makeTranslation(e,t,A){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,A,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),A=Math.sin(e);return this.set(1,0,0,0,0,t,-A,0,0,A,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),A=Math.sin(e);return this.set(t,0,A,0,0,1,0,0,-A,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),A=Math.sin(e);return this.set(t,-A,0,0,A,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let A=Math.cos(t),i=Math.sin(t),s=1-A,r=e.x,o=e.y,a=e.z,l=s*r,c=s*o;return this.set(l*r+A,l*o-i*a,l*a+i*o,0,l*o+i*a,c*o+A,c*a-i*r,0,l*a-i*o,c*a+i*r,s*a*a+A,0,0,0,0,1),this}makeScale(e,t,A){return this.set(e,0,0,0,0,t,0,0,0,0,A,0,0,0,0,1),this}makeShear(e,t,A,i,s,r){return this.set(1,A,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,A){let i=this.elements,s=t._x,r=t._y,o=t._z,a=t._w,l=s+s,c=r+r,f=o+o,u=s*l,h=s*c,p=s*f,M=r*c,g=r*f,d=o*f,x=a*l,E=a*c,m=a*f,B=A.x,z=A.y,Y=A.z;return i[0]=(1-(M+d))*B,i[1]=(h+m)*B,i[2]=(p-E)*B,i[3]=0,i[4]=(h-m)*z,i[5]=(1-(u+d))*z,i[6]=(g+x)*z,i[7]=0,i[8]=(p+E)*Y,i[9]=(g-x)*Y,i[10]=(1-(u+M))*Y,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,A){let i=this.elements,s=Wi.set(i[0],i[1],i[2]).length(),r=Wi.set(i[4],i[5],i[6]).length(),o=Wi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],$A.copy(this);let l=1/s,c=1/r,f=1/o;return $A.elements[0]*=l,$A.elements[1]*=l,$A.elements[2]*=l,$A.elements[4]*=c,$A.elements[5]*=c,$A.elements[6]*=c,$A.elements[8]*=f,$A.elements[9]*=f,$A.elements[10]*=f,t.setFromRotationMatrix($A),A.x=s,A.y=r,A.z=o,this}makePerspective(e,t,A,i,s,r,o=An,a=!1){let l=this.elements,c=2*s/(t-e),f=2*s/(A-i),u=(t+e)/(t-e),h=(A+i)/(A-i),p,M;if(a)p=s/(r-s),M=r*s/(r-s);else if(o===An)p=-(r+s)/(r-s),M=-2*r*s/(r-s);else if(o===Vs)p=-r/(r-s),M=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=M,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,A,i,s,r,o=An,a=!1){let l=this.elements,c=2/(t-e),f=2/(A-i),u=-(t+e)/(t-e),h=-(A+i)/(A-i),p,M;if(a)p=1/(r-s),M=r/(r-s);else if(o===An)p=-2/(r-s),M=-(r+s)/(r-s);else if(o===Vs)p=-1/(r-s),M=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=p,l[14]=M,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,A=e.elements;for(let i=0;i<16;i++)if(t[i]!==A[i])return!1;return!0}fromArray(e,t=0){for(let A=0;A<16;A++)this.elements[A]=e[A+t];return this}toArray(e=[],t=0){let A=this.elements;return e[t]=A[0],e[t+1]=A[1],e[t+2]=A[2],e[t+3]=A[3],e[t+4]=A[4],e[t+5]=A[5],e[t+6]=A[6],e[t+7]=A[7],e[t+8]=A[8],e[t+9]=A[9],e[t+10]=A[10],e[t+11]=A[11],e[t+12]=A[12],e[t+13]=A[13],e[t+14]=A[14],e[t+15]=A[15],e}},Wi=new J,$A=new Wt,Lh=new J(0,0,0),Uh=new J(1,1,1),Un=new J,Ur=new J,RA=new J,Wc=new Wt,Yc=new bn,nn=class n{constructor(e=0,t=0,A=0,i=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=A,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,A,i=this._order){return this._x=e,this._y=t,this._z=A,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,A=!0){let i=e.elements,s=i[0],r=i[4],o=i[8],a=i[1],l=i[5],c=i[9],f=i[2],u=i[6],h=i[10];switch(t){case"XYZ":this._y=Math.asin(Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,h),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(a,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(a,s));break;case"ZYX":this._y=Math.asin(-Qt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,h),this._z=Math.atan2(a,s)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-Qt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-c,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,A===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,A){return Wc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wc,t,A)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yc.setFromEuler(this),this.setFromQuaternion(Yc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};nn.DEFAULT_ORDER="XYZ";var ns=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Nh=0,Jc=new J,Yi=new bn,wn=new Wt,Nr=new J,Ts=new J,Xh=new J,Vh=new bn,kc=new J(1,0,0),Hc=new J(0,1,0),qc=new J(0,0,1),Gc={type:"added"},Oh={type:"removed"},Ji={type:"childadded",child:null},el={type:"childremoved",child:null},hA=class n extends In{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nh++}),this.uuid=ln(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new J,t=new nn,A=new bn,i=new J(1,1,1);function s(){A.setFromEuler(t,!1)}function r(){t.setFromQuaternion(A,void 0,!1)}t._onChange(s),A._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:A},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Wt},normalMatrix:{value:new It}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ns,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Yi.setFromAxisAngle(e,t),this.quaternion.multiply(Yi),this}rotateOnWorldAxis(e,t){return Yi.setFromAxisAngle(e,t),this.quaternion.premultiply(Yi),this}rotateX(e){return this.rotateOnAxis(kc,e)}rotateY(e){return this.rotateOnAxis(Hc,e)}rotateZ(e){return this.rotateOnAxis(qc,e)}translateOnAxis(e,t){return Jc.copy(e).applyQuaternion(this.quaternion),this.position.add(Jc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(kc,e)}translateY(e){return this.translateOnAxis(Hc,e)}translateZ(e){return this.translateOnAxis(qc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wn.copy(this.matrixWorld).invert())}lookAt(e,t,A){e.isVector3?Nr.copy(e):Nr.set(e,t,A);let i=this.parent;this.updateWorldMatrix(!0,!1),Ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wn.lookAt(Ts,Nr,this.up):wn.lookAt(Nr,Ts,this.up),this.quaternion.setFromRotationMatrix(wn),i&&(wn.extractRotation(i.matrixWorld),Yi.setFromRotationMatrix(wn),this.quaternion.premultiply(Yi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gc),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let A=0;A<arguments.length;A++)this.remove(arguments[A]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Oh),el.child=e,this.dispatchEvent(el),el.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wn.multiply(e.parent.matrixWorld)),e.applyMatrix4(wn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gc),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let A=0,i=this.children.length;A<i;A++){let r=this.children[A].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,A=[]){this[e]===t&&A.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,A);return A}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,e,Xh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,Vh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let A=0,i=t.length;A<i;A++)t[A].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let A=0,i=t.length;A<i;A++)t[A].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let A=0,i=t.length;A<i;A++)t[A].updateMatrixWorld(e)}updateWorldMatrix(e,t){let A=this.parent;if(e===!0&&A!==null&&A.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",A={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},A.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,a){return o[a.uuid]===void 0&&(o[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let a=o.shapes;if(Array.isArray(a))for(let l=0,c=a.length;l<c;l++){let f=a[l];s(e.shapes,f)}else s(e.shapes,a)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let a=0,l=this.material.length;a<l;a++)o.push(s(e.materials,this.material[a]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let a=this.animations[o];i.animations.push(s(e.animations,a))}}if(t){let o=r(e.geometries),a=r(e.materials),l=r(e.textures),c=r(e.images),f=r(e.shapes),u=r(e.skeletons),h=r(e.animations),p=r(e.nodes);o.length>0&&(A.geometries=o),a.length>0&&(A.materials=a),l.length>0&&(A.textures=l),c.length>0&&(A.images=c),f.length>0&&(A.shapes=f),u.length>0&&(A.skeletons=u),h.length>0&&(A.animations=h),p.length>0&&(A.nodes=p)}return A.object=i,A;function r(o){let a=[];for(let l in o){let c=o[l];delete c.metadata,a.push(c)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let A=0;A<e.children.length;A++){let i=e.children[A];this.add(i.clone())}return this}};hA.DEFAULT_UP=new J(0,1,0);hA.DEFAULT_MATRIX_AUTO_UPDATE=!0;hA.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var en=new J,En=new J,tl=new J,Qn=new J,ki=new J,Hi=new J,Zc=new J,Al=new J,nl=new J,il=new J,sl=new Xt,rl=new Xt,ol=new Xt,Vn=class n{constructor(e=new J,t=new J,A=new J){this.a=e,this.b=t,this.c=A}static getNormal(e,t,A,i){i.subVectors(A,t),en.subVectors(e,t),i.cross(en);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,A,i,s){en.subVectors(i,t),En.subVectors(A,t),tl.subVectors(e,t);let r=en.dot(en),o=en.dot(En),a=en.dot(tl),l=En.dot(En),c=En.dot(tl),f=r*l-o*o;if(f===0)return s.set(0,0,0),null;let u=1/f,h=(l*a-o*c)*u,p=(r*c-o*a)*u;return s.set(1-h-p,p,h)}static containsPoint(e,t,A,i){return this.getBarycoord(e,t,A,i,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(e,t,A,i,s,r,o,a){return this.getBarycoord(e,t,A,i,Qn)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(s,Qn.x),a.addScaledVector(r,Qn.y),a.addScaledVector(o,Qn.z),a)}static getInterpolatedAttribute(e,t,A,i,s,r){return sl.setScalar(0),rl.setScalar(0),ol.setScalar(0),sl.fromBufferAttribute(e,t),rl.fromBufferAttribute(e,A),ol.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(sl,s.x),r.addScaledVector(rl,s.y),r.addScaledVector(ol,s.z),r}static isFrontFacing(e,t,A,i){return en.subVectors(A,t),En.subVectors(e,t),en.cross(En).dot(i)<0}set(e,t,A){return this.a.copy(e),this.b.copy(t),this.c.copy(A),this}setFromPointsAndIndices(e,t,A,i){return this.a.copy(e[t]),this.b.copy(e[A]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,A,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,A),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return en.subVectors(this.c,this.b),En.subVectors(this.a,this.b),en.cross(En).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,A,i,s){return n.getInterpolation(e,this.a,this.b,this.c,t,A,i,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let A=this.a,i=this.b,s=this.c,r,o;ki.subVectors(i,A),Hi.subVectors(s,A),Al.subVectors(e,A);let a=ki.dot(Al),l=Hi.dot(Al);if(a<=0&&l<=0)return t.copy(A);nl.subVectors(e,i);let c=ki.dot(nl),f=Hi.dot(nl);if(c>=0&&f<=c)return t.copy(i);let u=a*f-c*l;if(u<=0&&a>=0&&c<=0)return r=a/(a-c),t.copy(A).addScaledVector(ki,r);il.subVectors(e,s);let h=ki.dot(il),p=Hi.dot(il);if(p>=0&&h<=p)return t.copy(s);let M=h*l-a*p;if(M<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(A).addScaledVector(Hi,o);let g=c*p-h*f;if(g<=0&&f-c>=0&&h-p>=0)return Zc.subVectors(s,i),o=(f-c)/(f-c+(h-p)),t.copy(i).addScaledVector(Zc,o);let d=1/(g+M+u);return r=M*d,o=u*d,t.copy(A).addScaledVector(ki,r).addScaledVector(Hi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},tu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Nn={h:0,s:0,l:0},Xr={h:0,s:0,l:0};function al(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var bt=class{constructor(e,t,A){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,A)}set(e,t,A){if(t===void 0&&A===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,A);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vA){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Rt.colorSpaceToWorking(this,t),this}setRGB(e,t,A,i=Rt.workingColorSpace){return this.r=e,this.g=t,this.b=A,Rt.colorSpaceToWorking(this,i),this}setHSL(e,t,A,i=Rt.workingColorSpace){if(e=Yl(e,1),t=Qt(t,0,1),A=Qt(A,0,1),t===0)this.r=this.g=this.b=A;else{let s=A<=.5?A*(1+t):A+t-A*t,r=2*A-s;this.r=al(r,s,e+1/3),this.g=al(r,s,e),this.b=al(r,s,e-1/3)}return Rt.colorSpaceToWorking(this,i),this}setStyle(e,t=vA){function A(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return A(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return A(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return A(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vA){let A=tu[e.toLowerCase()];return A!==void 0?this.setHex(A,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xn(e.r),this.g=xn(e.g),this.b=xn(e.b),this}copyLinearToSRGB(e){return this.r=_i(e.r),this.g=_i(e.g),this.b=_i(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vA){return Rt.workingToColorSpace(fA.copy(this),e),Math.round(Qt(fA.r*255,0,255))*65536+Math.round(Qt(fA.g*255,0,255))*256+Math.round(Qt(fA.b*255,0,255))}getHexString(e=vA){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Rt.workingColorSpace){Rt.workingToColorSpace(fA.copy(this),t);let A=fA.r,i=fA.g,s=fA.b,r=Math.max(A,i,s),o=Math.min(A,i,s),a,l,c=(o+r)/2;if(o===r)a=0,l=0;else{let f=r-o;switch(l=c<=.5?f/(r+o):f/(2-r-o),r){case A:a=(i-s)/f+(i<s?6:0);break;case i:a=(s-A)/f+2;break;case s:a=(A-i)/f+4;break}a/=6}return e.h=a,e.s=l,e.l=c,e}getRGB(e,t=Rt.workingColorSpace){return Rt.workingToColorSpace(fA.copy(this),t),e.r=fA.r,e.g=fA.g,e.b=fA.b,e}getStyle(e=vA){Rt.workingToColorSpace(fA.copy(this),e);let t=fA.r,A=fA.g,i=fA.b;return e!==vA?`color(${e} ${t.toFixed(3)} ${A.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(A*255)},${Math.round(i*255)})`}offsetHSL(e,t,A){return this.getHSL(Nn),this.setHSL(Nn.h+e,Nn.s+t,Nn.l+A)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,A){return this.r=e.r+(t.r-e.r)*A,this.g=e.g+(t.g-e.g)*A,this.b=e.b+(t.b-e.b)*A,this}lerpHSL(e,t){this.getHSL(Nn),e.getHSL(Xr);let A=zs(Nn.h,Xr.h,t),i=zs(Nn.s,Xr.s,t),s=zs(Nn.l,Xr.l,t);return this.setHSL(A,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,A=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*A+s[6]*i,this.g=s[1]*t+s[4]*A+s[7]*i,this.b=s[2]*t+s[5]*A+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fA=new bt;bt.NAMES=tu;var Wh=0,Yn=class extends In{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wh++}),this.uuid=ln(),this.name="",this.type="Material",this.blending=li,this.side=yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=to,this.blendDst=Ao,this.blendEquation=Wn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=ci,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=El,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oi,this.stencilZFail=oi,this.stencilZPass=oi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let A=e[t];if(A===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(A):i&&i.isVector3&&A&&A.isVector3?i.copy(A):this[t]=A}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let A={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};A.uuid=this.uuid,A.type=this.type,this.name!==""&&(A.name=this.name),this.color&&this.color.isColor&&(A.color=this.color.getHex()),this.roughness!==void 0&&(A.roughness=this.roughness),this.metalness!==void 0&&(A.metalness=this.metalness),this.sheen!==void 0&&(A.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(A.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(A.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(A.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(A.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(A.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(A.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(A.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(A.shininess=this.shininess),this.clearcoat!==void 0&&(A.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(A.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(A.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(A.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(A.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,A.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(A.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(A.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(A.dispersion=this.dispersion),this.iridescence!==void 0&&(A.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(A.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(A.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(A.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(A.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(A.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(A.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(A.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(A.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(A.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(A.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(A.lightMap=this.lightMap.toJSON(e).uuid,A.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(A.aoMap=this.aoMap.toJSON(e).uuid,A.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(A.bumpMap=this.bumpMap.toJSON(e).uuid,A.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(A.normalMap=this.normalMap.toJSON(e).uuid,A.normalMapType=this.normalMapType,A.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(A.displacementMap=this.displacementMap.toJSON(e).uuid,A.displacementScale=this.displacementScale,A.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(A.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(A.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(A.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(A.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(A.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(A.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(A.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(A.combine=this.combine)),this.envMapRotation!==void 0&&(A.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(A.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(A.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(A.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(A.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(A.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(A.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(A.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(A.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(A.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(A.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(A.size=this.size),this.shadowSide!==null&&(A.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(A.sizeAttenuation=this.sizeAttenuation),this.blending!==li&&(A.blending=this.blending),this.side!==yn&&(A.side=this.side),this.vertexColors===!0&&(A.vertexColors=!0),this.opacity<1&&(A.opacity=this.opacity),this.transparent===!0&&(A.transparent=!0),this.blendSrc!==to&&(A.blendSrc=this.blendSrc),this.blendDst!==Ao&&(A.blendDst=this.blendDst),this.blendEquation!==Wn&&(A.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(A.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(A.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(A.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(A.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(A.blendAlpha=this.blendAlpha),this.depthFunc!==ci&&(A.depthFunc=this.depthFunc),this.depthTest===!1&&(A.depthTest=this.depthTest),this.depthWrite===!1&&(A.depthWrite=this.depthWrite),this.colorWrite===!1&&(A.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(A.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==El&&(A.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(A.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(A.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==oi&&(A.stencilFail=this.stencilFail),this.stencilZFail!==oi&&(A.stencilZFail=this.stencilZFail),this.stencilZPass!==oi&&(A.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(A.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(A.rotation=this.rotation),this.polygonOffset===!0&&(A.polygonOffset=!0),this.polygonOffsetFactor!==0&&(A.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(A.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(A.linewidth=this.linewidth),this.dashSize!==void 0&&(A.dashSize=this.dashSize),this.gapSize!==void 0&&(A.gapSize=this.gapSize),this.scale!==void 0&&(A.scale=this.scale),this.dithering===!0&&(A.dithering=!0),this.alphaTest>0&&(A.alphaTest=this.alphaTest),this.alphaHash===!0&&(A.alphaHash=!0),this.alphaToCoverage===!0&&(A.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(A.premultipliedAlpha=!0),this.forceSinglePass===!0&&(A.forceSinglePass=!0),this.wireframe===!0&&(A.wireframe=!0),this.wireframeLinewidth>1&&(A.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(A.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(A.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(A.flatShading=!0),this.visible===!1&&(A.visible=!1),this.toneMapped===!1&&(A.toneMapped=!1),this.fog===!1&&(A.fog=!1),Object.keys(this.userData).length>0&&(A.userData=this.userData);function i(s){let r=[];for(let o in s){let a=s[o];delete a.metadata,r.push(a)}return r}if(t){let s=i(e.textures),r=i(e.images);s.length>0&&(A.textures=s),r.length>0&&(A.images=r)}return A}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,A=null;if(t!==null){let i=t.length;A=new Array(i);for(let s=0;s!==i;++s)A[s]=t[s].clone()}return this.clippingPlanes=A,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},UA=class extends Yn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=No,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var jt=new J,Vr=new Le,Yh=0,Ht=class{constructor(e,t,A=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=A,this.usage=ro,this.updateRanges=[],this.gpuType=hn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,A){e*=this.itemSize,A*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[A+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,A=this.count;t<A;t++)Vr.fromBufferAttribute(this,t),Vr.applyMatrix3(e),this.setXY(t,Vr.x,Vr.y);else if(this.itemSize===3)for(let t=0,A=this.count;t<A;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,A=this.count;t<A;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,A=this.count;t<A;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,A=this.count;t<A;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let A=this.array[e*this.itemSize+t];return this.normalized&&(A=tn(A,this.array)),A}setComponent(e,t,A){return this.normalized&&(A=Ut(A,this.array)),this.array[e*this.itemSize+t]=A,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=tn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=tn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=tn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=tn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,A){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),A=Ut(A,this.array)),this.array[e+0]=t,this.array[e+1]=A,this}setXYZ(e,t,A,i){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),A=Ut(A,this.array),i=Ut(i,this.array)),this.array[e+0]=t,this.array[e+1]=A,this.array[e+2]=i,this}setXYZW(e,t,A,i,s){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),A=Ut(A,this.array),i=Ut(i,this.array),s=Ut(s,this.array)),this.array[e+0]=t,this.array[e+1]=A,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ro&&(e.usage=this.usage),e}};var Js=class extends Ht{constructor(e,t,A){super(new Uint16Array(e),t,A)}};var ks=class extends Ht{constructor(e,t,A){super(new Uint32Array(e),t,A)}};var yt=class extends Ht{constructor(e,t,A){super(new Float32Array(e),t,A)}},Jh=0,JA=new Wt,ll=new hA,qi=new J,zA=new LA,Fs=new LA,AA=new J,Yt=class n extends In{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jh++}),this.uuid=ln(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Jl(e)?ks:Js)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,A=0){this.groups.push({start:e,count:t,materialIndex:A})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let A=this.attributes.normal;if(A!==void 0){let s=new It().getNormalMatrix(e);A.applyNormalMatrix(s),A.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return JA.makeRotationFromQuaternion(e),this.applyMatrix4(JA),this}rotateX(e){return JA.makeRotationX(e),this.applyMatrix4(JA),this}rotateY(e){return JA.makeRotationY(e),this.applyMatrix4(JA),this}rotateZ(e){return JA.makeRotationZ(e),this.applyMatrix4(JA),this}translate(e,t,A){return JA.makeTranslation(e,t,A),this.applyMatrix4(JA),this}scale(e,t,A){return JA.makeScale(e,t,A),this.applyMatrix4(JA),this}lookAt(e){return ll.lookAt(e),ll.updateMatrix(),this.applyMatrix4(ll.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qi).negate(),this.translate(qi.x,qi.y,qi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let A=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];A.push(r.x,r.y,r.z||0)}this.setAttribute("position",new yt(A,3))}else{let A=Math.min(e.length,t.count);for(let i=0;i<A;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new LA);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let A=0,i=t.length;A<i;A++){let s=t[A];zA.setFromBufferAttribute(s),this.morphTargetsRelative?(AA.addVectors(this.boundingBox.min,zA.min),this.boundingBox.expandByPoint(AA),AA.addVectors(this.boundingBox.max,zA.max),this.boundingBox.expandByPoint(AA)):(this.boundingBox.expandByPoint(zA.min),this.boundingBox.expandByPoint(zA.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){let A=this.boundingSphere.center;if(zA.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let o=t[s];Fs.setFromBufferAttribute(o),this.morphTargetsRelative?(AA.addVectors(zA.min,Fs.min),zA.expandByPoint(AA),AA.addVectors(zA.max,Fs.max),zA.expandByPoint(AA)):(zA.expandByPoint(Fs.min),zA.expandByPoint(Fs.max))}zA.getCenter(A);let i=0;for(let s=0,r=e.count;s<r;s++)AA.fromBufferAttribute(e,s),i=Math.max(i,A.distanceToSquared(AA));if(t)for(let s=0,r=t.length;s<r;s++){let o=t[s],a=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++)AA.fromBufferAttribute(o,l),a&&(qi.fromBufferAttribute(e,l),AA.add(qi)),i=Math.max(i,A.distanceToSquared(AA))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let A=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ht(new Float32Array(4*A.count),4));let r=this.getAttribute("tangent"),o=[],a=[];for(let H=0;H<A.count;H++)o[H]=new J,a[H]=new J;let l=new J,c=new J,f=new J,u=new Le,h=new Le,p=new Le,M=new J,g=new J;function d(H,I,S){l.fromBufferAttribute(A,H),c.fromBufferAttribute(A,I),f.fromBufferAttribute(A,S),u.fromBufferAttribute(s,H),h.fromBufferAttribute(s,I),p.fromBufferAttribute(s,S),c.sub(l),f.sub(l),h.sub(u),p.sub(u);let X=1/(h.x*p.y-p.x*h.y);isFinite(X)&&(M.copy(c).multiplyScalar(p.y).addScaledVector(f,-h.y).multiplyScalar(X),g.copy(f).multiplyScalar(h.x).addScaledVector(c,-p.x).multiplyScalar(X),o[H].add(M),o[I].add(M),o[S].add(M),a[H].add(g),a[I].add(g),a[S].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let H=0,I=x.length;H<I;++H){let S=x[H],X=S.start,te=S.count;for(let ae=X,fe=X+te;ae<fe;ae+=3)d(e.getX(ae+0),e.getX(ae+1),e.getX(ae+2))}let E=new J,m=new J,B=new J,z=new J;function Y(H){B.fromBufferAttribute(i,H),z.copy(B);let I=o[H];E.copy(I),E.sub(B.multiplyScalar(B.dot(I))).normalize(),m.crossVectors(z,I);let X=m.dot(a[H])<0?-1:1;r.setXYZW(H,E.x,E.y,E.z,X)}for(let H=0,I=x.length;H<I;++H){let S=x[H],X=S.start,te=S.count;for(let ae=X,fe=X+te;ae<fe;ae+=3)Y(e.getX(ae+0)),Y(e.getX(ae+1)),Y(e.getX(ae+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let A=this.getAttribute("normal");if(A===void 0)A=new Ht(new Float32Array(t.count*3),3),this.setAttribute("normal",A);else for(let u=0,h=A.count;u<h;u++)A.setXYZ(u,0,0,0);let i=new J,s=new J,r=new J,o=new J,a=new J,l=new J,c=new J,f=new J;if(e)for(let u=0,h=e.count;u<h;u+=3){let p=e.getX(u+0),M=e.getX(u+1),g=e.getX(u+2);i.fromBufferAttribute(t,p),s.fromBufferAttribute(t,M),r.fromBufferAttribute(t,g),c.subVectors(r,s),f.subVectors(i,s),c.cross(f),o.fromBufferAttribute(A,p),a.fromBufferAttribute(A,M),l.fromBufferAttribute(A,g),o.add(c),a.add(c),l.add(c),A.setXYZ(p,o.x,o.y,o.z),A.setXYZ(M,a.x,a.y,a.z),A.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,h=t.count;u<h;u+=3)i.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),c.subVectors(r,s),f.subVectors(i,s),c.cross(f),A.setXYZ(u+0,c.x,c.y,c.z),A.setXYZ(u+1,c.x,c.y,c.z),A.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),A.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,A=e.count;t<A;t++)AA.fromBufferAttribute(e,t),AA.normalize(),e.setXYZ(t,AA.x,AA.y,AA.z)}toNonIndexed(){function e(o,a){let l=o.array,c=o.itemSize,f=o.normalized,u=new l.constructor(a.length*c),h=0,p=0;for(let M=0,g=a.length;M<g;M++){o.isInterleavedBufferAttribute?h=a[M]*o.data.stride+o.offset:h=a[M]*c;for(let d=0;d<c;d++)u[p++]=l[h++]}return new Ht(u,c,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,A=this.index.array,i=this.attributes;for(let o in i){let a=i[o],l=e(a,A);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let a=[],l=s[o];for(let c=0,f=l.length;c<f;c++){let u=l[c],h=e(u,A);a.push(h)}t.morphAttributes[o]=a}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,a=r.length;o<a;o++){let l=r[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let a=this.parameters;for(let l in a)a[l]!==void 0&&(e[l]=a[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let A=this.attributes;for(let a in A){let l=A[a];e.data.attributes[a]=l.toJSON(e.data)}let i={},s=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],c=[];for(let f=0,u=l.length;f<u;f++){let h=l[f];c.push(h.toJSON(e.data))}c.length>0&&(i[a]=c,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let A=e.index;A!==null&&this.setIndex(A.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],f=s[l];for(let u=0,h=f.length;u<h;u++)c.push(f[u].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let f=r[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kc=new Wt,si=new Ys,Or=new cn,jc=new J,Wr=new J,Yr=new J,Jr=new J,cl=new J,kr=new J,_c=new J,Hr=new J,Jt=class extends hA{constructor(e=new Yt,t=new UA){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,A=Object.keys(t);if(A.length>0){let i=t[A[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let A=this.geometry,i=A.attributes.position,s=A.morphAttributes.position,r=A.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){kr.set(0,0,0);for(let a=0,l=s.length;a<l;a++){let c=o[a],f=s[a];c!==0&&(cl.fromBufferAttribute(f,e),r?kr.addScaledVector(cl,c):kr.addScaledVector(cl.sub(t),c))}t.add(kr)}return t}raycast(e,t){let A=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(A.boundingSphere===null&&A.computeBoundingSphere(),Or.copy(A.boundingSphere),Or.applyMatrix4(s),si.copy(e.ray).recast(e.near),!(Or.containsPoint(si.origin)===!1&&(si.intersectSphere(Or,jc)===null||si.origin.distanceToSquared(jc)>(e.far-e.near)**2))&&(Kc.copy(s).invert(),si.copy(e.ray).applyMatrix4(Kc),!(A.boundingBox!==null&&si.intersectsBox(A.boundingBox)===!1)&&this._computeIntersections(e,t,si)))}_computeIntersections(e,t,A){let i,s=this.geometry,r=this.material,o=s.index,a=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,f=s.attributes.normal,u=s.groups,h=s.drawRange;if(o!==null)if(Array.isArray(r))for(let p=0,M=u.length;p<M;p++){let g=u[p],d=r[g.materialIndex],x=Math.max(g.start,h.start),E=Math.min(o.count,Math.min(g.start+g.count,h.start+h.count));for(let m=x,B=E;m<B;m+=3){let z=o.getX(m),Y=o.getX(m+1),H=o.getX(m+2);i=qr(this,d,e,A,l,c,f,z,Y,H),i&&(i.faceIndex=Math.floor(m/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,h.start),M=Math.min(o.count,h.start+h.count);for(let g=p,d=M;g<d;g+=3){let x=o.getX(g),E=o.getX(g+1),m=o.getX(g+2);i=qr(this,r,e,A,l,c,f,x,E,m),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(a!==void 0)if(Array.isArray(r))for(let p=0,M=u.length;p<M;p++){let g=u[p],d=r[g.materialIndex],x=Math.max(g.start,h.start),E=Math.min(a.count,Math.min(g.start+g.count,h.start+h.count));for(let m=x,B=E;m<B;m+=3){let z=m,Y=m+1,H=m+2;i=qr(this,d,e,A,l,c,f,z,Y,H),i&&(i.faceIndex=Math.floor(m/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,h.start),M=Math.min(a.count,h.start+h.count);for(let g=p,d=M;g<d;g+=3){let x=g,E=g+1,m=g+2;i=qr(this,r,e,A,l,c,f,x,E,m),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function kh(n,e,t,A,i,s,r,o){let a;if(e.side===xA?a=A.intersectTriangle(r,s,i,!0,o):a=A.intersectTriangle(i,s,r,e.side===yn,o),a===null)return null;Hr.copy(o),Hr.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Hr);return l<t.near||l>t.far?null:{distance:l,point:Hr.clone(),object:n}}function qr(n,e,t,A,i,s,r,o,a,l){n.getVertexPosition(o,Wr),n.getVertexPosition(a,Yr),n.getVertexPosition(l,Jr);let c=kh(n,e,t,A,Wr,Yr,Jr,_c);if(c){let f=new J;Vn.getBarycoord(_c,Wr,Yr,Jr,f),i&&(c.uv=Vn.getInterpolatedAttribute(i,o,a,l,f,new Le)),s&&(c.uv1=Vn.getInterpolatedAttribute(s,o,a,l,f,new Le)),r&&(c.normal=Vn.getInterpolatedAttribute(r,o,a,l,f,new J),c.normal.dot(A.direction)>0&&c.normal.multiplyScalar(-1));let u={a:o,b:a,c:l,normal:new J,materialIndex:0};Vn.getNormal(Wr,Yr,Jr,u.normal),c.face=u,c.barycoord=f}return c}var fn=class n extends Yt{constructor(e=1,t=1,A=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:A,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let a=[],l=[],c=[],f=[],u=0,h=0;p("z","y","x",-1,-1,A,t,e,r,s,0),p("z","y","x",1,-1,A,t,-e,r,s,1),p("x","z","y",1,1,e,A,t,i,r,2),p("x","z","y",1,-1,e,A,-t,i,r,3),p("x","y","z",1,-1,e,t,A,i,s,4),p("x","y","z",-1,-1,e,t,-A,i,s,5),this.setIndex(a),this.setAttribute("position",new yt(l,3)),this.setAttribute("normal",new yt(c,3)),this.setAttribute("uv",new yt(f,2));function p(M,g,d,x,E,m,B,z,Y,H,I){let S=m/Y,X=B/H,te=m/2,ae=B/2,fe=z/2,ce=Y+1,he=H+1,Be=0,me=0,Oe=new J;for(let Ge=0;Ge<he;Ge++){let nt=Ge*X-ae;for(let mt=0;mt<ce;mt++){let dt=mt*S-te;Oe[M]=dt*x,Oe[g]=nt*E,Oe[d]=fe,l.push(Oe.x,Oe.y,Oe.z),Oe[M]=0,Oe[g]=0,Oe[d]=z>0?1:-1,c.push(Oe.x,Oe.y,Oe.z),f.push(mt/Y),f.push(1-Ge/H),Be+=1}}for(let Ge=0;Ge<H;Ge++)for(let nt=0;nt<Y;nt++){let mt=u+nt+ce*Ge,dt=u+nt+ce*(Ge+1),Pt=u+(nt+1)+ce*(Ge+1),Mt=u+(nt+1)+ce*Ge;a.push(mt,dt,Mt),a.push(dt,Pt,Mt),me+=6}o.addGroup(h,me,I),h+=me,u+=Be}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function vi(n){let e={};for(let t in n){e[t]={};for(let A in n[t]){let i=n[t][A];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][A]=null):e[t][A]=i.clone():Array.isArray(i)?e[t][A]=i.slice():e[t][A]=i}}return e}function gA(n){let e={};for(let t=0;t<n.length;t++){let A=vi(n[t]);for(let i in A)e[i]=A[i]}return e}function Hh(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function kl(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Rt.workingColorSpace}var Er={clone:vi,merge:gA},qh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_t=class extends Yn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qh,this.fragmentShader=Gh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vi(e.uniforms),this.uniformsGroups=Hh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let A={};for(let i in this.extensions)this.extensions[i]===!0&&(A[i]=!0);return Object.keys(A).length>0&&(t.extensions=A),t}},Hs=class extends hA{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=An,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Xn=new J,$c=new Le,ef=new Le,uA=class extends Hs{constructor(e=50,t=1,A=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=A,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=es*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Rs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return es*2*Math.atan(Math.tan(Rs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,A){Xn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xn.x,Xn.y).multiplyScalar(-e/Xn.z),Xn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),A.set(Xn.x,Xn.y).multiplyScalar(-e/Xn.z)}getViewSize(e,t){return this.getViewBounds(e,$c,ef),t.subVectors(ef,$c)}setViewOffset(e,t,A,i,s,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=A,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Rs*.5*this.fov)/this.zoom,A=2*t,i=this.aspect*A,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let a=r.fullWidth,l=r.fullHeight;s+=r.offsetX*i/a,t-=r.offsetY*A/l,i*=r.width/a,A*=r.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-A,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Gi=-90,Zi=1,co=class extends hA{constructor(e,t,A){super(),this.type="CubeCamera",this.renderTarget=A,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new uA(Gi,Zi,e,t);i.layers=this.layers,this.add(i);let s=new uA(Gi,Zi,e,t);s.layers=this.layers,this.add(s);let r=new uA(Gi,Zi,e,t);r.layers=this.layers,this.add(r);let o=new uA(Gi,Zi,e,t);o.layers=this.layers,this.add(o);let a=new uA(Gi,Zi,e,t);a.layers=this.layers,this.add(a);let l=new uA(Gi,Zi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[A,i,s,r,o,a]=t;for(let l of t)this.remove(l);if(e===An)A.up.set(0,1,0),A.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===Vs)A.up.set(0,-1,0),A.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:A,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,r,o,a,l,c]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let M=A.texture.generateMipmaps;A.texture.generateMipmaps=!1,e.setRenderTarget(A,0,i),e.render(t,s),e.setRenderTarget(A,1,i),e.render(t,r),e.setRenderTarget(A,2,i),e.render(t,o),e.setRenderTarget(A,3,i),e.render(t,a),e.setRenderTarget(A,4,i),e.render(t,l),A.texture.generateMipmaps=M,e.setRenderTarget(A,5,i),e.render(t,c),e.setRenderTarget(f,u,h),e.xr.enabled=p,A.texture.needsPMREMUpdate=!0}},qs=class extends PA{constructor(e=[],t=Ei,A,i,s,r,o,a,l,c){super(e,t,A,i,s,r,o,a,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fo=class extends CA{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let A={width:e,height:e,depth:1},i=[A,A,A,A,A,A];this.texture=new qs(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let A={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new fn(5,5,5),s=new _t({name:"CubemapFromEquirect",uniforms:vi(A.uniforms),vertexShader:A.vertexShader,fragmentShader:A.fragmentShader,side:xA,blending:sn});s.uniforms.tEquirect.value=t;let r=new Jt(i,s),o=t.minFilter;return t.minFilter===Gn&&(t.minFilter=SA),new co(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,A=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,A,i);e.setRenderTarget(s)}},vn=class extends hA{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zh={type:"move"},is=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let A of e.hand.values())this._getHandJoint(t,A)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,A){let i=null,s=null,r=null,o=this._targetRay,a=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let M of e.hand.values()){let g=t.getJointPose(M,A),d=this._getHandJoint(l,M);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let c=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=c.position.distanceTo(f.position),h=.02,p=.005;l.inputState.pinching&&u>h+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=h-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,A),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,A),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Zh)))}return o!==null&&(o.visible=i!==null),a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let A=new vn;A.matrixAutoUpdate=!1,A.visible=!1,e.joints[t.jointName]=A,e.add(A)}return e.joints[t.jointName]}};var Jn=class extends hA{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nn,this.environmentIntensity=1,this.environmentRotation=new nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Gs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ro,this.updateRanges=[],this.version=0,this.uuid=ln()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,A){e*=this.stride,A*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[A+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ln()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),A=new this.constructor(t,this.stride);return A.setUsage(this.usage),A}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ln()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},QA=new J,HA=class n{constructor(e,t,A,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=A,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,A=this.data.count;t<A;t++)QA.fromBufferAttribute(this,t),QA.applyMatrix4(e),this.setXYZ(t,QA.x,QA.y,QA.z);return this}applyNormalMatrix(e){for(let t=0,A=this.count;t<A;t++)QA.fromBufferAttribute(this,t),QA.applyNormalMatrix(e),this.setXYZ(t,QA.x,QA.y,QA.z);return this}transformDirection(e){for(let t=0,A=this.count;t<A;t++)QA.fromBufferAttribute(this,t),QA.transformDirection(e),this.setXYZ(t,QA.x,QA.y,QA.z);return this}getComponent(e,t){let A=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(A=tn(A,this.array)),A}setComponent(e,t,A){return this.normalized&&(A=Ut(A,this.array)),this.data.array[e*this.data.stride+this.offset+t]=A,this}setX(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=tn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=tn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=tn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=tn(t,this.array)),t}setXY(e,t,A){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ut(t,this.array),A=Ut(A,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=A,this}setXYZ(e,t,A,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ut(t,this.array),A=Ut(A,this.array),i=Ut(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=A,this.data.array[e+2]=i,this}setXYZW(e,t,A,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ut(t,this.array),A=Ut(A,this.array),i=Ut(i,this.array),s=Ut(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=A,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let A=0;A<this.count;A++){let i=A*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Ht(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let A=0;A<this.count;A++){let i=A*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var fl=new J,Kh=new J,jh=new It,an=class{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,A,i){return this.normal.set(e,t,A),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,A){let i=fl.subVectors(A,t).cross(Kh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let A=e.delta(fl),i=this.normal.dot(A);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(A,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),A=this.distanceToPoint(e.end);return t<0&&A>0||A<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let A=t||jh.getNormalMatrix(e),i=this.coplanarPoint(fl).applyMatrix4(e),s=this.normal.applyMatrix3(A).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ri=new cn,_h=new Le(.5,.5),Gr=new J,ss=class{constructor(e=new an,t=new an,A=new an,i=new an,s=new an,r=new an){this.planes=[e,t,A,i,s,r]}set(e,t,A,i,s,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(A),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(e){let t=this.planes;for(let A=0;A<6;A++)t[A].copy(e.planes[A]);return this}setFromProjectionMatrix(e,t=An,A=!1){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],f=s[5],u=s[6],h=s[7],p=s[8],M=s[9],g=s[10],d=s[11],x=s[12],E=s[13],m=s[14],B=s[15];if(i[0].setComponents(l-r,h-c,d-p,B-x).normalize(),i[1].setComponents(l+r,h+c,d+p,B+x).normalize(),i[2].setComponents(l+o,h+f,d+M,B+E).normalize(),i[3].setComponents(l-o,h-f,d-M,B-E).normalize(),A)i[4].setComponents(a,u,g,m).normalize(),i[5].setComponents(l-a,h-u,d-g,B-m).normalize();else if(i[4].setComponents(l-a,h-u,d-g,B-m).normalize(),t===An)i[5].setComponents(l+a,h+u,d+g,B+m).normalize();else if(t===Vs)i[5].setComponents(a,u,g,m).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ri.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ri.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ri)}intersectsSprite(e){ri.center.set(0,0,0);let t=_h.distanceTo(e.center);return ri.radius=.7071067811865476+t,ri.applyMatrix4(e.matrixWorld),this.intersectsSphere(ri)}intersectsSphere(e){let t=this.planes,A=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(A)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let A=0;A<6;A++){let i=t[A];if(Gr.x=i.normal.x>0?e.max.x:e.min.x,Gr.y=i.normal.y>0?e.max.y:e.min.y,Gr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Gr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let A=0;A<6;A++)if(t[A].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Sn=class extends PA{constructor(e,t,A,i,s,r,o,a,l){super(e,t,A,i,s,r,o,a,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ui=class extends PA{constructor(e,t,A=Zn,i,s,r,o=kA,a=kA,l,c=$i,f=1){if(c!==$i&&c!==hs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,i,s,r,o,a,c,A,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new As(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Zs=class extends PA{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var hi=class n extends Yt{constructor(e=1,t=1,A=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:A,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],f=[],u=[],h=[],p=0,M=[],g=A/2,d=0;x(),r===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(c),this.setAttribute("position",new yt(f,3)),this.setAttribute("normal",new yt(u,3)),this.setAttribute("uv",new yt(h,2));function x(){let m=new J,B=new J,z=0,Y=(t-e)/A;for(let H=0;H<=s;H++){let I=[],S=H/s,X=S*(t-e)+e;for(let te=0;te<=i;te++){let ae=te/i,fe=ae*a+o,ce=Math.sin(fe),he=Math.cos(fe);B.x=X*ce,B.y=-S*A+g,B.z=X*he,f.push(B.x,B.y,B.z),m.set(ce,Y,he).normalize(),u.push(m.x,m.y,m.z),h.push(ae,1-S),I.push(p++)}M.push(I)}for(let H=0;H<i;H++)for(let I=0;I<s;I++){let S=M[I][H],X=M[I+1][H],te=M[I+1][H+1],ae=M[I][H+1];(e>0||I!==0)&&(c.push(S,X,ae),z+=3),(t>0||I!==s-1)&&(c.push(X,te,ae),z+=3)}l.addGroup(d,z,0),d+=z}function E(m){let B=p,z=new Le,Y=new J,H=0,I=m===!0?e:t,S=m===!0?1:-1;for(let te=1;te<=i;te++)f.push(0,g*S,0),u.push(0,S,0),h.push(.5,.5),p++;let X=p;for(let te=0;te<=i;te++){let fe=te/i*a+o,ce=Math.cos(fe),he=Math.sin(fe);Y.x=I*he,Y.y=g*S,Y.z=I*ce,f.push(Y.x,Y.y,Y.z),u.push(0,S,0),z.x=ce*.5+.5,z.y=he*.5*S+.5,h.push(z.x,z.y),p++}for(let te=0;te<i;te++){let ae=B+te,fe=X+te;m===!0?c.push(fe,fe+1,ae):c.push(fe+1,fe,ae),H+=3}l.addGroup(d,H,m===!0?1:2),d+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var uo=class n extends Yt{constructor(e=[],t=[],A=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:A,detail:i};let s=[],r=[];o(i),l(A),c(),this.setAttribute("position",new yt(s,3)),this.setAttribute("normal",new yt(s.slice(),3)),this.setAttribute("uv",new yt(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let E=new J,m=new J,B=new J;for(let z=0;z<t.length;z+=3)h(t[z+0],E),h(t[z+1],m),h(t[z+2],B),a(E,m,B,x)}function a(x,E,m,B){let z=B+1,Y=[];for(let H=0;H<=z;H++){Y[H]=[];let I=x.clone().lerp(m,H/z),S=E.clone().lerp(m,H/z),X=z-H;for(let te=0;te<=X;te++)te===0&&H===z?Y[H][te]=I:Y[H][te]=I.clone().lerp(S,te/X)}for(let H=0;H<z;H++)for(let I=0;I<2*(z-H)-1;I++){let S=Math.floor(I/2);I%2===0?(u(Y[H][S+1]),u(Y[H+1][S]),u(Y[H][S])):(u(Y[H][S+1]),u(Y[H+1][S+1]),u(Y[H+1][S]))}}function l(x){let E=new J;for(let m=0;m<s.length;m+=3)E.x=s[m+0],E.y=s[m+1],E.z=s[m+2],E.normalize().multiplyScalar(x),s[m+0]=E.x,s[m+1]=E.y,s[m+2]=E.z}function c(){let x=new J;for(let E=0;E<s.length;E+=3){x.x=s[E+0],x.y=s[E+1],x.z=s[E+2];let m=g(x)/2/Math.PI+.5,B=d(x)/Math.PI+.5;r.push(m,1-B)}p(),f()}function f(){for(let x=0;x<r.length;x+=6){let E=r[x+0],m=r[x+2],B=r[x+4],z=Math.max(E,m,B),Y=Math.min(E,m,B);z>.9&&Y<.1&&(E<.2&&(r[x+0]+=1),m<.2&&(r[x+2]+=1),B<.2&&(r[x+4]+=1))}}function u(x){s.push(x.x,x.y,x.z)}function h(x,E){let m=x*3;E.x=e[m+0],E.y=e[m+1],E.z=e[m+2]}function p(){let x=new J,E=new J,m=new J,B=new J,z=new Le,Y=new Le,H=new Le;for(let I=0,S=0;I<s.length;I+=9,S+=6){x.set(s[I+0],s[I+1],s[I+2]),E.set(s[I+3],s[I+4],s[I+5]),m.set(s[I+6],s[I+7],s[I+8]),z.set(r[S+0],r[S+1]),Y.set(r[S+2],r[S+3]),H.set(r[S+4],r[S+5]),B.copy(x).add(E).add(m).divideScalar(3);let X=g(B);M(z,S+0,x,X),M(Y,S+2,E,X),M(H,S+4,m,X)}}function M(x,E,m,B){B<0&&x.x===1&&(r[E]=x.x-1),m.x===0&&m.z===0&&(r[E]=B/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function d(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},rs=class n extends uo{constructor(e=1,t=0){let A=(1+Math.sqrt(5))/2,i=1/A,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-A,0,-i,A,0,i,-A,0,i,A,-i,-A,0,-i,A,0,i,-A,0,i,A,0,-A,0,-i,A,0,-i,-A,0,i,A,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var NA=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let A=this.getUtoTmapping(e);return this.getPoint(A,t)}getPoints(e=5){let t=[];for(let A=0;A<=e;A++)t.push(this.getPoint(A/e));return t}getSpacedPoints(e=5){let t=[];for(let A=0;A<=e;A++)t.push(this.getPointAt(A/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],A,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)A=this.getPoint(r/e),s+=A.distanceTo(i),t.push(s),i=A;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let A=this.getLengths(),i=0,s=A.length,r;t?r=t:r=e*A[s-1];let o=0,a=s-1,l;for(;o<=a;)if(i=Math.floor(o+(a-o)/2),l=A[i]-r,l<0)o=i+1;else if(l>0)a=i-1;else{a=i;break}if(i=a,A[i]===r)return i/(s-1);let c=A[i],u=A[i+1]-c,h=(r-c)/u;return(i+h)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let r=this.getPoint(i),o=this.getPoint(s),a=t||(r.isVector2?new Le:new J);return a.copy(o).sub(r).normalize(),a}getTangentAt(e,t){let A=this.getUtoTmapping(e);return this.getTangent(A,t)}computeFrenetFrames(e,t=!1){let A=new J,i=[],s=[],r=[],o=new J,a=new Wt;for(let h=0;h<=e;h++){let p=h/e;i[h]=this.getTangentAt(p,new J)}s[0]=new J,r[0]=new J;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),f=Math.abs(i[0].y),u=Math.abs(i[0].z);c<=l&&(l=c,A.set(1,0,0)),f<=l&&(l=f,A.set(0,1,0)),u<=l&&A.set(0,0,1),o.crossVectors(i[0],A).normalize(),s[0].crossVectors(i[0],o),r[0].crossVectors(i[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),r[h]=r[h-1].clone(),o.crossVectors(i[h-1],i[h]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Qt(i[h-1].dot(i[h]),-1,1));s[h].applyMatrix4(a.makeRotationAxis(o,p))}r[h].crossVectors(i[h],s[h])}if(t===!0){let h=Math.acos(Qt(s[0].dot(s[e]),-1,1));h/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(h=-h);for(let p=1;p<=e;p++)s[p].applyMatrix4(a.makeRotationAxis(i[p],h*p)),r[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},os=class extends NA{constructor(e=0,t=0,A=1,i=1,s=0,r=Math.PI*2,o=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=A,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=a}getPoint(e,t=new Le){let A=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(r?s=0:s=i),this.aClockwise===!0&&!r&&(s===i?s=-i:s=s-i);let o=this.aStartAngle+e*s,a=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=a-this.aX,h=l-this.aY;a=u*c-h*f+this.aX,l=u*f+h*c+this.aY}return A.set(a,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ho=class extends os{constructor(e,t,A,i,s,r){super(e,t,A,A,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}};function Hl(){let n=0,e=0,t=0,A=0;function i(s,r,o,a){n=s,e=o,t=-3*s+3*r-2*o-a,A=2*s-2*r+o+a}return{initCatmullRom:function(s,r,o,a,l){i(r,o,l*(o-s),l*(a-r))},initNonuniformCatmullRom:function(s,r,o,a,l,c,f){let u=(r-s)/l-(o-s)/(l+c)+(o-r)/c,h=(o-r)/c-(a-r)/(c+f)+(a-o)/f;u*=c,h*=c,i(r,o,u,h)},calc:function(s){let r=s*s,o=r*s;return n+e*s+t*r+A*o}}}var Zr=new J,ul=new Hl,hl=new Hl,dl=new Hl,qA=class extends NA{constructor(e=[],t=!1,A="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=A,this.tension=i}getPoint(e,t=new J){let A=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,o=Math.floor(r),a=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:a===0&&o===s-1&&(o=s-2,a=1);let l,c;this.closed||o>0?l=i[(o-1)%s]:(Zr.subVectors(i[0],i[1]).add(i[0]),l=Zr);let f=i[o%s],u=i[(o+1)%s];if(this.closed||o+2<s?c=i[(o+2)%s]:(Zr.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=Zr),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(f),h),M=Math.pow(f.distanceToSquared(u),h),g=Math.pow(u.distanceToSquared(c),h);M<1e-4&&(M=1),p<1e-4&&(p=M),g<1e-4&&(g=M),ul.initNonuniformCatmullRom(l.x,f.x,u.x,c.x,p,M,g),hl.initNonuniformCatmullRom(l.y,f.y,u.y,c.y,p,M,g),dl.initNonuniformCatmullRom(l.z,f.z,u.z,c.z,p,M,g)}else this.curveType==="catmullrom"&&(ul.initCatmullRom(l.x,f.x,u.x,c.x,this.tension),hl.initCatmullRom(l.y,f.y,u.y,c.y,this.tension),dl.initCatmullRom(l.z,f.z,u.z,c.z,this.tension));return A.set(ul.calc(a),hl.calc(a),dl.calc(a)),A}copy(e){super.copy(e),this.points=[];for(let t=0,A=e.points.length;t<A;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,A=this.points.length;t<A;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,A=e.points.length;t<A;t++){let i=e.points[t];this.points.push(new J().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function tf(n,e,t,A,i){let s=(A-e)*.5,r=(i-t)*.5,o=n*n,a=n*o;return(2*t-2*A+s+r)*a+(-3*t+3*A-2*s-r)*o+s*n+t}function $h(n,e){let t=1-n;return t*t*e}function ed(n,e){return 2*(1-n)*n*e}function td(n,e){return n*n*e}function Ls(n,e,t,A){return $h(n,e)+ed(n,t)+td(n,A)}function Ad(n,e){let t=1-n;return t*t*t*e}function nd(n,e){let t=1-n;return 3*t*t*n*e}function id(n,e){return 3*(1-n)*n*n*e}function sd(n,e){return n*n*n*e}function Us(n,e,t,A,i){return Ad(n,e)+nd(n,t)+id(n,A)+sd(n,i)}var Ks=class extends NA{constructor(e=new Le,t=new Le,A=new Le,i=new Le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=A,this.v3=i}getPoint(e,t=new Le){let A=t,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return A.set(Us(e,i.x,s.x,r.x,o.x),Us(e,i.y,s.y,r.y,o.y)),A}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},go=class extends NA{constructor(e=new J,t=new J,A=new J,i=new J){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=A,this.v3=i}getPoint(e,t=new J){let A=t,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return A.set(Us(e,i.x,s.x,r.x,o.x),Us(e,i.y,s.y,r.y,o.y),Us(e,i.z,s.z,r.z,o.z)),A}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},js=class extends NA{constructor(e=new Le,t=new Le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Le){let A=t;return e===1?A.copy(this.v2):(A.copy(this.v2).sub(this.v1),A.multiplyScalar(e).add(this.v1)),A}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},po=class extends NA{constructor(e=new J,t=new J){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new J){let A=t;return e===1?A.copy(this.v2):(A.copy(this.v2).sub(this.v1),A.multiplyScalar(e).add(this.v1)),A}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new J){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_s=class extends NA{constructor(e=new Le,t=new Le,A=new Le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=A}getPoint(e,t=new Le){let A=t,i=this.v0,s=this.v1,r=this.v2;return A.set(Ls(e,i.x,s.x,r.x),Ls(e,i.y,s.y,r.y)),A}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$s=class extends NA{constructor(e=new J,t=new J,A=new J){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=A}getPoint(e,t=new J){let A=t,i=this.v0,s=this.v1,r=this.v2;return A.set(Ls(e,i.x,s.x,r.x),Ls(e,i.y,s.y,r.y),Ls(e,i.z,s.z,r.z)),A}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},er=class extends NA{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Le){let A=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),o=s-r,a=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],f=i[r>i.length-3?i.length-1:r+2];return A.set(tf(o,a.x,l.x,c.x,f.x),tf(o,a.y,l.y,c.y,f.y)),A}copy(e){super.copy(e),this.points=[];for(let t=0,A=e.points.length;t<A;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,A=this.points.length;t<A;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,A=e.points.length;t<A;t++){let i=e.points[t];this.points.push(new Le().fromArray(i))}return this}},mo=Object.freeze({__proto__:null,ArcCurve:ho,CatmullRomCurve3:qA,CubicBezierCurve:Ks,CubicBezierCurve3:go,EllipseCurve:os,LineCurve:js,LineCurve3:po,QuadraticBezierCurve:_s,QuadraticBezierCurve3:$s,SplineCurve:er}),Mo=class extends NA{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let A=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new mo[A](t,e))}return this}getPoint(e,t){let A=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=A){let r=i[s]-A,o=this.curves[s],a=o.getLength(),l=a===0?0:1-r/a;return o.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let A=0,i=this.curves.length;A<i;A++)t+=this.curves[A].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let A=0;A<=e;A++)t.push(this.getPoint(A/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],A;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],o=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,a=r.getPoints(o);for(let l=0;l<a.length;l++){let c=a[l];A&&A.equals(c)||(t.push(c),A=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,A=e.curves.length;t<A;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,A=this.curves.length;t<A;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,A=e.curves.length;t<A;t++){let i=e.curves[t];this.curves.push(new mo[i.type]().fromJSON(i))}return this}},tr=class extends Mo{constructor(e){super(),this.type="Path",this.currentPoint=new Le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,A=e.length;t<A;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let A=new js(this.currentPoint.clone(),new Le(e,t));return this.curves.push(A),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,A,i){let s=new _s(this.currentPoint.clone(),new Le(e,t),new Le(A,i));return this.curves.push(s),this.currentPoint.set(A,i),this}bezierCurveTo(e,t,A,i,s,r){let o=new Ks(this.currentPoint.clone(),new Le(e,t),new Le(A,i),new Le(s,r));return this.curves.push(o),this.currentPoint.set(s,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),A=new er(t);return this.curves.push(A),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,A,i,s,r){let o=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(e+o,t+a,A,i,s,r),this}absarc(e,t,A,i,s,r){return this.absellipse(e,t,A,A,i,s,r),this}ellipse(e,t,A,i,s,r,o,a){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+l,t+c,A,i,s,r,o,a),this}absellipse(e,t,A,i,s,r,o,a){let l=new os(e,t,A,i,s,r,o,a);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Zt=class extends tr{constructor(e){super(e),this.uuid=ln(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let A=0,i=this.holes.length;A<i;A++)t[A]=this.holes[A].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,A=e.holes.length;t<A;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,A=this.holes.length;t<A;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,A=e.holes.length;t<A;t++){let i=e.holes[t];this.holes.push(new tr().fromJSON(i))}return this}};function rd(n,e,t=2){let A=e&&e.length,i=A?e[0]*t:n.length,s=Au(n,0,i,t,!0),r=[];if(!s||s.next===s.prev)return r;let o,a,l;if(A&&(s=fd(n,e,s,t)),n.length>80*t){o=1/0,a=1/0;let c=-1/0,f=-1/0;for(let u=t;u<i;u+=t){let h=n[u],p=n[u+1];h<o&&(o=h),p<a&&(a=p),h>c&&(c=h),p>f&&(f=p)}l=Math.max(c-o,f-a),l=l!==0?32767/l:0}return Ar(s,r,t,o,a,l,0),r}function Au(n,e,t,A,i){let s;if(i===vd(n,e,t,A)>0)for(let r=e;r<t;r+=A)s=Af(r/A|0,n[r],n[r+1],s);else for(let r=t-A;r>=e;r-=A)s=Af(r/A|0,n[r],n[r+1],s);return s&&as(s,s.next)&&(ir(s),s=s.next),s}function di(n,e){if(!n)return n;e||(e=n);let t=n,A;do if(A=!1,!t.steiner&&(as(t,t.next)||Gt(t.prev,t,t.next)===0)){if(ir(t),t=e=t.prev,t===t.next)break;A=!0}else t=t.next;while(A||t!==e);return e}function Ar(n,e,t,A,i,s,r){if(!n)return;!r&&s&&pd(n,A,i,s);let o=n;for(;n.prev!==n.next;){let a=n.prev,l=n.next;if(s?ad(n,A,i,s):od(n)){e.push(a.i,n.i,l.i),ir(n),n=l.next,o=l.next;continue}if(n=l,n===o){r?r===1?(n=ld(di(n),e),Ar(n,e,t,A,i,s,2)):r===2&&cd(n,e,t,A,i,s):Ar(di(n),e,t,A,i,s,1);break}}}function od(n){let e=n.prev,t=n,A=n.next;if(Gt(e,t,A)>=0)return!1;let i=e.x,s=t.x,r=A.x,o=e.y,a=t.y,l=A.y,c=Math.min(i,s,r),f=Math.min(o,a,l),u=Math.max(i,s,r),h=Math.max(o,a,l),p=A.next;for(;p!==e;){if(p.x>=c&&p.x<=u&&p.y>=f&&p.y<=h&&Ds(i,o,s,a,r,l,p.x,p.y)&&Gt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ad(n,e,t,A){let i=n.prev,s=n,r=n.next;if(Gt(i,s,r)>=0)return!1;let o=i.x,a=s.x,l=r.x,c=i.y,f=s.y,u=r.y,h=Math.min(o,a,l),p=Math.min(c,f,u),M=Math.max(o,a,l),g=Math.max(c,f,u),d=Ql(h,p,e,t,A),x=Ql(M,g,e,t,A),E=n.prevZ,m=n.nextZ;for(;E&&E.z>=d&&m&&m.z<=x;){if(E.x>=h&&E.x<=M&&E.y>=p&&E.y<=g&&E!==i&&E!==r&&Ds(o,c,a,f,l,u,E.x,E.y)&&Gt(E.prev,E,E.next)>=0||(E=E.prevZ,m.x>=h&&m.x<=M&&m.y>=p&&m.y<=g&&m!==i&&m!==r&&Ds(o,c,a,f,l,u,m.x,m.y)&&Gt(m.prev,m,m.next)>=0))return!1;m=m.nextZ}for(;E&&E.z>=d;){if(E.x>=h&&E.x<=M&&E.y>=p&&E.y<=g&&E!==i&&E!==r&&Ds(o,c,a,f,l,u,E.x,E.y)&&Gt(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;m&&m.z<=x;){if(m.x>=h&&m.x<=M&&m.y>=p&&m.y<=g&&m!==i&&m!==r&&Ds(o,c,a,f,l,u,m.x,m.y)&&Gt(m.prev,m,m.next)>=0)return!1;m=m.nextZ}return!0}function ld(n,e){let t=n;do{let A=t.prev,i=t.next.next;!as(A,i)&&iu(A,t,t.next,i)&&nr(A,i)&&nr(i,A)&&(e.push(A.i,t.i,i.i),ir(t),ir(t.next),t=n=i),t=t.next}while(t!==n);return di(t)}function cd(n,e,t,A,i,s){let r=n;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&wd(r,o)){let a=su(r,o);r=di(r,r.next),a=di(a,a.next),Ar(r,e,t,A,i,s,0),Ar(a,e,t,A,i,s,0);return}o=o.next}r=r.next}while(r!==n)}function fd(n,e,t,A){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s]*A,a=s<r-1?e[s+1]*A:n.length,l=Au(n,o,a,A,!1);l===l.next&&(l.steiner=!0),i.push(Md(l))}i.sort(ud);for(let s=0;s<i.length;s++)t=hd(i[s],t);return t}function ud(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let A=(n.next.y-n.y)/(n.next.x-n.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=A-i}return t}function hd(n,e){let t=dd(n,e);if(!t)return e;let A=su(t,n);return di(A,A.next),di(t,t.next)}function dd(n,e){let t=e,A=n.x,i=n.y,s=-1/0,r;if(as(n,t))return t;do{if(as(n,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let f=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=A&&f>s&&(s=f,r=t.x<t.next.x?t:t.next,f===A))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,a=r.x,l=r.y,c=1/0;t=r;do{if(A>=t.x&&t.x>=a&&A!==t.x&&nu(i<l?A:s,i,a,l,i<l?s:A,i,t.x,t.y)){let f=Math.abs(i-t.y)/(A-t.x);nr(t,n)&&(f<c||f===c&&(t.x>r.x||t.x===r.x&&gd(r,t)))&&(r=t,c=f)}t=t.next}while(t!==o);return r}function gd(n,e){return Gt(n.prev,n,e.prev)<0&&Gt(e.next,n,n.next)<0}function pd(n,e,t,A){let i=n;do i.z===0&&(i.z=Ql(i.x,i.y,e,t,A)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==n);i.prevZ.nextZ=null,i.prevZ=null,md(i)}function md(n){let e,t=1;do{let A=n,i;n=null;let s=null;for(e=0;A;){e++;let r=A,o=0;for(let l=0;l<t&&(o++,r=r.nextZ,!!r);l++);let a=t;for(;o>0||a>0&&r;)o!==0&&(a===0||!r||A.z<=r.z)?(i=A,A=A.nextZ,o--):(i=r,r=r.nextZ,a--),s?s.nextZ=i:n=i,i.prevZ=s,s=i;A=r}s.nextZ=null,t*=2}while(e>1);return n}function Ql(n,e,t,A,i){return n=(n-t)*i|0,e=(e-A)*i|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Md(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function nu(n,e,t,A,i,s,r,o){return(i-r)*(e-o)>=(n-r)*(s-o)&&(n-r)*(A-o)>=(t-r)*(e-o)&&(t-r)*(s-o)>=(i-r)*(A-o)}function Ds(n,e,t,A,i,s,r,o){return!(n===r&&e===o)&&nu(n,e,t,A,i,s,r,o)}function wd(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Ed(n,e)&&(nr(n,e)&&nr(e,n)&&Qd(n,e)&&(Gt(n.prev,n,e.prev)||Gt(n,e.prev,e))||as(n,e)&&Gt(n.prev,n,n.next)>0&&Gt(e.prev,e,e.next)>0)}function Gt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function as(n,e){return n.x===e.x&&n.y===e.y}function iu(n,e,t,A){let i=jr(Gt(n,e,t)),s=jr(Gt(n,e,A)),r=jr(Gt(t,A,n)),o=jr(Gt(t,A,e));return!!(i!==s&&r!==o||i===0&&Kr(n,t,e)||s===0&&Kr(n,A,e)||r===0&&Kr(t,n,A)||o===0&&Kr(t,e,A))}function Kr(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function jr(n){return n>0?1:n<0?-1:0}function Ed(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&iu(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function nr(n,e){return Gt(n.prev,n,n.next)<0?Gt(n,e,n.next)>=0&&Gt(n,n.prev,e)>=0:Gt(n,e,n.prev)<0||Gt(n,n.next,e)<0}function Qd(n,e){let t=n,A=!1,i=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(A=!A),t=t.next;while(t!==n);return A}function su(n,e){let t=vl(n.i,n.x,n.y),A=vl(e.i,e.x,e.y),i=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=i,i.prev=t,A.next=t,t.prev=A,s.next=A,A.prev=s,A}function Af(n,e,t,A){let i=vl(n,e,t);return A?(i.next=A.next,i.prev=A,A.next.prev=i,A.next=i):(i.prev=i,i.next=i),i}function ir(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function vl(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function vd(n,e,t,A){let i=0;for(let s=e,r=t-A;s<t;s+=A)i+=(n[r]-n[s])*(n[s+1]+n[r+1]),r=s;return i}var xl=class{static triangulate(e,t,A=2){return rd(e,t,A)}},ai=class n{static area(e){let t=e.length,A=0;for(let i=t-1,s=0;s<t;i=s++)A+=e[i].x*e[s].y-e[s].x*e[i].y;return A*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let A=[],i=[],s=[];nf(e),sf(A,e);let r=e.length;t.forEach(nf);for(let a=0;a<t.length;a++)i.push(r),r+=t[a].length,sf(A,t[a]);let o=xl.triangulate(A,i);for(let a=0;a<o.length;a+=3)s.push(o.slice(a,a+3));return s}};function nf(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function sf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var nA=class n extends Yt{constructor(e=new Zt([new Le(.5,.5),new Le(-.5,.5),new Le(-.5,-.5),new Le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let A=this,i=[],s=[];for(let o=0,a=e.length;o<a;o++){let l=e[o];r(l)}this.setAttribute("position",new yt(i,3)),this.setAttribute("uv",new yt(s,2)),this.computeVertexNormals();function r(o){let a=[],l=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:h-.1,M=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:xd,E,m=!1,B,z,Y,H;d&&(E=d.getSpacedPoints(c),m=!0,u=!1,B=d.computeFrenetFrames(c,!1),z=new J,Y=new J,H=new J),u||(g=0,h=0,p=0,M=0);let I=o.extractPoints(l),S=I.shape,X=I.holes;if(!ai.isClockWise(S)){S=S.reverse();for(let _=0,ie=X.length;_<ie;_++){let re=X[_];ai.isClockWise(re)&&(X[_]=re.reverse())}}function ae(_){let re=10000000000000001e-36,ue=_[0];for(let ye=1;ye<=_.length;ye++){let ge=ye%_.length,ze=_[ge],ht=ze.x-ue.x,Ve=ze.y-ue.y,D=ht*ht+Ve*Ve,Q=Math.max(Math.abs(ze.x),Math.abs(ze.y),Math.abs(ue.x),Math.abs(ue.y)),Ae=re*Q*Q;if(D<=Ae){_.splice(ge,1),ye--;continue}ue=ze}}ae(S),X.forEach(ae);let fe=X.length,ce=S;for(let _=0;_<fe;_++){let ie=X[_];S=S.concat(ie)}function he(_,ie,re){return ie||console.error("THREE.ExtrudeGeometry: vec does not exist"),_.clone().addScaledVector(ie,re)}let Be=S.length;function me(_,ie,re){let ue,ye,ge,ze=_.x-ie.x,ht=_.y-ie.y,Ve=re.x-_.x,D=re.y-_.y,Q=ze*ze+ht*ht,Ae=ze*D-ht*Ve;if(Math.abs(Ae)>Number.EPSILON){let pe=Math.sqrt(Q),Fe=Math.sqrt(Ve*Ve+D*D),Me=ie.x-ht/pe,$e=ie.y+ze/pe,Ne=re.x-D/Fe,st=re.y+Ve/Fe,et=((Ne-Me)*D-(st-$e)*Ve)/(ze*D-ht*Ve);ue=Me+ze*et-_.x,ye=$e+ht*et-_.y;let Re=ue*ue+ye*ye;if(Re<=2)return new Le(ue,ye);ge=Math.sqrt(Re/2)}else{let pe=!1;ze>Number.EPSILON?Ve>Number.EPSILON&&(pe=!0):ze<-Number.EPSILON?Ve<-Number.EPSILON&&(pe=!0):Math.sign(ht)===Math.sign(D)&&(pe=!0),pe?(ue=-ht,ye=ze,ge=Math.sqrt(Q)):(ue=ze,ye=ht,ge=Math.sqrt(Q/2))}return new Le(ue/ge,ye/ge)}let Oe=[];for(let _=0,ie=ce.length,re=ie-1,ue=_+1;_<ie;_++,re++,ue++)re===ie&&(re=0),ue===ie&&(ue=0),Oe[_]=me(ce[_],ce[re],ce[ue]);let Ge=[],nt,mt=Oe.concat();for(let _=0,ie=fe;_<ie;_++){let re=X[_];nt=[];for(let ue=0,ye=re.length,ge=ye-1,ze=ue+1;ue<ye;ue++,ge++,ze++)ge===ye&&(ge=0),ze===ye&&(ze=0),nt[ue]=me(re[ue],re[ge],re[ze]);Ge.push(nt),mt=mt.concat(nt)}let dt;if(g===0)dt=ai.triangulateShape(ce,X);else{let _=[],ie=[];for(let re=0;re<g;re++){let ue=re/g,ye=h*Math.cos(ue*Math.PI/2),ge=p*Math.sin(ue*Math.PI/2)+M;for(let ze=0,ht=ce.length;ze<ht;ze++){let Ve=he(ce[ze],Oe[ze],ge);rt(Ve.x,Ve.y,-ye),ue===0&&_.push(Ve)}for(let ze=0,ht=fe;ze<ht;ze++){let Ve=X[ze];nt=Ge[ze];let D=[];for(let Q=0,Ae=Ve.length;Q<Ae;Q++){let pe=he(Ve[Q],nt[Q],ge);rt(pe.x,pe.y,-ye),ue===0&&D.push(pe)}ue===0&&ie.push(D)}}dt=ai.triangulateShape(_,ie)}let Pt=dt.length,Mt=p+M;for(let _=0;_<Be;_++){let ie=u?he(S[_],mt[_],Mt):S[_];m?(Y.copy(B.normals[0]).multiplyScalar(ie.x),z.copy(B.binormals[0]).multiplyScalar(ie.y),H.copy(E[0]).add(Y).add(z),rt(H.x,H.y,H.z)):rt(ie.x,ie.y,0)}for(let _=1;_<=c;_++)for(let ie=0;ie<Be;ie++){let re=u?he(S[ie],mt[ie],Mt):S[ie];m?(Y.copy(B.normals[_]).multiplyScalar(re.x),z.copy(B.binormals[_]).multiplyScalar(re.y),H.copy(E[_]).add(Y).add(z),rt(H.x,H.y,H.z)):rt(re.x,re.y,f/c*_)}for(let _=g-1;_>=0;_--){let ie=_/g,re=h*Math.cos(ie*Math.PI/2),ue=p*Math.sin(ie*Math.PI/2)+M;for(let ye=0,ge=ce.length;ye<ge;ye++){let ze=he(ce[ye],Oe[ye],ue);rt(ze.x,ze.y,f+re)}for(let ye=0,ge=X.length;ye<ge;ye++){let ze=X[ye];nt=Ge[ye];for(let ht=0,Ve=ze.length;ht<Ve;ht++){let D=he(ze[ht],nt[ht],ue);m?rt(D.x,D.y+E[c-1].y,E[c-1].x+re):rt(D.x,D.y,f+re)}}}Ee(),be();function Ee(){let _=i.length/3;if(u){let ie=0,re=Be*ie;for(let ue=0;ue<Pt;ue++){let ye=dt[ue];tt(ye[2]+re,ye[1]+re,ye[0]+re)}ie=c+g*2,re=Be*ie;for(let ue=0;ue<Pt;ue++){let ye=dt[ue];tt(ye[0]+re,ye[1]+re,ye[2]+re)}}else{for(let ie=0;ie<Pt;ie++){let re=dt[ie];tt(re[2],re[1],re[0])}for(let ie=0;ie<Pt;ie++){let re=dt[ie];tt(re[0]+Be*c,re[1]+Be*c,re[2]+Be*c)}}A.addGroup(_,i.length/3-_,0)}function be(){let _=i.length/3,ie=0;Je(ce,ie),ie+=ce.length;for(let re=0,ue=X.length;re<ue;re++){let ye=X[re];Je(ye,ie),ie+=ye.length}A.addGroup(_,i.length/3-_,1)}function Je(_,ie){let re=_.length;for(;--re>=0;){let ue=re,ye=re-1;ye<0&&(ye=_.length-1);for(let ge=0,ze=c+g*2;ge<ze;ge++){let ht=Be*ge,Ve=Be*(ge+1),D=ie+ue+ht,Q=ie+ye+ht,Ae=ie+ye+Ve,pe=ie+ue+Ve;wt(D,Q,Ae,pe)}}}function rt(_,ie,re){a.push(_),a.push(ie),a.push(re)}function tt(_,ie,re){Bt(_),Bt(ie),Bt(re);let ue=i.length/3,ye=x.generateTopUV(A,i,ue-3,ue-2,ue-1);P(ye[0]),P(ye[1]),P(ye[2])}function wt(_,ie,re,ue){Bt(_),Bt(ie),Bt(ue),Bt(ie),Bt(re),Bt(ue);let ye=i.length/3,ge=x.generateSideWallUV(A,i,ye-6,ye-3,ye-2,ye-1);P(ge[0]),P(ge[1]),P(ge[3]),P(ge[1]),P(ge[2]),P(ge[3])}function Bt(_){i.push(a[_*3+0]),i.push(a[_*3+1]),i.push(a[_*3+2])}function P(_){s.push(_.x),s.push(_.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,A=this.parameters.options;return yd(t,A,e)}static fromJSON(e,t){let A=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];A.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new mo[i.type]().fromJSON(i)),new n(A,e.options)}},xd={generateTopUV:function(n,e,t,A,i){let s=e[t*3],r=e[t*3+1],o=e[A*3],a=e[A*3+1],l=e[i*3],c=e[i*3+1];return[new Le(s,r),new Le(o,a),new Le(l,c)]},generateSideWallUV:function(n,e,t,A,i,s){let r=e[t*3],o=e[t*3+1],a=e[t*3+2],l=e[A*3],c=e[A*3+1],f=e[A*3+2],u=e[i*3],h=e[i*3+1],p=e[i*3+2],M=e[s*3],g=e[s*3+1],d=e[s*3+2];return Math.abs(o-c)<Math.abs(r-l)?[new Le(r,1-a),new Le(l,1-f),new Le(u,1-p),new Le(M,1-d)]:[new Le(o,1-a),new Le(c,1-f),new Le(h,1-p),new Le(g,1-d)]}};function yd(n,e,t){if(t.shapes=[],Array.isArray(n))for(let A=0,i=n.length;A<i;A++){let s=n[A];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ls=class n extends Yt{constructor(e=[new Le(0,-.5),new Le(.5,0),new Le(0,.5)],t=12,A=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:A,phiLength:i},t=Math.floor(t),i=Qt(i,0,Math.PI*2);let s=[],r=[],o=[],a=[],l=[],c=1/t,f=new J,u=new Le,h=new J,p=new J,M=new J,g=0,d=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:g=e[x+1].x-e[x].x,d=e[x+1].y-e[x].y,h.x=d*1,h.y=-g,h.z=d*0,M.copy(h),h.normalize(),a.push(h.x,h.y,h.z);break;case e.length-1:a.push(M.x,M.y,M.z);break;default:g=e[x+1].x-e[x].x,d=e[x+1].y-e[x].y,h.x=d*1,h.y=-g,h.z=d*0,p.copy(h),h.x+=M.x,h.y+=M.y,h.z+=M.z,h.normalize(),a.push(h.x,h.y,h.z),M.copy(p)}for(let x=0;x<=t;x++){let E=A+x*c*i,m=Math.sin(E),B=Math.cos(E);for(let z=0;z<=e.length-1;z++){f.x=e[z].x*m,f.y=e[z].y,f.z=e[z].x*B,r.push(f.x,f.y,f.z),u.x=x/t,u.y=z/(e.length-1),o.push(u.x,u.y);let Y=a[3*z+0]*m,H=a[3*z+1],I=a[3*z+0]*B;l.push(Y,H,I)}}for(let x=0;x<t;x++)for(let E=0;E<e.length-1;E++){let m=E+x*e.length,B=m,z=m+e.length,Y=m+e.length+1,H=m+1;s.push(B,z,H),s.push(Y,H,z)}this.setIndex(s),this.setAttribute("position",new yt(r,3)),this.setAttribute("uv",new yt(o,2)),this.setAttribute("normal",new yt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var XA=class n extends Yt{constructor(e=1,t=1,A=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:A,heightSegments:i};let s=e/2,r=t/2,o=Math.floor(A),a=Math.floor(i),l=o+1,c=a+1,f=e/o,u=t/a,h=[],p=[],M=[],g=[];for(let d=0;d<c;d++){let x=d*u-r;for(let E=0;E<l;E++){let m=E*f-s;p.push(m,-x,0),M.push(0,0,1),g.push(E/o),g.push(1-d/a)}}for(let d=0;d<a;d++)for(let x=0;x<o;x++){let E=x+l*d,m=x+l*(d+1),B=x+1+l*(d+1),z=x+1+l*d;h.push(E,m,z),h.push(m,B,z)}this.setIndex(h),this.setAttribute("position",new yt(p,3)),this.setAttribute("normal",new yt(M,3)),this.setAttribute("uv",new yt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var sr=class n extends Yt{constructor(e=1,t=32,A=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:A,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),A=Math.max(2,Math.floor(A));let a=Math.min(r+o,Math.PI),l=0,c=[],f=new J,u=new J,h=[],p=[],M=[],g=[];for(let d=0;d<=A;d++){let x=[],E=d/A,m=0;d===0&&r===0?m=.5/t:d===A&&a===Math.PI&&(m=-.5/t);for(let B=0;B<=t;B++){let z=B/t;f.x=-e*Math.cos(i+z*s)*Math.sin(r+E*o),f.y=e*Math.cos(r+E*o),f.z=e*Math.sin(i+z*s)*Math.sin(r+E*o),p.push(f.x,f.y,f.z),u.copy(f).normalize(),M.push(u.x,u.y,u.z),g.push(z+m,1-E),x.push(l++)}c.push(x)}for(let d=0;d<A;d++)for(let x=0;x<t;x++){let E=c[d][x+1],m=c[d][x],B=c[d+1][x],z=c[d+1][x+1];(d!==0||r>0)&&h.push(E,m,z),(d!==A-1||a<Math.PI)&&h.push(m,B,z)}this.setIndex(h),this.setAttribute("position",new yt(p,3)),this.setAttribute("normal",new yt(M,3)),this.setAttribute("uv",new yt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var gi=class n extends Yt{constructor(e=1,t=.4,A=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:A,tubularSegments:i,arc:s},A=Math.floor(A),i=Math.floor(i);let r=[],o=[],a=[],l=[],c=new J,f=new J,u=new J;for(let h=0;h<=A;h++)for(let p=0;p<=i;p++){let M=p/i*s,g=h/A*Math.PI*2;f.x=(e+t*Math.cos(g))*Math.cos(M),f.y=(e+t*Math.cos(g))*Math.sin(M),f.z=t*Math.sin(g),o.push(f.x,f.y,f.z),c.x=e*Math.cos(M),c.y=e*Math.sin(M),u.subVectors(f,c).normalize(),a.push(u.x,u.y,u.z),l.push(p/i),l.push(h/A)}for(let h=1;h<=A;h++)for(let p=1;p<=i;p++){let M=(i+1)*h+p-1,g=(i+1)*(h-1)+p-1,d=(i+1)*(h-1)+p,x=(i+1)*h+p;r.push(M,g,x),r.push(g,d,x)}this.setIndex(r),this.setAttribute("position",new yt(o,3)),this.setAttribute("normal",new yt(a,3)),this.setAttribute("uv",new yt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var pi=class n extends Yt{constructor(e=new $s(new J(-1,-1,0),new J(-1,1,0),new J(1,1,0)),t=64,A=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:A,radialSegments:i,closed:s};let r=e.computeFrenetFrames(t,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let o=new J,a=new J,l=new Le,c=new J,f=[],u=[],h=[],p=[];M(),this.setIndex(p),this.setAttribute("position",new yt(f,3)),this.setAttribute("normal",new yt(u,3)),this.setAttribute("uv",new yt(h,2));function M(){for(let E=0;E<t;E++)g(E);g(s===!1?t:0),x(),d()}function g(E){c=e.getPointAt(E/t,c);let m=r.normals[E],B=r.binormals[E];for(let z=0;z<=i;z++){let Y=z/i*Math.PI*2,H=Math.sin(Y),I=-Math.cos(Y);a.x=I*m.x+H*B.x,a.y=I*m.y+H*B.y,a.z=I*m.z+H*B.z,a.normalize(),u.push(a.x,a.y,a.z),o.x=c.x+A*a.x,o.y=c.y+A*a.y,o.z=c.z+A*a.z,f.push(o.x,o.y,o.z)}}function d(){for(let E=1;E<=t;E++)for(let m=1;m<=i;m++){let B=(i+1)*(E-1)+(m-1),z=(i+1)*E+(m-1),Y=(i+1)*E+m,H=(i+1)*(E-1)+m;p.push(B,z,H),p.push(z,Y,H)}}function x(){for(let E=0;E<=t;E++)for(let m=0;m<=i;m++)l.x=E/t,l.y=m/i,h.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new mo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},rr=class extends Yt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],A=new Set,i=new J,s=new J;if(e.index!==null){let r=e.attributes.position,o=e.index,a=e.groups;a.length===0&&(a=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,c=a.length;l<c;++l){let f=a[l],u=f.start,h=f.count;for(let p=u,M=u+h;p<M;p+=3)for(let g=0;g<3;g++){let d=o.getX(p+g),x=o.getX(p+(g+1)%3);i.fromBufferAttribute(r,d),s.fromBufferAttribute(r,x),rf(i,s,A)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{let r=e.attributes.position;for(let o=0,a=r.count/3;o<a;o++)for(let l=0;l<3;l++){let c=3*o+l,f=3*o+(l+1)%3;i.fromBufferAttribute(r,c),s.fromBufferAttribute(r,f),rf(i,s,A)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new yt(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function rf(n,e,t){let A=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(A)===!0||t.has(i)===!0?!1:(t.add(A),t.add(i),!0)}var mi=class extends Yn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vl,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=No,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wo=class extends Yn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Eo=class extends Yn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _r(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Id(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Mi=class{constructor(e,t,A,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(A),this.sampleValues=t,this.valueSize=A,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,A=this._cachedIndex,i=t[A],s=t[A-1];A:{e:{let r;t:{n:if(!(e<i)){for(let o=A+2;;){if(i===void 0){if(e<s)break n;return A=t.length,this._cachedIndex=A,this.copySampleValue_(A-1)}if(A===o)break;if(s=i,i=t[++A],e<i)break e}r=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(A=2,s=o);for(let a=A-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(A===a)break;if(i=s,s=t[--A-1],e>=s)break e}r=A,A=0;break t}break A}for(;A<r;){let o=A+r>>>1;e<t[o]?r=o:A=o+1}if(i=t[A],s=t[A-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return A=t.length,this._cachedIndex=A,this.copySampleValue_(A-1)}this._cachedIndex=A,this.intervalChanged_(A,s,i)}return this.interpolate_(A,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,A=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=A[s+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Qo=class extends Mi{constructor(e,t,A,i){super(e,t,A,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ml,endingEnd:ml}}intervalChanged_(e,t,A){let i=this.parameterPositions,s=e-2,r=e+1,o=i[s],a=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case Ml:s=e,o=2*t-A;break;case wl:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=A}if(a===void 0)switch(this.getSettings_().endingEnd){case Ml:r=e,a=2*A-t;break;case wl:r=1,a=A+i[1]-i[0];break;default:r=e-1,a=t}let l=(A-t)*.5,c=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(a-A),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,A,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,h=this._weightNext,p=(A-t)/(i-t),M=p*p,g=M*p,d=-u*g+2*u*M-u*p,x=(1+u)*g+(-1.5-2*u)*M+(-.5+u)*p+1,E=(-1-h)*g+(1.5+h)*M+.5*p,m=h*g-h*M;for(let B=0;B!==o;++B)s[B]=d*r[c+B]+x*r[l+B]+E*r[a+B]+m*r[f+B];return s}},vo=class extends Mi{constructor(e,t,A,i){super(e,t,A,i)}interpolate_(e,t,A,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=(A-t)/(i-t),f=1-c;for(let u=0;u!==o;++u)s[u]=r[l+u]*f+r[a+u]*c;return s}},xo=class extends Mi{constructor(e,t,A,i){super(e,t,A,i)}interpolate_(e){return this.copySampleValue_(e-1)}},VA=class{constructor(e,t,A,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_r(t,this.TimeBufferType),this.values=_r(A,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,A;if(t.toJSON!==this.toJSON)A=t.toJSON(e);else{A={name:e.name,times:_r(e.times,Array),values:_r(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(A.interpolation=i)}return A.type=e.ValueTypeName,A}InterpolantFactoryMethodDiscrete(e){return new xo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Qo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ns:t=this.InterpolantFactoryMethodDiscrete;break;case so:t=this.InterpolantFactoryMethodLinear;break;case eo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let A="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(A);return console.warn("THREE.KeyframeTrack:",A),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ns;case this.InterpolantFactoryMethodLinear:return so;case this.InterpolantFactoryMethodSmooth:return eo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let A=0,i=t.length;A!==i;++A)t[A]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let A=0,i=t.length;A!==i;++A)t[A]*=e}return this}trim(e,t){let A=this.times,i=A.length,s=0,r=i-1;for(;s!==i&&A[s]<e;)++s;for(;r!==-1&&A[r]>t;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=A.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let A=this.times,i=this.values,s=A.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==s;o++){let a=A[o];if(typeof a=="number"&&isNaN(a)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,a),e=!1;break}if(r!==null&&r>a){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,a,r),e=!1;break}r=a}if(i!==void 0&&Id(i))for(let o=0,a=i.length;o!==a;++o){let l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),A=this.getValueSize(),i=this.getInterpolation()===eo,s=e.length-1,r=1;for(let o=1;o<s;++o){let a=!1,l=e[o],c=e[o+1];if(l!==c&&(o!==1||l!==e[0]))if(i)a=!0;else{let f=o*A,u=f-A,h=f+A;for(let p=0;p!==A;++p){let M=t[f+p];if(M!==t[u+p]||M!==t[h+p]){a=!0;break}}}if(a){if(o!==r){e[r]=e[o];let f=o*A,u=r*A;for(let h=0;h!==A;++h)t[u+h]=t[f+h]}++r}}if(s>0){e[r]=e[s];for(let o=s*A,a=r*A,l=0;l!==A;++l)t[a+l]=t[o+l];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*A)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),A=this.constructor,i=new A(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};VA.prototype.ValueTypeName="";VA.prototype.TimeBufferType=Float32Array;VA.prototype.ValueBufferType=Float32Array;VA.prototype.DefaultInterpolation=so;var kn=class extends VA{constructor(e,t,A){super(e,t,A)}};kn.prototype.ValueTypeName="bool";kn.prototype.ValueBufferType=Array;kn.prototype.DefaultInterpolation=Ns;kn.prototype.InterpolantFactoryMethodLinear=void 0;kn.prototype.InterpolantFactoryMethodSmooth=void 0;var yo=class extends VA{constructor(e,t,A,i){super(e,t,A,i)}};yo.prototype.ValueTypeName="color";var Io=class extends VA{constructor(e,t,A,i){super(e,t,A,i)}};Io.prototype.ValueTypeName="number";var bo=class extends Mi{constructor(e,t,A,i){super(e,t,A,i)}interpolate_(e,t,A,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=(A-t)/(i-t),l=e*o;for(let c=l+o;l!==c;l+=4)bn.slerpFlat(s,0,r,l-o,r,l,a);return s}},or=class extends VA{constructor(e,t,A,i){super(e,t,A,i)}InterpolantFactoryMethodLinear(e){return new bo(this.times,this.values,this.getValueSize(),e)}};or.prototype.ValueTypeName="quaternion";or.prototype.InterpolantFactoryMethodSmooth=void 0;var Hn=class extends VA{constructor(e,t,A){super(e,t,A)}};Hn.prototype.ValueTypeName="string";Hn.prototype.ValueBufferType=Array;Hn.prototype.DefaultInterpolation=Ns;Hn.prototype.InterpolantFactoryMethodLinear=void 0;Hn.prototype.InterpolantFactoryMethodSmooth=void 0;var So=class extends VA{constructor(e,t,A,i){super(e,t,A,i)}};So.prototype.ValueTypeName="vector";var Po=class{constructor(e,t,A){let i=this,s=!1,r=0,o=0,a,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=A,this.abortController=new AbortController,this.itemStart=function(c){o++,s===!1&&i.onStart!==void 0&&i.onStart(c,r,o),s=!0},this.itemEnd=function(c){r++,i.onProgress!==void 0&&i.onProgress(c,r,o),r===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return a?a(c):c},this.setURLModifier=function(c){return a=c,this},this.addHandler=function(c,f){return l.push(c,f),this},this.removeHandler=function(c){let f=l.indexOf(c);return f!==-1&&l.splice(f,2),this},this.getHandler=function(c){for(let f=0,u=l.length;f<u;f+=2){let h=l[f],p=l[f+1];if(h.global&&(h.lastIndex=0),h.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ru=new Po,Co=class{constructor(e){this.manager=e!==void 0?e:ru,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let A=this;return new Promise(function(i,s){A.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Co.DEFAULT_MATERIAL_NAME="__DEFAULT";var ar=class extends hA{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},lr=class extends ar{constructor(e,t,A){super(e,A),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hA.DEFAULT_UP),this.updateMatrix(),this.groundColor=new bt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},gl=new Wt,of=new J,af=new J,yl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.mapType=rn,this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ss,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new Xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,A=this.matrix;of.setFromMatrixPosition(e.matrixWorld),t.position.copy(of),af.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(af),t.updateMatrixWorld(),gl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?A.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):A.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),A.multiply(gl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Pn=class extends Hs{constructor(e=-1,t=1,A=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=A,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,A,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=A,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),A=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=A-e,r=A+e,o=i+t,a=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,o-=c*this.view.offsetY,a=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Il=class extends yl{constructor(){super(new Pn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},cs=class extends ar{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hA.DEFAULT_UP),this.updateMatrix(),this.target=new hA,this.shadow=new Il}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var cr=class extends Yt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Bo=class extends uA{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var ql="\\[\\]\\.:\\/",bd=new RegExp("["+ql+"]","g"),Gl="[^"+ql+"]",Sd="[^"+ql.replace("\\.","")+"]",Pd=/((?:WC+[\/:])*)/.source.replace("WC",Gl),Cd=/(WCOD+)?/.source.replace("WCOD",Sd),Bd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gl),Td=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gl),Fd=new RegExp("^"+Pd+Cd+Bd+Td+"$"),Dd=["material","materials","bones","map"],bl=class{constructor(e,t,A){let i=A||kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let A=this._targetGroup.nCachedObjects_,i=this._bindings[A];i!==void 0&&i.getValue(e,t)}setValue(e,t){let A=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=A.length;i!==s;++i)A[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,A=e.length;t!==A;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,A=e.length;t!==A;++t)e[t].unbind()}},kt=class n{constructor(e,t,A){this.path=t,this.parsedPath=A||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,A){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,A):new n(e,t,A)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(bd,"")}static parseTrackName(e){let t=Fd.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let A={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=A.nodeName&&A.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=A.nodeName.substring(i+1);Dd.indexOf(s)!==-1&&(A.nodeName=A.nodeName.substring(0,i),A.objectName=s)}if(A.propertyName===null||A.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return A}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let A=e.skeleton.getBoneByName(t);if(A!==void 0)return A}if(e.children){let A=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===t||o.uuid===t)return o;let a=A(o.children);if(a)return a}return null},i=A(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let A=this.resolvedProperty;for(let i=0,s=A.length;i!==s;++i)e[t++]=A[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let A=this.resolvedProperty;for(let i=0,s=A.length;i!==s;++i)A[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let A=this.resolvedProperty;for(let i=0,s=A.length;i!==s;++i)A[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let A=this.resolvedProperty;for(let i=0,s=A.length;i!==s;++i)A[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,A=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(A){let l=t.objectIndex;switch(A){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[A]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[A]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}a=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(a=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};kt.Composite=bl;kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};kt.prototype.GetterByBindingType=[kt.prototype._getValue_direct,kt.prototype._getValue_array,kt.prototype._getValue_arrayElement,kt.prototype._getValue_toArray];kt.prototype.SetterByBindingTypeAndVersioning=[[kt.prototype._setValue_direct,kt.prototype._setValue_direct_setNeedsUpdate,kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_array,kt.prototype._setValue_array_setNeedsUpdate,kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_arrayElement,kt.prototype._setValue_arrayElement_setNeedsUpdate,kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_fromArray,kt.prototype._setValue_fromArray_setNeedsUpdate,kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var H1=new Float32Array(1);var qn=class extends Gs{constructor(e,t,A=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=A}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var lf=new Wt,wi=class{constructor(e,t,A=0,i=1/0){this.ray=new Ys(e,t),this.near=A,this.far=i,this.camera=null,this.layers=new ns,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return lf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(lf),this}intersectObject(e,t=!0,A=[]){return Sl(e,this,A,t),A.sort(cf),A}intersectObjects(e,t=!0,A=[]){for(let i=0,s=e.length;i<s;i++)Sl(e[i],this,A,t);return A.sort(cf),A}};function cf(n,e){return n.distance-e.distance}function Sl(n,e,t,A){let i=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(i=!1),i===!0&&A===!0){let s=n.children;for(let r=0,o=s.length;r<o;r++)Sl(s[r],e,t,!0)}}var ff=new J,$r=new J,Ki=new J,ji=new J,pl=new J,Rd=new J,zd=new J,fr=class{constructor(e=new J,t=new J){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){ff.subVectors(e,this.start),$r.subVectors(this.end,this.start);let A=$r.dot($r),s=$r.dot(ff)/A;return t&&(s=Qt(s,0,1)),s}closestPointToPoint(e,t,A){let i=this.closestPointToPointParameter(e,t);return this.delta(A).multiplyScalar(i).add(this.start)}distanceSqToLine3(e,t=Rd,A=zd){let i=10000000000000001e-32,s,r,o=this.start,a=e.start,l=this.end,c=e.end;Ki.subVectors(l,o),ji.subVectors(c,a),pl.subVectors(o,a);let f=Ki.dot(Ki),u=ji.dot(ji),h=ji.dot(pl);if(f<=i&&u<=i)return t.copy(o),A.copy(a),t.sub(A),t.dot(t);if(f<=i)s=0,r=h/u,r=Qt(r,0,1);else{let p=Ki.dot(pl);if(u<=i)r=0,s=Qt(-p/f,0,1);else{let M=Ki.dot(ji),g=f*u-M*M;g!==0?s=Qt((M*h-p*u)/g,0,1):s=0,r=(M*s+h)/u,r<0?(r=0,s=Qt(-p/f,0,1)):r>1&&(r=1,s=Qt((M-p)/f,0,1))}}return t.copy(o).add(Ki.multiplyScalar(s)),A.copy(a).add(ji.multiplyScalar(r)),t.sub(A),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function Zl(n,e,t,A){let i=Ld(A);switch(t){case Ul:return n*e;case gr:return n*e/i.components*i.byteLength;case ko:return n*e/i.components*i.byteLength;case Xl:return n*e*2/i.components*i.byteLength;case Ho:return n*e*2/i.components*i.byteLength;case Nl:return n*e*3/i.components*i.byteLength;case ZA:return n*e*4/i.components*i.byteLength;case qo:return n*e*4/i.components*i.byteLength;case pr:case mr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Mr:case wr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Zo:case jo:return Math.max(n,16)*Math.max(e,8)/4;case Go:case Ko:return Math.max(n,8)*Math.max(e,8)/2;case _o:case $o:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ea:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ta:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Aa:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case na:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ia:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case sa:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ra:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case oa:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case aa:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case la:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ca:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case fa:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ua:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ha:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case da:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ga:case pa:case ma:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ma:case wa:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ea:case Qa:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ld(n){switch(n){case rn:case Dl:return{byteLength:1,components:1};case fs:case Rl:case Kn:return{byteLength:2,components:1};case Yo:case Jo:return{byteLength:2,components:4};case Zn:case Wo:case hn:return{byteLength:4,components:1};case zl:case Ll:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Bu(){let n=null,e=!1,t=null,A=null;function i(s,r){t(s,r),A=n.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(A=n.requestAnimationFrame(i),e=!0)},stop:function(){n.cancelAnimationFrame(A),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Wd(n){let e=new WeakMap;function t(o,a){let l=o.array,c=o.usage,f=l.byteLength,u=n.createBuffer();n.bindBuffer(a,u),n.bufferData(a,l,c),o.onUploadCallback();let h;if(l instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)h=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=n.SHORT;else if(l instanceof Uint32Array)h=n.UNSIGNED_INT;else if(l instanceof Int32Array)h=n.INT;else if(l instanceof Int8Array)h=n.BYTE;else if(l instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function A(o,a,l){let c=a.array,f=a.updateRanges;if(n.bindBuffer(l,o),f.length===0)n.bufferSubData(l,0,c);else{f.sort((h,p)=>h.start-p.start);let u=0;for(let h=1;h<f.length;h++){let p=f[u],M=f[h];M.start<=p.start+p.count+1?p.count=Math.max(p.count,M.start+M.count-p.start):(++u,f[u]=M)}f.length=u+1;for(let h=0,p=f.length;h<p;h++){let M=f[h];n.bufferSubData(l,M.start*c.BYTES_PER_ELEMENT,c,M.start,M.count)}a.clearUpdateRanges()}a.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let a=e.get(o);a&&(n.deleteBuffer(a.buffer),e.delete(o))}function r(o,a){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,a));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");A(l.buffer,o,a),l.version=o.version}}return{get:i,remove:s,update:r}}var Yd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jd=`#ifdef USE_ALPHAHASH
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
#endif`,kd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zd=`#ifdef USE_AOMAP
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
#endif`,jd=`#ifdef USE_BATCHING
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
#endif`,_d=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$d=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,eg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ag=`#ifdef USE_IRIDESCENCE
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
#endif`,ng=`#ifdef USE_BUMPMAP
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
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,og=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ag=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,lg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,cg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,fg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ug=`#define PI 3.141592653589793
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
} // validated`,hg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,dg=`vec3 transformedNormal = objectNormal;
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
#endif`,gg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Eg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qg=`#ifdef USE_ENVMAP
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
#endif`,vg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,xg=`#ifdef USE_ENVMAP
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
#endif`,yg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ig=`#ifdef USE_ENVMAP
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
#endif`,bg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bg=`#ifdef USE_GRADIENTMAP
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
}`,Tg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rg=`uniform bool receiveShadow;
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
#endif`,zg=`#ifdef USE_ENVMAP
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
#endif`,Lg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ng=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vg=`PhysicalMaterial material;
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
#endif`,Og=`struct PhysicalMaterial {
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
}`,Wg=`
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
#endif`,Yg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kg=`#ifdef USE_MAP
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
#endif`,_g=`#if defined( USE_POINTS_UV )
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
#endif`,$g=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ep=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ap=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,np=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ip=`#ifdef USE_MORPHTARGETS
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
#endif`,sp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,op=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ap=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,fp=`#ifdef USE_NORMALMAP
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
#endif`,up=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Mp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ep=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ip=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sp=`float getShadowMask() {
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
}`,Pp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cp=`#ifdef USE_SKINNING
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
#endif`,Bp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tp=`#ifdef USE_SKINNING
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
#endif`,Fp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lp=`#ifdef USE_TRANSMISSION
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
#endif`,Up=`#ifdef USE_TRANSMISSION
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
#endif`,Np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Op=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yp=`uniform sampler2D t2D;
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
}`,Jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gp=`#include <common>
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
}`,Zp=`#if DEPTH_PACKING == 3200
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
}`,Kp=`#define DISTANCE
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
}`,jp=`#define DISTANCE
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
}`,_p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$p=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e0=`uniform float scale;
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
}`,t0=`uniform vec3 diffuse;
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
}`,A0=`#include <common>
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
}`,n0=`uniform vec3 diffuse;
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
}`,i0=`#define LAMBERT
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
}`,s0=`#define LAMBERT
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
}`,r0=`#define MATCAP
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
}`,o0=`#define MATCAP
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
}`,a0=`#define NORMAL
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
}`,l0=`#define NORMAL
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
}`,c0=`#define PHONG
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
}`,f0=`#define PHONG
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
}`,h0=`#define STANDARD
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
}`,d0=`#define TOON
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
}`,p0=`uniform float size;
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
}`,m0=`uniform vec3 diffuse;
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
}`,w0=`uniform vec3 color;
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
}`,E0=`uniform float rotation;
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
}`,St={alphahash_fragment:Yd,alphahash_pars_fragment:Jd,alphamap_fragment:kd,alphamap_pars_fragment:Hd,alphatest_fragment:qd,alphatest_pars_fragment:Gd,aomap_fragment:Zd,aomap_pars_fragment:Kd,batching_pars_vertex:jd,batching_vertex:_d,begin_vertex:$d,beginnormal_vertex:eg,bsdfs:tg,iridescence_fragment:Ag,bumpmap_pars_fragment:ng,clipping_planes_fragment:ig,clipping_planes_pars_fragment:sg,clipping_planes_pars_vertex:rg,clipping_planes_vertex:og,color_fragment:ag,color_pars_fragment:lg,color_pars_vertex:cg,color_vertex:fg,common:ug,cube_uv_reflection_fragment:hg,defaultnormal_vertex:dg,displacementmap_pars_vertex:gg,displacementmap_vertex:pg,emissivemap_fragment:mg,emissivemap_pars_fragment:Mg,colorspace_fragment:wg,colorspace_pars_fragment:Eg,envmap_fragment:Qg,envmap_common_pars_fragment:vg,envmap_pars_fragment:xg,envmap_pars_vertex:yg,envmap_physical_pars_fragment:zg,envmap_vertex:Ig,fog_vertex:bg,fog_pars_vertex:Sg,fog_fragment:Pg,fog_pars_fragment:Cg,gradientmap_pars_fragment:Bg,lightmap_pars_fragment:Tg,lights_lambert_fragment:Fg,lights_lambert_pars_fragment:Dg,lights_pars_begin:Rg,lights_toon_fragment:Lg,lights_toon_pars_fragment:Ug,lights_phong_fragment:Ng,lights_phong_pars_fragment:Xg,lights_physical_fragment:Vg,lights_physical_pars_fragment:Og,lights_fragment_begin:Wg,lights_fragment_maps:Yg,lights_fragment_end:Jg,logdepthbuf_fragment:kg,logdepthbuf_pars_fragment:Hg,logdepthbuf_pars_vertex:qg,logdepthbuf_vertex:Gg,map_fragment:Zg,map_pars_fragment:Kg,map_particle_fragment:jg,map_particle_pars_fragment:_g,metalnessmap_fragment:$g,metalnessmap_pars_fragment:ep,morphinstance_vertex:tp,morphcolor_vertex:Ap,morphnormal_vertex:np,morphtarget_pars_vertex:ip,morphtarget_vertex:sp,normal_fragment_begin:rp,normal_fragment_maps:op,normal_pars_fragment:ap,normal_pars_vertex:lp,normal_vertex:cp,normalmap_pars_fragment:fp,clearcoat_normal_fragment_begin:up,clearcoat_normal_fragment_maps:hp,clearcoat_pars_fragment:dp,iridescence_pars_fragment:gp,opaque_fragment:pp,packing:mp,premultiplied_alpha_fragment:Mp,project_vertex:wp,dithering_fragment:Ep,dithering_pars_fragment:Qp,roughnessmap_fragment:vp,roughnessmap_pars_fragment:xp,shadowmap_pars_fragment:yp,shadowmap_pars_vertex:Ip,shadowmap_vertex:bp,shadowmask_pars_fragment:Sp,skinbase_vertex:Pp,skinning_pars_vertex:Cp,skinning_vertex:Bp,skinnormal_vertex:Tp,specularmap_fragment:Fp,specularmap_pars_fragment:Dp,tonemapping_fragment:Rp,tonemapping_pars_fragment:zp,transmission_fragment:Lp,transmission_pars_fragment:Up,uv_pars_fragment:Np,uv_pars_vertex:Xp,uv_vertex:Vp,worldpos_vertex:Op,background_vert:Wp,background_frag:Yp,backgroundCube_vert:Jp,backgroundCube_frag:kp,cube_vert:Hp,cube_frag:qp,depth_vert:Gp,depth_frag:Zp,distanceRGBA_vert:Kp,distanceRGBA_frag:jp,equirect_vert:_p,equirect_frag:$p,linedashed_vert:e0,linedashed_frag:t0,meshbasic_vert:A0,meshbasic_frag:n0,meshlambert_vert:i0,meshlambert_frag:s0,meshmatcap_vert:r0,meshmatcap_frag:o0,meshnormal_vert:a0,meshnormal_frag:l0,meshphong_vert:c0,meshphong_frag:f0,meshphysical_vert:u0,meshphysical_frag:h0,meshtoon_vert:d0,meshtoon_frag:g0,points_vert:p0,points_frag:m0,shadow_vert:M0,shadow_frag:w0,sprite_vert:E0,sprite_frag:Q0},Ze={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new It}},envmap:{envMap:{value:null},envMapRotation:{value:new It},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new It}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new It}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new It},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new It},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new It},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new It}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new It}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new It}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0},uvTransform:{value:new It}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}}},yA={basic:{uniforms:gA([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.fog]),vertexShader:St.meshbasic_vert,fragmentShader:St.meshbasic_frag},lambert:{uniforms:gA([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new bt(0)}}]),vertexShader:St.meshlambert_vert,fragmentShader:St.meshlambert_frag},phong:{uniforms:gA([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30}}]),vertexShader:St.meshphong_vert,fragmentShader:St.meshphong_frag},standard:{uniforms:gA([Ze.common,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.roughnessmap,Ze.metalnessmap,Ze.fog,Ze.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag},toon:{uniforms:gA([Ze.common,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.gradientmap,Ze.fog,Ze.lights,{emissive:{value:new bt(0)}}]),vertexShader:St.meshtoon_vert,fragmentShader:St.meshtoon_frag},matcap:{uniforms:gA([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,{matcap:{value:null}}]),vertexShader:St.meshmatcap_vert,fragmentShader:St.meshmatcap_frag},points:{uniforms:gA([Ze.points,Ze.fog]),vertexShader:St.points_vert,fragmentShader:St.points_frag},dashed:{uniforms:gA([Ze.common,Ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:St.linedashed_vert,fragmentShader:St.linedashed_frag},depth:{uniforms:gA([Ze.common,Ze.displacementmap]),vertexShader:St.depth_vert,fragmentShader:St.depth_frag},normal:{uniforms:gA([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,{opacity:{value:1}}]),vertexShader:St.meshnormal_vert,fragmentShader:St.meshnormal_frag},sprite:{uniforms:gA([Ze.sprite,Ze.fog]),vertexShader:St.sprite_vert,fragmentShader:St.sprite_frag},background:{uniforms:{uvTransform:{value:new It},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:St.background_vert,fragmentShader:St.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new It}},vertexShader:St.backgroundCube_vert,fragmentShader:St.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:St.cube_vert,fragmentShader:St.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:St.equirect_vert,fragmentShader:St.equirect_frag},distanceRGBA:{uniforms:gA([Ze.common,Ze.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:St.distanceRGBA_vert,fragmentShader:St.distanceRGBA_frag},shadow:{uniforms:gA([Ze.lights,Ze.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:St.shadow_vert,fragmentShader:St.shadow_frag}};yA.physical={uniforms:gA([yA.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new It},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new It},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new It},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new It},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new It},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new It},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new It},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new It},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new It},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new It},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new It},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new It}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag};var va={r:0,b:0,g:0},xi=new nn,v0=new Wt;function x0(n,e,t,A,i,s,r){let o=new bt(0),a=s===!0?0:1,l,c,f=null,u=0,h=null;function p(E){let m=E.isScene===!0?E.background:null;return m&&m.isTexture&&(m=(E.backgroundBlurriness>0?t:e).get(m)),m}function M(E){let m=!1,B=p(E);B===null?d(o,a):B&&B.isColor&&(d(B,1),m=!0);let z=n.xr.getEnvironmentBlendMode();z==="additive"?A.buffers.color.setClear(0,0,0,1,r):z==="alpha-blend"&&A.buffers.color.setClear(0,0,0,0,r),(n.autoClear||m)&&(A.buffers.depth.setTest(!0),A.buffers.depth.setMask(!0),A.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(E,m){let B=p(m);B&&(B.isCubeTexture||B.mapping===hr)?(c===void 0&&(c=new Jt(new fn(1,1,1),new _t({name:"BackgroundCubeMaterial",uniforms:vi(yA.backgroundCube.uniforms),vertexShader:yA.backgroundCube.vertexShader,fragmentShader:yA.backgroundCube.fragmentShader,side:xA,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(z,Y,H){this.matrixWorld.copyPosition(H.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),xi.copy(m.backgroundRotation),xi.x*=-1,xi.y*=-1,xi.z*=-1,B.isCubeTexture&&B.isRenderTargetTexture===!1&&(xi.y*=-1,xi.z*=-1),c.material.uniforms.envMap.value=B,c.material.uniforms.flipEnvMap.value=B.isCubeTexture&&B.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(v0.makeRotationFromEuler(xi)),c.material.toneMapped=Rt.getTransfer(B.colorSpace)!==Nt,(f!==B||u!==B.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,f=B,u=B.version,h=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):B&&B.isTexture&&(l===void 0&&(l=new Jt(new XA(2,2),new _t({name:"BackgroundMaterial",uniforms:vi(yA.background.uniforms),vertexShader:yA.background.vertexShader,fragmentShader:yA.background.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=B,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=Rt.getTransfer(B.colorSpace)!==Nt,B.matrixAutoUpdate===!0&&B.updateMatrix(),l.material.uniforms.uvTransform.value.copy(B.matrix),(f!==B||u!==B.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,f=B,u=B.version,h=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function d(E,m){E.getRGB(va,kl(n)),A.buffers.color.setClear(va.r,va.g,va.b,m,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(E,m=1){o.set(E),a=m,d(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,d(o,a)},render:M,addToRenderList:g,dispose:x}}function y0(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),A={},i=u(null),s=i,r=!1;function o(S,X,te,ae,fe){let ce=!1,he=f(ae,te,X);s!==he&&(s=he,l(s.object)),ce=h(S,ae,te,fe),ce&&p(S,ae,te,fe),fe!==null&&e.update(fe,n.ELEMENT_ARRAY_BUFFER),(ce||r)&&(r=!1,m(S,X,te,ae),fe!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(fe).buffer))}function a(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function c(S){return n.deleteVertexArray(S)}function f(S,X,te){let ae=te.wireframe===!0,fe=A[S.id];fe===void 0&&(fe={},A[S.id]=fe);let ce=fe[X.id];ce===void 0&&(ce={},fe[X.id]=ce);let he=ce[ae];return he===void 0&&(he=u(a()),ce[ae]=he),he}function u(S){let X=[],te=[],ae=[];for(let fe=0;fe<t;fe++)X[fe]=0,te[fe]=0,ae[fe]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:te,attributeDivisors:ae,object:S,attributes:{},index:null}}function h(S,X,te,ae){let fe=s.attributes,ce=X.attributes,he=0,Be=te.getAttributes();for(let me in Be)if(Be[me].location>=0){let Ge=fe[me],nt=ce[me];if(nt===void 0&&(me==="instanceMatrix"&&S.instanceMatrix&&(nt=S.instanceMatrix),me==="instanceColor"&&S.instanceColor&&(nt=S.instanceColor)),Ge===void 0||Ge.attribute!==nt||nt&&Ge.data!==nt.data)return!0;he++}return s.attributesNum!==he||s.index!==ae}function p(S,X,te,ae){let fe={},ce=X.attributes,he=0,Be=te.getAttributes();for(let me in Be)if(Be[me].location>=0){let Ge=ce[me];Ge===void 0&&(me==="instanceMatrix"&&S.instanceMatrix&&(Ge=S.instanceMatrix),me==="instanceColor"&&S.instanceColor&&(Ge=S.instanceColor));let nt={};nt.attribute=Ge,Ge&&Ge.data&&(nt.data=Ge.data),fe[me]=nt,he++}s.attributes=fe,s.attributesNum=he,s.index=ae}function M(){let S=s.newAttributes;for(let X=0,te=S.length;X<te;X++)S[X]=0}function g(S){d(S,0)}function d(S,X){let te=s.newAttributes,ae=s.enabledAttributes,fe=s.attributeDivisors;te[S]=1,ae[S]===0&&(n.enableVertexAttribArray(S),ae[S]=1),fe[S]!==X&&(n.vertexAttribDivisor(S,X),fe[S]=X)}function x(){let S=s.newAttributes,X=s.enabledAttributes;for(let te=0,ae=X.length;te<ae;te++)X[te]!==S[te]&&(n.disableVertexAttribArray(te),X[te]=0)}function E(S,X,te,ae,fe,ce,he){he===!0?n.vertexAttribIPointer(S,X,te,fe,ce):n.vertexAttribPointer(S,X,te,ae,fe,ce)}function m(S,X,te,ae){M();let fe=ae.attributes,ce=te.getAttributes(),he=X.defaultAttributeValues;for(let Be in ce){let me=ce[Be];if(me.location>=0){let Oe=fe[Be];if(Oe===void 0&&(Be==="instanceMatrix"&&S.instanceMatrix&&(Oe=S.instanceMatrix),Be==="instanceColor"&&S.instanceColor&&(Oe=S.instanceColor)),Oe!==void 0){let Ge=Oe.normalized,nt=Oe.itemSize,mt=e.get(Oe);if(mt===void 0)continue;let dt=mt.buffer,Pt=mt.type,Mt=mt.bytesPerElement,Ee=Pt===n.INT||Pt===n.UNSIGNED_INT||Oe.gpuType===Wo;if(Oe.isInterleavedBufferAttribute){let be=Oe.data,Je=be.stride,rt=Oe.offset;if(be.isInstancedInterleavedBuffer){for(let tt=0;tt<me.locationSize;tt++)d(me.location+tt,be.meshPerAttribute);S.isInstancedMesh!==!0&&ae._maxInstanceCount===void 0&&(ae._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let tt=0;tt<me.locationSize;tt++)g(me.location+tt);n.bindBuffer(n.ARRAY_BUFFER,dt);for(let tt=0;tt<me.locationSize;tt++)E(me.location+tt,nt/me.locationSize,Pt,Ge,Je*Mt,(rt+nt/me.locationSize*tt)*Mt,Ee)}else{if(Oe.isInstancedBufferAttribute){for(let be=0;be<me.locationSize;be++)d(me.location+be,Oe.meshPerAttribute);S.isInstancedMesh!==!0&&ae._maxInstanceCount===void 0&&(ae._maxInstanceCount=Oe.meshPerAttribute*Oe.count)}else for(let be=0;be<me.locationSize;be++)g(me.location+be);n.bindBuffer(n.ARRAY_BUFFER,dt);for(let be=0;be<me.locationSize;be++)E(me.location+be,nt/me.locationSize,Pt,Ge,nt*Mt,nt/me.locationSize*be*Mt,Ee)}}else if(he!==void 0){let Ge=he[Be];if(Ge!==void 0)switch(Ge.length){case 2:n.vertexAttrib2fv(me.location,Ge);break;case 3:n.vertexAttrib3fv(me.location,Ge);break;case 4:n.vertexAttrib4fv(me.location,Ge);break;default:n.vertexAttrib1fv(me.location,Ge)}}}}x()}function B(){H();for(let S in A){let X=A[S];for(let te in X){let ae=X[te];for(let fe in ae)c(ae[fe].object),delete ae[fe];delete X[te]}delete A[S]}}function z(S){if(A[S.id]===void 0)return;let X=A[S.id];for(let te in X){let ae=X[te];for(let fe in ae)c(ae[fe].object),delete ae[fe];delete X[te]}delete A[S.id]}function Y(S){for(let X in A){let te=A[X];if(te[S.id]===void 0)continue;let ae=te[S.id];for(let fe in ae)c(ae[fe].object),delete ae[fe];delete te[S.id]}}function H(){I(),r=!0,s!==i&&(s=i,l(s.object))}function I(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:H,resetDefaultState:I,dispose:B,releaseStatesOfGeometry:z,releaseStatesOfProgram:Y,initAttributes:M,enableAttribute:g,disableUnusedAttributes:x}}function I0(n,e,t){let A;function i(l){A=l}function s(l,c){n.drawArrays(A,l,c),t.update(c,A,1)}function r(l,c,f){f!==0&&(n.drawArraysInstanced(A,l,c,f),t.update(c,A,f))}function o(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(A,l,0,c,0,f);let h=0;for(let p=0;p<f;p++)h+=c[p];t.update(h,A,1)}function a(l,c,f,u){if(f===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let p=0;p<l.length;p++)r(l[p],c[p],u[p]);else{h.multiDrawArraysInstancedWEBGL(A,l,0,c,0,u,0,f);let p=0;for(let M=0;M<f;M++)p+=c[M]*u[M];t.update(p,A,1)}}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=a}function b0(n,e,t,A){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let Y=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(Y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(Y){return!(Y!==ZA&&A.convert(Y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(Y){let H=Y===Kn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(Y!==rn&&A.convert(Y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&Y!==hn&&!H)}function a(Y){if(Y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";Y="mediump"}return Y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",c=a(l);c!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);let f=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),m=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),B=p>0,z=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:a,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:h,maxVertexTextures:p,maxTextureSize:M,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:x,maxVaryings:E,maxFragmentUniforms:m,vertexTextures:B,maxSamples:z}}function S0(n){let e=this,t=null,A=0,i=!1,s=!1,r=new an,o=new It,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let h=f.length!==0||u||A!==0||i;return i=u,A=f.length,h},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,u){t=c(f,u,0)},this.setState=function(f,u,h){let p=f.clippingPlanes,M=f.clipIntersection,g=f.clipShadows,d=n.get(f);if(!i||p===null||p.length===0||s&&!g)s?c(null):l();else{let x=s?0:A,E=x*4,m=d.clippingState||null;a.value=m,m=c(p,u,E,h);for(let B=0;B!==E;++B)m[B]=t[B];d.clippingState=m,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=x}};function l(){a.value!==t&&(a.value=t,a.needsUpdate=A>0),e.numPlanes=A,e.numIntersection=0}function c(f,u,h,p){let M=f!==null?f.length:0,g=null;if(M!==0){if(g=a.value,p!==!0||g===null){let d=h+M*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<d)&&(g=new Float32Array(d));for(let E=0,m=h;E!==M;++E,m+=4)r.copy(f[E]).applyMatrix4(x,o),r.normal.toArray(g,m),g[m+3]=r.constant}a.value=g,a.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,g}}function P0(n){let e=new WeakMap;function t(r,o){return o===Xo?r.mapping=Ei:o===Vo&&(r.mapping=Qi),r}function A(r){if(r&&r.isTexture){let o=r.mapping;if(o===Xo||o===Vo)if(e.has(r)){let a=e.get(r).texture;return t(a,r.mapping)}else{let a=r.image;if(a&&a.height>0){let l=new fo(a.height);return l.fromEquirectangularTexture(n,r),e.set(r,l),r.addEventListener("dispose",i),t(l.texture,r.mapping)}else return null}}return r}function i(r){let o=r.target;o.removeEventListener("dispose",i);let a=e.get(o);a!==void 0&&(e.delete(o),a.dispose())}function s(){e=new WeakMap}return{get:A,dispose:s}}var gs=4,ou=[.125,.215,.35,.446,.526,.582],bi=20,Kl=new Pn,au=new bt,jl=null,_l=0,$l=0,ec=!1,Ii=(1+Math.sqrt(5))/2,ds=1/Ii,lu=[new J(-Ii,ds,0),new J(Ii,ds,0),new J(-ds,0,Ii),new J(ds,0,Ii),new J(0,Ii,-ds),new J(0,Ii,ds),new J(-1,1,-1),new J(1,1,-1),new J(-1,1,1),new J(1,1,1)],C0=new J,Ia=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,A=.1,i=100,s={}){let{size:r=256,position:o=C0}=s;jl=this._renderer.getRenderTarget(),_l=this._renderer.getActiveCubeFace(),$l=this._renderer.getActiveMipmapLevel(),ec=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,A,i,a,o),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(jl,_l,$l),this._renderer.xr.enabled=ec,e.scissorTest=!1,xa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ei||e.mapping===Qi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),jl=this._renderer.getRenderTarget(),_l=this._renderer.getActiveCubeFace(),$l=this._renderer.getActiveMipmapLevel(),ec=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let A=t||this._allocateTargets();return this._textureToCubeUV(e,A),this._applyPMREM(A),this._cleanup(A),A}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,A={magFilter:SA,minFilter:SA,generateMipmaps:!1,type:Kn,format:ZA,colorSpace:fi,depthBuffer:!1},i=cu(e,t,A);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cu(e,t,A);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=B0(s)),this._blurMaterial=T0(s,e,t)}return i}_compileMaterial(e){let t=new Jt(this._lodPlanes[0],e);this._renderer.compile(t,Kl)}_sceneToCubeUV(e,t,A,i,s){let a=new uA(90,1,t,A),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,h=f.toneMapping;f.getClearColor(au),f.toneMapping=Cn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(i),f.clearDepth(),f.setRenderTarget(null));let M=new UA({name:"PMREM.Background",side:xA,depthWrite:!1,depthTest:!1}),g=new Jt(new fn,M),d=!1,x=e.background;x?x.isColor&&(M.color.copy(x),e.background=null,d=!0):(M.color.copy(au),d=!0);for(let E=0;E<6;E++){let m=E%3;m===0?(a.up.set(0,l[E],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+c[E],s.y,s.z)):m===1?(a.up.set(0,0,l[E]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+c[E],s.z)):(a.up.set(0,l[E],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+c[E]));let B=this._cubeSize;xa(i,m*B,E>2?B:0,B,B),f.setRenderTarget(i),d&&f.render(g,a),f.render(e,a)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=h,f.autoClear=u,e.background=x}_textureToCubeUV(e,t){let A=this._renderer,i=e.mapping===Ei||e.mapping===Qi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=uu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fu());let s=i?this._cubemapMaterial:this._equirectMaterial,r=new Jt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let a=this._cubeSize;xa(t,0,0,3*a,2*a),A.setRenderTarget(t),A.render(r,Kl)}_applyPMREM(e){let t=this._renderer,A=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=lu[(i-s-1)%lu.length];this._blur(e,s-1,s,r,o)}t.autoClear=A}_blur(e,t,A,i,s){let r=this._pingPongRenderTarget;this._halfBlur(e,r,t,A,i,"latitudinal",s),this._halfBlur(r,e,A,A,i,"longitudinal",s)}_halfBlur(e,t,A,i,s,r,o){let a=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,f=new Jt(this._lodPlanes[i],l),u=l.uniforms,h=this._sizeLods[A]-1,p=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*bi-1),M=s/p,g=isFinite(s)?1+Math.floor(c*M):bi;g>bi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${bi}`);let d=[],x=0;for(let Y=0;Y<bi;++Y){let H=Y/M,I=Math.exp(-H*H/2);d.push(I),Y===0?x+=I:Y<g&&(x+=2*I)}for(let Y=0;Y<d.length;Y++)d[Y]=d[Y]/x;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=d,u.latitudinal.value=r==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:E}=this;u.dTheta.value=p,u.mipInt.value=E-A;let m=this._sizeLods[i],B=3*m*(i>E-gs?i-E+gs:0),z=4*(this._cubeSize-m);xa(t,B,z,3*m,2*m),a.setRenderTarget(t),a.render(f,Kl)}};function B0(n){let e=[],t=[],A=[],i=n,s=n-gs+1+ou.length;for(let r=0;r<s;r++){let o=Math.pow(2,i);t.push(o);let a=1/o;r>n-gs?a=ou[r-n+gs-1]:r===0&&(a=0),A.push(a);let l=1/(o-2),c=-l,f=1+l,u=[c,c,f,c,f,f,c,c,f,f,c,f],h=6,p=6,M=3,g=2,d=1,x=new Float32Array(M*p*h),E=new Float32Array(g*p*h),m=new Float32Array(d*p*h);for(let z=0;z<h;z++){let Y=z%3*2/3-1,H=z>2?0:-1,I=[Y,H,0,Y+2/3,H,0,Y+2/3,H+1,0,Y,H,0,Y+2/3,H+1,0,Y,H+1,0];x.set(I,M*p*z),E.set(u,g*p*z);let S=[z,z,z,z,z,z];m.set(S,d*p*z)}let B=new Yt;B.setAttribute("position",new Ht(x,M)),B.setAttribute("uv",new Ht(E,g)),B.setAttribute("faceIndex",new Ht(m,d)),e.push(B),i>gs&&i--}return{lodPlanes:e,sizeLods:t,sigmas:A}}function cu(n,e,t){let A=new CA(n,e,t);return A.texture.mapping=hr,A.texture.name="PMREM.cubeUv",A.scissorTest=!0,A}function xa(n,e,t,A,i){n.viewport.set(e,t,A,i),n.scissor.set(e,t,A,i)}function T0(n,e,t){let A=new Float32Array(bi),i=new J(0,1,0);return new _t({name:"SphericalGaussianBlur",defines:{n:bi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:A},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:cc(),fragmentShader:`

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
		`,blending:sn,depthTest:!1,depthWrite:!1})}function fu(){return new _t({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cc(),fragmentShader:`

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
		`,blending:sn,depthTest:!1,depthWrite:!1})}function uu(){return new _t({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:sn,depthTest:!1,depthWrite:!1})}function cc(){return`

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
	`}function F0(n){let e=new WeakMap,t=null;function A(o){if(o&&o.isTexture){let a=o.mapping,l=a===Xo||a===Vo,c=a===Ei||a===Qi;if(l||c){let f=e.get(o),u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new Ia(n)),f=l?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{let h=o.image;return l&&h&&h.height>0||c&&h&&i(h)?(t===null&&(t=new Ia(n)),f=l?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",s),f.texture):null}}}return o}function i(o){let a=0,l=6;for(let c=0;c<l;c++)o[c]!==void 0&&a++;return a===l}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:A,dispose:r}}function D0(n){let e={};function t(A){if(e[A]!==void 0)return e[A];let i;switch(A){case"WEBGL_depth_texture":i=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=n.getExtension(A)}return e[A]=i,i}return{has:function(A){return t(A)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(A){let i=t(A);return i===null&&ts("THREE.WebGLRenderer: "+A+" extension not supported."),i}}}function R0(n,e,t,A){let i={},s=new WeakMap;function r(f){let u=f.target;u.index!==null&&e.remove(u.index);for(let p in u.attributes)e.remove(u.attributes[p]);u.removeEventListener("dispose",r),delete i[u.id];let h=s.get(u);h&&(e.remove(h),s.delete(u)),A.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(f,u){return i[u.id]===!0||(u.addEventListener("dispose",r),i[u.id]=!0,t.memory.geometries++),u}function a(f){let u=f.attributes;for(let h in u)e.update(u[h],n.ARRAY_BUFFER)}function l(f){let u=[],h=f.index,p=f.attributes.position,M=0;if(h!==null){let x=h.array;M=h.version;for(let E=0,m=x.length;E<m;E+=3){let B=x[E+0],z=x[E+1],Y=x[E+2];u.push(B,z,z,Y,Y,B)}}else if(p!==void 0){let x=p.array;M=p.version;for(let E=0,m=x.length/3-1;E<m;E+=3){let B=E+0,z=E+1,Y=E+2;u.push(B,z,z,Y,Y,B)}}else return;let g=new(Jl(u)?ks:Js)(u,1);g.version=M;let d=s.get(f);d&&e.remove(d),s.set(f,g)}function c(f){let u=s.get(f);if(u){let h=f.index;h!==null&&u.version<h.version&&l(f)}else l(f);return s.get(f)}return{get:o,update:a,getWireframeAttribute:c}}function z0(n,e,t){let A;function i(u){A=u}let s,r;function o(u){s=u.type,r=u.bytesPerElement}function a(u,h){n.drawElements(A,h,s,u*r),t.update(h,A,1)}function l(u,h,p){p!==0&&(n.drawElementsInstanced(A,h,s,u*r,p),t.update(h,A,p))}function c(u,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(A,h,0,s,u,0,p);let g=0;for(let d=0;d<p;d++)g+=h[d];t.update(g,A,1)}function f(u,h,p,M){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<u.length;d++)l(u[d]/r,h[d],M[d]);else{g.multiDrawElementsInstancedWEBGL(A,h,0,s,u,0,M,0,p);let d=0;for(let x=0;x<p;x++)d+=h[x]*M[x];t.update(d,A,1)}}this.setMode=i,this.setIndex=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c,this.renderMultiDrawInstances=f}function L0(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function A(s,r,o){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:A}}function U0(n,e,t){let A=new WeakMap,i=new Xt;function s(r,o,a){let l=r.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=c!==void 0?c.length:0,u=A.get(o);if(u===void 0||u.count!==f){let I=function(){Y.dispose(),A.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let h=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],E=0;h===!0&&(E=1),p===!0&&(E=2),M===!0&&(E=3);let m=o.attributes.position.count*E,B=1;m>e.maxTextureSize&&(B=Math.ceil(m/e.maxTextureSize),m=e.maxTextureSize);let z=new Float32Array(m*B*4*f),Y=new Ws(z,m,B,f);Y.type=hn,Y.needsUpdate=!0;let H=E*4;for(let S=0;S<f;S++){let X=g[S],te=d[S],ae=x[S],fe=m*B*4*S;for(let ce=0;ce<X.count;ce++){let he=ce*H;h===!0&&(i.fromBufferAttribute(X,ce),z[fe+he+0]=i.x,z[fe+he+1]=i.y,z[fe+he+2]=i.z,z[fe+he+3]=0),p===!0&&(i.fromBufferAttribute(te,ce),z[fe+he+4]=i.x,z[fe+he+5]=i.y,z[fe+he+6]=i.z,z[fe+he+7]=0),M===!0&&(i.fromBufferAttribute(ae,ce),z[fe+he+8]=i.x,z[fe+he+9]=i.y,z[fe+he+10]=i.z,z[fe+he+11]=ae.itemSize===4?i.w:1)}}u={count:f,texture:Y,size:new Le(m,B)},A.set(o,u),o.addEventListener("dispose",I)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)a.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let h=0;for(let M=0;M<l.length;M++)h+=l[M];let p=o.morphTargetsRelative?1:1-h;a.getUniforms().setValue(n,"morphTargetBaseInfluence",p),a.getUniforms().setValue(n,"morphTargetInfluences",l)}a.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),a.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:s}}function N0(n,e,t,A){let i=new WeakMap;function s(a){let l=A.render.frame,c=a.geometry,f=e.get(a,c);if(i.get(f)!==l&&(e.update(f),i.set(f,l)),a.isInstancedMesh&&(a.hasEventListener("dispose",o)===!1&&a.addEventListener("dispose",o),i.get(a)!==l&&(t.update(a.instanceMatrix,n.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,n.ARRAY_BUFFER),i.set(a,l))),a.isSkinnedMesh){let u=a.skeleton;i.get(u)!==l&&(u.update(),i.set(u,l))}return f}function r(){i=new WeakMap}function o(a){let l=a.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:r}}var Tu=new PA,hu=new ui(1,1),Fu=new Ws,Du=new lo,Ru=new qs,du=[],gu=[],pu=new Float32Array(16),mu=new Float32Array(9),Mu=new Float32Array(4);function ms(n,e,t){let A=n[0];if(A<=0||A>0)return n;let i=e*t,s=du[i];if(s===void 0&&(s=new Float32Array(i),du[i]=s),e!==0){A.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=t,n[r].toArray(s,o)}return s}function $t(n,e){if(n.length!==e.length)return!1;for(let t=0,A=n.length;t<A;t++)if(n[t]!==e[t])return!1;return!0}function eA(n,e){for(let t=0,A=e.length;t<A;t++)n[t]=e[t]}function Sa(n,e){let t=gu[e];t===void 0&&(t=new Int32Array(e),gu[e]=t);for(let A=0;A!==e;++A)t[A]=n.allocateTextureUnit();return t}function X0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function V0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2fv(this.addr,e),eA(t,e)}}function O0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;n.uniform3fv(this.addr,e),eA(t,e)}}function W0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4fv(this.addr,e),eA(t,e)}}function Y0(n,e){let t=this.cache,A=e.elements;if(A===void 0){if($t(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),eA(t,e)}else{if($t(t,A))return;Mu.set(A),n.uniformMatrix2fv(this.addr,!1,Mu),eA(t,A)}}function J0(n,e){let t=this.cache,A=e.elements;if(A===void 0){if($t(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),eA(t,e)}else{if($t(t,A))return;mu.set(A),n.uniformMatrix3fv(this.addr,!1,mu),eA(t,A)}}function k0(n,e){let t=this.cache,A=e.elements;if(A===void 0){if($t(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),eA(t,e)}else{if($t(t,A))return;pu.set(A),n.uniformMatrix4fv(this.addr,!1,pu),eA(t,A)}}function H0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function q0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2iv(this.addr,e),eA(t,e)}}function G0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;n.uniform3iv(this.addr,e),eA(t,e)}}function Z0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4iv(this.addr,e),eA(t,e)}}function K0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function j0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2uiv(this.addr,e),eA(t,e)}}function _0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;n.uniform3uiv(this.addr,e),eA(t,e)}}function $0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4uiv(this.addr,e),eA(t,e)}}function em(n,e,t){let A=this.cache,i=t.allocateTextureUnit();A[0]!==i&&(n.uniform1i(this.addr,i),A[0]=i);let s;this.type===n.SAMPLER_2D_SHADOW?(hu.compareFunction=Ol,s=hu):s=Tu,t.setTexture2D(e||s,i)}function tm(n,e,t){let A=this.cache,i=t.allocateTextureUnit();A[0]!==i&&(n.uniform1i(this.addr,i),A[0]=i),t.setTexture3D(e||Du,i)}function Am(n,e,t){let A=this.cache,i=t.allocateTextureUnit();A[0]!==i&&(n.uniform1i(this.addr,i),A[0]=i),t.setTextureCube(e||Ru,i)}function nm(n,e,t){let A=this.cache,i=t.allocateTextureUnit();A[0]!==i&&(n.uniform1i(this.addr,i),A[0]=i),t.setTexture2DArray(e||Fu,i)}function im(n){switch(n){case 5126:return X0;case 35664:return V0;case 35665:return O0;case 35666:return W0;case 35674:return Y0;case 35675:return J0;case 35676:return k0;case 5124:case 35670:return H0;case 35667:case 35671:return q0;case 35668:case 35672:return G0;case 35669:case 35673:return Z0;case 5125:return K0;case 36294:return j0;case 36295:return _0;case 36296:return $0;case 35678:case 36198:case 36298:case 36306:case 35682:return em;case 35679:case 36299:case 36307:return tm;case 35680:case 36300:case 36308:case 36293:return Am;case 36289:case 36303:case 36311:case 36292:return nm}}function sm(n,e){n.uniform1fv(this.addr,e)}function rm(n,e){let t=ms(e,this.size,2);n.uniform2fv(this.addr,t)}function om(n,e){let t=ms(e,this.size,3);n.uniform3fv(this.addr,t)}function am(n,e){let t=ms(e,this.size,4);n.uniform4fv(this.addr,t)}function lm(n,e){let t=ms(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function cm(n,e){let t=ms(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function fm(n,e){let t=ms(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function um(n,e){n.uniform1iv(this.addr,e)}function hm(n,e){n.uniform2iv(this.addr,e)}function dm(n,e){n.uniform3iv(this.addr,e)}function gm(n,e){n.uniform4iv(this.addr,e)}function pm(n,e){n.uniform1uiv(this.addr,e)}function mm(n,e){n.uniform2uiv(this.addr,e)}function Mm(n,e){n.uniform3uiv(this.addr,e)}function wm(n,e){n.uniform4uiv(this.addr,e)}function Em(n,e,t){let A=this.cache,i=e.length,s=Sa(t,i);$t(A,s)||(n.uniform1iv(this.addr,s),eA(A,s));for(let r=0;r!==i;++r)t.setTexture2D(e[r]||Tu,s[r])}function Qm(n,e,t){let A=this.cache,i=e.length,s=Sa(t,i);$t(A,s)||(n.uniform1iv(this.addr,s),eA(A,s));for(let r=0;r!==i;++r)t.setTexture3D(e[r]||Du,s[r])}function vm(n,e,t){let A=this.cache,i=e.length,s=Sa(t,i);$t(A,s)||(n.uniform1iv(this.addr,s),eA(A,s));for(let r=0;r!==i;++r)t.setTextureCube(e[r]||Ru,s[r])}function xm(n,e,t){let A=this.cache,i=e.length,s=Sa(t,i);$t(A,s)||(n.uniform1iv(this.addr,s),eA(A,s));for(let r=0;r!==i;++r)t.setTexture2DArray(e[r]||Fu,s[r])}function ym(n){switch(n){case 5126:return sm;case 35664:return rm;case 35665:return om;case 35666:return am;case 35674:return lm;case 35675:return cm;case 35676:return fm;case 5124:case 35670:return um;case 35667:case 35671:return hm;case 35668:case 35672:return dm;case 35669:case 35673:return gm;case 5125:return pm;case 36294:return mm;case 36295:return Mm;case 36296:return wm;case 35678:case 36198:case 36298:case 36306:case 35682:return Em;case 35679:case 36299:case 36307:return Qm;case 35680:case 36300:case 36308:case 36293:return vm;case 36289:case 36303:case 36311:case 36292:return xm}}var Ac=class{constructor(e,t,A){this.id=e,this.addr=A,this.cache=[],this.type=t.type,this.setValue=im(t.type)}},nc=class{constructor(e,t,A){this.id=e,this.addr=A,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ym(t.type)}},ic=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,A){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(e,t[o.id],A)}}},tc=/(\w+)(\])?(\[|\.)?/g;function wu(n,e){n.seq.push(e),n.map[e.id]=e}function Im(n,e,t){let A=n.name,i=A.length;for(tc.lastIndex=0;;){let s=tc.exec(A),r=tc.lastIndex,o=s[1],a=s[2]==="]",l=s[3];if(a&&(o=o|0),l===void 0||l==="["&&r+2===i){wu(t,l===void 0?new Ac(o,n,e):new nc(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new ic(o),wu(t,f)),t=f}}}var ps=class{constructor(e,t){this.seq=[],this.map={};let A=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<A;++i){let s=e.getActiveUniform(t,i),r=e.getUniformLocation(t,s.name);Im(s,r,this)}}setValue(e,t,A,i){let s=this.map[t];s!==void 0&&s.setValue(e,A,i)}setOptional(e,t,A){let i=t[A];i!==void 0&&this.setValue(e,A,i)}static upload(e,t,A,i){for(let s=0,r=t.length;s!==r;++s){let o=t[s],a=A[o.id];a.needsUpdate!==!1&&o.setValue(e,a.value,i)}}static seqWithValue(e,t){let A=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];r.id in t&&A.push(r)}return A}};function Eu(n,e,t){let A=n.createShader(e);return n.shaderSource(A,t),n.compileShader(A),A}var bm=37297,Sm=0;function Pm(n,e){let t=n.split(`
`),A=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let r=i;r<s;r++){let o=r+1;A.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return A.join(`
`)}var Qu=new It;function Cm(n){Rt._getMatrix(Qu,Rt.workingColorSpace,n);let e=`mat3( ${Qu.elements.map(t=>t.toFixed(4))} )`;switch(Rt.getTransfer(n)){case Xs:return[e,"LinearTransferOETF"];case Nt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function vu(n,e,t){let A=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(A&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Pm(n.getShaderSource(e),o)}else return s}function Bm(n,e){let t=Cm(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Tm(n,e){let t;switch(e){case zf:t="Linear";break;case Lf:t="Reinhard";break;case Uf:t="Cineon";break;case Nf:t="ACESFilmic";break;case Vf:t="AgX";break;case Of:t="Neutral";break;case Xf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ya=new J;function Fm(){Rt.getLuminanceCoefficients(ya);let n=ya.x.toFixed(4),e=ya.y.toFixed(4),t=ya.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dm(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qr).join(`
`)}function Rm(n){let e=[];for(let t in n){let A=n[t];A!==!1&&e.push("#define "+t+" "+A)}return e.join(`
`)}function zm(n,e){let t={},A=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let i=0;i<A;i++){let s=n.getActiveAttrib(e,i),r=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[r]={type:s.type,location:n.getAttribLocation(e,r),locationSize:o}}return t}function Qr(n){return n!==""}function xu(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function yu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Lm=/^[ \t]*#include +<([\w\d./]+)>/gm;function sc(n){return n.replace(Lm,Nm)}var Um=new Map;function Nm(n,e){let t=St[e];if(t===void 0){let A=Um.get(e);if(A!==void 0)t=St[A],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,A);else throw new Error("Can not resolve #include <"+e+">")}return sc(t)}var Xm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Iu(n){return n.replace(Xm,Vm)}function Vm(n,e,t,A){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=A.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function bu(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Om(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ur?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===df?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===un&&(e="SHADOWMAP_TYPE_VSM"),e}function Wm(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ei:case Qi:e="ENVMAP_TYPE_CUBE";break;case hr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ym(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Qi:e="ENVMAP_MODE_REFRACTION";break}return e}function Jm(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case No:e="ENVMAP_BLENDING_MULTIPLY";break;case Df:e="ENVMAP_BLENDING_MIX";break;case Rf:e="ENVMAP_BLENDING_ADD";break}return e}function km(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,A=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:A,maxMip:t}}function Hm(n,e,t,A){let i=n.getContext(),s=t.defines,r=t.vertexShader,o=t.fragmentShader,a=Om(t),l=Wm(t),c=Ym(t),f=Jm(t),u=km(t),h=Dm(t),p=Rm(s),M=i.createProgram(),g,d,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Qr).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Qr).join(`
`),d.length>0&&(d+=`
`)):(g=[bu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qr).join(`
`),d=[bu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Cn?"#define TONE_MAPPING":"",t.toneMapping!==Cn?St.tonemapping_pars_fragment:"",t.toneMapping!==Cn?Tm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",St.colorspace_pars_fragment,Bm("linearToOutputTexel",t.outputColorSpace),Fm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qr).join(`
`)),r=sc(r),r=xu(r,t),r=yu(r,t),o=sc(o),o=xu(o,t),o=yu(o,t),r=Iu(r),o=Iu(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",t.glslVersion===Wl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let E=x+g+r,m=x+d+o,B=Eu(i,i.VERTEX_SHADER,E),z=Eu(i,i.FRAGMENT_SHADER,m);i.attachShader(M,B),i.attachShader(M,z),t.index0AttributeName!==void 0?i.bindAttribLocation(M,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(M,0,"position"),i.linkProgram(M);function Y(X){if(n.debug.checkShaderErrors){let te=i.getProgramInfoLog(M)||"",ae=i.getShaderInfoLog(B)||"",fe=i.getShaderInfoLog(z)||"",ce=te.trim(),he=ae.trim(),Be=fe.trim(),me=!0,Oe=!0;if(i.getProgramParameter(M,i.LINK_STATUS)===!1)if(me=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(i,M,B,z);else{let Ge=vu(i,B,"vertex"),nt=vu(i,z,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(M,i.VALIDATE_STATUS)+`

Material Name: `+X.name+`
Material Type: `+X.type+`

Program Info Log: `+ce+`
`+Ge+`
`+nt)}else ce!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ce):(he===""||Be==="")&&(Oe=!1);Oe&&(X.diagnostics={runnable:me,programLog:ce,vertexShader:{log:he,prefix:g},fragmentShader:{log:Be,prefix:d}})}i.deleteShader(B),i.deleteShader(z),H=new ps(i,M),I=zm(i,M)}let H;this.getUniforms=function(){return H===void 0&&Y(this),H};let I;this.getAttributes=function(){return I===void 0&&Y(this),I};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(M,bm)),S},this.destroy=function(){A.releaseStatesOfProgram(this),i.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Sm++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=B,this.fragmentShader=z,this}var qm=0,rc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,A=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(A),r=this._getShaderCacheForMaterial(e);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let A of t)A.usedTimes--,A.usedTimes===0&&this.shaderCache.delete(A.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,A=t.get(e);return A===void 0&&(A=new Set,t.set(e,A)),A}_getShaderStage(e){let t=this.shaderCache,A=t.get(e);return A===void 0&&(A=new oc(e),t.set(e,A)),A}},oc=class{constructor(e){this.id=qm++,this.code=e,this.usedTimes=0}};function Gm(n,e,t,A,i,s,r){let o=new ns,a=new rc,l=new Set,c=[],f=i.logarithmicDepthBuffer,u=i.vertexTextures,h=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(I){return l.add(I),I===0?"uv":`uv${I}`}function g(I,S,X,te,ae){let fe=te.fog,ce=ae.geometry,he=I.isMeshStandardMaterial?te.environment:null,Be=(I.isMeshStandardMaterial?t:e).get(I.envMap||he),me=Be&&Be.mapping===hr?Be.image.height:null,Oe=p[I.type];I.precision!==null&&(h=i.getMaxPrecision(I.precision),h!==I.precision&&console.warn("THREE.WebGLProgram.getParameters:",I.precision,"not supported, using",h,"instead."));let Ge=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,nt=Ge!==void 0?Ge.length:0,mt=0;ce.morphAttributes.position!==void 0&&(mt=1),ce.morphAttributes.normal!==void 0&&(mt=2),ce.morphAttributes.color!==void 0&&(mt=3);let dt,Pt,Mt,Ee;if(Oe){let C=yA[Oe];dt=C.vertexShader,Pt=C.fragmentShader}else dt=I.vertexShader,Pt=I.fragmentShader,a.update(I),Mt=a.getVertexShaderID(I),Ee=a.getFragmentShaderID(I);let be=n.getRenderTarget(),Je=n.state.buffers.depth.getReversed(),rt=ae.isInstancedMesh===!0,tt=ae.isBatchedMesh===!0,wt=!!I.map,Bt=!!I.matcap,P=!!Be,_=!!I.aoMap,ie=!!I.lightMap,re=!!I.bumpMap,ue=!!I.normalMap,ye=!!I.displacementMap,ge=!!I.emissiveMap,ze=!!I.metalnessMap,ht=!!I.roughnessMap,Ve=I.anisotropy>0,D=I.clearcoat>0,Q=I.dispersion>0,Ae=I.iridescence>0,pe=I.sheen>0,Fe=I.transmission>0,Me=Ve&&!!I.anisotropyMap,$e=D&&!!I.clearcoatMap,Ne=D&&!!I.clearcoatNormalMap,st=D&&!!I.clearcoatRoughnessMap,et=Ae&&!!I.iridescenceMap,Re=Ae&&!!I.iridescenceThicknessMap,b=pe&&!!I.sheenColorMap,k=pe&&!!I.sheenRoughnessMap,V=!!I.specularMap,F=!!I.specularColorMap,O=!!I.specularIntensityMap,w=Fe&&!!I.transmissionMap,T=Fe&&!!I.thicknessMap,U=!!I.gradientMap,y=!!I.alphaMap,R=I.alphaTest>0,L=!!I.alphaHash,W=!!I.extensions,ee=Cn;I.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(ee=n.toneMapping);let Z={shaderID:Oe,shaderType:I.type,shaderName:I.name,vertexShader:dt,fragmentShader:Pt,defines:I.defines,customVertexShaderID:Mt,customFragmentShaderID:Ee,isRawShaderMaterial:I.isRawShaderMaterial===!0,glslVersion:I.glslVersion,precision:h,batching:tt,batchingColor:tt&&ae._colorsTexture!==null,instancing:rt,instancingColor:rt&&ae.instanceColor!==null,instancingMorph:rt&&ae.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:be===null?n.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:fi,alphaToCoverage:!!I.alphaToCoverage,map:wt,matcap:Bt,envMap:P,envMapMode:P&&Be.mapping,envMapCubeUVHeight:me,aoMap:_,lightMap:ie,bumpMap:re,normalMap:ue,displacementMap:u&&ye,emissiveMap:ge,normalMapObjectSpace:ue&&I.normalMapType===kf,normalMapTangentSpace:ue&&I.normalMapType===Vl,metalnessMap:ze,roughnessMap:ht,anisotropy:Ve,anisotropyMap:Me,clearcoat:D,clearcoatMap:$e,clearcoatNormalMap:Ne,clearcoatRoughnessMap:st,dispersion:Q,iridescence:Ae,iridescenceMap:et,iridescenceThicknessMap:Re,sheen:pe,sheenColorMap:b,sheenRoughnessMap:k,specularMap:V,specularColorMap:F,specularIntensityMap:O,transmission:Fe,transmissionMap:w,thicknessMap:T,gradientMap:U,opaque:I.transparent===!1&&I.blending===li&&I.alphaToCoverage===!1,alphaMap:y,alphaTest:R,alphaHash:L,combine:I.combine,mapUv:wt&&M(I.map.channel),aoMapUv:_&&M(I.aoMap.channel),lightMapUv:ie&&M(I.lightMap.channel),bumpMapUv:re&&M(I.bumpMap.channel),normalMapUv:ue&&M(I.normalMap.channel),displacementMapUv:ye&&M(I.displacementMap.channel),emissiveMapUv:ge&&M(I.emissiveMap.channel),metalnessMapUv:ze&&M(I.metalnessMap.channel),roughnessMapUv:ht&&M(I.roughnessMap.channel),anisotropyMapUv:Me&&M(I.anisotropyMap.channel),clearcoatMapUv:$e&&M(I.clearcoatMap.channel),clearcoatNormalMapUv:Ne&&M(I.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&M(I.clearcoatRoughnessMap.channel),iridescenceMapUv:et&&M(I.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&M(I.iridescenceThicknessMap.channel),sheenColorMapUv:b&&M(I.sheenColorMap.channel),sheenRoughnessMapUv:k&&M(I.sheenRoughnessMap.channel),specularMapUv:V&&M(I.specularMap.channel),specularColorMapUv:F&&M(I.specularColorMap.channel),specularIntensityMapUv:O&&M(I.specularIntensityMap.channel),transmissionMapUv:w&&M(I.transmissionMap.channel),thicknessMapUv:T&&M(I.thicknessMap.channel),alphaMapUv:y&&M(I.alphaMap.channel),vertexTangents:!!ce.attributes.tangent&&(ue||Ve),vertexColors:I.vertexColors,vertexAlphas:I.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,pointsUvs:ae.isPoints===!0&&!!ce.attributes.uv&&(wt||y),fog:!!fe,useFog:I.fog===!0,fogExp2:!!fe&&fe.isFogExp2,flatShading:I.flatShading===!0&&I.wireframe===!1,sizeAttenuation:I.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Je,skinning:ae.isSkinnedMesh===!0,morphTargets:ce.morphAttributes.position!==void 0,morphNormals:ce.morphAttributes.normal!==void 0,morphColors:ce.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:mt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:I.dithering,shadowMapEnabled:n.shadowMap.enabled&&X.length>0,shadowMapType:n.shadowMap.type,toneMapping:ee,decodeVideoTexture:wt&&I.map.isVideoTexture===!0&&Rt.getTransfer(I.map.colorSpace)===Nt,decodeVideoTextureEmissive:ge&&I.emissiveMap.isVideoTexture===!0&&Rt.getTransfer(I.emissiveMap.colorSpace)===Nt,premultipliedAlpha:I.premultipliedAlpha,doubleSided:I.side===GA,flipSided:I.side===xA,useDepthPacking:I.depthPacking>=0,depthPacking:I.depthPacking||0,index0AttributeName:I.index0AttributeName,extensionClipCullDistance:W&&I.extensions.clipCullDistance===!0&&A.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(W&&I.extensions.multiDraw===!0||tt)&&A.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:A.has("KHR_parallel_shader_compile"),customProgramCacheKey:I.customProgramCacheKey()};return Z.vertexUv1s=l.has(1),Z.vertexUv2s=l.has(2),Z.vertexUv3s=l.has(3),l.clear(),Z}function d(I){let S=[];if(I.shaderID?S.push(I.shaderID):(S.push(I.customVertexShaderID),S.push(I.customFragmentShaderID)),I.defines!==void 0)for(let X in I.defines)S.push(X),S.push(I.defines[X]);return I.isRawShaderMaterial===!1&&(x(S,I),E(S,I),S.push(n.outputColorSpace)),S.push(I.customProgramCacheKey),S.join()}function x(I,S){I.push(S.precision),I.push(S.outputColorSpace),I.push(S.envMapMode),I.push(S.envMapCubeUVHeight),I.push(S.mapUv),I.push(S.alphaMapUv),I.push(S.lightMapUv),I.push(S.aoMapUv),I.push(S.bumpMapUv),I.push(S.normalMapUv),I.push(S.displacementMapUv),I.push(S.emissiveMapUv),I.push(S.metalnessMapUv),I.push(S.roughnessMapUv),I.push(S.anisotropyMapUv),I.push(S.clearcoatMapUv),I.push(S.clearcoatNormalMapUv),I.push(S.clearcoatRoughnessMapUv),I.push(S.iridescenceMapUv),I.push(S.iridescenceThicknessMapUv),I.push(S.sheenColorMapUv),I.push(S.sheenRoughnessMapUv),I.push(S.specularMapUv),I.push(S.specularColorMapUv),I.push(S.specularIntensityMapUv),I.push(S.transmissionMapUv),I.push(S.thicknessMapUv),I.push(S.combine),I.push(S.fogExp2),I.push(S.sizeAttenuation),I.push(S.morphTargetsCount),I.push(S.morphAttributeCount),I.push(S.numDirLights),I.push(S.numPointLights),I.push(S.numSpotLights),I.push(S.numSpotLightMaps),I.push(S.numHemiLights),I.push(S.numRectAreaLights),I.push(S.numDirLightShadows),I.push(S.numPointLightShadows),I.push(S.numSpotLightShadows),I.push(S.numSpotLightShadowsWithMaps),I.push(S.numLightProbes),I.push(S.shadowMapType),I.push(S.toneMapping),I.push(S.numClippingPlanes),I.push(S.numClipIntersection),I.push(S.depthPacking)}function E(I,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),I.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),I.push(o.mask)}function m(I){let S=p[I.type],X;if(S){let te=yA[S];X=Er.clone(te.uniforms)}else X=I.uniforms;return X}function B(I,S){let X;for(let te=0,ae=c.length;te<ae;te++){let fe=c[te];if(fe.cacheKey===S){X=fe,++X.usedTimes;break}}return X===void 0&&(X=new Hm(n,S,I,s),c.push(X)),X}function z(I){if(--I.usedTimes===0){let S=c.indexOf(I);c[S]=c[c.length-1],c.pop(),I.destroy()}}function Y(I){a.remove(I)}function H(){a.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:m,acquireProgram:B,releaseProgram:z,releaseShaderCache:Y,programs:c,dispose:H}}function Zm(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function A(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{has:e,get:t,remove:A,update:i,dispose:s}}function Km(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Su(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Pu(){let n=[],e=0,t=[],A=[],i=[];function s(){e=0,t.length=0,A.length=0,i.length=0}function r(f,u,h,p,M,g){let d=n[e];return d===void 0?(d={id:f.id,object:f,geometry:u,material:h,groupOrder:p,renderOrder:f.renderOrder,z:M,group:g},n[e]=d):(d.id=f.id,d.object=f,d.geometry=u,d.material=h,d.groupOrder=p,d.renderOrder=f.renderOrder,d.z=M,d.group=g),e++,d}function o(f,u,h,p,M,g){let d=r(f,u,h,p,M,g);h.transmission>0?A.push(d):h.transparent===!0?i.push(d):t.push(d)}function a(f,u,h,p,M,g){let d=r(f,u,h,p,M,g);h.transmission>0?A.unshift(d):h.transparent===!0?i.unshift(d):t.unshift(d)}function l(f,u){t.length>1&&t.sort(f||Km),A.length>1&&A.sort(u||Su),i.length>1&&i.sort(u||Su)}function c(){for(let f=e,u=n.length;f<u;f++){let h=n[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:A,transparent:i,init:s,push:o,unshift:a,finish:c,sort:l}}function jm(){let n=new WeakMap;function e(A,i){let s=n.get(A),r;return s===void 0?(r=new Pu,n.set(A,[r])):i>=s.length?(r=new Pu,s.push(r)):r=s[i],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function _m(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new J,color:new bt};break;case"SpotLight":t={position:new J,direction:new J,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new J,color:new bt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new J,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":t={color:new bt,position:new J,halfWidth:new J,halfHeight:new J};break}return n[e.id]=t,t}}}function $m(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var e1=0;function t1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function A1(n){let e=new _m,t=$m(),A={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)A.probe.push(new J);let i=new J,s=new Wt,r=new Wt;function o(l){let c=0,f=0,u=0;for(let I=0;I<9;I++)A.probe[I].set(0,0,0);let h=0,p=0,M=0,g=0,d=0,x=0,E=0,m=0,B=0,z=0,Y=0;l.sort(t1);for(let I=0,S=l.length;I<S;I++){let X=l[I],te=X.color,ae=X.intensity,fe=X.distance,ce=X.shadow&&X.shadow.map?X.shadow.map.texture:null;if(X.isAmbientLight)c+=te.r*ae,f+=te.g*ae,u+=te.b*ae;else if(X.isLightProbe){for(let he=0;he<9;he++)A.probe[he].addScaledVector(X.sh.coefficients[he],ae);Y++}else if(X.isDirectionalLight){let he=e.get(X);if(he.color.copy(X.color).multiplyScalar(X.intensity),X.castShadow){let Be=X.shadow,me=t.get(X);me.shadowIntensity=Be.intensity,me.shadowBias=Be.bias,me.shadowNormalBias=Be.normalBias,me.shadowRadius=Be.radius,me.shadowMapSize=Be.mapSize,A.directionalShadow[h]=me,A.directionalShadowMap[h]=ce,A.directionalShadowMatrix[h]=X.shadow.matrix,x++}A.directional[h]=he,h++}else if(X.isSpotLight){let he=e.get(X);he.position.setFromMatrixPosition(X.matrixWorld),he.color.copy(te).multiplyScalar(ae),he.distance=fe,he.coneCos=Math.cos(X.angle),he.penumbraCos=Math.cos(X.angle*(1-X.penumbra)),he.decay=X.decay,A.spot[M]=he;let Be=X.shadow;if(X.map&&(A.spotLightMap[B]=X.map,B++,Be.updateMatrices(X),X.castShadow&&z++),A.spotLightMatrix[M]=Be.matrix,X.castShadow){let me=t.get(X);me.shadowIntensity=Be.intensity,me.shadowBias=Be.bias,me.shadowNormalBias=Be.normalBias,me.shadowRadius=Be.radius,me.shadowMapSize=Be.mapSize,A.spotShadow[M]=me,A.spotShadowMap[M]=ce,m++}M++}else if(X.isRectAreaLight){let he=e.get(X);he.color.copy(te).multiplyScalar(ae),he.halfWidth.set(X.width*.5,0,0),he.halfHeight.set(0,X.height*.5,0),A.rectArea[g]=he,g++}else if(X.isPointLight){let he=e.get(X);if(he.color.copy(X.color).multiplyScalar(X.intensity),he.distance=X.distance,he.decay=X.decay,X.castShadow){let Be=X.shadow,me=t.get(X);me.shadowIntensity=Be.intensity,me.shadowBias=Be.bias,me.shadowNormalBias=Be.normalBias,me.shadowRadius=Be.radius,me.shadowMapSize=Be.mapSize,me.shadowCameraNear=Be.camera.near,me.shadowCameraFar=Be.camera.far,A.pointShadow[p]=me,A.pointShadowMap[p]=ce,A.pointShadowMatrix[p]=X.shadow.matrix,E++}A.point[p]=he,p++}else if(X.isHemisphereLight){let he=e.get(X);he.skyColor.copy(X.color).multiplyScalar(ae),he.groundColor.copy(X.groundColor).multiplyScalar(ae),A.hemi[d]=he,d++}}g>0&&(n.has("OES_texture_float_linear")===!0?(A.rectAreaLTC1=Ze.LTC_FLOAT_1,A.rectAreaLTC2=Ze.LTC_FLOAT_2):(A.rectAreaLTC1=Ze.LTC_HALF_1,A.rectAreaLTC2=Ze.LTC_HALF_2)),A.ambient[0]=c,A.ambient[1]=f,A.ambient[2]=u;let H=A.hash;(H.directionalLength!==h||H.pointLength!==p||H.spotLength!==M||H.rectAreaLength!==g||H.hemiLength!==d||H.numDirectionalShadows!==x||H.numPointShadows!==E||H.numSpotShadows!==m||H.numSpotMaps!==B||H.numLightProbes!==Y)&&(A.directional.length=h,A.spot.length=M,A.rectArea.length=g,A.point.length=p,A.hemi.length=d,A.directionalShadow.length=x,A.directionalShadowMap.length=x,A.pointShadow.length=E,A.pointShadowMap.length=E,A.spotShadow.length=m,A.spotShadowMap.length=m,A.directionalShadowMatrix.length=x,A.pointShadowMatrix.length=E,A.spotLightMatrix.length=m+B-z,A.spotLightMap.length=B,A.numSpotLightShadowsWithMaps=z,A.numLightProbes=Y,H.directionalLength=h,H.pointLength=p,H.spotLength=M,H.rectAreaLength=g,H.hemiLength=d,H.numDirectionalShadows=x,H.numPointShadows=E,H.numSpotShadows=m,H.numSpotMaps=B,H.numLightProbes=Y,A.version=e1++)}function a(l,c){let f=0,u=0,h=0,p=0,M=0,g=c.matrixWorldInverse;for(let d=0,x=l.length;d<x;d++){let E=l[d];if(E.isDirectionalLight){let m=A.directional[f];m.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),m.direction.sub(i),m.direction.transformDirection(g),f++}else if(E.isSpotLight){let m=A.spot[h];m.position.setFromMatrixPosition(E.matrixWorld),m.position.applyMatrix4(g),m.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),m.direction.sub(i),m.direction.transformDirection(g),h++}else if(E.isRectAreaLight){let m=A.rectArea[p];m.position.setFromMatrixPosition(E.matrixWorld),m.position.applyMatrix4(g),r.identity(),s.copy(E.matrixWorld),s.premultiply(g),r.extractRotation(s),m.halfWidth.set(E.width*.5,0,0),m.halfHeight.set(0,E.height*.5,0),m.halfWidth.applyMatrix4(r),m.halfHeight.applyMatrix4(r),p++}else if(E.isPointLight){let m=A.point[u];m.position.setFromMatrixPosition(E.matrixWorld),m.position.applyMatrix4(g),u++}else if(E.isHemisphereLight){let m=A.hemi[M];m.direction.setFromMatrixPosition(E.matrixWorld),m.direction.transformDirection(g),M++}}}return{setup:o,setupView:a,state:A}}function Cu(n){let e=new A1(n),t=[],A=[];function i(c){l.camera=c,t.length=0,A.length=0}function s(c){t.push(c)}function r(c){A.push(c)}function o(){e.setup(t)}function a(c){e.setupView(t,c)}let l={lightsArray:t,shadowsArray:A,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:a,pushLight:s,pushShadow:r}}function n1(n){let e=new WeakMap;function t(i,s=0){let r=e.get(i),o;return r===void 0?(o=new Cu(n),e.set(i,[o])):s>=r.length?(o=new Cu(n),r.push(o)):o=r[s],o}function A(){e=new WeakMap}return{get:t,dispose:A}}var i1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,s1=`uniform sampler2D shadow_pass;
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
}`;function r1(n,e,t){let A=new ss,i=new Le,s=new Le,r=new Xt,o=new wo({depthPacking:Jf}),a=new Eo,l={},c=t.maxTextureSize,f={[yn]:xA,[xA]:yn,[GA]:GA},u=new _t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:i1,fragmentShader:s1}),h=u.clone();h.defines.HORIZONTAL_PASS=1;let p=new Yt;p.setAttribute("position",new Ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Jt(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ur;let d=this.type;this.render=function(z,Y,H){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||z.length===0)return;let I=n.getRenderTarget(),S=n.getActiveCubeFace(),X=n.getActiveMipmapLevel(),te=n.state;te.setBlending(sn),te.buffers.depth.getReversed()===!0?te.buffers.color.setClear(0,0,0,0):te.buffers.color.setClear(1,1,1,1),te.buffers.depth.setTest(!0),te.setScissorTest(!1);let ae=d!==un&&this.type===un,fe=d===un&&this.type!==un;for(let ce=0,he=z.length;ce<he;ce++){let Be=z[ce],me=Be.shadow;if(me===void 0){console.warn("THREE.WebGLShadowMap:",Be,"has no shadow.");continue}if(me.autoUpdate===!1&&me.needsUpdate===!1)continue;i.copy(me.mapSize);let Oe=me.getFrameExtents();if(i.multiply(Oe),s.copy(me.mapSize),(i.x>c||i.y>c)&&(i.x>c&&(s.x=Math.floor(c/Oe.x),i.x=s.x*Oe.x,me.mapSize.x=s.x),i.y>c&&(s.y=Math.floor(c/Oe.y),i.y=s.y*Oe.y,me.mapSize.y=s.y)),me.map===null||ae===!0||fe===!0){let nt=this.type!==un?{minFilter:kA,magFilter:kA}:{};me.map!==null&&me.map.dispose(),me.map=new CA(i.x,i.y,nt),me.map.texture.name=Be.name+".shadowMap",me.camera.updateProjectionMatrix()}n.setRenderTarget(me.map),n.clear();let Ge=me.getViewportCount();for(let nt=0;nt<Ge;nt++){let mt=me.getViewport(nt);r.set(s.x*mt.x,s.y*mt.y,s.x*mt.z,s.y*mt.w),te.viewport(r),me.updateMatrices(Be,nt),A=me.getFrustum(),m(Y,H,me.camera,Be,this.type)}me.isPointLightShadow!==!0&&this.type===un&&x(me,H),me.needsUpdate=!1}d=this.type,g.needsUpdate=!1,n.setRenderTarget(I,S,X)};function x(z,Y){let H=e.update(M);u.defines.VSM_SAMPLES!==z.blurSamples&&(u.defines.VSM_SAMPLES=z.blurSamples,h.defines.VSM_SAMPLES=z.blurSamples,u.needsUpdate=!0,h.needsUpdate=!0),z.mapPass===null&&(z.mapPass=new CA(i.x,i.y)),u.uniforms.shadow_pass.value=z.map.texture,u.uniforms.resolution.value=z.mapSize,u.uniforms.radius.value=z.radius,n.setRenderTarget(z.mapPass),n.clear(),n.renderBufferDirect(Y,null,H,u,M,null),h.uniforms.shadow_pass.value=z.mapPass.texture,h.uniforms.resolution.value=z.mapSize,h.uniforms.radius.value=z.radius,n.setRenderTarget(z.map),n.clear(),n.renderBufferDirect(Y,null,H,h,M,null)}function E(z,Y,H,I){let S=null,X=H.isPointLight===!0?z.customDistanceMaterial:z.customDepthMaterial;if(X!==void 0)S=X;else if(S=H.isPointLight===!0?a:o,n.localClippingEnabled&&Y.clipShadows===!0&&Array.isArray(Y.clippingPlanes)&&Y.clippingPlanes.length!==0||Y.displacementMap&&Y.displacementScale!==0||Y.alphaMap&&Y.alphaTest>0||Y.map&&Y.alphaTest>0||Y.alphaToCoverage===!0){let te=S.uuid,ae=Y.uuid,fe=l[te];fe===void 0&&(fe={},l[te]=fe);let ce=fe[ae];ce===void 0&&(ce=S.clone(),fe[ae]=ce,Y.addEventListener("dispose",B)),S=ce}if(S.visible=Y.visible,S.wireframe=Y.wireframe,I===un?S.side=Y.shadowSide!==null?Y.shadowSide:Y.side:S.side=Y.shadowSide!==null?Y.shadowSide:f[Y.side],S.alphaMap=Y.alphaMap,S.alphaTest=Y.alphaToCoverage===!0?.5:Y.alphaTest,S.map=Y.map,S.clipShadows=Y.clipShadows,S.clippingPlanes=Y.clippingPlanes,S.clipIntersection=Y.clipIntersection,S.displacementMap=Y.displacementMap,S.displacementScale=Y.displacementScale,S.displacementBias=Y.displacementBias,S.wireframeLinewidth=Y.wireframeLinewidth,S.linewidth=Y.linewidth,H.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let te=n.properties.get(S);te.light=H}return S}function m(z,Y,H,I,S){if(z.visible===!1)return;if(z.layers.test(Y.layers)&&(z.isMesh||z.isLine||z.isPoints)&&(z.castShadow||z.receiveShadow&&S===un)&&(!z.frustumCulled||A.intersectsObject(z))){z.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,z.matrixWorld);let ae=e.update(z),fe=z.material;if(Array.isArray(fe)){let ce=ae.groups;for(let he=0,Be=ce.length;he<Be;he++){let me=ce[he],Oe=fe[me.materialIndex];if(Oe&&Oe.visible){let Ge=E(z,Oe,I,S);z.onBeforeShadow(n,z,Y,H,ae,Ge,me),n.renderBufferDirect(H,null,ae,Ge,z,me),z.onAfterShadow(n,z,Y,H,ae,Ge,me)}}}else if(fe.visible){let ce=E(z,fe,I,S);z.onBeforeShadow(n,z,Y,H,ae,ce,null),n.renderBufferDirect(H,null,ae,ce,z,null),z.onAfterShadow(n,z,Y,H,ae,ce,null)}}let te=z.children;for(let ae=0,fe=te.length;ae<fe;ae++)m(te[ae],Y,H,I,S)}function B(z){z.target.removeEventListener("dispose",B);for(let H in l){let I=l[H],S=z.target.uuid;S in I&&(I[S].dispose(),delete I[S])}}}var o1={[To]:Fo,[Do]:Lo,[Ro]:Uo,[ci]:zo,[Fo]:To,[Lo]:Do,[Uo]:Ro,[zo]:ci};function a1(n,e){function t(){let w=!1,T=new Xt,U=null,y=new Xt(0,0,0,0);return{setMask:function(R){U!==R&&!w&&(n.colorMask(R,R,R,R),U=R)},setLocked:function(R){w=R},setClear:function(R,L,W,ee,Z){Z===!0&&(R*=ee,L*=ee,W*=ee),T.set(R,L,W,ee),y.equals(T)===!1&&(n.clearColor(R,L,W,ee),y.copy(T))},reset:function(){w=!1,U=null,y.set(-1,0,0,0)}}}function A(){let w=!1,T=!1,U=null,y=null,R=null;return{setReversed:function(L){if(T!==L){let W=e.get("EXT_clip_control");L?W.clipControlEXT(W.LOWER_LEFT_EXT,W.ZERO_TO_ONE_EXT):W.clipControlEXT(W.LOWER_LEFT_EXT,W.NEGATIVE_ONE_TO_ONE_EXT),T=L;let ee=R;R=null,this.setClear(ee)}},getReversed:function(){return T},setTest:function(L){L?be(n.DEPTH_TEST):Je(n.DEPTH_TEST)},setMask:function(L){U!==L&&!w&&(n.depthMask(L),U=L)},setFunc:function(L){if(T&&(L=o1[L]),y!==L){switch(L){case To:n.depthFunc(n.NEVER);break;case Fo:n.depthFunc(n.ALWAYS);break;case Do:n.depthFunc(n.LESS);break;case ci:n.depthFunc(n.LEQUAL);break;case Ro:n.depthFunc(n.EQUAL);break;case zo:n.depthFunc(n.GEQUAL);break;case Lo:n.depthFunc(n.GREATER);break;case Uo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}y=L}},setLocked:function(L){w=L},setClear:function(L){R!==L&&(T&&(L=1-L),n.clearDepth(L),R=L)},reset:function(){w=!1,U=null,y=null,R=null,T=!1}}}function i(){let w=!1,T=null,U=null,y=null,R=null,L=null,W=null,ee=null,Z=null;return{setTest:function(C){w||(C?be(n.STENCIL_TEST):Je(n.STENCIL_TEST))},setMask:function(C){T!==C&&!w&&(n.stencilMask(C),T=C)},setFunc:function(C,j,ne){(U!==C||y!==j||R!==ne)&&(n.stencilFunc(C,j,ne),U=C,y=j,R=ne)},setOp:function(C,j,ne){(L!==C||W!==j||ee!==ne)&&(n.stencilOp(C,j,ne),L=C,W=j,ee=ne)},setLocked:function(C){w=C},setClear:function(C){Z!==C&&(n.clearStencil(C),Z=C)},reset:function(){w=!1,T=null,U=null,y=null,R=null,L=null,W=null,ee=null,Z=null}}}let s=new t,r=new A,o=new i,a=new WeakMap,l=new WeakMap,c={},f={},u=new WeakMap,h=[],p=null,M=!1,g=null,d=null,x=null,E=null,m=null,B=null,z=null,Y=new bt(0,0,0),H=0,I=!1,S=null,X=null,te=null,ae=null,fe=null,ce=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),he=!1,Be=0,me=n.getParameter(n.VERSION);me.indexOf("WebGL")!==-1?(Be=parseFloat(/^WebGL (\d)/.exec(me)[1]),he=Be>=1):me.indexOf("OpenGL ES")!==-1&&(Be=parseFloat(/^OpenGL ES (\d)/.exec(me)[1]),he=Be>=2);let Oe=null,Ge={},nt=n.getParameter(n.SCISSOR_BOX),mt=n.getParameter(n.VIEWPORT),dt=new Xt().fromArray(nt),Pt=new Xt().fromArray(mt);function Mt(w,T,U,y){let R=new Uint8Array(4),L=n.createTexture();n.bindTexture(w,L),n.texParameteri(w,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(w,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let W=0;W<U;W++)w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY?n.texImage3D(T,0,n.RGBA,1,1,y,0,n.RGBA,n.UNSIGNED_BYTE,R):n.texImage2D(T+W,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,R);return L}let Ee={};Ee[n.TEXTURE_2D]=Mt(n.TEXTURE_2D,n.TEXTURE_2D,1),Ee[n.TEXTURE_CUBE_MAP]=Mt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[n.TEXTURE_2D_ARRAY]=Mt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ee[n.TEXTURE_3D]=Mt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),be(n.DEPTH_TEST),r.setFunc(ci),re(!1),ue(Pl),be(n.CULL_FACE),_(sn);function be(w){c[w]!==!0&&(n.enable(w),c[w]=!0)}function Je(w){c[w]!==!1&&(n.disable(w),c[w]=!1)}function rt(w,T){return f[w]!==T?(n.bindFramebuffer(w,T),f[w]=T,w===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=T),w===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=T),!0):!1}function tt(w,T){let U=h,y=!1;if(w){U=u.get(T),U===void 0&&(U=[],u.set(T,U));let R=w.textures;if(U.length!==R.length||U[0]!==n.COLOR_ATTACHMENT0){for(let L=0,W=R.length;L<W;L++)U[L]=n.COLOR_ATTACHMENT0+L;U.length=R.length,y=!0}}else U[0]!==n.BACK&&(U[0]=n.BACK,y=!0);y&&n.drawBuffers(U)}function wt(w){return p!==w?(n.useProgram(w),p=w,!0):!1}let Bt={[Wn]:n.FUNC_ADD,[pf]:n.FUNC_SUBTRACT,[mf]:n.FUNC_REVERSE_SUBTRACT};Bt[Mf]=n.MIN,Bt[wf]=n.MAX;let P={[Ef]:n.ZERO,[Qf]:n.ONE,[vf]:n.SRC_COLOR,[to]:n.SRC_ALPHA,[Pf]:n.SRC_ALPHA_SATURATE,[bf]:n.DST_COLOR,[yf]:n.DST_ALPHA,[xf]:n.ONE_MINUS_SRC_COLOR,[Ao]:n.ONE_MINUS_SRC_ALPHA,[Sf]:n.ONE_MINUS_DST_COLOR,[If]:n.ONE_MINUS_DST_ALPHA,[Cf]:n.CONSTANT_COLOR,[Bf]:n.ONE_MINUS_CONSTANT_COLOR,[Tf]:n.CONSTANT_ALPHA,[Ff]:n.ONE_MINUS_CONSTANT_ALPHA};function _(w,T,U,y,R,L,W,ee,Z,C){if(w===sn){M===!0&&(Je(n.BLEND),M=!1);return}if(M===!1&&(be(n.BLEND),M=!0),w!==gf){if(w!==g||C!==I){if((d!==Wn||m!==Wn)&&(n.blendEquation(n.FUNC_ADD),d=Wn,m=Wn),C)switch(w){case li:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Cl:n.blendFunc(n.ONE,n.ONE);break;case Bl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Tl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",w);break}else switch(w){case li:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Cl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Bl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",w);break}x=null,E=null,B=null,z=null,Y.set(0,0,0),H=0,g=w,I=C}return}R=R||T,L=L||U,W=W||y,(T!==d||R!==m)&&(n.blendEquationSeparate(Bt[T],Bt[R]),d=T,m=R),(U!==x||y!==E||L!==B||W!==z)&&(n.blendFuncSeparate(P[U],P[y],P[L],P[W]),x=U,E=y,B=L,z=W),(ee.equals(Y)===!1||Z!==H)&&(n.blendColor(ee.r,ee.g,ee.b,Z),Y.copy(ee),H=Z),g=w,I=!1}function ie(w,T){w.side===GA?Je(n.CULL_FACE):be(n.CULL_FACE);let U=w.side===xA;T&&(U=!U),re(U),w.blending===li&&w.transparent===!1?_(sn):_(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),r.setFunc(w.depthFunc),r.setTest(w.depthTest),r.setMask(w.depthWrite),s.setMask(w.colorWrite);let y=w.stencilWrite;o.setTest(y),y&&(o.setMask(w.stencilWriteMask),o.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),o.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),ge(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?be(n.SAMPLE_ALPHA_TO_COVERAGE):Je(n.SAMPLE_ALPHA_TO_COVERAGE)}function re(w){S!==w&&(w?n.frontFace(n.CW):n.frontFace(n.CCW),S=w)}function ue(w){w!==uf?(be(n.CULL_FACE),w!==X&&(w===Pl?n.cullFace(n.BACK):w===hf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Je(n.CULL_FACE),X=w}function ye(w){w!==te&&(he&&n.lineWidth(w),te=w)}function ge(w,T,U){w?(be(n.POLYGON_OFFSET_FILL),(ae!==T||fe!==U)&&(n.polygonOffset(T,U),ae=T,fe=U)):Je(n.POLYGON_OFFSET_FILL)}function ze(w){w?be(n.SCISSOR_TEST):Je(n.SCISSOR_TEST)}function ht(w){w===void 0&&(w=n.TEXTURE0+ce-1),Oe!==w&&(n.activeTexture(w),Oe=w)}function Ve(w,T,U){U===void 0&&(Oe===null?U=n.TEXTURE0+ce-1:U=Oe);let y=Ge[U];y===void 0&&(y={type:void 0,texture:void 0},Ge[U]=y),(y.type!==w||y.texture!==T)&&(Oe!==U&&(n.activeTexture(U),Oe=U),n.bindTexture(w,T||Ee[w]),y.type=w,y.texture=T)}function D(){let w=Ge[Oe];w!==void 0&&w.type!==void 0&&(n.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)}function Q(){try{n.compressedTexImage2D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function Ae(){try{n.compressedTexImage3D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function pe(){try{n.texSubImage2D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function Fe(){try{n.texSubImage3D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function Me(){try{n.compressedTexSubImage2D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function $e(){try{n.compressedTexSubImage3D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function Ne(){try{n.texStorage2D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function st(){try{n.texStorage3D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function et(){try{n.texImage2D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function Re(){try{n.texImage3D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function b(w){dt.equals(w)===!1&&(n.scissor(w.x,w.y,w.z,w.w),dt.copy(w))}function k(w){Pt.equals(w)===!1&&(n.viewport(w.x,w.y,w.z,w.w),Pt.copy(w))}function V(w,T){let U=l.get(T);U===void 0&&(U=new WeakMap,l.set(T,U));let y=U.get(w);y===void 0&&(y=n.getUniformBlockIndex(T,w.name),U.set(w,y))}function F(w,T){let y=l.get(T).get(w);a.get(T)!==y&&(n.uniformBlockBinding(T,y,w.__bindingPointIndex),a.set(T,y))}function O(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},Oe=null,Ge={},f={},u=new WeakMap,h=[],p=null,M=!1,g=null,d=null,x=null,E=null,m=null,B=null,z=null,Y=new bt(0,0,0),H=0,I=!1,S=null,X=null,te=null,ae=null,fe=null,dt.set(0,0,n.canvas.width,n.canvas.height),Pt.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:be,disable:Je,bindFramebuffer:rt,drawBuffers:tt,useProgram:wt,setBlending:_,setMaterial:ie,setFlipSided:re,setCullFace:ue,setLineWidth:ye,setPolygonOffset:ge,setScissorTest:ze,activeTexture:ht,bindTexture:Ve,unbindTexture:D,compressedTexImage2D:Q,compressedTexImage3D:Ae,texImage2D:et,texImage3D:Re,updateUBOMapping:V,uniformBlockBinding:F,texStorage2D:Ne,texStorage3D:st,texSubImage2D:pe,texSubImage3D:Fe,compressedTexSubImage2D:Me,compressedTexSubImage3D:$e,scissor:b,viewport:k,reset:O}}function l1(n,e,t,A,i,s,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Le,c=new WeakMap,f,u=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(D,Q){return h?new OffscreenCanvas(D,Q):Os("canvas")}function M(D,Q,Ae){let pe=1,Fe=Ve(D);if((Fe.width>Ae||Fe.height>Ae)&&(pe=Ae/Math.max(Fe.width,Fe.height)),pe<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let Me=Math.floor(pe*Fe.width),$e=Math.floor(pe*Fe.height);f===void 0&&(f=p(Me,$e));let Ne=Q?p(Me,$e):f;return Ne.width=Me,Ne.height=$e,Ne.getContext("2d").drawImage(D,0,0,Me,$e),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Fe.width+"x"+Fe.height+") to ("+Me+"x"+$e+")."),Ne}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Fe.width+"x"+Fe.height+")."),D;return D}function g(D){return D.generateMipmaps}function d(D){n.generateMipmap(D)}function x(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(D,Q,Ae,pe,Fe=!1){if(D!==null){if(n[D]!==void 0)return n[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Me=Q;if(Q===n.RED&&(Ae===n.FLOAT&&(Me=n.R32F),Ae===n.HALF_FLOAT&&(Me=n.R16F),Ae===n.UNSIGNED_BYTE&&(Me=n.R8)),Q===n.RED_INTEGER&&(Ae===n.UNSIGNED_BYTE&&(Me=n.R8UI),Ae===n.UNSIGNED_SHORT&&(Me=n.R16UI),Ae===n.UNSIGNED_INT&&(Me=n.R32UI),Ae===n.BYTE&&(Me=n.R8I),Ae===n.SHORT&&(Me=n.R16I),Ae===n.INT&&(Me=n.R32I)),Q===n.RG&&(Ae===n.FLOAT&&(Me=n.RG32F),Ae===n.HALF_FLOAT&&(Me=n.RG16F),Ae===n.UNSIGNED_BYTE&&(Me=n.RG8)),Q===n.RG_INTEGER&&(Ae===n.UNSIGNED_BYTE&&(Me=n.RG8UI),Ae===n.UNSIGNED_SHORT&&(Me=n.RG16UI),Ae===n.UNSIGNED_INT&&(Me=n.RG32UI),Ae===n.BYTE&&(Me=n.RG8I),Ae===n.SHORT&&(Me=n.RG16I),Ae===n.INT&&(Me=n.RG32I)),Q===n.RGB_INTEGER&&(Ae===n.UNSIGNED_BYTE&&(Me=n.RGB8UI),Ae===n.UNSIGNED_SHORT&&(Me=n.RGB16UI),Ae===n.UNSIGNED_INT&&(Me=n.RGB32UI),Ae===n.BYTE&&(Me=n.RGB8I),Ae===n.SHORT&&(Me=n.RGB16I),Ae===n.INT&&(Me=n.RGB32I)),Q===n.RGBA_INTEGER&&(Ae===n.UNSIGNED_BYTE&&(Me=n.RGBA8UI),Ae===n.UNSIGNED_SHORT&&(Me=n.RGBA16UI),Ae===n.UNSIGNED_INT&&(Me=n.RGBA32UI),Ae===n.BYTE&&(Me=n.RGBA8I),Ae===n.SHORT&&(Me=n.RGBA16I),Ae===n.INT&&(Me=n.RGBA32I)),Q===n.RGB&&(Ae===n.UNSIGNED_INT_5_9_9_9_REV&&(Me=n.RGB9_E5),Ae===n.UNSIGNED_INT_10F_11F_11F_REV&&(Me=n.R11F_G11F_B10F)),Q===n.RGBA){let $e=Fe?Xs:Rt.getTransfer(pe);Ae===n.FLOAT&&(Me=n.RGBA32F),Ae===n.HALF_FLOAT&&(Me=n.RGBA16F),Ae===n.UNSIGNED_BYTE&&(Me=$e===Nt?n.SRGB8_ALPHA8:n.RGBA8),Ae===n.UNSIGNED_SHORT_4_4_4_4&&(Me=n.RGBA4),Ae===n.UNSIGNED_SHORT_5_5_5_1&&(Me=n.RGB5_A1)}return(Me===n.R16F||Me===n.R32F||Me===n.RG16F||Me===n.RG32F||Me===n.RGBA16F||Me===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Me}function m(D,Q){let Ae;return D?Q===null||Q===Zn||Q===us?Ae=n.DEPTH24_STENCIL8:Q===hn?Ae=n.DEPTH32F_STENCIL8:Q===fs&&(Ae=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):Q===null||Q===Zn||Q===us?Ae=n.DEPTH_COMPONENT24:Q===hn?Ae=n.DEPTH_COMPONENT32F:Q===fs&&(Ae=n.DEPTH_COMPONENT16),Ae}function B(D,Q){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==kA&&D.minFilter!==SA?Math.log2(Math.max(Q.width,Q.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?Q.mipmaps.length:1}function z(D){let Q=D.target;Q.removeEventListener("dispose",z),H(Q),Q.isVideoTexture&&c.delete(Q)}function Y(D){let Q=D.target;Q.removeEventListener("dispose",Y),S(Q)}function H(D){let Q=A.get(D);if(Q.__webglInit===void 0)return;let Ae=D.source,pe=u.get(Ae);if(pe){let Fe=pe[Q.__cacheKey];Fe.usedTimes--,Fe.usedTimes===0&&I(D),Object.keys(pe).length===0&&u.delete(Ae)}A.remove(D)}function I(D){let Q=A.get(D);n.deleteTexture(Q.__webglTexture);let Ae=D.source,pe=u.get(Ae);delete pe[Q.__cacheKey],r.memory.textures--}function S(D){let Q=A.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),A.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(Q.__webglFramebuffer[pe]))for(let Fe=0;Fe<Q.__webglFramebuffer[pe].length;Fe++)n.deleteFramebuffer(Q.__webglFramebuffer[pe][Fe]);else n.deleteFramebuffer(Q.__webglFramebuffer[pe]);Q.__webglDepthbuffer&&n.deleteRenderbuffer(Q.__webglDepthbuffer[pe])}else{if(Array.isArray(Q.__webglFramebuffer))for(let pe=0;pe<Q.__webglFramebuffer.length;pe++)n.deleteFramebuffer(Q.__webglFramebuffer[pe]);else n.deleteFramebuffer(Q.__webglFramebuffer);if(Q.__webglDepthbuffer&&n.deleteRenderbuffer(Q.__webglDepthbuffer),Q.__webglMultisampledFramebuffer&&n.deleteFramebuffer(Q.__webglMultisampledFramebuffer),Q.__webglColorRenderbuffer)for(let pe=0;pe<Q.__webglColorRenderbuffer.length;pe++)Q.__webglColorRenderbuffer[pe]&&n.deleteRenderbuffer(Q.__webglColorRenderbuffer[pe]);Q.__webglDepthRenderbuffer&&n.deleteRenderbuffer(Q.__webglDepthRenderbuffer)}let Ae=D.textures;for(let pe=0,Fe=Ae.length;pe<Fe;pe++){let Me=A.get(Ae[pe]);Me.__webglTexture&&(n.deleteTexture(Me.__webglTexture),r.memory.textures--),A.remove(Ae[pe])}A.remove(D)}let X=0;function te(){X=0}function ae(){let D=X;return D>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+i.maxTextures),X+=1,D}function fe(D){let Q=[];return Q.push(D.wrapS),Q.push(D.wrapT),Q.push(D.wrapR||0),Q.push(D.magFilter),Q.push(D.minFilter),Q.push(D.anisotropy),Q.push(D.internalFormat),Q.push(D.format),Q.push(D.type),Q.push(D.generateMipmaps),Q.push(D.premultiplyAlpha),Q.push(D.flipY),Q.push(D.unpackAlignment),Q.push(D.colorSpace),Q.join()}function ce(D,Q){let Ae=A.get(D);if(D.isVideoTexture&&ze(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&Ae.__version!==D.version){let pe=D.image;if(pe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ee(Ae,D,Q);return}}else D.isExternalTexture&&(Ae.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Ae.__webglTexture,n.TEXTURE0+Q)}function he(D,Q){let Ae=A.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Ae.__version!==D.version){Ee(Ae,D,Q);return}t.bindTexture(n.TEXTURE_2D_ARRAY,Ae.__webglTexture,n.TEXTURE0+Q)}function Be(D,Q){let Ae=A.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Ae.__version!==D.version){Ee(Ae,D,Q);return}t.bindTexture(n.TEXTURE_3D,Ae.__webglTexture,n.TEXTURE0+Q)}function me(D,Q){let Ae=A.get(D);if(D.version>0&&Ae.__version!==D.version){be(Ae,D,Q);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Ae.__webglTexture,n.TEXTURE0+Q)}let Oe={[no]:n.REPEAT,[On]:n.CLAMP_TO_EDGE,[io]:n.MIRRORED_REPEAT},Ge={[kA]:n.NEAREST,[Wf]:n.NEAREST_MIPMAP_NEAREST,[dr]:n.NEAREST_MIPMAP_LINEAR,[SA]:n.LINEAR,[Oo]:n.LINEAR_MIPMAP_NEAREST,[Gn]:n.LINEAR_MIPMAP_LINEAR},nt={[Hf]:n.NEVER,[_f]:n.ALWAYS,[qf]:n.LESS,[Ol]:n.LEQUAL,[Gf]:n.EQUAL,[jf]:n.GEQUAL,[Zf]:n.GREATER,[Kf]:n.NOTEQUAL};function mt(D,Q){if(Q.type===hn&&e.has("OES_texture_float_linear")===!1&&(Q.magFilter===SA||Q.magFilter===Oo||Q.magFilter===dr||Q.magFilter===Gn||Q.minFilter===SA||Q.minFilter===Oo||Q.minFilter===dr||Q.minFilter===Gn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,Oe[Q.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,Oe[Q.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,Oe[Q.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,Ge[Q.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,Ge[Q.minFilter]),Q.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,nt[Q.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(Q.magFilter===kA||Q.minFilter!==dr&&Q.minFilter!==Gn||Q.type===hn&&e.has("OES_texture_float_linear")===!1)return;if(Q.anisotropy>1||A.get(Q).__currentAnisotropy){let Ae=e.get("EXT_texture_filter_anisotropic");n.texParameterf(D,Ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(Q.anisotropy,i.getMaxAnisotropy())),A.get(Q).__currentAnisotropy=Q.anisotropy}}}function dt(D,Q){let Ae=!1;D.__webglInit===void 0&&(D.__webglInit=!0,Q.addEventListener("dispose",z));let pe=Q.source,Fe=u.get(pe);Fe===void 0&&(Fe={},u.set(pe,Fe));let Me=fe(Q);if(Me!==D.__cacheKey){Fe[Me]===void 0&&(Fe[Me]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,Ae=!0),Fe[Me].usedTimes++;let $e=Fe[D.__cacheKey];$e!==void 0&&(Fe[D.__cacheKey].usedTimes--,$e.usedTimes===0&&I(Q)),D.__cacheKey=Me,D.__webglTexture=Fe[Me].texture}return Ae}function Pt(D,Q,Ae){return Math.floor(Math.floor(D/Ae)/Q)}function Mt(D,Q,Ae,pe){let Me=D.updateRanges;if(Me.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,Q.width,Q.height,Ae,pe,Q.data);else{Me.sort((Re,b)=>Re.start-b.start);let $e=0;for(let Re=1;Re<Me.length;Re++){let b=Me[$e],k=Me[Re],V=b.start+b.count,F=Pt(k.start,Q.width,4),O=Pt(b.start,Q.width,4);k.start<=V+1&&F===O&&Pt(k.start+k.count-1,Q.width,4)===F?b.count=Math.max(b.count,k.start+k.count-b.start):(++$e,Me[$e]=k)}Me.length=$e+1;let Ne=n.getParameter(n.UNPACK_ROW_LENGTH),st=n.getParameter(n.UNPACK_SKIP_PIXELS),et=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,Q.width);for(let Re=0,b=Me.length;Re<b;Re++){let k=Me[Re],V=Math.floor(k.start/4),F=Math.ceil(k.count/4),O=V%Q.width,w=Math.floor(V/Q.width),T=F,U=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,O),n.pixelStorei(n.UNPACK_SKIP_ROWS,w),t.texSubImage2D(n.TEXTURE_2D,0,O,w,T,U,Ae,pe,Q.data)}D.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Ne),n.pixelStorei(n.UNPACK_SKIP_PIXELS,st),n.pixelStorei(n.UNPACK_SKIP_ROWS,et)}}function Ee(D,Q,Ae){let pe=n.TEXTURE_2D;(Q.isDataArrayTexture||Q.isCompressedArrayTexture)&&(pe=n.TEXTURE_2D_ARRAY),Q.isData3DTexture&&(pe=n.TEXTURE_3D);let Fe=dt(D,Q),Me=Q.source;t.bindTexture(pe,D.__webglTexture,n.TEXTURE0+Ae);let $e=A.get(Me);if(Me.version!==$e.__version||Fe===!0){t.activeTexture(n.TEXTURE0+Ae);let Ne=Rt.getPrimaries(Rt.workingColorSpace),st=Q.colorSpace===Bn?null:Rt.getPrimaries(Q.colorSpace),et=Q.colorSpace===Bn||Ne===st?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,Q.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,Q.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let Re=M(Q.image,!1,i.maxTextureSize);Re=ht(Q,Re);let b=s.convert(Q.format,Q.colorSpace),k=s.convert(Q.type),V=E(Q.internalFormat,b,k,Q.colorSpace,Q.isVideoTexture);mt(pe,Q);let F,O=Q.mipmaps,w=Q.isVideoTexture!==!0,T=$e.__version===void 0||Fe===!0,U=Me.dataReady,y=B(Q,Re);if(Q.isDepthTexture)V=m(Q.format===hs,Q.type),T&&(w?t.texStorage2D(n.TEXTURE_2D,1,V,Re.width,Re.height):t.texImage2D(n.TEXTURE_2D,0,V,Re.width,Re.height,0,b,k,null));else if(Q.isDataTexture)if(O.length>0){w&&T&&t.texStorage2D(n.TEXTURE_2D,y,V,O[0].width,O[0].height);for(let R=0,L=O.length;R<L;R++)F=O[R],w?U&&t.texSubImage2D(n.TEXTURE_2D,R,0,0,F.width,F.height,b,k,F.data):t.texImage2D(n.TEXTURE_2D,R,V,F.width,F.height,0,b,k,F.data);Q.generateMipmaps=!1}else w?(T&&t.texStorage2D(n.TEXTURE_2D,y,V,Re.width,Re.height),U&&Mt(Q,Re,b,k)):t.texImage2D(n.TEXTURE_2D,0,V,Re.width,Re.height,0,b,k,Re.data);else if(Q.isCompressedTexture)if(Q.isCompressedArrayTexture){w&&T&&t.texStorage3D(n.TEXTURE_2D_ARRAY,y,V,O[0].width,O[0].height,Re.depth);for(let R=0,L=O.length;R<L;R++)if(F=O[R],Q.format!==ZA)if(b!==null)if(w){if(U)if(Q.layerUpdates.size>0){let W=Zl(F.width,F.height,Q.format,Q.type);for(let ee of Q.layerUpdates){let Z=F.data.subarray(ee*W/F.data.BYTES_PER_ELEMENT,(ee+1)*W/F.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,R,0,0,ee,F.width,F.height,1,b,Z)}Q.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,R,0,0,0,F.width,F.height,Re.depth,b,F.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,R,V,F.width,F.height,Re.depth,0,F.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else w?U&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,R,0,0,0,F.width,F.height,Re.depth,b,k,F.data):t.texImage3D(n.TEXTURE_2D_ARRAY,R,V,F.width,F.height,Re.depth,0,b,k,F.data)}else{w&&T&&t.texStorage2D(n.TEXTURE_2D,y,V,O[0].width,O[0].height);for(let R=0,L=O.length;R<L;R++)F=O[R],Q.format!==ZA?b!==null?w?U&&t.compressedTexSubImage2D(n.TEXTURE_2D,R,0,0,F.width,F.height,b,F.data):t.compressedTexImage2D(n.TEXTURE_2D,R,V,F.width,F.height,0,F.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):w?U&&t.texSubImage2D(n.TEXTURE_2D,R,0,0,F.width,F.height,b,k,F.data):t.texImage2D(n.TEXTURE_2D,R,V,F.width,F.height,0,b,k,F.data)}else if(Q.isDataArrayTexture)if(w){if(T&&t.texStorage3D(n.TEXTURE_2D_ARRAY,y,V,Re.width,Re.height,Re.depth),U)if(Q.layerUpdates.size>0){let R=Zl(Re.width,Re.height,Q.format,Q.type);for(let L of Q.layerUpdates){let W=Re.data.subarray(L*R/Re.data.BYTES_PER_ELEMENT,(L+1)*R/Re.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,L,Re.width,Re.height,1,b,k,W)}Q.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Re.width,Re.height,Re.depth,b,k,Re.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,V,Re.width,Re.height,Re.depth,0,b,k,Re.data);else if(Q.isData3DTexture)w?(T&&t.texStorage3D(n.TEXTURE_3D,y,V,Re.width,Re.height,Re.depth),U&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Re.width,Re.height,Re.depth,b,k,Re.data)):t.texImage3D(n.TEXTURE_3D,0,V,Re.width,Re.height,Re.depth,0,b,k,Re.data);else if(Q.isFramebufferTexture){if(T)if(w)t.texStorage2D(n.TEXTURE_2D,y,V,Re.width,Re.height);else{let R=Re.width,L=Re.height;for(let W=0;W<y;W++)t.texImage2D(n.TEXTURE_2D,W,V,R,L,0,b,k,null),R>>=1,L>>=1}}else if(O.length>0){if(w&&T){let R=Ve(O[0]);t.texStorage2D(n.TEXTURE_2D,y,V,R.width,R.height)}for(let R=0,L=O.length;R<L;R++)F=O[R],w?U&&t.texSubImage2D(n.TEXTURE_2D,R,0,0,b,k,F):t.texImage2D(n.TEXTURE_2D,R,V,b,k,F);Q.generateMipmaps=!1}else if(w){if(T){let R=Ve(Re);t.texStorage2D(n.TEXTURE_2D,y,V,R.width,R.height)}U&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,b,k,Re)}else t.texImage2D(n.TEXTURE_2D,0,V,b,k,Re);g(Q)&&d(pe),$e.__version=Me.version,Q.onUpdate&&Q.onUpdate(Q)}D.__version=Q.version}function be(D,Q,Ae){if(Q.image.length!==6)return;let pe=dt(D,Q),Fe=Q.source;t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+Ae);let Me=A.get(Fe);if(Fe.version!==Me.__version||pe===!0){t.activeTexture(n.TEXTURE0+Ae);let $e=Rt.getPrimaries(Rt.workingColorSpace),Ne=Q.colorSpace===Bn?null:Rt.getPrimaries(Q.colorSpace),st=Q.colorSpace===Bn||$e===Ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,Q.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,Q.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let et=Q.isCompressedTexture||Q.image[0].isCompressedTexture,Re=Q.image[0]&&Q.image[0].isDataTexture,b=[];for(let L=0;L<6;L++)!et&&!Re?b[L]=M(Q.image[L],!0,i.maxCubemapSize):b[L]=Re?Q.image[L].image:Q.image[L],b[L]=ht(Q,b[L]);let k=b[0],V=s.convert(Q.format,Q.colorSpace),F=s.convert(Q.type),O=E(Q.internalFormat,V,F,Q.colorSpace),w=Q.isVideoTexture!==!0,T=Me.__version===void 0||pe===!0,U=Fe.dataReady,y=B(Q,k);mt(n.TEXTURE_CUBE_MAP,Q);let R;if(et){w&&T&&t.texStorage2D(n.TEXTURE_CUBE_MAP,y,O,k.width,k.height);for(let L=0;L<6;L++){R=b[L].mipmaps;for(let W=0;W<R.length;W++){let ee=R[W];Q.format!==ZA?V!==null?w?U&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,W,0,0,ee.width,ee.height,V,ee.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,W,O,ee.width,ee.height,0,ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):w?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,W,0,0,ee.width,ee.height,V,F,ee.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,W,O,ee.width,ee.height,0,V,F,ee.data)}}}else{if(R=Q.mipmaps,w&&T){R.length>0&&y++;let L=Ve(b[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,y,O,L.width,L.height)}for(let L=0;L<6;L++)if(Re){w?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,0,0,0,b[L].width,b[L].height,V,F,b[L].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,0,O,b[L].width,b[L].height,0,V,F,b[L].data);for(let W=0;W<R.length;W++){let Z=R[W].image[L].image;w?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,W+1,0,0,Z.width,Z.height,V,F,Z.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,W+1,O,Z.width,Z.height,0,V,F,Z.data)}}else{w?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,0,0,0,V,F,b[L]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,0,O,V,F,b[L]);for(let W=0;W<R.length;W++){let ee=R[W];w?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,W+1,0,0,V,F,ee.image[L]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,W+1,O,V,F,ee.image[L])}}}g(Q)&&d(n.TEXTURE_CUBE_MAP),Me.__version=Fe.version,Q.onUpdate&&Q.onUpdate(Q)}D.__version=Q.version}function Je(D,Q,Ae,pe,Fe,Me){let $e=s.convert(Ae.format,Ae.colorSpace),Ne=s.convert(Ae.type),st=E(Ae.internalFormat,$e,Ne,Ae.colorSpace),et=A.get(Q),Re=A.get(Ae);if(Re.__renderTarget=Q,!et.__hasExternalTextures){let b=Math.max(1,Q.width>>Me),k=Math.max(1,Q.height>>Me);Fe===n.TEXTURE_3D||Fe===n.TEXTURE_2D_ARRAY?t.texImage3D(Fe,Me,st,b,k,Q.depth,0,$e,Ne,null):t.texImage2D(Fe,Me,st,b,k,0,$e,Ne,null)}t.bindFramebuffer(n.FRAMEBUFFER,D),ge(Q)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,Fe,Re.__webglTexture,0,ye(Q)):(Fe===n.TEXTURE_2D||Fe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Fe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,pe,Fe,Re.__webglTexture,Me),t.bindFramebuffer(n.FRAMEBUFFER,null)}function rt(D,Q,Ae){if(n.bindRenderbuffer(n.RENDERBUFFER,D),Q.depthBuffer){let pe=Q.depthTexture,Fe=pe&&pe.isDepthTexture?pe.type:null,Me=m(Q.stencilBuffer,Fe),$e=Q.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ne=ye(Q);ge(Q)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ne,Me,Q.width,Q.height):Ae?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ne,Me,Q.width,Q.height):n.renderbufferStorage(n.RENDERBUFFER,Me,Q.width,Q.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,$e,n.RENDERBUFFER,D)}else{let pe=Q.textures;for(let Fe=0;Fe<pe.length;Fe++){let Me=pe[Fe],$e=s.convert(Me.format,Me.colorSpace),Ne=s.convert(Me.type),st=E(Me.internalFormat,$e,Ne,Me.colorSpace),et=ye(Q);Ae&&ge(Q)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,et,st,Q.width,Q.height):ge(Q)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,et,st,Q.width,Q.height):n.renderbufferStorage(n.RENDERBUFFER,st,Q.width,Q.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function tt(D,Q){if(Q&&Q.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,D),!(Q.depthTexture&&Q.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let pe=A.get(Q.depthTexture);pe.__renderTarget=Q,(!pe.__webglTexture||Q.depthTexture.image.width!==Q.width||Q.depthTexture.image.height!==Q.height)&&(Q.depthTexture.image.width=Q.width,Q.depthTexture.image.height=Q.height,Q.depthTexture.needsUpdate=!0),ce(Q.depthTexture,0);let Fe=pe.__webglTexture,Me=ye(Q);if(Q.depthTexture.format===$i)ge(Q)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Fe,0,Me):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Fe,0);else if(Q.depthTexture.format===hs)ge(Q)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Fe,0,Me):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Fe,0);else throw new Error("Unknown depthTexture format")}function wt(D){let Q=A.get(D),Ae=D.isWebGLCubeRenderTarget===!0;if(Q.__boundDepthTexture!==D.depthTexture){let pe=D.depthTexture;if(Q.__depthDisposeCallback&&Q.__depthDisposeCallback(),pe){let Fe=()=>{delete Q.__boundDepthTexture,delete Q.__depthDisposeCallback,pe.removeEventListener("dispose",Fe)};pe.addEventListener("dispose",Fe),Q.__depthDisposeCallback=Fe}Q.__boundDepthTexture=pe}if(D.depthTexture&&!Q.__autoAllocateDepthBuffer){if(Ae)throw new Error("target.depthTexture not supported in Cube render targets");let pe=D.texture.mipmaps;pe&&pe.length>0?tt(Q.__webglFramebuffer[0],D):tt(Q.__webglFramebuffer,D)}else if(Ae){Q.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(n.FRAMEBUFFER,Q.__webglFramebuffer[pe]),Q.__webglDepthbuffer[pe]===void 0)Q.__webglDepthbuffer[pe]=n.createRenderbuffer(),rt(Q.__webglDepthbuffer[pe],D,!1);else{let Fe=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=Q.__webglDepthbuffer[pe];n.bindRenderbuffer(n.RENDERBUFFER,Me),n.framebufferRenderbuffer(n.FRAMEBUFFER,Fe,n.RENDERBUFFER,Me)}}else{let pe=D.texture.mipmaps;if(pe&&pe.length>0?t.bindFramebuffer(n.FRAMEBUFFER,Q.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,Q.__webglFramebuffer),Q.__webglDepthbuffer===void 0)Q.__webglDepthbuffer=n.createRenderbuffer(),rt(Q.__webglDepthbuffer,D,!1);else{let Fe=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=Q.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Me),n.framebufferRenderbuffer(n.FRAMEBUFFER,Fe,n.RENDERBUFFER,Me)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Bt(D,Q,Ae){let pe=A.get(D);Q!==void 0&&Je(pe.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Ae!==void 0&&wt(D)}function P(D){let Q=D.texture,Ae=A.get(D),pe=A.get(Q);D.addEventListener("dispose",Y);let Fe=D.textures,Me=D.isWebGLCubeRenderTarget===!0,$e=Fe.length>1;if($e||(pe.__webglTexture===void 0&&(pe.__webglTexture=n.createTexture()),pe.__version=Q.version,r.memory.textures++),Me){Ae.__webglFramebuffer=[];for(let Ne=0;Ne<6;Ne++)if(Q.mipmaps&&Q.mipmaps.length>0){Ae.__webglFramebuffer[Ne]=[];for(let st=0;st<Q.mipmaps.length;st++)Ae.__webglFramebuffer[Ne][st]=n.createFramebuffer()}else Ae.__webglFramebuffer[Ne]=n.createFramebuffer()}else{if(Q.mipmaps&&Q.mipmaps.length>0){Ae.__webglFramebuffer=[];for(let Ne=0;Ne<Q.mipmaps.length;Ne++)Ae.__webglFramebuffer[Ne]=n.createFramebuffer()}else Ae.__webglFramebuffer=n.createFramebuffer();if($e)for(let Ne=0,st=Fe.length;Ne<st;Ne++){let et=A.get(Fe[Ne]);et.__webglTexture===void 0&&(et.__webglTexture=n.createTexture(),r.memory.textures++)}if(D.samples>0&&ge(D)===!1){Ae.__webglMultisampledFramebuffer=n.createFramebuffer(),Ae.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer);for(let Ne=0;Ne<Fe.length;Ne++){let st=Fe[Ne];Ae.__webglColorRenderbuffer[Ne]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Ae.__webglColorRenderbuffer[Ne]);let et=s.convert(st.format,st.colorSpace),Re=s.convert(st.type),b=E(st.internalFormat,et,Re,st.colorSpace,D.isXRRenderTarget===!0),k=ye(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,k,b,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.RENDERBUFFER,Ae.__webglColorRenderbuffer[Ne])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(Ae.__webglDepthRenderbuffer=n.createRenderbuffer(),rt(Ae.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Me){t.bindTexture(n.TEXTURE_CUBE_MAP,pe.__webglTexture),mt(n.TEXTURE_CUBE_MAP,Q);for(let Ne=0;Ne<6;Ne++)if(Q.mipmaps&&Q.mipmaps.length>0)for(let st=0;st<Q.mipmaps.length;st++)Je(Ae.__webglFramebuffer[Ne][st],D,Q,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,st);else Je(Ae.__webglFramebuffer[Ne],D,Q,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0);g(Q)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if($e){for(let Ne=0,st=Fe.length;Ne<st;Ne++){let et=Fe[Ne],Re=A.get(et),b=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(b=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(b,Re.__webglTexture),mt(b,et),Je(Ae.__webglFramebuffer,D,et,n.COLOR_ATTACHMENT0+Ne,b,0),g(et)&&d(b)}t.unbindTexture()}else{let Ne=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Ne=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ne,pe.__webglTexture),mt(Ne,Q),Q.mipmaps&&Q.mipmaps.length>0)for(let st=0;st<Q.mipmaps.length;st++)Je(Ae.__webglFramebuffer[st],D,Q,n.COLOR_ATTACHMENT0,Ne,st);else Je(Ae.__webglFramebuffer,D,Q,n.COLOR_ATTACHMENT0,Ne,0);g(Q)&&d(Ne),t.unbindTexture()}D.depthBuffer&&wt(D)}function _(D){let Q=D.textures;for(let Ae=0,pe=Q.length;Ae<pe;Ae++){let Fe=Q[Ae];if(g(Fe)){let Me=x(D),$e=A.get(Fe).__webglTexture;t.bindTexture(Me,$e),d(Me),t.unbindTexture()}}}let ie=[],re=[];function ue(D){if(D.samples>0){if(ge(D)===!1){let Q=D.textures,Ae=D.width,pe=D.height,Fe=n.COLOR_BUFFER_BIT,Me=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$e=A.get(D),Ne=Q.length>1;if(Ne)for(let et=0;et<Q.length;et++)t.bindFramebuffer(n.FRAMEBUFFER,$e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+et,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,$e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+et,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,$e.__webglMultisampledFramebuffer);let st=D.texture.mipmaps;st&&st.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,$e.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,$e.__webglFramebuffer);for(let et=0;et<Q.length;et++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(Fe|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(Fe|=n.STENCIL_BUFFER_BIT)),Ne){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,$e.__webglColorRenderbuffer[et]);let Re=A.get(Q[et]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Re,0)}n.blitFramebuffer(0,0,Ae,pe,0,0,Ae,pe,Fe,n.NEAREST),a===!0&&(ie.length=0,re.length=0,ie.push(n.COLOR_ATTACHMENT0+et),D.depthBuffer&&D.resolveDepthBuffer===!1&&(ie.push(Me),re.push(Me),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,re)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ie))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ne)for(let et=0;et<Q.length;et++){t.bindFramebuffer(n.FRAMEBUFFER,$e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+et,n.RENDERBUFFER,$e.__webglColorRenderbuffer[et]);let Re=A.get(Q[et]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,$e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+et,n.TEXTURE_2D,Re,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,$e.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&a){let Q=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Q])}}}function ye(D){return Math.min(i.maxSamples,D.samples)}function ge(D){let Q=A.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&Q.__useRenderToTexture!==!1}function ze(D){let Q=r.render.frame;c.get(D)!==Q&&(c.set(D,Q),D.update())}function ht(D,Q){let Ae=D.colorSpace,pe=D.format,Fe=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Ae!==fi&&Ae!==Bn&&(Rt.getTransfer(Ae)===Nt?(pe!==ZA||Fe!==rn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Ae)),Q}function Ve(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=ae,this.resetTextureUnits=te,this.setTexture2D=ce,this.setTexture2DArray=he,this.setTexture3D=Be,this.setTextureCube=me,this.rebindTextures=Bt,this.setupRenderTarget=P,this.updateRenderTargetMipmap=_,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=Je,this.useMultisampledRTT=ge}function c1(n,e){function t(A,i=Bn){let s,r=Rt.getTransfer(i);if(A===rn)return n.UNSIGNED_BYTE;if(A===Yo)return n.UNSIGNED_SHORT_4_4_4_4;if(A===Jo)return n.UNSIGNED_SHORT_5_5_5_1;if(A===zl)return n.UNSIGNED_INT_5_9_9_9_REV;if(A===Ll)return n.UNSIGNED_INT_10F_11F_11F_REV;if(A===Dl)return n.BYTE;if(A===Rl)return n.SHORT;if(A===fs)return n.UNSIGNED_SHORT;if(A===Wo)return n.INT;if(A===Zn)return n.UNSIGNED_INT;if(A===hn)return n.FLOAT;if(A===Kn)return n.HALF_FLOAT;if(A===Ul)return n.ALPHA;if(A===Nl)return n.RGB;if(A===ZA)return n.RGBA;if(A===$i)return n.DEPTH_COMPONENT;if(A===hs)return n.DEPTH_STENCIL;if(A===gr)return n.RED;if(A===ko)return n.RED_INTEGER;if(A===Xl)return n.RG;if(A===Ho)return n.RG_INTEGER;if(A===qo)return n.RGBA_INTEGER;if(A===pr||A===mr||A===Mr||A===wr)if(r===Nt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(A===pr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(A===mr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(A===Mr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(A===wr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(A===pr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(A===mr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(A===Mr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(A===wr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(A===Go||A===Zo||A===Ko||A===jo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(A===Go)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(A===Zo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(A===Ko)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(A===jo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(A===_o||A===$o||A===ea)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(A===_o||A===$o)return r===Nt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(A===ea)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(A===ta||A===Aa||A===na||A===ia||A===sa||A===ra||A===oa||A===aa||A===la||A===ca||A===fa||A===ua||A===ha||A===da)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(A===ta)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(A===Aa)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(A===na)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(A===ia)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(A===sa)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(A===ra)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(A===oa)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(A===aa)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(A===la)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(A===ca)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(A===fa)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(A===ua)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(A===ha)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(A===da)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(A===ga||A===pa||A===ma)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(A===ga)return r===Nt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(A===pa)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(A===ma)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(A===Ma||A===wa||A===Ea||A===Qa)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(A===Ma)return s.COMPRESSED_RED_RGTC1_EXT;if(A===wa)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(A===Ea)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(A===Qa)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return A===us?n.UNSIGNED_INT_24_8:n[A]!==void 0?n[A]:null}return{convert:t}}var f1=`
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

}`,ac=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let A=new Zs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=A}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,A=new _t({vertexShader:f1,fragmentShader:u1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Jt(new XA(20,20),A)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lc=class extends In{constructor(e,t){super();let A=this,i=null,s=1,r=null,o="local-floor",a=1,l=null,c=null,f=null,u=null,h=null,p=null,M=typeof XRWebGLBinding<"u",g=new ac,d={},x=t.getContextAttributes(),E=null,m=null,B=[],z=[],Y=new Le,H=null,I=new uA;I.viewport=new Xt;let S=new uA;S.viewport=new Xt;let X=[I,S],te=new Bo,ae=null,fe=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Ee){let be=B[Ee];return be===void 0&&(be=new is,B[Ee]=be),be.getTargetRaySpace()},this.getControllerGrip=function(Ee){let be=B[Ee];return be===void 0&&(be=new is,B[Ee]=be),be.getGripSpace()},this.getHand=function(Ee){let be=B[Ee];return be===void 0&&(be=new is,B[Ee]=be),be.getHandSpace()};function ce(Ee){let be=z.indexOf(Ee.inputSource);if(be===-1)return;let Je=B[be];Je!==void 0&&(Je.update(Ee.inputSource,Ee.frame,l||r),Je.dispatchEvent({type:Ee.type,data:Ee.inputSource}))}function he(){i.removeEventListener("select",ce),i.removeEventListener("selectstart",ce),i.removeEventListener("selectend",ce),i.removeEventListener("squeeze",ce),i.removeEventListener("squeezestart",ce),i.removeEventListener("squeezeend",ce),i.removeEventListener("end",he),i.removeEventListener("inputsourceschange",Be);for(let Ee=0;Ee<B.length;Ee++){let be=z[Ee];be!==null&&(z[Ee]=null,B[Ee].disconnect(be))}ae=null,fe=null,g.reset();for(let Ee in d)delete d[Ee];e.setRenderTarget(E),h=null,u=null,f=null,i=null,m=null,Mt.stop(),A.isPresenting=!1,e.setPixelRatio(H),e.setSize(Y.width,Y.height,!1),A.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Ee){s=Ee,A.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Ee){o=Ee,A.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(Ee){l=Ee},this.getBaseLayer=function(){return u!==null?u:h},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(i,t)),f},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Ee){if(i=Ee,i!==null){if(E=e.getRenderTarget(),i.addEventListener("select",ce),i.addEventListener("selectstart",ce),i.addEventListener("selectend",ce),i.addEventListener("squeeze",ce),i.addEventListener("squeezestart",ce),i.addEventListener("squeezeend",ce),i.addEventListener("end",he),i.addEventListener("inputsourceschange",Be),x.xrCompatible!==!0&&await t.makeXRCompatible(),H=e.getPixelRatio(),e.getSize(Y),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Je=null,rt=null,tt=null;x.depth&&(tt=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Je=x.stencil?hs:$i,rt=x.stencil?us:Zn);let wt={colorFormat:t.RGBA8,depthFormat:tt,scaleFactor:s};f=this.getBinding(),u=f.createProjectionLayer(wt),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),m=new CA(u.textureWidth,u.textureHeight,{format:ZA,type:rn,depthTexture:new ui(u.textureWidth,u.textureHeight,rt,void 0,void 0,void 0,void 0,void 0,void 0,Je),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let Je={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(i,t,Je),i.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),m=new CA(h.framebufferWidth,h.framebufferHeight,{format:ZA,type:rn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}m.isXRRenderTarget=!0,this.setFoveation(a),l=null,r=await i.requestReferenceSpace(o),Mt.setContext(i),Mt.start(),A.isPresenting=!0,A.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Be(Ee){for(let be=0;be<Ee.removed.length;be++){let Je=Ee.removed[be],rt=z.indexOf(Je);rt>=0&&(z[rt]=null,B[rt].disconnect(Je))}for(let be=0;be<Ee.added.length;be++){let Je=Ee.added[be],rt=z.indexOf(Je);if(rt===-1){for(let wt=0;wt<B.length;wt++)if(wt>=z.length){z.push(Je),rt=wt;break}else if(z[wt]===null){z[wt]=Je,rt=wt;break}if(rt===-1)break}let tt=B[rt];tt&&tt.connect(Je)}}let me=new J,Oe=new J;function Ge(Ee,be,Je){me.setFromMatrixPosition(be.matrixWorld),Oe.setFromMatrixPosition(Je.matrixWorld);let rt=me.distanceTo(Oe),tt=be.projectionMatrix.elements,wt=Je.projectionMatrix.elements,Bt=tt[14]/(tt[10]-1),P=tt[14]/(tt[10]+1),_=(tt[9]+1)/tt[5],ie=(tt[9]-1)/tt[5],re=(tt[8]-1)/tt[0],ue=(wt[8]+1)/wt[0],ye=Bt*re,ge=Bt*ue,ze=rt/(-re+ue),ht=ze*-re;if(be.matrixWorld.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.translateX(ht),Ee.translateZ(ze),Ee.matrixWorld.compose(Ee.position,Ee.quaternion,Ee.scale),Ee.matrixWorldInverse.copy(Ee.matrixWorld).invert(),tt[10]===-1)Ee.projectionMatrix.copy(be.projectionMatrix),Ee.projectionMatrixInverse.copy(be.projectionMatrixInverse);else{let Ve=Bt+ze,D=P+ze,Q=ye-ht,Ae=ge+(rt-ht),pe=_*P/D*Ve,Fe=ie*P/D*Ve;Ee.projectionMatrix.makePerspective(Q,Ae,pe,Fe,Ve,D),Ee.projectionMatrixInverse.copy(Ee.projectionMatrix).invert()}}function nt(Ee,be){be===null?Ee.matrixWorld.copy(Ee.matrix):Ee.matrixWorld.multiplyMatrices(be.matrixWorld,Ee.matrix),Ee.matrixWorldInverse.copy(Ee.matrixWorld).invert()}this.updateCamera=function(Ee){if(i===null)return;let be=Ee.near,Je=Ee.far;g.texture!==null&&(g.depthNear>0&&(be=g.depthNear),g.depthFar>0&&(Je=g.depthFar)),te.near=S.near=I.near=be,te.far=S.far=I.far=Je,(ae!==te.near||fe!==te.far)&&(i.updateRenderState({depthNear:te.near,depthFar:te.far}),ae=te.near,fe=te.far),te.layers.mask=Ee.layers.mask|6,I.layers.mask=te.layers.mask&3,S.layers.mask=te.layers.mask&5;let rt=Ee.parent,tt=te.cameras;nt(te,rt);for(let wt=0;wt<tt.length;wt++)nt(tt[wt],rt);tt.length===2?Ge(te,I,S):te.projectionMatrix.copy(I.projectionMatrix),mt(Ee,te,rt)};function mt(Ee,be,Je){Je===null?Ee.matrix.copy(be.matrixWorld):(Ee.matrix.copy(Je.matrixWorld),Ee.matrix.invert(),Ee.matrix.multiply(be.matrixWorld)),Ee.matrix.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.updateMatrixWorld(!0),Ee.projectionMatrix.copy(be.projectionMatrix),Ee.projectionMatrixInverse.copy(be.projectionMatrixInverse),Ee.isPerspectiveCamera&&(Ee.fov=es*2*Math.atan(1/Ee.projectionMatrix.elements[5]),Ee.zoom=1)}this.getCamera=function(){return te},this.getFoveation=function(){if(!(u===null&&h===null))return a},this.setFoveation=function(Ee){a=Ee,u!==null&&(u.fixedFoveation=Ee),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=Ee)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(te)},this.getCameraTexture=function(Ee){return d[Ee]};let dt=null;function Pt(Ee,be){if(c=be.getViewerPose(l||r),p=be,c!==null){let Je=c.views;h!==null&&(e.setRenderTargetFramebuffer(m,h.framebuffer),e.setRenderTarget(m));let rt=!1;Je.length!==te.cameras.length&&(te.cameras.length=0,rt=!0);for(let P=0;P<Je.length;P++){let _=Je[P],ie=null;if(h!==null)ie=h.getViewport(_);else{let ue=f.getViewSubImage(u,_);ie=ue.viewport,P===0&&(e.setRenderTargetTextures(m,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(m))}let re=X[P];re===void 0&&(re=new uA,re.layers.enable(P),re.viewport=new Xt,X[P]=re),re.matrix.fromArray(_.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(_.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(ie.x,ie.y,ie.width,ie.height),P===0&&(te.matrix.copy(re.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale)),rt===!0&&te.cameras.push(re)}let tt=i.enabledFeatures;if(tt&&tt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&M){f=A.getBinding();let P=f.getDepthInformation(Je[0]);P&&P.isValid&&P.texture&&g.init(P,i.renderState)}if(tt&&tt.includes("camera-access")&&M){e.state.unbindTexture(),f=A.getBinding();for(let P=0;P<Je.length;P++){let _=Je[P].camera;if(_){let ie=d[_];ie||(ie=new Zs,d[_]=ie);let re=f.getCameraImage(_);ie.sourceTexture=re}}}}for(let Je=0;Je<B.length;Je++){let rt=z[Je],tt=B[Je];rt!==null&&tt!==void 0&&tt.update(rt,be,l||r)}dt&&dt(Ee,be),be.detectedPlanes&&A.dispatchEvent({type:"planesdetected",data:be}),p=null}let Mt=new Bu;Mt.setAnimationLoop(Pt),this.setAnimationLoop=function(Ee){dt=Ee},this.dispose=function(){}}},yi=new nn,h1=new Wt;function d1(n,e){function t(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function A(g,d){d.color.getRGB(g.fogColor.value,kl(n)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function i(g,d,x,E,m){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(g,d):d.isMeshToonMaterial?(s(g,d),f(g,d)):d.isMeshPhongMaterial?(s(g,d),c(g,d)):d.isMeshStandardMaterial?(s(g,d),u(g,d),d.isMeshPhysicalMaterial&&h(g,d,m)):d.isMeshMatcapMaterial?(s(g,d),p(g,d)):d.isMeshDepthMaterial?s(g,d):d.isMeshDistanceMaterial?(s(g,d),M(g,d)):d.isMeshNormalMaterial?s(g,d):d.isLineBasicMaterial?(r(g,d),d.isLineDashedMaterial&&o(g,d)):d.isPointsMaterial?a(g,d,x,E):d.isSpriteMaterial?l(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,t(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===xA&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,t(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===xA&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,t(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,t(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let x=e.get(d),E=x.envMap,m=x.envMapRotation;E&&(g.envMap.value=E,yi.copy(m),yi.x*=-1,yi.y*=-1,yi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(yi.y*=-1,yi.z*=-1),g.envMapRotation.value.setFromMatrix4(h1.makeRotationFromEuler(yi)),g.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,g.aoMapTransform))}function r(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform))}function o(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function a(g,d,x,E){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*x,g.scale.value=E*.5,d.map&&(g.map.value=d.map,t(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function l(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function f(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function u(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function h(g,d,x){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===xA&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,d){d.matcap&&(g.matcap.value=d.matcap)}function M(g,d){let x=e.get(d).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:A,refreshMaterialUniforms:i}}function g1(n,e,t,A){let i={},s={},r=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function a(x,E){let m=E.program;A.uniformBlockBinding(x,m)}function l(x,E){let m=i[x.id];m===void 0&&(p(x),m=c(x),i[x.id]=m,x.addEventListener("dispose",g));let B=E.program;A.updateUBOMapping(x,B);let z=e.render.frame;s[x.id]!==z&&(u(x),s[x.id]=z)}function c(x){let E=f();x.__bindingPointIndex=E;let m=n.createBuffer(),B=x.__size,z=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,m),n.bufferData(n.UNIFORM_BUFFER,B,z),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,E,m),m}function f(){for(let x=0;x<o;x++)if(r.indexOf(x)===-1)return r.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){let E=i[x.id],m=x.uniforms,B=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let z=0,Y=m.length;z<Y;z++){let H=Array.isArray(m[z])?m[z]:[m[z]];for(let I=0,S=H.length;I<S;I++){let X=H[I];if(h(X,z,I,B)===!0){let te=X.__offset,ae=Array.isArray(X.value)?X.value:[X.value],fe=0;for(let ce=0;ce<ae.length;ce++){let he=ae[ce],Be=M(he);typeof he=="number"||typeof he=="boolean"?(X.__data[0]=he,n.bufferSubData(n.UNIFORM_BUFFER,te+fe,X.__data)):he.isMatrix3?(X.__data[0]=he.elements[0],X.__data[1]=he.elements[1],X.__data[2]=he.elements[2],X.__data[3]=0,X.__data[4]=he.elements[3],X.__data[5]=he.elements[4],X.__data[6]=he.elements[5],X.__data[7]=0,X.__data[8]=he.elements[6],X.__data[9]=he.elements[7],X.__data[10]=he.elements[8],X.__data[11]=0):(he.toArray(X.__data,fe),fe+=Be.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,te,X.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(x,E,m,B){let z=x.value,Y=E+"_"+m;if(B[Y]===void 0)return typeof z=="number"||typeof z=="boolean"?B[Y]=z:B[Y]=z.clone(),!0;{let H=B[Y];if(typeof z=="number"||typeof z=="boolean"){if(H!==z)return B[Y]=z,!0}else if(H.equals(z)===!1)return H.copy(z),!0}return!1}function p(x){let E=x.uniforms,m=0,B=16;for(let Y=0,H=E.length;Y<H;Y++){let I=Array.isArray(E[Y])?E[Y]:[E[Y]];for(let S=0,X=I.length;S<X;S++){let te=I[S],ae=Array.isArray(te.value)?te.value:[te.value];for(let fe=0,ce=ae.length;fe<ce;fe++){let he=ae[fe],Be=M(he),me=m%B,Oe=me%Be.boundary,Ge=me+Oe;m+=Oe,Ge!==0&&B-Ge<Be.storage&&(m+=B-Ge),te.__data=new Float32Array(Be.storage/Float32Array.BYTES_PER_ELEMENT),te.__offset=m,m+=Be.storage}}}let z=m%B;return z>0&&(m+=B-z),x.__size=m,x.__cache={},this}function M(x){let E={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(E.boundary=4,E.storage=4):x.isVector2?(E.boundary=8,E.storage=8):x.isVector3||x.isColor?(E.boundary=16,E.storage=12):x.isVector4?(E.boundary=16,E.storage=16):x.isMatrix3?(E.boundary=48,E.storage=48):x.isMatrix4?(E.boundary=64,E.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),E}function g(x){let E=x.target;E.removeEventListener("dispose",g);let m=r.indexOf(E.__bindingPointIndex);r.splice(m,1),n.deleteBuffer(i[E.id]),delete i[E.id],delete s[E.id]}function d(){for(let x in i)n.deleteBuffer(i[x]);r=[],i={},s={}}return{bind:a,update:l,dispose:d}}var ba=class{constructor(e={}){let{canvas:t=$f(),context:A=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let h;if(A!==null){if(typeof WebGLRenderingContext<"u"&&A instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=A.getContextAttributes().alpha}else h=r;let p=new Uint32Array(4),M=new Int32Array(4),g=null,d=null,x=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Cn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let m=this,B=!1;this._outputColorSpace=vA;let z=0,Y=0,H=null,I=-1,S=null,X=new Xt,te=new Xt,ae=null,fe=new bt(0),ce=0,he=t.width,Be=t.height,me=1,Oe=null,Ge=null,nt=new Xt(0,0,he,Be),mt=new Xt(0,0,he,Be),dt=!1,Pt=new ss,Mt=!1,Ee=!1,be=new Wt,Je=new J,rt=new Xt,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},wt=!1;function Bt(){return H===null?me:1}let P=A;function _(v,N){return t.getContext(v,N)}try{let v={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",U,!1),t.addEventListener("webglcontextrestored",y,!1),t.addEventListener("webglcontextcreationerror",R,!1),P===null){let N="webgl2";if(P=_(N,v),P===null)throw _(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let ie,re,ue,ye,ge,ze,ht,Ve,D,Q,Ae,pe,Fe,Me,$e,Ne,st,et,Re,b,k,V,F,O;function w(){ie=new D0(P),ie.init(),V=new c1(P,ie),re=new b0(P,ie,e,V),ue=new a1(P,ie),re.reversedDepthBuffer&&u&&ue.buffers.depth.setReversed(!0),ye=new L0(P),ge=new Zm,ze=new l1(P,ie,ue,ge,re,V,ye),ht=new P0(m),Ve=new F0(m),D=new Wd(P),F=new y0(P,D),Q=new R0(P,D,ye,F),Ae=new N0(P,Q,D,ye),Re=new U0(P,re,ze),Ne=new S0(ge),pe=new Gm(m,ht,Ve,ie,re,F,Ne),Fe=new d1(m,ge),Me=new jm,$e=new n1(ie),et=new x0(m,ht,Ve,ue,Ae,h,a),st=new r1(m,Ae,re),O=new g1(P,ye,re,ue),b=new I0(P,ie,ye),k=new z0(P,ie,ye),ye.programs=pe.programs,m.capabilities=re,m.extensions=ie,m.properties=ge,m.renderLists=Me,m.shadowMap=st,m.state=ue,m.info=ye}w();let T=new lc(m,P);this.xr=T,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let v=ie.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=ie.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(v){v!==void 0&&(me=v,this.setSize(he,Be,!1))},this.getSize=function(v){return v.set(he,Be)},this.setSize=function(v,N,G=!0){if(T.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}he=v,Be=N,t.width=Math.floor(v*me),t.height=Math.floor(N*me),G===!0&&(t.style.width=v+"px",t.style.height=N+"px"),this.setViewport(0,0,v,N)},this.getDrawingBufferSize=function(v){return v.set(he*me,Be*me).floor()},this.setDrawingBufferSize=function(v,N,G){he=v,Be=N,me=G,t.width=Math.floor(v*G),t.height=Math.floor(N*G),this.setViewport(0,0,v,N)},this.getCurrentViewport=function(v){return v.copy(X)},this.getViewport=function(v){return v.copy(nt)},this.setViewport=function(v,N,G,K){v.isVector4?nt.set(v.x,v.y,v.z,v.w):nt.set(v,N,G,K),ue.viewport(X.copy(nt).multiplyScalar(me).round())},this.getScissor=function(v){return v.copy(mt)},this.setScissor=function(v,N,G,K){v.isVector4?mt.set(v.x,v.y,v.z,v.w):mt.set(v,N,G,K),ue.scissor(te.copy(mt).multiplyScalar(me).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(v){ue.setScissorTest(dt=v)},this.setOpaqueSort=function(v){Oe=v},this.setTransparentSort=function(v){Ge=v},this.getClearColor=function(v){return v.copy(et.getClearColor())},this.setClearColor=function(){et.setClearColor(...arguments)},this.getClearAlpha=function(){return et.getClearAlpha()},this.setClearAlpha=function(){et.setClearAlpha(...arguments)},this.clear=function(v=!0,N=!0,G=!0){let K=0;if(v){let q=!1;if(H!==null){let oe=H.texture.format;q=oe===qo||oe===Ho||oe===ko}if(q){let oe=H.texture.type,ve=oe===rn||oe===Zn||oe===fs||oe===us||oe===Yo||oe===Jo,Xe=et.getClearColor(),we=et.getClearAlpha(),je=Xe.r,at=Xe.g,Ie=Xe.b;ve?(p[0]=je,p[1]=at,p[2]=Ie,p[3]=we,P.clearBufferuiv(P.COLOR,0,p)):(M[0]=je,M[1]=at,M[2]=Ie,M[3]=we,P.clearBufferiv(P.COLOR,0,M))}else K|=P.COLOR_BUFFER_BIT}N&&(K|=P.DEPTH_BUFFER_BIT),G&&(K|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",U,!1),t.removeEventListener("webglcontextrestored",y,!1),t.removeEventListener("webglcontextcreationerror",R,!1),et.dispose(),Me.dispose(),$e.dispose(),ge.dispose(),ht.dispose(),Ve.dispose(),Ae.dispose(),F.dispose(),O.dispose(),pe.dispose(),T.dispose(),T.removeEventListener("sessionstart",ne),T.removeEventListener("sessionend",de),Qe.stop()};function U(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),B=!0}function y(){console.log("THREE.WebGLRenderer: Context Restored."),B=!1;let v=ye.autoReset,N=st.enabled,G=st.autoUpdate,K=st.needsUpdate,q=st.type;w(),ye.autoReset=v,st.enabled=N,st.autoUpdate=G,st.needsUpdate=K,st.type=q}function R(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function L(v){let N=v.target;N.removeEventListener("dispose",L),W(N)}function W(v){ee(v),ge.remove(v)}function ee(v){let N=ge.get(v).programs;N!==void 0&&(N.forEach(function(G){pe.releaseProgram(G)}),v.isShaderMaterial&&pe.releaseShaderCache(v))}this.renderBufferDirect=function(v,N,G,K,q,oe){N===null&&(N=tt);let ve=q.isMesh&&q.matrixWorld.determinant()<0,Xe=qe(v,N,G,K,q);ue.setMaterial(K,ve);let we=G.index,je=1;if(K.wireframe===!0){if(we=Q.getWireframeAttribute(G),we===void 0)return;je=2}let at=G.drawRange,Ie=G.attributes.position,He=at.start*je,gt=(at.start+at.count)*je;oe!==null&&(He=Math.max(He,oe.start*je),gt=Math.min(gt,(oe.start+oe.count)*je)),we!==null?(He=Math.max(He,0),gt=Math.min(gt,we.count)):Ie!=null&&(He=Math.max(He,0),gt=Math.min(gt,Ie.count));let Tt=gt-He;if(Tt<0||Tt===1/0)return;F.setup(q,K,Xe,G,we);let Et,vt=b;if(we!==null&&(Et=D.get(we),vt=k,vt.setIndex(Et)),q.isMesh)K.wireframe===!0?(ue.setLineWidth(K.wireframeLinewidth*Bt()),vt.setMode(P.LINES)):vt.setMode(P.TRIANGLES);else if(q.isLine){let lt=K.linewidth;lt===void 0&&(lt=1),ue.setLineWidth(lt*Bt()),q.isLineSegments?vt.setMode(P.LINES):q.isLineLoop?vt.setMode(P.LINE_LOOP):vt.setMode(P.LINE_STRIP)}else q.isPoints?vt.setMode(P.POINTS):q.isSprite&&vt.setMode(P.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)ts("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),vt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(ie.get("WEBGL_multi_draw"))vt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let lt=q._multiDrawStarts,zt=q._multiDrawCounts,Dt=q._multiDrawCount,wA=we?D.get(we).bytesPerElement:1,Ui=ge.get(K).currentProgram.getUniforms();for(let DA=0;DA<Dt;DA++)Ui.setValue(P,"_gl_DrawID",DA),vt.render(lt[DA]/wA,zt[DA])}else if(q.isInstancedMesh)vt.renderInstances(He,Tt,q.count);else if(G.isInstancedBufferGeometry){let lt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,zt=Math.min(G.instanceCount,lt);vt.renderInstances(He,Tt,zt)}else vt.render(He,Tt)};function Z(v,N,G){v.transparent===!0&&v.side===GA&&v.forceSinglePass===!1?(v.side=xA,v.needsUpdate=!0,De(v,N,G),v.side=yn,v.needsUpdate=!0,De(v,N,G),v.side=GA):De(v,N,G)}this.compile=function(v,N,G=null){G===null&&(G=v),d=$e.get(G),d.init(N),E.push(d),G.traverseVisible(function(q){q.isLight&&q.layers.test(N.layers)&&(d.pushLight(q),q.castShadow&&d.pushShadow(q))}),v!==G&&v.traverseVisible(function(q){q.isLight&&q.layers.test(N.layers)&&(d.pushLight(q),q.castShadow&&d.pushShadow(q))}),d.setupLights();let K=new Set;return v.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let oe=q.material;if(oe)if(Array.isArray(oe))for(let ve=0;ve<oe.length;ve++){let Xe=oe[ve];Z(Xe,G,q),K.add(Xe)}else Z(oe,G,q),K.add(oe)}),d=E.pop(),K},this.compileAsync=function(v,N,G=null){let K=this.compile(v,N,G);return new Promise(q=>{function oe(){if(K.forEach(function(ve){ge.get(ve).currentProgram.isReady()&&K.delete(ve)}),K.size===0){q(v);return}setTimeout(oe,10)}ie.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let C=null;function j(v){C&&C(v)}function ne(){Qe.stop()}function de(){Qe.start()}let Qe=new Bu;Qe.setAnimationLoop(j),typeof self<"u"&&Qe.setContext(self),this.setAnimationLoop=function(v){C=v,T.setAnimationLoop(v),v===null?Qe.stop():Qe.start()},T.addEventListener("sessionstart",ne),T.addEventListener("sessionend",de),this.render=function(v,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),T.enabled===!0&&T.isPresenting===!0&&(T.cameraAutoUpdate===!0&&T.updateCamera(N),N=T.getCamera()),v.isScene===!0&&v.onBeforeRender(m,v,N,H),d=$e.get(v,E.length),d.init(N),E.push(d),be.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Pt.setFromProjectionMatrix(be,An,N.reversedDepth),Ee=this.localClippingEnabled,Mt=Ne.init(this.clippingPlanes,Ee),g=Me.get(v,x.length),g.init(),x.push(g),T.enabled===!0&&T.isPresenting===!0){let oe=m.xr.getDepthSensingMesh();oe!==null&&Te(oe,N,-1/0,m.sortObjects)}Te(v,N,0,m.sortObjects),g.finish(),m.sortObjects===!0&&g.sort(Oe,Ge),wt=T.enabled===!1||T.isPresenting===!1||T.hasDepthSensing()===!1,wt&&et.addToRenderList(g,v),this.info.render.frame++,Mt===!0&&Ne.beginShadows();let G=d.state.shadowsArray;st.render(G,v,N),Mt===!0&&Ne.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=g.opaque,q=g.transmissive;if(d.setupLights(),N.isArrayCamera){let oe=N.cameras;if(q.length>0)for(let ve=0,Xe=oe.length;ve<Xe;ve++){let we=oe[ve];pt(K,q,v,we)}wt&&et.render(v);for(let ve=0,Xe=oe.length;ve<Xe;ve++){let we=oe[ve];We(g,v,we,we.viewport)}}else q.length>0&&pt(K,q,v,N),wt&&et.render(v),We(g,v,N);H!==null&&Y===0&&(ze.updateMultisampleRenderTarget(H),ze.updateRenderTargetMipmap(H)),v.isScene===!0&&v.onAfterRender(m,v,N),F.resetDefaultState(),I=-1,S=null,E.pop(),E.length>0?(d=E[E.length-1],Mt===!0&&Ne.setGlobalState(m.clippingPlanes,d.state.camera)):d=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function Te(v,N,G,K){if(v.visible===!1)return;if(v.layers.test(N.layers)){if(v.isGroup)G=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(N);else if(v.isLight)d.pushLight(v),v.castShadow&&d.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||Pt.intersectsSprite(v)){K&&rt.setFromMatrixPosition(v.matrixWorld).applyMatrix4(be);let ve=Ae.update(v),Xe=v.material;Xe.visible&&g.push(v,ve,Xe,G,rt.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||Pt.intersectsObject(v))){let ve=Ae.update(v),Xe=v.material;if(K&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),rt.copy(v.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),rt.copy(ve.boundingSphere.center)),rt.applyMatrix4(v.matrixWorld).applyMatrix4(be)),Array.isArray(Xe)){let we=ve.groups;for(let je=0,at=we.length;je<at;je++){let Ie=we[je],He=Xe[Ie.materialIndex];He&&He.visible&&g.push(v,ve,He,G,rt.z,Ie)}}else Xe.visible&&g.push(v,ve,Xe,G,rt.z,null)}}let oe=v.children;for(let ve=0,Xe=oe.length;ve<Xe;ve++)Te(oe[ve],N,G,K)}function We(v,N,G,K){let q=v.opaque,oe=v.transmissive,ve=v.transparent;d.setupLightsView(G),Mt===!0&&Ne.setGlobalState(m.clippingPlanes,G),K&&ue.viewport(X.copy(K)),q.length>0&&se(q,N,G),oe.length>0&&se(oe,N,G),ve.length>0&&se(ve,N,G),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function pt(v,N,G,K){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[K.id]===void 0&&(d.state.transmissionRenderTarget[K.id]=new CA(1,1,{generateMipmaps:!0,type:ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float")?Kn:rn,minFilter:Gn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Rt.workingColorSpace}));let oe=d.state.transmissionRenderTarget[K.id],ve=K.viewport||X;oe.setSize(ve.z*m.transmissionResolutionScale,ve.w*m.transmissionResolutionScale);let Xe=m.getRenderTarget(),we=m.getActiveCubeFace(),je=m.getActiveMipmapLevel();m.setRenderTarget(oe),m.getClearColor(fe),ce=m.getClearAlpha(),ce<1&&m.setClearColor(16777215,.5),m.clear(),wt&&et.render(G);let at=m.toneMapping;m.toneMapping=Cn;let Ie=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),d.setupLightsView(K),Mt===!0&&Ne.setGlobalState(m.clippingPlanes,K),se(v,G,K),ze.updateMultisampleRenderTarget(oe),ze.updateRenderTargetMipmap(oe),ie.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let gt=0,Tt=N.length;gt<Tt;gt++){let Et=N[gt],vt=Et.object,lt=Et.geometry,zt=Et.material,Dt=Et.group;if(zt.side===GA&&vt.layers.test(K.layers)){let wA=zt.side;zt.side=xA,zt.needsUpdate=!0,Pe(vt,G,K,lt,zt,Dt),zt.side=wA,zt.needsUpdate=!0,He=!0}}He===!0&&(ze.updateMultisampleRenderTarget(oe),ze.updateRenderTargetMipmap(oe))}m.setRenderTarget(Xe,we,je),m.setClearColor(fe,ce),Ie!==void 0&&(K.viewport=Ie),m.toneMapping=at}function se(v,N,G){let K=N.isScene===!0?N.overrideMaterial:null;for(let q=0,oe=v.length;q<oe;q++){let ve=v[q],Xe=ve.object,we=ve.geometry,je=ve.group,at=ve.material;at.allowOverride===!0&&K!==null&&(at=K),Xe.layers.test(G.layers)&&Pe(Xe,N,G,we,at,je)}}function Pe(v,N,G,K,q,oe){v.onBeforeRender(m,N,G,K,q,oe),v.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),q.onBeforeRender(m,N,G,K,v,oe),q.transparent===!0&&q.side===GA&&q.forceSinglePass===!1?(q.side=xA,q.needsUpdate=!0,m.renderBufferDirect(G,N,K,q,v,oe),q.side=yn,q.needsUpdate=!0,m.renderBufferDirect(G,N,K,q,v,oe),q.side=GA):m.renderBufferDirect(G,N,K,q,v,oe),v.onAfterRender(m,N,G,K,q,oe)}function De(v,N,G){N.isScene!==!0&&(N=tt);let K=ge.get(v),q=d.state.lights,oe=d.state.shadowsArray,ve=q.state.version,Xe=pe.getParameters(v,q.state,oe,N,G),we=pe.getProgramCacheKey(Xe),je=K.programs;K.environment=v.isMeshStandardMaterial?N.environment:null,K.fog=N.fog,K.envMap=(v.isMeshStandardMaterial?Ve:ht).get(v.envMap||K.environment),K.envMapRotation=K.environment!==null&&v.envMap===null?N.environmentRotation:v.envMapRotation,je===void 0&&(v.addEventListener("dispose",L),je=new Map,K.programs=je);let at=je.get(we);if(at!==void 0){if(K.currentProgram===at&&K.lightsStateVersion===ve)return xe(v,Xe),at}else Xe.uniforms=pe.getUniforms(v),v.onBeforeCompile(Xe,m),at=pe.acquireProgram(Xe,we),je.set(we,at),K.uniforms=Xe.uniforms;let Ie=K.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Ie.clippingPlanes=Ne.uniform),xe(v,Xe),K.needsLights=ct(v),K.lightsStateVersion=ve,K.needsLights&&(Ie.ambientLightColor.value=q.state.ambient,Ie.lightProbe.value=q.state.probe,Ie.directionalLights.value=q.state.directional,Ie.directionalLightShadows.value=q.state.directionalShadow,Ie.spotLights.value=q.state.spot,Ie.spotLightShadows.value=q.state.spotShadow,Ie.rectAreaLights.value=q.state.rectArea,Ie.ltc_1.value=q.state.rectAreaLTC1,Ie.ltc_2.value=q.state.rectAreaLTC2,Ie.pointLights.value=q.state.point,Ie.pointLightShadows.value=q.state.pointShadow,Ie.hemisphereLights.value=q.state.hemi,Ie.directionalShadowMap.value=q.state.directionalShadowMap,Ie.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ie.spotShadowMap.value=q.state.spotShadowMap,Ie.spotLightMatrix.value=q.state.spotLightMatrix,Ie.spotLightMap.value=q.state.spotLightMap,Ie.pointShadowMap.value=q.state.pointShadowMap,Ie.pointShadowMatrix.value=q.state.pointShadowMatrix),K.currentProgram=at,K.uniformsList=null,at}function Se(v){if(v.uniformsList===null){let N=v.currentProgram.getUniforms();v.uniformsList=ps.seqWithValue(N.seq,v.uniforms)}return v.uniformsList}function xe(v,N){let G=ge.get(v);G.outputColorSpace=N.outputColorSpace,G.batching=N.batching,G.batchingColor=N.batchingColor,G.instancing=N.instancing,G.instancingColor=N.instancingColor,G.instancingMorph=N.instancingMorph,G.skinning=N.skinning,G.morphTargets=N.morphTargets,G.morphNormals=N.morphNormals,G.morphColors=N.morphColors,G.morphTargetsCount=N.morphTargetsCount,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas,G.vertexTangents=N.vertexTangents,G.toneMapping=N.toneMapping}function qe(v,N,G,K,q){N.isScene!==!0&&(N=tt),ze.resetTextureUnits();let oe=N.fog,ve=K.isMeshStandardMaterial?N.environment:null,Xe=H===null?m.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:fi,we=(K.isMeshStandardMaterial?Ve:ht).get(K.envMap||ve),je=K.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,at=!!G.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Ie=!!G.morphAttributes.position,He=!!G.morphAttributes.normal,gt=!!G.morphAttributes.color,Tt=Cn;K.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Tt=m.toneMapping);let Et=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,vt=Et!==void 0?Et.length:0,lt=ge.get(K),zt=d.state.lights;if(Mt===!0&&(Ee===!0||v!==S)){let EA=v===S&&K.id===I;Ne.setState(K,v,EA)}let Dt=!1;K.version===lt.__version?(lt.needsLights&&lt.lightsStateVersion!==zt.state.version||lt.outputColorSpace!==Xe||q.isBatchedMesh&&lt.batching===!1||!q.isBatchedMesh&&lt.batching===!0||q.isBatchedMesh&&lt.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&lt.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&lt.instancing===!1||!q.isInstancedMesh&&lt.instancing===!0||q.isSkinnedMesh&&lt.skinning===!1||!q.isSkinnedMesh&&lt.skinning===!0||q.isInstancedMesh&&lt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&lt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&lt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&lt.instancingMorph===!1&&q.morphTexture!==null||lt.envMap!==we||K.fog===!0&&lt.fog!==oe||lt.numClippingPlanes!==void 0&&(lt.numClippingPlanes!==Ne.numPlanes||lt.numIntersection!==Ne.numIntersection)||lt.vertexAlphas!==je||lt.vertexTangents!==at||lt.morphTargets!==Ie||lt.morphNormals!==He||lt.morphColors!==gt||lt.toneMapping!==Tt||lt.morphTargetsCount!==vt)&&(Dt=!0):(Dt=!0,lt.__version=K.version);let wA=lt.currentProgram;Dt===!0&&(wA=De(K,N,q));let Ui=!1,DA=!1,Ps=!1,qt=wA.getUniforms(),WA=lt.uniforms;if(ue.useProgram(wA.program)&&(Ui=!0,DA=!0,Ps=!0),K.id!==I&&(I=K.id,DA=!0),Ui||S!==v){ue.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),qt.setValue(P,"projectionMatrix",v.projectionMatrix),qt.setValue(P,"viewMatrix",v.matrixWorldInverse);let bA=qt.map.cameraPosition;bA!==void 0&&bA.setValue(P,Je.setFromMatrixPosition(v.matrixWorld)),re.logarithmicDepthBuffer&&qt.setValue(P,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&qt.setValue(P,"isOrthographic",v.isOrthographicCamera===!0),S!==v&&(S=v,DA=!0,Ps=!0)}if(q.isSkinnedMesh){qt.setOptional(P,q,"bindMatrix"),qt.setOptional(P,q,"bindMatrixInverse");let EA=q.skeleton;EA&&(EA.boneTexture===null&&EA.computeBoneTexture(),qt.setValue(P,"boneTexture",EA.boneTexture,ze))}q.isBatchedMesh&&(qt.setOptional(P,q,"batchingTexture"),qt.setValue(P,"batchingTexture",q._matricesTexture,ze),qt.setOptional(P,q,"batchingIdTexture"),qt.setValue(P,"batchingIdTexture",q._indirectTexture,ze),qt.setOptional(P,q,"batchingColorTexture"),q._colorsTexture!==null&&qt.setValue(P,"batchingColorTexture",q._colorsTexture,ze));let YA=G.morphAttributes;if((YA.position!==void 0||YA.normal!==void 0||YA.color!==void 0)&&Re.update(q,G,wA),(DA||lt.receiveShadow!==q.receiveShadow)&&(lt.receiveShadow=q.receiveShadow,qt.setValue(P,"receiveShadow",q.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(WA.envMap.value=we,WA.flipEnvMap.value=we.isCubeTexture&&we.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&N.environment!==null&&(WA.envMapIntensity.value=N.environmentIntensity),DA&&(qt.setValue(P,"toneMappingExposure",m.toneMappingExposure),lt.needsLights&&Ue(WA,Ps),oe&&K.fog===!0&&Fe.refreshFogUniforms(WA,oe),Fe.refreshMaterialUniforms(WA,K,me,Be,d.state.transmissionRenderTarget[v.id]),ps.upload(P,Se(lt),WA,ze)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(ps.upload(P,Se(lt),WA,ze),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&qt.setValue(P,"center",q.center),qt.setValue(P,"modelViewMatrix",q.modelViewMatrix),qt.setValue(P,"normalMatrix",q.normalMatrix),qt.setValue(P,"modelMatrix",q.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let EA=K.uniformsGroups;for(let bA=0,Wa=EA.length;bA<Wa;bA++){let $n=EA[bA];O.update($n,wA),O.bind($n,wA)}}return wA}function Ue(v,N){v.ambientLightColor.needsUpdate=N,v.lightProbe.needsUpdate=N,v.directionalLights.needsUpdate=N,v.directionalLightShadows.needsUpdate=N,v.pointLights.needsUpdate=N,v.pointLightShadows.needsUpdate=N,v.spotLights.needsUpdate=N,v.spotLightShadows.needsUpdate=N,v.rectAreaLights.needsUpdate=N,v.hemisphereLights.needsUpdate=N}function ct(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(v,N,G){let K=ge.get(v);K.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),ge.get(v.texture).__webglTexture=N,ge.get(v.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:G,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,N){let G=ge.get(v);G.__webglFramebuffer=N,G.__useDefaultFramebuffer=N===void 0};let ot=P.createFramebuffer();this.setRenderTarget=function(v,N=0,G=0){H=v,z=N,Y=G;let K=!0,q=null,oe=!1,ve=!1;if(v){let we=ge.get(v);if(we.__useDefaultFramebuffer!==void 0)ue.bindFramebuffer(P.FRAMEBUFFER,null),K=!1;else if(we.__webglFramebuffer===void 0)ze.setupRenderTarget(v);else if(we.__hasExternalTextures)ze.rebindTextures(v,ge.get(v.texture).__webglTexture,ge.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Ie=v.depthTexture;if(we.__boundDepthTexture!==Ie){if(Ie!==null&&ge.has(Ie)&&(v.width!==Ie.image.width||v.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(v)}}let je=v.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(ve=!0);let at=ge.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(at[N])?q=at[N][G]:q=at[N],oe=!0):v.samples>0&&ze.useMultisampledRTT(v)===!1?q=ge.get(v).__webglMultisampledFramebuffer:Array.isArray(at)?q=at[G]:q=at,X.copy(v.viewport),te.copy(v.scissor),ae=v.scissorTest}else X.copy(nt).multiplyScalar(me).floor(),te.copy(mt).multiplyScalar(me).floor(),ae=dt;if(G!==0&&(q=ot),ue.bindFramebuffer(P.FRAMEBUFFER,q)&&K&&ue.drawBuffers(v,q),ue.viewport(X),ue.scissor(te),ue.setScissorTest(ae),oe){let we=ge.get(v.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+N,we.__webglTexture,G)}else if(ve){let we=N;for(let je=0;je<v.textures.length;je++){let at=ge.get(v.textures[je]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+je,at.__webglTexture,G,we)}}else if(v!==null&&G!==0){let we=ge.get(v.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,we.__webglTexture,G)}I=-1},this.readRenderTargetPixels=function(v,N,G,K,q,oe,ve,Xe=0){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=ge.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ve!==void 0&&(we=we[ve]),we){ue.bindFramebuffer(P.FRAMEBUFFER,we);try{let je=v.textures[Xe],at=je.format,Ie=je.type;if(!re.textureFormatReadable(at)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!re.textureTypeReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=v.width-K&&G>=0&&G<=v.height-q&&(v.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Xe),P.readPixels(N,G,K,q,V.convert(at),V.convert(Ie),oe))}finally{let je=H!==null?ge.get(H).__webglFramebuffer:null;ue.bindFramebuffer(P.FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(v,N,G,K,q,oe,ve,Xe=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=ge.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ve!==void 0&&(we=we[ve]),we)if(N>=0&&N<=v.width-K&&G>=0&&G<=v.height-q){ue.bindFramebuffer(P.FRAMEBUFFER,we);let je=v.textures[Xe],at=je.format,Ie=je.type;if(!re.textureFormatReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!re.textureTypeReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let He=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,He),P.bufferData(P.PIXEL_PACK_BUFFER,oe.byteLength,P.STREAM_READ),v.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Xe),P.readPixels(N,G,K,q,V.convert(at),V.convert(Ie),0);let gt=H!==null?ge.get(H).__webglFramebuffer:null;ue.bindFramebuffer(P.FRAMEBUFFER,gt);let Tt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await eu(P,Tt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,He),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,oe),P.deleteBuffer(He),P.deleteSync(Tt),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,N=null,G=0){let K=Math.pow(2,-G),q=Math.floor(v.image.width*K),oe=Math.floor(v.image.height*K),ve=N!==null?N.x:0,Xe=N!==null?N.y:0;ze.setTexture2D(v,0),P.copyTexSubImage2D(P.TEXTURE_2D,G,0,0,ve,Xe,q,oe),ue.unbindTexture()};let At=P.createFramebuffer(),ut=P.createFramebuffer();this.copyTextureToTexture=function(v,N,G=null,K=null,q=0,oe=null){oe===null&&(q!==0?(ts("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),oe=q,q=0):oe=0);let ve,Xe,we,je,at,Ie,He,gt,Tt,Et=v.isCompressedTexture?v.mipmaps[oe]:v.image;if(G!==null)ve=G.max.x-G.min.x,Xe=G.max.y-G.min.y,we=G.isBox3?G.max.z-G.min.z:1,je=G.min.x,at=G.min.y,Ie=G.isBox3?G.min.z:0;else{let YA=Math.pow(2,-q);ve=Math.floor(Et.width*YA),Xe=Math.floor(Et.height*YA),v.isDataArrayTexture?we=Et.depth:v.isData3DTexture?we=Math.floor(Et.depth*YA):we=1,je=0,at=0,Ie=0}K!==null?(He=K.x,gt=K.y,Tt=K.z):(He=0,gt=0,Tt=0);let vt=V.convert(N.format),lt=V.convert(N.type),zt;N.isData3DTexture?(ze.setTexture3D(N,0),zt=P.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(ze.setTexture2DArray(N,0),zt=P.TEXTURE_2D_ARRAY):(ze.setTexture2D(N,0),zt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,N.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,N.unpackAlignment);let Dt=P.getParameter(P.UNPACK_ROW_LENGTH),wA=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Ui=P.getParameter(P.UNPACK_SKIP_PIXELS),DA=P.getParameter(P.UNPACK_SKIP_ROWS),Ps=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Et.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Et.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,je),P.pixelStorei(P.UNPACK_SKIP_ROWS,at),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ie);let qt=v.isDataArrayTexture||v.isData3DTexture,WA=N.isDataArrayTexture||N.isData3DTexture;if(v.isDepthTexture){let YA=ge.get(v),EA=ge.get(N),bA=ge.get(YA.__renderTarget),Wa=ge.get(EA.__renderTarget);ue.bindFramebuffer(P.READ_FRAMEBUFFER,bA.__webglFramebuffer),ue.bindFramebuffer(P.DRAW_FRAMEBUFFER,Wa.__webglFramebuffer);for(let $n=0;$n<we;$n++)qt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ge.get(v).__webglTexture,q,Ie+$n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ge.get(N).__webglTexture,oe,Tt+$n)),P.blitFramebuffer(je,at,ve,Xe,He,gt,ve,Xe,P.DEPTH_BUFFER_BIT,P.NEAREST);ue.bindFramebuffer(P.READ_FRAMEBUFFER,null),ue.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(q!==0||v.isRenderTargetTexture||ge.has(v)){let YA=ge.get(v),EA=ge.get(N);ue.bindFramebuffer(P.READ_FRAMEBUFFER,At),ue.bindFramebuffer(P.DRAW_FRAMEBUFFER,ut);for(let bA=0;bA<we;bA++)qt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,YA.__webglTexture,q,Ie+bA):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,YA.__webglTexture,q),WA?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,EA.__webglTexture,oe,Tt+bA):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,EA.__webglTexture,oe),q!==0?P.blitFramebuffer(je,at,ve,Xe,He,gt,ve,Xe,P.COLOR_BUFFER_BIT,P.NEAREST):WA?P.copyTexSubImage3D(zt,oe,He,gt,Tt+bA,je,at,ve,Xe):P.copyTexSubImage2D(zt,oe,He,gt,je,at,ve,Xe);ue.bindFramebuffer(P.READ_FRAMEBUFFER,null),ue.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else WA?v.isDataTexture||v.isData3DTexture?P.texSubImage3D(zt,oe,He,gt,Tt,ve,Xe,we,vt,lt,Et.data):N.isCompressedArrayTexture?P.compressedTexSubImage3D(zt,oe,He,gt,Tt,ve,Xe,we,vt,Et.data):P.texSubImage3D(zt,oe,He,gt,Tt,ve,Xe,we,vt,lt,Et):v.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,oe,He,gt,ve,Xe,vt,lt,Et.data):v.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,oe,He,gt,Et.width,Et.height,vt,Et.data):P.texSubImage2D(P.TEXTURE_2D,oe,He,gt,ve,Xe,vt,lt,Et);P.pixelStorei(P.UNPACK_ROW_LENGTH,Dt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,wA),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ui),P.pixelStorei(P.UNPACK_SKIP_ROWS,DA),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ps),oe===0&&N.generateMipmaps&&P.generateMipmap(zt),ue.unbindTexture()},this.initRenderTarget=function(v){ge.get(v).__webglFramebuffer===void 0&&ze.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?ze.setTextureCube(v,0):v.isData3DTexture?ze.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?ze.setTexture2DArray(v,0):ze.setTexture2D(v,0),ue.unbindTexture()},this.resetState=function(){z=0,Y=0,H=null,ue.reset(),F.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Rt._getUnpackColorSpace()}};function zu(n,e,t,A,i){let s=new CA(1,1,{depthBuffer:!1,format:gr,minFilter:SA,magFilter:SA}),r=new Jn,o=new _t({uniforms:{heightMap:{value:t},pxSize:A,extent:i,blend:{value:1}},depthTest:!1,depthWrite:!1,transparent:!0,vertexShader:"varying vec2 uv0;void main(){uv0=uv; gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
  }`});r.add(new Jt(new XA(2,2),o));let a=[[-7,1],[-5,-5],[-3,7],[-1,-1],[1,5],[3,-7],[5,3],[7,-3]].map(([f,u])=>[f/16,u/16]),l=new UA({colorWrite:!1});function c(f){o.uniforms.blend.value=1/(f+1),n.setRenderTarget(s),n.autoClear=f===0,n.render(r,e),n.autoClear=!0}return{texture:s.texture,render(f,u,h,p){let{width:M,height:g}=h;s.setSize(M,g);let d=u.projectionMatrix.elements,x=d[12],E=d[13];if(p){let B=n.shadowMap.autoUpdate;n.shadowMap.autoUpdate=!1,f.overrideMaterial=l;for(let z=0;z<a.length;z++)d[12]=x+2*a[z][0]/M,d[13]=E+2*a[z][1]/g,n.setRenderTarget(h),n.render(f,u),c(z);d[12]=x,d[13]=E,f.overrideMaterial=null,n.shadowMap.autoUpdate=B}n.setRenderTarget(h);let m=u.layers.mask;u.layers.enable(1),n.render(f,u),u.layers.mask=m,p||c(0)}}}var Lu=`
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
 }`,Uu=`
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
  }`,Nu=`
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
`;var vr=.612,p1=2.5*vr,{abs:Si,sin:Tn,cos:Pi,max:Fn,min:Ba,sqrt:m1}=Math;function M1(n,e,t){let A=Fn(t-Si(n-e),0);return Ba(n,e)-A*A/(4*t)}function Ca(n,e,t){return m1(Fn(n,0)**2+Fn(e,0)**2)+Ba(Fn(n,e),0)-t}function w1(n,e,t,A,i,s,r,o,a,l){for(let c=0;c<e;c++){let f=i+o*c,u=Fn(-2.5,Ba(2.5,Math.round(f/vr+.5)-.5)),h=f-u*vr,p=Si(h),M=Si(f)-p1,g=.304+.0035*Pi(9*u),d=.0012*Tn(23*f)+8e-4*Tn(56*f+1)+5e-4*Pi(131*f),x=.0018*Tn(f*33)+.0013*Pi(f*63),E=.0036*(1+Pi(2*Math.PI*f/vr)),m=.008*(.5+.5*Tn(148*f+Tn(23*f)))**7*(.65+.35*Pi(48*f));for(let B=0;B<t;B++){let z=s+a*B,Y=.047*Fn(0,1-Fn(0,z-.01)/.069)**3,H=.07+.006*Tn((z-.108)*14)+.002*Pi(8*u)+Y,I=Si(h+.0015*Tn(31*z+2*u))-.019-Y*.21,S=z-g+.056,X=Si(z-.088-d+E+m*.5)-.014-m*.5,te=Si(z-.201+x+E*.61+m*.28)-.012-m*.28;for(let ae=0;ae<A;ae++){let fe=Si(r+l*ae),ce=Ca(I,fe-.022-Y*.21,H-.019),he=Ca(ce+.056,S,.056),Be=Ba(Ca(X,fe-.017,.034),Ca(te,fe-.016,.032)),me=M1(he,Fn(Be,M),.029);n[c+e*(B+t*ae)]=Fn(.006-z,me+d*.63)}}}}function Xu(){let r=-1.6829999999999998,o=-.015,a=-32*.009/2,l=new Float32Array(307*47*33);w1(l,307,47,33,r,o,a,.011,.0073,.009);let c=new Int32Array(l.length),f=[],u=[],h=[1,307,307*47],p=[0,1,307,308,307*47,307*47+1,307*47+307,307*47+307+1];for(let d=0;d<32;d++)for(let x=0;x<46;x++)for(let E=0;E<306;E++){let m=E+307*(x+47*d),B=0;for(let X=0;X<8;X++)l[m+p[X]]<0&&(B|=1<<X);if(!B||B===255)continue;let z=0,Y=0,H=0,I=0;for(let X=0;X<7;X++)for(let te=0;te<3;te++){let ae=1<<te;if(X&ae)continue;let fe=m+p[X],ce=l[fe],he=l[fe+h[te]];if(ce<0==he<0)continue;let Be=ce/(ce-he);z+=(X&1)+(te===0?Be:0),Y+=(X>>1&1)+(te===1?Be:0),H+=(X>>2)+(te===2?Be:0),I++}let S=c[m]=f.length/3;f.push(r+.011*(E+z/I),o+.0073*(x+Y/I),a+.009*(d+H/I));for(let X=0;X<3;X++){if(l[m]<0==l[m+h[X]]<0)continue;let te=h[(X+1)%3],ae=h[(X+2)%3],fe=c[m-te],ce=c[m-te-ae],he=c[m-ae];B&1?u.push(S,fe,ce,S,ce,he):u.push(S,he,ce,S,ce,fe)}}let M=new Float32Array(f.length/3*2);for(let d=0;d<f.length;d+=3)M[d/3*2]=f[d],M[d/3*2+1]=f[d+1];let g=new Yt;return g.setAttribute("uv",new Ht(M,2)),g.setAttribute("position",new yt(f,3)),g.setIndex(u),g.computeVertexNormals(),g}function E1(){let n=document.createElement("canvas");n.width=4096,n.height=512;let e=n.getContext("2d");e.fillStyle="black",e.fillRect(0,0,n.width,n.height),e.translate(2048,512),e.scale(4096/3.6,-512/.45),e.lineJoin="round",e.lineCap="round";function t(i,s,r){e.save(),e.translate(i*vr,.14);let o=new qA(s.map(([l,c])=>new J(l*.156,c*.082,0))),a=o.getPoint(0);e.strokeStyle="white";for(let l=1;l<=72;l++){let c=l/72,f=o.getPoint(c);e.lineWidth=r*(.67+.29*Tn(Math.PI*c)**.38+.059*Pi(23*c)+.028*Tn(117*c)),e.beginPath(),e.moveTo(a.x,a.y),e.lineTo(f.x,f.y),e.stroke(),a=f}e.restore()}t(-1,[[.54,.41],[.67,.78],[.27,.89],[-.32,.55],[-.6,-.18],[-.54,-.67],[-.23,-.81],[.28,-.63],[.64,-.28]],.035),t(0,[[-.89,-.86],[-.58,.3],[-.36,.89],[-.22,.27],[-.06,-.41],[.32,.27],[.82,.87],[.7,-.11],[.62,-.8]],.032),t(1,[[-.42,.85],[-.58,.04],[-.57,-.58],[-.3,-.78],[.08,-.61],[.46,.19],[.68,.88],[.53,-.22],[.51,-.72],[.69,-.66]],.036),t(-2,[[.02,-.71],[-.53,.19],[-.44,.59],[-.18,.61],[0,.27],[.36,.69],[.57,.47],[.49,.06],[-.03,-.76]],.023),t(2,[[-.48,-.69],[.12,.8],[.31,-.65],[-.61,.25],[.65,.34],[-.53,-.63]],.021);for(let i of[-2,2])for(let s of[-1,1])t(i,[[s*.79,.25],[s*.99,.48]],.014),t(i,[[s*.82,-.22],[s*1.04,-.31]],.012);let A=new Sn(n);return A.anisotropy=4,A}function Vu(){let n;return e=>{n??=E1(),e.uniforms.paintMask={value:n},e.vertexShader=`varying vec2 fencePoint;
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
  `)}}var Ou=new LA,Ta=new J,Ms=class extends cr{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],A=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(A),this.setAttribute("position",new yt(e,3)),this.setAttribute("uv",new yt(t,2))}applyMatrix4(e){let t=this.attributes.instanceStart,A=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),A.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let A=new qn(t,6,1);return this.setAttribute("instanceStart",new HA(A,3,0)),this.setAttribute("instanceEnd",new HA(A,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let A=new qn(t,6,1);return this.setAttribute("instanceColorStart",new HA(A,3,0)),this.setAttribute("instanceColorEnd",new HA(A,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new rr(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new LA);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Ou.setFromBufferAttribute(t),this.boundingBox.union(Ou))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cn),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let A=this.boundingSphere.center;this.boundingBox.getCenter(A);let i=0;for(let s=0,r=e.count;s<r;s++)Ta.fromBufferAttribute(e,s),i=Math.max(i,A.distanceToSquared(Ta)),Ta.fromBufferAttribute(t,s),i=Math.max(i,A.distanceToSquared(Ta));this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}};Ze.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Le(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};yA.line={uniforms:Er.merge([Ze.common,Ze.fog,Ze.line]),vertexShader:`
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
		`};var ws=class extends _t{constructor(e){super({type:"LineMaterial",uniforms:Er.clone(yA.line.uniforms),vertexShader:yA.line.vertexShader,fragmentShader:yA.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var fc=new Xt,Wu=new J,Yu=new J,oA=new Xt,aA=new Xt,dn=new Xt,uc=new J,hc=new Wt,lA=new fr,Ju=new J,Fa=new LA,Da=new cn,gn=new Xt,pn,Ci;function ku(n,e,t){return gn.set(0,0,-e,1).applyMatrix4(n.projectionMatrix),gn.multiplyScalar(1/gn.w),gn.x=Ci/t.width,gn.y=Ci/t.height,gn.applyMatrix4(n.projectionMatrixInverse),gn.multiplyScalar(1/gn.w),Math.abs(Math.max(gn.x,gn.y))}function Q1(n,e){let t=n.matrixWorld,A=n.geometry,i=A.attributes.instanceStart,s=A.attributes.instanceEnd,r=Math.min(A.instanceCount,i.count);for(let o=0,a=r;o<a;o++){lA.start.fromBufferAttribute(i,o),lA.end.fromBufferAttribute(s,o),lA.applyMatrix4(t);let l=new J,c=new J;pn.distanceSqToSegment(lA.start,lA.end,c,l),c.distanceTo(l)<Ci*.5&&e.push({point:c,pointOnLine:l,distance:pn.origin.distanceTo(c),object:n,face:null,faceIndex:o,uv:null,uv1:null})}}function v1(n,e,t){let A=e.projectionMatrix,s=n.material.resolution,r=n.matrixWorld,o=n.geometry,a=o.attributes.instanceStart,l=o.attributes.instanceEnd,c=Math.min(o.instanceCount,a.count),f=-e.near;pn.at(1,dn),dn.w=1,dn.applyMatrix4(e.matrixWorldInverse),dn.applyMatrix4(A),dn.multiplyScalar(1/dn.w),dn.x*=s.x/2,dn.y*=s.y/2,dn.z=0,uc.copy(dn),hc.multiplyMatrices(e.matrixWorldInverse,r);for(let u=0,h=c;u<h;u++){if(oA.fromBufferAttribute(a,u),aA.fromBufferAttribute(l,u),oA.w=1,aA.w=1,oA.applyMatrix4(hc),aA.applyMatrix4(hc),oA.z>f&&aA.z>f)continue;if(oA.z>f){let E=oA.z-aA.z,m=(oA.z-f)/E;oA.lerp(aA,m)}else if(aA.z>f){let E=aA.z-oA.z,m=(aA.z-f)/E;aA.lerp(oA,m)}oA.applyMatrix4(A),aA.applyMatrix4(A),oA.multiplyScalar(1/oA.w),aA.multiplyScalar(1/aA.w),oA.x*=s.x/2,oA.y*=s.y/2,aA.x*=s.x/2,aA.y*=s.y/2,lA.start.copy(oA),lA.start.z=0,lA.end.copy(aA),lA.end.z=0;let M=lA.closestPointToPointParameter(uc,!0);lA.at(M,Ju);let g=dA.lerp(oA.z,aA.z,M),d=g>=-1&&g<=1,x=uc.distanceTo(Ju)<Ci*.5;if(d&&x){lA.start.fromBufferAttribute(a,u),lA.end.fromBufferAttribute(l,u),lA.start.applyMatrix4(r),lA.end.applyMatrix4(r);let E=new J,m=new J;pn.distanceSqToSegment(lA.start,lA.end,m,E),t.push({point:m,pointOnLine:E,distance:pn.origin.distanceTo(m),object:n,face:null,faceIndex:u,uv:null,uv1:null})}}}var Ra=class extends Jt{constructor(e=new Ms,t=new ws({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,A=e.attributes.instanceEnd,i=new Float32Array(2*t.count);for(let r=0,o=0,a=t.count;r<a;r++,o+=2)Wu.fromBufferAttribute(t,r),Yu.fromBufferAttribute(A,r),i[o]=o===0?0:i[o-1],i[o+1]=i[o]+Wu.distanceTo(Yu);let s=new qn(i,2,1);return e.setAttribute("instanceDistanceStart",new HA(s,1,0)),e.setAttribute("instanceDistanceEnd",new HA(s,1,1)),this}raycast(e,t){let A=this.material.worldUnits,i=e.camera;i===null&&!A&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let s=e.params.Line2!==void 0&&e.params.Line2.threshold||0;pn=e.ray;let r=this.matrixWorld,o=this.geometry,a=this.material;Ci=a.linewidth+s,o.boundingSphere===null&&o.computeBoundingSphere(),Da.copy(o.boundingSphere).applyMatrix4(r);let l;if(A)l=Ci*.5;else{let f=Math.max(i.near,Da.distanceToPoint(pn.origin));l=ku(i,f,a.resolution)}if(Da.radius+=l,pn.intersectsSphere(Da)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),Fa.copy(o.boundingBox).applyMatrix4(r);let c;if(A)c=Ci*.5;else{let f=Math.max(i.near,Fa.distanceToPoint(pn.origin));c=ku(i,f,a.resolution)}Fa.expandByScalar(c),pn.intersectsBox(Fa)!==!1&&(A?Q1(this,t):v1(this,i,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(fc),this.material.uniforms.resolution.value.set(fc.z,fc.w))}};var xr=new J;function KA(n,e,t,A,i,s){let r=2*Math.PI*i/4,o=Math.max(s-2*i,0),a=Math.PI/4;xr.copy(e),xr[A]=0,xr.normalize();let l=.5*r/(r+o),c=1-xr.angleTo(n)/a;return Math.sign(xr[t])===1?c*l:o/(r+o)+l+l*(1-c)}var za=class n extends fn{constructor(e=1,t=1,A=1,i=2,s=.1){let r=i*2+1;if(s=Math.min(e/2,t/2,A/2,s),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:A,segments:i,radius:s},r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new J,l=new J,c=new J(e,t,A).divideScalar(2).subScalar(s),f=this.attributes.position.array,u=this.attributes.normal.array,h=this.attributes.uv.array,p=f.length/6,M=new J,g=.5/r;for(let d=0,x=0;d<f.length;d+=3,x+=2)switch(a.fromArray(f,d),l.copy(a),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),f[d+0]=c.x*Math.sign(a.x)+l.x*s,f[d+1]=c.y*Math.sign(a.y)+l.y*s,f[d+2]=c.z*Math.sign(a.z)+l.z*s,u[d+0]=l.x,u[d+1]=l.y,u[d+2]=l.z,Math.floor(d/p)){case 0:M.set(1,0,0),h[x+0]=KA(M,l,"z","y",s,A),h[x+1]=1-KA(M,l,"y","z",s,t);break;case 1:M.set(-1,0,0),h[x+0]=1-KA(M,l,"z","y",s,A),h[x+1]=1-KA(M,l,"y","z",s,t);break;case 2:M.set(0,1,0),h[x+0]=1-KA(M,l,"x","z",s,e),h[x+1]=KA(M,l,"z","x",s,A);break;case 3:M.set(0,-1,0),h[x+0]=1-KA(M,l,"x","z",s,e),h[x+1]=1-KA(M,l,"z","x",s,A);break;case 4:M.set(0,0,1),h[x+0]=1-KA(M,l,"x","y",s,e),h[x+1]=1-KA(M,l,"y","x",s,t);break;case 5:M.set(0,0,-1),h[x+0]=KA(M,l,"x","y",s,e),h[x+1]=1-KA(M,l,"y","x",s,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};function qu(n,e=!1){let t=n[0].index!==null,A=new Set(Object.keys(n[0].attributes)),i=new Set(Object.keys(n[0].morphAttributes)),s={},r={},o=n[0].morphTargetsRelative,a=new Yt,l=0;for(let c=0;c<n.length;++c){let f=n[c],u=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in f.attributes){if(!A.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;s[h]===void 0&&(s[h]=[]),s[h].push(f.attributes[h]),u++}if(u!==A.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in f.morphAttributes){if(!i.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;r[h]===void 0&&(r[h]=[]),r[h].push(f.morphAttributes[h])}if(e){let h;if(t)h=f.index.count;else if(f.attributes.position!==void 0)h=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;a.addGroup(l,h,c),l+=h}}if(t){let c=0,f=[];for(let u=0;u<n.length;++u){let h=n[u].index;for(let p=0;p<h.count;++p)f.push(h.getX(p)+c);c+=n[u].attributes.position.count}a.setIndex(f)}for(let c in s){let f=Hu(s[c]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;a.setAttribute(c,f)}for(let c in r){let f=r[c][0].length;if(f===0)break;a.morphAttributes=a.morphAttributes||{},a.morphAttributes[c]=[];for(let u=0;u<f;++u){let h=[];for(let M=0;M<r[c].length;++M)h.push(r[c][M][u]);let p=Hu(h);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;a.morphAttributes[c].push(p)}}return a}function Hu(n){let e,t,A,i=-1,s=0;for(let l=0;l<n.length;++l){let c=n[l];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(A===void 0&&(A=c.normalized),A!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=c.gpuType),i!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*t}let r=new e(s),o=new Ht(r,t,A),a=0;for(let l=0;l<n.length;++l){let c=n[l];if(c.isInterleavedBufferAttribute){let f=a/t;for(let u=0,h=c.count;u<h;u++)for(let p=0;p<t;p++){let M=c.getComponent(u,p);o.setComponent(u+f,p,M)}}else r.set(c.array,a);a+=c.count*t}return i!==void 0&&(o.gpuType=i),o}var Ye=Math.PI,MA=(...n)=>new J(...n),iA=16776954,it=16777215,Ft=15922422,rA=13555163,Ct=4409685,dc=11715017,Ot=9543078,IA=11195622,pA=16706221,La=16699067,Qs=16629969,vs=15189728,TA=10866617,Zu=11521689,Es=7518883,sA=16419196,Gu={photography:["photography","paris","nyc","rome","tokyo","beijing","balloon"],hk:["hk","boc","ridge","studio","water","ding","ferry"],pit:["pit","mall","gates","grove","fence","skywalk","pausch","bridge"],to:["to","city","cn","maples","ttc"]},Ec=n=>Object.keys(Gu).find(e=>Gu[e].includes(n))||n,gc={hk:IA,pit:pA,to:La,jewelry:Qs,reading:vs,photography:TA,podcast:16761228};function Ku(n,e,t){let A=[.35,.05,.46,.18,.53][e],i=new bt(n).lerp(new bt(it),e===t?.55:A);return i.terrace=e,[e%2?16053492:it,i]}var le=(n,e=it)=>[e,n];function ke(n,e=0,t=0,A=0,i=0){let s=new vn;return n.add(s),s.position.set(e,t,A),s.rotation.y=i,s}function xt(n,...e){let t=ke(n,...e);return t.userData.moving=!0,t}var wc=ti.map(n=>n.colors.map(e=>new bt(e))),Qc={value:wc[0]},ju={value:2,set(n){this.value=n,Qc.value=wc[n-11]||wc[0]}},_u={value:new J},y1={fffefa:16775913,ffffff:16776168,f2f4f6:14084589,ced5db:10205905,434955:1651530,b2c1c9:4684962,"919da6":3234161,aad4e6:6926550,feeaad:16760921,fecebb:16768682,fdc0d1:16284253,e7c6e0:8234188,a5cfb9:4621968,afce99:11122008,"72baa3":3246464,fa897c:15029037,b7d491:10599023,add19a:9481586,efd7a2:16372360,"99bed1":4814489,fba792:14575163,"6eab9d":3303291,"575e76":2706019,"84a9c6":5281218,c74e50:13053731,fdd358:16761674,f4b834:14644001,"87bbcf":4553368,"79afc8":3701658,"5091af":2381687,"87bac9":9155786,"547ca9":4618139,"9ad6c1":5743247,"87c6e2":4290967,d59a70:11888184,ffdfad:16760936,"633b34":5911594,ffba93:16755337,ffb345:16755211,ffced0:9879499,e67358:2522535,e5d7ed:12246244,"6677ac":15160876,"9dcfdc":5416909,ff9286:15297091,"2e6574":1655893,"417d84":3040898,"1d4352":1258567,"568a97":5150142,336579:3171462,"83b6be":7713487,"42787c":2117223,"3669aa":2316989,ffdfce:13754851,ffecdd:15068648,ffdaca:16774357,"7a5167":1919077,"80a5ac":2318712,"9a90a9":4286873,"739fa6":3569286,e95854:14825255},I1=new UA;function Lt(n,e,t,A,i,s){let r=new Jt(e,I1);return r.userData.tones=Array.isArray(t)?t:[t,t],r.position.set(A,i,s),n.add(r),r}var $=(n,e,t,A,i,s,r,o=it,a=0)=>Lt(n,a?new za(i,s,r,1,a):new fn(i,s,r),o,e,t,A),Ce=(n,e,t,A,i,s,r=it,o=i,a=18)=>Lt(n,new hi(o,i,s,a),r,e,t,A),Ke=(n,e,t,A,i,s,r,o=it,a=14)=>{let l=Lt(n,new sr(1,a,Math.max(8,a*.7|0)),o,e,t,A);return l.scale.set(i,s,r),l},ft=(n,e,t,A,i=it,s=8)=>{let r=MA(...e),o=MA(...t),a=o.clone().sub(r),l=Ce(n,...r.lerp(o,.5).toArray(),A,a.length(),i,A,s);return l.quaternion.setFromUnitVectors(MA(0,1,0),a.normalize()),l};function Vt(n,e,t,A=it,i=28){return Lt(n,new pi(new qA(e.map(s=>MA(...s))),i,t,7,!1),A,0,0,0)}function jA(n,e,t,A,i,s,r,o=.018){let a=new nA(e,{depth:t,curveSegments:10,bevelEnabled:o>0,bevelSegments:2,bevelSize:o,bevelThickness:o});return a.rotateX(-Ye/2),Lt(n,a,r,A,i,s)}function Bi(n,e,t,A,i,s,r=48){return Lt(n,new ls(e.map(o=>new Le(...o)),r),s,t,A,i)}function _n(n,e,t){let A=Array.from({length:120},(i,s)=>{let r=s/120*Ye*2,o=1+.068*Math.cos(3*r+t)+.037*Math.sin(5*r-t)+.02*Math.sin(7*r+t);return new Le(Math.cos(r)*o*n,Math.sin(r)*o*e)});return new Zt(A)}function _e(n){return n.userData.level=-1,n}function mA(n){return n.userData.level=1,n}function BA(n,e){(n.userData.strokes??=[]).push(e)}function OA(n,e,t,A,i){_e(ft(n,e,t,A,i)),BA(n,[e,t])}var pc=new ws({color:new bt().setScalar(-16),opacity:.8,transparent:!0,blending:sn,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1.5,polygonOffsetUnits:-4});function b1(n,e,t,A,i,s,r){let o=_e(ke(n,e,0,t));mA(jA(n,_n(A,i,s),.71,e,-.71,t,it,0));for(let a=0;a<5;a++){let l=1-.022*a;jA(o,_n(A*l,i*l,s),.137,0,-.164-a*.176,0,Ku(r,a,4),.018)}return o}function mc(n,e,t,A,i,s,r,o,a=it){for(let l of[s,Math.ceil(s/2)]){let c=r*s/l,f=(l===s?_e:mA)(ke(n,e,t,A+(c-r)/2));for(let u=0;u<l;u++){let h=(l-u)*o*s/l;$(f,0,h*.5,c*u,i,h,c+.003,a,.009)}}}function yr(n,e,t,A=.95,i=0,s=0){let r=ke(n,e,i,t,s*2.1);Ce(r,0,.28*A,0,A*.032,A*.56,11775658,A*.022,9);let o=le([Zu,9358230,TA,10082224,16761813][s%5],s%5===4?16379630:14871013);return s%3===1?Ke(r,0,A*.685,0,.185*A,.415*A,.185*A,o,28):(mA(Ke(r,0,A*.69,0,.312*A,.34*A,.312*A,o,32)),_e(Ke(r,0,A*.69,0,.296*A,.323*A,.26*A,o)),_e(Ke(r,-.18*A,A*.6,0,.175*A,.194*A,.169*A,o)),_e(Ke(r,.158*A,A*.62,.074*A,.183*A,.213*A,.175*A,o))),r}function Ti(n,e,t,A=0,i=.38,s=pA,r=.32){let o=ke(n,e,A,t,r);o.scale.setScalar(i),ft(o,[-.05,.5,0],[-.12,.05,.12],.057,Ot),ft(o,[.05,.5,0],[.1,.05,-.16],.053,Ot),Ce(o,0,.542,0,.155,.43,le(s,rA),.117,10),Ke(o,0,.883,0,.129,.141,.128,Ft),Ke(o,0,.94,-.025,.136,.11,.124,8884377)}var Ua=16/3,jn=2*Ye;function S1(n,e,t){return dA.clamp(.36+.5*((n??e)-e)/(t-e),0,1)}function P1(n,e,t){let A=dA.damp(n,e,12,Math.min(.05,t));return Math.abs(e-A)<.002?e:A}function Na(n,e,t,A,i,s){if(e!=null){let r=P1(n.progress,S1(e,t,A),i);return r!==n.progress&&(n.returning=r<n.progress),n.phase=null,r}return n.phase??=Math.acos(1-2*n.progress)*(n.returning?-1:1),n.phase+=Math.min(i,.1)*jn/(s==="hk"?8.6:11.2),.5-.5*Math.cos(n.phase)}function Ir(n,...e){let t=xt(n,...e);return t.userData.decoration=!0,t.visible=!1,t}function Mc(n,e,t,A,i){let s=Ir(n,e,t,A),r=new Zt;r.moveTo(0,1);for(let[a,l]of[[.78,0],[0,-1],[-.78,0],[0,1]])r.quadraticCurveTo(0,0,a,l);let o=Lt(s,new nA(r,{depth:.026,bevelEnabled:!1,curveSegments:6}),le(16775358),0,0,0);return o.rotation.x=-.48,(a,l)=>{let c=a*Math.sin(Ye*Math.min(1,Math.max(0,l)))**2;s.visible=c>.02,s.scale.setScalar(1e-4+i*c),s.rotation.z=.38*(l-.5)}}function C1(n,e,t){let A=new Map,i=new Map;function s(o,a,l,c=0){o.userData.moving&&(a=o,l=new Wt);for(let f of o.userData.strokes??[]){i.has(a)||i.set(a,[]);let u=f.map(h=>MA(...h).applyMatrix4(l).toArray());for(let h=1;h<u.length;h++)i.get(a).push(...u[h-1],...u[h])}for(let f of[...o.children]){f.updateMatrix();let u=l.clone().multiply(f.matrix),h=f.userData.level??c;if(!f.isMesh){s(f,a,u,h);continue}let p=f.geometry;p.index&&(p=p.toNonIndexed()),p.applyMatrix4(u),e.finish?f.userData.mural||p.setAttribute("uv",new Ht(new Float32Array(p.attributes.position.count*2),2)):p.deleteAttribute("uv");for(let[M,g]of f.userData.tones.entries()){let d=new Float32Array(p.attributes.position.count*3),x=new bt(g);if(M){let E=Tc(e.id,x,g);p.setAttribute("printRole",new Ht(new Uint8Array(p.attributes.position.count).fill(E),1));let m=[16761761,14786168,16764077,16759443,16746362,1667161].includes(x.getHex())||e.id==="beijing"&&[2315425,1587566,4159674].includes(x.getHex());p.setAttribute("naturalInk",new Ht(new Float32Array(p.attributes.position.count).fill(m?1:0),1))}M||x.setScalar(x.r*.2126+x.g*.7152+x.b*.0722);for(let E=0;E<d.length;E+=3)x.toArray(d,E);if(M){let E=new bt(y1[x.getHexString()]??x),m=new Float32Array(d.length);for(let B=0;B<d.length;B+=3)E.toArray(m,B);p.setAttribute("pigment",new Ht(m,3))}p.setAttribute(M?"tint":"color",new Ht(d,3))}A.has(a)||A.set(a,[]),A.get(a).push({geom:p,detail:h}),o.remove(f)}}s(n,n,new Wt);for(let[o,a]of i){let l=new Ra(new Ms().setPositions(a),pc);l.layers.set(1),l.onBeforeRender=c=>{let{width:f,height:u}=c.getRenderTarget();pc.resolution.set(f,u),pc.linewidth=2.08},l.userData.item=e,l.userData.drawOutline=c=>l.visible=c,l.visible=!1,o.add(l),t.push(l)}let r=new mi({vertexColors:!0});r.customProgramCacheKey=()=>e.finish?e.id:e.id==="route"?"rail":"district",r.onBeforeCompile=o=>{o.uniforms.highlight=e.shade,o.uniforms.brush=ju,o.uniforms.printColors=Qc,o.fragmentShader=`varying float vNatural;uniform float highlight;
`+o.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.a=.8-.775*highlight;`),o.vertexShader=`attribute float naturalInk;varying float vNatural;attribute vec3 tint,pigment; uniform float highlight,brush;
`+o.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
vNatural=naturalInk;vColor.xyz=mix(color,mix(tint,pigment,brush==0.?1.:0.),highlight);`),e.id!=="route"&&(o.fragmentShader=o.fragmentShader.replace(".775*highlight;","(.63+.169*vNatural)*highlight;")),e.id==="route"&&(o.uniforms.linked=_u,o.vertexShader=`varying float railX;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
railX=position.x;`),o.fragmentShader=`varying float railX;uniform vec3 linked;
`+o.fragmentShader.replace("gl_FragColor.a=.8-.775*highlight;",`
     float crossing=smoothstep(-7.14,-6.85,railX);
     float shore=smoothstep(5.64,6.72,railX);
     float pigmentLevel=max(highlight,mix(mix(linked.x,linked.y,crossing),linked.z,shore));
     gl_FragColor.rgb=mix(gl_FragColor.rgb,gl_FragColor.rgb*vec3(.69,.856,.92),pigmentLevel*(1.-highlight));
     gl_FragColor.a=.8-.63*pigmentLevel;`)),o.vertexShader=`attribute float printRole;
   uniform vec3 printColors[${ei.length}];
   varying vec3 modelTint;
  `+o.vertexShader.replace("vNatural=naturalInk;","modelTint=brush>10.5?printColors[int(printRole)]:tint;vNatural=naturalInk;"),o.fragmentShader=`varying vec3 modelTint;uniform float brush;
`+o.fragmentShader.replace("#include <tonemapping_fragment>",`vec3 rawTint=modelTint;
`+Lu+`
#include <tonemapping_fragment>`),e.finish?.(o)};for(let[o,a]of A){a.sort((M,g)=>M.detail-g.detail);let l=qu(a.map(M=>M.geom)),c=new Jt(l,r),f=0,u=0;for(let{geom:M,detail:g}of a)g<0&&(f+=M.attributes.position.count),g<=0&&(u+=M.attributes.position.count);let h=l.attributes.position.count;(f||u!==h)&&(c.userData.drawOutline=M=>l.setDrawRange(M?f:0,M?h-f:u),c.userData.drawOutline(!1));let p=!1;for(let M=o;M;M=M.parent)if(M.userData.decoration){p=!0;break}c.castShadow=c.receiveShadow=!p,c.userData.item=e,o.add(c),p||t.push(c)}}function $u(n,e=!1){let t=[],A=[],i=[],s=ke(n);function r(b,k,V,F,O,w,T=[0,0,0],U){let y={id:b,zone:Ec(b),name:F,location:O,tip:w,anchor:MA(...T),color:U,root:ke(s,k,0,V),shade:{value:0},power:0,speed:0};return A.push(y),y}for(let[b,k,V,F,O,w,T,U]of[["hk",-9.7,4.35,4.22,3.92,1.4,"Hong Kong","Architecture"],["pit",.26,-.05,4.3,4.18,3.2,"Pittsburgh","Carnegie Mellon"],["to",9.75,-3.68,4.03,3.68,4.32,"Toronto","Product design"]]){let y=r(b,k,V,T,U,U,[0,3.23,0],gc[b]);y.terrain=!0,y.shoreline=_n(F*.989,O*.989,w).getPoints(),b1(y.root,0,0,F,O,w,gc[b])}let o=r("ridge",-9.7,4.35,"The Chinese University of Hong Kong campus","Ma Liu Shui, Sha Tin","A pixel city in progress",[.05,3.58,-1.53],IA),a=o.root;for(let b=0;b<13;b++){let k=b/12,V=new Zt(_n(3.06-2.42*k,1.78-1.24*k,2.41+.37*k).getPoints().map(F=>{let O=dA.smoothstep(F.x,-1.68,-.12);return F.y+=Math.max(0,.94-F.y)*O*.69,F}));_e(jA(a,V,.151,.036-.41*k,.008+b*.177,-1.14-.67*k,le([8898995,13033401,7648674,11917207][b%4],b%3===1?14870501:it),.014)),b%3===0&&mA(jA(a,V,(b===12?1:3)*.177-.039,.036-.41*k,.014+b*.177,-1.14-.67*k,it,.018))}a.updateWorldMatrix(!0,!0),[[-1.17,-.32,.78,.89],[-1.249,-1.96,.862,1.55],[-.928,-.815,.696,1.245],[-.67,-.68,.81,.9],[.503,-2.12,.857,1.8],[.21,-1.987,.758,1.53],[1.5,-1.97,.93,1.936],[1.91,-1.9,.77,1.395],[2.37,-1.64,1.1,.85],[2.73,-1.03,.75,.331],[3.11,-.675,.89,0],[-2.95,-.834,.936,.165],[-3.316,-.27,.836,0],[-.86,.12,.774,.173],[-1.27,.33,.58,.03]].forEach(([b,k,V,F],O)=>{let T=new wi(MA(b-9.7,6,k+4.35),MA(0,-1,0)).intersectObjects(a.children.filter(y=>y.userData.level!==1),!1)[0]?.point.y??0,U=yr(a,b,k,V,T-.018,O%4);o.action??=[],o.action.push(y=>U.rotation.z=y*(.077+.05*Math.sin(O)))});let l=r("boc",-11.99,3.298,"Bank of China Tower","Central, Hong Kong","I. M. Pei\u2019s prismatic skyline",[0,6.94,0],IA);{let T=function(L,W){let ee=new Yt;ee.setAttribute("position",new yt(L.flat(),3)),ee.setIndex([0,1,2,2,1,0]),ee.computeVertexNormals();let Z=ee.toNonIndexed();Z.computeVertexNormals(),Lt(b,Z,W,0,0,0)},b=ke(l.root,0,.37,0,.36),k=.989,V=k/2,F=k*315/312;$(b,0,.078,0,1.161,.37,1.161,Ft);let O=[[-V,V],[V,V],[V,-V],[-V,-V]],w=[4,5,3,2],U=[0,.17,0];for(let L=0;L<4;L++){let[W,ee]=O[L],[Z,C]=O[(L+1)%4],j=w[L],ne=[W,.17,ee],de=[Z,.17,C],Qe=.17+F*j,Te=[W,Qe+(L>=2?F:0),ee],We=[Z,Qe+(L<2?F:0),C],pt=[0,Qe+F*.5,0],se=le([7974856,5280175,8895177,5536937][L],[12700624,10202815,14344430,9808055][L]);T([ne,de,Te],se),T([Te,de,We],se),T([Te,We,pt],le(9816029,rA));for(let[De,Se]of[[ne,Te],[de,We]])T([De,Se,pt],le(5805747,11188414)),T([De,pt,U],se),_e(ft(b,De,Se,.019)),_e(ft(b,Se,pt,.026));_e(ft(b,U,pt,.018));let Pe=(De,Se)=>[W+(Z-W)*De,Se,ee+(C-ee)*De];for(let De=1;De<8;De++){let Se=De/8;_e(ft(b,Pe(Se,.17),Pe(Se,Te[1]*(1-Se)+We[1]*Se),.0058,le(12182511,rA),4))}for(let De=0;De<j;De++){let Se=.17+De*F;for(let xe of[0,1])OA(b,Pe(xe,Se),Pe(1-xe,Se+F),.021,it);OA(b,Pe(0,Se),Pe(1,Se),.014,Ft);for(let xe=1;xe<6;xe++)_e(ft(b,Pe(0,Se+xe*F/6),Pe(1,Se+xe*F/6),.005,le(6590652,10070964),4))}OA(b,Pe(0,Qe),Pe(1,Qe),.018,it),OA(b,Te,We,.025,it)}let y=xt(b),R=.17+6*F;for(let L of[-1,1]){let W=V-.045,ee=-V+.165+L*.127;Ce(y,W,R+.374,ee,.016,1.37,8950945,.011,10),Ce(y,W,R+1.067,ee,.018,.046,le(sA,Ot))}l.action=[L=>y.position.y=.055*L]}let c=r("ferry",-12.23,5.76,"Star Ferry","Victoria Harbour","Across the water",[0,.96,0],TA);{let b=A.find(j=>j.id==="hk"),k=le(8112859,14739433),V=(j,ne)=>[j-c.root.position.x,c.root.position.z-ne],F=new Zt,O=xt(c.root,0,.008,0);b.shoreline.slice(60,81).forEach(({x:j,y:ne},de)=>{F[de?"lineTo":"moveTo"](...V(b.root.position.x+j,b.root.position.z-ne))}),F.bezierCurveTo(...V(-11.48,7.95),...V(-11.79,7.02),...V(-11.17,6.9)),F.bezierCurveTo(...V(-10.65,6.8),...V(-9.91,6.56),...V(-9.96,5.84)),F.bezierCurveTo(...V(-10.02,5.26),...V(-11.32,5.12),...V(-11.83,4.61)),F.bezierCurveTo(...V(-12.3,4.18),...V(-13.6,4.65),...V(-13.89,4.35)),F.closePath(),jA(O,F,.028,0,0,0,k,.005);for(let[j,ne,de]of[[-.54,.84,.38],[-.24,.93,.19],[.08,1.28,.42],[.31,1.37,.23],[.48,1.26,.12]])_e(ft(O,[j-de/2,.043,ne],[j+de/2,.043,ne],.011,it));let w=-.56,T=xt(c.root,0,.008,0,w),U=xt(T);jA(U,_n(1.548,.912,.07),.028,0,0,0,k,.005);let y=xt(T,0,.073,0),R=xt(T);c.boat=y,c.isolate=j=>{O.visible=!j,U.visible=j,T.rotation.y=j?.213:w,y.scale.setScalar(j?1:.9),R.scale.set(j?1:.9,1,j?1:.9)},c.isolate(!1);let L=le(1667161,7765892),W=le(2638680,8751758),ee=(j,ne,de,Qe,Te)=>{let We=new Zt;return We.moveTo(-j,0),We.bezierCurveTo(-j,.81*ne,-.69*j,ne,-.43*j,ne),We.lineTo(.43*j,ne),We.bezierCurveTo(.69*j,ne,j,.81*ne,j,0),We.bezierCurveTo(j,-.81*ne,.69*j,-ne,.43*j,-ne),We.lineTo(-.43*j,-ne),We.bezierCurveTo(-.69*j,-ne,-j,-.81*ne,-j,0),jA(y,We,Qe,0,de,0,Te,.007)};ee(1.13,.292,-.034,.118,Ct),ee(1.186,.322,.061,.132,L),_e(ee(1.203,.339,.126,.032,Ct)),ee(.954,.26,.185,.17,W),ee(1.045,.321,.333,.048,L),ee(.936,.253,.39,.164,W),ee(.992,.304,.543,.052,iA);for(let j of[-1,1]){_e($(y,0,.397,.277*j,1.71,.096,.044,it));for(let ne=-6;ne<=6;ne++){let de=$(y,.138*ne,.487,.267*j,.021,.127,.02,it);ne%2&&_e(de),_e($(y,.141*ne,.263,.273*j,.03,.163,.039,L))}for(let ne of[-.94,-.65,-.41,.41,.65,.94])_e(Lt(y,new gi(.049,.016,5,12),Ct,ne,.134,j*(Math.abs(ne)>.75?.275:.339)));$(y,j*.675,.629,0,.311,.096,.37,it,.017),$(y,j*.675,.71,0,.294,.077,.352,W,.016),$(y,j*.675,.754,0,.35,.023,.408,it,.011);for(let ne of[-1,0,1])_e($(y,j*.675+.135*ne,.711,.181,.018,.086,.025));Ce(y,j*.961,.553,0,.009,.712,Ct),$(y,j*.961-.089,.843,0,.175,.084,.018,le(j>0?sA:L[1],Ot));for(let ne=0;ne<2;ne++){let de=j*(.415+ne*.109),Qe=1.01-ne*.34;_e(Vt(R,[[-Qe,.044,de*.81],[-Qe*.56,.046,de],[Qe*.51,.047,de],[Qe,.047,de*.81]],.011,it,12))}}Ce(y,0,.735,0,.101,.291,iA),Ce(y,0,.867,0,.108,.091,L),Ce(y,.273,.846,0,.013,.526,Ct);let Z=new Zt(Array.from({length:10},(j,ne)=>{let de=ne*Ye/5,Qe=ne%2?.021:.051;return new Le(Math.sin(de)*Qe,Math.cos(de)*Qe)}));Lt(y,new nA(Z,{depth:.009,bevelEnabled:!1}),L,0,.739,.101);let C=[-1,1].map(j=>{let ne=Ir(T);return Vt(ne,[[-.35,.001,-.038*j],[0,.001,.018*j],[.35,.001,-.038*j]],.016,iA,14),(de,Qe,Te)=>{let We=Qe*4%1,pt=de*Math.abs(Te)*Math.sin(Ye*We);ne.position.set(y.position.x-Math.sign(Te)*(.43+.51*We),.05,j*(.41+.2*We)),ne.visible=pt>.02,ne.scale.setScalar(pt)}});c.life=(j,ne)=>{let de=ne*jn;R.position.x=y.position.x=j*.62*Math.sin(de),y.position.y=.073+j*(.012+.014*Math.sin(2*de)),y.rotation.z=.012*j*Math.cos(2*de+.6);for(let Qe of C)Qe(j,ne,Math.cos(de))}}let f=r("water",-10.074,2.54,"New Asia Water Tower","CUHK, Hong Kong","The landmark above my campus",[0,5.29,0],TA);{let b=ke(f.root,0,2.291,0,.467),k=le(10147521);b.scale.setScalar(.853),$(b,0,1.26,0,.657,2.63,.8,k,.022);for(let F of[-1,1])Ce(b,F*.236,1.615,.401,.061,3.23,Ft);for(let F=0;F<5;F++)$(b,0,.42+F*.45,.401,.249,.286,.025,Ot);let V=xt(b,0,2.41,0);$(V,0,.389,0,1.72,.733,.883,k,.023),$(V,0,.393,.484,.599,.731,.071,k,.014);for(let F of[-1,1]){OA(V,[-.778,.96,F*.445],[.778,.96,F*.445],.012,Ot);for(let O=-.75;O<.78;O+=.373)_e(Ce(V,O,.865,.445*F,.011,.19,rA)),BA(V,[[O,.77,.445*F],[O,.96,.445*F]]);OA(V,[.778*F,.96,-.445],[.778*F,.96,.445],.012,Ot)}Ce(V,.37,1.047,.1,.012,.56,Ft),f.action=[F=>V.position.y=2.41+F*.31]}let u=r("studio",-8.68,3.51,"Lee Shau Kee Architecture Building","CUHK, Hong Kong","Where I learned to design in three dimensions",[0,2.44,0],IA);{let b=ke(u.root,0,.25,.062,-.22);$(b,0,.05,0,2.84,.62,1.66,it,.015),mc(b,-.35,-.242,.855,2.02,10,.07,.06);for(let k of[-1.16,0,1.16])for(let V of[-.57,.57])Ce(b,k,.71,V,.059,.81,it);$(b,0,.685,-.31,2.13,.76,.76,le(10340061,dc));for(let k=0;k<2;k++){let V=xt(b,0,1.07+k*.57,0);$(V,0,.264,0,2.88,.48,1.47,le(8898274,11451332),.03),$(V,0,.062,0,3.07,.212,1.66,le(IA),.025);for(let F=-1.38;F<1.44;F+=.27)_e($(V,F,.349,.745,.028,.357,.039,Ft));for(let F=-4;F<=4;F++)BA(V,[[F*.307,.165,.74],[F*.307,.501,.74]]);for(let F=-.7;F<.709;F+=.267)for(let O of[-1.45,1.45])_e($(V,O,.348,F,.028,.356,.039,Ft)),BA(V,[[O,.165,F],[O,.501,F]]);k&&($(V,0,.61,0,3.07,.238,1.66,le(IA),.02),$(V,0,.72,0,2.93,.04,1.54,Ft),$(V,-.71,.795,-.29,1.14,.184,.44,it,.015)),u.action??=[],u.action.push(F=>V.position.y=1.07+k*.57+(k+1)*F*.206)}Ti(b,.38,1.105,.118,.345,sA),Ti(b,-.51,1.477,-.122,.352,TA)}let h=r("mall",-.68,-1.94,"Hamerschlag Hall","Carnegie Mellon","Graduate studies in Pittsburgh",[0,4.76,0],pA);{let b=ke(h.root,0,0,0,.205);$(b,0,.021,2.36,3.54,.086,3.34,le(13033390,15528425),.04);for(let y of[-1,1]){$(b,y*.66,.068,2.18,.16,.013,3.03).rotation.y=y*.46,$(b,y*1.77,.066,2.19,.163,.02,2.98);for(let R=0;R<4;R++)yr(b,y*1.52,1.05+R*.667,.69+.056*((R+4+y)%4),.07,R+3+y)}$(b,0,.073,2.67,3.6,.026,.14);let k=xt(b,-.49,0,1.77),V=xt(k,0,.081,0,.32);V.scale.setScalar(.334);let F=[-1,1].map(y=>{let R=xt(V,y*.055,.49,0);return ft(R,[0,0,0],[y*.044,-.43,0],.056,Ot),R});Ce(V,0,.542,0,.155,.43,le(IA,rA),.117,10),Ke(V,0,.883,0,.129,.141,.128,Ft),Ke(V,0,.94,-.025,.136,.11,.124,8884377),Ti(b,.88,2.68,.078,.389,sA),Ti(b,.64,2.67,.078,.376,vs);for(let y=-3;y<=3;y++)$(b,y*.49,.065,2.36,.49,.0035,3.32,le(Math.abs(y)%2?12047505:11391386,Math.abs(y)%2?16119285:15330536));let O=le(15718306,iA);$(b,0,.764,0,4.06,1.528,1.35,O,.027),$(b,0,1.521,0,4.21,.145,1.48,it,.02),$(b,0,.175,0,4.134,.347,1.384,Ft),$(b,0,.97,0,4.114,.062,1.399);for(let y of[-1,1]){for(let R=0;R<4;R++)for(let L of[.635,1.237]){let W=y*(.877+R*.31);$(b,W,L,.685,.16,.363,.025,le(10075857,dc)),_e($(b,W,L,.704,.022,.363,.02)),_e($(b,W,L+.06,.704,.16,.015,.02)),_e($(b,W,L-.186,.698,.196,.036,.062,it))}$(b,0,1.68,y*.367,4.23,.112,.837,le(16492434,15000546),.009).rotation.x=y*.26}mc(b,0,.074,1.04,1.55,6,.09,.05),$(b,0,.895,.719,1.36,1.33,.33,O),$(b,0,.756,.888,.481,.83,.06,dc);for(let y of[-.599,-.351,.351,.599])Ce(b,y,.994,1.019,.067,1.31,it),Ce(b,y,1.551,1.019,.095,.091),Ce(b,y,.42,1.019,.09,.146);$(b,0,1.688,.874,1.62,.151,.596);for(let y of[-1,1])$(b,y*.39,1.864,.863,.921,.066,.652,it).rotation.z=-y*.32;let w=new Zt([new Le(-.778,0),new Le(.778,0),new Le(0,.258)]);Lt(b,new nA(w,{depth:.53,bevelEnabled:!1}),O,0,1.756,.599),$(b,0,1.741,0,1.24,.447,1.25,O),$(b,0,1.999,0,1.31,.119,1.28),Ce(b,0,2.699,0,.514,1.41,O,.449,48);for(let y=0;y<12;y++){let R=_e(ke(b,0,0,0,y*Ye/6));$(R,0,2.77,.472,.058,1.37,.042,le(15253119,15395562)).rotation.x=-.047}for(let[y,R,L]of[[2.092,.54,.083],[3.27,.508,.089],[3.39,.534,.115],[3.474,.57,.077],[4.141,.579,.103],[4.23,.6,.074]])_e(Ce(b,0,y,0,R,L,it,R,48));for(let[y,R,L]of[[3.44,.57,.135],[4.18,.6,.15]])mA(Ce(b,0,y,0,R,L,it,R,64));Ce(b,0,3.81,0,.341,.65,le(5277324,11120563),.344,36);for(let y=0;y<14;y++){let R=_e(ke(b,0,0,0,y*Ye/7));Ce(R,0,3.813,.494,.042,.662,O);for(let L of[3.544,4.043])Ce(R,0,L,.494,.065,.056,it)}for(let y=0;y<10;y++){let R=y*Ye/5;mA(Ce(b,.49*Math.cos(R),3.81,.49*Math.sin(R),.044,.65,O))}let T=xt(b,0,4.254,0);Bi(T,[[.582,0],[.54,.076],[.42,.19],[.3,.234],[.141,.29],[0,.312]],0,0,0,le(7252893,13752278)),Ce(T,0,.321,0,.066,.112,Ft,.031),Ce(T,0,.475,0,.013,.218,Ot),h.action=[y=>T.position.y=4.254+y*.15];let U=[0,1].map(y=>{let R=Ir(h.root),L=le(3557474);Ke(R,0,0,0,.042,.032,.075,L,10);let W=[-1,1].map(ee=>{let Z=xt(R),C=new Zt;return C.moveTo(0,0),C.quadraticCurveTo(.104,.152,.226,.086),C.quadraticCurveTo(.137,.107,.042,-.018),C.lineTo(0,-.028),Lt(Z,new nA(C,{depth:.029,bevelEnabled:!1,curveSegments:7}),L,0,0,-.015),ee<0&&(Z.rotation.y=Ye),Z});return(ee,Z)=>{let C=(Z+.31-.13*y)%1,j=jn*(6*C+.22*y),ne=ee*(1-.24*y)*Math.min(1,Math.sin(C*Ye)*3.4);R.visible=ne>.01,R.scale.setScalar(1e-4+ne),R.position.set(.71+3.05*C,3.79+.328*Math.sin(Ye*C)-y*.285+.05*Math.cos(j),.335+.18*Math.cos(C*Ye)),R.rotation.z=.16*Math.cos(Ye*C)-.073,R.rotation.y=.26;for(let de of W)de.rotation.z=.41*Math.sin(j)-.12}});h.life=(y,R)=>{let L=jn*R+.94,W=Math.sin(L),ee=.59-Math.cos(L);k.position.x=-.49-.435*y*ee,k.position.z=1.77+.878*y*ee,V.rotation.y=.32+y*(1.11-1.57*Math.tanh(W*6)-.32);let Z=y*W*Math.sin(8*Ye*Math.cos(L));V.position.y=.081+Math.abs(Z)*.016,F[0].rotation.x=Z*.57+.29*(1-y),F[1].rotation.x=-Z*.57-.35*(1-y);for(let C of U)C(y,R)}}let p=r("gates",2.53,-.81,"Gates & Hillman Centers","Carnegie Mellon","Computing and research",[.2,2.94,0],vs);{let b=ke(p.root,0,0,0,.48),k=le(9948123,12570581);$(b,0,.689,0,1.915,1.378,1.441,k);for(let F=-.95;F<1;F+=.158)$(b,F,.685,.731,.024,1.36,.032,Ft);for(let F of[.469,.553,1.135])$(b,0,F,.738,1.984,.042,.062);mc(b,-.17,0,1.01,1.427,5,.082,.045);let V=(F,O,w,T,U,y,R,L,W)=>{let ee=xt(b,F,O,w,R);$(ee,0,U/2,0,T,U,y,le(5725814,12369088),.012),$(ee,0,U,0,T+.015,.042,y+.015,Ft),$(ee,0,U+.023,0,T-.127,.018,y-.127,le(9997478,14671843));for(let Z of[0,1]){let C=ke(ee,0,0,0,Z*Ye/2),j=Z?y:T,ne=(Z?T:y)/2,de=Z?Math.ceil(y/.395):W;for(let Qe=0;Qe<de;Qe++)for(let Te=0;Te<L;Te++){let We=j*((Qe+.5)/de-.5),pt=U*(Te+.5)/L+Math.sin(Qe*8.8+Te*2.98+Z)*.063;if(Qe===1&&Te===1&&Z===1)continue;let se=j/de*.55,Pe=U/L*.591;BA(C,[[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]].map(([De,Se])=>[We+se*De/2,pt+Pe*Se/2,ne+.003])),_e($(C,We,pt,ne+.029,se+.046,Pe+.046,.089,le(14603980,it))),_e($(C,We,pt,ne+.076,se,Pe,.012,le((Qe+2*Te)%5===1?pA:8694214,9543076))),_e($(C,We+se*.48,pt,ne+.091,.026,Pe+.042,.064))}}p.action??=[],p.action.push(Z=>{ee.position.x=F+Z*(L===3?-.075:.082),ee.position.y=O+.12*Z})};V(-.064,1.377,-.045,2.302,1.42,1.639,.083,3,6),V(.416,.552,.673,1.617,.907,1.012,-.25,2,4),$(b,.235,2.847,-.461,.69,.13,.375,Ft),Ti(b,.242,1.55,0,.329,TA)}let M=r("pausch",.897,-.866,"Randy Pausch Bridge","Carnegie Mellon","Art and computing",[.14,1.34,0],Qs);{let b=ke(M.root,0,0,0,.07);$(b,0,.838,0,1.79,.133,.358,it);for(let V of[-1,1])$(b,0,1.109,.169*V,1.79,.036,.027,Ot),Ce(b,.44*V,.421,0,.042,.848,Ft);for(let V=0;V<24;V++)$(b,-.839+V*.073,1,.169,.058,.191,.024,le([Qs,pA,TA,IA,vs][Math.floor(V/5)],rA));let k=xt(b);Ti(k,-.193,0,.904,.317,sA,1.556),M.action=[V=>k.position.x=V*.628]}let g=r("fence",.112,1.648,"The Fence","Carnegie Mellon","Hand-painted on the Cut",[0,.68,0],sA);{let b=ke(g.root,0,.07,0,.205),k=le(13837888,7829367),V=le(10296378,3750201);$(b,0,.001,0,3.409,.014,.368,le(15982527,Ft),.007),Lt(b,Xu(),k,0,0,0).userData.mural=!0,g.finish=Vu();let F=ke(b,1.421,.01,.122);Ce(F,0,.046,0,.051,.092,k);for(let w of[.009,.093])Ce(F,0,w,0,.055,.009,Ft);Ce(F,0,.099,0,.047,.007,V);let O=xt(F,0,.093,0);ft(O,[0,0,0],[.086,.103,.01],.009,le(14980174)),$(O,.098,.116,.011,.044,.028,.014,rA).rotation.z=-.66,$(O,.116,.139,.011,.041,.034,.013,k).rotation.z=-.66,g.action=[w=>O.rotation.z=w*.72]}let d=r("skywalk",-2.328,.671,"Walking to the Sky","Carnegie Mellon","Campus art",[-.65,2.68,0],IA);{let w=function(T,U,y){let R=ke(V,T,0,0);R.scale.setScalar(y);let L=le([14439762,3701905,3758460,3685193,14965576,2586485,16035657][U],U%2?6449009:9672091);for(let W of[-1,1]){let ee=U%2?-W:W,Z=[-.018,.458,W*.062],C=[ee*.114+.051,.26,W*.065],j=[ee*.215,.047,W*.06];ft(R,Z,C,.052,F),ft(R,C,j,.039,F),Ke(R,j[0]+.032,.029,j[2],.09,.033,.041,F,9);let ne=[-ee*.109,.562,W*.114],de=[-ee*.217+.046,.422,W*.125];ft(R,[.032,.727,W*.111],ne,.036,L),ft(R,ne,de,.027,O),Ke(R,...de,.033,.047,.033,O,8)}Ce(R,0,.598,0,.117,.32,L,.126,10).rotation.z=-.141,(U===0||U===3)&&Ce(R,-.023,.455,0,.171,.202,L,.104,10),Ce(R,.049,.779,0,.046,.094,O),Ke(R,.066,.89,0,.096,.127,.091,O,10),Ke(R,.04,.943,0,.105,.097,.1,F,10),Ke(R,.156,.879,0,.024,.028,.032,O,8),(U===0||U===4)&&Ke(R,-.063,.882,0,.062,.121,.061,F,9)},b=ke(d.root,0,.025,0,Ye-.038);Ce(b,0,.054,0,.236,.12,Ft);let k=ke(b,0,.094,0);k.rotation.z=75*Ye/180,ft(k,[0,0,0],[4.56,0,0],.036,le(10201781,10462380),16);let V=xt(k,0,.036,0),F=le(3094602,5263704),O=le(14257507,10065810);[.34,.402,.454,.39,.434,.441,.403].forEach((T,U)=>w(.665+U*.529,U,T)),d.action=[T=>V.position.x=T*.147],[[-.339,-.082,.406],[-.826,-.029,.368],[-.598,.131,.259]].forEach(([T,U,y],R)=>{let L=ke(b,T,.023,U,1.28);L.scale.setScalar(y);for(let W of[-1,1])ft(L,[W*.069,.04,W*.055],[W*.064,.526,0],.045,F);Ce(L,0,.586,0,.143,.384,le([sA,IA,pA][R],Ot),.131);for(let W of[-1,1])ft(L,[W*.128,.716,0],[W*.184,.404,.072],.037,O);Ke(L,0,.882,.016,.116,.133,.12,O),Ke(L,0,.904,-.054,.124,.124,.105,F)})}let x=r("grove",0,0,"Campus walks","Pittsburgh","Architecture and research",[-2.68,1.27,-.52],Zu);[[-2.73,-1.54,1.09],[-2.99,-.711,.84],[-3.35,-.161,.863],[-3.47,.507,1.261],[-3.29,1.218,.573],[-.49,-3.47,1.14],[.35,-3.11,1.418],[.94,-2.86,.994],[3.932,-.211,.839],[3.92,-.83,1.11],[3.38,-1.878,1.18]].forEach(([b,k,V],F)=>{let O=yr(x.root,b,k,V,0,F+1);x.action??=[],x.action.push(w=>O.rotation.z=w*.1*Math.cos(F))});let E=.524,m=Math.cos(E),B=Math.sin(E),z=-4.71,Y=4.01,H=5.88,I=b=>z+b*m,S=b=>Y-b*B,X=new qA([[-13.56,5.54],[-12.61,6.89],[-11.08,7.49],[-9.48,6.72],[I(-3.25),S(-3.25)],[I(-1.62),S(-1.62)],[I(0),S(0)],[I(1.62),S(1.62)],[I(3.25),S(3.25)],[.163,3.04],[2.27,2.836],[4.86,1.141],[7.31,-.91],[9.53,-1.173],[11.81,-1.84],[12.85,-2.6]].map(([b,k])=>MA(b,.217,k))),ae=r("route",0,0,"Three cities, one route","The places I\u2019ve lived","From architecture to product design",[5.33,.65,.55],IA).root,fe=(b,k=0,V=0)=>{let F=X.getPointAt(b),O=X.getTangentAt(b);return[F.x-k*O.z,F.y+V,F.z+k*O.x]},ce=X.getLength(),he=4.47/ce,Be=1-3.46/ce,me=he*ce-1.46,Oe=Array.from({length:281},(b,k)=>{let V=dA.lerp(me,ce,k/280),F=V/ce,O=1-dA.smoothstep(Math.min((V-me)/1.04,(ce-V)/1.36),0,1),w=X.getPointAt(F),T=X.getTangentAt(F);return(U,y)=>[w.x-U*T.z,w.y+y-(.288+.22*Math.abs(U))*O,w.z+U*T.x]});function Ge(b,k,V,F,O=.004){let w=V+k/2,T=V-k/2,U=[[-b,w+O],[0,w+O],[b,w+O],[b+O,w],[b+O,T],[b,T-O],[0,T-O],[-b,T-O],[-b-O,T],[-b-O,w]],y=[],R=U.length,L;for(let ee of Oe){let Z=U.map(([C,j])=>ee(C,j));if(L)for(let C=0;C<R;C++){let j=(C+1)%R;y.push(...L[C],...L[j],...Z[C],...Z[C],...L[j],...Z[j])}L=Z}let W=new Yt;return W.setAttribute("position",new yt(y,3)),W.computeVertexNormals(),Lt(ae,W,F,0,0,0)}_e(Ge(.456,.145,-.135,Ft)),_e(Ge(.478,.082,-.048,it)),_e(Ge(.313,.016,.009,le(12182010,15001576))),mA(Ge(.478,.176,-.101,it,.008));for(let b of[-.181,.181]){let k=Oe.map(V=>V(b,.03));_e(Vt(ae,k,.017,Ot,280)),BA(ae,k)}for(let b of[.627,.664,.703,.746,.788]){let k=fe(b);Ce(ae,k[0],-.401,k[2],.095,.83,Ft,.138),Ce(ae,k[0],-.78,k[2],.193,.132)}let nt=r("bridge",z,Y,"The yellow bridges","Pittsburgh","A crossing between disciplines",[0,2.19,0],pA);{let b=ke(nt.root,0,0,0,E),k=le(16634712,16775658),V=le(16037940,15196628);for(let w of[-1,1]){let T=w*1.682;$(b,T,-.345,0,.493,.993,1.46,it,.06),$(b,T,-.756,0,.658,.278,1.627,Ft,.056);for(let U of[-1,1]){let y=U*.498;$(b,T,1.13,y,.162,1.911,.126,k,.013);for(let R of[.221,.491,1.861,2.106]){let L=$(b,T,R,y,.226,.118,.178,k,.009);(R===.491||R===1.861)&&_e(L)}$(b,T,2.194,y,.174,.072,.137,V)}Vt(b,Array.from({length:11},(U,y)=>[T,1.604+.294*Math.sin(y/10*Ye),-.479+y*.0958]),.067,k,20),$(b,T,1.976,0,.121,.134,.998,k,.012);for(let U=-3;U<=3;U++)_e($(b,T,1.87,U*.119,.042,.16,.038,k))}let F=w=>Math.abs(w)<=1.682?.98+1.121*(w/1.682)**2:2.1-1.27*(Math.abs(w)-1.682);for(let w of[-1,1]){let T=w*.508;$(b,0,.264,T,H,.131,.075,k),_e($(b,0,.397,T,H,.039,.044,k)),Vt(b,Array.from({length:61},(U,y)=>{let R=(y/60-.5)*H;return[R,F(R),T]}),.053,k,120);for(let U=-16;U<=16;U++){let y=U*.175,R=$(b,y,(F(y)+.313)/2,T,.025,F(y)-.313,.025,V);_e(R),U%3===0&&w===1&&BA(b,[[y,.313,T],[y,F(y),T]])}}let O=xt(b,0,0,0);for(let w=0;w<2;w++)Ti(O,-1.03+w*.249,.375,.22,.317,w?Qs:TA,-.3);nt.action=[w=>O.position.x=w*1.64]}let mt=r("cn",9.31,-4.37,"CN Tower","Toronto","My current home base",[0,5.42,0],Qs);{let k=4.489689696925884,V=7.18*447/553.33,F=mt.root;Ce(F,0,.036,0,.786,.093,it,.76,56),Ce(F,0,.122,0,.636,.124,Ft,.633,56),Ce(F,0,k*.5,0,.177,k,le(16768974,Ft),.101,36);for(let T=0;T<3;T++){let U=ke(F,0,0,0,T*2*Ye/3+.49),y=new Zt;y.moveTo(.114,.147),y.lineTo(.465,.147),y.quadraticCurveTo(.247,1.58,.123,k-.056),y.lineTo(.063,k-.056),y.closePath(),Lt(U,new nA(y,{depth:.077,bevelSize:.008,bevelThickness:.008,bevelSegments:2}),le(La),0,0,-.0385),_e(ft(U,[.179,.201,.059],[.095,k-.08,.059],.0117,le(8559015,10332082))),_e(ft(U,[.183,.218,-.061],[.094,k-.08,-.061],.012,Ft))}let O=xt(F,0,k,0);Bi(O,[[.097,-.246],[.151,-.172],[.307,-.109],[.308,-.081],[.35,-.071],[.365,-.035],[.365,.036],[.355,.04],[.315,.048],[.294,.138],[.136,.187],[0,.194]],0,0,0,le(16767690),64);let w=le(8016231,7831690);for(let[T,U,y]of[[-.086,.314,.041],[.008,.369,.061],[.126,.294,.046]])_e(Ce(O,0,T,0,U,y,w,U,64));_e(Ce(O,0,-.039,0,.369,.026,le(15165538,Ft),.372,64));for(let T=0;T<36;T++){let U=ke(O,0,0,0,Ye*T/18);_e($(U,0,.008,.373,.012,.064,.009,Ft))}Ce(F,0,(k+V)/2,0,.091,V-k,le(16772321),.065,32),Bi(F,[[.062,-.109],[.136,-.061],[.139,.041],[.097,.068],[.082,.196],[.033,.198]],0,V,0,le(La),32),Ce(F,0,V,0,.141,.051,w,.141,32),Ce(F,0,(7.18+V)/2,0,.048,7.18-V,Ft,.012,24);for(let T=0;T<5;T++)_e(Ce(F,0,V+.234+T*.247,0,.051-.007*T,.095,le(16674923,12698049)));mt.action=[T=>{O.rotation.y=T*.499,O.position.y=k+.081*T}]}let dt=r("maples",9.75,-3.68,"Maple grove","Toronto","Personal projects",[1.74,2.41,.36],La);{let w=function(y,R,L,W){let ee=ke(dt.root,y,.01,R,W*.375);ee.scale.setScalar(L),Ce(ee,0,.267,0,.037,.54,O,.018,10);let Z=mA(ke(ee,0,.713,0,-W*.375)),C=new Zt;C.moveTo(0,-.295),C.bezierCurveTo(-.118,-.331,-.318,-.281,-.285,-.159),C.bezierCurveTo(-.429,-.115,-.379,.101,-.251,.138),C.bezierCurveTo(-.317,.268,-.145,.317,-.1,.297),C.bezierCurveTo(.012,.454,.203,.341,.199,.206),C.bezierCurveTo(.376,.211,.383,.044,.329,-.019),C.bezierCurveTo(.445,-.19,.264,-.287,.174,-.241),C.quadraticCurveTo(.139,-.334,0,-.295),Lt(Z,new nA(C,{depth:.038,bevelEnabled:!1,curveSegments:16}),it,0,0,-.019),Z.rotation.x=-.55,Z.rotation.z=.22*Math.sin(2.456*W);for(let j=0;j<6;j++){let ne=j*2.3999,de=j===5?0:.17,Qe=_e(ke(ee,0,0,0,ne)),Te=j===5?.897:.574+j*.048;ft(Qe,[0,.289+j*.045,0],[de,Te,0],.014,O);let We=V[(W+j%2)%V.length];Lt(Qe,new rs(.18),We,de,Te,0).scale.set(1,1.024,.897);for(let se=0;se<4;se++){let Pe=ke(Qe,de,Te,0,se*Ye/2+.73);F(Pe,0,.016,.149,.135,se%3?We:V[(W+1)%6]).rotation.set(-.48,0,Math.sin(ne+se)*.84)}}},b=[[0,.97],[-.17,.657],[-.323,.767],[-.263,.326],[-.405,.431],[-.49,.579],[-.529,.421],[-.799,.46],[-.722,.206],[-.86,.175],[-.442,-.165],[-.521,-.314],[-.059,-.25],[-.038,-.568]],k=new Zt(b.concat(b.slice(1).reverse().map(([y,R])=>[-y,R])).map(([y,R])=>new Le(y,R))),V=[14827321,16680533,16100158,12792899,16758398,16217172].map((y,R)=>le(y,[12370369,14211288,15131361,11252661,15197926,13818075][R])),F=(y,R,L,W,ee,Z)=>{let C=Lt(y,new nA(k,{depth:.062,bevelEnabled:!1}),Z,R,L,W);return C.scale.setScalar(ee),C},O=le(9657670,8750730);[[1.118,-.524,1.867,1],[2.34,-.146,2.019,0],[3.12,.63,1.238,2],[.636,.337,1.243,3],[-2.99,-.399,1.576,0],[-2.056,.316,1.084,2],[-1.428,1.252,1.262,1],[-3.313,.682,.91,4]].forEach(y=>w(...y));let T=ke(dt.root,1.417,0,.932,.319);for(let y=0;y<3;y++)$(T,0,.21,.088-y*.088,.884,.039,.075,O,.007),y!==2&&$(T,0,.323+y*.09,-.117,.884,.074,.045,O,.007);for(let y of[-1,1])$(T,y*.339,.099,.004,.048,.205,.181,Ct),$(T,y*.339,.31,-.137,.045,.287,.047,Ct);for(let y=0;y<21;y++){let R=1.757+1.44*Math.sin(y*1.73),L=.708+.475*Math.sin(y*3.777);_e(F(dt.root,R,.018,L,.061+y%4*.012,V[y%6])).rotation.set(-Ye*.5,0,y)}let U=[];for(let y=0;y<5;y++){let R=xt(dt.root,0,1,0);F(R,0,0,0,.133,V[y%4]),U.push((L,W)=>{let ee=(W*2+y*.37)%1;R.position.set((y%2?2.4:1.2)+Math.sin(ee*5+y)*.42,1.81-1.755*ee,.3+.725*ee),R.rotation.set(-.73*ee,.75*Math.sin(ee*5+y),y+ee*4),R.scale.setScalar(Math.max(1e-4,L*Math.sin(Ye*ee)))})}dt.life=(y,R)=>{for(let L of U)L(y,R)}}let Pt=r("city",9.75,-3.68,"Toronto","Ontario, Canada","Product design and daily life",[-1.96,2.98,-1.45],IA);for(let[b,k,V,F]of[[-2.48,-1.24,1.69,.68],[-1.62,-2.07,2.34,.72],[.44,-2.36,1.33,.59],[1.25,-2.27,2.16,.659],[2.26,-1.49,1.74,.61]]){let O=xt(Pt.root,b,0,k,.44);$(O,0,V/2,0,F,V,F,le(IA,13819106),.014);for(let w=0;w<V;w+=.248)_e($(O,0,w,0,F+.035,.057,F+.036));for(let w of[.39,.71]){let T=F/2+.003;BA(O,[[-T,w*V,T],[T,w*V,T],[T,w*V,-T],[-T,w*V,-T],[-T,w*V,T]])}$(O,0,V,0,F+.035,.094,F+.035),$(O,0,V+.062,0,F*.65,.116,F*.6,Ft),Pt.action??=[],Pt.action.push(w=>O.scale.y=1+w*.061)}function Mt(b,k,V){let F=X.getLength(),O=[];return b.cars=[],b.railEnd=MA(...fe(k+V/F)),b.drive=w=>{b.progress=w;let T=V*w;for(let{m:U,offset:y}of O){let R=k+(y+T)/F;U.position.set(...fe(R,0,.045));let L=X.getTangentAt(R);U.rotation.y=Math.atan2(-L.z,L.x)}},(w,T,U=!1)=>{O.push({m:w,offset:T}),U||b.cars.push(w)}}{let b=he,k=r("ding",0,0,"Ding ding","Hong Kong","Explore Pixel Hong Kong",fe(b,0,1.17),Es),V=le(Es,13954278),F=le(4744308,10136241),O=xt(k.root),w=1.485,T=.61,U=1.224;O.scale.setScalar(.816);for(let L of[-1,1])Ce(O,w*.288*L,.109,0,.116,T*.917,Ot,.116).rotation.x=Ye/2;$(O,0,U*.5+.137,0,w,U,T,V,.075);let y=L=>{$(O,0,L,0,w+.012,.312,T+.013,F,.041);for(let W of[-1,1]){for(let ee=1;ee<6;ee++)$(O,-w/2+w*ee/6,L,W*.31,.039,.323,.037,it);$(O,W*w/2,L,0,.025,.323,.036,it);for(let ee of[-1,1])$(O,W*(w/2-.033),L,ee*.282,.071,.36,.064,V,.013)}};y(.591),y(1.115),$(O,0,.841,0,w+.014,.131,T+.014,it,.02),$(O,0,U+.155,0,w+.018,.091,T+.047,it,.044),$(O,0,U+.219,0,w*.49,.064,.36,rA,.017),ft(O,[.16,U+.239,0],[-.23,U+.432,0],.024,Ot),ft(O,[-.23,U+.432,0],[.061,U+.583,0],.022,Ot),ft(O,[.061,U+.583,-.164],[.061,U+.583,.164],.021,Ot);for(let L of[-1,1])Ce(O,L*w*.5,.331,0,.06,.034,pA).rotation.z=Ye/2;Mt(k,b,1.89)(O,0),k.drive(0)}{let b=Be,k=r("ttc",0,0,"TTC streetcar","Toronto","See selected work",fe(b,0,.779),sA),V=le(15292500,11183781),F=le(3490912,7567747),O=Mt(k,b,-2.17);for(let w=-2;w<=2;w++){let T=xt(k.root);O(T,w*.821);let U=ke(T,0,0,0,w<0?Ye:0),y=Math.abs(w)===2;for(let R of[-.235,.235])Ce(U,R,.064,0,.067,.304,Ct,.067,14).rotation.x=Ye/2;$(U,0,.114,0,.738,.091,.304,Ct,.026),$(U,0,.197,0,.771,.192,.335,it,.039),$(U,0,.148,0,.782,.079,.342,V,.024),$(U,0,.339,0,.772,.178,.342,F,.016),$(U,0,.441,0,.774,.078,.363,V,.024),$(U,0,.492,0,.663,.036,.29,Ft,.017);for(let R of[-1,1]){for(let L of[-.27,-.106,.083,.265])$(U,L,.327,.172*R,.013,.153,.013,9738913);if(w%2!==0){$(U,0,.267,.172*R,.272,.284,.013,F);for(let L of[-.129,0,.129])$(U,L,.267,.181*R,.013,.284,.014,Ot)}}if(y){$(U,.393,.202,0,.212,.21,.333,V,.054),$(U,.416,.335,0,.113,.204,.323,F,.029).rotation.z=.378,$(U,.386,.438,0,.108,.076,.338,V,.022);for(let R of[-1,1])$(U,.5,.215,R*.106,.015,.034,.065,pA,.005);$(U,.457,.386,0,.011,.035,.179,le(16755795),.004).rotation.z=.379}if(w===0){for(let R of[-.067,.067])_e(ft(U,[-.17,.497,R],[.154,.616,R],.011,Ct)),_e(ft(U,[.154,.616,R],[-.059,.732,R],.012,Ct));BA(U,[[-.17,.497,0],[.154,.616,0],[-.059,.732,0]]),OA(U,[-.059,.73,-.147],[-.059,.73,.147],.013,Ct)}if(w<2){let R=xt(k.root);O(R,(w+.5)*.821,!0);for(let L=-1;L<=1;L++)$(R,.029*L,.279,0,.039,.378,.327,L===0?Ct:Ot,.012)}}k.drive(0)}let Ee=le(2695213,3750208),be=le(1709346,2500137),Je=le(16037719,12565686),rt=le(16761761,16316663);function tt(b,k,V,F,O,w=!1,T=!1){let U=[],y=[];for(let L=0;L<k.length;L++)for(let W=0;W<=V;W++)if(U.push(...O(k[L],W/V,L)),W&&L){let ee=L*(V+1)+W,Z=ee-V-2,C=Z+1,j=ee-1;w?y.push(Z,j,C,C,j,ee):y.push(Z,C,j,C,ee,j)}let R=new Yt;R.setAttribute("position",new yt(U,3)),R.setIndex(y),T&&(R=R.toNonIndexed()),R.computeVertexNormals(),Lt(b,R,F,0,0,0)}function wt(b,k,V,F,O=.008){let w=new Zt(k.map(([T,U])=>new Le(T,U)));return Lt(b,new nA(w,{depth:O,bevelEnabled:!1}),V,0,0,F)}function Bt(b,k,V,F=!1){tt(b,k,F?14:32,V,([O,w,T,U=0],y)=>[Math.sin(2*Ye*y)*w,O,Math.cos(2*Ye*y)*T+U],!1,F)}function P(b,k){Ke(b,0,-.08,-.117,.281,.262,.169,Ee,24);for(let O of[-1,1])Ke(b,.214*O,-.167,-.094,.085,.161,.127,Ee,20).rotation.z=O*.238,k!==1&&(Ke(b,.238*O,-.261,-.089,.105,.047,.116,Ee,16).rotation.z=-O*.046);let V=k===2,F=k===1;for(let O of[-1,1]){let y=function([L,W,ee,Z],C,j){let ne=Z+(O*Ye-Z)*C,de=Math.sin(C*Ye),Qe=F?0:Math.max(0,1-Math.abs(j-13)/3);return[W*Math.sin(ne)-.033*Math.max(0,1-j/7)*(1-C),L+(w?.009:0)*Math.sin(C*Ye)*Math.max(0,1-j/8)+Qe*(.023*Math.cos(C*16)+.047*(1-C)),-.037+ee*Math.cos(ne)+Qe*(.042*de+.012*Math.sin(C*18))]},w=O===1,T=F?-.13:-.264,U=[[.354,.003,.003,T],[.347,.081,.095,T],[.322,.164,.169,T],[.275,.229,.222,T],[.223,.267,.265,T],[.193,.285,.284,w?.021:-.523],[.151,.302,.292,w?.445:-.799],[.104,.311,.292,w?.768:-.98],[.033,.314,.301,w?.927:-1.18],[-.051,.309,.29,w?1.05:-1.28],[-.146,.306,.284,w?1.13:-1.3],[-.22,F?.281:.318,.276,w?1.19:-1.31],[-.271,F?.226:.34,.259,w?1.243:-1.312],[-.302,F?.154:V?.405:.374,.25,w?1.41:-1.4],[-.328,F?.145:.257,.234,w?1.56:-1.53],[-.313,.175,.162,w?1.67:-1.69],[-.204,.188,.15,w?1.66:-1.66],[-.08,.209,.21,w?1.17:-1.41],[.125,.217,.207,w?.77:-.943],[.167,.211,.211,T],[.223,.031,.045,T]];tt(b,U,V?10:28,Ee,y,O===1,V),tt(b,U.slice(4,16),1,Ee,(L,W,ee)=>{let Z=y(L,0,ee+4);return W&&(Z[0]*=.697,Z[1]-=.017,Z[2]-=.088),Z},O===-1);for(let L=0;L<(F?1:3);L++){let W=U.slice(1,14).map((ee,Z)=>{let C=y(ee,.055+L*.108+.035*Math.sin(Z*.46+L),Z+1);return[C[0]*1.005,C[1]+.001,C[2]*1.007]});_e(Vt(b,W,V?.0036:.0026,le(L%2?4338759:5258568,4737356),18))}}}function _(b,k,V){let F=k===1,O=k===2,w=V==="clara",T=V==="guest",U=w?rt:le(T?14786168:16764077,15527147),y=T?be:le(5715013,5525847);if(Bt(b,F?[[-.221,.003,.003,.028],[-.217,.095,.108,.024],[-.191,.168,.17,.021],[-.154,.216,.209,.014],[-.086,.251,.232,.008],[0,.267,.245],[.081,.26,.233],[.188,.221,.192],[.26,.164,.122],[.29,.02,.02]]:[[-.252,.005,.005,.037],[-.234,.089,.096,.033],[-.201,.142,.159,.022],[-.142,.2,.194,.017],[-.074,.237,.226,.009],[0,.25,.242],[.092,.242,.224,.004],[.16,.229,.206,.005],[.224,.184,.148],[.272,.12,.1],[.28,.01,.01]],U,O),w)P(b,k);else if(Ke(b,0,.077,-.093,.286,.291,.24,y,18),T){for(let Z=-2;Z<=2;Z++)Ke(b,Z*.092,.219-.03*Math.abs(Z),.119,.109,.104+.018*Math.sin(Z*8),.12,y);for(let Z of[-1,1])Ke(b,Z*.228,.111,.057,.049,.117,.083,y)}else{for(let Z of[-1,1])Ke(b,Z*.222,-.115,-.057,.144,.484,.153,y,20).rotation.z=Z*.147,Ke(b,Z*.148,.208,.124,.146,.077,.127,y,18).rotation.z=-Z*.54;Ke(b,0,-.196,-.204,.31,.43,.122,y)}for(let Z of[-1,1]){Ke(b,.245*Z,-.064,.008,.045,.073,.041,U,12),w&&Z<0&&(Ke(b,.255*Z,-.114,.032,.018,.02,.021,Je,10),F||Ke(b,.258*Z,-.145,.033,.018,.023,.018,iA,10));let C=ke(b,Z*.107,.001,.215,Z*.436);if(F?Vt(C,[[-.029,-.008,.007],[-.019,.01,.009],[.001,.015,.009],[.021,.009,.009],[.029,-.008,.007]],.0075,be,9):(Ke(C,0,.001,.005,O?.013:.018,O?.029:.024,.012,be,14),O||(Ke(C,-.004,.011,.016,.005,.005,.003,it,8),Vt(C,[[-.022*Z,.006,.006],[.004*Z,.022,.009],[.026*Z,.016,.006],[.034*Z,.021,.006]],.004,be,7))),Vt(C,[[-.037*Z,.104,-.013],[0,.115,-.016],[.033*Z,.105,-.022]],.0065,w?Ee:y,7),Ke(b,.154*Z,-.085,F?.194:.175,F?.052:.038,.017,.009,le(16746362,15523803),12).rotation.y=.68*Z,w){let j=ke(b,.111*Z,-.004,.252,.16*Z),ne=F?.098:.092;_e(Lt(j,new gi(ne,O?.013:F?.0085:.0064,7,42),O?le(7616819,4473924):be,0,0,0)),BA(j,Array.from({length:33},(de,Qe)=>[ne*Math.cos(Ye*Qe/16),ne*Math.sin(Ye*Qe/16),0])),Ke(j,.097*Z,.007,0,.009,.007,.009,Je,8),Vt(b,[[.207*Z,.002,.237],[.24*Z,.009,.157],[.273*Z,.017,.061],[.27*Z,-.012,-.006]],.006,Je,9)}}w&&Vt(b,[[-.02,.009,.27],[0,.018,.272],[.02,.009,.27]],.006,Je,7),Ke(b,0,-.055,.232,.018,.015,.017,U,10);let L=le(7086641,6572359),W=F?-.104:-.122,ee=F?.234:.219;Vt(b,[[-.048,W,ee-.005],[-.021,W-.013,ee-.002],[.005,W-.015,ee-.002],[.031,W-.009,ee],[.049,W+.004,ee-.005]],F?.007:.006,L,12)}function ie(b,k){Vt(b,Array.from({length:25},(V,F)=>[.341*Math.cos(Ye*F/24),.006+.391*Math.sin(Ye*F/24),-.03]),.024,Ct,26);for(let V of[-1,1])Ke(b,.314*V,-.011,-.005,.077,.128,.122,be,14),Ce(b,.369*V,-.005,-.005,.103,.051,k,.092,24).rotation.z=-V*Ye/2,Ce(b,.399*V,-.004,-.005,.061,.012,Je,.061,20).rotation.z=-V*Ye/2}function re(b,k,V,F,O=!1,w=0,T="clara",U=!1,y=!1){let R=ke(b,k,0,V,w),L=T==="clara",W=[];if(!O&&!y){Ce(R,0,.37,0,.265,.092,ye,.265,24);for(let ne of[-1,1])for(let de of[-1,1])ft(R,[ne*.17,0,de*.17],[ne*.119,.344,de*.119],.021,Ve)}for(let ne of[-1,1]){let de=ne*.105,Qe=O?0:.289;ft(R,[de,.479,0],[de,.402,Qe],.087,Ct),Ke(R,de,.402,Qe,.08,.081,.081,Ct,11),ft(R,[de,.402,Qe],[de,.11,Qe],.065,Ct),Ke(R,de,.069,Qe+.052,.083,.07,.149,Ee,10)}let Z=xt(R,0,O?.051:0,0),C=[-1,1].map(ne=>xt(Z,ne*.192,.813,0)),j=xt(Z,0,1.162,.021,0);for(let ne of L&&e?[0,1,2]:[0]){let de=[],Qe=(xe,...qe)=>{let Ue=xt(xe,...qe);return Ue.visible=ne===0,de.push(Ue),Ue},Te=Qe(Z),We=ne===1,pt=ne===2,se=L?pt?le(2440035,3488074):le(16774887,16316405):le(F,12237756),Pe=le(2895938,3619394);if(Bt(Te,[[.42,.198,.144],[.489,.195,.151],[.636,.192,.148],[.774,.233,.162],[.832,.219,.142],[.877,.138,.104],[.898,.075,.074],[.898,0,0]],se,pt),Ce(Te,0,.929,0,.077,.175,L?rt:ht),L&&ne===0){for(let xe of[-1,1]){let qe=wt(Te,[[.004*xe,.867],[xe*.063,.807],[xe*.121,.877],[xe*.082,.939]],it,.102);qe.rotation.x=-.619,qe.position.z=.575,qe.position.y=.112}wt(Te,[[-.037,.864],[.037,.864],[.02,.808],[.049,.548],[0,.492],[-.049,.548],[-.02,.808]],be,.161);for(let xe=-3;xe<=3;xe++)xe&&Vt(Te,[[.053*xe,.48,.158-xe*xe*.006],[.054*xe,.63,.149-xe*xe*.005],[.055*xe,.78,.165-xe*xe*.0055]],.0018,le(14014956,14540253),7)}if(We){Ce(Te,0,.871,0,.167,.051,Pe,.114),$(Te,0,.656,.161,.033,.412,.022,Pe);for(let xe=0;xe<4;xe++)Ke(Te,0,.524+xe*.095,.18,.015,.015,.009,Je,9)}if(pt){Vt(Te,[[-.099,.891,.053],[-.062,.828,.137],[0,.782,.169],[.066,.827,.138],[.099,.892,.058]],.005,Je,14),Ke(Te,0,.767,.173,.014,.022,.009,Je,10);for(let xe=0;xe<4;xe++)for(let qe=-1;qe<=1;qe++){let Ue=qe*.83+(xe%2?.31:-.127),ct=ke(Te,Math.sin(Ue)*.206,.502+xe*.073,Math.cos(Ue)*.161,Ue);for(let ot=0;ot<5;ot++)Ke(ct,.017*Math.sin(ot*1.257),.017*Math.cos(ot*1.257),0,.01,.013,.009,iA,7).rotation.z=-ot*1.257;Ke(ct,0,0,.005,.011,.01,.01,Je,7)}}if(O){$(Te,0,.68,-.208,.39,.45,.191,le(F,rA),.062);for(let xe of[-1,1])ft(Te,[xe*.14,.582,.131],[xe*.161,.874,.017],.019,Ve)}let De=Qe(j,0,We?.039:pt?.034:0,0),Se=We?1.216:pt?.861:L?1:.953;De.scale.setScalar(Se),_(De,ne,T),U&&ie(De,le(F,Ot));for(let[xe,qe]of[-1,1].entries()){if(y){let ut=ke(Te,qe*.193,.815,0),v=ne===0&&qe===1,N=ne===0?[qe*(v?.17:.095),-.284,.135]:[qe*.083,-.256,.113],G=v?[.012,.226,.305]:ne===0?[qe*.054,-.621,.144]:[qe*(ne===1?-.071:-.008),-.043,.294],K=We?.09:.072;Ke(ut,0,0,0,K,K,K,se),ft(ut,[0,0,0],N,K,se,16),Ke(ut,...N,K,K,K,se),ft(ut,N,G,K*.8,se,16),Ke(ut,...G,.057,v?.079:.054,.056,rt,16),v&&(ft(ut,[.009,.251,.319],[-.028,.342,.246],.021,rt,12),Ke(ut,-.028,.342,.246,.021,.021,.021,rt,12),ft(ut,[.034,.159,.284],[.022,.195,.297],.066,it));continue}let Ue=Qe(C[xe]),ct=[qe*.078,-.098,.252],ot=[-qe*.069,O?.071:U?-.034:-.016,O?.456:U?.51:.519],At=We?.091:pt?.064:.075;Ke(Ue,0,0,0,At,At,At,se,10),ft(Ue,[0,0,0],ct,At,se,12),Ke(Ue,...ct,At,At,At,se,10),ft(Ue,ct,ot,At*.82,se,12),We&&ft(Ue,[ot[0]+.018*qe,ot[1]-.014,ot[2]-.044],ot,At*.86,Pe,12),Ke(Ue,...ot,.06,.053,.064,L?rt:ht,10)}if(y&&We)Ce(Te,0,.778,.324,.109,.175,le(4497041,rA),.121,32),Ce(Te,0,.867,.324,.109,.005,Ee,.109,32),Lt(Te,new gi(.057,.014,8,20),le(4497041,rA),-.126,.78,.319),Ke(Te,0,.788,.445,.03,.031,.007,it,12);else if(y&&pt){let xe=ke(Te,0,.771,.317,.1);$(xe,0,0,0,.358,.192,.129,Ct,.019),$(xe,0,.059,0,.361,.047,.135,rA,.013),$(xe,.029,.104,0,.142,.043,.108,be,.008);for(let[qe,Ue,ct]of[[.069,.081,be],[.103,.071,Ot],[.121,.062,be],[.13,.046,4618122]])Ce(xe,.023,.003,qe,Ue,.03,ct,Ue,24).rotation.x=Ye/2;Ke(xe,-.091,.057,.071,.015,.015,.01,sA)}W.push(de)}return L&&t.push(W),(ne,de)=>{j.rotation.x=y?-.027:U?-.022+.058*ne*Math.sin(de*3+k*6):O?-.025:.056+ne*(.074+.035*Math.sin(de*4)),j.rotation.y=y?-.169:U?(k?-.16*Math.sign(k):.29)+ne*(k?.15:.54)*Math.sin(de*1.49+k*5):O?-.195:-w*.4+.093*ne,j.rotation.z=y?.046:U?.047*Math.sin(k*3.3+1.08):.027,C[0].rotation.x=ne*(O?-.25:U?-.25-.2*Math.cos(de*3+k*6):-.145+.095*Math.sin(de*4.8)),C[1].rotation.x=-ne*(O?.25:.039)}}function ue(b,k,V,F,O,w,T,U,y,R){let L=r(b,k,V,T,U,U,[0,y,0],R);L.footprint=[F,O];let W=-.3,ee=b==="photography"?.066:0;mA(jA(L.root,_n(F,O,w),.458+ee,0,W-.458,0,it,0));for(let Z=0;Z<4;Z++){let C=1-Z*.038;_e(jA(L.root,_n(F*C,O*C,w),.11,0,W-.126-Z*.145,0,Ku(gc[b],Z,3),.015))}return L.table=ke(L.root,0,W,0),L}let ye=le(13998704,13947342),ge=le(16768941,15526632),ze=le(6503220,5592666),ht=le(16759443,15657701),Ve=le(16757573,12369087);function D(b,k,V,F,O=1){let w=ke(b,k,V,F);w.scale.setScalar(O),Ce(w,0,.111,0,.117,.222,le(15239526,rA),.155),Ce(w,0,.218,0,.169,.052,le(16426872),.169),Ce(w,0,.244,0,.132,.014,ze);for(let T=0;T<9;T++){let U=ke(w,0,.211,0,T*2.399),y=le([5342839,8825449,4102531][T%3],T%3?11845313:10331044),R=T%4*.055;ft(U,[0,0,0],[R,.24,0],.012,y),Ke(U,R,.21+R*.5,0,.068,.207,.029,y).rotation.z=-R*5}}function Q(b,k,V,F,O=1){let w=ke(b,k,V,F);w.scale.setScalar(O),Ce(w,0,.022,0,.121,.044,Ve),ft(w,[0,0,0],[-.077,.429,0],.019,Ct),ft(w,[-.077,.429,0],[.238,.623,0],.019,Ct),Ke(w,-.077,.429,0,.041,.041,.041,Ve);let T=ke(w,.268,.554,0);T.rotation.z=.435,Ce(T,0,0,0,.153,.163,le(4355960,Ot),.068,28),Ke(T,0,-.08,0,.093,.051,.093,pA)}function Ae(b,k,V,F){let O=ke(b,0,0,.012,k);mA($(O,0,.026,0,2.165,.049,1.757,it,.008));for(let L=0;L<10;L++)_e($(O,0,.026,(L-4.5)*.176,2.165,.049,.171,L%2?ge:le(16771010,Ft),.005));let w=ke(O,0,.052,0),T=F?1:-1,U=le(V,16185076);$(w,0,.856,-.842,2.191,1.732,.083,U,.016),$(w,T*1.053,.767,-.175,.093,1.548,1.357,U,.015),$(w,T*1.053,1.537,-.175,.106,.056,1.392,ge),$(w,0,1.726,-.842,2.21,.051,.102,ge);let y=ke(w,T*.387,.544,-.789),R=(L,W,ee)=>{let Z=new Zt;return Z.moveTo(-L,0),Z.lineTo(L,0),Z.lineTo(L,.551),Z.absarc(0,.551,L,0,Ye,!1),Z.closePath(),Lt(y,new nA(Z,{depth:.022,bevelEnabled:!1,curveSegments:18}),ee,0,0,W)};R(.507,0,it),R(.453,.023,le(10342364,13555932)),$(y,0,.51,.055,.034,1.023,.035),$(y,0,.54,.056,.953,.042,.038),$(y,0,0,.062,1.08,.071,.183,it,.01);for(let L of[-1,1])ft(y,[0,.551,.056],[L*.325,.875,.056],.015,it);return w}function pe(b,k,V,F){let O=ke(b,k,0,V);for(let w of[-1,1])for(let T of[-1,1])$(O,w*(F/2-.058),.331,T*.243,.066,.659,.065,ye,.008);$(O,0,.661,0,F,.08,.63,ye,.021),$(O,0,.558,.193,F-.073,.127,.18,ge,.01);for(let w of[-1,1])Ke(O,w*F*.244,.551,.292,.031,.019,.019,Ve);return ke(O,0,.707,0)}let Fe=ue("jewelry",11.66,4.92,1.625,1.409,1.75,"Made by Hand","Clay jewelry and fuse beads",1.69,Qs);{let b=Ae(Fe.table,-.39,16764624,!1);$(b,.623,.575,-.639,.673,1.15,.305,ge,.011);for(let U of[.25,.51,.78,1.05])$(b,.623,U,-.483,.622,.205,.042,ye,.009),$(b,.623,U,-.449,.126,.025,.05,Ve,.01);D(b,.632,1.144,-.594,.819),D(b,-.829,0,.678,.836);let k=re(b,.002,-.213,15102808),V=pe(b,.051,.375,1.66);Q(V,-.671,0,-.154,.861),$(V,-.032,.011,-.01,.777,.015,.482,le(9354684,Ft),.009);let F=xt(V,-.059,.039,-.033);for(let U=0;U<=22;U++){let y=U*Ye/22;Ke(F,.246*Math.cos(y),.008,.236*Math.sin(y)-.089,.021,.021,.021,U%3?it:Ve)}Ke(F,0,.014,.187,.039,.019,.051,le(16745569,rA));let O=ke(V,.543,.009,.038,-.153);Ce(O,0,.043,0,.132,.066,le(4356482,Ot),.137),Ce(O,0,.188,0,.083,.247,le(4356482,Ot),.161),Ke(O,0,.29,0,.162,.076,.138,le(4356482,Ot)),Ce(O,0,.365,0,.081,.107,le(4356482,Ot)),Vt(O,[[-.08,.369,-.003],[-.126,.302,.102],[0,.169,.12],[.126,.302,.102],[.08,.369,-.003]],.008,Ve),Ke(O,0,.142,.127,.024,.033,.015,Ve);for(let U=0;U<3;U++)Ce(V,-.624+U*.103,.048,.171,.047,.092,le([sA,Es,pA][U],rA));let w=Mc(O,0,.184,.184,.203),T=Mc(F,0,.096,.235,.181);Fe.action=[k,U=>F.rotation.x=.48*U],Fe.life=(U,y)=>{w(U,y*2%1/.46),T(U,(y*2+.57)%1/.42)}}let Me=ue("reading",-6.54,-5.1,1.596,1.435,3.175,"Reading & Writing","Papers, essays, and notes",1.64,vs);{let b=Ae(Me.table,.427,15063021,!0),k=ke(b,-.562,.01,-.625);for(let T of[-1,1])$(k,T*.409,.808,0,.062,1.61,.305,ye);for(let T=0;T<5;T++){$(k,0,.032+.385*T,0,.873,.048,.318,ge);for(let U=0;U<6&&T<4;U++){let y=.194+.1*Math.abs(Math.sin(U*4.35+T*2.659)),R=-.311+.118*U,L=.061+.385*T+y/2,W=[9023420,6577035,14647146,16303477,3043192,9548451][(U+T*5)%6];$(k,R,L,.036,.109,y,.183,le(W,[11251378,13882841,9869980][(U+T)%3]),.007);for(let ee of[1,-1])_e($(k,R,L+ee*y*.332,.129,.103,.012,.008,ge))}}let V=re(b,.124,-.11,6715308),F=pe(b,.018,.448,1.667);Q(F,-.701,.005,-.141,.817);for(let T=0;T<3;T++){let U=ke(F,-.414,.044+T*.075,.037,T*.16);$(U,0,0,0,.302,.074,.308,le([sA,Es,pA][T],rA),.008),$(U,.009,0,.009,.293,.049,.297,iA)}$(F,.133,.014,.03,.531,.027,.318,Ft,.009);let O=xt(F,.133,.018,.178);$(O,0,.181,0,.531,.358,.032,le(9739452,rA),.018),Ke(O,0,.184,.018,.044,.044,.011,it),$(F,.617,.008,.06,.285,.012,.358,iA).rotation.y=.163;for(let T=0;T<6;T++)$(F,.617,.017,T*.044-.063,.179,.005,.007,Ot);ft(F,[.436,.022,-.096],[.532,.022,.182],.012,sA),Ce(F,.595,.084,-.177,.091,.168,le(TA)),Ce(F,.595,.169,-.177,.078,.003,ze),D(b,.824,0,.721,.86);let w=[0,1].map(T=>{let U=Ir(F),y=Array.from({length:13},(R,L)=>{let W=L/12;return[.058*Math.sin(jn*W),.374*W,.015*Math.cos(jn*W)]});return Vt(U,y,.025,iA,22),(R,L)=>{let W=(L*3+T*.5)%1;U.visible=R>.01,U.scale.setScalar(.001+R*Math.sin(Ye*W)**.71),U.position.set(.573+T*.071+.065*W,.174+.516*W,-.177),U.rotation.y=T*Ye+.67*W}});Me.action=[V,T=>O.rotation.x=.124+.239*T],Me.life=(T,U)=>{for(let y of w)y(T,U)}}let $e=ue("photography",3.23,-11.91,3.61,2.36,2.19,"Travel & Photography","Five places, one camera",1.78,TA);{let Z=function(se,Pe,De,Se,xe,qe,Ue,ct,ot){let At=r(se,0,0,Ue,ct,ct,[Pe,De+qe,Se],ot),ut=xt(At.root,Pe,De,Se,xe);return At.stage=[Pe,De,Se,qe],At.action=[v=>ut.position.y=De+.083*v],{it:At,g:ut}},C=function(se,Pe){let De=Pe?3.127:2.398,Se=Pe?1.226:1.451,xe=mA(ke(se)),qe=(ct,ot,At,ut,v,N,G)=>{let K=MA(ot,At,ot),q=MA(ut,v,ut),oe=q.clone().sub(K);Ce(ct,...K.lerp(q,.5).toArray(),N,oe.length(),it,G,4).quaternion.setFromUnitVectors(MA(0,1,0),oe.normalize())};for(let ct=0;ct<4;ct++){let ot=ke(xe,0,0,0,ct*Ye/2);Pe?(qe(ot,.584,.048,.335,.639,.162,.124),qe(ot,.329,.626,.183,Se,.123,.087),Vt(ot,[[-.46,.216,.54],[-.316,.442,.457],[0,.541,.401],[.316,.442,.457],[.46,.216,.54]],.039,it,24)):(qe(ot,.551,.028,.284,.574,.123,.078),qe(ot,.284,.568,.121,Se,.078,.053))}Pe&&$(xe,0,.654,0,.95,.118,.95);let Ue=Pe?.58:.57;$(xe,0,Se,0,Ue,Pe?.121:.197,Ue),Ce(xe,0,(Se+De)/2,0,Pe?.266:.202,De-Se,it,.077,4).rotation.y=Ye/4,Ce(xe,0,De,0,.142,.146,it,.119,16),Ce(xe,0,(De+(Pe?3.541:3.285))/2,0,.05,(Pe?3.541:3.285)-De,it,.013)},j=function(se,Pe,De,Se,xe,qe,Ue,ct=!0){for(let ot=0;ot<4;ot++){let At=ke(se,0,0,0,ot*Ye/2);ft(At,[-De,Pe,De],[-xe,Se,xe],qe,Ue,7),ft(At,[-xe,Se,xe],[xe,Se,xe],qe*.78,Ue,7),ct&&(ft(At,[-De,Pe,De],[xe,Se,xe],qe*.565,Ue,5),ft(At,[De,Pe,De],[-xe,Se,xe],qe*.565,Ue,5))}},ne=function(se,Pe,De,Se,xe,qe,Ue=xe){$(se,0,Pe,0,De*1.87,Se,De*1.87,qe);for(let ct of[-1,1])$(se,0,Pe+ct*Se*.509,0,De*2.01,.033,De*2.01,Ue,.005);for(let ct=0;ct<4;ct++){let ot=ke(se,0,0,0,ct*Ye/2);for(let At=-3;At<=3;At++)$(ot,At*De*.305,Pe,De*.941,.015,Se,.013,xe)}},b=$e.table,k=le(2374994,6846339),V=le(4286585,9608357),F=le(10147521,15265518),O=le(16772553,16777215),w=le(16761397,15657437),T=le(12940363,12497839),U=le(10048324,10654864),y=le(15942960,11119017),R=le(8754586,13421772),L=le(7850982,14213604),W=2*Ye,ee=(se,Pe,De,Se,xe,qe,Ue,ct,ot=1)=>jA(se,_n(Se,xe,ot),Ue,Pe,qe,De,ct,.009);_e(ee(b,0,0,3.481,2.234,.005,.055,L,2.19)),ee(b,-.24,-.05,3.146,1.977,.069,.066,F,2.38),ee(b,-.14,-.59,2.798,1.316,.14,.076,O,2.29),ee(b,-2.028,.719,1.35,1.122,.126,.067,O,.49),ee(b,2.069,.717,1.143,1.128,.105,.055,F,.96),ee(b,-.07,1.162,1.321,1.006,.081,.079,O,.11);for(let se of[-1,1]){let Pe=ke(b,se*.956,.159,.907,-se*1.06);for(let De=0;De<6;De++)$(Pe,Math.sin(De*1.6)*.027,.002,(De-2.5)*.18,.29,.035,.149,iA,.016).rotation.y=.13*Math.sin(De)}{let{g:se}=Z("paris",-1.387,.228,-1.123,.199,3.5,"Eiffel Tower","Paris",15639673);se.scale.setScalar(.98),_e(se),C(se,!0);let Pe=[[.061,.591,.112],[.344,.452,.091],[.635,.344,.082],[.907,.254,.064],[1.21,.179,.052]];for(let Se=0;Se<4;Se++){let xe=ke(se,0,0,0,Se*Ye/2);$(xe,.591,.041,.591,.299,.082,.299,O,.017);for(let Ue=1;Ue<Pe.length;Ue++){let[ct,ot,At]=Pe[Ue-1],[ut,v,N]=Pe[Ue];for(let G of[-1,1]){for(let K of[-1,1])ft(xe,[ot+G*At,ct,ot+K*At],[v+G*N,ut,v+K*N],.021,U,7);ft(xe,[ot+G*At,ct,ot+At],[v-G*N,ut,v+N],.014,T,6),ft(xe,[ot+At,ct,ot+G*At],[v+N,ut,v-G*N],.014,T,6)}$(xe,v,ut,v,2*N+.027,.037,2*N+.027,T)}let qe=Ue=>[.482*Ue,.548-.372*(1-Math.sqrt(1-Ue*Ue)),.397+.153*Ue*Ue];Vt(xe,Array.from({length:25},(Ue,ct)=>qe(Math.sin((ct/24-.5)*Ye))),.032,U);for(let Ue=-4;Ue<=4;Ue++)ft(xe,qe(Ue*.208),[Ue*.091,.607,.411],.013,T);for(let Ue of[-1,1])ft(xe,[Ue*.294,.717,.342],[0,1.166,.217],.015,T)}ne(se,.656,.467,.102,U,k,T),ne(se,1.237,.287,.098,U,T,U);let De=.192;for(let Se=1;Se<=11;Se++){let xe=.049+.143*Math.pow(1-Se/11,2.05);j(se,1.288+(Se-1)*.166,De,1.288+Se*.166,xe,.017,U),De=xe}ne(se,3.141,.115,.081,U,k,T),Ce(se,0,3.228,0,.081,.109,U,.054,10),Ce(se,0,3.405,0,.022,.281,U,.011,9),Ke(se,0,3.548,0,.024,.024,.024,Ve,8)}{let{g:se}=Z("tokyo",1.398,.227,-1.057,-.31,3.535,"Tokyo Tower","Tokyo",16744550);se.scale.y=1.068,_e(se),C(se,!1);let Pe=le(16776692,it),De=[[.06,.567],[.307,.41],[.547,.299],[.792,.227],[1.046,.177],[1.268,.147],[1.47,.122],[1.68,.108],[1.87,.091],[2.061,.08],[2.25,.065],[2.428,.056]];for(let Se=1;Se<De.length;Se++){let[xe,qe]=De[Se-1],[Ue,ct]=De[Se],ot=[3,4,8,9].includes(Se)?Pe:y;if(j(se,xe,qe,Ue,ct,Se<4?.038:Se<7?.028:.022,ot,Se>=3),Se<4)for(let At=0;At<4;At++){let ut=ke(se,0,0,0,At*Ye/2);Se===1&&$(ut,qe,.044,qe,.244,.088,.244,Ft,.012);for(let v of[1,-1])ft(ut,[v*(qe-.123),xe,qe],[v*(ct-.069),Ue,ct],.021,ot),ft(ut,[v*qe,xe,qe],[v*(ct-.069),Ue,ct],.016,ot);Se===2&&Vt(ut,[[-.382,.267,.407],[-.27,.421,.355],[0,.491,.307],[.27,.421,.355],[.382,.267,.407]],.025,y,14)}}$(se,0,.148,0,.718,.291,.714,Pe,.015),$(se,0,.22,0,.731,.071,.722,k),$(se,0,.855,0,.111,1.11,.118,y),ne(se,1.464,.287,.184,y,k,Pe),$(se,0,1.459,0,.555,.028,.555,y),Ce(se,0,2.439,0,.131,.162,Pe,.131,14),Ce(se,0,2.423,0,.137,.082,k,.137,14);for(let Se=0;Se<8;Se++)Ce(se,0,2.568+.095*Se,0,.064-.0063*Se,.096,Se%2?Pe:y,.058-.0063*Se,12);Ke(se,0,3.284,0,.022,.027,.022,y,8)}{let{g:se,it:Pe}=Z("nyc",.015,.225,-1.322,-.18,2.49,"Statue of Liberty","New York",8898487);se.scale.setScalar(.876);let De=le(4431760,12174019),Se=le(8572593,15002087),xe=le(2716774,10397866),qe=le(14924679,14802651),Ue=(N,G,K,q,oe)=>Ce(se,0,N,0,K*.7071,G,oe,q*.7071,4).rotation.y=Ye/4,ct=new Zt(Array.from({length:22},(N,G)=>{let K=G%2?.507:.681;return new Le(K*Math.sin(G*Ye/11),K*Math.cos(G*Ye/11))}));jA(se,ct,.112,0,0,0,qe,.009),Ue(.17,.1,.794,.73,O),Ue(.295,.18,.671,.61,qe),Ue(.41,.051,.68,.68,O),Ue(.614,.379,.62,.51,qe),Ue(.798,.057,.627,.627,O),Ue(.904,.164,.522,.522,qe),Ue(1.001,.057,.651,.651,O),Ue(1.072,.091,.494,.481,R);for(let N=0;N<4;N++){let G=ke(se,0,0,0,N*Ye/2);for(let K=-1;K<=1;K++)$(G,.145*K,.902,.261,.071,.117,.008,V);$(G,0,.585,.292,.163,.248,.019,T).rotation.x=-.144}tt(se,[[1.109,.23,.19,0],[1.21,.221,.177,-.016],[1.493,.182,.142,.011],[1.637,.145,.119,.007],[1.799,.172,.116,0],[1.914,.224,.109,0],[1.979,.107,.068,0],[1.99,0,0,0]],50,De,([N,G,K,q],oe)=>{let ve=W*oe,Xe=1+.082*Math.sin(ve*10+1.25*N);return[q+Math.sin(ve)*G*Xe,N,Math.cos(ve)*K*Xe]},!1,!0);for(let N=0;N<4;N++)Vt(se,[[.173,1.944-.024*N,.064],[-.002,1.838-.044*N,.127],[-.154,1.79-.083*N,.077]],.017,N%2?xe:Se,9);for(let N=-1;N<=1;N++)Vt(se,[[.163,1.693+.088*N,.046],[-.039+.066*N,1.38,.153],[-.093+.091*N,1.12,.166]],.017,Se,9);Ce(se,0,2.008,0,.065,.165,De),Ke(se,0,2.117,-.037,.145,.166,.133,xe),Ke(se,0,2.103,.043,.117,.14,.109,Se),Ke(se,0,2.093,.147,.018,.028,.021,De,9);for(let N of[-1,1])ft(se,[N*.035,2.124,.138],[N*.073,2.13,.125],.009,xe,7);Ce(se,0,2.202,0,.164,.067,De,.137,22),Ce(se,0,2.224,0,.164,.024,Se,.158,22);for(let N=-3;N<=3;N++){let G=N*.443,K=ke(se,0,2.129,0);K.rotation.z=G,Ce(K,0,.225,-.004,.034,.219,Se,0,6)}ft(se,[.164,1.901,0],[.247,1.57,.038],.091,De,10);let At=ke(se,.23,1.754,.138,.33);At.rotation.z=-.378,$(At,0,.029,0,.199,.36,.082,xe,.009),$(At,0,.044,.044,.164,.291,.009,De),ft(se,[.248,1.59,.048],[.18,1.626,.205],.066,Se),Ke(se,-.162,1.883,.015,.099,.106,.106,De,11),ft(se,[-.168,1.89,.012],[-.327,2.071,.001],.096,De),ft(se,[-.313,2.043,.001],[-.335,2.073,.001],.108,Se),Vt(se,[[-.356,2.044,.075],[-.252,1.913,.121],[-.128,1.861,.092]],.017,Se,10),ft(se,[-.319,2.024,0],[-.407,2.36,.018],.057,Se),Ke(se,-.411,2.344,.021,.069,.079,.066,Se);let ut=ke(se,-.42,2.346,.015);Ce(ut,0,.082,0,.032,.319,De,.061,12),Ce(ut,0,.174,0,.128,.042,xe,.128,16),Ce(ut,0,.224,0,.069,.085,Se,.093,14);let v=xt(ut,0,.265,0);Ke(v,0,.053,0,.079,.101,.059,w,11),Ce(v,.015,.144,0,.07,.171,Ve,.002,8).rotation.z=-.342,Pe.action.push((N,G)=>v.scale.y=1+N*(.16+.124*Math.sin(6*G)))}{let{g:se}=Z("rome",-2.026,.204,.763,.324,1.075,"Colosseum","Rome",16556407),Pe=le(16768425,16316143),De=le(14721136,14867158);se.scale.set(1.255,1.064,1.255*156/188),Ce(se,0,.031,0,1.034,.065,De,1.034,52),Ce(se,0,.074,0,.937,.036,T,.932,52),Ce(se,0,.139,0,.74,.123,U,.74,44),Ce(se,0,.206,0,.377,.024,De,.377,40);let Se=_e(ke(se));mA(Ce(se,0,.254,0,.72,.132,it,.636,48));for(let G=0;G<7;G++){let K=(G-3)*.087;$(Se,K,.238,0,.034,.049,.58*Math.sqrt(1-K*K/.106),Pe)}for(let G=0;G<7;G++){let K=.354+G*.055,q=K+.055,oe=.295+.043*G;Bi(Se,[[K,.116],[q,.116],[q,oe],[K,oe],[K,.116]],0,0,0,G%2?Pe:De,48)}for(let G=0;G<12;G++){let K=ke(Se,0,0,0,W*G/12);$(K,0,.435,.553,.031,.021,.478,O).rotation.x=-.664}let xe=mA(ke(se)),qe=18,Ue=W/qe,ct=(G,K,q,oe)=>{let ve=[[.79,q],[.936,q],[.936,oe],[.79,oe],[.79,q]],Xe=new ls(ve.map(we=>new Le(...we)),(K-G)*5,(G-.5)*Ue,(K-G)*Ue);if(Lt(xe,Xe,it,0,0,0),K-G!==qe)for(let we of[G,K]){let je=ke(xe,0,0,0,(we-.5)*Ue);$(je,0,(oe+q)/2,.862,.01,oe-q,.146)}};ct(0,qe,.063,.538),ct(4,15,.538,.92);let ot=(G,K)=>[.942*Math.sin(G),K,.942*Math.cos(G)];for(let G=0;G<qe;G++){let K=G>=4&&G<15;for(let q=0;q<(K?3:2);q++){let oe=G*Ue,ve=.088+q*.228,Xe=Array.from({length:11},(we,je)=>ot(oe-.097*Math.cos(Ye*je/10),ve+.072+.089*Math.sin(Ye*je/10)));BA(xe,[ot(oe-.097,ve),...Xe,ot(oe+.097,ve)])}for(let q of K?[.3,.53,.76]:[.3])BA(xe,Array.from({length:6},(oe,ve)=>ot((G-.5+ve/5)*Ue,q)))}let At=24,ut=.923,v=2*ut*Math.tan(Ye/At),N=new Zt;N.moveTo(-v/2,0),N.lineTo(-.077,0),N.lineTo(-.077,.102),N.absarc(0,.102,.077,Ye,0,!0),N.lineTo(.077,0),N.lineTo(v/2,0),N.lineTo(v/2,.214),N.lineTo(-v/2,.214),N.closePath();for(let G=0;G<At;G++){let K=_e(ke(se,0,.063,0,W*G/At)),q=G<5||G>=21?2:G===5||G===20?3:4;for(let oe=0;oe<q;oe++){let ve=oe*.236,Xe=oe%2?Pe:De;if(oe<3)Lt(K,new nA(N,{depth:.097,bevelEnabled:!1,curveSegments:5}),Xe,0,ve,ut-.079),_e(Ce(K,-v/2,ve+.106,ut+.016,.019,.212,Pe,.019,7)),_e($(K,-v/2,ve+.178,ut+.015,.053,.023,.051,Pe));else{if($(K,0,ve+.109,ut-.034,v,.221,.105,Pe),G%2)for(let we of[ut+.021,ut-.09])$(K,0,ve+.139,we,.066,.092,.014,U);$(K,-v/2,ve+.103,ut+.018,.041,.216,.041,De)}$(K,0,ve+.223,ut-.033,v+.02,.032,.159,Pe)}q>=3&&($(K,0,.331,.794,.212,.517,.085,De),$(K,0,.599,.784,.216,.031,.122,Pe),Lt(K,new nA(N,{depth:.061,bevelEnabled:!1,curveSegments:5}),Pe,0,.526,.731).scale.set(.829,.836,1))}}{let{g:se}=Z("beijing",2.105,.167,.71,-.194,1.54,"Temple of Heaven","Beijing",4816832),Pe=le(15658737,it),De=le(2315425,11254226),Se=le(4159674,13226974),xe=le(1587566,8554388),qe=le(3246469,10268337),Ue=le(16763731,iA),ct=le(13121586,12566977),ot=le(8858418,9405315),At=_e(ke(se)),ut=(q,oe,ve,Xe,we)=>Ce(q,0,ve,0,oe,Xe,we,oe,64),v=.068;for(let q=0;q<3;q++){let oe=.963*[1,.8781838316722037,.7552602436323367][q],ve=(q+1)*v;ut(se,oe,ve-v/2,v,Pe),ut(At,oe+.012,ve-.008,.017,iA);for(let Xe=0;Xe<4;Xe++){let we=ke(At,0,ve,0,Xe*Ye/2),je=Math.asin(.127/oe),at=(Ye/2-2*je)/8;for(let He=0;He<=8;He++){let gt=je+He*at,Tt=ke(we,0,0,0,gt);if(Ce(Tt,0,.035,oe-.016,.012,.07,iA,.011,8),(He===0||He===8)&&Ke(Tt,0,.073,oe-.016,.014,.016,.014,Pe,8),He<8){let Et=ke(we,0,0,0,gt+at/2),vt=(oe-.016)*2*Math.sin(at/2),lt=(oe-.016)*Math.cos(at/2);$(Et,0,.024,lt,vt,.029,.011,Pe),$(Et,0,.051,lt,vt,.01,.014,iA)}}let Ie=ke(se,0,ve-v,0,Xe*Ye/2);for(let He=0;He<4;He++)$(Ie,0,(4-He)*v/8,oe+.012+He*.028,.237,(4-He)*v/4,.029,Pe);for(let He of[-.121,0,.121])$(Ie,He,v/2+.012,oe+.05,He?.018:.056,.014,.143,He?iA:Ft).rotation.x=.53}}ut(se,.532,.223,.044,iA),ut(se,.449,.398,.324,ot);let N=W/12;for(let q=0;q<12;q++){let oe=ke(At,0,0,0,q*N);$(oe,0,.388,.446,.211,.279,.021,ct);for(let Xe of[-1,1]){$(oe,.045*Xe,.411,.459,.078,.141,.009,ot),$(oe,.045*Xe,.303,.459,.079,.059,.009,ot);for(let we=-1;we<=1;we++)$(oe,.045*Xe+we*.019,.411,.465,.005,.135,.005,ct),$(oe,.045*Xe,.411+.036*we,.465,.078,.005,.005,ct);Ke(oe,.014*Xe,.327,.466,.006,.006,.007,Ue,8)}let ve=ke(se,0,0,0,(q+.5)*N);Ce(ve,0,.392,.476,.022,.304,ct,.02,10),_e(Ce(ve,0,.265,.476,.03,.045,iA,.028,10))}let G=[[.6,.608,.384,.12],[.854,.503,.291,.124],[1.117,.392,.043,.286]];for(let[q,[oe,ve,Xe,we]]of G.entries()){let je=[.472,.374,.28][q];ut(se,je,oe-.071,.142,qe),ut(At,je+.009,oe-.119,.015,Ue),ut(At,je+.011,oe-.042,.016,xe);for(let Ie=0;Ie<24;Ie++){let He=ke(At,0,oe,0,Ie*W/24);$(He,0,-.067,je+.009,.022,.091,.025,Ie%2?xe:ct),$(He,0,-.041,je+.035,.047,.023,.087,qe),$(He,0,-.059,je+.055,.024,.013,.033,Ue)}let at=Array.from({length:10},(Ie,He)=>{let gt=He/9;return[ve-(ve-Xe)*gt,we*(.21*gt+.79*gt*gt)]});Bi(se,[[0,-.047],[ve-.04,-.042],[ve,-.011],...at,[0,we]],0,oe,0,De,72),Bi(At,[[ve-.036,-.044],[ve+.003,-.016],[ve+.003,-.003],[ve,0]],0,oe,0,xe,72),ut(At,ve+.005,oe,.009,Se);for(let Ie=0;Ie<48;Ie++){let He=Ie*W/48,gt=at.map(([Tt,Et])=>[Tt*Math.sin(He),oe+Et,Tt*Math.cos(He)]);Vt(At,gt,.0036,Se,10)}}$(At,0,1.021,.328,.095,.139,.023,Ue,.005),$(At,0,1.021,.345,.081,.126,.012,xe),[[[1,0,2,1],[0,2,3.6,2,2,4.8,0,6.5],[2,4.7,2,10],[2,5,3.7,6.6],[9.6,.4,5,1.6,5,5,4.7,8,3.7,10],[5,4,10,4],[8,4,8,10]],[[3,0,2,2,0,4.2],[2,2,9.7,2],[2.3,7.2,2.3,4.5,9,4.5],[0,7.2,10,7.2],[6,2,6,10]],[[0,10,.8,6,.8,.7,5,.7,5,2.7,.8,2.7],[1,4.7,5.3,4.7],[2.2,3.2,2.2,7],[4,3.2,4,7],[1,7,5.2,7],[2.5,8,1.4,10],[3.8,8,4.8,9.4],[5.6,4,6.5,2.8,6.5,.7,8.8,.7,8.8,3.4,10,3.4],[5.6,5,9.4,5,8.2,7.5,5.5,10],[6.1,5.5,7.6,8,10,10]]].forEach((q,oe)=>{let ve=(Xe,we)=>[(Xe-5)*.0035,1.078-oe*.041-we*.00325,.352];for(let Xe of q)for(let we=2;we<Xe.length;we+=2)ft(At,ve(Xe[we-2],Xe[we-1]),ve(Xe[we],Xe[we+1]),.00134,Ue,5)}),ut(se,.067,1.398,.027,Ue),Ce(se,0,1.427,0,.055,.048,Ue,.031,24),Ke(se,0,1.47,0,.058,.054,.058,Ue,22),Ce(se,0,1.526,0,.026,.052,Ue,.004,16);for(let[q,oe,ve]of[[2.87,-.195,.7],[3.11,.108,.54]])yr(b,q,oe,ve,.109,1)}for(let[se,Pe,De,Se]of[[-2.901,-.375,.625,.14],[-2.49,-.673,.627,.192],[-.659,.283,.45,.19],[.924,.109,.504,.208],[-.72,-.541,.418,.21],[.54,-.615,.374,.21]])yr(b,se,Pe,De,Se,se<0?4:1);for(let[se,Pe,De]of[[-1.527,1.815,.084],[-1.318,1.69,.102],[1.232,1.472,.092],[1.094,1.554,.068],[3.066,.961,.084]]){let Se=Lt(b,new rs(De),R,se,.115,Pe);Se.scale.y=.662}let de=ke(b,-.203,.171,1.023,.792);de.scale.setScalar(1.074);let Qe=re(de,0,0,3565994,!0),Te=ke(de,0,0,.591);for(let se=0;se<3;se++){let Pe=se*Ye*2/3,De=[.346*Math.sin(Pe),.019,.346*Math.cos(Pe)];OA(Te,[0,.869,0],De,.018,Ct)}let We=xt(Te,0,.913,0);Ce(We,0,-.026,0,.061,.149,Ct),$(We,0,.099,0,.391,.226,.161,Ct,.027),$(We,-.061,.231,0,.165,.058,.101,Ct,.014);for(let[se,Pe,De]of[[.093,.106,Ot],[.148,.097,Ct],[.19,.101,Ot],[.202,.087,3688544],[.206,.061,6723246]])Ce(We,0,.099,se,Pe,.062,De,Pe,28).rotation.x=Ye/2;let pt=Mc(We,0,.099,.284,.205);$e.action=[Qe,se=>We.rotation.x=-.145*se],$e.life=(se,Pe)=>pt(se,(Pe*2+.022)%1/.23)}let Ne=r("balloon",-2.546,-3.626,"Up in the air","Travel & Photography","",[0,2.93,0],sA);{let b=xt(Ne.root),k=[15948630,16772549,16760628,16772549,4898483,16772549,16747362,16772549],V=le(13468753,12301485),F=le(9456949,9342863),O=[[.65,.208],[.76,.227],[.938,.346],[1.145,.527],[1.351,.674],[1.578,.768],[1.806,.813],[2.06,.789],[2.265,.691],[2.423,.516],[2.522,.296],[2.553,.116],[2.555,0]],w=16,T=_e(ke(b)),U=mA(ke(b)),y=new qA(O.map(([W,ee])=>MA(W,ee,0))).getPoints(72);Bi(U,y.map(({x:W,y:ee})=>[1.03*ee,W]),0,0,0,it,80);for(let W of[-.535,.535]){let ee=y.slice(0,-1).map(({x:Z,y:C})=>[Math.sin(W)*(C*1.03+.012),Z,Math.cos(W)*(C*1.03+.012)]);BA(U,ee)}for(let W=0;W<w;W++){let ee=k[W%8],Z=([C,j],ne)=>{let de=(W+ne)*Ye*2/w,Qe=j*(1+.052*Math.sin(ne*Ye));return[Qe*Math.sin(de),C,Qe*Math.cos(de)]};if(tt(T,O,8,le(ee,W%2?it:W%4?14935011:13092807),Z),_e(Vt(b,O.slice(0,-1).map(C=>Z(C,0)),.0065,le(16772549,14540253),25)),W%2===0){let C=2*Ye*W/w,j=(de,Qe)=>[de*Math.sin(C),Qe,de*Math.cos(C)];ft(W%4===0?T:b,j(.178,.237),j(.208,.669),.009,F,6),ft(T,j(.208,.669),j(.645,1.316),.007,F,5);let ne=Array.from({length:11},(de,Qe)=>{let Te=Qe/10,We=C+Te*Ye*4/w,pt=1.31-.149*Math.sin(Te*Ye),se=(.659-.109*Math.sin(Te*Ye))*(1+.052*Math.abs(Math.sin(2*Te*Ye)));return[se*Math.sin(We),pt,se*Math.cos(We)]});Vt(T,ne,.009,le(16431960,14737632),16),Ke(T,...ne[0],.024,.024,.024,Ve,8)}}Ce(b,0,2.555,0,.121,.022,Ve,.112,32),Ce(b,0,.686,0,.213,.092,le(14707020,11184288),.239,32),Ce(b,0,.644,0,.219,.028,F,.223,32);let R=ke(b,0,0,0,.352);$(R,0,.133,0,.31,.259,.31,V,.034),$(R,0,.251,0,.369,.053,.369,F,.027),$(R,0,.277,0,.279,.008,.279,Ct,.004);for(let W=0;W<4;W++){let ee=ke(R,0,0,0,W*Ye/2);ft(ee,[.13,.251,.13],[.112,.482,.112],.012,Ct),$(ee,0,.479,.112,.244,.022,.024,Ct);for(let Z=0;Z<4;Z++)_e($(ee,0,.045+.043*Z,.155,.279,.01,.015,Ve));Ke(ee,-.09,.168,.17,.049,.068,.045,ge,10),Ce(ee,-.09,.226,.17,.023,.04,F)}Ce(b,0,.503,0,.077,.091,Ct,.079);let L=xt(b,0,.54,0);Ce(L,0,.08,0,.042,.16,Ve,.009,10),Ne.hits=[[Ne.root,[[0,.08,0],[0,2.33,0]],.252],[Ne.root,[[0,1.49,0],[0,1.878,0]],.721]],Ne.life=(W,ee)=>{let Z=ee*jn;b.position.x=.092*W*Math.sin(Z),b.position.y=W*(.167-.152*Math.cos(2*Z)),b.rotation.y=W*(.188+.157*Math.sin(Z)),b.rotation.z=-.053+W*.044*Math.sin(Z+.61),L.scale.y=1+W*(.224+.088*Math.sin(Z*7))}}function st(b){function k(w,T,U,[y,R],[L,W],ee,Z){let C=r(w,y,R,"","","",[0,0,0],U.color);C.zone=U.id,C.landing=T,C.arrival=U;let j=xt(C.root);return C.hits=[],C.place=()=>{let ne=U.root.position,de=C.root.position;Z&&de.set(Z.root.position.x+y,0,Z.root.position.z+R);let Qe=ne.x+L-de.x,Te=ne.z+W-de.z;C.root.rotation.y=-Math.atan2(Te,Qe),j.scale.x=Math.hypot(Qe,Te)/ee},{item:C,path:j}}let V=le(4356482,9737364);function F(w,T,U,y,{count:R,rest:L,from:W,to:ee,period:Z,clearance:C,end:j=1},ne){let{smoothstep:de,lerp:Qe}=dA,Te=[],We=w.id==="passage"?.34:.25;w.hits.push([T,Array.from({length:R+1},(qe,Ue)=>y(Ue/R)),We]);let[pt,se,Pe]=y(L);w.hits.push([T,[[pt,se,Pe],[pt,se+(w.id==="passage"?.83:.12),Pe]],.36]);for(let qe=0;qe<R;qe++){let Ue=(qe+.5)*j/R,ct=MA(...y(Ue)),ot=N=>MA(...y(N)).sub(ct).toArray(),At=xt(T,...ct.toArray()),ut=ot(Ue-.235*j/R),v=ot(Ue+.235*j/R);OA(At,ut,v,.016,V),Te.push({u:Ue,dash:At})}w.trip={craft:U,path:T,curve:y,marks:Te,from:W,to:ee,rest:L,period:Z};let De=Math.asin((2*L-W-ee)/(ee-W)),Se=De,xe=0;w.sail=(qe,Ue,ct)=>{ct?(Se=De,xe=0):(xe=dA.damp(xe,qe?1:0,qe?14:8,Ue),qe&&(Se+=Ue*2*Ye/Z),!qe&&xe<.001&&(Se=De,xe=0));let ot=Qe(L,Qe(W,ee,.5+.5*Math.sin(Se)),xe),[At,ut,v]=y(ot);U.position.set(At*T.scale.x,ut,v);let N=de(-Math.cos(Se),-.39,.39);ne(ot,xe,Se,N);for(let{dash:G,u:K}of Te){let q=K-ot,oe=q<0?C[0]:C[1],ve=de(Math.abs(q),oe-.026,oe+.035);G.visible=ve>.012,G.scale.setScalar(ve)}return!ct&&(qe||xe>0)}}function O(w,T,U,y,R){let L=new Yt;L.setAttribute("position",new yt([...T,...U,...y,...T,...y,...U],3)),L.computeVertexNormals(),Lt(w,L,R,0,0,0)}{let ee=function(C,j,ne){let de=new Zt(C.map(([Qe,Te])=>new Le(Qe,-Te)));jA(y,de,.025,0,ne,0,j,.009)},{item:w,path:T}=k("bookFlight","reading",$e,[1.375,-.52],[-3.52,1.055],6.57,Me),U=C=>[6.57*C,-.46+.736*Math.sin(Ye*C),-.118*Math.sin(Ye*C)],y=xt(w.root);w.hits.push([y,[[-.34,0,0],[.39,0,0]],.265]);let R=le(16774363),L=le(3906974,Ft),W=le(15751752,Ft);Ke(y,0,0,0,.486,.072,.076,R,24),Ke(y,.296,.049,0,.073,.02,.056,le(3355992,10790052));for(let C of[-1,1])ee([[.161,0],[-.113,C*.466],[-.208,C*.456],[-.066,0]],L,-.003),ee([[-.286,0],[-.433,C*.184],[-.495,C*.178],[-.409,0]],W,.015);let Z=new Zt;Z.moveTo(-.294,.032),Z.lineTo(-.444,.186),Z.lineTo(-.498,.186),Z.lineTo(-.439,.02),Z.closePath(),Lt(y,new nA(Z,{depth:.016,bevelEnabled:!1}),W,0,0,-.008),F(w,T,y,U,{count:17,rest:.461,from:.173,to:.827,period:7.6,clearance:[.098,.099]},(C,j,ne,de)=>{let Qe=Ye*Math.cos(C*Ye)/(6.57*T.scale.x),Te=Math.atan(.118*Qe)-Ye*de;y.rotation.set(-.18+.178*j*Math.sin(ne),Te,Math.atan(.736*Qe)*Math.cos(de*Ye),"YXZ")})}{let{item:w,path:T}=k("lakeFlight","to",$e,[5.86,-5.1],[1.54,2.276],5.28),U=R=>[5.28*R,-.333-.205*R+.256*Math.sin(Ye*R),-.415*Math.sin(Ye*R)],y=xt(w.root);Ke(y,0,0,0,.075,.075,.075,le(16077890,13027014),16),F(w,T,y,U,{count:10,rest:.515,from:.143,to:.89,period:5.5,clearance:[.064,.064]},(R,L)=>y.scale.setScalar(.85+.43*L))}{let{item:w,path:T}=k("passage","to",Fe,[8.35,-.37],[-1.41,.34],5.64),U=W=>[5.64*W,-.738,1.15*Math.sin(Ye*W)],y=xt(w.root);w.hits.push([y,[[-.23,.377,0],[.23,.377,0]],.43]);let R=new Zt;R.moveTo(-.546,.216),R.lineTo(.606,.26),R.quadraticCurveTo(.407,.013,.294,.013),R.lineTo(-.302,.013),R.quadraticCurveTo(-.469,.026,-.546,.216);let L=new nA(R,{depth:.255,bevelSize:.014,bevelThickness:.011,bevelSegments:2});Lt(y,L,le(15292500,it),0,0,-.128),OA(y,[-.026,.222,0],[-.026,1.055,0],.019,ye),O(y,[-.069,.996,0],[-.069,.334,0],[-.485,.334,.033],le(pA)),O(y,[.009,.874,0],[.009,.324,0],[.49,.341,-.039],le(TA)),O(y,[-.026,1.062,0],[-.026,.936,0],[-.256,1.012,0],le(sA));for(let W of[-1,1])_e(Vt(y,[[-.68,.011,W*.306],[-.343,.018,W*.255],[.307,.016,W*.207]],.012,le(IA,Ot),10));F(w,T,y,U,{count:20,rest:.489,from:.326,to:.813,period:7.4,clearance:[.17,.102]},(W,ee,Z,C)=>{y.position.y+=ee*.032*Math.sin(Z*4);let j=.72+.45*(W-.489)+Ye*C;y.rotation.set(0,dA.lerp(.72,j,ee),.03+ee*.054*Math.sin(Z*5),"YXZ")})}{let{item:w,path:T}=k("walkway","pit",b,[.823,3.765],[-1.31,-.298],4.31),U=(R,L=0,W=0)=>[4.31*R,.028-.301*R+.289*Math.sin(R*Ye)+W,.196*Math.sin(R*Ye)+L];w.hits.push([T,Array.from({length:17},(R,L)=>U(L/16,0,.083)),.216]);let y=le(13998704,15395562);for(let R=0;R<20;R++){let L=U(R/20),W=U((R+1)/20),ee=$(T,(L[0]+W[0])/2,(L[1]+W[1])/2,(L[2]+W[2])/2,.227,.074,.356,R%2?ge:y);ee.rotation.z=Math.atan2(W[1]-L[1],W[0]-L[0]),ee.rotation.y=-Math.atan2(W[2]-L[2],W[0]-L[0])}for(let R of[-.154,.154]){let L=Array.from({length:17},(W,ee)=>U(ee/16,R,.208));_e(Vt(T,L,.016,y,24)),BA(T,L);for(let W=0;W<=5;W++){let ee=U(W/5,R,.028),Z=U(W/5,R,.211);OA(T,ee,Z,.017,y)}}}{let{item:w,path:T}=k("letter","hk",Me,[-8.79,1.62],[.24,1.18],5.59),U=W=>[5.59*W,1.18-1.4*W-.365*W*Math.sin(Ye*W),.7*Math.sin(Ye*W)],y=xt(w.root);w.hits.push([y,[[-.36,0,0],[.37,0,0]],.33]);let R=[.53,.06,0],L=[-.325,-.136,.013];for(let W of[-1,1]){let ee=[-.26,.044,W*.056],Z=[-.545,.15,W*.421];O(y,R,Z,ee,le(W<0?vs:iA,it)),O(y,R,ee,L,le(8295354,rA))}F(w,T,y,U,{count:14,end:.872,rest:.435,from:.193,to:.637,period:5.2,clearance:[.152,.15]},(W,ee,Z,C)=>{let j=-.408+.87*(W-.435)-Ye*C;y.position.y+=ee*.047*Math.sin(Z*3),y.rotation.set(-.22+ee*.34*Math.sin(Z),dA.lerp(-.408,j,ee),.194+ee*(.085*Math.sin(Z*2)-.38*C),"YXZ")})}}let et=ue("podcast",4.23,7.72,1.937,1.604,.651,"HCI Insiders","Podcast studio",2.088,16095608);{let b=ke(et.table,0,0,0,-.043),k=le(11818560,10854041),V=le(3101285,6909296);mA(Ce(b,0,.046,0,1.45,.089,it,1.45,80)).scale.z=.9,_e(Ce(b,0,.026,0,1.47,.043,le(16770749,16053235),1.473,56)).scale.z=.904,_e(Ce(b,0,.059,0,1.396,.027,le(15565675,14606046),1.396,56)).scale.z=.903,_e(Ce(b,0,.079,0,1.345,.025,le(16770749,16053235),1.345,56)).scale.z=.9;let F=ke(b,0,.09,0);for(let Z=-12;Z<=12;Z++){let C=Z*.084,j=ke(F,1.57*Math.sin(C),0,-1.327*Math.cos(C),-C),ne=2.201-.616*Math.pow(Math.abs(Z)/12,2.6);_e($(j,0,ne*.5,0,.129,ne,.112,le(Z%2?8295354:5466244,Z%2?15132390:13619151),.028)),Z%2===0&&mA($(j,0,ne*.5,0,.251,ne,.1,it,.012))}let O=xt(F,-.004,1.887,-.986);O.rotation.x=-.185,$(O,0,0,0,1.81,.361,.118,le(4207449,it),.048);for(let Z of[-1,1])$(O,Z*.532,0,-.132,.054,.135,.194,Ct,.009);let U={value:0},y=(Z,C)=>{U.value=Z*(.52+.48*Math.cos(C*4.1))};et.mountLabel=()=>{let Z=document.createElement("canvas");Z.width=2048,Z.height=416;let C=Z.getContext("2d");C.fillStyle="black",C.fillRect(0,0,Z.width,Z.height),C.fillStyle="white",C.font='bold 273px "Helvetica Neue",Arial,sans-serif',C.textAlign="center";let j=et.name,ne=C.measureText(j);C.translate(1107,208+(ne.actualBoundingBoxAscent-ne.actualBoundingBoxDescent)/2),C.scale(1586/ne.width,1),C.fillText(j,0,0);let de=new Sn(Z);de.anisotropy=4;let Qe=new _t({uniforms:{title:{value:de},light:U,amount:et.shade},vertexShader:`varying vec2 panel;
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
      }`}),Te=new Jt(new XA(1.76,.324),Qe);Te.position.z=.061,Te.userData.item=et,O.add(Te),i.push(Te)};let R=ke(F,0,0,.178);Ce(R,0,.055,0,.413,.077,Ct,.408,32),Ce(R,0,.369,0,.111,.548,Ve),Ce(R,0,.642,0,.792,.099,k,.793,56),Ce(R,0,.691,0,.797,.046,ge,.798,56);let L=[y];for(let[Z,[C,j,ne,de,Qe]]of[[-1.043,-.011,.923,5872539,"cohost"],[0,-.765,-.042,16551525,"clara"],[1.041,-.011,-.944,14322748,"guest"]].entries()){L.push(re(F,C,j,de,!1,ne,Qe,!0));let Te=ke(F,C,.719,j,ne),We=Z===0?-.16:Z===1?.431:.164;Te.scale.y=Z===1?.694:.735,Ce(Te,We,.021,.73,.115,.041,Ct,.108,22),OA(Te,[We,.044,.73],[We,.212,.808],.016,Ct),OA(Te,[We,.212,.808],[We*.587,.332,.447],.018,Ct),Ke(Te,We,.212,.808,.032,.032,.032,Ve);let pt=ke(Te,We*.599,.329,.457);pt.rotation.x=-1.01,pt.rotation.z=We*.55,Ce(pt,0,-.017,0,.047,.181,Ct,.049,16),Ce(pt,0,.02,0,.053,.019,Je),Ke(pt,0,.098,0,.067,.093,.067,be,14),_e(Vt(Te,[[We,.04,.719],[We+.02,.196,.765],[We*.704,.212,.506],[We*.584,.304,.517]],.007,Ct,12))}let W=Array.from({length:9},(Z,C)=>{let j=Ir(F,(C-4)*.098,2.139,-1.144);return $(j,0,0,0,.068,1,.062,le([Es,TA,sA,pA,sA,pA,sA,TA,Es][C]),.024),j});et.action=L,et.life=(Z,C)=>{let j=jn*C;W.forEach((ne,de)=>{let Qe=.5+.25*Math.sin(j*7-de*1.31)+.25*Math.sin(j*11+de*.67),Te=(.24+.76*Math.sin(Ye*de/8))*(.63+.37*Math.sin(3*j));ne.visible=Z>.03,ne.scale.y=Z*(.045+.218*Qe*Te)})};let ee=ke(R,-.008,.764,.408,-.109);$(ee,0,0,0,.502,.098,.289,V,.021);for(let Z=0;Z<6;Z++){let C=(Z-2.5)*.073;$(ee,C,.053,-.045,.013,.009,.121,Ct),$(ee,C,.061,-.053+Math.sin(Z*3.65)*.044,.047,.031,.027,it),Ce(ee,C,.076,.078,.026,.048,[pA,IA,TA,sA][Z%4])}D(b,1.289,.015,-.679,.759),D(b,-1.297,.015,-.65,.9)}let Re=r("portrait",0,0,"","","",[0,0,0],it);Re.root.visible=!1,Re.action=[re(Re.root,0,0,5536937,!1,0,"clara",!1,!0)],st(et);for(let b of A)C1(b.root,b,i);et.mountLabel();for(let b of i)b.userData.item===Ne&&(b.castShadow=!1);return{items:A,meshes:i,layer:s,surfaceEdition:ju,printColors:Qc,linked:_u,characters:t}}function eh(n,e,t,A){let i=n.parentElement,s=document.querySelector(".tip"),r=document.querySelector("#reset"),o=new ba({canvas:n,alpha:!1,antialias:!1,powerPreference:"low-power"});o.shadowMap.enabled=!0,o.shadowMap.type=ur;let a=new Jn,l=new Pn(-16,16,9,-9,1,109),{items:c,meshes:f,layer:u,surfaceEdition:h,printColors:p,linked:M,characters:g}=$u(a,!1),d=c.filter(C=>C.drive),x=C=>ue||A?.has(C)||C===_?.zone,E=null,m=new Map;for(let C of c.filter(j=>j.life))m.has(C.zone)||m.set(C.zone,{gain:0,phase:0,members:[]}),m.get(C.zone).members.push(C);function B(C,j){let ne=!1;for(let[de,Qe]of m){let Te=!j&&x(de),We=Te?1:0;Qe.gain=j?0:dA.damp(Qe.gain,We,Te?13:18,C),Math.abs(Qe.gain-We)<.002&&(Qe.gain=We),Qe.phase=Qe.gain?(Qe.phase+C/Ua)%1:0;for(let pt of Qe.members)pt.life(Qe.gain,Qe.phase);(Qe.gain||Te)&&(ne=!0)}for(let de of d){let Qe=!j&&x(de.zone),Te=de.zone===_?.zone?E:null;Qe||(de.phase=null,de.returning=!1);let We=Qe?Na(de,Te,F(de)[0],F(de,de.railEnd)[0],C,de.zone):0;We!==de.progress&&de.drive(We),Qe&&(ne=!0)}return ne}let z=Object.fromEntries(c.filter(C=>C.footprint).map(C=>[C.id,C.root])),Y=c.find(C=>C.id==="balloon").root,H=c.filter(C=>C.stage),I=new cs(16777215,1.93);I.position.set(-9,18,5),I.castShadow=!0,I.shadow.mapSize.set(2048,2048),Object.assign(I.shadow.camera,{left:-18,right:18,bottom:-15,top:15,near:.1,far:52}),I.shadow.camera.updateProjectionMatrix(),I.shadow.normalBias=.015,I.shadow.bias=-22e-5,I.shadow.intensity=.42,I.shadow.radius=3.4;let S=new lr(16514043,15066597,1.65),X=new cs(15658734,.64);X.position.set(4,6,-8),a.add(I,S,X);let te=new Jt(new XA(160,160),new mi({color:15987699,emissive:526344}));te.rotation.x=-Math.PI/2,te.position.y=-.885,te.receiveShadow=!0,a.add(te);let ae=document.createElement("canvas").getContext("2d");ae.canvas.width=ae.canvas.height=256;let fe=ae.createRadialGradient(128,128,0,128,128,127);for(let[C,j]of[[0,.41],[.51,.33],[.66,.18],[.76,.091],[.88,.022],[1,0]])fe.addColorStop(C,"rgba(62,62,62,"+j+")");ae.fillStyle=fe,ae.fillRect(0,0,256,256);let ce=new Sn(ae.canvas);ce.colorSpace=vA;let he=c.filter(C=>C.footprint).map(C=>[C.root.position.x,C.root.position.z,...C.footprint.map(j=>j*3.35),C]);for(let[C,j,ne,de,Qe]of[...he,[-9.64,4.34,12.65,11.55],[.38,-.05,12.68,12.68],[9.76,-3.68,11.67,10.85],[-4.71,4,7.09,1.83],[5.35,1.18,5.34,1.66]]){let Te=new Jt(new XA(ne,de),new UA({transparent:!0,map:ce,depthWrite:!1}));Te.material.allowOverride=!1,Te.position.set(C,-.876,j),Te.rotation.x=-Math.PI/2,de<2&&(Te.rotation.z=.565),Qe?(Qe.shadow=Te,Te.position.x=Te.position.z=0,Qe.root.add(Te)):u.add(Te)}let Be=new CA(1,1,{depthTexture:new ui(1,1),samples:4,type:Kn}),me=new Jn,Oe=new Pn(-1,1,1,-1,0,1),Ge={value:new Le},nt={value:new Le(32,18)},mt=zu(o,Oe,Be.depthTexture,Ge,nt),dt=new _t({uniforms:{moving:{value:!1},cutout:{value:0},inkColor:{value:p.value[0]},edition:{value:0},center:{value:.6},tilt:{value:.55},weight:{value:0},pxSize:Ge,extent:nt,coverage:{value:mt.texture},image:{value:Be.texture},heights:{value:Be.depthTexture}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
  ${Uu}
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
    ${Nu}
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
  
 }`});me.add(new Jt(new XA(2,2),dt));let Pt=H.filter(C=>["paris","tokyo"].includes(C.id)).flatMap(C=>{let[j,ne,de,Qe]=C.stage;return[[0,.43,.66,.24],[.43,1,.24,.064]].map(([Te,We,pt,se])=>{let Pe=new Jt(new hi(se,pt,(We-Te)*Qe,10),new UA({visible:!1}));return Pe.position.set(j,ne+Qe*(Te+We)/2,de),Pe.userData.item=C,C.root.add(Pe),Pe})});for(let C of c)for(let[j,ne,de]of C.hits??[]){let Qe=new qA(ne.map(We=>new J(...We))),Te=new Jt(new pi(Qe,ne.length,de,8),new UA({visible:!1,side:GA}));Te.userData.item=C,j.add(Te),Pt.push(Te)}function Mt(C,j){dt.uniforms.moving.value=!j,wt===0?mt.render(a,C,Be,j):(o.setRenderTarget(Be),o.render(a,C)),o.setRenderTarget(null),o.render(me,Oe)}let Ee=new wi,be=new Le(2,2),Je=f.filter(C=>C.userData.drawOutline);function rt(C){for(let j of Je){let ne=j.userData.item;j.userData.drawOutline(C&&ne.shade.value<.34)}}let tt=matchMedia("(prefers-reduced-motion: reduce)"),wt=0,Bt=2,P=!1,_=null,ie=0,re=0,ue=A?.full??!1,ye,ge,ze=!1,ht=!0,Ve,D,Q,Ae,pe=0,Fe=0,Me=0,$e=0,Ne=0,st=0,et=!1,Re=dA.clamp,b=!1;function k(){!b&&!ie&&(ht||_)&&(ie=requestAnimationFrame(U))}function V(){if(b)return;Ve=i.clientWidth,D=i.clientHeight;let C=Ve/D;Q=Math.max(32,C*18),Ae=Q/C;let j=Math.min(2,3240/Ve);o.setPixelRatio(j),o.setSize(Ve,D,!1),Be.setSize(n.width,n.height),dt.uniforms.pxSize.value.set(1/n.width,1/n.height),dt.uniforms.extent.value.set(Q,Ae),Object.assign(l,{left:-Q/2,right:Q/2,top:Ae*.598,bottom:-Ae*.402}),l.updateProjectionMatrix(),k()}function F(C,j=C.anchor){let ne=j.clone();return C.root.localToWorld(ne),ne.project(l),[(ne.x+1)*Ve*.5,(1-ne.y)*D*.5]}function O(C){A.visit(C.zone),ue=A.full}function w(C,j=null){E=j,!(b||_===C)&&(_=C,n.style.cursor=C?"pointer":ye?"grabbing":"grab",s.hidden=!0,C&&(O(C),s.querySelector("b").textContent=C.name,s.querySelector("span").textContent=C.location,s.style.setProperty("--tone","#"+C.color.toString(16).padStart(6,"0"))),k())}function T(C){let j=n.getBoundingClientRect();be.set((C.clientX-j.left)/Ve*2-1,1-(C.clientY-j.top)/D*2),Ee.setFromCamera(be,l);let ne=Ee.intersectObjects(f.filter(Qe=>{for(let Te=Qe;Te;Te=Te.parent)if(!Te.visible)return!1;return!0}),!1),de=ne[0]?.object.userData.item??Ee.intersectObjects(Pt,!1)[0]?.object.userData.item;if(de?.arrival)return de.arrival;if(de?.id==="route"){let Qe=ne.find(Te=>Te.object.userData.item.terrain);if(Qe)return Qe.object.userData.item}return de?.name?de:null}function U(C,j=!1){if(ie=0,!_&&!ye&&C-re<32){k();return}let ne=Re((C-re)/1e3,0,.1),de=Re(ne,.001,.045);re=C;let Qe=tt.matches,Te=1-Math.exp(-de*(ye?18:8)),We=pe+(Qe?0:Ne*.043),pt=Fe+(Qe?0:st*.025);Me+=(We-Me)*Te,$e+=(pt-$e)*Te;let se=.55+$e;u.rotation.y=Me;let Pe=Math.sin(se),De=Math.cos(se),Se=Math.sin(Me),xe=Math.cos(Me),qe=(Ie,He,gt)=>De*gt-Pe*(He*xe-Ie*Se),Ue=(Ie,He,gt)=>-qe(Ie,He,gt),ct=qe(9.31,-4.37,7.18),ot=qe(-11.54,2.81,7.32),At=Ue(-10.81,8.62,-.87),ut=Ue(10,.164,-.86)+.873+De*1.55+Pe*.54,v=ut+.88*De+Pe*1.54,N=Math.max(Ae,(ct+At)/.756,(ot+At)/.516,(ot+v)/.505,(ct+v)/.74),G=Re(.6,Math.max(.123+ct/N,.36+ot/N),Math.min(.884-At/N,.866-v/N)),K=N*Ve/D,q=(Ie,He,gt)=>{let Tt=gt/Pe;Ie.position.set(He*xe-Tt*Se,0,Tt*xe+He*Se)},oe=Math.min(3.43+$e*.6-Se*3.92,(G-.312)*N-1.73*De),ve=Math.min((G-.081)*N-3.48*De-1.05*Pe,Math.max(6.59+$e*2.04,qe(2.55,-2.04,3.02)+.86*De+2.39*Pe+.545)),Xe=Re(3.46-Se*8.4+$e*.8,ut,(.866-G)*N-.88*De-Pe*1.54);q(z.reading,-6.59-Se*2.24,-oe),q(z.photography,3.24-Se*2.13,-ve);for(let Ie of H)Ie.root.position.copy(z.photography.position),Ie.root.position.y=-.3;let we=-1.929-Se*1.091;q(Y,we,De*5.2-(G-.18)*N+De*1.46),Y.position.y=5.2;let je=Re(4.02-Se*3.45+$e*1.69,Ue(4.4,2.04,-.83)+.14+De*1.54+Pe*1.18,(.886-G)*N-.88*De-Pe*1.54);q(z.podcast,4.23+Se*3.4,je),z.podcast.scale.setScalar(.935),q(z.jewelry,11.71+Se*1.8,Xe);for(let Ie of c)Ie.place?.();Object.assign(l,{left:-K/2,right:K/2,top:N*G,bottom:N*(G-1)}),l.updateProjectionMatrix(),dt.uniforms.extent.value.set(K,N),l.position.set(0,44*Math.sin(se),44*Math.cos(se)),l.lookAt(0,0,0),l.updateMatrixWorld();let at=Math.max(Math.abs(Me-We),Math.abs($e-pt))>1e-4;for(let Ie of c){let Tt=x(Ie.zone)&&["podcast","reading","jewelry","photography","nyc"].includes(Ie.id),Et=!t&&Ie===_||Tt?1:0,vt=P||x(Ie.zone)||Ie.landing&&x(Ie.landing)?1:0;Ie.shade.value=Qe?vt:Ie.shade.value+(vt-Ie.shade.value)*(1-Math.exp(-de*(vt?15:21))),Math.abs(Ie.shade.value-vt)>.002?at=!0:Ie.shade.value=vt;for(let lt=0;lt<4;lt++){let zt=(Et-Ie.power)*152-Ie.speed*21;Ie.speed+=zt*de*.25,Ie.power+=Ie.speed*de*.25}if(Qe&&(Ie.speed=Ie.power=0),Math.abs(Ie.power-Et)+Math.abs(Ie.speed)>.002&&!Qe&&(at=!0),Ie.action)for(let lt of Ie.action)lt(Ie.power,C/1e3);if(Ie.sail){let lt=x(Ie.zone)||x(Ie.landing);Ie.sail(lt,ne,Qe||!1)&&(at=!0)}}if(B(ne,Qe||!1)&&(at=!0),dt.uniforms.weight.value=wt,dt.uniforms.edition.value=Bt,h.set(Bt),dt.uniforms.inkColor.value=p.value[0],dt.uniforms.tilt.value=se,dt.uniforms.center.value=G,M.value.set(c[0].shade.value,c[1].shade.value,c[2].shade.value),rt(wt===0),Mt(l,!!t||!at&&!ye&&!ue),_){let[Ie,He]=F(_);s.hidden=!1;let gt=s.offsetWidth,Tt=s.offsetHeight,Et=Ve/K;if(_.zone==="hk"){let[vt]=F(c[0]);if(["boc","water","ridge"].includes(_.id)){let[lt,zt]=F(c.find(wA=>wA.id==="boc"));Ie=lt-Et*1.08-gt/2-10,He=Math.max(zt+Tt+18,D*.443),Ie<gt/2+8&&(Ie=Math.max(vt+Et*4.93,Ve*.36),He=D*.873)}else Ie=Math.max(vt+Et*4.93,Ve*.36),He=D*.873}else if(_.zone==="pit"){let[vt,lt]=F(c[1]);_.id==="bridge"||_.id==="fence"||_.id==="pausch"?(Ie=_.id==="bridge"?Ve*.395:Ve*.479,He=D*.878):(Ie=Re(vt,Ve*.45,Ve*.498),He=Math.min(lt-Et*2.65,F(c.find(zt=>zt.id==="mall"))[1]-10))}else if(_.zone==="to"){let[vt,lt]=F(c.find(Dt=>Dt.id==="cn")),zt=_.id==="cn"?-1:1;Ie=Re(vt+zt*(gt/2+Et*1.01),Ve*.687,Ve-gt/2-18),He=Re(lt+22,D*.213,D*.32)}else _.id==="jewelry"?(Ie+=Et*1.84+gt/2,He+=Et*1.47):_.id==="reading"?(Ie-=Et*1.58+gt/2,He+=Et*1.05):_.id==="balloon"?(Ie=Ve*.411,He=D*.342):_.zone==="photography"?(Ie=Ve*.292,He=D*.224):_.id==="route"?(Ie=.548*Ve,He=D*.88):_.id==="podcast"&&(Ie-=Et*2.03+gt/2,He+=Et*2.87);s.style.left=Re(Ie,gt/2+12,Ve-gt/2-12)+"px",s.style.top=Re(He-13,Tt+12,D-12)+"px"}at&&k()}function y(){A.clear(),ue=!1,w(null),k()}function R(){pe=Fe=Ne=st=0,y()}r.onclick=R,n.addEventListener("pointermove",C=>{if(!ye&&Tr(C))return;if(et=!1,ye){let ne=C.clientX-ye.x,de=C.clientY-ye.y;Math.hypot(ne,de)>4&&(ze=!0),ze&&(pe=Re(ye.a+ne/Ve*1.47,-.18,.148),Fe=Re(ye.b+de/D*.83,-.153,.223),w(null),n.style.cursor="grabbing",k());return}let j=T(C);_&&(!j||j.zone===_.zone)&&Math.hypot(C.clientX-ge?.x,C.clientY-ge?.y)<(_.cars?26:4)&&j!==_&&(j=_),j!==_&&(ge={x:C.clientX,y:C.clientY}),w(j,(1+be.x)*Ve/2),Ne=be.x,st=-be.y,k()}),n.addEventListener("pointerdown",C=>{C.button===0&&(ze=!1,ye={x:C.clientX,y:C.clientY,a:pe,b:Fe,item:_||T(C)},n.setPointerCapture(C.pointerId))}),n.addEventListener("pointerup",C=>{if(!ye)return;let j=ye.item;ye=null,!ze&&j?(O(j),w(null),k(),e(j.zone)):(n.style.cursor="grab",k())}),n.addEventListener("pointercancel",()=>{ye=null,w(null)}),n.addEventListener("pointerleave",()=>{ye||(Ne=st=0,w(null),k())}),n.addEventListener("keydown",C=>{if(C.key==="Escape"){R();return}if((C.key==="Enter"||C.key===" ")&&_){C.preventDefault(),e(_.zone);return}if(["ArrowLeft","ArrowRight"].includes(C.key)){C.preventDefault();let j=c.filter(de=>de.name&&!de.terrain).sort((de,Qe)=>F(de)[0]-F(Qe)[0]),ne=C.key==="ArrowRight"?1:-1;et=!0,w(j[_?(j.indexOf(_)+ne+j.length)%j.length:ne>0?0:j.length-1])}}),n.addEventListener("blur",()=>{et&&w(null)}),window.addEventListener("blur",()=>{ye=null,Ne=st=0,w(null),k()}),tt.addEventListener("change",k);let L=new ResizeObserver(V),W=new IntersectionObserver(C=>{ht=C[C.length-1].isIntersecting,ht?k():(w(null),Ne=st=0)});L.observe(i),W.observe(n),n.addEventListener("webglcontextlost",()=>{b=!0,cancelAnimationFrame(ie),L.disconnect(),W.disconnect()},{once:!0}),V();function ee(C){for(let j of g)j.forEach((ne,de)=>ne.forEach(Qe=>Qe.visible=de===C))}function Z(C,j=Bt,ne=!1,de=.754,Qe=!1,Te){let We=c.find(we=>we.id===C);if(!We)return;let pt=!!We.footprint,se=We.root.position.clone(),Pe=pt?5.13:C==="hk"?14.33:C==="to"?14.25:11.43;se.y=We.stage||C==="balloon"?se.y:pt?.334:C==="hk"?2.97:C==="to"?2.57:1.48,C==="portrait"&&(Pe=1.535,se.set(.005,1.1,0)),C==="podcast"&&(Pe=4.657,se.y=.461);let De=Y.position.clone();if(C==="photography"&&(Pe=9.03,Y.position.copy(se).add(new J(-3.072,.757,-1.632)),se.x-=.331,se.y=1.135),We.stage){let[we,je,at,Ie]=We.stage;se.add(new J(we,je+Ie*.49,at)),Pe={rome:3.26,paris:5.35,beijing:2.66,nyc:3.92,tokyo:5.4}[C]}C==="balloon"&&(Pe=4.19,se.y+=1.24),C==="skywalk"&&(Pe=6.979,se.x-=.35,se.y=2.238),C==="fence"&&(Pe=3.72,se.y=.213),C==="ferry"&&(Pe=3.62,se.y=.397);let Se=Pe*de,xe=Qe?new uA(22.8,1/de,.063,109):new Pn(-Pe/2,Pe/2,Se/2,-Se/2,1,109),qe=u.rotation.y;u.rotation.y=0;let Ue=We.stage?C==="rome"?.49:C==="beijing"?.245:.122:C==="balloon"?.17:C==="photography"?.442:C==="portrait"?.105:C==="fence"?.122:C==="skywalk"?.164:C==="ferry"?.245:C==="podcast"?.251:pt?.349:.468;xe.position.copy(se).add(new J(0,44*Math.sin(Ue),44*Math.cos(Ue))),Qe?(xe.position.copy(se).add(new J(-2.322,.584,2.073)),xe.lookAt(se.x-.713,se.y-.096,se.z+.149),te.position.y=.066):xe.lookAt(se),xe.updateMatrixWorld();let ct=c.map(we=>we.shade.value),ot=d.map(we=>we.progress);for(let we of c){let je=C==="photography"&&we.id==="balloon";if(we.isolate?.(C===we.id),we.root.visible=we.arrival?!1:je?!0:We.stage||C==="balloon"?we===We:C==="portrait"?we.id==="portrait":C==="fence"?we.id==="fence":C==="skywalk"?we.id==="skywalk":C==="ferry"?we.id==="ferry":we.zone===We.zone||!pt&&we.id==="route",we.shade.value=!ne&&(je||we.zone===We.zone||dt.uniforms.cutout.value&&we.id==="route")?1:0,we.action)for(let at of we.action)at(0,0);we.life?.(0,0),we.drive?.(0)}for(let we of u.children)we.isMesh&&(we.visible=!1);a.add(I.target),I.target.position.copy(se),I.position.copy(se).add(new J(-9,18,5));let At=Qe?2.25:C==="photography"?4.6:We.stage||C==="balloon"?2.78:C==="portrait"?1:pt?3.19:8;Object.assign(I.shadow.camera,{left:-At,right:At,bottom:-At,top:At}),I.shadow.camera.updateProjectionMatrix(),I.shadow.intensity=.31,I.shadow.radius=4,I.shadow.normalBias=.005;let ut=o.getPixelRatio(),v=n.width,N=n.height,K=Math.min(2304,Math.max(1120,Math.ceil(Ve*2))),q=Math.round(K*de);o.setDrawingBufferSize(K,q,1),Be.setSize(K,q);let oe=dt.uniforms;oe.pxSize.value.set(1/K,1/q),oe.extent.value.set(Pe,Se),oe.center.value=.5,oe.tilt.value=Qe?-.1:Ue,oe.edition.value=j,oe.weight.value=wt,h.set(j),oe.inkColor.value=p.value[0],M.value.set(c[0].shade.value,c[1].shade.value,c[2].shade.value),rt(!1);let ve=document.createElement("canvas");ve.width=K,ve.height=q;let Xe=ve.getContext("2d");Mt(xe,ne),Xe.drawImage(n,0,0),c.forEach((we,je)=>{we.isolate?.(!1),we.root.visible=we.id!=="portrait",we.shade.value=ct[je]}),d.forEach((we,je)=>we.drive(ot[je]));for(let we of u.children)we.isMesh&&(we.visible=!0);return Qe&&(te.position.y=-.885),Y.position.copy(De),u.rotation.y=qe,I.target.position.set(0,0,0),I.position.set(-9,18,5),Object.assign(I.shadow.camera,{left:-18,right:18,bottom:-15,top:15}),I.shadow.camera.updateProjectionMatrix(),I.shadow.intensity=.42,I.shadow.radius=3.4,I.shadow.normalBias=.015,o.setDrawingBufferSize(Ve,D,ut),Be.setSize(v,N),oe.pxSize.value.set(1/v,1/N),cancelAnimationFrame(ie),re=0,U(performance.now()),ve}return{closeUp:Z,reveal(){A.reveal(),ue=!0,P=!1,w(null),k()},clearHover(){w(null)},copyFrame(){return!re||b?!1:(o.render(me,Oe),!0)},setPaint(C,j){if(Bt=C,j){y();for(let ne of c)ne.shade.value=0}else k()},preview(C,j=!1){if(P=C,j)for(let ne of c)ne.shade.value=1;k()}}}var B1=[[.5,.54,0],[.22,.68,.05],[.78,.46,.09],[.59,.23,.12],[.31,.42,.18],[.62,.79,.16],[.84,.76,.22],[.445,.18,.21]];function T1(){let t=new Float32Array(147456),A=Float32Array.from({length:16384},()=>Math.random()-.5),i=(l,c)=>A[(c&127)*128+(l&127)];function s(l,c){let f=Math.floor(l),u=Math.floor(c),h=l-f,p=c-u;return(i(f,u)*(1-h)+i(f+1,u)*h)*(1-p)+(i(f,u+1)*(1-h)+i(f+1,u+1)*h)*p}for(let l=0;l<288;l++)for(let c=0;c<512;c++){let f=1;for(let[h,p,M]of B1){let g=c-h*512,d=(l-p*288)*1.12;f=Math.min(f,M+Math.sqrt(g*g+d*d)/113)}let u=.24*s(c/23,l/23)+.14*s(c/9,l/9)+.08*s(c/3,l/3)+.05*i(c,l);t[l*512+c]=Math.max(0,Math.min(.77,f+u-.05))}let r=document.createElement("canvas");r.width=512,r.height=288;let o=r.getContext("2d"),a=o.createImageData(512,288);return l=>{for(let c=0;c<t.length;c++){let f=Math.max(0,Math.min(1,(l-t[c])/.23));a.data[c*4+3]=255*f*f*(3-2*f)}return o.putImageData(a,0,0),r}}function F1(n,e){let t=n.querySelector(".portable-map"),A=t?t.querySelector(".poster"):n.querySelector("#world");if(t?!A.naturalWidth:!e.copyFrame())return;let i=document.createElement("canvas"),s=t?A.naturalWidth:A.width,r=t?A.naturalHeight:A.height;i.width=s,i.height=r,i.getContext("2d").drawImage(A,0,0,s,r);let a=document.createElement("canvas");a.className="poster",a.setAttribute("aria-hidden","true"),a.width=s,a.height=r;let l=a.getContext("2d"),c=T1(),f=Math.min(s,r*16/9),u=f*9/16;function h(p){l.globalCompositeOperation="copy",l.drawImage(i,0,0),l.globalCompositeOperation="destination-out",l.drawImage(c(p),(s-f)/2,(r-u)/2,f,u)}return h(0),t?e.fullPrint.after(a):n.append(a),{draw:h,remove:()=>a.remove()}}function th(n,{prepare:e,finishWash:t}){let A=document.getElementById("work-title"),i=matchMedia("(prefers-reduced-motion: reduce)"),s=new AbortController,{signal:r}=s,o=!1,a=!1,l,c,f,u,h=-1/0,p=0,M=0,g=0;function d(){cancelAnimationFrame(l),l=0,c?.remove(),c=null,a&&t()}function x(){s.abort(),clearTimeout(u),l&&d()}function E(){return scrollY<=4&&!document.querySelector('dialog[open],#palette[aria-expanded="true"]')&&(window.visualViewport?.scale??1)===1}function m(){o=!0;let B=scrollY,z=Math.min(28,Math.max(18,innerHeight*.03)),Y=A.getBoundingClientRect().top+B-z,H=e();a=!!H;let I=a?400:0;if(a&&!i.matches){try{c=F1(n,H)}catch(fe){console.warn("Island wash unavailable",fe)}H.preview(!0,!0)}let S=performance.now(),X=0,te=S;function ae(fe){X+=Math.max(0,Math.min(50,fe-te)),(i.matches||fe-S>1300)&&(X=1e3),te=fe,c&&(X<560?c.draw(X/560):(c.remove(),c=null));let ce=Math.max(0,Math.min(1,(X-I)/540));if(ce>0&&window.scrollTo({top:B+(Y-B)*ce*ce*(3-2*ce),behavior:"instant"}),ce<1)l=requestAnimationFrame(ae);else{if(d(),f)return;performance.now()-h<120?(g=performance.now()+1150,u=setTimeout(x,120)):x()}}l=requestAnimationFrame(ae)}window.addEventListener("wheel",B=>{if(B.ctrlKey||B.metaKey||B.shiftKey||B.altKey||B.defaultPrevented||Math.abs(B.deltaX)>=Math.abs(B.deltaY))return;if(B.deltaY<0){o&&x(),M=0;return}if(!B.cancelable||!o&&!E())return;let z=performance.now();if(z-h>140&&(M=0),o&&!l&&B.deltaY>p+4){x();return}if(h=z,p=B.deltaY,B.preventDefault(),o){l||(clearTimeout(u),u=setTimeout(x,Math.min(120,g-z)));return}M+=B.deltaY*(B.deltaMode?16:1),M>=6&&m()},{signal:r,passive:!1}),window.addEventListener("touchstart",B=>{f=B.touches.length===1&&E()?B.touches[0]:null},{signal:r,passive:!0}),window.addEventListener("touchmove",B=>{if(!f||B.touches.length!==1||!B.cancelable)return;if(o){B.preventDefault();return}let z=f.clientY-B.touches[0].clientY,Y=f.clientX-B.touches[0].clientX;if(!(Math.max(Math.abs(Y),Math.abs(z))<5)){if(z<=Math.abs(Y)||!E()){f=null;return}B.preventDefault(),m()}},{signal:r,passive:!1});for(let B of["touchend","touchcancel"])window.addEventListener(B,()=>{f=null,o&&!l&&x()},{signal:r,passive:!0});window.addEventListener("keydown",B=>{let z=["ArrowDown","PageDown"," "].includes(B.key);if(o){B.repeat&&z?B.preventDefault():x();return}z&&(B.target===document.body||n.contains(B.target))&&!B.defaultPrevented&&!B.ctrlKey&&!B.metaKey&&!B.altKey&&!B.shiftKey&&E()&&(B.preventDefault(),m())},{signal:r}),n.addEventListener("pointermove",B=>{o&&B.pointerType!=="touch"&&B.stopPropagation()},{signal:r,capture:!0}),window.addEventListener("pointerdown",()=>{o&&x()},{signal:r,capture:!0}),window.addEventListener("scroll",()=>{!o&&scrollY>4&&x()},{signal:r,passive:!0}),window.addEventListener("pagehide",x,{signal:r})}var xs={w:2660,h:1496,hits:"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3wIZ4gIASgMaTQMAAAAA3gIZ4wIASgMaTgMAAAAA3gIZ4wIASQMaTgMAAAAA3gIZ4wIASQMaTwMAAAAA3gIZ4wIASQMaTwMAAAAA3gIZ4wIASQMaTwMAAAAA3gIZ5AIASQMaTwMAAAAA3gIZ5AIASQMaTwMAAAAA3gIZ5AIASQMaTwMAAAAA3QIZ5AIASQMaTwMAAAAA3QIZ5AIASQMaTwMAAAAA3QIZ5AIASQMaTwMAAAAA3AIZ5QIASAMaTwMAAAAA3AIZ5QIASAMaUAMAAAAA3AIZ5QIASAMaUAMAAAAA3AIZ5gIASAMaUAMAAAAA3AIZ5gIASAMaUAMAAAAA2wIZ5gIASAMaUAMAAAAA2wIZ5gIASAMaUAMAAAAA3AIZ5QIASAMaUAMAAAAA3AIZ5QIASAMaUAMAAAAA3AIZ5QIASAMaUAMAAAAA3AIZ5QIARwMaUAMAAAAA3AIZ5QIARwMaUQMAAAAA3AIZ5QIARwMaUQMAAAAA3AIZ5QIARwMaUQMAAAAA3AIZ5gIARwMaUQMAAAAA3AIZ5gIARwMaUQMAAAAA3AIZ5gIARwMaUQMAAAAA2wIZ5gIARwMaUQMAAAAASgIeWgIA2wIZ5gIACQMbCgMARwMaUQMAAAAARgIeXgIA2wIZ5gIACAMbCgMARwMaUQMAAAAARAIeYQIA2wIZ5gIABwMbCgMARgMaUQMAAAAAQgIeYwIA2wIZ5gIABgMbCwMARgMaUgMAAAAAQAIeZQIA2wIZ5gIABgMbCwMARgMaUgMAAAAAPgIeZgIA2wIZ5gIABgMbCwMALAMYLgMARgMaUgMAAAAAPQIeaAIA2wIZ5wIABgMbDAMAKgMYLgMARgMaUgMAAAAAPAIeaQIA2wIZ5wIABQMbDQMAJwMYLgMARgMaUgMAAAAAOwIeagIA2wIZ5wIABAMbDQMAJQMYLgMARgMaUgMAAAAAOgIeawIA2gIZ5wIABAMbDQMAIgMYLgMARgMaUgMAAAAAOQIebAIA2gIZ5wIABQMbDAMAIAMYLgMARgMaUgMAAAAAOAIebQIA2gIZ5wIABwMbCgMAHQMYLgMARgMaUgMAAAAANwIebgIA2gIZ5wIABwMbCwMAGgMYLgMARgMaUgMAAAAANwIebwIA2gIZ5wIABwMbCwMAEgMbEwMAFgMbFwMAGAMYLgMARQMaUgMAAAAANgIebwIA2gIZ5wIABwMbCwMADgMbDwMAEwMbFAMAFQMYLgMARQMaUwMAAAAANQIecAIA2gIZ5wIABwMbDAMADwMbEQMAEwMYLgMARQMaUwMAAAAANQIecAIA2gIZ6AIACAMbDAMAEAMYLgMARQMaUwMAAAAANQIecQIA2gIZ6AIACAMbDAMADgMYLgMARQMaUwMAAAAANAIecQIA2gIZ6AIACQMbCwMYLgMARQMaUwMAAAAANAIecQIA2QIZ6AIACAMYLgMARQMaUwMAAAAANAIecgIA2QIZ6AIABgMYLgMARQMaUwMAAAAAMwIecgIA2QIZ6AIAAwMYLwMARQMaUwMAAAAAMwIecgIA2QIZ6AIAAQMYLwMARQMaUwMAAAAALAIecwIA2QIZ6AIA/gIYLwMARAMaUwMAAAAALAIecwIA2QIZ6AIA/AIYLwMARAMaVAMAAAAALAIecwIA2QIZ6AIA+QIYLwMARAMaVAMAAAAALAIeeQIA2QIZ6QIA9gIYLwMARAMaVAMAAAAALAIeeQIA2QIZ6QIA9AIYLwMARAMaVAMAAAAALAIeeQIA2QIZ6QIA8QIYLwMAQwMaVAMAAAAALAIeeQIA2AIZ6QIA7wIYLwMAQwMaWgMAAAAALAIeeQIA2AIZ6QIA7AIYLwMAQgMaWgMAAAAALAIeeQIA2AIZ6QIA6gIYLwMAQQMaWgMAAAAALAIeeQIA2AIZ6QIYLwMAQQMaWgMAAAAALAIeeQIA2AIZ6QIYLwMAQAMaWgMAAAAALAIeeQIA2AIZ6QIA6gIYLwMAQAMaWgMAAAAALAIeeQIA2AIZ6gIYLwMAPwMaWgMAAAAALAIeeQIA1wIZ6gIYLwMAPgMaWgMAAAAALAIeeQIA1wIZ6gIYLwMAPgMaWQMA/wMRAAQAAAAALAIeeQIA1wIZ6gIYLwMAPgMaWAMA/wMRAAQAAAAAKwIeeQIA1gIZ6gIYLwMAPgMaWAMA/wMRAQQAAAAAKwIeeQIA1AIZ6gIYLwMAPgMaVwMA/wMRAQQAAAAAKwIeeQIA1AIZ6gIYPQMAPgMaVwMA/wMRAQQAAAAAKwIeeAIA1AIZ6gIYPQMAPgMaVwMA/wMRAQQAAAAAKwIeeAIA1AIZ6gIYPQMAPgMaVwMA/wMRAQQAAAAAKwIeeAIA1AIZ6gIYPQMAQAMaVwMA/wMRAQQAAAAAKwIeeAIA1AIZ6gIYPQMAQAMaWAMA/wMRAQQAAAAAKwIeeAIA1AIZ6gIYPQMAQAMaWAMA/wMRAQQAAAAAKwIeeAIA1AIZ6gIYPQMAPwMaWAMA/wMRAQQAAAAAKwIeeAIA0wIZ6gIYPQMAPwMaWQMA/wMRAQQAAAAAKwIeeAIA0wIZ6AIc6gIYPQMAPwMaWQMA/wMRAQQAAAAAKwIeeAIA0gIZ4gIc6gIYPQMAPwMaWQMA/wMRAQQAAAAAKwIeeAIA0gIZ3QIc6gIYPQMAPgMaWgMA/wMRAQQAAAAAKwIeeAIA0QIZ1wIc6gIYPQMAPgMaWgMA/wMRAQQAAAAAKwIeeAIA0QIc6gIYPQMAPgMaWgMA/wMRAQQAAAAAKwIeeAIAzAIc6gIYPQMaWwMA/wMRAQQAAAAAKgIeeAIAxgIc6wIYPQMaWwMA/wMRAQQAAAAAKgIeeAIAwAIc6wIYPQMaWwMA/wMRAQQAAAAAKgIeeAIAugIc6wIYPQMaXAMA/wMRAQQAAAAAKgIedwIAtQIc6wIYPQMaXAMA/wMRAQQAAAAAKgIedwIArwIc6wIYPQMaXAMA/wMRAQQAAAAAKgIedwIAqQIc6wIYPQMaXQMA/wMRAQQAAAAAKgIedwIApAIc6wIYPQMaXQMA/wMRAQQAAAAAKgIedwIAngIc6wIYPQMaXQMA/wMRAQQAAAAAKgIedwIAmgIc6wIYPQMaXgMA/wMRAQQAAAAAKgIedwIAmQIYmgIc6wIYPQMaXgMA/wMRAQQAAAAAKgIedwIAjQIYjgIAlwIYmgIc6wIYPQMaXgMA/wMRAQQAAAAAKgIedwIAiwIYjgIAlQIYmgIc6wIYPQMaXwMA/wMRAQQAAAAAKgIedwIAgAIYggIAiQIYjgIAkwIYmgIc6wIYPQMaYAMA/wMRAQQAAAAAKgIedwIAfgIYggIAhwIYjgIAkQIYmgIc6wIYPQMaYQMA/wMRAQQAAAAAKgIedwIAfAIYggIAhQIYjgIAjwIYmgIc6wIYPQMaRQMYTgMaYgMA/gMRAQQAAAAAKgIedwIAegIYggIAgwIYmgIc6wIYPQMaRAMYUAMaVQMYWAMaYwMA/gMRAQQAAAAAKQIedwIAeAIYmgIc6wIYPQMaRAMYUAMaVQMYXAMaZAMA/gMRAQQAAAAAKQIedwIYmgIc6wIYPQMaQwMYUAMaVgMYXQMaZQMYZgMA/gMRAgQAAAAAKQIedwIYmgIc6wIYPQMaQwMYUAMaVgMYXgMaZgMYawMA/gMRAgQAAAAAKQIedgIYmgIc6wIYPQMaQgMYUAMaVgMYXwMaZwMdaAMYcAMA/QMRAwQAAAAAKQIedgIYmgIc6wIYPQMaPwMYUAMaVgMYXwMaZQMdaQMYcwMA/QMRAwQAAAAAKQIedgIYmgIc6wIYPQMaPwMYUQMaVwMYYAMaZQMdaQMYdwMA/QMRAwQAAAAAKQIedgIYmgIc7AIYPQMaPgMYUQMaVwMYYQMaZQMdaQMaagMYeQMA/QMRAwQAAAAAKQIedgIYmgIc7AIYPQMaPgMYUQMaVwMYYQMaZQMdagMaawMYfAMA/AMRBAQAAAAAKQIedgIYmgIc7AIYUQMaWAMYYgMaZQMdagMYfgMA+wMRBQQAAAAAKQIedgIYmgIc7AIYUQMaWAMYYwMaZAMdagMYfwMA+wMRBQQAAAAAKQIedgIYmgIc7AIYUgMaWAMYYAMdbgMYgQMA+wMRBQQAAAAAKQIedgIYmgIc7AIYUgMaWQMYXQMdcQMYggMA+wMRBQQAAAAAKQIedgIYmgIc7AIYUgMaWQMYWwMdcwMYhgMA+wMRBQQAAAAAKQIedgIYmgIc7AIYUgMaWQMYWgMddAMYhwMA+wMRBQQAAAAAKQIedgIYmgIc7AIYUgMaWQMddQMYiAMA/AMRBAQAAAAAKQIedgIYmgIc7AIYUgMaWQMddgMYiAMA/QMRAwQAAAAAKAIedgIYmgIc7AIYUwMaWAMddgMYiQMA/QMRAwQAAAAAKAIedgIYmgIc7AIYUwMaWAMddgMYiQMA/QMRAwQAAAAAKAIedgIYmgIc7AIYUwMaWAMddgMYiQMA/QMRAwQAAAAAKAIedQIYmgIc7AIYUwMaWAMddgMYiQMA/QMRAwQAAAAAKAIedQIYmgIc7AIYUwMaVwMddwMYigMA/QMRAwQAAAAAKAIedQIYmgIc7AIYVAMaVgMdeAMYigMA/QMRAwQAAAAAKAIedQIYmgIc7AIYVAMaVQMdeQMYigMA/QMRAwQAAAAAKAIedQIYmgIc7AIYVAMdegMYigMA/QMRAwQAAAAAKAIedQIYmgIc7AIYVAMdegMYigMAjQMYjwMA/QMRAwQAAAAAKAIedQIYmgIc7AIYVAMdewMYigMAjAMYkAMA/QMRAwQAAAAAKAIedQIYmgIc7AIYVAMdewMYigMAiwMYkQMA/QMRAwQAAAAAKAIedQIYmgIc7QIYVAMdegMYkQMA/QMRAwQAAAAAKAIedQIYmgIc7QIYUwMdfAMYkQMA/QMRAwQAAAAAJwIYKAIedQIYmgIc7QIYUgMdfQMYkgMA/QMRAwQAAAAAJgIYKAIedQIYmgIc7QIYUQMdfQMYkgMA/QMRAwQAAAAAJgIYKAIedQIYmgIc7QIYUAMdfgMYkgMA/QMRAwQAAAAAJgIYJwIedQIYmgIc7QIYUAMdfgMYkgMA/QMRAwQAAAAAJAIYJwIedQIYmgIc7QIYUAMdfwMYkgMA/QMRAwQAAAAAIQIYJwIedQIYmgIc7QIYUAMdfwMYkQMA/QMRAwQAAAAAHwIYJwIedAIYmgIc7QIYUAMdfwMYkQMA/QMRAwQAAAAAHQIYJwIedAIYmgIc7QIYUQMdfgMYkgMA/QMRAwQAAAAAGwIYJwIedAIYmgIc7QIYUQMdgAMYkwMA/QMRAwQAAAAAGQIYJwIedAIYmgIc7QIYUgMdggMYlAMA/QMRAwQAAAAAFwIYJwIedAIYmgIc7QIYUgMdhAMYlQMA/QMRAwQAAAAAFQIYJwIedAIYmgIc7QIYUgMdhQMYlwMA/QMRAwQAAAAAEwIYJwIedAIYmgIc7QIYSAMdSQMYUwMdhgMYmAMA/QMRAwQAAAAAEQIYJwIedAIYmgIc7QIYRwMdSQMYUwMdiAMYmQMA/QMRAwQAAAAADgIYJwIedAIYmgIc7QIYRgMdSQMYVAMdiQMYmgMA/QMRAwQAAAAADAIYJwIedAIYmgIc7QIYRQMdSQMYVAMdiQMYmwMA+gMRBgQAAAAACgIYJwIedAIYmgIc7QIYQwMdSQMYVAMdigMYnAMA9wMRCQQAAAAACAIYJwIedAIYmgIc7QIYQgMdSQMYVQMdiwMYnQMA9gMRCgQAAAAABgIYJwIedAIYmgIc7QIYQgMdSQMYVQMdiwMYngMA9QMRCwQAAAAABAIYJgIedAIYmgIc7gIYQQMdSQMYVgMdjAMYngMA9AMRCwQAAAAAAgIYJgIedAIYmgIc7gIYQQMdSQMYVgMdjAMYnwMA8wMRDQQAAAAAAAIYNAIedAIYmgIc7gIYQAMdSQMYVgMdjAMYoAMA8wMRDQQAAAAA/gEYSgIecwIYmgIc7gIYPgMdSQMYVwMdjAMYoAMA8gMRDgQAAAAA+wEYYAIecwIYmQIc7gIYQAMdSQMYVwMdjAMYoAMA8gMRDgQAAAAAvgEXwQEA+QEYlwIc7gIYQgMdSQMYWAMdjgMYoQMA8gMRDgQAAAAAugEXwQEA9wEYlwIc7gIYQgMdSQMYWAMdkAMYoQMA8gMRDgQAAAAAtgEXwQEA9QEYlwIc7gIYQgMdSQMYWAMdkQMYoQMA8gMRDgQAAAAAsgEXwQEA8wEYlwIc7gIYQgMdSQMYWQMdkAMYoQMA8gMRDgQAAAAArgEXwQEA8QEYlwIc7gIYQwMdSQMYWQMdkAMYoQMA8wMRDQQAAAAAqgEXwQEA7wEYlwIc7gIYQwMdSQMYWQMdkAMYoQMA8wMRDQQAAAAApwEXwQEA7gEYlwIc7gIYRAMdSQMYWQMdjwMYoQMA9AMRDAQAAAAAowEXwQEA7gEYmAIc7gIYRAMdSQMYWQMdigMYjgMdjwMYoQMA9QMRCwQAAAAAnwEXwQEA7gEYmAIc7gIYRQMdSQMYWQMdiQMYoQMA9wMRCQQAAAAAmwEXwQEA7QEYmQIc7gIYRgMdSQMYWQMdiQMYoQMA+QMRBwQAAAAAlwEXwQEA6wEYmgIc7gIYRwMdSQMYWQMdiAMYoQMA+gMRBgQAAAAAlAEXwQEA6AEYmgIc7gIYSAMdSQMYWQMdhgMYoQMA+gMRBgQAAAAAkAEXwQEA5gEYmwIc7gIYWQMdhQMYoQMA+gMRBgQAAAAAjAEXwQEA5AEYnQIc7QIYWQMdhAMYoQMA+gMRBgQAAAAAiAEXwQEA4wEYngIc6wIYWQMdggMYoQMA+gMRBgQAAAAAhAEXwQEA4wEYnwIc6QIYWQMdgAMYoQMA+gMRBgQAAAAAgAEXwQEA4wEYoQIc5wIYWQMdfgMYoQMA+gMRBgQAAAAAfQEXwQEA4wEYowIc5QIYWQMdewMYoQMA+gMRBgQAAAAAewEXwQEA4gEYpgIc4gIYWQMddwMYoQMA+gMRBgQAAAAAewEXwQEA3wEYqAIc3gIYWwMdcwMYoQMA+gMRBgQAAAAAewEXwQEA3QEYrAIc2wIYWgMdZQMYoQMA+gMRBgQAAAAAewEXwQEA2wEYsAIc1gIYWgMdZAMYoAMA+gMRBgQAAAAAewEXwQEA2QEYtwIczwIYYQMdZAMYoAMA+gMRBgQAAAAAewEXwQEA2QEYoAMA+gMRBgQAAAAAewEXwQEA2QEYnwMA+gMRBgQAAAAAewEXwQEA2QEYnwMA+gMRBgQAAAAAewEXwQEA2QEYngMA+gMRBgQAAAAAewEXwQEA2AEYnQMA+gMRBgQAAAAAewEXwQEA1gEYnAMA+gMRBgQAAAAAewEXwQEA0wEYmwMA+gMRBwQAAAAAewEXwQEA0QEYmgMA+QMRBwQAAAAAewEXwQEAzwEYmQMA+QMRBwQAAAAAewEXwQEAzgEYmAMA2AMT2gMA+QMRBwQAAAAAewEXwQEAzgEYmgIcnQIYlgMA1AMT2wMA+QMRBwQAAAAAewEXwQEAzgEYmgIcoQIYlQMA0AMT3AMA+QMRBwQAAAAAewEXwQEAzgEYmgIcpQIYkwMAywMT3QMA+QMRBwQARAQTSAQAAAAAewEXwQEAzgEYmgIcqgIYkQMAxwMT3QMA+QMRBwQAQAQTSQQAAAAAewEXwQEAzAEYmgIcrwIYkAMAwwMT3gMA+QMRBwQAPAQTSgQAAAAAewEXwQEAygEYfwIJgAIYmgIctAIYjQMAvwMT3wMA+QMRBwQAOAQTSwQAAAAAewEXwQEAyAEYfwIJgAIYmgIctAIAuAIYiwMAvwMT4AMA+QMRBwQANAQTTAQAAAAA1QAF1gAAewEXwQEAxgEYfwIJgAIYmgIcrgIAvQIYiQMAvwMT4QMA+QMRBwQAMAQTTQQAAAAA1QAF1gAAewEXwQEAxAEYfwIJgAIYmgIcqAIAwAIYhgMAvwMT4gMA+QMRBwQALwQTTgQAAAAA1QAF1gAAewEXwQEAwwEYfwIJgAIYmgIcowIAxAIYgwMAwAMT4wMA+QMRBwQALwQTTgQAYwQTZAQAAAAA1QAF1gAAeQEXwQEAwwEYeQIJhQIYmgIcnQIAyAIYgAMAwAMT5AMA+QMRBwQALwQTTwQAXwQTZAQAAAAA1QAF1gAAdQEXwQEAwwEYdgIJiQIYmAIAywIYfAMAwAMT5QMA+QMRBwQAMAQTUAQAWwQTZAQAAAAA1QAF1gAA2AAF2QAAcQEXwQEAwwEYcwIJiwIYlgIAzwIYeAMAwAMT5gMA+QMRBwQAMAQTUQQAVwQTZAQAAAAA1QAF1gAA2AAF2QAAbAEXwQEAwwEYcgIJjAIYlAIA0gIYdAMAwAMT5gMA+QMRCAQALAQTUgQAUwQTZAQAAAAA1QAF1gAA2AAF2QAAaAEXwQEAwgEYcAIJjgIYkgIA1gIYbgMAwAMT5gMA8QMT9QMA+QMRCAQAKAQTZAQAAAAA1QAF1gAA2AAF2QAAZgEXwAEYbwIJkAIA2gIYaQMAwAMT5gMA7AMT9QMA+AMRCAQAJAQTZAQAAAAA1QAF1gAA2AAF2QAAZgEXvgEYbQIJkQIA3gIYaQMAwAMT5QMA6AMT9QMA+AMRCAQAIAQTZAQAAAAA1QAF1gAA2AAF2QAAZwEXuwEYbAIJkgIA4wIYagMAwAMT9QMA+AMRCAQAHAQTZAQAAAAA1QAF1gAA2AAF2QAAZwEXuQEYawIJkwIA6QIYLQMARwMYagMAwAMT9QMA+AMRCAQAGAQTZAQAAAAA1QAF1gAA2AAF2QAAZwEXuQEYagIJlAIA8QIYGgMARwMYagMAwAMT9QMA+AMRCAQAFAQTZAQAAAAA1QAF1gAA2AAF2QAAZwEXuQEYaQIJlQIARwMYawMAwAMT9QMA+AMRCAQAEAQTZAQAAAAA1QAF1gAA2AAF2QAAZwEXuQEYaQIJlQIARwMYawMAwAMT9QMA+AMRCAQADAQTZAQAAAAA1QAF1gAA2AAF2QAAZwEXuQEYaAIJlgIARwMYawMAbwMYcAMAwAMT9QMA+AMRCAQTZAQAAAAA1QAF1gAA2AAF2QAAZwEXuQEYwwEXxgEYaAIJlgIARwMYbAMAbwMYcAMAwAMT9QMA+AMRCAQTZAQAAAAA1QAF1gAA2AAF2QAAZwEXuQEYwgEXxwEYaAIJlgIARwMYbAMAbwMYcAMAwAMT9QMA+AMRCAQTZAQAAAAA1QAF1gAA2AAF2QAAZwEXuQEYwgEXyAEYaAIJlgIARwMYbQMAbwMYcQMAwAMT9QMA+AMRCAQTZAQAiQQTiwQAAAAA1QAF1gAA2AAF2QAAZwEXuQEYwgEXyQEYaAIJlgIARwMYbQMAbwMYcQMAwAMT9QMA+AMRCAQTZAQAhQQTiwQAAAAA1QAF1gAA2AAF2QAAZwEXuQEYwgEXygEYaAIJlgIARwMYbQMAbwMYcgMAvAMT9QMA+AMRCAQTZAQAgQQTiwQAAAAA1QAF1gAA2AAF2QAAZwEXuQEYwgEXygEYaAIJlgIARwMYbgMAbwMYcgMAuAMT9QMA+AMRCQQTZAQAfQQTiwQAAAAA1QAF1gAA2AAF2QAAZwEXuQEYwgEXygEYXgIAYAIYaAIJlgIARwMYbgMAbwMYcgMAtAMT9QMA+AMRCQQTZAQAeQQTiwQAAAAA1QAF1gAA2AAF2QAAZwEXuQEYwgEXygEYUwIAVAIYXAIAYAIYZgIAaAIJlgIARwMYcwMAsAMT9QMA9wMRCQQTZAQAdAQTiwQAAAAA1QAF1gAA2AAF2QAAZwEXuQEYwgEXygEYUQIAVAIYWgIAYAIYZAIAaAIJlgIARwMYcwMAsAMT9QMA9wMRCQQTZAQAcAQTiwQAAAAA1QAF1gAA2AAF2QAAZwEXuQEYwgEXygEYRwIASQIYTgIAVAIYVwIAYAIYYQIAaQIJlQIARwMYdAMAsAMT9QMA9wMRCQQTZAQAbAQTiwQAAAAA1QAF1gAA2AAF2QAAZwEXuQEYwgEXygEYRAIASQIYTAIAVAIYVQIAaQIJlQIARwMYdAMAsAMT9QMA9wMRCQQTZAQAaAQTiwQAAAAA1QAF1gAA2AAF2QAAZwEXuQEYwgEXygEYPAIAPQIYQgIASQIYSgIAagIJlAIARwMYdAMAsAMT9QMA9wMRCQQTiwQAAAAA1QAF1gAA2AAF2QAAZwEXuQEYwgEXygEYOgIAPQIYQAIAawIJkwIARwMYdQMAsAMT9QMA9wMRCQQTiwQAAAAA1QAF1gAA2AAF2QAAZwEXuQEYwgEXygEYOAIAPQIYPgIAawIJkwIASAMYdQMAsAMT9QMA9wMRCQQTiwQAAAAA1QAF1gAA2AAF2QAAZwEXuQEYwgEXygEYNgIAawIJkwIASAMYdgMAsAMT9QMA9wMRCQQTiwQAAAAA1QAF1gAA2AAF2QAAZwEXuQEYwgEXygEYLwIAMQIYMwIAawIJjgIAjwIJkwIASAMYdgMAsAMT9QMA9wMRCQQTiwQAAAAA1QAF1gAA2AAF2QAAZwEXuQEYwgEXygEYLQIAawIJcAIAcQIJjQIAjwIJkwIASAMYdgMArgMT9QMA9wMRCQQTiwQAAAAA1QAF1gAA2AAF2QAAZwEXuQEYwgEXygEYKgIAawIJcAIAcQIJjgIAjwIJkwIASAMYdwMAqgMT9QMA9wMRCQQTiwQAAAAA1QAF1gAA2AAF2QAAZwEXuQEYwgEXygEYKAIAawIJkwIASAMYdwMApgMT9QMA9wMRCQQTiwQAAAAA1QAF1gAA2AAF2QAAZwEXuQEYwgEXygEYKAIAawIJkwIASQMYeAMAogMT9QMA9wMRCgQTiwQAAAAA1QAF1wAA2AAF2QAAZwEXuQEYwgEXygEYKAIAawIJkwIASQMYeAMAnQMT9QMA9wMRCgQTiwQAAAAA1QAF1wAA2AAF2QAAZwEXuQEYwgEXygEYJwIAawIJkwIASQMYeAMAmQMT9QMA9gMRCgQTiwQAAAAA1QAF1wAA2AAF2QAAZwEXuQEYwgEXygEYJQIAagIJlAIASQMYeQMAlQMT9QMA9gMRCgQTiwQAAAAA1QAF1wAA2AAF2QAAZwEXuQEYwgEXygEYIwIAagIJlAIASQMYeQMAkQMT9QMA9gMRCgQTiwQAAAAA1AAF2QAAZwEXuQEYwgEXygEYIAIAaQIJlQIASgMYeQMAjwMT9QMA9gMRCgQTiwQAAAAA1AAF2QAAMAEHMgEAZwEXuQEYwgEXygEYHgIAaQIJlQIASQMYegMAjwMT9QMA9gMRCgQTNgQSPQQTiwQAAAAA1AAF2QAALQEHMgEAZwEXuQEYwgEXygEYHQIAaQIJlQIASQMYegMAjwMT9QMA9gMRCgQTMwQSPwQTiwQAAAAA0wAF2QAAKQEHMgEAZwEXuQEYwgEXygEYHQIAaQIJlQIASQMYewMAjwMT9QMA9gMRCgQTMgQSQQQTagQScgQTiwQAAAAA0wAF2QAAJQEHMgEAZwEXuQEYwgEXygEYHQIAaQIJlQIASAMYewMAjwMT9QMA9gMRCgQTMQQSQgQTaAQSdAQTiwQAAAAA0wAF2QAAIQEHMgEAZwEXuQEYwgEXygEYHAIAaQIJlQIASAMYewMAjwMT9QMA9gMRCgQTMAQSQwQTZgQSdQQTiwQAAAAA0gAF2QAAHQEHMgEAZwEXuQEYwgEXygEYGgIAaQIJlQIASAMYfAMAjwMT9QMA9gMRCgQTMAQSRAQTZQQSdwQTiwQAAAAA0gAF2gAAGgEHMgEAZwEXuQEYwgEXygEYGAIAaQIJlQIASAMYfAMAjwMT9QMA9gMRCwQTLwQSRAQTZAQSeAQTiwQAAAAA0QAF2gAAFgEHMgEAZwEXuQEYugEXvgEYwgEXygEYFgIAaQIJlQIASAMYfQMAjwMT9QMA9gMRCwQTLwQSRQQTRgQSTQQTXwQSeAQTiwQAAAAA0QAF2gAAEgEHMgEAZwEXvwEYwgEXygEYFAIAagIJlAIASgMYfQMAjwMT9QMRCwQTLgQSTwQTXAQSeQQTiwQAAAAA0QAF2gAADgEHMgEAZwEXwAEYwgEXygEYEwIAagIJlAIASwMYfQMAjwMT9QMRCwQTKwQSUAQTWgQSeQQTiwQAAAAA0AAF2wAACwEHMgEAZwEXwQEYwgEXygEYEwIAawIJkwIATAMYfgMAjwMT9QMRCwQTKgQSUQQTWQQSegQTiwQAAAAA0AAF2wAABwEHMgEAZwEXwQEYwgEXygEYEwIAbAIJkgIATAMYfgMAjwMT9QMRCwQTKAQSUgQTWAQSegQTiwQAAAAA0AAF2wAAAwEHMgEAZwEXygEYEwIAbQIJkQIATQMYfgMAjwMT9QMRCwQTJwQSUgQTVwQSegQTiwQAAAAAzwAF2wAA/wAHMgEAZwEXygEYEQIAbQIJkQIATQMYfgMAjwMTngMSoQMT9QMRCwQTJwQSUwQTVwQSegQTiwQAAAAAzwAF3AAA+wAHMgEAZwEXygEYDwIAbQIJkQIATQMYfgMAjwMTmwMSpAMT9QMRCwQTJgQSUwQTVwQSewQTiwQAAAAAzgAF3AAA+AAHMgEAZwEXygEYDQIAbQIJkQIATgMYfgMAjwMTmgMSpgMT9QMRCwQTJQQSUwQTVgQSgAQTiwQAAAAAzgAF3AAA+AAHMgEAZwEXygEYCwIAbQIJkQIATgMYfgMAjwMTmQMSpwMT9QMRCwQTJQQSUwQTVgQSggQTiwQAAAAAzgAF3AAA+AAHMgEAZwEXygEYCQIAbQIJkQIAFwMKGAMATwMYfgMAjwMTmAMSqAMT9QMRDAQTJQQSUwQTVwQShAQTiwQAAAAAzQAF3QAA+AAHMgEAZwEXygEYCAIAbQIJkQIAFAMKGAMATwMYfgMAjwMTkgMSqAMT9QMRDAQTJQQSUwQTVwQShQQTiwQAAAAAzQAF3QAA+AAHMgEAZgEXygEYCAIAEQINFAIAbQIJkQIAEQMKGAMATwMYfgMAjwMTkAMSqQMT9AMRDAQTJQQSUwQTVwQShQQTiwQAAAAAzAAF3QAA+AAHMgEAZQEXygEYCAIAEQINFAIAbQIJkQIACgMKDQMADgMKGAMAUAMYfgMAjwMSqQMT9AMRDAQTJgQSUwQTVgQShgQTiwQAAAAAzAAF3QAA+AAHMgEAZAEXygEYCAIAEQINFAIAbQIJkQIABwMKGAMAUAMYfgMAjgMSqgMT9AMRDAQTJgQShgQTiwQAAAAAzAAF3gAA+AAHMgEAYwEXygEYBwIAEgINFQIAbQIJkQIABAMKGAMAUQMYfgMAjgMSqgMT9AMRDAQTJwQShwQTiwQAAAAAywAF3gAA+AAHMgEAYgEXvAEYwAEXygEYzgEX0AEYBQIAEgINFQIAbQIJkQIAAQMKGAMAUQMYfgMAjgMSqgMT9AMRDAQTJwQShwQTiwQAAAAAywAF3gAA+AAHMgEAYQEXuQEYwAEXygEYzAEX0AEYAwIAEgINFQIAbQIJkQIA/gIKGAMAUQMYfgMAjgMSrwMT9AMRDAQTJgQShwQTiwQAAAAAywAF3wAA+AAHMgEAYAEXuQEYwAEX0QEYAQIAEwINFQIAbQIJkQIA+wIKGAMAUgMYfgMAjgMSsQMT9AMRDAQTJQQShwQTiwQAAAAAywAF3wAA+AAHMgEAXwEXuQEYwAEX0QEY/wEAEwINFgIAbQIJkgIA+AIKGAMAUgMYfgMAjgMSsgMT9AMRDQQTJQQShwQTiwQAAAAAywAF3wAA+AAHMgEAXwEXuQEYwQEX0QEY/QEAEwINFgIAbQIJkgIA9QIKGAMAUgMYfgMAjgMSsgMT9AMRDQQTJAQShwQTiwQAAAAAywAF3wAA+AAHMgEAXgEXuQEYwAEX0gEY/QEAFAINFgIAbAIJkgIA8gIKGAMAUwMYfgMAjAMSswMT9AMRDQQTJAQShwQTiwQAAAAAywAF4AAA+AAHMgEAXQEXuQEYvgEX0gEY/QEAFAINFwIAbAIJkgIA7wIKGAMAUwMYfgMAiwMSswMT8wMRDQQTIwQShgQTiwQAAAAAywAF4AAA+AAHMgEAXAEXuQEYvAEX0wEY/QEAFAINFwIAbAIJkgIA7AIKGQMAVAMYfgMAigMSswMT8wMRDQQTIwQShgQTiwQAAAAAywAF4AAA+AAHMgEAWwEX1AEY/QEAFAINFwIAbAIJkgIA6QIKGwMAVAMYfgMAiQMSswMT8wMRDQQTIwQShQQTiwQDjQQAAAAAywAF4AAA+AAHMgEAWgEX1AEY/AEAFQINGAIAbAIJkgIA5gIKHAMAVAMYfgMAiQMSswMT7wMD8wMRDQQTIwQShQQTiwQDjwQAAAAAywAF4QAA+AAHMgEAWQEX1QEY+gEAFQINGAIAbAIJkwIA4wIKHQMAVQMYfgMAiAMSswMT6wMD8wMRDQQTIwQShQQTiwQDkQQAAAAAywAF4QAA+AAHMgEAWQEX1gEY+AEAFQINGAIAbAIJkwIA4AIKHgMAVQMYfgMAiAMSswMT5wMD8wMRDQQTIwQShgQTiwQDkgQAAAAAywAF4QAA+AAHMgEAWQEX1gEY9gEAFgINGQIAbAIJlAIA3QIKIAMAVgMYfgMAhgMDhwMSswMT5QMD8wMRDgQTIwQShgQTiwQDlAQAAAAAywAF4QAA+AAHMgEAWAEX1wEY9AEAFgINGQIAbAIJlAIA2gIKIQMAVgMYfgMAhQMDhwMSsgMT5QMD8wMRDgQTFwQDGAQTIwQShwQTiwQDlgQAAAAAywAF4gAA+AAHMgEAWAEX1wEY8wEAFgINGQIAJwINKgIAbAIJlAIA1wIKIgMAVgMYfgMAhAMDhwMSsgMT5QMD8wMRDgQTEwQDGQQTIwQShwQTiwQDlwQAAAAAywAF4gAA+AAHMgEAWAEX1wEY8wEAFwINIQIAIwINKgIAZAIJlQIA1AIKIwMAVwMYfgMAgwMDhwMSsgMT5QMD8gMRDgQTDwQDGgQTJAQShwQTiwQDmQQAAAAAywAF4gAA+AAHMgEAWAEX1wEY8wEAFwINGwIAHgINKgIAYQIJlQIAwgIJyQIA0QIKJAMAVwMYfgMAggMDhwMSswMT5QMD8gMRDgQDGwQTJAQSTQQTUAQSiAQTiwQDmgQAAAAAywAF4gAA+AAHMgEAWAEX1wEY8wEAFwINGgIAIAINJwIAYQIJlgIAuQIJygIAzgIKJgMAWAMYfgMAgQMDhwMSswMT5QMD8gMRDgQDHAQTJQQSTQQTUQQSiAQTiwQDmwQAAAAAywAF4wAA+AAHMwEAWAEX1wEY8wEAGAINGgIAHwINJgIAYQIJlgIApAIOqQIAsAIJygIAywIKJwMAWAMYfgMAgQMDiAMStAMT5QMD8gMRDgQDHgQTJgQSTQQTUgQShwQTiwQDnAQAAAAAywAF4wAA9gAHNAEAWAEX1wEY8QEAGAINGwIAHgINIwIAYQIJlgIAowIOpwIJyAIKKAMAWAMYfgMAgAMDiAMStAMT5QMD8gMRDgQDHgQTJQQDJwQSTQQTVAQShwQTiwQDngQAAAAAywAF4wAA9gAHNQEAWAEX1wEY7wEAGAINGwIAHQINHwIAYgIJlwIAngIJxAIKKQMAWQMYfgMAfwMDiQMStAMT4gMD8gMRDwQDHgQTIAQSTAQTVQQShwQTiAQDnwQAAAAAywAF4wAA9gAHNQEAWAEX1wEY7QEAGQINHgIAYgIJwQIKKgMAWQMYfgMAfwMDigMStAMT3gMD8gMRDwQDHwQSKgQDLAQSSwQTVQQShwQDoAQAAAAAywAF5AAA9gAHNQEAWAEX1wEY6wEAGQINHQIAYgIJwQIKLAMAWgMYfgMDjAMStAMT2gMD8gMRDwQDHgQSSQQTVQQShgQDoQQAAAAAywAF5AAA9gAHNQEAWAEX1wEY6QEAGQINHAIAYwIJwgIKLQMAWwMYfgMDjAMSswMTwAMSwwMT1gMD8QMRDwQDHQQSRQQTVQQShQQDogQAAAAAywAF5AAA9gAHNQEAWAEX1wEY5wEAGQINHAIAYwIJwgIKLgMAWwMYfgMDjAMSswMTvgMSxgMT1AMD8QMRDwQDHQQSQgQDRQQTVQQShAQDhgQSjAQDogQAAAAAywAF5AAA9gAHNQEAWAEX1wEY5QEAGgINHQIAYwIJwgIKLgMAXAMYfgMDjAMSsgMTvQMSxwMT0QMD8QMRDwQDHQQSQAQDRQQTVgQSgwQDhQQSjgQDowQAAAAAywAF5AAA9gAHNQEAWAEX1wEY4wEAGgINHQIAYwIJwgIKLgMAXAMYfgMDjQMSsQMTvAMSyAMTzQMD8QMRDwQDHQQSPgQDRQQTVgQSgQQDhAQSjwQDpAQAAAAAywAF5AAA9gAHNQEAWAEX1wEY4QEAGgINHQIAXQIJwgIKLgMAXAMYfgMDjQMSrwMTuQMSyAMTyQMD8QMRDwQDHQQSOQQDOgQSPgQDRQQTVwQSeAQDgwQSkAQDpQQAAAAAywAF5AAA9gAHNQEAWAEX1wEY3gEAGwINHgIAVAIJwgIKLgMAXQMYfgMDjgMSqAMTuAMSyQMD8AMREAQDGwQSPgQDRQQTWQQSeAQDgAQSkAQDpQQAAAAAywAF5AAA9gAHNQEAWAEX1wEY3AEAGwINHgIAJQINJgIASwIJwgIKLgMAXQMYfgMDjwMTkAMSpwMTtgMSzQMD7gMREgQDGgQSNQQVNgQSPgQDRQQTWwQSdwQDfgQSkQQDpgQAAAAAywAF5AAA9gAHNQEAWAEX1wEY2gEAGwINHgIAJgINKAIALQINLwIAQgIJwgIKLgMAXgMYfgMDjwMTkgMSpgMTtgMSzgMD7AMRFAQDGgQSLAQVNgQSPgQDRQQTXQQSdQQTdwQDfQQSkQQDkgQSlAQDpgQAAAAAywAF5AAA9gAHNQEAWQEX1wEY2AEAHAINHgIAKAINMQIAOAIJwgIKLgMAXgMYfgMDjwMTlwMSmgMTnAMSnwMToQMSowMTtQMSzwMD6gMRFgQDGQQSIwQVNgQSPgQDRQQTWwQDXgQTYwQSZgQTaQQSbQQTcAQScgQTdQQDfAQSlwQDpwQAAAAAywAF5AAA9gAHNQEAWQEX1wEAHAINIAIAKAINMQIJwgIKLgMAXgMYeQMDegMYfgMDjwMTnAMSnwMTtQMS0AMD6QMRFwQDGQQSGgQVNgQSPgQDRQQTVwQDXwQTaQQSbQQTcQQDewQSmAQDpwQAAAAAywAF5AAA9gAHNQEAWgEX1wEAHAINMAIJwgIKLgMAXwMYeQMDegMYfgMDjwMTnAMSnwMTtgMS0AMD5wMREQQVNgQSPgQDRQQTUwQDYAQTaQQSbQQDewQSmQQDqAQAAAAAywAF5AAA9gAHNQEAWwEX1gEAHQINHwIAJAINLQIJwgIKLgMAXwMYeAMDegMYfgMDjwMTnAMSnwMTtgMS0AMD5gMRCAQVNgQSPgQDRQQTTwQDYQQTaQQSbQQDewQSmQQDqAQAAAAAygAF5AAA9gAHNQEAWwEX1gEAHQINIAIAJAINLAIJwgIKLgMAYAMYeAMDewMYfgMDjwMTnAMSnwMTtQMS0AMD2AMS2QMD5QMR/wMVNgQSPgQDRQQTSwQDYgQTZQQDaQQSbQQDewQSmQQDqQQAAAAAygAF5AAA9gAHNQEAWgEXXQEAXgEX1QEAHQINIAIAIwINJAIAKQINKgIJwgIKLgMANQMKOgMAYAMYdwMDewMYfgMDjwMTnAMSnwMTpAMDpgMTtAMS0AMD1AMS3AMD5AMR9gMVNgQSPgQDRQQTRgQDaQQSbQQDfAQSmgQDqQQAAAAAygAF5AAA9gAHNQEAWgEXXQEAYAEX1AEAHgINIAIAIQINIwIAKAINKQIAKgIJwgIKOgMAYAMYdwMDfAMYfgMDjwMTnAMSnwMToAMDpwMTtAMS0AMD0wMS3QMD5AMR7QMVNgQSPgQDaQQSbQQDewQSmgQDqQQAAAAAyQAF5AAA9gAHNQEAWQEXXQEAYQEX0gEAHgINIgIAJwINKAIAKgIJwgIKOgMAYQMYdwMDfAMYfgMDjwMTnAMSnwMDqAMTswMS0AMD0gMS3gMD4wMR6wMVNgQSOQQDOgQSPgQDaQQSbQQDegQSmQQDqgQAAAAAyQAF5AAA9gAHNQEAWAEXXQEAYAEX0QEAHgINIQIAKgIJwgIKOgMAYQMYdgMDfAMYfgMDjAMSkgMTmAMDnAMSnwMDqQMTswMS3wMD4wMR6wMVNgQSNwQDOgQSPgQDaQQSbQQDeQQSmQQDqgQAAAAAyQAF5AAA9gAHMwEAWAEXXQEAXwEX0AEAHgINIQIAKgIJwgIKOgMAYgMYdgMDfQMYfgMDiwMSkwMTlAMDnAMSnwMDqgMTsgMDswMS4AMD4QMS5QMR6wMVNgQSOAQDOgQSPgQDaQQSbQQDeQQSmQQDqgQAAAAAyAAF5AAA9wAHMgEAVwEXXQEAXwEXzgEAHwINIgIAKwIJwgIKOgMAYgMYdgMDfQMYfgMDigMSlAMDlQMSmgMDnAMSoAMDqwMTrgMDsgMS5wMR6wMVNgQSNwQDOgQSPgQDaQQSbQQDeAQSmgQDqgQAAAAAyAAF5AAA+AAHMgEAVgEXXQEAXgEXzAEAHwINIgIAKwIJwgIKOgMAYgMYdgMDigMSmwMDnAMSoAMDswMS6AMR6wMVNgQSNwQDOgQSPgQDaQQSbQQDeAQSmgQDqgQAAAAAxwAF5AAA+AAHMgEAVgEXywEAHwINIgIALAIJwgIKOgMAYwMYdQMDiQMSoAMDswMS6QMR6wMVNgQSNwQDOgQSPgQDaQQSbQQDeAQSmwQDqwQAAAAAxwAF5AAA+AAHMgEAVQEXyQEAIAINIwIALAIJwgIKOgMAYwMYdQMDhwMSoAMDswMS6QMR6wMVNgQDOQQSPwQDaQQSbQQDeAQSmwQDqwQAAAAAxwAF5AAA+AAHMgEAVAEXxwEAIAINIwIALAIJwgIKOgMAYwMYdQMDhgMSoAMDtAMS6gMR6wMVNgQDOQQSPwQDaQQSbQQDeAQSmwQDqwQAAAAAxgAF5AAA+AAHMgEAVAEXxgEAIAINIwIALQIJwgIKOgMAZAMYZgMAZwMYdQMDhgMSoAMDtQMS6gMR6wMVNgQDOQQSPwQDaQQSbQQDeAQSmwQDqwQAAAAAxgAF5AAA+AAHMgEAUwEXfAEAfgEXxAEAIQINIwIALQIJMgINNQIJwgIKOgMAZAMYZgMAZwMYdAMDhgMSoAMDtwMS6gMR6wMVNgQDOQQSPwQDaQQSbgQDeAQSmwQDqwQAAAAAxgAF5AAA+AAHMgEAUgEXfAEAgAEXwgEAIQINJQIAKgINKwIALQIJMAINNgIJwgIKOgMAZQMYZgMAZwMYdAMDhgMSoAMDtwMS6gMR6wMVNgQDOgQSPgQDaQQSbgQDeQQSmwQDqwQAAAAAxQAF5AAA+AAHMgEAUgEXfAEAgwEXwAEAIQINNgIJwgIKOgMAZQMYZgMAaAMYdAMDhgMSoAMDtwMSygMDywMS6gMR6wMVNgQDaQQSbgQDegQSmgQDqwQAAAAAxQAF5AAA+AAHMgEAUQEXfAEAhgEXvgEAIgINJAIAKgINNgIJwgIKOgMAZQMYZgMAaAMYdAMDhgMSoAMDuAMSyQMDywMS6wMVNgQDaQQSbgQDewQSmQQDqwQAAAAAxAAF5AAA+AAHMgEAUAEXfAEAigEXvAEAIgINJQIALAINNQIJwgIKOgMAaQMYdAMDhgMSnwMDugMSwwMDzAMS6wMVNgQDaAQSbgQDfQQSlwQDqwQAAAAAxAAF5AAA+AAHMgEAUAEXfAEAigEXuQEAIgINJQIAKgINMAIJwgIKOgMAaQMYdAMDhgMSnwMDwQMSwwMDywMS6wMVNgQDaAQSbgQDfQQSkwQDqwQAAAAAxAAF5AAA+AAHMgEATwEXfAEAigEXtQEAIwINJQIAKQINLAIALQIJwgIKOgMAaQMYdAMDhQMSngMDwQMSwwMDygMS6wMVNgQDaAQSbgQDfQQSkgQDqwQAAAAAwwAF5AAA+AAHMgEATgEXfAEAigEXswEAIwINJgIAKAINKQIALQIJwgIKOgMAagMYdAMDhQMSnAMDwQMSwwMDygMS6wMVNgQDaAQSbgQDfgQSkQQDqwQAAAAAwwAF5AAA+AAHMgEATgEXfAEAigEXswEAIwINKAIALAIJwgIKOgMAagMYbQMAbgMYdAMDhgMSmwMDwQMSwwMDyQMS6wMVNgQDaAQSbgQDfwQSjwQDqwQAAAAAwwAF5AAA+AAHMgEATQEXfAEAigEXswEAIwINJwIALAIJwgIKOgMAagMYbQMAbgMYdAMDhgMSmgMDwAMSwwMDyQMS6wMVNgQDagQSbAQDggQSigQDqwQAAAAAwgAF5AAA+AAHMgEATAEXfAEAigEXswEAJAINJwIALAIJwgIKOgMAawMYbQMAbgMYdAMDhwMSmQMDwAMSwwMDyQMS6wMVNgQDUQQSVgQDiAQSigQDqwQAAAAAwgAF5AAA+AAHMgEATAEXfAEAigEXswEAJAINJwIALQIJwgIKOgMAawMYbQMAbwMYdAMDiAMSlwMDwAMSwwMDyQMS6wMVNgQDTQQSVgQDiAQSigQDqwQAAAAAwQAF5AAA+AAHMgEASwEXfAEAigEXswEAJAINJwIALQIJwgIKOgMAbAMYbQMAbwMYdAMDiwMSlQMDwAMSwwMDyQMS6wMVNgQDRwQSVgQDiAQSigQDqwQAAAAAwQAF5AAA+AAHMgEASgEXfAEAigEXswEAJQINKAIALQIJwgIKOgMAbAMYbQMAcAMYdAMDjAMSkwMDwAMSwwMDyQMS6gMD6wMVNgQDQQQSVgQDiAQSigQDqwQAAAAAwAAF5AAA+AAHMQEASgEXfAEAigEXsgEAJQINKAIALQIJLwIOMQIJwgIKOgMAbAMYbQMAcAMYdAMDkAMSkgMDwAMSwwMDyQMS6QMD6wMVNgQDOAQSOgQDOwQSVgQDiAQSigQDqwQAAAAAwAAF5AAA+AAHLQEASQEXfAEAigEXsgEAJQINKAIALQIOMgIJwgIKOgMAcAMYdAMDkAMSkgMDwAMSwwMDygMSzAMWzQMS5gMD6wMVNgQSVgQDiAQSiwQDqwQAAAAAvwAF5AAA+AAHKQEASAEXfAEAigEXsQEAJgINKAIALAIOMwIJwgIKOgMAcQMYdAMDkAMSkgMDwAMSwwMDywMSzAMWzQMS5QMD6wMVNgQSUwQDiAQSiwQDqwQAAAAAvgAF5AAA+AAHJQEASAEXfAEAigEXsQEAJgINKQIAKwIOLwINMQIOMwIJwgIKOgMAcQMYdAMDkAMSkgMDwAMSwwMDzAMWzgMS5QMD6wMVNgQSTQQDUQQSUwQDiAQSiwQDqwQAAAAAvQAF5AAA+AAHJAEARwEXfAEAigEXsQEAJgINKQIAKwIOMQINMwIJNgINOQIJwgIKOgMAcgMYdAMDkAMSkgMDzAMWzgMDzwMS5AMD6wMVNgQSSAQDUAQSVwQDiAQSiwQDqwQAAAAAvAAF5AAA+AAHJAEARgEXfAEAigEXsQEAJwINKgIOMgINOQIJwgIKOgMAcgMYdAMDkAMSkgMDzAMWzwMS4gMD6wMVNgQSQgQDSgQSVwQDiAQSiwQDqwQAAAAAuwAF5AAA+AAHJAEARgEXfAEAigEXsQEAJwINOQIJcwICwAIJwgIKOgMAcgMYdAMDkAMSkgMDzAMWzwMD0AMS3gMD6wMVNgQSPAQDRAQSWAQDiAQSiwQDqwQAAAAAugAF5AAA+AAHJAEARQEXfAEAigEXsQEAJwINKgIOLgINNgIJcwICwAIJwgIKOgMAcwMYdAMDkAMSkgMDzAMW0AMD0QMS3AMD6wMVNgQDOAQSOwQDPgQSWQQDhwQSiwQDqwQAAAAAuQAF5AAA+AAHJAEARAEXfAEAigEXsAEAKAINKgIOLgINNAIJcwICwAIJwgIKOgMAcwMYdAMDkAMSkgMDzAMW0AMD0wMS2wMD6wMVNgQDOAQSVwQVWQQDWgQVWwQDhwQSiwQDqwQAAAAAuAAF5AAA+AAHJAEARAEXfAEAigEXsAEAKAINLAIOLQINLgIOMAINNAIJcwICwAIJwwIKOgMAdAMDkAMSkwMDyQMWygMDzAMW0QMD2QMS2wMD6wMVNgQSUQQVXAQDhwQSiwQDqwQAAAAAuAAF5AAA+AAHJAEAQwEXfAEAigEXrwEAKAINLQIOMQINMgIOMwIJcwICwAIJxQIKOgMAdAMDkAMSkwMDyQMWygMDzAMW0QMD2QMS2wMD6wMVNgQSTAQVXQQDiAQSigQDqwQAAAAAtwAF5AAA+AAHJAEAJQEIKAEAQgEXfAEAigEXrwEAKAINKwIOMwIJcwICwAIJxgIKOgMAdAMDyQMWywMDzAMW0gMD2QMS2wMD6wMVNgQDNwQSRgQVXQQDqwQAAAAAtgAF5AAA+AAHAwEABgEHJAEAJQEIMQEAQgEXfAEAigEXrwEAKQINLAIOMwIJcwICwAIJxwIKOgMAdAMDyQMWywMDzAMW0gMD2QMS2wMD6wMVNgQDNwQSQQQVXgQDqwQAAAAAtQAF5AAA+AAH/wAABgEHJAEAJQEIOQEAQQEXfAEAigEXrwEAKAIOKQINLAIOMwIJcwICwAILyAIKOgMAdAMDyQMW0wMD2AMS2wMD6wMVNgQDOAQSPgQVXwQDqwQAAAAAtAAF5AAA+AAH/AAABgEHJAEAJQEIQgEXfAEAigEXrwEAJwICKAIOKQINLAIOMwIJcwICwAILyAIJygIKOgMAdAMDyQMW0wMD2AMS2wMD6wMVXwQDqwQAAAAAswAF5AAABgEHJAEAJQEISwEXfAEAigEXrgEAJQICKAIOKgINLQIONAIJcwICwAIJywIKOgMAdAMDyQMW1AMD2AMS2wMD6wMVXwQDqwQAAAAAswAF5AAABgEHJAEAJQEIUwEXfAEAigEXrgEAIwICKAIOKgINLQIONAIJcwICwAIJzAIKOgMAdAMDyQMW1AMD2AMS2wMD6wMVYAQDqwQAAAAAswAF5AAABgEHJAEAJQEIXAEXfAEAiAEXrQEAIQICKAIOKgINLQIONAIJcwICwAIJzQIKOgMAdAMDyQMW1QMD2AMS2wMD6wMVYAQDqwQAAAAAswAF5AAABgEHJAEAJQEIZAEXfAEAhwEXrAEAIAICKAIOKwINLQIONAIJcwICwAIJzQIKOgMAdAMDyQMW1QMD2AMS3AMD6wMVYQQDqwQAAAAAswAF5AAA8gAE9QAABgEHJAEAJQEIbQEXfAEAhQEXrAEAHwICKQIOKwINLgIONAIJcwICwAIJywIL0AIKOgMAdAMDxwMWyAMDyQMW1gMD2AMS3AMD6wMVYQQDqwQAAAAAswAF5AAA8AAE9gAABgEHJAEAJQEIcAEXfAEAhAEXqwEAHQICKQIOKwINLwIONAIJPQINQQIJcwICwAIL0QIKOgMAdAMDxwMWyAMDyQMW1gMD2AMS3AMD6wMVYQQDqwQAAAAAswAF5AAA8AAE9wAABgEHJAEAJQEIcAEXfAEAgwEXqwEAHAICKQIOLAINLgIOLwINNwIJOQINQQIJcwICwAIL0gIKOgMAdAMDxwMW1wMV4AMD5AMVYgQDqgQAAAAAswAF5AAA7wAE+AAABgEHJAEAJQEIcAEXfAEAggEXqwEAGwICKQIOLAINMQIOMwINQQIJcwICwAIL0gIKOgMAdAMDwwMVxwMW1wMVYQQDqgQAAAAAswAF5AAA7wAE+AAABgEHJAEAJQEIcAEXfAEAgQEXqgEAGQICKQIOLAINLwIONAIJNQINPQIJPwINQAIJcwICwAIL0gIKOgMAdQMDwAMVxwMW2AMVYQQDqgQAAAAAswAF5AAA7gAE+QAABgEHJAEAJQEIcAEXfAEAfwEXqgEAGAICKgIOLQINLwIONAIJNgINPQIJcwICwAIL0gIKOgMAdQMDwAMVxwMW2AMVYQQDqgQAAAAAswAF5AAA7gAE+QAABgEHJAEAJQEIcAEXfAEAfgEXqQEAFwICKgIOLQINMAIONAINOwIJcwICwAIL0gIKOgMAdQMDwAMVxAMWxQMVxwMW2QMVYAQDqgQAAAAAswAF5AAA7gAE+QAABgEHJAEAJQEIcAEXqAEAFgICKgIOLQINMAIOMwINNgIJcwICwAIL0gIKOgMAdgMDvwMVxAMWxQMVxwMW2QMVXQQDqQQAAAAAswAF5AAA7gAE+QAABgEHJAEAJQEIcAEXqAEAFQICJAIOKAICKwIOLQINMAIOMgINNAIJcwICwAIL0wIKOgMAdgMDvwMVxAMWxgMVxwMW2gMVXAQDqQQAAAAAswAF5AAA7QAE+QAABgEHJAEAJQEIcAEXpwEAFAICIQIOKwICLAIOLgINMwIJcwICwAIL0wIKOgMAdgMDvwMVxAMWxgMVxwMW2gMVWgQDqQQAAAAAswAF5AAA7QAE+QAABgEHJAEAJQEIcAEXpgEAEwICIAIOLAICLQIOLgINMgIOMwIJcwICwAILwwIJyAIL0wIKOgMAdwMDvgMVxAMW2wMVUgQDVQQVWgQDqAQAAAAAswAF5AAA7QAE+QAABgEHJAEAJQEIcAEXpgEAEwICHwIOLQIJLgINMQIOMgIJcwICwAILwQIJywIL0wIKOgMAdwMDvgMVxAMW2wMVTQQDVgQVWQQDqAQAAAAAswAF5AAA7QAE+QAABgEHJAEEJQEIcAEXpQEAEgICHgIOLgIJLwINMgIJcwICwAIJzAILzwIKOgMAeAMDvgMVxAMW3AMVSQQDqAQAAAAAswAF5AAA7QAE+QAABAEEBgEHJAEEJQEIcAEXpAEAEQICHQIOLwINMgIJcwICwAIJzQILzgIKOgMAeAMDvgMVxAMW3AMVPgQDRAQVSQQDpwQAAAAAswAF5AAA7QAE+QAAAQEEBgEHJAEEJQEIcAEXpAEAEAICHQIOLwINMgIJcwICwAIJzgIKOgMAeQMDvgMVxAMW3QMVPAQDRQQVSAQDpgQAAAAAswAF5AAA7gAE+QAA/wAEBgEHJAEEJQEIcAEXowEADwICHQIOMAINMgIJcwICwAIJzgIKOgMAegMDvgMVxAMW3gMVNgQDNwQVPAQDpgQAAAAAswAF5AAA7gAE+QAA/gAEBgEHJAEEJQEIcAEXogEADgICEwIOFAICHAIOMAINMwIJcwICwAIJzwIKOgMAewMDvgMVwwMW3gMVNgQDNwQVOwQDpQQAAAAAswAF5AAA7gAE+QAA/AAEBgEHJAEIcAEXogEADgICEQIOFwICHAIOMAINMwIJOgINOwIJcwICwAIJzwIKOgMAewMDvgMVwwMW3wMVLwQDpQQAAAAAswAF5AAA7gAE+QAA+wAEBgEHHwEIcAEXoQEADQICDwIOGAICHAIOMQINMwIJOwINPAIJQQINQwIJcwICwAIJzwIKOgMAfAMDvgMVwwMW3wMVKgQDpAQAAAAAswAF5AAA7wAE+AAA+gAEBgEHHgEIcAEXoAEADAICDgIOMQINNAIJPAINRAIJcwICwAIJzwIKOgMAfQMDvwMVwwMW4AMVHQQDJwQVKQQDowQAAAAAswAF5AAA7wAE+AAA+QAEBgEHHgEIcAEXoAEACwICDgIOMQINNQIJOAINOQIJPAINRAIJcwICwAIJzwIKOgMAfgMDvwMVwwMW4AMVFAQDGAQVHAQDogQAAAAAswAF5AAA8AAE9wAA+QAEBgEHHQEIcAEXnwEACwICDQIOMQINQQIJQgINRAIJcwICwAIJzwIKOgMAfwMDwAMVwwMW4QMVCwQDoQQAAAAAswAF5AAA8AAE9gAA+QAEBgEHHQEIcAEXngEACgICDQIOMAICMQIJMgINNQIJOQINQQIJcwICwAIJ0AIKOAMOOQMKOgMAgAMDwwMW4QMD5gMVAgQDBwQVCwQDoQQAAAAAswAF5AAA8QAE9QAA9wAEBgEHGwEIcAEXngEACQICDAIOLwICMgINNQIJOAINOgIJOwINPwIJcwICwAIJ0QIKOAMOOQMKOgMAgQMDwwMW4gMD5gMV/AMDoAQAAAAAswAF5AAA8gAEBgEHFwEIcAEXnQEACAICDAIOLwICMgINNQIJNwINOQIJPQINPgIJcwICwAIJ0gIKMgMONAMKOAMOOgMAggMDwgMW4gMD5wMV6QMD6wMV8AMDngQAAAAAswAF5AAA8gAEBgEHFgEIcAEXnAEABwICDAIOLgICMwINOAIJOwINPQIJcwICwAIJ0wIKLwMONwMKOAMOOgMAgwMDwgMW4wMDnQQAAAAAswAF5AAA8QAEBgEHFAEIdgEXnAEABwICCwIOLQICMwINNgIJcwICwAIJ1AIKLQMOOgMAhAMDwgMW4wMDnAQAAAAAswAF5AAA7wAEBwEHEwEIfwEXmwEABgICCwIOLAICMwINNgIJcwICwAIJ1AIKLAMOOwMAhQMDwgMW5AMDmwQAAAAAswAF5AAA7gAECAEHEwEIhwEXmgEABQICCwIOKwICNAINNwIJcwICwAIJ1QIKLAMOOwMAhgMDwgMW5AMDmQQAAAAAswAF5AAA7QAECQEHEgEIiwEXmgEABAICCwIOIwICJAIOKAICNAINNwIJcwICwAIJ1QIKKwMOOwMAhwMDwgMW5QMDmAQAAAAAswAF5AAA6wAECgEHEgEIiwEXmQEAAwICCwIOIgICJQIOJwICNAINNwIJcwICwAIJ1QIKKwMOOwMAiAMPiQMDwgMW5QMDlwQAAAAAswAF5AAA6gAECwEHEQEIiwEXmAEAAgICCwIOIgICJQIOJwICNQINNwIJcwICwAIJ1QIKKgMOOwMAhgMPigMDwgMW5gMDlQQAAAAAswAF5AAA6QAEDAEHEQEIiwEXmAEAAgICCwIOEwIQFAIOIgICJQIOJwICNQINOAIJcwICwAIJ1QIKKgMOOgMAhAMPiwMDwgMW5gMDkwQAAAAAswAF5AAA6AAEDQEHEQEIiwEXlwEAAQICCwIODwIQFQIOIgICJQIOJwICNQINOAIJcwICwAIJ1QIKKgMOOgMAggMPjAMDwgMW5wMDkgQAAAAAswAF5AAA5wAEDgEHEAEIiwEXlgEAAAICCwIODgIQFgIOIQICJQIOJwICNgINOAIJPgICPwIJcwICwAIJ1QIKKAMOOQMKOgMAgAMPjgMDwgMW5wMDkAQAAAAAswAF5AAA5gAEDwEHEAEIiwEXlgEA/wECCwIODgIQFwIOIQICJQIOJwICNgINOQICQAIJcwICwAIJ1QIKKQMOOQMKOgMAfQMPjwMDwgMW5wMDjgQAAAAAswAF5AAA5QAEDwEIiwEXlQEA/gECCwIODQIQFwIOIAICJQIOJwICNgINOgICQAIJRAINRwIJcwICwAIJ1QIKKQMOOAMKOgMAewMPkAMDwgMW5wMDjAQAAAAAswAF5AAEDwEIiwEXlAEA/QECCwIODQIQGAIOHwICJQIOJwICNgINQAICQQINRwIJcwICwAIJ1AIKKwMONwMKOgMAeQMPkQMDwgMW5wMDiwQAAAAAswAF5AAEDgEIigEXlAEA/AECCwIODQIQGAIOHgICNwINOgICPgINRwIJcwICwAIJ1AIKLAMONgMKOgMAdwMPkwMDwgMW5wMDiQQAAAAAswAF5AAEDgEIigEXkwEA+wECCwIODQIQGAIOHQICNwINOgICPgINRgIJcwICwAIJ0wIC1QIKLgMOMwMKOgMAdgMPlAMDwgMW5wMDhwQAAAAAswAF5AAEDgEIigEXkgEA+wECCwIODgIQGAIOHAICNwINOgICPQINQgIJcwICwAIJ1AIC1gIKMAMOMgMKMwMCNwMKOgMAdAMPlQMDwgMW5wMDhQQAAAAAswAF5AAEDQEIiQEAigEXkgEA+gECCwIODgIQGAIOHAICOAINOwICPAINPgICPwINQAICQgIJcwICwAIJ1AIC1wIKKwMCMAMOMgMCNwMKOgMAcgMPlwMDwgMW5wMDgwQAAAAAswAF5AAEDQEIiQEAigEXkQEA+QECDAIODQIQGQIOGwICOAINPQICQwIJcwICwAIJ1QIC2AIKIwMCMAMOMgMCOAMKOgMAcAMPmAMDwgMW5wMDgQQAAAAAswAF5AAEDAEIiAEAigEXkAEA+AECDAIODQIQGgIOGwICOAINPAICQwIJcwICwAIJ1QIC2QIKIQMCMAMOMgMCOQMKOgMAbgMPmgMDwgMW5wMDgAQAAAAAswAF5AAEDAEIiAEAigEXkAEA9wECDAIQGwICOQINPAICQwIJcwICwAIJ1QIC2gIKIQMCMAMOMgMCOQMKOgMAbAMPmwMDwgMW5wMDfgQAAAAAswAF5AAECwEIhwEAigEXjwEA9wECCwIQHQICOQINPAICRAIJcwICwAIJ1gIC2wIKIQMCMAMOMgMCOgMAagMPnQMDwgMW5wMDfAQAAAAAswAF5AAECwEIhwEAigEXjgEA9gECCwIQHgICOQINPAICRAIJcwICtAIJtgICwAIJ1gIC3AIKIQMCMAMOMgMCOwMAaAMPngMDwgMW5wMDewQAAAAAswAF5AAECwEIiwEXjgEA9QECCgIQHwICOgINPAICRQIJcwICpgIfpwICqwIJrQICswIJtwICwAIJ1wIC3QIKIgMCMAMOMgMCOwMAZgMPoAMDwgMW5wMDeQQAAAAAswAF5AAECgEIiwEXjQEA9AECCQIQDgIODwIQIAICOgINPQICRQIJcwICpgIfqAICqgIJrgICswIJtwICwAIJ1wIC3gIKIwMCMAMOMQMCPAMAZAMPogMDwgMW5wMDeAQAAAAAswAF5AAECgEIiwEXjAEA9AECCAIQDQICDwIQIQICOgINPQICRQIJcwICpgIfqgIJrgICtAIJtwICwAIJ1wIC3wIKIwMCPQMAYgMPowMDwgMW5wMDdwQAAAAAswAF5AAECgEIiwEXjAEA8wECCAIQDQICDwIQIgICJAIQKAICOwINPQICRgIJpgIfqwIJ2AIC4AIKIwMCPQMAYAMPpQMDwgMW5wMDdQQAAAAAswAF5AAECgEIiwEA8gECBwIQDAICDwIQKQICOwINPgICRgIJpgIfrAIJ2AIC4QIKJAMCPgMAXgMPpgMApwMDwgMW5wMDdAQAAAAAswAF5AAECgEIiwEA8gECBgIQCwICDwIQKgICOwINPgICRwIJTAINTgIJpgIfrQIJ2QIC4gIKJQMCPwMAXAMPpgMAqQMDwgMW5wMDcwQAAAAApQAF8gAECgEIiwEA8QECBgIQCgICDwIQKgICOwINPgICRwIJSwINTwIJpgIfrgIJ2QIC4wIKJgMCPwMAWgMPnAMAnQMPpgMAqwMDwgMW5wMDcgQAAAAApQAF8gAECgEIiwEA8QECBQIQCgICDwIQKwICPAINPwICRwIJSgINTwIJpgIfrwIJ2QIC5AIKJgMCQAMAWAMPmQMAnQMPpgMArQMDwgMW5wMDcAQAAAAApQAF8gAEDAEIiwEA8QECBAIQCQICDwIQFgICGgIQKwICPAINPwICSAIJSwINTgIJpgIfsQIJ2gIC5QIKJgMCQAMAVgMPlwMAnQMPpQMAsAMDwgMW5wMDbwQAAAAApQAF8gAEDwEIigEA8AECAwIQCAICDwIQFgICGwIQKwICPAINPwICSAIJSgINTwIJpgIfsgIJ2gIC5gIK7QIC7gIKIgMCQQMAUwMPlQMAnQMPpQMAsgMDwgMW5wMDbgQAAAAApQAF8gAEDgEIigEA8AECAwIQBwICDwIQFgICFwIOHAIQKwICOgINRQICSQIJSgINTwIJpgIfswIJ2gIC5wIK6AIC7gIKIAMCQQMAUQMPkwMAnQMPpQMAtAMDwgMW5wMDbQQAAAAApQAF8gAEDgEIiQEEigEA8AECAgIQBwICDwIQFgIOHAIQKwICOAINRwICSQIJSgINTwIJpgIftAIJ2wIC7gIKGwMCHQMKIAMCQgMATwMPkQMAnQMPpQMAtwMDwgMW5wMDbAQAAAAApQAF8gAEDQEIiQEEiwEA7wECAQIQBgICDwIQFgIOHQIQLAICNwINSAICSQIJSgINTwIJpgIftQIJ2wIC7gIKFwMCHQMKHwMCQgMATAMPjwMAnQMPpQMAugMDwgMW5wMDawQAAAAApQAF8gAEDQEIiAEEiwEA7wECAAIQBQICDwIQFgIOHQIQLQICNwINSAICSgINTwIJpgIftwIJ3AIC7gIKEwMCHgMKHwMCQwMASgMPjQMAmwMPpwMAvQMDwgMW5wMDaQQAAAAApQAF8gAEDAEIiAEEiwEA7wEC/wEQBAICDwIQFgIOHgIQLgICNwINSQICSgINTgIJpgIfuAIJ3AIC7gIKEAMCHgMKHwMCQwMARwMPiwMAmgMPqAMAwAMDwgMW5wMDaAQAAAAApQAF8gAEDAEIiAEEjAEA7wEC/wEQBAICDwIQFgIOHgIQLwICNwINSQICSgIJSwINTAIJTQINTgIJpgIfuQIJ3AIC7wIKDAMCQwMARQMPigMAmgMPqQMAwgMW5wMDZwQAAAAApQAF8gAEDAEIhwEEjAEA7wEC/gEQAwICDwIQFgIOHwIQKQICKgIQMAICNwINSQICSwINTAIJTQINTgIJpgIfugIJ3QIC8AIKCAMCRAMPiAMAmgMPqQMAwgMW5wMDZgQAAAAApQAF8gAECwEIhwEEjAEA7wEC/QEQAgICDwIQFgIOHgIQKQICKwIQMQICNwINSQICSwINTAIJTQINTgIJpgIfuwIJ3QIC8QIKBQMCRAMPhgMAmgMPqQMAwgMW5wMDZQQAAAAApQAF8gAECwEIhwEEjAEA7wEC/AEQAQICDwIQFgIOHQIQKQICLAIQMwICNwINSAICSwINTAIJpgIfvQIJ3gIC8gIKAQMCRAMPhAMAmgMPqQMAwgMW5wMDYwQAAAAApQAF8gAECgEIiwEEjAEAogEQpAEA7wEC+wEQAAICDwIQFgIOHQIQKQICLQIQNAICNwINSAICTAIJpgIfvgIJ1gIM2QIJ3gIC8wIK/QICRAMPggMAmgMPqQMAwgMW5wMDYgQAAAAApQAF5AAECgEIiwEEjAEAnwEQpQEAvQEQCgICDwIQFgIOHAIQKQICLgIQNQICOAINRwICTAIJpgIfvwIJ1QIM2gIJ3gIC9AIK+gICRAMPgQMAmgMPqQMAwgMW5wMDYQQAAAAApQAF5AAECgEIiwEEjAEAngEQpgEAvQEQCgICDwIQFgIOGwIQIAICIQIQKQICLwIQNgICOQINRgICTQIJpgIfwAIJ1AIM2gIJ3wIC9QIK9gICRQMPgQMAmgMPqAMAwgMW5wMDXwQAAAAApQAF5AAECgEIiwEAngEQpgEAvQEQCgICDwIQFgIOGgIQHwICIQIQKQICMAIQNwICPAINQwICTQIJpgIfwQIMwwIJzgIM2gIJ3wICRQMPgQMAmwMPpwMAwgMW5wMDXgQAAAAApQAF5AAECgEIiwEAnQEQpwEAvQEQCgICDwIQFgICGAIOGgIQHwICIgIQKQICMQIQOAICTgIJpgIfwwIJxAIM2gIJ4AICRQMPgQMAngMPpQMAwgMW5wMDXAQAAAAApQAF5AAECgEIiwEAnQEQpwEAvQEQCgICDwIQFgICGQIQHgICIgIQKQICMgIQOQICTgIJpgIfxAIM2gIJ4AICRQMPgQMAswMWtQMAwgMW6AMDWwQAAAAApQAF5AAECwEIiwEAnQEQpwEAvQEQCgICDwIQFgICGAIQHQICIgIQKQICMwIQOgICTgIJpgIfxQIM2gIJ4AICRQMPdgMAeAMPgQMAswMWuQMAwgMW6AMA7AMDWQQAAAAApQAF5AAEDwEIiwEAnQEQpwEAvQEQCgICDwIQFgICFwIQHAICIgIQKQICNAIQOwICTwIJpgIfxgIM3QIJ4QICRQMPdAMAeAMPgQMAswMWvAMAwgMW6AMA8AMDVwQAAAAApQAF5AAEDwEIigEAngEQpwEAvQEQCgICDwIQFgICFwIQHAICIgIQKQICNQIQPAICTwIJkAIMlAIJoQIMpgIfxwIM3QIJ4QICRQMPcgMAeAMPgQMAswMWvwMAwgMW5wMA9AMDVQQAAAAApQAF5AAEDwEIigEAngEQqAEAvQEQCgICDwIQGwICIgIQKQICNgIQPQICUAIJjwIMlQIJlwIMpgIfyAIM3gIJ4gICRQMPcAMAeAMPgAMAswMW5wMA+AMDUwQAAAAApQAF5AAEDgEIigEAnQEQqQEAvQEQCgICDwIQGgIOGwICIgIQKQICNwIQPgICUAIJeQIMfQIJjQIMpgIfygIM3gIJ4QICRQMPbQMAeAMPgAMAswMW5wMA/QMDUAQAAAAApQAF5AAEDgEIiQEAnAEQqwEAvQEQCgICDwIQGQICIgIQKQICOAIQPwICUAIJeAIMfgIJhQIMpgIfywIM3gIJ3wICRQMPawMAdwMPggMAswMW5wMAAQQDTgQAAAAApQAF5AAEDQEIiQEAnAEQrAEAvQEQCgICDwIQGQICIgIQKQICOgIQQAICUQIJeAIMpgIfzAIM3wICRQMPaQMAdgMPgwMAswMW5wMABQQDSwQAAAAApQAFrwAEtQAF5AAEDQEIiAEAmwEQrQEAvQEQCgICDwIQGAICIgIQKQICOwIQQQICUQIJYgIMZgIJcgIMpgIfzAIM3wICRQMPZwMAdQMPhAMAswMW5wMACgQDSAQAAAAApQAFrAAEtwAF5AAEDAEIiAEBigEAmgEQrgEAvQEQCgICDwIQFwICIgIQKQICPQIQQgICUgIJYQIMZwIJaAIMpgIfzAIM2gIJ4AICRQMPZAMAdQMPhAMAswMW5wMADwQDQwQAAAAApQAFqwAEuQAF5AAEDAEIhwEBjAEAmgEQsAEAvQEQCgICDwIQFgICIgIQKQICPgIQQwICUgIJYQIMpgIfzAIM0QIJ4AICRQMPYgMAdQMPhAMAswMW5wMAFgQDPwQAAAAApQAFqgAEuQAF5AAEDAEIhwEEiAEBjgEAmQEQsQEAvQEQCgICDwIQFgICIgIQKQICPwIQRAICUgIJYQIMpgIfzAIJ4QICRQMPXwMAdQMPhAMAswMW5wMAHgQDNwQAOAQWPQQAAAAApQAFqQAEugAF5AAECwEIhwEEiAEBkAEAmAEQnQEAngEQswEAvQEQCgICDwIQFgICIgIQKQICOgIQPAICQAIQRgICUwIJYQIMpgIfzAIJ4QICRQMPXQMAdQMPhAMAswMW5wMAOAQWQgQAAAAApQAFqAAEugAF5AAECwEIhgEEiwEBkgEAmAEQnAEAngEQuAEAvQEQCgICDgIQFgICIgIQKQICNwIQPQICQQIQRwICYQIMpgIfzAIJ4QICRQMPXAMAdQMPhAMAswMW5wMAOAQWRwQAAAAApQAFqAAEuwAF5AAECgEIhgEEjgEBlAEAlwEQnAEAngEQuQEAvQEQCgICDQIQFgICIgIQKQICNAIQPQICQgIQSAICYQIMZwICaAIMpgIfzAIJ4AICRQMPXAMAdgMPgwMAswMW5wMAOAQWTAQAAAAApQAFpwAEuwAF5AAECgEIhQEEkwEBlgEQmwEAngEQuQEAvQEQCgICDAIQFgICIgIQKQICMAIQPQICQwIQSQICbgIMowIJpgIfzAIJ1wICRQMPXAMAdwMPggMAswMW5wMAOAQWUgQAAAAApQAFpwAEuwAF5AAECgEIhQEElgEQmgEAngEQugEAvQEQCgICDAIQFgICIgIQKQICLQIQPQICRAIQSgICcwIMmgIJpgIfzAIJzQICRQMPXAMAeQMPgAMAtAMW6AMAOAQWVwQAAAAApQAFpwAEuwAF5AAECgEIhAEElQEQmgEAngEQvAEAvQEQCgICCwIQFgICIgIQKQICKgIQPAICRQIQSwICdwIMkQIJpgIfzAICRQMPUAMAUwMPXAMAtAMW6wMAOQQWXAQAAAAApQAFpwAEvAAF5AAECgEIhAEElAEQmQEEmgEAngEQpgEAqgEQFgICIgIQOQICRgIQTAICewIMhwIJpgIfzAICRQMPTgMAUwMPXAMAtAMW7gMAOQQWYQQAAAAApQAFpwAEvAAF4QAECgEIhAEElAEQmQEEmwEBnAEAngEQpgEAqwEQDgICDwIQFgICIgIQNgICRwIQTQICgAIJpgIfzAICRQMPSwMAUwMPXAMAtAMW8QMAOQQWZwQAAAAApQAFpwAEvAAF3AAECwEIgwEEkwEQmAEEmwEBnQEAngEQpgEArAEQDQICDwIQFgICIAIQMgICSAIQTgIChAIJpgIfzAICRQMPSQMAUwMPWwMAtAMW8wMAOQQWbAQAAAAApQAFpwAEvAAF1wAEEgEIgwEEkwEQlwEEmwEBngEQpgEArAEQuwEAvAEQDAICDwIQFgICHAIQLwICSQIQTwICiAIJnwICpgIfzAICRQMPRgMAUwMPWwMfXgMAtAMW8wMAOQQWcQQAAAAApQAFpwAEvAAF0gAEGAEIggEEkgEQlwEEmwEBngEQpgEArQEQvAEAvQEQCwICDwIQFgICGQIQLAICSgIQUAICjAIJlgICpgIfzAICRAMAUwMfXgMAtAMW8wMAOQQWdgQAAAAApQAFpwAEvAAFzQAEFwEIhwEEkQEQlgEEmwEBngEQpgEArQEQCgICDwIQKQICSwIQUQICpgIfzAICRAMATAMfXgMAtAMW8wMAOQQWfAQAAAAApQAFpwAEvAAFzAAEFwEIhwEEkQEQlQEEnQEBngEQpgEArgEQCgICDwIQKQICTAIQUQICpgIfzAICRAMARQMfXgMAtAMW8wMAOQQWfwQAAAAApQAFqAAEvAAFzAAEFgEIhwEEkAEQlQEEngEQpgEArgEQuQEAugEQCgICDwIQKQICTQIQUQICpgIfzAICPgMfXgMAtAMW8wMAOQQWfwQAAAAApQAFqAAEuwAFzAAEFgEIhwEEjwEQlAEEngEQpgEArgEQuQEAuwEQCgICDAIQHgICIgIQKQICpgIfzAICNwMfXgMPXwMAtAMW8wMAOQQWfwQAAAAApQAFqQAEuwAFzAAEFQEIhwEEjwEQkwEEngEQpgEArgEQuQEAvAEQGwICIgIQKQICpgIfzAICMAMfXgMPXwMAtAMW8wMAOQQWgAQAAAAApQAFqgAEugAFzAAEFQEIhwEEjgEQkwEEngEQpgEArQEQuQEAvQEQGAICIgIQKQICpgIfzAICKAMfXgMPXwMAtAMW8wMAOQQWgAQAAAAApQAFqwAEuQAFzAAEFQEIhwEEjQEQkgEEngEQpgEBpwEArAEQuQEAvQEQGAICIgIQKQICpgIfzAICIQMfXgMPXwMAtAMW8wMAOQQWgAQAAAAApQAFrAAEtwAFzAAEFAEIhwEEjQEQkQEEngEQpgEBqAEArAEQuQEAvQEQFgICIgIQKQICTQIQUAICpgIfzAICGgMfXgMPXwMAtAMW8wMAOQQWgAQAAAAApAABpQAEtQAFzAAEFAEIhwEEjAEQkQEEngEQpgEBqQEAqwEQsAEAsQEQuQEAvQEQDgICDwIQEwICIgIQKQICSQIQUAICpgIfzAICFwMfXgMPXwMAtAMW8wMAOQQWgAQAAAAAogABpAAEtQAFzAAEEwEIhwEEiwEQkAEEngEQpgEBqgEQrwEAsQEQuQEAvQEQCgICIgIQKQICRgIQUAICpgIfzAICFwMfXgMAtAMW8wMA9QMW9gMAOQQWgAQAAAAAoAABpAAEtQAFzAAEEwEIhwEEiwEQjwEEngEQpgEBqgEQrgEAsgEQuQEAvQEQCgICIgIQKQICQwIQUAICpgIfzAICFwMfXgMAtAMW8wMA9QMW9gMAOQQWgAQAAAAAnwABowAEtgAFzAAEEwEIhwEEigEQjwEEngEQpgEBqQEQrgEAsgEQuQEAvQEQCgICIgIQKQICQAIQUAICpgIfzAICFwMfXgMAtAMW8wMA9QMW9wMAOQQWgAQAAAAAnQABnwAEtwAFzAAEEwEIhwEEigEQjgEEngEQpgEBqQEQrQEAsgEQuQEAvQEQCgICIgIQKQICPAIQUAICpwIfzAICGAMfXgMAtAMW8wMA9QMW9wMAOgQWgAQAAAAAmwABngAEuAAFzAAEEgEIhwEEiQEQjgEEngEQpgEBqAEQrQEBrgEAsgEQuQEAvQEQCgICIgIQKQICOQIQTQICqQIfzAICGAMfXwMAtAMW8wMA9QMW+AMAOgQWgAQAAAAAmgABnQAEuAAFzAAEEgEIhwEEiAEQjQEEngEQpgEBpwEQrAEBrwEAsgEQuQEAvQEQCgICIgIQKQICNgIQSgICqgIfzAICGAMfXwMAtAMW8wMA9QMW+AMAOgQWgAQAAAAAmAABnAAEuQAF0AAEEQEIhwEEiAEQjAEEngEQpgEBpwEQqwEBsAEAsgEQuQEAvQEQCgICIgIQKQICMgIQRgICqwIfzAICGAMfXwMAtAMW9AMA9QMW+QMAOgQWgAQAAAAAlwABmwAEugAF0AAEEAEIhwEQjAEEkAEBkQEEngEQqwEBsQEAsgEQuQEAvQEQCgICIgIQKQICLwIQQwICrAIfzAICGAMfXwMAtAMW9AMA9QMW+gMA/wMWAAQAOgQWgAQAAAAAlQABmwAEuwAF0AAEEAEIhgEQiwEEkAEBkgEEngEQqgEBsgEQuQEAvQEQCgICIgIQKQICLAIQQAICrQIfzAICGAMfXwMAtAMW9AMA9QMW+gMA/wMWAAQAOgQWgAQAAAAAlAABmgAEuwAF0AAEDwEIhgEQigEEjwEBkgEEngEQqQEBsgEQuQEAvQEQCgICIgIQPAICrwIfzAICGAMfXwMAtAMW+wMA/wMWAQQAOgQWgAQAAAAAkwABmgAEvAAFzgAEDwEIhQEQigEBjAEEjQEBkwEEngEQqQEBsgEQuQEAvQEQCgICIgIQOQICsAIfzAICGAMfXwMAtAMW+wMA/wMWAQQAOgQWgAQAAAAAkgABmgAEvQAFyQAEDwEIhAEQiQEBjAEEjQEBlAEEngEQqAEBsgEQuQEAvQEQCgIPDAICIgIQNgICsQIfzAICGAMfXwMAtAMW/AMA/wMWAgQAOgQWgAQAAAAAkAABmgAEvQAFxAAEDwEIhAEQiAEBjAEEjgEBlAEEngEQpwEBsgEQuQEAvQEQCgIPDwICHgIQMgICsgIfzAICGAMfXwMAtAMW/AMA/wMWAgQAOgQWgAQAAAAAjwABmgAEvgAFvwAEDwEIgwEQiAEBjAEEjgEBlgEEngEQpwEBsgEQuQEAvQEQCgIPEgICGwIQLwICswIfzAICGAMfXwMAtAMW/QMA/wMWAwQACQQWCgQAOgQWgQQAAAAAjgABmgAEDwEIggEQhwEBjAEEjgEBmAEEngEQpgEBsgEQuQEAvQEQCgIPFQICGAIQLAICtAIfzAICGAMfXwMAtAMW/QMA/wMWAwQACQQWCgQAOgQWgQQAAAAAjQABmgAEDwEIggEQhgEBjAEEjgEBmgEEnAEBngEQpgEBsgEQuQEAvQEQCgIPFQIQLgICtAIfzAICGAMfXwMAtAMW/gMA/wMWBAQACQQWCwQAOgQWgQQAAAAAjAABmgAEDwEIgQEQhgEBjAEEjQEBmgEEnAEBngEQpgEBsgEQuQEAvQEQCgIPEQIQLwICtAIfzAICGAMfXwMAtAMW/gMA/wMWBQQACQQWCwQAOgQWgQQAAAAAiwABmwAEDwEIgQEQhQEBmgEEnAEBngEQpgEBsgEQuQEBugEAvQEQCgIPDgIQMAICtAIfzAICGAMfXwMAtAMWBQQACQQWDAQAOgQWgQQAAAAAigABmwAEDwEIgAEQhQEBmgEEnAEBngEQpgEBsgEQuQEBugEAvAEQCgIPCwIQMQICtAIfzAICGAMfXwMAtAMWBgQACQQWDAQAOgQWgQQAAAAAiQABnAAEDwEIfwEQhAEBmgEEnAEBngEQpgEBsgEQGwIPHgIQMQICtAIfzAICGAMfXwMAtQMWBgQACQQWDQQAOgQWgQQAAAAAiQABnAAEDgEBDwEIfwEQgwEBmgEEnAEBngEQpgEBsgEQGAIPHQIQMQICswIfzAICGAMfXwMAtQMWBwQACQQWDQQAOgQWgQQAAAAAiAABnQAEDAEBDgEIfgEQgwEBmgEEnAEBnQEQpgEBsgEQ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EwQWLgQAAAAABgMfcQMADQQWEAQAFAQWLgQAAAAACAMfbQMADgQWEAQAFAQWGgQAGwQWLgQAAAAACgMfZwMADgQWEAQAFQQWGgQAGwQWLgQAAAAADAMfVwMADwQWEAQAFQQWGgQAHAQWLgQAAAAAEAMfSgMADwQWEAQAFgQWGgQAHAQWLgQAAAAAEwMfRAMAFgQWGgQAHQQWLgQAAAAAGAMfPgMAFwQWGgQAHQQWJAQAJQQWLgQAAAAAHgMfOAMAFwQWGgQAHgQWJAQAJQQWLgQAAAAAGAQWGgQAHgQWJAQAJgQWLgQAAAAAGAQWGgQAHwQWJAQAJgQWLgQAAAAAGQQWGgQAHwQWJAQAJwQWLgQAAAAAGQQWGgQAIAQWJAQAJwQWLgQAAAAAIAQWJAQAKAQWLgQAAAAAIQQWJAQAKAQWLgQAAAAAIQQWJAQAKQQWLgQAAAAAIgQWJAQAKQQWLgQAAAAAIgQWJAQAKgQWLgQAAAAAIwQWJAQAKgQWLgQAAAAAKwQWLgQAAAAAKwQWLgQAAAAALAQWLgQAAAAALAQWLgQAAAAALQQWLgQAAAAALQQWLgQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",points:[{id:"hk",zone:"hk",name:"Hong Kong",location:"Architecture",color:11195622,terrain:!0,position:[583,869]},{id:"pit",zone:"pit",name:"Pittsburgh",location:"Carnegie Mellon",color:16706221,terrain:!0,position:[1350,692]},{id:"to",zone:"to",name:"Toronto",location:"Product design",color:16699067,terrain:!0,position:[2081,546]},{id:"ridge",zone:"hk",name:"The Chinese University of Hong Kong campus",location:"Ma Liu Shui, Sha Tin",color:11195622,position:[586,785]},{id:"boc",zone:"hk",name:"Bank of China Tower",location:"Central, Hong Kong",color:11195622,position:[406,583]},{id:"ferry",zone:"hk",name:"Star Ferry",location:"Victoria Harbour",color:10866617,position:[388,1075]},{id:"water",zone:"hk",name:"New Asia Water Tower",location:"CUHK, Hong Kong",color:10866617,position:[554,661]},{id:"studio",zone:"hk",name:"Lee Shau Kee Architecture Building",location:"CUHK, Hong Kong",color:11195622,position:[661,887]},{id:"mall",zone:"pit",name:"Hamerschlag Hall",location:"Carnegie Mellon",color:16706221,position:[1278,515]},{id:"gates",zone:"pit",name:"Gates & Hillman Centers",location:"Carnegie Mellon",color:15189728,position:[1540,680]},{id:"pausch",zone:"pit",name:"Randy Pausch Bridge",location:"Carnegie Mellon",color:16629969,position:[1410,783]},{id:"fence",zone:"pit",name:"The Fence",location:"Carnegie Mellon",color:16419196,position:[1339,928]},{id:"skywalk",zone:"pit",name:"Walking to the Sky",location:"Carnegie Mellon",color:11195622,position:[1101,757]},{id:"grove",zone:"pit",name:"Campus walks",location:"Pittsburgh",color:11521689,position:[1123,802]},{id:"route",zone:"route",name:"Three cities, one route",location:"The places I\u2019ve lived",color:11195622,position:[1741,886]},{id:"bridge",zone:"pit",name:"The yellow bridges",location:"Pittsburgh",color:16706221,position:[967,924]},{id:"cn",zone:"to",name:"CN Tower",location:"Toronto",color:16629969,position:[2047,374]},{id:"maples",zone:"to",name:"Maple grove",location:"Toronto",color:16699067,position:[2215,614]},{id:"city",zone:"to",name:"Toronto",location:"Ontario, Canada",color:11195622,position:[1930,504]},{id:"ding",zone:"hk",name:"Ding ding",location:"Hong Kong",color:7518883,position:[556,1099]},{id:"ttc",zone:"to",name:"TTC streetcar",location:"Toronto",color:16419196,position:[2080,792]},{id:"jewelry",zone:"jewelry",name:"Made by Hand",location:"Clay jewelry and fuse beads",color:16629969,position:[2232,1062]},{id:"reading",zone:"reading",name:"Reading & Writing",location:"Papers, essays, and notes",color:15189728,position:[822,534]},{id:"photography",zone:"photography",name:"Travel & Photography",location:"Five places, one camera",color:10866617,position:[1580,282]},{id:"paris",zone:"photography",name:"Eiffel Tower",location:"Paris",color:15639673,position:[1473,128]},{id:"tokyo",zone:"photography",name:"Tokyo Tower",location:"Tokyo",color:16744550,position:[1687,128]},{id:"nyc",zone:"photography",name:"Statue of Liberty",location:"New York",color:8898487,position:[1581,187]},{id:"rome",zone:"photography",name:"Colosseum",location:"Rome",color:16556407,position:[1424,365]},{id:"beijing",zone:"photography",name:"Temple of Heaven",location:"Beijing",color:4816832,position:[1742,335]},{id:"balloon",zone:"photography",name:"Up in the air",location:"Travel & Photography",color:16419196,position:[1181,173]},{id:"podcast",zone:"podcast",name:"HCI Insiders",location:"Podcast studio",color:16095608,position:[1656,1077]}],trips:[{sprite:{x:1058,y:500,w:68,h:35,src:"palette-assets/2/trip-0.webp?v=0e760604d5eb"},points:[[928,651],[933,647],[937,643],[942,638],[946,634],[951,630],[955,626],[960,621],[964,617],[969,613],[973,609],[978,605],[982,601],[987,597],[991,593],[996,589],[1001,585],[1005,581],[1010,577],[1014,573],[1019,570],[1023,566],[1028,562],[1033,559],[1037,555],[1042,552],[1047,548],[1051,545],[1056,542],[1060,539],[1065,536],[1070,533],[1074,530],[1079,527],[1084,524],[1089,522],[1093,519],[1098,516],[1103,514],[1107,512],[1112,509],[1117,507],[1122,505],[1126,503],[1131,501],[1136,499],[1141,497],[1146,496],[1151,494],[1155,492],[1160,491],[1165,489],[1170,488],[1175,487],[1180,485],[1185,484],[1189,483],[1194,482],[1199,481],[1204,480],[1209,480],[1214,479],[1219,478],[1224,477],[1229,477],[1234,476],[1239,476],[1244,475],[1249,475],[1254,474],[1259,474],[1264,473],[1269,473],[1273,473],[1278,473],[1283,472],[1288,472],[1293,472],[1298,472],[1303,471],[1308,471]],x:1097,y:517,from:.173,to:.827,rest:.461,period:7.6,zone:"photography",landing:"reading"},{sprite:{x:1701,y:601,w:13,h:13,src:"palette-assets/2/trip-1.webp?v=8fdd29bd4c54"},points:[[1782,723],[1779,720],[1777,717],[1775,714],[1773,711],[1770,708],[1768,705],[1766,702],[1764,699],[1761,696],[1759,693],[1757,690],[1755,687],[1753,684],[1751,681],[1749,678],[1747,675],[1744,672],[1743,670],[1741,667],[1739,664],[1737,661],[1735,658],[1733,655],[1731,653],[1730,650],[1728,647],[1726,644],[1725,642],[1723,639],[1721,636],[1720,634],[1718,631],[1717,628],[1716,626],[1714,623],[1713,621],[1712,618],[1711,616],[1710,613],[1709,611],[1708,608],[1707,606],[1706,603],[1705,601],[1704,599],[1703,596],[1703,594],[1702,592],[1701,589],[1701,587],[1700,585],[1700,583],[1699,580],[1699,578],[1698,576],[1698,574],[1698,572],[1697,569],[1697,567],[1697,565],[1697,563],[1697,561],[1697,559],[1697,557],[1697,555],[1697,553],[1697,551],[1697,549],[1697,547],[1697,545],[1697,543],[1697,541],[1697,539],[1697,537],[1697,535],[1698,533],[1698,531],[1698,529],[1698,527],[1698,525]],x:1707,y:608,from:.143,to:.89,rest:.515,period:5.5,zone:"photography",landing:"to"},{sprite:{x:1903,y:1022,w:104,h:88,src:"palette-assets/2/trip-2.webp?v=bb4abd6c8189"},points:[[1973,940],[1972,944],[1970,948],[1969,952],[1968,956],[1966,961],[1965,965],[1963,969],[1962,973],[1961,977],[1959,981],[1958,985],[1957,989],[1956,994],[1955,998],[1954,1002],[1953,1006],[1952,1010],[1952,1014],[1951,1018],[1950,1022],[1950,1026],[1950,1030],[1949,1034],[1949,1038],[1949,1042],[1949,1046],[1949,1050],[1950,1054],[1950,1058],[1951,1061],[1951,1065],[1952,1069],[1953,1073],[1954,1077],[1955,1081],[1956,1084],[1958,1088],[1959,1092],[1961,1096],[1963,1099],[1965,1103],[1967,1107],[1969,1110],[1972,1114],[1974,1117],[1977,1121],[1979,1125],[1982,1128],[1985,1132],[1988,1135],[1991,1139],[1995,1142],[1998,1146],[2002,1149],[2006,1153],[2009,1156],[2013,1159],[2017,1163],[2021,1166],[2026,1170],[2030,1173],[2034,1176],[2039,1180],[2043,1183],[2048,1186],[2053,1190],[2057,1193],[2062,1196],[2067,1199],[2072,1203],[2077,1206],[2082,1209],[2087,1212],[2092,1216],[2098,1219],[2103,1222],[2108,1225],[2113,1229],[2118,1232],[2124,1235]],x:1961,y:1096,from:.326,to:.813,rest:.489,period:7.4,zone:"jewelry",landing:"to"},{sprite:{x:731,y:803,w:78,h:50,src:"palette-assets/2/trip-3.webp?v=aa74d3a74fc9"},points:[[653,894],[657,892],[661,890],[666,888],[670,886],[674,884],[679,882],[683,880],[687,879],[691,877],[696,875],[700,873],[704,871],[708,869],[712,868],[716,866],[720,864],[724,862],[728,861],[732,859],[736,857],[739,855],[743,854],[747,852],[750,850],[754,848],[757,847],[761,845],[764,843],[767,841],[770,840],[773,838],[776,836],[779,834],[782,832],[785,830],[788,828],[790,826],[793,824],[795,822],[798,820],[800,818],[802,816],[804,814],[806,812],[808,809],[810,807],[812,805],[814,802],[816,800],[817,798],[819,795],[820,793],[822,790],[823,787],[824,785],[825,782],[827,779],[828,776],[829,774],[830,771],[831,768],[831,765],[832,762],[833,759],[834,756],[834,752],[835,749],[836,746],[836,743],[837,739],[837,736],[838,732],[838,729],[838,726],[839,722],[839,718],[840,715],[840,711],[840,708],[841,704]],x:784,y:831,from:.193,to:.637,rest:.435,period:5.2,zone:"reading",landing:"hk"}],detail:{portrait:"palette-assets/2/detail-portrait.webp?v=2307e0f34cfb",hk:"palette-assets/2/detail-hk.webp?v=be55b77c25cf",pit:"palette-assets/2/detail-pit.webp?v=41e80660c617",to:"palette-assets/2/detail-to.webp?v=ffb3061eeb3f",ferry:"palette-assets/2/detail-ferry.webp?v=bfccbe0fe9a9",fence:"palette-assets/2/detail-fence.webp?v=31c77c4bd794",skywalk:"palette-assets/2/detail-skywalk.webp?v=f1d98d768f13",reading:"palette-assets/2/detail-reading.webp?v=73716e8975a6",podcast:"palette-assets/2/detail-podcast.webp?v=35984bc3fb8a",jewelry:"palette-assets/2/detail-jewelry.webp?v=44fa0b515bac",photography:"palette-assets/2/detail-photography.webp?v=ad80827ed42f",paris:"palette-assets/2/detail-paris.webp?v=e8e7170a9a3f",nyc:"palette-assets/2/detail-nyc.webp?v=d94ec99d9fc0",rome:"palette-assets/2/detail-rome.webp?v=2249a60a98ef",tokyo:"palette-assets/2/detail-tokyo.webp?v=af954799c03d",beijing:"palette-assets/2/detail-beijing.webp?v=72019126993c",balloon:"palette-assets/2/detail-balloon.webp?v=fa0a856fad52"},plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/2/hk.webp?v=e63e2dec04bb"},pit:{x:741,y:501,w:1086,h:726,src:"palette-assets/2/pit.webp?v=7fe0009c408e"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/2/to.webp?v=7d83bade70fb"},route:{x:465,y:789,w:1854,h:450,src:"palette-assets/2/route.webp?v=dd0d36f2089d"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/2/jewelry.webp?v=1730d78b1d3f"},reading:{x:681,y:465,w:630,h:402,src:"palette-assets/2/reading.webp?v=20edc6481564"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/2/photography.webp?v=6d064d6d9e53"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/2/podcast.webp?v=d2dfe5a42631"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/2/all.webp?v=823616c749ab"}},motion:{cols:12,rows:8,sheets:[{zone:"hk",x:270,y:1028,w:239,h:166,clipped:!1,src:"palette-assets/2/motion-0.webp?v=5955671819de"},{zone:"pit",x:1313,y:529,w:257,h:94,clipped:!1,src:"palette-assets/2/motion-1.webp?v=fa82b535b6eb"},{zone:"pit",x:1215,y:828,w:81,h:136,clipped:!1,src:"palette-assets/2/motion-2.webp?v=4ad469992511"},{zone:"to",x:2122,y:638,w:216,h:163,clipped:!1,src:"palette-assets/2/motion-3.webp?v=d5aec7461b92"},{zone:"reading",x:848,y:537,w:53,h:78,clipped:!1,src:"palette-assets/2/motion-4.webp?v=dc5a91efeffa"},{zone:"jewelry",x:2201,y:1140,w:68,h:38,clipped:!1,src:"palette-assets/2/motion-5.webp?v=396482423487"},{zone:"podcast",x:1620,y:1032,w:77,h:23,clipped:!1,src:"palette-assets/2/motion-6.webp?v=7b6593acbd18"},{zone:"photography",x:1116,y:159,w:146,h:215,clipped:!1,src:"palette-assets/2/motion-7.webp?v=c33d0924f208"},{zone:"photography",x:1596,y:378,w:44,h:69,clipped:!1,src:"palette-assets/2/motion-8.webp?v=7adde0491368"},{zone:"hk",x:488,y:1002,w:289,h:202,clipped:!1,vehicle:"ding",cols:8,boxes:[[[505,1053,608,1196]],[[507,1052,609,1195]],[[509,1051,611,1195]],[[511,1051,613,1194]],[[512,1050,615,1193]],[[514,1050,617,1193]],[[516,1049,619,1192]],[[518,1048,621,1191]],[[520,1048,623,1191]],[[522,1047,625,1190]],[[524,1047,627,1189]],[[526,1046,629,1189]],[[528,1045,631,1188]],[[530,1045,633,1187]],[[532,1044,635,1187]],[[534,1044,637,1186]],[[536,1043,639,1185]],[[538,1043,641,1184]],[[540,1042,643,1184]],[[542,1042,645,1183]],[[544,1041,648,1182]],[[546,1041,650,1182]],[[548,1041,652,1181]],[[550,1040,654,1180]],[[552,1039,656,1180]],[[554,1039,658,1179]],[[556,1038,660,1179]],[[558,1038,662,1178]],[[560,1037,664,1178]],[[562,1036,666,1177]],[[564,1036,668,1177]],[[566,1035,670,1176]],[[568,1035,672,1176]],[[570,1034,674,1175]],[[572,1033,676,1174]],[[574,1033,678,1174]],[[577,1032,680,1173]],[[579,1032,682,1173]],[[581,1031,684,1172]],[[583,1031,686,1172]],[[585,1030,688,1171]],[[587,1029,690,1171]],[[589,1029,692,1170]],[[591,1028,694,1169]],[[593,1028,696,1169]],[[595,1027,698,1168]],[[597,1026,700,1168]],[[599,1026,703,1167]],[[601,1025,705,1167]],[[603,1025,707,1166]],[[605,1024,709,1165]],[[607,1023,711,1165]],[[609,1023,713,1164]],[[611,1022,715,1164]],[[613,1022,717,1163]],[[615,1021,719,1163]],[[617,1020,721,1162]],[[619,1020,723,1161]],[[621,1019,725,1161]],[[623,1019,727,1160]],[[625,1018,729,1160]],[[627,1017,731,1159]],[[629,1017,733,1158]],[[631,1016,735,1158]]],src:"palette-assets/2/motion-9.webp?v=7eb617f4f6ca"},{zone:"to",x:1760,y:760,w:500,h:148,clipped:!1,vehicle:"ttc",cols:8,boxes:[[[1915,803,1986,854],[1987,803,2048,853],[2048,781,2113,851],[2109,788,2175,844],[2170,776,2244,835]],[[1912,803,1983,854],[1985,803,2046,853],[2045,781,2110,851],[2107,788,2172,844],[2167,776,2242,836]],[[1909,803,1981,855],[1982,803,2043,853],[2043,781,2108,851],[2104,788,2170,845],[2165,777,2239,836]],[[1906,803,1978,855],[1979,803,2040,853],[2040,782,2105,851],[2102,789,2167,845],[2162,777,2237,837]],[[1904,803,1975,855],[1977,803,2038,853],[2038,782,2102,852],[2099,789,2164,845],[2160,778,2234,837]],[[1901,803,1973,856],[1974,803,2035,852],[2035,782,2100,852],[2096,790,2162,846],[2157,778,2232,837]],[[1898,803,1970,856],[1972,803,2032,852],[2032,783,2097,852],[2094,790,2159,846],[2155,779,2229,838]],[[1895,803,1968,857],[1969,803,2030,852],[2030,783,2094,852],[2091,790,2157,846],[2152,779,2226,838]],[[1893,803,1965,857],[1966,803,2027,852],[2027,783,2092,852],[2089,791,2154,846],[2150,780,2224,838]],[[1890,803,1963,858],[1964,803,2024,853],[2025,784,2089,852],[2086,791,2151,847],[2147,780,2221,839]],[[1887,803,1960,858],[1961,803,2022,853],[2022,784,2086,852],[2084,791,2149,847],[2144,781,2219,839]],[[1885,803,1958,859],[1958,803,2019,853],[2020,785,2084,853],[2081,792,2146,847],[2142,781,2216,839]],[[1882,804,1955,859],[1956,803,2016,853],[2017,785,2081,853],[2078,792,2144,848],[2139,782,2214,840]],[[1879,804,1953,860],[1953,803,2014,853],[2015,785,2078,853],[2076,792,2141,848],[2137,782,2211,840]],[[1877,804,1950,860],[1950,803,2011,853],[2012,786,2075,853],[2073,793,2138,848],[2134,783,2209,841]],[[1874,804,1948,861],[1948,803,2008,853],[2010,786,2073,853],[2071,793,2136,848],[2132,783,2206,841]],[[1871,804,1945,862],[1945,803,2006,853],[2007,786,2070,853],[2068,793,2133,849],[2129,784,2204,841]],[[1869,804,1943,862],[1942,803,2003,853],[2005,786,2067,853],[2066,794,2131,849],[2127,784,2201,842]],[[1866,804,1941,863],[1939,803,2001,853],[2002,787,2064,852],[2063,794,2128,849],[2124,784,2198,842]],[[1864,805,1938,864],[1937,803,1998,853],[2e3,787,2062,852],[2060,794,2125,850],[2122,785,2196,842]],[[1861,805,1936,864],[1934,803,1995,853],[1997,787,2059,852],[2058,795,2123,850],[2119,785,2193,843]],[[1859,805,1933,865],[1931,803,1993,854],[1995,787,2056,852],[2055,795,2120,850],[2117,786,2191,843]],[[1856,805,1931,866],[1928,803,1990,854],[1992,787,2053,852],[2053,795,2118,850],[2114,786,2188,843]],[[1854,806,1928,867],[1926,803,1988,854],[1989,788,2051,852],[2050,796,2115,851],[2111,786,2186,843]],[[1851,806,1926,868],[1923,803,1985,854],[1987,788,2048,852],[2047,796,2112,851],[2109,787,2183,844]],[[1849,806,1924,868],[1920,803,1983,854],[1984,788,2045,852],[2045,796,2110,851],[2106,787,2180,844]],[[1847,807,1921,869],[1917,803,1980,855],[1982,788,2043,852],[2042,797,2107,851],[2104,788,2178,844]],[[1844,807,1919,870],[1915,803,1978,855],[1979,788,2040,852],[2040,797,2105,852],[2101,788,2175,845]],[[1842,808,1916,871],[1912,803,1975,855],[1976,788,2037,852],[2037,797,2102,852],[2099,788,2173,845]],[[1840,808,1914,872],[1909,803,1973,856],[1974,788,2034,852],[2034,797,2099,852],[2096,789,2170,845]],[[1837,809,1912,873],[1906,803,1970,856],[1971,788,2032,852],[2032,798,2097,853],[2094,789,2167,846]],[[1835,809,1909,874],[1904,803,1968,856],[1968,788,2029,852],[2029,798,2094,853],[2091,790,2165,846]],[[1833,810,1907,874],[1901,803,1965,857],[1966,788,2026,852],[2027,799,2091,853],[2088,790,2162,846]],[[1831,810,1905,875],[1898,803,1963,857],[1963,788,2024,852],[2024,799,2089,853],[2086,790,2160,847]],[[1829,811,1902,876],[1896,803,1960,857],[1960,788,2021,852],[2022,799,2086,853],[2083,791,2157,847]],[[1827,812,1900,877],[1893,803,1958,858],[1958,788,2018,852],[2019,800,2083,853],[2081,791,2154,847]],[[1824,812,1898,878],[1890,803,1955,858],[1955,788,2016,852],[2017,800,2080,853],[2078,791,2152,847]],[[1822,813,1895,879],[1887,803,1953,859],[1952,788,2013,852],[2014,800,2078,853],[2076,792,2149,848]],[[1820,814,1893,880],[1885,804,1950,859],[1950,788,2011,852],[2012,801,2075,853],[2073,792,2147,848]],[[1818,814,1891,881],[1882,804,1948,860],[1947,788,2008,853],[2009,801,2072,853],[2070,792,2144,848]],[[1816,815,1889,882],[1879,804,1945,861],[1944,788,2005,853],[2007,801,2069,853],[2068,793,2142,849]],[[1814,816,1887,883],[1877,804,1943,861],[1942,788,2003,853],[2004,802,2067,853],[2065,793,2139,849]],[[1812,817,1884,884],[1874,804,1940,862],[1939,788,2e3,853],[2002,802,2064,853],[2063,793,2136,849]],[[1810,817,1882,885],[1871,804,1938,862],[1936,788,1998,853],[1999,802,2061,853],[2060,794,2134,849]],[[1808,818,1880,885],[1869,805,1935,863],[1934,788,1995,853],[1997,802,2058,853],[2057,794,2131,850]],[[1806,819,1878,886],[1866,805,1933,864],[1931,788,1992,853],[1994,802,2056,853],[2055,794,2129,850]],[[1804,820,1876,887],[1864,805,1931,865],[1928,788,1990,854],[1991,802,2053,853],[2052,795,2126,850]],[[1802,820,1874,888],[1861,805,1928,865],[1925,788,1987,854],[1989,803,2050,853],[2050,795,2123,850]],[[1800,821,1871,889],[1859,806,1926,866],[1923,788,1985,854],[1986,803,2047,853],[2047,795,2121,851]],[[1798,822,1869,890],[1856,806,1923,867],[1920,788,1982,854],[1984,803,2045,853],[2045,796,2118,851]],[[1796,823,1867,891],[1854,807,1921,868],[1917,788,1980,854],[1981,803,2042,853],[2042,796,2115,851]],[[1794,824,1865,892],[1852,807,1919,868],[1914,788,1977,855],[1979,803,2039,853],[2039,796,2113,852]],[[1792,825,1863,893],[1849,807,1916,869],[1912,788,1975,855],[1976,803,2037,853],[2037,796,2110,852]],[[1791,826,1861,894],[1847,808,1914,870],[1909,788,1972,855],[1973,803,2034,852],[2034,797,2108,852]],[[1789,826,1859,895],[1845,809,1911,871],[1906,788,1970,856],[1971,803,2031,852],[2032,797,2105,852]],[[1787,827,1857,896],[1842,809,1909,872],[1903,788,1967,856],[1968,803,2029,852],[2029,798,2102,852]],[[1785,828,1855,897],[1840,810,1907,872],[1901,788,1965,856],[1965,803,2026,853],[2027,798,2100,852]],[[1783,829,1853,898],[1838,810,1905,873],[1898,788,1962,857],[1963,803,2023,853],[2024,799,2097,852]],[[1781,830,1851,899],[1836,811,1902,874],[1895,788,1960,857],[1960,803,2021,853],[2022,799,2094,852]],[[1779,831,1849,900],[1834,811,1900,875],[1892,788,1957,858],[1957,803,2018,853],[2019,799,2091,853]],[[1777,832,1847,901],[1831,812,1898,876],[1890,788,1955,858],[1955,803,2015,853],[2017,800,2089,853]],[[1775,833,1845,902],[1829,813,1895,877],[1887,788,1952,859],[1952,803,2013,853],[2014,800,2086,853]],[[1773,834,1843,903],[1827,813,1893,878],[1884,788,1950,859],[1949,803,2010,853],[2012,801,2083,853]],[[1772,835,1841,904],[1825,814,1891,878],[1882,789,1947,860],[1947,803,2008,853],[2009,801,2081,853]]],src:"palette-assets/2/motion-10.webp?v=a11e934667f8"}],crossings:[[339,1092,435,1122],[342,1093,438,1123],[344,1093,441,1124],[347,1094,443,1125],[350,1095,446,1126],[352,1095,449,1127],[355,1096,451,1127],[357,1097,454,1128],[360,1097,456,1129],[362,1098,458,1130],[364,1098,460,1130],[366,1099,463,1131],[368,1100,465,1132],[370,1100,466,1133],[372,1101,468,1133],[373,1101,470,1134],[375,1102,471,1134],[376,1102,472,1135],[377,1103,473,1135],[378,1103,474,1136],[379,1103,475,1136],[379,1104,476,1136],[380,1104,476,1137],[380,1104,476,1137],[380,1104,476,1137],[380,1104,476,1137],[380,1105,476,1137],[379,1105,476,1137],[379,1105,475,1137],[378,1104,474,1136],[377,1104,473,1136],[376,1104,472,1136],[374,1104,471,1135],[373,1103,469,1135],[371,1103,468,1134],[370,1103,466,1134],[368,1102,464,1133],[366,1101,462,1132],[364,1101,460,1131],[362,1100,458,1131],[359,1099,456,1130],[357,1099,453,1129],[355,1098,451,1128],[352,1097,448,1127],[350,1096,446,1126],[347,1095,443,1125],[344,1094,441,1124],[342,1093,438,1123],[339,1092,435,1122],[337,1091,433,1122],[334,1090,430,1121],[331,1089,428,1120],[329,1088,425,1119],[326,1087,423,1118],[324,1086,420,1117],[321,1085,418,1116],[319,1084,416,1116],[317,1083,413,1115],[315,1082,411,1114],[313,1082,409,1114],[311,1081,407,1113],[309,1080,405,1113],[307,1080,404,1112],[306,1079,402,1112],[305,1079,401,1111],[303,1078,400,1111],[302,1078,399,1111],[301,1078,398,1111],[301,1078,397,1110],[300,1078,396,1110],[300,1078,396,1110],[299,1078,396,1110],[299,1078,396,1110],[299,1078,396,1110],[299,1078,396,1111],[300,1079,396,1111],[300,1079,397,1111],[301,1079,397,1111],[302,1080,398,1112],[303,1080,399,1112],[304,1081,401,1112],[306,1081,402,1113],[307,1082,404,1113],[309,1083,405,1114],[311,1083,407,1114],[312,1084,409,1115],[315,1085,411,1115],[317,1085,413,1116],[319,1086,415,1117],[321,1087,418,1117],[324,1088,420,1118],[326,1088,422,1119],[329,1089,425,1119],[331,1090,428,1120],[334,1090,430,1121],[336,1091,433,1122]]}};var vc={"0":{plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/0/hk.webp?v=74ff37d0d395"},pit:{x:741,y:501,w:1086,h:726,src:"palette-assets/0/pit.webp?v=7b30593a358d"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/0/to.webp?v=8df49c9ad0c0"},route:{x:465,y:789,w:1854,h:450,src:"palette-assets/0/route.webp?v=9c538ce78a55"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/0/jewelry.webp?v=f215f3d8599f"},reading:{x:681,y:465,w:630,h:402,src:"palette-assets/0/reading.webp?v=cb681f747796"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/0/photography.webp?v=5d44194475a7"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/0/podcast.webp?v=650f8b908149"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/0/all.webp?v=cecea1b854e2"}},detail:{portrait:"palette-assets/0/detail-portrait.webp?v=e81e4b5c5b9f",hk:"palette-assets/0/detail-hk.webp?v=e95de0f7de6b",pit:"palette-assets/0/detail-pit.webp?v=5d28759a7dd1",to:"palette-assets/0/detail-to.webp?v=d3761af2dddf",ferry:"palette-assets/0/detail-ferry.webp?v=2ca2d0ffab18",fence:"palette-assets/0/detail-fence.webp?v=7a21566cd707",skywalk:"palette-assets/0/detail-skywalk.webp?v=f130241d977e",reading:"palette-assets/0/detail-reading.webp?v=5de4474abd0d",podcast:"palette-assets/0/detail-podcast.webp?v=5bbf29fc6d71",jewelry:"palette-assets/0/detail-jewelry.webp?v=f2c8731dacd3",photography:"palette-assets/0/detail-photography.webp?v=0a54fd5d1899",paris:"palette-assets/0/detail-paris.webp?v=da7ead2a2ec4",nyc:"palette-assets/0/detail-nyc.webp?v=d0f766786618",rome:"palette-assets/0/detail-rome.webp?v=650a76fe62e9",tokyo:"palette-assets/0/detail-tokyo.webp?v=77ca67cadc0d",beijing:"palette-assets/0/detail-beijing.webp?v=ba0a4dc4ea5f",balloon:"palette-assets/0/detail-balloon.webp?v=2cf65f1872c8"},sprites:[{x:1058,y:500,w:68,h:35,src:"palette-assets/0/trip-0.webp?v=2300accc280b"},{x:1701,y:601,w:13,h:13,src:"palette-assets/0/trip-1.webp?v=5e5d8b8fe88d"},{x:1903,y:1022,w:104,h:88,src:"palette-assets/0/trip-2.webp?v=c27c329fda39"},{x:731,y:803,w:78,h:50,src:"palette-assets/0/trip-3.webp?v=3ef33cecb117"}],sheets:[{x:261,y:1029,w:250,h:169,src:"palette-assets/0/motion-0.webp?v=13a4172d150d"},{x:1312,y:529,w:258,h:94,src:"palette-assets/0/motion-1.webp?v=c14e492195ca"},{x:1212,y:833,w:89,h:132,src:"palette-assets/0/motion-2.webp?v=9ed8526d5aad"},{x:2118,y:635,w:204,h:172,src:"palette-assets/0/motion-3.webp?v=a48e85ce045a"},{x:848,y:531,w:54,h:88,src:"palette-assets/0/motion-4.webp?v=be3789c0fda0"},{x:2195,y:1117,w:74,h:62,src:"palette-assets/0/motion-5.webp?v=ca14c21261c4"},{x:1624,y:1033,w:73,h:22,src:"palette-assets/0/motion-6.webp?v=5ded7cf8bc54"},{x:1116,y:159,w:146,h:215,src:"palette-assets/0/motion-7.webp?v=47cee66a96bc"},{x:1605,y:378,w:35,h:67,src:"palette-assets/0/motion-8.webp?v=09ac2c42ba96"},{x:488,y:1002,w:292,h:207,src:"palette-assets/0/motion-9.webp?v=c58545f0006b"},{x:1759,y:759,w:505,h:153,src:"palette-assets/0/motion-10.webp?v=32c2beb3b96d"}]},"3":{plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/3/hk.webp?v=3dcf3408a5bb"},pit:{x:741,y:501,w:1086,h:726,src:"palette-assets/3/pit.webp?v=93dcca406334"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/3/to.webp?v=640d3139ebca"},route:{x:465,y:789,w:1854,h:450,src:"palette-assets/3/route.webp?v=016a525ce5e5"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/3/jewelry.webp?v=d1f2d2a17b53"},reading:{x:681,y:465,w:630,h:402,src:"palette-assets/3/reading.webp?v=4f1b2523fdcb"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/3/photography.webp?v=00ae014795bc"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/3/podcast.webp?v=c61316137fed"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/3/all.webp?v=6a84bc97ef18"}},detail:{portrait:"palette-assets/3/detail-portrait.webp?v=c542085b40b2",hk:"palette-assets/3/detail-hk.webp?v=5f403db8dcd2",pit:"palette-assets/3/detail-pit.webp?v=aa5acfdccf10",to:"palette-assets/3/detail-to.webp?v=a480e0b114f7",ferry:"palette-assets/3/detail-ferry.webp?v=f89c4194bbcd",fence:"palette-assets/3/detail-fence.webp?v=7ffbf1a87893",skywalk:"palette-assets/3/detail-skywalk.webp?v=ec8c6c177e52",reading:"palette-assets/3/detail-reading.webp?v=af53dfc8143f",podcast:"palette-assets/3/detail-podcast.webp?v=7fbd4e798bfa",jewelry:"palette-assets/3/detail-jewelry.webp?v=2d336592fd49",photography:"palette-assets/3/detail-photography.webp?v=356aef90981c",paris:"palette-assets/3/detail-paris.webp?v=f80338a396fa",nyc:"palette-assets/3/detail-nyc.webp?v=74e277cffa2c",rome:"palette-assets/3/detail-rome.webp?v=207ecccdd040",tokyo:"palette-assets/3/detail-tokyo.webp?v=efe4f16563c9",beijing:"palette-assets/3/detail-beijing.webp?v=7654afaff6fa",balloon:"palette-assets/3/detail-balloon.webp?v=dd947511cc8d"},sprites:[{x:1058,y:500,w:68,h:35,src:"palette-assets/3/trip-0.webp?v=c7f542f2c4de"},{x:1701,y:601,w:13,h:13,src:"palette-assets/3/trip-1.webp?v=9ac68e38e21a"},{x:1903,y:1022,w:104,h:88,src:"palette-assets/3/trip-2.webp?v=477501c3cb49"},{x:731,y:803,w:78,h:50,src:"palette-assets/3/trip-3.webp?v=e062bee19025"}],sheets:[{x:262,y:1028,w:249,h:164,src:"palette-assets/3/motion-0.webp?v=f7c8c92cd987"},{x:1312,y:529,w:258,h:94,src:"palette-assets/3/motion-1.webp?v=8b9c3f8749d0"},{x:1213,y:835,w:88,h:129,src:"palette-assets/3/motion-2.webp?v=34692e6193f5"},{x:2118,y:635,w:222,h:172,src:"palette-assets/3/motion-3.webp?v=ce43402f6482"},{x:848,y:533,w:53,h:87,src:"palette-assets/3/motion-4.webp?v=528870f42c36"},{x:2192,y:1119,w:83,h:60,src:"palette-assets/3/motion-5.webp?v=5e61af14e281"},{x:1620,y:1033,w:77,h:22,src:"palette-assets/3/motion-6.webp?v=949b3f57b4e0"},{x:1116,y:159,w:146,h:215,src:"palette-assets/3/motion-7.webp?v=cc05f6e150f0"},{x:1596,y:378,w:44,h:69,src:"palette-assets/3/motion-8.webp?v=9f0672677f59"},{x:488,y:1002,w:289,h:204,src:"palette-assets/3/motion-9.webp?v=b9c288c4feed"},{x:1763,y:758,w:497,h:151,src:"palette-assets/3/motion-10.webp?v=8dced1b9e4b9"}]},"4":{plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/4/hk.webp?v=090c272da7a5"},pit:{x:741,y:501,w:1086,h:726,src:"palette-assets/4/pit.webp?v=3e5b81113a7c"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/4/to.webp?v=867999877f0e"},route:{x:465,y:789,w:1854,h:450,src:"palette-assets/4/route.webp?v=55c54d715484"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/4/jewelry.webp?v=1d2c769d7374"},reading:{x:681,y:465,w:630,h:402,src:"palette-assets/4/reading.webp?v=e640f180e2ff"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/4/photography.webp?v=b62bbddad68e"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/4/podcast.webp?v=cd0f29a4d488"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/4/all.webp?v=40a3ba220b1b"}},detail:{portrait:"palette-assets/4/detail-portrait.webp?v=4de284ca19f3",hk:"palette-assets/4/detail-hk.webp?v=ec9124a8d20f",pit:"palette-assets/4/detail-pit.webp?v=0708c2337c28",to:"palette-assets/4/detail-to.webp?v=16772b9d9a66",ferry:"palette-assets/4/detail-ferry.webp?v=6e5bcfce9498",fence:"palette-assets/4/detail-fence.webp?v=03c2ee72b88a",skywalk:"palette-assets/4/detail-skywalk.webp?v=5500ef38a80b",reading:"palette-assets/4/detail-reading.webp?v=9ab0170421eb",podcast:"palette-assets/4/detail-podcast.webp?v=b917b9aad591",jewelry:"palette-assets/4/detail-jewelry.webp?v=06a70cce824b",photography:"palette-assets/4/detail-photography.webp?v=f51a1ce21713",paris:"palette-assets/4/detail-paris.webp?v=5b4e0f0f5309",nyc:"palette-assets/4/detail-nyc.webp?v=c4f28223953f",rome:"palette-assets/4/detail-rome.webp?v=cbee0953d7b9",tokyo:"palette-assets/4/detail-tokyo.webp?v=64a495c49d18",beijing:"palette-assets/4/detail-beijing.webp?v=59d392d118ce",balloon:"palette-assets/4/detail-balloon.webp?v=b5fa4dbcfb1f"},sprites:[{x:1058,y:500,w:68,h:35,src:"palette-assets/4/trip-0.webp?v=0f1aeb6a73bb"},{x:1701,y:601,w:13,h:13,src:"palette-assets/4/trip-1.webp?v=54638bf1fb4a"},{x:1903,y:1022,w:104,h:88,src:"palette-assets/4/trip-2.webp?v=1fc65c228a28"},{x:731,y:803,w:78,h:50,src:"palette-assets/4/trip-3.webp?v=2e91d06898fe"}],sheets:[{x:269,y:1028,w:239,h:161,src:"palette-assets/4/motion-0.webp?v=9c7d0478a54c"},{x:1312,y:529,w:258,h:94,src:"palette-assets/4/motion-1.webp?v=77e138f7cac1"},{x:1213,y:835,w:87,h:129,src:"palette-assets/4/motion-2.webp?v=6564a3c93e08"},{x:2120,y:636,w:208,h:170,src:"palette-assets/4/motion-3.webp?v=0f65d8c4ae6a"},{x:848,y:533,w:53,h:86,src:"palette-assets/4/motion-4.webp?v=464458a669cc"},{x:2202,y:1122,w:73,h:57,src:"palette-assets/4/motion-5.webp?v=c5163a81e7ca"},{x:1622,y:1033,w:75,h:22,src:"palette-assets/4/motion-6.webp?v=67b4d1482aac"},{x:1116,y:159,w:146,h:215,src:"palette-assets/4/motion-7.webp?v=87706a35cb17"},{x:1601,y:378,w:39,h:69,src:"palette-assets/4/motion-8.webp?v=1ba3b1acbbdd"},{x:488,y:1002,w:289,h:204,src:"palette-assets/4/motion-9.webp?v=90ca65d69d16"},{x:1760,y:760,w:500,h:147,src:"palette-assets/4/motion-10.webp?v=073f0324641d"}]},"11":{plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/11/hk.webp?v=6391780e6405"},pit:{x:741,y:501,w:1086,h:726,src:"palette-assets/11/pit.webp?v=8b3b3fa7120c"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/11/to.webp?v=9b650e9b2776"},route:{x:465,y:789,w:1854,h:450,src:"palette-assets/11/route.webp?v=ed843a561d30"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/11/jewelry.webp?v=476bacc07032"},reading:{x:681,y:465,w:630,h:402,src:"palette-assets/11/reading.webp?v=9bcc73fabb0e"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/11/photography.webp?v=080b52767262"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/11/podcast.webp?v=bd90b9204d14"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/11/all.webp?v=12669cfb5995"}},detail:{portrait:"palette-assets/11/detail-portrait.webp?v=ffd6249f06e9",hk:"palette-assets/11/detail-hk.webp?v=7e71a279e274",pit:"palette-assets/11/detail-pit.webp?v=4e371da1465f",to:"palette-assets/11/detail-to.webp?v=3634cdd6461f",ferry:"palette-assets/11/detail-ferry.webp?v=fd03bf28cfab",fence:"palette-assets/11/detail-fence.webp?v=8c12d078ecd4",skywalk:"palette-assets/11/detail-skywalk.webp?v=78f0e130a499",reading:"palette-assets/11/detail-reading.webp?v=f609c33c174a",podcast:"palette-assets/11/detail-podcast.webp?v=3bc64be2c451",jewelry:"palette-assets/11/detail-jewelry.webp?v=97eeef9ff376",photography:"palette-assets/11/detail-photography.webp?v=2da2adb702ee",paris:"palette-assets/11/detail-paris.webp?v=a8db7bca16a8",nyc:"palette-assets/11/detail-nyc.webp?v=42c12d321785",rome:"palette-assets/11/detail-rome.webp?v=904fd3ae488b",tokyo:"palette-assets/11/detail-tokyo.webp?v=fcd20ddc67fe",beijing:"palette-assets/11/detail-beijing.webp?v=d4e30ac5b436",balloon:"palette-assets/11/detail-balloon.webp?v=8e5256ca6902"},sprites:[{x:1058,y:500,w:68,h:35,src:"palette-assets/11/trip-0.webp?v=8f93a64aadbf"},{x:1701,y:601,w:13,h:13,src:"palette-assets/11/trip-1.webp?v=4066caad8fcc"},{x:1903,y:1022,w:104,h:88,src:"palette-assets/11/trip-2.webp?v=f9ad959fdb83"},{x:731,y:803,w:78,h:50,src:"palette-assets/11/trip-3.webp?v=bb0318dbd2c5"}],sheets:[{x:265,y:1039,w:245,h:148,src:"palette-assets/11/motion-0.webp?v=5ce0ac20c3f0"},{x:1315,y:554,w:255,h:69,src:"palette-assets/11/motion-1.webp?v=eea557b13a61"},{x:1219,y:853,w:70,h:111,src:"palette-assets/11/motion-2.webp?v=e28c6d3a1a50"},{x:2126,y:641,w:189,h:158,src:"palette-assets/11/motion-3.webp?v=3cafac74506d"},{x:859,y:543,w:41,h:72,src:"palette-assets/11/motion-4.webp?v=fc5c4e02b2d5"},{x:2203,y:1141,w:65,h:39,src:"palette-assets/11/motion-5.webp?v=8c024423101f"},{x:1626,y:1032,w:68,h:23,src:"palette-assets/11/motion-6.webp?v=f5911bbf1760"},{x:1116,y:159,w:146,h:215,src:"palette-assets/11/motion-7.webp?v=810d20649554"},{x:1606,y:379,w:31,h:42,src:"palette-assets/11/motion-8.webp?v=6f6d080752d3"},{x:488,y:1005,w:266,h:193,src:"palette-assets/11/motion-9.webp?v=744a8e12fe48"},{x:1759,y:761,w:500,h:146,src:"palette-assets/11/motion-10.webp?v=9f4798cb525d"}]},"12":{plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/12/hk.webp?v=d1b01dab04b5"},pit:{x:741,y:501,w:1086,h:726,src:"palette-assets/12/pit.webp?v=0efcd4574a92"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/12/to.webp?v=ff24f9302a99"},route:{x:465,y:789,w:1854,h:450,src:"palette-assets/12/route.webp?v=db3abcae6137"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/12/jewelry.webp?v=d649ce06b604"},reading:{x:681,y:465,w:630,h:402,src:"palette-assets/12/reading.webp?v=e572d5127c79"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/12/photography.webp?v=d8c22f2c1321"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/12/podcast.webp?v=1959f4d9a099"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/12/all.webp?v=f8468f98854f"}},detail:{portrait:"palette-assets/12/detail-portrait.webp?v=c49655f85aa3",hk:"palette-assets/12/detail-hk.webp?v=43a4ad01cfb0",pit:"palette-assets/12/detail-pit.webp?v=73399927f6c9",to:"palette-assets/12/detail-to.webp?v=09fd89675892",ferry:"palette-assets/12/detail-ferry.webp?v=710ef9352428",fence:"palette-assets/12/detail-fence.webp?v=0e775c12195b",skywalk:"palette-assets/12/detail-skywalk.webp?v=99fc645712a9",reading:"palette-assets/12/detail-reading.webp?v=e46823a4ab6f",podcast:"palette-assets/12/detail-podcast.webp?v=69e11cc23889",jewelry:"palette-assets/12/detail-jewelry.webp?v=7b8ca71d972a",photography:"palette-assets/12/detail-photography.webp?v=23ca8e63b20b",paris:"palette-assets/12/detail-paris.webp?v=939b47749fcd",nyc:"palette-assets/12/detail-nyc.webp?v=258eaa207ca4",rome:"palette-assets/12/detail-rome.webp?v=7c62b99d76d4",tokyo:"palette-assets/12/detail-tokyo.webp?v=b99e0bb4656b",beijing:"palette-assets/12/detail-beijing.webp?v=8bd1b9417930",balloon:"palette-assets/12/detail-balloon.webp?v=6e5a7d2a25f8"},sprites:[{x:1058,y:500,w:68,h:35,src:"palette-assets/12/trip-0.webp?v=cac3b2476efe"},{x:1701,y:601,w:13,h:13,src:"palette-assets/12/trip-1.webp?v=ddae26a1fb31"},{x:1903,y:1022,w:104,h:88,src:"palette-assets/12/trip-2.webp?v=3d1b64111d81"},{x:731,y:803,w:78,h:50,src:"palette-assets/12/trip-3.webp?v=5bbeb2c36624"}],sheets:[{x:263,y:1038,w:246,h:149,src:"palette-assets/12/motion-0.webp?v=0482ecdf4078"},{x:1313,y:554,w:257,h:69,src:"palette-assets/12/motion-1.webp?v=af9d77e1f2e6"},{x:1219,y:853,w:70,h:111,src:"palette-assets/12/motion-2.webp?v=6ce78c507079"},{x:2126,y:641,w:189,h:158,src:"palette-assets/12/motion-3.webp?v=28f6542aa6a5"},{x:859,y:544,w:41,h:71,src:"palette-assets/12/motion-4.webp?v=0342e85423cc"},{x:2203,y:1141,w:65,h:39,src:"palette-assets/12/motion-5.webp?v=e840cfa70129"},{x:1626,y:1033,w:71,h:22,src:"palette-assets/12/motion-6.webp?v=e78a49f1510d"},{x:1116,y:159,w:146,h:215,src:"palette-assets/12/motion-7.webp?v=9b7fda6a83b2"},{x:1605,y:379,w:32,h:42,src:"palette-assets/12/motion-8.webp?v=263efc099ef0"},{x:488,y:1007,w:289,h:191,src:"palette-assets/12/motion-9.webp?v=e85ebba111cc"},{x:1759,y:761,w:500,h:146,src:"palette-assets/12/motion-10.webp?v=d0fea605dd09"}]},"13":{plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/13/hk.webp?v=95daf215de3c"},pit:{x:741,y:501,w:1086,h:726,src:"palette-assets/13/pit.webp?v=cc0981c703fa"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/13/to.webp?v=c6e20156e61a"},route:{x:465,y:789,w:1854,h:450,src:"palette-assets/13/route.webp?v=e77f0cba4937"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/13/jewelry.webp?v=89629c160eb3"},reading:{x:681,y:465,w:630,h:402,src:"palette-assets/13/reading.webp?v=5703fd127dfa"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/13/photography.webp?v=3e7905d5d264"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/13/podcast.webp?v=20cdd29fd8e8"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/13/all.webp?v=a6159535e82d"}},detail:{portrait:"palette-assets/13/detail-portrait.webp?v=732d982b3e33",hk:"palette-assets/13/detail-hk.webp?v=025680866314",pit:"palette-assets/13/detail-pit.webp?v=6d9446a45923",to:"palette-assets/13/detail-to.webp?v=3e1e13dbd0d3",ferry:"palette-assets/13/detail-ferry.webp?v=4a6d5b8ec94e",fence:"palette-assets/13/detail-fence.webp?v=a76268b3fd15",skywalk:"palette-assets/13/detail-skywalk.webp?v=1e7753d8de03",reading:"palette-assets/13/detail-reading.webp?v=a8eab3810946",podcast:"palette-assets/13/detail-podcast.webp?v=cc49fd41bf88",jewelry:"palette-assets/13/detail-jewelry.webp?v=2733cfcf5a24",photography:"palette-assets/13/detail-photography.webp?v=27a967c1f40d",paris:"palette-assets/13/detail-paris.webp?v=3d8db72d484a",nyc:"palette-assets/13/detail-nyc.webp?v=d4bc749baca0",rome:"palette-assets/13/detail-rome.webp?v=e190ebfb1caa",tokyo:"palette-assets/13/detail-tokyo.webp?v=73d511b861b3",beijing:"palette-assets/13/detail-beijing.webp?v=0850013514c7",balloon:"palette-assets/13/detail-balloon.webp?v=361d8c582afb"},sprites:[{x:1058,y:500,w:68,h:35,src:"palette-assets/13/trip-0.webp?v=714d719d5ac3"},{x:1701,y:601,w:13,h:13,src:"palette-assets/13/trip-1.webp?v=ad9ea16c28eb"},{x:1903,y:1022,w:104,h:88,src:"palette-assets/13/trip-2.webp?v=4c343d62752a"},{x:731,y:803,w:78,h:50,src:"palette-assets/13/trip-3.webp?v=d956e753b111"}],sheets:[{x:265,y:1038,w:244,h:149,src:"palette-assets/13/motion-0.webp?v=13e024eb29d4"},{x:1314,y:554,w:256,h:69,src:"palette-assets/13/motion-1.webp?v=be468c4d9cda"},{x:1219,y:853,w:70,h:111,src:"palette-assets/13/motion-2.webp?v=ee3e25acb6f6"},{x:2126,y:641,w:189,h:160,src:"palette-assets/13/motion-3.webp?v=4183395143e1"},{x:859,y:542,w:41,h:73,src:"palette-assets/13/motion-4.webp?v=c01526e8b73c"},{x:2203,y:1141,w:65,h:39,src:"palette-assets/13/motion-5.webp?v=a541a3af7b81"},{x:1626,y:1033,w:68,h:22,src:"palette-assets/13/motion-6.webp?v=2b18a388e53b"},{x:1116,y:159,w:146,h:215,src:"palette-assets/13/motion-7.webp?v=7c0caa066683"},{x:1605,y:379,w:32,h:42,src:"palette-assets/13/motion-8.webp?v=94f3f3da9dd1"},{x:488,y:1011,w:289,h:187,src:"palette-assets/13/motion-9.webp?v=26f6387ce55c"},{x:1759,y:761,w:499,h:146,src:"palette-assets/13/motion-10.webp?v=f7a8e1af147c"}]},"14":{plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/14/hk.webp?v=1c8ff2b823e2"},pit:{x:741,y:501,w:1086,h:726,src:"palette-assets/14/pit.webp?v=5d9270969c2a"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/14/to.webp?v=c89c552b5cdd"},route:{x:465,y:789,w:1854,h:450,src:"palette-assets/14/route.webp?v=a4e72dd137b3"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/14/jewelry.webp?v=33c585cc2642"},reading:{x:681,y:465,w:630,h:402,src:"palette-assets/14/reading.webp?v=08f20151c2c0"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/14/photography.webp?v=c66c76df1d24"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/14/podcast.webp?v=f2bafec10d3d"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/14/all.webp?v=d705b6bcdae6"}},detail:{portrait:"palette-assets/14/detail-portrait.webp?v=be92637029de",hk:"palette-assets/14/detail-hk.webp?v=ff2916d22002",pit:"palette-assets/14/detail-pit.webp?v=263d3dcca4ab",to:"palette-assets/14/detail-to.webp?v=1199695f9af8",ferry:"palette-assets/14/detail-ferry.webp?v=0b2b6985dc8c",fence:"palette-assets/14/detail-fence.webp?v=d252d90f222f",skywalk:"palette-assets/14/detail-skywalk.webp?v=77c0b52dd730",reading:"palette-assets/14/detail-reading.webp?v=5e83551df226",podcast:"palette-assets/14/detail-podcast.webp?v=10dfd7c4abd3",jewelry:"palette-assets/14/detail-jewelry.webp?v=e13cab21532c",photography:"palette-assets/14/detail-photography.webp?v=7fcdc32aa82e",paris:"palette-assets/14/detail-paris.webp?v=e73806f06c05",nyc:"palette-assets/14/detail-nyc.webp?v=3769b2c48c29",rome:"palette-assets/14/detail-rome.webp?v=bd51b366004f",tokyo:"palette-assets/14/detail-tokyo.webp?v=2fed2a52fa88",beijing:"palette-assets/14/detail-beijing.webp?v=234d2cf85296",balloon:"palette-assets/14/detail-balloon.webp?v=3f9229eb1045"},sprites:[{x:1058,y:500,w:68,h:35,src:"palette-assets/14/trip-0.webp?v=e0b70ab75cbd"},{x:1701,y:601,w:13,h:13,src:"palette-assets/14/trip-1.webp?v=0614536335bc"},{x:1903,y:1022,w:104,h:88,src:"palette-assets/14/trip-2.webp?v=9d9f6285449b"},{x:731,y:803,w:78,h:50,src:"palette-assets/14/trip-3.webp?v=f0fffd969010"}],sheets:[{x:266,y:1041,w:243,h:143,src:"palette-assets/14/motion-0.webp?v=2c5810ae8353"},{x:1330,y:554,w:240,h:69,src:"palette-assets/14/motion-1.webp?v=7288fb765512"},{x:1219,y:853,w:70,h:110,src:"palette-assets/14/motion-2.webp?v=38b24ad33531"},{x:2134,y:650,w:170,h:145,src:"palette-assets/14/motion-3.webp?v=c97554f1fbe9"},{x:861,y:550,w:37,h:52,src:"palette-assets/14/motion-4.webp?v=14dd023258b9"},{x:2203,y:1141,w:65,h:39,src:"palette-assets/14/motion-5.webp?v=67614a61487f"},{x:1626,y:1032,w:68,h:23,src:"palette-assets/14/motion-6.webp?v=455850288caa"},{x:1116,y:159,w:146,h:215,src:"palette-assets/14/motion-7.webp?v=93b1dfcf0995"},{x:1606,y:385,w:21,h:34,src:"palette-assets/14/motion-8.webp?v=89cd4347b64b"},{x:502,y:1018,w:252,h:180,src:"palette-assets/14/motion-9.webp?v=35ca57364be2"},{x:1768,y:777,w:490,h:130,src:"palette-assets/14/motion-10.webp?v=7965f581966e"}]},"15":{plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/15/hk.webp?v=84bc425d58e2"},pit:{x:741,y:501,w:1086,h:726,src:"palette-assets/15/pit.webp?v=29c6bdad092c"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/15/to.webp?v=2d393a7dfe88"},route:{x:465,y:789,w:1854,h:450,src:"palette-assets/15/route.webp?v=e62ecb6a8f44"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/15/jewelry.webp?v=f3914a17e62f"},reading:{x:681,y:465,w:630,h:402,src:"palette-assets/15/reading.webp?v=83ddf9587359"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/15/photography.webp?v=4d591e04a966"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/15/podcast.webp?v=e865dd6ec0b9"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/15/all.webp?v=2269f16f4b8e"}},detail:{portrait:"palette-assets/15/detail-portrait.webp?v=a2ac08af601f",hk:"palette-assets/15/detail-hk.webp?v=671edbc0fc7b",pit:"palette-assets/15/detail-pit.webp?v=fbb689691fef",to:"palette-assets/15/detail-to.webp?v=526410a185b7",ferry:"palette-assets/15/detail-ferry.webp?v=666f2052e75b",fence:"palette-assets/15/detail-fence.webp?v=2f173254391a",skywalk:"palette-assets/15/detail-skywalk.webp?v=d4f0f9376215",reading:"palette-assets/15/detail-reading.webp?v=4c1bb2521762",podcast:"palette-assets/15/detail-podcast.webp?v=cc6438273a3d",jewelry:"palette-assets/15/detail-jewelry.webp?v=e307d7ac1ddb",photography:"palette-assets/15/detail-photography.webp?v=b9e6ba26bae6",paris:"palette-assets/15/detail-paris.webp?v=fded84b8189a",nyc:"palette-assets/15/detail-nyc.webp?v=835406b97142",rome:"palette-assets/15/detail-rome.webp?v=360e76de96e6",tokyo:"palette-assets/15/detail-tokyo.webp?v=72f5f4a16155",beijing:"palette-assets/15/detail-beijing.webp?v=2cc8c6ade494",balloon:"palette-assets/15/detail-balloon.webp?v=93614c48b835"},sprites:[{x:1058,y:500,w:68,h:35,src:"palette-assets/15/trip-0.webp?v=721cce99ecc5"},{x:1701,y:601,w:13,h:13,src:"palette-assets/15/trip-1.webp?v=f47a7058d69a"},{x:1903,y:1022,w:104,h:88,src:"palette-assets/15/trip-2.webp?v=4886ea8391df"},{x:731,y:803,w:78,h:50,src:"palette-assets/15/trip-3.webp?v=c8428dae201e"}],sheets:[{x:266,y:1041,w:243,h:143,src:"palette-assets/15/motion-0.webp?v=e360368a75b0"},{x:1330,y:554,w:240,h:69,src:"palette-assets/15/motion-1.webp?v=efb8b9a44d6c"},{x:1220,y:853,w:67,h:110,src:"palette-assets/15/motion-2.webp?v=66dc640e1f50"},{x:2134,y:650,w:170,h:145,src:"palette-assets/15/motion-3.webp?v=4db9dc065b0b"},{x:862,y:551,w:36,h:51,src:"palette-assets/15/motion-4.webp?v=bd720c7abced"},{x:2203,y:1141,w:65,h:39,src:"palette-assets/15/motion-5.webp?v=ad7ea41b5dd5"},{x:1626,y:1032,w:68,h:23,src:"palette-assets/15/motion-6.webp?v=934f4687293e"},{x:1116,y:159,w:146,h:215,src:"palette-assets/15/motion-7.webp?v=cd6c2a66250f"},{x:1606,y:385,w:21,h:34,src:"palette-assets/15/motion-8.webp?v=a5c111833889"},{x:502,y:1018,w:252,h:180,src:"palette-assets/15/motion-9.webp?v=93767c4b326e"},{x:1768,y:777,w:490,h:130,src:"palette-assets/15/motion-10.webp?v=2d9fdab400fc"}]},"16":{plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/16/hk.webp?v=561cdb2fd21c"},pit:{x:741,y:501,w:1086,h:726,src:"palette-assets/16/pit.webp?v=79da3ada09b7"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/16/to.webp?v=814a5cd57aa9"},route:{x:465,y:789,w:1854,h:450,src:"palette-assets/16/route.webp?v=db56a13757ec"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/16/jewelry.webp?v=a8d8b48cc8e0"},reading:{x:681,y:465,w:630,h:402,src:"palette-assets/16/reading.webp?v=cb5336ffb810"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/16/photography.webp?v=7d771f850dbf"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/16/podcast.webp?v=e97522d1b319"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/16/all.webp?v=3c11431f5252"}},detail:{portrait:"palette-assets/16/detail-portrait.webp?v=91ebe5cb0fa6",hk:"palette-assets/16/detail-hk.webp?v=5a24a07931ac",pit:"palette-assets/16/detail-pit.webp?v=096316605795",to:"palette-assets/16/detail-to.webp?v=64c29f13c916",ferry:"palette-assets/16/detail-ferry.webp?v=07504868791b",fence:"palette-assets/16/detail-fence.webp?v=85161e4b4372",skywalk:"palette-assets/16/detail-skywalk.webp?v=9b82c60adebb",reading:"palette-assets/16/detail-reading.webp?v=054a03d4d7e7",podcast:"palette-assets/16/detail-podcast.webp?v=39b587683993",jewelry:"palette-assets/16/detail-jewelry.webp?v=902fbc243a97",photography:"palette-assets/16/detail-photography.webp?v=e4a3622b0b75",paris:"palette-assets/16/detail-paris.webp?v=aae8cb898904",nyc:"palette-assets/16/detail-nyc.webp?v=ae2ba76220d0",rome:"palette-assets/16/detail-rome.webp?v=c6a931b05d50",tokyo:"palette-assets/16/detail-tokyo.webp?v=abe154fb9908",beijing:"palette-assets/16/detail-beijing.webp?v=58a830848f01",balloon:"palette-assets/16/detail-balloon.webp?v=78563bd7e4f6"},sprites:[{x:1058,y:500,w:68,h:35,src:"palette-assets/16/trip-0.webp?v=efebbcd16277"},{x:1701,y:601,w:13,h:13,src:"palette-assets/16/trip-1.webp?v=3d8e5d1fad4f"},{x:1903,y:1022,w:104,h:88,src:"palette-assets/16/trip-2.webp?v=f047492f2f0d"},{x:731,y:803,w:78,h:50,src:"palette-assets/16/trip-3.webp?v=d3b048aa528f"}],sheets:[{x:266,y:1041,w:242,h:143,src:"palette-assets/16/motion-0.webp?v=58d49b259675"},{x:1330,y:554,w:240,h:69,src:"palette-assets/16/motion-1.webp?v=6b2ca08f54df"},{x:1223,y:853,w:64,h:108,src:"palette-assets/16/motion-2.webp?v=b1598a09fa2a"},{x:2134,y:650,w:169,h:145,src:"palette-assets/16/motion-3.webp?v=723eddf18edf"},{x:862,y:551,w:36,h:51,src:"palette-assets/16/motion-4.webp?v=d819267d782d"},{x:2203,y:1141,w:65,h:39,src:"palette-assets/16/motion-5.webp?v=5fd7cfeb285b"},{x:1626,y:1032,w:67,h:23,src:"palette-assets/16/motion-6.webp?v=0787ac40b93a"},{x:1116,y:159,w:146,h:215,src:"palette-assets/16/motion-7.webp?v=054c3b883b95"},{x:1605,y:385,w:22,h:34,src:"palette-assets/16/motion-8.webp?v=e9662cdd84b6"},{x:503,y:1018,w:251,h:179,src:"palette-assets/16/motion-9.webp?v=bb25296abf26"},{x:1770,y:776,w:488,h:130,src:"palette-assets/16/motion-10.webp?v=50217bbee0f8"}]}};var xc={masks:{hk:"UklGRpQDAABXRUJQVlA4TIgDAAAvpULEEA8QEfMfgnK2/20c58eHB9wWDazNOhzRknO2gXEsw21ki863rSChgjX8KEGPqPkdBuSMxN+SkqgQ0f8JwI4zPQQvU0hz77/b8AI379iXWfY3BQQW/fIuc7BZ1GVu7Zdy5Hfc4T30AofejmKQhxmM99pGvORDuEDpEiNzPG9p6j5U9FbnJ1PmzAsXCsgXJWpKEyqfQ+CWFyqTn2rycy7wek3mHEK+Mgm85PuONBck84rv+wn1jDTQw3my6S9AZvG6lMfu508cWa8fEprcZM47lrWwf0KZjyTZuWcmwS4HZA7MXlFzJbfWxKEGMsJc2+2V3Z6mXkke5zp7TjXx3n+36pHmVrfAMS++MsddaXpF0xuaPtfkJ5TT1FxK2QlViUoTaq3pC0nwE8op8vCKXDudmizJdtPJPNX0TFL9jIpWE6qV5ON0com7CRx3k0mEdzV5NVaTEdVJqteSKk0rSmpPSUQ1vqWkWHBiXNpo/VaZE6TJBYqx3XQya0m1KEpa8XTDh1pKKLlgJo/vabS4vjgscOR9VkvzQyGY54pa80iK/aVUP2qUmFKsxPzW00qp90rt71bJqoR2JSlqaVlKQYkXFXtyOyBw9C71dFKaCWV1cSNLMT2BUurke8LkWe17npGInZSwT57oaU/7WiE+bjwjIMXF0z1FaV9Rk/uyEjugk9INiyrMen+P/8upB2Qp7OswcHxVqUF7JudEDgZ8jgcy/JA3WtuTqSO+9FiHe6tkEVfPKhlNj0HsGuj4aIjVYT8r1UBX6TA9FfAQQr4YMHR8tSs00FJ5SSvPfccTG7W0pUpSBS0+lh5Aiiv4YMUkx32HJKZJbr3fIBk53LfxLWixyXO/6iDGJM86UE298UOjCHu1mtWxfzk5qPnq2CMbOf8eN+1JvRVH/99xlV+BHBqwEmTfclD0hVX03ENRcoo+TZUi/xYkQZIFEGtJnZFTAy0ldZooKWmipKipk/QnSTo5xSnVaDKa7Nwzc6/eIjgR1RadpEAVGJ40rWVUmuoXQCfDvADytKk0QVOlyU4ws7GWUZViA6Clms4B6NQEekWJrJGohqRBVhNJ2pZqMknXqQkcqKIGkCUF6jFA0rSWFCmpkxQoKWuipGNNW9/dA3nWnWni3DvTxLumIOgxWFABedEHIAvxGLiYApAleGy9mNoM4/LY9WIKQBiFx7kvpop5dwZjXnYA",pit:"UklGRqgEAABXRUJQVlA4TJwEAAAvPUS1EA8QEfMfgpK2/3Hb5s+HC+zCC7jFNTrjWp2BzsseIdfILkzHZY9g5gSlOxl+TPG3EEmRIP4/k3JUR/R/AmT9ATBC4RumAkbNRYqAE82T/55640XxnQQwT/477wuAWVUAzJsIROIUL4ueMwRMNRcO4NOLOPXyQQRgJgVMPiVgXn/hYHBSxCr9Yz2ReBHDyPRzhCz+jyUJT/77/y8i8SwGME92CMimv1AQcdkiIKcXCSIuWwRk9vJARH7NSbcVC9gcehoiDS0L4W8afq+eseAqDuQ5WPioNyT0SQTkeFoAgLuSBRQseGGhoqHcHMzZQ0FURN4Chn8uWPidAxcBDmyEk63BcAA89LxMHCtpMPsAYAYCJm4P5dlURcMf5dYAGpwsHZBpIxIwnQdLg9ktysdSM55PmUcYH0yJAIxeH7HQOBJKHjoWDFj4nQbwcKDBvrM5CAt+QsCxXjA0OBZ+pKGk4fl+YTnwMnXvgN8FKnl08fHW4GjALAD8SICenpJ6twh7RXOrlI+8gIZrQgB4CVByBsHm0G0ODQ01DQ0NrUZeRIiJNHScaDlTT0QkAap9MiUAjWKekRr3JDS4r1m4U+r0loaIyIJnofPxZw56R4NlATbWFAS4dluohw76NbBH2jLg42zt5hBp6DwNbuC1fr17mwTYgVcEVCQEVPbotXo1zMDNZtCgHLjTwshsLQoyDurFETUJ6mjoNwewEDaHGrckNPhbnbkb3JDQ4qbUxHbzRbSqXGOJhoTOj1zr8GoJp8zdfL0yhcwHTV4CsqAyZoEA13yjRiVL1keuffWQsl8+W6QZiCqUskwL137jYq3DsjxEPZws3Hk1LEu9U6NaCtZFHbwkEvNXLhVQaSHLGRLqKblfrFHD0VAt1o506sWRfjPoRpB9s1ivhrBgl4MWsnjQwqcD9WrcHiH/KfxNQjPwMwEtboyL9/nzKbTGRRAQtXAJ+Na4XoFquc63Bhom0GthloNvf1BBkrjVwC0X4FtoaJerk/MS1mGSiCoUKaSer0CD8NDT0NGAB5bQUGxPRiScIiKBNy8suFQ8DVWfEGByJvmziVQKFImULDgRcFAq4CUNUcClYUVC9mwaItLM5GU8njQYU3JJXIlIR8Fx17NwRYOQ8M4WAQ5EwoPJJlPTclCrOaXqYOTEMMtxSMNLuicVLDjRqz6hosHuGM3m0O0G4aRZ44iXOcMiXpLeP3w8MnkBzBqqFoATAooGQEWAkwCgIKAUAazo50WkR0mAFZHOCwGFiLSVbnJkJa9xRQUFPeCEBcOCl3zBplXlzKdV5Mt3aVnJF+7SKnN2SOojYSHHk5xyfgzKSZjgzx4AcxZ1UE/iEGAjC7hTTuIY9oYXGbCZaCa4naHOwNXWYCWTgQaJY3YlIR+Bj2otKM5uHH2SjeuVCYpsYGUBb9HwBQv32RCJa/MkSOdIaA4+Hy+G/EpiTuIQChrKlfT5+dOupcrO72uByU65EsmQkbUULFxJRl4OVGvJahiwNDgawENBQ3k2VWwKEYAwGBvAU/BODTgKJDBhORAeOiIqEiINDRGGhBolCdILi+/Q8GZd",to:"UklGRjYDAABXRUJQVlA4TCkDAAAvyUL0EA8QEfMfgo62TY4bp/qhqZAXWHOOjXglZauseuQQ6gQSDiIHRDoGwGhDb2po5g/gGoOfxcYADxjR/wmQPjtMWD/77+QJQI8wZCyecibizwtyLLejDYCeeGbC99BN8hKVU3EcAKycw44RZKyrmzlW63ED2BZgx66UV2Z2xWteGTooLVQGv5aAAVrJPGQI2fe+wRwbl8OhnqPQNnUvdUZMA9YR85ChhKNkL2DDtzNiGjJYPxyDk2tidtDWEkPEMrEJN0DXyijbD0BrBqI2JgZW4nUuY/d1zzQNGYLWEHsgBthgIXnARGI2IZZ5ZazhYGj7piZkiNnDNS8YMSCJZLDUuqEVTMRjNg0ZgJE5mOoj0VSyG2INWlKSEbN2TGzGCyAD2yPJJGS5lmXw3Te1vF47qcXa0BED3bNV+dl/z/479cJkzVMFRJyKyiGdZB4mG++DRDxgedbyAlpizuv1B2LOQaUglFZG4mXCCylmH4g5sY4YeN0Q+0hLxO8JqBT+0Yl94CWHFL5zJuVrwwdi3yP2A7MPvN4SU15zZrJjJltkJoMdrwwfVo12QaXK7OQTpSO2w3XlHhgtM8k9M9k2s47XHLzuQ9bhY8CAlpj/R2zM6t2bTGsxr1qe+2HSzyIdsR4+ag4dMNzHbeMFk7wlle07sQlSoTNeKryMwkMhMJC5PB2UQypzxkHLJGJnxGCyPJcw6WvMJjE7qwtzYk6sKyEenTlSgQyoEHzX8gKvDCeGAo4n3LguyAspGKCiB0MNsffEMGxIIdO6MEu0TFjXhYxFPbkBdnTBsVqPKmSsbYOGNGgAdPgl4scgTMiu+EhscXDWBGoxL0lSF3R4M4uYiHP7SGxK6z3axApoYQFriI2IIWjX0ZIMwKoZoJUhEdN4tX8Q+4uUiAMVDTZYaIhNiSFqY2L/EQOgA4YZMXASEQ/ZhJh85+VYqsMxycw+E/sONMR+Z/U/8B4wRjLBIqccsYxaJuKVLeOM1p+8rv7l9ZoYmP1HrIHQukEiJCK+cBawdM/rDkILSMTOWI2I/UzsAUjhmj0AymoKXHGSjJilTgMGxOxtZdDHDwA=",jewelry:"UklGRlIDAABXRUJQVlA4TEYDAAAvzUFYEA8QEfMfgo62f27c5j8Pium8F7CFazjjSnSnbv5wYqkj8BrOHudSN7BAx3JBJw4fQvgKQNZyfsQqFhH9nwA7zl8XKkHoLSGiUCfziVCWamWGjWpUHMIxZUJZK22Pb9NeCB17YvIjKyslk80EGX9ScrYpmU4nxAaZVLdJrYw/MWWaLUqmQ5BxIdM58S0ae0y1nAtdQ1DhyJq3yJRGHb+EqMLTjyyVlEzVaYXSBhk0h3NW06GyViv0morDOyoDvKEy0r2uk0xkUBp0xqxzUoSo4dHxMUzpTMeFzpTu6bRZ51WhNkOj4hA1PDrsVLJOM0B7sMJh45rZAJ1IvoCkcqWFiE1AEJlnaCS8Ba6F/o4aZ1/DrzsJy2fwa6sxtBPfqdyHD7rDOAdPa+NP0CSN8h00aEyLWWMO0ExBo4emNBKsRAVPDs24k2AxSOSV3MrE3CkM3cKTBGEmGoco3NRIu5gVCkC0KQjMj2gEuFgp9Kk2x1ZGgZysLAaBsTNXmXeWYWe5Pqd9PQPmClx/A7Qa9AB9fcOjOo1TuAJ+ra1wnzTSL6y6HUAY4c/aJtLlwmBX20yyeTGSzGJVdwphXDjEUtcrhWALK3SVWeEyjOzMZqCyuzPBSeY8rM4mgs1E51wlOT00lRUehBk+4Bt2Vh098DXn9Q1rcFFfXrmAh/X5ymqozWZgzxVwXpsDF3t6CIPC1Z4wibBmtZlNcElPZwIZoGenYDNwTpQYgSviiYKz1LAJSKZRgM4ev557BAkHToU+EOqVoj0hfS2zJ5kKsDWO0gxEkZ9lrLiOLRqhuDlZ7c7mXJ/RvCty9YDmbaG7GmYDQSfZiUwnRNgmU8lCzs68EYrbs/+zl4EPNqmxrbFPIKi4UH4oBM1t4dzk7WEzQcXhPaELITapFYKwNeZnOnYq5P+vcMPxOLgrBOFJyIpUmnRoTacTollxbr67NWwUykIFTGWCoPKF2B0RBwjb8/Umna4UFHr4VYhNaoWihplDJ5RkriGK2CfQqvhWpQmZSg9hdgr0IlHoFPhGxDfJZq0aD+McVzbP7FUK/KTiVHnrlCcm3yTLR9dPMv5nnFXMtsmRKbxIYf7SrdVyI9GeZ1r6IZJV+nwE",reading:"UklGRn4CAABXRUJQVlA4THECAAAvdUJkEA8QEfMfQo62/22k/PVscLdzgd3lGlDtlcgZJBE7OMJcg26GipIjxJ71EuUN/gpr8g+NyRH9nwBb8UCkG4HBrq3+dEPEgFOQP8tQaRgxeaDBhUlew6VnYqaVg5ZTNWmlAt04XaPmSMAFm/QSPgiY9iUc4oVEGIKG0YSDVoQLYsxSrr4iwZtESW/U5BeUyPuFJKaX8lrMRnioxanxiEHJMBN15LV4W8IfmPv4Y0nMWs0lMf3Pqlg4zha+bFW5Jebsf2cKLLD6DSzRHamZ+NMgAk7GZy2VLb4/wE9Fd20Kv05YCzxUE3Ukuv0OPU5lS9lDBJrCuaTms5pun+NtSXsHsjpCJqp52OvEwnHW51Rr1Zka+hxvy9sjwFOyRTMIYpwaKJkXarJavC11r9D9dSKqqay/SPyq5G3J1ysW/99//x5hFhZU2e9J2TSnylb2N5lumMnbiv/6c6jmuZqRinyAypSuVymWjysZx0nJmLFhUgOuaMZ6mg01lZJ0VDzOpLxT0/Q6eJP6lntaAq5oRmoQE8pnQ82hE0Ph3DMxvmDCQzUf1ACVkvPgrGBeqKnVJNiQ0mppI1IC7+C1U9LAKymAM42BSFy3hlre0XUqnE9Kuq2YwHMtNSdaTn3SwjktY6pTFcmZtQ0RIQEIamLHmZShlHdahjSAjDFPzyX4LKMmdo5kQHwDRG8Kb9oYHDqS1WxYDZjGeiNhb0/hQMWA/DkVTByISJOqQjmbsCGi5oOFjhMROFSDy5jKQGWA39FBkGJtbl9I92BXRSB7TscoZzLIDmRYC03DjpQT8Dqs7SBkrMbMuFJrSVcuajGT80s3AA==",photography:"UklGRjgEAABXRUJQVlA4TCwEAAAvrUOXEA8QEfMfgpK2f27b5j8PFrPUBeyH10jHlaxVeubvqp19ASe8RnqoNC59g5BO41J0GseN3wKkBEjzE8gITxLR/wmwEmaStZ5JVuyhE4gDYE5zAA3iAJjTvHJklvcvme2xC6e5ySEOT2XOGs9DBkiDYUAaknJaTOcI4hUp8/0aafArsz0OYWU2p6tZZnnQLNn5HSIyy2eKtldzThvNnK1ngDh4lTl9uuJjfrpk7e6rnHOcrsSY5S3JWt5HORczXn0x3685FzlejYn2LwjSgFRmGA5IV1na3Vc5BRyCckoZh54y5az/999/UzsimJkTepZLcYItQ8PWYhyOWYQZighIMTNR0eGmoIXDERyL8ZXDFL5T86fBDGZa5p42jXV8Wjk8p1o3itqJH1jmJsARUkanGjeeq1if4uM0hqxj0VjB6KOHJBHTFbNTmBMmGr5jdpPmn1tcgk1g0xMtC7Ye2mYZ601BC5v/VLPe9F1tUtgaXhEz3mJiHkhytu685t9ISuZq1o3azpoLEa39Cc13RR2qmSDJVxuSqUGZtdhPJvANUc+yEfSsYaaGzY/ETLZMo7WfL1iyVpdbvhOTt9wW82JLZWriUtPmXVgQk0XZhhxN0rJSM2/UxE62+oVI1nYWtW7AgRq0jfrSI1grGlO/kLMEqJeaqrmkZBM5DtTmRDFLIJkTzsPGfH6SddrADBOTN53jS93bAEkPKyAIOtL001TSfEbDCeZRCbpONL18XJuaG/ch2EXNW5Kd3iFY58sHmvIJmKJfFDlprolfSIrGv1ArmmkaTylS7MoeTqHS46OJJo5FNcOFadshdLZitdL0+ImmsFQ0xVzRgiCJ3c9JvLRYeR0uLaNeFRTNgySnkjThdqHq7pKVOI9FUXV1cKNEDrEz609eKOvsBIIgp1C+M/BRLJbNSB0kUZyUa9qRrUt1RN0F5XLqV1ozUsm+Th0Q1+Ni5Q6OOHjHJZ2849HKfG3dCcVyDm60F+GVcj06bO8IXi/X9N1Obt8uFq928vxBsdIrnTCyYtklw1cAoVR1BxRsAlUnT0U9weQYcGhldrpw+CVoqkxSMkUGQZHrqsr1sjWPZXvK49DOhKdFy1C1haqbi1Aqs3kXwQquyiC0473EW5uUr+p/Tm2aKkkTpqFwoS16lJdvEVrI3CZa4aguFaFoZt7STUzQl9iLULhMaOEh15eaRgKqFj5hNFG0pi6cQ1tW9rZeSAitjEQdFM4crrdSiQq9ZXRpWKtKVv526vJ5Ky8IPSpLCKpeOZtChw9FJUXmvWpO8iipFpV61AtVTzW9scQUv5I1fQpBke/GbhL6ks1FOd6rbu7A6FHme6sJVL3J6VfPCTuv4151U1jsSWaWVZmokUnuWQRJzipool/Z7qvuUyeabJE0TUWhqt5bRU33Rbmoa7b7OiM=",podcast:"UklGRtYCAABXRUJQVlA4TMkCAAAvtUFMEA8QEfMfgpK07XHc5mdpwE68gG1ewzOu5J29MuCxl76AK1cJVNpHF8iAzrgUnamRKgjf4idB4v9NZU4i+j8BJPBuLjCk8G5R8hDQcUvL5wcloYs6RjXY60h6vtmYaSfsiQ5vR6gIWjIqRXnoCFCS2txpkNs81vK8AdqU9byWtACAW2C09GuNaDF2VIa1cjO7VmlzRMWpMHSmIlk6K0freLRxdJbNOqERujupXye2OrLjoOInF+06qRVw7sQAZu4n4ALdGuG6EQCDozUS2vUwaxQBQ+l12DzocMnqwOiUvIASg26ZR6OR9TgSF9gAI84zi2FZaEXMwcor4G5ZFIJluVme6hahWZo6WuLbjczBLIntwkTql6R2fiIO4ogh2iVFQGHnTl5mF5CX2A6dELi5yHoc6RiyEReYzb04Yi4NdU8goQDA3laFD3IunLzEdqi7FjGyPndVEBHZoCAwm45q/IUIPzFW7b4RQcxFU+E/hYwCALGvsUVGZt8MVZAxsh9czSshkV3V0CgkMFybiizET/zWVxQhNLEfKr6UUiZsxSdSMnvlKt5LGZlBhRfVF2H+iCIbxD2lwOwzaQfyzIVOGIimjLwCAOe9vMxeOVk8MYMZDzGR9aWjZ8ICG/IRPddgkzxibjTyCgBEF5y0zM7x2eVBWGI/4fIDhI0M6CEtTu1hhYUpoBPmJzJwWxhNABikFS15ZnckDLMvNuKHmY6EJSXpWgs2Cp2sqIXea/E3LNLSawH8TskLUeS1UM0rUb5mp+SgBZtAaWN8xYubkVcyUBQVtKQ5YL8JOy0vlJDX5tRQ1AGrBfttuDrMvBB2CSVfacH8q425kkWUZpp+VMY/IqKWsDH+nRLyag5a8DsBgPt4kN+YeKUFNyJKGxO1+K+UJMi0Wxe0+I1J/0OFvAhD/4zkaNW/uBClNo7W/4sL90sMSf3LAQA=",route:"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"},trams:{ding:{x:717,y:1002,w:63,h:207,src:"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"},ttc:{x:1759,y:759,w:92,h:153,src:"UklGRogbAABXRUJQVlA4THwbAAAv38IxERcQEQKCoudMDwffzrbNbW1n0PsJ+oRMbdEL4kCmttI3PorPC3a6LRrgSyxxK82QEfMoRrKZrdXRiLWVZsqIdJhs3vcWB63kbxXRf1+QJFmqbduW0UcyoT/EKjIyC/oYgksx/85X+3bzn5v/3Pzn5j83/7n5z81/bv5z85+b/9z85+Y/N/+5+c/Nf27+c/Ofm//c/OfmPzf/ufnPzX/+f0TcU9YT6yyw5WdkQRFII/SQ5DMikC1lgXXS9WBNEaH3n3IIc2A9c9Z4uH6spl3hq+s3NNdkaPAw7da5mJx5nyDmwP3M2eINi5JNDZWUT7hhbRMtboBnQUoQuXobbTZz5rDRNhMvIPmULDi0uIFJzp55LPwllMzm/TRn4oWf0eLOhMW0rPDAFz4lzJn7WfySBWcuDyY+Ic+Cq/JLpmbmry9mgcx9mJafTUsGWc+HWQxh0geLMDmHebzxnnZYQZrph3rq1/2UT/lLGsrHHDh/zt92osVdQ/584jeCM+dt2m35iLeJT0lFUTr9Ae4062lf5s2Gd1oYynuEOj8KbeYL3mfN+baD7HPaFJA6QOLMaSCtwsLoHVSPjMOX6f+geZxlKsbLLrLjrHLGm87878nqaZdbxTicK0al4TNy5tDiBjr9n5FXiuYYeEQdc759TPxAKfEzcp72wTve3nKorpPz+br5oLCMOw2zpp741Z/Crt1DdHpm/epv2uX20k3/Z7xdEea9F7awileFD0oFedHztb6drjbnm//c/OfmPzf/uc3A1Clv89C5n7POPf+Idmo5dSbcrHXkF3T2C2o5sc4izUJnnegMfYWShVL3iXVkWp37iXUWdIrCt4q6QzodaFlOqnPmOgXVkUQ/c51ZbuUnhY0FWRRcB8vv8DHheAOahfAIi1swJL0h7tNXhToKdeQCnWpiMiiZStoUynQgi0d9YTql6p7qwAcXIPSz+Z9hcMKjsuIWiIOkSgnb1MM2mtlQQESZZFcDdkSKWAicUCkx99PzjbKjxVXaFIokC2U6aWoWkG2HUP4V8ktIenuBTdEqkvzVDrKlBDpcQgZJENEdk/z6ckJ82+8Z6+X0Ay1uosV9gDwq42+VDUk/6injgBJkfQlCiysQKWFTlHu0Wcmv3tiwSoxGAmQJEcj6IgRKPka2LX3T/IJGJGVfMlYlo/kWpuReLtHJBHZ+GSalgAs/BcR9inBCfxcOlDXVGciEaRd+EYRJRjihG4hCssBYDWFNgTdaTIpwAeVskAKSAmvETBiLzSVMvdGyIchvESspIiLAtt0mSHiEpEu4YKOFQwZJP8AFpHABLQMbsgiHDUemPSEHmXjD+iUkg0PKe4BkmsmwwCeIiTesRDesBJGAySB/gR/MAwlw4RcBssFEyFNg3C9nghAaOqw6Jn5QU8tZsLjgxEZZTv30tPzNxC8kpmX9Hc4bs3h6CVlNy88uYr5/0DlAKvpC4jsM64nfUM34l0TIYnrO03L/XaCSCb7lkURo6mlZTUvoWU7HRQOMr9Yw5enksIb8yWVPA2bz2zQymhxaVpBXyGEwSYk2RUEpKAWiymFhFKKTbm813Sb+nHbcsLgRkiJMX4IDJjLqnPGRQ46wbQ/hom25ZA9qGldYxSmpFA4KqSNkBfnzS55uOFNOf42JDKXT/wXyehkRoh20Mqy4iKZSiDIaxW17ETls2/z7c2gg1XD6UVMwnfwCzqp0uCM0g+mAJYc6Aa7C5ZRtu9NL2MG/PttrPuVZhlKrMDSnqzAwdvECKlWqs2TNDENHG1jGQ7Vk7PJpd4+LqDBIp+5shFUxZ0P1HOE2EegwOeeG8VHD6X9RpvPW/YBlpDzMhUPDithAKkizU40oRrP/gdSfAltuetFZZtpozPeKTf+e8ULLqDuNCssY2PTniJfhcptDQOnrK3vwtmecFJWxOSnTqU5scTadYc+MExxPVct0am3ROyRlXVHtuh/K1nGU8vzpbgc9oQaqFOm89HN6YutYn05XI5711KL+Oey0rcn0911RX7eMUz3v2QuDfaXnj/NVvjUf56t9u/nPzX/+Xyhu/nO+oX+JcJ9SZx5ZdnKtddbpiujg0LoCp7xdaR0pIItrolMqbBW9fjoTp7yVkCuiIwVkcYlOO60lYz0Lne03ZawT1emb4kTkex2lOq9YZ1J5huwhodQLwt/202XCLb5SnWIOOuu0gzqFTquTJtX5j0stUfYiYzGY/aPLv0jZVh1AR9u2ay2k04PkUVf8s5QXWLbkmKjlWqTo1ncNdIp++VSs5kcFnV/0ZVFgOWiKSl3+YKBzgpbHZg8PtalQisru1CiY/TSAJR6+Ax0ptbd05f+k0+ktfZYDHWpJKoDl70W6BqgJ0jetAsm/7ex36keApP6YKpdF6nVa33Ide51T7fJzGViefcthmmLFKA76hVB0HZeD1JYi78hBdInm+qoRhHFpb+npHGQjutF9FUEcRW+puWc50OkrwD5uf6+CshA6AsnM6FeQqxNk0EQvAQQNlZ1PFdyZyEKpQOdnhQjS+bIZ68BQPfFZSH8XhVBopwP4pr0OWLFpoOOv2DjUcSXDoBO/iFeVUgY6ubC4kAwQOtJGAIO74DKw6XWAZCgfNPh0NdAnX6dPJSI6fyNFGOpAxKcZuEQR1hS5CGuKXAh/9Ax0+okYWpLUlkJ/FHGPKB8eEyAOgRk8kEIYqRRESvtOB3TQc9JACOLrNJ3G38pIxz3W5fQIQMY6LI6yAxS3fFoJG5ZRPPqSR1nmAhBKClNyjxnqsKH4Y+kA7ikXgmxgjtiioANsW1kyGsqKMjDJfVaXUCRFSAqIrZSMRQaHtGQsDGhTCJGMjLQKDNlAioAIBW1EWMawZGwxlg4o7oYu/CLABZSzBZSCQB3YiJA1JSwvgOa5UJ2VgX9SCrARl4RGEiRtGFIwtt8DvPALSgYXUECs5GHJSAGxvozJN1o6QLLAFlCGaLqST0yDh8kRSJp24SfEygaUAGV9hbEOJVESLW6iJNoUye18ozCwMoEi3q48+SAXDku8YbnvmvBAdb6MCB5L+oph3mz4L4Fxbguo04Qhd57Oz0dkBWyKrIBkJaQoYHEfCxpiGOFvS5E1RZYiK2724Og0S8PSw7B0sHRgcZ8iRMWF6shYByYeujpiWMJB6YlNhbFUgaF6AVIEH6izHuuwp4vnwMhcS+NxYH9QKkgc54XbBCQKI/k6Qx6iMNTVEcOS8Rh9DivIH4+BxYWUSx+osx79niWjcHXWMrYEQw55pYRpT98y6nxGEcXDuEdkXYv7NAqpwgi3KSB/fOFpkCIQFYgKoNbI0Mj4yCGvkEMwQGdSypIihEOVM2pl1AppAuQL5M8pQWTq18/1U0Dspp3+9xyikDowDvj94UUo4wyn/4Cn38A9IIZGWIEc8uMlvFAUtm2jgZWxCpCcUeWMWiF1mHxodpcvN68GTGdHpz8PY7xZY2i8gHOlTOcNUsHhrAq3CUU0JxWmo88GtCkSyO4a9FFBchAHlpSCdm0JO0hK2hSlG9KMdOo8Gjoozq1z/cm12engaP8L5AlmIsByN6rM0U/tHPITbYqvfs2RZWXc71FIJYpze+tclim5Ok07mH5fpx41RQ2bIqnXV7kgnapfbkRe45gaxBX2vL+ByzUc6FQkI/Auk7YCOZc9qn5ThJ5WPfURqrCZVd3t1NIhT7XnE0sObE8oYrK7vZ6QjRSuzkc1XLHtEQSi9jp69EMqkY7eyViH8AFzKt9oZquqkqtBbvsmP72DnUY1Zqd3uGL3OxD2OJhPz7LKH2WoM2VI4AHqVKzih1ZRr3y0iv4TmWav+hDa5gSWyVLkl68nt4Gee365P33/yMNThf7pDhclHlYfCnV0oENkcg2nN9BVTx0nPc/3dqSZm0jn9KG9Dto40aIf9Lg2pysRU1m3ROblZUf3KtVrF155YIGo55c+OvfqXZnoG9tNm6o9H674xXLe/OfmPzf/ufnP/yKwnvW3OtnM+vulFMg915n3t5k4rc6imFgHy8vEUxQmLkw2bcpbwjo5lYesZR5f3GUQHOc2qY5wnQB1KCKQf1twZp0JlzOdIseXijKtTtdDcwh/08l1AtQJAltcptRZzykTDmaX5VDnR2E6OWOROnDK2zx0WqTTcstdIDqpZdO/HeS5fP/wt79tqQ61HKTTMZ22itAyF6bTTT+Oc/tsOjttqWW7h4XZByFxbh0s5Y3xL4thgtyUOli+G1qo00aio9p+ETgVbzWdoZbV/FjRGLqXA9PZVzW1/IA69ZrpkLPjYD5355rpvLZKNtlBDB3UaaDlO7XcfUCd9o0eUxtYnFvrT+hiqFMr0zleoEPlYTpdW0FLVazjte3PRilvFfmE/761Gk/ny9CydXUOQ0vdw6g4PeXQUqnlfiLL81KGCz+AS6YqS6DTCLS8pzp/cKHOHukM0um4vPfchsW5raWclU6cRudvxjphGp1lgnFuEpnOQQLVkVnopJFO7vEILWuR50hS3v6iz6ggKW+LJExHBOqEiXUeLtFBhVnLIBLNf9kRJAnRaSSFoc6dzX3XQYaOF2Axkp9IZ3mxJYhlKAOIcxsknwx0XPmlEJ1VZ450FnInSCek5++l4zKY/0w63N1qrOM0RYYsu2eioWO7LwPRuZciokPdSnmxDkGqpASJuSggZQJ0OomNjHXspsiWRGctWS5EZyHKdELSPOt1SkYZI2Iz0nGbgljKoIPKMNBxivssQCeIPBdEpz81WDrmQtaRDqPIBZGKYXyCH4840vETD//2i/jIYxDfspd8MHTscCjtdP52KzbrHsuSZGNB7oRRAp3eIsueAyGL3R9AWEZ5HurYkkUEOqFPWu114mX4YQ1xiJ94GBmpW7eEVALLQck3KRJSDnT6kutAxydgTB2/uEH8B7aO2xSLgOhfGhBkU4QAENVOByCQLcbWocUVtylEEKJCGJ7TCI/a6UzGmhImwS0uZQORUhCyVLTwTRIl0eIm2hSJkqwDhTprqtNrmHlzeAHRUD2hZFZTTDPQphD3QNnAF34Wp1tAjc0DJVjFnZYFpHGBQ1E4PBg6jmQwdCBFSZuigM18V0CyAhY3K2A4XYosjjJ7iE5TWDreVTMaOg5EZ011gqdj4FlCFD5YKt2w1FlAgeg0AnXWAuXFRoU1RVD2ID0LIz0HRiqchW/Lm5IF0lk5OjboUNe+Dlnij9HB1GGU0cG2JPGfqbc0JSORb8TRMbEPFZG8OLeVoSMO0HIBde7F0UHF7XVIUzz0OubVSbuFcc8oz1EQmXo648Yvo9g4OrApIL0OKm4Umzjk97pDZTxJBwnVU/j64tnTWY/XmgojOTorU4ciHaS4KojlXYT4OjLSCUO83SbLo6Mz4nfyIGzYRHhi2+Q94Oy9jIwUBZGKKIiURWHD7z2JQxhSDHVAU0RxsHQY36IgliIMKYSxVIF0Omx4FvHaFlqOp1MFojLV+6z1Za/nAqSIPo6Ov2JdnWDtEWi5FdHnQPnzC1+H0kEYQcVjO544OAQZ4l4n50bAkEP+GNIsIFvMSAcNWbFkZIXLenQvgFrhG5NamE69+J7vs/ymgJQCByU0Zqhe6VylpK3D3lWUtCmUNkVJi1vQpkgOKZIJbXZfDMmjE6qHdA6VMJ1amM7BJu1pM3+lTfGTK0nS6Q7N0/iurMzBmrvH2rv4UmLZRvPesvxRmM6rXUWt6ZvgHSTpmf2E2jrVhulobrmrk8aILFUEWR6C+ZyhU30RRwc2szo8CYtz0zum0zwZ96ZOZU2/6tFesUiniiJIvgNZvjr/tO0ZrSDd0VC9nZdbinQ+qjtz9tH0F7qzN05ThxU3WTq10xS7k3O1j0FInFvTlXGkc2QprKWjo9HQObEt8rdq6uyNu3ZvNkU0aPVorgdbx4tVywfnnmMLr1DzvT2zYaeOZKSdP+ZdWWMlW+fNagq6YtNe/TDAvLMq66Ob8fZgTByZulJPrJlLbyoqYTqqhk5rHpHZK6bOazQXsh9SyeLcatXYF/fj5Nrkg5q/+d9063BBfHjFvRutk7eT08zB0PGSipFOtTF1/MrsOmByYNQPdu2SUjYgBzEMZsg1z0cTd/CKa8ynt2KZjgZLh1yCYXffnklliE69622KF1enq/hDIemthU1RtW5xZWnogO0tVXpGO01SFKD3UaEMujet9NTAbMO2YTZ528CLrvxtffI7Pwz2NtcmTzLUoSv2xFL1oEvTMp1aWx5HeXQVdzum89ZRhuS20MswpDK5Bztuiro9T3jDgZGs4lW70+PLGfR4V8ej/18vtYOmOLr6TVfGVMpP7m6116dhU8w1lfCFNUV9rBptgVA1+PHqr1gd3DpLf/ofuqZ4bT/ft6DL5kf3ejqgy9BFTfFR7QY6VyIEkq7YwyBKGCU6dzrH65YVen5ns9mv2OPVCwvlXwzz1b7d/Od2CTf/Od/S/34p56xznrWOlFf6+6Xcyq/wF0k5Cx3hOtMm33H5xAiZUneIKLUsoeXkOsW0iJRQ8rma8hujXE/9/VJOfJ1x/yYi0/KoTDJr2TElhYcqs9BZCGSxFvk32hQvhEa61oJNAQ+11Gl1CsY2RQf7c/AS1XkFHDq+vrK5eEQ0kuFLm6OFwZlweQfSEajT8wvUyiKFMlLFSCViJc8M+UUP6vw2iCCdgFgPmiIDbThoihLqKOFe5B93jNRBmwKmvP0ogq7uLRemo8J08t7mGej0PCrTKfZAp2uW1OrJ17mX7LfavsJguSBI5xgA94VqEKYzqAHQ6R2zd/K/u8p8Vabzq+rNp2uW8kiC5QYfoRR9pBwEbDGdXJhO37YJ6OSDh77Oprf5qfJ1+uL+EqTTfesnoou4g5lwuTCdnTCdNkAdEaYz+FRpoBOM3cP/OP9v+72v08/Ee60w5a0SqLOAOlGYThSmsxSmkw8CaYDOYG1GX+fPBp+AmsM4ty8Cw9/+RJjlHwvUEagjUEcC0BmxBDpp8Gm8YZqUt++UCReE6cQl04mZIB3JBOqIr/NXMs6bm0bn8VKdnB6TCLNMUEcC0/m9DpzyNkedn491AtSJwnREoE7msZVsnPL2PXXuDR33mORC+Vw8+TTUyTydkbzIRClvgnXuJrVcjHUilY80nS7SYwo45e376hST6tzPwzKkccrbLHVkhjrmxI3j3D6TTjEHnVXPQ/Dz5kLSWen8SHW2E+mIsrw56SBxbo086lAnDLAm7lIdwZbfV6dwjskO1RvGuXmWSW0dqymGOj+ITUjKLBcjHfkB6qRI5X+4UMd8C/SsWriZcAsZVKYI7jFJUqLTdDZI515KprM1dAK1DNjSZfzSx0H66Qc69zIs4/NYx2iKUonOqrNxdIz776LzT1EA0iEASUBn21Eo0Fn0jraO1RREp+nMPR3jnllaOohkxbk55NkYp7jRtQyjVjEsraYgOtvehuisRdXRSaNeGesAnFt0UlusEAeTQn2doY35ofNOU4g4rEZN4aa8hX5CHUunKQybDUUgySEz+F2LTHODJ6cpXMvFcPqjhR19nXtsx6naoDArGuc2mnXDx25mQ+dOnGiasc4vg90Uhk72aKTNlKqG/LfncTMnVdOyMJrC1gkFDKd7MB64OigKSLI0erMmnk4QM7UlM3Q2YlBoPtYp7pYGpaUjZbSawrR8iIylCgwDVIHNrPaQjKbIR3i9EoKF3Bk6adyIg8oY8n8kMiaZTfG0EYYR53Zv82jorASGv3lVLIJN4afTBa8pMpMilMbMDQmDMhr3KVhnXi/OjVF0Oqi4j9HY26HO2tVxCOahWgf6EEY8iMkmhbG8t2GROLetp8PIDJ178SwRydIRaLkdsPEj7hajFTnk9zaMMIhzo6F6ApuCMQitA82cdZaIPxrokKYooz2kaFcAXHhkUnFAOuLoGAAd0sxqncE8S8aDoSPI0j/WTbRYGSe75SYwlpulwVag/ALokBjNyEibpQeqQGN1/lJMLJ0oNmmk82DqrAVaBmvVdzoOng7YIS0d8SwRosKQxxFub5XC2Ng6VmDyshQTKL+AOs0IlHwnMM5tTXUs9yUk2ZbmOjF1tvbsmxAdvymCgVngZS6QXCC5QKJA7sRibaXVlmIRpDCaRWwya/YZj+Jwb5xcHcL4tZZACkohNubvGeE187Ops7WKWyyFPXjy2I5Yeizse/DbwlgneehYhzQFWPjmxDqSv5eLhztDyQvVG1N4TREdnXv/vnSawtKhTaFeUxivJWhTFM7rotJIebMJOpb/aksGoym+2kNw5RfipSnKkTbFfgDQ+WoTcj+GLrinQidUL7g6C7cpdDi4nZ8qkyxFQ8dsiiwLzpXD/WC8aRg3RW0WN8uWI8knhaF6qizkTdRhY+jYBHV1Fu7yUbWPKLN07PDdO09nfG+GqzmDHyx3L1Bn4euYpGDp2E1hWg5xddqjfUSmvNkUIfgVaFbixbnRUL2TRbB1cFMwtKVN8W5KhjtTxyKY8ig5UKx/Gf8ijs6R/aXDr/awKX5pNAXUufe6thgd6mq0NC0dc8Vm0ZA/oVC94v2CxEPUFOlVWXHlaHe+pX8yd5pkWY7lF7BXmvE74hG71gzVg4mHuQhJeWto4mHjHWnL/mal7HSMIbN14Ip1mlmWKNfxrRrzqNUJJR6W+mYlFQZbx048JPLN1v7H0Km9Kr6wzk/6wlZsUj2ZcZQszq3eLwXp2E2xP5rXm2nqmCuW6XwEESLf/GDXxTom713jvkXxiEkVhupVraVTVUYHVcquiLPo5FFxi8rSWTkr1mwKZPkmQAdMUqmns0k0dEybhqZUarR3ajt4Eh2T3RRmzQXqBP8582AfxvN5tsmNe4fAdCoVpHOorJcQLWwKWydYhakNmijiWZr+T2F070N06i8Z1ImwV9TSObLLFS0naIrG2079kLfBWaA9O4ziKPeezi6MeqV1s0LHOn4zA/mPWgVZqgZbh5zVHrVFOYgPP9Xoa4gV+Vq5WaH5gJ/0TJvCkayMdfLhNLOlw5riq6lz2Nkr1mOvLM6tUtWw/HZufZ0+eT8dPJ1X1Si9Ti/vTRJKqRyv2DevKZZMp/ZWrH+0evRtXo461CFlfEpf3Zqfhk3h6tSjfy31FTXF0NIhG+scPQxLwFnb5oi+A1ai0wyaQl9dnV2v8+Avzd68b4qdn7L7PFg+7vLeRbZiK3PF+pzO7DtqfTvV6ColD/tdx+FMroiT6NQDHSnBxZcOprSsTq6NsTTRIiwnDa+sWxbq2HQNfgI6L6pEpx4EUoJeGaTVFq7OoR78F2sJRAnnUQY6s/2/N7PW0wf8qnePXfCrXxntdVhM6sNRT8Bm8Jp8vuGVMDy1+VDUFK9V3xQtu07O1p/P12FTfMLMzeaEm+JAZPbd7L/53o1qr3O6bimVlaJQ0JdqsDSvW1joC5vN3Uv3O67y7eV0PP+/nbcz"}}};var{w:Xa,h:Ic,points:ys,trips:Ah,plates:nh}=xs,bc=xs.detail,yc=n=>n.startsWith("data:")?n:(document.body.dataset.paletteRoot||"")+n;function L1(){let n=Xa/2,e=Ic/2,t=new Uint8Array(n*e),A=ys.find(o=>o.id==="balloon"),i=atob(xs.hits),s=-1;for(let o=0;o<i.length;o+=3){let a=i.charCodeAt(o)+256*i.charCodeAt(o+1);a||s++;let l=i.charCodeAt(o+3)+256*i.charCodeAt(o+4)||n;t.fill(i.charCodeAt(o+2),s*n+a,s*n+l)}function r(o,a){if(o>=0&&o<n&&a>=0&&a<e)return ys[t[a*n+o]-1]}return(o,a,l,c)=>{let f=Math.floor((o.clientX-l.left)*n/l.width),u=Math.floor((o.clientY-l.top)*e/l.height);for(let g of a){if(!g.on||!(g.index>0))continue;let{sheet:d,index:x}=g;if(d.boxes[x].some(([E,m,B,z])=>f*2>=E-2&&f*2<=B+2&&u*2>=m-2&&u*2<=z+2))return ys.find(E=>E.id===d.vehicle);if(r(f,u)?.id===d.vehicle)return ys.find(E=>E.id===d.zone)}let h=xs.motion.crossings?.[c];if(h){let[g,d,x,E]=h,m=x-g,B=E-d,z=Math.min(1,Math.max(0,((f*2-g)*m+(u*2-d)*B)/(m*m+B*B)));if(Math.hypot(f*2-g-z*m,u*2-d-z*B)<27)return ys.find(Y=>Y.id==="ferry")}let p=r(f,u);if(p)return p;if(A&&Math.abs(f*2-A.position[0])<78&&Math.abs(u*2-A.position[1])<140){for(let g=1;g<=11;g++)if(r(f,u+g)===A)return A}let M=Math.min(22,Math.ceil((o.pointerType==="touch"?6:2)*n/l.width));for(let g=1;g<=M;g++){let d=r(f-g,u)||r(f+g,u)||r(f,u-g)||r(f,u+g);if(d)return d}}}function ih({points:n,x:e,y:t,sprite:A,from:i,to:s,rest:r}){let o=Math.asin((2*r-i-s)/(s-i));return Array.from({length:97},(a,l)=>{let f=(i+(s-i)*(.5+.5*Math.sin(o+l*Math.PI/48)))*(n.length-1),u=Math.floor(f),[h,p]=n[u],[M,g]=n[u+1],d=(h+(M-h)*(f-u)-e)*100/A.w,x=(p+(g-p)*(f-u)-t)*100/A.h;return{transform:"translate("+d+"%,"+x+"%)"}})}function sh(n,e,t,A){let i=n.parentElement,s=i.closest(".stage"),r=i.querySelector(".tip"),o=matchMedia("(prefers-reduced-motion: reduce)"),a=document.createElement("div");a.className="portable-map",a.tabIndex=0,a.setAttribute("role","group"),a.setAttribute("aria-label","Hover, tap or use arrow keys to light up seven islands. Press Enter to explore or Escape to start over."),n.before(a),a.append(i.querySelector(".poster")),s.classList.add("portable"),r.hidden=!0;let l=L1(),c=[...ys].sort((P,_)=>P.position[0]-_.position[0]),f=null,u=!1,h=A,{cols:p,rows:M,sheets:g}=xs.motion,d={plates:nh,sprites:Ah.map(P=>P.sprite),sheets:g},x=P=>P===2?d:vc[P],E=x(A),m=P=>t.full||t.has(P);function B(P,{x:_,y:ie,w:re,h:ue}){return P.classList.add("ink-layer"),Object.assign(P.style,{left:_/Xa*100+"%",top:ie/Ic*100+"%",width:re/Xa*100+"%",height:ue/Ic*100+"%"}),P}function z(P,_){return B(P,_),a.append(P),P}function Y(P,_=!0){let ie=new Image;return ie.alt="",ie.draggable=!1,ie.src=yc(P.src),_?z(ie,P):B(ie,P)}let H=Y(E.plates.all),I=P=>{let _=new Image;return _.src="data:image/webp;base64,"+P,_},S=Object.entries(xc.masks).map(([P,_])=>{let ie=nh[P],re=z(document.createElement("canvas"),ie);return re.width=ie.w,re.height=ie.h,re.setAttribute("aria-hidden","true"),{id:P,bounds:ie,surface:re,mask:I(_)}}),X=Promise.all(S.map(({mask:P})=>P.decode()));function te(P,_){for(let{surface:ie,mask:re,bounds:{x:ue,y:ye}}of S){let ge=ie.getContext("2d");ge.globalCompositeOperation="copy",ge.drawImage(re,0,0),ge.globalCompositeOperation="source-in",ge.drawImage(P,_.x-ue,_.y-ye)}}let ae=Ah.map((P,_)=>{let ie=E.sprites[_];return{trip:P,img:Y(ie),frames:ih({...P,sprite:ie})}}),fe=Promise.all([H.decode(),X,...ae.map(P=>P.img.decode())]).then(()=>{h===A&&te(H,E.plates.all)}),ce=g.map((P,_)=>{let ie={...P,...E.sheets[_]},re=z(document.createElement("canvas"),ie);re.width=ie.w,re.height=ie.h,re.setAttribute("aria-hidden","true"),re.dataset.zone=ie.zone;let ue={sheet:ie,surface:re,context:re.getContext("2d")};if(ie.vehicle){re.dataset.vehicle=ie.vehicle;let ye=xc.trams[ie.vehicle];ye&&(ue.fringe={...ye,img:I(ye.src)});let ge=ze=>{let[ht,,Ve]=ze[Math.floor(ze.length/2)];return(ht+Ve)/2};ue.start=ge(ie.boxes[0]),ue.end=ge(ie.boxes.at(-1))}return ue}),he=0,Be=0,me=null,Oe=!0,Ge=ce.filter(P=>P.sheet.vehicle),nt=ce.find(P=>P.sheet.zone==="hk"&&!P.sheet.vehicle),mt=(P,_=a.getBoundingClientRect())=>l(P,Ge,_,nt.on?nt.index:-1);function dt(P){let _=Math.min(.1,Math.max(0,P-he)/1e3);he=P;for(let ie of ce){let{sheet:re,context:ue,source:ye}=ie;if(!ie.on||!ye?.naturalWidth)continue;let{w:ge,h:ze}=re,ht=re.cols??p;if(re.vehicle){let pe=f?.zone===re.zone?me:null;ie.progress=Na(ie,pe,ie.start,ie.end,_,re.zone)}else ie.progress=(ie.progress+_/Ua)%1;let Ve=re.vehicle?Math.round(ie.progress*(re.boxes.length-1)):Math.floor(ie.progress*p*M);if(ie.index===Ve)continue;ie.index=Ve,ue.clearRect(0,0,ge,ze);let D=Ve%ht,Q=Math.floor(Ve/ht);ue.drawImage(ye,D*ge,Q*ze,ge,ze,0,0,ge,ze);let Ae=ie.fringe;Ae?.img.naturalWidth&&(ue.globalCompositeOperation="destination-out",ue.drawImage(Ae.img,D*Ae.w,Q*Ae.h,Ae.w,Ae.h,Ae.x-re.x,Ae.y-re.y,Ae.w,Ae.h),ue.globalCompositeOperation="source-over")}Be=requestAnimationFrame(dt)}function Pt(){let P=!1;for(let _ of ce){let ie=!o.matches&&m(_.sheet.zone);ie!==_.on&&(_.surface.classList.toggle("lit",ie),Object.assign(_,{on:ie,index:-1,progress:0,phase:null,returning:!1}),ie&&_.context.clearRect(0,0,_.sheet.w,_.sheet.h)),!(!ie||!Oe)&&(P=!0,_.source||(_.source=new Image,_.source.src=yc(_.sheet.src)))}P&&!Be&&(he=performance.now(),Be=requestAnimationFrame(dt)),!P&&Be&&(cancelAnimationFrame(Be),Be=0)}function Mt(){Pt();let P=t.full||u;H.classList.toggle("lit",P);for(let{id:_,surface:ie}of S)ie.classList.toggle("lit",t.has(_));for(let _ of ae){let{trip:ie,img:re,frames:ue}=_,ye=m(ie.zone)||m(ie.landing);re.classList.toggle("lit",u||ye),ye&&!o.matches?(_.motion??=re.animate(ue,{duration:ie.period*1e3,iterations:1/0}),Oe?_.motion.playState==="paused"&&_.motion.play():_.motion.pause()):(_.motion?.cancel(),_.motion=null)}}function Ee(){if(!f)return;let{zone:P,id:_}=f,ie=a.getBoundingClientRect(),re=i.getBoundingClientRect(),ue=r.offsetWidth/2+10,ye={photography:[.29,.21],reading:[.19,.39],balloon:[.38,.3],hk:[.39,.86],pit:[.44,.303],to:[.865,.24],podcast:[.485,.824],jewelry:[.89,.65],route:[.52,.85]};["boc","water","ridge"].includes(_)&&(ye.hk=[.086,.395]),["fence","bridge","pausch"].includes(_)&&(ye.pit=[.46,.86]);let[ge,ze]=ye[_==="balloon"?_:P],ht=Math.max(ue,Math.min(document.documentElement.clientWidth-ue,ie.left+ie.width*ge));r.style.left=ht-re.left+"px",r.style.top=Math.max(r.offsetHeight+8,ie.top-re.top+ie.height*ze)+"px"}function be(P,_=null){me=_,f!==P&&(f=P,a.style.cursor=P?"pointer":"default",r.hidden=!P,P&&(t.visit(P.zone),r.querySelector("b").textContent=P.name,r.querySelector("span").textContent=P.location,r.style.setProperty("--tone","#"+P.color.toString(16).padStart(6,"0")),Ee()),Mt())}let Je=()=>be(null);function rt(P){if(!P)return Je();t.visit(P.zone),Je(),Mt(),e(P.zone)}function tt(){t.clear(),Je(),Mt()}s.querySelector("#reset").onclick=tt,new IntersectionObserver(P=>{Oe=P.at(-1).isIntersecting,Oe||Je(),Mt()}).observe(a),Mt(),a.addEventListener("pointermove",P=>{if(P.pointerType==="touch"||Tr(P))return;let _=a.getBoundingClientRect();be(mt(P,_),(P.clientX-_.left)*Xa/_.width)}),a.addEventListener("pointerleave",Je),a.addEventListener("pointercancel",Je),a.addEventListener("click",P=>rt(P.pointerType==="mouse"&&Ge.some(_=>_.sheet.vehicle===f?.id)?f:mt(P))),a.addEventListener("blur",Je),a.addEventListener("keydown",P=>{if(P.key==="Escape"){tt();return}if(P.key==="Enter"||P.key===" "){P.preventDefault(),rt(f);return}if(!["ArrowLeft","ArrowRight"].includes(P.key))return;P.preventDefault();let _=P.key==="ArrowLeft"?-1:1,ie=f?c.indexOf(f):_===1?-1:0;be(c[(ie+_+c.length)%c.length])}),window.addEventListener("blur",Je),o.addEventListener("change",Mt),new ResizeObserver(Ee).observe(a);let wt=0;async function Bt(P,_){let ie=++wt;if(h===P)return!0;let re=x(P);if(!re)throw Error("Missing palette "+P);let ue=Y(re.plates.all,!1),ye=re.sprites.map(ge=>Y(ge,!1));return await Promise.all([X,ue.decode(),...ye.map(ge=>ge.decode())]),ie!==wt?!1:(te(ue,re.plates.all),H.src=ue.src,B(H,re.plates.all),ae.forEach((ge,ze)=>{ge.img.src=ye[ze].src,B(ge.img,re.sprites[ze]),ge.frames=ih({...ge.trip,sprite:re.sprites[ze]}),ge.motion?.effect.setKeyframes(ge.frames)}),ce.forEach((ge,ze)=>{ge.sheet={...g[ze],...re.sheets[ze]},ge.source=null,ge.index=-1,B(ge.surface,ge.sheet),ge.surface.width=ge.sheet.w,ge.surface.height=ge.sheet.h}),_&&t.shouldRestartForPalette(h,P)?tt():Mt(),h=P,!0)}return{ready:fe,fullPrint:H,reveal(){t.reveal(),u=!1,Je(),Mt()},clearHover:Je,setPaint:Bt,preview(P){u=P,Mt()},detail(P){return h===2?bc[P]:yc(vc[h].detail[P])}}}var Is={hk:{title:"Hong Kong",body:"From 2016 to 2022, my life in Hong Kong revolved around architecture. I spent four years studying it at The Chinese University of Hong Kong and the next two working in the field.",links:[{label:"CUHK",page:"archive",hash:"#year-2016"},{label:"Aedas",page:"archive",hash:"#year-2020"}]},pit:{title:"Pittsburgh",body:"I moved from Hong Kong to Pittsburgh for my master\u2019s at Carnegie Mellon. From 2022 to 2024, I balanced architecture studios, HCI classes and a research assistantship. In 2023, I designed part-time at 3BX, took on a UX contract and completed a summer UX internship.",links:[{label:"Archive \xB7 2022",page:"archive",hash:"#year-2022"}]},to:{title:"Toronto",body:"I\u2019ve called Toronto home since 2024. I love the food here and the sense of belonging I\u2019ve found in the city\u2019s Chinese community. Every so often, I wonder where I\u2019ll go next. New York or the Bay Area?",links:[]},reading:{title:"Reading & Writing",body:"A collection of my research papers, essays, and notes on books that have stayed with me.",links:[{label:"Google Scholar",href:"https://scholar.google.com/citations?user=szqMQ6YAAAAJ&hl=en"},{label:"Reading Notes",status:"Under construction"}]},photography:{title:"Travel & Photography",body:"Travel is a big part of my life. Here, I get to fit five places into a single frame.",links:[{label:"About",page:"about",hash:"#travel"},{label:"Travel Journal",href:"https://clarajiao.github.io/clara-photography/html/landing.html?lang=zh"}]},podcast:{title:"HCI Insiders",body:"In 2023, after two years as an avid podcast listener, I co-founded HCI Insiders with my friends Mavis and Jason. We\u2019ve since interviewed around 30 HCI professors, product designers, and UX researchers. The show has over 5,000 plays.",links:[{label:"Spotify",href:"https://open.spotify.com/show/1ABbE9cmFqNCCSzKBfBtDB"},{label:"Apple Podcasts",href:"https://podcasts.apple.com/ca/podcast/hci-insiders/id1680284917"},{label:"Xiaoyuzhou \u5C0F\u5B87\u5B99",href:"https://www.xiaoyuzhoufm.com/podcast/64b005bbd4e6f1b70aaabd86"}]},jewelry:{title:"Made by Hand",body:"Some days I paint tiny swans on clay jewelry. On others, I make pixel art with fuse beads.",links:[{label:"Jewelry",page:"about",hash:"#jewelry"}]},route:{title:"Hi, I\u2019m Clara.",body:"I\u2019m a product designer based in Toronto. I studied architecture in Hong Kong and Pittsburgh. Travel and photography are a big part of my life. I also make jewelry, listen to K-pop and build small tools.",links:[{label:"Selected Work",href:"#work"},{island:"photography"},{island:"podcast"},{label:"Archive",page:"archive"}]}};var Kt=document.querySelector("dialog"),FA,Dn,Di,U1=Kt.querySelector("figure"),Va=Kt.querySelector("img"),Ri=Kt.querySelector(".other-styles");Br.forEach((n,e)=>{e!==2&&Ri.add(new Option(n,e))});for(let{name:n,mode:e}of ti){let t=document.createElement("button");t.dataset.sample=e,t.textContent=n,Ri.before(t)}var br=new URLSearchParams(location.search),rh=Ai.findIndex((n,e)=>String(e)===br.get("paint")),tA=rh<0?Dc():rh,zi=Kt.querySelector("#detail-palette");for(let{name:n,mode:e}of on)zi.add(new Option(n,e));zi.value=tA;zi.onchange=()=>Bc(+zi.value);var Fi=zc(tA,n=>Cc(n,!0));Ri.onchange=()=>Bc(+Ri.value);var oh=[...Kt.querySelectorAll("[data-sample]")],Ss=Lc(),bs=0,Sr=0,Sc=!1;function N1(){if(!Sc||Kt.open||!Ss.empty||Ss.full)return;(FA||Dn).preview(!0),clearTimeout(bs),bs=setTimeout(Li,3e3)}function Li(){if(Sc=!1,!bs)return;clearTimeout(bs),bs=0,(FA||Dn).preview(!1)}var Pc=document.querySelector(".map");Pc.addEventListener("pointermove",n=>{(n.movementX||n.movementY)&&Li()});for(let n of["pointerdown","focusin"])Pc.addEventListener(n,Li);document.querySelector("#reset").addEventListener("click",Li);async function Cc(n,e=!1){let t=++Sr,A=e&&Ss.shouldRestartForPalette(tA,n);Sc=e&&!A,Fi.busy(!0);try{if(FA)FA.setPaint(n,A);else if(!await Dn.setPaint(n,A))return;if(t!==Sr)return}catch(i){if(t!==Sr)return;console.warn("Palette unavailable",i),zi.value=tA,Fi.busy(!1),Fi.error();return}tA=n,Ya(tA),zi.value=tA,Fi.sync(tA),Fi.busy(!1),Kt.open&&Di&&Cr(n),N1()}function Cr(n){if(!Di)return;let e=Di==="route"?"portrait":Di,t=Is[Di].title;if(!FA){Va.src=Dn.detail(e),Va.alt=t+" \xB7 "+Ai[tA];return}Va.src=n===2?bc[e]:FA.closeUp(e,Math.max(0,n),n===-1).toDataURL("image/png"),Va.alt=t+" \xB7 "+(n<0?"Black and white model":Ai[n]),Ri.value=n>=0&&n<Br.length&&n!==2?String(n):"",Ri.classList.toggle("picked",!!Ri.value),oh.forEach(A=>A.setAttribute("aria-pressed",String(+A.dataset.sample===n)))}function Bc(n){n>=0?Cc(n):Cr(n)}oh.forEach(n=>n.onclick=()=>Bc(+n.dataset.sample));function X1({label:n,href:e,page:t,hash:A="",island:i,status:s}){let r=document.createElement(s?"span":i?"button":"a");r.textContent=i?Is[i].title:n;let o=document.createElement("span");return s?(r.setAttribute("role","link"),r.setAttribute("aria-disabled","true"),o.textContent=s):(i?r.dataset.page=i:(r.href=t?document.getElementById(t+"-link").getAttribute("href")+A:e,e?.startsWith("https://")?(r.target="_blank",r.rel="noopener noreferrer"):r.addEventListener("click",a=>{!a.metaKey&&!a.ctrlKey&&!a.shiftKey&&!a.altKey&&Kt.close()})),o.setAttribute("aria-hidden","true"),o.textContent=e?.startsWith("#")?"\u2193":"\u2197"),r.append(o),r}function Oa(n){if(!Object.hasOwn(Is,n))return;Li();let{title:e,body:t,links:A}=Is[n];Di=n,U1.hidden=!1,Kt.classList.toggle("travel",n==="photography"),Kt.querySelector("#title").textContent=e;let i=document.createElement("p");i.textContent=t,Kt.querySelector(".info").replaceChildren(i,...A.map(X1)),Cr(tA),Kt.open||Kt.showModal(),Kt.scrollTop=0}document.addEventListener("click",n=>{let e=n.target.closest("[data-page]");e&&Oa(e.dataset.page)});document.querySelector("#close").onclick=()=>Kt.close();Kt.onclick=n=>{if(n.target===Kt){let e=Kt.getBoundingClientRect();(n.clientX<e.left||n.clientX>e.right||n.clientY<e.top||n.clientY>e.bottom)&&Kt.close()}};var Pr=document.querySelector("#world");function ah(){if(Pr.closest(".portable"))return;FA&&Li(),FA=null,Kt.classList.add("portable"),on.some(e=>e.mode===tA)||(tA=2),Dn=sh(Pr,Oa,Ss,tA),zi.value=tA,Fi.sync(tA),Kt.open&&Di&&Cr(tA);let n=Sr;Dn.ready.catch(()=>{n===Sr&&(tA!==2?Cc(2):Fi.error())})}Pr.addEventListener("webglcontextlost",ah,{once:!0});try{Pr.getContext("webgl2",{alpha:!0,antialias:!1,powerPreference:"low-power"})&&(FA=eh(Pr,Oa,null,Ss))}catch(n){console.warn("3D map unavailable. Using the illustrated map.",n)}FA?FA.setPaint(tA):ah();Ya(tA);{br.get("all")==="1"&&(FA||Dn).reveal();let n=Ec(br.get("scene"));(n==="build"||n==="about")&&location.replace(document.getElementById(n+"-link").href),Object.hasOwn(Is,n)&&(Oa(n),br.has("base")&&!br.has("paint")&&Cr(-1))}th(Pc,{prepare(){let n=FA||Dn;return n.clearHover(),bs&&n.reveal(),Li(),Ss.full?null:n},finishWash(){(FA||Dn).reveal()}});})();
