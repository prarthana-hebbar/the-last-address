/* ===== deeper scrubbing for all cleanable surfaces, with a look, feel and sound per material.
   Same id, S.clean, finish() and TOTAL as before. To undo, delete this block. ===== */
(()=>{
/* surfaces */
Object.values(SC).forEach(sc=>sc.hs.forEach(h=>{if(h.t=='clean')h.pro=1}));
/* stop two neighbouring hotspots covering part of a table */
Object.assign(SC.bedroom.hs.find(h=>h.id=='b_tr'),{x:15.8,w:12.1});
SC.hall.hs.find(h=>h.l=='Look at the settee').h=9.4;
/* a/b: dust centre and edge; s: speck colours; k: strength per rub; f,v: rubbing sound; word: progress label */
const MAT={
 dust:{a:'128,112,86,.78',b:'128,112,86,.3',s:['215,200,165,.34','60,48,32,.3'],k:.16,f:2200,v:.12,word:'clean'},
 glass:{a:'150,156,140,.72',b:'104,98,78,.5',s:['205,210,195,.22','70,62,44,.28'],k:.14,f:3800,v:.08,word:'clear',drips:1},
 soot:{a:'18,14,12,.86',b:'30,22,16,.45',s:['90,80,70,.35','0,0,0,.45'],k:.12,f:1200,v:.13,word:'clean'},
 tarnish:{a:'52,62,42,.82',b:'58,40,22,.5',s:['84,128,100,.45','36,22,10,.45'],k:.13,f:3100,v:.11,word:'polished'},
 moss:{a:'58,84,36,.85',b:'48,68,30,.45',s:['120,150,60,.6','28,46,18,.55'],k:.11,f:750,v:.16,word:'scrubbed'}};
const mat=h=>MAT[h.id=='c_stones'?'moss':h.id=='k_hearth'?'soot':h.id=='k_brass'?'tarnish':/_win$/.test(h.id)&&h.id!='a_win'?'glass':'dust'];
const cloth=el('div','sccloth');document.body.append(cloth);
const hideCloth=()=>{cloth.style.display='none'};
function moveCloth(r,e){if(S.tool!=r._h.tool||S.clean[r._h.id]||(r._h.gate&&!r._h.gate()))return hideCloth();
 const touch=e.pointerType=='touch';cloth.textContent=ITEMS[r._h.tool].ic;r.style.cursor='none';cloth.style.display='block';
 cloth.style.left=e.clientX+'px';cloth.style.top=(e.clientY-(touch?46:0))+'px';
 cloth.style.rotate=P.rm||!r._on?'0deg':(Math.sin(e.clientX/18)*14)+'deg'}
function dirt(c,t){const x=c.getContext('2d'),W=c.width,H=c.height;x.save();x.scale(W/96,H/96);
 const g=x.createRadialGradient(48,48,6,48,48,54);g.addColorStop(0,`rgba(${t.a})`);g.addColorStop(1,`rgba(${t.b})`);x.fillStyle=g;x.fillRect(0,0,96,96);x.restore();
 for(let k=0;k<900;k++){x.fillStyle=`rgba(${t.s[k%2]})`;x.fillRect(Math.random()*W,Math.random()*H,1+Math.random()*3,1+Math.random()*2)}
 if(t.drips)for(let k=0;k<22;k++){x.fillStyle=`rgba(${t.s[k%2]})`;x.fillRect(Math.random()*W,Math.random()*H*.7,1+Math.random()*2,H*(.1+Math.random()*.3))}}
/* share of the dust actually removed, counted inside the visible oval only */
function measure(r){const m=r._m,W=m.width,H=m.height,a=m.getContext('2d').getImageData(0,0,W,H).data;let sum=0,n=0;
 for(let y=1;y<H;y+=3)for(let x=1;x<W;x+=3){const u=x/W*2-1,v=y/H*2-1;if(u*u+v*v>.72)continue;sum+=Math.min(1,a[(y*W+x)*4+3]/204);n++}
 return sum/n}
function show(r){const s=measure(r),p=Math.min(99,Math.floor(s/.85*100));if(r._lb){r._lb.textContent=p+'% '+mat(r._h).word;r._lb.style.display=p?'block':'none'}return s}
const _mk=window.mkRegion;
window.mkRegion=function(sid,h){
 if(!h.pro||S.clean[h.id])return _mk(sid,h);
 const saved=S.part[h.id];delete S.part[h.id];const r=_mk(sid,h);if(saved)S.part[h.id]=saved;
 const ratio=h.w*AR[sid]/h.h,W=Math.round(Math.sqrt(25000*ratio)),H=Math.round(W/ratio);
 [r._m,r._d].forEach(c=>{c.width=W;c.height=H});dirt(r._d,mat(h));
 let wait=2;if(saved){r._pending=saved;[[saved.m,r._m],[saved.d,r._d]].forEach(([u,c])=>{const im=new Image();im.onload=()=>{if(!--wait)r._pending=null;const q=c.getContext('2d');q.globalCompositeOperation='copy';q.drawImage(im,0,0,W,H);q.globalCompositeOperation='source-over';if(c==r._m){sync(r);show(r)}};im.src=u})}
 sync(r);
 r.addEventListener('pointermove',e=>moveCloth(r,e));
 r.addEventListener('pointerdown',e=>moveCloth(r,e));
 r.addEventListener('pointerleave',()=>{if(!r._on)hideCloth()});
 ['pointerup','pointercancel','lostpointercapture'].forEach(t=>r.addEventListener(t,e=>{if(r._pid!=null&&e.pointerId!=r._pid)return;r._pid=null;r._last=null;if(t!='pointerup'||e.pointerType!='mouse')hideCloth();if(!S.clean[h.id])sched()}));
 return r};
const _st=window.stroke;let puff=0;
window.stroke=function(r,e){
 if(!r._h.pro)return _st(r,e);
 if(S.clean[r._h.id])return;
 if(r._pid!=null&&e.pointerId!=r._pid)return;r._pid=e.pointerId;
 const b=r.getBoundingClientRect(),m=r._m,W=m.width,H=m.height,R=Math.min(Math.min(W,H)*.36,Math.sqrt(W*H)*.17),T=mat(r._h),
  x=(e.clientX-b.left)/b.width*W,y=(e.clientY-b.top)/b.height*H,
  from=r._last||[x,y],dist=Math.hypot(x-from[0],y-from[1]),step=R*.4;
 if(r._last&&dist<step)return;
 const n=r._last?Math.floor(dist/step):1,a=m.getContext('2d'),d=r._d.getContext('2d');
 let px=x,py=y;
 for(let i=1;i<=n;i++){const t=r._last?i*step/dist:1;px=from[0]+(x-from[0])*t;py=from[1]+(y-from[1])*t;
  [[a,'source-over'],[d,'destination-out']].forEach(([c,op])=>{const g=c.createRadialGradient(px,py,R*.3,px,py,R);g.addColorStop(0,`rgba(0,0,0,${T.k})`);g.addColorStop(1,'rgba(0,0,0,0)');c.globalCompositeOperation=op;c.fillStyle=g;c.beginPath();c.arc(px,py,R,0,7);c.fill();c.globalCompositeOperation='source-over'})}
 r._last=[px,py];
 const now=Date.now();
 if(now-lw>140){burst(T.f,.1,T.v);lw=now}
 if(now-puff>110&&!P.rm&&T==MAT.dust){puff=now;const s=$('#stage').getBoundingClientRect();fxAt('pf',(e.clientX-s.left)/s.width*100,(e.clientY-s.top)/s.height*100,1,16)}
 if(!r._q)r._q=requestAnimationFrame(()=>{sync(r);if(!S.clean[r._h.id]&&show(r)>=.85){if(r._lb)r._lb.remove();hideCloth();r.style.cursor='';finish(r)}})};
/* a full bag can cover surfaces on phones: while there is something to clean, show only the held tool (tap it to put it away) */
wrap('hud',()=>{const dirty=S.cur&&SC[S.cur].hs.some(h=>h.t=='clean'&&h.tool==S.tool&&!S.clean[h.id]&&(!h.gate||h.gate()));
 document.body.classList.toggle('scrubbing',!!dirty);document.body.classList.toggle('bag-r',!!dirty&&S.cur=='kitchen'&&!S.clean.k_brass)});
wrap('render',id=>{hideCloth();const st=$('#stage');
 st.querySelectorAll('.rg').forEach(r=>{const h=r._h;if(!h.pro||S.clean[h.id])return;
  const l=el('div','scpct');l.style.cssText=`left:${h.x+h.w/2}%;top:${h.y}%;display:none`;st.append(l);r._lb=l;if(S.part[h.id])show(r)})});
/* don't overwrite saved dirt while it is still loading */
const _sp=window.saveP;window.saveP=function(){_sp();document.querySelectorAll('.rg').forEach(r=>{if(r._pending&&!S.clean[r._h.id])S.part[r._h.id]=r._pending})};
/* if the page closed (or the finale failed) after the stones were cleaned and before the ending completed, show that same sequence on Continue.
   S.finRun is set when the finale starts and cleared only when it completes. */
const cut=s=>!s.fin&&!!(s.finRun||((s.dark||s.clean.c_stones)&&!s.ended));
let resume=!!(window.__saved&&cut(window.__saved.s));
wrap('render',()=>{if(!resume)return;resume=false;setTimeout(()=>{if(cut(S)){S.dark=0;dark()}},1500)});
})();
