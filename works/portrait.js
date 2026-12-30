(()=>{var te=`/* These styles are installed only while the portrait reader is active. */
.pm {
  --pm-ink: #20232a;
  --pm-accent: #315c50;
  --pm-rule: #d9dfde;
  width: 100%; max-width: 100%; min-width: 0; box-sizing: border-box;
  position: relative; align-self: center; justify-self: center;
  text-align: left; isolation: isolate;
}
.pm .pm-original {position:relative; display:block; width:100%; min-width:0}
.pm .pm-original > img {width:100%;max-width:100%;height:auto;display:block;margin:0}
.pm .pm-original > a {display:block;margin:0}
.pm .pm-original > a img {display:block;width:100%;max-width:100%;height:auto}
.pm .pm-source-hidden {display:none!important}
.pm .pm-rect {position:absolute;z-index:2;pointer-events:none;box-sizing:border-box; border:1.5px solid var(--pm-accent);box-shadow:0 0 0 1px #fff9; border-radius:4px}
.pm button.pm-action, #pm-view button {
  color:var(--pm-ink); font:500 13px/1.3 system-ui,sans-serif; padding:0; margin:0; border:0;
  outline-offset:-3px; appearance:none; text-transform:none; letter-spacing:normal;
  background:transparent;cursor:pointer; min-width:44px; min-height:44px; height:auto;
  display:grid; place-items:center; position:relative; box-sizing:border-box;
}
.pm button.pm-action:focus-visible,#pm-view button:focus-visible{outline:2px solid var(--pm-accent)}
.pm .pm-action[disabled]{opacity:.27;cursor:default}
.pm button.pm-icon {position:absolute;inset:0;display:block;width:100%;height:100%;cursor:zoom-in}
.pm .pm-icon > span {position:absolute;right:6px;top:6px;display:grid;place-items:center;width:27px;height:27px;background:#fffffff2;border-radius:50%;box-shadow:0 1px 6px #151b3021;color:var(--pm-ink)}
.pm .pm-icon svg {width:16px;height:16px}
.pm .pm-bar {
  display:flex;align-items:center;gap:6px;min-height:44px; width:100%;
  font:500 12px/1.35 system-ui,sans-serif; letter-spacing:normal; color:var(--pm-ink);
  margin:0; text-align:left; font-variant-numeric:tabular-nums;
}
.pm .pm-name {flex:1;min-width:0}
.pm .pm-index {font-size:12px;white-space:nowrap;opacity:.78}
.pm .pm-bar .pm-action {font-size:21px;line-height:1;width:44px;color:inherit}
.pm .pm-tabs {display:flex; align-items:stretch; margin:5px 0 11px; border-bottom:1px solid var(--pm-rule)}
.pm .pm-tabs button.pm-action {flex:1;background:none;color:var(--pm-ink);border-radius:0;border-bottom:2px solid transparent;margin-bottom:-1px;padding:4px}
.pm .pm-tabs button[aria-pressed="true"] {color:var(--pm-accent);border-color:currentColor;font-weight:650}
.pm .pm-rail {
  position:relative;
  display:flex; align-items:center; gap:10px; max-width:100%; min-width:0;
  overflow-x:auto; overflow-y:hidden; touch-action:pan-x pan-y pinch-zoom;
  overscroll-behavior-x:contain; scrollbar-width:none; scroll-snap-type:x mandatory;
}
.pm .pm-rail::-webkit-scrollbar { display:none }
.pm .pm-rail:before,.pm .pm-rail:after {content:'';flex:0 0 max(0px,calc((100% - var(--item))/2 - 10px))}
.pm .pm-rail.pm-wide {scroll-snap-type:none;gap:0}
.pm .pm-rail.pm-wide:before,.pm .pm-rail.pm-wide:after,.pm .pm-rail.pm-full:before,.pm .pm-rail.pm-full:after {display:none}
.pm .pm-rail.pm-stack {flex-direction:column;overflow:visible;scroll-snap-type:none}
.pm .pm-rail.pm-stack:before,.pm .pm-rail.pm-stack:after{display:none}
.pm .pm-rail.pm-stack button.pm-slide {flex:none}
.pm .pm-pair {flex:0 0 var(--item)}
.pm .pm-rail .pm-pair button.pm-slide {width:100%}
.pm .pm-rail.pm-full button.pm-slide {margin-inline:auto}
.pm .pm-rail button.pm-slide {
  display:block; flex:0 0 var(--item); width:var(--item); max-width:none; overflow:hidden;
  border-radius:7px; scroll-snap-align:center; scroll-snap-stop:always; min-height:0;
  background:transparent; cursor:zoom-in; isolation:isolate;
}
.pm button.pm-slide > img.pm-photo, #pm-view img.pm-photo {
  display:block; position:absolute; inset:0 auto auto 0; margin:0; padding:0; border:0;
  max-width:none; max-height:none; min-width:0; height:auto; border-radius:0;
  pointer-events:none; box-shadow:none; user-select:none; object-fit:fill; opacity:1;
}
.pm .pm-rail.pm-cards {mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)}
.pm .pm-cards button.pm-slide:not([aria-current="true"]){opacity:.54}
.pm .pm-cards {align-items:center}
.pm .pm-meter {height:3px;background:#66748326;margin-top:8px;border-radius:3px;overflow:hidden}
.pm .pm-meter > span {display:block;background:var(--pm-accent);height:100%;border-radius:inherit}
.pm .pm-original + .pm-bar {margin:3px 0}
.pm.pm-vizzy {--pm-ink:#1d2038;--pm-accent:#4844ce;--pm-rule:#dddffa}
.pm.pm-vizzy .pm-rail {box-shadow:0 0 0 1px #dce0f6,0 4px 12px #343a790c;border-radius:7px}
.pm.pm-vizzy .pm-rail.pm-detail {width:min(90%,340px);margin:0 auto}
.pm.pm-vizzy .pm-original .mark {display:none}
.pm.pm-vizzy .pm-original .shot:after {display:none}
.pm.pm-vizzy[aria-label="Shared side panel"] .shot > span {aspect-ratio:1385/486!important}
.pm.pm-vizzy[aria-label="Shared side panel"] .shot > span > img {top:-12.346%!important}
.pm.pm-edge {--pm-accent:#1465bb}
.pm.pm-3bx {--pm-ink:#100e42;--pm-accent:#9f4600}
.bx-g2-043-fidelity,.bx-g1-049-fidelity,.bx-tags-059-fidelity {flex-direction:column;gap:14px;width:100%}
.bx-g2-043-fidelity > .pm,.bx-g1-049-fidelity > .pm,.bx-div-054-fidelity,.bx-g1-060-fidelity {width:92%}
.bx-g1-060-fidelity {flex-direction:row;gap:12px}
.bx-div-054-fidelity > .pm,.bx-g1-060-fidelity > .pm {flex:1}
.bx-marketing-four-templates-074-fidelity {grid-template-columns:minmax(0,1fr)}
.pm.pm-3bx .pm-icon > span {width:21px;height:21px;right:2px;top:2px}
.pm.pm-3bx .pm-icon svg {width:13px;height:13px}
.pm.pm-dyna {--pm-ink:#233720;--pm-accent:#345e31}
.pm.pm-dyna .pm-rail.pm-wide {border-radius:0}
.pm.pm-dark {--pm-ink:#fafafa;--pm-accent:#e4edf7}
.pm.pm-inset {width:calc(100% - 40px);margin-inline:auto}
html:has(#pm-view[open]) {overflow:hidden}
#pm-view {inset:0; padding:0; margin:auto; width:100%;height:100%;height:100dvh;max-width:none;max-height:none;background:#16181d;border:none;box-sizing:border-box;color:white;--pm-accent:#b6ddff;--pm-ink:white}
#pm-view[open] {display:flex;flex-direction:column}
#pm-view::backdrop{background:#16181d}
#pm-view .pm-tools {display:flex; align-items:center; gap:6px; min-height:52px; padding:env(safe-area-inset-top) 10px 0 16px; font:500 14px/1.3 system-ui,sans-serif; text-align:left;letter-spacing:normal}
#pm-view .pm-tools span {flex:1;min-width:0}
#pm-view .pm-tools button {padding:0 7px;font-size:14px;white-space:nowrap}
#pm-view .pm-tools .pm-close {font:300 28px/1 system-ui,sans-serif}
#pm-view .pm-scroll {display:flex;align-items:flex-start;flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;padding-bottom:env(safe-area-inset-bottom)}
#pm-view .pm-scroll img.pm-photo {position:static;flex:none;margin:auto;object-fit:contain;pointer-events:auto}
`;function l(e,i,a){let s=document.createElement(e);return s.className=i,a!=null&&(s.textContent=a),s}function L(e,i,a){let s=l("button","pm-action",i);return s.type="button",s.setAttribute("aria-label",e),s.addEventListener("click",a),s}function oe(){let e=l("dialog","");e.id="pm-view";let i=l("span","");i.id="pm-title",e.setAttribute("aria-labelledby",i.id);let a=l("div","pm-scroll"),s=l("div","pm-tools"),g=L("Close image","\xD7",()=>e.close());g.classList.add("pm-close");let r,p,v;function c(b,m){if(!r?.naturalWidth||!e.open)return;let x=a.clientWidth,w=a.clientHeight,A=r.naturalWidth/r.naturalHeight,S=Math.min(x,w*A),n=Math.max(S*1.6,Math.min(r.naturalWidth,Math.max(x*3.3,Math.min(2400,x*A*1.45))));r.style.width=(b?n:S)+"px",p=b,m&&(v=m),u.textContent=b?"Fit":"Zoom in",a.scrollTo(b?v[0]*r.width-x/2:0,b?v[1]*r.height-w/2:0)}let u=L("Toggle image size","Fit",()=>c(!p));s.append(i,u,g),e.append(s,a),e.addEventListener("close",()=>{a.replaceChildren(),r=null});function R(b,m,x){e.isConnected||document.body.append(e),i.textContent=m,r=l("img","pm-photo"),r.alt=b.alt||m,r.onload=()=>c(!0,x),r.onclick=w=>c(!p,[w.offsetX/r.width,w.offsetY/r.height]),a.replaceChildren(r),e.showModal(),r.src=b.src}return{open:R,remove(){e.open&&e.close(),e.remove()}}}var Q=[0,0,100,100],ie=matchMedia("(prefers-reduced-motion: reduce)");function re(e){let i=e.style.aspectRatio.replace("auto","").split("/").map(Number);return i[0]/i[1]||e.getAttribute("width")/e.getAttribute("height")||e.naturalWidth/e.naturalHeight||1}function se(e,i,a,s){let{label:g,panels:r,pan:p,focus:v,width:c,tabs:u,start:R=0}=i,b=e.closest("a,button")||e,m=l("div","pm pm-"+s+(i.extra?" pm-"+i.extra:""));m.setAttribute("role","group"),m.setAttribute("aria-label",g);let x=l("div","pm-original");b.before(m),m.append(x),x.append(b);let w,A=()=>{w?.disconnect(),m.replaceWith(b)};function S(t,d,y=Q,j=g){let k=d.getBoundingClientRect(),B=t.detail?(t.clientX-k.left)/k.width:.5,z=t.detail?(t.clientY-k.top)/k.height:.5;a.open(e,j,[(y[0]+y[2]*B)/100,(y[1]+y[3]*z)/100])}if(!v&&(p||r))x.className="pm-source-hidden";else if(b===e){let t=L("Enlarge "+g,null,d=>S(d,e));t.classList.add("pm-icon"),t.setAttribute("aria-haspopup","dialog"),t.innerHTML='<span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="10" cy="10" r="6.6"/><path d="M10 6.5v7M6.5 10h7M15 15l6 6"/></svg></span>',x.append(t)}if(!p&&!r)return A;let n=l("div","pm-rail");i.stack?n.classList.add("pm-stack"):p?n.classList.add("pm-wide"):c?n.classList.add("pm-cards"):n.classList.add("pm-full"),u&&n.classList.add("pm-detail"),n.style.setProperty("--item",p?p*100+"%":c||"100%");let P=v&&l("span","pm-rect");P&&x.append(P);let W=i.rows||r||[[...Q,g]],U=i.rows?l("div","pm-pair"):n;i.rows&&n.append(U);let I=W.map((t,d)=>{let[y,j,k,B,z]=t,h=L("Enlarge "+z,null,T=>S(T,h,t,z));h.classList.add("pm-slide"),h.setAttribute("aria-haspopup","dialog");let f=l("img","pm-photo"),N=T=>{h.style.aspectRatio=String(T*k/B),t[5]&&(h.style.maxWidth=t[5])};return N(re(e)),f.onload=()=>{if(N(f.naturalWidth/f.naturalHeight),d===R&&W.length>1)for(let T of n.querySelectorAll("img"))T.loading="eager"},f.alt="",f.loading="lazy",f.decoding="async",f.draggable=!1,f.src=e.src,f.style.width=1e4/k+"%",f.style.transform="translate("+-y+"%,"+-j+"%)",h.append(f),U.append(h),h});if(i.stack)return m.append(n),A;let E=R,C=l("div",u?"pm-tabs":"pm-bar"),q=l("span","pm-name"),O=l("span","pm-index"),_=l("div","pm-meter"),D=l("span","");_.append(D);let X=L("Previous detail","\u2190",()=>K(-1)),V=L("Next detail","\u2192",()=>K(1)),Y=u?W.map((t,d)=>L(t[4],t[4],()=>J(d,!0))):[];u?C.append(...Y):(C.append(q,X,O,V),p||q.setAttribute("aria-live","polite")),p?m.append(n,_,C):v?m.append(C,n):m.append(n,C);function Z(t){E=t;let[d,y,j,k,B]=W[t];if(P){let[z,h,f,N]=i.frame||Q;Object.assign(P.style,{left:(d-z)*100/f+"%",top:(y-h)*100/N+"%",width:j*100/f+"%",height:k*100/N+"%"})}I.forEach((z,h)=>{z.setAttribute("aria-current",String(h===t)),z.tabIndex=t===h?0:-1,u&&Y[h].setAttribute("aria-pressed",String(h===t))}),q.textContent=B,O.textContent=t+1+" / "+W.length,X.disabled=t===0,V.disabled=t===W.length-1}let F=t=>I[t].offsetLeft+(I[t].offsetWidth-n.clientWidth)/2;function J(t,d){t<0||t>=W.length||(Z(t),n.scrollTo({left:F(t),behavior:d&&!ie.matches?"smooth":"instant"}))}function K(t){p?n.scrollBy({left:t*.82*n.clientWidth,behavior:ie.matches?"instant":"smooth"}):J(E+t,!0)}function $(){let t=n.clientWidth;if(!t)return;let d=Math.max(0,Math.min(n.scrollLeft,n.scrollWidth-t));if(p){X.disabled=d<1,V.disabled=d>=n.scrollWidth-t-1,D.style.width=100*t/n.scrollWidth+"%",D.style.transform="translateX("+100*d/t+"%)";return}let y=Math.max(0,Math.min(I.length-1,Math.round((d-F(0))/(F(1)-F(0)))));y!==E&&Z(y)}p?(q.textContent="Swipe to explore",O.remove()):Z(R),n.addEventListener("scroll",$,{passive:!0}),m.addEventListener("keydown",t=>{t.key!=="ArrowLeft"&&t.key!=="ArrowRight"||(t.preventDefault(),K(t.key==="ArrowLeft"?-1:1),u&&C.contains(t.target)&&Y[E].focus({preventScroll:!0}))});let ee=!0;return w=new ResizeObserver(()=>{if(!(!n.clientWidth||!m.isConnected)){if(!p)return J(E,!1);ee&&i.position&&(n.scrollLeft=(n.scrollWidth-n.clientWidth)*i.position),ee=!1,$()}}),w.observe(n),A}function M(e,i){let a=[];for(let c of Array.from(document.images)){if(c.closest("dialog, nav, header, footer, .project-pager"))continue;let u=i(c.src.split("/").pop().split(".")[0],c);u&&a.push([c,u])}if(!a.length)return;let s=matchMedia("(max-width: 700px) and (orientation: portrait)"),g=oe(),r=l("style","",te),p=[];function v(){if(!s.matches){p.forEach(c=>c()),p=[],g.remove(),r.remove();return}document.head.append(r);for(let[c,u]of a)p.push(se(c,u,g,e))}s.addEventListener("change",v),v()}var H=(e,i,a)=>({label:e,panels:i,width:a}),o=(e,i,a)=>({label:e,pan:i,extra:a}),G=(e,i,a,s=0)=>({label:e,panels:i,frame:a,start:s,focus:!0,tabs:!0}),ne=(e,i,a)=>H(e,i.map((s,g)=>[g*16.827,0,15.85,a[g],s]),"min(70%, 216px)"),pe={"learning-media":o("Learning activities",2.2,"inset"),"object-sketch":o("Object sketches",2.15),"inquiry-sketch":o("Inquiry sketches",1.65),"lens-journey":ne("Magic Lens",["Discovery","Identification","Seasons","Relationships","Capture","Gallery"],[79,100,93,57.6,64.8,64.8]),"garden-journey":ne("Magic Garden",["Collection","New garden","Planting","Interaction","Exchange","Profile"],[76,70,70,92,84.5,100]),"visual-system":o("Color, typography and icons",2.35),gardens:{label:"Magic Gardens",stack:!0,panels:[[0,0,30.6,100,"My gardens","min(68%, 228px)"],[33.7,0,66.3,46.1,"Arrange a garden"],[33.7,50.6,66.3,46.1,"Object tray"]]},gallery:H("Magic Lens",[[0,0,31.3,100,"Pine tree"],[34.35,0,31.3,100,"Squirrel"],[68.7,0,31.3,100,"My gallery"]],"min(75%, 268px)"),achievements:{label:"Achievements",stack:!0,panels:[[0,0,30.6,100,"Achievements","min(68%, 228px)"],[33.7,0,66.3,46.1,"New relationship"]]}},le={"013":{...o("Daily downloads",2.4),position:.68},"025":{label:"Interview notes"},"031":o("Affinity diagram",3.45),"037":o("Listener journey",2.6),"043":o("Brainstorming map",3.1),"054":o("Meeting summary",1.85),"057":H("Wireframes",[[5,5,46,47,"Explore"],[51,5,46,50,"Conversation"],[0,52,43,47,"Room controls"],[42,55,57,45,"Saved content"]]),"081":{label:"Replay design 1"},"084":{label:"Replay design 2"},"087":{label:"Replay design 3"}},me={105:o("Business goals",2.1),113:{label:"Visual references"},125:H("Typography",[[0,0,49.9,100,"Web"],[50,0,50,100,"Mobile"]]),137:o("Mobile headers",2),142:o("Navigation bars",1.8),157:o("Web navigation",1.65),169:o("Search fields",2.35),229:o("Card layouts",1.8),232:o("Card layouts",1.8),251:o("Registration progress",2.15),256:o("Registration progress",2.15),261:H("Music player",[[2,3,42,94,"Compact players"],[44,3,55,94,"Expanded player"]])},de={brands:G("Brand rankings",[[21,19,22.2,29,"Brands"],[43.3,19,27.4,29,"Views"],[72,19,26,29,"Accounts"]],[19.79,9.26,79.17,79.01]),home:G("Top video formats",[[21.6,14.3,24,17,"Format 1"],[45.7,14.3,23.2,17,"Format 2"],[72,11.4,25.8,20.8,"Pain points"]],[19.79,5.23,79.17,44.66]),group:G("Shared side panel",[[80.5,8.15,19.5,15.63,"Selection"],[80.5,22.45,19.5,15.63,"Tags"],[80.5,47.23,19.5,15.63,"Actions"]],[3.75,6.93,96.18,56.12],1),dropdown:G("Report metrics",[[29.8,19.8,17.4,16,"Search"],[29.8,35.8,17.4,16,"Metrics"],[29.8,47.8,17.4,16,"More metrics"]],[20.7,13.81,46.67,46.67])},ce={growth:o("Water hyacinth growth",1.8),chain:o("Global supply chain",2.6),routes:o("Route sketches",2.25),loop:o("Board and legend",2),branches:o("Branching paths",1.5)};M("dyna",e=>pe[e.replace(/^dynalens-/,"")]);M("vizzy",(e,i)=>i.closest(".shot.crop")?de[e.replace(/^vizzy-/,"")]:null);M("3bx",(e,i)=>{if(!e.startsWith("3bx-"))return;let a=Number(e.split("-")[1]);return me[a]||(a>=131&&a<=296?{label:i.alt||"Component sheet"}:null)});M("club",e=>e.startsWith("clubhouse-")&&le[e.split("-")[1]]);M("hy",e=>e.startsWith("hy-")&&ce[e.slice(3)]);M("hive",e=>e==="hiveai-research"&&o("Research notes",1.9));M("heart",(e,i)=>e==="heartie-crew"&&i.closest(".identity")&&o("Heartie characters",2.35));})();
