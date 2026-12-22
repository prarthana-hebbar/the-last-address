/* ===== FINAL SEQUENCE: Sowmya, the memories, the name, the hearth. Replaces end(). To undo: delete this block. ===== */
(()=>{
const FIN={run:0,at:'',pending:0,fails:0};window.FIN=FIN;
/* Kiran already has an entry in the family roster (FAM.kiran, one of the nine). The reveal rewrites that single entry in his own voice;
   it never adds a tenth person and never touches the discovery count (see famN). */
const KIRAN1=['Kiran · son, 11 in 1996 · me','Cricket-mad. I broke more window panes than anyone and carved my initials on the balcony rail. I promised Sowmya a sweet.'];
const showKiran=()=>{FAM.kiran=KIRAN1};
wrap('__boot',()=>{if(S.fin)showKiran()});
/* Kiran's childhood, in his own first person (the same facts as the rooms' own text, now remembered rather than observed) */
const MEM=[
['stairs','Under my fingers: \"K.V. 95\", cut with a penknife, and a notch I swore was a cricket stump. The wood is worn smooth where children once ran their hands along it.'],
['courtyard','Rainwater drips into the stone basin the way it did every monsoon. I sailed paper boats here until Ajji scolded me for wasting Appa\'s exam papers.'],
['kbed','\"K.V.\" cut deep with a compass point. Lower down, at the height of a five-year-old, a careful \"S\". I let her have one.'],
['bedroom','Sowmya hid in the almirah and would not come out until I promised her a sweet.']];
const FIG='<svg viewBox="0 0 120 300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><g fill="#070504"><ellipse cx="58" cy="32" rx="12" ry="15"/><circle cx="67" cy="24" r="6"/><path d="M52 44C46 52 36 56 34 70L30 128C29 137 37 139 39 130L43 94L45 152C41 205 35 252 32 296L90 296C87 252 81 205 77 152L82 100C85 84 80 66 70 58C66 52 64 50 62 44Z"/></g><path d="M63 54C79 64 90 94 86 152L78 152C80 102 72 78 61 66Z" fill="#150f0b"/></svg>';
const FIGK='<svg viewBox="0 0 120 300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><g fill="#070504"><ellipse cx="60" cy="30" rx="12.5" ry="15"/><rect x="54" y="41" width="12" height="10" rx="3"/><path d="M48 48C36 51 29 58 28 74L25 132C24 141 34 143 36 134L40 96L40 152L82 152L82 96L86 134C88 143 97 141 96 132L93 74C92 58 84 51 72 48C68 52 52 52 48 48Z"/><path d="M40 148L60 148L58 296L38 296Z"/><path d="M62 148L82 148L84 296L64 296Z"/><rect x="82" y="116" width="25" height="35" rx="5"/><path d="M74 52C84 78 96 100 100 118L95 119C90 100 80 80 70 58Z"/></g><path d="M80 58C90 68 94 100 92 150L86 150C87 104 84 78 78 64Z" fill="#150f0b"/></svg>';
const root=el('div');root.id='fin';root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-label','The ending');
root.innerHTML='<div id="fin-frame"></div><div id="fin-mem"><div class="fm-fr"><div class="fm-i"></div><div class="fm-i"></div></div><div class="fm-t"></div></div><div id="fin-black"></div><div id="fin-cap" aria-live="polite"></div><div id="fin-toast" aria-live="polite"></div><div id="fin-card"><p></p><p></p></div>';
document.body.append(root);
const frame=$('#fin-frame'),cap=$('#fin-cap'),toast=$('#fin-toast'),blk=$('#fin-black');
const post=el('div');post.id='fin-post';post.setAttribute('role','dialog');post.setAttribute('aria-label','After the ending');
post.innerHTML='<div class="fp-v fp-ask"><div class="fp-card"><p>Nine people lived here.</p><p>Ten plates were set.</p></div><h2 class="fp-q">Still wanna explore around?</h2><div class="fp-row"><button class="tt-btn" type="button" data-p="yes">Yes, let me explore</button><button class="tt-btn" type="button" data-p="no">No, I’m done</button></div></div><div class="fp-v fp-bye"><div class="lg cr-logo cr-end" role="img" aria-label="The Last Address"></div><p>Thank you for stepping inside.</p><div class="fp-row"><button class="tt-btn" type="button" data-p="cred">Credits</button><button class="tt-btn" type="button" data-p="back">Back to the ending</button></div></div>';
root.append(post);
let skipFn=null;
root.addEventListener('click',()=>{if(skipFn)skipFn()});
const sleep=ms=>new Promise(res=>{const t0=performance.now();let done=0;const fin=()=>{if(done)return;done=1;clearTimeout(tm);if(skipFn===sk)skipFn=null;res()};const tm=setTimeout(fin,ms);const sk=()=>{if(performance.now()-t0>800)fin()};skipFn=sk});
/* audio (all guarded: the sequence runs fine silent) */
function bf(){if(!AC||!M)return null;if(!BUS.f){const g=AC.createGain();g.gain.value=1;g.connect(M);BUS.f=g}return BUS.f}
function duck(){try{if(AC&&BUS.mu)BUS.mu.gain.setTargetAtTime(0,AC.currentTime,1.3)}catch(e){}}
function rainOn(){try{if(!AC||!BUS.a||!bf())return;ld('rain').then(b=>{if(!b||!FIN.run||FIN.rain)return;const s=AC.createBufferSource(),g=AC.createGain();s.buffer=b;s.loop=true;s.loopStart=.05;s.loopEnd=b.duration-.05;g.gain.value=0;s.connect(g);g.connect(BUS.f);s.start(0,.05);g.gain.setTargetAtTime(1.3,AC.currentTime,2);FIN.rain={s,g}})}catch(e){}}
function rainOff(){try{const r=FIN.rain;FIN.rain=null;if(!r)return;r.g.gain.setTargetAtTime(0,AC.currentTime,1.5);setTimeout(()=>{try{r.s.stop()}catch(e){}},7000)}catch(e){}}
const pl=(k,v,b)=>{try{if(b=='f')bf();play(k,v,b)}catch(e){}};
/* stage frame: overlay coordinates are percentages of the room image */
function fit(){const b=document.body,st=$('#stage');b.classList.remove('fin-fit');let r=st.getBoundingClientRect();if(r.width>innerWidth+2){b.classList.add('fin-fit');$('#view').scrollLeft=0;r=st.getBoundingClientRect()}Object.assign(frame.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'})}
addEventListener('resize',()=>{if(FIN.run)fit()});
const put=(c,css,html)=>{const e=el('div',c);if(css)e.style.cssText=css;if(html)e.innerHTML=html;frame.append(e);return e};
/* k = Kiran (the returning man), s = Sowmya (his younger sister) */
const fig=(x,y,h,w)=>{const sil=w=='k'?FIGK:FIG,A=window.FINALE_ART&&FINALE_ART[w=='k'?'k':'s'];
 /* illustrated art when present (id="finale-art"); otherwise, or if the image fails to load, the original silhouette */
 const f=put('f-fig '+(w=='k'?'k':'s')+(A?' art':''),'left:'+x+'%;top:'+y+'%;height:'+h+'%'+(A?';aspect-ratio:'+A.ar:''),A?'<img alt="" draggable="false" src="'+A.src+'">'+(A.vb?'<svg class="art-ov" viewBox="'+A.vb+'" aria-hidden="true"></svg>':''):sil);
 if(A){const im=f.querySelector('img');im.onerror=()=>{f.classList.remove('art');f.style.aspectRatio='';f.innerHTML=sil;try{window.FINALE_SIBLINGS&&FINALE_SIBLINGS.decorate&&FINALE_SIBLINGS.decorate(f,w)}catch(e){}}}
 try{window.FINALE_SIBLINGS&&FINALE_SIBLINGS.decorate&&FINALE_SIBLINGS.decorate(f,w)}catch(e){}return f}; /*[SIBLINGS] hook 1/5*/
async function mv(f,x,y,h,ms){const set=()=>{f.style.left=x+'%';f.style.top=y+'%';f.style.height=h+'%'},base='opacity 3s,transform 1.6s';
 if(P.rm||!ms){f.style.transition=base;set();return}
 f.style.transition=`left ${ms}ms ease-in-out,top ${ms}ms ease-in-out,height ${ms}ms ease-in-out,${base}`;set();await sleep(ms);f.style.transition=base;set()}
function capSet(h,c){cap.className=c||'';cap.innerHTML=h;void cap.offsetWidth;cap.classList.add('on')}
const capOff=()=>cap.classList.remove('on');
async function line(h,hold,c){capSet(h,c);await sleep(hold);capOff();await sleep(900)}
/* nar: the film's own narration. spk: a spoken line, always labelled "speaker, to recipient". th: Kiran's unspoken thought. wr: a line written in the journal. */
const nar=t=>'<p>'+esc(t)+'</p>',
 spk=(t,who,gloss)=>'<p class="fsp">'+esc(t)+'</p>'+(who?'<small>'+esc(who)+'</small>':'')+(gloss?'<small class="fgl">'+esc(gloss)+'</small>':''),
 th=t=>'<p class="fth">'+esc(t)+'</p><small>Kiran, to himself</small>',
 wr=(t,who)=>'<p class="fsp fwr">'+esc(t)+'</p>'+(who?'<small>'+esc(who)+'</small>':'');
/*[SIBLINGS] hook 2/5: helpers handed to <script id="finale-siblings">; a failing or missing extension is skipped, never fatal */
const X={FIN,put,mv,capSet,capOff,sleep,spk,th,nar,wr,pl,el,line};
const FX=async(n,...a)=>{try{const f=window.FINALE_SIBLINGS&&FINALE_SIBLINGS[n];if(f)await f(X,...a)}catch(e){console.warn('siblings hook '+n+' skipped',e)}};
function rainLow(){try{const r=FIN.rain;if(r&&AC)r.g.gain.setTargetAtTime(.5,AC.currentTime,2)}catch(e){}}
async function black(on,ms){blk.style.transitionDuration=(ms||0)+'ms';void blk.offsetWidth;blk.style.opacity=on?1:0;if(ms)await sleep(ms)}
/* ---- scene 1-4: courtyard ----
   Cast: Kiran (the returning man), Sowmya (his younger sister, who calls him "Anna"), Kaveri (the hidden elder sister, under the stones; she is spoken to, never seen).
   Every line is labelled with who says it and to whom. */
async function courtyard(){
 FIN.at='silence';duck();rainOn();
 put('f-gap');const door=put('f-door');
 await sleep(4000);
 await line(nar('Rain on the stones. Nothing else.'),3200);
 FIN.at='door';pl('door',.9);door.classList.add('on');
 await line(nar('Far away, the front door.'),3000);
 FIN.at='steps';pl('steps',.8);
 await line(nar('Footsteps. Unhurried. They know the way.'),3300);
 await line(nar('They stop.'),2300);
 FIN.at='entrance';
 const kir=fig(70.8,66.5,15,'k');void kir.offsetWidth;kir.classList.add('on');await sleep(3400);
 kir.classList.add('walk');pl('steps',.7);setTimeout(()=>{if(FIN.run)pl('steps',.7)},4200);
 await mv(kir,40,97,44,9000);kir.classList.remove('walk');
 FIN.at='kneel';window.__kneel(kir,'k',1);await sleep(2000);
 capSet(spk('Kaveri akka.','Kiran, to Kaveri'),'r');await sleep(3800);capOff();await sleep(2400);
 window.__kneel(kir,'k',0);await sleep(1800);
 /* a second silhouette comes down from the foot of the stairs: Sowmya, who has been waiting in the house */
 FIN.at='anna';
 const sow=fig(36.4,69.5,12.5,'s');void sow.offsetWidth;sow.classList.add('on');await sleep(2800);
 capSet(spk('Anna.','Sowmya, to Kiran','\u201cAnna\u201d means elder brother'),'r');await sleep(3600);capOff();await sleep(500);
 FIN.at='reunion';
 sow.classList.add('walk');pl('steps',.5);await mv(sow,47.4,97,41,5600);sow.classList.remove('walk');
 await mv(kir,43.6,97,44,1800);
 await sleep(1400);
 await line(th('Nobody has called me that in thirty years.'),4300,'r');
 await FX('atTheStones',kir,sow); /*[SIBLINGS] hook 3/5*/
 return [kir,sow]}
/* ---- scene 5: the memories (the game's own text; only the pronouns change) ---- */
async function memories(){
 FIN.at='memories';const m=$('#fin-mem'),im=m.querySelectorAll('.fm-i'),tx=m.querySelector('.fm-t');
 m.classList.add('on');await sleep(1500);let k=0;
 for(const [room,text] of MEM){const a=im[k%2],b=im[(k+1)%2];k++;a.style.backgroundImage='url('+IMG[room]+')';a.style.opacity=1;b.style.opacity=0;tx.textContent=text;tx.classList.add('on');FIN.at='mem'+k;await sleep(5800);tx.classList.remove('on');await sleep(1000)}
 im.forEach(i=>i.style.opacity=0);await sleep(3200);
 FIN.at='black';m.classList.remove('on');await sleep(1700)}
/* ---- scene 6: the name ---- */
async function theName(){
 FIN.at='kiran';
 /* the same moment as the caption: Kiran's EXISTING roster entry (already one of the nine) is rewritten in his own voice.
    S.fam.kiran is only ever set to 1, so he is never duplicated and the discovery count only changes if he had not been found yet. */
 S.fam.kiran=1;showKiran();$('#dot').style.display='block';
 capSet(wr('Kiran','Journal \u00b7 in my own words now'),'r');toast.textContent='✎ Journal updated: Kiran';toast.classList.add('on');setTimeout(()=>toast.classList.remove('on'),600);pl('mbox',.6,'f');
 await sleep(6400);capOff();await sleep(1100)}
/* ---- scene 7: the kitchen ---- */
async function kitchen(){
 FIN.at='kitchen';await black(1,1700);rainLow();
 S.hist.push(S.cur);render('kitchen');fit();frame.innerHTML='';frame.classList.remove('lit');
 put('f-warm');put('f-fire');const kir=fig(29,99,46,'k'),sow=fig(38.5,99,41,'s');
 /* nine plates = the nine people of the roster, in roster order; the tenth is kept apart and belongs to no one on the roster */
 const owners=Object.keys(FAM),plates=owners.map((k,i)=>{const p=put('f-plate','left:'+(45+i*4.4)+'%;top:90%');p.dataset.owner=k;return p});
 const tenth=put('f-plate t','left:90.5%;top:93%');tenth.dataset.owner='none';
 /* the sweet belongs to Sowmya's plate and only hers */
 const sowP=plates[owners.indexOf('chinnu')];sowP.classList.add('mine');
 const sweet=el('div','f-sweet');sowP.append(sweet);
 await black(0,1900);kir.classList.add('on');sow.classList.add('on');await sleep(1500);
 capSet(spk('Ajji would have lit the fire by now.','Kiran, to Sowmya'),'r');await sleep(4600);capOff();await sleep(700);
 /* one tap lights it; if the player waits, it lights itself */
 FIN.at='hearth';const tap=put('f-tap');
 await new Promise(r=>{FIN.lit=r;tap.onclick=e=>{e.stopPropagation();r()};setTimeout(r,9000)});
 FIN.lit=null;tap.remove();frame.classList.add('lit');FIN.at='lit';
 const crack=FIN.crack=setInterval(()=>{try{if(AC&&BUS.s)burst(2400+Math.random()*1600,.06,.035,'highpass')}catch(e){}},520+Math.random()*300);
 await sleep(3800);
 FIN.at='plates';await sleep(1200);
 for(const p of plates){p.classList.add('on');try{tone(2300+Math.random()*500,.12,.02)}catch(e){}await sleep(520)}
 await sleep(900);
 FIN.at='count';
 for(let pass=0;pass<2;pass++){for(const p of plates){p.classList.add('hl');setTimeout(()=>p.classList.remove('hl'),260);await sleep(170)}await sleep(900)}
 /* ...and then, apart from the others, the tenth */
 await sleep(1200);
 FIN.at='tenth';tenth.classList.add('on');try{tone(1480,.6,.02);setTimeout(()=>tone(1110,.9,.015),220)}catch(e){}await sleep(4600);
 await FX('tenthSeen',{kir,sow,tenth}); /*[SIBLINGS] hook 4/5*/
 FIN.at='sweet';sweet.classList.add('on');await sleep(2600);
 capSet(spk('I promised you a sweet.','Kiran, to Sowmya'),'r');await sleep(3600);capOff();await sleep(900);
 capSet(spk('You remembered.','Sowmya, to Kiran'),'r');await sleep(3600);capOff();await sleep(2600);
 await FX('shareTheSweet',{kir,sow,sweet,tenth}); /*[SIBLINGS] hook 5/5*/
 clearInterval(crack)}
/* ---- scene 8: the card, then credits ---- */
async function card(){
 FIN.at='card';await black(1,1900);const ps=$('#fin-card').querySelectorAll('p');
 ps[0].textContent='Nine people lived here.';ps[1].textContent='Ten plates were set.';
 await sleep(900);ps[0].classList.add('on');await sleep(3400);ps[1].classList.add('on');await sleep(6200);
 ps.forEach(p=>p.classList.remove('on'));await sleep(2200)}
function tidy(){
 clearInterval(FIN.crack);FIN.lit=null;skipFn=null;
 $('#fin-card').querySelectorAll('p').forEach(p=>p.classList.remove('on'));
 $('#fin-mem').querySelectorAll('.fm-i').forEach(i=>i.style.opacity=0);$('#fin-mem .fm-t').classList.remove('on');
 rainOff();document.body.classList.remove('fin-on','fin-fit');$('#view').inert=false;
 root.classList.remove('on');frame.innerHTML='';frame.classList.remove('lit');
 $('#fin-black').style.opacity=0;$('#fin-mem').classList.remove('on');capOff();toast.classList.remove('on');
 try{avol()}catch(e){}
 noSave=FIN.prevNoSave||0;FIN.run=0;FIN.pending=0}
/* reached only when the whole sequence has played */
function done(){
 tidy();S.fin=1;S.ended=1;S.endNext=0;S.finRun=0;FIN.at='done';
 try{hud();setCl()}catch(e){}save()}
/* ---- after the card: "Still wanna explore around?" ----
   Shown only once the whole sequence has played and the ending is saved as complete. It never replays the ending and never resets progress. */
function markComplete(){noSave=FIN.prevNoSave||0;S.fin=1;S.ended=1;S.endNext=0;S.finRun=0;FIN.at='post';try{hud();setCl()}catch(e){}save()}
function closePost(){post.classList.remove('on','show','bye');document.body.classList.remove('fin-on','fin-post','fin-fit');$('#view').inert=false;root.classList.remove('on')}
let postBusy=0;
function postEnding(first){
 if(postBusy||!S.fin||(FIN.run&&!first))return Promise.resolve();postBusy=1;
 return new Promise(resolve=>{
  post.classList.remove('bye','show');post.querySelector('.fp-card').style.display=first?'none':'';
  if(!first){document.body.classList.add('fin-on');$('#view').inert=true;root.classList.add('on');blk.style.transition='none';blk.style.opacity=0;void blk.offsetWidth;blk.style.transition=''}
  document.body.classList.add('fin-post');post.classList.add('on');void post.offsetWidth;post.classList.add('show');
  const focus=()=>{const b=post.querySelector(post.classList.contains('bye')?'[data-p=back]':'[data-p=yes]');if(b)try{b.focus({preventScroll:true})}catch(e){}};setTimeout(focus,900);
  post.onclick=e=>{const t=e.target.closest('[data-p]');if(!t)return;e.stopPropagation();const a=t.dataset.p;
   if(a=='no'){post.classList.add('bye');setTimeout(focus,300);setTimeout(()=>{if(post.classList.contains('bye')){try{endCredits()}catch(x){console.warn(x)}}},700)}
   else if(a=='back'){post.classList.remove('bye');setTimeout(focus,100)}
   else if(a=='cred'){try{endCredits()}catch(x){console.warn(x)}}
   else if(a=='yes'){post.onclick=null;
    if(first){
     /* lay the Main hall under the black, then lift the black: the mansion is yours again */
     frame.innerHTML='';frame.classList.remove('lit');S.hist.push(S.cur);render('hall');
     blk.style.transitionDuration='1600ms';void blk.offsetWidth;blk.style.opacity=0;post.classList.remove('show');
     setTimeout(()=>{try{tidy()}catch(x){console.warn(x)}closePost();try{hud();setCl()}catch(x){}save();postBusy=0;
      setTimeout(()=>say('The house is yours to wander. The ending is kept in your Journal.',6000),300);resolve()},1700)}
    else{post.classList.remove('show');setTimeout(()=>{closePost();postBusy=0;resolve()},1700)}}}})}
window.postEnding=postEnding;
/* the finale stopped early: never mark it complete; undo what it changed so Continue can replay it */
function failed(was){
 try{tidy()}catch(e){console.warn(e);noSave=FIN.prevNoSave||0;FIN.run=0;document.body.classList.remove('fin-on','fin-fit');$('#view').inert=false;root.classList.remove('on')}
 FIN.at='failed';S.endNext=0;
 if(was.kiran===undefined)delete S.fam.kiran;else S.fam.kiran=was.kiran;
 FAM.kiran=was.entry;$('#dot').style.display=was.dot;
 try{if(was.cur)render(was.cur)}catch(e){console.warn(e)}
 S.cur=was.cur;S.hist=was.hist;S.vis=was.vis;
 try{hud();setCl()}catch(e){}save();
 /* offer a retry twice; after that, say plainly that Continue will play it next time (S.finRun stays set, so nothing is lost) */
 FIN.fails++;
 try{if(FIN.fails<=2){S.endNext=1;modal('<h2>The house holds its breath</h2><p>The ending would not play this time. Nothing has been lost.</p><button class="btn">Try again</button>')}
  else modal('<h2>The house holds its breath</h2><p>The ending would not play. Nothing has been lost: choose Continue the next time you come back and it will begin again.</p><button class="btn">Close</button>')}catch(e){console.warn(e)}}
async function finale(){
 if(FIN.run||S.fin)return;FIN.pending=0;
 const was={cur:S.cur,hist:S.hist.slice(),vis:Object.assign({},S.vis),kiran:S.fam.kiran,entry:FAM.kiran,dot:$('#dot').style.display};
 /* record that the ending has started, before saving is switched off for the sequence */
 S.endNext=0;S.finRun=1;save();sv.classList.remove('on');
 FIN.run=1;FIN.prevNoSave=noSave;noSave=1;
 try{
  try{audio()}catch(e){}
  ['stairs','kbed','bedroom','kitchen'].forEach(k=>{try{preload(k)}catch(e){}});
  $('#ov').style.display='none';$('#plan').style.display='none';$('#view').inert=true;
  document.body.classList.add('fin-on');root.classList.add('on');
  if(S.cur!='courtyard'){await black(1,900);S.hist.push(S.cur);render('courtyard');await black(0,900)}
  fit();frame.innerHTML='';
  await courtyard();await memories();await theName();await kitchen();await card();
  /* the whole sequence has played: save the ending as complete, then ask */
  markComplete()
 }catch(e){console.warn('finale failed',e);failed(was);return}
 try{await postEnding(true)}catch(e){console.warn(e);try{tidy();closePost()}catch(x){}}}
window.finale=finale;
window.end=function(){finale()};
/* the single gate between "the courtyard discovery was dismissed" and "the ending starts": consumes S.endNext once, never while running, never once finished */
window.__endGate=()=>{if(!S.endNext||S.fin||FIN.run||FIN.pending)return;S.endNext=0;FIN.pending=1;setTimeout(()=>{FIN.pending=0;finale()},600)};
/* saves that already saw the old ending play the new one once on Continue */
let oldEnd=!!(window.__saved&&window.__saved.s.ended&&!window.__saved.s.fin&&!window.__saved.s.finRun);
wrap('render',()=>{if(!oldEnd)return;oldEnd=false;let n=0;const go=()=>{if(FIN.run||S.fin)return;if($('#ov').style.display=='flex'||document.body.classList.contains('tt-on')){if(n++<8)setTimeout(go,1500);return}finale()};setTimeout(go,2500)});
})();
