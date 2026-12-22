/* ===== FINALE · SIBLINGS (Kiran & Sowmya) =====
   A self-contained extension of the ending. It only ADDS beats; every original beat still plays.
   It is called from five small hook lines in <script id="finale"> (each tagged with the marker SIBLINGS and a hook number).
   If this whole block is deleted, those hooks do nothing and the original ending plays unchanged.
   Hooks: decorate(fig,who) · atTheStones(X,kir,sow) · tenthSeen(X,ctx) · shareTheSweet(X,ctx)
   X = the finale's own helpers (put, mv, capSet, capOff, sleep, spk, th, pl, FIN, ...). */
(()=>{
/* Sowmya's cloth doll, held upside down by one foot (the Diwali 1994 photograph), drawn in the figures' own flat silhouette */
const DOLL='<g class="sib-doll" transform="rotate(14 34 136)" fill="#070504"><rect x="31.2" y="135" width="2.2" height="11"/><rect x="35" y="135" width="2.2" height="11"/><path d="M27 145H41.5L37 161H32Z"/><circle cx="34.5" cy="166" r="4.7"/></g>';
const chime=()=>{try{tone(1480,.6,.02);setTimeout(()=>{try{tone(1110,.9,.015)}catch(e){}},220)}catch(e){}};
/* one caption: show, hold, hide, breathe */
const say=async(X,h,hold,gap)=>{X.capSet(h,'r');await X.sleep(hold);X.capOff();await X.sleep(gap==null?700:gap)};
window.FINALE_SIBLINGS={
 decorate(f,who){if(who!='s')return;const s=f.querySelector('svg');if(s&&!s.querySelector('.sib-doll'))s.insertAdjacentHTML('beforeend',DOLL)},
 /* courtyard, after "Nobody has called me that in thirty years." The two kneel at the open stone; a lamp is lit. */
 async atTheStones(X,kir,sow){
  X.FIN.at='stones';
  await X.mv(sow,50.6,97,41,1400);                       /* the reunion leaves them overlapping; give each their own shape */
  const lamp=X.put('sib-lamp art','left:34.5%;top:95%','<img alt="" src="'+ART43.diya.src+'">');void lamp.offsetWidth;lamp.classList.add('on');chime();
  kir.style.left='42%';sow.style.left='52.5%';window.__kneel(kir,'k',1);window.__kneel(sow,'s',1);
  await X.sleep(2600);
  await say(X,X.spk('I drew her under these stones, Anna.','Sowmya, to Kiran'),3800);
  await say(X,X.spk('I was five. I thought that was only where she lived.','Sowmya, to Kiran'),4800);
  await say(X,X.spk('You called her akka when none of us would.','Kiran, to Sowmya'),4400,2200);
  await say(X,X.th('Five years old, and braver than the rest of us.'),4800,900);
  window.__kneel(kir,'k',0);window.__kneel(sow,'s',0);kir.style.left='43.6%';sow.style.left='50.6%';await X.sleep(1800)},
 /* kitchen, when the tenth plate has appeared and before the sweet */
 async tenthSeen(X){
  X.FIN.at='slate';
  await say(X,X.spk('On my slate I drew ten of us.','Sowmya, to Kiran'),3600);
  await say(X,X.spk('Somebody rubbed the last one out.','Sowmya, to Kiran'),3800,1200);
  await say(X,X.th('For thirty years I counted nine. Kaveri akka was the tenth.'),5600,900)},
 /* kitchen, after "You remembered." One plate is still empty; a tap (or nine seconds) gives it half the sweet. */
 async shareTheSweet(X,c){
  X.FIN.at='share';
  await say(X,X.spk('Anna. One plate has nothing on it.','Sowmya, to Kiran'),3800,500);
  const tap=X.put('sib-tap','left:90.5%;top:93%');
  await new Promise(r=>{tap.onclick=e=>{e.stopPropagation();r()};setTimeout(r,9000)});
  tap.remove();
  c.sweet.classList.add('sib-half');
  const half=X.el('div','f-sweet sib-half');c.tenth.append(half);void half.offsetWidth;half.classList.add('on');chime();
  X.FIN.at='shared';await X.sleep(3200);
  await say(X,X.spk('Half for Kaveri akka.','Sowmya, to Kiran'),3800,2800)}
};
})();
