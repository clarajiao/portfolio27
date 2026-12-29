(()=>{function ge(s){const y=r=>s.querySelector(".dp-"+r),L=[...s.querySelectorAll(".dp-frame")].map(r=>({el:r,x:r.transform.baseVal[0].matrix.e,name:r.querySelector(".dp-name"),outline:r.querySelector(".dp-outline"),note:r.querySelector(".dp-note")})),o=y("panel"),E=[...s.querySelectorAll(".dp-view")],m=y("pointer"),x=m.querySelector("circle"),g=y("tools"),i=y("drag"),I=y("empty"),A=y("selected"),q=y("bullets"),M=y("progress"),b=y("generating"),h=(r,d,t,C=1)=>r.setAttribute("transform","translate("+d+" "+t+") scale("+C+")"),c=(r,d)=>r.setAttribute("opacity",d),u=r=>{const d=Math.max(0,Math.min(1,r));return d*d*(3-2*d)},N=(r,d,t)=>r+(d-r)*t,e=1.55,n=2.55,p=3.75,B=4.85,Q=6.45,w=7.65,k=8.85,P=10.65,F=12.65,v=14.6,z=18.65,D=[[0,250,200,"idle"],[e,395,431],[n,24,115,"drag"],[p,497,461,"drag"],[B,380,431],[Q,126,348],[w,380,431],[k+.15,329,232,"idle"],[P,385,431],[P+.83,286,312,"idle"],[F,385,431],[F+.83,244,355,"idle"],[v,391,431],[v+.7,405,462,"idle"]],U=[0,e,B,k,P,F];return r=>{const d=r%20,t=(l,a)=>u((d-l)/a),C=t(z,.88),S=t(v+.08,.7)-C,f=t(B,.74)-t(v,.65),O=1+.19*f-.09*S,X=522-127*f+117*S,Y=300-233*O;h(o,X,Y,O),c(o,1-t(v+.08,.45)+t(z+.34,.62)),c(g,(1-f)*(1-S));const j=d>=z?0:U.findLastIndex(l=>d>=l),J=j?t(U[j],.22):1;E.forEach((l,a)=>{c(l,j===a?J:a===j-1?1-J:0),j===a&&h(l,9*(1-J),0)});const Z=t(p,.18);c(I,1-Z),c(A,Z),c(q,t(Q,.16)*(1-t(k,.25))),c(b,t(w,.14)),M.setAttribute("width",200*t(w,k-w));const K=d>=n&&d<p;for(const[l,a]of L.entries()){const T=l-t(P,.38)-t(F,.38),ye=1+.47*f,he=N(a.x,201+T*320,f)+(190+310*l-a.x)*S,me=164-66*f+108*S;h(a.el,he,me,ye),c(a.el,1-f*Math.min(1,Math.abs(T))),c(a.name,(1-S)*(1-f)),c(a.outline,t(p,.12)*(1-t(v,.23)));const ne=t(v+.61+.23*l,.53)-t(z,.3);c(a.note,ne),h(a.note,-135,-156-34*ne)}const R=D.findLastIndex(l=>d>=l[0]),[oe,re,ie,_]=D[R],[ce,ae,de,le]=D[R+1]||D[R],$=(l,a,T)=>T==="drag"?[l,a]:[X+O*l,Y+O*a],[V,W]=$(re,ie,_),[ue,pe]=$(ae,de,le),ee=K?t(n,p-n):t(ce-.68,.68),te=N(V,ue,ee),se=N(W,pe,ee);K&&(i.setAttribute("x",V),i.setAttribute("y",W),i.setAttribute("width",te-V),i.setAttribute("height",se-W)),c(i,Number(K));const G=_?1:t(oe,.4);x.setAttribute("r",6+23*G),c(x,1-G),h(m,te,se,1-.23*Math.sin(G*Math.PI)),c(m,t(.4,.5)*(1-t(v+.08,.34))*(1-t(w+.18,.33)+t(P-.9,.35)))}}const H=matchMedia("(prefers-reduced-motion: reduce)");function be(s,y){const L=s.querySelector(".cj-pause"),o=s.querySelector("video"),E=s.classList.contains("cj-map"),m=s.querySelector(".at-sheet"),x=s.classList.contains("cj-photos"),g=y(s,E,m,x);let i=H.matches,I=!1,A=!E&&!m&&!x,q=!1,M,b,h=i&&s.classList.contains("cj-doc")?17:i&&!m&&!x?2.5:0;function c(e){b||(b=e),e-b>=32&&(h+=Math.min(e-b,100)/1e3,b=e,g(h)),M=requestAnimationFrame(c)}function u(){const e=!I||document.hidden;s.classList.toggle("cj-away",e),s.classList.toggle("cj-paused",i),s.classList.toggle("is-playing",!i),L.classList.toggle("is-paused",i),L.setAttribute("aria-label",(i?"Play ":"Pause ")+s.closest("article").dataset.name+" demo"),L.hidden=!A,cancelAnimationFrame(M),b=0;const n=A&&!e&&!i&&!q;n&&g&&(M=requestAnimationFrame(c)),o&&(n?o.play().catch(p=>{p.name!=="AbortError"&&(i=!0,u())}):o.pause())}if(L.addEventListener("click",()=>{i=!i,u()}),H.addEventListener("change",()=>{i=H.matches,u()}),document.addEventListener("visibilitychange",u),new IntersectionObserver(e=>{I=e[e.length-1].intersectionRatio>=.2,u()},{threshold:.2}).observe(s),o){let n=function(){o.duration&&(q||(e.value=o.currentTime),e.style.setProperty("--p",100*e.valueAsNumber/o.duration+"%"),e.setAttribute("aria-valuetext",Math.round(e.valueAsNumber)+" seconds"))};var N=n;const e=s.querySelector(".sf-scrub");o.muted=!0,o.addEventListener("loadedmetadata",()=>{e.max=o.duration,e.hidden=!1,n()}),o.addEventListener("timeupdate",n),o.addEventListener("error",()=>{A=!1,e.hidden=!0,u()}),e.addEventListener("pointerdown",p=>{e.setPointerCapture(p.pointerId),q=!0,o.pause()}),e.addEventListener("input",()=>{o.currentTime=Math.min(e.valueAsNumber,o.duration-.04),n()}),e.addEventListener("lostpointercapture",()=>{q=!1,u()})}else if(m)m.decode().then(()=>{s.style.setProperty("--atlas-art","url("+JSON.stringify(m.currentSrc)+")"),s.classList.add("at-ready"),A=!0,g(h),u()},()=>{});else if(E||x){const e=Array.from(s.querySelectorAll("img"));Promise.all(e.map(n=>n.complete?n.naturalWidth>0:new Promise(p=>{n.onload=()=>p(!0),n.onerror=()=>p(!1)}))).then(n=>{n.every(Boolean)&&(A=!0,g(h),u())})}else g&&g(h);u()}be(document.querySelector(".pilot-card .cj-doc"),ge);})();
(()=>{var ri="ink trim stone wall roof light pane accent red gold wood pine leaf lawn plaza strata sea deep pink iron".split(" "),mh=[["Lagoon","Tangerine roofs, lime foliage and clear mint water.","75503d fff5d7 ebddb0 ebc18c ea8766 b7f5e5 55c8bf 84e7cf e7664a f4c362 c48458 54a06a a9d96c c9de84 eeddb3 67dace 85edcf 537c6d f18a97 b56842"],["Campsite","Stream blue, leafy greens and honey yellow.","593c34 fff1d6 a6beef f9d189 89a6e1 b4eeff 6789c8 f19c77 e96956 f6c166 b97551 51985a 88d676 e6f99c d0ee8e 77ab51 99e8f5 494d81 f4a2ad 845238"],["Sardine","Marine blues with tin highlights, salmon and butter.","14203f fff9df b6cad1 ffe4ae 3089c0 84d6e5 228bb7 44b3d1 f48368 fbd366 b47a4e 498a69 75bdaf b9e8bf f5e3bd 279ecc 65c4dd 1c4972 f6b9a0 23699b"],["Sorbet","Pistachio, peach and blush with a soft russet outline.","90442f fff1d5 f8d8b8 ffe4c2 f6acb2 c5dbea 97b5d0 b1cd75 f38c83 f9d58a d99574 9cac60 c1da83 e0e7a9 fbe2b5 f5b7ac badce2 a17684 f8b8c7 b26c6a"],["Boardwalk","Custard, misty blue and a strawberry red accent.","7f3d29 fff4d6 ffe3a7 ffeeab ee9582 c2d9eb 88b0d3 8dbdd4 e77868 f4bf61 c88a67 799d6b adcc86 cde3ac ffebac cfa070 99d8ce 6d7398 f4b7b4 6a86b1"],["Hotpot","Vermilion, black ink and pale blue with touches of gold.","693e21 fff9e2 f8ddc6 ffe2c4 f45238 bddded 86b9d6 e74a32 f23727 fabe43 d96830 43592e 7c944e c7cd88 f8ddbe 97c5d9 87c3db 161811 f89675 24201a"],["Matsuri","Ivory, gold and lantern red under an indigo sky.","644128 fff7df ead9ac f9ebb9 307f9e b6dddf 428cae d73544 e44449 f0c449 bc8746 406642 76c6af b5df9b f9efcc c49b53 75bcca 16336a e88991 f3bc54"]],Mh=[["roof","leaf","sea","wall"],["leaf","gold","wood","light"],["deep","pane","wall","red"],["leaf","pink","wall","light"],["wall","roof","pane","ink"],["red","deep","gold","pane"],["deep","red","gold","plaza"]],Oi=mh.map(([n,e,t],A)=>{let i=t.split(" ").map(r=>"#"+r);if(i.length!==ri.length)throw Error("Invalid palette "+n);let s=Object.fromEntries(ri.map((r,o)=>[r,i[o]]));return{name:n,description:e,colors:i,mode:A+11,chips:Mh[A].map(r=>s[r])}}),wh={trim:"fffefa ffffff fffdf4 fff6e7 ffedc5 ffedc9 ffece1",stone:"f2f4f6 ced5db ffdfce dddddd e3bb87 ffe7c2 ded6cc 85959a b2c1c9 f3dfbf",wall:"efd7a2 ffdda9 ffdfad ffdaca ffe6bd",roof:"fba792 ed836b fecebb 6eab9d ff8b62",light:"97cbdb 87c6e2 aad4e6 b9e1fa 9dc6dd 9dcfdc b9e3ef 95c7dd 87bac9 79afc8",pane:"84a9c6 99bed1 8299a7 919da6 88a0a7 7e93ba 87bbcf 5896b3 6490bc",accent:"575e76 9ad6c1 439f90 4abeb3 72baa3 449e91 547ca9 5091af 427982 3669aa",red:"d32640 f34530 f35b56 e0694c e95854 fe706b e76862 fa897c ed716e dc5552 e45b48 e88966",gold:"ffb345 ffc235 ffce5e ffb420 fdd358 f4b834 f4af49 feeaad ffbf34 fabb58 f8c575 ffb67e ffac53 e8be7f",wood:"b3aeaa d59a70 cd8451 e0a070 c5744b 935d46 d98d63 e4944e b45640 995344",pine:"518677 3e9983 41937d 74b5a2 297466 87c9b3",leaf:"a5cfb9 8ecb96 afce99 99d7b0 86aa69 82ceb1 b5d797 9ad6bc",lawn:"b7d491 add19a c6dfae c6dfb9",sea:"7bcadb 77cbe6",deep:"243d52 354f5b 354460 486474 434955 284358 536884 7a5167 50868c 417d84 2e6574 39597c 42787c 416879 277775 387c91 253b63 9baab5",pink:"ffc3d5 e7c6e0 fdc0d1 e5d7ed ffced0",ink:"9d1c3a 29202d 1a1522 2c3042 573445 423447 503d48 633b34 2f384a 383b49 904d35 743933"},Eh=Object.fromEntries(Object.entries(wh).flatMap(([n,e])=>e.split(" ").map(t=>[t,n]))),Qh={mall:{"6eab9d":"accent",e8be7f:"wood","99d7b0":"pine",a5cfb9:"pine"},gates:{"575e76":"roof","988ca6":"accent","84a9c6":"light","97cbdb":"pane"},studio:{aad4e6:"accent","87c6e2":"pane"},city:{aad4e6:"pane",ffffff:"wall"},water:{"9ad6c1":"stone"},route:{b9e1fa:"light","919da6":"accent"},bridge:{f4b834:"wood"},maples:{fe8655:"roof",f5ab3e:"gold",e23f39:"red",c33443:"red",f77454:"roof"},cn:{fecebb:"accent"},beijing:{"2354a1":"deep","18396e":"ink","3f78ba":"pane",c83832:"red","872b32":"wood",318985:"sea",eeeef1:"trim",ffcb53:"gold"},paris:{c5744b:"iron",995344:"iron"},nyc:{"439f90":"leaf","82ceb1":"lawn"},photography:{"9ad6c1":"lawn"},rome:{e0a070:"wall",ffdda9:"trim",995344:"wood"},balloon:{"4abeb3":"sea",ff8b62:"roof"},podcast:{ffe6bd:"wall",536884:"deep","7e93ba":"pane"}};function Uc(n,e,t){let A=e.getHexString();if(t?.terrace!=null){let r=t.terrace;return ri.indexOf(["plaza","strata","stone","strata","light"][r])}let i=Qh[n]?.[A]||Eh[A];if(i)return ri.indexOf(i);let s=(e.r+e.g+e.b)/3;return ri.indexOf(s<.083?"ink":s>.68?"trim":e.g>e.r&&e.g>e.b?"leaf":e.b>e.r?"pane":e.r>e.g*1.45?"wood":"stone")}var vh=[[2,"Screen Print","#efa0af","#ffdc87","#77c5c2","#62537a"],[4,"Matcha","#285346","#98b96a","#f5d36b","#ee9080"],[3,"Tide","#273a94","#76c3ee","#eaefef","#f88a6a"],[0,"Gouache","#3e789b","#65af94","#fac460","#e06c56"]].map(([n,e,...t])=>({mode:n,name:e,chips:t})),ln=[...vh,...[16,15,14,13,11,12].map(n=>Oi.find(e=>e.mode===n))];function yh(n,e=Math.random){let t=ln.filter(A=>String(A.mode)!==n);return t[Math.floor(e()*t.length)].mode}var Nc="portfolio27.islandPalette";function Xc(){let n;try{n=sessionStorage.getItem(Nc)}catch{}return yh(n)}function qa(n){try{sessionStorage.setItem(Nc,String(n))}catch{}}function Vc(n){let e=document.createElement("span");e.className="inks",e.setAttribute("aria-hidden","true");for(let t of n){let A=document.createElement("i");A.style.setProperty("--pigment",t),e.append(A)}return e}function Oc(n,e){let t=document.querySelector("#palette"),A=document.querySelector("#palette-menu"),i=document.querySelector("#palette-label"),s=document.querySelector(".palette-status"),r=t.parentElement,o=ln.map(({mode:p,name:m,chips:g})=>{let d=document.createElement("button");return d.type="button",d.tabIndex=-1,d.setAttribute("role","menuitemradio"),d.append(Vc(g),m),d.onclick=()=>{u(!0),e(p)},A.append(d),d});function l(){let p=Number(n.value),m=ln.find(d=>d.mode===p);i.textContent=m?.name||n.selectedOptions[0].textContent,t.setAttribute("aria-label","Palette, "+i.textContent);let g=Vc(m?.chips||[]);g.hidden=!m,t.querySelector(".inks").replaceWith(g),o.forEach((d,b)=>d.setAttribute("aria-checked",String(ln[b].mode===p)))}function a(){if(A.hidden)return;let p=t.getBoundingClientRect(),m=p.top-18,g=window.innerHeight-p.bottom-18,d=m<A.scrollHeight+2&&g>m,b=Math.max(90,d?g:m);A.style.setProperty("--row",Math.max(34,Math.floor((b-14)/o.length))+"px"),A.classList.toggle("below",d),A.style.setProperty("--available",b+"px")}function c(p){let m=o[(p+o.length)%o.length];m.focus({preventScroll:!0});let g=m.offsetTop-6,d=m.offsetTop+m.offsetHeight+6;g<A.scrollTop?A.scrollTop=g:d>A.scrollTop+A.clientHeight&&(A.scrollTop=d-A.clientHeight)}function f(){document.querySelector(".tools details").open=!1,A.hidden=!1,t.setAttribute("aria-expanded","true"),a(),c(Math.max(0,ln.findIndex(p=>p.mode===Number(n.value))))}function u(p=!1){A.hidden||(A.hidden=!0,t.setAttribute("aria-expanded","false"),p&&t.focus({preventScroll:!0}))}t.onclick=()=>A.hidden?f():u(),t.onkeydown=p=>{["ArrowUp","ArrowDown"].includes(p.key)&&(p.preventDefault(),f())},A.onkeydown=p=>{let m=o.indexOf(document.activeElement);if(p.key==="Escape"){p.preventDefault(),u(!0);return}if(p.key==="Tab"){u(!0);return}let g={ArrowUp:m-1,ArrowDown:m+1,Home:0,End:o.length-1};if(Object.hasOwn(g,p.key)){p.preventDefault(),c(g[p.key]);return}if(!(!/^[a-z]$/i.test(p.key)||p.metaKey||p.altKey||p.ctrlKey))for(let d=1;d<=o.length;d++){let b=(m+d)%o.length;if(ln[b].name[0].toLowerCase()===p.key.toLowerCase()){c(b);return}}},document.addEventListener("pointerdown",p=>{r.contains(p.target)||u()}),document.addEventListener("focusin",p=>{r.contains(p.target)||u()}),window.addEventListener("resize",a),window.addEventListener("scroll",a,{passive:!0}),l();let h;return{sync:l,busy(p){t.setAttribute("aria-busy",String(p)),s.textContent=""},error(){s.textContent="Couldn\u2019t load this palette. Keep the palette-assets folder next to the page and try again.",clearTimeout(h),h=setTimeout(()=>s.textContent="",6e3)}}}function Fr(n){return n.pointerType==="mouse"&&n.movementX===0&&n.movementY===0}var Ga={hk:"#7aabc9",pit:"#ebbb5f",to:"#f18e81",photography:"#62b9ad",reading:"#aa9ac9",podcast:"#edab76",jewelry:"#df8eaf"};function Wc(n){let e=new Set,t=n.querySelector(".stamps"),A=n.querySelector(".color-label"),i=n.querySelector(".count"),s=Object.keys(Ga).map(()=>t.appendChild(document.createElement("i"))),r=!1,o=!1;function l(){let c=e.size,f=s.length,u=c===f,h=u?"Start over":r?c?"Back to collection":"Back to outlines":"Show all colors";n.title=h,n.setAttribute("aria-label",h),n.setAttribute("aria-pressed",String(r||u)),n.classList.toggle("collecting",c>0),A.textContent=c?u?"Start over":r?"Back":"Show all":h,i.textContent=c+" / "+f;let p=[...e];s.forEach((m,g)=>{m.style.setProperty("--ink",Ga[p[g]]||"transparent"),m.classList.toggle("found",g<c)})}function a(){e.clear(),r=o=!1,l()}return l(),{clear:a,shouldRestartForPalette(c,f){return c!==f&&e.size===s.length},get full(){return r||e.size===s.length},get empty(){return!o&&!e.size},visit(c){if(!(!c||this.full||e.has(c))){if(c==="route"){o=!0;return}Object.hasOwn(Ga,c)&&(e.add(c),l())}},has(c){return c==="route"?o:e.has(c)},toggle(){if(e.size===s.length)return a();r=!r,l()}}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Mf=0,Fl=1,wf=2;var gr=1,Ef=2,dn=3,bn=0,xA=1,KA=2,on=0,hi=1,Dl=2,Rl=3,zl=4,Qf=5,Jn=100,vf=101,yf=102,xf=103,If=104,bf=200,Sf=201,Pf=202,Cf=203,Ao=204,no=205,Bf=206,Tf=207,Ff=208,Df=209,Rf=210,zf=211,Lf=212,Uf=213,Nf=214,Fo=0,Do=1,Ro=2,di=3,zo=4,Lo=5,Uo=6,No=7,Xo=0,Xf=1,Vf=2,Tn=0,Of=1,Wf=2,Yf=3,Jf=4,kf=5,Hf=6,qf=7;var Ll=300,xi=301,Ii=302,Vo=303,Oo=304,pr=306,io=1e3,Yn=1001,so=1002,qA=1003,Gf=1004;var mr=1005;var BA=1006,Wo=1007;var Kn=1008;var an=1009,Ul=1010,Nl=1011,gs=1012,Yo=1013,jn=1014,gn=1015,_n=1016,Jo=1017,ko=1018,ps=1020,Xl=35902,Vl=35899,Ol=1021,Wl=1022,jA=1023,ns=1026,ms=1027,Mr=1028,Ho=1029,Yl=1030,qo=1031;var Go=1033,wr=33776,Er=33777,Qr=33778,vr=33779,Zo=35840,Ko=35841,jo=35842,_o=35843,$o=36196,ea=37492,ta=37496,Aa=37808,na=37809,ia=37810,sa=37811,ra=37812,oa=37813,aa=37814,la=37815,ca=37816,fa=37817,ua=37818,ha=37819,da=37820,ga=37821,pa=36492,ma=36494,Ma=36495,wa=36283,Ea=36284,Qa=36285,va=36286;var Os=2300,ro=2301,to=2302,Ql=2400,vl=2401,yl=2402;var Zf=3200,Kf=3201;var Jl=0,jf=1,Fn="",yA="srgb",gi="srgb-linear",Ws="linear",Nt="srgb";var fi=7680;var xl=519,_f=512,$f=513,eu=514,kl=515,tu=516,Au=517,nu=518,iu=519,oo=35044;var Hl="300 es",sn=2e3,Ys=2001;var Sn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let A=this._listeners;A[e]===void 0&&(A[e]=[]),A[e].indexOf(t)===-1&&A[e].push(t)}hasEventListener(e,t){let A=this._listeners;return A===void 0?!1:A[e]!==void 0&&A[e].indexOf(t)!==-1}removeEventListener(e,t){let A=this._listeners;if(A===void 0)return;let i=A[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let A=t[e.type];if(A!==void 0){e.target=this;let i=A.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}},fA=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yc=1234567,Us=Math.PI/180,is=180/Math.PI;function fn(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,A=Math.random()*4294967295|0;return(fA[n&255]+fA[n>>8&255]+fA[n>>16&255]+fA[n>>24&255]+"-"+fA[e&255]+fA[e>>8&255]+"-"+fA[e>>16&15|64]+fA[e>>24&255]+"-"+fA[t&63|128]+fA[t>>8&255]+"-"+fA[t>>16&255]+fA[t>>24&255]+fA[A&255]+fA[A>>8&255]+fA[A>>16&255]+fA[A>>24&255]).toLowerCase()}function xt(n,e,t){return Math.max(e,Math.min(t,n))}function ql(n,e){return(n%e+e)%e}function xh(n,e,t,A,i){return A+(n-e)*(i-A)/(t-e)}function Ih(n,e,t){return n!==e?(t-n)/(e-n):0}function Ns(n,e,t){return(1-t)*n+t*e}function bh(n,e,t,A){return Ns(n,e,1-Math.exp(-t*A))}function Sh(n,e=1){return e-Math.abs(ql(n,e*2)-e)}function Ph(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Ch(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Bh(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Th(n,e){return n+Math.random()*(e-n)}function Fh(n){return n*(.5-Math.random())}function Dh(n){n!==void 0&&(Yc=n);let e=Yc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Rh(n){return n*Us}function zh(n){return n*is}function Lh(n){return(n&n-1)===0&&n!==0}function Uh(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Nh(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Xh(n,e,t,A,i){let s=Math.cos,r=Math.sin,o=s(t/2),l=r(t/2),a=s((e+A)/2),c=r((e+A)/2),f=s((e-A)/2),u=r((e-A)/2),h=s((A-e)/2),p=r((A-e)/2);switch(i){case"XYX":n.set(o*c,l*f,l*u,o*a);break;case"YZY":n.set(l*u,o*c,l*f,o*a);break;case"ZXZ":n.set(l*f,l*u,o*c,o*a);break;case"XZX":n.set(o*c,l*p,l*h,o*a);break;case"YXY":n.set(l*h,o*c,l*p,o*a);break;case"ZYZ":n.set(l*p,l*h,o*c,o*a);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function nn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ut(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var gA={DEG2RAD:Us,RAD2DEG:is,generateUUID:fn,clamp:xt,euclideanModulo:ql,mapLinear:xh,inverseLerp:Ih,lerp:Ns,damp:bh,pingpong:Sh,smoothstep:Ph,smootherstep:Ch,randInt:Bh,randFloat:Th,randFloatSpread:Fh,seededRandom:Dh,degToRad:Rh,radToDeg:zh,isPowerOfTwo:Lh,ceilPowerOfTwo:Uh,floorPowerOfTwo:Nh,setQuaternionFromProperEuler:Xh,normalize:Ut,denormalize:nn},Ne=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,A=this.y,i=e.elements;return this.x=i[0]*t+i[3]*A+i[6],this.y=i[1]*t+i[4]*A+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this}clampLength(e,t){let A=this.length();return this.divideScalar(A||1).multiplyScalar(xt(A,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let A=this.dot(e)/t;return Math.acos(xt(A,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,A=this.y-e.y;return t*t+A*A}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,A){return this.x=e.x+(t.x-e.x)*A,this.y=e.y+(t.y-e.y)*A,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let A=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*A-r*i+e.x,this.y=s*i+r*A+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pn=class{constructor(e=0,t=0,A=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=A,this._w=i}static slerpFlat(e,t,A,i,s,r,o){let l=A[i+0],a=A[i+1],c=A[i+2],f=A[i+3],u=s[r+0],h=s[r+1],p=s[r+2],m=s[r+3];if(o===0){e[t+0]=l,e[t+1]=a,e[t+2]=c,e[t+3]=f;return}if(o===1){e[t+0]=u,e[t+1]=h,e[t+2]=p,e[t+3]=m;return}if(f!==m||l!==u||a!==h||c!==p){let g=1-o,d=l*u+a*h+c*p+f*m,b=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){let P=Math.sqrt(y),B=Math.atan2(P,d*b);g=Math.sin(g*B)/P,o=Math.sin(o*B)/P}let w=o*b;if(l=l*g+u*w,a=a*g+h*w,c=c*g+p*w,f=f*g+m*w,g===1-o){let P=1/Math.sqrt(l*l+a*a+c*c+f*f);l*=P,a*=P,c*=P,f*=P}}e[t]=l,e[t+1]=a,e[t+2]=c,e[t+3]=f}static multiplyQuaternionsFlat(e,t,A,i,s,r){let o=A[i],l=A[i+1],a=A[i+2],c=A[i+3],f=s[r],u=s[r+1],h=s[r+2],p=s[r+3];return e[t]=o*p+c*f+l*h-a*u,e[t+1]=l*p+c*u+a*f-o*h,e[t+2]=a*p+c*h+o*u-l*f,e[t+3]=c*p-o*f-l*u-a*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,A,i){return this._x=e,this._y=t,this._z=A,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let A=e._x,i=e._y,s=e._z,r=e._order,o=Math.cos,l=Math.sin,a=o(A/2),c=o(i/2),f=o(s/2),u=l(A/2),h=l(i/2),p=l(s/2);switch(r){case"XYZ":this._x=u*c*f+a*h*p,this._y=a*h*f-u*c*p,this._z=a*c*p+u*h*f,this._w=a*c*f-u*h*p;break;case"YXZ":this._x=u*c*f+a*h*p,this._y=a*h*f-u*c*p,this._z=a*c*p-u*h*f,this._w=a*c*f+u*h*p;break;case"ZXY":this._x=u*c*f-a*h*p,this._y=a*h*f+u*c*p,this._z=a*c*p+u*h*f,this._w=a*c*f-u*h*p;break;case"ZYX":this._x=u*c*f-a*h*p,this._y=a*h*f+u*c*p,this._z=a*c*p-u*h*f,this._w=a*c*f+u*h*p;break;case"YZX":this._x=u*c*f+a*h*p,this._y=a*h*f+u*c*p,this._z=a*c*p-u*h*f,this._w=a*c*f-u*h*p;break;case"XZY":this._x=u*c*f-a*h*p,this._y=a*h*f-u*c*p,this._z=a*c*p+u*h*f,this._w=a*c*f+u*h*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let A=t/2,i=Math.sin(A);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(A),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,A=t[0],i=t[4],s=t[8],r=t[1],o=t[5],l=t[9],a=t[2],c=t[6],f=t[10],u=A+o+f;if(u>0){let h=.5/Math.sqrt(u+1);this._w=.25/h,this._x=(c-l)*h,this._y=(s-a)*h,this._z=(r-i)*h}else if(A>o&&A>f){let h=2*Math.sqrt(1+A-o-f);this._w=(c-l)/h,this._x=.25*h,this._y=(i+r)/h,this._z=(s+a)/h}else if(o>f){let h=2*Math.sqrt(1+o-A-f);this._w=(s-a)/h,this._x=(i+r)/h,this._y=.25*h,this._z=(l+c)/h}else{let h=2*Math.sqrt(1+f-A-o);this._w=(r-i)/h,this._x=(s+a)/h,this._y=(l+c)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let A=e.dot(t)+1;return A<1e-8?(A=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=A):(this._x=0,this._y=-e.z,this._z=e.y,this._w=A)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=A),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xt(this.dot(e),-1,1)))}rotateTowards(e,t){let A=this.angleTo(e);if(A===0)return this;let i=Math.min(1,t/A);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let A=e._x,i=e._y,s=e._z,r=e._w,o=t._x,l=t._y,a=t._z,c=t._w;return this._x=A*c+r*o+i*a-s*l,this._y=i*c+r*l+s*o-A*a,this._z=s*c+r*a+A*l-i*o,this._w=r*c-A*o-i*l-s*a,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let A=this._x,i=this._y,s=this._z,r=this._w,o=r*e._w+A*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=r,this._x=A,this._y=i,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let h=1-t;return this._w=h*r+t*this._w,this._x=h*A+t*this._x,this._y=h*i+t*this._y,this._z=h*s+t*this._z,this.normalize(),this}let a=Math.sqrt(l),c=Math.atan2(a,o),f=Math.sin((1-t)*c)/a,u=Math.sin(t*c)/a;return this._w=r*f+this._w*u,this._x=A*f+this._x*u,this._y=i*f+this._y*u,this._z=s*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,A){return this.copy(e).slerp(t,A)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),A=Math.random(),i=Math.sqrt(1-A),s=Math.sqrt(A);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class n{constructor(e=0,t=0,A=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=A}set(e,t,A){return A===void 0&&(A=this.z),this.x=e,this.y=t,this.z=A,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Jc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Jc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,A=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*A+s[6]*i,this.y=s[1]*t+s[4]*A+s[7]*i,this.z=s[2]*t+s[5]*A+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,A=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*A+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*A+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*A+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*A+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,A=this.y,i=this.z,s=e.x,r=e.y,o=e.z,l=e.w,a=2*(r*i-o*A),c=2*(o*t-s*i),f=2*(s*A-r*t);return this.x=t+l*a+r*f-o*c,this.y=A+l*c+o*a-s*f,this.z=i+l*f+s*c-r*a,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,A=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*A+s[8]*i,this.y=s[1]*t+s[5]*A+s[9]*i,this.z=s[2]*t+s[6]*A+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this}clampLength(e,t){let A=this.length();return this.divideScalar(A||1).multiplyScalar(xt(A,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,A){return this.x=e.x+(t.x-e.x)*A,this.y=e.y+(t.y-e.y)*A,this.z=e.z+(t.z-e.z)*A,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let A=e.x,i=e.y,s=e.z,r=t.x,o=t.y,l=t.z;return this.x=i*l-s*o,this.y=s*r-A*l,this.z=A*o-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let A=e.dot(this)/t;return this.copy(e).multiplyScalar(A)}projectOnPlane(e){return Za.copy(this).projectOnVector(e),this.sub(Za)}reflect(e){return this.sub(Za.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let A=this.dot(e)/t;return Math.acos(xt(A,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,A=this.y-e.y,i=this.z-e.z;return t*t+A*A+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,A){let i=Math.sin(t)*e;return this.x=i*Math.sin(A),this.y=Math.cos(t)*e,this.z=i*Math.cos(A),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,A){return this.x=e*Math.sin(t),this.y=A,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),A=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=A,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,A=Math.sqrt(1-t*t);return this.x=A*Math.cos(e),this.y=t,this.z=A*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Za=new k,Jc=new Pn,Pt=class n{constructor(e,t,A,i,s,r,o,l,a){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,A,i,s,r,o,l,a)}set(e,t,A,i,s,r,o,l,a){let c=this.elements;return c[0]=e,c[1]=i,c[2]=o,c[3]=t,c[4]=s,c[5]=l,c[6]=A,c[7]=r,c[8]=a,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,A=e.elements;return t[0]=A[0],t[1]=A[1],t[2]=A[2],t[3]=A[3],t[4]=A[4],t[5]=A[5],t[6]=A[6],t[7]=A[7],t[8]=A[8],this}extractBasis(e,t,A){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),A.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let A=e.elements,i=t.elements,s=this.elements,r=A[0],o=A[3],l=A[6],a=A[1],c=A[4],f=A[7],u=A[2],h=A[5],p=A[8],m=i[0],g=i[3],d=i[6],b=i[1],y=i[4],w=i[7],P=i[2],B=i[5],V=i[8];return s[0]=r*m+o*b+l*P,s[3]=r*g+o*y+l*B,s[6]=r*d+o*w+l*V,s[1]=a*m+c*b+f*P,s[4]=a*g+c*y+f*B,s[7]=a*d+c*w+f*V,s[2]=u*m+h*b+p*P,s[5]=u*g+h*y+p*B,s[8]=u*d+h*w+p*V,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],A=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],a=e[7],c=e[8];return t*r*c-t*o*a-A*s*c+A*o*l+i*s*a-i*r*l}invert(){let e=this.elements,t=e[0],A=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],a=e[7],c=e[8],f=c*r-o*a,u=o*l-c*s,h=a*s-r*l,p=t*f+A*u+i*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=f*m,e[1]=(i*a-c*A)*m,e[2]=(o*A-i*r)*m,e[3]=u*m,e[4]=(c*t-i*l)*m,e[5]=(i*s-o*t)*m,e[6]=h*m,e[7]=(A*l-a*t)*m,e[8]=(r*t-A*s)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,A,i,s,r,o){let l=Math.cos(s),a=Math.sin(s);return this.set(A*l,A*a,-A*(l*r+a*o)+r+e,-i*a,i*l,-i*(-a*r+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ka.makeScale(e,t)),this}rotate(e){return this.premultiply(Ka.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ka.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),A=Math.sin(e);return this.set(t,-A,0,A,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,A=e.elements;for(let i=0;i<9;i++)if(t[i]!==A[i])return!1;return!0}fromArray(e,t=0){for(let A=0;A<9;A++)this.elements[A]=e[A+t];return this}toArray(e=[],t=0){let A=this.elements;return e[t]=A[0],e[t+1]=A[1],e[t+2]=A[2],e[t+3]=A[3],e[t+4]=A[4],e[t+5]=A[5],e[t+6]=A[6],e[t+7]=A[7],e[t+8]=A[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ka=new Pt;function Gl(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Js(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function su(){let n=Js("canvas");return n.style.display="block",n}var kc={};function ss(n){n in kc||(kc[n]=!0,console.warn(n))}function ru(n,e,t){return new Promise(function(A,i){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:i();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:A()}}setTimeout(s,t)})}var Hc=new Pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qc=new Pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vh(){let n={enabled:!0,workingColorSpace:gi,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Nt&&(i.r=In(i.r),i.g=In(i.g),i.b=In(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Nt&&(i.r=As(i.r),i.g=As(i.g),i.b=As(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Fn?Ws:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return ss("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return ss("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],A=[.3127,.329];return n.define({[gi]:{primaries:e,whitePoint:A,transfer:Ws,toXYZ:Hc,fromXYZ:qc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:yA},outputColorSpaceConfig:{drawingBufferColorSpace:yA}},[yA]:{primaries:e,whitePoint:A,transfer:Nt,toXYZ:Hc,fromXYZ:qc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:yA}}}),n}var zt=Vh();function In(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function As(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Wi,ao=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let A;if(e instanceof HTMLCanvasElement)A=e;else{Wi===void 0&&(Wi=Js("canvas")),Wi.width=e.width,Wi.height=e.height;let i=Wi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),A=Wi}return A.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Js("canvas");t.width=e.width,t.height=e.height;let A=t.getContext("2d");A.drawImage(e,0,0,e.width,e.height);let i=A.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=In(s[r]/255)*255;return A.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let A=0;A<t.length;A++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[A]=Math.floor(In(t[A]/255)*255):t[A]=In(t[A]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Oh=0,rs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Oh++}),this.uuid=fn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let A={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?s.push(ja(i[r].image)):s.push(ja(i[r]))}else s=ja(i);A.url=s}return t||(e.images[this.uuid]=A),A}};function ja(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ao.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Wh=0,_a=new k,TA=class n extends Sn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,A=Yn,i=Yn,s=BA,r=Kn,o=jA,l=an,a=n.DEFAULT_ANISOTROPY,c=Fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wh++}),this.uuid=fn(),this.name="",this.source=new rs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=A,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=a,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(_a).x}get height(){return this.source.getSize(_a).y}get depth(){return this.source.getSize(_a).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let A=e[t];if(A===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&A&&i.isVector2&&A.isVector2||i&&A&&i.isVector3&&A.isVector3||i&&A&&i.isMatrix3&&A.isMatrix3?i.copy(A):this[t]=A}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let A={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(A.userData=this.userData),t||(e.textures[this.uuid]=A),A}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ll)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case io:e.x=e.x-Math.floor(e.x);break;case Yn:e.x=e.x<0?0:1;break;case so:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case io:e.y=e.y-Math.floor(e.y);break;case Yn:e.y=e.y<0?0:1;break;case so:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};TA.DEFAULT_IMAGE=null;TA.DEFAULT_MAPPING=Ll;TA.DEFAULT_ANISOTROPY=1;var Xt=class n{constructor(e=0,t=0,A=0,i=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=A,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,A,i){return this.x=e,this.y=t,this.z=A,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,A=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*A+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*A+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*A+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*A+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,A,i,s,l=e.elements,a=l[0],c=l[4],f=l[8],u=l[1],h=l[5],p=l[9],m=l[2],g=l[6],d=l[10];if(Math.abs(c-u)<.01&&Math.abs(f-m)<.01&&Math.abs(p-g)<.01){if(Math.abs(c+u)<.1&&Math.abs(f+m)<.1&&Math.abs(p+g)<.1&&Math.abs(a+h+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(a+1)/2,w=(h+1)/2,P=(d+1)/2,B=(c+u)/4,V=(f+m)/4,H=(p+g)/4;return y>w&&y>P?y<.01?(A=0,i=.707106781,s=.707106781):(A=Math.sqrt(y),i=B/A,s=V/A):w>P?w<.01?(A=.707106781,i=0,s=.707106781):(i=Math.sqrt(w),A=B/i,s=H/i):P<.01?(A=.707106781,i=.707106781,s=0):(s=Math.sqrt(P),A=V/s,i=H/s),this.set(A,i,s,t),this}let b=Math.sqrt((g-p)*(g-p)+(f-m)*(f-m)+(u-c)*(u-c));return Math.abs(b)<.001&&(b=1),this.x=(g-p)/b,this.y=(f-m)/b,this.z=(u-c)/b,this.w=Math.acos((a+h+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this.w=xt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this.w=xt(this.w,e,t),this}clampLength(e,t){let A=this.length();return this.divideScalar(A||1).multiplyScalar(xt(A,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,A){return this.x=e.x+(t.x-e.x)*A,this.y=e.y+(t.y-e.y)*A,this.z=e.z+(t.z-e.z)*A,this.w=e.w+(t.w-e.w)*A,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},lo=class extends Sn{constructor(e=1,t=1,A={}){super(),A=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:BA,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},A),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=A.depth,this.scissor=new Xt(0,0,e,t),this.scissorTest=!1,this.viewport=new Xt(0,0,e,t);let i={width:e,height:t,depth:A.depth},s=new TA(i);this.textures=[];let r=A.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(A),this.depthBuffer=A.depthBuffer,this.stencilBuffer=A.stencilBuffer,this.resolveDepthBuffer=A.resolveDepthBuffer,this.resolveStencilBuffer=A.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=A.depthTexture,this.samples=A.samples,this.multiview=A.multiview}_setTextureOptions(e={}){let t={minFilter:BA,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let A=0;A<this.textures.length;A++)this.textures[A].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,A=1){if(this.width!==e||this.height!==t||this.depth!==A){this.width=e,this.height=t,this.depth=A;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=A,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,A=e.textures.length;t<A;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new rs(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},FA=class extends lo{constructor(e=1,t=1,A={}){super(e,t,A),this.isWebGLRenderTarget=!0}},ks=class extends TA{constructor(e=null,t=1,A=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:A,depth:i},this.magFilter=qA,this.minFilter=qA,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var co=class extends TA{constructor(e=null,t=1,A=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:A,depth:i},this.magFilter=qA,this.minFilter=qA,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var UA=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,A=e.length;t<A;t+=3)this.expandByPoint(en.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,A=e.count;t<A;t++)this.expandByPoint(en.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,A=e.length;t<A;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let A=en.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(A),this.max.copy(e).add(A),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let A=e.geometry;if(A!==void 0){let s=A.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,en):en.fromBufferAttribute(s,r),en.applyMatrix4(e.matrixWorld),this.expandByPoint(en);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Dr.copy(e.boundingBox)):(A.boundingBox===null&&A.computeBoundingBox(),Dr.copy(A.boundingBox)),Dr.applyMatrix4(e.matrixWorld),this.union(Dr)}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,en),en.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,A;return e.normal.x>0?(t=e.normal.x*this.min.x,A=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,A=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,A+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,A+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,A+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,A+=e.normal.z*this.min.z),t<=-e.constant&&A>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fs),Rr.subVectors(this.max,Fs),Yi.subVectors(e.a,Fs),Ji.subVectors(e.b,Fs),ki.subVectors(e.c,Fs),Ln.subVectors(Ji,Yi),Un.subVectors(ki,Ji),oi.subVectors(Yi,ki);let t=[0,-Ln.z,Ln.y,0,-Un.z,Un.y,0,-oi.z,oi.y,Ln.z,0,-Ln.x,Un.z,0,-Un.x,oi.z,0,-oi.x,-Ln.y,Ln.x,0,-Un.y,Un.x,0,-oi.y,oi.x,0];return!$a(t,Yi,Ji,ki,Rr)||(t=[1,0,0,0,1,0,0,0,1],!$a(t,Yi,Ji,ki,Rr))?!1:(zr.crossVectors(Ln,Un),t=[zr.x,zr.y,zr.z],$a(t,Yi,Ji,ki,Rr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,en).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(en).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},wn=[new k,new k,new k,new k,new k,new k,new k,new k],en=new k,Dr=new UA,Yi=new k,Ji=new k,ki=new k,Ln=new k,Un=new k,oi=new k,Fs=new k,Rr=new k,zr=new k,ai=new k;function $a(n,e,t,A,i){for(let s=0,r=n.length-3;s<=r;s+=3){ai.fromArray(n,s);let o=i.x*Math.abs(ai.x)+i.y*Math.abs(ai.y)+i.z*Math.abs(ai.z),l=e.dot(ai),a=t.dot(ai),c=A.dot(ai);if(Math.max(-Math.max(l,a,c),Math.min(l,a,c))>o)return!1}return!0}var Yh=new UA,Ds=new k,el=new k,un=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let A=this.center;t!==void 0?A.copy(t):Yh.setFromPoints(e).getCenter(A);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,A.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let A=this.center.distanceToSquared(e);return t.copy(e),A>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ds.subVectors(e,this.center);let t=Ds.lengthSq();if(t>this.radius*this.radius){let A=Math.sqrt(t),i=(A-this.radius)*.5;this.center.addScaledVector(Ds,i/A),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(el.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ds.copy(e.center).add(el)),this.expandByPoint(Ds.copy(e.center).sub(el))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},En=new k,tl=new k,Lr=new k,Nn=new k,Al=new k,Ur=new k,nl=new k,Hs=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,En)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let A=t.dot(this.direction);return A<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,A)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=En.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(En.copy(this.origin).addScaledVector(this.direction,t),En.distanceToSquared(e))}distanceSqToSegment(e,t,A,i){tl.copy(e).add(t).multiplyScalar(.5),Lr.copy(t).sub(e).normalize(),Nn.copy(this.origin).sub(tl);let s=e.distanceTo(t)*.5,r=-this.direction.dot(Lr),o=Nn.dot(this.direction),l=-Nn.dot(Lr),a=Nn.lengthSq(),c=Math.abs(1-r*r),f,u,h,p;if(c>0)if(f=r*l-o,u=r*o-l,p=s*c,f>=0)if(u>=-p)if(u<=p){let m=1/c;f*=m,u*=m,h=f*(f+r*u+2*o)+u*(r*f+u+2*l)+a}else u=s,f=Math.max(0,-(r*u+o)),h=-f*f+u*(u+2*l)+a;else u=-s,f=Math.max(0,-(r*u+o)),h=-f*f+u*(u+2*l)+a;else u<=-p?(f=Math.max(0,-(-r*s+o)),u=f>0?-s:Math.min(Math.max(-s,-l),s),h=-f*f+u*(u+2*l)+a):u<=p?(f=0,u=Math.min(Math.max(-s,-l),s),h=u*(u+2*l)+a):(f=Math.max(0,-(r*s+o)),u=f>0?s:Math.min(Math.max(-s,-l),s),h=-f*f+u*(u+2*l)+a);else u=r>0?-s:s,f=Math.max(0,-(r*u+o)),h=-f*f+u*(u+2*l)+a;return A&&A.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(tl).addScaledVector(Lr,u),h}intersectSphere(e,t){En.subVectors(e.center,this.origin);let A=En.dot(this.direction),i=En.dot(En)-A*A,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=A-r,l=A+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let A=-(this.origin.dot(e.normal)+e.constant)/t;return A>=0?A:null}intersectPlane(e,t){let A=this.distanceToPlane(e);return A===null?null:this.at(A,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let A,i,s,r,o,l,a=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,u=this.origin;return a>=0?(A=(e.min.x-u.x)*a,i=(e.max.x-u.x)*a):(A=(e.max.x-u.x)*a,i=(e.min.x-u.x)*a),c>=0?(s=(e.min.y-u.y)*c,r=(e.max.y-u.y)*c):(s=(e.max.y-u.y)*c,r=(e.min.y-u.y)*c),A>r||s>i||((s>A||isNaN(A))&&(A=s),(r<i||isNaN(i))&&(i=r),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),A>l||o>i)||((o>A||A!==A)&&(A=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(A>=0?A:i,t)}intersectsBox(e){return this.intersectBox(e,En)!==null}intersectTriangle(e,t,A,i,s){Al.subVectors(t,e),Ur.subVectors(A,e),nl.crossVectors(Al,Ur);let r=this.direction.dot(nl),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Nn.subVectors(this.origin,e);let l=o*this.direction.dot(Ur.crossVectors(Nn,Ur));if(l<0)return null;let a=o*this.direction.dot(Al.cross(Nn));if(a<0||l+a>r)return null;let c=-o*Nn.dot(nl);return c<0?null:this.at(c/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wt=class n{constructor(e,t,A,i,s,r,o,l,a,c,f,u,h,p,m,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,A,i,s,r,o,l,a,c,f,u,h,p,m,g)}set(e,t,A,i,s,r,o,l,a,c,f,u,h,p,m,g){let d=this.elements;return d[0]=e,d[4]=t,d[8]=A,d[12]=i,d[1]=s,d[5]=r,d[9]=o,d[13]=l,d[2]=a,d[6]=c,d[10]=f,d[14]=u,d[3]=h,d[7]=p,d[11]=m,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,A=e.elements;return t[0]=A[0],t[1]=A[1],t[2]=A[2],t[3]=A[3],t[4]=A[4],t[5]=A[5],t[6]=A[6],t[7]=A[7],t[8]=A[8],t[9]=A[9],t[10]=A[10],t[11]=A[11],t[12]=A[12],t[13]=A[13],t[14]=A[14],t[15]=A[15],this}copyPosition(e){let t=this.elements,A=e.elements;return t[12]=A[12],t[13]=A[13],t[14]=A[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,A){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),A.setFromMatrixColumn(this,2),this}makeBasis(e,t,A){return this.set(e.x,t.x,A.x,0,e.y,t.y,A.y,0,e.z,t.z,A.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,A=e.elements,i=1/Hi.setFromMatrixColumn(e,0).length(),s=1/Hi.setFromMatrixColumn(e,1).length(),r=1/Hi.setFromMatrixColumn(e,2).length();return t[0]=A[0]*i,t[1]=A[1]*i,t[2]=A[2]*i,t[3]=0,t[4]=A[4]*s,t[5]=A[5]*s,t[6]=A[6]*s,t[7]=0,t[8]=A[8]*r,t[9]=A[9]*r,t[10]=A[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,A=e.x,i=e.y,s=e.z,r=Math.cos(A),o=Math.sin(A),l=Math.cos(i),a=Math.sin(i),c=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let u=r*c,h=r*f,p=o*c,m=o*f;t[0]=l*c,t[4]=-l*f,t[8]=a,t[1]=h+p*a,t[5]=u-m*a,t[9]=-o*l,t[2]=m-u*a,t[6]=p+h*a,t[10]=r*l}else if(e.order==="YXZ"){let u=l*c,h=l*f,p=a*c,m=a*f;t[0]=u+m*o,t[4]=p*o-h,t[8]=r*a,t[1]=r*f,t[5]=r*c,t[9]=-o,t[2]=h*o-p,t[6]=m+u*o,t[10]=r*l}else if(e.order==="ZXY"){let u=l*c,h=l*f,p=a*c,m=a*f;t[0]=u-m*o,t[4]=-r*f,t[8]=p+h*o,t[1]=h+p*o,t[5]=r*c,t[9]=m-u*o,t[2]=-r*a,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){let u=r*c,h=r*f,p=o*c,m=o*f;t[0]=l*c,t[4]=p*a-h,t[8]=u*a+m,t[1]=l*f,t[5]=m*a+u,t[9]=h*a-p,t[2]=-a,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){let u=r*l,h=r*a,p=o*l,m=o*a;t[0]=l*c,t[4]=m-u*f,t[8]=p*f+h,t[1]=f,t[5]=r*c,t[9]=-o*c,t[2]=-a*c,t[6]=h*f+p,t[10]=u-m*f}else if(e.order==="XZY"){let u=r*l,h=r*a,p=o*l,m=o*a;t[0]=l*c,t[4]=-f,t[8]=a*c,t[1]=u*f+m,t[5]=r*c,t[9]=h*f-p,t[2]=p*f-h,t[6]=o*c,t[10]=m*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jh,e,kh)}lookAt(e,t,A){let i=this.elements;return zA.subVectors(e,t),zA.lengthSq()===0&&(zA.z=1),zA.normalize(),Xn.crossVectors(A,zA),Xn.lengthSq()===0&&(Math.abs(A.z)===1?zA.x+=1e-4:zA.z+=1e-4,zA.normalize(),Xn.crossVectors(A,zA)),Xn.normalize(),Nr.crossVectors(zA,Xn),i[0]=Xn.x,i[4]=Nr.x,i[8]=zA.x,i[1]=Xn.y,i[5]=Nr.y,i[9]=zA.y,i[2]=Xn.z,i[6]=Nr.z,i[10]=zA.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let A=e.elements,i=t.elements,s=this.elements,r=A[0],o=A[4],l=A[8],a=A[12],c=A[1],f=A[5],u=A[9],h=A[13],p=A[2],m=A[6],g=A[10],d=A[14],b=A[3],y=A[7],w=A[11],P=A[15],B=i[0],V=i[4],H=i[8],S=i[12],I=i[1],O=i[5],ne=i[9],ae=i[13],le=i[2],de=i[6],ge=i[10],Fe=i[14],ue=i[3],Ve=i[7],He=i[11],tt=i[15];return s[0]=r*B+o*I+l*le+a*ue,s[4]=r*V+o*O+l*de+a*Ve,s[8]=r*H+o*ne+l*ge+a*He,s[12]=r*S+o*ae+l*Fe+a*tt,s[1]=c*B+f*I+u*le+h*ue,s[5]=c*V+f*O+u*de+h*Ve,s[9]=c*H+f*ne+u*ge+h*He,s[13]=c*S+f*ae+u*Fe+h*tt,s[2]=p*B+m*I+g*le+d*ue,s[6]=p*V+m*O+g*de+d*Ve,s[10]=p*H+m*ne+g*ge+d*He,s[14]=p*S+m*ae+g*Fe+d*tt,s[3]=b*B+y*I+w*le+P*ue,s[7]=b*V+y*O+w*de+P*Ve,s[11]=b*H+y*ne+w*ge+P*He,s[15]=b*S+y*ae+w*Fe+P*tt,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],A=e[4],i=e[8],s=e[12],r=e[1],o=e[5],l=e[9],a=e[13],c=e[2],f=e[6],u=e[10],h=e[14],p=e[3],m=e[7],g=e[11],d=e[15];return p*(+s*l*f-i*a*f-s*o*u+A*a*u+i*o*h-A*l*h)+m*(+t*l*h-t*a*u+s*r*u-i*r*h+i*a*c-s*l*c)+g*(+t*a*f-t*o*h-s*r*f+A*r*h+s*o*c-A*a*c)+d*(-i*o*c-t*l*f+t*o*u+i*r*f-A*r*u+A*l*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,A){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=A),this}invert(){let e=this.elements,t=e[0],A=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],a=e[7],c=e[8],f=e[9],u=e[10],h=e[11],p=e[12],m=e[13],g=e[14],d=e[15],b=f*g*a-m*u*a+m*l*h-o*g*h-f*l*d+o*u*d,y=p*u*a-c*g*a-p*l*h+r*g*h+c*l*d-r*u*d,w=c*m*a-p*f*a+p*o*h-r*m*h-c*o*d+r*f*d,P=p*f*l-c*m*l-p*o*u+r*m*u+c*o*g-r*f*g,B=t*b+A*y+i*w+s*P;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/B;return e[0]=b*V,e[1]=(m*u*s-f*g*s-m*i*h+A*g*h+f*i*d-A*u*d)*V,e[2]=(o*g*s-m*l*s+m*i*a-A*g*a-o*i*d+A*l*d)*V,e[3]=(f*l*s-o*u*s-f*i*a+A*u*a+o*i*h-A*l*h)*V,e[4]=y*V,e[5]=(c*g*s-p*u*s+p*i*h-t*g*h-c*i*d+t*u*d)*V,e[6]=(p*l*s-r*g*s-p*i*a+t*g*a+r*i*d-t*l*d)*V,e[7]=(r*u*s-c*l*s+c*i*a-t*u*a-r*i*h+t*l*h)*V,e[8]=w*V,e[9]=(p*f*s-c*m*s-p*A*h+t*m*h+c*A*d-t*f*d)*V,e[10]=(r*m*s-p*o*s+p*A*a-t*m*a-r*A*d+t*o*d)*V,e[11]=(c*o*s-r*f*s-c*A*a+t*f*a+r*A*h-t*o*h)*V,e[12]=P*V,e[13]=(c*m*i-p*f*i+p*A*u-t*m*u-c*A*g+t*f*g)*V,e[14]=(p*o*i-r*m*i-p*A*l+t*m*l+r*A*g-t*o*g)*V,e[15]=(r*f*i-c*o*i+c*A*l-t*f*l-r*A*u+t*o*u)*V,this}scale(e){let t=this.elements,A=e.x,i=e.y,s=e.z;return t[0]*=A,t[4]*=i,t[8]*=s,t[1]*=A,t[5]*=i,t[9]*=s,t[2]*=A,t[6]*=i,t[10]*=s,t[3]*=A,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],A=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,A,i))}makeTranslation(e,t,A){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,A,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),A=Math.sin(e);return this.set(1,0,0,0,0,t,-A,0,0,A,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),A=Math.sin(e);return this.set(t,0,A,0,0,1,0,0,-A,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),A=Math.sin(e);return this.set(t,-A,0,0,A,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let A=Math.cos(t),i=Math.sin(t),s=1-A,r=e.x,o=e.y,l=e.z,a=s*r,c=s*o;return this.set(a*r+A,a*o-i*l,a*l+i*o,0,a*o+i*l,c*o+A,c*l-i*r,0,a*l-i*o,c*l+i*r,s*l*l+A,0,0,0,0,1),this}makeScale(e,t,A){return this.set(e,0,0,0,0,t,0,0,0,0,A,0,0,0,0,1),this}makeShear(e,t,A,i,s,r){return this.set(1,A,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,A){let i=this.elements,s=t._x,r=t._y,o=t._z,l=t._w,a=s+s,c=r+r,f=o+o,u=s*a,h=s*c,p=s*f,m=r*c,g=r*f,d=o*f,b=l*a,y=l*c,w=l*f,P=A.x,B=A.y,V=A.z;return i[0]=(1-(m+d))*P,i[1]=(h+w)*P,i[2]=(p-y)*P,i[3]=0,i[4]=(h-w)*B,i[5]=(1-(u+d))*B,i[6]=(g+b)*B,i[7]=0,i[8]=(p+y)*V,i[9]=(g-b)*V,i[10]=(1-(u+m))*V,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,A){let i=this.elements,s=Hi.set(i[0],i[1],i[2]).length(),r=Hi.set(i[4],i[5],i[6]).length(),o=Hi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],tn.copy(this);let a=1/s,c=1/r,f=1/o;return tn.elements[0]*=a,tn.elements[1]*=a,tn.elements[2]*=a,tn.elements[4]*=c,tn.elements[5]*=c,tn.elements[6]*=c,tn.elements[8]*=f,tn.elements[9]*=f,tn.elements[10]*=f,t.setFromRotationMatrix(tn),A.x=s,A.y=r,A.z=o,this}makePerspective(e,t,A,i,s,r,o=sn,l=!1){let a=this.elements,c=2*s/(t-e),f=2*s/(A-i),u=(t+e)/(t-e),h=(A+i)/(A-i),p,m;if(l)p=s/(r-s),m=r*s/(r-s);else if(o===sn)p=-(r+s)/(r-s),m=-2*r*s/(r-s);else if(o===Ys)p=-r/(r-s),m=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return a[0]=c,a[4]=0,a[8]=u,a[12]=0,a[1]=0,a[5]=f,a[9]=h,a[13]=0,a[2]=0,a[6]=0,a[10]=p,a[14]=m,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(e,t,A,i,s,r,o=sn,l=!1){let a=this.elements,c=2/(t-e),f=2/(A-i),u=-(t+e)/(t-e),h=-(A+i)/(A-i),p,m;if(l)p=1/(r-s),m=r/(r-s);else if(o===sn)p=-2/(r-s),m=-(r+s)/(r-s);else if(o===Ys)p=-1/(r-s),m=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return a[0]=c,a[4]=0,a[8]=0,a[12]=u,a[1]=0,a[5]=f,a[9]=0,a[13]=h,a[2]=0,a[6]=0,a[10]=p,a[14]=m,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(e){let t=this.elements,A=e.elements;for(let i=0;i<16;i++)if(t[i]!==A[i])return!1;return!0}fromArray(e,t=0){for(let A=0;A<16;A++)this.elements[A]=e[A+t];return this}toArray(e=[],t=0){let A=this.elements;return e[t]=A[0],e[t+1]=A[1],e[t+2]=A[2],e[t+3]=A[3],e[t+4]=A[4],e[t+5]=A[5],e[t+6]=A[6],e[t+7]=A[7],e[t+8]=A[8],e[t+9]=A[9],e[t+10]=A[10],e[t+11]=A[11],e[t+12]=A[12],e[t+13]=A[13],e[t+14]=A[14],e[t+15]=A[15],e}},Hi=new k,tn=new Wt,Jh=new k(0,0,0),kh=new k(1,1,1),Xn=new k,Nr=new k,zA=new k,Gc=new Wt,Zc=new Pn,rn=class n{constructor(e=0,t=0,A=0,i=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=A,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,A,i=this._order){return this._x=e,this._y=t,this._z=A,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,A=!0){let i=e.elements,s=i[0],r=i[4],o=i[8],l=i[1],a=i[5],c=i[9],f=i[2],u=i[6],h=i[10];switch(t){case"XYZ":this._y=Math.asin(xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,h),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(u,a),this._z=0);break;case"YXZ":this._x=Math.asin(-xt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,a)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(xt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-r,a)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-xt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,a));break;case"YZX":this._z=Math.asin(xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,a),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-xt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,a),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-c,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,A===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,A){return Gc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gc,t,A)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zc.setFromEuler(this),this.setFromQuaternion(Zc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rn.DEFAULT_ORDER="XYZ";var os=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Hh=0,Kc=new k,qi=new Pn,Qn=new Wt,Xr=new k,Rs=new k,qh=new k,Gh=new Pn,jc=new k(1,0,0),_c=new k(0,1,0),$c=new k(0,0,1),ef={type:"added"},Zh={type:"removed"},Gi={type:"childadded",child:null},il={type:"childremoved",child:null},dA=class n extends Sn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hh++}),this.uuid=fn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new k,t=new rn,A=new Pn,i=new k(1,1,1);function s(){A.setFromEuler(t,!1)}function r(){t.setFromQuaternion(A,void 0,!1)}t._onChange(s),A._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:A},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Wt},normalMatrix:{value:new Pt}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new os,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qi.setFromAxisAngle(e,t),this.quaternion.multiply(qi),this}rotateOnWorldAxis(e,t){return qi.setFromAxisAngle(e,t),this.quaternion.premultiply(qi),this}rotateX(e){return this.rotateOnAxis(jc,e)}rotateY(e){return this.rotateOnAxis(_c,e)}rotateZ(e){return this.rotateOnAxis($c,e)}translateOnAxis(e,t){return Kc.copy(e).applyQuaternion(this.quaternion),this.position.add(Kc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jc,e)}translateY(e){return this.translateOnAxis(_c,e)}translateZ(e){return this.translateOnAxis($c,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(e,t,A){e.isVector3?Xr.copy(e):Xr.set(e,t,A);let i=this.parent;this.updateWorldMatrix(!0,!1),Rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(Rs,Xr,this.up):Qn.lookAt(Xr,Rs,this.up),this.quaternion.setFromRotationMatrix(Qn),i&&(Qn.extractRotation(i.matrixWorld),qi.setFromRotationMatrix(Qn),this.quaternion.premultiply(qi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ef),Gi.child=e,this.dispatchEvent(Gi),Gi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let A=0;A<arguments.length;A++)this.remove(arguments[A]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zh),il.child=e,this.dispatchEvent(il),il.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ef),Gi.child=e,this.dispatchEvent(Gi),Gi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let A=0,i=this.children.length;A<i;A++){let r=this.children[A].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,A=[]){this[e]===t&&A.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,A);return A}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,e,qh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,Gh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let A=0,i=t.length;A<i;A++)t[A].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let A=0,i=t.length;A<i;A++)t[A].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let A=0,i=t.length;A<i;A++)t[A].updateMatrixWorld(e)}updateWorldMatrix(e,t){let A=this.parent;if(e===!0&&A!==null&&A.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",A={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},A.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let a=0,c=l.length;a<c;a++){let f=l[a];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,a=this.material.length;l<a;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){let o=r(e.geometries),l=r(e.materials),a=r(e.textures),c=r(e.images),f=r(e.shapes),u=r(e.skeletons),h=r(e.animations),p=r(e.nodes);o.length>0&&(A.geometries=o),l.length>0&&(A.materials=l),a.length>0&&(A.textures=a),c.length>0&&(A.images=c),f.length>0&&(A.shapes=f),u.length>0&&(A.skeletons=u),h.length>0&&(A.animations=h),p.length>0&&(A.nodes=p)}return A.object=i,A;function r(o){let l=[];for(let a in o){let c=o[a];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let A=0;A<e.children.length;A++){let i=e.children[A];this.add(i.clone())}return this}};dA.DEFAULT_UP=new k(0,1,0);dA.DEFAULT_MATRIX_AUTO_UPDATE=!0;dA.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var An=new k,vn=new k,sl=new k,yn=new k,Zi=new k,Ki=new k,tf=new k,rl=new k,ol=new k,al=new k,ll=new Xt,cl=new Xt,fl=new Xt,Wn=class n{constructor(e=new k,t=new k,A=new k){this.a=e,this.b=t,this.c=A}static getNormal(e,t,A,i){i.subVectors(A,t),An.subVectors(e,t),i.cross(An);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,A,i,s){An.subVectors(i,t),vn.subVectors(A,t),sl.subVectors(e,t);let r=An.dot(An),o=An.dot(vn),l=An.dot(sl),a=vn.dot(vn),c=vn.dot(sl),f=r*a-o*o;if(f===0)return s.set(0,0,0),null;let u=1/f,h=(a*l-o*c)*u,p=(r*c-o*l)*u;return s.set(1-h-p,p,h)}static containsPoint(e,t,A,i){return this.getBarycoord(e,t,A,i,yn)===null?!1:yn.x>=0&&yn.y>=0&&yn.x+yn.y<=1}static getInterpolation(e,t,A,i,s,r,o,l){return this.getBarycoord(e,t,A,i,yn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,yn.x),l.addScaledVector(r,yn.y),l.addScaledVector(o,yn.z),l)}static getInterpolatedAttribute(e,t,A,i,s,r){return ll.setScalar(0),cl.setScalar(0),fl.setScalar(0),ll.fromBufferAttribute(e,t),cl.fromBufferAttribute(e,A),fl.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(ll,s.x),r.addScaledVector(cl,s.y),r.addScaledVector(fl,s.z),r}static isFrontFacing(e,t,A,i){return An.subVectors(A,t),vn.subVectors(e,t),An.cross(vn).dot(i)<0}set(e,t,A){return this.a.copy(e),this.b.copy(t),this.c.copy(A),this}setFromPointsAndIndices(e,t,A,i){return this.a.copy(e[t]),this.b.copy(e[A]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,A,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,A),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return An.subVectors(this.c,this.b),vn.subVectors(this.a,this.b),An.cross(vn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,A,i,s){return n.getInterpolation(e,this.a,this.b,this.c,t,A,i,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let A=this.a,i=this.b,s=this.c,r,o;Zi.subVectors(i,A),Ki.subVectors(s,A),rl.subVectors(e,A);let l=Zi.dot(rl),a=Ki.dot(rl);if(l<=0&&a<=0)return t.copy(A);ol.subVectors(e,i);let c=Zi.dot(ol),f=Ki.dot(ol);if(c>=0&&f<=c)return t.copy(i);let u=l*f-c*a;if(u<=0&&l>=0&&c<=0)return r=l/(l-c),t.copy(A).addScaledVector(Zi,r);al.subVectors(e,s);let h=Zi.dot(al),p=Ki.dot(al);if(p>=0&&h<=p)return t.copy(s);let m=h*a-l*p;if(m<=0&&a>=0&&p<=0)return o=a/(a-p),t.copy(A).addScaledVector(Ki,o);let g=c*p-h*f;if(g<=0&&f-c>=0&&h-p>=0)return tf.subVectors(s,i),o=(f-c)/(f-c+(h-p)),t.copy(i).addScaledVector(tf,o);let d=1/(g+m+u);return r=m*d,o=u*d,t.copy(A).addScaledVector(Zi,r).addScaledVector(Ki,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ou={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},Vr={h:0,s:0,l:0};function ul(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ct=class{constructor(e,t,A){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,A)}set(e,t,A){if(t===void 0&&A===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,A);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yA){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,zt.colorSpaceToWorking(this,t),this}setRGB(e,t,A,i=zt.workingColorSpace){return this.r=e,this.g=t,this.b=A,zt.colorSpaceToWorking(this,i),this}setHSL(e,t,A,i=zt.workingColorSpace){if(e=ql(e,1),t=xt(t,0,1),A=xt(A,0,1),t===0)this.r=this.g=this.b=A;else{let s=A<=.5?A*(1+t):A+t-A*t,r=2*A-s;this.r=ul(r,s,e+1/3),this.g=ul(r,s,e),this.b=ul(r,s,e-1/3)}return zt.colorSpaceToWorking(this,i),this}setStyle(e,t=yA){function A(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return A(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return A(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return A(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yA){let A=ou[e.toLowerCase()];return A!==void 0?this.setHex(A,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=In(e.r),this.g=In(e.g),this.b=In(e.b),this}copyLinearToSRGB(e){return this.r=As(e.r),this.g=As(e.g),this.b=As(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yA){return zt.workingToColorSpace(uA.copy(this),e),Math.round(xt(uA.r*255,0,255))*65536+Math.round(xt(uA.g*255,0,255))*256+Math.round(xt(uA.b*255,0,255))}getHexString(e=yA){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=zt.workingColorSpace){zt.workingToColorSpace(uA.copy(this),t);let A=uA.r,i=uA.g,s=uA.b,r=Math.max(A,i,s),o=Math.min(A,i,s),l,a,c=(o+r)/2;if(o===r)l=0,a=0;else{let f=r-o;switch(a=c<=.5?f/(r+o):f/(2-r-o),r){case A:l=(i-s)/f+(i<s?6:0);break;case i:l=(s-A)/f+2;break;case s:l=(A-i)/f+4;break}l/=6}return e.h=l,e.s=a,e.l=c,e}getRGB(e,t=zt.workingColorSpace){return zt.workingToColorSpace(uA.copy(this),t),e.r=uA.r,e.g=uA.g,e.b=uA.b,e}getStyle(e=yA){zt.workingToColorSpace(uA.copy(this),e);let t=uA.r,A=uA.g,i=uA.b;return e!==yA?`color(${e} ${t.toFixed(3)} ${A.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(A*255)},${Math.round(i*255)})`}offsetHSL(e,t,A){return this.getHSL(Vn),this.setHSL(Vn.h+e,Vn.s+t,Vn.l+A)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,A){return this.r=e.r+(t.r-e.r)*A,this.g=e.g+(t.g-e.g)*A,this.b=e.b+(t.b-e.b)*A,this}lerpHSL(e,t){this.getHSL(Vn),e.getHSL(Vr);let A=Ns(Vn.h,Vr.h,t),i=Ns(Vn.s,Vr.s,t),s=Ns(Vn.l,Vr.l,t);return this.setHSL(A,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,A=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*A+s[6]*i,this.g=s[1]*t+s[4]*A+s[7]*i,this.b=s[2]*t+s[5]*A+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},uA=new Ct;Ct.NAMES=ou;var Kh=0,kn=class extends Sn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kh++}),this.uuid=fn(),this.name="",this.type="Material",this.blending=hi,this.side=bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ao,this.blendDst=no,this.blendEquation=Jn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=di,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fi,this.stencilZFail=fi,this.stencilZPass=fi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let A=e[t];if(A===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(A):i&&i.isVector3&&A&&A.isVector3?i.copy(A):this[t]=A}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let A={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};A.uuid=this.uuid,A.type=this.type,this.name!==""&&(A.name=this.name),this.color&&this.color.isColor&&(A.color=this.color.getHex()),this.roughness!==void 0&&(A.roughness=this.roughness),this.metalness!==void 0&&(A.metalness=this.metalness),this.sheen!==void 0&&(A.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(A.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(A.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(A.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(A.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(A.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(A.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(A.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(A.shininess=this.shininess),this.clearcoat!==void 0&&(A.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(A.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(A.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(A.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(A.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,A.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(A.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(A.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(A.dispersion=this.dispersion),this.iridescence!==void 0&&(A.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(A.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(A.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(A.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(A.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(A.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(A.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(A.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(A.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(A.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(A.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(A.lightMap=this.lightMap.toJSON(e).uuid,A.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(A.aoMap=this.aoMap.toJSON(e).uuid,A.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(A.bumpMap=this.bumpMap.toJSON(e).uuid,A.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(A.normalMap=this.normalMap.toJSON(e).uuid,A.normalMapType=this.normalMapType,A.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(A.displacementMap=this.displacementMap.toJSON(e).uuid,A.displacementScale=this.displacementScale,A.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(A.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(A.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(A.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(A.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(A.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(A.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(A.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(A.combine=this.combine)),this.envMapRotation!==void 0&&(A.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(A.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(A.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(A.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(A.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(A.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(A.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(A.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(A.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(A.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(A.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(A.size=this.size),this.shadowSide!==null&&(A.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(A.sizeAttenuation=this.sizeAttenuation),this.blending!==hi&&(A.blending=this.blending),this.side!==bn&&(A.side=this.side),this.vertexColors===!0&&(A.vertexColors=!0),this.opacity<1&&(A.opacity=this.opacity),this.transparent===!0&&(A.transparent=!0),this.blendSrc!==Ao&&(A.blendSrc=this.blendSrc),this.blendDst!==no&&(A.blendDst=this.blendDst),this.blendEquation!==Jn&&(A.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(A.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(A.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(A.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(A.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(A.blendAlpha=this.blendAlpha),this.depthFunc!==di&&(A.depthFunc=this.depthFunc),this.depthTest===!1&&(A.depthTest=this.depthTest),this.depthWrite===!1&&(A.depthWrite=this.depthWrite),this.colorWrite===!1&&(A.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(A.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xl&&(A.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(A.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(A.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fi&&(A.stencilFail=this.stencilFail),this.stencilZFail!==fi&&(A.stencilZFail=this.stencilZFail),this.stencilZPass!==fi&&(A.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(A.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(A.rotation=this.rotation),this.polygonOffset===!0&&(A.polygonOffset=!0),this.polygonOffsetFactor!==0&&(A.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(A.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(A.linewidth=this.linewidth),this.dashSize!==void 0&&(A.dashSize=this.dashSize),this.gapSize!==void 0&&(A.gapSize=this.gapSize),this.scale!==void 0&&(A.scale=this.scale),this.dithering===!0&&(A.dithering=!0),this.alphaTest>0&&(A.alphaTest=this.alphaTest),this.alphaHash===!0&&(A.alphaHash=!0),this.alphaToCoverage===!0&&(A.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(A.premultipliedAlpha=!0),this.forceSinglePass===!0&&(A.forceSinglePass=!0),this.wireframe===!0&&(A.wireframe=!0),this.wireframeLinewidth>1&&(A.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(A.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(A.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(A.flatShading=!0),this.visible===!1&&(A.visible=!1),this.toneMapped===!1&&(A.toneMapped=!1),this.fog===!1&&(A.fog=!1),Object.keys(this.userData).length>0&&(A.userData=this.userData);function i(s){let r=[];for(let o in s){let l=s[o];delete l.metadata,r.push(l)}return r}if(t){let s=i(e.textures),r=i(e.images);s.length>0&&(A.textures=s),r.length>0&&(A.images=r)}return A}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,A=null;if(t!==null){let i=t.length;A=new Array(i);for(let s=0;s!==i;++s)A[s]=t[s].clone()}return this.clippingPlanes=A,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},NA=class extends kn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=Xo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var _t=new k,Or=new Ne,jh=0,qt=class{constructor(e,t,A=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=A,this.usage=oo,this.updateRanges=[],this.gpuType=gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,A){e*=this.itemSize,A*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[A+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,A=this.count;t<A;t++)Or.fromBufferAttribute(this,t),Or.applyMatrix3(e),this.setXY(t,Or.x,Or.y);else if(this.itemSize===3)for(let t=0,A=this.count;t<A;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix3(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyMatrix4(e){for(let t=0,A=this.count;t<A;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix4(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyNormalMatrix(e){for(let t=0,A=this.count;t<A;t++)_t.fromBufferAttribute(this,t),_t.applyNormalMatrix(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}transformDirection(e){for(let t=0,A=this.count;t<A;t++)_t.fromBufferAttribute(this,t),_t.transformDirection(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let A=this.array[e*this.itemSize+t];return this.normalized&&(A=nn(A,this.array)),A}setComponent(e,t,A){return this.normalized&&(A=Ut(A,this.array)),this.array[e*this.itemSize+t]=A,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=nn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=nn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=nn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=nn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,A){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),A=Ut(A,this.array)),this.array[e+0]=t,this.array[e+1]=A,this}setXYZ(e,t,A,i){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),A=Ut(A,this.array),i=Ut(i,this.array)),this.array[e+0]=t,this.array[e+1]=A,this.array[e+2]=i,this}setXYZW(e,t,A,i,s){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),A=Ut(A,this.array),i=Ut(i,this.array),s=Ut(s,this.array)),this.array[e+0]=t,this.array[e+1]=A,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==oo&&(e.usage=this.usage),e}};var qs=class extends qt{constructor(e,t,A){super(new Uint16Array(e),t,A)}};var Gs=class extends qt{constructor(e,t,A){super(new Uint32Array(e),t,A)}};var St=class extends qt{constructor(e,t,A){super(new Float32Array(e),t,A)}},_h=0,HA=new Wt,hl=new dA,ji=new k,LA=new UA,zs=new UA,AA=new k,Jt=class n extends Sn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_h++}),this.uuid=fn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gl(e)?Gs:qs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,A=0){this.groups.push({start:e,count:t,materialIndex:A})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let A=this.attributes.normal;if(A!==void 0){let s=new Pt().getNormalMatrix(e);A.applyNormalMatrix(s),A.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return HA.makeRotationFromQuaternion(e),this.applyMatrix4(HA),this}rotateX(e){return HA.makeRotationX(e),this.applyMatrix4(HA),this}rotateY(e){return HA.makeRotationY(e),this.applyMatrix4(HA),this}rotateZ(e){return HA.makeRotationZ(e),this.applyMatrix4(HA),this}translate(e,t,A){return HA.makeTranslation(e,t,A),this.applyMatrix4(HA),this}scale(e,t,A){return HA.makeScale(e,t,A),this.applyMatrix4(HA),this}lookAt(e){return hl.lookAt(e),hl.updateMatrix(),this.applyMatrix4(hl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ji).negate(),this.translate(ji.x,ji.y,ji.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let A=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];A.push(r.x,r.y,r.z||0)}this.setAttribute("position",new St(A,3))}else{let A=Math.min(e.length,t.count);for(let i=0;i<A;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new UA);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let A=0,i=t.length;A<i;A++){let s=t[A];LA.setFromBufferAttribute(s),this.morphTargetsRelative?(AA.addVectors(this.boundingBox.min,LA.min),this.boundingBox.expandByPoint(AA),AA.addVectors(this.boundingBox.max,LA.max),this.boundingBox.expandByPoint(AA)):(this.boundingBox.expandByPoint(LA.min),this.boundingBox.expandByPoint(LA.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let A=this.boundingSphere.center;if(LA.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let o=t[s];zs.setFromBufferAttribute(o),this.morphTargetsRelative?(AA.addVectors(LA.min,zs.min),LA.expandByPoint(AA),AA.addVectors(LA.max,zs.max),LA.expandByPoint(AA)):(LA.expandByPoint(zs.min),LA.expandByPoint(zs.max))}LA.getCenter(A);let i=0;for(let s=0,r=e.count;s<r;s++)AA.fromBufferAttribute(e,s),i=Math.max(i,A.distanceToSquared(AA));if(t)for(let s=0,r=t.length;s<r;s++){let o=t[s],l=this.morphTargetsRelative;for(let a=0,c=o.count;a<c;a++)AA.fromBufferAttribute(o,a),l&&(ji.fromBufferAttribute(e,a),AA.add(ji)),i=Math.max(i,A.distanceToSquared(AA))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let A=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qt(new Float32Array(4*A.count),4));let r=this.getAttribute("tangent"),o=[],l=[];for(let H=0;H<A.count;H++)o[H]=new k,l[H]=new k;let a=new k,c=new k,f=new k,u=new Ne,h=new Ne,p=new Ne,m=new k,g=new k;function d(H,S,I){a.fromBufferAttribute(A,H),c.fromBufferAttribute(A,S),f.fromBufferAttribute(A,I),u.fromBufferAttribute(s,H),h.fromBufferAttribute(s,S),p.fromBufferAttribute(s,I),c.sub(a),f.sub(a),h.sub(u),p.sub(u);let O=1/(h.x*p.y-p.x*h.y);isFinite(O)&&(m.copy(c).multiplyScalar(p.y).addScaledVector(f,-h.y).multiplyScalar(O),g.copy(f).multiplyScalar(h.x).addScaledVector(c,-p.x).multiplyScalar(O),o[H].add(m),o[S].add(m),o[I].add(m),l[H].add(g),l[S].add(g),l[I].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let H=0,S=b.length;H<S;++H){let I=b[H],O=I.start,ne=I.count;for(let ae=O,le=O+ne;ae<le;ae+=3)d(e.getX(ae+0),e.getX(ae+1),e.getX(ae+2))}let y=new k,w=new k,P=new k,B=new k;function V(H){P.fromBufferAttribute(i,H),B.copy(P);let S=o[H];y.copy(S),y.sub(P.multiplyScalar(P.dot(S))).normalize(),w.crossVectors(B,S);let O=w.dot(l[H])<0?-1:1;r.setXYZW(H,y.x,y.y,y.z,O)}for(let H=0,S=b.length;H<S;++H){let I=b[H],O=I.start,ne=I.count;for(let ae=O,le=O+ne;ae<le;ae+=3)V(e.getX(ae+0)),V(e.getX(ae+1)),V(e.getX(ae+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let A=this.getAttribute("normal");if(A===void 0)A=new qt(new Float32Array(t.count*3),3),this.setAttribute("normal",A);else for(let u=0,h=A.count;u<h;u++)A.setXYZ(u,0,0,0);let i=new k,s=new k,r=new k,o=new k,l=new k,a=new k,c=new k,f=new k;if(e)for(let u=0,h=e.count;u<h;u+=3){let p=e.getX(u+0),m=e.getX(u+1),g=e.getX(u+2);i.fromBufferAttribute(t,p),s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,g),c.subVectors(r,s),f.subVectors(i,s),c.cross(f),o.fromBufferAttribute(A,p),l.fromBufferAttribute(A,m),a.fromBufferAttribute(A,g),o.add(c),l.add(c),a.add(c),A.setXYZ(p,o.x,o.y,o.z),A.setXYZ(m,l.x,l.y,l.z),A.setXYZ(g,a.x,a.y,a.z)}else for(let u=0,h=t.count;u<h;u+=3)i.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),c.subVectors(r,s),f.subVectors(i,s),c.cross(f),A.setXYZ(u+0,c.x,c.y,c.z),A.setXYZ(u+1,c.x,c.y,c.z),A.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),A.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,A=e.count;t<A;t++)AA.fromBufferAttribute(e,t),AA.normalize(),e.setXYZ(t,AA.x,AA.y,AA.z)}toNonIndexed(){function e(o,l){let a=o.array,c=o.itemSize,f=o.normalized,u=new a.constructor(l.length*c),h=0,p=0;for(let m=0,g=l.length;m<g;m++){o.isInterleavedBufferAttribute?h=l[m]*o.data.stride+o.offset:h=l[m]*c;for(let d=0;d<c;d++)u[p++]=a[h++]}return new qt(u,c,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,A=this.index.array,i=this.attributes;for(let o in i){let l=i[o],a=e(l,A);t.setAttribute(o,a)}let s=this.morphAttributes;for(let o in s){let l=[],a=s[o];for(let c=0,f=a.length;c<f;c++){let u=a[c],h=e(u,A);l.push(h)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let a=r[o];t.addGroup(a.start,a.count,a.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let a in l)l[a]!==void 0&&(e[a]=l[a]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let A=this.attributes;for(let l in A){let a=A[l];e.data.attributes[l]=a.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let a=this.morphAttributes[l],c=[];for(let f=0,u=a.length;f<u;f++){let h=a[f];c.push(h.toJSON(e.data))}c.length>0&&(i[l]=c,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let A=e.index;A!==null&&this.setIndex(A.clone());let i=e.attributes;for(let a in i){let c=i[a];this.setAttribute(a,c.clone(t))}let s=e.morphAttributes;for(let a in s){let c=[],f=s[a];for(let u=0,h=f.length;u<h;u++)c.push(f[u].clone(t));this.morphAttributes[a]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let a=0,c=r.length;a<c;a++){let f=r[a];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Af=new Wt,li=new Hs,Wr=new un,nf=new k,Yr=new k,Jr=new k,kr=new k,dl=new k,Hr=new k,sf=new k,qr=new k,kt=class extends dA{constructor(e=new Jt,t=new NA){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,A=Object.keys(t);if(A.length>0){let i=t[A[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let A=this.geometry,i=A.attributes.position,s=A.morphAttributes.position,r=A.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){Hr.set(0,0,0);for(let l=0,a=s.length;l<a;l++){let c=o[l],f=s[l];c!==0&&(dl.fromBufferAttribute(f,e),r?Hr.addScaledVector(dl,c):Hr.addScaledVector(dl.sub(t),c))}t.add(Hr)}return t}raycast(e,t){let A=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(A.boundingSphere===null&&A.computeBoundingSphere(),Wr.copy(A.boundingSphere),Wr.applyMatrix4(s),li.copy(e.ray).recast(e.near),!(Wr.containsPoint(li.origin)===!1&&(li.intersectSphere(Wr,nf)===null||li.origin.distanceToSquared(nf)>(e.far-e.near)**2))&&(Af.copy(s).invert(),li.copy(e.ray).applyMatrix4(Af),!(A.boundingBox!==null&&li.intersectsBox(A.boundingBox)===!1)&&this._computeIntersections(e,t,li)))}_computeIntersections(e,t,A){let i,s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,a=s.attributes.uv,c=s.attributes.uv1,f=s.attributes.normal,u=s.groups,h=s.drawRange;if(o!==null)if(Array.isArray(r))for(let p=0,m=u.length;p<m;p++){let g=u[p],d=r[g.materialIndex],b=Math.max(g.start,h.start),y=Math.min(o.count,Math.min(g.start+g.count,h.start+h.count));for(let w=b,P=y;w<P;w+=3){let B=o.getX(w),V=o.getX(w+1),H=o.getX(w+2);i=Gr(this,d,e,A,a,c,f,B,V,H),i&&(i.faceIndex=Math.floor(w/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,h.start),m=Math.min(o.count,h.start+h.count);for(let g=p,d=m;g<d;g+=3){let b=o.getX(g),y=o.getX(g+1),w=o.getX(g+2);i=Gr(this,r,e,A,a,c,f,b,y,w),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let p=0,m=u.length;p<m;p++){let g=u[p],d=r[g.materialIndex],b=Math.max(g.start,h.start),y=Math.min(l.count,Math.min(g.start+g.count,h.start+h.count));for(let w=b,P=y;w<P;w+=3){let B=w,V=w+1,H=w+2;i=Gr(this,d,e,A,a,c,f,B,V,H),i&&(i.faceIndex=Math.floor(w/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,h.start),m=Math.min(l.count,h.start+h.count);for(let g=p,d=m;g<d;g+=3){let b=g,y=g+1,w=g+2;i=Gr(this,r,e,A,a,c,f,b,y,w),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function $h(n,e,t,A,i,s,r,o){let l;if(e.side===xA?l=A.intersectTriangle(r,s,i,!0,o):l=A.intersectTriangle(i,s,r,e.side===bn,o),l===null)return null;qr.copy(o),qr.applyMatrix4(n.matrixWorld);let a=t.ray.origin.distanceTo(qr);return a<t.near||a>t.far?null:{distance:a,point:qr.clone(),object:n}}function Gr(n,e,t,A,i,s,r,o,l,a){n.getVertexPosition(o,Yr),n.getVertexPosition(l,Jr),n.getVertexPosition(a,kr);let c=$h(n,e,t,A,Yr,Jr,kr,sf);if(c){let f=new k;Wn.getBarycoord(sf,Yr,Jr,kr,f),i&&(c.uv=Wn.getInterpolatedAttribute(i,o,l,a,f,new Ne)),s&&(c.uv1=Wn.getInterpolatedAttribute(s,o,l,a,f,new Ne)),r&&(c.normal=Wn.getInterpolatedAttribute(r,o,l,a,f,new k),c.normal.dot(A.direction)>0&&c.normal.multiplyScalar(-1));let u={a:o,b:l,c:a,normal:new k,materialIndex:0};Wn.getNormal(Yr,Jr,kr,u.normal),c.face=u,c.barycoord=f}return c}var hn=class n extends Jt{constructor(e=1,t=1,A=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:A,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let l=[],a=[],c=[],f=[],u=0,h=0;p("z","y","x",-1,-1,A,t,e,r,s,0),p("z","y","x",1,-1,A,t,-e,r,s,1),p("x","z","y",1,1,e,A,t,i,r,2),p("x","z","y",1,-1,e,A,-t,i,r,3),p("x","y","z",1,-1,e,t,A,i,s,4),p("x","y","z",-1,-1,e,t,-A,i,s,5),this.setIndex(l),this.setAttribute("position",new St(a,3)),this.setAttribute("normal",new St(c,3)),this.setAttribute("uv",new St(f,2));function p(m,g,d,b,y,w,P,B,V,H,S){let I=w/V,O=P/H,ne=w/2,ae=P/2,le=B/2,de=V+1,ge=H+1,Fe=0,ue=0,Ve=new k;for(let He=0;He<ge;He++){let tt=He*O-ae;for(let pt=0;pt<de;pt++){let It=pt*I-ne;Ve[m]=It*b,Ve[g]=tt*y,Ve[d]=le,a.push(Ve.x,Ve.y,Ve.z),Ve[m]=0,Ve[g]=0,Ve[d]=B>0?1:-1,c.push(Ve.x,Ve.y,Ve.z),f.push(pt/V),f.push(1-He/H),Fe+=1}}for(let He=0;He<H;He++)for(let tt=0;tt<V;tt++){let pt=u+tt+de*He,It=u+tt+de*(He+1),Mt=u+(tt+1)+de*(He+1),Et=u+(tt+1)+de*He;l.push(pt,It,Et),l.push(It,Mt,Et),ue+=6}o.addGroup(h,ue,S),h+=ue,u+=Fe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function bi(n){let e={};for(let t in n){e[t]={};for(let A in n[t]){let i=n[t][A];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][A]=null):e[t][A]=i.clone():Array.isArray(i)?e[t][A]=i.slice():e[t][A]=i}}return e}function pA(n){let e={};for(let t=0;t<n.length;t++){let A=bi(n[t]);for(let i in A)e[i]=A[i]}return e}function ed(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Zl(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:zt.workingColorSpace}var yr={clone:bi,merge:pA},td=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ad=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$t=class extends kn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=td,this.fragmentShader=Ad,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bi(e.uniforms),this.uniformsGroups=ed(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let A={};for(let i in this.extensions)this.extensions[i]===!0&&(A[i]=!0);return Object.keys(A).length>0&&(t.extensions=A),t}},Zs=class extends dA{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},On=new k,rf=new Ne,of=new Ne,hA=class extends Zs{constructor(e=50,t=1,A=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=A,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=is*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Us*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return is*2*Math.atan(Math.tan(Us*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,A){On.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(On.x,On.y).multiplyScalar(-e/On.z),On.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),A.set(On.x,On.y).multiplyScalar(-e/On.z)}getViewSize(e,t){return this.getViewBounds(e,rf,of),t.subVectors(of,rf)}setViewOffset(e,t,A,i,s,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=A,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Us*.5*this.fov)/this.zoom,A=2*t,i=this.aspect*A,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,a=r.fullHeight;s+=r.offsetX*i/l,t-=r.offsetY*A/a,i*=r.width/l,A*=r.height/a}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-A,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_i=-90,$i=1,fo=class extends dA{constructor(e,t,A){super(),this.type="CubeCamera",this.renderTarget=A,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new hA(_i,$i,e,t);i.layers=this.layers,this.add(i);let s=new hA(_i,$i,e,t);s.layers=this.layers,this.add(s);let r=new hA(_i,$i,e,t);r.layers=this.layers,this.add(r);let o=new hA(_i,$i,e,t);o.layers=this.layers,this.add(o);let l=new hA(_i,$i,e,t);l.layers=this.layers,this.add(l);let a=new hA(_i,$i,e,t);a.layers=this.layers,this.add(a)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[A,i,s,r,o,l]=t;for(let a of t)this.remove(a);if(e===sn)A.up.set(0,1,0),A.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ys)A.up.set(0,-1,0),A.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let a of t)this.add(a),a.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:A,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,r,o,l,a,c]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=A.texture.generateMipmaps;A.texture.generateMipmaps=!1,e.setRenderTarget(A,0,i),e.render(t,s),e.setRenderTarget(A,1,i),e.render(t,r),e.setRenderTarget(A,2,i),e.render(t,o),e.setRenderTarget(A,3,i),e.render(t,l),e.setRenderTarget(A,4,i),e.render(t,a),A.texture.generateMipmaps=m,e.setRenderTarget(A,5,i),e.render(t,c),e.setRenderTarget(f,u,h),e.xr.enabled=p,A.texture.needsPMREMUpdate=!0}},Ks=class extends TA{constructor(e=[],t=xi,A,i,s,r,o,l,a,c){super(e,t,A,i,s,r,o,l,a,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},uo=class extends FA{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let A={width:e,height:e,depth:1},i=[A,A,A,A,A,A];this.texture=new Ks(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let A={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new hn(5,5,5),s=new $t({name:"CubemapFromEquirect",uniforms:bi(A.uniforms),vertexShader:A.vertexShader,fragmentShader:A.fragmentShader,side:xA,blending:on});s.uniforms.tEquirect.value=t;let r=new kt(i,s),o=t.minFilter;return t.minFilter===Kn&&(t.minFilter=BA),new fo(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,A=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,A,i);e.setRenderTarget(s)}},xn=class extends dA{constructor(){super(),this.isGroup=!0,this.type="Group"}},nd={type:"move"},as=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let A of e.hand.values())this._getHandJoint(t,A)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,A){let i=null,s=null,r=null,o=this._targetRay,l=this._grip,a=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(a&&e.hand){r=!0;for(let m of e.hand.values()){let g=t.getJointPose(m,A),d=this._getHandJoint(a,m);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let c=a.joints["index-finger-tip"],f=a.joints["thumb-tip"],u=c.position.distanceTo(f.position),h=.02,p=.005;a.inputState.pinching&&u>h+p?(a.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!a.inputState.pinching&&u<=h-p&&(a.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,A),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,A),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(nd)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),a!==null&&(a.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let A=new xn;A.matrixAutoUpdate=!1,A.visible=!1,e.joints[t.jointName]=A,e.add(A)}return e.joints[t.jointName]}};var Hn=class extends dA{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},js=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=oo,this.updateRanges=[],this.version=0,this.uuid=fn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,A){e*=this.stride,A*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[A+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),A=new this.constructor(t,this.stride);return A.setUsage(this.usage),A}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},vA=new k,GA=class n{constructor(e,t,A,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=A,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,A=this.data.count;t<A;t++)vA.fromBufferAttribute(this,t),vA.applyMatrix4(e),this.setXYZ(t,vA.x,vA.y,vA.z);return this}applyNormalMatrix(e){for(let t=0,A=this.count;t<A;t++)vA.fromBufferAttribute(this,t),vA.applyNormalMatrix(e),this.setXYZ(t,vA.x,vA.y,vA.z);return this}transformDirection(e){for(let t=0,A=this.count;t<A;t++)vA.fromBufferAttribute(this,t),vA.transformDirection(e),this.setXYZ(t,vA.x,vA.y,vA.z);return this}getComponent(e,t){let A=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(A=nn(A,this.array)),A}setComponent(e,t,A){return this.normalized&&(A=Ut(A,this.array)),this.data.array[e*this.data.stride+this.offset+t]=A,this}setX(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=nn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=nn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=nn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=nn(t,this.array)),t}setXY(e,t,A){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ut(t,this.array),A=Ut(A,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=A,this}setXYZ(e,t,A,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ut(t,this.array),A=Ut(A,this.array),i=Ut(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=A,this.data.array[e+2]=i,this}setXYZW(e,t,A,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ut(t,this.array),A=Ut(A,this.array),i=Ut(i,this.array),s=Ut(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=A,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let A=0;A<this.count;A++){let i=A*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new qt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let A=0;A<this.count;A++){let i=A*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var gl=new k,id=new k,sd=new Pt,cn=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,A,i){return this.normal.set(e,t,A),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,A){let i=gl.subVectors(A,t).cross(id.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let A=e.delta(gl),i=this.normal.dot(A);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(A,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),A=this.distanceToPoint(e.end);return t<0&&A>0||A<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let A=t||sd.getNormalMatrix(e),i=this.coplanarPoint(gl).applyMatrix4(e),s=this.normal.applyMatrix3(A).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ci=new un,rd=new Ne(.5,.5),Zr=new k,ls=class{constructor(e=new cn,t=new cn,A=new cn,i=new cn,s=new cn,r=new cn){this.planes=[e,t,A,i,s,r]}set(e,t,A,i,s,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(A),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(e){let t=this.planes;for(let A=0;A<6;A++)t[A].copy(e.planes[A]);return this}setFromProjectionMatrix(e,t=sn,A=!1){let i=this.planes,s=e.elements,r=s[0],o=s[1],l=s[2],a=s[3],c=s[4],f=s[5],u=s[6],h=s[7],p=s[8],m=s[9],g=s[10],d=s[11],b=s[12],y=s[13],w=s[14],P=s[15];if(i[0].setComponents(a-r,h-c,d-p,P-b).normalize(),i[1].setComponents(a+r,h+c,d+p,P+b).normalize(),i[2].setComponents(a+o,h+f,d+m,P+y).normalize(),i[3].setComponents(a-o,h-f,d-m,P-y).normalize(),A)i[4].setComponents(l,u,g,w).normalize(),i[5].setComponents(a-l,h-u,d-g,P-w).normalize();else if(i[4].setComponents(a-l,h-u,d-g,P-w).normalize(),t===sn)i[5].setComponents(a+l,h+u,d+g,P+w).normalize();else if(t===Ys)i[5].setComponents(l,u,g,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ci.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ci.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ci)}intersectsSprite(e){ci.center.set(0,0,0);let t=rd.distanceTo(e.center);return ci.radius=.7071067811865476+t,ci.applyMatrix4(e.matrixWorld),this.intersectsSphere(ci)}intersectsSphere(e){let t=this.planes,A=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(A)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let A=0;A<6;A++){let i=t[A];if(Zr.x=i.normal.x>0?e.max.x:e.min.x,Zr.y=i.normal.y>0?e.max.y:e.min.y,Zr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Zr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let A=0;A<6;A++)if(t[A].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Cn=class extends TA{constructor(e,t,A,i,s,r,o,l,a){super(e,t,A,i,s,r,o,l,a),this.isCanvasTexture=!0,this.needsUpdate=!0}},pi=class extends TA{constructor(e,t,A=jn,i,s,r,o=qA,l=qA,a,c=ns,f=1){if(c!==ns&&c!==ms)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,i,s,r,o,l,c,A,a),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},_s=class extends TA{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var mi=class n extends Jt{constructor(e=1,t=1,A=1,i=32,s=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:A,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l};let a=this;i=Math.floor(i),s=Math.floor(s);let c=[],f=[],u=[],h=[],p=0,m=[],g=A/2,d=0;b(),r===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(c),this.setAttribute("position",new St(f,3)),this.setAttribute("normal",new St(u,3)),this.setAttribute("uv",new St(h,2));function b(){let w=new k,P=new k,B=0,V=(t-e)/A;for(let H=0;H<=s;H++){let S=[],I=H/s,O=I*(t-e)+e;for(let ne=0;ne<=i;ne++){let ae=ne/i,le=ae*l+o,de=Math.sin(le),ge=Math.cos(le);P.x=O*de,P.y=-I*A+g,P.z=O*ge,f.push(P.x,P.y,P.z),w.set(de,V,ge).normalize(),u.push(w.x,w.y,w.z),h.push(ae,1-I),S.push(p++)}m.push(S)}for(let H=0;H<i;H++)for(let S=0;S<s;S++){let I=m[S][H],O=m[S+1][H],ne=m[S+1][H+1],ae=m[S][H+1];(e>0||S!==0)&&(c.push(I,O,ae),B+=3),(t>0||S!==s-1)&&(c.push(O,ne,ae),B+=3)}a.addGroup(d,B,0),d+=B}function y(w){let P=p,B=new Ne,V=new k,H=0,S=w===!0?e:t,I=w===!0?1:-1;for(let ne=1;ne<=i;ne++)f.push(0,g*I,0),u.push(0,I,0),h.push(.5,.5),p++;let O=p;for(let ne=0;ne<=i;ne++){let le=ne/i*l+o,de=Math.cos(le),ge=Math.sin(le);V.x=S*ge,V.y=g*I,V.z=S*de,f.push(V.x,V.y,V.z),u.push(0,I,0),B.x=de*.5+.5,B.y=ge*.5*I+.5,h.push(B.x,B.y),p++}for(let ne=0;ne<i;ne++){let ae=P+ne,le=O+ne;w===!0?c.push(le,le+1,ae):c.push(le+1,le,ae),H+=3}a.addGroup(d,H,w===!0?1:2),d+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ho=class n extends Jt{constructor(e=[],t=[],A=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:A,detail:i};let s=[],r=[];o(i),a(A),c(),this.setAttribute("position",new St(s,3)),this.setAttribute("normal",new St(s.slice(),3)),this.setAttribute("uv",new St(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let y=new k,w=new k,P=new k;for(let B=0;B<t.length;B+=3)h(t[B+0],y),h(t[B+1],w),h(t[B+2],P),l(y,w,P,b)}function l(b,y,w,P){let B=P+1,V=[];for(let H=0;H<=B;H++){V[H]=[];let S=b.clone().lerp(w,H/B),I=y.clone().lerp(w,H/B),O=B-H;for(let ne=0;ne<=O;ne++)ne===0&&H===B?V[H][ne]=S:V[H][ne]=S.clone().lerp(I,ne/O)}for(let H=0;H<B;H++)for(let S=0;S<2*(B-H)-1;S++){let I=Math.floor(S/2);S%2===0?(u(V[H][I+1]),u(V[H+1][I]),u(V[H][I])):(u(V[H][I+1]),u(V[H+1][I+1]),u(V[H+1][I]))}}function a(b){let y=new k;for(let w=0;w<s.length;w+=3)y.x=s[w+0],y.y=s[w+1],y.z=s[w+2],y.normalize().multiplyScalar(b),s[w+0]=y.x,s[w+1]=y.y,s[w+2]=y.z}function c(){let b=new k;for(let y=0;y<s.length;y+=3){b.x=s[y+0],b.y=s[y+1],b.z=s[y+2];let w=g(b)/2/Math.PI+.5,P=d(b)/Math.PI+.5;r.push(w,1-P)}p(),f()}function f(){for(let b=0;b<r.length;b+=6){let y=r[b+0],w=r[b+2],P=r[b+4],B=Math.max(y,w,P),V=Math.min(y,w,P);B>.9&&V<.1&&(y<.2&&(r[b+0]+=1),w<.2&&(r[b+2]+=1),P<.2&&(r[b+4]+=1))}}function u(b){s.push(b.x,b.y,b.z)}function h(b,y){let w=b*3;y.x=e[w+0],y.y=e[w+1],y.z=e[w+2]}function p(){let b=new k,y=new k,w=new k,P=new k,B=new Ne,V=new Ne,H=new Ne;for(let S=0,I=0;S<s.length;S+=9,I+=6){b.set(s[S+0],s[S+1],s[S+2]),y.set(s[S+3],s[S+4],s[S+5]),w.set(s[S+6],s[S+7],s[S+8]),B.set(r[I+0],r[I+1]),V.set(r[I+2],r[I+3]),H.set(r[I+4],r[I+5]),P.copy(b).add(y).add(w).divideScalar(3);let O=g(P);m(B,I+0,b,O),m(V,I+2,y,O),m(H,I+4,w,O)}}function m(b,y,w,P){P<0&&b.x===1&&(r[y]=b.x-1),w.x===0&&w.z===0&&(r[y]=P/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function d(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},cs=class n extends ho{constructor(e=1,t=0){let A=(1+Math.sqrt(5))/2,i=1/A,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-A,0,-i,A,0,i,-A,0,i,A,-i,-A,0,-i,A,0,i,-A,0,i,A,0,-A,0,-i,A,0,-i,-A,0,i,A,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var XA=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let A=this.getUtoTmapping(e);return this.getPoint(A,t)}getPoints(e=5){let t=[];for(let A=0;A<=e;A++)t.push(this.getPoint(A/e));return t}getSpacedPoints(e=5){let t=[];for(let A=0;A<=e;A++)t.push(this.getPointAt(A/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],A,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)A=this.getPoint(r/e),s+=A.distanceTo(i),t.push(s),i=A;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let A=this.getLengths(),i=0,s=A.length,r;t?r=t:r=e*A[s-1];let o=0,l=s-1,a;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),a=A[i]-r,a<0)o=i+1;else if(a>0)l=i-1;else{l=i;break}if(i=l,A[i]===r)return i/(s-1);let c=A[i],u=A[i+1]-c,h=(r-c)/u;return(i+h)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let r=this.getPoint(i),o=this.getPoint(s),l=t||(r.isVector2?new Ne:new k);return l.copy(o).sub(r).normalize(),l}getTangentAt(e,t){let A=this.getUtoTmapping(e);return this.getTangent(A,t)}computeFrenetFrames(e,t=!1){let A=new k,i=[],s=[],r=[],o=new k,l=new Wt;for(let h=0;h<=e;h++){let p=h/e;i[h]=this.getTangentAt(p,new k)}s[0]=new k,r[0]=new k;let a=Number.MAX_VALUE,c=Math.abs(i[0].x),f=Math.abs(i[0].y),u=Math.abs(i[0].z);c<=a&&(a=c,A.set(1,0,0)),f<=a&&(a=f,A.set(0,1,0)),u<=a&&A.set(0,0,1),o.crossVectors(i[0],A).normalize(),s[0].crossVectors(i[0],o),r[0].crossVectors(i[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),r[h]=r[h-1].clone(),o.crossVectors(i[h-1],i[h]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(xt(i[h-1].dot(i[h]),-1,1));s[h].applyMatrix4(l.makeRotationAxis(o,p))}r[h].crossVectors(i[h],s[h])}if(t===!0){let h=Math.acos(xt(s[0].dot(s[e]),-1,1));h/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(h=-h);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(i[p],h*p)),r[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},fs=class extends XA{constructor(e=0,t=0,A=1,i=1,s=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=A,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ne){let A=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(r?s=0:s=i),this.aClockwise===!0&&!r&&(s===i?s=-i:s=s-i);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),a=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,h=a-this.aY;l=u*c-h*f+this.aX,a=u*f+h*c+this.aY}return A.set(l,a)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},go=class extends fs{constructor(e,t,A,i,s,r){super(e,t,A,A,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}};function Kl(){let n=0,e=0,t=0,A=0;function i(s,r,o,l){n=s,e=o,t=-3*s+3*r-2*o-l,A=2*s-2*r+o+l}return{initCatmullRom:function(s,r,o,l,a){i(r,o,a*(o-s),a*(l-r))},initNonuniformCatmullRom:function(s,r,o,l,a,c,f){let u=(r-s)/a-(o-s)/(a+c)+(o-r)/c,h=(o-r)/c-(l-r)/(c+f)+(l-o)/f;u*=c,h*=c,i(r,o,u,h)},calc:function(s){let r=s*s,o=r*s;return n+e*s+t*r+A*o}}}var Kr=new k,pl=new Kl,ml=new Kl,Ml=new Kl,ZA=class extends XA{constructor(e=[],t=!1,A="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=A,this.tension=i}getPoint(e,t=new k){let A=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let a,c;this.closed||o>0?a=i[(o-1)%s]:(Kr.subVectors(i[0],i[1]).add(i[0]),a=Kr);let f=i[o%s],u=i[(o+1)%s];if(this.closed||o+2<s?c=i[(o+2)%s]:(Kr.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=Kr),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,p=Math.pow(a.distanceToSquared(f),h),m=Math.pow(f.distanceToSquared(u),h),g=Math.pow(u.distanceToSquared(c),h);m<1e-4&&(m=1),p<1e-4&&(p=m),g<1e-4&&(g=m),pl.initNonuniformCatmullRom(a.x,f.x,u.x,c.x,p,m,g),ml.initNonuniformCatmullRom(a.y,f.y,u.y,c.y,p,m,g),Ml.initNonuniformCatmullRom(a.z,f.z,u.z,c.z,p,m,g)}else this.curveType==="catmullrom"&&(pl.initCatmullRom(a.x,f.x,u.x,c.x,this.tension),ml.initCatmullRom(a.y,f.y,u.y,c.y,this.tension),Ml.initCatmullRom(a.z,f.z,u.z,c.z,this.tension));return A.set(pl.calc(l),ml.calc(l),Ml.calc(l)),A}copy(e){super.copy(e),this.points=[];for(let t=0,A=e.points.length;t<A;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,A=this.points.length;t<A;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,A=e.points.length;t<A;t++){let i=e.points[t];this.points.push(new k().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function af(n,e,t,A,i){let s=(A-e)*.5,r=(i-t)*.5,o=n*n,l=n*o;return(2*t-2*A+s+r)*l+(-3*t+3*A-2*s-r)*o+s*n+t}function od(n,e){let t=1-n;return t*t*e}function ad(n,e){return 2*(1-n)*n*e}function ld(n,e){return n*n*e}function Xs(n,e,t,A){return od(n,e)+ad(n,t)+ld(n,A)}function cd(n,e){let t=1-n;return t*t*t*e}function fd(n,e){let t=1-n;return 3*t*t*n*e}function ud(n,e){return 3*(1-n)*n*n*e}function hd(n,e){return n*n*n*e}function Vs(n,e,t,A,i){return cd(n,e)+fd(n,t)+ud(n,A)+hd(n,i)}var $s=class extends XA{constructor(e=new Ne,t=new Ne,A=new Ne,i=new Ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=A,this.v3=i}getPoint(e,t=new Ne){let A=t,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return A.set(Vs(e,i.x,s.x,r.x,o.x),Vs(e,i.y,s.y,r.y,o.y)),A}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},po=class extends XA{constructor(e=new k,t=new k,A=new k,i=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=A,this.v3=i}getPoint(e,t=new k){let A=t,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return A.set(Vs(e,i.x,s.x,r.x,o.x),Vs(e,i.y,s.y,r.y,o.y),Vs(e,i.z,s.z,r.z,o.z)),A}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},er=class extends XA{constructor(e=new Ne,t=new Ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ne){let A=t;return e===1?A.copy(this.v2):(A.copy(this.v2).sub(this.v1),A.multiplyScalar(e).add(this.v1)),A}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mo=class extends XA{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let A=t;return e===1?A.copy(this.v2):(A.copy(this.v2).sub(this.v1),A.multiplyScalar(e).add(this.v1)),A}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tr=class extends XA{constructor(e=new Ne,t=new Ne,A=new Ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=A}getPoint(e,t=new Ne){let A=t,i=this.v0,s=this.v1,r=this.v2;return A.set(Xs(e,i.x,s.x,r.x),Xs(e,i.y,s.y,r.y)),A}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ar=class extends XA{constructor(e=new k,t=new k,A=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=A}getPoint(e,t=new k){let A=t,i=this.v0,s=this.v1,r=this.v2;return A.set(Xs(e,i.x,s.x,r.x),Xs(e,i.y,s.y,r.y),Xs(e,i.z,s.z,r.z)),A}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nr=class extends XA{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ne){let A=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),o=s-r,l=i[r===0?r:r-1],a=i[r],c=i[r>i.length-2?i.length-1:r+1],f=i[r>i.length-3?i.length-1:r+2];return A.set(af(o,l.x,a.x,c.x,f.x),af(o,l.y,a.y,c.y,f.y)),A}copy(e){super.copy(e),this.points=[];for(let t=0,A=e.points.length;t<A;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,A=this.points.length;t<A;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,A=e.points.length;t<A;t++){let i=e.points[t];this.points.push(new Ne().fromArray(i))}return this}},Mo=Object.freeze({__proto__:null,ArcCurve:go,CatmullRomCurve3:ZA,CubicBezierCurve:$s,CubicBezierCurve3:po,EllipseCurve:fs,LineCurve:er,LineCurve3:mo,QuadraticBezierCurve:tr,QuadraticBezierCurve3:Ar,SplineCurve:nr}),wo=class extends XA{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let A=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Mo[A](t,e))}return this}getPoint(e,t){let A=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=A){let r=i[s]-A,o=this.curves[s],l=o.getLength(),a=l===0?0:1-r/l;return o.getPointAt(a,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let A=0,i=this.curves.length;A<i;A++)t+=this.curves[A].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let A=0;A<=e;A++)t.push(this.getPoint(A/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],A;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],o=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,l=r.getPoints(o);for(let a=0;a<l.length;a++){let c=l[a];A&&A.equals(c)||(t.push(c),A=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,A=e.curves.length;t<A;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,A=this.curves.length;t<A;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,A=e.curves.length;t<A;t++){let i=e.curves[t];this.curves.push(new Mo[i.type]().fromJSON(i))}return this}},ir=class extends wo{constructor(e){super(),this.type="Path",this.currentPoint=new Ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,A=e.length;t<A;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let A=new er(this.currentPoint.clone(),new Ne(e,t));return this.curves.push(A),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,A,i){let s=new tr(this.currentPoint.clone(),new Ne(e,t),new Ne(A,i));return this.curves.push(s),this.currentPoint.set(A,i),this}bezierCurveTo(e,t,A,i,s,r){let o=new $s(this.currentPoint.clone(),new Ne(e,t),new Ne(A,i),new Ne(s,r));return this.curves.push(o),this.currentPoint.set(s,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),A=new nr(t);return this.curves.push(A),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,A,i,s,r){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,A,i,s,r),this}absarc(e,t,A,i,s,r){return this.absellipse(e,t,A,A,i,s,r),this}ellipse(e,t,A,i,s,r,o,l){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+a,t+c,A,i,s,r,o,l),this}absellipse(e,t,A,i,s,r,o,l){let a=new fs(e,t,A,i,s,r,o,l);if(this.curves.length>0){let f=a.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(a);let c=a.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Kt=class extends ir{constructor(e){super(e),this.uuid=fn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let A=0,i=this.holes.length;A<i;A++)t[A]=this.holes[A].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,A=e.holes.length;t<A;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,A=this.holes.length;t<A;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,A=e.holes.length;t<A;t++){let i=e.holes[t];this.holes.push(new ir().fromJSON(i))}return this}};function dd(n,e,t=2){let A=e&&e.length,i=A?e[0]*t:n.length,s=au(n,0,i,t,!0),r=[];if(!s||s.next===s.prev)return r;let o,l,a;if(A&&(s=wd(n,e,s,t)),n.length>80*t){o=1/0,l=1/0;let c=-1/0,f=-1/0;for(let u=t;u<i;u+=t){let h=n[u],p=n[u+1];h<o&&(o=h),p<l&&(l=p),h>c&&(c=h),p>f&&(f=p)}a=Math.max(c-o,f-l),a=a!==0?32767/a:0}return sr(s,r,t,o,l,a,0),r}function au(n,e,t,A,i){let s;if(i===Bd(n,e,t,A)>0)for(let r=e;r<t;r+=A)s=lf(r/A|0,n[r],n[r+1],s);else for(let r=t-A;r>=e;r-=A)s=lf(r/A|0,n[r],n[r+1],s);return s&&us(s,s.next)&&(or(s),s=s.next),s}function Mi(n,e){if(!n)return n;e||(e=n);let t=n,A;do if(A=!1,!t.steiner&&(us(t,t.next)||Zt(t.prev,t,t.next)===0)){if(or(t),t=e=t.prev,t===t.next)break;A=!0}else t=t.next;while(A||t!==e);return e}function sr(n,e,t,A,i,s,r){if(!n)return;!r&&s&&xd(n,A,i,s);let o=n;for(;n.prev!==n.next;){let l=n.prev,a=n.next;if(s?pd(n,A,i,s):gd(n)){e.push(l.i,n.i,a.i),or(n),n=a.next,o=a.next;continue}if(n=a,n===o){r?r===1?(n=md(Mi(n),e),sr(n,e,t,A,i,s,2)):r===2&&Md(n,e,t,A,i,s):sr(Mi(n),e,t,A,i,s,1);break}}}function gd(n){let e=n.prev,t=n,A=n.next;if(Zt(e,t,A)>=0)return!1;let i=e.x,s=t.x,r=A.x,o=e.y,l=t.y,a=A.y,c=Math.min(i,s,r),f=Math.min(o,l,a),u=Math.max(i,s,r),h=Math.max(o,l,a),p=A.next;for(;p!==e;){if(p.x>=c&&p.x<=u&&p.y>=f&&p.y<=h&&Ls(i,o,s,l,r,a,p.x,p.y)&&Zt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function pd(n,e,t,A){let i=n.prev,s=n,r=n.next;if(Zt(i,s,r)>=0)return!1;let o=i.x,l=s.x,a=r.x,c=i.y,f=s.y,u=r.y,h=Math.min(o,l,a),p=Math.min(c,f,u),m=Math.max(o,l,a),g=Math.max(c,f,u),d=Il(h,p,e,t,A),b=Il(m,g,e,t,A),y=n.prevZ,w=n.nextZ;for(;y&&y.z>=d&&w&&w.z<=b;){if(y.x>=h&&y.x<=m&&y.y>=p&&y.y<=g&&y!==i&&y!==r&&Ls(o,c,l,f,a,u,y.x,y.y)&&Zt(y.prev,y,y.next)>=0||(y=y.prevZ,w.x>=h&&w.x<=m&&w.y>=p&&w.y<=g&&w!==i&&w!==r&&Ls(o,c,l,f,a,u,w.x,w.y)&&Zt(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;y&&y.z>=d;){if(y.x>=h&&y.x<=m&&y.y>=p&&y.y<=g&&y!==i&&y!==r&&Ls(o,c,l,f,a,u,y.x,y.y)&&Zt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;w&&w.z<=b;){if(w.x>=h&&w.x<=m&&w.y>=p&&w.y<=g&&w!==i&&w!==r&&Ls(o,c,l,f,a,u,w.x,w.y)&&Zt(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function md(n,e){let t=n;do{let A=t.prev,i=t.next.next;!us(A,i)&&cu(A,t,t.next,i)&&rr(A,i)&&rr(i,A)&&(e.push(A.i,t.i,i.i),or(t),or(t.next),t=n=i),t=t.next}while(t!==n);return Mi(t)}function Md(n,e,t,A,i,s){let r=n;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&Sd(r,o)){let l=fu(r,o);r=Mi(r,r.next),l=Mi(l,l.next),sr(r,e,t,A,i,s,0),sr(l,e,t,A,i,s,0);return}o=o.next}r=r.next}while(r!==n)}function wd(n,e,t,A){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s]*A,l=s<r-1?e[s+1]*A:n.length,a=au(n,o,l,A,!1);a===a.next&&(a.steiner=!0),i.push(bd(a))}i.sort(Ed);for(let s=0;s<i.length;s++)t=Qd(i[s],t);return t}function Ed(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let A=(n.next.y-n.y)/(n.next.x-n.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=A-i}return t}function Qd(n,e){let t=vd(n,e);if(!t)return e;let A=fu(t,n);return Mi(A,A.next),Mi(t,t.next)}function vd(n,e){let t=e,A=n.x,i=n.y,s=-1/0,r;if(us(n,t))return t;do{if(us(n,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let f=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=A&&f>s&&(s=f,r=t.x<t.next.x?t:t.next,f===A))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,l=r.x,a=r.y,c=1/0;t=r;do{if(A>=t.x&&t.x>=l&&A!==t.x&&lu(i<a?A:s,i,l,a,i<a?s:A,i,t.x,t.y)){let f=Math.abs(i-t.y)/(A-t.x);rr(t,n)&&(f<c||f===c&&(t.x>r.x||t.x===r.x&&yd(r,t)))&&(r=t,c=f)}t=t.next}while(t!==o);return r}function yd(n,e){return Zt(n.prev,n,e.prev)<0&&Zt(e.next,n,n.next)<0}function xd(n,e,t,A){let i=n;do i.z===0&&(i.z=Il(i.x,i.y,e,t,A)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==n);i.prevZ.nextZ=null,i.prevZ=null,Id(i)}function Id(n){let e,t=1;do{let A=n,i;n=null;let s=null;for(e=0;A;){e++;let r=A,o=0;for(let a=0;a<t&&(o++,r=r.nextZ,!!r);a++);let l=t;for(;o>0||l>0&&r;)o!==0&&(l===0||!r||A.z<=r.z)?(i=A,A=A.nextZ,o--):(i=r,r=r.nextZ,l--),s?s.nextZ=i:n=i,i.prevZ=s,s=i;A=r}s.nextZ=null,t*=2}while(e>1);return n}function Il(n,e,t,A,i){return n=(n-t)*i|0,e=(e-A)*i|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function bd(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function lu(n,e,t,A,i,s,r,o){return(i-r)*(e-o)>=(n-r)*(s-o)&&(n-r)*(A-o)>=(t-r)*(e-o)&&(t-r)*(s-o)>=(i-r)*(A-o)}function Ls(n,e,t,A,i,s,r,o){return!(n===r&&e===o)&&lu(n,e,t,A,i,s,r,o)}function Sd(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Pd(n,e)&&(rr(n,e)&&rr(e,n)&&Cd(n,e)&&(Zt(n.prev,n,e.prev)||Zt(n,e.prev,e))||us(n,e)&&Zt(n.prev,n,n.next)>0&&Zt(e.prev,e,e.next)>0)}function Zt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function us(n,e){return n.x===e.x&&n.y===e.y}function cu(n,e,t,A){let i=_r(Zt(n,e,t)),s=_r(Zt(n,e,A)),r=_r(Zt(t,A,n)),o=_r(Zt(t,A,e));return!!(i!==s&&r!==o||i===0&&jr(n,t,e)||s===0&&jr(n,A,e)||r===0&&jr(t,n,A)||o===0&&jr(t,e,A))}function jr(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function _r(n){return n>0?1:n<0?-1:0}function Pd(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&cu(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function rr(n,e){return Zt(n.prev,n,n.next)<0?Zt(n,e,n.next)>=0&&Zt(n,n.prev,e)>=0:Zt(n,e,n.prev)<0||Zt(n,n.next,e)<0}function Cd(n,e){let t=n,A=!1,i=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(A=!A),t=t.next;while(t!==n);return A}function fu(n,e){let t=bl(n.i,n.x,n.y),A=bl(e.i,e.x,e.y),i=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=i,i.prev=t,A.next=t,t.prev=A,s.next=A,A.prev=s,A}function lf(n,e,t,A){let i=bl(n,e,t);return A?(i.next=A.next,i.prev=A,A.next.prev=i,A.next=i):(i.prev=i,i.next=i),i}function or(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function bl(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Bd(n,e,t,A){let i=0;for(let s=e,r=t-A;s<t;s+=A)i+=(n[r]-n[s])*(n[s+1]+n[r+1]),r=s;return i}var Sl=class{static triangulate(e,t,A=2){return dd(e,t,A)}},ui=class n{static area(e){let t=e.length,A=0;for(let i=t-1,s=0;s<t;i=s++)A+=e[i].x*e[s].y-e[s].x*e[i].y;return A*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let A=[],i=[],s=[];cf(e),ff(A,e);let r=e.length;t.forEach(cf);for(let l=0;l<t.length;l++)i.push(r),r+=t[l].length,ff(A,t[l]);let o=Sl.triangulate(A,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function cf(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function ff(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var nA=class n extends Jt{constructor(e=new Kt([new Ne(.5,.5),new Ne(-.5,.5),new Ne(-.5,-.5),new Ne(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let A=this,i=[],s=[];for(let o=0,l=e.length;o<l;o++){let a=e[o];r(a)}this.setAttribute("position",new St(i,3)),this.setAttribute("uv",new St(s,2)),this.computeVertexNormals();function r(o){let l=[],a=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:h-.1,m=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:Td,y,w=!1,P,B,V,H;d&&(y=d.getSpacedPoints(c),w=!0,u=!1,P=d.computeFrenetFrames(c,!1),B=new k,V=new k,H=new k),u||(g=0,h=0,p=0,m=0);let S=o.extractPoints(a),I=S.shape,O=S.holes;if(!ui.isClockWise(I)){I=I.reverse();for(let _=0,ie=O.length;_<ie;_++){let Z=O[_];ui.isClockWise(Z)&&(O[_]=Z.reverse())}}function ae(_){let Z=10000000000000001e-36,oe=_[0];for(let be=1;be<=_.length;be++){let Se=be%_.length,Ee=_[Se],qe=Ee.x-oe.x,ct=Ee.y-oe.y,D=qe*qe+ct*ct,E=Math.max(Math.abs(Ee.x),Math.abs(Ee.y),Math.abs(oe.x),Math.abs(oe.y)),te=Z*E*E;if(D<=te){_.splice(Se,1),be--;continue}oe=Ee}}ae(I),O.forEach(ae);let le=O.length,de=I;for(let _=0;_<le;_++){let ie=O[_];I=I.concat(ie)}function ge(_,ie,Z){return ie||console.error("THREE.ExtrudeGeometry: vec does not exist"),_.clone().addScaledVector(ie,Z)}let Fe=I.length;function ue(_,ie,Z){let oe,be,Se,Ee=_.x-ie.x,qe=_.y-ie.y,ct=Z.x-_.x,D=Z.y-_.y,E=Ee*Ee+qe*qe,te=Ee*D-qe*ct;if(Math.abs(te)>Number.EPSILON){let fe=Math.sqrt(E),Be=Math.sqrt(ct*ct+D*D),Qe=ie.x-qe/fe,it=ie.y+Ee/fe,Xe=Z.x-D/Be,Ke=Z.y+ct/Be,st=((Xe-Qe)*D-(Ke-it)*ct)/(Ee*D-qe*ct);oe=Qe+Ee*st-_.x,be=it+qe*st-_.y;let x=oe*oe+be*be;if(x<=2)return new Ne(oe,be);Se=Math.sqrt(x/2)}else{let fe=!1;Ee>Number.EPSILON?ct>Number.EPSILON&&(fe=!0):Ee<-Number.EPSILON?ct<-Number.EPSILON&&(fe=!0):Math.sign(qe)===Math.sign(D)&&(fe=!0),fe?(oe=-qe,be=Ee,Se=Math.sqrt(E)):(oe=Ee,be=qe,Se=Math.sqrt(E/2))}return new Ne(oe/Se,be/Se)}let Ve=[];for(let _=0,ie=de.length,Z=ie-1,oe=_+1;_<ie;_++,Z++,oe++)Z===ie&&(Z=0),oe===ie&&(oe=0),Ve[_]=ue(de[_],de[Z],de[oe]);let He=[],tt,pt=Ve.concat();for(let _=0,ie=le;_<ie;_++){let Z=O[_];tt=[];for(let oe=0,be=Z.length,Se=be-1,Ee=oe+1;oe<be;oe++,Se++,Ee++)Se===be&&(Se=0),Ee===be&&(Ee=0),tt[oe]=ue(Z[oe],Z[Se],Z[Ee]);He.push(tt),pt=pt.concat(tt)}let It;if(g===0)It=ui.triangulateShape(de,O);else{let _=[],ie=[];for(let Z=0;Z<g;Z++){let oe=Z/g,be=h*Math.cos(oe*Math.PI/2),Se=p*Math.sin(oe*Math.PI/2)+m;for(let Ee=0,qe=de.length;Ee<qe;Ee++){let ct=ge(de[Ee],Ve[Ee],Se);$e(ct.x,ct.y,-be),oe===0&&_.push(ct)}for(let Ee=0,qe=le;Ee<qe;Ee++){let ct=O[Ee];tt=He[Ee];let D=[];for(let E=0,te=ct.length;E<te;E++){let fe=ge(ct[E],tt[E],Se);$e(fe.x,fe.y,-be),oe===0&&D.push(fe)}oe===0&&ie.push(D)}}It=ui.triangulateShape(_,ie)}let Mt=It.length,Et=p+m;for(let _=0;_<Fe;_++){let ie=u?ge(I[_],pt[_],Et):I[_];w?(V.copy(P.normals[0]).multiplyScalar(ie.x),B.copy(P.binormals[0]).multiplyScalar(ie.y),H.copy(y[0]).add(V).add(B),$e(H.x,H.y,H.z)):$e(ie.x,ie.y,0)}for(let _=1;_<=c;_++)for(let ie=0;ie<Fe;ie++){let Z=u?ge(I[ie],pt[ie],Et):I[ie];w?(V.copy(P.normals[_]).multiplyScalar(Z.x),B.copy(P.binormals[_]).multiplyScalar(Z.y),H.copy(y[_]).add(V).add(B),$e(H.x,H.y,H.z)):$e(Z.x,Z.y,f/c*_)}for(let _=g-1;_>=0;_--){let ie=_/g,Z=h*Math.cos(ie*Math.PI/2),oe=p*Math.sin(ie*Math.PI/2)+m;for(let be=0,Se=de.length;be<Se;be++){let Ee=ge(de[be],Ve[be],oe);$e(Ee.x,Ee.y,f+Z)}for(let be=0,Se=O.length;be<Se;be++){let Ee=O[be];tt=He[be];for(let qe=0,ct=Ee.length;qe<ct;qe++){let D=ge(Ee[qe],tt[qe],oe);w?$e(D.x,D.y+y[c-1].y,y[c-1].x+Z):$e(D.x,D.y,f+Z)}}}we(),Ce();function we(){let _=i.length/3;if(u){let ie=0,Z=Fe*ie;for(let oe=0;oe<Mt;oe++){let be=It[oe];ot(be[2]+Z,be[1]+Z,be[0]+Z)}ie=c+g*2,Z=Fe*ie;for(let oe=0;oe<Mt;oe++){let be=It[oe];ot(be[0]+Z,be[1]+Z,be[2]+Z)}}else{for(let ie=0;ie<Mt;ie++){let Z=It[ie];ot(Z[2],Z[1],Z[0])}for(let ie=0;ie<Mt;ie++){let Z=It[ie];ot(Z[0]+Fe*c,Z[1]+Fe*c,Z[2]+Fe*c)}}A.addGroup(_,i.length/3-_,0)}function Ce(){let _=i.length/3,ie=0;Ge(de,ie),ie+=de.length;for(let Z=0,oe=O.length;Z<oe;Z++){let be=O[Z];Ge(be,ie),ie+=be.length}A.addGroup(_,i.length/3-_,1)}function Ge(_,ie){let Z=_.length;for(;--Z>=0;){let oe=Z,be=Z-1;be<0&&(be=_.length-1);for(let Se=0,Ee=c+g*2;Se<Ee;Se++){let qe=Fe*Se,ct=Fe*(Se+1),D=ie+oe+qe,E=ie+be+qe,te=ie+be+ct,fe=ie+oe+ct;Qt(D,E,te,fe)}}}function $e(_,ie,Z){l.push(_),l.push(ie),l.push(Z)}function ot(_,ie,Z){Ft(_),Ft(ie),Ft(Z);let oe=i.length/3,be=b.generateTopUV(A,i,oe-3,oe-2,oe-1);Y(be[0]),Y(be[1]),Y(be[2])}function Qt(_,ie,Z,oe){Ft(_),Ft(ie),Ft(oe),Ft(ie),Ft(Z),Ft(oe);let be=i.length/3,Se=b.generateSideWallUV(A,i,be-6,be-3,be-2,be-1);Y(Se[0]),Y(Se[1]),Y(Se[3]),Y(Se[1]),Y(Se[2]),Y(Se[3])}function Ft(_){i.push(l[_*3+0]),i.push(l[_*3+1]),i.push(l[_*3+2])}function Y(_){s.push(_.x),s.push(_.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,A=this.parameters.options;return Fd(t,A,e)}static fromJSON(e,t){let A=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];A.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Mo[i.type]().fromJSON(i)),new n(A,e.options)}},Td={generateTopUV:function(n,e,t,A,i){let s=e[t*3],r=e[t*3+1],o=e[A*3],l=e[A*3+1],a=e[i*3],c=e[i*3+1];return[new Ne(s,r),new Ne(o,l),new Ne(a,c)]},generateSideWallUV:function(n,e,t,A,i,s){let r=e[t*3],o=e[t*3+1],l=e[t*3+2],a=e[A*3],c=e[A*3+1],f=e[A*3+2],u=e[i*3],h=e[i*3+1],p=e[i*3+2],m=e[s*3],g=e[s*3+1],d=e[s*3+2];return Math.abs(o-c)<Math.abs(r-a)?[new Ne(r,1-l),new Ne(a,1-f),new Ne(u,1-p),new Ne(m,1-d)]:[new Ne(o,1-l),new Ne(c,1-f),new Ne(h,1-p),new Ne(g,1-d)]}};function Fd(n,e,t){if(t.shapes=[],Array.isArray(n))for(let A=0,i=n.length;A<i;A++){let s=n[A];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var hs=class n extends Jt{constructor(e=[new Ne(0,-.5),new Ne(.5,0),new Ne(0,.5)],t=12,A=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:A,phiLength:i},t=Math.floor(t),i=xt(i,0,Math.PI*2);let s=[],r=[],o=[],l=[],a=[],c=1/t,f=new k,u=new Ne,h=new k,p=new k,m=new k,g=0,d=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:g=e[b+1].x-e[b].x,d=e[b+1].y-e[b].y,h.x=d*1,h.y=-g,h.z=d*0,m.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case e.length-1:l.push(m.x,m.y,m.z);break;default:g=e[b+1].x-e[b].x,d=e[b+1].y-e[b].y,h.x=d*1,h.y=-g,h.z=d*0,p.copy(h),h.x+=m.x,h.y+=m.y,h.z+=m.z,h.normalize(),l.push(h.x,h.y,h.z),m.copy(p)}for(let b=0;b<=t;b++){let y=A+b*c*i,w=Math.sin(y),P=Math.cos(y);for(let B=0;B<=e.length-1;B++){f.x=e[B].x*w,f.y=e[B].y,f.z=e[B].x*P,r.push(f.x,f.y,f.z),u.x=b/t,u.y=B/(e.length-1),o.push(u.x,u.y);let V=l[3*B+0]*w,H=l[3*B+1],S=l[3*B+0]*P;a.push(V,H,S)}}for(let b=0;b<t;b++)for(let y=0;y<e.length-1;y++){let w=y+b*e.length,P=w,B=w+e.length,V=w+e.length+1,H=w+1;s.push(P,B,H),s.push(V,H,B)}this.setIndex(s),this.setAttribute("position",new St(r,3)),this.setAttribute("uv",new St(o,2)),this.setAttribute("normal",new St(a,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var VA=class n extends Jt{constructor(e=1,t=1,A=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:A,heightSegments:i};let s=e/2,r=t/2,o=Math.floor(A),l=Math.floor(i),a=o+1,c=l+1,f=e/o,u=t/l,h=[],p=[],m=[],g=[];for(let d=0;d<c;d++){let b=d*u-r;for(let y=0;y<a;y++){let w=y*f-s;p.push(w,-b,0),m.push(0,0,1),g.push(y/o),g.push(1-d/l)}}for(let d=0;d<l;d++)for(let b=0;b<o;b++){let y=b+a*d,w=b+a*(d+1),P=b+1+a*(d+1),B=b+1+a*d;h.push(y,w,B),h.push(w,P,B)}this.setIndex(h),this.setAttribute("position",new St(p,3)),this.setAttribute("normal",new St(m,3)),this.setAttribute("uv",new St(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var ar=class n extends Jt{constructor(e=1,t=32,A=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:A,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),A=Math.max(2,Math.floor(A));let l=Math.min(r+o,Math.PI),a=0,c=[],f=new k,u=new k,h=[],p=[],m=[],g=[];for(let d=0;d<=A;d++){let b=[],y=d/A,w=0;d===0&&r===0?w=.5/t:d===A&&l===Math.PI&&(w=-.5/t);for(let P=0;P<=t;P++){let B=P/t;f.x=-e*Math.cos(i+B*s)*Math.sin(r+y*o),f.y=e*Math.cos(r+y*o),f.z=e*Math.sin(i+B*s)*Math.sin(r+y*o),p.push(f.x,f.y,f.z),u.copy(f).normalize(),m.push(u.x,u.y,u.z),g.push(B+w,1-y),b.push(a++)}c.push(b)}for(let d=0;d<A;d++)for(let b=0;b<t;b++){let y=c[d][b+1],w=c[d][b],P=c[d+1][b],B=c[d+1][b+1];(d!==0||r>0)&&h.push(y,w,B),(d!==A-1||l<Math.PI)&&h.push(w,P,B)}this.setIndex(h),this.setAttribute("position",new St(p,3)),this.setAttribute("normal",new St(m,3)),this.setAttribute("uv",new St(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var wi=class n extends Jt{constructor(e=1,t=.4,A=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:A,tubularSegments:i,arc:s},A=Math.floor(A),i=Math.floor(i);let r=[],o=[],l=[],a=[],c=new k,f=new k,u=new k;for(let h=0;h<=A;h++)for(let p=0;p<=i;p++){let m=p/i*s,g=h/A*Math.PI*2;f.x=(e+t*Math.cos(g))*Math.cos(m),f.y=(e+t*Math.cos(g))*Math.sin(m),f.z=t*Math.sin(g),o.push(f.x,f.y,f.z),c.x=e*Math.cos(m),c.y=e*Math.sin(m),u.subVectors(f,c).normalize(),l.push(u.x,u.y,u.z),a.push(p/i),a.push(h/A)}for(let h=1;h<=A;h++)for(let p=1;p<=i;p++){let m=(i+1)*h+p-1,g=(i+1)*(h-1)+p-1,d=(i+1)*(h-1)+p,b=(i+1)*h+p;r.push(m,g,b),r.push(g,d,b)}this.setIndex(r),this.setAttribute("position",new St(o,3)),this.setAttribute("normal",new St(l,3)),this.setAttribute("uv",new St(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ei=class n extends Jt{constructor(e=new Ar(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,A=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:A,radialSegments:i,closed:s};let r=e.computeFrenetFrames(t,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let o=new k,l=new k,a=new Ne,c=new k,f=[],u=[],h=[],p=[];m(),this.setIndex(p),this.setAttribute("position",new St(f,3)),this.setAttribute("normal",new St(u,3)),this.setAttribute("uv",new St(h,2));function m(){for(let y=0;y<t;y++)g(y);g(s===!1?t:0),b(),d()}function g(y){c=e.getPointAt(y/t,c);let w=r.normals[y],P=r.binormals[y];for(let B=0;B<=i;B++){let V=B/i*Math.PI*2,H=Math.sin(V),S=-Math.cos(V);l.x=S*w.x+H*P.x,l.y=S*w.y+H*P.y,l.z=S*w.z+H*P.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=c.x+A*l.x,o.y=c.y+A*l.y,o.z=c.z+A*l.z,f.push(o.x,o.y,o.z)}}function d(){for(let y=1;y<=t;y++)for(let w=1;w<=i;w++){let P=(i+1)*(y-1)+(w-1),B=(i+1)*y+(w-1),V=(i+1)*y+w,H=(i+1)*(y-1)+w;p.push(P,B,H),p.push(B,V,H)}}function b(){for(let y=0;y<=t;y++)for(let w=0;w<=i;w++)a.x=y/t,a.y=w/i,h.push(a.x,a.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Mo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},lr=class extends Jt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],A=new Set,i=new k,s=new k;if(e.index!==null){let r=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let a=0,c=l.length;a<c;++a){let f=l[a],u=f.start,h=f.count;for(let p=u,m=u+h;p<m;p+=3)for(let g=0;g<3;g++){let d=o.getX(p+g),b=o.getX(p+(g+1)%3);i.fromBufferAttribute(r,d),s.fromBufferAttribute(r,b),uf(i,s,A)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{let r=e.attributes.position;for(let o=0,l=r.count/3;o<l;o++)for(let a=0;a<3;a++){let c=3*o+a,f=3*o+(a+1)%3;i.fromBufferAttribute(r,c),s.fromBufferAttribute(r,f),uf(i,s,A)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new St(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function uf(n,e,t){let A=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(A)===!0||t.has(i)===!0?!1:(t.add(A),t.add(i),!0)}var Qi=class extends kn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jl,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=Xo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Eo=class extends kn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qo=class extends kn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function $r(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Dd(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var vi=class{constructor(e,t,A,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(A),this.sampleValues=t,this.valueSize=A,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,A=this._cachedIndex,i=t[A],s=t[A-1];A:{e:{let r;t:{n:if(!(e<i)){for(let o=A+2;;){if(i===void 0){if(e<s)break n;return A=t.length,this._cachedIndex=A,this.copySampleValue_(A-1)}if(A===o)break;if(s=i,i=t[++A],e<i)break e}r=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(A=2,s=o);for(let l=A-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(A===l)break;if(i=s,s=t[--A-1],e>=s)break e}r=A,A=0;break t}break A}for(;A<r;){let o=A+r>>>1;e<t[o]?r=o:A=o+1}if(i=t[A],s=t[A-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return A=t.length,this._cachedIndex=A,this.copySampleValue_(A-1)}this._cachedIndex=A,this.intervalChanged_(A,s,i)}return this.interpolate_(A,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,A=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=A[s+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},vo=class extends vi{constructor(e,t,A,i){super(e,t,A,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ql,endingEnd:Ql}}intervalChanged_(e,t,A){let i=this.parameterPositions,s=e-2,r=e+1,o=i[s],l=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case vl:s=e,o=2*t-A;break;case yl:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=A}if(l===void 0)switch(this.getSettings_().endingEnd){case vl:r=e,l=2*A-t;break;case yl:r=1,l=A+i[1]-i[0];break;default:r=e-1,l=t}let a=(A-t)*.5,c=this.valueSize;this._weightPrev=a/(t-o),this._weightNext=a/(l-A),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,A,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,a=l-o,c=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,h=this._weightNext,p=(A-t)/(i-t),m=p*p,g=m*p,d=-u*g+2*u*m-u*p,b=(1+u)*g+(-1.5-2*u)*m+(-.5+u)*p+1,y=(-1-h)*g+(1.5+h)*m+.5*p,w=h*g-h*m;for(let P=0;P!==o;++P)s[P]=d*r[c+P]+b*r[a+P]+y*r[l+P]+w*r[f+P];return s}},yo=class extends vi{constructor(e,t,A,i){super(e,t,A,i)}interpolate_(e,t,A,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,a=l-o,c=(A-t)/(i-t),f=1-c;for(let u=0;u!==o;++u)s[u]=r[a+u]*f+r[l+u]*c;return s}},xo=class extends vi{constructor(e,t,A,i){super(e,t,A,i)}interpolate_(e){return this.copySampleValue_(e-1)}},OA=class{constructor(e,t,A,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$r(t,this.TimeBufferType),this.values=$r(A,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,A;if(t.toJSON!==this.toJSON)A=t.toJSON(e);else{A={name:e.name,times:$r(e.times,Array),values:$r(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(A.interpolation=i)}return A.type=e.ValueTypeName,A}InterpolantFactoryMethodDiscrete(e){return new xo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Os:t=this.InterpolantFactoryMethodDiscrete;break;case ro:t=this.InterpolantFactoryMethodLinear;break;case to:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let A="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(A);return console.warn("THREE.KeyframeTrack:",A),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Os;case this.InterpolantFactoryMethodLinear:return ro;case this.InterpolantFactoryMethodSmooth:return to}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let A=0,i=t.length;A!==i;++A)t[A]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let A=0,i=t.length;A!==i;++A)t[A]*=e}return this}trim(e,t){let A=this.times,i=A.length,s=0,r=i-1;for(;s!==i&&A[s]<e;)++s;for(;r!==-1&&A[r]>t;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=A.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let A=this.times,i=this.values,s=A.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==s;o++){let l=A[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(i!==void 0&&Dd(i))for(let o=0,l=i.length;o!==l;++o){let a=i[o];if(isNaN(a)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,a),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),A=this.getValueSize(),i=this.getInterpolation()===to,s=e.length-1,r=1;for(let o=1;o<s;++o){let l=!1,a=e[o],c=e[o+1];if(a!==c&&(o!==1||a!==e[0]))if(i)l=!0;else{let f=o*A,u=f-A,h=f+A;for(let p=0;p!==A;++p){let m=t[f+p];if(m!==t[u+p]||m!==t[h+p]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];let f=o*A,u=r*A;for(let h=0;h!==A;++h)t[u+h]=t[f+h]}++r}}if(s>0){e[r]=e[s];for(let o=s*A,l=r*A,a=0;a!==A;++a)t[l+a]=t[o+a];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*A)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),A=this.constructor,i=new A(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};OA.prototype.ValueTypeName="";OA.prototype.TimeBufferType=Float32Array;OA.prototype.ValueBufferType=Float32Array;OA.prototype.DefaultInterpolation=ro;var qn=class extends OA{constructor(e,t,A){super(e,t,A)}};qn.prototype.ValueTypeName="bool";qn.prototype.ValueBufferType=Array;qn.prototype.DefaultInterpolation=Os;qn.prototype.InterpolantFactoryMethodLinear=void 0;qn.prototype.InterpolantFactoryMethodSmooth=void 0;var Io=class extends OA{constructor(e,t,A,i){super(e,t,A,i)}};Io.prototype.ValueTypeName="color";var bo=class extends OA{constructor(e,t,A,i){super(e,t,A,i)}};bo.prototype.ValueTypeName="number";var So=class extends vi{constructor(e,t,A,i){super(e,t,A,i)}interpolate_(e,t,A,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(A-t)/(i-t),a=e*o;for(let c=a+o;a!==c;a+=4)Pn.slerpFlat(s,0,r,a-o,r,a,l);return s}},cr=class extends OA{constructor(e,t,A,i){super(e,t,A,i)}InterpolantFactoryMethodLinear(e){return new So(this.times,this.values,this.getValueSize(),e)}};cr.prototype.ValueTypeName="quaternion";cr.prototype.InterpolantFactoryMethodSmooth=void 0;var Gn=class extends OA{constructor(e,t,A){super(e,t,A)}};Gn.prototype.ValueTypeName="string";Gn.prototype.ValueBufferType=Array;Gn.prototype.DefaultInterpolation=Os;Gn.prototype.InterpolantFactoryMethodLinear=void 0;Gn.prototype.InterpolantFactoryMethodSmooth=void 0;var Po=class extends OA{constructor(e,t,A,i){super(e,t,A,i)}};Po.prototype.ValueTypeName="vector";var Co=class{constructor(e,t,A){let i=this,s=!1,r=0,o=0,l,a=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=A,this.abortController=new AbortController,this.itemStart=function(c){o++,s===!1&&i.onStart!==void 0&&i.onStart(c,r,o),s=!0},this.itemEnd=function(c){r++,i.onProgress!==void 0&&i.onProgress(c,r,o),r===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,f){return a.push(c,f),this},this.removeHandler=function(c){let f=a.indexOf(c);return f!==-1&&a.splice(f,2),this},this.getHandler=function(c){for(let f=0,u=a.length;f<u;f+=2){let h=a[f],p=a[f+1];if(h.global&&(h.lastIndex=0),h.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},uu=new Co,Bo=class{constructor(e){this.manager=e!==void 0?e:uu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let A=this;return new Promise(function(i,s){A.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Bo.DEFAULT_MATERIAL_NAME="__DEFAULT";var fr=class extends dA{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ct(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ur=class extends fr{constructor(e,t,A){super(e,A),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dA.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ct(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},wl=new Wt,hf=new k,df=new k,Pl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.mapType=an,this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ls,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new Xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,A=this.matrix;hf.setFromMatrixPosition(e.matrixWorld),t.position.copy(hf),df.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(df),t.updateMatrixWorld(),wl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?A.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):A.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),A.multiply(wl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Bn=class extends Zs{constructor(e=-1,t=1,A=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=A,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,A,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=A,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),A=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=A-e,r=A+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let a=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=a*this.view.offsetX,r=s+a*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Cl=class extends Pl{constructor(){super(new Bn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ds=class extends fr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dA.DEFAULT_UP),this.updateMatrix(),this.target=new dA,this.shadow=new Cl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var hr=class extends Jt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var To=class extends hA{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var jl="\\[\\]\\.:\\/",Rd=new RegExp("["+jl+"]","g"),_l="[^"+jl+"]",zd="[^"+jl.replace("\\.","")+"]",Ld=/((?:WC+[\/:])*)/.source.replace("WC",_l),Ud=/(WCOD+)?/.source.replace("WCOD",zd),Nd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_l),Xd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_l),Vd=new RegExp("^"+Ld+Ud+Nd+Xd+"$"),Od=["material","materials","bones","map"],Bl=class{constructor(e,t,A){let i=A||Ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let A=this._targetGroup.nCachedObjects_,i=this._bindings[A];i!==void 0&&i.getValue(e,t)}setValue(e,t){let A=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=A.length;i!==s;++i)A[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,A=e.length;t!==A;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,A=e.length;t!==A;++t)e[t].unbind()}},Ht=class n{constructor(e,t,A){this.path=t,this.parsedPath=A||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,A){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,A):new n(e,t,A)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Rd,"")}static parseTrackName(e){let t=Vd.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let A={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=A.nodeName&&A.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=A.nodeName.substring(i+1);Od.indexOf(s)!==-1&&(A.nodeName=A.nodeName.substring(0,i),A.objectName=s)}if(A.propertyName===null||A.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return A}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let A=e.skeleton.getBoneByName(t);if(A!==void 0)return A}if(e.children){let A=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===t||o.uuid===t)return o;let l=A(o.children);if(l)return l}return null},i=A(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let A=this.resolvedProperty;for(let i=0,s=A.length;i!==s;++i)e[t++]=A[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let A=this.resolvedProperty;for(let i=0,s=A.length;i!==s;++i)A[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let A=this.resolvedProperty;for(let i=0,s=A.length;i!==s;++i)A[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let A=this.resolvedProperty;for(let i=0,s=A.length;i!==s;++i)A[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,A=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(A){let a=t.objectIndex;switch(A){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===a){a=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[A]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[A]}if(a!==void 0){if(e[a]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[a]}}let r=e[i];if(r===void 0){let a=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+a+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ht.Composite=Bl;Ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ht.prototype.GetterByBindingType=[Ht.prototype._getValue_direct,Ht.prototype._getValue_array,Ht.prototype._getValue_arrayElement,Ht.prototype._getValue_toArray];Ht.prototype.SetterByBindingTypeAndVersioning=[[Ht.prototype._setValue_direct,Ht.prototype._setValue_direct_setNeedsUpdate,Ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_array,Ht.prototype._setValue_array_setNeedsUpdate,Ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_arrayElement,Ht.prototype._setValue_arrayElement_setNeedsUpdate,Ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_fromArray,Ht.prototype._setValue_fromArray_setNeedsUpdate,Ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $1=new Float32Array(1);var Zn=class extends js{constructor(e,t,A=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=A}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var gf=new Wt,yi=class{constructor(e,t,A=0,i=1/0){this.ray=new Hs(e,t),this.near=A,this.far=i,this.camera=null,this.layers=new os,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return gf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gf),this}intersectObject(e,t=!0,A=[]){return Tl(e,this,A,t),A.sort(pf),A}intersectObjects(e,t=!0,A=[]){for(let i=0,s=e.length;i<s;i++)Tl(e[i],this,A,t);return A.sort(pf),A}};function pf(n,e){return n.distance-e.distance}function Tl(n,e,t,A){let i=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(i=!1),i===!0&&A===!0){let s=n.children;for(let r=0,o=s.length;r<o;r++)Tl(s[r],e,t,!0)}}var mf=new k,eo=new k,es=new k,ts=new k,El=new k,Wd=new k,Yd=new k,dr=class{constructor(e=new k,t=new k){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){mf.subVectors(e,this.start),eo.subVectors(this.end,this.start);let A=eo.dot(eo),s=eo.dot(mf)/A;return t&&(s=xt(s,0,1)),s}closestPointToPoint(e,t,A){let i=this.closestPointToPointParameter(e,t);return this.delta(A).multiplyScalar(i).add(this.start)}distanceSqToLine3(e,t=Wd,A=Yd){let i=10000000000000001e-32,s,r,o=this.start,l=e.start,a=this.end,c=e.end;es.subVectors(a,o),ts.subVectors(c,l),El.subVectors(o,l);let f=es.dot(es),u=ts.dot(ts),h=ts.dot(El);if(f<=i&&u<=i)return t.copy(o),A.copy(l),t.sub(A),t.dot(t);if(f<=i)s=0,r=h/u,r=xt(r,0,1);else{let p=es.dot(El);if(u<=i)r=0,s=xt(-p/f,0,1);else{let m=es.dot(ts),g=f*u-m*m;g!==0?s=xt((m*h-p*u)/g,0,1):s=0,r=(m*s+h)/u,r<0?(r=0,s=xt(-p/f,0,1)):r>1&&(r=1,s=xt((m-p)/f,0,1))}}return t.copy(o).add(es.multiplyScalar(s)),A.copy(l).add(ts.multiplyScalar(r)),t.sub(A),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function $l(n,e,t,A){let i=Jd(A);switch(t){case Ol:return n*e;case Mr:return n*e/i.components*i.byteLength;case Ho:return n*e/i.components*i.byteLength;case Yl:return n*e*2/i.components*i.byteLength;case qo:return n*e*2/i.components*i.byteLength;case Wl:return n*e*3/i.components*i.byteLength;case jA:return n*e*4/i.components*i.byteLength;case Go:return n*e*4/i.components*i.byteLength;case wr:case Er:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Qr:case vr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ko:case _o:return Math.max(n,16)*Math.max(e,8)/4;case Zo:case jo:return Math.max(n,8)*Math.max(e,8)/2;case $o:case ea:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ta:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Aa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case na:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ia:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case sa:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ra:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case oa:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case aa:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case la:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ca:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case fa:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ua:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ha:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case da:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ga:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case pa:case ma:case Ma:return Math.ceil(n/4)*Math.ceil(e/4)*16;case wa:case Ea:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Qa:case va:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Jd(n){switch(n){case an:case Ul:return{byteLength:1,components:1};case gs:case Nl:case _n:return{byteLength:2,components:1};case Jo:case ko:return{byteLength:2,components:4};case jn:case Yo:case gn:return{byteLength:4,components:1};case Xl:case Vl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Lu(){let n=null,e=!1,t=null,A=null;function i(s,r){t(s,r),A=n.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(A=n.requestAnimationFrame(i),e=!0)},stop:function(){n.cancelAnimationFrame(A),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Kd(n){let e=new WeakMap;function t(o,l){let a=o.array,c=o.usage,f=a.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,a,c),o.onUploadCallback();let h;if(a instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&a instanceof Float16Array)h=n.HALF_FLOAT;else if(a instanceof Uint16Array)o.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(a instanceof Int16Array)h=n.SHORT;else if(a instanceof Uint32Array)h=n.UNSIGNED_INT;else if(a instanceof Int32Array)h=n.INT;else if(a instanceof Int8Array)h=n.BYTE;else if(a instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(a instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+a);return{buffer:u,type:h,bytesPerElement:a.BYTES_PER_ELEMENT,version:o.version,size:f}}function A(o,l,a){let c=l.array,f=l.updateRanges;if(n.bindBuffer(a,o),f.length===0)n.bufferSubData(a,0,c);else{f.sort((h,p)=>h.start-p.start);let u=0;for(let h=1;h<f.length;h++){let p=f[u],m=f[h];m.start<=p.start+p.count+1?p.count=Math.max(p.count,m.start+m.count-p.start):(++u,f[u]=m)}f.length=u+1;for(let h=0,p=f.length;h<p;h++){let m=f[h];n.bufferSubData(a,m.start*c.BYTES_PER_ELEMENT,c,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let a=e.get(o);if(a===void 0)e.set(o,t(o,l));else if(a.version<o.version){if(a.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");A(a.buffer,o,l),a.version=o.version}}return{get:i,remove:s,update:r}}var jd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_d=`#ifdef USE_ALPHAHASH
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
#endif`,$d=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,eg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ag=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ng=`#ifdef USE_AOMAP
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
#endif`,ig=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sg=`#ifdef USE_BATCHING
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
#endif`,rg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,og=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ag=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cg=`#ifdef USE_IRIDESCENCE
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
#endif`,fg=`#ifdef USE_BUMPMAP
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
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,mg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Mg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,wg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Eg=`#define PI 3.141592653589793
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
} // validated`,Qg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,vg=`vec3 transformedNormal = objectNormal;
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
#endif`,yg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ig=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cg=`#ifdef USE_ENVMAP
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
#endif`,Bg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Tg=`#ifdef USE_ENVMAP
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
#endif`,Fg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dg=`#ifdef USE_ENVMAP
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
#endif`,Rg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ug=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ng=`#ifdef USE_GRADIENTMAP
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
}`,Xg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wg=`uniform bool receiveShadow;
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
#endif`,Yg=`#ifdef USE_ENVMAP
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
#endif`,Jg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qg=`varying vec3 vViewPosition;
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
#endif`,Zg=`struct PhysicalMaterial {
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
}`,Kg=`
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
#endif`,jg=`#if defined( RE_IndirectDiffuse )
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
#endif`,_g=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$g=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ep=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ap=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,np=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ip=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rp=`#if defined( USE_POINTS_UV )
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
#endif`,op=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ap=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,fp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,up=`#ifdef USE_MORPHTARGETS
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
#endif`,hp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wp=`#ifdef USE_NORMALMAP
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
#endif`,Ep=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ip=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zp=`float getShadowMask() {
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
}`,Lp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Up=`#ifdef USE_SKINNING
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
#endif`,Np=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xp=`#ifdef USE_SKINNING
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
#endif`,Vp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Op=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jp=`#ifdef USE_TRANSMISSION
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
#endif`,kp=`#ifdef USE_TRANSMISSION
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
#endif`,Hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Kp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jp=`uniform sampler2D t2D;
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
}`,_p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$p=`#ifdef ENVMAP_TYPE_CUBE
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
}`,e0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A0=`#include <common>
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
}`,n0=`#if DEPTH_PACKING == 3200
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
}`,i0=`#define DISTANCE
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
}`,s0=`#define DISTANCE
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
}`,r0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,o0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a0=`uniform float scale;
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
}`,l0=`uniform vec3 diffuse;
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
}`,c0=`#include <common>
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
}`,f0=`uniform vec3 diffuse;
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
}`,u0=`#define LAMBERT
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
}`,d0=`#define MATCAP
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
}`,g0=`#define MATCAP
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
}`,p0=`#define NORMAL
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
}`,m0=`#define NORMAL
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
}`,M0=`#define PHONG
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
}`,w0=`#define PHONG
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
}`,E0=`#define STANDARD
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
}`,Q0=`#define STANDARD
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
}`,v0=`#define TOON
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
}`,y0=`#define TOON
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
}`,x0=`uniform float size;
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
}`,b0=`#include <common>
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
}`,S0=`uniform vec3 color;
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
}`,P0=`uniform float rotation;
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
}`,C0=`uniform vec3 diffuse;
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
}`,Bt={alphahash_fragment:jd,alphahash_pars_fragment:_d,alphamap_fragment:$d,alphamap_pars_fragment:eg,alphatest_fragment:tg,alphatest_pars_fragment:Ag,aomap_fragment:ng,aomap_pars_fragment:ig,batching_pars_vertex:sg,batching_vertex:rg,begin_vertex:og,beginnormal_vertex:ag,bsdfs:lg,iridescence_fragment:cg,bumpmap_pars_fragment:fg,clipping_planes_fragment:ug,clipping_planes_pars_fragment:hg,clipping_planes_pars_vertex:dg,clipping_planes_vertex:gg,color_fragment:pg,color_pars_fragment:mg,color_pars_vertex:Mg,color_vertex:wg,common:Eg,cube_uv_reflection_fragment:Qg,defaultnormal_vertex:vg,displacementmap_pars_vertex:yg,displacementmap_vertex:xg,emissivemap_fragment:Ig,emissivemap_pars_fragment:bg,colorspace_fragment:Sg,colorspace_pars_fragment:Pg,envmap_fragment:Cg,envmap_common_pars_fragment:Bg,envmap_pars_fragment:Tg,envmap_pars_vertex:Fg,envmap_physical_pars_fragment:Yg,envmap_vertex:Dg,fog_vertex:Rg,fog_pars_vertex:zg,fog_fragment:Lg,fog_pars_fragment:Ug,gradientmap_pars_fragment:Ng,lightmap_pars_fragment:Xg,lights_lambert_fragment:Vg,lights_lambert_pars_fragment:Og,lights_pars_begin:Wg,lights_toon_fragment:Jg,lights_toon_pars_fragment:kg,lights_phong_fragment:Hg,lights_phong_pars_fragment:qg,lights_physical_fragment:Gg,lights_physical_pars_fragment:Zg,lights_fragment_begin:Kg,lights_fragment_maps:jg,lights_fragment_end:_g,logdepthbuf_fragment:$g,logdepthbuf_pars_fragment:ep,logdepthbuf_pars_vertex:tp,logdepthbuf_vertex:Ap,map_fragment:np,map_pars_fragment:ip,map_particle_fragment:sp,map_particle_pars_fragment:rp,metalnessmap_fragment:op,metalnessmap_pars_fragment:ap,morphinstance_vertex:lp,morphcolor_vertex:cp,morphnormal_vertex:fp,morphtarget_pars_vertex:up,morphtarget_vertex:hp,normal_fragment_begin:dp,normal_fragment_maps:gp,normal_pars_fragment:pp,normal_pars_vertex:mp,normal_vertex:Mp,normalmap_pars_fragment:wp,clearcoat_normal_fragment_begin:Ep,clearcoat_normal_fragment_maps:Qp,clearcoat_pars_fragment:vp,iridescence_pars_fragment:yp,opaque_fragment:xp,packing:Ip,premultiplied_alpha_fragment:bp,project_vertex:Sp,dithering_fragment:Pp,dithering_pars_fragment:Cp,roughnessmap_fragment:Bp,roughnessmap_pars_fragment:Tp,shadowmap_pars_fragment:Fp,shadowmap_pars_vertex:Dp,shadowmap_vertex:Rp,shadowmask_pars_fragment:zp,skinbase_vertex:Lp,skinning_pars_vertex:Up,skinning_vertex:Np,skinnormal_vertex:Xp,specularmap_fragment:Vp,specularmap_pars_fragment:Op,tonemapping_fragment:Wp,tonemapping_pars_fragment:Yp,transmission_fragment:Jp,transmission_pars_fragment:kp,uv_pars_fragment:Hp,uv_pars_vertex:qp,uv_vertex:Gp,worldpos_vertex:Zp,background_vert:Kp,background_frag:jp,backgroundCube_vert:_p,backgroundCube_frag:$p,cube_vert:e0,cube_frag:t0,depth_vert:A0,depth_frag:n0,distanceRGBA_vert:i0,distanceRGBA_frag:s0,equirect_vert:r0,equirect_frag:o0,linedashed_vert:a0,linedashed_frag:l0,meshbasic_vert:c0,meshbasic_frag:f0,meshlambert_vert:u0,meshlambert_frag:h0,meshmatcap_vert:d0,meshmatcap_frag:g0,meshnormal_vert:p0,meshnormal_frag:m0,meshphong_vert:M0,meshphong_frag:w0,meshphysical_vert:E0,meshphysical_frag:Q0,meshtoon_vert:v0,meshtoon_frag:y0,points_vert:x0,points_frag:I0,shadow_vert:b0,shadow_frag:S0,sprite_vert:P0,sprite_frag:C0},Ze={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pt}},envmap:{envMap:{value:null},envMapRotation:{value:new Pt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pt},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0},uvTransform:{value:new Pt}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}}},IA={basic:{uniforms:pA([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.fog]),vertexShader:Bt.meshbasic_vert,fragmentShader:Bt.meshbasic_frag},lambert:{uniforms:pA([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new Ct(0)}}]),vertexShader:Bt.meshlambert_vert,fragmentShader:Bt.meshlambert_frag},phong:{uniforms:pA([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30}}]),vertexShader:Bt.meshphong_vert,fragmentShader:Bt.meshphong_frag},standard:{uniforms:pA([Ze.common,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.roughnessmap,Ze.metalnessmap,Ze.fog,Ze.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag},toon:{uniforms:pA([Ze.common,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.gradientmap,Ze.fog,Ze.lights,{emissive:{value:new Ct(0)}}]),vertexShader:Bt.meshtoon_vert,fragmentShader:Bt.meshtoon_frag},matcap:{uniforms:pA([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,{matcap:{value:null}}]),vertexShader:Bt.meshmatcap_vert,fragmentShader:Bt.meshmatcap_frag},points:{uniforms:pA([Ze.points,Ze.fog]),vertexShader:Bt.points_vert,fragmentShader:Bt.points_frag},dashed:{uniforms:pA([Ze.common,Ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Bt.linedashed_vert,fragmentShader:Bt.linedashed_frag},depth:{uniforms:pA([Ze.common,Ze.displacementmap]),vertexShader:Bt.depth_vert,fragmentShader:Bt.depth_frag},normal:{uniforms:pA([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,{opacity:{value:1}}]),vertexShader:Bt.meshnormal_vert,fragmentShader:Bt.meshnormal_frag},sprite:{uniforms:pA([Ze.sprite,Ze.fog]),vertexShader:Bt.sprite_vert,fragmentShader:Bt.sprite_frag},background:{uniforms:{uvTransform:{value:new Pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Bt.background_vert,fragmentShader:Bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pt}},vertexShader:Bt.backgroundCube_vert,fragmentShader:Bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Bt.cube_vert,fragmentShader:Bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Bt.equirect_vert,fragmentShader:Bt.equirect_frag},distanceRGBA:{uniforms:pA([Ze.common,Ze.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Bt.distanceRGBA_vert,fragmentShader:Bt.distanceRGBA_frag},shadow:{uniforms:pA([Ze.lights,Ze.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:Bt.shadow_vert,fragmentShader:Bt.shadow_frag}};IA.physical={uniforms:pA([IA.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pt},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pt},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pt},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pt},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pt},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pt}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag};var ya={r:0,b:0,g:0},Si=new rn,B0=new Wt;function T0(n,e,t,A,i,s,r){let o=new Ct(0),l=s===!0?0:1,a,c,f=null,u=0,h=null;function p(y){let w=y.isScene===!0?y.background:null;return w&&w.isTexture&&(w=(y.backgroundBlurriness>0?t:e).get(w)),w}function m(y){let w=!1,P=p(y);P===null?d(o,l):P&&P.isColor&&(d(P,1),w=!0);let B=n.xr.getEnvironmentBlendMode();B==="additive"?A.buffers.color.setClear(0,0,0,1,r):B==="alpha-blend"&&A.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(A.buffers.depth.setTest(!0),A.buffers.depth.setMask(!0),A.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(y,w){let P=p(w);P&&(P.isCubeTexture||P.mapping===pr)?(c===void 0&&(c=new kt(new hn(1,1,1),new $t({name:"BackgroundCubeMaterial",uniforms:bi(IA.backgroundCube.uniforms),vertexShader:IA.backgroundCube.vertexShader,fragmentShader:IA.backgroundCube.fragmentShader,side:xA,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(B,V,H){this.matrixWorld.copyPosition(H.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),Si.copy(w.backgroundRotation),Si.x*=-1,Si.y*=-1,Si.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),c.material.uniforms.envMap.value=P,c.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(B0.makeRotationFromEuler(Si)),c.material.toneMapped=zt.getTransfer(P.colorSpace)!==Nt,(f!==P||u!==P.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,f=P,u=P.version,h=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):P&&P.isTexture&&(a===void 0&&(a=new kt(new VA(2,2),new $t({name:"BackgroundMaterial",uniforms:bi(IA.background.uniforms),vertexShader:IA.background.vertexShader,fragmentShader:IA.background.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(a)),a.material.uniforms.t2D.value=P,a.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,a.material.toneMapped=zt.getTransfer(P.colorSpace)!==Nt,P.matrixAutoUpdate===!0&&P.updateMatrix(),a.material.uniforms.uvTransform.value.copy(P.matrix),(f!==P||u!==P.version||h!==n.toneMapping)&&(a.material.needsUpdate=!0,f=P,u=P.version,h=n.toneMapping),a.layers.enableAll(),y.unshift(a,a.geometry,a.material,0,0,null))}function d(y,w){y.getRGB(ya,Zl(n)),A.buffers.color.setClear(ya.r,ya.g,ya.b,w,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,w=1){o.set(y),l=w,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,d(o,l)},render:m,addToRenderList:g,dispose:b}}function F0(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),A={},i=u(null),s=i,r=!1;function o(I,O,ne,ae,le){let de=!1,ge=f(ae,ne,O);s!==ge&&(s=ge,a(s.object)),de=h(I,ae,ne,le),de&&p(I,ae,ne,le),le!==null&&e.update(le,n.ELEMENT_ARRAY_BUFFER),(de||r)&&(r=!1,w(I,O,ne,ae),le!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(le).buffer))}function l(){return n.createVertexArray()}function a(I){return n.bindVertexArray(I)}function c(I){return n.deleteVertexArray(I)}function f(I,O,ne){let ae=ne.wireframe===!0,le=A[I.id];le===void 0&&(le={},A[I.id]=le);let de=le[O.id];de===void 0&&(de={},le[O.id]=de);let ge=de[ae];return ge===void 0&&(ge=u(l()),de[ae]=ge),ge}function u(I){let O=[],ne=[],ae=[];for(let le=0;le<t;le++)O[le]=0,ne[le]=0,ae[le]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:ne,attributeDivisors:ae,object:I,attributes:{},index:null}}function h(I,O,ne,ae){let le=s.attributes,de=O.attributes,ge=0,Fe=ne.getAttributes();for(let ue in Fe)if(Fe[ue].location>=0){let He=le[ue],tt=de[ue];if(tt===void 0&&(ue==="instanceMatrix"&&I.instanceMatrix&&(tt=I.instanceMatrix),ue==="instanceColor"&&I.instanceColor&&(tt=I.instanceColor)),He===void 0||He.attribute!==tt||tt&&He.data!==tt.data)return!0;ge++}return s.attributesNum!==ge||s.index!==ae}function p(I,O,ne,ae){let le={},de=O.attributes,ge=0,Fe=ne.getAttributes();for(let ue in Fe)if(Fe[ue].location>=0){let He=de[ue];He===void 0&&(ue==="instanceMatrix"&&I.instanceMatrix&&(He=I.instanceMatrix),ue==="instanceColor"&&I.instanceColor&&(He=I.instanceColor));let tt={};tt.attribute=He,He&&He.data&&(tt.data=He.data),le[ue]=tt,ge++}s.attributes=le,s.attributesNum=ge,s.index=ae}function m(){let I=s.newAttributes;for(let O=0,ne=I.length;O<ne;O++)I[O]=0}function g(I){d(I,0)}function d(I,O){let ne=s.newAttributes,ae=s.enabledAttributes,le=s.attributeDivisors;ne[I]=1,ae[I]===0&&(n.enableVertexAttribArray(I),ae[I]=1),le[I]!==O&&(n.vertexAttribDivisor(I,O),le[I]=O)}function b(){let I=s.newAttributes,O=s.enabledAttributes;for(let ne=0,ae=O.length;ne<ae;ne++)O[ne]!==I[ne]&&(n.disableVertexAttribArray(ne),O[ne]=0)}function y(I,O,ne,ae,le,de,ge){ge===!0?n.vertexAttribIPointer(I,O,ne,le,de):n.vertexAttribPointer(I,O,ne,ae,le,de)}function w(I,O,ne,ae){m();let le=ae.attributes,de=ne.getAttributes(),ge=O.defaultAttributeValues;for(let Fe in de){let ue=de[Fe];if(ue.location>=0){let Ve=le[Fe];if(Ve===void 0&&(Fe==="instanceMatrix"&&I.instanceMatrix&&(Ve=I.instanceMatrix),Fe==="instanceColor"&&I.instanceColor&&(Ve=I.instanceColor)),Ve!==void 0){let He=Ve.normalized,tt=Ve.itemSize,pt=e.get(Ve);if(pt===void 0)continue;let It=pt.buffer,Mt=pt.type,Et=pt.bytesPerElement,we=Mt===n.INT||Mt===n.UNSIGNED_INT||Ve.gpuType===Yo;if(Ve.isInterleavedBufferAttribute){let Ce=Ve.data,Ge=Ce.stride,$e=Ve.offset;if(Ce.isInstancedInterleavedBuffer){for(let ot=0;ot<ue.locationSize;ot++)d(ue.location+ot,Ce.meshPerAttribute);I.isInstancedMesh!==!0&&ae._maxInstanceCount===void 0&&(ae._maxInstanceCount=Ce.meshPerAttribute*Ce.count)}else for(let ot=0;ot<ue.locationSize;ot++)g(ue.location+ot);n.bindBuffer(n.ARRAY_BUFFER,It);for(let ot=0;ot<ue.locationSize;ot++)y(ue.location+ot,tt/ue.locationSize,Mt,He,Ge*Et,($e+tt/ue.locationSize*ot)*Et,we)}else{if(Ve.isInstancedBufferAttribute){for(let Ce=0;Ce<ue.locationSize;Ce++)d(ue.location+Ce,Ve.meshPerAttribute);I.isInstancedMesh!==!0&&ae._maxInstanceCount===void 0&&(ae._maxInstanceCount=Ve.meshPerAttribute*Ve.count)}else for(let Ce=0;Ce<ue.locationSize;Ce++)g(ue.location+Ce);n.bindBuffer(n.ARRAY_BUFFER,It);for(let Ce=0;Ce<ue.locationSize;Ce++)y(ue.location+Ce,tt/ue.locationSize,Mt,He,tt*Et,tt/ue.locationSize*Ce*Et,we)}}else if(ge!==void 0){let He=ge[Fe];if(He!==void 0)switch(He.length){case 2:n.vertexAttrib2fv(ue.location,He);break;case 3:n.vertexAttrib3fv(ue.location,He);break;case 4:n.vertexAttrib4fv(ue.location,He);break;default:n.vertexAttrib1fv(ue.location,He)}}}}b()}function P(){H();for(let I in A){let O=A[I];for(let ne in O){let ae=O[ne];for(let le in ae)c(ae[le].object),delete ae[le];delete O[ne]}delete A[I]}}function B(I){if(A[I.id]===void 0)return;let O=A[I.id];for(let ne in O){let ae=O[ne];for(let le in ae)c(ae[le].object),delete ae[le];delete O[ne]}delete A[I.id]}function V(I){for(let O in A){let ne=A[O];if(ne[I.id]===void 0)continue;let ae=ne[I.id];for(let le in ae)c(ae[le].object),delete ae[le];delete ne[I.id]}}function H(){S(),r=!0,s!==i&&(s=i,a(s.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:H,resetDefaultState:S,dispose:P,releaseStatesOfGeometry:B,releaseStatesOfProgram:V,initAttributes:m,enableAttribute:g,disableUnusedAttributes:b}}function D0(n,e,t){let A;function i(a){A=a}function s(a,c){n.drawArrays(A,a,c),t.update(c,A,1)}function r(a,c,f){f!==0&&(n.drawArraysInstanced(A,a,c,f),t.update(c,A,f))}function o(a,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(A,a,0,c,0,f);let h=0;for(let p=0;p<f;p++)h+=c[p];t.update(h,A,1)}function l(a,c,f,u){if(f===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let p=0;p<a.length;p++)r(a[p],c[p],u[p]);else{h.multiDrawArraysInstancedWEBGL(A,a,0,c,0,u,0,f);let p=0;for(let m=0;m<f;m++)p+=c[m]*u[m];t.update(p,A,1)}}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function R0(n,e,t,A){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let V=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(V.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(V){return!(V!==jA&&A.convert(V)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(V){let H=V===_n&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(V!==an&&A.convert(V)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&V!==gn&&!H)}function l(V){if(V==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";V="mediump"}return V==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",c=l(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let f=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=p>0,B=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:a,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:h,maxVertexTextures:p,maxTextureSize:m,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:w,vertexTextures:P,maxSamples:B}}function z0(n){let e=this,t=null,A=0,i=!1,s=!1,r=new cn,o=new Pt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let h=f.length!==0||u||A!==0||i;return i=u,A=f.length,h},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,u){t=c(f,u,0)},this.setState=function(f,u,h){let p=f.clippingPlanes,m=f.clipIntersection,g=f.clipShadows,d=n.get(f);if(!i||p===null||p.length===0||s&&!g)s?c(null):a();else{let b=s?0:A,y=b*4,w=d.clippingState||null;l.value=w,w=c(p,u,y,h);for(let P=0;P!==y;++P)w[P]=t[P];d.clippingState=w,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=b}};function a(){l.value!==t&&(l.value=t,l.needsUpdate=A>0),e.numPlanes=A,e.numIntersection=0}function c(f,u,h,p){let m=f!==null?f.length:0,g=null;if(m!==0){if(g=l.value,p!==!0||g===null){let d=h+m*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(g===null||g.length<d)&&(g=new Float32Array(d));for(let y=0,w=h;y!==m;++y,w+=4)r.copy(f[y]).applyMatrix4(b,o),r.normal.toArray(g,w),g[w+3]=r.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,g}}function L0(n){let e=new WeakMap;function t(r,o){return o===Vo?r.mapping=xi:o===Oo&&(r.mapping=Ii),r}function A(r){if(r&&r.isTexture){let o=r.mapping;if(o===Vo||o===Oo)if(e.has(r)){let l=e.get(r).texture;return t(l,r.mapping)}else{let l=r.image;if(l&&l.height>0){let a=new uo(l.height);return a.fromEquirectangularTexture(n,r),e.set(r,a),r.addEventListener("dispose",i),t(a.texture,r.mapping)}else return null}}return r}function i(r){let o=r.target;o.removeEventListener("dispose",i);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:A,dispose:s}}var ws=4,hu=[.125,.215,.35,.446,.526,.582],Bi=20,ec=new Bn,du=new Ct,tc=null,Ac=0,nc=0,ic=!1,Ci=(1+Math.sqrt(5))/2,Ms=1/Ci,gu=[new k(-Ci,Ms,0),new k(Ci,Ms,0),new k(-Ms,0,Ci),new k(Ms,0,Ci),new k(0,Ci,-Ms),new k(0,Ci,Ms),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],U0=new k,ba=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,A=.1,i=100,s={}){let{size:r=256,position:o=U0}=s;tc=this._renderer.getRenderTarget(),Ac=this._renderer.getActiveCubeFace(),nc=this._renderer.getActiveMipmapLevel(),ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,A,i,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(tc,Ac,nc),this._renderer.xr.enabled=ic,e.scissorTest=!1,xa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===xi||e.mapping===Ii?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),tc=this._renderer.getRenderTarget(),Ac=this._renderer.getActiveCubeFace(),nc=this._renderer.getActiveMipmapLevel(),ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let A=t||this._allocateTargets();return this._textureToCubeUV(e,A),this._applyPMREM(A),this._cleanup(A),A}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,A={magFilter:BA,minFilter:BA,generateMipmaps:!1,type:_n,format:jA,colorSpace:gi,depthBuffer:!1},i=pu(e,t,A);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pu(e,t,A);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=N0(s)),this._blurMaterial=X0(s,e,t)}return i}_compileMaterial(e){let t=new kt(this._lodPlanes[0],e);this._renderer.compile(t,ec)}_sceneToCubeUV(e,t,A,i,s){let l=new hA(90,1,t,A),a=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,h=f.toneMapping;f.getClearColor(du),f.toneMapping=Tn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(i),f.clearDepth(),f.setRenderTarget(null));let m=new NA({name:"PMREM.Background",side:xA,depthWrite:!1,depthTest:!1}),g=new kt(new hn,m),d=!1,b=e.background;b?b.isColor&&(m.color.copy(b),e.background=null,d=!0):(m.color.copy(du),d=!0);for(let y=0;y<6;y++){let w=y%3;w===0?(l.up.set(0,a[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+c[y],s.y,s.z)):w===1?(l.up.set(0,0,a[y]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+c[y],s.z)):(l.up.set(0,a[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+c[y]));let P=this._cubeSize;xa(i,w*P,y>2?P:0,P,P),f.setRenderTarget(i),d&&f.render(g,l),f.render(e,l)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=h,f.autoClear=u,e.background=b}_textureToCubeUV(e,t){let A=this._renderer,i=e.mapping===xi||e.mapping===Ii;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mu());let s=i?this._cubemapMaterial:this._equirectMaterial,r=new kt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;xa(t,0,0,3*l,2*l),A.setRenderTarget(t),A.render(r,ec)}_applyPMREM(e){let t=this._renderer,A=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=gu[(i-s-1)%gu.length];this._blur(e,s-1,s,r,o)}t.autoClear=A}_blur(e,t,A,i,s){let r=this._pingPongRenderTarget;this._halfBlur(e,r,t,A,i,"latitudinal",s),this._halfBlur(r,e,A,A,i,"longitudinal",s)}_halfBlur(e,t,A,i,s,r,o){let l=this._renderer,a=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,f=new kt(this._lodPlanes[i],a),u=a.uniforms,h=this._sizeLods[A]-1,p=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*Bi-1),m=s/p,g=isFinite(s)?1+Math.floor(c*m):Bi;g>Bi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Bi}`);let d=[],b=0;for(let V=0;V<Bi;++V){let H=V/m,S=Math.exp(-H*H/2);d.push(S),V===0?b+=S:V<g&&(b+=2*S)}for(let V=0;V<d.length;V++)d[V]=d[V]/b;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=d,u.latitudinal.value=r==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:y}=this;u.dTheta.value=p,u.mipInt.value=y-A;let w=this._sizeLods[i],P=3*w*(i>y-ws?i-y+ws:0),B=4*(this._cubeSize-w);xa(t,P,B,3*w,2*w),l.setRenderTarget(t),l.render(f,ec)}};function N0(n){let e=[],t=[],A=[],i=n,s=n-ws+1+hu.length;for(let r=0;r<s;r++){let o=Math.pow(2,i);t.push(o);let l=1/o;r>n-ws?l=hu[r-n+ws-1]:r===0&&(l=0),A.push(l);let a=1/(o-2),c=-a,f=1+a,u=[c,c,f,c,f,f,c,c,f,f,c,f],h=6,p=6,m=3,g=2,d=1,b=new Float32Array(m*p*h),y=new Float32Array(g*p*h),w=new Float32Array(d*p*h);for(let B=0;B<h;B++){let V=B%3*2/3-1,H=B>2?0:-1,S=[V,H,0,V+2/3,H,0,V+2/3,H+1,0,V,H,0,V+2/3,H+1,0,V,H+1,0];b.set(S,m*p*B),y.set(u,g*p*B);let I=[B,B,B,B,B,B];w.set(I,d*p*B)}let P=new Jt;P.setAttribute("position",new qt(b,m)),P.setAttribute("uv",new qt(y,g)),P.setAttribute("faceIndex",new qt(w,d)),e.push(P),i>ws&&i--}return{lodPlanes:e,sizeLods:t,sigmas:A}}function pu(n,e,t){let A=new FA(n,e,t);return A.texture.mapping=pr,A.texture.name="PMREM.cubeUv",A.scissorTest=!0,A}function xa(n,e,t,A,i){n.viewport.set(e,t,A,i),n.scissor.set(e,t,A,i)}function X0(n,e,t){let A=new Float32Array(Bi),i=new k(0,1,0);return new $t({name:"SphericalGaussianBlur",defines:{n:Bi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:A},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:dc(),fragmentShader:`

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
		`,blending:on,depthTest:!1,depthWrite:!1})}function mu(){return new $t({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dc(),fragmentShader:`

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
		`,blending:on,depthTest:!1,depthWrite:!1})}function Mu(){return new $t({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:on,depthTest:!1,depthWrite:!1})}function dc(){return`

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
	`}function V0(n){let e=new WeakMap,t=null;function A(o){if(o&&o.isTexture){let l=o.mapping,a=l===Vo||l===Oo,c=l===xi||l===Ii;if(a||c){let f=e.get(o),u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new ba(n)),f=a?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{let h=o.image;return a&&h&&h.height>0||c&&h&&i(h)?(t===null&&(t=new ba(n)),f=a?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",s),f.texture):null}}}return o}function i(o){let l=0,a=6;for(let c=0;c<a;c++)o[c]!==void 0&&l++;return l===a}function s(o){let l=o.target;l.removeEventListener("dispose",s);let a=e.get(l);a!==void 0&&(e.delete(l),a.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:A,dispose:r}}function O0(n){let e={};function t(A){if(e[A]!==void 0)return e[A];let i;switch(A){case"WEBGL_depth_texture":i=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=n.getExtension(A)}return e[A]=i,i}return{has:function(A){return t(A)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(A){let i=t(A);return i===null&&ss("THREE.WebGLRenderer: "+A+" extension not supported."),i}}}function W0(n,e,t,A){let i={},s=new WeakMap;function r(f){let u=f.target;u.index!==null&&e.remove(u.index);for(let p in u.attributes)e.remove(u.attributes[p]);u.removeEventListener("dispose",r),delete i[u.id];let h=s.get(u);h&&(e.remove(h),s.delete(u)),A.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(f,u){return i[u.id]===!0||(u.addEventListener("dispose",r),i[u.id]=!0,t.memory.geometries++),u}function l(f){let u=f.attributes;for(let h in u)e.update(u[h],n.ARRAY_BUFFER)}function a(f){let u=[],h=f.index,p=f.attributes.position,m=0;if(h!==null){let b=h.array;m=h.version;for(let y=0,w=b.length;y<w;y+=3){let P=b[y+0],B=b[y+1],V=b[y+2];u.push(P,B,B,V,V,P)}}else if(p!==void 0){let b=p.array;m=p.version;for(let y=0,w=b.length/3-1;y<w;y+=3){let P=y+0,B=y+1,V=y+2;u.push(P,B,B,V,V,P)}}else return;let g=new(Gl(u)?Gs:qs)(u,1);g.version=m;let d=s.get(f);d&&e.remove(d),s.set(f,g)}function c(f){let u=s.get(f);if(u){let h=f.index;h!==null&&u.version<h.version&&a(f)}else a(f);return s.get(f)}return{get:o,update:l,getWireframeAttribute:c}}function Y0(n,e,t){let A;function i(u){A=u}let s,r;function o(u){s=u.type,r=u.bytesPerElement}function l(u,h){n.drawElements(A,h,s,u*r),t.update(h,A,1)}function a(u,h,p){p!==0&&(n.drawElementsInstanced(A,h,s,u*r,p),t.update(h,A,p))}function c(u,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(A,h,0,s,u,0,p);let g=0;for(let d=0;d<p;d++)g+=h[d];t.update(g,A,1)}function f(u,h,p,m){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<u.length;d++)a(u[d]/r,h[d],m[d]);else{g.multiDrawElementsInstancedWEBGL(A,h,0,s,u,0,m,0,p);let d=0;for(let b=0;b<p;b++)d+=h[b]*m[b];t.update(d,A,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=a,this.renderMultiDraw=c,this.renderMultiDrawInstances=f}function J0(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function A(s,r,o){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:A}}function k0(n,e,t){let A=new WeakMap,i=new Xt;function s(r,o,l){let a=r.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=c!==void 0?c.length:0,u=A.get(o);if(u===void 0||u.count!==f){let S=function(){V.dispose(),A.delete(o),o.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let h=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],y=0;h===!0&&(y=1),p===!0&&(y=2),m===!0&&(y=3);let w=o.attributes.position.count*y,P=1;w>e.maxTextureSize&&(P=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let B=new Float32Array(w*P*4*f),V=new ks(B,w,P,f);V.type=gn,V.needsUpdate=!0;let H=y*4;for(let I=0;I<f;I++){let O=g[I],ne=d[I],ae=b[I],le=w*P*4*I;for(let de=0;de<O.count;de++){let ge=de*H;h===!0&&(i.fromBufferAttribute(O,de),B[le+ge+0]=i.x,B[le+ge+1]=i.y,B[le+ge+2]=i.z,B[le+ge+3]=0),p===!0&&(i.fromBufferAttribute(ne,de),B[le+ge+4]=i.x,B[le+ge+5]=i.y,B[le+ge+6]=i.z,B[le+ge+7]=0),m===!0&&(i.fromBufferAttribute(ae,de),B[le+ge+8]=i.x,B[le+ge+9]=i.y,B[le+ge+10]=i.z,B[le+ge+11]=ae.itemSize===4?i.w:1)}}u={count:f,texture:V,size:new Ne(w,P)},A.set(o,u),o.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let h=0;for(let m=0;m<a.length;m++)h+=a[m];let p=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",a)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:s}}function H0(n,e,t,A){let i=new WeakMap;function s(l){let a=A.render.frame,c=l.geometry,f=e.get(l,c);if(i.get(f)!==a&&(e.update(f),i.set(f,a)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==a&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),i.set(l,a))),l.isSkinnedMesh){let u=l.skeleton;i.get(u)!==a&&(u.update(),i.set(u,a))}return f}function r(){i=new WeakMap}function o(l){let a=l.target;a.removeEventListener("dispose",o),t.remove(a.instanceMatrix),a.instanceColor!==null&&t.remove(a.instanceColor)}return{update:s,dispose:r}}var Uu=new TA,wu=new pi(1,1),Nu=new ks,Xu=new co,Vu=new Ks,Eu=[],Qu=[],vu=new Float32Array(16),yu=new Float32Array(9),xu=new Float32Array(4);function Qs(n,e,t){let A=n[0];if(A<=0||A>0)return n;let i=e*t,s=Eu[i];if(s===void 0&&(s=new Float32Array(i),Eu[i]=s),e!==0){A.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=t,n[r].toArray(s,o)}return s}function eA(n,e){if(n.length!==e.length)return!1;for(let t=0,A=n.length;t<A;t++)if(n[t]!==e[t])return!1;return!0}function tA(n,e){for(let t=0,A=e.length;t<A;t++)n[t]=e[t]}function Pa(n,e){let t=Qu[e];t===void 0&&(t=new Int32Array(e),Qu[e]=t);for(let A=0;A!==e;++A)t[A]=n.allocateTextureUnit();return t}function q0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function G0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(eA(t,e))return;n.uniform2fv(this.addr,e),tA(t,e)}}function Z0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(eA(t,e))return;n.uniform3fv(this.addr,e),tA(t,e)}}function K0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(eA(t,e))return;n.uniform4fv(this.addr,e),tA(t,e)}}function j0(n,e){let t=this.cache,A=e.elements;if(A===void 0){if(eA(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),tA(t,e)}else{if(eA(t,A))return;xu.set(A),n.uniformMatrix2fv(this.addr,!1,xu),tA(t,A)}}function _0(n,e){let t=this.cache,A=e.elements;if(A===void 0){if(eA(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),tA(t,e)}else{if(eA(t,A))return;yu.set(A),n.uniformMatrix3fv(this.addr,!1,yu),tA(t,A)}}function $0(n,e){let t=this.cache,A=e.elements;if(A===void 0){if(eA(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),tA(t,e)}else{if(eA(t,A))return;vu.set(A),n.uniformMatrix4fv(this.addr,!1,vu),tA(t,A)}}function em(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function tm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(eA(t,e))return;n.uniform2iv(this.addr,e),tA(t,e)}}function Am(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(eA(t,e))return;n.uniform3iv(this.addr,e),tA(t,e)}}function nm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(eA(t,e))return;n.uniform4iv(this.addr,e),tA(t,e)}}function im(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function sm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(eA(t,e))return;n.uniform2uiv(this.addr,e),tA(t,e)}}function rm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(eA(t,e))return;n.uniform3uiv(this.addr,e),tA(t,e)}}function om(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(eA(t,e))return;n.uniform4uiv(this.addr,e),tA(t,e)}}function am(n,e,t){let A=this.cache,i=t.allocateTextureUnit();A[0]!==i&&(n.uniform1i(this.addr,i),A[0]=i);let s;this.type===n.SAMPLER_2D_SHADOW?(wu.compareFunction=kl,s=wu):s=Uu,t.setTexture2D(e||s,i)}function lm(n,e,t){let A=this.cache,i=t.allocateTextureUnit();A[0]!==i&&(n.uniform1i(this.addr,i),A[0]=i),t.setTexture3D(e||Xu,i)}function cm(n,e,t){let A=this.cache,i=t.allocateTextureUnit();A[0]!==i&&(n.uniform1i(this.addr,i),A[0]=i),t.setTextureCube(e||Vu,i)}function fm(n,e,t){let A=this.cache,i=t.allocateTextureUnit();A[0]!==i&&(n.uniform1i(this.addr,i),A[0]=i),t.setTexture2DArray(e||Nu,i)}function um(n){switch(n){case 5126:return q0;case 35664:return G0;case 35665:return Z0;case 35666:return K0;case 35674:return j0;case 35675:return _0;case 35676:return $0;case 5124:case 35670:return em;case 35667:case 35671:return tm;case 35668:case 35672:return Am;case 35669:case 35673:return nm;case 5125:return im;case 36294:return sm;case 36295:return rm;case 36296:return om;case 35678:case 36198:case 36298:case 36306:case 35682:return am;case 35679:case 36299:case 36307:return lm;case 35680:case 36300:case 36308:case 36293:return cm;case 36289:case 36303:case 36311:case 36292:return fm}}function hm(n,e){n.uniform1fv(this.addr,e)}function dm(n,e){let t=Qs(e,this.size,2);n.uniform2fv(this.addr,t)}function gm(n,e){let t=Qs(e,this.size,3);n.uniform3fv(this.addr,t)}function pm(n,e){let t=Qs(e,this.size,4);n.uniform4fv(this.addr,t)}function mm(n,e){let t=Qs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Mm(n,e){let t=Qs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function wm(n,e){let t=Qs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Em(n,e){n.uniform1iv(this.addr,e)}function Qm(n,e){n.uniform2iv(this.addr,e)}function vm(n,e){n.uniform3iv(this.addr,e)}function ym(n,e){n.uniform4iv(this.addr,e)}function xm(n,e){n.uniform1uiv(this.addr,e)}function Im(n,e){n.uniform2uiv(this.addr,e)}function bm(n,e){n.uniform3uiv(this.addr,e)}function Sm(n,e){n.uniform4uiv(this.addr,e)}function Pm(n,e,t){let A=this.cache,i=e.length,s=Pa(t,i);eA(A,s)||(n.uniform1iv(this.addr,s),tA(A,s));for(let r=0;r!==i;++r)t.setTexture2D(e[r]||Uu,s[r])}function Cm(n,e,t){let A=this.cache,i=e.length,s=Pa(t,i);eA(A,s)||(n.uniform1iv(this.addr,s),tA(A,s));for(let r=0;r!==i;++r)t.setTexture3D(e[r]||Xu,s[r])}function Bm(n,e,t){let A=this.cache,i=e.length,s=Pa(t,i);eA(A,s)||(n.uniform1iv(this.addr,s),tA(A,s));for(let r=0;r!==i;++r)t.setTextureCube(e[r]||Vu,s[r])}function Tm(n,e,t){let A=this.cache,i=e.length,s=Pa(t,i);eA(A,s)||(n.uniform1iv(this.addr,s),tA(A,s));for(let r=0;r!==i;++r)t.setTexture2DArray(e[r]||Nu,s[r])}function Fm(n){switch(n){case 5126:return hm;case 35664:return dm;case 35665:return gm;case 35666:return pm;case 35674:return mm;case 35675:return Mm;case 35676:return wm;case 5124:case 35670:return Em;case 35667:case 35671:return Qm;case 35668:case 35672:return vm;case 35669:case 35673:return ym;case 5125:return xm;case 36294:return Im;case 36295:return bm;case 36296:return Sm;case 35678:case 36198:case 36298:case 36306:case 35682:return Pm;case 35679:case 36299:case 36307:return Cm;case 35680:case 36300:case 36308:case 36293:return Bm;case 36289:case 36303:case 36311:case 36292:return Tm}}var rc=class{constructor(e,t,A){this.id=e,this.addr=A,this.cache=[],this.type=t.type,this.setValue=um(t.type)}},oc=class{constructor(e,t,A){this.id=e,this.addr=A,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Fm(t.type)}},ac=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,A){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(e,t[o.id],A)}}},sc=/(\w+)(\])?(\[|\.)?/g;function Iu(n,e){n.seq.push(e),n.map[e.id]=e}function Dm(n,e,t){let A=n.name,i=A.length;for(sc.lastIndex=0;;){let s=sc.exec(A),r=sc.lastIndex,o=s[1],l=s[2]==="]",a=s[3];if(l&&(o=o|0),a===void 0||a==="["&&r+2===i){Iu(t,a===void 0?new rc(o,n,e):new oc(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new ac(o),Iu(t,f)),t=f}}}var Es=class{constructor(e,t){this.seq=[],this.map={};let A=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<A;++i){let s=e.getActiveUniform(t,i),r=e.getUniformLocation(t,s.name);Dm(s,r,this)}}setValue(e,t,A,i){let s=this.map[t];s!==void 0&&s.setValue(e,A,i)}setOptional(e,t,A){let i=t[A];i!==void 0&&this.setValue(e,A,i)}static upload(e,t,A,i){for(let s=0,r=t.length;s!==r;++s){let o=t[s],l=A[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let A=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];r.id in t&&A.push(r)}return A}};function bu(n,e,t){let A=n.createShader(e);return n.shaderSource(A,t),n.compileShader(A),A}var Rm=37297,zm=0;function Lm(n,e){let t=n.split(`
`),A=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let r=i;r<s;r++){let o=r+1;A.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return A.join(`
`)}var Su=new Pt;function Um(n){zt._getMatrix(Su,zt.workingColorSpace,n);let e=`mat3( ${Su.elements.map(t=>t.toFixed(4))} )`;switch(zt.getTransfer(n)){case Ws:return[e,"LinearTransferOETF"];case Nt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Pu(n,e,t){let A=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(A&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Lm(n.getShaderSource(e),o)}else return s}function Nm(n,e){let t=Um(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Xm(n,e){let t;switch(e){case Of:t="Linear";break;case Wf:t="Reinhard";break;case Yf:t="Cineon";break;case Jf:t="ACESFilmic";break;case Hf:t="AgX";break;case qf:t="Neutral";break;case kf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ia=new k;function Vm(){zt.getLuminanceCoefficients(Ia);let n=Ia.x.toFixed(4),e=Ia.y.toFixed(4),t=Ia.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Om(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xr).join(`
`)}function Wm(n){let e=[];for(let t in n){let A=n[t];A!==!1&&e.push("#define "+t+" "+A)}return e.join(`
`)}function Ym(n,e){let t={},A=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let i=0;i<A;i++){let s=n.getActiveAttrib(e,i),r=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[r]={type:s.type,location:n.getAttribLocation(e,r),locationSize:o}}return t}function xr(n){return n!==""}function Cu(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Bu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Jm=/^[ \t]*#include +<([\w\d./]+)>/gm;function lc(n){return n.replace(Jm,Hm)}var km=new Map;function Hm(n,e){let t=Bt[e];if(t===void 0){let A=km.get(e);if(A!==void 0)t=Bt[A],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,A);else throw new Error("Can not resolve #include <"+e+">")}return lc(t)}var qm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tu(n){return n.replace(qm,Gm)}function Gm(n,e,t,A){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=A.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Fu(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Zm(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===gr?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ef?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===dn&&(e="SHADOWMAP_TYPE_VSM"),e}function Km(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case xi:case Ii:e="ENVMAP_TYPE_CUBE";break;case pr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function jm(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ii:e="ENVMAP_MODE_REFRACTION";break}return e}function _m(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Xo:e="ENVMAP_BLENDING_MULTIPLY";break;case Xf:e="ENVMAP_BLENDING_MIX";break;case Vf:e="ENVMAP_BLENDING_ADD";break}return e}function $m(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,A=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:A,maxMip:t}}function e1(n,e,t,A){let i=n.getContext(),s=t.defines,r=t.vertexShader,o=t.fragmentShader,l=Zm(t),a=Km(t),c=jm(t),f=_m(t),u=$m(t),h=Om(t),p=Wm(s),m=i.createProgram(),g,d,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(xr).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(xr).join(`
`),d.length>0&&(d+=`
`)):(g=[Fu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xr).join(`
`),d=[Fu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+a:"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Tn?"#define TONE_MAPPING":"",t.toneMapping!==Tn?Bt.tonemapping_pars_fragment:"",t.toneMapping!==Tn?Xm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Bt.colorspace_pars_fragment,Nm("linearToOutputTexel",t.outputColorSpace),Vm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xr).join(`
`)),r=lc(r),r=Cu(r,t),r=Bu(r,t),o=lc(o),o=Cu(o,t),o=Bu(o,t),r=Tu(r),o=Tu(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",t.glslVersion===Hl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=b+g+r,w=b+d+o,P=bu(i,i.VERTEX_SHADER,y),B=bu(i,i.FRAGMENT_SHADER,w);i.attachShader(m,P),i.attachShader(m,B),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function V(O){if(n.debug.checkShaderErrors){let ne=i.getProgramInfoLog(m)||"",ae=i.getShaderInfoLog(P)||"",le=i.getShaderInfoLog(B)||"",de=ne.trim(),ge=ae.trim(),Fe=le.trim(),ue=!0,Ve=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(ue=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(i,m,P,B);else{let He=Pu(i,P,"vertex"),tt=Pu(i,B,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+de+`
`+He+`
`+tt)}else de!==""?console.warn("THREE.WebGLProgram: Program Info Log:",de):(ge===""||Fe==="")&&(Ve=!1);Ve&&(O.diagnostics={runnable:ue,programLog:de,vertexShader:{log:ge,prefix:g},fragmentShader:{log:Fe,prefix:d}})}i.deleteShader(P),i.deleteShader(B),H=new Es(i,m),S=Ym(i,m)}let H;this.getUniforms=function(){return H===void 0&&V(this),H};let S;this.getAttributes=function(){return S===void 0&&V(this),S};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=i.getProgramParameter(m,Rm)),I},this.destroy=function(){A.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=zm++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=P,this.fragmentShader=B,this}var t1=0,cc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,A=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(A),r=this._getShaderCacheForMaterial(e);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let A of t)A.usedTimes--,A.usedTimes===0&&this.shaderCache.delete(A.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,A=t.get(e);return A===void 0&&(A=new Set,t.set(e,A)),A}_getShaderStage(e){let t=this.shaderCache,A=t.get(e);return A===void 0&&(A=new fc(e),t.set(e,A)),A}},fc=class{constructor(e){this.id=t1++,this.code=e,this.usedTimes=0}};function A1(n,e,t,A,i,s,r){let o=new os,l=new cc,a=new Set,c=[],f=i.logarithmicDepthBuffer,u=i.vertexTextures,h=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(S){return a.add(S),S===0?"uv":`uv${S}`}function g(S,I,O,ne,ae){let le=ne.fog,de=ae.geometry,ge=S.isMeshStandardMaterial?ne.environment:null,Fe=(S.isMeshStandardMaterial?t:e).get(S.envMap||ge),ue=Fe&&Fe.mapping===pr?Fe.image.height:null,Ve=p[S.type];S.precision!==null&&(h=i.getMaxPrecision(S.precision),h!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",h,"instead."));let He=de.morphAttributes.position||de.morphAttributes.normal||de.morphAttributes.color,tt=He!==void 0?He.length:0,pt=0;de.morphAttributes.position!==void 0&&(pt=1),de.morphAttributes.normal!==void 0&&(pt=2),de.morphAttributes.color!==void 0&&(pt=3);let It,Mt,Et,we;if(Ve){let re=IA[Ve];It=re.vertexShader,Mt=re.fragmentShader}else It=S.vertexShader,Mt=S.fragmentShader,l.update(S),Et=l.getVertexShaderID(S),we=l.getFragmentShaderID(S);let Ce=n.getRenderTarget(),Ge=n.state.buffers.depth.getReversed(),$e=ae.isInstancedMesh===!0,ot=ae.isBatchedMesh===!0,Qt=!!S.map,Ft=!!S.matcap,Y=!!Fe,_=!!S.aoMap,ie=!!S.lightMap,Z=!!S.bumpMap,oe=!!S.normalMap,be=!!S.displacementMap,Se=!!S.emissiveMap,Ee=!!S.metalnessMap,qe=!!S.roughnessMap,ct=S.anisotropy>0,D=S.clearcoat>0,E=S.dispersion>0,te=S.iridescence>0,fe=S.sheen>0,Be=S.transmission>0,Qe=ct&&!!S.anisotropyMap,it=D&&!!S.clearcoatMap,Xe=D&&!!S.clearcoatNormalMap,Ke=D&&!!S.clearcoatRoughnessMap,st=te&&!!S.iridescenceMap,x=te&&!!S.iridescenceThicknessMap,W=fe&&!!S.sheenColorMap,X=fe&&!!S.sheenRoughnessMap,R=!!S.specularMap,T=!!S.specularColorMap,J=!!S.specularIntensityMap,M=Be&&!!S.transmissionMap,C=Be&&!!S.thicknessMap,v=!!S.gradientMap,L=!!S.alphaMap,z=S.alphaTest>0,F=!!S.alphaHash,j=!!S.extensions,q=Tn;S.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(q=n.toneMapping);let se={shaderID:Ve,shaderType:S.type,shaderName:S.name,vertexShader:It,fragmentShader:Mt,defines:S.defines,customVertexShaderID:Et,customFragmentShaderID:we,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:h,batching:ot,batchingColor:ot&&ae._colorsTexture!==null,instancing:$e,instancingColor:$e&&ae.instanceColor!==null,instancingMorph:$e&&ae.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:Ce===null?n.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:gi,alphaToCoverage:!!S.alphaToCoverage,map:Qt,matcap:Ft,envMap:Y,envMapMode:Y&&Fe.mapping,envMapCubeUVHeight:ue,aoMap:_,lightMap:ie,bumpMap:Z,normalMap:oe,displacementMap:u&&be,emissiveMap:Se,normalMapObjectSpace:oe&&S.normalMapType===jf,normalMapTangentSpace:oe&&S.normalMapType===Jl,metalnessMap:Ee,roughnessMap:qe,anisotropy:ct,anisotropyMap:Qe,clearcoat:D,clearcoatMap:it,clearcoatNormalMap:Xe,clearcoatRoughnessMap:Ke,dispersion:E,iridescence:te,iridescenceMap:st,iridescenceThicknessMap:x,sheen:fe,sheenColorMap:W,sheenRoughnessMap:X,specularMap:R,specularColorMap:T,specularIntensityMap:J,transmission:Be,transmissionMap:M,thicknessMap:C,gradientMap:v,opaque:S.transparent===!1&&S.blending===hi&&S.alphaToCoverage===!1,alphaMap:L,alphaTest:z,alphaHash:F,combine:S.combine,mapUv:Qt&&m(S.map.channel),aoMapUv:_&&m(S.aoMap.channel),lightMapUv:ie&&m(S.lightMap.channel),bumpMapUv:Z&&m(S.bumpMap.channel),normalMapUv:oe&&m(S.normalMap.channel),displacementMapUv:be&&m(S.displacementMap.channel),emissiveMapUv:Se&&m(S.emissiveMap.channel),metalnessMapUv:Ee&&m(S.metalnessMap.channel),roughnessMapUv:qe&&m(S.roughnessMap.channel),anisotropyMapUv:Qe&&m(S.anisotropyMap.channel),clearcoatMapUv:it&&m(S.clearcoatMap.channel),clearcoatNormalMapUv:Xe&&m(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ke&&m(S.clearcoatRoughnessMap.channel),iridescenceMapUv:st&&m(S.iridescenceMap.channel),iridescenceThicknessMapUv:x&&m(S.iridescenceThicknessMap.channel),sheenColorMapUv:W&&m(S.sheenColorMap.channel),sheenRoughnessMapUv:X&&m(S.sheenRoughnessMap.channel),specularMapUv:R&&m(S.specularMap.channel),specularColorMapUv:T&&m(S.specularColorMap.channel),specularIntensityMapUv:J&&m(S.specularIntensityMap.channel),transmissionMapUv:M&&m(S.transmissionMap.channel),thicknessMapUv:C&&m(S.thicknessMap.channel),alphaMapUv:L&&m(S.alphaMap.channel),vertexTangents:!!de.attributes.tangent&&(oe||ct),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!de.attributes.color&&de.attributes.color.itemSize===4,pointsUvs:ae.isPoints===!0&&!!de.attributes.uv&&(Qt||L),fog:!!le,useFog:S.fog===!0,fogExp2:!!le&&le.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Ge,skinning:ae.isSkinnedMesh===!0,morphTargets:de.morphAttributes.position!==void 0,morphNormals:de.morphAttributes.normal!==void 0,morphColors:de.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:pt,numDirLights:I.directional.length,numPointLights:I.point.length,numSpotLights:I.spot.length,numSpotLightMaps:I.spotLightMap.length,numRectAreaLights:I.rectArea.length,numHemiLights:I.hemi.length,numDirLightShadows:I.directionalShadowMap.length,numPointLightShadows:I.pointShadowMap.length,numSpotLightShadows:I.spotShadowMap.length,numSpotLightShadowsWithMaps:I.numSpotLightShadowsWithMaps,numLightProbes:I.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&O.length>0,shadowMapType:n.shadowMap.type,toneMapping:q,decodeVideoTexture:Qt&&S.map.isVideoTexture===!0&&zt.getTransfer(S.map.colorSpace)===Nt,decodeVideoTextureEmissive:Se&&S.emissiveMap.isVideoTexture===!0&&zt.getTransfer(S.emissiveMap.colorSpace)===Nt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===KA,flipSided:S.side===xA,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:j&&S.extensions.clipCullDistance===!0&&A.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(j&&S.extensions.multiDraw===!0||ot)&&A.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:A.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return se.vertexUv1s=a.has(1),se.vertexUv2s=a.has(2),se.vertexUv3s=a.has(3),a.clear(),se}function d(S){let I=[];if(S.shaderID?I.push(S.shaderID):(I.push(S.customVertexShaderID),I.push(S.customFragmentShaderID)),S.defines!==void 0)for(let O in S.defines)I.push(O),I.push(S.defines[O]);return S.isRawShaderMaterial===!1&&(b(I,S),y(I,S),I.push(n.outputColorSpace)),I.push(S.customProgramCacheKey),I.join()}function b(S,I){S.push(I.precision),S.push(I.outputColorSpace),S.push(I.envMapMode),S.push(I.envMapCubeUVHeight),S.push(I.mapUv),S.push(I.alphaMapUv),S.push(I.lightMapUv),S.push(I.aoMapUv),S.push(I.bumpMapUv),S.push(I.normalMapUv),S.push(I.displacementMapUv),S.push(I.emissiveMapUv),S.push(I.metalnessMapUv),S.push(I.roughnessMapUv),S.push(I.anisotropyMapUv),S.push(I.clearcoatMapUv),S.push(I.clearcoatNormalMapUv),S.push(I.clearcoatRoughnessMapUv),S.push(I.iridescenceMapUv),S.push(I.iridescenceThicknessMapUv),S.push(I.sheenColorMapUv),S.push(I.sheenRoughnessMapUv),S.push(I.specularMapUv),S.push(I.specularColorMapUv),S.push(I.specularIntensityMapUv),S.push(I.transmissionMapUv),S.push(I.thicknessMapUv),S.push(I.combine),S.push(I.fogExp2),S.push(I.sizeAttenuation),S.push(I.morphTargetsCount),S.push(I.morphAttributeCount),S.push(I.numDirLights),S.push(I.numPointLights),S.push(I.numSpotLights),S.push(I.numSpotLightMaps),S.push(I.numHemiLights),S.push(I.numRectAreaLights),S.push(I.numDirLightShadows),S.push(I.numPointLightShadows),S.push(I.numSpotLightShadows),S.push(I.numSpotLightShadowsWithMaps),S.push(I.numLightProbes),S.push(I.shadowMapType),S.push(I.toneMapping),S.push(I.numClippingPlanes),S.push(I.numClipIntersection),S.push(I.depthPacking)}function y(S,I){o.disableAll(),I.supportsVertexTextures&&o.enable(0),I.instancing&&o.enable(1),I.instancingColor&&o.enable(2),I.instancingMorph&&o.enable(3),I.matcap&&o.enable(4),I.envMap&&o.enable(5),I.normalMapObjectSpace&&o.enable(6),I.normalMapTangentSpace&&o.enable(7),I.clearcoat&&o.enable(8),I.iridescence&&o.enable(9),I.alphaTest&&o.enable(10),I.vertexColors&&o.enable(11),I.vertexAlphas&&o.enable(12),I.vertexUv1s&&o.enable(13),I.vertexUv2s&&o.enable(14),I.vertexUv3s&&o.enable(15),I.vertexTangents&&o.enable(16),I.anisotropy&&o.enable(17),I.alphaHash&&o.enable(18),I.batching&&o.enable(19),I.dispersion&&o.enable(20),I.batchingColor&&o.enable(21),I.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),I.fog&&o.enable(0),I.useFog&&o.enable(1),I.flatShading&&o.enable(2),I.logarithmicDepthBuffer&&o.enable(3),I.reversedDepthBuffer&&o.enable(4),I.skinning&&o.enable(5),I.morphTargets&&o.enable(6),I.morphNormals&&o.enable(7),I.morphColors&&o.enable(8),I.premultipliedAlpha&&o.enable(9),I.shadowMapEnabled&&o.enable(10),I.doubleSided&&o.enable(11),I.flipSided&&o.enable(12),I.useDepthPacking&&o.enable(13),I.dithering&&o.enable(14),I.transmission&&o.enable(15),I.sheen&&o.enable(16),I.opaque&&o.enable(17),I.pointsUvs&&o.enable(18),I.decodeVideoTexture&&o.enable(19),I.decodeVideoTextureEmissive&&o.enable(20),I.alphaToCoverage&&o.enable(21),S.push(o.mask)}function w(S){let I=p[S.type],O;if(I){let ne=IA[I];O=yr.clone(ne.uniforms)}else O=S.uniforms;return O}function P(S,I){let O;for(let ne=0,ae=c.length;ne<ae;ne++){let le=c[ne];if(le.cacheKey===I){O=le,++O.usedTimes;break}}return O===void 0&&(O=new e1(n,I,S,s),c.push(O)),O}function B(S){if(--S.usedTimes===0){let I=c.indexOf(S);c[I]=c[c.length-1],c.pop(),S.destroy()}}function V(S){l.remove(S)}function H(){l.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:w,acquireProgram:P,releaseProgram:B,releaseShaderCache:V,programs:c,dispose:H}}function n1(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function A(r){n.delete(r)}function i(r,o,l){n.get(r)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:A,update:i,dispose:s}}function i1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Du(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ru(){let n=[],e=0,t=[],A=[],i=[];function s(){e=0,t.length=0,A.length=0,i.length=0}function r(f,u,h,p,m,g){let d=n[e];return d===void 0?(d={id:f.id,object:f,geometry:u,material:h,groupOrder:p,renderOrder:f.renderOrder,z:m,group:g},n[e]=d):(d.id=f.id,d.object=f,d.geometry=u,d.material=h,d.groupOrder=p,d.renderOrder=f.renderOrder,d.z=m,d.group=g),e++,d}function o(f,u,h,p,m,g){let d=r(f,u,h,p,m,g);h.transmission>0?A.push(d):h.transparent===!0?i.push(d):t.push(d)}function l(f,u,h,p,m,g){let d=r(f,u,h,p,m,g);h.transmission>0?A.unshift(d):h.transparent===!0?i.unshift(d):t.unshift(d)}function a(f,u){t.length>1&&t.sort(f||i1),A.length>1&&A.sort(u||Du),i.length>1&&i.sort(u||Du)}function c(){for(let f=e,u=n.length;f<u;f++){let h=n[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:A,transparent:i,init:s,push:o,unshift:l,finish:c,sort:a}}function s1(){let n=new WeakMap;function e(A,i){let s=n.get(A),r;return s===void 0?(r=new Ru,n.set(A,[r])):i>=s.length?(r=new Ru,s.push(r)):r=s[i],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function r1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new Ct};break;case"SpotLight":t={position:new k,direction:new k,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":t={color:new Ct,position:new k,halfWidth:new k,halfHeight:new k};break}return n[e.id]=t,t}}}function o1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var a1=0;function l1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function c1(n){let e=new r1,t=o1(),A={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let a=0;a<9;a++)A.probe.push(new k);let i=new k,s=new Wt,r=new Wt;function o(a){let c=0,f=0,u=0;for(let S=0;S<9;S++)A.probe[S].set(0,0,0);let h=0,p=0,m=0,g=0,d=0,b=0,y=0,w=0,P=0,B=0,V=0;a.sort(l1);for(let S=0,I=a.length;S<I;S++){let O=a[S],ne=O.color,ae=O.intensity,le=O.distance,de=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)c+=ne.r*ae,f+=ne.g*ae,u+=ne.b*ae;else if(O.isLightProbe){for(let ge=0;ge<9;ge++)A.probe[ge].addScaledVector(O.sh.coefficients[ge],ae);V++}else if(O.isDirectionalLight){let ge=e.get(O);if(ge.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let Fe=O.shadow,ue=t.get(O);ue.shadowIntensity=Fe.intensity,ue.shadowBias=Fe.bias,ue.shadowNormalBias=Fe.normalBias,ue.shadowRadius=Fe.radius,ue.shadowMapSize=Fe.mapSize,A.directionalShadow[h]=ue,A.directionalShadowMap[h]=de,A.directionalShadowMatrix[h]=O.shadow.matrix,b++}A.directional[h]=ge,h++}else if(O.isSpotLight){let ge=e.get(O);ge.position.setFromMatrixPosition(O.matrixWorld),ge.color.copy(ne).multiplyScalar(ae),ge.distance=le,ge.coneCos=Math.cos(O.angle),ge.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),ge.decay=O.decay,A.spot[m]=ge;let Fe=O.shadow;if(O.map&&(A.spotLightMap[P]=O.map,P++,Fe.updateMatrices(O),O.castShadow&&B++),A.spotLightMatrix[m]=Fe.matrix,O.castShadow){let ue=t.get(O);ue.shadowIntensity=Fe.intensity,ue.shadowBias=Fe.bias,ue.shadowNormalBias=Fe.normalBias,ue.shadowRadius=Fe.radius,ue.shadowMapSize=Fe.mapSize,A.spotShadow[m]=ue,A.spotShadowMap[m]=de,w++}m++}else if(O.isRectAreaLight){let ge=e.get(O);ge.color.copy(ne).multiplyScalar(ae),ge.halfWidth.set(O.width*.5,0,0),ge.halfHeight.set(0,O.height*.5,0),A.rectArea[g]=ge,g++}else if(O.isPointLight){let ge=e.get(O);if(ge.color.copy(O.color).multiplyScalar(O.intensity),ge.distance=O.distance,ge.decay=O.decay,O.castShadow){let Fe=O.shadow,ue=t.get(O);ue.shadowIntensity=Fe.intensity,ue.shadowBias=Fe.bias,ue.shadowNormalBias=Fe.normalBias,ue.shadowRadius=Fe.radius,ue.shadowMapSize=Fe.mapSize,ue.shadowCameraNear=Fe.camera.near,ue.shadowCameraFar=Fe.camera.far,A.pointShadow[p]=ue,A.pointShadowMap[p]=de,A.pointShadowMatrix[p]=O.shadow.matrix,y++}A.point[p]=ge,p++}else if(O.isHemisphereLight){let ge=e.get(O);ge.skyColor.copy(O.color).multiplyScalar(ae),ge.groundColor.copy(O.groundColor).multiplyScalar(ae),A.hemi[d]=ge,d++}}g>0&&(n.has("OES_texture_float_linear")===!0?(A.rectAreaLTC1=Ze.LTC_FLOAT_1,A.rectAreaLTC2=Ze.LTC_FLOAT_2):(A.rectAreaLTC1=Ze.LTC_HALF_1,A.rectAreaLTC2=Ze.LTC_HALF_2)),A.ambient[0]=c,A.ambient[1]=f,A.ambient[2]=u;let H=A.hash;(H.directionalLength!==h||H.pointLength!==p||H.spotLength!==m||H.rectAreaLength!==g||H.hemiLength!==d||H.numDirectionalShadows!==b||H.numPointShadows!==y||H.numSpotShadows!==w||H.numSpotMaps!==P||H.numLightProbes!==V)&&(A.directional.length=h,A.spot.length=m,A.rectArea.length=g,A.point.length=p,A.hemi.length=d,A.directionalShadow.length=b,A.directionalShadowMap.length=b,A.pointShadow.length=y,A.pointShadowMap.length=y,A.spotShadow.length=w,A.spotShadowMap.length=w,A.directionalShadowMatrix.length=b,A.pointShadowMatrix.length=y,A.spotLightMatrix.length=w+P-B,A.spotLightMap.length=P,A.numSpotLightShadowsWithMaps=B,A.numLightProbes=V,H.directionalLength=h,H.pointLength=p,H.spotLength=m,H.rectAreaLength=g,H.hemiLength=d,H.numDirectionalShadows=b,H.numPointShadows=y,H.numSpotShadows=w,H.numSpotMaps=P,H.numLightProbes=V,A.version=a1++)}function l(a,c){let f=0,u=0,h=0,p=0,m=0,g=c.matrixWorldInverse;for(let d=0,b=a.length;d<b;d++){let y=a[d];if(y.isDirectionalLight){let w=A.directional[f];w.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(g),f++}else if(y.isSpotLight){let w=A.spot[h];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(g),h++}else if(y.isRectAreaLight){let w=A.rectArea[p];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),r.identity(),s.copy(y.matrixWorld),s.premultiply(g),r.extractRotation(s),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(r),w.halfHeight.applyMatrix4(r),p++}else if(y.isPointLight){let w=A.point[u];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),u++}else if(y.isHemisphereLight){let w=A.hemi[m];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:A}}function zu(n){let e=new c1(n),t=[],A=[];function i(c){a.camera=c,t.length=0,A.length=0}function s(c){t.push(c)}function r(c){A.push(c)}function o(){e.setup(t)}function l(c){e.setupView(t,c)}let a={lightsArray:t,shadowsArray:A,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:a,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:r}}function f1(n){let e=new WeakMap;function t(i,s=0){let r=e.get(i),o;return r===void 0?(o=new zu(n),e.set(i,[o])):s>=r.length?(o=new zu(n),r.push(o)):o=r[s],o}function A(){e=new WeakMap}return{get:t,dispose:A}}var u1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,h1=`uniform sampler2D shadow_pass;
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
}`;function d1(n,e,t){let A=new ls,i=new Ne,s=new Ne,r=new Xt,o=new Eo({depthPacking:Kf}),l=new Qo,a={},c=t.maxTextureSize,f={[bn]:xA,[xA]:bn,[KA]:KA},u=new $t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:u1,fragmentShader:h1}),h=u.clone();h.defines.HORIZONTAL_PASS=1;let p=new Jt;p.setAttribute("position",new qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new kt(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gr;let d=this.type;this.render=function(B,V,H){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||B.length===0)return;let S=n.getRenderTarget(),I=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),ne=n.state;ne.setBlending(on),ne.buffers.depth.getReversed()===!0?ne.buffers.color.setClear(0,0,0,0):ne.buffers.color.setClear(1,1,1,1),ne.buffers.depth.setTest(!0),ne.setScissorTest(!1);let ae=d!==dn&&this.type===dn,le=d===dn&&this.type!==dn;for(let de=0,ge=B.length;de<ge;de++){let Fe=B[de],ue=Fe.shadow;if(ue===void 0){console.warn("THREE.WebGLShadowMap:",Fe,"has no shadow.");continue}if(ue.autoUpdate===!1&&ue.needsUpdate===!1)continue;i.copy(ue.mapSize);let Ve=ue.getFrameExtents();if(i.multiply(Ve),s.copy(ue.mapSize),(i.x>c||i.y>c)&&(i.x>c&&(s.x=Math.floor(c/Ve.x),i.x=s.x*Ve.x,ue.mapSize.x=s.x),i.y>c&&(s.y=Math.floor(c/Ve.y),i.y=s.y*Ve.y,ue.mapSize.y=s.y)),ue.map===null||ae===!0||le===!0){let tt=this.type!==dn?{minFilter:qA,magFilter:qA}:{};ue.map!==null&&ue.map.dispose(),ue.map=new FA(i.x,i.y,tt),ue.map.texture.name=Fe.name+".shadowMap",ue.camera.updateProjectionMatrix()}n.setRenderTarget(ue.map),n.clear();let He=ue.getViewportCount();for(let tt=0;tt<He;tt++){let pt=ue.getViewport(tt);r.set(s.x*pt.x,s.y*pt.y,s.x*pt.z,s.y*pt.w),ne.viewport(r),ue.updateMatrices(Fe,tt),A=ue.getFrustum(),w(V,H,ue.camera,Fe,this.type)}ue.isPointLightShadow!==!0&&this.type===dn&&b(ue,H),ue.needsUpdate=!1}d=this.type,g.needsUpdate=!1,n.setRenderTarget(S,I,O)};function b(B,V){let H=e.update(m);u.defines.VSM_SAMPLES!==B.blurSamples&&(u.defines.VSM_SAMPLES=B.blurSamples,h.defines.VSM_SAMPLES=B.blurSamples,u.needsUpdate=!0,h.needsUpdate=!0),B.mapPass===null&&(B.mapPass=new FA(i.x,i.y)),u.uniforms.shadow_pass.value=B.map.texture,u.uniforms.resolution.value=B.mapSize,u.uniforms.radius.value=B.radius,n.setRenderTarget(B.mapPass),n.clear(),n.renderBufferDirect(V,null,H,u,m,null),h.uniforms.shadow_pass.value=B.mapPass.texture,h.uniforms.resolution.value=B.mapSize,h.uniforms.radius.value=B.radius,n.setRenderTarget(B.map),n.clear(),n.renderBufferDirect(V,null,H,h,m,null)}function y(B,V,H,S){let I=null,O=H.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(O!==void 0)I=O;else if(I=H.isPointLight===!0?l:o,n.localClippingEnabled&&V.clipShadows===!0&&Array.isArray(V.clippingPlanes)&&V.clippingPlanes.length!==0||V.displacementMap&&V.displacementScale!==0||V.alphaMap&&V.alphaTest>0||V.map&&V.alphaTest>0||V.alphaToCoverage===!0){let ne=I.uuid,ae=V.uuid,le=a[ne];le===void 0&&(le={},a[ne]=le);let de=le[ae];de===void 0&&(de=I.clone(),le[ae]=de,V.addEventListener("dispose",P)),I=de}if(I.visible=V.visible,I.wireframe=V.wireframe,S===dn?I.side=V.shadowSide!==null?V.shadowSide:V.side:I.side=V.shadowSide!==null?V.shadowSide:f[V.side],I.alphaMap=V.alphaMap,I.alphaTest=V.alphaToCoverage===!0?.5:V.alphaTest,I.map=V.map,I.clipShadows=V.clipShadows,I.clippingPlanes=V.clippingPlanes,I.clipIntersection=V.clipIntersection,I.displacementMap=V.displacementMap,I.displacementScale=V.displacementScale,I.displacementBias=V.displacementBias,I.wireframeLinewidth=V.wireframeLinewidth,I.linewidth=V.linewidth,H.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let ne=n.properties.get(I);ne.light=H}return I}function w(B,V,H,S,I){if(B.visible===!1)return;if(B.layers.test(V.layers)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&I===dn)&&(!B.frustumCulled||A.intersectsObject(B))){B.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,B.matrixWorld);let ae=e.update(B),le=B.material;if(Array.isArray(le)){let de=ae.groups;for(let ge=0,Fe=de.length;ge<Fe;ge++){let ue=de[ge],Ve=le[ue.materialIndex];if(Ve&&Ve.visible){let He=y(B,Ve,S,I);B.onBeforeShadow(n,B,V,H,ae,He,ue),n.renderBufferDirect(H,null,ae,He,B,ue),B.onAfterShadow(n,B,V,H,ae,He,ue)}}}else if(le.visible){let de=y(B,le,S,I);B.onBeforeShadow(n,B,V,H,ae,de,null),n.renderBufferDirect(H,null,ae,de,B,null),B.onAfterShadow(n,B,V,H,ae,de,null)}}let ne=B.children;for(let ae=0,le=ne.length;ae<le;ae++)w(ne[ae],V,H,S,I)}function P(B){B.target.removeEventListener("dispose",P);for(let H in a){let S=a[H],I=B.target.uuid;I in S&&(S[I].dispose(),delete S[I])}}}var g1={[Fo]:Do,[Ro]:Uo,[zo]:No,[di]:Lo,[Do]:Fo,[Uo]:Ro,[No]:zo,[Lo]:di};function p1(n,e){function t(){let M=!1,C=new Xt,v=null,L=new Xt(0,0,0,0);return{setMask:function(z){v!==z&&!M&&(n.colorMask(z,z,z,z),v=z)},setLocked:function(z){M=z},setClear:function(z,F,j,q,se){se===!0&&(z*=q,F*=q,j*=q),C.set(z,F,j,q),L.equals(C)===!1&&(n.clearColor(z,F,j,q),L.copy(C))},reset:function(){M=!1,v=null,L.set(-1,0,0,0)}}}function A(){let M=!1,C=!1,v=null,L=null,z=null;return{setReversed:function(F){if(C!==F){let j=e.get("EXT_clip_control");F?j.clipControlEXT(j.LOWER_LEFT_EXT,j.ZERO_TO_ONE_EXT):j.clipControlEXT(j.LOWER_LEFT_EXT,j.NEGATIVE_ONE_TO_ONE_EXT),C=F;let q=z;z=null,this.setClear(q)}},getReversed:function(){return C},setTest:function(F){F?Ce(n.DEPTH_TEST):Ge(n.DEPTH_TEST)},setMask:function(F){v!==F&&!M&&(n.depthMask(F),v=F)},setFunc:function(F){if(C&&(F=g1[F]),L!==F){switch(F){case Fo:n.depthFunc(n.NEVER);break;case Do:n.depthFunc(n.ALWAYS);break;case Ro:n.depthFunc(n.LESS);break;case di:n.depthFunc(n.LEQUAL);break;case zo:n.depthFunc(n.EQUAL);break;case Lo:n.depthFunc(n.GEQUAL);break;case Uo:n.depthFunc(n.GREATER);break;case No:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}L=F}},setLocked:function(F){M=F},setClear:function(F){z!==F&&(C&&(F=1-F),n.clearDepth(F),z=F)},reset:function(){M=!1,v=null,L=null,z=null,C=!1}}}function i(){let M=!1,C=null,v=null,L=null,z=null,F=null,j=null,q=null,se=null;return{setTest:function(re){M||(re?Ce(n.STENCIL_TEST):Ge(n.STENCIL_TEST))},setMask:function(re){C!==re&&!M&&(n.stencilMask(re),C=re)},setFunc:function(re,Me,De){(v!==re||L!==Me||z!==De)&&(n.stencilFunc(re,Me,De),v=re,L=Me,z=De)},setOp:function(re,Me,De){(F!==re||j!==Me||q!==De)&&(n.stencilOp(re,Me,De),F=re,j=Me,q=De)},setLocked:function(re){M=re},setClear:function(re){se!==re&&(n.clearStencil(re),se=re)},reset:function(){M=!1,C=null,v=null,L=null,z=null,F=null,j=null,q=null,se=null}}}let s=new t,r=new A,o=new i,l=new WeakMap,a=new WeakMap,c={},f={},u=new WeakMap,h=[],p=null,m=!1,g=null,d=null,b=null,y=null,w=null,P=null,B=null,V=new Ct(0,0,0),H=0,S=!1,I=null,O=null,ne=null,ae=null,le=null,de=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ge=!1,Fe=0,ue=n.getParameter(n.VERSION);ue.indexOf("WebGL")!==-1?(Fe=parseFloat(/^WebGL (\d)/.exec(ue)[1]),ge=Fe>=1):ue.indexOf("OpenGL ES")!==-1&&(Fe=parseFloat(/^OpenGL ES (\d)/.exec(ue)[1]),ge=Fe>=2);let Ve=null,He={},tt=n.getParameter(n.SCISSOR_BOX),pt=n.getParameter(n.VIEWPORT),It=new Xt().fromArray(tt),Mt=new Xt().fromArray(pt);function Et(M,C,v,L){let z=new Uint8Array(4),F=n.createTexture();n.bindTexture(M,F),n.texParameteri(M,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(M,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let j=0;j<v;j++)M===n.TEXTURE_3D||M===n.TEXTURE_2D_ARRAY?n.texImage3D(C,0,n.RGBA,1,1,L,0,n.RGBA,n.UNSIGNED_BYTE,z):n.texImage2D(C+j,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,z);return F}let we={};we[n.TEXTURE_2D]=Et(n.TEXTURE_2D,n.TEXTURE_2D,1),we[n.TEXTURE_CUBE_MAP]=Et(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[n.TEXTURE_2D_ARRAY]=Et(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),we[n.TEXTURE_3D]=Et(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),Ce(n.DEPTH_TEST),r.setFunc(di),Z(!1),oe(Fl),Ce(n.CULL_FACE),_(on);function Ce(M){c[M]!==!0&&(n.enable(M),c[M]=!0)}function Ge(M){c[M]!==!1&&(n.disable(M),c[M]=!1)}function $e(M,C){return f[M]!==C?(n.bindFramebuffer(M,C),f[M]=C,M===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=C),M===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=C),!0):!1}function ot(M,C){let v=h,L=!1;if(M){v=u.get(C),v===void 0&&(v=[],u.set(C,v));let z=M.textures;if(v.length!==z.length||v[0]!==n.COLOR_ATTACHMENT0){for(let F=0,j=z.length;F<j;F++)v[F]=n.COLOR_ATTACHMENT0+F;v.length=z.length,L=!0}}else v[0]!==n.BACK&&(v[0]=n.BACK,L=!0);L&&n.drawBuffers(v)}function Qt(M){return p!==M?(n.useProgram(M),p=M,!0):!1}let Ft={[Jn]:n.FUNC_ADD,[vf]:n.FUNC_SUBTRACT,[yf]:n.FUNC_REVERSE_SUBTRACT};Ft[xf]=n.MIN,Ft[If]=n.MAX;let Y={[bf]:n.ZERO,[Sf]:n.ONE,[Pf]:n.SRC_COLOR,[Ao]:n.SRC_ALPHA,[Rf]:n.SRC_ALPHA_SATURATE,[Ff]:n.DST_COLOR,[Bf]:n.DST_ALPHA,[Cf]:n.ONE_MINUS_SRC_COLOR,[no]:n.ONE_MINUS_SRC_ALPHA,[Df]:n.ONE_MINUS_DST_COLOR,[Tf]:n.ONE_MINUS_DST_ALPHA,[zf]:n.CONSTANT_COLOR,[Lf]:n.ONE_MINUS_CONSTANT_COLOR,[Uf]:n.CONSTANT_ALPHA,[Nf]:n.ONE_MINUS_CONSTANT_ALPHA};function _(M,C,v,L,z,F,j,q,se,re){if(M===on){m===!0&&(Ge(n.BLEND),m=!1);return}if(m===!1&&(Ce(n.BLEND),m=!0),M!==Qf){if(M!==g||re!==S){if((d!==Jn||w!==Jn)&&(n.blendEquation(n.FUNC_ADD),d=Jn,w=Jn),re)switch(M){case hi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Dl:n.blendFunc(n.ONE,n.ONE);break;case Rl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case zl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",M);break}else switch(M){case hi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Dl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Rl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",M);break}b=null,y=null,P=null,B=null,V.set(0,0,0),H=0,g=M,S=re}return}z=z||C,F=F||v,j=j||L,(C!==d||z!==w)&&(n.blendEquationSeparate(Ft[C],Ft[z]),d=C,w=z),(v!==b||L!==y||F!==P||j!==B)&&(n.blendFuncSeparate(Y[v],Y[L],Y[F],Y[j]),b=v,y=L,P=F,B=j),(q.equals(V)===!1||se!==H)&&(n.blendColor(q.r,q.g,q.b,se),V.copy(q),H=se),g=M,S=!1}function ie(M,C){M.side===KA?Ge(n.CULL_FACE):Ce(n.CULL_FACE);let v=M.side===xA;C&&(v=!v),Z(v),M.blending===hi&&M.transparent===!1?_(on):_(M.blending,M.blendEquation,M.blendSrc,M.blendDst,M.blendEquationAlpha,M.blendSrcAlpha,M.blendDstAlpha,M.blendColor,M.blendAlpha,M.premultipliedAlpha),r.setFunc(M.depthFunc),r.setTest(M.depthTest),r.setMask(M.depthWrite),s.setMask(M.colorWrite);let L=M.stencilWrite;o.setTest(L),L&&(o.setMask(M.stencilWriteMask),o.setFunc(M.stencilFunc,M.stencilRef,M.stencilFuncMask),o.setOp(M.stencilFail,M.stencilZFail,M.stencilZPass)),Se(M.polygonOffset,M.polygonOffsetFactor,M.polygonOffsetUnits),M.alphaToCoverage===!0?Ce(n.SAMPLE_ALPHA_TO_COVERAGE):Ge(n.SAMPLE_ALPHA_TO_COVERAGE)}function Z(M){I!==M&&(M?n.frontFace(n.CW):n.frontFace(n.CCW),I=M)}function oe(M){M!==Mf?(Ce(n.CULL_FACE),M!==O&&(M===Fl?n.cullFace(n.BACK):M===wf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ge(n.CULL_FACE),O=M}function be(M){M!==ne&&(ge&&n.lineWidth(M),ne=M)}function Se(M,C,v){M?(Ce(n.POLYGON_OFFSET_FILL),(ae!==C||le!==v)&&(n.polygonOffset(C,v),ae=C,le=v)):Ge(n.POLYGON_OFFSET_FILL)}function Ee(M){M?Ce(n.SCISSOR_TEST):Ge(n.SCISSOR_TEST)}function qe(M){M===void 0&&(M=n.TEXTURE0+de-1),Ve!==M&&(n.activeTexture(M),Ve=M)}function ct(M,C,v){v===void 0&&(Ve===null?v=n.TEXTURE0+de-1:v=Ve);let L=He[v];L===void 0&&(L={type:void 0,texture:void 0},He[v]=L),(L.type!==M||L.texture!==C)&&(Ve!==v&&(n.activeTexture(v),Ve=v),n.bindTexture(M,C||we[M]),L.type=M,L.texture=C)}function D(){let M=He[Ve];M!==void 0&&M.type!==void 0&&(n.bindTexture(M.type,null),M.type=void 0,M.texture=void 0)}function E(){try{n.compressedTexImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function te(){try{n.compressedTexImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function fe(){try{n.texSubImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function Be(){try{n.texSubImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function Qe(){try{n.compressedTexSubImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function it(){try{n.compressedTexSubImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function Xe(){try{n.texStorage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function Ke(){try{n.texStorage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function st(){try{n.texImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function x(){try{n.texImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function W(M){It.equals(M)===!1&&(n.scissor(M.x,M.y,M.z,M.w),It.copy(M))}function X(M){Mt.equals(M)===!1&&(n.viewport(M.x,M.y,M.z,M.w),Mt.copy(M))}function R(M,C){let v=a.get(C);v===void 0&&(v=new WeakMap,a.set(C,v));let L=v.get(M);L===void 0&&(L=n.getUniformBlockIndex(C,M.name),v.set(M,L))}function T(M,C){let L=a.get(C).get(M);l.get(C)!==L&&(n.uniformBlockBinding(C,L,M.__bindingPointIndex),l.set(C,L))}function J(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},Ve=null,He={},f={},u=new WeakMap,h=[],p=null,m=!1,g=null,d=null,b=null,y=null,w=null,P=null,B=null,V=new Ct(0,0,0),H=0,S=!1,I=null,O=null,ne=null,ae=null,le=null,It.set(0,0,n.canvas.width,n.canvas.height),Mt.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:Ce,disable:Ge,bindFramebuffer:$e,drawBuffers:ot,useProgram:Qt,setBlending:_,setMaterial:ie,setFlipSided:Z,setCullFace:oe,setLineWidth:be,setPolygonOffset:Se,setScissorTest:Ee,activeTexture:qe,bindTexture:ct,unbindTexture:D,compressedTexImage2D:E,compressedTexImage3D:te,texImage2D:st,texImage3D:x,updateUBOMapping:R,uniformBlockBinding:T,texStorage2D:Xe,texStorage3D:Ke,texSubImage2D:fe,texSubImage3D:Be,compressedTexSubImage2D:Qe,compressedTexSubImage3D:it,scissor:W,viewport:X,reset:J}}function m1(n,e,t,A,i,s,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),a=new Ne,c=new WeakMap,f,u=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(D,E){return h?new OffscreenCanvas(D,E):Js("canvas")}function m(D,E,te){let fe=1,Be=ct(D);if((Be.width>te||Be.height>te)&&(fe=te/Math.max(Be.width,Be.height)),fe<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let Qe=Math.floor(fe*Be.width),it=Math.floor(fe*Be.height);f===void 0&&(f=p(Qe,it));let Xe=E?p(Qe,it):f;return Xe.width=Qe,Xe.height=it,Xe.getContext("2d").drawImage(D,0,0,Qe,it),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Be.width+"x"+Be.height+") to ("+Qe+"x"+it+")."),Xe}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Be.width+"x"+Be.height+")."),D;return D}function g(D){return D.generateMipmaps}function d(D){n.generateMipmap(D)}function b(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(D,E,te,fe,Be=!1){if(D!==null){if(n[D]!==void 0)return n[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Qe=E;if(E===n.RED&&(te===n.FLOAT&&(Qe=n.R32F),te===n.HALF_FLOAT&&(Qe=n.R16F),te===n.UNSIGNED_BYTE&&(Qe=n.R8)),E===n.RED_INTEGER&&(te===n.UNSIGNED_BYTE&&(Qe=n.R8UI),te===n.UNSIGNED_SHORT&&(Qe=n.R16UI),te===n.UNSIGNED_INT&&(Qe=n.R32UI),te===n.BYTE&&(Qe=n.R8I),te===n.SHORT&&(Qe=n.R16I),te===n.INT&&(Qe=n.R32I)),E===n.RG&&(te===n.FLOAT&&(Qe=n.RG32F),te===n.HALF_FLOAT&&(Qe=n.RG16F),te===n.UNSIGNED_BYTE&&(Qe=n.RG8)),E===n.RG_INTEGER&&(te===n.UNSIGNED_BYTE&&(Qe=n.RG8UI),te===n.UNSIGNED_SHORT&&(Qe=n.RG16UI),te===n.UNSIGNED_INT&&(Qe=n.RG32UI),te===n.BYTE&&(Qe=n.RG8I),te===n.SHORT&&(Qe=n.RG16I),te===n.INT&&(Qe=n.RG32I)),E===n.RGB_INTEGER&&(te===n.UNSIGNED_BYTE&&(Qe=n.RGB8UI),te===n.UNSIGNED_SHORT&&(Qe=n.RGB16UI),te===n.UNSIGNED_INT&&(Qe=n.RGB32UI),te===n.BYTE&&(Qe=n.RGB8I),te===n.SHORT&&(Qe=n.RGB16I),te===n.INT&&(Qe=n.RGB32I)),E===n.RGBA_INTEGER&&(te===n.UNSIGNED_BYTE&&(Qe=n.RGBA8UI),te===n.UNSIGNED_SHORT&&(Qe=n.RGBA16UI),te===n.UNSIGNED_INT&&(Qe=n.RGBA32UI),te===n.BYTE&&(Qe=n.RGBA8I),te===n.SHORT&&(Qe=n.RGBA16I),te===n.INT&&(Qe=n.RGBA32I)),E===n.RGB&&(te===n.UNSIGNED_INT_5_9_9_9_REV&&(Qe=n.RGB9_E5),te===n.UNSIGNED_INT_10F_11F_11F_REV&&(Qe=n.R11F_G11F_B10F)),E===n.RGBA){let it=Be?Ws:zt.getTransfer(fe);te===n.FLOAT&&(Qe=n.RGBA32F),te===n.HALF_FLOAT&&(Qe=n.RGBA16F),te===n.UNSIGNED_BYTE&&(Qe=it===Nt?n.SRGB8_ALPHA8:n.RGBA8),te===n.UNSIGNED_SHORT_4_4_4_4&&(Qe=n.RGBA4),te===n.UNSIGNED_SHORT_5_5_5_1&&(Qe=n.RGB5_A1)}return(Qe===n.R16F||Qe===n.R32F||Qe===n.RG16F||Qe===n.RG32F||Qe===n.RGBA16F||Qe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Qe}function w(D,E){let te;return D?E===null||E===jn||E===ps?te=n.DEPTH24_STENCIL8:E===gn?te=n.DEPTH32F_STENCIL8:E===gs&&(te=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===jn||E===ps?te=n.DEPTH_COMPONENT24:E===gn?te=n.DEPTH_COMPONENT32F:E===gs&&(te=n.DEPTH_COMPONENT16),te}function P(D,E){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==qA&&D.minFilter!==BA?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function B(D){let E=D.target;E.removeEventListener("dispose",B),H(E),E.isVideoTexture&&c.delete(E)}function V(D){let E=D.target;E.removeEventListener("dispose",V),I(E)}function H(D){let E=A.get(D);if(E.__webglInit===void 0)return;let te=D.source,fe=u.get(te);if(fe){let Be=fe[E.__cacheKey];Be.usedTimes--,Be.usedTimes===0&&S(D),Object.keys(fe).length===0&&u.delete(te)}A.remove(D)}function S(D){let E=A.get(D);n.deleteTexture(E.__webglTexture);let te=D.source,fe=u.get(te);delete fe[E.__cacheKey],r.memory.textures--}function I(D){let E=A.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),A.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let fe=0;fe<6;fe++){if(Array.isArray(E.__webglFramebuffer[fe]))for(let Be=0;Be<E.__webglFramebuffer[fe].length;Be++)n.deleteFramebuffer(E.__webglFramebuffer[fe][Be]);else n.deleteFramebuffer(E.__webglFramebuffer[fe]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[fe])}else{if(Array.isArray(E.__webglFramebuffer))for(let fe=0;fe<E.__webglFramebuffer.length;fe++)n.deleteFramebuffer(E.__webglFramebuffer[fe]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let fe=0;fe<E.__webglColorRenderbuffer.length;fe++)E.__webglColorRenderbuffer[fe]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[fe]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let te=D.textures;for(let fe=0,Be=te.length;fe<Be;fe++){let Qe=A.get(te[fe]);Qe.__webglTexture&&(n.deleteTexture(Qe.__webglTexture),r.memory.textures--),A.remove(te[fe])}A.remove(D)}let O=0;function ne(){O=0}function ae(){let D=O;return D>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+i.maxTextures),O+=1,D}function le(D){let E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function de(D,E){let te=A.get(D);if(D.isVideoTexture&&Ee(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&te.__version!==D.version){let fe=D.image;if(fe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{we(te,D,E);return}}else D.isExternalTexture&&(te.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,te.__webglTexture,n.TEXTURE0+E)}function ge(D,E){let te=A.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&te.__version!==D.version){we(te,D,E);return}t.bindTexture(n.TEXTURE_2D_ARRAY,te.__webglTexture,n.TEXTURE0+E)}function Fe(D,E){let te=A.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&te.__version!==D.version){we(te,D,E);return}t.bindTexture(n.TEXTURE_3D,te.__webglTexture,n.TEXTURE0+E)}function ue(D,E){let te=A.get(D);if(D.version>0&&te.__version!==D.version){Ce(te,D,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture,n.TEXTURE0+E)}let Ve={[io]:n.REPEAT,[Yn]:n.CLAMP_TO_EDGE,[so]:n.MIRRORED_REPEAT},He={[qA]:n.NEAREST,[Gf]:n.NEAREST_MIPMAP_NEAREST,[mr]:n.NEAREST_MIPMAP_LINEAR,[BA]:n.LINEAR,[Wo]:n.LINEAR_MIPMAP_NEAREST,[Kn]:n.LINEAR_MIPMAP_LINEAR},tt={[_f]:n.NEVER,[iu]:n.ALWAYS,[$f]:n.LESS,[kl]:n.LEQUAL,[eu]:n.EQUAL,[nu]:n.GEQUAL,[tu]:n.GREATER,[Au]:n.NOTEQUAL};function pt(D,E){if(E.type===gn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===BA||E.magFilter===Wo||E.magFilter===mr||E.magFilter===Kn||E.minFilter===BA||E.minFilter===Wo||E.minFilter===mr||E.minFilter===Kn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,Ve[E.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,Ve[E.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,Ve[E.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,He[E.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,He[E.minFilter]),E.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,tt[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===qA||E.minFilter!==mr&&E.minFilter!==Kn||E.type===gn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||A.get(E).__currentAnisotropy){let te=e.get("EXT_texture_filter_anisotropic");n.texParameterf(D,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),A.get(E).__currentAnisotropy=E.anisotropy}}}function It(D,E){let te=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",B));let fe=E.source,Be=u.get(fe);Be===void 0&&(Be={},u.set(fe,Be));let Qe=le(E);if(Qe!==D.__cacheKey){Be[Qe]===void 0&&(Be[Qe]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,te=!0),Be[Qe].usedTimes++;let it=Be[D.__cacheKey];it!==void 0&&(Be[D.__cacheKey].usedTimes--,it.usedTimes===0&&S(E)),D.__cacheKey=Qe,D.__webglTexture=Be[Qe].texture}return te}function Mt(D,E,te){return Math.floor(Math.floor(D/te)/E)}function Et(D,E,te,fe){let Qe=D.updateRanges;if(Qe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,te,fe,E.data);else{Qe.sort((x,W)=>x.start-W.start);let it=0;for(let x=1;x<Qe.length;x++){let W=Qe[it],X=Qe[x],R=W.start+W.count,T=Mt(X.start,E.width,4),J=Mt(W.start,E.width,4);X.start<=R+1&&T===J&&Mt(X.start+X.count-1,E.width,4)===T?W.count=Math.max(W.count,X.start+X.count-W.start):(++it,Qe[it]=X)}Qe.length=it+1;let Xe=n.getParameter(n.UNPACK_ROW_LENGTH),Ke=n.getParameter(n.UNPACK_SKIP_PIXELS),st=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let x=0,W=Qe.length;x<W;x++){let X=Qe[x],R=Math.floor(X.start/4),T=Math.ceil(X.count/4),J=R%E.width,M=Math.floor(R/E.width),C=T,v=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,J),n.pixelStorei(n.UNPACK_SKIP_ROWS,M),t.texSubImage2D(n.TEXTURE_2D,0,J,M,C,v,te,fe,E.data)}D.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Xe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ke),n.pixelStorei(n.UNPACK_SKIP_ROWS,st)}}function we(D,E,te){let fe=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(fe=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(fe=n.TEXTURE_3D);let Be=It(D,E),Qe=E.source;t.bindTexture(fe,D.__webglTexture,n.TEXTURE0+te);let it=A.get(Qe);if(Qe.version!==it.__version||Be===!0){t.activeTexture(n.TEXTURE0+te);let Xe=zt.getPrimaries(zt.workingColorSpace),Ke=E.colorSpace===Fn?null:zt.getPrimaries(E.colorSpace),st=E.colorSpace===Fn||Xe===Ke?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let x=m(E.image,!1,i.maxTextureSize);x=qe(E,x);let W=s.convert(E.format,E.colorSpace),X=s.convert(E.type),R=y(E.internalFormat,W,X,E.colorSpace,E.isVideoTexture);pt(fe,E);let T,J=E.mipmaps,M=E.isVideoTexture!==!0,C=it.__version===void 0||Be===!0,v=Qe.dataReady,L=P(E,x);if(E.isDepthTexture)R=w(E.format===ms,E.type),C&&(M?t.texStorage2D(n.TEXTURE_2D,1,R,x.width,x.height):t.texImage2D(n.TEXTURE_2D,0,R,x.width,x.height,0,W,X,null));else if(E.isDataTexture)if(J.length>0){M&&C&&t.texStorage2D(n.TEXTURE_2D,L,R,J[0].width,J[0].height);for(let z=0,F=J.length;z<F;z++)T=J[z],M?v&&t.texSubImage2D(n.TEXTURE_2D,z,0,0,T.width,T.height,W,X,T.data):t.texImage2D(n.TEXTURE_2D,z,R,T.width,T.height,0,W,X,T.data);E.generateMipmaps=!1}else M?(C&&t.texStorage2D(n.TEXTURE_2D,L,R,x.width,x.height),v&&Et(E,x,W,X)):t.texImage2D(n.TEXTURE_2D,0,R,x.width,x.height,0,W,X,x.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){M&&C&&t.texStorage3D(n.TEXTURE_2D_ARRAY,L,R,J[0].width,J[0].height,x.depth);for(let z=0,F=J.length;z<F;z++)if(T=J[z],E.format!==jA)if(W!==null)if(M){if(v)if(E.layerUpdates.size>0){let j=$l(T.width,T.height,E.format,E.type);for(let q of E.layerUpdates){let se=T.data.subarray(q*j/T.data.BYTES_PER_ELEMENT,(q+1)*j/T.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,z,0,0,q,T.width,T.height,1,W,se)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,z,0,0,0,T.width,T.height,x.depth,W,T.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,z,R,T.width,T.height,x.depth,0,T.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else M?v&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,z,0,0,0,T.width,T.height,x.depth,W,X,T.data):t.texImage3D(n.TEXTURE_2D_ARRAY,z,R,T.width,T.height,x.depth,0,W,X,T.data)}else{M&&C&&t.texStorage2D(n.TEXTURE_2D,L,R,J[0].width,J[0].height);for(let z=0,F=J.length;z<F;z++)T=J[z],E.format!==jA?W!==null?M?v&&t.compressedTexSubImage2D(n.TEXTURE_2D,z,0,0,T.width,T.height,W,T.data):t.compressedTexImage2D(n.TEXTURE_2D,z,R,T.width,T.height,0,T.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):M?v&&t.texSubImage2D(n.TEXTURE_2D,z,0,0,T.width,T.height,W,X,T.data):t.texImage2D(n.TEXTURE_2D,z,R,T.width,T.height,0,W,X,T.data)}else if(E.isDataArrayTexture)if(M){if(C&&t.texStorage3D(n.TEXTURE_2D_ARRAY,L,R,x.width,x.height,x.depth),v)if(E.layerUpdates.size>0){let z=$l(x.width,x.height,E.format,E.type);for(let F of E.layerUpdates){let j=x.data.subarray(F*z/x.data.BYTES_PER_ELEMENT,(F+1)*z/x.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,F,x.width,x.height,1,W,X,j)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,x.width,x.height,x.depth,W,X,x.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,R,x.width,x.height,x.depth,0,W,X,x.data);else if(E.isData3DTexture)M?(C&&t.texStorage3D(n.TEXTURE_3D,L,R,x.width,x.height,x.depth),v&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,x.width,x.height,x.depth,W,X,x.data)):t.texImage3D(n.TEXTURE_3D,0,R,x.width,x.height,x.depth,0,W,X,x.data);else if(E.isFramebufferTexture){if(C)if(M)t.texStorage2D(n.TEXTURE_2D,L,R,x.width,x.height);else{let z=x.width,F=x.height;for(let j=0;j<L;j++)t.texImage2D(n.TEXTURE_2D,j,R,z,F,0,W,X,null),z>>=1,F>>=1}}else if(J.length>0){if(M&&C){let z=ct(J[0]);t.texStorage2D(n.TEXTURE_2D,L,R,z.width,z.height)}for(let z=0,F=J.length;z<F;z++)T=J[z],M?v&&t.texSubImage2D(n.TEXTURE_2D,z,0,0,W,X,T):t.texImage2D(n.TEXTURE_2D,z,R,W,X,T);E.generateMipmaps=!1}else if(M){if(C){let z=ct(x);t.texStorage2D(n.TEXTURE_2D,L,R,z.width,z.height)}v&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,W,X,x)}else t.texImage2D(n.TEXTURE_2D,0,R,W,X,x);g(E)&&d(fe),it.__version=Qe.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function Ce(D,E,te){if(E.image.length!==6)return;let fe=It(D,E),Be=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+te);let Qe=A.get(Be);if(Be.version!==Qe.__version||fe===!0){t.activeTexture(n.TEXTURE0+te);let it=zt.getPrimaries(zt.workingColorSpace),Xe=E.colorSpace===Fn?null:zt.getPrimaries(E.colorSpace),Ke=E.colorSpace===Fn||it===Xe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke);let st=E.isCompressedTexture||E.image[0].isCompressedTexture,x=E.image[0]&&E.image[0].isDataTexture,W=[];for(let F=0;F<6;F++)!st&&!x?W[F]=m(E.image[F],!0,i.maxCubemapSize):W[F]=x?E.image[F].image:E.image[F],W[F]=qe(E,W[F]);let X=W[0],R=s.convert(E.format,E.colorSpace),T=s.convert(E.type),J=y(E.internalFormat,R,T,E.colorSpace),M=E.isVideoTexture!==!0,C=Qe.__version===void 0||fe===!0,v=Be.dataReady,L=P(E,X);pt(n.TEXTURE_CUBE_MAP,E);let z;if(st){M&&C&&t.texStorage2D(n.TEXTURE_CUBE_MAP,L,J,X.width,X.height);for(let F=0;F<6;F++){z=W[F].mipmaps;for(let j=0;j<z.length;j++){let q=z[j];E.format!==jA?R!==null?M?v&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,j,0,0,q.width,q.height,R,q.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,j,J,q.width,q.height,0,q.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):M?v&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,j,0,0,q.width,q.height,R,T,q.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,j,J,q.width,q.height,0,R,T,q.data)}}}else{if(z=E.mipmaps,M&&C){z.length>0&&L++;let F=ct(W[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,L,J,F.width,F.height)}for(let F=0;F<6;F++)if(x){M?v&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,0,0,0,W[F].width,W[F].height,R,T,W[F].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,0,J,W[F].width,W[F].height,0,R,T,W[F].data);for(let j=0;j<z.length;j++){let se=z[j].image[F].image;M?v&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,j+1,0,0,se.width,se.height,R,T,se.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,j+1,J,se.width,se.height,0,R,T,se.data)}}else{M?v&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,0,0,0,R,T,W[F]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,0,J,R,T,W[F]);for(let j=0;j<z.length;j++){let q=z[j];M?v&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,j+1,0,0,R,T,q.image[F]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,j+1,J,R,T,q.image[F])}}}g(E)&&d(n.TEXTURE_CUBE_MAP),Qe.__version=Be.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function Ge(D,E,te,fe,Be,Qe){let it=s.convert(te.format,te.colorSpace),Xe=s.convert(te.type),Ke=y(te.internalFormat,it,Xe,te.colorSpace),st=A.get(E),x=A.get(te);if(x.__renderTarget=E,!st.__hasExternalTextures){let W=Math.max(1,E.width>>Qe),X=Math.max(1,E.height>>Qe);Be===n.TEXTURE_3D||Be===n.TEXTURE_2D_ARRAY?t.texImage3D(Be,Qe,Ke,W,X,E.depth,0,it,Xe,null):t.texImage2D(Be,Qe,Ke,W,X,0,it,Xe,null)}t.bindFramebuffer(n.FRAMEBUFFER,D),Se(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,Be,x.__webglTexture,0,be(E)):(Be===n.TEXTURE_2D||Be>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Be<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,fe,Be,x.__webglTexture,Qe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function $e(D,E,te){if(n.bindRenderbuffer(n.RENDERBUFFER,D),E.depthBuffer){let fe=E.depthTexture,Be=fe&&fe.isDepthTexture?fe.type:null,Qe=w(E.stencilBuffer,Be),it=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Xe=be(E);Se(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Xe,Qe,E.width,E.height):te?n.renderbufferStorageMultisample(n.RENDERBUFFER,Xe,Qe,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Qe,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,D)}else{let fe=E.textures;for(let Be=0;Be<fe.length;Be++){let Qe=fe[Be],it=s.convert(Qe.format,Qe.colorSpace),Xe=s.convert(Qe.type),Ke=y(Qe.internalFormat,it,Xe,Qe.colorSpace),st=be(E);te&&Se(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,st,Ke,E.width,E.height):Se(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,st,Ke,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Ke,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ot(D,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let fe=A.get(E.depthTexture);fe.__renderTarget=E,(!fe.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),de(E.depthTexture,0);let Be=fe.__webglTexture,Qe=be(E);if(E.depthTexture.format===ns)Se(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Be,0,Qe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Be,0);else if(E.depthTexture.format===ms)Se(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Be,0,Qe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Be,0);else throw new Error("Unknown depthTexture format")}function Qt(D){let E=A.get(D),te=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){let fe=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),fe){let Be=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,fe.removeEventListener("dispose",Be)};fe.addEventListener("dispose",Be),E.__depthDisposeCallback=Be}E.__boundDepthTexture=fe}if(D.depthTexture&&!E.__autoAllocateDepthBuffer){if(te)throw new Error("target.depthTexture not supported in Cube render targets");let fe=D.texture.mipmaps;fe&&fe.length>0?ot(E.__webglFramebuffer[0],D):ot(E.__webglFramebuffer,D)}else if(te){E.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[fe]),E.__webglDepthbuffer[fe]===void 0)E.__webglDepthbuffer[fe]=n.createRenderbuffer(),$e(E.__webglDepthbuffer[fe],D,!1);else{let Be=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Qe=E.__webglDepthbuffer[fe];n.bindRenderbuffer(n.RENDERBUFFER,Qe),n.framebufferRenderbuffer(n.FRAMEBUFFER,Be,n.RENDERBUFFER,Qe)}}else{let fe=D.texture.mipmaps;if(fe&&fe.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),$e(E.__webglDepthbuffer,D,!1);else{let Be=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Qe=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Qe),n.framebufferRenderbuffer(n.FRAMEBUFFER,Be,n.RENDERBUFFER,Qe)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ft(D,E,te){let fe=A.get(D);E!==void 0&&Ge(fe.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),te!==void 0&&Qt(D)}function Y(D){let E=D.texture,te=A.get(D),fe=A.get(E);D.addEventListener("dispose",V);let Be=D.textures,Qe=D.isWebGLCubeRenderTarget===!0,it=Be.length>1;if(it||(fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture()),fe.__version=E.version,r.memory.textures++),Qe){te.__webglFramebuffer=[];for(let Xe=0;Xe<6;Xe++)if(E.mipmaps&&E.mipmaps.length>0){te.__webglFramebuffer[Xe]=[];for(let Ke=0;Ke<E.mipmaps.length;Ke++)te.__webglFramebuffer[Xe][Ke]=n.createFramebuffer()}else te.__webglFramebuffer[Xe]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){te.__webglFramebuffer=[];for(let Xe=0;Xe<E.mipmaps.length;Xe++)te.__webglFramebuffer[Xe]=n.createFramebuffer()}else te.__webglFramebuffer=n.createFramebuffer();if(it)for(let Xe=0,Ke=Be.length;Xe<Ke;Xe++){let st=A.get(Be[Xe]);st.__webglTexture===void 0&&(st.__webglTexture=n.createTexture(),r.memory.textures++)}if(D.samples>0&&Se(D)===!1){te.__webglMultisampledFramebuffer=n.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let Xe=0;Xe<Be.length;Xe++){let Ke=Be[Xe];te.__webglColorRenderbuffer[Xe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,te.__webglColorRenderbuffer[Xe]);let st=s.convert(Ke.format,Ke.colorSpace),x=s.convert(Ke.type),W=y(Ke.internalFormat,st,x,Ke.colorSpace,D.isXRRenderTarget===!0),X=be(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,X,W,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xe,n.RENDERBUFFER,te.__webglColorRenderbuffer[Xe])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(te.__webglDepthRenderbuffer=n.createRenderbuffer(),$e(te.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Qe){t.bindTexture(n.TEXTURE_CUBE_MAP,fe.__webglTexture),pt(n.TEXTURE_CUBE_MAP,E);for(let Xe=0;Xe<6;Xe++)if(E.mipmaps&&E.mipmaps.length>0)for(let Ke=0;Ke<E.mipmaps.length;Ke++)Ge(te.__webglFramebuffer[Xe][Ke],D,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Ke);else Ge(te.__webglFramebuffer[Xe],D,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0);g(E)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(it){for(let Xe=0,Ke=Be.length;Xe<Ke;Xe++){let st=Be[Xe],x=A.get(st),W=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(W=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(W,x.__webglTexture),pt(W,st),Ge(te.__webglFramebuffer,D,st,n.COLOR_ATTACHMENT0+Xe,W,0),g(st)&&d(W)}t.unbindTexture()}else{let Xe=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Xe=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Xe,fe.__webglTexture),pt(Xe,E),E.mipmaps&&E.mipmaps.length>0)for(let Ke=0;Ke<E.mipmaps.length;Ke++)Ge(te.__webglFramebuffer[Ke],D,E,n.COLOR_ATTACHMENT0,Xe,Ke);else Ge(te.__webglFramebuffer,D,E,n.COLOR_ATTACHMENT0,Xe,0);g(E)&&d(Xe),t.unbindTexture()}D.depthBuffer&&Qt(D)}function _(D){let E=D.textures;for(let te=0,fe=E.length;te<fe;te++){let Be=E[te];if(g(Be)){let Qe=b(D),it=A.get(Be).__webglTexture;t.bindTexture(Qe,it),d(Qe),t.unbindTexture()}}}let ie=[],Z=[];function oe(D){if(D.samples>0){if(Se(D)===!1){let E=D.textures,te=D.width,fe=D.height,Be=n.COLOR_BUFFER_BIT,Qe=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,it=A.get(D),Xe=E.length>1;if(Xe)for(let st=0;st<E.length;st++)t.bindFramebuffer(n.FRAMEBUFFER,it.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+st,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,it.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+st,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,it.__webglMultisampledFramebuffer);let Ke=D.texture.mipmaps;Ke&&Ke.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,it.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,it.__webglFramebuffer);for(let st=0;st<E.length;st++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(Be|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(Be|=n.STENCIL_BUFFER_BIT)),Xe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,it.__webglColorRenderbuffer[st]);let x=A.get(E[st]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,x,0)}n.blitFramebuffer(0,0,te,fe,0,0,te,fe,Be,n.NEAREST),l===!0&&(ie.length=0,Z.length=0,ie.push(n.COLOR_ATTACHMENT0+st),D.depthBuffer&&D.resolveDepthBuffer===!1&&(ie.push(Qe),Z.push(Qe),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Z)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ie))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Xe)for(let st=0;st<E.length;st++){t.bindFramebuffer(n.FRAMEBUFFER,it.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+st,n.RENDERBUFFER,it.__webglColorRenderbuffer[st]);let x=A.get(E[st]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,it.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+st,n.TEXTURE_2D,x,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,it.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){let E=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function be(D){return Math.min(i.maxSamples,D.samples)}function Se(D){let E=A.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ee(D){let E=r.render.frame;c.get(D)!==E&&(c.set(D,E),D.update())}function qe(D,E){let te=D.colorSpace,fe=D.format,Be=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||te!==gi&&te!==Fn&&(zt.getTransfer(te)===Nt?(fe!==jA||Be!==an)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",te)),E}function ct(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(a.width=D.naturalWidth||D.width,a.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(a.width=D.displayWidth,a.height=D.displayHeight):(a.width=D.width,a.height=D.height),a}this.allocateTextureUnit=ae,this.resetTextureUnits=ne,this.setTexture2D=de,this.setTexture2DArray=ge,this.setTexture3D=Fe,this.setTextureCube=ue,this.rebindTextures=Ft,this.setupRenderTarget=Y,this.updateRenderTargetMipmap=_,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=Ge,this.useMultisampledRTT=Se}function M1(n,e){function t(A,i=Fn){let s,r=zt.getTransfer(i);if(A===an)return n.UNSIGNED_BYTE;if(A===Jo)return n.UNSIGNED_SHORT_4_4_4_4;if(A===ko)return n.UNSIGNED_SHORT_5_5_5_1;if(A===Xl)return n.UNSIGNED_INT_5_9_9_9_REV;if(A===Vl)return n.UNSIGNED_INT_10F_11F_11F_REV;if(A===Ul)return n.BYTE;if(A===Nl)return n.SHORT;if(A===gs)return n.UNSIGNED_SHORT;if(A===Yo)return n.INT;if(A===jn)return n.UNSIGNED_INT;if(A===gn)return n.FLOAT;if(A===_n)return n.HALF_FLOAT;if(A===Ol)return n.ALPHA;if(A===Wl)return n.RGB;if(A===jA)return n.RGBA;if(A===ns)return n.DEPTH_COMPONENT;if(A===ms)return n.DEPTH_STENCIL;if(A===Mr)return n.RED;if(A===Ho)return n.RED_INTEGER;if(A===Yl)return n.RG;if(A===qo)return n.RG_INTEGER;if(A===Go)return n.RGBA_INTEGER;if(A===wr||A===Er||A===Qr||A===vr)if(r===Nt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(A===wr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(A===Er)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(A===Qr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(A===vr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(A===wr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(A===Er)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(A===Qr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(A===vr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(A===Zo||A===Ko||A===jo||A===_o)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(A===Zo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(A===Ko)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(A===jo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(A===_o)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(A===$o||A===ea||A===ta)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(A===$o||A===ea)return r===Nt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(A===ta)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(A===Aa||A===na||A===ia||A===sa||A===ra||A===oa||A===aa||A===la||A===ca||A===fa||A===ua||A===ha||A===da||A===ga)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(A===Aa)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(A===na)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(A===ia)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(A===sa)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(A===ra)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(A===oa)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(A===aa)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(A===la)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(A===ca)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(A===fa)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(A===ua)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(A===ha)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(A===da)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(A===ga)return r===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(A===pa||A===ma||A===Ma)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(A===pa)return r===Nt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(A===ma)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(A===Ma)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(A===wa||A===Ea||A===Qa||A===va)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(A===wa)return s.COMPRESSED_RED_RGTC1_EXT;if(A===Ea)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(A===Qa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(A===va)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return A===ps?n.UNSIGNED_INT_24_8:n[A]!==void 0?n[A]:null}return{convert:t}}var w1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,E1=`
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

}`,uc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let A=new _s(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=A}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,A=new $t({vertexShader:w1,fragmentShader:E1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new kt(new VA(20,20),A)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hc=class extends Sn{constructor(e,t){super();let A=this,i=null,s=1,r=null,o="local-floor",l=1,a=null,c=null,f=null,u=null,h=null,p=null,m=typeof XRWebGLBinding<"u",g=new uc,d={},b=t.getContextAttributes(),y=null,w=null,P=[],B=[],V=new Ne,H=null,S=new hA;S.viewport=new Xt;let I=new hA;I.viewport=new Xt;let O=[S,I],ne=new To,ae=null,le=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(we){let Ce=P[we];return Ce===void 0&&(Ce=new as,P[we]=Ce),Ce.getTargetRaySpace()},this.getControllerGrip=function(we){let Ce=P[we];return Ce===void 0&&(Ce=new as,P[we]=Ce),Ce.getGripSpace()},this.getHand=function(we){let Ce=P[we];return Ce===void 0&&(Ce=new as,P[we]=Ce),Ce.getHandSpace()};function de(we){let Ce=B.indexOf(we.inputSource);if(Ce===-1)return;let Ge=P[Ce];Ge!==void 0&&(Ge.update(we.inputSource,we.frame,a||r),Ge.dispatchEvent({type:we.type,data:we.inputSource}))}function ge(){i.removeEventListener("select",de),i.removeEventListener("selectstart",de),i.removeEventListener("selectend",de),i.removeEventListener("squeeze",de),i.removeEventListener("squeezestart",de),i.removeEventListener("squeezeend",de),i.removeEventListener("end",ge),i.removeEventListener("inputsourceschange",Fe);for(let we=0;we<P.length;we++){let Ce=B[we];Ce!==null&&(B[we]=null,P[we].disconnect(Ce))}ae=null,le=null,g.reset();for(let we in d)delete d[we];e.setRenderTarget(y),h=null,u=null,f=null,i=null,w=null,Et.stop(),A.isPresenting=!1,e.setPixelRatio(H),e.setSize(V.width,V.height,!1),A.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(we){s=we,A.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(we){o=we,A.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return a||r},this.setReferenceSpace=function(we){a=we},this.getBaseLayer=function(){return u!==null?u:h},this.getBinding=function(){return f===null&&m&&(f=new XRWebGLBinding(i,t)),f},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(we){if(i=we,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",de),i.addEventListener("selectstart",de),i.addEventListener("selectend",de),i.addEventListener("squeeze",de),i.addEventListener("squeezestart",de),i.addEventListener("squeezeend",de),i.addEventListener("end",ge),i.addEventListener("inputsourceschange",Fe),b.xrCompatible!==!0&&await t.makeXRCompatible(),H=e.getPixelRatio(),e.getSize(V),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ge=null,$e=null,ot=null;b.depth&&(ot=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ge=b.stencil?ms:ns,$e=b.stencil?ps:jn);let Qt={colorFormat:t.RGBA8,depthFormat:ot,scaleFactor:s};f=this.getBinding(),u=f.createProjectionLayer(Qt),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),w=new FA(u.textureWidth,u.textureHeight,{format:jA,type:an,depthTexture:new pi(u.textureWidth,u.textureHeight,$e,void 0,void 0,void 0,void 0,void 0,void 0,Ge),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let Ge={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(i,t,Ge),i.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),w=new FA(h.framebufferWidth,h.framebufferHeight,{format:jA,type:an,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),a=null,r=await i.requestReferenceSpace(o),Et.setContext(i),Et.start(),A.isPresenting=!0,A.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Fe(we){for(let Ce=0;Ce<we.removed.length;Ce++){let Ge=we.removed[Ce],$e=B.indexOf(Ge);$e>=0&&(B[$e]=null,P[$e].disconnect(Ge))}for(let Ce=0;Ce<we.added.length;Ce++){let Ge=we.added[Ce],$e=B.indexOf(Ge);if($e===-1){for(let Qt=0;Qt<P.length;Qt++)if(Qt>=B.length){B.push(Ge),$e=Qt;break}else if(B[Qt]===null){B[Qt]=Ge,$e=Qt;break}if($e===-1)break}let ot=P[$e];ot&&ot.connect(Ge)}}let ue=new k,Ve=new k;function He(we,Ce,Ge){ue.setFromMatrixPosition(Ce.matrixWorld),Ve.setFromMatrixPosition(Ge.matrixWorld);let $e=ue.distanceTo(Ve),ot=Ce.projectionMatrix.elements,Qt=Ge.projectionMatrix.elements,Ft=ot[14]/(ot[10]-1),Y=ot[14]/(ot[10]+1),_=(ot[9]+1)/ot[5],ie=(ot[9]-1)/ot[5],Z=(ot[8]-1)/ot[0],oe=(Qt[8]+1)/Qt[0],be=Ft*Z,Se=Ft*oe,Ee=$e/(-Z+oe),qe=Ee*-Z;if(Ce.matrixWorld.decompose(we.position,we.quaternion,we.scale),we.translateX(qe),we.translateZ(Ee),we.matrixWorld.compose(we.position,we.quaternion,we.scale),we.matrixWorldInverse.copy(we.matrixWorld).invert(),ot[10]===-1)we.projectionMatrix.copy(Ce.projectionMatrix),we.projectionMatrixInverse.copy(Ce.projectionMatrixInverse);else{let ct=Ft+Ee,D=Y+Ee,E=be-qe,te=Se+($e-qe),fe=_*Y/D*ct,Be=ie*Y/D*ct;we.projectionMatrix.makePerspective(E,te,fe,Be,ct,D),we.projectionMatrixInverse.copy(we.projectionMatrix).invert()}}function tt(we,Ce){Ce===null?we.matrixWorld.copy(we.matrix):we.matrixWorld.multiplyMatrices(Ce.matrixWorld,we.matrix),we.matrixWorldInverse.copy(we.matrixWorld).invert()}this.updateCamera=function(we){if(i===null)return;let Ce=we.near,Ge=we.far;g.texture!==null&&(g.depthNear>0&&(Ce=g.depthNear),g.depthFar>0&&(Ge=g.depthFar)),ne.near=I.near=S.near=Ce,ne.far=I.far=S.far=Ge,(ae!==ne.near||le!==ne.far)&&(i.updateRenderState({depthNear:ne.near,depthFar:ne.far}),ae=ne.near,le=ne.far),ne.layers.mask=we.layers.mask|6,S.layers.mask=ne.layers.mask&3,I.layers.mask=ne.layers.mask&5;let $e=we.parent,ot=ne.cameras;tt(ne,$e);for(let Qt=0;Qt<ot.length;Qt++)tt(ot[Qt],$e);ot.length===2?He(ne,S,I):ne.projectionMatrix.copy(S.projectionMatrix),pt(we,ne,$e)};function pt(we,Ce,Ge){Ge===null?we.matrix.copy(Ce.matrixWorld):(we.matrix.copy(Ge.matrixWorld),we.matrix.invert(),we.matrix.multiply(Ce.matrixWorld)),we.matrix.decompose(we.position,we.quaternion,we.scale),we.updateMatrixWorld(!0),we.projectionMatrix.copy(Ce.projectionMatrix),we.projectionMatrixInverse.copy(Ce.projectionMatrixInverse),we.isPerspectiveCamera&&(we.fov=is*2*Math.atan(1/we.projectionMatrix.elements[5]),we.zoom=1)}this.getCamera=function(){return ne},this.getFoveation=function(){if(!(u===null&&h===null))return l},this.setFoveation=function(we){l=we,u!==null&&(u.fixedFoveation=we),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=we)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(ne)},this.getCameraTexture=function(we){return d[we]};let It=null;function Mt(we,Ce){if(c=Ce.getViewerPose(a||r),p=Ce,c!==null){let Ge=c.views;h!==null&&(e.setRenderTargetFramebuffer(w,h.framebuffer),e.setRenderTarget(w));let $e=!1;Ge.length!==ne.cameras.length&&(ne.cameras.length=0,$e=!0);for(let Y=0;Y<Ge.length;Y++){let _=Ge[Y],ie=null;if(h!==null)ie=h.getViewport(_);else{let oe=f.getViewSubImage(u,_);ie=oe.viewport,Y===0&&(e.setRenderTargetTextures(w,oe.colorTexture,oe.depthStencilTexture),e.setRenderTarget(w))}let Z=O[Y];Z===void 0&&(Z=new hA,Z.layers.enable(Y),Z.viewport=new Xt,O[Y]=Z),Z.matrix.fromArray(_.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(_.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(ie.x,ie.y,ie.width,ie.height),Y===0&&(ne.matrix.copy(Z.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale)),$e===!0&&ne.cameras.push(Z)}let ot=i.enabledFeatures;if(ot&&ot.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&m){f=A.getBinding();let Y=f.getDepthInformation(Ge[0]);Y&&Y.isValid&&Y.texture&&g.init(Y,i.renderState)}if(ot&&ot.includes("camera-access")&&m){e.state.unbindTexture(),f=A.getBinding();for(let Y=0;Y<Ge.length;Y++){let _=Ge[Y].camera;if(_){let ie=d[_];ie||(ie=new _s,d[_]=ie);let Z=f.getCameraImage(_);ie.sourceTexture=Z}}}}for(let Ge=0;Ge<P.length;Ge++){let $e=B[Ge],ot=P[Ge];$e!==null&&ot!==void 0&&ot.update($e,Ce,a||r)}It&&It(we,Ce),Ce.detectedPlanes&&A.dispatchEvent({type:"planesdetected",data:Ce}),p=null}let Et=new Lu;Et.setAnimationLoop(Mt),this.setAnimationLoop=function(we){It=we},this.dispose=function(){}}},Pi=new rn,Q1=new Wt;function v1(n,e){function t(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function A(g,d){d.color.getRGB(g.fogColor.value,Zl(n)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function i(g,d,b,y,w){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(g,d):d.isMeshToonMaterial?(s(g,d),f(g,d)):d.isMeshPhongMaterial?(s(g,d),c(g,d)):d.isMeshStandardMaterial?(s(g,d),u(g,d),d.isMeshPhysicalMaterial&&h(g,d,w)):d.isMeshMatcapMaterial?(s(g,d),p(g,d)):d.isMeshDepthMaterial?s(g,d):d.isMeshDistanceMaterial?(s(g,d),m(g,d)):d.isMeshNormalMaterial?s(g,d):d.isLineBasicMaterial?(r(g,d),d.isLineDashedMaterial&&o(g,d)):d.isPointsMaterial?l(g,d,b,y):d.isSpriteMaterial?a(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,t(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===xA&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,t(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===xA&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,t(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,t(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let b=e.get(d),y=b.envMap,w=b.envMapRotation;y&&(g.envMap.value=y,Pi.copy(w),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),g.envMapRotation.value.setFromMatrix4(Q1.makeRotationFromEuler(Pi)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,g.aoMapTransform))}function r(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform))}function o(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function l(g,d,b,y){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*b,g.scale.value=y*.5,d.map&&(g.map.value=d.map,t(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function a(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function f(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function u(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function h(g,d,b){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===xA&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,d){d.matcap&&(g.matcap.value=d.matcap)}function m(g,d){let b=e.get(d).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:A,refreshMaterialUniforms:i}}function y1(n,e,t,A){let i={},s={},r=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,y){let w=y.program;A.uniformBlockBinding(b,w)}function a(b,y){let w=i[b.id];w===void 0&&(p(b),w=c(b),i[b.id]=w,b.addEventListener("dispose",g));let P=y.program;A.updateUBOMapping(b,P);let B=e.render.frame;s[b.id]!==B&&(u(b),s[b.id]=B)}function c(b){let y=f();b.__bindingPointIndex=y;let w=n.createBuffer(),P=b.__size,B=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,P,B),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,w),w}function f(){for(let b=0;b<o;b++)if(r.indexOf(b)===-1)return r.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let y=i[b.id],w=b.uniforms,P=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let B=0,V=w.length;B<V;B++){let H=Array.isArray(w[B])?w[B]:[w[B]];for(let S=0,I=H.length;S<I;S++){let O=H[S];if(h(O,B,S,P)===!0){let ne=O.__offset,ae=Array.isArray(O.value)?O.value:[O.value],le=0;for(let de=0;de<ae.length;de++){let ge=ae[de],Fe=m(ge);typeof ge=="number"||typeof ge=="boolean"?(O.__data[0]=ge,n.bufferSubData(n.UNIFORM_BUFFER,ne+le,O.__data)):ge.isMatrix3?(O.__data[0]=ge.elements[0],O.__data[1]=ge.elements[1],O.__data[2]=ge.elements[2],O.__data[3]=0,O.__data[4]=ge.elements[3],O.__data[5]=ge.elements[4],O.__data[6]=ge.elements[5],O.__data[7]=0,O.__data[8]=ge.elements[6],O.__data[9]=ge.elements[7],O.__data[10]=ge.elements[8],O.__data[11]=0):(ge.toArray(O.__data,le),le+=Fe.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,ne,O.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(b,y,w,P){let B=b.value,V=y+"_"+w;if(P[V]===void 0)return typeof B=="number"||typeof B=="boolean"?P[V]=B:P[V]=B.clone(),!0;{let H=P[V];if(typeof B=="number"||typeof B=="boolean"){if(H!==B)return P[V]=B,!0}else if(H.equals(B)===!1)return H.copy(B),!0}return!1}function p(b){let y=b.uniforms,w=0,P=16;for(let V=0,H=y.length;V<H;V++){let S=Array.isArray(y[V])?y[V]:[y[V]];for(let I=0,O=S.length;I<O;I++){let ne=S[I],ae=Array.isArray(ne.value)?ne.value:[ne.value];for(let le=0,de=ae.length;le<de;le++){let ge=ae[le],Fe=m(ge),ue=w%P,Ve=ue%Fe.boundary,He=ue+Ve;w+=Ve,He!==0&&P-He<Fe.storage&&(w+=P-He),ne.__data=new Float32Array(Fe.storage/Float32Array.BYTES_PER_ELEMENT),ne.__offset=w,w+=Fe.storage}}}let B=w%P;return B>0&&(w+=P-B),b.__size=w,b.__cache={},this}function m(b){let y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=48,y.storage=48):b.isMatrix4?(y.boundary=64,y.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),y}function g(b){let y=b.target;y.removeEventListener("dispose",g);let w=r.indexOf(y.__bindingPointIndex);r.splice(w,1),n.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function d(){for(let b in i)n.deleteBuffer(i[b]);r=[],i={},s={}}return{bind:l,update:a,dispose:d}}var Sa=class{constructor(e={}){let{canvas:t=su(),context:A=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:a=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let h;if(A!==null){if(typeof WebGLRenderingContext<"u"&&A instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=A.getContextAttributes().alpha}else h=r;let p=new Uint32Array(4),m=new Int32Array(4),g=null,d=null,b=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Tn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,P=!1;this._outputColorSpace=yA;let B=0,V=0,H=null,S=-1,I=null,O=new Xt,ne=new Xt,ae=null,le=new Ct(0),de=0,ge=t.width,Fe=t.height,ue=1,Ve=null,He=null,tt=new Xt(0,0,ge,Fe),pt=new Xt(0,0,ge,Fe),It=!1,Mt=new ls,Et=!1,we=!1,Ce=new Wt,Ge=new k,$e=new Xt,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qt=!1;function Ft(){return H===null?ue:1}let Y=A;function _(Q,U){return t.getContext(Q,U)}try{let Q={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:a,powerPreference:c,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",v,!1),t.addEventListener("webglcontextrestored",L,!1),t.addEventListener("webglcontextcreationerror",z,!1),Y===null){let U="webgl2";if(Y=_(U,Q),Y===null)throw _(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(Q){throw console.error("THREE.WebGLRenderer: "+Q.message),Q}let ie,Z,oe,be,Se,Ee,qe,ct,D,E,te,fe,Be,Qe,it,Xe,Ke,st,x,W,X,R,T,J;function M(){ie=new O0(Y),ie.init(),R=new M1(Y,ie),Z=new R0(Y,ie,e,R),oe=new p1(Y,ie),Z.reversedDepthBuffer&&u&&oe.buffers.depth.setReversed(!0),be=new J0(Y),Se=new n1,Ee=new m1(Y,ie,oe,Se,Z,R,be),qe=new L0(w),ct=new V0(w),D=new Kd(Y),T=new F0(Y,D),E=new W0(Y,D,be,T),te=new H0(Y,E,D,be),x=new k0(Y,Z,Ee),Xe=new z0(Se),fe=new A1(w,qe,ct,ie,Z,T,Xe),Be=new v1(w,Se),Qe=new s1,it=new f1(ie),st=new T0(w,qe,ct,oe,te,h,l),Ke=new d1(w,te,Z),J=new y1(Y,be,Z,oe),W=new D0(Y,ie,be),X=new Y0(Y,ie,be),be.programs=fe.programs,w.capabilities=Z,w.extensions=ie,w.properties=Se,w.renderLists=Qe,w.shadowMap=Ke,w.state=oe,w.info=be}M();let C=new hc(w,Y);this.xr=C,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let Q=ie.get("WEBGL_lose_context");Q&&Q.loseContext()},this.forceContextRestore=function(){let Q=ie.get("WEBGL_lose_context");Q&&Q.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(Q){Q!==void 0&&(ue=Q,this.setSize(ge,Fe,!1))},this.getSize=function(Q){return Q.set(ge,Fe)},this.setSize=function(Q,U,K=!0){if(C.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ge=Q,Fe=U,t.width=Math.floor(Q*ue),t.height=Math.floor(U*ue),K===!0&&(t.style.width=Q+"px",t.style.height=U+"px"),this.setViewport(0,0,Q,U)},this.getDrawingBufferSize=function(Q){return Q.set(ge*ue,Fe*ue).floor()},this.setDrawingBufferSize=function(Q,U,K){ge=Q,Fe=U,ue=K,t.width=Math.floor(Q*K),t.height=Math.floor(U*K),this.setViewport(0,0,Q,U)},this.getCurrentViewport=function(Q){return Q.copy(O)},this.getViewport=function(Q){return Q.copy(tt)},this.setViewport=function(Q,U,K,$){Q.isVector4?tt.set(Q.x,Q.y,Q.z,Q.w):tt.set(Q,U,K,$),oe.viewport(O.copy(tt).multiplyScalar(ue).round())},this.getScissor=function(Q){return Q.copy(pt)},this.setScissor=function(Q,U,K,$){Q.isVector4?pt.set(Q.x,Q.y,Q.z,Q.w):pt.set(Q,U,K,$),oe.scissor(ne.copy(pt).multiplyScalar(ue).round())},this.getScissorTest=function(){return It},this.setScissorTest=function(Q){oe.setScissorTest(It=Q)},this.setOpaqueSort=function(Q){Ve=Q},this.setTransparentSort=function(Q){He=Q},this.getClearColor=function(Q){return Q.copy(st.getClearColor())},this.setClearColor=function(){st.setClearColor(...arguments)},this.getClearAlpha=function(){return st.getClearAlpha()},this.setClearAlpha=function(){st.setClearAlpha(...arguments)},this.clear=function(Q=!0,U=!0,K=!0){let $=0;if(Q){let N=!1;if(H!==null){let he=H.texture.format;N=he===Go||he===qo||he===Ho}if(N){let he=H.texture.type,Te=he===an||he===jn||he===gs||he===ps||he===Jo||he===ko,Ue=st.getClearColor(),Oe=st.getClearAlpha(),at=Ue.r,lt=Ue.g,xe=Ue.b;Te?(p[0]=at,p[1]=lt,p[2]=xe,p[3]=Oe,Y.clearBufferuiv(Y.COLOR,0,p)):(m[0]=at,m[1]=lt,m[2]=xe,m[3]=Oe,Y.clearBufferiv(Y.COLOR,0,m))}else $|=Y.COLOR_BUFFER_BIT}U&&($|=Y.DEPTH_BUFFER_BIT),K&&($|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",v,!1),t.removeEventListener("webglcontextrestored",L,!1),t.removeEventListener("webglcontextcreationerror",z,!1),st.dispose(),Qe.dispose(),it.dispose(),Se.dispose(),qe.dispose(),ct.dispose(),te.dispose(),T.dispose(),J.dispose(),fe.dispose(),C.dispose(),C.removeEventListener("sessionstart",De),C.removeEventListener("sessionend",G),me.stop()};function v(Q){Q.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function L(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let Q=be.autoReset,U=Ke.enabled,K=Ke.autoUpdate,$=Ke.needsUpdate,N=Ke.type;M(),be.autoReset=Q,Ke.enabled=U,Ke.autoUpdate=K,Ke.needsUpdate=$,Ke.type=N}function z(Q){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",Q.statusMessage)}function F(Q){let U=Q.target;U.removeEventListener("dispose",F),j(U)}function j(Q){q(Q),Se.remove(Q)}function q(Q){let U=Se.get(Q).programs;U!==void 0&&(U.forEach(function(K){fe.releaseProgram(K)}),Q.isShaderMaterial&&fe.releaseShaderCache(Q))}this.renderBufferDirect=function(Q,U,K,$,N,he){U===null&&(U=ot);let Te=N.isMesh&&N.matrixWorld.determinant()<0,Ue=ze(Q,U,K,$,N);oe.setMaterial($,Te);let Oe=K.index,at=1;if($.wireframe===!0){if(Oe=E.getWireframeAttribute(K),Oe===void 0)return;at=2}let lt=K.drawRange,xe=K.attributes.position,dt=lt.start*at,vt=(lt.start+lt.count)*at;he!==null&&(dt=Math.max(dt,he.start*at),vt=Math.min(vt,(he.start+he.count)*at)),Oe!==null?(dt=Math.max(dt,0),vt=Math.min(vt,Oe.count)):xe!=null&&(dt=Math.max(dt,0),vt=Math.min(vt,xe.count));let ke=vt-dt;if(ke<0||ke===1/0)return;T.setup(N,$,Ue,K,Oe);let mt,wt=W;if(Oe!==null&&(mt=D.get(Oe),wt=X,wt.setIndex(mt)),N.isMesh)$.wireframe===!0?(oe.setLineWidth($.wireframeLinewidth*Ft()),wt.setMode(Y.LINES)):wt.setMode(Y.TRIANGLES);else if(N.isLine){let ht=$.linewidth;ht===void 0&&(ht=1),oe.setLineWidth(ht*Ft()),N.isLineSegments?wt.setMode(Y.LINES):N.isLineLoop?wt.setMode(Y.LINE_LOOP):wt.setMode(Y.LINE_STRIP)}else N.isPoints?wt.setMode(Y.POINTS):N.isSprite&&wt.setMode(Y.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)ss("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),wt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(ie.get("WEBGL_multi_draw"))wt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let ht=N._multiDrawStarts,Tt=N._multiDrawCounts,yt=N._multiDrawCount,Yt=Oe?D.get(Oe).bytesPerElement:1,PA=Se.get($).currentProgram.getUniforms();for(let cA=0;cA<yt;cA++)PA.setValue(Y,"_gl_DrawID",cA),wt.render(ht[cA]/Yt,Tt[cA])}else if(N.isInstancedMesh)wt.renderInstances(dt,ke,N.count);else if(K.isInstancedBufferGeometry){let ht=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Tt=Math.min(K.instanceCount,ht);wt.renderInstances(dt,ke,Tt)}else wt.render(dt,ke)};function se(Q,U,K){Q.transparent===!0&&Q.side===KA&&Q.forceSinglePass===!1?(Q.side=xA,Q.needsUpdate=!0,Ie(Q,U,K),Q.side=bn,Q.needsUpdate=!0,Ie(Q,U,K),Q.side=KA):Ie(Q,U,K)}this.compile=function(Q,U,K=null){K===null&&(K=Q),d=it.get(K),d.init(U),y.push(d),K.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(d.pushLight(N),N.castShadow&&d.pushShadow(N))}),Q!==K&&Q.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(d.pushLight(N),N.castShadow&&d.pushShadow(N))}),d.setupLights();let $=new Set;return Q.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let he=N.material;if(he)if(Array.isArray(he))for(let Te=0;Te<he.length;Te++){let Ue=he[Te];se(Ue,K,N),$.add(Ue)}else se(he,K,N),$.add(he)}),d=y.pop(),$},this.compileAsync=function(Q,U,K=null){let $=this.compile(Q,U,K);return new Promise(N=>{function he(){if($.forEach(function(Te){Se.get(Te).currentProgram.isReady()&&$.delete(Te)}),$.size===0){N(Q);return}setTimeout(he,10)}ie.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let re=null;function Me(Q){re&&re(Q)}function De(){me.stop()}function G(){me.start()}let me=new Lu;me.setAnimationLoop(Me),typeof self<"u"&&me.setContext(self),this.setAnimationLoop=function(Q){re=Q,C.setAnimationLoop(Q),Q===null?me.stop():me.start()},C.addEventListener("sessionstart",De),C.addEventListener("sessionend",G),this.render=function(Q,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),C.enabled===!0&&C.isPresenting===!0&&(C.cameraAutoUpdate===!0&&C.updateCamera(U),U=C.getCamera()),Q.isScene===!0&&Q.onBeforeRender(w,Q,U,H),d=it.get(Q,y.length),d.init(U),y.push(d),Ce.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Mt.setFromProjectionMatrix(Ce,sn,U.reversedDepth),we=this.localClippingEnabled,Et=Xe.init(this.clippingPlanes,we),g=Qe.get(Q,b.length),g.init(),b.push(g),C.enabled===!0&&C.isPresenting===!0){let he=w.xr.getDepthSensingMesh();he!==null&&Re(he,U,-1/0,w.sortObjects)}Re(Q,U,0,w.sortObjects),g.finish(),w.sortObjects===!0&&g.sort(Ve,He),Qt=C.enabled===!1||C.isPresenting===!1||C.hasDepthSensing()===!1,Qt&&st.addToRenderList(g,Q),this.info.render.frame++,Et===!0&&Xe.beginShadows();let K=d.state.shadowsArray;Ke.render(K,Q,U),Et===!0&&Xe.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=g.opaque,N=g.transmissive;if(d.setupLights(),U.isArrayCamera){let he=U.cameras;if(N.length>0)for(let Te=0,Ue=he.length;Te<Ue;Te++){let Oe=he[Te];Ae($,N,Q,Oe)}Qt&&st.render(Q);for(let Te=0,Ue=he.length;Te<Ue;Te++){let Oe=he[Te];Je(g,Q,Oe,Oe.viewport)}}else N.length>0&&Ae($,N,Q,U),Qt&&st.render(Q),Je(g,Q,U);H!==null&&V===0&&(Ee.updateMultisampleRenderTarget(H),Ee.updateRenderTargetMipmap(H)),Q.isScene===!0&&Q.onAfterRender(w,Q,U),T.resetDefaultState(),S=-1,I=null,y.pop(),y.length>0?(d=y[y.length-1],Et===!0&&Xe.setGlobalState(w.clippingPlanes,d.state.camera)):d=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function Re(Q,U,K,$){if(Q.visible===!1)return;if(Q.layers.test(U.layers)){if(Q.isGroup)K=Q.renderOrder;else if(Q.isLOD)Q.autoUpdate===!0&&Q.update(U);else if(Q.isLight)d.pushLight(Q),Q.castShadow&&d.pushShadow(Q);else if(Q.isSprite){if(!Q.frustumCulled||Mt.intersectsSprite(Q)){$&&$e.setFromMatrixPosition(Q.matrixWorld).applyMatrix4(Ce);let Te=te.update(Q),Ue=Q.material;Ue.visible&&g.push(Q,Te,Ue,K,$e.z,null)}}else if((Q.isMesh||Q.isLine||Q.isPoints)&&(!Q.frustumCulled||Mt.intersectsObject(Q))){let Te=te.update(Q),Ue=Q.material;if($&&(Q.boundingSphere!==void 0?(Q.boundingSphere===null&&Q.computeBoundingSphere(),$e.copy(Q.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),$e.copy(Te.boundingSphere.center)),$e.applyMatrix4(Q.matrixWorld).applyMatrix4(Ce)),Array.isArray(Ue)){let Oe=Te.groups;for(let at=0,lt=Oe.length;at<lt;at++){let xe=Oe[at],dt=Ue[xe.materialIndex];dt&&dt.visible&&g.push(Q,Te,dt,K,$e.z,xe)}}else Ue.visible&&g.push(Q,Te,Ue,K,$e.z,null)}}let he=Q.children;for(let Te=0,Ue=he.length;Te<Ue;Te++)Re(he[Te],U,K,$)}function Je(Q,U,K,$){let N=Q.opaque,he=Q.transmissive,Te=Q.transparent;d.setupLightsView(K),Et===!0&&Xe.setGlobalState(w.clippingPlanes,K),$&&oe.viewport(O.copy($)),N.length>0&&ve(N,U,K),he.length>0&&ve(he,U,K),Te.length>0&&ve(Te,U,K),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function Ae(Q,U,K,$){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[$.id]===void 0&&(d.state.transmissionRenderTarget[$.id]=new FA(1,1,{generateMipmaps:!0,type:ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float")?_n:an,minFilter:Kn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:zt.workingColorSpace}));let he=d.state.transmissionRenderTarget[$.id],Te=$.viewport||O;he.setSize(Te.z*w.transmissionResolutionScale,Te.w*w.transmissionResolutionScale);let Ue=w.getRenderTarget(),Oe=w.getActiveCubeFace(),at=w.getActiveMipmapLevel();w.setRenderTarget(he),w.getClearColor(le),de=w.getClearAlpha(),de<1&&w.setClearColor(16777215,.5),w.clear(),Qt&&st.render(K);let lt=w.toneMapping;w.toneMapping=Tn;let xe=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),d.setupLightsView($),Et===!0&&Xe.setGlobalState(w.clippingPlanes,$),ve(Q,K,$),Ee.updateMultisampleRenderTarget(he),Ee.updateRenderTargetMipmap(he),ie.has("WEBGL_multisampled_render_to_texture")===!1){let dt=!1;for(let vt=0,ke=U.length;vt<ke;vt++){let mt=U[vt],wt=mt.object,ht=mt.geometry,Tt=mt.material,yt=mt.group;if(Tt.side===KA&&wt.layers.test($.layers)){let Yt=Tt.side;Tt.side=xA,Tt.needsUpdate=!0,ye(wt,K,$,ht,Tt,yt),Tt.side=Yt,Tt.needsUpdate=!0,dt=!0}}dt===!0&&(Ee.updateMultisampleRenderTarget(he),Ee.updateRenderTargetMipmap(he))}w.setRenderTarget(Ue,Oe,at),w.setClearColor(le,de),xe!==void 0&&($.viewport=xe),w.toneMapping=lt}function ve(Q,U,K){let $=U.isScene===!0?U.overrideMaterial:null;for(let N=0,he=Q.length;N<he;N++){let Te=Q[N],Ue=Te.object,Oe=Te.geometry,at=Te.group,lt=Te.material;lt.allowOverride===!0&&$!==null&&(lt=$),Ue.layers.test(K.layers)&&ye(Ue,U,K,Oe,lt,at)}}function ye(Q,U,K,$,N,he){Q.onBeforeRender(w,U,K,$,N,he),Q.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,Q.matrixWorld),Q.normalMatrix.getNormalMatrix(Q.modelViewMatrix),N.onBeforeRender(w,U,K,$,Q,he),N.transparent===!0&&N.side===KA&&N.forceSinglePass===!1?(N.side=xA,N.needsUpdate=!0,w.renderBufferDirect(K,U,$,N,Q,he),N.side=bn,N.needsUpdate=!0,w.renderBufferDirect(K,U,$,N,Q,he),N.side=KA):w.renderBufferDirect(K,U,$,N,Q,he),Q.onAfterRender(w,U,K,$,N,he)}function Ie(Q,U,K){U.isScene!==!0&&(U=ot);let $=Se.get(Q),N=d.state.lights,he=d.state.shadowsArray,Te=N.state.version,Ue=fe.getParameters(Q,N.state,he,U,K),Oe=fe.getProgramCacheKey(Ue),at=$.programs;$.environment=Q.isMeshStandardMaterial?U.environment:null,$.fog=U.fog,$.envMap=(Q.isMeshStandardMaterial?ct:qe).get(Q.envMap||$.environment),$.envMapRotation=$.environment!==null&&Q.envMap===null?U.environmentRotation:Q.envMapRotation,at===void 0&&(Q.addEventListener("dispose",F),at=new Map,$.programs=at);let lt=at.get(Oe);if(lt!==void 0){if($.currentProgram===lt&&$.lightsStateVersion===Te)return Le(Q,Ue),lt}else Ue.uniforms=fe.getUniforms(Q),Q.onBeforeCompile(Ue,w),lt=fe.acquireProgram(Ue,Oe),at.set(Oe,lt),$.uniforms=Ue.uniforms;let xe=$.uniforms;return(!Q.isShaderMaterial&&!Q.isRawShaderMaterial||Q.clipping===!0)&&(xe.clippingPlanes=Xe.uniform),Le(Q,Ue),$.needsLights=At(Q),$.lightsStateVersion=Te,$.needsLights&&(xe.ambientLightColor.value=N.state.ambient,xe.lightProbe.value=N.state.probe,xe.directionalLights.value=N.state.directional,xe.directionalLightShadows.value=N.state.directionalShadow,xe.spotLights.value=N.state.spot,xe.spotLightShadows.value=N.state.spotShadow,xe.rectAreaLights.value=N.state.rectArea,xe.ltc_1.value=N.state.rectAreaLTC1,xe.ltc_2.value=N.state.rectAreaLTC2,xe.pointLights.value=N.state.point,xe.pointLightShadows.value=N.state.pointShadow,xe.hemisphereLights.value=N.state.hemi,xe.directionalShadowMap.value=N.state.directionalShadowMap,xe.directionalShadowMatrix.value=N.state.directionalShadowMatrix,xe.spotShadowMap.value=N.state.spotShadowMap,xe.spotLightMatrix.value=N.state.spotLightMatrix,xe.spotLightMap.value=N.state.spotLightMap,xe.pointShadowMap.value=N.state.pointShadowMap,xe.pointShadowMatrix.value=N.state.pointShadowMatrix),$.currentProgram=lt,$.uniformsList=null,lt}function pe(Q){if(Q.uniformsList===null){let U=Q.currentProgram.getUniforms();Q.uniformsList=Es.seqWithValue(U.seq,Q.uniforms)}return Q.uniformsList}function Le(Q,U){let K=Se.get(Q);K.outputColorSpace=U.outputColorSpace,K.batching=U.batching,K.batchingColor=U.batchingColor,K.instancing=U.instancing,K.instancingColor=U.instancingColor,K.instancingMorph=U.instancingMorph,K.skinning=U.skinning,K.morphTargets=U.morphTargets,K.morphNormals=U.morphNormals,K.morphColors=U.morphColors,K.morphTargetsCount=U.morphTargetsCount,K.numClippingPlanes=U.numClippingPlanes,K.numIntersection=U.numClipIntersection,K.vertexAlphas=U.vertexAlphas,K.vertexTangents=U.vertexTangents,K.toneMapping=U.toneMapping}function ze(Q,U,K,$,N){U.isScene!==!0&&(U=ot),Ee.resetTextureUnits();let he=U.fog,Te=$.isMeshStandardMaterial?U.environment:null,Ue=H===null?w.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:gi,Oe=($.isMeshStandardMaterial?ct:qe).get($.envMap||Te),at=$.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,lt=!!K.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),xe=!!K.morphAttributes.position,dt=!!K.morphAttributes.normal,vt=!!K.morphAttributes.color,ke=Tn;$.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(ke=w.toneMapping);let mt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,wt=mt!==void 0?mt.length:0,ht=Se.get($),Tt=d.state.lights;if(Et===!0&&(we===!0||Q!==I)){let QA=Q===I&&$.id===S;Xe.setState($,Q,QA)}let yt=!1;$.version===ht.__version?(ht.needsLights&&ht.lightsStateVersion!==Tt.state.version||ht.outputColorSpace!==Ue||N.isBatchedMesh&&ht.batching===!1||!N.isBatchedMesh&&ht.batching===!0||N.isBatchedMesh&&ht.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&ht.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&ht.instancing===!1||!N.isInstancedMesh&&ht.instancing===!0||N.isSkinnedMesh&&ht.skinning===!1||!N.isSkinnedMesh&&ht.skinning===!0||N.isInstancedMesh&&ht.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&ht.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&ht.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&ht.instancingMorph===!1&&N.morphTexture!==null||ht.envMap!==Oe||$.fog===!0&&ht.fog!==he||ht.numClippingPlanes!==void 0&&(ht.numClippingPlanes!==Xe.numPlanes||ht.numIntersection!==Xe.numIntersection)||ht.vertexAlphas!==at||ht.vertexTangents!==lt||ht.morphTargets!==xe||ht.morphNormals!==dt||ht.morphColors!==vt||ht.toneMapping!==ke||ht.morphTargetsCount!==wt)&&(yt=!0):(yt=!0,ht.__version=$.version);let Yt=ht.currentProgram;yt===!0&&(Yt=Ie($,U,N));let PA=!1,cA=!1,ii=!1,Gt=Yt.getUniforms(),JA=ht.uniforms;if(oe.useProgram(Yt.program)&&(PA=!0,cA=!0,ii=!0),$.id!==S&&(S=$.id,cA=!0),PA||I!==Q){oe.buffers.depth.getReversed()&&Q.reversedDepth!==!0&&(Q._reversedDepth=!0,Q.updateProjectionMatrix()),Gt.setValue(Y,"projectionMatrix",Q.projectionMatrix),Gt.setValue(Y,"viewMatrix",Q.matrixWorldInverse);let CA=Gt.map.cameraPosition;CA!==void 0&&CA.setValue(Y,Ge.setFromMatrixPosition(Q.matrixWorld)),Z.logarithmicDepthBuffer&&Gt.setValue(Y,"logDepthBufFC",2/(Math.log(Q.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Gt.setValue(Y,"isOrthographic",Q.isOrthographicCamera===!0),I!==Q&&(I=Q,cA=!0,ii=!0)}if(N.isSkinnedMesh){Gt.setOptional(Y,N,"bindMatrix"),Gt.setOptional(Y,N,"bindMatrixInverse");let QA=N.skeleton;QA&&(QA.boneTexture===null&&QA.computeBoneTexture(),Gt.setValue(Y,"boneTexture",QA.boneTexture,Ee))}N.isBatchedMesh&&(Gt.setOptional(Y,N,"batchingTexture"),Gt.setValue(Y,"batchingTexture",N._matricesTexture,Ee),Gt.setOptional(Y,N,"batchingIdTexture"),Gt.setValue(Y,"batchingIdTexture",N._indirectTexture,Ee),Gt.setOptional(Y,N,"batchingColorTexture"),N._colorsTexture!==null&&Gt.setValue(Y,"batchingColorTexture",N._colorsTexture,Ee));let kA=K.morphAttributes;if((kA.position!==void 0||kA.normal!==void 0||kA.color!==void 0)&&x.update(N,K,Yt),(cA||ht.receiveShadow!==N.receiveShadow)&&(ht.receiveShadow=N.receiveShadow,Gt.setValue(Y,"receiveShadow",N.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(JA.envMap.value=Oe,JA.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&U.environment!==null&&(JA.envMapIntensity.value=U.environmentIntensity),cA&&(Gt.setValue(Y,"toneMappingExposure",w.toneMappingExposure),ht.needsLights&&et(JA,ii),he&&$.fog===!0&&Be.refreshFogUniforms(JA,he),Be.refreshMaterialUniforms(JA,$,ue,Fe,d.state.transmissionRenderTarget[Q.id]),Es.upload(Y,pe(ht),JA,Ee)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Es.upload(Y,pe(ht),JA,Ee),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Gt.setValue(Y,"center",N.center),Gt.setValue(Y,"modelViewMatrix",N.modelViewMatrix),Gt.setValue(Y,"normalMatrix",N.normalMatrix),Gt.setValue(Y,"modelMatrix",N.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let QA=$.uniformsGroups;for(let CA=0,Ha=QA.length;CA<Ha;CA++){let si=QA[CA];J.update(si,Yt),J.bind(si,Yt)}}return Yt}function et(Q,U){Q.ambientLightColor.needsUpdate=U,Q.lightProbe.needsUpdate=U,Q.directionalLights.needsUpdate=U,Q.directionalLightShadows.needsUpdate=U,Q.pointLights.needsUpdate=U,Q.pointLightShadows.needsUpdate=U,Q.spotLights.needsUpdate=U,Q.spotLightShadows.needsUpdate=U,Q.rectAreaLights.needsUpdate=U,Q.hemisphereLights.needsUpdate=U}function At(Q){return Q.isMeshLambertMaterial||Q.isMeshToonMaterial||Q.isMeshPhongMaterial||Q.isMeshStandardMaterial||Q.isShadowMaterial||Q.isShaderMaterial&&Q.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(Q,U,K){let $=Se.get(Q);$.__autoAllocateDepthBuffer=Q.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Se.get(Q.texture).__webglTexture=U,Se.get(Q.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:K,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(Q,U){let K=Se.get(Q);K.__webglFramebuffer=U,K.__useDefaultFramebuffer=U===void 0};let rt=Y.createFramebuffer();this.setRenderTarget=function(Q,U=0,K=0){H=Q,B=U,V=K;let $=!0,N=null,he=!1,Te=!1;if(Q){let Oe=Se.get(Q);if(Oe.__useDefaultFramebuffer!==void 0)oe.bindFramebuffer(Y.FRAMEBUFFER,null),$=!1;else if(Oe.__webglFramebuffer===void 0)Ee.setupRenderTarget(Q);else if(Oe.__hasExternalTextures)Ee.rebindTextures(Q,Se.get(Q.texture).__webglTexture,Se.get(Q.depthTexture).__webglTexture);else if(Q.depthBuffer){let xe=Q.depthTexture;if(Oe.__boundDepthTexture!==xe){if(xe!==null&&Se.has(xe)&&(Q.width!==xe.image.width||Q.height!==xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ee.setupDepthRenderbuffer(Q)}}let at=Q.texture;(at.isData3DTexture||at.isDataArrayTexture||at.isCompressedArrayTexture)&&(Te=!0);let lt=Se.get(Q).__webglFramebuffer;Q.isWebGLCubeRenderTarget?(Array.isArray(lt[U])?N=lt[U][K]:N=lt[U],he=!0):Q.samples>0&&Ee.useMultisampledRTT(Q)===!1?N=Se.get(Q).__webglMultisampledFramebuffer:Array.isArray(lt)?N=lt[K]:N=lt,O.copy(Q.viewport),ne.copy(Q.scissor),ae=Q.scissorTest}else O.copy(tt).multiplyScalar(ue).floor(),ne.copy(pt).multiplyScalar(ue).floor(),ae=It;if(K!==0&&(N=rt),oe.bindFramebuffer(Y.FRAMEBUFFER,N)&&$&&oe.drawBuffers(Q,N),oe.viewport(O),oe.scissor(ne),oe.setScissorTest(ae),he){let Oe=Se.get(Q.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+U,Oe.__webglTexture,K)}else if(Te){let Oe=U;for(let at=0;at<Q.textures.length;at++){let lt=Se.get(Q.textures[at]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+at,lt.__webglTexture,K,Oe)}}else if(Q!==null&&K!==0){let Oe=Se.get(Q.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Oe.__webglTexture,K)}S=-1},this.readRenderTargetPixels=function(Q,U,K,$,N,he,Te,Ue=0){if(!(Q&&Q.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=Se.get(Q).__webglFramebuffer;if(Q.isWebGLCubeRenderTarget&&Te!==void 0&&(Oe=Oe[Te]),Oe){oe.bindFramebuffer(Y.FRAMEBUFFER,Oe);try{let at=Q.textures[Ue],lt=at.format,xe=at.type;if(!Z.textureFormatReadable(lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Z.textureTypeReadable(xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=Q.width-$&&K>=0&&K<=Q.height-N&&(Q.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Ue),Y.readPixels(U,K,$,N,R.convert(lt),R.convert(xe),he))}finally{let at=H!==null?Se.get(H).__webglFramebuffer:null;oe.bindFramebuffer(Y.FRAMEBUFFER,at)}}},this.readRenderTargetPixelsAsync=async function(Q,U,K,$,N,he,Te,Ue=0){if(!(Q&&Q.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=Se.get(Q).__webglFramebuffer;if(Q.isWebGLCubeRenderTarget&&Te!==void 0&&(Oe=Oe[Te]),Oe)if(U>=0&&U<=Q.width-$&&K>=0&&K<=Q.height-N){oe.bindFramebuffer(Y.FRAMEBUFFER,Oe);let at=Q.textures[Ue],lt=at.format,xe=at.type;if(!Z.textureFormatReadable(lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Z.textureTypeReadable(xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let dt=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,dt),Y.bufferData(Y.PIXEL_PACK_BUFFER,he.byteLength,Y.STREAM_READ),Q.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Ue),Y.readPixels(U,K,$,N,R.convert(lt),R.convert(xe),0);let vt=H!==null?Se.get(H).__webglFramebuffer:null;oe.bindFramebuffer(Y.FRAMEBUFFER,vt);let ke=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await ru(Y,ke,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,dt),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,he),Y.deleteBuffer(dt),Y.deleteSync(ke),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(Q,U=null,K=0){let $=Math.pow(2,-K),N=Math.floor(Q.image.width*$),he=Math.floor(Q.image.height*$),Te=U!==null?U.x:0,Ue=U!==null?U.y:0;Ee.setTexture2D(Q,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,K,0,0,Te,Ue,N,he),oe.unbindTexture()};let ft=Y.createFramebuffer(),gt=Y.createFramebuffer();this.copyTextureToTexture=function(Q,U,K=null,$=null,N=0,he=null){he===null&&(N!==0?(ss("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),he=N,N=0):he=0);let Te,Ue,Oe,at,lt,xe,dt,vt,ke,mt=Q.isCompressedTexture?Q.mipmaps[he]:Q.image;if(K!==null)Te=K.max.x-K.min.x,Ue=K.max.y-K.min.y,Oe=K.isBox3?K.max.z-K.min.z:1,at=K.min.x,lt=K.min.y,xe=K.isBox3?K.min.z:0;else{let kA=Math.pow(2,-N);Te=Math.floor(mt.width*kA),Ue=Math.floor(mt.height*kA),Q.isDataArrayTexture?Oe=mt.depth:Q.isData3DTexture?Oe=Math.floor(mt.depth*kA):Oe=1,at=0,lt=0,xe=0}$!==null?(dt=$.x,vt=$.y,ke=$.z):(dt=0,vt=0,ke=0);let wt=R.convert(U.format),ht=R.convert(U.type),Tt;U.isData3DTexture?(Ee.setTexture3D(U,0),Tt=Y.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ee.setTexture2DArray(U,0),Tt=Y.TEXTURE_2D_ARRAY):(Ee.setTexture2D(U,0),Tt=Y.TEXTURE_2D),Y.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,U.flipY),Y.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),Y.pixelStorei(Y.UNPACK_ALIGNMENT,U.unpackAlignment);let yt=Y.getParameter(Y.UNPACK_ROW_LENGTH),Yt=Y.getParameter(Y.UNPACK_IMAGE_HEIGHT),PA=Y.getParameter(Y.UNPACK_SKIP_PIXELS),cA=Y.getParameter(Y.UNPACK_SKIP_ROWS),ii=Y.getParameter(Y.UNPACK_SKIP_IMAGES);Y.pixelStorei(Y.UNPACK_ROW_LENGTH,mt.width),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,mt.height),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,at),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,lt),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,xe);let Gt=Q.isDataArrayTexture||Q.isData3DTexture,JA=U.isDataArrayTexture||U.isData3DTexture;if(Q.isDepthTexture){let kA=Se.get(Q),QA=Se.get(U),CA=Se.get(kA.__renderTarget),Ha=Se.get(QA.__renderTarget);oe.bindFramebuffer(Y.READ_FRAMEBUFFER,CA.__webglFramebuffer),oe.bindFramebuffer(Y.DRAW_FRAMEBUFFER,Ha.__webglFramebuffer);for(let si=0;si<Oe;si++)Gt&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Se.get(Q).__webglTexture,N,xe+si),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Se.get(U).__webglTexture,he,ke+si)),Y.blitFramebuffer(at,lt,Te,Ue,dt,vt,Te,Ue,Y.DEPTH_BUFFER_BIT,Y.NEAREST);oe.bindFramebuffer(Y.READ_FRAMEBUFFER,null),oe.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(N!==0||Q.isRenderTargetTexture||Se.has(Q)){let kA=Se.get(Q),QA=Se.get(U);oe.bindFramebuffer(Y.READ_FRAMEBUFFER,ft),oe.bindFramebuffer(Y.DRAW_FRAMEBUFFER,gt);for(let CA=0;CA<Oe;CA++)Gt?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,kA.__webglTexture,N,xe+CA):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,kA.__webglTexture,N),JA?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,QA.__webglTexture,he,ke+CA):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,QA.__webglTexture,he),N!==0?Y.blitFramebuffer(at,lt,Te,Ue,dt,vt,Te,Ue,Y.COLOR_BUFFER_BIT,Y.NEAREST):JA?Y.copyTexSubImage3D(Tt,he,dt,vt,ke+CA,at,lt,Te,Ue):Y.copyTexSubImage2D(Tt,he,dt,vt,at,lt,Te,Ue);oe.bindFramebuffer(Y.READ_FRAMEBUFFER,null),oe.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else JA?Q.isDataTexture||Q.isData3DTexture?Y.texSubImage3D(Tt,he,dt,vt,ke,Te,Ue,Oe,wt,ht,mt.data):U.isCompressedArrayTexture?Y.compressedTexSubImage3D(Tt,he,dt,vt,ke,Te,Ue,Oe,wt,mt.data):Y.texSubImage3D(Tt,he,dt,vt,ke,Te,Ue,Oe,wt,ht,mt):Q.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,he,dt,vt,Te,Ue,wt,ht,mt.data):Q.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,he,dt,vt,mt.width,mt.height,wt,mt.data):Y.texSubImage2D(Y.TEXTURE_2D,he,dt,vt,Te,Ue,wt,ht,mt);Y.pixelStorei(Y.UNPACK_ROW_LENGTH,yt),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Yt),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,PA),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,cA),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,ii),he===0&&U.generateMipmaps&&Y.generateMipmap(Tt),oe.unbindTexture()},this.initRenderTarget=function(Q){Se.get(Q).__webglFramebuffer===void 0&&Ee.setupRenderTarget(Q)},this.initTexture=function(Q){Q.isCubeTexture?Ee.setTextureCube(Q,0):Q.isData3DTexture?Ee.setTexture3D(Q,0):Q.isDataArrayTexture||Q.isCompressedArrayTexture?Ee.setTexture2DArray(Q,0):Ee.setTexture2D(Q,0),oe.unbindTexture()},this.resetState=function(){B=0,V=0,H=null,oe.reset(),T.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=zt._getDrawingBufferColorSpace(e),t.unpackColorSpace=zt._getUnpackColorSpace()}};function Ou(n,e,t,A,i){let s=new FA(1,1,{depthBuffer:!1,format:Mr,minFilter:BA,magFilter:BA}),r=new Hn,o=new $t({uniforms:{heightMap:{value:t},pxSize:A,extent:i,blend:{value:1}},depthTest:!1,depthWrite:!1,transparent:!0,vertexShader:"varying vec2 uv0;void main(){uv0=uv; gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
  }`});r.add(new kt(new VA(2,2),o));let l=[[-7,1],[-5,-5],[-3,7],[-1,-1],[1,5],[3,-7],[5,3],[7,-3]].map(([f,u])=>[f/16,u/16]),a=new NA({colorWrite:!1});function c(f){o.uniforms.blend.value=1/(f+1),n.setRenderTarget(s),n.autoClear=f===0,n.render(r,e),n.autoClear=!0}return{texture:s.texture,render(f,u,h,p){let{width:m,height:g}=h;s.setSize(m,g);let d=u.projectionMatrix.elements,b=d[12],y=d[13];if(p){let P=n.shadowMap.autoUpdate;n.shadowMap.autoUpdate=!1,f.overrideMaterial=a;for(let B=0;B<l.length;B++)d[12]=b+2*l[B][0]/m,d[13]=y+2*l[B][1]/g,n.setRenderTarget(h),n.render(f,u),c(B);d[12]=b,d[13]=y,f.overrideMaterial=null,n.shadowMap.autoUpdate=P}n.setRenderTarget(h);let w=u.layers.mask;u.layers.enable(1),n.render(f,u),u.layers.mask=w,p||c(0)}}}var Wu=`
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
 }`,Yu=`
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
  }`,Ju=`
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
`;var Ir=.612,x1=2.5*Ir,{abs:Ti,sin:Dn,cos:Fi,max:Rn,min:Ta,sqrt:I1}=Math;function b1(n,e,t){let A=Rn(t-Ti(n-e),0);return Ta(n,e)-A*A/(4*t)}function Ba(n,e,t){return I1(Rn(n,0)**2+Rn(e,0)**2)+Ta(Rn(n,e),0)-t}function S1(n,e,t,A,i,s,r,o,l,a){for(let c=0;c<e;c++){let f=i+o*c,u=Rn(-2.5,Ta(2.5,Math.round(f/Ir+.5)-.5)),h=f-u*Ir,p=Ti(h),m=Ti(f)-x1,g=.304+.0035*Fi(9*u),d=.0012*Dn(23*f)+8e-4*Dn(56*f+1)+5e-4*Fi(131*f),b=.0018*Dn(f*33)+.0013*Fi(f*63),y=.0036*(1+Fi(2*Math.PI*f/Ir)),w=.008*(.5+.5*Dn(148*f+Dn(23*f)))**7*(.65+.35*Fi(48*f));for(let P=0;P<t;P++){let B=s+l*P,V=.047*Rn(0,1-Rn(0,B-.01)/.069)**3,H=.07+.006*Dn((B-.108)*14)+.002*Fi(8*u)+V,S=Ti(h+.0015*Dn(31*B+2*u))-.019-V*.21,I=B-g+.056,O=Ti(B-.088-d+y+w*.5)-.014-w*.5,ne=Ti(B-.201+b+y*.61+w*.28)-.012-w*.28;for(let ae=0;ae<A;ae++){let le=Ti(r+a*ae),de=Ba(S,le-.022-V*.21,H-.019),ge=Ba(de+.056,I,.056),Fe=Ta(Ba(O,le-.017,.034),Ba(ne,le-.016,.032)),ue=b1(ge,Rn(Fe,m),.029);n[c+e*(P+t*ae)]=Rn(.006-B,ue+d*.63)}}}}function ku(){let r=-1.6829999999999998,o=-.015,l=-32*.009/2,a=new Float32Array(307*47*33);S1(a,307,47,33,r,o,l,.011,.0073,.009);let c=new Int32Array(a.length),f=[],u=[],h=[1,307,307*47],p=[0,1,307,308,307*47,307*47+1,307*47+307,307*47+307+1];for(let d=0;d<32;d++)for(let b=0;b<46;b++)for(let y=0;y<306;y++){let w=y+307*(b+47*d),P=0;for(let O=0;O<8;O++)a[w+p[O]]<0&&(P|=1<<O);if(!P||P===255)continue;let B=0,V=0,H=0,S=0;for(let O=0;O<7;O++)for(let ne=0;ne<3;ne++){let ae=1<<ne;if(O&ae)continue;let le=w+p[O],de=a[le],ge=a[le+h[ne]];if(de<0==ge<0)continue;let Fe=de/(de-ge);B+=(O&1)+(ne===0?Fe:0),V+=(O>>1&1)+(ne===1?Fe:0),H+=(O>>2)+(ne===2?Fe:0),S++}let I=c[w]=f.length/3;f.push(r+.011*(y+B/S),o+.0073*(b+V/S),l+.009*(d+H/S));for(let O=0;O<3;O++){if(a[w]<0==a[w+h[O]]<0)continue;let ne=h[(O+1)%3],ae=h[(O+2)%3],le=c[w-ne],de=c[w-ne-ae],ge=c[w-ae];P&1?u.push(I,le,de,I,de,ge):u.push(I,ge,de,I,de,le)}}let m=new Float32Array(f.length/3*2);for(let d=0;d<f.length;d+=3)m[d/3*2]=f[d],m[d/3*2+1]=f[d+1];let g=new Jt;return g.setAttribute("uv",new qt(m,2)),g.setAttribute("position",new St(f,3)),g.setIndex(u),g.computeVertexNormals(),g}function P1(){let n=document.createElement("canvas");n.width=4096,n.height=512;let e=n.getContext("2d");e.fillStyle="black",e.fillRect(0,0,n.width,n.height),e.translate(2048,512),e.scale(4096/3.6,-512/.45),e.lineJoin="round",e.lineCap="round";function t(i,s,r){e.save(),e.translate(i*Ir,.14);let o=new ZA(s.map(([a,c])=>new k(a*.156,c*.082,0))),l=o.getPoint(0);e.strokeStyle="white";for(let a=1;a<=72;a++){let c=a/72,f=o.getPoint(c);e.lineWidth=r*(.67+.29*Dn(Math.PI*c)**.38+.059*Fi(23*c)+.028*Dn(117*c)),e.beginPath(),e.moveTo(l.x,l.y),e.lineTo(f.x,f.y),e.stroke(),l=f}e.restore()}t(-1,[[.54,.41],[.67,.78],[.27,.89],[-.32,.55],[-.6,-.18],[-.54,-.67],[-.23,-.81],[.28,-.63],[.64,-.28]],.035),t(0,[[-.89,-.86],[-.58,.3],[-.36,.89],[-.22,.27],[-.06,-.41],[.32,.27],[.82,.87],[.7,-.11],[.62,-.8]],.032),t(1,[[-.42,.85],[-.58,.04],[-.57,-.58],[-.3,-.78],[.08,-.61],[.46,.19],[.68,.88],[.53,-.22],[.51,-.72],[.69,-.66]],.036),t(-2,[[.02,-.71],[-.53,.19],[-.44,.59],[-.18,.61],[0,.27],[.36,.69],[.57,.47],[.49,.06],[-.03,-.76]],.023),t(2,[[-.48,-.69],[.12,.8],[.31,-.65],[-.61,.25],[.65,.34],[-.53,-.63]],.021);for(let i of[-2,2])for(let s of[-1,1])t(i,[[s*.79,.25],[s*.99,.48]],.014),t(i,[[s*.82,-.22],[s*1.04,-.31]],.012);let A=new Cn(n);return A.anisotropy=4,A}function Hu(){let n;return e=>{n??=P1(),e.uniforms.paintMask={value:n},e.vertexShader=`varying vec2 fencePoint;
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
  `)}}var qu=new UA,Fa=new k,vs=class extends hr{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],A=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(A),this.setAttribute("position",new St(e,3)),this.setAttribute("uv",new St(t,2))}applyMatrix4(e){let t=this.attributes.instanceStart,A=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),A.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let A=new Zn(t,6,1);return this.setAttribute("instanceStart",new GA(A,3,0)),this.setAttribute("instanceEnd",new GA(A,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let A=new Zn(t,6,1);return this.setAttribute("instanceColorStart",new GA(A,3,0)),this.setAttribute("instanceColorEnd",new GA(A,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new lr(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new UA);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),qu.setFromBufferAttribute(t),this.boundingBox.union(qu))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new un),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let A=this.boundingSphere.center;this.boundingBox.getCenter(A);let i=0;for(let s=0,r=e.count;s<r;s++)Fa.fromBufferAttribute(e,s),i=Math.max(i,A.distanceToSquared(Fa)),Fa.fromBufferAttribute(t,s),i=Math.max(i,A.distanceToSquared(Fa));this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}};Ze.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Ne(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};IA.line={uniforms:yr.merge([Ze.common,Ze.fog,Ze.line]),vertexShader:`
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
		`};var ys=class extends $t{constructor(e){super({type:"LineMaterial",uniforms:yr.clone(IA.line.uniforms),vertexShader:IA.line.vertexShader,fragmentShader:IA.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var gc=new Xt,Gu=new k,Zu=new k,oA=new Xt,aA=new Xt,pn=new Xt,pc=new k,mc=new Wt,lA=new dr,Ku=new k,Da=new UA,Ra=new un,mn=new Xt,Mn,Di;function ju(n,e,t){return mn.set(0,0,-e,1).applyMatrix4(n.projectionMatrix),mn.multiplyScalar(1/mn.w),mn.x=Di/t.width,mn.y=Di/t.height,mn.applyMatrix4(n.projectionMatrixInverse),mn.multiplyScalar(1/mn.w),Math.abs(Math.max(mn.x,mn.y))}function C1(n,e){let t=n.matrixWorld,A=n.geometry,i=A.attributes.instanceStart,s=A.attributes.instanceEnd,r=Math.min(A.instanceCount,i.count);for(let o=0,l=r;o<l;o++){lA.start.fromBufferAttribute(i,o),lA.end.fromBufferAttribute(s,o),lA.applyMatrix4(t);let a=new k,c=new k;Mn.distanceSqToSegment(lA.start,lA.end,c,a),c.distanceTo(a)<Di*.5&&e.push({point:c,pointOnLine:a,distance:Mn.origin.distanceTo(c),object:n,face:null,faceIndex:o,uv:null,uv1:null})}}function B1(n,e,t){let A=e.projectionMatrix,s=n.material.resolution,r=n.matrixWorld,o=n.geometry,l=o.attributes.instanceStart,a=o.attributes.instanceEnd,c=Math.min(o.instanceCount,l.count),f=-e.near;Mn.at(1,pn),pn.w=1,pn.applyMatrix4(e.matrixWorldInverse),pn.applyMatrix4(A),pn.multiplyScalar(1/pn.w),pn.x*=s.x/2,pn.y*=s.y/2,pn.z=0,pc.copy(pn),mc.multiplyMatrices(e.matrixWorldInverse,r);for(let u=0,h=c;u<h;u++){if(oA.fromBufferAttribute(l,u),aA.fromBufferAttribute(a,u),oA.w=1,aA.w=1,oA.applyMatrix4(mc),aA.applyMatrix4(mc),oA.z>f&&aA.z>f)continue;if(oA.z>f){let y=oA.z-aA.z,w=(oA.z-f)/y;oA.lerp(aA,w)}else if(aA.z>f){let y=aA.z-oA.z,w=(aA.z-f)/y;aA.lerp(oA,w)}oA.applyMatrix4(A),aA.applyMatrix4(A),oA.multiplyScalar(1/oA.w),aA.multiplyScalar(1/aA.w),oA.x*=s.x/2,oA.y*=s.y/2,aA.x*=s.x/2,aA.y*=s.y/2,lA.start.copy(oA),lA.start.z=0,lA.end.copy(aA),lA.end.z=0;let m=lA.closestPointToPointParameter(pc,!0);lA.at(m,Ku);let g=gA.lerp(oA.z,aA.z,m),d=g>=-1&&g<=1,b=pc.distanceTo(Ku)<Di*.5;if(d&&b){lA.start.fromBufferAttribute(l,u),lA.end.fromBufferAttribute(a,u),lA.start.applyMatrix4(r),lA.end.applyMatrix4(r);let y=new k,w=new k;Mn.distanceSqToSegment(lA.start,lA.end,w,y),t.push({point:w,pointOnLine:y,distance:Mn.origin.distanceTo(w),object:n,face:null,faceIndex:u,uv:null,uv1:null})}}}var za=class extends kt{constructor(e=new vs,t=new ys({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,A=e.attributes.instanceEnd,i=new Float32Array(2*t.count);for(let r=0,o=0,l=t.count;r<l;r++,o+=2)Gu.fromBufferAttribute(t,r),Zu.fromBufferAttribute(A,r),i[o]=o===0?0:i[o-1],i[o+1]=i[o]+Gu.distanceTo(Zu);let s=new Zn(i,2,1);return e.setAttribute("instanceDistanceStart",new GA(s,1,0)),e.setAttribute("instanceDistanceEnd",new GA(s,1,1)),this}raycast(e,t){let A=this.material.worldUnits,i=e.camera;i===null&&!A&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let s=e.params.Line2!==void 0&&e.params.Line2.threshold||0;Mn=e.ray;let r=this.matrixWorld,o=this.geometry,l=this.material;Di=l.linewidth+s,o.boundingSphere===null&&o.computeBoundingSphere(),Ra.copy(o.boundingSphere).applyMatrix4(r);let a;if(A)a=Di*.5;else{let f=Math.max(i.near,Ra.distanceToPoint(Mn.origin));a=ju(i,f,l.resolution)}if(Ra.radius+=a,Mn.intersectsSphere(Ra)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),Da.copy(o.boundingBox).applyMatrix4(r);let c;if(A)c=Di*.5;else{let f=Math.max(i.near,Da.distanceToPoint(Mn.origin));c=ju(i,f,l.resolution)}Da.expandByScalar(c),Mn.intersectsBox(Da)!==!1&&(A?C1(this,t):B1(this,i,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(gc),this.material.uniforms.resolution.value.set(gc.z,gc.w))}};var br=new k;function _A(n,e,t,A,i,s){let r=2*Math.PI*i/4,o=Math.max(s-2*i,0),l=Math.PI/4;br.copy(e),br[A]=0,br.normalize();let a=.5*r/(r+o),c=1-br.angleTo(n)/l;return Math.sign(br[t])===1?c*a:o/(r+o)+a+a*(1-c)}var La=class n extends hn{constructor(e=1,t=1,A=1,i=2,s=.1){let r=i*2+1;if(s=Math.min(e/2,t/2,A/2,s),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:A,segments:i,radius:s},r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new k,a=new k,c=new k(e,t,A).divideScalar(2).subScalar(s),f=this.attributes.position.array,u=this.attributes.normal.array,h=this.attributes.uv.array,p=f.length/6,m=new k,g=.5/r;for(let d=0,b=0;d<f.length;d+=3,b+=2)switch(l.fromArray(f,d),a.copy(l),a.x-=Math.sign(a.x)*g,a.y-=Math.sign(a.y)*g,a.z-=Math.sign(a.z)*g,a.normalize(),f[d+0]=c.x*Math.sign(l.x)+a.x*s,f[d+1]=c.y*Math.sign(l.y)+a.y*s,f[d+2]=c.z*Math.sign(l.z)+a.z*s,u[d+0]=a.x,u[d+1]=a.y,u[d+2]=a.z,Math.floor(d/p)){case 0:m.set(1,0,0),h[b+0]=_A(m,a,"z","y",s,A),h[b+1]=1-_A(m,a,"y","z",s,t);break;case 1:m.set(-1,0,0),h[b+0]=1-_A(m,a,"z","y",s,A),h[b+1]=1-_A(m,a,"y","z",s,t);break;case 2:m.set(0,1,0),h[b+0]=1-_A(m,a,"x","z",s,e),h[b+1]=_A(m,a,"z","x",s,A);break;case 3:m.set(0,-1,0),h[b+0]=1-_A(m,a,"x","z",s,e),h[b+1]=1-_A(m,a,"z","x",s,A);break;case 4:m.set(0,0,1),h[b+0]=1-_A(m,a,"x","y",s,e),h[b+1]=1-_A(m,a,"y","x",s,t);break;case 5:m.set(0,0,-1),h[b+0]=_A(m,a,"x","y",s,e),h[b+1]=1-_A(m,a,"y","x",s,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};function $u(n,e=!1){let t=n[0].index!==null,A=new Set(Object.keys(n[0].attributes)),i=new Set(Object.keys(n[0].morphAttributes)),s={},r={},o=n[0].morphTargetsRelative,l=new Jt,a=0;for(let c=0;c<n.length;++c){let f=n[c],u=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in f.attributes){if(!A.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;s[h]===void 0&&(s[h]=[]),s[h].push(f.attributes[h]),u++}if(u!==A.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in f.morphAttributes){if(!i.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;r[h]===void 0&&(r[h]=[]),r[h].push(f.morphAttributes[h])}if(e){let h;if(t)h=f.index.count;else if(f.attributes.position!==void 0)h=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(a,h,c),a+=h}}if(t){let c=0,f=[];for(let u=0;u<n.length;++u){let h=n[u].index;for(let p=0;p<h.count;++p)f.push(h.getX(p)+c);c+=n[u].attributes.position.count}l.setIndex(f)}for(let c in s){let f=_u(s[c]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,f)}for(let c in r){let f=r[c][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let u=0;u<f;++u){let h=[];for(let m=0;m<r[c].length;++m)h.push(r[c][m][u]);let p=_u(h);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(p)}}return l}function _u(n){let e,t,A,i=-1,s=0;for(let a=0;a<n.length;++a){let c=n[a];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(A===void 0&&(A=c.normalized),A!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=c.gpuType),i!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*t}let r=new e(s),o=new qt(r,t,A),l=0;for(let a=0;a<n.length;++a){let c=n[a];if(c.isInterleavedBufferAttribute){let f=l/t;for(let u=0,h=c.count;u<h;u++)for(let p=0;p<t;p++){let m=c.getComponent(u,p);o.setComponent(u+f,p,m)}}else r.set(c.array,l);l+=c.count*t}return i!==void 0&&(o.gpuType=i),o}var We=Math.PI,wA=(...n)=>new k(...n),iA=16776954,nt=16777215,Rt=15922422,rA=13555163,Dt=4409685,Mc=11715017,Ot=9543078,bA=11195622,mA=16706221,Ua=16699067,Is=16629969,bs=15189728,RA=10866617,th=11521689,xs=7518883,sA=16419196,eh={photography:["photography","paris","nyc","rome","tokyo","beijing","balloon"],hk:["hk","boc","ridge","studio","water","ding","ferry"],pit:["pit","mall","gates","grove","fence","skywalk","pausch","bridge"],to:["to","city","cn","maples","ttc"]},xc=n=>Object.keys(eh).find(e=>eh[e].includes(n))||n,wc={hk:bA,pit:mA,to:Ua,jewelry:Is,reading:bs,photography:RA,podcast:16761228};function Ah(n,e,t){let A=[.35,.05,.46,.18,.53][e],i=new Ct(n).lerp(new Ct(nt),e===t?.55:A);return i.terrace=e,[e%2?16053492:nt,i]}var ce=(n,e=nt)=>[e,n];function Ye(n,e=0,t=0,A=0,i=0){let s=new xn;return n.add(s),s.position.set(e,t,A),s.rotation.y=i,s}function bt(n,...e){let t=Ye(n,...e);return t.userData.moving=!0,t}var yc=Oi.map(n=>n.colors.map(e=>new Ct(e))),Ic={value:yc[0]},nh={value:2,set(n){this.value=n,Ic.value=yc[n-11]||yc[0]}},ih={value:new k},F1={fffefa:16775913,ffffff:16776168,f2f4f6:14084589,ced5db:10205905,434955:1651530,b2c1c9:4684962,"919da6":3234161,aad4e6:6926550,feeaad:16760921,fecebb:16768682,fdc0d1:16284253,e7c6e0:8234188,a5cfb9:4621968,afce99:11122008,"72baa3":3246464,fa897c:15029037,b7d491:10599023,add19a:9481586,efd7a2:16372360,"99bed1":4814489,fba792:14575163,"6eab9d":3303291,"575e76":2706019,"84a9c6":5281218,c74e50:13053731,fdd358:16761674,f4b834:14644001,"87bbcf":4553368,"79afc8":3701658,"5091af":2381687,"87bac9":9155786,"547ca9":4618139,"9ad6c1":5743247,"87c6e2":4290967,d59a70:11888184,ffdfad:16760936,"633b34":5911594,ffba93:16755337,ffb345:16755211,ffced0:9879499,e67358:2522535,e5d7ed:12246244,"6677ac":15160876,"9dcfdc":5416909,ff9286:15297091,"2e6574":1655893,"417d84":3040898,"1d4352":1258567,"568a97":5150142,336579:3171462,"83b6be":7713487,"42787c":2117223,"3669aa":2316989,ffdfce:13754851,ffecdd:15068648,ffdaca:16774357,"7a5167":1919077,"80a5ac":2318712,"9a90a9":4286873,"739fa6":3569286,e95854:14825255},D1=new NA;function Lt(n,e,t,A,i,s){let r=new kt(e,D1);return r.userData.tones=Array.isArray(t)?t:[t,t],r.position.set(A,i,s),n.add(r),r}var ee=(n,e,t,A,i,s,r,o=nt,l=0)=>Lt(n,l?new La(i,s,r,1,l):new hn(i,s,r),o,e,t,A),Pe=(n,e,t,A,i,s,r=nt,o=i,l=18)=>Lt(n,new mi(o,i,s,l),r,e,t,A),je=(n,e,t,A,i,s,r,o=nt,l=14)=>{let a=Lt(n,new ar(1,l,Math.max(8,l*.7|0)),o,e,t,A);return a.scale.set(i,s,r),a},ut=(n,e,t,A,i=nt,s=8)=>{let r=wA(...e),o=wA(...t),l=o.clone().sub(r),a=Pe(n,...r.lerp(o,.5).toArray(),A,l.length(),i,A,s);return a.quaternion.setFromUnitVectors(wA(0,1,0),l.normalize()),a};function Vt(n,e,t,A=nt,i=28){return Lt(n,new Ei(new ZA(e.map(s=>wA(...s))),i,t,7,!1),A,0,0,0)}function $A(n,e,t,A,i,s,r,o=.018){let l=new nA(e,{depth:t,curveSegments:10,bevelEnabled:o>0,bevelSegments:2,bevelSize:o,bevelThickness:o});return l.rotateX(-We/2),Lt(n,l,r,A,i,s)}function Ri(n,e,t,A,i,s,r=48){return Lt(n,new hs(e.map(o=>new Ne(...o)),r),s,t,A,i)}function ei(n,e,t){let A=Array.from({length:120},(i,s)=>{let r=s/120*We*2,o=1+.068*Math.cos(3*r+t)+.037*Math.sin(5*r-t)+.02*Math.sin(7*r+t);return new Ne(Math.cos(r)*o*n,Math.sin(r)*o*e)});return new Kt(A)}function _e(n){return n.userData.level=-1,n}function MA(n){return n.userData.level=1,n}function DA(n,e){(n.userData.strokes??=[]).push(e)}function WA(n,e,t,A,i){_e(ut(n,e,t,A,i)),DA(n,[e,t])}var Ec=new ys({color:new Ct().setScalar(-16),opacity:.8,transparent:!0,blending:on,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1.5,polygonOffsetUnits:-4});function R1(n,e,t,A,i,s,r){let o=_e(Ye(n,e,0,t));MA($A(n,ei(A,i,s),.71,e,-.71,t,nt,0));for(let l=0;l<5;l++){let a=1-.022*l;$A(o,ei(A*a,i*a,s),.137,0,-.164-l*.176,0,Ah(r,l,4),.018)}return o}function Qc(n,e,t,A,i,s,r,o,l=nt){for(let a of[s,Math.ceil(s/2)]){let c=r*s/a,f=(a===s?_e:MA)(Ye(n,e,t,A+(c-r)/2));for(let u=0;u<a;u++){let h=(a-u)*o*s/a;ee(f,0,h*.5,c*u,i,h,c+.003,l,.009)}}}function Sr(n,e,t,A=.95,i=0,s=0){let r=Ye(n,e,i,t,s*2.1);Pe(r,0,.28*A,0,A*.032,A*.56,11775658,A*.022,9);let o=ce([th,9358230,RA,10082224,16761813][s%5],s%5===4?16379630:14871013);return s%3===1?je(r,0,A*.685,0,.185*A,.415*A,.185*A,o,28):(MA(je(r,0,A*.69,0,.312*A,.34*A,.312*A,o,32)),_e(je(r,0,A*.69,0,.296*A,.323*A,.26*A,o)),_e(je(r,-.18*A,A*.6,0,.175*A,.194*A,.169*A,o)),_e(je(r,.158*A,A*.62,.074*A,.183*A,.213*A,.175*A,o))),r}function zi(n,e,t,A=0,i=.38,s=mA,r=.32){let o=Ye(n,e,A,t,r);o.scale.setScalar(i),ut(o,[-.05,.5,0],[-.12,.05,.12],.057,Ot),ut(o,[.05,.5,0],[.1,.05,-.16],.053,Ot),Pe(o,0,.542,0,.155,.43,ce(s,rA),.117,10),je(o,0,.883,0,.129,.141,.128,Rt),je(o,0,.94,-.025,.136,.11,.124,8884377)}var Na=16/3,$n=2*We;function z1(n,e,t){return gA.clamp(.36+.5*((n??e)-e)/(t-e),0,1)}function L1(n,e,t){let A=gA.damp(n,e,12,Math.min(.05,t));return Math.abs(e-A)<.002?e:A}function Xa(n,e,t,A,i,s){if(e!=null){let r=L1(n.progress,z1(e,t,A),i);return r!==n.progress&&(n.returning=r<n.progress),n.phase=null,r}return n.phase??=Math.acos(1-2*n.progress)*(n.returning?-1:1),n.phase+=Math.min(i,.1)*$n/(s==="hk"?8.6:11.2),.5-.5*Math.cos(n.phase)}function Pr(n,...e){let t=bt(n,...e);return t.userData.decoration=!0,t.visible=!1,t}function vc(n,e,t,A,i){let s=Pr(n,e,t,A),r=new Kt;r.moveTo(0,1);for(let[l,a]of[[.78,0],[0,-1],[-.78,0],[0,1]])r.quadraticCurveTo(0,0,l,a);let o=Lt(s,new nA(r,{depth:.026,bevelEnabled:!1,curveSegments:6}),ce(16775358),0,0,0);return o.rotation.x=-.48,(l,a)=>{let c=l*Math.sin(We*Math.min(1,Math.max(0,a)))**2;s.visible=c>.02,s.scale.setScalar(1e-4+i*c),s.rotation.z=.38*(a-.5)}}function U1(n,e,t){let A=new Map,i=new Map;function s(o,l,a,c=0){o.userData.moving&&(l=o,a=new Wt);for(let f of o.userData.strokes??[]){i.has(l)||i.set(l,[]);let u=f.map(h=>wA(...h).applyMatrix4(a).toArray());for(let h=1;h<u.length;h++)i.get(l).push(...u[h-1],...u[h])}for(let f of[...o.children]){f.updateMatrix();let u=a.clone().multiply(f.matrix),h=f.userData.level??c;if(!f.isMesh){s(f,l,u,h);continue}let p=f.geometry;p.index&&(p=p.toNonIndexed()),p.applyMatrix4(u),e.finish?f.userData.mural||p.setAttribute("uv",new qt(new Float32Array(p.attributes.position.count*2),2)):p.deleteAttribute("uv");for(let[m,g]of f.userData.tones.entries()){let d=new Float32Array(p.attributes.position.count*3),b=new Ct(g);if(m){let y=Uc(e.id,b,g);p.setAttribute("printRole",new qt(new Uint8Array(p.attributes.position.count).fill(y),1));let w=[16761761,14786168,16764077,16759443,16746362,1667161].includes(b.getHex())||e.id==="beijing"&&[2315425,1587566,4159674].includes(b.getHex());p.setAttribute("naturalInk",new qt(new Float32Array(p.attributes.position.count).fill(w?1:0),1))}m||b.setScalar(b.r*.2126+b.g*.7152+b.b*.0722);for(let y=0;y<d.length;y+=3)b.toArray(d,y);if(m){let y=new Ct(F1[b.getHexString()]??b),w=new Float32Array(d.length);for(let P=0;P<d.length;P+=3)y.toArray(w,P);p.setAttribute("pigment",new qt(w,3))}p.setAttribute(m?"tint":"color",new qt(d,3))}A.has(l)||A.set(l,[]),A.get(l).push({geom:p,detail:h}),o.remove(f)}}s(n,n,new Wt);for(let[o,l]of i){let a=new za(new vs().setPositions(l),Ec);a.layers.set(1),a.onBeforeRender=c=>{let{width:f,height:u}=c.getRenderTarget();Ec.resolution.set(f,u),Ec.linewidth=2.08},a.userData.item=e,a.userData.drawOutline=c=>a.visible=c,a.visible=!1,o.add(a),t.push(a)}let r=new Qi({vertexColors:!0});r.customProgramCacheKey=()=>e.finish?e.id:e.id==="route"?"rail":"district",r.onBeforeCompile=o=>{o.uniforms.highlight=e.shade,o.uniforms.brush=nh,o.uniforms.printColors=Ic,o.fragmentShader=`varying float vNatural;uniform float highlight;
`+o.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.a=.8-.775*highlight;`),o.vertexShader=`attribute float naturalInk;varying float vNatural;attribute vec3 tint,pigment; uniform float highlight,brush;
`+o.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
vNatural=naturalInk;vColor.xyz=mix(color,mix(tint,pigment,brush==0.?1.:0.),highlight);`),e.id!=="route"&&(o.fragmentShader=o.fragmentShader.replace(".775*highlight;","(.63+.169*vNatural)*highlight;")),e.id==="route"&&(o.uniforms.linked=ih,o.vertexShader=`varying float railX;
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
`+Wu+`
#include <tonemapping_fragment>`),e.finish?.(o)};for(let[o,l]of A){l.sort((m,g)=>m.detail-g.detail);let a=$u(l.map(m=>m.geom)),c=new kt(a,r),f=0,u=0;for(let{geom:m,detail:g}of l)g<0&&(f+=m.attributes.position.count),g<=0&&(u+=m.attributes.position.count);let h=a.attributes.position.count;(f||u!==h)&&(c.userData.drawOutline=m=>a.setDrawRange(m?f:0,m?h-f:u),c.userData.drawOutline(!1));let p=!1;for(let m=o;m;m=m.parent)if(m.userData.decoration){p=!0;break}c.castShadow=c.receiveShadow=!p,c.userData.item=e,o.add(c),p||t.push(c)}}function sh(n){let e=[],t=[],A=[],i=Ye(n);function s(x,W,X,R,T,J,M=[0,0,0],C){let v={id:x,zone:xc(x),name:R,location:T,tip:J,anchor:wA(...M),color:C,root:Ye(i,W,0,X),shade:{value:0},power:0,speed:0};return t.push(v),v}for(let[x,W,X,R,T,J,M,C]of[["hk",-9.7,4.35,4.22,3.92,1.4,"Hong Kong","Architecture"],["pit",.26,-.05,4.3,4.18,3.2,"Pittsburgh","Carnegie Mellon"],["to",9.75,-3.68,4.03,3.68,4.32,"Toronto","Product design"]]){let v=s(x,W,X,M,C,C,[0,3.23,0],wc[x]);v.terrain=!0,v.shoreline=ei(R*.989,T*.989,J).getPoints(),R1(v.root,0,0,R,T,J,wc[x])}let r=s("ridge",-9.7,4.35,"The Chinese University of Hong Kong campus","Ma Liu Shui, Sha Tin","A pixel city in progress",[.05,3.58,-1.53],bA),o=r.root;for(let x=0;x<13;x++){let W=x/12,X=new Kt(ei(3.06-2.42*W,1.78-1.24*W,2.41+.37*W).getPoints().map(R=>{let T=gA.smoothstep(R.x,-1.68,-.12);return R.y+=Math.max(0,.94-R.y)*T*.69,R}));_e($A(o,X,.151,.036-.41*W,.008+x*.177,-1.14-.67*W,ce([8898995,13033401,7648674,11917207][x%4],x%3===1?14870501:nt),.014)),x%3===0&&MA($A(o,X,(x===12?1:3)*.177-.039,.036-.41*W,.014+x*.177,-1.14-.67*W,nt,.018))}o.updateWorldMatrix(!0,!0),[[-1.17,-.32,.78,.89],[-1.249,-1.96,.862,1.55],[-.928,-.815,.696,1.245],[-.67,-.68,.81,.9],[.503,-2.12,.857,1.8],[.21,-1.987,.758,1.53],[1.5,-1.97,.93,1.936],[1.91,-1.9,.77,1.395],[2.37,-1.64,1.1,.85],[2.73,-1.03,.75,.331],[3.11,-.675,.89,0],[-2.95,-.834,.936,.165],[-3.316,-.27,.836,0],[-.86,.12,.774,.173],[-1.27,.33,.58,.03]].forEach(([x,W,X,R],T)=>{let M=new yi(wA(x-9.7,6,W+4.35),wA(0,-1,0)).intersectObjects(o.children.filter(v=>v.userData.level!==1),!1)[0]?.point.y??0,C=Sr(o,x,W,X,M-.018,T%4);r.action??=[],r.action.push(v=>C.rotation.z=v*(.077+.05*Math.sin(T)))});let l=s("boc",-11.99,3.298,"Bank of China Tower","Central, Hong Kong","I. M. Pei\u2019s prismatic skyline",[0,6.94,0],bA);{let M=function(z,F){let j=new Jt;j.setAttribute("position",new St(z.flat(),3)),j.setIndex([0,1,2,2,1,0]),j.computeVertexNormals();let q=j.toNonIndexed();q.computeVertexNormals(),Lt(x,q,F,0,0,0)},x=Ye(l.root,0,.37,0,.36),W=.989,X=W/2,R=W*315/312;ee(x,0,.078,0,1.161,.37,1.161,Rt);let T=[[-X,X],[X,X],[X,-X],[-X,-X]],J=[4,5,3,2],C=[0,.17,0];for(let z=0;z<4;z++){let[F,j]=T[z],[q,se]=T[(z+1)%4],re=J[z],Me=[F,.17,j],De=[q,.17,se],G=.17+R*re,me=[F,G+(z>=2?R:0),j],Re=[q,G+(z<2?R:0),se],Je=[0,G+R*.5,0],Ae=ce([7974856,5280175,8895177,5536937][z],[12700624,10202815,14344430,9808055][z]);M([Me,De,me],Ae),M([me,De,Re],Ae),M([me,Re,Je],ce(9816029,rA));for(let[ye,Ie]of[[Me,me],[De,Re]])M([ye,Ie,Je],ce(5805747,11188414)),M([ye,Je,C],Ae),_e(ut(x,ye,Ie,.019)),_e(ut(x,Ie,Je,.026));_e(ut(x,C,Je,.018));let ve=(ye,Ie)=>[F+(q-F)*ye,Ie,j+(se-j)*ye];for(let ye=1;ye<8;ye++){let Ie=ye/8;_e(ut(x,ve(Ie,.17),ve(Ie,me[1]*(1-Ie)+Re[1]*Ie),.0058,ce(12182511,rA),4))}for(let ye=0;ye<re;ye++){let Ie=.17+ye*R;for(let pe of[0,1])WA(x,ve(pe,Ie),ve(1-pe,Ie+R),.021,nt);WA(x,ve(0,Ie),ve(1,Ie),.014,Rt);for(let pe=1;pe<6;pe++)_e(ut(x,ve(0,Ie+pe*R/6),ve(1,Ie+pe*R/6),.005,ce(6590652,10070964),4))}WA(x,ve(0,G),ve(1,G),.018,nt),WA(x,me,Re,.025,nt)}let v=bt(x),L=.17+6*R;for(let z of[-1,1]){let F=X-.045,j=-X+.165+z*.127;Pe(v,F,L+.374,j,.016,1.37,8950945,.011,10),Pe(v,F,L+1.067,j,.018,.046,ce(sA,Ot))}l.action=[z=>v.position.y=.055*z]}let a=s("ferry",-12.23,5.76,"Star Ferry","Victoria Harbour","Across the water",[0,.96,0],RA);{let x=t.find(re=>re.id==="hk"),W=ce(8112859,14739433),X=(re,Me)=>[re-a.root.position.x,a.root.position.z-Me],R=new Kt,T=bt(a.root,0,.008,0);x.shoreline.slice(60,81).forEach(({x:re,y:Me},De)=>{R[De?"lineTo":"moveTo"](...X(x.root.position.x+re,x.root.position.z-Me))}),R.bezierCurveTo(...X(-11.48,7.95),...X(-11.79,7.02),...X(-11.17,6.9)),R.bezierCurveTo(...X(-10.65,6.8),...X(-9.91,6.56),...X(-9.96,5.84)),R.bezierCurveTo(...X(-10.02,5.26),...X(-11.32,5.12),...X(-11.83,4.61)),R.bezierCurveTo(...X(-12.3,4.18),...X(-13.6,4.65),...X(-13.89,4.35)),R.closePath(),$A(T,R,.028,0,0,0,W,.005);for(let[re,Me,De]of[[-.54,.84,.38],[-.24,.93,.19],[.08,1.28,.42],[.31,1.37,.23],[.48,1.26,.12]])_e(ut(T,[re-De/2,.043,Me],[re+De/2,.043,Me],.011,nt));let J=-.56,M=bt(a.root,0,.008,0,J),C=bt(M);$A(C,ei(1.548,.912,.07),.028,0,0,0,W,.005);let v=bt(M,0,.073,0),L=bt(M);a.boat=v,a.isolate=re=>{T.visible=!re,C.visible=re,M.rotation.y=re?.213:J,v.scale.setScalar(re?1:.9),L.scale.set(re?1:.9,1,re?1:.9)},a.isolate(!1);let z=ce(1667161,7765892),F=ce(2638680,8751758),j=(re,Me,De,G,me)=>{let Re=new Kt;return Re.moveTo(-re,0),Re.bezierCurveTo(-re,.81*Me,-.69*re,Me,-.43*re,Me),Re.lineTo(.43*re,Me),Re.bezierCurveTo(.69*re,Me,re,.81*Me,re,0),Re.bezierCurveTo(re,-.81*Me,.69*re,-Me,.43*re,-Me),Re.lineTo(-.43*re,-Me),Re.bezierCurveTo(-.69*re,-Me,-re,-.81*Me,-re,0),$A(v,Re,G,0,De,0,me,.007)};j(1.13,.292,-.034,.118,Dt),j(1.186,.322,.061,.132,z),_e(j(1.203,.339,.126,.032,Dt)),j(.954,.26,.185,.17,F),j(1.045,.321,.333,.048,z),j(.936,.253,.39,.164,F),j(.992,.304,.543,.052,iA);for(let re of[-1,1]){_e(ee(v,0,.397,.277*re,1.71,.096,.044,nt));for(let Me=-6;Me<=6;Me++){let De=ee(v,.138*Me,.487,.267*re,.021,.127,.02,nt);Me%2&&_e(De),_e(ee(v,.141*Me,.263,.273*re,.03,.163,.039,z))}for(let Me of[-.94,-.65,-.41,.41,.65,.94])_e(Lt(v,new wi(.049,.016,5,12),Dt,Me,.134,re*(Math.abs(Me)>.75?.275:.339)));ee(v,re*.675,.629,0,.311,.096,.37,nt,.017),ee(v,re*.675,.71,0,.294,.077,.352,F,.016),ee(v,re*.675,.754,0,.35,.023,.408,nt,.011);for(let Me of[-1,0,1])_e(ee(v,re*.675+.135*Me,.711,.181,.018,.086,.025));Pe(v,re*.961,.553,0,.009,.712,Dt),ee(v,re*.961-.089,.843,0,.175,.084,.018,ce(re>0?sA:z[1],Ot));for(let Me=0;Me<2;Me++){let De=re*(.415+Me*.109),G=1.01-Me*.34;_e(Vt(L,[[-G,.044,De*.81],[-G*.56,.046,De],[G*.51,.047,De],[G,.047,De*.81]],.011,nt,12))}}Pe(v,0,.735,0,.101,.291,iA),Pe(v,0,.867,0,.108,.091,z),Pe(v,.273,.846,0,.013,.526,Dt);let q=new Kt(Array.from({length:10},(re,Me)=>{let De=Me*We/5,G=Me%2?.021:.051;return new Ne(Math.sin(De)*G,Math.cos(De)*G)}));Lt(v,new nA(q,{depth:.009,bevelEnabled:!1}),z,0,.739,.101);let se=[-1,1].map(re=>{let Me=Pr(M);return Vt(Me,[[-.35,.001,-.038*re],[0,.001,.018*re],[.35,.001,-.038*re]],.016,iA,14),(De,G,me)=>{let Re=G*4%1,Je=De*Math.abs(me)*Math.sin(We*Re);Me.position.set(v.position.x-Math.sign(me)*(.43+.51*Re),.05,re*(.41+.2*Re)),Me.visible=Je>.02,Me.scale.setScalar(Je)}});a.life=(re,Me)=>{let De=Me*$n;L.position.x=v.position.x=re*.62*Math.sin(De),v.position.y=.073+re*(.012+.014*Math.sin(2*De)),v.rotation.z=.012*re*Math.cos(2*De+.6);for(let G of se)G(re,Me,Math.cos(De))}}let c=s("water",-10.074,2.54,"New Asia Water Tower","CUHK, Hong Kong","The landmark above my campus",[0,5.29,0],RA);{let x=Ye(c.root,0,2.291,0,.467),W=ce(10147521);x.scale.setScalar(.853),ee(x,0,1.26,0,.657,2.63,.8,W,.022);for(let R of[-1,1])Pe(x,R*.236,1.615,.401,.061,3.23,Rt);for(let R=0;R<5;R++)ee(x,0,.42+R*.45,.401,.249,.286,.025,Ot);let X=bt(x,0,2.41,0);ee(X,0,.389,0,1.72,.733,.883,W,.023),ee(X,0,.393,.484,.599,.731,.071,W,.014);for(let R of[-1,1]){WA(X,[-.778,.96,R*.445],[.778,.96,R*.445],.012,Ot);for(let T=-.75;T<.78;T+=.373)_e(Pe(X,T,.865,.445*R,.011,.19,rA)),DA(X,[[T,.77,.445*R],[T,.96,.445*R]]);WA(X,[.778*R,.96,-.445],[.778*R,.96,.445],.012,Ot)}Pe(X,.37,1.047,.1,.012,.56,Rt),c.action=[R=>X.position.y=2.41+R*.31]}let f=s("studio",-8.68,3.51,"Lee Shau Kee Architecture Building","CUHK, Hong Kong","Where I learned to design in three dimensions",[0,2.44,0],bA);{let x=Ye(f.root,0,.25,.062,-.22);ee(x,0,.05,0,2.84,.62,1.66,nt,.015),Qc(x,-.35,-.242,.855,2.02,10,.07,.06);for(let W of[-1.16,0,1.16])for(let X of[-.57,.57])Pe(x,W,.71,X,.059,.81,nt);ee(x,0,.685,-.31,2.13,.76,.76,ce(10340061,Mc));for(let W=0;W<2;W++){let X=bt(x,0,1.07+W*.57,0);ee(X,0,.264,0,2.88,.48,1.47,ce(8898274,11451332),.03),ee(X,0,.062,0,3.07,.212,1.66,ce(bA),.025);for(let R=-1.38;R<1.44;R+=.27)_e(ee(X,R,.349,.745,.028,.357,.039,Rt));for(let R=-4;R<=4;R++)DA(X,[[R*.307,.165,.74],[R*.307,.501,.74]]);for(let R=-.7;R<.709;R+=.267)for(let T of[-1.45,1.45])_e(ee(X,T,.348,R,.028,.356,.039,Rt)),DA(X,[[T,.165,R],[T,.501,R]]);W&&(ee(X,0,.61,0,3.07,.238,1.66,ce(bA),.02),ee(X,0,.72,0,2.93,.04,1.54,Rt),ee(X,-.71,.795,-.29,1.14,.184,.44,nt,.015)),f.action??=[],f.action.push(R=>X.position.y=1.07+W*.57+(W+1)*R*.206)}zi(x,.38,1.105,.118,.345,sA),zi(x,-.51,1.477,-.122,.352,RA)}let u=s("mall",-.68,-1.94,"Hamerschlag Hall","Carnegie Mellon","Graduate studies in Pittsburgh",[0,4.76,0],mA);{let x=Ye(u.root,0,0,0,.205);ee(x,0,.021,2.36,3.54,.086,3.34,ce(13033390,15528425),.04);for(let v of[-1,1]){ee(x,v*.66,.068,2.18,.16,.013,3.03).rotation.y=v*.46,ee(x,v*1.77,.066,2.19,.163,.02,2.98);for(let L=0;L<4;L++)Sr(x,v*1.52,1.05+L*.667,.69+.056*((L+4+v)%4),.07,L+3+v)}ee(x,0,.073,2.67,3.6,.026,.14);let W=bt(x,-.49,0,1.77),X=bt(W,0,.081,0,.32);X.scale.setScalar(.334);let R=[-1,1].map(v=>{let L=bt(X,v*.055,.49,0);return ut(L,[0,0,0],[v*.044,-.43,0],.056,Ot),L});Pe(X,0,.542,0,.155,.43,ce(bA,rA),.117,10),je(X,0,.883,0,.129,.141,.128,Rt),je(X,0,.94,-.025,.136,.11,.124,8884377),zi(x,.88,2.68,.078,.389,sA),zi(x,.64,2.67,.078,.376,bs);for(let v=-3;v<=3;v++)ee(x,v*.49,.065,2.36,.49,.0035,3.32,ce(Math.abs(v)%2?12047505:11391386,Math.abs(v)%2?16119285:15330536));let T=ce(15718306,iA);ee(x,0,.764,0,4.06,1.528,1.35,T,.027),ee(x,0,1.521,0,4.21,.145,1.48,nt,.02),ee(x,0,.175,0,4.134,.347,1.384,Rt),ee(x,0,.97,0,4.114,.062,1.399);for(let v of[-1,1]){for(let L=0;L<4;L++)for(let z of[.635,1.237]){let F=v*(.877+L*.31);ee(x,F,z,.685,.16,.363,.025,ce(10075857,Mc)),_e(ee(x,F,z,.704,.022,.363,.02)),_e(ee(x,F,z+.06,.704,.16,.015,.02)),_e(ee(x,F,z-.186,.698,.196,.036,.062,nt))}ee(x,0,1.68,v*.367,4.23,.112,.837,ce(16492434,15000546),.009).rotation.x=v*.26}Qc(x,0,.074,1.04,1.55,6,.09,.05),ee(x,0,.895,.719,1.36,1.33,.33,T),ee(x,0,.756,.888,.481,.83,.06,Mc);for(let v of[-.599,-.351,.351,.599])Pe(x,v,.994,1.019,.067,1.31,nt),Pe(x,v,1.551,1.019,.095,.091),Pe(x,v,.42,1.019,.09,.146);ee(x,0,1.688,.874,1.62,.151,.596);for(let v of[-1,1])ee(x,v*.39,1.864,.863,.921,.066,.652,nt).rotation.z=-v*.32;let J=new Kt([new Ne(-.778,0),new Ne(.778,0),new Ne(0,.258)]);Lt(x,new nA(J,{depth:.53,bevelEnabled:!1}),T,0,1.756,.599),ee(x,0,1.741,0,1.24,.447,1.25,T),ee(x,0,1.999,0,1.31,.119,1.28),Pe(x,0,2.699,0,.514,1.41,T,.449,48);for(let v=0;v<12;v++){let L=_e(Ye(x,0,0,0,v*We/6));ee(L,0,2.77,.472,.058,1.37,.042,ce(15253119,15395562)).rotation.x=-.047}for(let[v,L,z]of[[2.092,.54,.083],[3.27,.508,.089],[3.39,.534,.115],[3.474,.57,.077],[4.141,.579,.103],[4.23,.6,.074]])_e(Pe(x,0,v,0,L,z,nt,L,48));for(let[v,L,z]of[[3.44,.57,.135],[4.18,.6,.15]])MA(Pe(x,0,v,0,L,z,nt,L,64));Pe(x,0,3.81,0,.341,.65,ce(5277324,11120563),.344,36);for(let v=0;v<14;v++){let L=_e(Ye(x,0,0,0,v*We/7));Pe(L,0,3.813,.494,.042,.662,T);for(let z of[3.544,4.043])Pe(L,0,z,.494,.065,.056,nt)}for(let v=0;v<10;v++){let L=v*We/5;MA(Pe(x,.49*Math.cos(L),3.81,.49*Math.sin(L),.044,.65,T))}let M=bt(x,0,4.254,0);Ri(M,[[.582,0],[.54,.076],[.42,.19],[.3,.234],[.141,.29],[0,.312]],0,0,0,ce(7252893,13752278)),Pe(M,0,.321,0,.066,.112,Rt,.031),Pe(M,0,.475,0,.013,.218,Ot),u.action=[v=>M.position.y=4.254+v*.15];let C=[0,1].map(v=>{let L=Pr(u.root),z=ce(3557474);je(L,0,0,0,.042,.032,.075,z,10);let F=[-1,1].map(j=>{let q=bt(L),se=new Kt;return se.moveTo(0,0),se.quadraticCurveTo(.104,.152,.226,.086),se.quadraticCurveTo(.137,.107,.042,-.018),se.lineTo(0,-.028),Lt(q,new nA(se,{depth:.029,bevelEnabled:!1,curveSegments:7}),z,0,0,-.015),j<0&&(q.rotation.y=We),q});return(j,q)=>{let se=(q+.31-.13*v)%1,re=$n*(6*se+.22*v),Me=j*(1-.24*v)*Math.min(1,Math.sin(se*We)*3.4);L.visible=Me>.01,L.scale.setScalar(1e-4+Me),L.position.set(.71+3.05*se,3.79+.328*Math.sin(We*se)-v*.285+.05*Math.cos(re),.335+.18*Math.cos(se*We)),L.rotation.z=.16*Math.cos(We*se)-.073,L.rotation.y=.26;for(let De of F)De.rotation.z=.41*Math.sin(re)-.12}});u.life=(v,L)=>{let z=$n*L+.94,F=Math.sin(z),j=.59-Math.cos(z);W.position.x=-.49-.435*v*j,W.position.z=1.77+.878*v*j,X.rotation.y=.32+v*(1.11-1.57*Math.tanh(F*6)-.32);let q=v*F*Math.sin(8*We*Math.cos(z));X.position.y=.081+Math.abs(q)*.016,R[0].rotation.x=q*.57+.29*(1-v),R[1].rotation.x=-q*.57-.35*(1-v);for(let se of C)se(v,L)}}let h=s("gates",2.53,-.81,"Gates & Hillman Centers","Carnegie Mellon","Computing and research",[.2,2.94,0],bs);{let x=Ye(h.root,0,0,0,.48),W=ce(9948123,12570581);ee(x,0,.689,0,1.915,1.378,1.441,W);for(let R=-.95;R<1;R+=.158)ee(x,R,.685,.731,.024,1.36,.032,Rt);for(let R of[.469,.553,1.135])ee(x,0,R,.738,1.984,.042,.062);Qc(x,-.17,0,1.01,1.427,5,.082,.045);let X=(R,T,J,M,C,v,L,z,F)=>{let j=bt(x,R,T,J,L);ee(j,0,C/2,0,M,C,v,ce(5725814,12369088),.012),ee(j,0,C,0,M+.015,.042,v+.015,Rt),ee(j,0,C+.023,0,M-.127,.018,v-.127,ce(9997478,14671843));for(let q of[0,1]){let se=Ye(j,0,0,0,q*We/2),re=q?v:M,Me=(q?M:v)/2,De=q?Math.ceil(v/.395):F;for(let G=0;G<De;G++)for(let me=0;me<z;me++){let Re=re*((G+.5)/De-.5),Je=C*(me+.5)/z+Math.sin(G*8.8+me*2.98+q)*.063;if(G===1&&me===1&&q===1)continue;let Ae=re/De*.55,ve=C/z*.591;DA(se,[[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]].map(([ye,Ie])=>[Re+Ae*ye/2,Je+ve*Ie/2,Me+.003])),_e(ee(se,Re,Je,Me+.029,Ae+.046,ve+.046,.089,ce(14603980,nt))),_e(ee(se,Re,Je,Me+.076,Ae,ve,.012,ce((G+2*me)%5===1?mA:8694214,9543076))),_e(ee(se,Re+Ae*.48,Je,Me+.091,.026,ve+.042,.064))}}h.action??=[],h.action.push(q=>{j.position.x=R+q*(z===3?-.075:.082),j.position.y=T+.12*q})};X(-.064,1.377,-.045,2.302,1.42,1.639,.083,3,6),X(.416,.552,.673,1.617,.907,1.012,-.25,2,4),ee(x,.235,2.847,-.461,.69,.13,.375,Rt),zi(x,.242,1.55,0,.329,RA)}let p=s("pausch",.897,-.866,"Randy Pausch Bridge","Carnegie Mellon","Art and computing",[.14,1.34,0],Is);{let x=Ye(p.root,0,0,0,.07);ee(x,0,.838,0,1.79,.133,.358,nt);for(let X of[-1,1])ee(x,0,1.109,.169*X,1.79,.036,.027,Ot),Pe(x,.44*X,.421,0,.042,.848,Rt);for(let X=0;X<24;X++)ee(x,-.839+X*.073,1,.169,.058,.191,.024,ce([Is,mA,RA,bA,bs][Math.floor(X/5)],rA));let W=bt(x);zi(W,-.193,0,.904,.317,sA,1.556),p.action=[X=>W.position.x=X*.628]}let m=s("fence",.112,1.648,"The Fence","Carnegie Mellon","Hand-painted on the Cut",[0,.68,0],sA);{let x=Ye(m.root,0,.07,0,.205),W=ce(13837888,7829367),X=ce(10296378,3750201);ee(x,0,.001,0,3.409,.014,.368,ce(15982527,Rt),.007),Lt(x,ku(),W,0,0,0).userData.mural=!0,m.finish=Hu();let R=Ye(x,1.421,.01,.122);Pe(R,0,.046,0,.051,.092,W);for(let J of[.009,.093])Pe(R,0,J,0,.055,.009,Rt);Pe(R,0,.099,0,.047,.007,X);let T=bt(R,0,.093,0);ut(T,[0,0,0],[.086,.103,.01],.009,ce(14980174)),ee(T,.098,.116,.011,.044,.028,.014,rA).rotation.z=-.66,ee(T,.116,.139,.011,.041,.034,.013,W).rotation.z=-.66,m.action=[J=>T.rotation.z=J*.72]}let g=s("skywalk",-2.328,.671,"Walking to the Sky","Carnegie Mellon","Campus art",[-.65,2.68,0],bA);{let J=function(M,C,v){let L=Ye(X,M,0,0);L.scale.setScalar(v);let z=ce([14439762,3701905,3758460,3685193,14965576,2586485,16035657][C],C%2?6449009:9672091);for(let F of[-1,1]){let j=C%2?-F:F,q=[-.018,.458,F*.062],se=[j*.114+.051,.26,F*.065],re=[j*.215,.047,F*.06];ut(L,q,se,.052,R),ut(L,se,re,.039,R),je(L,re[0]+.032,.029,re[2],.09,.033,.041,R,9);let Me=[-j*.109,.562,F*.114],De=[-j*.217+.046,.422,F*.125];ut(L,[.032,.727,F*.111],Me,.036,z),ut(L,Me,De,.027,T),je(L,...De,.033,.047,.033,T,8)}Pe(L,0,.598,0,.117,.32,z,.126,10).rotation.z=-.141,(C===0||C===3)&&Pe(L,-.023,.455,0,.171,.202,z,.104,10),Pe(L,.049,.779,0,.046,.094,T),je(L,.066,.89,0,.096,.127,.091,T,10),je(L,.04,.943,0,.105,.097,.1,R,10),je(L,.156,.879,0,.024,.028,.032,T,8),(C===0||C===4)&&je(L,-.063,.882,0,.062,.121,.061,R,9)},x=Ye(g.root,0,.025,0,We-.038);Pe(x,0,.054,0,.236,.12,Rt);let W=Ye(x,0,.094,0);W.rotation.z=75*We/180,ut(W,[0,0,0],[4.56,0,0],.036,ce(10201781,10462380),16);let X=bt(W,0,.036,0),R=ce(3094602,5263704),T=ce(14257507,10065810);[.34,.402,.454,.39,.434,.441,.403].forEach((M,C)=>J(.665+C*.529,C,M)),g.action=[M=>X.position.x=M*.147],[[-.339,-.082,.406],[-.826,-.029,.368],[-.598,.131,.259]].forEach(([M,C,v],L)=>{let z=Ye(x,M,.023,C,1.28);z.scale.setScalar(v);for(let F of[-1,1])ut(z,[F*.069,.04,F*.055],[F*.064,.526,0],.045,R);Pe(z,0,.586,0,.143,.384,ce([sA,bA,mA][L],Ot),.131);for(let F of[-1,1])ut(z,[F*.128,.716,0],[F*.184,.404,.072],.037,T);je(z,0,.882,.016,.116,.133,.12,T),je(z,0,.904,-.054,.124,.124,.105,R)})}let d=s("grove",0,0,"Campus walks","Pittsburgh","Architecture and research",[-2.68,1.27,-.52],th);[[-2.73,-1.54,1.09],[-2.99,-.711,.84],[-3.35,-.161,.863],[-3.47,.507,1.261],[-3.29,1.218,.573],[-.49,-3.47,1.14],[.35,-3.11,1.418],[.94,-2.86,.994],[3.932,-.211,.839],[3.92,-.83,1.11],[3.38,-1.878,1.18]].forEach(([x,W,X],R)=>{let T=Sr(d.root,x,W,X,0,R+1);d.action??=[],d.action.push(J=>T.rotation.z=J*.1*Math.cos(R))});let b=.524,y=Math.cos(b),w=Math.sin(b),P=-4.71,B=4.01,V=5.88,H=x=>P+x*y,S=x=>B-x*w,I=new ZA([[-13.56,5.54],[-12.61,6.89],[-11.08,7.49],[-9.48,6.72],[H(-3.25),S(-3.25)],[H(-1.62),S(-1.62)],[H(0),S(0)],[H(1.62),S(1.62)],[H(3.25),S(3.25)],[.163,3.04],[2.27,2.836],[4.86,1.141],[7.31,-.91],[9.53,-1.173],[11.81,-1.84],[12.85,-2.6]].map(([x,W])=>wA(x,.217,W))),ne=s("route",0,0,"Three cities, one route","The places I\u2019ve lived","From architecture to product design",[5.33,.65,.55],bA).root,ae=(x,W=0,X=0)=>{let R=I.getPointAt(x),T=I.getTangentAt(x);return[R.x-W*T.z,R.y+X,R.z+W*T.x]},le=I.getLength(),de=4.47/le,ge=1-3.46/le,Fe=de*le-1.46,ue=Array.from({length:281},(x,W)=>{let X=gA.lerp(Fe,le,W/280),R=X/le,T=1-gA.smoothstep(Math.min((X-Fe)/1.04,(le-X)/1.36),0,1),J=I.getPointAt(R),M=I.getTangentAt(R);return(C,v)=>[J.x-C*M.z,J.y+v-(.288+.22*Math.abs(C))*T,J.z+C*M.x]});function Ve(x,W,X,R,T=.004){let J=X+W/2,M=X-W/2,C=[[-x,J+T],[0,J+T],[x,J+T],[x+T,J],[x+T,M],[x,M-T],[0,M-T],[-x,M-T],[-x-T,M],[-x-T,J]],v=[],L=C.length,z;for(let j of ue){let q=C.map(([se,re])=>j(se,re));if(z)for(let se=0;se<L;se++){let re=(se+1)%L;v.push(...z[se],...z[re],...q[se],...q[se],...z[re],...q[re])}z=q}let F=new Jt;return F.setAttribute("position",new St(v,3)),F.computeVertexNormals(),Lt(ne,F,R,0,0,0)}_e(Ve(.456,.145,-.135,Rt)),_e(Ve(.478,.082,-.048,nt)),_e(Ve(.313,.016,.009,ce(12182010,15001576))),MA(Ve(.478,.176,-.101,nt,.008));for(let x of[-.181,.181]){let W=ue.map(X=>X(x,.03));_e(Vt(ne,W,.017,Ot,280)),DA(ne,W)}for(let x of[.627,.664,.703,.746,.788]){let W=ae(x);Pe(ne,W[0],-.401,W[2],.095,.83,Rt,.138),Pe(ne,W[0],-.78,W[2],.193,.132)}let He=s("bridge",P,B,"The yellow bridges","Pittsburgh","A crossing between disciplines",[0,2.19,0],mA);{let x=Ye(He.root,0,0,0,b),W=ce(16634712,16775658),X=ce(16037940,15196628);for(let J of[-1,1]){let M=J*1.682;ee(x,M,-.345,0,.493,.993,1.46,nt,.06),ee(x,M,-.756,0,.658,.278,1.627,Rt,.056);for(let C of[-1,1]){let v=C*.498;ee(x,M,1.13,v,.162,1.911,.126,W,.013);for(let L of[.221,.491,1.861,2.106]){let z=ee(x,M,L,v,.226,.118,.178,W,.009);(L===.491||L===1.861)&&_e(z)}ee(x,M,2.194,v,.174,.072,.137,X)}Vt(x,Array.from({length:11},(C,v)=>[M,1.604+.294*Math.sin(v/10*We),-.479+v*.0958]),.067,W,20),ee(x,M,1.976,0,.121,.134,.998,W,.012);for(let C=-3;C<=3;C++)_e(ee(x,M,1.87,C*.119,.042,.16,.038,W))}let R=J=>Math.abs(J)<=1.682?.98+1.121*(J/1.682)**2:2.1-1.27*(Math.abs(J)-1.682);for(let J of[-1,1]){let M=J*.508;ee(x,0,.264,M,V,.131,.075,W),_e(ee(x,0,.397,M,V,.039,.044,W)),Vt(x,Array.from({length:61},(C,v)=>{let L=(v/60-.5)*V;return[L,R(L),M]}),.053,W,120);for(let C=-16;C<=16;C++){let v=C*.175,L=ee(x,v,(R(v)+.313)/2,M,.025,R(v)-.313,.025,X);_e(L),C%3===0&&J===1&&DA(x,[[v,.313,M],[v,R(v),M]])}}let T=bt(x,0,0,0);for(let J=0;J<2;J++)zi(T,-1.03+J*.249,.375,.22,.317,J?Is:RA,-.3);He.action=[J=>T.position.x=J*1.64]}let tt=s("cn",9.31,-4.37,"CN Tower","Toronto","My current home base",[0,5.42,0],Is);{let W=4.489689696925884,X=7.18*447/553.33,R=tt.root;Pe(R,0,.036,0,.786,.093,nt,.76,56),Pe(R,0,.122,0,.636,.124,Rt,.633,56),Pe(R,0,W*.5,0,.177,W,ce(16768974,Rt),.101,36);for(let M=0;M<3;M++){let C=Ye(R,0,0,0,M*2*We/3+.49),v=new Kt;v.moveTo(.114,.147),v.lineTo(.465,.147),v.quadraticCurveTo(.247,1.58,.123,W-.056),v.lineTo(.063,W-.056),v.closePath(),Lt(C,new nA(v,{depth:.077,bevelSize:.008,bevelThickness:.008,bevelSegments:2}),ce(Ua),0,0,-.0385),_e(ut(C,[.179,.201,.059],[.095,W-.08,.059],.0117,ce(8559015,10332082))),_e(ut(C,[.183,.218,-.061],[.094,W-.08,-.061],.012,Rt))}let T=bt(R,0,W,0);Ri(T,[[.097,-.246],[.151,-.172],[.307,-.109],[.308,-.081],[.35,-.071],[.365,-.035],[.365,.036],[.355,.04],[.315,.048],[.294,.138],[.136,.187],[0,.194]],0,0,0,ce(16767690),64);let J=ce(8016231,7831690);for(let[M,C,v]of[[-.086,.314,.041],[.008,.369,.061],[.126,.294,.046]])_e(Pe(T,0,M,0,C,v,J,C,64));_e(Pe(T,0,-.039,0,.369,.026,ce(15165538,Rt),.372,64));for(let M=0;M<36;M++){let C=Ye(T,0,0,0,We*M/18);_e(ee(C,0,.008,.373,.012,.064,.009,Rt))}Pe(R,0,(W+X)/2,0,.091,X-W,ce(16772321),.065,32),Ri(R,[[.062,-.109],[.136,-.061],[.139,.041],[.097,.068],[.082,.196],[.033,.198]],0,X,0,ce(Ua),32),Pe(R,0,X,0,.141,.051,J,.141,32),Pe(R,0,(7.18+X)/2,0,.048,7.18-X,Rt,.012,24);for(let M=0;M<5;M++)_e(Pe(R,0,X+.234+M*.247,0,.051-.007*M,.095,ce(16674923,12698049)));tt.action=[M=>{T.rotation.y=M*.499,T.position.y=W+.081*M}]}let pt=s("maples",9.75,-3.68,"Maple grove","Toronto","Personal projects",[1.74,2.41,.36],Ua);{let J=function(v,L,z,F){let j=Ye(pt.root,v,.01,L,F*.375);j.scale.setScalar(z),Pe(j,0,.267,0,.037,.54,T,.018,10);let q=MA(Ye(j,0,.713,0,-F*.375)),se=new Kt;se.moveTo(0,-.295),se.bezierCurveTo(-.118,-.331,-.318,-.281,-.285,-.159),se.bezierCurveTo(-.429,-.115,-.379,.101,-.251,.138),se.bezierCurveTo(-.317,.268,-.145,.317,-.1,.297),se.bezierCurveTo(.012,.454,.203,.341,.199,.206),se.bezierCurveTo(.376,.211,.383,.044,.329,-.019),se.bezierCurveTo(.445,-.19,.264,-.287,.174,-.241),se.quadraticCurveTo(.139,-.334,0,-.295),Lt(q,new nA(se,{depth:.038,bevelEnabled:!1,curveSegments:16}),nt,0,0,-.019),q.rotation.x=-.55,q.rotation.z=.22*Math.sin(2.456*F);for(let re=0;re<6;re++){let Me=re*2.3999,De=re===5?0:.17,G=_e(Ye(j,0,0,0,Me)),me=re===5?.897:.574+re*.048;ut(G,[0,.289+re*.045,0],[De,me,0],.014,T);let Re=X[(F+re%2)%X.length];Lt(G,new cs(.18),Re,De,me,0).scale.set(1,1.024,.897);for(let Ae=0;Ae<4;Ae++){let ve=Ye(G,De,me,0,Ae*We/2+.73);R(ve,0,.016,.149,.135,Ae%3?Re:X[(F+1)%6]).rotation.set(-.48,0,Math.sin(Me+Ae)*.84)}}},x=[[0,.97],[-.17,.657],[-.323,.767],[-.263,.326],[-.405,.431],[-.49,.579],[-.529,.421],[-.799,.46],[-.722,.206],[-.86,.175],[-.442,-.165],[-.521,-.314],[-.059,-.25],[-.038,-.568]],W=new Kt(x.concat(x.slice(1).reverse().map(([v,L])=>[-v,L])).map(([v,L])=>new Ne(v,L))),X=[14827321,16680533,16100158,12792899,16758398,16217172].map((v,L)=>ce(v,[12370369,14211288,15131361,11252661,15197926,13818075][L])),R=(v,L,z,F,j,q)=>{let se=Lt(v,new nA(W,{depth:.062,bevelEnabled:!1}),q,L,z,F);return se.scale.setScalar(j),se},T=ce(9657670,8750730);[[1.118,-.524,1.867,1],[2.34,-.146,2.019,0],[3.12,.63,1.238,2],[.636,.337,1.243,3],[-2.99,-.399,1.576,0],[-2.056,.316,1.084,2],[-1.428,1.252,1.262,1],[-3.313,.682,.91,4]].forEach(v=>J(...v));let M=Ye(pt.root,1.417,0,.932,.319);for(let v=0;v<3;v++)ee(M,0,.21,.088-v*.088,.884,.039,.075,T,.007),v!==2&&ee(M,0,.323+v*.09,-.117,.884,.074,.045,T,.007);for(let v of[-1,1])ee(M,v*.339,.099,.004,.048,.205,.181,Dt),ee(M,v*.339,.31,-.137,.045,.287,.047,Dt);for(let v=0;v<21;v++){let L=1.757+1.44*Math.sin(v*1.73),z=.708+.475*Math.sin(v*3.777);_e(R(pt.root,L,.018,z,.061+v%4*.012,X[v%6])).rotation.set(-We*.5,0,v)}let C=[];for(let v=0;v<5;v++){let L=bt(pt.root,0,1,0);R(L,0,0,0,.133,X[v%4]),C.push((z,F)=>{let j=(F*2+v*.37)%1;L.position.set((v%2?2.4:1.2)+Math.sin(j*5+v)*.42,1.81-1.755*j,.3+.725*j),L.rotation.set(-.73*j,.75*Math.sin(j*5+v),v+j*4),L.scale.setScalar(Math.max(1e-4,z*Math.sin(We*j)))})}pt.life=(v,L)=>{for(let z of C)z(v,L)}}let It=s("city",9.75,-3.68,"Toronto","Ontario, Canada","Product design and daily life",[-1.96,2.98,-1.45],bA);for(let[x,W,X,R]of[[-2.48,-1.24,1.69,.68],[-1.62,-2.07,2.34,.72],[.44,-2.36,1.33,.59],[1.25,-2.27,2.16,.659],[2.26,-1.49,1.74,.61]]){let T=bt(It.root,x,0,W,.44);ee(T,0,X/2,0,R,X,R,ce(bA,13819106),.014);for(let J=0;J<X;J+=.248)_e(ee(T,0,J,0,R+.035,.057,R+.036));for(let J of[.39,.71]){let M=R/2+.003;DA(T,[[-M,J*X,M],[M,J*X,M],[M,J*X,-M],[-M,J*X,-M],[-M,J*X,M]])}ee(T,0,X,0,R+.035,.094,R+.035),ee(T,0,X+.062,0,R*.65,.116,R*.6,Rt),It.action??=[],It.action.push(J=>T.scale.y=1+J*.061)}function Mt(x,W,X){let R=I.getLength(),T=[];return x.cars=[],x.railEnd=wA(...ae(W+X/R)),x.drive=J=>{x.progress=J;let M=X*J;for(let{m:C,offset:v}of T){let L=W+(v+M)/R;C.position.set(...ae(L,0,.045));let z=I.getTangentAt(L);C.rotation.y=Math.atan2(-z.z,z.x)}},(J,M,C=!1)=>{T.push({m:J,offset:M}),C||x.cars.push(J)}}{let x=de,W=s("ding",0,0,"Ding ding","Hong Kong","Explore Pixel Hong Kong",ae(x,0,1.17),xs),X=ce(xs,13954278),R=ce(4744308,10136241),T=bt(W.root),J=1.485,M=.61,C=1.224;T.scale.setScalar(.816);for(let z of[-1,1])Pe(T,J*.288*z,.109,0,.116,M*.917,Ot,.116).rotation.x=We/2;ee(T,0,C*.5+.137,0,J,C,M,X,.075);let v=z=>{ee(T,0,z,0,J+.012,.312,M+.013,R,.041);for(let F of[-1,1]){for(let j=1;j<6;j++)ee(T,-J/2+J*j/6,z,F*.31,.039,.323,.037,nt);ee(T,F*J/2,z,0,.025,.323,.036,nt);for(let j of[-1,1])ee(T,F*(J/2-.033),z,j*.282,.071,.36,.064,X,.013)}};v(.591),v(1.115),ee(T,0,.841,0,J+.014,.131,M+.014,nt,.02),ee(T,0,C+.155,0,J+.018,.091,M+.047,nt,.044),ee(T,0,C+.219,0,J*.49,.064,.36,rA,.017),ut(T,[.16,C+.239,0],[-.23,C+.432,0],.024,Ot),ut(T,[-.23,C+.432,0],[.061,C+.583,0],.022,Ot),ut(T,[.061,C+.583,-.164],[.061,C+.583,.164],.021,Ot);for(let z of[-1,1])Pe(T,z*J*.5,.331,0,.06,.034,mA).rotation.z=We/2;Mt(W,x,1.89)(T,0),W.drive(0)}{let x=ge,W=s("ttc",0,0,"TTC streetcar","Toronto","See selected work",ae(x,0,.779),sA),X=ce(15292500,11183781),R=ce(3490912,7567747),T=Mt(W,x,-2.17);for(let J=-2;J<=2;J++){let M=bt(W.root);T(M,J*.821);let C=Ye(M,0,0,0,J<0?We:0),v=Math.abs(J)===2;for(let L of[-.235,.235])Pe(C,L,.064,0,.067,.304,Dt,.067,14).rotation.x=We/2;ee(C,0,.114,0,.738,.091,.304,Dt,.026),ee(C,0,.197,0,.771,.192,.335,nt,.039),ee(C,0,.148,0,.782,.079,.342,X,.024),ee(C,0,.339,0,.772,.178,.342,R,.016),ee(C,0,.441,0,.774,.078,.363,X,.024),ee(C,0,.492,0,.663,.036,.29,Rt,.017);for(let L of[-1,1]){for(let z of[-.27,-.106,.083,.265])ee(C,z,.327,.172*L,.013,.153,.013,9738913);if(J%2!==0){ee(C,0,.267,.172*L,.272,.284,.013,R);for(let z of[-.129,0,.129])ee(C,z,.267,.181*L,.013,.284,.014,Ot)}}if(v){ee(C,.393,.202,0,.212,.21,.333,X,.054),ee(C,.416,.335,0,.113,.204,.323,R,.029).rotation.z=.378,ee(C,.386,.438,0,.108,.076,.338,X,.022);for(let L of[-1,1])ee(C,.5,.215,L*.106,.015,.034,.065,mA,.005);ee(C,.457,.386,0,.011,.035,.179,ce(16755795),.004).rotation.z=.379}if(J===0){for(let L of[-.067,.067])_e(ut(C,[-.17,.497,L],[.154,.616,L],.011,Dt)),_e(ut(C,[.154,.616,L],[-.059,.732,L],.012,Dt));DA(C,[[-.17,.497,0],[.154,.616,0],[-.059,.732,0]]),WA(C,[-.059,.73,-.147],[-.059,.73,.147],.013,Dt)}if(J<2){let L=bt(W.root);T(L,(J+.5)*.821,!0);for(let z=-1;z<=1;z++)ee(L,.029*z,.279,0,.039,.378,.327,z===0?Dt:Ot,.012)}}W.drive(0)}let Et=ce(2695213,3750208),we=ce(1709346,2500137),Ce=ce(16037719,12565686),Ge=ce(16761761,16316663);function $e(x,W,X,R,T,J=!1,M=!1){let C=[],v=[];for(let z=0;z<W.length;z++)for(let F=0;F<=X;F++)if(C.push(...T(W[z],F/X,z)),F&&z){let j=z*(X+1)+F,q=j-X-2,se=q+1,re=j-1;J?v.push(q,re,se,se,re,j):v.push(q,se,re,se,j,re)}let L=new Jt;L.setAttribute("position",new St(C,3)),L.setIndex(v),M&&(L=L.toNonIndexed()),L.computeVertexNormals(),Lt(x,L,R,0,0,0)}function ot(x,W,X,R,T=.008){let J=new Kt(W.map(([M,C])=>new Ne(M,C)));return Lt(x,new nA(J,{depth:T,bevelEnabled:!1}),X,0,0,R)}function Qt(x,W,X,R=!1){$e(x,W,R?14:32,X,([T,J,M,C=0],v)=>[Math.sin(2*We*v)*J,T,Math.cos(2*We*v)*M+C],!1,R)}function Ft(x,W){je(x,0,-.08,-.117,.281,.262,.169,Et,24);for(let T of[-1,1])je(x,.214*T,-.167,-.094,.085,.161,.127,Et,20).rotation.z=T*.238,W!==1&&(je(x,.238*T,-.261,-.089,.105,.047,.116,Et,16).rotation.z=-T*.046);let X=W===2,R=W===1;for(let T of[-1,1]){let v=function([z,F,j,q],se,re){let Me=q+(T*We-q)*se,De=Math.sin(se*We),G=R?0:Math.max(0,1-Math.abs(re-13)/3);return[F*Math.sin(Me)-.033*Math.max(0,1-re/7)*(1-se),z+(J?.009:0)*Math.sin(se*We)*Math.max(0,1-re/8)+G*(.023*Math.cos(se*16)+.047*(1-se)),-.037+j*Math.cos(Me)+G*(.042*De+.012*Math.sin(se*18))]},J=T===1,M=R?-.13:-.264,C=[[.354,.003,.003,M],[.347,.081,.095,M],[.322,.164,.169,M],[.275,.229,.222,M],[.223,.267,.265,M],[.193,.285,.284,J?.021:-.523],[.151,.302,.292,J?.445:-.799],[.104,.311,.292,J?.768:-.98],[.033,.314,.301,J?.927:-1.18],[-.051,.309,.29,J?1.05:-1.28],[-.146,.306,.284,J?1.13:-1.3],[-.22,R?.281:.318,.276,J?1.19:-1.31],[-.271,R?.226:.34,.259,J?1.243:-1.312],[-.302,R?.154:X?.405:.374,.25,J?1.41:-1.4],[-.328,R?.145:.257,.234,J?1.56:-1.53],[-.313,.175,.162,J?1.67:-1.69],[-.204,.188,.15,J?1.66:-1.66],[-.08,.209,.21,J?1.17:-1.41],[.125,.217,.207,J?.77:-.943],[.167,.211,.211,M],[.223,.031,.045,M]];$e(x,C,X?10:28,Et,v,T===1,X),$e(x,C.slice(4,16),1,Et,(z,F,j)=>{let q=v(z,0,j+4);return F&&(q[0]*=.697,q[1]-=.017,q[2]-=.088),q},T===-1);for(let z=0;z<(R?1:3);z++){let F=C.slice(1,14).map((j,q)=>{let se=v(j,.055+z*.108+.035*Math.sin(q*.46+z),q+1);return[se[0]*1.005,se[1]+.001,se[2]*1.007]});_e(Vt(x,F,X?.0036:.0026,ce(z%2?4338759:5258568,4737356),18))}}}function Y(x,W,X){let R=W===1,T=W===2,J=X==="clara",M=X==="guest",C=J?Ge:ce(M?14786168:16764077,15527147),v=M?we:ce(5715013,5525847);if(Qt(x,R?[[-.221,.003,.003,.028],[-.217,.095,.108,.024],[-.191,.168,.17,.021],[-.154,.216,.209,.014],[-.086,.251,.232,.008],[0,.267,.245],[.081,.26,.233],[.188,.221,.192],[.26,.164,.122],[.29,.02,.02]]:[[-.252,.005,.005,.037],[-.234,.089,.096,.033],[-.201,.142,.159,.022],[-.142,.2,.194,.017],[-.074,.237,.226,.009],[0,.25,.242],[.092,.242,.224,.004],[.16,.229,.206,.005],[.224,.184,.148],[.272,.12,.1],[.28,.01,.01]],C,T),J)Ft(x,W);else if(je(x,0,.077,-.093,.286,.291,.24,v,18),M){for(let q=-2;q<=2;q++)je(x,q*.092,.219-.03*Math.abs(q),.119,.109,.104+.018*Math.sin(q*8),.12,v);for(let q of[-1,1])je(x,q*.228,.111,.057,.049,.117,.083,v)}else{for(let q of[-1,1])je(x,q*.222,-.115,-.057,.144,.484,.153,v,20).rotation.z=q*.147,je(x,q*.148,.208,.124,.146,.077,.127,v,18).rotation.z=-q*.54;je(x,0,-.196,-.204,.31,.43,.122,v)}for(let q of[-1,1]){je(x,.245*q,-.064,.008,.045,.073,.041,C,12),J&&q<0&&(je(x,.255*q,-.114,.032,.018,.02,.021,Ce,10),R||je(x,.258*q,-.145,.033,.018,.023,.018,iA,10));let se=Ye(x,q*.107,.001,.215,q*.436);if(R?Vt(se,[[-.029,-.008,.007],[-.019,.01,.009],[.001,.015,.009],[.021,.009,.009],[.029,-.008,.007]],.0075,we,9):(je(se,0,.001,.005,T?.013:.018,T?.029:.024,.012,we,14),T||(je(se,-.004,.011,.016,.005,.005,.003,nt,8),Vt(se,[[-.022*q,.006,.006],[.004*q,.022,.009],[.026*q,.016,.006],[.034*q,.021,.006]],.004,we,7))),Vt(se,[[-.037*q,.104,-.013],[0,.115,-.016],[.033*q,.105,-.022]],.0065,J?Et:v,7),je(x,.154*q,-.085,R?.194:.175,R?.052:.038,.017,.009,ce(16746362,15523803),12).rotation.y=.68*q,J){let re=Ye(x,.111*q,-.004,.252,.16*q),Me=R?.098:.092;_e(Lt(re,new wi(Me,T?.013:R?.0085:.0064,7,42),T?ce(7616819,4473924):we,0,0,0)),DA(re,Array.from({length:33},(De,G)=>[Me*Math.cos(We*G/16),Me*Math.sin(We*G/16),0])),je(re,.097*q,.007,0,.009,.007,.009,Ce,8),Vt(x,[[.207*q,.002,.237],[.24*q,.009,.157],[.273*q,.017,.061],[.27*q,-.012,-.006]],.006,Ce,9)}}J&&Vt(x,[[-.02,.009,.27],[0,.018,.272],[.02,.009,.27]],.006,Ce,7),je(x,0,-.055,.232,.018,.015,.017,C,10);let z=ce(7086641,6572359),F=R?-.104:-.122,j=R?.234:.219;Vt(x,[[-.048,F,j-.005],[-.021,F-.013,j-.002],[.005,F-.015,j-.002],[.031,F-.009,j],[.049,F+.004,j-.005]],R?.007:.006,z,12)}function _(x,W){Vt(x,Array.from({length:25},(X,R)=>[.341*Math.cos(We*R/24),.006+.391*Math.sin(We*R/24),-.03]),.024,Dt,26);for(let X of[-1,1])je(x,.314*X,-.011,-.005,.077,.128,.122,we,14),Pe(x,.369*X,-.005,-.005,.103,.051,W,.092,24).rotation.z=-X*We/2,Pe(x,.399*X,-.004,-.005,.061,.012,Ce,.061,20).rotation.z=-X*We/2}function ie(x,W,X,R,T=!1,J=0,M="clara",C=!1,v=!1){let L=Ye(x,W,0,X,J),z=M==="clara",F=[];if(!T&&!v){Pe(L,0,.37,0,.265,.092,oe,.265,24);for(let Me of[-1,1])for(let De of[-1,1])ut(L,[Me*.17,0,De*.17],[Me*.119,.344,De*.119],.021,qe)}for(let Me of[-1,1]){let De=Me*.105,G=T?0:.289;ut(L,[De,.479,0],[De,.402,G],.087,Dt),je(L,De,.402,G,.08,.081,.081,Dt,11),ut(L,[De,.402,G],[De,.11,G],.065,Dt),je(L,De,.069,G+.052,.083,.07,.149,Et,10)}let q=bt(L,0,T?.051:0,0),se=[-1,1].map(Me=>bt(q,Me*.192,.813,0)),re=bt(q,0,1.162,.021,0);for(let Me of z?[0,1,2]:[0]){let De=[],G=(pe,...Le)=>{let ze=bt(pe,...Le);return ze.visible=Me===0,De.push(ze),ze},me=G(q),Re=Me===1,Je=Me===2,Ae=z?Je?ce(2440035,3488074):ce(16774887,16316405):ce(R,12237756),ve=ce(2895938,3619394);if(Qt(me,[[.42,.198,.144],[.489,.195,.151],[.636,.192,.148],[.774,.233,.162],[.832,.219,.142],[.877,.138,.104],[.898,.075,.074],[.898,0,0]],Ae,Je),Pe(me,0,.929,0,.077,.175,z?Ge:Ee),z&&Me===0){for(let pe of[-1,1]){let Le=ot(me,[[.004*pe,.867],[pe*.063,.807],[pe*.121,.877],[pe*.082,.939]],nt,.102);Le.rotation.x=-.619,Le.position.z=.575,Le.position.y=.112}ot(me,[[-.037,.864],[.037,.864],[.02,.808],[.049,.548],[0,.492],[-.049,.548],[-.02,.808]],we,.161);for(let pe=-3;pe<=3;pe++)pe&&Vt(me,[[.053*pe,.48,.158-pe*pe*.006],[.054*pe,.63,.149-pe*pe*.005],[.055*pe,.78,.165-pe*pe*.0055]],.0018,ce(14014956,14540253),7)}if(Re){Pe(me,0,.871,0,.167,.051,ve,.114),ee(me,0,.656,.161,.033,.412,.022,ve);for(let pe=0;pe<4;pe++)je(me,0,.524+pe*.095,.18,.015,.015,.009,Ce,9)}if(Je){Vt(me,[[-.099,.891,.053],[-.062,.828,.137],[0,.782,.169],[.066,.827,.138],[.099,.892,.058]],.005,Ce,14),je(me,0,.767,.173,.014,.022,.009,Ce,10);for(let pe=0;pe<4;pe++)for(let Le=-1;Le<=1;Le++){let ze=Le*.83+(pe%2?.31:-.127),et=Ye(me,Math.sin(ze)*.206,.502+pe*.073,Math.cos(ze)*.161,ze);for(let At=0;At<5;At++)je(et,.017*Math.sin(At*1.257),.017*Math.cos(At*1.257),0,.01,.013,.009,iA,7).rotation.z=-At*1.257;je(et,0,0,.005,.011,.01,.01,Ce,7)}}if(T){ee(me,0,.68,-.208,.39,.45,.191,ce(R,rA),.062);for(let pe of[-1,1])ut(me,[pe*.14,.582,.131],[pe*.161,.874,.017],.019,qe)}let ye=G(re,0,Re?.039:Je?.034:0,0),Ie=Re?1.216:Je?.861:z?1:.953;ye.scale.setScalar(Ie),Y(ye,Me,M),C&&_(ye,ce(R,Ot));for(let[pe,Le]of[-1,1].entries()){if(v){let ft=Ye(me,Le*.193,.815,0),gt=Me===0&&Le===1,Q=Me===0?[Le*(gt?.17:.095),-.284,.135]:[Le*.083,-.256,.113],U=gt?[.012,.226,.305]:Me===0?[Le*.054,-.621,.144]:[Le*(Me===1?-.071:-.008),-.043,.294],K=Re?.09:.072;je(ft,0,0,0,K,K,K,Ae),ut(ft,[0,0,0],Q,K,Ae,16),je(ft,...Q,K,K,K,Ae),ut(ft,Q,U,K*.8,Ae,16),je(ft,...U,.057,gt?.079:.054,.056,Ge,16),gt&&(ut(ft,[.009,.251,.319],[-.028,.342,.246],.021,Ge,12),je(ft,-.028,.342,.246,.021,.021,.021,Ge,12),ut(ft,[.034,.159,.284],[.022,.195,.297],.066,nt));continue}let ze=G(se[pe]),et=[Le*.078,-.098,.252],At=[-Le*.069,T?.071:C?-.034:-.016,T?.456:C?.51:.519],rt=Re?.091:Je?.064:.075;je(ze,0,0,0,rt,rt,rt,Ae,10),ut(ze,[0,0,0],et,rt,Ae,12),je(ze,...et,rt,rt,rt,Ae,10),ut(ze,et,At,rt*.82,Ae,12),Re&&ut(ze,[At[0]+.018*Le,At[1]-.014,At[2]-.044],At,rt*.86,ve,12),je(ze,...At,.06,.053,.064,z?Ge:Ee,10)}if(v&&Re)Pe(me,0,.778,.324,.109,.175,ce(4497041,rA),.121,32),Pe(me,0,.867,.324,.109,.005,Et,.109,32),Lt(me,new wi(.057,.014,8,20),ce(4497041,rA),-.126,.78,.319),je(me,0,.788,.445,.03,.031,.007,nt,12);else if(v&&Je){let pe=Ye(me,0,.771,.317,.1);ee(pe,0,0,0,.358,.192,.129,Dt,.019),ee(pe,0,.059,0,.361,.047,.135,rA,.013),ee(pe,.029,.104,0,.142,.043,.108,we,.008);for(let[Le,ze,et]of[[.069,.081,we],[.103,.071,Ot],[.121,.062,we],[.13,.046,4618122]])Pe(pe,.023,.003,Le,ze,.03,et,ze,24).rotation.x=We/2;je(pe,-.091,.057,.071,.015,.015,.01,sA)}F.push(De)}return z&&e.push(F),(Me,De)=>{re.rotation.x=v?-.027:C?-.022+.058*Me*Math.sin(De*3+W*6):T?-.025:.056+Me*(.074+.035*Math.sin(De*4)),re.rotation.y=v?-.169:C?(W?-.16*Math.sign(W):.29)+Me*(W?.15:.54)*Math.sin(De*1.49+W*5):T?-.195:-J*.4+.093*Me,re.rotation.z=v?.046:C?.047*Math.sin(W*3.3+1.08):.027,se[0].rotation.x=Me*(T?-.25:C?-.25-.2*Math.cos(De*3+W*6):-.145+.095*Math.sin(De*4.8)),se[1].rotation.x=-Me*(T?.25:.039)}}function Z(x,W,X,R,T,J,M,C,v,L){let z=s(x,W,X,M,C,C,[0,v,0],L);z.footprint=[R,T];let F=-.3,j=x==="photography"?.066:0;MA($A(z.root,ei(R,T,J),.458+j,0,F-.458,0,nt,0));for(let q=0;q<4;q++){let se=1-q*.038;_e($A(z.root,ei(R*se,T*se,J),.11,0,F-.126-q*.145,0,Ah(wc[x],q,3),.015))}return z.table=Ye(z.root,0,F,0),z}let oe=ce(13998704,13947342),be=ce(16768941,15526632),Se=ce(6503220,5592666),Ee=ce(16759443,15657701),qe=ce(16757573,12369087);function ct(x,W,X,R,T=1){let J=Ye(x,W,X,R);J.scale.setScalar(T),Pe(J,0,.111,0,.117,.222,ce(15239526,rA),.155),Pe(J,0,.218,0,.169,.052,ce(16426872),.169),Pe(J,0,.244,0,.132,.014,Se);for(let M=0;M<9;M++){let C=Ye(J,0,.211,0,M*2.399),v=ce([5342839,8825449,4102531][M%3],M%3?11845313:10331044),L=M%4*.055;ut(C,[0,0,0],[L,.24,0],.012,v),je(C,L,.21+L*.5,0,.068,.207,.029,v).rotation.z=-L*5}}function D(x,W,X,R,T=1){let J=Ye(x,W,X,R);J.scale.setScalar(T),Pe(J,0,.022,0,.121,.044,qe),ut(J,[0,0,0],[-.077,.429,0],.019,Dt),ut(J,[-.077,.429,0],[.238,.623,0],.019,Dt),je(J,-.077,.429,0,.041,.041,.041,qe);let M=Ye(J,.268,.554,0);M.rotation.z=.435,Pe(M,0,0,0,.153,.163,ce(4355960,Ot),.068,28),je(M,0,-.08,0,.093,.051,.093,mA)}function E(x,W,X,R){let T=Ye(x,0,0,.012,W);MA(ee(T,0,.026,0,2.165,.049,1.757,nt,.008));for(let z=0;z<10;z++)_e(ee(T,0,.026,(z-4.5)*.176,2.165,.049,.171,z%2?be:ce(16771010,Rt),.005));let J=Ye(T,0,.052,0),M=R?1:-1,C=ce(X,16185076);ee(J,0,.856,-.842,2.191,1.732,.083,C,.016),ee(J,M*1.053,.767,-.175,.093,1.548,1.357,C,.015),ee(J,M*1.053,1.537,-.175,.106,.056,1.392,be),ee(J,0,1.726,-.842,2.21,.051,.102,be);let v=Ye(J,M*.387,.544,-.789),L=(z,F,j)=>{let q=new Kt;return q.moveTo(-z,0),q.lineTo(z,0),q.lineTo(z,.551),q.absarc(0,.551,z,0,We,!1),q.closePath(),Lt(v,new nA(q,{depth:.022,bevelEnabled:!1,curveSegments:18}),j,0,0,F)};L(.507,0,nt),L(.453,.023,ce(10342364,13555932)),ee(v,0,.51,.055,.034,1.023,.035),ee(v,0,.54,.056,.953,.042,.038),ee(v,0,0,.062,1.08,.071,.183,nt,.01);for(let z of[-1,1])ut(v,[0,.551,.056],[z*.325,.875,.056],.015,nt);return J}function te(x,W,X,R){let T=Ye(x,W,0,X);for(let J of[-1,1])for(let M of[-1,1])ee(T,J*(R/2-.058),.331,M*.243,.066,.659,.065,oe,.008);ee(T,0,.661,0,R,.08,.63,oe,.021),ee(T,0,.558,.193,R-.073,.127,.18,be,.01);for(let J of[-1,1])je(T,J*R*.244,.551,.292,.031,.019,.019,qe);return Ye(T,0,.707,0)}let fe=Z("jewelry",11.66,4.92,1.625,1.409,1.75,"Made by Hand","Clay jewelry and fuse beads",1.69,Is);{let x=E(fe.table,-.39,16764624,!1);ee(x,.623,.575,-.639,.673,1.15,.305,be,.011);for(let C of[.25,.51,.78,1.05])ee(x,.623,C,-.483,.622,.205,.042,oe,.009),ee(x,.623,C,-.449,.126,.025,.05,qe,.01);ct(x,.632,1.144,-.594,.819),ct(x,-.829,0,.678,.836);let W=ie(x,.002,-.213,15102808),X=te(x,.051,.375,1.66);D(X,-.671,0,-.154,.861),ee(X,-.032,.011,-.01,.777,.015,.482,ce(9354684,Rt),.009);let R=bt(X,-.059,.039,-.033);for(let C=0;C<=22;C++){let v=C*We/22;je(R,.246*Math.cos(v),.008,.236*Math.sin(v)-.089,.021,.021,.021,C%3?nt:qe)}je(R,0,.014,.187,.039,.019,.051,ce(16745569,rA));let T=Ye(X,.543,.009,.038,-.153);Pe(T,0,.043,0,.132,.066,ce(4356482,Ot),.137),Pe(T,0,.188,0,.083,.247,ce(4356482,Ot),.161),je(T,0,.29,0,.162,.076,.138,ce(4356482,Ot)),Pe(T,0,.365,0,.081,.107,ce(4356482,Ot)),Vt(T,[[-.08,.369,-.003],[-.126,.302,.102],[0,.169,.12],[.126,.302,.102],[.08,.369,-.003]],.008,qe),je(T,0,.142,.127,.024,.033,.015,qe);for(let C=0;C<3;C++)Pe(X,-.624+C*.103,.048,.171,.047,.092,ce([sA,xs,mA][C],rA));let J=vc(T,0,.184,.184,.203),M=vc(R,0,.096,.235,.181);fe.action=[W,C=>R.rotation.x=.48*C],fe.life=(C,v)=>{J(C,v*2%1/.46),M(C,(v*2+.57)%1/.42)}}let Be=Z("reading",-6.54,-5.1,1.596,1.435,3.175,"Reading & Writing","Papers, essays, and notes",1.64,bs);{let x=E(Be.table,.427,15063021,!0),W=Ye(x,-.562,.01,-.625);for(let M of[-1,1])ee(W,M*.409,.808,0,.062,1.61,.305,oe);for(let M=0;M<5;M++){ee(W,0,.032+.385*M,0,.873,.048,.318,be);for(let C=0;C<6&&M<4;C++){let v=.194+.1*Math.abs(Math.sin(C*4.35+M*2.659)),L=-.311+.118*C,z=.061+.385*M+v/2,F=[9023420,6577035,14647146,16303477,3043192,9548451][(C+M*5)%6];ee(W,L,z,.036,.109,v,.183,ce(F,[11251378,13882841,9869980][(C+M)%3]),.007);for(let j of[1,-1])_e(ee(W,L,z+j*v*.332,.129,.103,.012,.008,be))}}let X=ie(x,.124,-.11,6715308),R=te(x,.018,.448,1.667);D(R,-.701,.005,-.141,.817);for(let M=0;M<3;M++){let C=Ye(R,-.414,.044+M*.075,.037,M*.16);ee(C,0,0,0,.302,.074,.308,ce([sA,xs,mA][M],rA),.008),ee(C,.009,0,.009,.293,.049,.297,iA)}ee(R,.133,.014,.03,.531,.027,.318,Rt,.009);let T=bt(R,.133,.018,.178);ee(T,0,.181,0,.531,.358,.032,ce(9739452,rA),.018),je(T,0,.184,.018,.044,.044,.011,nt),ee(R,.617,.008,.06,.285,.012,.358,iA).rotation.y=.163;for(let M=0;M<6;M++)ee(R,.617,.017,M*.044-.063,.179,.005,.007,Ot);ut(R,[.436,.022,-.096],[.532,.022,.182],.012,sA),Pe(R,.595,.084,-.177,.091,.168,ce(RA)),Pe(R,.595,.169,-.177,.078,.003,Se),ct(x,.824,0,.721,.86);let J=[0,1].map(M=>{let C=Pr(R),v=Array.from({length:13},(L,z)=>{let F=z/12;return[.058*Math.sin($n*F),.374*F,.015*Math.cos($n*F)]});return Vt(C,v,.025,iA,22),(L,z)=>{let F=(z*3+M*.5)%1;C.visible=L>.01,C.scale.setScalar(.001+L*Math.sin(We*F)**.71),C.position.set(.573+M*.071+.065*F,.174+.516*F,-.177),C.rotation.y=M*We+.67*F}});Be.action=[X,M=>T.rotation.x=.124+.239*M],Be.life=(M,C)=>{for(let v of J)v(M,C)}}let Qe=Z("photography",3.23,-11.91,3.61,2.36,2.19,"Travel & Photography","Five places, one camera",1.78,RA);{let q=function(Ae,ve,ye,Ie,pe,Le,ze,et,At){let rt=s(Ae,0,0,ze,et,et,[ve,ye+Le,Ie],At),ft=bt(rt.root,ve,ye,Ie,pe);return rt.stage=[ve,ye,Ie,Le],rt.action=[gt=>ft.position.y=ye+.083*gt],{it:rt,g:ft}},se=function(Ae,ve){let ye=ve?3.127:2.398,Ie=ve?1.226:1.451,pe=MA(Ye(Ae)),Le=(et,At,rt,ft,gt,Q,U)=>{let K=wA(At,rt,At),$=wA(ft,gt,ft),N=$.clone().sub(K);Pe(et,...K.lerp($,.5).toArray(),Q,N.length(),nt,U,4).quaternion.setFromUnitVectors(wA(0,1,0),N.normalize())};for(let et=0;et<4;et++){let At=Ye(pe,0,0,0,et*We/2);ve?(Le(At,.584,.048,.335,.639,.162,.124),Le(At,.329,.626,.183,Ie,.123,.087),Vt(At,[[-.46,.216,.54],[-.316,.442,.457],[0,.541,.401],[.316,.442,.457],[.46,.216,.54]],.039,nt,24)):(Le(At,.551,.028,.284,.574,.123,.078),Le(At,.284,.568,.121,Ie,.078,.053))}ve&&ee(pe,0,.654,0,.95,.118,.95);let ze=ve?.58:.57;ee(pe,0,Ie,0,ze,ve?.121:.197,ze),Pe(pe,0,(Ie+ye)/2,0,ve?.266:.202,ye-Ie,nt,.077,4).rotation.y=We/4,Pe(pe,0,ye,0,.142,.146,nt,.119,16),Pe(pe,0,(ye+(ve?3.541:3.285))/2,0,.05,(ve?3.541:3.285)-ye,nt,.013)},re=function(Ae,ve,ye,Ie,pe,Le,ze,et=!0){for(let At=0;At<4;At++){let rt=Ye(Ae,0,0,0,At*We/2);ut(rt,[-ye,ve,ye],[-pe,Ie,pe],Le,ze,7),ut(rt,[-pe,Ie,pe],[pe,Ie,pe],Le*.78,ze,7),et&&(ut(rt,[-ye,ve,ye],[pe,Ie,pe],Le*.565,ze,5),ut(rt,[ye,ve,ye],[-pe,Ie,pe],Le*.565,ze,5))}},Me=function(Ae,ve,ye,Ie,pe,Le,ze=pe){ee(Ae,0,ve,0,ye*1.87,Ie,ye*1.87,Le);for(let et of[-1,1])ee(Ae,0,ve+et*Ie*.509,0,ye*2.01,.033,ye*2.01,ze,.005);for(let et=0;et<4;et++){let At=Ye(Ae,0,0,0,et*We/2);for(let rt=-3;rt<=3;rt++)ee(At,rt*ye*.305,ve,ye*.941,.015,Ie,.013,pe)}},x=Qe.table,W=ce(2374994,6846339),X=ce(4286585,9608357),R=ce(10147521,15265518),T=ce(16772553,16777215),J=ce(16761397,15657437),M=ce(12940363,12497839),C=ce(10048324,10654864),v=ce(15942960,11119017),L=ce(8754586,13421772),z=ce(7850982,14213604),F=2*We,j=(Ae,ve,ye,Ie,pe,Le,ze,et,At=1)=>$A(Ae,ei(Ie,pe,At),ze,ve,Le,ye,et,.009);_e(j(x,0,0,3.481,2.234,.005,.055,z,2.19)),j(x,-.24,-.05,3.146,1.977,.069,.066,R,2.38),j(x,-.14,-.59,2.798,1.316,.14,.076,T,2.29),j(x,-2.028,.719,1.35,1.122,.126,.067,T,.49),j(x,2.069,.717,1.143,1.128,.105,.055,R,.96),j(x,-.07,1.162,1.321,1.006,.081,.079,T,.11);for(let Ae of[-1,1]){let ve=Ye(x,Ae*.956,.159,.907,-Ae*1.06);for(let ye=0;ye<6;ye++)ee(ve,Math.sin(ye*1.6)*.027,.002,(ye-2.5)*.18,.29,.035,.149,iA,.016).rotation.y=.13*Math.sin(ye)}{let{g:Ae}=q("paris",-1.387,.228,-1.123,.199,3.5,"Eiffel Tower","Paris",15639673);Ae.scale.setScalar(.98),_e(Ae),se(Ae,!0);let ve=[[.061,.591,.112],[.344,.452,.091],[.635,.344,.082],[.907,.254,.064],[1.21,.179,.052]];for(let Ie=0;Ie<4;Ie++){let pe=Ye(Ae,0,0,0,Ie*We/2);ee(pe,.591,.041,.591,.299,.082,.299,T,.017);for(let ze=1;ze<ve.length;ze++){let[et,At,rt]=ve[ze-1],[ft,gt,Q]=ve[ze];for(let U of[-1,1]){for(let K of[-1,1])ut(pe,[At+U*rt,et,At+K*rt],[gt+U*Q,ft,gt+K*Q],.021,C,7);ut(pe,[At+U*rt,et,At+rt],[gt-U*Q,ft,gt+Q],.014,M,6),ut(pe,[At+rt,et,At+U*rt],[gt+Q,ft,gt-U*Q],.014,M,6)}ee(pe,gt,ft,gt,2*Q+.027,.037,2*Q+.027,M)}let Le=ze=>[.482*ze,.548-.372*(1-Math.sqrt(1-ze*ze)),.397+.153*ze*ze];Vt(pe,Array.from({length:25},(ze,et)=>Le(Math.sin((et/24-.5)*We))),.032,C);for(let ze=-4;ze<=4;ze++)ut(pe,Le(ze*.208),[ze*.091,.607,.411],.013,M);for(let ze of[-1,1])ut(pe,[ze*.294,.717,.342],[0,1.166,.217],.015,M)}Me(Ae,.656,.467,.102,C,W,M),Me(Ae,1.237,.287,.098,C,M,C);let ye=.192;for(let Ie=1;Ie<=11;Ie++){let pe=.049+.143*Math.pow(1-Ie/11,2.05);re(Ae,1.288+(Ie-1)*.166,ye,1.288+Ie*.166,pe,.017,C),ye=pe}Me(Ae,3.141,.115,.081,C,W,M),Pe(Ae,0,3.228,0,.081,.109,C,.054,10),Pe(Ae,0,3.405,0,.022,.281,C,.011,9),je(Ae,0,3.548,0,.024,.024,.024,qe,8)}{let{g:Ae}=q("tokyo",1.398,.227,-1.057,-.31,3.535,"Tokyo Tower","Tokyo",16744550);Ae.scale.y=1.068,_e(Ae),se(Ae,!1);let ve=ce(16776692,nt),ye=[[.06,.567],[.307,.41],[.547,.299],[.792,.227],[1.046,.177],[1.268,.147],[1.47,.122],[1.68,.108],[1.87,.091],[2.061,.08],[2.25,.065],[2.428,.056]];for(let Ie=1;Ie<ye.length;Ie++){let[pe,Le]=ye[Ie-1],[ze,et]=ye[Ie],At=[3,4,8,9].includes(Ie)?ve:v;if(re(Ae,pe,Le,ze,et,Ie<4?.038:Ie<7?.028:.022,At,Ie>=3),Ie<4)for(let rt=0;rt<4;rt++){let ft=Ye(Ae,0,0,0,rt*We/2);Ie===1&&ee(ft,Le,.044,Le,.244,.088,.244,Rt,.012);for(let gt of[1,-1])ut(ft,[gt*(Le-.123),pe,Le],[gt*(et-.069),ze,et],.021,At),ut(ft,[gt*Le,pe,Le],[gt*(et-.069),ze,et],.016,At);Ie===2&&Vt(ft,[[-.382,.267,.407],[-.27,.421,.355],[0,.491,.307],[.27,.421,.355],[.382,.267,.407]],.025,v,14)}}ee(Ae,0,.148,0,.718,.291,.714,ve,.015),ee(Ae,0,.22,0,.731,.071,.722,W),ee(Ae,0,.855,0,.111,1.11,.118,v),Me(Ae,1.464,.287,.184,v,W,ve),ee(Ae,0,1.459,0,.555,.028,.555,v),Pe(Ae,0,2.439,0,.131,.162,ve,.131,14),Pe(Ae,0,2.423,0,.137,.082,W,.137,14);for(let Ie=0;Ie<8;Ie++)Pe(Ae,0,2.568+.095*Ie,0,.064-.0063*Ie,.096,Ie%2?ve:v,.058-.0063*Ie,12);je(Ae,0,3.284,0,.022,.027,.022,v,8)}{let{g:Ae,it:ve}=q("nyc",.015,.225,-1.322,-.18,2.49,"Statue of Liberty","New York",8898487);Ae.scale.setScalar(.876);let ye=ce(4431760,12174019),Ie=ce(8572593,15002087),pe=ce(2716774,10397866),Le=ce(14924679,14802651),ze=(Q,U,K,$,N)=>Pe(Ae,0,Q,0,K*.7071,U,N,$*.7071,4).rotation.y=We/4,et=new Kt(Array.from({length:22},(Q,U)=>{let K=U%2?.507:.681;return new Ne(K*Math.sin(U*We/11),K*Math.cos(U*We/11))}));$A(Ae,et,.112,0,0,0,Le,.009),ze(.17,.1,.794,.73,T),ze(.295,.18,.671,.61,Le),ze(.41,.051,.68,.68,T),ze(.614,.379,.62,.51,Le),ze(.798,.057,.627,.627,T),ze(.904,.164,.522,.522,Le),ze(1.001,.057,.651,.651,T),ze(1.072,.091,.494,.481,L);for(let Q=0;Q<4;Q++){let U=Ye(Ae,0,0,0,Q*We/2);for(let K=-1;K<=1;K++)ee(U,.145*K,.902,.261,.071,.117,.008,X);ee(U,0,.585,.292,.163,.248,.019,M).rotation.x=-.144}$e(Ae,[[1.109,.23,.19,0],[1.21,.221,.177,-.016],[1.493,.182,.142,.011],[1.637,.145,.119,.007],[1.799,.172,.116,0],[1.914,.224,.109,0],[1.979,.107,.068,0],[1.99,0,0,0]],50,ye,([Q,U,K,$],N)=>{let he=F*N,Te=1+.082*Math.sin(he*10+1.25*Q);return[$+Math.sin(he)*U*Te,Q,Math.cos(he)*K*Te]},!1,!0);for(let Q=0;Q<4;Q++)Vt(Ae,[[.173,1.944-.024*Q,.064],[-.002,1.838-.044*Q,.127],[-.154,1.79-.083*Q,.077]],.017,Q%2?pe:Ie,9);for(let Q=-1;Q<=1;Q++)Vt(Ae,[[.163,1.693+.088*Q,.046],[-.039+.066*Q,1.38,.153],[-.093+.091*Q,1.12,.166]],.017,Ie,9);Pe(Ae,0,2.008,0,.065,.165,ye),je(Ae,0,2.117,-.037,.145,.166,.133,pe),je(Ae,0,2.103,.043,.117,.14,.109,Ie),je(Ae,0,2.093,.147,.018,.028,.021,ye,9);for(let Q of[-1,1])ut(Ae,[Q*.035,2.124,.138],[Q*.073,2.13,.125],.009,pe,7);Pe(Ae,0,2.202,0,.164,.067,ye,.137,22),Pe(Ae,0,2.224,0,.164,.024,Ie,.158,22);for(let Q=-3;Q<=3;Q++){let U=Q*.443,K=Ye(Ae,0,2.129,0);K.rotation.z=U,Pe(K,0,.225,-.004,.034,.219,Ie,0,6)}ut(Ae,[.164,1.901,0],[.247,1.57,.038],.091,ye,10);let rt=Ye(Ae,.23,1.754,.138,.33);rt.rotation.z=-.378,ee(rt,0,.029,0,.199,.36,.082,pe,.009),ee(rt,0,.044,.044,.164,.291,.009,ye),ut(Ae,[.248,1.59,.048],[.18,1.626,.205],.066,Ie),je(Ae,-.162,1.883,.015,.099,.106,.106,ye,11),ut(Ae,[-.168,1.89,.012],[-.327,2.071,.001],.096,ye),ut(Ae,[-.313,2.043,.001],[-.335,2.073,.001],.108,Ie),Vt(Ae,[[-.356,2.044,.075],[-.252,1.913,.121],[-.128,1.861,.092]],.017,Ie,10),ut(Ae,[-.319,2.024,0],[-.407,2.36,.018],.057,Ie),je(Ae,-.411,2.344,.021,.069,.079,.066,Ie);let ft=Ye(Ae,-.42,2.346,.015);Pe(ft,0,.082,0,.032,.319,ye,.061,12),Pe(ft,0,.174,0,.128,.042,pe,.128,16),Pe(ft,0,.224,0,.069,.085,Ie,.093,14);let gt=bt(ft,0,.265,0);je(gt,0,.053,0,.079,.101,.059,J,11),Pe(gt,.015,.144,0,.07,.171,qe,.002,8).rotation.z=-.342,ve.action.push((Q,U)=>gt.scale.y=1+Q*(.16+.124*Math.sin(6*U)))}{let{g:Ae}=q("rome",-2.026,.204,.763,.324,1.075,"Colosseum","Rome",16556407),ve=ce(16768425,16316143),ye=ce(14721136,14867158);Ae.scale.set(1.255,1.064,1.255*156/188),Pe(Ae,0,.031,0,1.034,.065,ye,1.034,52),Pe(Ae,0,.074,0,.937,.036,M,.932,52),Pe(Ae,0,.139,0,.74,.123,C,.74,44),Pe(Ae,0,.206,0,.377,.024,ye,.377,40);let Ie=_e(Ye(Ae));MA(Pe(Ae,0,.254,0,.72,.132,nt,.636,48));for(let U=0;U<7;U++){let K=(U-3)*.087;ee(Ie,K,.238,0,.034,.049,.58*Math.sqrt(1-K*K/.106),ve)}for(let U=0;U<7;U++){let K=.354+U*.055,$=K+.055,N=.295+.043*U;Ri(Ie,[[K,.116],[$,.116],[$,N],[K,N],[K,.116]],0,0,0,U%2?ve:ye,48)}for(let U=0;U<12;U++){let K=Ye(Ie,0,0,0,F*U/12);ee(K,0,.435,.553,.031,.021,.478,T).rotation.x=-.664}let pe=MA(Ye(Ae)),Le=18,ze=F/Le,et=(U,K,$,N)=>{let he=[[.79,$],[.936,$],[.936,N],[.79,N],[.79,$]],Te=new hs(he.map(Ue=>new Ne(...Ue)),(K-U)*5,(U-.5)*ze,(K-U)*ze);if(Lt(pe,Te,nt,0,0,0),K-U!==Le)for(let Ue of[U,K]){let Oe=Ye(pe,0,0,0,(Ue-.5)*ze);ee(Oe,0,(N+$)/2,.862,.01,N-$,.146)}};et(0,Le,.063,.538),et(4,15,.538,.92);let At=(U,K)=>[.942*Math.sin(U),K,.942*Math.cos(U)];for(let U=0;U<Le;U++){let K=U>=4&&U<15;for(let $=0;$<(K?3:2);$++){let N=U*ze,he=.088+$*.228,Te=Array.from({length:11},(Ue,Oe)=>At(N-.097*Math.cos(We*Oe/10),he+.072+.089*Math.sin(We*Oe/10)));DA(pe,[At(N-.097,he),...Te,At(N+.097,he)])}for(let $ of K?[.3,.53,.76]:[.3])DA(pe,Array.from({length:6},(N,he)=>At((U-.5+he/5)*ze,$)))}let rt=24,ft=.923,gt=2*ft*Math.tan(We/rt),Q=new Kt;Q.moveTo(-gt/2,0),Q.lineTo(-.077,0),Q.lineTo(-.077,.102),Q.absarc(0,.102,.077,We,0,!0),Q.lineTo(.077,0),Q.lineTo(gt/2,0),Q.lineTo(gt/2,.214),Q.lineTo(-gt/2,.214),Q.closePath();for(let U=0;U<rt;U++){let K=_e(Ye(Ae,0,.063,0,F*U/rt)),$=U<5||U>=21?2:U===5||U===20?3:4;for(let N=0;N<$;N++){let he=N*.236,Te=N%2?ve:ye;if(N<3)Lt(K,new nA(Q,{depth:.097,bevelEnabled:!1,curveSegments:5}),Te,0,he,ft-.079),_e(Pe(K,-gt/2,he+.106,ft+.016,.019,.212,ve,.019,7)),_e(ee(K,-gt/2,he+.178,ft+.015,.053,.023,.051,ve));else{if(ee(K,0,he+.109,ft-.034,gt,.221,.105,ve),U%2)for(let Ue of[ft+.021,ft-.09])ee(K,0,he+.139,Ue,.066,.092,.014,C);ee(K,-gt/2,he+.103,ft+.018,.041,.216,.041,ye)}ee(K,0,he+.223,ft-.033,gt+.02,.032,.159,ve)}$>=3&&(ee(K,0,.331,.794,.212,.517,.085,ye),ee(K,0,.599,.784,.216,.031,.122,ve),Lt(K,new nA(Q,{depth:.061,bevelEnabled:!1,curveSegments:5}),ve,0,.526,.731).scale.set(.829,.836,1))}}{let{g:Ae}=q("beijing",2.105,.167,.71,-.194,1.54,"Temple of Heaven","Beijing",4816832),ve=ce(15658737,nt),ye=ce(2315425,11254226),Ie=ce(4159674,13226974),pe=ce(1587566,8554388),Le=ce(3246469,10268337),ze=ce(16763731,iA),et=ce(13121586,12566977),At=ce(8858418,9405315),rt=_e(Ye(Ae)),ft=($,N,he,Te,Ue)=>Pe($,0,he,0,N,Te,Ue,N,64),gt=.068;for(let $=0;$<3;$++){let N=.963*[1,.8781838316722037,.7552602436323367][$],he=($+1)*gt;ft(Ae,N,he-gt/2,gt,ve),ft(rt,N+.012,he-.008,.017,iA);for(let Te=0;Te<4;Te++){let Ue=Ye(rt,0,he,0,Te*We/2),Oe=Math.asin(.127/N),at=(We/2-2*Oe)/8;for(let xe=0;xe<=8;xe++){let dt=Oe+xe*at,vt=Ye(Ue,0,0,0,dt);if(Pe(vt,0,.035,N-.016,.012,.07,iA,.011,8),(xe===0||xe===8)&&je(vt,0,.073,N-.016,.014,.016,.014,ve,8),xe<8){let ke=Ye(Ue,0,0,0,dt+at/2),mt=(N-.016)*2*Math.sin(at/2),wt=(N-.016)*Math.cos(at/2);ee(ke,0,.024,wt,mt,.029,.011,ve),ee(ke,0,.051,wt,mt,.01,.014,iA)}}let lt=Ye(Ae,0,he-gt,0,Te*We/2);for(let xe=0;xe<4;xe++)ee(lt,0,(4-xe)*gt/8,N+.012+xe*.028,.237,(4-xe)*gt/4,.029,ve);for(let xe of[-.121,0,.121])ee(lt,xe,gt/2+.012,N+.05,xe?.018:.056,.014,.143,xe?iA:Rt).rotation.x=.53}}ft(Ae,.532,.223,.044,iA),ft(Ae,.449,.398,.324,At);let Q=F/12;for(let $=0;$<12;$++){let N=Ye(rt,0,0,0,$*Q);ee(N,0,.388,.446,.211,.279,.021,et);for(let Te of[-1,1]){ee(N,.045*Te,.411,.459,.078,.141,.009,At),ee(N,.045*Te,.303,.459,.079,.059,.009,At);for(let Ue=-1;Ue<=1;Ue++)ee(N,.045*Te+Ue*.019,.411,.465,.005,.135,.005,et),ee(N,.045*Te,.411+.036*Ue,.465,.078,.005,.005,et);je(N,.014*Te,.327,.466,.006,.006,.007,ze,8)}let he=Ye(Ae,0,0,0,($+.5)*Q);Pe(he,0,.392,.476,.022,.304,et,.02,10),_e(Pe(he,0,.265,.476,.03,.045,iA,.028,10))}let U=[[.6,.608,.384,.12],[.854,.503,.291,.124],[1.117,.392,.043,.286]];for(let[$,[N,he,Te,Ue]]of U.entries()){let Oe=[.472,.374,.28][$];ft(Ae,Oe,N-.071,.142,Le),ft(rt,Oe+.009,N-.119,.015,ze),ft(rt,Oe+.011,N-.042,.016,pe);for(let lt=0;lt<24;lt++){let xe=Ye(rt,0,N,0,lt*F/24);ee(xe,0,-.067,Oe+.009,.022,.091,.025,lt%2?pe:et),ee(xe,0,-.041,Oe+.035,.047,.023,.087,Le),ee(xe,0,-.059,Oe+.055,.024,.013,.033,ze)}let at=Array.from({length:10},(lt,xe)=>{let dt=xe/9;return[he-(he-Te)*dt,Ue*(.21*dt+.79*dt*dt)]});Ri(Ae,[[0,-.047],[he-.04,-.042],[he,-.011],...at,[0,Ue]],0,N,0,ye,72),Ri(rt,[[he-.036,-.044],[he+.003,-.016],[he+.003,-.003],[he,0]],0,N,0,pe,72),ft(rt,he+.005,N,.009,Ie);for(let lt=0;lt<48;lt++){let xe=lt*F/48,dt=at.map(([vt,ke])=>[vt*Math.sin(xe),N+ke,vt*Math.cos(xe)]);Vt(rt,dt,.0036,Ie,10)}}ee(rt,0,1.021,.328,.095,.139,.023,ze,.005),ee(rt,0,1.021,.345,.081,.126,.012,pe),[[[1,0,2,1],[0,2,3.6,2,2,4.8,0,6.5],[2,4.7,2,10],[2,5,3.7,6.6],[9.6,.4,5,1.6,5,5,4.7,8,3.7,10],[5,4,10,4],[8,4,8,10]],[[3,0,2,2,0,4.2],[2,2,9.7,2],[2.3,7.2,2.3,4.5,9,4.5],[0,7.2,10,7.2],[6,2,6,10]],[[0,10,.8,6,.8,.7,5,.7,5,2.7,.8,2.7],[1,4.7,5.3,4.7],[2.2,3.2,2.2,7],[4,3.2,4,7],[1,7,5.2,7],[2.5,8,1.4,10],[3.8,8,4.8,9.4],[5.6,4,6.5,2.8,6.5,.7,8.8,.7,8.8,3.4,10,3.4],[5.6,5,9.4,5,8.2,7.5,5.5,10],[6.1,5.5,7.6,8,10,10]]].forEach(($,N)=>{let he=(Te,Ue)=>[(Te-5)*.0035,1.078-N*.041-Ue*.00325,.352];for(let Te of $)for(let Ue=2;Ue<Te.length;Ue+=2)ut(rt,he(Te[Ue-2],Te[Ue-1]),he(Te[Ue],Te[Ue+1]),.00134,ze,5)}),ft(Ae,.067,1.398,.027,ze),Pe(Ae,0,1.427,0,.055,.048,ze,.031,24),je(Ae,0,1.47,0,.058,.054,.058,ze,22),Pe(Ae,0,1.526,0,.026,.052,ze,.004,16);for(let[$,N,he]of[[2.87,-.195,.7],[3.11,.108,.54]])Sr(x,$,N,he,.109,1)}for(let[Ae,ve,ye,Ie]of[[-2.901,-.375,.625,.14],[-2.49,-.673,.627,.192],[-.659,.283,.45,.19],[.924,.109,.504,.208],[-.72,-.541,.418,.21],[.54,-.615,.374,.21]])Sr(x,Ae,ve,ye,Ie,Ae<0?4:1);for(let[Ae,ve,ye]of[[-1.527,1.815,.084],[-1.318,1.69,.102],[1.232,1.472,.092],[1.094,1.554,.068],[3.066,.961,.084]]){let Ie=Lt(x,new cs(ye),L,Ae,.115,ve);Ie.scale.y=.662}let De=Ye(x,-.203,.171,1.023,.792);De.scale.setScalar(1.074);let G=ie(De,0,0,3565994,!0),me=Ye(De,0,0,.591);for(let Ae=0;Ae<3;Ae++){let ve=Ae*We*2/3,ye=[.346*Math.sin(ve),.019,.346*Math.cos(ve)];WA(me,[0,.869,0],ye,.018,Dt)}let Re=bt(me,0,.913,0);Pe(Re,0,-.026,0,.061,.149,Dt),ee(Re,0,.099,0,.391,.226,.161,Dt,.027),ee(Re,-.061,.231,0,.165,.058,.101,Dt,.014);for(let[Ae,ve,ye]of[[.093,.106,Ot],[.148,.097,Dt],[.19,.101,Ot],[.202,.087,3688544],[.206,.061,6723246]])Pe(Re,0,.099,Ae,ve,.062,ye,ve,28).rotation.x=We/2;let Je=vc(Re,0,.099,.284,.205);Qe.action=[G,Ae=>Re.rotation.x=-.145*Ae],Qe.life=(Ae,ve)=>Je(Ae,(ve*2+.022)%1/.23)}let it=s("balloon",-2.546,-3.626,"Up in the air","Travel & Photography","",[0,2.93,0],sA);{let x=bt(it.root),W=[15948630,16772549,16760628,16772549,4898483,16772549,16747362,16772549],X=ce(13468753,12301485),R=ce(9456949,9342863),T=[[.65,.208],[.76,.227],[.938,.346],[1.145,.527],[1.351,.674],[1.578,.768],[1.806,.813],[2.06,.789],[2.265,.691],[2.423,.516],[2.522,.296],[2.553,.116],[2.555,0]],J=16,M=_e(Ye(x)),C=MA(Ye(x)),v=new ZA(T.map(([F,j])=>wA(F,j,0))).getPoints(72);Ri(C,v.map(({x:F,y:j})=>[1.03*j,F]),0,0,0,nt,80);for(let F of[-.535,.535]){let j=v.slice(0,-1).map(({x:q,y:se})=>[Math.sin(F)*(se*1.03+.012),q,Math.cos(F)*(se*1.03+.012)]);DA(C,j)}for(let F=0;F<J;F++){let j=W[F%8],q=([se,re],Me)=>{let De=(F+Me)*We*2/J,G=re*(1+.052*Math.sin(Me*We));return[G*Math.sin(De),se,G*Math.cos(De)]};if($e(M,T,8,ce(j,F%2?nt:F%4?14935011:13092807),q),_e(Vt(x,T.slice(0,-1).map(se=>q(se,0)),.0065,ce(16772549,14540253),25)),F%2===0){let se=2*We*F/J,re=(De,G)=>[De*Math.sin(se),G,De*Math.cos(se)];ut(F%4===0?M:x,re(.178,.237),re(.208,.669),.009,R,6),ut(M,re(.208,.669),re(.645,1.316),.007,R,5);let Me=Array.from({length:11},(De,G)=>{let me=G/10,Re=se+me*We*4/J,Je=1.31-.149*Math.sin(me*We),Ae=(.659-.109*Math.sin(me*We))*(1+.052*Math.abs(Math.sin(2*me*We)));return[Ae*Math.sin(Re),Je,Ae*Math.cos(Re)]});Vt(M,Me,.009,ce(16431960,14737632),16),je(M,...Me[0],.024,.024,.024,qe,8)}}Pe(x,0,2.555,0,.121,.022,qe,.112,32),Pe(x,0,.686,0,.213,.092,ce(14707020,11184288),.239,32),Pe(x,0,.644,0,.219,.028,R,.223,32);let L=Ye(x,0,0,0,.352);ee(L,0,.133,0,.31,.259,.31,X,.034),ee(L,0,.251,0,.369,.053,.369,R,.027),ee(L,0,.277,0,.279,.008,.279,Dt,.004);for(let F=0;F<4;F++){let j=Ye(L,0,0,0,F*We/2);ut(j,[.13,.251,.13],[.112,.482,.112],.012,Dt),ee(j,0,.479,.112,.244,.022,.024,Dt);for(let q=0;q<4;q++)_e(ee(j,0,.045+.043*q,.155,.279,.01,.015,qe));je(j,-.09,.168,.17,.049,.068,.045,be,10),Pe(j,-.09,.226,.17,.023,.04,R)}Pe(x,0,.503,0,.077,.091,Dt,.079);let z=bt(x,0,.54,0);Pe(z,0,.08,0,.042,.16,qe,.009,10),it.hits=[[it.root,[[0,.08,0],[0,2.33,0]],.252],[it.root,[[0,1.49,0],[0,1.878,0]],.721]],it.life=(F,j)=>{let q=j*$n;x.position.x=.092*F*Math.sin(q),x.position.y=F*(.167-.152*Math.cos(2*q)),x.rotation.y=F*(.188+.157*Math.sin(q)),x.rotation.z=-.053+F*.044*Math.sin(q+.61),z.scale.y=1+F*(.224+.088*Math.sin(q*7))}}function Xe(x){function W(J,M,C,[v,L],[z,F],j,q){let se=s(J,v,L,"","","",[0,0,0],C.color);se.zone=C.id,se.landing=M,se.arrival=C;let re=bt(se.root);return se.hits=[],se.place=()=>{let Me=C.root.position,De=se.root.position;q&&De.set(q.root.position.x+v,0,q.root.position.z+L);let G=Me.x+z-De.x,me=Me.z+F-De.z;se.root.rotation.y=-Math.atan2(me,G),re.scale.x=Math.hypot(G,me)/j},{item:se,path:re}}let X=ce(4356482,9737364);function R(J,M,C,v,{count:L,rest:z,from:F,to:j,period:q,clearance:se,end:re=1},Me){let{smoothstep:De,lerp:G}=gA,me=[],Re=J.id==="passage"?.34:.25;J.hits.push([M,Array.from({length:L+1},(Le,ze)=>v(ze/L)),Re]);let[Je,Ae,ve]=v(z);J.hits.push([M,[[Je,Ae,ve],[Je,Ae+(J.id==="passage"?.83:.12),ve]],.36]);for(let Le=0;Le<L;Le++){let ze=(Le+.5)*re/L,et=wA(...v(ze)),At=Q=>wA(...v(Q)).sub(et).toArray(),rt=bt(M,...et.toArray()),ft=At(ze-.235*re/L),gt=At(ze+.235*re/L);WA(rt,ft,gt,.016,X),me.push({u:ze,dash:rt})}J.trip={craft:C,path:M,curve:v,marks:me,from:F,to:j,rest:z,period:q};let ye=Math.asin((2*z-F-j)/(j-F)),Ie=ye,pe=0;J.sail=(Le,ze,et)=>{et?(Ie=ye,pe=0):(pe=gA.damp(pe,Le?1:0,Le?14:8,ze),Le&&(Ie+=ze*2*We/q),!Le&&pe<.001&&(Ie=ye,pe=0));let At=G(z,G(F,j,.5+.5*Math.sin(Ie)),pe),[rt,ft,gt]=v(At);C.position.set(rt*M.scale.x,ft,gt);let Q=De(-Math.cos(Ie),-.39,.39);Me(At,pe,Ie,Q);for(let{dash:U,u:K}of me){let $=K-At,N=$<0?se[0]:se[1],he=De(Math.abs($),N-.026,N+.035);U.visible=he>.012,U.scale.setScalar(he)}return!et&&(Le||pe>0)}}function T(J,M,C,v,L){let z=new Jt;z.setAttribute("position",new St([...M,...C,...v,...M,...v,...C],3)),z.computeVertexNormals(),Lt(J,z,L,0,0,0)}{let j=function(se,re,Me){let De=new Kt(se.map(([G,me])=>new Ne(G,-me)));$A(v,De,.025,0,Me,0,re,.009)},{item:J,path:M}=W("bookFlight","reading",Qe,[1.375,-.52],[-3.52,1.055],6.57,Be),C=se=>[6.57*se,-.46+.736*Math.sin(We*se),-.118*Math.sin(We*se)],v=bt(J.root);J.hits.push([v,[[-.34,0,0],[.39,0,0]],.265]);let L=ce(16774363),z=ce(3906974,Rt),F=ce(15751752,Rt);je(v,0,0,0,.486,.072,.076,L,24),je(v,.296,.049,0,.073,.02,.056,ce(3355992,10790052));for(let se of[-1,1])j([[.161,0],[-.113,se*.466],[-.208,se*.456],[-.066,0]],z,-.003),j([[-.286,0],[-.433,se*.184],[-.495,se*.178],[-.409,0]],F,.015);let q=new Kt;q.moveTo(-.294,.032),q.lineTo(-.444,.186),q.lineTo(-.498,.186),q.lineTo(-.439,.02),q.closePath(),Lt(v,new nA(q,{depth:.016,bevelEnabled:!1}),F,0,0,-.008),R(J,M,v,C,{count:17,rest:.461,from:.173,to:.827,period:7.6,clearance:[.098,.099]},(se,re,Me,De)=>{let G=We*Math.cos(se*We)/(6.57*M.scale.x),me=Math.atan(.118*G)-We*De;v.rotation.set(-.18+.178*re*Math.sin(Me),me,Math.atan(.736*G)*Math.cos(De*We),"YXZ")})}{let{item:J,path:M}=W("lakeFlight","to",Qe,[5.86,-5.1],[1.54,2.276],5.28),C=L=>[5.28*L,-.333-.205*L+.256*Math.sin(We*L),-.415*Math.sin(We*L)],v=bt(J.root);je(v,0,0,0,.075,.075,.075,ce(16077890,13027014),16),R(J,M,v,C,{count:10,rest:.515,from:.143,to:.89,period:5.5,clearance:[.064,.064]},(L,z)=>v.scale.setScalar(.85+.43*z))}{let{item:J,path:M}=W("passage","to",fe,[8.35,-.37],[-1.41,.34],5.64),C=F=>[5.64*F,-.738,1.15*Math.sin(We*F)],v=bt(J.root);J.hits.push([v,[[-.23,.377,0],[.23,.377,0]],.43]);let L=new Kt;L.moveTo(-.546,.216),L.lineTo(.606,.26),L.quadraticCurveTo(.407,.013,.294,.013),L.lineTo(-.302,.013),L.quadraticCurveTo(-.469,.026,-.546,.216);let z=new nA(L,{depth:.255,bevelSize:.014,bevelThickness:.011,bevelSegments:2});Lt(v,z,ce(15292500,nt),0,0,-.128),WA(v,[-.026,.222,0],[-.026,1.055,0],.019,oe),T(v,[-.069,.996,0],[-.069,.334,0],[-.485,.334,.033],ce(mA)),T(v,[.009,.874,0],[.009,.324,0],[.49,.341,-.039],ce(RA)),T(v,[-.026,1.062,0],[-.026,.936,0],[-.256,1.012,0],ce(sA));for(let F of[-1,1])_e(Vt(v,[[-.68,.011,F*.306],[-.343,.018,F*.255],[.307,.016,F*.207]],.012,ce(bA,Ot),10));R(J,M,v,C,{count:20,rest:.489,from:.326,to:.813,period:7.4,clearance:[.17,.102]},(F,j,q,se)=>{v.position.y+=j*.032*Math.sin(q*4);let re=.72+.45*(F-.489)+We*se;v.rotation.set(0,gA.lerp(.72,re,j),.03+j*.054*Math.sin(q*5),"YXZ")})}{let{item:J,path:M}=W("walkway","pit",x,[.823,3.765],[-1.31,-.298],4.31),C=(L,z=0,F=0)=>[4.31*L,.028-.301*L+.289*Math.sin(L*We)+F,.196*Math.sin(L*We)+z];J.hits.push([M,Array.from({length:17},(L,z)=>C(z/16,0,.083)),.216]);let v=ce(13998704,15395562);for(let L=0;L<20;L++){let z=C(L/20),F=C((L+1)/20),j=ee(M,(z[0]+F[0])/2,(z[1]+F[1])/2,(z[2]+F[2])/2,.227,.074,.356,L%2?be:v);j.rotation.z=Math.atan2(F[1]-z[1],F[0]-z[0]),j.rotation.y=-Math.atan2(F[2]-z[2],F[0]-z[0])}for(let L of[-.154,.154]){let z=Array.from({length:17},(F,j)=>C(j/16,L,.208));_e(Vt(M,z,.016,v,24)),DA(M,z);for(let F=0;F<=5;F++){let j=C(F/5,L,.028),q=C(F/5,L,.211);WA(M,j,q,.017,v)}}}{let{item:J,path:M}=W("letter","hk",Be,[-8.79,1.62],[.24,1.18],5.59),C=F=>[5.59*F,1.18-1.4*F-.365*F*Math.sin(We*F),.7*Math.sin(We*F)],v=bt(J.root);J.hits.push([v,[[-.36,0,0],[.37,0,0]],.33]);let L=[.53,.06,0],z=[-.325,-.136,.013];for(let F of[-1,1]){let j=[-.26,.044,F*.056],q=[-.545,.15,F*.421];T(v,L,q,j,ce(F<0?bs:iA,nt)),T(v,L,j,z,ce(8295354,rA))}R(J,M,v,C,{count:14,end:.872,rest:.435,from:.193,to:.637,period:5.2,clearance:[.152,.15]},(F,j,q,se)=>{let re=-.408+.87*(F-.435)-We*se;v.position.y+=j*.047*Math.sin(q*3),v.rotation.set(-.22+j*.34*Math.sin(q),gA.lerp(-.408,re,j),.194+j*(.085*Math.sin(q*2)-.38*se),"YXZ")})}}let Ke=Z("podcast",4.23,7.72,1.937,1.604,.651,"HCI Insiders","Podcast studio",2.088,16095608);{let x=Ye(Ke.table,0,0,0,-.043),W=ce(11818560,10854041),X=ce(3101285,6909296);MA(Pe(x,0,.046,0,1.45,.089,nt,1.45,80)).scale.z=.9,_e(Pe(x,0,.026,0,1.47,.043,ce(16770749,16053235),1.473,56)).scale.z=.904,_e(Pe(x,0,.059,0,1.396,.027,ce(15565675,14606046),1.396,56)).scale.z=.903,_e(Pe(x,0,.079,0,1.345,.025,ce(16770749,16053235),1.345,56)).scale.z=.9;let R=Ye(x,0,.09,0);for(let q=-12;q<=12;q++){let se=q*.084,re=Ye(R,1.57*Math.sin(se),0,-1.327*Math.cos(se),-se),Me=2.201-.616*Math.pow(Math.abs(q)/12,2.6);_e(ee(re,0,Me*.5,0,.129,Me,.112,ce(q%2?8295354:5466244,q%2?15132390:13619151),.028)),q%2===0&&MA(ee(re,0,Me*.5,0,.251,Me,.1,nt,.012))}let T=bt(R,-.004,1.887,-.986);T.rotation.x=-.185,ee(T,0,0,0,1.81,.361,.118,ce(4207449,nt),.048);for(let q of[-1,1])ee(T,q*.532,0,-.132,.054,.135,.194,Dt,.009);let C={value:0},v=(q,se)=>{C.value=q*(.52+.48*Math.cos(se*4.1))};Ke.mountLabel=()=>{let q=document.createElement("canvas");q.width=2048,q.height=416;let se=q.getContext("2d");se.fillStyle="black",se.fillRect(0,0,q.width,q.height),se.fillStyle="white",se.font='bold 273px "Helvetica Neue",Arial,sans-serif',se.textAlign="center";let re=Ke.name,Me=se.measureText(re);se.translate(1107,208+(Me.actualBoundingBoxAscent-Me.actualBoundingBoxDescent)/2),se.scale(1586/Me.width,1),se.fillText(re,0,0);let De=new Cn(q);De.anisotropy=4;let G=new $t({uniforms:{title:{value:De},light:C,amount:Ke.shade},vertexShader:`varying vec2 panel;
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
      }`}),me=new kt(new VA(1.76,.324),G);me.position.z=.061,me.userData.item=Ke,T.add(me),A.push(me)};let L=Ye(R,0,0,.178);Pe(L,0,.055,0,.413,.077,Dt,.408,32),Pe(L,0,.369,0,.111,.548,qe),Pe(L,0,.642,0,.792,.099,W,.793,56),Pe(L,0,.691,0,.797,.046,be,.798,56);let z=[v];for(let[q,[se,re,Me,De,G]]of[[-1.043,-.011,.923,5872539,"cohost"],[0,-.765,-.042,16551525,"clara"],[1.041,-.011,-.944,14322748,"guest"]].entries()){z.push(ie(R,se,re,De,!1,Me,G,!0));let me=Ye(R,se,.719,re,Me),Re=q===0?-.16:q===1?.431:.164;me.scale.y=q===1?.694:.735,Pe(me,Re,.021,.73,.115,.041,Dt,.108,22),WA(me,[Re,.044,.73],[Re,.212,.808],.016,Dt),WA(me,[Re,.212,.808],[Re*.587,.332,.447],.018,Dt),je(me,Re,.212,.808,.032,.032,.032,qe);let Je=Ye(me,Re*.599,.329,.457);Je.rotation.x=-1.01,Je.rotation.z=Re*.55,Pe(Je,0,-.017,0,.047,.181,Dt,.049,16),Pe(Je,0,.02,0,.053,.019,Ce),je(Je,0,.098,0,.067,.093,.067,we,14),_e(Vt(me,[[Re,.04,.719],[Re+.02,.196,.765],[Re*.704,.212,.506],[Re*.584,.304,.517]],.007,Dt,12))}let F=Array.from({length:9},(q,se)=>{let re=Pr(R,(se-4)*.098,2.139,-1.144);return ee(re,0,0,0,.068,1,.062,ce([xs,RA,sA,mA,sA,mA,sA,RA,xs][se]),.024),re});Ke.action=z,Ke.life=(q,se)=>{let re=$n*se;F.forEach((Me,De)=>{let G=.5+.25*Math.sin(re*7-De*1.31)+.25*Math.sin(re*11+De*.67),me=(.24+.76*Math.sin(We*De/8))*(.63+.37*Math.sin(3*re));Me.visible=q>.03,Me.scale.y=q*(.045+.218*G*me)})};let j=Ye(L,-.008,.764,.408,-.109);ee(j,0,0,0,.502,.098,.289,X,.021);for(let q=0;q<6;q++){let se=(q-2.5)*.073;ee(j,se,.053,-.045,.013,.009,.121,Dt),ee(j,se,.061,-.053+Math.sin(q*3.65)*.044,.047,.031,.027,nt),Pe(j,se,.076,.078,.026,.048,[mA,bA,RA,sA][q%4])}ct(x,1.289,.015,-.679,.759),ct(x,-1.297,.015,-.65,.9)}let st=s("portrait",0,0,"","","",[0,0,0],nt);st.root.visible=!1,st.action=[ie(st.root,0,0,5536937,!1,0,"clara",!1,!0)],Xe(Ke);for(let x of t)U1(x.root,x,A);Ke.mountLabel();for(let x of A)x.userData.item===it&&(x.castShadow=!1);return{items:t,meshes:A,layer:i,surfaceEdition:nh,printColors:Ic,linked:ih,characters:e}}function rh(n,e,t,A){let i=n.parentElement,s=document.querySelector(".tip"),r=document.querySelector("#color"),o=document.querySelector("#reset"),l=new Sa({canvas:n,alpha:!1,antialias:!1,powerPreference:"low-power"});l.shadowMap.enabled=!0,l.shadowMap.type=gr;let a=new Hn,c=new Bn(-16,16,9,-9,1,109),{items:f,meshes:u,layer:h,surfaceEdition:p,printColors:m,linked:g,characters:d}=sh(a),b=f.filter(G=>G.drive),y=G=>Se||A?.has(G)||G===Z?.zone,w=null,P=new Map;for(let G of f.filter(me=>me.life))P.has(G.zone)||P.set(G.zone,{gain:0,phase:0,members:[]}),P.get(G.zone).members.push(G);function B(G,me){let Re=!1;for(let[Je,Ae]of P){let ve=!me&&y(Je),ye=ve?1:0;Ae.gain=me?0:gA.damp(Ae.gain,ye,ve?13:18,G),Math.abs(Ae.gain-ye)<.002&&(Ae.gain=ye),Ae.phase=Ae.gain?(Ae.phase+G/Na)%1:0;for(let Ie of Ae.members)Ie.life(Ae.gain,Ae.phase);(Ae.gain||ve)&&(Re=!0)}for(let Je of b){let Ae=!me&&y(Je.zone),ve=Je.zone===Z?.zone?w:null;Ae||(Je.phase=null,Je.returning=!1);let ye=Ae?Xa(Je,ve,M(Je)[0],M(Je,Je.railEnd)[0],G,Je.zone):0;ye!==Je.progress&&Je.drive(ye),Ae&&(Re=!0)}return Re}let V=Object.fromEntries(f.filter(G=>G.footprint).map(G=>[G.id,G.root])),H=f.find(G=>G.id==="balloon").root,S=f.filter(G=>G.stage),I=new ds(16777215,1.93);I.position.set(-9,18,5),I.castShadow=!0,I.shadow.mapSize.set(2048,2048),Object.assign(I.shadow.camera,{left:-18,right:18,bottom:-15,top:15,near:.1,far:52}),I.shadow.camera.updateProjectionMatrix(),I.shadow.normalBias=.015,I.shadow.bias=-22e-5,I.shadow.intensity=.42,I.shadow.radius=3.4;let O=new ur(16514043,15066597,1.65),ne=new ds(15658734,.64);ne.position.set(4,6,-8),a.add(I,O,ne);let ae=new kt(new VA(160,160),new Qi({color:15987699,emissive:526344}));ae.rotation.x=-Math.PI/2,ae.position.y=-.885,ae.receiveShadow=!0,a.add(ae);let le=document.createElement("canvas").getContext("2d");le.canvas.width=le.canvas.height=256;let de=le.createRadialGradient(128,128,0,128,128,127);for(let[G,me]of[[0,.41],[.51,.33],[.66,.18],[.76,.091],[.88,.022],[1,0]])de.addColorStop(G,"rgba(62,62,62,"+me+")");le.fillStyle=de,le.fillRect(0,0,256,256);let ge=new Cn(le.canvas);ge.colorSpace=yA;let Fe=f.filter(G=>G.footprint).map(G=>[G.root.position.x,G.root.position.z,...G.footprint.map(me=>me*3.35),G]);for(let[G,me,Re,Je,Ae]of[...Fe,[-9.64,4.34,12.65,11.55],[.38,-.05,12.68,12.68],[9.76,-3.68,11.67,10.85],[-4.71,4,7.09,1.83],[5.35,1.18,5.34,1.66]]){let ve=new kt(new VA(Re,Je),new NA({transparent:!0,map:ge,depthWrite:!1}));ve.material.allowOverride=!1,ve.position.set(G,-.876,me),ve.rotation.x=-Math.PI/2,Je<2&&(ve.rotation.z=.565),Ae?(Ae.shadow=ve,ve.position.x=ve.position.z=0,Ae.root.add(ve)):h.add(ve)}let ue=new FA(1,1,{depthTexture:new pi(1,1),samples:4,type:_n}),Ve=new Hn,He=new Bn(-1,1,1,-1,0,1),tt={value:new Ne},pt={value:new Ne(32,18)},It=Ou(l,He,ue.depthTexture,tt,pt),Mt=new $t({uniforms:{moving:{value:!1},cutout:{value:0},inkColor:{value:m.value[0]},edition:{value:0},center:{value:.6},tilt:{value:.55},weight:{value:0},pxSize:tt,extent:pt,coverage:{value:It.texture},image:{value:ue.texture},heights:{value:ue.depthTexture}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
  ${Yu}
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
    ${Ju}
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
  
 }`});Ve.add(new kt(new VA(2,2),Mt));let Et=S.filter(G=>["paris","tokyo"].includes(G.id)).flatMap(G=>{let[me,Re,Je,Ae]=G.stage;return[[0,.43,.66,.24],[.43,1,.24,.064]].map(([ve,ye,Ie,pe])=>{let Le=new kt(new mi(pe,Ie,(ye-ve)*Ae,10),new NA({visible:!1}));return Le.position.set(me,Re+Ae*(ve+ye)/2,Je),Le.userData.item=G,G.root.add(Le),Le})});for(let G of f)for(let[me,Re,Je]of G.hits??[]){let Ae=new ZA(Re.map(ye=>new k(...ye))),ve=new kt(new Ei(Ae,Re.length,Je,8),new NA({visible:!1,side:KA}));ve.userData.item=G,me.add(ve),Et.push(ve)}function we(G,me){Mt.uniforms.moving.value=!me,Ft===0?It.render(a,G,ue,me):(l.setRenderTarget(ue),l.render(a,G)),l.setRenderTarget(null),l.render(Ve,He)}let Ce=new yi,Ge=new Ne(2,2),$e=u.filter(G=>G.userData.drawOutline);function ot(G){for(let me of $e){let Re=me.userData.item;me.userData.drawOutline(G&&Re.shade.value<.34)}}let Qt=matchMedia("(prefers-reduced-motion: reduce)"),Ft=0,Y=2,_=!1,ie=document.querySelector("#base"),Z=null,oe=0,be=0,Se=A?.full??!1,Ee,qe,ct=!1,D=!0,E,te,fe,Be,Qe=0,it=0,Xe=0,Ke=0,st=0,x=0,W=!1,X=gA.clamp,R=!1;function T(){!R&&!oe&&(D||Z)&&(oe=requestAnimationFrame(z))}function J(){if(R)return;E=i.clientWidth,te=i.clientHeight;let G=E/te;fe=Math.max(32,G*18),Be=fe/G;let me=Math.min(2,3240/E);l.setPixelRatio(me),l.setSize(E,te,!1),ue.setSize(n.width,n.height),Mt.uniforms.pxSize.value.set(1/n.width,1/n.height),Mt.uniforms.extent.value.set(fe,Be),Object.assign(c,{left:-fe/2,right:fe/2,top:Be*.598,bottom:-Be*.402}),c.updateProjectionMatrix(),T()}function M(G,me=G.anchor){let Re=me.clone();return G.root.localToWorld(Re),Re.project(c),[(Re.x+1)*E*.5,(1-Re.y)*te*.5]}function C(G){A.visit(G.zone),Se=A.full}function v(G,me=null){w=me,!(R||Z===G)&&(Z=G,n.style.cursor=G?"pointer":Ee?"grabbing":"grab",s.hidden=!0,G&&(C(G),s.querySelector("b").textContent=G.name,s.querySelector("span").textContent=G.location,s.style.setProperty("--tone","#"+G.color.toString(16).padStart(6,"0"))),T())}function L(G){let me=n.getBoundingClientRect();Ge.set((G.clientX-me.left)/E*2-1,1-(G.clientY-me.top)/te*2),Ce.setFromCamera(Ge,c);let Re=Ce.intersectObjects(u.filter(Ae=>{for(let ve=Ae;ve;ve=ve.parent)if(!ve.visible)return!1;return!0}),!1),Je=Re[0]?.object.userData.item??Ce.intersectObjects(Et,!1)[0]?.object.userData.item;if(Je?.arrival)return Je.arrival;if(Je?.id==="route"){let Ae=Re.find(ve=>ve.object.userData.item.terrain);if(Ae)return Ae.object.userData.item}return Je?.name?Je:null}function z(G,me=!1){if(oe=0,!Z&&!Ee&&G-be<32){T();return}let Re=X((G-be)/1e3,0,.1),Je=X(Re,.001,.045);be=G;let Ae=Qt.matches,ve=1-Math.exp(-Je*(Ee?18:8)),ye=Qe+(Ae?0:st*.043),Ie=it+(Ae?0:x*.025);Xe+=(ye-Xe)*ve,Ke+=(Ie-Ke)*ve;let pe=.55+Ke;h.rotation.y=Xe;let Le=Math.sin(pe),ze=Math.cos(pe),et=Math.sin(Xe),At=Math.cos(Xe),rt=(ke,mt,wt)=>ze*wt-Le*(mt*At-ke*et),ft=(ke,mt,wt)=>-rt(ke,mt,wt),gt=rt(9.31,-4.37,7.18),Q=rt(-11.54,2.81,7.32),U=ft(-10.81,8.62,-.87),K=ft(10,.164,-.86)+.873+ze*1.55+Le*.54,$=K+.88*ze+Le*1.54,N=Math.max(Be,(gt+U)/.756,(Q+U)/.516,(Q+$)/.505,(gt+$)/.74),he=X(.6,Math.max(.123+gt/N,.36+Q/N),Math.min(.884-U/N,.866-$/N)),Te=N*E/te,Ue=(ke,mt,wt)=>{let ht=wt/Le;ke.position.set(mt*At-ht*et,0,ht*At+mt*et)},Oe=Math.min(3.43+Ke*.6-et*3.92,(he-.312)*N-1.73*ze),at=Math.min((he-.081)*N-3.48*ze-1.05*Le,Math.max(6.59+Ke*2.04,rt(2.55,-2.04,3.02)+.86*ze+2.39*Le+.545)),lt=X(3.46-et*8.4+Ke*.8,K,(.866-he)*N-.88*ze-Le*1.54);Ue(V.reading,-6.59-et*2.24,-Oe),Ue(V.photography,3.24-et*2.13,-at);for(let ke of S)ke.root.position.copy(V.photography.position),ke.root.position.y=-.3;let xe=-1.929-et*1.091;Ue(H,xe,ze*5.2-(he-.18)*N+ze*1.46),H.position.y=5.2;let dt=X(4.02-et*3.45+Ke*1.69,ft(4.4,2.04,-.83)+.14+ze*1.54+Le*1.18,(.886-he)*N-.88*ze-Le*1.54);Ue(V.podcast,4.23+et*3.4,dt),V.podcast.scale.setScalar(.935),Ue(V.jewelry,11.71+et*1.8,lt);for(let ke of f)ke.place?.();Object.assign(c,{left:-Te/2,right:Te/2,top:N*he,bottom:N*(he-1)}),c.updateProjectionMatrix(),Mt.uniforms.extent.value.set(Te,N),c.position.set(0,44*Math.sin(pe),44*Math.cos(pe)),c.lookAt(0,0,0),c.updateMatrixWorld();let vt=Math.max(Math.abs(Xe-ye),Math.abs(Ke-Ie))>1e-4;for(let ke of f){let ht=y(ke.zone)&&["podcast","reading","jewelry","photography","nyc"].includes(ke.id),Tt=!t&&ke===Z||ht?1:0,yt=_||y(ke.zone)||ke.landing&&y(ke.landing)?1:0;ke.shade.value=Ae?yt:ke.shade.value+(yt-ke.shade.value)*(1-Math.exp(-Je*(yt?15:21))),Math.abs(ke.shade.value-yt)>.002?vt=!0:ke.shade.value=yt;for(let Yt=0;Yt<4;Yt++){let PA=(Tt-ke.power)*152-ke.speed*21;ke.speed+=PA*Je*.25,ke.power+=ke.speed*Je*.25}if(Ae&&(ke.speed=ke.power=0),Math.abs(ke.power-Tt)+Math.abs(ke.speed)>.002&&!Ae&&(vt=!0),ke.action)for(let Yt of ke.action)Yt(ke.power,G/1e3);if(ke.sail){let Yt=y(ke.zone)||y(ke.landing);ke.sail(Yt,Re,Ae||!1)&&(vt=!0)}}if(B(Re,Ae||!1)&&(vt=!0),Mt.uniforms.weight.value=Ft,Mt.uniforms.edition.value=Y,p.set(Y),Mt.uniforms.inkColor.value=m.value[0],Mt.uniforms.tilt.value=pe,Mt.uniforms.center.value=he,g.value.set(f[0].shade.value,f[1].shade.value,f[2].shade.value),ot(Ft===0),we(c,!!t||!vt&&!Ee&&!Se),Z){let[ke,mt]=M(Z);s.hidden=!1;let wt=s.offsetWidth,ht=s.offsetHeight,Tt=E/Te;if(Z.zone==="hk"){let[yt]=M(f[0]);if(["boc","water","ridge"].includes(Z.id)){let[Yt,PA]=M(f.find(ii=>ii.id==="boc"));ke=Yt-Tt*1.08-wt/2-10,mt=Math.max(PA+ht+18,te*.443),ke<wt/2+8&&(ke=Math.max(yt+Tt*4.93,E*.36),mt=te*.873)}else ke=Math.max(yt+Tt*4.93,E*.36),mt=te*.873}else if(Z.zone==="pit"){let[yt,Yt]=M(f[1]);Z.id==="bridge"||Z.id==="fence"||Z.id==="pausch"?(ke=Z.id==="bridge"?E*.395:E*.479,mt=te*.878):(ke=X(yt,E*.45,E*.498),mt=Math.min(Yt-Tt*2.65,M(f.find(PA=>PA.id==="mall"))[1]-10))}else if(Z.zone==="to"){let[yt,Yt]=M(f.find(cA=>cA.id==="cn")),PA=Z.id==="cn"?-1:1;ke=X(yt+PA*(wt/2+Tt*1.01),E*.687,E-wt/2-18),mt=X(Yt+22,te*.213,te*.32)}else Z.id==="jewelry"?(ke+=Tt*1.84+wt/2,mt+=Tt*1.47):Z.id==="reading"?(ke-=Tt*1.58+wt/2,mt+=Tt*1.05):Z.id==="balloon"?(ke=E*.411,mt=te*.342):Z.zone==="photography"?(ke=E*.292,mt=te*.224):Z.id==="route"?(ke=.548*E,mt=te*.88):Z.id==="podcast"&&(ke-=Tt*2.03+wt/2,mt+=Tt*2.87);s.style.left=X(ke,wt/2+12,E-wt/2-12)+"px",s.style.top=X(mt-13,ht+12,te-12)+"px"}vt&&T()}function F(){A.clear(),Se=!1,v(null),T()}function j(){Qe=it=st=x=0,F()}function q(){A.toggle(),Se=A.full,v(null),T()}ie&&(ie.onchange=()=>{Ft=Number(ie.value),T()}),r.onclick=q,o.onclick=j,n.addEventListener("pointermove",G=>{if(!Ee&&Fr(G))return;if(W=!1,Ee){let Re=G.clientX-Ee.x,Je=G.clientY-Ee.y;Math.hypot(Re,Je)>4&&(ct=!0),ct&&(Qe=X(Ee.a+Re/E*1.47,-.18,.148),it=X(Ee.b+Je/te*.83,-.153,.223),v(null),n.style.cursor="grabbing",T());return}let me=L(G);Z&&(!me||me.zone===Z.zone)&&Math.hypot(G.clientX-qe?.x,G.clientY-qe?.y)<(Z.cars?26:4)&&me!==Z&&(me=Z),me!==Z&&(qe={x:G.clientX,y:G.clientY}),v(me,(1+Ge.x)*E/2),st=Ge.x,x=-Ge.y,T()}),n.addEventListener("pointerdown",G=>{G.button===0&&(ct=!1,Ee={x:G.clientX,y:G.clientY,a:Qe,b:it,item:Z||L(G)},n.setPointerCapture(G.pointerId))}),n.addEventListener("pointerup",G=>{if(!Ee)return;let me=Ee.item;Ee=null,!ct&&me?(C(me),v(null),T(),e(me.zone)):(n.style.cursor="grab",T())}),n.addEventListener("pointercancel",()=>{Ee=null,v(null)}),n.addEventListener("pointerleave",()=>{Ee||(st=x=0,v(null),T())}),n.addEventListener("keydown",G=>{if(G.key==="Escape"){j();return}if((G.key==="Enter"||G.key===" ")&&Z){G.preventDefault(),e(Z.zone);return}if(["ArrowLeft","ArrowRight"].includes(G.key)){G.preventDefault();let me=f.filter(Je=>Je.name&&!Je.terrain).sort((Je,Ae)=>M(Je)[0]-M(Ae)[0]),Re=G.key==="ArrowRight"?1:-1;W=!0,v(me[Z?(me.indexOf(Z)+Re+me.length)%me.length:Re>0?0:me.length-1])}}),n.addEventListener("blur",()=>{W&&v(null)}),window.addEventListener("blur",()=>{Ee=null,st=x=0,v(null),T()}),Qt.addEventListener("change",T);let se=new ResizeObserver(J),re=new IntersectionObserver(G=>{D=G[G.length-1].isIntersecting,D?T():(v(null),st=x=0)});se.observe(i),re.observe(n),n.addEventListener("webglcontextlost",()=>{R=!0,cancelAnimationFrame(oe),se.disconnect(),re.disconnect()},{once:!0}),J();function Me(G){for(let me of d)me.forEach((Re,Je)=>Re.forEach(Ae=>Ae.visible=Je===G));T()}function De(G,me=Y,Re=!1,Je=.754,Ae=!1,ve){let ye=f.find(xe=>xe.id===G);if(!ye)return;let Ie=!!ye.footprint,pe=ye.root.position.clone(),Le=Ie?5.13:G==="hk"?14.33:G==="to"?14.25:11.43;pe.y=ye.stage||G==="balloon"?pe.y:Ie?.334:G==="hk"?2.97:G==="to"?2.57:1.48,G==="portrait"&&(Le=1.535,pe.set(.005,1.1,0)),G==="podcast"&&(Le=4.657,pe.y=.461);let ze=H.position.clone();if(G==="photography"&&(Le=9.03,H.position.copy(pe).add(new k(-3.072,.757,-1.632)),pe.x-=.331,pe.y=1.135),ye.stage){let[xe,dt,vt,ke]=ye.stage;pe.add(new k(xe,dt+ke*.49,vt)),Le={rome:3.26,paris:5.35,beijing:2.66,nyc:3.92,tokyo:5.4}[G]}G==="balloon"&&(Le=4.19,pe.y+=1.24),G==="skywalk"&&(Le=6.979,pe.x-=.35,pe.y=2.238),G==="fence"&&(Le=3.72,pe.y=.213),G==="ferry"&&(Le=3.62,pe.y=.397);let et=Le*Je,At=Ae?new hA(22.8,1/Je,.063,109):new Bn(-Le/2,Le/2,et/2,-et/2,1,109),rt=h.rotation.y;h.rotation.y=0;let ft=ye.stage?G==="rome"?.49:G==="beijing"?.245:.122:G==="balloon"?.17:G==="photography"?.442:G==="portrait"?.105:G==="fence"?.122:G==="skywalk"?.164:G==="ferry"?.245:G==="podcast"?.251:Ie?.349:.468;At.position.copy(pe).add(new k(0,44*Math.sin(ft),44*Math.cos(ft))),Ae?(At.position.copy(pe).add(new k(-2.322,.584,2.073)),At.lookAt(pe.x-.713,pe.y-.096,pe.z+.149),ae.position.y=.066):At.lookAt(pe),At.updateMatrixWorld();let gt=f.map(xe=>xe.shade.value),Q=b.map(xe=>xe.progress);for(let xe of f){let dt=G==="photography"&&xe.id==="balloon";if(xe.isolate?.(G===xe.id),xe.root.visible=xe.arrival?!1:dt?!0:ye.stage||G==="balloon"?xe===ye:G==="portrait"?xe.id==="portrait":G==="fence"?xe.id==="fence":G==="skywalk"?xe.id==="skywalk":G==="ferry"?xe.id==="ferry":xe.zone===ye.zone||!Ie&&xe.id==="route",xe.shade.value=!Re&&(dt||xe.zone===ye.zone||Mt.uniforms.cutout.value&&xe.id==="route")?1:0,xe.action)for(let vt of xe.action)vt(0,0);xe.life?.(0,0),xe.drive?.(0)}for(let xe of h.children)xe.isMesh&&(xe.visible=!1);a.add(I.target),I.target.position.copy(pe),I.position.copy(pe).add(new k(-9,18,5));let U=Ae?2.25:G==="photography"?4.6:ye.stage||G==="balloon"?2.78:G==="portrait"?1:Ie?3.19:8;Object.assign(I.shadow.camera,{left:-U,right:U,bottom:-U,top:U}),I.shadow.camera.updateProjectionMatrix(),I.shadow.intensity=.31,I.shadow.radius=4,I.shadow.normalBias=.005;let K=l.getPixelRatio(),$=n.width,N=n.height,Te=Math.min(2304,Math.max(1120,Math.ceil(E*2))),Ue=Math.round(Te*Je);l.setDrawingBufferSize(Te,Ue,1),ue.setSize(Te,Ue);let Oe=Mt.uniforms;Oe.pxSize.value.set(1/Te,1/Ue),Oe.extent.value.set(Le,et),Oe.center.value=.5,Oe.tilt.value=Ae?-.1:ft,Oe.edition.value=me,Oe.weight.value=Ft,p.set(me),Oe.inkColor.value=m.value[0],g.value.set(f[0].shade.value,f[1].shade.value,f[2].shade.value),ot(!1);let at=document.createElement("canvas");at.width=Te,at.height=Ue;let lt=at.getContext("2d");we(At,Re),lt.drawImage(n,0,0),f.forEach((xe,dt)=>{xe.isolate?.(!1),xe.root.visible=xe.id!=="portrait",xe.shade.value=gt[dt]}),b.forEach((xe,dt)=>xe.drive(Q[dt]));for(let xe of h.children)xe.isMesh&&(xe.visible=!0);return Ae&&(ae.position.y=-.885),H.position.copy(ze),h.rotation.y=rt,I.target.position.set(0,0,0),I.position.set(-9,18,5),Object.assign(I.shadow.camera,{left:-18,right:18,bottom:-15,top:15}),I.shadow.camera.updateProjectionMatrix(),I.shadow.intensity=.42,I.shadow.radius=3.4,I.shadow.normalBias=.015,l.setDrawingBufferSize(E,te,K),ue.setSize($,N),Oe.pxSize.value.set(1/$,1/N),cancelAnimationFrame(oe),be=0,z(performance.now()),at}return{closeUp:De,setCharacter:Me,clearHover(){v(null)},copyFrame(){return!be||R?!1:(l.render(Ve,He),!0)},setPaint(G,me){if(Y=G,me){F();for(let Re of f)Re.shade.value=0}else T()},preview(G,me=!1){if(_=G,me)for(let Re of f)Re.shade.value=1;T()}}}var N1=[[.5,.54,0],[.22,.68,.05],[.78,.46,.09],[.59,.23,.12],[.31,.42,.18],[.62,.79,.16],[.84,.76,.22],[.445,.18,.21]];function X1(){let t=new Float32Array(147456),A=Float32Array.from({length:16384},()=>Math.random()-.5),i=(a,c)=>A[(c&127)*128+(a&127)];function s(a,c){let f=Math.floor(a),u=Math.floor(c),h=a-f,p=c-u;return(i(f,u)*(1-h)+i(f+1,u)*h)*(1-p)+(i(f,u+1)*(1-h)+i(f+1,u+1)*h)*p}for(let a=0;a<288;a++)for(let c=0;c<512;c++){let f=1;for(let[h,p,m]of N1){let g=c-h*512,d=(a-p*288)*1.12;f=Math.min(f,m+Math.sqrt(g*g+d*d)/113)}let u=.24*s(c/23,a/23)+.14*s(c/9,a/9)+.08*s(c/3,a/3)+.05*i(c,a);t[a*512+c]=Math.max(0,Math.min(.77,f+u-.05))}let r=document.createElement("canvas");r.width=512,r.height=288;let o=r.getContext("2d"),l=o.createImageData(512,288);return a=>{for(let c=0;c<t.length;c++){let f=Math.max(0,Math.min(1,(a-t[c])/.23));l.data[c*4+3]=255*f*f*(3-2*f)}return o.putImageData(l,0,0),r}}function V1(n,e){let t=n.querySelector(".portable-map"),A=t?t.querySelector(".poster"):n.querySelector("#world");if(t?!A.naturalWidth:!e.copyFrame())return;let i=document.createElement("canvas"),s=t?A.naturalWidth:A.width,r=t?A.naturalHeight:A.height;i.width=s,i.height=r,i.getContext("2d").drawImage(A,0,0,s,r);let l=document.createElement("canvas");l.className="poster",l.setAttribute("aria-hidden","true"),l.width=s,l.height=r;let a=l.getContext("2d"),c=X1(),f=Math.min(s,r*16/9),u=f*9/16;function h(p){a.globalCompositeOperation="copy",a.drawImage(i,0,0),a.globalCompositeOperation="destination-out",a.drawImage(c(p),(s-f)/2,(r-u)/2,f,u)}return h(0),t?e.fullPrint.after(l):n.append(l),{draw:h,remove:()=>l.remove()}}function oh(n,{prepare:e,finishWash:t}){let A=document.getElementById("work-title"),i=matchMedia("(prefers-reduced-motion: reduce)"),s=new AbortController,{signal:r}=s,o=!1,l=!1,a,c,f,u,h=-1/0,p=0,m=0,g=0;function d(){cancelAnimationFrame(a),a=0,c?.remove(),c=null,l&&t()}function b(){s.abort(),clearTimeout(u),a&&d()}function y(){return scrollY<=4&&!document.querySelector('dialog[open],.tools details[open],#palette[aria-expanded="true"]')&&(window.visualViewport?.scale??1)===1}function w(){o=!0;let P=scrollY,B=Math.min(28,Math.max(18,innerHeight*.03)),V=A.getBoundingClientRect().top+P-B,H=e();l=!!H;let S=l?400:0;if(l&&!i.matches){try{c=V1(n,H)}catch(le){console.warn("Island wash unavailable",le)}H.preview(!0,!0)}let I=performance.now(),O=0,ne=I;function ae(le){O+=Math.max(0,Math.min(50,le-ne)),(i.matches||le-I>1300)&&(O=1e3),ne=le,c&&(O<560?c.draw(O/560):(c.remove(),c=null));let de=Math.max(0,Math.min(1,(O-S)/540));if(de>0&&window.scrollTo({top:P+(V-P)*de*de*(3-2*de),behavior:"instant"}),de<1)a=requestAnimationFrame(ae);else{if(d(),f)return;performance.now()-h<120?(g=performance.now()+1150,u=setTimeout(b,120)):b()}}a=requestAnimationFrame(ae)}window.addEventListener("wheel",P=>{if(P.ctrlKey||P.metaKey||P.shiftKey||P.altKey||P.defaultPrevented||Math.abs(P.deltaX)>=Math.abs(P.deltaY))return;if(P.deltaY<0){o&&b(),m=0;return}if(!P.cancelable||!o&&!y())return;let B=performance.now();if(B-h>140&&(m=0),o&&!a&&P.deltaY>p+4){b();return}if(h=B,p=P.deltaY,P.preventDefault(),o){a||(clearTimeout(u),u=setTimeout(b,Math.min(120,g-B)));return}m+=P.deltaY*(P.deltaMode?16:1),m>=6&&w()},{signal:r,passive:!1}),window.addEventListener("touchstart",P=>{f=P.touches.length===1&&y()?P.touches[0]:null},{signal:r,passive:!0}),window.addEventListener("touchmove",P=>{if(!f||P.touches.length!==1||!P.cancelable)return;if(o){P.preventDefault();return}let B=f.clientY-P.touches[0].clientY,V=f.clientX-P.touches[0].clientX;if(!(Math.max(Math.abs(V),Math.abs(B))<5)){if(B<=Math.abs(V)||!y()){f=null;return}P.preventDefault(),w()}},{signal:r,passive:!1});for(let P of["touchend","touchcancel"])window.addEventListener(P,()=>{f=null,o&&!a&&b()},{signal:r,passive:!0});window.addEventListener("keydown",P=>{let B=["ArrowDown","PageDown"," "].includes(P.key);if(o){P.repeat&&B?P.preventDefault():b();return}B&&(P.target===document.body||n.contains(P.target))&&!P.defaultPrevented&&!P.ctrlKey&&!P.metaKey&&!P.altKey&&!P.shiftKey&&y()&&(P.preventDefault(),w())},{signal:r}),n.addEventListener("pointermove",P=>{o&&P.pointerType!=="touch"&&P.stopPropagation()},{signal:r,capture:!0}),window.addEventListener("pointerdown",()=>{o&&b()},{signal:r,capture:!0}),window.addEventListener("scroll",()=>{!o&&scrollY>4&&b()},{signal:r,passive:!0}),window.addEventListener("pagehide",b,{signal:r})}var Ss={w:2660,h:1496,hits:"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3wIZ4gIASgMaTQMAAAAA3gIZ4wIASgMaTgMAAAAA3gIZ4wIASQMaTgMAAAAA3gIZ4wIASQMaTwMAAAAA3gIZ4wIASQMaTwMAAAAA3gIZ4wIASQMaTwMAAAAA3gIZ5AIASQMaTwMAAAAA3gIZ5AIASQMaTwMAAAAA3gIZ5AIASQMaTwMAAAAA3QIZ5AIASQMaTwMAAAAA3QIZ5AIASQMaTwMAAAAA3QIZ5AIASQMaTwMAAAAA3AIZ5QIASAMaTwMAAAAA3AIZ5QIASAMaUAMAAAAA3AIZ5QIASAMaUAMAAAAA3AIZ5gIASAMaUAMAAAAA3AIZ5gIASAMaUAMAAAAA2wIZ5gIASAMaUAMAAAAA2wIZ5gIASAMaUAMAAAAA3AIZ5QIASAMaUAMAAAAA3AIZ5QIASAMaUAMAAAAA3AIZ5QIASAMaUAMAAAAA3AIZ5QIARwMaUAMAAAAA3AIZ5QIARwMaUQMAAAAA3AIZ5QIARwMaUQMAAAAA3AIZ5QIARwMaUQMAAAAA3AIZ5gIARwMaUQMAAAAA3AIZ5gIARwMaUQMAAAAA3AIZ5gIARwMaUQMAAAAA2wIZ5gIARwMaUQMAAAAASgIeWgIA2wIZ5gIACQMbCgMARwMaUQMAAAAARgIeXgIA2wIZ5gIACAMbCgMARwMaUQMAAAAARAIeYQIA2wIZ5gIABwMbCgMARgMaUQMAAAAAQgIeYwIA2wIZ5gIABgMbCwMARgMaUgMAAAAAQAIeZQIA2wIZ5gIABgMbCwMARgMaUgMAAAAAPgIeZgIA2wIZ5gIABgMbCwMALAMYLgMARgMaUgMAAAAAPQIeaAIA2wIZ5wIABgMbDAMAKgMYLgMARgMaUgMAAAAAPAIeaQIA2wIZ5wIABQMbDQMAJwMYLgMARgMaUgMAAAAAOwIeagIA2wIZ5wIABAMbDQMAJQMYLgMARgMaUgMAAAAAOgIeawIA2gIZ5wIABAMbDQMAIgMYLgMARgMaUgMAAAAAOQIebAIA2gIZ5wIABQMbDAMAIAMYLgMARgMaUgMAAAAAOAIebQIA2gIZ5wIABwMbCgMAHQMYLgMARgMaUgMAAAAANwIebgIA2gIZ5wIABwMbCwMAGgMYLgMARgMaUgMAAAAANwIebwIA2gIZ5wIABwMbCwMAEgMbEwMAFgMbFwMAGAMYLgMARQMaUgMAAAAANgIebwIA2gIZ5wIABwMbCwMADgMbDwMAEwMbFAMAFQMYLgMARQMaUwMAAAAANQIecAIA2gIZ5wIABwMbDAMADwMbEQMAEwMYLgMARQMaUwMAAAAANQIecAIA2gIZ6AIACAMbDAMAEAMYLgMARQMaUwMAAAAANQIecQIA2gIZ6AIACAMbDAMADgMYLgMARQMaUwMAAAAANAIecQIA2gIZ6AIACQMbCwMYLgMARQMaUwMAAAAANAIecQIA2QIZ6AIACAMYLgMARQMaUwMAAAAANAIecgIA2QIZ6AIABgMYLgMARQMaUwMAAAAAMwIecgIA2QIZ6AIAAwMYLwMARQMaUwMAAAAAMwIecgIA2QIZ6AIAAQMYLwMARQMaUwMAAAAALAIecwIA2QIZ6AIA/gIYLwMARAMaUwMAAAAALAIecwIA2QIZ6AIA/AIYLwMARAMaVAMAAAAALAIecwIA2QIZ6AIA+QIYLwMARAMaVAMAAAAALAIeeQIA2QIZ6QIA9gIYLwMARAMaVAMAAAAALAIeeQIA2QIZ6QIA9AIYLwMARAMaVAMAAAAALAIeeQIA2QIZ6QIA8QIYLwMAQwMaVAMAAAAALAIeeQIA2AIZ6QIA7wIYLwMAQwMaWgMAAAAALAIeeQIA2AIZ6QIA7AIYLwMAQgMaWgMAAAAALAIeeQIA2AIZ6QIA6gIYLwMAQQMaWgMAAAAALAIeeQIA2AIZ6QIYLwMAQQMaWgMAAAAALAIeeQIA2AIZ6QIYLwMAQAMaWgMAAAAALAIeeQIA2AIZ6QIA6gIYLwMAQAMaWgMAAAAALAIeeQIA2AIZ6gIYLwMAPwMaWgMAAAAALAIeeQIA1wIZ6gIYLwMAPgMaWgMAAAAALAIeeQIA1wIZ6gIYLwMAPgMaWQMA/wMRAAQAAAAALAIeeQIA1wIZ6gIYLwMAPgMaWAMA/wMRAAQAAAAAKwIeeQIA1gIZ6gIYLwMAPgMaWAMA/wMRAQQAAAAAKwIeeQIA1AIZ6gIYLwMAPgMaVwMA/wMRAQQAAAAAKwIeeQIA1AIZ6gIYPQMAPgMaVwMA/wMRAQQAAAAAKwIeeAIA1AIZ6gIYPQMAPgMaVwMA/wMRAQQAAAAAKwIeeAIA1AIZ6gIYPQMAPgMaVwMA/wMRAQQAAAAAKwIeeAIA1AIZ6gIYPQMAQAMaVwMA/wMRAQQAAAAAKwIeeAIA1AIZ6gIYPQMAQAMaWAMA/wMRAQQAAAAAKwIeeAIA1AIZ6gIYPQMAQAMaWAMA/wMRAQQAAAAAKwIeeAIA1AIZ6gIYPQMAPwMaWAMA/wMRAQQAAAAAKwIeeAIA0wIZ6gIYPQMAPwMaWQMA/wMRAQQAAAAAKwIeeAIA0wIZ6AIc6gIYPQMAPwMaWQMA/wMRAQQAAAAAKwIeeAIA0gIZ4gIc6gIYPQMAPwMaWQMA/wMRAQQAAAAAKwIeeAIA0gIZ3QIc6gIYPQMAPgMaWgMA/wMRAQQAAAAAKwIeeAIA0QIZ1wIc6gIYPQMAPgMaWgMA/wMRAQQAAAAAKwIeeAIA0QIc6gIYPQMAPgMaWgMA/wMRAQQAAAAAKwIeeAIAzAIc6gIYPQMaWwMA/wMRAQQAAAAAKgIeeAIAxgIc6wIYPQMaWwMA/wMRAQQAAAAAKgIeeAIAwAIc6wIYPQMaWwMA/wMRAQQAAAAAKgIeeAIAugIc6wIYPQMaXAMA/wMRAQQAAAAAKgIedwIAtQIc6wIYPQMaXAMA/wMRAQQAAAAAKgIedwIArwIc6wIYPQMaXAMA/wMRAQQAAAAAKgIedwIAqQIc6wIYPQMaXQMA/wMRAQQAAAAAKgIedwIApAIc6wIYPQMaXQMA/wMRAQQAAAAAKgIedwIAngIc6wIYPQMaXQMA/wMRAQQAAAAAKgIedwIAmgIc6wIYPQMaXgMA/wMRAQQAAAAAKgIedwIAmQIYmgIc6wIYPQMaXgMA/wMRAQQAAAAAKgIedwIAjQIYjgIAlwIYmgIc6wIYPQMaXgMA/wMRAQQAAAAAKgIedwIAiwIYjgIAlQIYmgIc6wIYPQMaXwMA/wMRAQQAAAAAKgIedwIAgAIYggIAiQIYjgIAkwIYmgIc6wIYPQMaYAMA/wMRAQQAAAAAKgIedwIAfgIYggIAhwIYjgIAkQIYmgIc6wIYPQMaYQMA/wMRAQQAAAAAKgIedwIAfAIYggIAhQIYjgIAjwIYmgIc6wIYPQMaRQMYTgMaYgMA/gMRAQQAAAAAKgIedwIAegIYggIAgwIYmgIc6wIYPQMaRAMYUAMaVQMYWAMaYwMA/gMRAQQAAAAAKQIedwIAeAIYmgIc6wIYPQMaRAMYUAMaVQMYXAMaZAMA/gMRAQQAAAAAKQIedwIYmgIc6wIYPQMaQwMYUAMaVgMYXQMaZQMYZgMA/gMRAgQAAAAAKQIedwIYmgIc6wIYPQMaQwMYUAMaVgMYXgMaZgMYawMA/gMRAgQAAAAAKQIedgIYmgIc6wIYPQMaQgMYUAMaVgMYXwMaZwMdaAMYcAMA/QMRAwQAAAAAKQIedgIYmgIc6wIYPQMaPwMYUAMaVgMYXwMaZQMdaQMYcwMA/QMRAwQAAAAAKQIedgIYmgIc6wIYPQMaPwMYUQMaVwMYYAMaZQMdaQMYdwMA/QMRAwQAAAAAKQIedgIYmgIc7AIYPQMaPgMYUQMaVwMYYQMaZQMdaQMaagMYeQMA/QMRAwQAAAAAKQIedgIYmgIc7AIYPQMaPgMYUQMaVwMYYQMaZQMdagMaawMYfAMA/AMRBAQAAAAAKQIedgIYmgIc7AIYUQMaWAMYYgMaZQMdagMYfgMA+wMRBQQAAAAAKQIedgIYmgIc7AIYUQMaWAMYYwMaZAMdagMYfwMA+wMRBQQAAAAAKQIedgIYmgIc7AIYUgMaWAMYYAMdbgMYgQMA+wMRBQQAAAAAKQIedgIYmgIc7AIYUgMaWQMYXQMdcQMYggMA+wMRBQQAAAAAKQIedgIYmgIc7AIYUgMaWQMYWwMdcwMYhgMA+wMRBQQAAAAAKQIedgIYmgIc7AIYUgMaWQMYWgMddAMYhwMA+wMRBQQAAAAAKQIedgIYmgIc7AIYUgMaWQMddQMYiAMA/AMRBAQAAAAAKQIedgIYmgIc7AIYUgMaWQMddgMYiAMA/QMRAwQAAAAAKAIedgIYmgIc7AIYUwMaWAMddgMYiQMA/QMRAwQAAAAAKAIedgIYmgIc7AIYUwMaWAMddgMYiQMA/QMRAwQAAAAAKAIedgIYmgIc7AIYUwMaWAMddgMYiQMA/QMRAwQAAAAAKAIedQIYmgIc7AIYUwMaWAMddgMYiQMA/QMRAwQAAAAAKAIedQIYmgIc7AIYUwMaVwMddwMYigMA/QMRAwQAAAAAKAIedQIYmgIc7AIYVAMaVgMdeAMYigMA/QMRAwQAAAAAKAIedQIYmgIc7AIYVAMaVQMdeQMYigMA/QMRAwQAAAAAKAIedQIYmgIc7AIYVAMdegMYigMA/QMRAwQAAAAAKAIedQIYmgIc7AIYVAMdegMYigMAjQMYjwMA/QMRAwQAAAAAKAIedQIYmgIc7AIYVAMdewMYigMAjAMYkAMA/QMRAwQAAAAAKAIedQIYmgIc7AIYVAMdewMYigMAiwMYkQMA/QMRAwQAAAAAKAIedQIYmgIc7QIYVAMdegMYkQMA/QMRAwQAAAAAKAIedQIYmgIc7QIYUwMdfAMYkQMA/QMRAwQAAAAAJwIYKAIedQIYmgIc7QIYUgMdfQMYkgMA/QMRAwQAAAAAJgIYKAIedQIYmgIc7QIYUQMdfQMYkgMA/QMRAwQAAAAAJgIYKAIedQIYmgIc7QIYUAMdfgMYkgMA/QMRAwQAAAAAJgIYJwIedQIYmgIc7QIYUAMdfgMYkgMA/QMRAwQAAAAAJAIYJwIedQIYmgIc7QIYUAMdfwMYkgMA/QMRAwQAAAAAIQIYJwIedQIYmgIc7QIYUAMdfwMYkQMA/QMRAwQAAAAAHwIYJwIedAIYmgIc7QIYUAMdfwMYkQMA/QMRAwQAAAAAHQIYJwIedAIYmgIc7QIYUQMdfgMYkgMA/QMRAwQAAAAAGwIYJwIedAIYmgIc7QIYUQMdgAMYkwMA/QMRAwQAAAAAGQIYJwIedAIYmgIc7QIYUgMdggMYlAMA/QMRAwQAAAAAFwIYJwIedAIYmgIc7QIYUgMdhAMYlQMA/QMRAwQAAAAAFQIYJwIedAIYmgIc7QIYUgMdhQMYlwMA/QMRAwQAAAAAEwIYJwIedAIYmgIc7QIYSAMdSQMYUwMdhgMYmAMA/QMRAwQAAAAAEQIYJwIedAIYmgIc7QIYRwMdSQMYUwMdiAMYmQMA/QMRAwQAAAAADgIYJwIedAIYmgIc7QIYRgMdSQMYVAMdiQMYmgMA/QMRAwQAAAAADAIYJwIedAIYmgIc7QIYRQMdSQMYVAMdiQMYmwMA+gMRBgQAAAAACgIYJwIedAIYmgIc7QIYQwMdSQMYVAMdigMYnAMA9wMRCQQAAAAACAIYJwIedAIYmgIc7QIYQgMdSQMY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AQQAOgQWgAQAAAAAkgABmgAEvQAFyQAEDwEIhAEQiQEBjAEEjQEBlAEEngEQqAEBsgEQuQEAvQEQCgIPDAICIgIQNgICsQIfzAICGAMfXwMAtAMW/AMA/wMWAgQAOgQWgAQAAAAAkAABmgAEvQAFxAAEDwEIhAEQiAEBjAEEjgEBlAEEngEQpwEBsgEQuQEAvQEQCgIPDwICHgIQMgICsgIfzAICGAMfXwMAtAMW/AMA/wMWAgQAOgQWgAQAAAAAjwABmgAEvgAFvwAEDwEIgwEQiAEBjAEEjgEBlgEEngEQpwEBsgEQuQEAvQEQCgIPEgICGwIQLwICswIfzAICGAMfXwMAtAMW/QMA/wMWAwQACQQWCgQAOgQWgQQAAAAAjgABmgAEDwEIggEQhwEBjAEEjgEBmAEEngEQpgEBsgEQuQEAvQEQCgIPFQICGAIQLAICtAIfzAICGAMfXwMAtAMW/QMA/wMWAwQACQQWCgQAOgQWgQQAAAAAjQABmgAEDwEIggEQhgEBjAEEjgEBmgEEnAEBngEQpgEBsgEQuQEAvQEQCgIPFQIQLgICtAIfzAICGAMfXwMAtAMW/gMA/wMWBAQACQQWCwQAOgQWgQQAAAAAjAABmgAEDwEIgQEQhgEBjAEEjQEBmgEEnAEBngEQpgEBsgEQuQEAvQEQCgIPEQIQLwICtAIfzAICGAMfXwMAtAMW/gMA/wMWBQQACQQWCwQAOgQWgQQAAAAAiwABmwAEDwEIgQEQhQEBmgEEnAEBngEQpgEBsgEQuQEBugEAvQEQCgIPDgIQMAICtAIfzAICGAMfXwMAtAMWBQQACQQWDAQAOgQWgQQAAAAAigABmwAEDwEIgAEQhQEBmgEEnAEBngEQpgEBsgEQuQEBugEAvAEQCgIPCwIQMQICtAIfzAICGAMfXwMAtAMWBgQACQQWDAQAOgQWgQQAAAAAiQABnAAEDwEIfwEQhAEBmgEEnAEBngEQpgEBsgEQGwIPHgIQMQICtAIfzAICGAMfXwMAtQMWBgQACQQWDQQAOgQWgQQAAAAAiQABnAAEDgEBDwEIfwEQgwEBmgEEnAEBngEQpgEBsgEQGAIPHQIQMQICswIfzAICGAMfXwMAtQMWBwQACQQWDQQAOgQWgQQAAAAAiAABnQAEDAEBDgEIfgEQgwEBmgEEnAEBnQEQpgEBsgEQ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EwQWLgQAAAAABgMfcQMADQQWEAQAFAQWLgQAAAAACAMfbQMADgQWEAQAFAQWGgQAGwQWLgQAAAAACgMfZwMADgQWEAQAFQQWGgQAGwQWLgQAAAAADAMfVwMADwQWEAQAFQQWGgQAHAQWLgQAAAAAEAMfSgMADwQWEAQAFgQWGgQAHAQWLgQAAAAAEwMfRAMAFgQWGgQAHQQWLgQAAAAAGAMfPgMAFwQWGgQAHQQWJAQAJQQWLgQAAAAAHgMfOAMAFwQWGgQAHgQWJAQAJQQWLgQAAAAAGAQWGgQAHgQWJAQAJgQWLgQAAAAAGAQWGgQAHwQWJAQAJgQWLgQAAAAAGQQWGgQAHwQWJAQAJwQWLgQAAAAAGQQWGgQAIAQWJAQAJwQWLgQAAAAAIAQWJAQAKAQWLgQAAAAAIQQWJAQAKAQWLgQAAAAAIQQWJAQAKQQWLgQAAAAAIgQWJAQAKQQWLgQAAAAAIgQWJAQAKgQWLgQAAAAAIwQWJAQAKgQWLgQAAAAAKwQWLgQAAAAAKwQWLgQAAAAALAQWLgQAAAAALAQWLgQAAAAALQQWLgQAAAAALQQWLgQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",points:[{id:"hk",zone:"hk",name:"Hong Kong",location:"Architecture",color:11195622,terrain:!0,position:[583,869]},{id:"pit",zone:"pit",name:"Pittsburgh",location:"Carnegie Mellon",color:16706221,terrain:!0,position:[1350,692]},{id:"to",zone:"to",name:"Toronto",location:"Product design",color:16699067,terrain:!0,position:[2081,546]},{id:"ridge",zone:"hk",name:"The Chinese University of Hong Kong campus",location:"Ma Liu Shui, Sha Tin",color:11195622,position:[586,785]},{id:"boc",zone:"hk",name:"Bank of China Tower",location:"Central, Hong Kong",color:11195622,position:[406,583]},{id:"ferry",zone:"hk",name:"Star Ferry",location:"Victoria Harbour",color:10866617,position:[388,1075]},{id:"water",zone:"hk",name:"New Asia Water Tower",location:"CUHK, Hong Kong",color:10866617,position:[554,661]},{id:"studio",zone:"hk",name:"Lee Shau Kee Architecture Building",location:"CUHK, Hong Kong",color:11195622,position:[661,887]},{id:"mall",zone:"pit",name:"Hamerschlag Hall",location:"Carnegie Mellon",color:16706221,position:[1278,515]},{id:"gates",zone:"pit",name:"Gates & Hillman Centers",location:"Carnegie Mellon",color:15189728,position:[1540,680]},{id:"pausch",zone:"pit",name:"Randy Pausch Bridge",location:"Carnegie Mellon",color:16629969,position:[1410,783]},{id:"fence",zone:"pit",name:"The Fence",location:"Carnegie Mellon",color:16419196,position:[1339,928]},{id:"skywalk",zone:"pit",name:"Walking to the Sky",location:"Carnegie Mellon",color:11195622,position:[1101,757]},{id:"grove",zone:"pit",name:"Campus walks",location:"Pittsburgh",color:11521689,position:[1123,802]},{id:"route",zone:"route",name:"Three cities, one route",location:"The places I\u2019ve lived",color:11195622,position:[1741,886]},{id:"bridge",zone:"pit",name:"The yellow bridges",location:"Pittsburgh",color:16706221,position:[967,924]},{id:"cn",zone:"to",name:"CN Tower",location:"Toronto",color:16629969,position:[2047,374]},{id:"maples",zone:"to",name:"Maple grove",location:"Toronto",color:16699067,position:[2215,614]},{id:"city",zone:"to",name:"Toronto",location:"Ontario, Canada",color:11195622,position:[1930,504]},{id:"ding",zone:"hk",name:"Ding ding",location:"Hong Kong",color:7518883,position:[556,1099]},{id:"ttc",zone:"to",name:"TTC streetcar",location:"Toronto",color:16419196,position:[2080,792]},{id:"jewelry",zone:"jewelry",name:"Made by Hand",location:"Clay jewelry and fuse beads",color:16629969,position:[2232,1062]},{id:"reading",zone:"reading",name:"Reading & Writing",location:"Papers, essays, and notes",color:15189728,position:[822,534]},{id:"photography",zone:"photography",name:"Travel & Photography",location:"Five places, one camera",color:10866617,position:[1580,282]},{id:"paris",zone:"photography",name:"Eiffel Tower",location:"Paris",color:15639673,position:[1473,128]},{id:"tokyo",zone:"photography",name:"Tokyo Tower",location:"Tokyo",color:16744550,position:[1687,128]},{id:"nyc",zone:"photography",name:"Statue of Liberty",location:"New York",color:8898487,position:[1581,187]},{id:"rome",zone:"photography",name:"Colosseum",location:"Rome",color:16556407,position:[1424,365]},{id:"beijing",zone:"photography",name:"Temple of Heaven",location:"Beijing",color:4816832,position:[1742,335]},{id:"balloon",zone:"photography",name:"Up in the air",location:"Travel & Photography",color:16419196,position:[1181,173]},{id:"podcast",zone:"podcast",name:"HCI Insiders",location:"Podcast studio",color:16095608,position:[1656,1077]}],trips:[{sprite:{x:1058,y:500,w:68,h:35,src:"palette-assets/2/trip-0.webp?v=0e760604d5eb"},points:[[928,651],[933,647],[937,643],[942,638],[946,634],[951,630],[955,626],[960,621],[964,617],[969,613],[973,609],[978,605],[982,601],[987,597],[991,593],[996,589],[1001,585],[1005,581],[1010,577],[1014,573],[1019,570],[1023,566],[1028,562],[1033,559],[1037,555],[1042,552],[1047,548],[1051,545],[1056,542],[1060,539],[1065,536],[1070,533],[1074,530],[1079,527],[1084,524],[1089,522],[1093,519],[1098,516],[1103,514],[1107,512],[1112,509],[1117,507],[1122,505],[1126,503],[1131,501],[1136,499],[1141,497],[1146,496],[1151,494],[1155,492],[1160,491],[1165,489],[1170,488],[1175,487],[1180,485],[1185,484],[1189,483],[1194,482],[1199,481],[1204,480],[1209,480],[1214,479],[1219,478],[1224,477],[1229,477],[1234,476],[1239,476],[1244,475],[1249,475],[1254,474],[1259,474],[1264,473],[1269,473],[1273,473],[1278,473],[1283,472],[1288,472],[1293,472],[1298,472],[1303,471],[1308,471]],x:1097,y:517,from:.173,to:.827,rest:.461,period:7.6,zone:"photography",landing:"reading"},{sprite:{x:1701,y:601,w:13,h:13,src:"palette-assets/2/trip-1.webp?v=8fdd29bd4c54"},points:[[1782,723],[1779,720],[1777,717],[1775,714],[1773,711],[1770,708],[1768,705],[1766,702],[1764,699],[1761,696],[1759,693],[1757,690],[1755,687],[1753,684],[1751,681],[1749,678],[1747,675],[1744,672],[1743,670],[1741,667],[1739,664],[1737,661],[1735,658],[1733,655],[1731,653],[1730,650],[1728,647],[1726,644],[1725,642],[1723,639],[1721,636],[1720,634],[1718,631],[1717,628],[1716,626],[1714,623],[1713,621],[1712,618],[1711,616],[1710,613],[1709,611],[1708,608],[1707,606],[1706,603],[1705,601],[1704,599],[1703,596],[1703,594],[1702,592],[1701,589],[1701,587],[1700,585],[1700,583],[1699,580],[1699,578],[1698,576],[1698,574],[1698,572],[1697,569],[1697,567],[1697,565],[1697,563],[1697,561],[1697,559],[1697,557],[1697,555],[1697,553],[1697,551],[1697,549],[1697,547],[1697,545],[1697,543],[1697,541],[1697,539],[1697,537],[1697,535],[1698,533],[1698,531],[1698,529],[1698,527],[1698,525]],x:1707,y:608,from:.143,to:.89,rest:.515,period:5.5,zone:"photography",landing:"to"},{sprite:{x:1903,y:1022,w:104,h:88,src:"palette-assets/2/trip-2.webp?v=bb4abd6c8189"},points:[[1973,940],[1972,944],[1970,948],[1969,952],[1968,956],[1966,961],[1965,965],[1963,969],[1962,973],[1961,977],[1959,981],[1958,985],[1957,989],[1956,994],[1955,998],[1954,1002],[1953,1006],[1952,1010],[1952,1014],[1951,1018],[1950,1022],[1950,1026],[1950,1030],[1949,1034],[1949,1038],[1949,1042],[1949,1046],[1949,1050],[1950,1054],[1950,1058],[1951,1061],[1951,1065],[1952,1069],[1953,1073],[1954,1077],[1955,1081],[1956,1084],[1958,1088],[1959,1092],[1961,1096],[1963,1099],[1965,1103],[1967,1107],[1969,1110],[1972,1114],[1974,1117],[1977,1121],[1979,1125],[1982,1128],[1985,1132],[1988,1135],[1991,1139],[1995,1142],[1998,1146],[2002,1149],[2006,1153],[2009,1156],[2013,1159],[2017,1163],[2021,1166],[2026,1170],[2030,1173],[2034,1176],[2039,1180],[2043,1183],[2048,1186],[2053,1190],[2057,1193],[2062,1196],[2067,1199],[2072,1203],[2077,1206],[2082,1209],[2087,1212],[2092,1216],[2098,1219],[2103,1222],[2108,1225],[2113,1229],[2118,1232],[2124,1235]],x:1961,y:1096,from:.326,to:.813,rest:.489,period:7.4,zone:"jewelry",landing:"to"},{sprite:{x:731,y:803,w:78,h:50,src:"palette-assets/2/trip-3.webp?v=aa74d3a74fc9"},points:[[653,894],[657,892],[661,890],[666,888],[670,886],[674,884],[679,882],[683,880],[687,879],[691,877],[696,875],[700,873],[704,871],[708,869],[712,868],[716,866],[720,864],[724,862],[728,861],[732,859],[736,857],[739,855],[743,854],[747,852],[750,850],[754,848],[757,847],[761,845],[764,843],[767,841],[770,840],[773,838],[776,836],[779,834],[782,832],[785,830],[788,828],[790,826],[793,824],[795,822],[798,820],[800,818],[802,816],[804,814],[806,812],[808,809],[810,807],[812,805],[814,802],[816,800],[817,798],[819,795],[820,793],[822,790],[823,787],[824,785],[825,782],[827,779],[828,776],[829,774],[830,771],[831,768],[831,765],[832,762],[833,759],[834,756],[834,752],[835,749],[836,746],[836,743],[837,739],[837,736],[838,732],[838,729],[838,726],[839,722],[839,718],[840,715],[840,711],[840,708],[841,704]],x:784,y:831,from:.193,to:.637,rest:.435,period:5.2,zone:"reading",landing:"hk"}],detail:{portrait:"palette-assets/2/detail-portrait.webp?v=2307e0f34cfb",hk:"palette-assets/2/detail-hk.webp?v=be55b77c25cf",pit:"palette-assets/2/detail-pit.webp?v=41e80660c617",to:"palette-assets/2/detail-to.webp?v=ffb3061eeb3f",ferry:"palette-assets/2/detail-ferry.webp?v=bfccbe0fe9a9",fence:"palette-assets/2/detail-fence.webp?v=31c77c4bd794",skywalk:"palette-assets/2/detail-skywalk.webp?v=f1d98d768f13",reading:"palette-assets/2/detail-reading.webp?v=73716e8975a6",podcast:"palette-assets/2/detail-podcast.webp?v=35984bc3fb8a",jewelry:"palette-assets/2/detail-jewelry.webp?v=44fa0b515bac",photography:"palette-assets/2/detail-photography.webp?v=ad80827ed42f",paris:"palette-assets/2/detail-paris.webp?v=e8e7170a9a3f",nyc:"palette-assets/2/detail-nyc.webp?v=d94ec99d9fc0",rome:"palette-assets/2/detail-rome.webp?v=2249a60a98ef",tokyo:"palette-assets/2/detail-tokyo.webp?v=af954799c03d",beijing:"palette-assets/2/detail-beijing.webp?v=72019126993c",balloon:"palette-assets/2/detail-balloon.webp?v=fa0a856fad52"},plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/2/hk.webp?v=e63e2dec04bb"},pit:{x:741,y:501,w:1086,h:726,src:"palette-assets/2/pit.webp?v=7fe0009c408e"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/2/to.webp?v=7d83bade70fb"},route:{x:465,y:789,w:1854,h:450,src:"palette-assets/2/route.webp?v=dd0d36f2089d"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/2/jewelry.webp?v=1730d78b1d3f"},reading:{x:681,y:465,w:630,h:402,src:"palette-assets/2/reading.webp?v=20edc6481564"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/2/photography.webp?v=6d064d6d9e53"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/2/podcast.webp?v=d2dfe5a42631"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/2/all.webp?v=823616c749ab"}},motion:{cols:12,rows:8,sheets:[{zone:"hk",x:270,y:1028,w:239,h:166,clipped:!1,src:"palette-assets/2/motion-0.webp?v=5955671819de"},{zone:"pit",x:1313,y:529,w:257,h:94,clipped:!1,src:"palette-assets/2/motion-1.webp?v=fa82b535b6eb"},{zone:"pit",x:1215,y:828,w:81,h:136,clipped:!1,src:"palette-assets/2/motion-2.webp?v=4ad469992511"},{zone:"to",x:2122,y:638,w:216,h:163,clipped:!1,src:"palette-assets/2/motion-3.webp?v=d5aec7461b92"},{zone:"reading",x:848,y:537,w:53,h:78,clipped:!1,src:"palette-assets/2/motion-4.webp?v=dc5a91efeffa"},{zone:"jewelry",x:2201,y:1140,w:68,h:38,clipped:!1,src:"palette-assets/2/motion-5.webp?v=396482423487"},{zone:"podcast",x:1620,y:1032,w:77,h:23,clipped:!1,src:"palette-assets/2/motion-6.webp?v=7b6593acbd18"},{zone:"photography",x:1116,y:159,w:146,h:215,clipped:!1,src:"palette-assets/2/motion-7.webp?v=c33d0924f208"},{zone:"photography",x:1596,y:378,w:44,h:69,clipped:!1,src:"palette-assets/2/motion-8.webp?v=7adde0491368"},{zone:"hk",x:488,y:1002,w:289,h:202,clipped:!1,vehicle:"ding",cols:8,boxes:[[[505,1053,608,1196]],[[507,1052,609,1195]],[[509,1051,611,1195]],[[511,1051,613,1194]],[[512,1050,615,1193]],[[514,1050,617,1193]],[[516,1049,619,1192]],[[518,1048,621,1191]],[[520,1048,623,1191]],[[522,1047,625,1190]],[[524,1047,627,1189]],[[526,1046,629,1189]],[[528,1045,631,1188]],[[530,1045,633,1187]],[[532,1044,635,1187]],[[534,1044,637,1186]],[[536,1043,639,1185]],[[538,1043,641,1184]],[[540,1042,643,1184]],[[542,1042,645,1183]],[[544,1041,648,1182]],[[546,1041,650,1182]],[[548,1041,652,1181]],[[550,1040,654,1180]],[[552,1039,656,1180]],[[554,1039,658,1179]],[[556,1038,660,1179]],[[558,1038,662,1178]],[[560,1037,664,1178]],[[562,1036,666,1177]],[[564,1036,668,1177]],[[566,1035,670,1176]],[[568,1035,672,1176]],[[570,1034,674,1175]],[[572,1033,676,1174]],[[574,1033,678,1174]],[[577,1032,680,1173]],[[579,1032,682,1173]],[[581,1031,684,1172]],[[583,1031,686,1172]],[[585,1030,688,1171]],[[587,1029,690,1171]],[[589,1029,692,1170]],[[591,1028,694,1169]],[[593,1028,696,1169]],[[595,1027,698,1168]],[[597,1026,700,1168]],[[599,1026,703,1167]],[[601,1025,705,1167]],[[603,1025,707,1166]],[[605,1024,709,1165]],[[607,1023,711,1165]],[[609,1023,713,1164]],[[611,1022,715,1164]],[[613,1022,717,1163]],[[615,1021,719,1163]],[[617,1020,721,1162]],[[619,1020,723,1161]],[[621,1019,725,1161]],[[623,1019,727,1160]],[[625,1018,729,1160]],[[627,1017,731,1159]],[[629,1017,733,1158]],[[631,1016,735,1158]]],src:"palette-assets/2/motion-9.webp?v=7eb617f4f6ca"},{zone:"to",x:1760,y:760,w:500,h:148,clipped:!1,vehicle:"ttc",cols:8,boxes:[[[1915,803,1986,854],[1987,803,2048,853],[2048,781,2113,851],[2109,788,2175,844],[2170,776,2244,835]],[[1912,803,1983,854],[1985,803,2046,853],[2045,781,2110,851],[2107,788,2172,844],[2167,776,2242,836]],[[1909,803,1981,855],[1982,803,2043,853],[2043,781,2108,851],[2104,788,2170,845],[2165,777,2239,836]],[[1906,803,1978,855],[1979,803,2040,853],[2040,782,2105,851],[2102,789,2167,845],[2162,777,2237,837]],[[1904,803,1975,855],[1977,803,2038,853],[2038,782,2102,852],[2099,789,2164,845],[2160,778,2234,837]],[[1901,803,1973,856],[1974,803,2035,852],[2035,782,2100,852],[2096,790,2162,846],[2157,778,2232,837]],[[1898,803,1970,856],[1972,803,2032,852],[2032,783,2097,852],[2094,790,2159,846],[2155,779,2229,838]],[[1895,803,1968,857],[1969,803,2030,852],[2030,783,2094,852],[2091,790,2157,846],[2152,779,2226,838]],[[1893,803,1965,857],[1966,803,2027,852],[2027,783,2092,852],[2089,791,2154,846],[2150,780,2224,838]],[[1890,803,1963,858],[1964,803,2024,853],[2025,784,2089,852],[2086,791,2151,847],[2147,780,2221,839]],[[1887,803,1960,858],[1961,803,2022,853],[2022,784,2086,852],[2084,791,2149,847],[2144,781,2219,839]],[[1885,803,1958,859],[1958,803,2019,853],[2020,785,2084,853],[2081,792,2146,847],[2142,781,2216,839]],[[1882,804,1955,859],[1956,803,2016,853],[2017,785,2081,853],[2078,792,2144,848],[2139,782,2214,840]],[[1879,804,1953,860],[1953,803,2014,853],[2015,785,2078,853],[2076,792,2141,848],[2137,782,2211,840]],[[1877,804,1950,860],[1950,803,2011,853],[2012,786,2075,853],[2073,793,2138,848],[2134,783,2209,841]],[[1874,804,1948,861],[1948,803,2008,853],[2010,786,2073,853],[2071,793,2136,848],[2132,783,2206,841]],[[1871,804,1945,862],[1945,803,2006,853],[2007,786,2070,853],[2068,793,2133,849],[2129,784,2204,841]],[[1869,804,1943,862],[1942,803,2003,853],[2005,786,2067,853],[2066,794,2131,849],[2127,784,2201,842]],[[1866,804,1941,863],[1939,803,2001,853],[2002,787,2064,852],[2063,794,2128,849],[2124,784,2198,842]],[[1864,805,1938,864],[1937,803,1998,853],[2e3,787,2062,852],[2060,794,2125,850],[2122,785,2196,842]],[[1861,805,1936,864],[1934,803,1995,853],[1997,787,2059,852],[2058,795,2123,850],[2119,785,2193,843]],[[1859,805,1933,865],[1931,803,1993,854],[1995,787,2056,852],[2055,795,2120,850],[2117,786,2191,843]],[[1856,805,1931,866],[1928,803,1990,854],[1992,787,2053,852],[2053,795,2118,850],[2114,786,2188,843]],[[1854,806,1928,867],[1926,803,1988,854],[1989,788,2051,852],[2050,796,2115,851],[2111,786,2186,843]],[[1851,806,1926,868],[1923,803,1985,854],[1987,788,2048,852],[2047,796,2112,851],[2109,787,2183,844]],[[1849,806,1924,868],[1920,803,1983,854],[1984,788,2045,852],[2045,796,2110,851],[2106,787,2180,844]],[[1847,807,1921,869],[1917,803,1980,855],[1982,788,2043,852],[2042,797,2107,851],[2104,788,2178,844]],[[1844,807,1919,870],[1915,803,1978,855],[1979,788,2040,852],[2040,797,2105,852],[2101,788,2175,845]],[[1842,808,1916,871],[1912,803,1975,855],[1976,788,2037,852],[2037,797,2102,852],[2099,788,2173,845]],[[1840,808,1914,872],[1909,803,1973,856],[1974,788,2034,852],[2034,797,2099,852],[2096,789,2170,845]],[[1837,809,1912,873],[1906,803,1970,856],[1971,788,2032,852],[2032,798,2097,853],[2094,789,2167,846]],[[1835,809,1909,874],[1904,803,1968,856],[1968,788,2029,852],[2029,798,2094,853],[2091,790,2165,846]],[[1833,810,1907,874],[1901,803,1965,857],[1966,788,2026,852],[2027,799,2091,853],[2088,790,2162,846]],[[1831,810,1905,875],[1898,803,1963,857],[1963,788,2024,852],[2024,799,2089,853],[2086,790,2160,847]],[[1829,811,1902,876],[1896,803,1960,857],[1960,788,2021,852],[2022,799,2086,853],[2083,791,2157,847]],[[1827,812,1900,877],[1893,803,1958,858],[1958,788,2018,852],[2019,800,2083,853],[2081,791,2154,847]],[[1824,812,1898,878],[1890,803,1955,858],[1955,788,2016,852],[2017,800,2080,853],[2078,791,2152,847]],[[1822,813,1895,879],[1887,803,1953,859],[1952,788,2013,852],[2014,800,2078,853],[2076,792,2149,848]],[[1820,814,1893,880],[1885,804,1950,859],[1950,788,2011,852],[2012,801,2075,853],[2073,792,2147,848]],[[1818,814,1891,881],[1882,804,1948,860],[1947,788,2008,853],[2009,801,2072,853],[2070,792,2144,848]],[[1816,815,1889,882],[1879,804,1945,861],[1944,788,2005,853],[2007,801,2069,853],[2068,793,2142,849]],[[1814,816,1887,883],[1877,804,1943,861],[1942,788,2003,853],[2004,802,2067,853],[2065,793,2139,849]],[[1812,817,1884,884],[1874,804,1940,862],[1939,788,2e3,853],[2002,802,2064,853],[2063,793,2136,849]],[[1810,817,1882,885],[1871,804,1938,862],[1936,788,1998,853],[1999,802,2061,853],[2060,794,2134,849]],[[1808,818,1880,885],[1869,805,1935,863],[1934,788,1995,853],[1997,802,2058,853],[2057,794,2131,850]],[[1806,819,1878,886],[1866,805,1933,864],[1931,788,1992,853],[1994,802,2056,853],[2055,794,2129,850]],[[1804,820,1876,887],[1864,805,1931,865],[1928,788,1990,854],[1991,802,2053,853],[2052,795,2126,850]],[[1802,820,1874,888],[1861,805,1928,865],[1925,788,1987,854],[1989,803,2050,853],[2050,795,2123,850]],[[1800,821,1871,889],[1859,806,1926,866],[1923,788,1985,854],[1986,803,2047,853],[2047,795,2121,851]],[[1798,822,1869,890],[1856,806,1923,867],[1920,788,1982,854],[1984,803,2045,853],[2045,796,2118,851]],[[1796,823,1867,891],[1854,807,1921,868],[1917,788,1980,854],[1981,803,2042,853],[2042,796,2115,851]],[[1794,824,1865,892],[1852,807,1919,868],[1914,788,1977,855],[1979,803,2039,853],[2039,796,2113,852]],[[1792,825,1863,893],[1849,807,1916,869],[1912,788,1975,855],[1976,803,2037,853],[2037,796,2110,852]],[[1791,826,1861,894],[1847,808,1914,870],[1909,788,1972,855],[1973,803,2034,852],[2034,797,2108,852]],[[1789,826,1859,895],[1845,809,1911,871],[1906,788,1970,856],[1971,803,2031,852],[2032,797,2105,852]],[[1787,827,1857,896],[1842,809,1909,872],[1903,788,1967,856],[1968,803,2029,852],[2029,798,2102,852]],[[1785,828,1855,897],[1840,810,1907,872],[1901,788,1965,856],[1965,803,2026,853],[2027,798,2100,852]],[[1783,829,1853,898],[1838,810,1905,873],[1898,788,1962,857],[1963,803,2023,853],[2024,799,2097,852]],[[1781,830,1851,899],[1836,811,1902,874],[1895,788,1960,857],[1960,803,2021,853],[2022,799,2094,852]],[[1779,831,1849,900],[1834,811,1900,875],[1892,788,1957,858],[1957,803,2018,853],[2019,799,2091,853]],[[1777,832,1847,901],[1831,812,1898,876],[1890,788,1955,858],[1955,803,2015,853],[2017,800,2089,853]],[[1775,833,1845,902],[1829,813,1895,877],[1887,788,1952,859],[1952,803,2013,853],[2014,800,2086,853]],[[1773,834,1843,903],[1827,813,1893,878],[1884,788,1950,859],[1949,803,2010,853],[2012,801,2083,853]],[[1772,835,1841,904],[1825,814,1891,878],[1882,789,1947,860],[1947,803,2008,853],[2009,801,2081,853]]],src:"palette-assets/2/motion-10.webp?v=a11e934667f8"}],crossings:[[339,1092,435,1122],[342,1093,438,1123],[344,1093,441,1124],[347,1094,443,1125],[350,1095,446,1126],[352,1095,449,1127],[355,1096,451,1127],[357,1097,454,1128],[360,1097,456,1129],[362,1098,458,1130],[364,1098,460,1130],[366,1099,463,1131],[368,1100,465,1132],[370,1100,466,1133],[372,1101,468,1133],[373,1101,470,1134],[375,1102,471,1134],[376,1102,472,1135],[377,1103,473,1135],[378,1103,474,1136],[379,1103,475,1136],[379,1104,476,1136],[380,1104,476,1137],[380,1104,476,1137],[380,1104,476,1137],[380,1104,476,1137],[380,1105,476,1137],[379,1105,476,1137],[379,1105,475,1137],[378,1104,474,1136],[377,1104,473,1136],[376,1104,472,1136],[374,1104,471,1135],[373,1103,469,1135],[371,1103,468,1134],[370,1103,466,1134],[368,1102,464,1133],[366,1101,462,1132],[364,1101,460,1131],[362,1100,458,1131],[359,1099,456,1130],[357,1099,453,1129],[355,1098,451,1128],[352,1097,448,1127],[350,1096,446,1126],[347,1095,443,1125],[344,1094,441,1124],[342,1093,438,1123],[339,1092,435,1122],[337,1091,433,1122],[334,1090,430,1121],[331,1089,428,1120],[329,1088,425,1119],[326,1087,423,1118],[324,1086,420,1117],[321,1085,418,1116],[319,1084,416,1116],[317,1083,413,1115],[315,1082,411,1114],[313,1082,409,1114],[311,1081,407,1113],[309,1080,405,1113],[307,1080,404,1112],[306,1079,402,1112],[305,1079,401,1111],[303,1078,400,1111],[302,1078,399,1111],[301,1078,398,1111],[301,1078,397,1110],[300,1078,396,1110],[300,1078,396,1110],[299,1078,396,1110],[299,1078,396,1110],[299,1078,396,1110],[299,1078,396,1111],[300,1079,396,1111],[300,1079,397,1111],[301,1079,397,1111],[302,1080,398,1112],[303,1080,399,1112],[304,1081,401,1112],[306,1081,402,1113],[307,1082,404,1113],[309,1083,405,1114],[311,1083,407,1114],[312,1084,409,1115],[315,1085,411,1115],[317,1085,413,1116],[319,1086,415,1117],[321,1087,418,1117],[324,1088,420,1118],[326,1088,422,1119],[329,1089,425,1119],[331,1090,428,1120],[334,1090,430,1121],[336,1091,433,1122]]}};var bc={"0":{plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/0/hk.webp?v=74ff37d0d395"},pit:{x:741,y:501,w:1086,h:726,src:"palette-assets/0/pit.webp?v=7b30593a358d"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/0/to.webp?v=8df49c9ad0c0"},route:{x:465,y:789,w:1854,h:450,src:"palette-assets/0/route.webp?v=9c538ce78a55"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/0/jewelry.webp?v=f215f3d8599f"},reading:{x:681,y:465,w:630,h:402,src:"palette-assets/0/reading.webp?v=cb681f747796"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/0/photography.webp?v=5d44194475a7"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/0/podcast.webp?v=650f8b908149"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/0/all.webp?v=cecea1b854e2"}},detail:{portrait:"palette-assets/0/detail-portrait.webp?v=e81e4b5c5b9f",hk:"palette-assets/0/detail-hk.webp?v=e95de0f7de6b",pit:"palette-assets/0/detail-pit.webp?v=5d28759a7dd1",to:"palette-assets/0/detail-to.webp?v=d3761af2dddf",ferry:"palette-assets/0/detail-ferry.webp?v=2ca2d0ffab18",fence:"palette-assets/0/detail-fence.webp?v=7a21566cd707",skywalk:"palette-assets/0/detail-skywalk.webp?v=f130241d977e",reading:"palette-assets/0/detail-reading.webp?v=5de4474abd0d",podcast:"palette-assets/0/detail-podcast.webp?v=5bbf29fc6d71",jewelry:"palette-assets/0/detail-jewelry.webp?v=f2c8731dacd3",photography:"palette-assets/0/detail-photography.webp?v=0a54fd5d1899",paris:"palette-assets/0/detail-paris.webp?v=da7ead2a2ec4",nyc:"palette-assets/0/detail-nyc.webp?v=d0f766786618",rome:"palette-assets/0/detail-rome.webp?v=650a76fe62e9",tokyo:"palette-assets/0/detail-tokyo.webp?v=77ca67cadc0d",beijing:"palette-assets/0/detail-beijing.webp?v=ba0a4dc4ea5f",balloon:"palette-assets/0/detail-balloon.webp?v=2cf65f1872c8"},sprites:[{x:1058,y:500,w:68,h:35,src:"palette-assets/0/trip-0.webp?v=2300accc280b"},{x:1701,y:601,w:13,h:13,src:"palette-assets/0/trip-1.webp?v=5e5d8b8fe88d"},{x:1903,y:1022,w:104,h:88,src:"palette-assets/0/trip-2.webp?v=c27c329fda39"},{x:731,y:803,w:78,h:50,src:"palette-assets/0/trip-3.webp?v=3ef33cecb117"}],sheets:[{x:261,y:1029,w:250,h:169,src:"palette-assets/0/motion-0.webp?v=13a4172d150d"},{x:1312,y:529,w:258,h:94,src:"palette-assets/0/motion-1.webp?v=c14e492195ca"},{x:1212,y:833,w:89,h:132,src:"palette-assets/0/motion-2.webp?v=9ed8526d5aad"},{x:2118,y:635,w:204,h:172,src:"palette-assets/0/motion-3.webp?v=a48e85ce045a"},{x:848,y:531,w:54,h:88,src:"palette-assets/0/motion-4.webp?v=be3789c0fda0"},{x:2195,y:1117,w:74,h:62,src:"palette-assets/0/motion-5.webp?v=ca14c21261c4"},{x:1624,y:1033,w:73,h:22,src:"palette-assets/0/motion-6.webp?v=5ded7cf8bc54"},{x:1116,y:159,w:146,h:215,src:"palette-assets/0/motion-7.webp?v=47cee66a96bc"},{x:1605,y:378,w:35,h:67,src:"palette-assets/0/motion-8.webp?v=09ac2c42ba96"},{x:488,y:1002,w:292,h:207,src:"palette-assets/0/motion-9.webp?v=c58545f0006b"},{x:1759,y:759,w:505,h:153,src:"palette-assets/0/motion-10.webp?v=32c2beb3b96d"}]},"3":{plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/3/hk.webp?v=3dcf3408a5bb"},pit:{x:741,y:501,w:1086,h:726,src:"palette-assets/3/pit.webp?v=93dcca406334"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/3/to.webp?v=640d3139ebca"},route:{x:465,y:789,w:1854,h:450,src:"palette-assets/3/route.webp?v=016a525ce5e5"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/3/jewelry.webp?v=d1f2d2a17b53"},reading:{x:681,y:465,w:630,h:402,src:"palette-assets/3/reading.webp?v=4f1b2523fdcb"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/3/photography.webp?v=00ae014795bc"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/3/podcast.webp?v=c61316137fed"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/3/all.webp?v=6a84bc97ef18"}},detail:{portrait:"palette-assets/3/detail-portrait.webp?v=c542085b40b2",hk:"palette-assets/3/detail-hk.webp?v=5f403db8dcd2",pit:"palette-assets/3/detail-pit.webp?v=aa5acfdccf10",to:"palette-assets/3/detail-to.webp?v=a480e0b114f7",ferry:"palette-assets/3/detail-ferry.webp?v=f89c4194bbcd",fence:"palette-assets/3/detail-fence.webp?v=7ffbf1a87893",skywalk:"palette-assets/3/detail-skywalk.webp?v=ec8c6c177e52",reading:"palette-assets/3/detail-reading.webp?v=af53dfc8143f",podcast:"palette-assets/3/detail-podcast.webp?v=7fbd4e798bfa",jewelry:"palette-assets/3/detail-jewelry.webp?v=2d336592fd49",photography:"palette-assets/3/detail-photography.webp?v=356aef90981c",paris:"palette-assets/3/detail-paris.webp?v=f80338a396fa",nyc:"palette-assets/3/detail-nyc.webp?v=74e277cffa2c",rome:"palette-assets/3/detail-rome.webp?v=207ecccdd040",tokyo:"palette-assets/3/detail-tokyo.webp?v=efe4f16563c9",beijing:"palette-assets/3/detail-beijing.webp?v=7654afaff6fa",balloon:"palette-assets/3/detail-balloon.webp?v=dd947511cc8d"},sprites:[{x:1058,y:500,w:68,h:35,src:"palette-assets/3/trip-0.webp?v=c7f542f2c4de"},{x:1701,y:601,w:13,h:13,src:"palette-assets/3/trip-1.webp?v=9ac68e38e21a"},{x:1903,y:1022,w:104,h:88,src:"palette-assets/3/trip-2.webp?v=477501c3cb49"},{x:731,y:803,w:78,h:50,src:"palette-assets/3/trip-3.webp?v=e062bee19025"}],sheets:[{x:262,y:1028,w:249,h:164,src:"palette-assets/3/motion-0.webp?v=f7c8c92cd987"},{x:1312,y:529,w:258,h:94,src:"palette-assets/3/motion-1.webp?v=8b9c3f8749d0"},{x:1213,y:835,w:88,h:129,src:"palette-assets/3/motion-2.webp?v=34692e6193f5"},{x:2118,y:635,w:222,h:172,src:"palette-assets/3/motion-3.webp?v=ce43402f6482"},{x:848,y:533,w:53,h:87,src:"palette-assets/3/motion-4.webp?v=528870f42c36"},{x:2192,y:1119,w:83,h:60,src:"palette-assets/3/motion-5.webp?v=5e61af14e281"},{x:1620,y:1033,w:77,h:22,src:"palette-assets/3/motion-6.webp?v=949b3f57b4e0"},{x:1116,y:159,w:146,h:215,src:"palette-assets/3/motion-7.webp?v=cc05f6e150f0"},{x:1596,y:378,w:44,h:69,src:"palette-assets/3/motion-8.webp?v=9f0672677f59"},{x:488,y:1002,w:289,h:204,src:"palette-assets/3/motion-9.webp?v=b9c288c4feed"},{x:1763,y:758,w:497,h:151,src:"palette-assets/3/motion-10.webp?v=8dced1b9e4b9"}]},"4":{plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/4/hk.webp?v=090c272da7a5"},pit:{x:741,y:501,w:1086,h:726,src:"palette-assets/4/pit.webp?v=3e5b81113a7c"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/4/to.webp?v=867999877f0e"},route:{x:465,y:789,w:1854,h:450,src:"palette-assets/4/route.webp?v=55c54d715484"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/4/jewelry.webp?v=1d2c769d7374"},reading:{x:681,y:465,w:630,h:402,src:"palette-assets/4/reading.webp?v=e640f180e2ff"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/4/photography.webp?v=b62bbddad68e"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/4/podcast.webp?v=cd0f29a4d488"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/4/all.webp?v=40a3ba220b1b"}},detail:{portrait:"palette-assets/4/detail-portrait.webp?v=4de284ca19f3",hk:"palette-assets/4/detail-hk.webp?v=ec9124a8d20f",pit:"palette-assets/4/detail-pit.webp?v=0708c2337c28",to:"palette-assets/4/detail-to.webp?v=16772b9d9a66",ferry:"palette-assets/4/detail-ferry.webp?v=6e5bcfce9498",fence:"palette-assets/4/detail-fence.webp?v=03c2ee72b88a",skywalk:"palette-assets/4/detail-skywalk.webp?v=5500ef38a80b",reading:"palette-assets/4/detail-reading.webp?v=9ab0170421eb",podcast:"palette-assets/4/detail-podcast.webp?v=b917b9aad591",jewelry:"palette-assets/4/detail-jewelry.webp?v=06a70cce824b",photography:"palette-assets/4/detail-photography.webp?v=f51a1ce21713",paris:"palette-assets/4/detail-paris.webp?v=5b4e0f0f5309",nyc:"palette-assets/4/detail-nyc.webp?v=c4f28223953f",rome:"palette-assets/4/detail-rome.webp?v=cbee0953d7b9",tokyo:"palette-assets/4/detail-tokyo.webp?v=64a495c49d18",beijing:"palette-assets/4/detail-beijing.webp?v=59d392d118ce",balloon:"palette-assets/4/detail-balloon.webp?v=b5fa4dbcfb1f"},sprites:[{x:1058,y:500,w:68,h:35,src:"palette-assets/4/trip-0.webp?v=0f1aeb6a73bb"},{x:1701,y:601,w:13,h:13,src:"palette-assets/4/trip-1.webp?v=54638bf1fb4a"},{x:1903,y:1022,w:104,h:88,src:"palette-assets/4/trip-2.webp?v=1fc65c228a28"},{x:731,y:803,w:78,h:50,src:"palette-assets/4/trip-3.webp?v=2e91d06898fe"}],sheets:[{x:269,y:1028,w:239,h:161,src:"palette-assets/4/motion-0.webp?v=9c7d0478a54c"},{x:1312,y:529,w:258,h:94,src:"palette-assets/4/motion-1.webp?v=77e138f7cac1"},{x:1213,y:835,w:87,h:129,src:"palette-assets/4/motion-2.webp?v=6564a3c93e08"},{x:2120,y:636,w:208,h:170,src:"palette-assets/4/motion-3.webp?v=0f65d8c4ae6a"},{x:848,y:533,w:53,h:86,src:"palette-assets/4/motion-4.webp?v=464458a669cc"},{x:2202,y:1122,w:73,h:57,src:"palette-assets/4/motion-5.webp?v=c5163a81e7ca"},{x:1622,y:1033,w:75,h:22,src:"palette-assets/4/motion-6.webp?v=67b4d1482aac"},{x:1116,y:159,w:146,h:215,src:"palette-assets/4/motion-7.webp?v=87706a35cb17"},{x:1601,y:378,w:39,h:69,src:"palette-assets/4/motion-8.webp?v=1ba3b1acbbdd"},{x:488,y:1002,w:289,h:204,src:"palette-assets/4/motion-9.webp?v=90ca65d69d16"},{x:1760,y:760,w:500,h:147,src:"palette-assets/4/motion-10.webp?v=073f0324641d"}]},"11":{plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/11/hk.webp?v=6391780e6405"},pit:{x:741,y:501,w:1086,h:726,src:"palette-assets/11/pit.webp?v=8b3b3fa7120c"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/11/to.webp?v=9b650e9b2776"},route:{x:465,y:789,w:1854,h:450,src:"palette-assets/11/route.webp?v=ed843a561d30"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/11/jewelry.webp?v=476bacc07032"},reading:{x:681,y:465,w:630,h:402,src:"palette-assets/11/reading.webp?v=9bcc73fabb0e"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/11/photography.webp?v=080b52767262"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/11/podcast.webp?v=bd90b9204d14"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/11/all.webp?v=12669cfb5995"}},detail:{portrait:"palette-assets/11/detail-portrait.webp?v=ffd6249f06e9",hk:"palette-assets/11/detail-hk.webp?v=7e71a279e274",pit:"palette-assets/11/detail-pit.webp?v=4e371da1465f",to:"palette-assets/11/detail-to.webp?v=3634cdd6461f",ferry:"palette-assets/11/detail-ferry.webp?v=fd03bf28cfab",fence:"palette-assets/11/detail-fence.webp?v=8c12d078ecd4",skywalk:"palette-assets/11/detail-skywalk.webp?v=78f0e130a499",reading:"palette-assets/11/detail-reading.webp?v=f609c33c174a",podcast:"palette-assets/11/detail-podcast.webp?v=3bc64be2c451",jewelry:"palette-assets/11/detail-jewelry.webp?v=97eeef9ff376",photography:"palette-assets/11/detail-photography.webp?v=2da2adb702ee",paris:"palette-assets/11/detail-paris.webp?v=a8db7bca16a8",nyc:"palette-assets/11/detail-nyc.webp?v=42c12d321785",rome:"palette-assets/11/detail-rome.webp?v=904fd3ae488b",tokyo:"palette-assets/11/detail-tokyo.webp?v=fcd20ddc67fe",beijing:"palette-assets/11/detail-beijing.webp?v=d4e30ac5b436",balloon:"palette-assets/11/detail-balloon.webp?v=8e5256ca6902"},sprites:[{x:1058,y:500,w:68,h:35,src:"palette-assets/11/trip-0.webp?v=8f93a64aadbf"},{x:1701,y:601,w:13,h:13,src:"palette-assets/11/trip-1.webp?v=4066caad8fcc"},{x:1903,y:1022,w:104,h:88,src:"palette-assets/11/trip-2.webp?v=f9ad959fdb83"},{x:731,y:803,w:78,h:50,src:"palette-assets/11/trip-3.webp?v=bb0318dbd2c5"}],sheets:[{x:265,y:1039,w:245,h:148,src:"palette-assets/11/motion-0.webp?v=5ce0ac20c3f0"},{x:1315,y:554,w:255,h:69,src:"palette-assets/11/motion-1.webp?v=eea557b13a61"},{x:1219,y:853,w:70,h:111,src:"palette-assets/11/motion-2.webp?v=e28c6d3a1a50"},{x:2126,y:641,w:189,h:158,src:"palette-assets/11/motion-3.webp?v=3cafac74506d"},{x:859,y:543,w:41,h:72,src:"palette-assets/11/motion-4.webp?v=fc5c4e02b2d5"},{x:2203,y:1141,w:65,h:39,src:"palette-assets/11/motion-5.webp?v=8c024423101f"},{x:1626,y:1032,w:68,h:23,src:"palette-assets/11/motion-6.webp?v=f5911bbf1760"},{x:1116,y:159,w:146,h:215,src:"palette-assets/11/motion-7.webp?v=810d20649554"},{x:1606,y:379,w:31,h:42,src:"palette-assets/11/motion-8.webp?v=6f6d080752d3"},{x:488,y:1005,w:266,h:193,src:"palette-assets/11/motion-9.webp?v=744a8e12fe48"},{x:1759,y:761,w:500,h:146,src:"palette-assets/11/motion-10.webp?v=9f4798cb525d"}]},"12":{plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/12/hk.webp?v=d1b01dab04b5"},pit:{x:741,y:501,w:1086,h:726,src:"palette-assets/12/pit.webp?v=0efcd4574a92"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/12/to.webp?v=ff24f9302a99"},route:{x:465,y:789,w:1854,h:450,src:"palette-assets/12/route.webp?v=db3abcae6137"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/12/jewelry.webp?v=d649ce06b604"},reading:{x:681,y:465,w:630,h:402,src:"palette-assets/12/reading.webp?v=e572d5127c79"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/12/photography.webp?v=d8c22f2c1321"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/12/podcast.webp?v=1959f4d9a099"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/12/all.webp?v=f8468f98854f"}},detail:{portrait:"palette-assets/12/detail-portrait.webp?v=c49655f85aa3",hk:"palette-assets/12/detail-hk.webp?v=43a4ad01cfb0",pit:"palette-assets/12/detail-pit.webp?v=73399927f6c9",to:"palette-assets/12/detail-to.webp?v=09fd89675892",ferry:"palette-assets/12/detail-ferry.webp?v=710ef9352428",fence:"palette-assets/12/detail-fence.webp?v=0e775c12195b",skywalk:"palette-assets/12/detail-skywalk.webp?v=99fc645712a9",reading:"palette-assets/12/detail-reading.webp?v=e46823a4ab6f",podcast:"palette-assets/12/detail-podcast.webp?v=69e11cc23889",jewelry:"palette-assets/12/detail-jewelry.webp?v=7b8ca71d972a",photography:"palette-assets/12/detail-photography.webp?v=23ca8e63b20b",paris:"palette-assets/12/detail-paris.webp?v=939b47749fcd",nyc:"palette-assets/12/detail-nyc.webp?v=258eaa207ca4",rome:"palette-assets/12/detail-rome.webp?v=7c62b99d76d4",tokyo:"palette-assets/12/detail-tokyo.webp?v=b99e0bb4656b",beijing:"palette-assets/12/detail-beijing.webp?v=8bd1b9417930",balloon:"palette-assets/12/detail-balloon.webp?v=6e5a7d2a25f8"},sprites:[{x:1058,y:500,w:68,h:35,src:"palette-assets/12/trip-0.webp?v=cac3b2476efe"},{x:1701,y:601,w:13,h:13,src:"palette-assets/12/trip-1.webp?v=ddae26a1fb31"},{x:1903,y:1022,w:104,h:88,src:"palette-assets/12/trip-2.webp?v=3d1b64111d81"},{x:731,y:803,w:78,h:50,src:"palette-assets/12/trip-3.webp?v=5bbeb2c36624"}],sheets:[{x:263,y:1038,w:246,h:149,src:"palette-assets/12/motion-0.webp?v=0482ecdf4078"},{x:1313,y:554,w:257,h:69,src:"palette-assets/12/motion-1.webp?v=af9d77e1f2e6"},{x:1219,y:853,w:70,h:111,src:"palette-assets/12/motion-2.webp?v=6ce78c507079"},{x:2126,y:641,w:189,h:158,src:"palette-assets/12/motion-3.webp?v=28f6542aa6a5"},{x:859,y:544,w:41,h:71,src:"palette-assets/12/motion-4.webp?v=0342e85423cc"},{x:2203,y:1141,w:65,h:39,src:"palette-assets/12/motion-5.webp?v=e840cfa70129"},{x:1626,y:1033,w:71,h:22,src:"palette-assets/12/motion-6.webp?v=e78a49f1510d"},{x:1116,y:159,w:146,h:215,src:"palette-assets/12/motion-7.webp?v=9b7fda6a83b2"},{x:1605,y:379,w:32,h:42,src:"palette-assets/12/motion-8.webp?v=263efc099ef0"},{x:488,y:1007,w:289,h:191,src:"palette-assets/12/motion-9.webp?v=e85ebba111cc"},{x:1759,y:761,w:500,h:146,src:"palette-assets/12/motion-10.webp?v=d0fea605dd09"}]},"13":{plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/13/hk.webp?v=95daf215de3c"},pit:{x:741,y:501,w:1086,h:726,src:"palette-assets/13/pit.webp?v=cc0981c703fa"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/13/to.webp?v=c6e20156e61a"},route:{x:465,y:789,w:1854,h:450,src:"palette-assets/13/route.webp?v=e77f0cba4937"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/13/jewelry.webp?v=89629c160eb3"},reading:{x:681,y:465,w:630,h:402,src:"palette-assets/13/reading.webp?v=5703fd127dfa"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/13/photography.webp?v=3e7905d5d264"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/13/podcast.webp?v=20cdd29fd8e8"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/13/all.webp?v=a6159535e82d"}},detail:{portrait:"palette-assets/13/detail-portrait.webp?v=732d982b3e33",hk:"palette-assets/13/detail-hk.webp?v=025680866314",pit:"palette-assets/13/detail-pit.webp?v=6d9446a45923",to:"palette-assets/13/detail-to.webp?v=3e1e13dbd0d3",ferry:"palette-assets/13/detail-ferry.webp?v=4a6d5b8ec94e",fence:"palette-assets/13/detail-fence.webp?v=a76268b3fd15",skywalk:"palette-assets/13/detail-skywalk.webp?v=1e7753d8de03",reading:"palette-assets/13/detail-reading.webp?v=a8eab3810946",podcast:"palette-assets/13/detail-podcast.webp?v=cc49fd41bf88",jewelry:"palette-assets/13/detail-jewelry.webp?v=2733cfcf5a24",photography:"palette-assets/13/detail-photography.webp?v=27a967c1f40d",paris:"palette-assets/13/detail-paris.webp?v=3d8db72d484a",nyc:"palette-assets/13/detail-nyc.webp?v=d4bc749baca0",rome:"palette-assets/13/detail-rome.webp?v=e190ebfb1caa",tokyo:"palette-assets/13/detail-tokyo.webp?v=73d511b861b3",beijing:"palette-assets/13/detail-beijing.webp?v=0850013514c7",balloon:"palette-assets/13/detail-balloon.webp?v=361d8c582afb"},sprites:[{x:1058,y:500,w:68,h:35,src:"palette-assets/13/trip-0.webp?v=714d719d5ac3"},{x:1701,y:601,w:13,h:13,src:"palette-assets/13/trip-1.webp?v=ad9ea16c28eb"},{x:1903,y:1022,w:104,h:88,src:"palette-assets/13/trip-2.webp?v=4c343d62752a"},{x:731,y:803,w:78,h:50,src:"palette-assets/13/trip-3.webp?v=d956e753b111"}],sheets:[{x:265,y:1038,w:244,h:149,src:"palette-assets/13/motion-0.webp?v=13e024eb29d4"},{x:1314,y:554,w:256,h:69,src:"palette-assets/13/motion-1.webp?v=be468c4d9cda"},{x:1219,y:853,w:70,h:111,src:"palette-assets/13/motion-2.webp?v=ee3e25acb6f6"},{x:2126,y:641,w:189,h:160,src:"palette-assets/13/motion-3.webp?v=4183395143e1"},{x:859,y:542,w:41,h:73,src:"palette-assets/13/motion-4.webp?v=c01526e8b73c"},{x:2203,y:1141,w:65,h:39,src:"palette-assets/13/motion-5.webp?v=a541a3af7b81"},{x:1626,y:1033,w:68,h:22,src:"palette-assets/13/motion-6.webp?v=2b18a388e53b"},{x:1116,y:159,w:146,h:215,src:"palette-assets/13/motion-7.webp?v=7c0caa066683"},{x:1605,y:379,w:32,h:42,src:"palette-assets/13/motion-8.webp?v=94f3f3da9dd1"},{x:488,y:1011,w:289,h:187,src:"palette-assets/13/motion-9.webp?v=26f6387ce55c"},{x:1759,y:761,w:499,h:146,src:"palette-assets/13/motion-10.webp?v=f7a8e1af147c"}]},"14":{plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/14/hk.webp?v=1c8ff2b823e2"},pit:{x:741,y:501,w:1086,h:726,src:"palette-assets/14/pit.webp?v=5d9270969c2a"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/14/to.webp?v=c89c552b5cdd"},route:{x:465,y:789,w:1854,h:450,src:"palette-assets/14/route.webp?v=a4e72dd137b3"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/14/jewelry.webp?v=33c585cc2642"},reading:{x:681,y:465,w:630,h:402,src:"palette-assets/14/reading.webp?v=08f20151c2c0"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/14/photography.webp?v=c66c76df1d24"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/14/podcast.webp?v=f2bafec10d3d"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/14/all.webp?v=d705b6bcdae6"}},detail:{portrait:"palette-assets/14/detail-portrait.webp?v=be92637029de",hk:"palette-assets/14/detail-hk.webp?v=ff2916d22002",pit:"palette-assets/14/detail-pit.webp?v=263d3dcca4ab",to:"palette-assets/14/detail-to.webp?v=1199695f9af8",ferry:"palette-assets/14/detail-ferry.webp?v=0b2b6985dc8c",fence:"palette-assets/14/detail-fence.webp?v=d252d90f222f",skywalk:"palette-assets/14/detail-skywalk.webp?v=77c0b52dd730",reading:"palette-assets/14/detail-reading.webp?v=5e83551df226",podcast:"palette-assets/14/detail-podcast.webp?v=10dfd7c4abd3",jewelry:"palette-assets/14/detail-jewelry.webp?v=e13cab21532c",photography:"palette-assets/14/detail-photography.webp?v=7fcdc32aa82e",paris:"palette-assets/14/detail-paris.webp?v=e73806f06c05",nyc:"palette-assets/14/detail-nyc.webp?v=3769b2c48c29",rome:"palette-assets/14/detail-rome.webp?v=bd51b366004f",tokyo:"palette-assets/14/detail-tokyo.webp?v=2fed2a52fa88",beijing:"palette-assets/14/detail-beijing.webp?v=234d2cf85296",balloon:"palette-assets/14/detail-balloon.webp?v=3f9229eb1045"},sprites:[{x:1058,y:500,w:68,h:35,src:"palette-assets/14/trip-0.webp?v=e0b70ab75cbd"},{x:1701,y:601,w:13,h:13,src:"palette-assets/14/trip-1.webp?v=0614536335bc"},{x:1903,y:1022,w:104,h:88,src:"palette-assets/14/trip-2.webp?v=9d9f6285449b"},{x:731,y:803,w:78,h:50,src:"palette-assets/14/trip-3.webp?v=f0fffd969010"}],sheets:[{x:266,y:1041,w:243,h:143,src:"palette-assets/14/motion-0.webp?v=2c5810ae8353"},{x:1330,y:554,w:240,h:69,src:"palette-assets/14/motion-1.webp?v=7288fb765512"},{x:1219,y:853,w:70,h:110,src:"palette-assets/14/motion-2.webp?v=38b24ad33531"},{x:2134,y:650,w:170,h:145,src:"palette-assets/14/motion-3.webp?v=c97554f1fbe9"},{x:861,y:550,w:37,h:52,src:"palette-assets/14/motion-4.webp?v=14dd023258b9"},{x:2203,y:1141,w:65,h:39,src:"palette-assets/14/motion-5.webp?v=67614a61487f"},{x:1626,y:1032,w:68,h:23,src:"palette-assets/14/motion-6.webp?v=455850288caa"},{x:1116,y:159,w:146,h:215,src:"palette-assets/14/motion-7.webp?v=93b1dfcf0995"},{x:1606,y:385,w:21,h:34,src:"palette-assets/14/motion-8.webp?v=89cd4347b64b"},{x:502,y:1018,w:252,h:180,src:"palette-assets/14/motion-9.webp?v=35ca57364be2"},{x:1768,y:777,w:490,h:130,src:"palette-assets/14/motion-10.webp?v=7965f581966e"}]},"15":{plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/15/hk.webp?v=84bc425d58e2"},pit:{x:741,y:501,w:1086,h:726,src:"palette-assets/15/pit.webp?v=29c6bdad092c"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/15/to.webp?v=2d393a7dfe88"},route:{x:465,y:789,w:1854,h:450,src:"palette-assets/15/route.webp?v=e62ecb6a8f44"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/15/jewelry.webp?v=f3914a17e62f"},reading:{x:681,y:465,w:630,h:402,src:"palette-assets/15/reading.webp?v=83ddf9587359"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/15/photography.webp?v=4d591e04a966"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/15/podcast.webp?v=e865dd6ec0b9"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/15/all.webp?v=2269f16f4b8e"}},detail:{portrait:"palette-assets/15/detail-portrait.webp?v=a2ac08af601f",hk:"palette-assets/15/detail-hk.webp?v=671edbc0fc7b",pit:"palette-assets/15/detail-pit.webp?v=fbb689691fef",to:"palette-assets/15/detail-to.webp?v=526410a185b7",ferry:"palette-assets/15/detail-ferry.webp?v=666f2052e75b",fence:"palette-assets/15/detail-fence.webp?v=2f173254391a",skywalk:"palette-assets/15/detail-skywalk.webp?v=d4f0f9376215",reading:"palette-assets/15/detail-reading.webp?v=4c1bb2521762",podcast:"palette-assets/15/detail-podcast.webp?v=cc6438273a3d",jewelry:"palette-assets/15/detail-jewelry.webp?v=e307d7ac1ddb",photography:"palette-assets/15/detail-photography.webp?v=b9e6ba26bae6",paris:"palette-assets/15/detail-paris.webp?v=fded84b8189a",nyc:"palette-assets/15/detail-nyc.webp?v=835406b97142",rome:"palette-assets/15/detail-rome.webp?v=360e76de96e6",tokyo:"palette-assets/15/detail-tokyo.webp?v=72f5f4a16155",beijing:"palette-assets/15/detail-beijing.webp?v=2cc8c6ade494",balloon:"palette-assets/15/detail-balloon.webp?v=93614c48b835"},sprites:[{x:1058,y:500,w:68,h:35,src:"palette-assets/15/trip-0.webp?v=721cce99ecc5"},{x:1701,y:601,w:13,h:13,src:"palette-assets/15/trip-1.webp?v=f47a7058d69a"},{x:1903,y:1022,w:104,h:88,src:"palette-assets/15/trip-2.webp?v=4886ea8391df"},{x:731,y:803,w:78,h:50,src:"palette-assets/15/trip-3.webp?v=c8428dae201e"}],sheets:[{x:266,y:1041,w:243,h:143,src:"palette-assets/15/motion-0.webp?v=e360368a75b0"},{x:1330,y:554,w:240,h:69,src:"palette-assets/15/motion-1.webp?v=efb8b9a44d6c"},{x:1220,y:853,w:67,h:110,src:"palette-assets/15/motion-2.webp?v=66dc640e1f50"},{x:2134,y:650,w:170,h:145,src:"palette-assets/15/motion-3.webp?v=4db9dc065b0b"},{x:862,y:551,w:36,h:51,src:"palette-assets/15/motion-4.webp?v=bd720c7abced"},{x:2203,y:1141,w:65,h:39,src:"palette-assets/15/motion-5.webp?v=ad7ea41b5dd5"},{x:1626,y:1032,w:68,h:23,src:"palette-assets/15/motion-6.webp?v=934f4687293e"},{x:1116,y:159,w:146,h:215,src:"palette-assets/15/motion-7.webp?v=cd6c2a66250f"},{x:1606,y:385,w:21,h:34,src:"palette-assets/15/motion-8.webp?v=a5c111833889"},{x:502,y:1018,w:252,h:180,src:"palette-assets/15/motion-9.webp?v=93767c4b326e"},{x:1768,y:777,w:490,h:130,src:"palette-assets/15/motion-10.webp?v=2d9fdab400fc"}]},"16":{plates:{hk:{x:237,y:501,w:678,h:786,src:"palette-assets/16/hk.webp?v=561cdb2fd21c"},pit:{x:741,y:501,w:1086,h:726,src:"palette-assets/16/pit.webp?v=79da3ada09b7"},to:{x:1689,y:249,w:714,h:978,src:"palette-assets/16/to.webp?v=814a5cd57aa9"},route:{x:465,y:789,w:1854,h:450,src:"palette-assets/16/route.webp?v=db56a13757ec"},jewelry:{x:1905,y:933,w:462,h:354,src:"palette-assets/16/jewelry.webp?v=a8d8b48cc8e0"},reading:{x:681,y:465,w:630,h:402,src:"palette-assets/16/reading.webp?v=cb5336ffb810"},photography:{x:921,y:117,w:942,h:606,src:"palette-assets/16/photography.webp?v=7d771f850dbf"},podcast:{x:1377,y:1017,w:438,h:306,src:"palette-assets/16/podcast.webp?v=e97522d1b319"},all:{x:237,y:117,w:2166,h:1206,src:"palette-assets/16/all.webp?v=3c11431f5252"}},detail:{portrait:"palette-assets/16/detail-portrait.webp?v=91ebe5cb0fa6",hk:"palette-assets/16/detail-hk.webp?v=5a24a07931ac",pit:"palette-assets/16/detail-pit.webp?v=096316605795",to:"palette-assets/16/detail-to.webp?v=64c29f13c916",ferry:"palette-assets/16/detail-ferry.webp?v=07504868791b",fence:"palette-assets/16/detail-fence.webp?v=85161e4b4372",skywalk:"palette-assets/16/detail-skywalk.webp?v=9b82c60adebb",reading:"palette-assets/16/detail-reading.webp?v=054a03d4d7e7",podcast:"palette-assets/16/detail-podcast.webp?v=39b587683993",jewelry:"palette-assets/16/detail-jewelry.webp?v=902fbc243a97",photography:"palette-assets/16/detail-photography.webp?v=e4a3622b0b75",paris:"palette-assets/16/detail-paris.webp?v=aae8cb898904",nyc:"palette-assets/16/detail-nyc.webp?v=ae2ba76220d0",rome:"palette-assets/16/detail-rome.webp?v=c6a931b05d50",tokyo:"palette-assets/16/detail-tokyo.webp?v=abe154fb9908",beijing:"palette-assets/16/detail-beijing.webp?v=58a830848f01",balloon:"palette-assets/16/detail-balloon.webp?v=78563bd7e4f6"},sprites:[{x:1058,y:500,w:68,h:35,src:"palette-assets/16/trip-0.webp?v=efebbcd16277"},{x:1701,y:601,w:13,h:13,src:"palette-assets/16/trip-1.webp?v=3d8e5d1fad4f"},{x:1903,y:1022,w:104,h:88,src:"palette-assets/16/trip-2.webp?v=f047492f2f0d"},{x:731,y:803,w:78,h:50,src:"palette-assets/16/trip-3.webp?v=d3b048aa528f"}],sheets:[{x:266,y:1041,w:242,h:143,src:"palette-assets/16/motion-0.webp?v=58d49b259675"},{x:1330,y:554,w:240,h:69,src:"palette-assets/16/motion-1.webp?v=6b2ca08f54df"},{x:1223,y:853,w:64,h:108,src:"palette-assets/16/motion-2.webp?v=b1598a09fa2a"},{x:2134,y:650,w:169,h:145,src:"palette-assets/16/motion-3.webp?v=723eddf18edf"},{x:862,y:551,w:36,h:51,src:"palette-assets/16/motion-4.webp?v=d819267d782d"},{x:2203,y:1141,w:65,h:39,src:"palette-assets/16/motion-5.webp?v=5fd7cfeb285b"},{x:1626,y:1032,w:67,h:23,src:"palette-assets/16/motion-6.webp?v=0787ac40b93a"},{x:1116,y:159,w:146,h:215,src:"palette-assets/16/motion-7.webp?v=054c3b883b95"},{x:1605,y:385,w:22,h:34,src:"palette-assets/16/motion-8.webp?v=e9662cdd84b6"},{x:503,y:1018,w:251,h:179,src:"palette-assets/16/motion-9.webp?v=bb25296abf26"},{x:1770,y:776,w:488,h:130,src:"palette-assets/16/motion-10.webp?v=50217bbee0f8"}]}};var Sc={masks:{hk:"UklGRpQDAABXRUJQVlA4TIgDAAAvpULEEA8QEfMfgnK2/20c58eHB9wWDazNOhzRknO2gXEsw21ki863rSChgjX8KEGPqPkdBuSMxN+SkqgQ0f8JwI4zPQQvU0hz77/b8AI379iXWfY3BQQW/fIuc7BZ1GVu7Zdy5Hfc4T30AofejmKQhxmM99pGvORDuEDpEiNzPG9p6j5U9FbnJ1PmzAsXCsgXJWpKEyqfQ+CWFyqTn2rycy7wek3mHEK+Mgm85PuONBck84rv+wn1jDTQw3my6S9AZvG6lMfu508cWa8fEprcZM47lrWwf0KZjyTZuWcmwS4HZA7MXlFzJbfWxKEGMsJc2+2V3Z6mXkke5zp7TjXx3n+36pHmVrfAMS++MsddaXpF0xuaPtfkJ5TT1FxK2QlViUoTaq3pC0nwE8op8vCKXDudmizJdtPJPNX0TFL9jIpWE6qV5ON0com7CRx3k0mEdzV5NVaTEdVJqteSKk0rSmpPSUQ1vqWkWHBiXNpo/VaZE6TJBYqx3XQya0m1KEpa8XTDh1pKKLlgJo/vabS4vjgscOR9VkvzQyGY54pa80iK/aVUP2qUmFKsxPzW00qp90rt71bJqoR2JSlqaVlKQYkXFXtyOyBw9C71dFKaCWV1cSNLMT2BUurke8LkWe17npGInZSwT57oaU/7WiE+bjwjIMXF0z1FaV9Rk/uyEjugk9INiyrMen+P/8upB2Qp7OswcHxVqUF7JudEDgZ8jgcy/JA3WtuTqSO+9FiHe6tkEVfPKhlNj0HsGuj4aIjVYT8r1UBX6TA9FfAQQr4YMHR8tSs00FJ5SSvPfccTG7W0pUpSBS0+lh5Aiiv4YMUkx32HJKZJbr3fIBk53LfxLWixyXO/6iDGJM86UE298UOjCHu1mtWxfzk5qPnq2CMbOf8eN+1JvRVH/99xlV+BHBqwEmTfclD0hVX03ENRcoo+TZUi/xYkQZIFEGtJnZFTAy0ldZooKWmipKipk/QnSTo5xSnVaDKa7Nwzc6/eIjgR1RadpEAVGJ40rWVUmuoXQCfDvADytKk0QVOlyU4ws7GWUZViA6Clms4B6NQEekWJrJGohqRBVhNJ2pZqMknXqQkcqKIGkCUF6jFA0rSWFCmpkxQoKWuipGNNW9/dA3nWnWni3DvTxLumIOgxWFABedEHIAvxGLiYApAleGy9mNoM4/LY9WIKQBiFx7kvpop5dwZjXnYA",pit:"UklGRqgEAABXRUJQVlA4TJwEAAAvPUS1EA8QEfMfgpK2/3Hb5s+HC+zCC7jFNTrjWp2BzsseIdfILkzHZY9g5gSlOxl+TPG3EEmRIP4/k3JUR/R/AmT9ATBC4RumAkbNRYqAE82T/55640XxnQQwT/477wuAWVUAzJsIROIUL4ueMwRMNRcO4NOLOPXyQQRgJgVMPiVgXn/hYHBSxCr9Yz2ReBHDyPRzhCz+jyUJT/77/y8i8SwGME92CMimv1AQcdkiIKcXCSIuWwRk9vJARH7NSbcVC9gcehoiDS0L4W8afq+eseAqDuQ5WPioNyT0SQTkeFoAgLuSBRQseGGhoqHcHMzZQ0FURN4Chn8uWPidAxcBDmyEk63BcAA89LxMHCtpMPsAYAYCJm4P5dlURcMf5dYAGpwsHZBpIxIwnQdLg9ktysdSM55PmUcYH0yJAIxeH7HQOBJKHjoWDFj4nQbwcKDBvrM5CAt+QsCxXjA0OBZ+pKGk4fl+YTnwMnXvgN8FKnl08fHW4GjALAD8SICenpJ6twh7RXOrlI+8gIZrQgB4CVByBsHm0G0ODQ01DQ0NrUZeRIiJNHScaDlTT0QkAap9MiUAjWKekRr3JDS4r1m4U+r0loaIyIJnofPxZw56R4NlATbWFAS4dluohw76NbBH2jLg42zt5hBp6DwNbuC1fr17mwTYgVcEVCQEVPbotXo1zMDNZtCgHLjTwshsLQoyDurFETUJ6mjoNwewEDaHGrckNPhbnbkb3JDQ4qbUxHbzRbSqXGOJhoTOj1zr8GoJp8zdfL0yhcwHTV4CsqAyZoEA13yjRiVL1keuffWQsl8+W6QZiCqUskwL137jYq3DsjxEPZws3Hk1LEu9U6NaCtZFHbwkEvNXLhVQaSHLGRLqKblfrFHD0VAt1o506sWRfjPoRpB9s1ivhrBgl4MWsnjQwqcD9WrcHiH/KfxNQjPwMwEtboyL9/nzKbTGRRAQtXAJ+Na4XoFquc63Bhom0GthloNvf1BBkrjVwC0X4FtoaJerk/MS1mGSiCoUKaSer0CD8NDT0NGAB5bQUGxPRiScIiKBNy8suFQ8DVWfEGByJvmziVQKFImULDgRcFAq4CUNUcClYUVC9mwaItLM5GU8njQYU3JJXIlIR8Fx17NwRYOQ8M4WAQ5EwoPJJlPTclCrOaXqYOTEMMtxSMNLuicVLDjRqz6hosHuGM3m0O0G4aRZ44iXOcMiXpLeP3w8MnkBzBqqFoATAooGQEWAkwCgIKAUAazo50WkR0mAFZHOCwGFiLSVbnJkJa9xRQUFPeCEBcOCl3zBplXlzKdV5Mt3aVnJF+7SKnN2SOojYSHHk5xyfgzKSZjgzx4AcxZ1UE/iEGAjC7hTTuIY9oYXGbCZaCa4naHOwNXWYCWTgQaJY3YlIR+Bj2otKM5uHH2SjeuVCYpsYGUBb9HwBQv32RCJa/MkSOdIaA4+Hy+G/EpiTuIQChrKlfT5+dOupcrO72uByU65EsmQkbUULFxJRl4OVGvJahiwNDgawENBQ3k2VWwKEYAwGBvAU/BODTgKJDBhORAeOiIqEiINDRGGhBolCdILi+/Q8GZd",to:"UklGRjYDAABXRUJQVlA4TCkDAAAvyUL0EA8QEfMfgo62TY4bp/qhqZAXWHOOjXglZauseuQQ6gQSDiIHRDoGwGhDb2po5g/gGoOfxcYADxjR/wmQPjtMWD/77+QJQI8wZCyecibizwtyLLejDYCeeGbC99BN8hKVU3EcAKycw44RZKyrmzlW63ED2BZgx66UV2Z2xWteGTooLVQGv5aAAVrJPGQI2fe+wRwbl8OhnqPQNnUvdUZMA9YR85ChhKNkL2DDtzNiGjJYPxyDk2tidtDWEkPEMrEJN0DXyijbD0BrBqI2JgZW4nUuY/d1zzQNGYLWEHsgBthgIXnARGI2IZZ5ZazhYGj7piZkiNnDNS8YMSCJZLDUuqEVTMRjNg0ZgJE5mOoj0VSyG2INWlKSEbN2TGzGCyAD2yPJJGS5lmXw3Te1vF47qcXa0BED3bNV+dl/z/479cJkzVMFRJyKyiGdZB4mG++DRDxgedbyAlpizuv1B2LOQaUglFZG4mXCCylmH4g5sY4YeN0Q+0hLxO8JqBT+0Yl94CWHFL5zJuVrwwdi3yP2A7MPvN4SU15zZrJjJltkJoMdrwwfVo12QaXK7OQTpSO2w3XlHhgtM8k9M9k2s47XHLzuQ9bhY8CAlpj/R2zM6t2bTGsxr1qe+2HSzyIdsR4+ag4dMNzHbeMFk7wlle07sQlSoTNeKryMwkMhMJC5PB2UQypzxkHLJGJnxGCyPJcw6WvMJjE7qwtzYk6sKyEenTlSgQyoEHzX8gKvDCeGAo4n3LguyAspGKCiB0MNsffEMGxIIdO6MEu0TFjXhYxFPbkBdnTBsVqPKmSsbYOGNGgAdPgl4scgTMiu+EhscXDWBGoxL0lSF3R4M4uYiHP7SGxK6z3axApoYQFriI2IIWjX0ZIMwKoZoJUhEdN4tX8Q+4uUiAMVDTZYaIhNiSFqY2L/EQOgA4YZMXASEQ/ZhJh85+VYqsMxycw+E/sONMR+Z/U/8B4wRjLBIqccsYxaJuKVLeOM1p+8rv7l9ZoYmP1HrIHQukEiJCK+cBawdM/rDkILSMTOWI2I/UzsAUjhmj0AymoKXHGSjJilTgMGxOxtZdDHDwA=",jewelry:"UklGRlIDAABXRUJQVlA4TEYDAAAvzUFYEA8QEfMfgo62f27c5j8Pium8F7CFazjjSnSnbv5wYqkj8BrOHudSN7BAx3JBJw4fQvgKQNZyfsQqFhH9nwA7zl8XKkHoLSGiUCfziVCWamWGjWpUHMIxZUJZK22Pb9NeCB17YvIjKyslk80EGX9ScrYpmU4nxAaZVLdJrYw/MWWaLUqmQ5BxIdM58S0ae0y1nAtdQ1DhyJq3yJRGHb+EqMLTjyyVlEzVaYXSBhk0h3NW06GyViv0morDOyoDvKEy0r2uk0xkUBp0xqxzUoSo4dHxMUzpTMeFzpTu6bRZ51WhNkOj4hA1PDrsVLJOM0B7sMJh45rZAJ1IvoCkcqWFiE1AEJlnaCS8Ba6F/o4aZ1/DrzsJy2fwa6sxtBPfqdyHD7rDOAdPa+NP0CSN8h00aEyLWWMO0ExBo4emNBKsRAVPDs24k2AxSOSV3MrE3CkM3cKTBGEmGoco3NRIu5gVCkC0KQjMj2gEuFgp9Kk2x1ZGgZysLAaBsTNXmXeWYWe5Pqd9PQPmClx/A7Qa9AB9fcOjOo1TuAJ+ra1wnzTSL6y6HUAY4c/aJtLlwmBX20yyeTGSzGJVdwphXDjEUtcrhWALK3SVWeEyjOzMZqCyuzPBSeY8rM4mgs1E51wlOT00lRUehBk+4Bt2Vh098DXn9Q1rcFFfXrmAh/X5ymqozWZgzxVwXpsDF3t6CIPC1Z4wibBmtZlNcElPZwIZoGenYDNwTpQYgSviiYKz1LAJSKZRgM4ev557BAkHToU+EOqVoj0hfS2zJ5kKsDWO0gxEkZ9lrLiOLRqhuDlZ7c7mXJ/RvCty9YDmbaG7GmYDQSfZiUwnRNgmU8lCzs68EYrbs/+zl4EPNqmxrbFPIKi4UH4oBM1t4dzk7WEzQcXhPaELITapFYKwNeZnOnYq5P+vcMPxOLgrBOFJyIpUmnRoTacTollxbr67NWwUykIFTGWCoPKF2B0RBwjb8/Umna4UFHr4VYhNaoWihplDJ5RkriGK2CfQqvhWpQmZSg9hdgr0IlHoFPhGxDfJZq0aD+McVzbP7FUK/KTiVHnrlCcm3yTLR9dPMv5nnFXMtsmRKbxIYf7SrdVyI9GeZ1r6IZJV+nwE",reading:"UklGRn4CAABXRUJQVlA4THECAAAvdUJkEA8QEfMfQo62/22k/PVscLdzgd3lGlDtlcgZJBE7OMJcg26GipIjxJ71EuUN/gpr8g+NyRH9nwBb8UCkG4HBrq3+dEPEgFOQP8tQaRgxeaDBhUlew6VnYqaVg5ZTNWmlAt04XaPmSMAFm/QSPgiY9iUc4oVEGIKG0YSDVoQLYsxSrr4iwZtESW/U5BeUyPuFJKaX8lrMRnioxanxiEHJMBN15LV4W8IfmPv4Y0nMWs0lMf3Pqlg4zha+bFW5Jebsf2cKLLD6DSzRHamZ+NMgAk7GZy2VLb4/wE9Fd20Kv05YCzxUE3Ukuv0OPU5lS9lDBJrCuaTms5pun+NtSXsHsjpCJqp52OvEwnHW51Rr1Zka+hxvy9sjwFOyRTMIYpwaKJkXarJavC11r9D9dSKqqay/SPyq5G3J1ysW/99//x5hFhZU2e9J2TSnylb2N5lumMnbiv/6c6jmuZqRinyAypSuVymWjysZx0nJmLFhUgOuaMZ6mg01lZJ0VDzOpLxT0/Q6eJP6lntaAq5oRmoQE8pnQ82hE0Ph3DMxvmDCQzUf1ACVkvPgrGBeqKnVJNiQ0mppI1IC7+C1U9LAKymAM42BSFy3hlre0XUqnE9Kuq2YwHMtNSdaTn3SwjktY6pTFcmZtQ0RIQEIamLHmZShlHdahjSAjDFPzyX4LKMmdo5kQHwDRG8Kb9oYHDqS1WxYDZjGeiNhb0/hQMWA/DkVTByISJOqQjmbsCGi5oOFjhMROFSDy5jKQGWA39FBkGJtbl9I92BXRSB7TscoZzLIDmRYC03DjpQT8Dqs7SBkrMbMuFJrSVcuajGT80s3AA==",photography:"UklGRjgEAABXRUJQVlA4TCwEAAAvrUOXEA8QEfMfgpK2f27b5j8PFrPUBeyH10jHlaxVeubvqp19ASe8RnqoNC59g5BO41J0GseN3wKkBEjzE8gITxLR/wmwEmaStZ5JVuyhE4gDYE5zAA3iAJjTvHJklvcvme2xC6e5ySEOT2XOGs9DBkiDYUAaknJaTOcI4hUp8/0aafArsz0OYWU2p6tZZnnQLNn5HSIyy2eKtldzThvNnK1ngDh4lTl9uuJjfrpk7e6rnHOcrsSY5S3JWt5HORczXn0x3685FzlejYn2LwjSgFRmGA5IV1na3Vc5BRyCckoZh54y5az/999/UzsimJkTepZLcYItQ8PWYhyOWYQZighIMTNR0eGmoIXDERyL8ZXDFL5T86fBDGZa5p42jXV8Wjk8p1o3itqJH1jmJsARUkanGjeeq1if4uM0hqxj0VjB6KOHJBHTFbNTmBMmGr5jdpPmn1tcgk1g0xMtC7Ye2mYZ601BC5v/VLPe9F1tUtgaXhEz3mJiHkhytu685t9ISuZq1o3azpoLEa39Cc13RR2qmSDJVxuSqUGZtdhPJvANUc+yEfSsYaaGzY/ETLZMo7WfL1iyVpdbvhOTt9wW82JLZWriUtPmXVgQk0XZhhxN0rJSM2/UxE62+oVI1nYWtW7AgRq0jfrSI1grGlO/kLMEqJeaqrmkZBM5DtTmRDFLIJkTzsPGfH6SddrADBOTN53jS93bAEkPKyAIOtL001TSfEbDCeZRCbpONL18XJuaG/ch2EXNW5Kd3iFY58sHmvIJmKJfFDlprolfSIrGv1ArmmkaTylS7MoeTqHS46OJJo5FNcOFadshdLZitdL0+ImmsFQ0xVzRgiCJ3c9JvLRYeR0uLaNeFRTNgySnkjThdqHq7pKVOI9FUXV1cKNEDrEz609eKOvsBIIgp1C+M/BRLJbNSB0kUZyUa9qRrUt1RN0F5XLqV1ozUsm+Th0Q1+Ni5Q6OOHjHJZ2849HKfG3dCcVyDm60F+GVcj06bO8IXi/X9N1Obt8uFq928vxBsdIrnTCyYtklw1cAoVR1BxRsAlUnT0U9weQYcGhldrpw+CVoqkxSMkUGQZHrqsr1sjWPZXvK49DOhKdFy1C1haqbi1Aqs3kXwQquyiC0473EW5uUr+p/Tm2aKkkTpqFwoS16lJdvEVrI3CZa4aguFaFoZt7STUzQl9iLULhMaOEh15eaRgKqFj5hNFG0pi6cQ1tW9rZeSAitjEQdFM4crrdSiQq9ZXRpWKtKVv526vJ5Ky8IPSpLCKpeOZtChw9FJUXmvWpO8iipFpV61AtVTzW9scQUv5I1fQpBke/GbhL6ks1FOd6rbu7A6FHme6sJVL3J6VfPCTuv4151U1jsSWaWVZmokUnuWQRJzipool/Z7qvuUyeabJE0TUWhqt5bRU33Rbmoa7b7OiM=",podcast:"UklGRtYCAABXRUJQVlA4TMkCAAAvtUFMEA8QEfMfgpK07XHc5mdpwE68gG1ewzOu5J29MuCxl76AK1cJVNpHF8iAzrgUnamRKgjf4idB4v9NZU4i+j8BJPBuLjCk8G5R8hDQcUvL5wcloYs6RjXY60h6vtmYaSfsiQ5vR6gIWjIqRXnoCFCS2txpkNs81vK8AdqU9byWtACAW2C09GuNaDF2VIa1cjO7VmlzRMWpMHSmIlk6K0freLRxdJbNOqERujupXye2OrLjoOInF+06qRVw7sQAZu4n4ALdGuG6EQCDozUS2vUwaxQBQ+l12DzocMnqwOiUvIASg26ZR6OR9TgSF9gAI84zi2FZaEXMwcor4G5ZFIJluVme6hahWZo6WuLbjczBLIntwkTql6R2fiIO4ogh2iVFQGHnTl5mF5CX2A6dELi5yHoc6RiyEReYzb04Yi4NdU8goQDA3laFD3IunLzEdqi7FjGyPndVEBHZoCAwm45q/IUIPzFW7b4RQcxFU+E/hYwCALGvsUVGZt8MVZAxsh9czSshkV3V0CgkMFybiizET/zWVxQhNLEfKr6UUiZsxSdSMnvlKt5LGZlBhRfVF2H+iCIbxD2lwOwzaQfyzIVOGIimjLwCAOe9vMxeOVk8MYMZDzGR9aWjZ8ICG/IRPddgkzxibjTyCgBEF5y0zM7x2eVBWGI/4fIDhI0M6CEtTu1hhYUpoBPmJzJwWxhNABikFS15ZnckDLMvNuKHmY6EJSXpWgs2Cp2sqIXea/E3LNLSawH8TskLUeS1UM0rUb5mp+SgBZtAaWN8xYubkVcyUBQVtKQ5YL8JOy0vlJDX5tRQ1AGrBfttuDrMvBB2CSVfacH8q425kkWUZpp+VMY/IqKWsDH+nRLyag5a8DsBgPt4kN+YeKUFNyJKGxO1+K+UJMi0Wxe0+I1J/0OFvAhD/4zkaNW/uBClNo7W/4sL90sMSf3LAQA=",route:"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"},trams:{ding:{x:717,y:1002,w:63,h:207,src:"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"},ttc:{x:1759,y:759,w:92,h:153,src:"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"}}};var{w:Va,h:Cc,points:Ps,trips:ah,plates:lh}=Ss,Bc=Ss.detail,Pc=n=>n.startsWith("data:")?n:(document.body.dataset.paletteRoot||"")+n;function J1(){let n=Va/2,e=Cc/2,t=new Uint8Array(n*e),A=Ps.find(o=>o.id==="balloon"),i=atob(Ss.hits),s=-1;for(let o=0;o<i.length;o+=3){let l=i.charCodeAt(o)+256*i.charCodeAt(o+1);l||s++;let a=i.charCodeAt(o+3)+256*i.charCodeAt(o+4)||n;t.fill(i.charCodeAt(o+2),s*n+l,s*n+a)}function r(o,l){if(o>=0&&o<n&&l>=0&&l<e)return Ps[t[l*n+o]-1]}return(o,l,a,c)=>{let f=Math.floor((o.clientX-a.left)*n/a.width),u=Math.floor((o.clientY-a.top)*e/a.height);for(let g of l){if(!g.on||!(g.index>0))continue;let{sheet:d,index:b}=g;if(d.boxes[b].some(([y,w,P,B])=>f*2>=y-2&&f*2<=P+2&&u*2>=w-2&&u*2<=B+2))return Ps.find(y=>y.id===d.vehicle);if(r(f,u)?.id===d.vehicle)return Ps.find(y=>y.id===d.zone)}let h=Ss.motion.crossings?.[c];if(h){let[g,d,b,y]=h,w=b-g,P=y-d,B=Math.min(1,Math.max(0,((f*2-g)*w+(u*2-d)*P)/(w*w+P*P)));if(Math.hypot(f*2-g-B*w,u*2-d-B*P)<27)return Ps.find(V=>V.id==="ferry")}let p=r(f,u);if(p)return p;if(A&&Math.abs(f*2-A.position[0])<78&&Math.abs(u*2-A.position[1])<140){for(let g=1;g<=11;g++)if(r(f,u+g)===A)return A}let m=Math.min(22,Math.ceil((o.pointerType==="touch"?6:2)*n/a.width));for(let g=1;g<=m;g++){let d=r(f-g,u)||r(f+g,u)||r(f,u-g)||r(f,u+g);if(d)return d}}}function ch({points:n,x:e,y:t,sprite:A,from:i,to:s,rest:r}){let o=Math.asin((2*r-i-s)/(s-i));return Array.from({length:97},(l,a)=>{let f=(i+(s-i)*(.5+.5*Math.sin(o+a*Math.PI/48)))*(n.length-1),u=Math.floor(f),[h,p]=n[u],[m,g]=n[u+1],d=(h+(m-h)*(f-u)-e)*100/A.w,b=(p+(g-p)*(f-u)-t)*100/A.h;return{transform:"translate("+d+"%,"+b+"%)"}})}function fh(n,e,t,A){let i=n.parentElement,s=i.closest(".stage"),r=i.querySelector(".tip"),o=s.querySelector("#color"),l=matchMedia("(prefers-reduced-motion: reduce)"),a=document.createElement("div");a.className="portable-map",a.tabIndex=0,a.setAttribute("role","group"),a.setAttribute("aria-label","Hover, tap or use arrow keys to light up seven islands. Press Enter to explore or Escape to start over."),n.before(a),a.append(i.querySelector(".poster")),s.classList.add("portable"),r.hidden=!0;let c=J1(),f=[...Ps].sort((_,ie)=>_.position[0]-ie.position[0]),u=null,h=!1,p=A,{cols:m,rows:g,sheets:d}=Ss.motion,b={plates:lh,sprites:ah.map(_=>_.sprite),sheets:d},y=_=>_===2?b:bc[_],w=y(A),P=_=>t.full||t.has(_);function B(_,{x:ie,y:Z,w:oe,h:be}){return _.classList.add("ink-layer"),Object.assign(_.style,{left:ie/Va*100+"%",top:Z/Cc*100+"%",width:oe/Va*100+"%",height:be/Cc*100+"%"}),_}function V(_,ie){return B(_,ie),a.append(_),_}function H(_,ie=!0){let Z=new Image;return Z.alt="",Z.draggable=!1,Z.src=Pc(_.src),ie?V(Z,_):B(Z,_)}let S=H(w.plates.all),I=_=>{let ie=new Image;return ie.src="data:image/webp;base64,"+_,ie},O=Object.entries(Sc.masks).map(([_,ie])=>{let Z=lh[_],oe=V(document.createElement("canvas"),Z);return oe.width=Z.w,oe.height=Z.h,oe.setAttribute("aria-hidden","true"),{id:_,bounds:Z,surface:oe,mask:I(ie)}}),ne=Promise.all(O.map(({mask:_})=>_.decode()));function ae(_,ie){for(let{surface:Z,mask:oe,bounds:{x:be,y:Se}}of O){let Ee=Z.getContext("2d");Ee.globalCompositeOperation="copy",Ee.drawImage(oe,0,0),Ee.globalCompositeOperation="source-in",Ee.drawImage(_,ie.x-be,ie.y-Se)}}let le=ah.map((_,ie)=>{let Z=w.sprites[ie];return{trip:_,img:H(Z),frames:ch({..._,sprite:Z})}}),de=Promise.all([S.decode(),ne,...le.map(_=>_.img.decode())]).then(()=>{p===A&&ae(S,w.plates.all)}),ge=d.map((_,ie)=>{let Z={..._,...w.sheets[ie]},oe=V(document.createElement("canvas"),Z);oe.width=Z.w,oe.height=Z.h,oe.setAttribute("aria-hidden","true"),oe.dataset.zone=Z.zone;let be={sheet:Z,surface:oe,context:oe.getContext("2d")};if(Z.vehicle){oe.dataset.vehicle=Z.vehicle;let Se=Sc.trams[Z.vehicle];Se&&(be.fringe={...Se,img:I(Se.src)});let Ee=qe=>{let[ct,,D]=qe[Math.floor(qe.length/2)];return(ct+D)/2};be.start=Ee(Z.boxes[0]),be.end=Ee(Z.boxes.at(-1))}return be}),Fe=0,ue=0,Ve=null,He=!0,tt=ge.filter(_=>_.sheet.vehicle),pt=ge.find(_=>_.sheet.zone==="hk"&&!_.sheet.vehicle),It=(_,ie=a.getBoundingClientRect())=>c(_,tt,ie,pt.on?pt.index:-1);function Mt(_){let ie=Math.min(.1,Math.max(0,_-Fe)/1e3);Fe=_;for(let Z of ge){let{sheet:oe,context:be,source:Se}=Z;if(!Z.on||!Se?.naturalWidth)continue;let{w:Ee,h:qe}=oe,ct=oe.cols??m;if(oe.vehicle){let Be=u?.zone===oe.zone?Ve:null;Z.progress=Xa(Z,Be,Z.start,Z.end,ie,oe.zone)}else Z.progress=(Z.progress+ie/Na)%1;let D=oe.vehicle?Math.round(Z.progress*(oe.boxes.length-1)):Math.floor(Z.progress*m*g);if(Z.index===D)continue;Z.index=D,be.clearRect(0,0,Ee,qe);let E=D%ct,te=Math.floor(D/ct);be.drawImage(Se,E*Ee,te*qe,Ee,qe,0,0,Ee,qe);let fe=Z.fringe;fe?.img.naturalWidth&&(be.globalCompositeOperation="destination-out",be.drawImage(fe.img,E*fe.w,te*fe.h,fe.w,fe.h,fe.x-oe.x,fe.y-oe.y,fe.w,fe.h),be.globalCompositeOperation="source-over")}ue=requestAnimationFrame(Mt)}function Et(){let _=!1;for(let ie of ge){let Z=!l.matches&&P(ie.sheet.zone);Z!==ie.on&&(ie.surface.classList.toggle("lit",Z),Object.assign(ie,{on:Z,index:-1,progress:0,phase:null,returning:!1}),Z&&ie.context.clearRect(0,0,ie.sheet.w,ie.sheet.h)),!(!Z||!He)&&(_=!0,ie.source||(ie.source=new Image,ie.source.src=Pc(ie.sheet.src)))}_&&!ue&&(Fe=performance.now(),ue=requestAnimationFrame(Mt)),!_&&ue&&(cancelAnimationFrame(ue),ue=0)}function we(){Et();let _=t.full||h;S.classList.toggle("lit",_);for(let{id:ie,surface:Z}of O)Z.classList.toggle("lit",t.has(ie));for(let ie of le){let{trip:Z,img:oe,frames:be}=ie,Se=P(Z.zone)||P(Z.landing);oe.classList.toggle("lit",h||Se),Se&&!l.matches?(ie.motion??=oe.animate(be,{duration:Z.period*1e3,iterations:1/0}),He?ie.motion.playState==="paused"&&ie.motion.play():ie.motion.pause()):(ie.motion?.cancel(),ie.motion=null)}}function Ce(){if(!u)return;let{zone:_,id:ie}=u,Z=a.getBoundingClientRect(),oe=i.getBoundingClientRect(),be=r.offsetWidth/2+10,Se={photography:[.29,.21],reading:[.19,.39],balloon:[.38,.3],hk:[.39,.86],pit:[.44,.303],to:[.865,.24],podcast:[.485,.824],jewelry:[.89,.65],route:[.52,.85]};["boc","water","ridge"].includes(ie)&&(Se.hk=[.086,.395]),["fence","bridge","pausch"].includes(ie)&&(Se.pit=[.46,.86]);let[Ee,qe]=Se[ie==="balloon"?ie:_],ct=Math.max(be,Math.min(document.documentElement.clientWidth-be,Z.left+Z.width*Ee));r.style.left=ct-oe.left+"px",r.style.top=Math.max(r.offsetHeight+8,Z.top-oe.top+Z.height*qe)+"px"}function Ge(_,ie=null){Ve=ie,u!==_&&(u=_,a.style.cursor=_?"pointer":"default",r.hidden=!_,_&&(t.visit(_.zone),r.querySelector("b").textContent=_.name,r.querySelector("span").textContent=_.location,r.style.setProperty("--tone","#"+_.color.toString(16).padStart(6,"0")),Ce()),we())}let $e=()=>Ge(null);function ot(_){if(!_)return $e();t.visit(_.zone),$e(),we(),e(_.zone)}function Qt(){t.clear(),$e(),we()}o.onclick=()=>{t.toggle(),$e(),we()},s.querySelector("#reset").onclick=Qt,new IntersectionObserver(_=>{He=_.at(-1).isIntersecting,He||$e(),we()}).observe(a),we(),a.addEventListener("pointermove",_=>{if(_.pointerType==="touch"||Fr(_))return;let ie=a.getBoundingClientRect();Ge(It(_,ie),(_.clientX-ie.left)*Va/ie.width)}),a.addEventListener("pointerleave",$e),a.addEventListener("pointercancel",$e),a.addEventListener("click",_=>ot(_.pointerType==="mouse"&&tt.some(ie=>ie.sheet.vehicle===u?.id)?u:It(_))),a.addEventListener("blur",$e),a.addEventListener("keydown",_=>{if(_.key==="Escape"){Qt();return}if(_.key==="Enter"||_.key===" "){_.preventDefault(),ot(u);return}if(!["ArrowLeft","ArrowRight"].includes(_.key))return;_.preventDefault();let ie=_.key==="ArrowLeft"?-1:1,Z=u?f.indexOf(u):ie===1?-1:0;Ge(f[(Z+ie+f.length)%f.length])}),window.addEventListener("blur",$e),l.addEventListener("change",we),new ResizeObserver(Ce).observe(a);let Ft=0;async function Y(_,ie){let Z=++Ft;if(p===_)return!0;let oe=y(_);if(!oe)throw Error("Missing palette "+_);let be=H(oe.plates.all,!1),Se=oe.sprites.map(Ee=>H(Ee,!1));return await Promise.all([ne,be.decode(),...Se.map(Ee=>Ee.decode())]),Z!==Ft?!1:(ae(be,oe.plates.all),S.src=be.src,B(S,oe.plates.all),le.forEach((Ee,qe)=>{Ee.img.src=Se[qe].src,B(Ee.img,oe.sprites[qe]),Ee.frames=ch({...Ee.trip,sprite:oe.sprites[qe]}),Ee.motion?.effect.setKeyframes(Ee.frames)}),ge.forEach((Ee,qe)=>{Ee.sheet={...d[qe],...oe.sheets[qe]},Ee.source=null,Ee.index=-1,B(Ee.surface,Ee.sheet),Ee.surface.width=Ee.sheet.w,Ee.surface.height=Ee.sheet.h}),ie&&t.shouldRestartForPalette(p,_)?Qt():we(),p=_,!0)}return{ready:de,fullPrint:S,clearHover:$e,setPaint:Y,preview(_){h=_,we()},detail(_){return p===2?Bc[_]:Pc(bc[p].detail[_])}}}var Cs={hk:{title:"Hong Kong",body:"From 2016 to 2022, my life in Hong Kong revolved around architecture. I spent four years studying it at The Chinese University of Hong Kong and the next two working in the field.",links:[{label:"CUHK",page:"archive",hash:"#year-2016"},{label:"Aedas",page:"archive",hash:"#year-2020"}]},pit:{title:"Pittsburgh",body:"I moved from Hong Kong to Pittsburgh for my master\u2019s at Carnegie Mellon. From 2022 to 2024, I balanced architecture studios, HCI classes and a research assistantship. In 2023, I designed part-time at 3BX, took on a UX contract and completed a summer UX internship.",links:[{label:"Archive \xB7 2022",page:"archive",hash:"#year-2022"}]},to:{title:"Toronto",body:"I\u2019ve called Toronto home since 2024. I love the food here and the sense of belonging I\u2019ve found in the city\u2019s Chinese community. Every so often, I wonder where I\u2019ll go next. New York or the Bay Area?",links:[]},reading:{title:"Reading & Writing",body:"A collection of my research papers, essays, and notes on books that have stayed with me.",links:[{label:"Google Scholar",href:"https://scholar.google.com/citations?user=szqMQ6YAAAAJ&hl=en"},{label:"Reading Notes",status:"Under construction"}]},photography:{title:"Travel & Photography",body:"Travel is a big part of my life. Here, I get to fit five places into a single frame.",links:[{label:"About",page:"about",hash:"#travel"},{label:"Travel Journal",href:"https://clarajiao.github.io/clara-photography/html/landing.html?lang=zh"}]},podcast:{title:"HCI Insiders",body:"In 2023, after two years as an avid podcast listener, I co-founded HCI Insiders with my friends Mavis and Jason. We\u2019ve since interviewed around 30 HCI professors, product designers, and UX researchers. The show has over 5,000 plays.",links:[{label:"Spotify",href:"https://open.spotify.com/show/1ABbE9cmFqNCCSzKBfBtDB"},{label:"Apple Podcasts",href:"https://podcasts.apple.com/ca/podcast/hci-insiders/id1680284917"},{label:"Xiaoyuzhou \u5C0F\u5B87\u5B99",href:"https://www.xiaoyuzhoufm.com/podcast/64b005bbd4e6f1b70aaabd86"}]},jewelry:{title:"Made by Hand",body:"Some days I paint tiny swans on clay jewelry. On others, I make pixel art with fuse beads.",links:[{label:"Jewelry",page:"about",hash:"#jewelry"}]},route:{title:"Hi, I\u2019m Clara.",body:"I\u2019m a product designer based in Toronto. I studied architecture in Hong Kong and Pittsburgh. Travel and photography are a big part of my life. I also make jewelry, listen to K-pop and build small tools.",links:[{label:"Selected Work",href:"#work"},{island:"photography"},{island:"podcast"},{label:"Archive",page:"archive"}]}};var jt=document.querySelector("dialog"),SA,ni,Ni,hh=jt.querySelector("figure"),Oa=jt.querySelector("img"),YA=document.querySelector("#paint"),Xi=jt.querySelector(".other-styles"),Fc=document.createElement("optgroup");Fc.label="Illustrated palettes";var Dc=document.createElement("optgroup");Dc.label="Earlier studies";for(let n of[...YA.options])+n.value!=2&&Xi.add(n.cloneNode(!0)),Dc.append(n);for(let{name:n,mode:e}of Oi){Fc.append(new Option(n,e));let t=document.createElement("button");t.dataset.sample=e,t.textContent=n,Xi.before(t)}YA.append(Fc,Dc);var Li=new URLSearchParams(location.search),uh=[...YA.options].find(n=>n.value===Li.get("paint")),EA=uh?Number(uh.value):Li.has("base")?2:Xc(),Vi=jt.querySelector("#detail-palette");for(let{name:n,mode:e}of ln)Vi.add(new Option(n,e));YA.value=Vi.value=EA;Vi.onchange=()=>Lc(+Vi.value);var Ui=Oc(YA,n=>Ja(n,!0));YA.onchange=()=>Ja(+YA.value,!0);Xi.onchange=()=>Lc(+Xi.value);var dh=[...jt.querySelectorAll("[data-sample]")],Br=document.querySelector("#character"),Wa=jt.querySelector('[aria-label="Change character"]'),Tc=EA,Ya=document.getElementById("color"),Ai=Wc(Ya),Bs=0,Cr=0,Rc=!1;function k1(){if(!Rc||jt.open||!Ai.empty||Ai.full)return;(SA||ni).preview(!0),clearTimeout(Bs),Bs=setTimeout(zn,3e3)}function zn(){if(Rc=!1,!Bs)return;clearTimeout(Bs),Bs=0,(SA||ni).preview(!1)}var zc=document.querySelector(".map");zc.addEventListener("pointermove",n=>{(n.movementX||n.movementY)&&zn()});for(let n of["pointerdown","focusin"])zc.addEventListener(n,zn);Ya.addEventListener("click",zn);document.querySelector("#reset").addEventListener("click",zn);document.querySelector("#base").addEventListener("change",zn);async function Ja(n,e=!1){let t=++Cr,A=e&&Ai.shouldRestartForPalette(EA,n);Rc=e&&!A,Ui.busy(!0);try{if(SA)SA.setPaint(n,A);else if(!await ni.setPaint(n,A))return;if(t!==Cr)return}catch(i){if(t!==Cr)return;console.warn("Palette unavailable",i),YA.value=Vi.value=EA,Ui.busy(!1),Ui.error();return}EA=n,qa(EA),YA.value=Vi.value=EA,Ui.sync(),Ui.busy(!1),jt.open&&Ni&&Ts(n),k1()}function gh(n){Br.value=n,SA?.setCharacter(+n),jt.open&&!hh.hidden&&Ts(Tc)}Br.onchange=()=>gh(Br.value);for(let n of Wa.querySelectorAll("button"))n.onclick=()=>gh(n.dataset.look);function Ts(n){if(!Ni)return;let e=Ni==="route"?"portrait":Ni,t=Cs[Ni].title;if(!SA){Oa.src=ni.detail(e),Oa.alt=t+" \xB7 "+YA.selectedOptions[0].textContent,Tc=EA;return}Tc=n,Wa.hidden=!["portrait","podcast","reading","jewelry","photography"].includes(e);for(let i of Wa.querySelectorAll("button"))i.setAttribute("aria-pressed",String(+i.dataset.look==+Br.value));let A=n===2&&document.querySelector("#base").value==="0"&&(Wa.hidden||Br.selectedOptions[0]?.hasAttribute("data-print"));Oa.src=A?Bc[e]:SA.closeUp(e,Math.max(0,n),n===-1).toDataURL("image/png"),Oa.alt=t+" \xB7 "+(n<0?"Black and white model":YA.querySelector('[value="'+n+'"]').textContent),Xi.value=n>=0&&n<11&&n!==2?String(n):"",Xi.classList.toggle("picked",!!Xi.value),dh.forEach(i=>i.setAttribute("aria-pressed",String(+i.dataset.sample===n)))}function Lc(n){n>=0?Ja(n):Ts(n)}dh.forEach(n=>n.onclick=()=>Lc(+n.dataset.sample));function H1({label:n,href:e,page:t,hash:A="",island:i,status:s}){let r=document.createElement(s?"span":i?"button":"a");r.textContent=i?Cs[i].title:n;let o=document.createElement("span");return s?(r.setAttribute("role","link"),r.setAttribute("aria-disabled","true"),o.textContent=s):(i?r.dataset.page=i:(r.href=t?document.getElementById(t+"-link").getAttribute("href")+A:e,e?.startsWith("https://")?(r.target="_blank",r.rel="noopener noreferrer"):r.addEventListener("click",l=>{!l.metaKey&&!l.ctrlKey&&!l.shiftKey&&!l.altKey&&jt.close()})),o.setAttribute("aria-hidden","true"),o.textContent=e?.startsWith("#")?"\u2193":"\u2197"),r.append(o),r}function ka(n){if(!Object.hasOwn(Cs,n))return;zn();let{title:e,body:t,links:A}=Cs[n];Ni=n,hh.hidden=!1,jt.classList.toggle("travel",n==="photography"),jt.querySelector("#title").textContent=e;let i=document.createElement("p");i.textContent=t,jt.querySelector(".info").replaceChildren(i,...A.map(H1)),Ts(+YA.value),jt.open||jt.showModal(),jt.scrollTop=0}document.addEventListener("click",n=>{let e=n.target.closest("[data-page]");e&&ka(e.dataset.page)});document.querySelector("#close").onclick=()=>jt.close();jt.onclick=n=>{if(n.target===jt){let e=jt.getBoundingClientRect();(n.clientX<e.left||n.clientX>e.right||n.clientY<e.top||n.clientY>e.bottom)&&jt.close()}};var ti=document.querySelector(".tools details");document.addEventListener("pointerdown",n=>{ti.open&&!ti.contains(n.target)&&(ti.open=!1)});ti.addEventListener("keydown",n=>{n.key==="Escape"&&ti.open&&(ti.open=!1,ti.querySelector("summary").focus())});var Tr=document.querySelector("#world");function ph(){if(Tr.closest(".portable"))return;SA&&zn(),SA=null,ti.open=!1,jt.classList.add("portable"),ln.some(e=>e.mode===EA)||(EA=2),ni=fh(Tr,ka,Ai,EA),YA.value=Vi.value=EA,Ui.sync(),jt.open&&Ni&&Ts(EA);let n=Cr;ni.ready.catch(()=>{n===Cr&&(EA!==2?Ja(2):Ui.error())})}Tr.addEventListener("webglcontextlost",ph,{once:!0});try{Tr.getContext("webgl2",{alpha:!0,antialias:!1,powerPreference:"low-power"})&&(SA=rh(Tr,ka,null,Ai))}catch(n){console.warn("3D map unavailable. Using the illustrated map.",n)}SA?SA.setPaint(EA):ph();qa(EA);{let n=document.getElementById("base"),e=Li.get("base");SA&&[...n.options].some(A=>A.value===e)&&(n.value=e,n.onchange()),Li.get("all")==="1"&&document.getElementById("color").click();let t=xc(Li.get("scene"));(t==="build"||t==="about")&&location.replace(document.getElementById(t+"-link").href),Object.hasOwn(Cs,t)&&(ka(t),Li.has("base")&&!Li.has("paint")&&Ts(-1))}oh(zc,{prepare(){let n=SA||ni;return n.clearHover(),Bs&&!Ai.full?Ya.click():zn(),Ai.full?null:n},finishWash(){let n=SA||ni;Ai.full||Ya.click(),n.preview(!1)}});})();
