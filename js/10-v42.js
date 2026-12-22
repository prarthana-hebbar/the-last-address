/* ===== v42: hint notebook, short notices, reading slip, journal progress, exits, written views ===== */
(function(){
/* ---- notices: brief ones vanish within 1 s; anything meant to be read waits for the player ---- */
const rd=document.createElement('div');rd.id='rd';rd.setAttribute('role','status');rd.innerHTML='<button aria-label="Close">✕</button><p></p>';$('#hud').append(rd);
const rdOff=()=>rd.classList.remove('on');rd.querySelector('button').onclick=rdOff;
document.addEventListener('pointerdown',e=>{if(!rd.contains(e.target))rdOff()},true);
document.addEventListener('keydown',e=>{if(e.key=='Escape')rdOff()});
let tt;const toast=t=>{const m=$('#msg');m.textContent=t;m.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>m.classList.remove('on'),750)};
window.say=function(t){t=String(t);let tail='';const i=t.indexOf('\n✎');if(i>=0){tail=t.slice(i+1);t=t.slice(0,i)}
 if(t.length<=48)toast(tail?t+'\n'+tail:t);else{rd.querySelector('p').textContent=t;rd.classList.add('on');rd.scrollTop=0;if(tail)toast(tail)}};

/* ---- hints: [vague, closer, exact] ---- */
const H={
birthrec:['Something in the main hall is tucked away between pages.','Look where the hall keeps its books.','Search the bookcase in the Main hall.'],
deeds:['Something important is locked up in the main hall.','The tall clock hides more than the time. Its code is behind a family portrait.','Look behind Ajja’s portrait for the code, set it on the tall clock, and open the hidden compartment.'],
fletter:['There is an old message still hidden in the main hall.','It is kept with the family’s valuables, behind the tall clock. Ajja’s portrait holds the code.','Read the note behind Ajja’s portrait, set the clock’s four wheels, and take the letter from the hidden compartment.'],
famreg:['A family record is waiting in the Study Room.','The Study Room is through the archway on the left of the courtyard. Look among its books.','Search the central bookcase in the Study Room.'],
mletter:['A letter in the Study Room has not been read in years.','Think about where letters are filed.','Open the correspondence cabinet on the right side of the Study Room.'],
spectacles:['Something of Ajja’s is still in the grandparents’ bedroom.','He kept his small things boxed away, low down.','Open the wooden chest in the Grandparents’ bedroom.'],
telegram:['A message in the grandparents’ bedroom was never sent.','Look where Ajja kept his own things.','Open Ajja’s wooden chest in the Grandparents’ bedroom.'],
prayerbook:['Something of Ajji’s is in the grandparents’ bedroom.','Look in the trunks at the side of the room.','Open the old trunks on the left of the Grandparents’ bedroom.'],
swdraw:['A child left something for someone in the children’s bedroom.','Think where a small child hides a drawing.','Look under the pillow in the Children’s bedroom.'],
exam:['Schoolwork in the children’s bedroom is worth a look.','It belongs to the eldest child, who studied hard.','Open Deepa’s desk in the Children’s bedroom.'],
scrap:['A boy’s treasure is still in the children’s bedroom.','He carried it with his school things.','Open the school satchel in the Children’s bedroom.'],
bombay:['Something from the city is in Chikkappa and Chikkamma’s bedroom.','Look close to where he slept.','Open the bedside drawer in Chikkappa and Chikkamma’s bedroom.'],
shenoy:['Something is hidden in plain sight in Chikkappa and Chikkamma’s bedroom.','Check what hangs on the wall.','Look behind the framed photograph in Chikkappa and Chikkamma’s bedroom.'],
ohanky:['Something of Chikkamma’s was put away with great care.','Look among her sewing in Chikkappa and Chikkamma’s bedroom.','Open the embroidery box in Chikkappa and Chikkamma’s bedroom.'],
slate:['A child’s things are stored up in the attic.','Look where belongings are stacked away.','Open the stacked trunks on the right of the Attic.'],
cap:['Something in the kitchen doesn’t quite belong.','Look where the kitchen keeps its stores.','Open the pantry cupboard in the Kitchen.'],
uniform:['Someone’s clothes are still folded away below the courtyard.','Look in the storage of the hidden room.','Open the small cupboard in the Basement.'],
kbook:['Someone below the courtyard wrote things down.','Look where one would sit to write.','Look through the books and papers on the writing table in the Basement.']};
const hatchHint=['Something in this house is still shut, somewhere you have not been.',S.inv.includes('irkey')?'':'Ajji kept every key. Her key bunch is in the old trunks of the Grandparents’ bedroom.','Take Ajji’s key bunch to the stone hatch at the right of the courtyard.'];
function hintFor(k){if(HK[k])return hintX(k);if(roomOf(k).rid=='basement'&&!S.unl.k_hatch){const a=hatchHint.slice();a[1]=S.inv.includes('irkey')?'You already carry the key that opens it. Think of the courtyard floor.':'Ajji kept every key. Look for her key bunch in the old trunks of the Grandparents’ bedroom.';return a}
 const a=H[k].slice(),b=roomOf(k);if(b.rid=='studyroom'&&k=='famreg'&&S.vis.studyroom)a[1]='Look among the books in the Study Room.';return a}
const missing=()=>CLUE_ITEMS.filter(k=>!S.inv.includes(k));
/* ---- extra finds: keepsakes and noticed details that investigation connections need (not among the 18) ---- */
const HK={
fees:['Some old receipts are kept in the Study & archive.','Think of the writing desk, where accounts were kept.','Open the desk drawer in the Study & archive.'],
letter:['Ajja left a letter for his sons in the Study & archive.','It was kept close to where he wrote.','Open the desk drawer in the Study & archive and take Ajja’s letter.'],
masonbills:['Two old receipts are pinned together in the Study & archive.','Look in the cabinet on the right of the room.','Open the cabinet on the right of the Study & archive.'],
agreement:['A typed paper about the house is filed away in the Study & archive.','It is kept with other papers in a cabinet.','Open the cabinet on the right of the Study & archive.'],
reply:['A letter that was never posted is kept in the Study Room.','Think of where a man keeps what he has written.','Open the writing-desk drawers in the Study Room.'],
school:['A letter from a school is hidden in the Study Room, behind something.','It is behind the portrait of the elders, and a small flat key is needed. The writing-desk drawers may hold it.','Take the flat key from the writing-desk drawers, then look behind the family portrait in the Study Room.'],
recipe:['A stained notebook is kept in the Kitchen.','Look where the kitchen keeps its stores.','Open the big storage jar in the Kitchen.'],
diary:['Sumathi’s private writing is locked away upstairs.','A small brass key from downstairs opens her chest in the parents’ bedroom.','Take the brass key from the desk drawer in the Study & archive, then open the brass-locked chest in the Parents’ bedroom.'],
anand:['Some letters were hidden in a locked chest upstairs.','A small brass key from downstairs opens the chest in the parents’ bedroom.','Take the brass key from the desk drawer in the Study & archive, then open the brass-locked chest in the Parents’ bedroom.'],
'n:A name on the wall':['Something is written on a wall below the courtyard.','Look closely at the basement walls.','Look at the marks on the wall in the Basement.'],
'n:The tenth plate':['Something on a table below the courtyard matches something in the kitchen.','Look at what has been left on the basement table.','Look at the plate and tumbler in the Basement.'],
'n:Counting the years':['Someone kept a private count in Chikkappa and Chikkamma’s bedroom.','Look at the furniture where a person would write.','Look at the writing table in Chikkappa and Chikkamma’s bedroom.'],
'n:On the blotter':['The papers on the desk in the Study Room are worth a closer look.','Look at what is lying on top of the writing desk.','Look at the papers on the desk in the Study Room.']};
const NR={'n:A name on the wall':'basement','n:The tenth plate':'basement','n:Counting the years':'cbed','n:On the blotter':'studyroom'};
const xroom=k=>k.startsWith('n:')?NR[k]:roomOf(k).rid;
function hintX(k){const a=HK[k].slice();if(xroom(k)=='basement'&&!S.unl.k_hatch)return hintFor('kbook');
 if(k=='school'&&S.inv.includes('srkey'))a[1]='You already carry the small flat key. Think of what it fits in the Study Room.';
 if((k=='diary'||k=='anand')&&S.inv.includes('key'))a[1]='You already carry the brass key. Think of the locked chest upstairs.';return a}
const haveX=k=>k.startsWith('n:')?S.notes.some(n=>n[0]==k.slice(2)):S.inv.includes(k);
const missingX=()=>LINKK.concat(LINKN.map(t=>'n:'+t)).filter(k=>HK[k]&&!haveX(k));
const orderX=()=>{const s=k=>{const r=xroom(k);return r==S.cur?0:(r=='basement'&&!S.unl.k_hatch)?3:1};return missingX().sort((a,b)=>s(a)-s(b))};
const orderAll=()=>order().concat(orderX());
const order=()=>{const s=k=>{const r=roomOf(k).rid;return r==S.cur?0:(r=='basement'&&!S.unl.k_hatch)?3:(SC.hall&&(k=='deeds'||k=='fletter')&&!S.unl.h_sec)?2:1};return missing().sort((a,b)=>s(a)-s(b))};
const ROOM={hall:'main hall',study:'study',courtyard:'courtyard',bedroom:'parents’ bedroom',kitchen:'kitchen',gbed:'grandparents’ bedroom',attic:'attic',basement:'basement'};
const rooms=()=>Object.keys(SC).map(r=>{const c=SC[r].hs.filter(h=>h.t=='clean');return c.length?{r,n:ROOM[r]||SC[r].n,all:c,left:c.filter(h=>!S.clean[h.id])}:null}).filter(Boolean);
function restoreSteps(){let L=rooms().filter(x=>x.left.length);if(!L.length)return null;
 if(!S.inv.includes('cloth'))return{id:'cloth',s:['First you need something to wipe with.','There is a towel stored in the Study & archive room.','Open the old trunk in Study & archive and take the cotton towel.']};
 const last=L.filter(x=>x.r=='courtyard'||x.r=='basement'&&!S.unl.k_hatch);const free=L.filter(x=>!last.includes(x));
 let x=free.find(x=>x.r==S.cur)||free[0]||L.find(x=>x.r=='basement')||L[0];const h=x.left[0];
 if(x.r=='basement'&&!S.unl.k_hatch)return{id:'hatch',s:hintFor('kbook')};
 const what=h.l.split(' — ')[0].toLowerCase();let ex=`Press and drag over the ${what} until it comes clean.`;
 if(h.id=='k_brass'&&!S.inv.includes('tamarind'))ex='The brass needs something sour. Open the big storage jar in the Kitchen and take the tamarind.';
 else if(h.id=='k_brass')ex='Hold the tamarind from your bag, then rub the tarnished brass.';
 return{id:h.id,s:[`The ${x.n} still needs attention.`,`In the ${x.n}, look at the ${what}.`,ex]}}
let tab='ev',pick=null,lvR=0,lastR='';
function paintH(){const b=$('#hb');if(!b)return;document.querySelectorAll('#ht button').forEach(x=>{x.classList.toggle('on',x.dataset.h==tab);x.setAttribute('aria-selected',x.dataset.h==tab)});
 S.hl=S.hl||{};
 if(tab=='ev'){const m=orderAll(),xs=orderX(),ord=order(),n18=CLUE_ITEMS.length,lk=Object.keys(S.lk||{}).length;
  if(!m.length){b.innerHTML=lk>=PAIRS.length?`<p class="hn">You have found all ${n18} pieces of evidence, every extra find the connections need, and made every connection.</p>`:`<p class="hn">You have found all ${n18} main evidence items and every extra find the connections need. Connections made: ${lk} of ${PAIRS.length}. Pin clues together on the Investigation tab of your Journal.</p>`;return}
  if(!pick||!m.includes(pick))pick=m[0];const lv=S.hl[pick]||0,s=hintFor(pick),ex=pick.startsWith('n:')||LINKK.includes(pick),pl=xs.length>1?'s':'';
  const head=ex?(ord.length?`${ord.length} of the ${n18} main evidence items are still hidden. `:`All ${n18} main evidence items are found. `)+`${xs.length} extra find${pl} still needed for investigation connections. This one is ${pick.startsWith('n:')?'a detail to look at closely in a room, not an item':'a keepsake, not one of the main items'}.`:`${n18-ord.length} of ${n18} found · ${ord.length} still hidden`+(xs.length?`. ${xs.length} extra find${pl} (keepsakes, or details to look at closely) will also be needed for investigation connections.`:'');
  b.innerHTML=`<p class="hc">${head}</p>${s.slice(0,lv+1).map(t=>`<p class="hn">${esc(t)}</p>`).join('')}<p>${lv<2?'<button class="bt" data-x="more">Tell me more</button> ':''}${m.length>1?'<button class="bt" data-x="next">A different one</button>':''}</p>`}
 else{const r=restoreSteps(),d=Object.keys(S.clean).length;if(!r){b.innerHTML='<p class="hn">Every surface in the house is restored.</p>';return}
  if(r.id!=lastR){lastR=r.id;lvR=0}
  b.innerHTML=`<p class="hc">${d} of ${TOTAL} restored · ${TOTAL-d} remaining</p>${r.s.slice(0,lvR+1).map(t=>`<p class="hn">${esc(t)}</p>`).join('')}<p>${lvR<2?'<button class="bt" data-x="more">Tell me more</button>':''}</p>`}}
window.hintBook=function(){rdOff();modal('<h2>Hint notebook</h2><div id="ht" class="jt" role="tablist"><button role="tab" data-h="ev">Find Evidence</button><button role="tab" data-h="re">Restore the House</button></div><div id="hb"></div><button class="btn">Close</button>');
 $('#ov .card').addEventListener('click',e=>{const t=e.target.closest('[data-h],[data-x]');if(!t)return;sfx('click');
  if(t.dataset.h)tab=t.dataset.h;else if(t.dataset.x=='more'){if(tab=='ev'){S.hl[pick]=Math.min(2,(S.hl[pick]||0)+1);sched()}else lvR++}else{const m=orderAll();pick=m[(m.indexOf(pick)+1)%m.length]}paintH()});
 paintH()};
window.__hint={H,HK,hintFor,restoreSteps,order,orderAll,orderX};
const hk=document.createElement('button');hk.className='hb';hk.id='hk';hk.title='Hint';hk.textContent='Hint';$('#top').insertBefore(hk,$('#jr'));hk.onclick=()=>{audio();window.hintBook()};

/* ---- progress ---- */
wrap('hud',()=>{const c=$('#pc');if(c)c.textContent='Evidence '+evCount()+' / 18'+(Object.keys(S.lk||{}).length?' · Links '+Object.keys(S.lk).length:'')});
const MILE=[[()=>S.unl.h_sec,'The tall clock’s hidden compartment is open.'],[()=>S.unl.b_pt,'Sumathi’s locked peti is open.'],[()=>S.unl.sr_niche,'The niche behind the elders’ portrait is open.'],[()=>S.unl.k_hatch,'The way below the courtyard is open.'],[()=>famN()==9,'All nine of the family are recorded.'],[()=>evCount()==18,'All 18 pieces of evidence are found.'],[()=>Object.keys(S.clean).length>=TOTAL,'The house is restored.'],[()=>S.dark,'Someone lies beneath the courtyard stones.']];
function unresolved(){const u=[];
 if(S.vis.hall&&!S.unl.h_sec)u.push('The tall clock in the Main hall has not given up what it holds.');
 if(S.vis.bedroom&&!S.unl.b_pt)u.push('A brass-locked chest in the parents’ bedroom.');
 if(S.vis.studyroom&&!S.unl.sr_niche)u.push('The portrait of the elders in the Study Room has not been looked behind.');
 if(S.vis.courtyard&&!S.unl.k_hatch)u.push('A padlocked stone hatch in the courtyard.');
 if(S.dark)u.push('Who lies under the stones? Nothing you have found says.');
 const used=new Set();PAIRS.forEach(p=>{if(S.lk[p[0]]){used.add(p[1]);used.add(p[2])}});
 const loose=S.inv.filter(k=>(CLUE_ITEMS.includes(k)||LINKK.includes(k))&&!used.has('i:'+k));
 if(loose.length)u.push('Not yet connected to anything: '+loose.map(k=>ITEMS[k].n).join(', ')+'.');const nk=missingX().length;if(nk)u.push(nk+' more extra find'+(nk>1?'s are':' is')+' still needed for investigation connections (the Hint notebook can guide you).');return u}
const oInv=window.invHTML;window.invHTML=function(){const d=Object.keys(S.clean).length,m=MILE.filter(x=>x[0]()),u=unresolved();
 return `<h3>Progress</h3><p class="pg">Evidence ${evCount()} / 18 · Keepsakes for connections ${LINKK.filter(k=>S.inv.includes(k)).length} / ${LINKK.length} · Connections ${Object.keys(S.lk||{}).length} / ${PAIRS.length} · Home restoration ${d} / ${TOTAL} (${Math.round(d/TOTAL*100)}%) · ${TOTAL-d} remaining</p><ul class="pl">${rooms().filter(x=>S.vis[x.r]).map(x=>`<li>${x.left.length?'○':'✓'} ${esc(SC[x.r].n)}: ${x.all.length-x.left.length} of ${x.all.length}</li>`).join('')}</ul><h3>Important discoveries</h3>${m.length?`<ul class="pl">${m.map(x=>`<li>✓ ${esc(x[1])}</li>`).join('')}</ul>`:'<p style="opacity:.6">None yet.</p>'}<h3>Unresolved</h3>${u.length?`<ul class="pl">${u.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:'<p style="opacity:.6">Nothing noted.</p>'}`+oInv()};
const REL=[['ajja','ajji','Ajja and Ajji are husband and wife.'],['ajja','raghu','Manjunath is Ajja’s elder son.'],['ajja','gopal','Mahesh is Ajja’s younger son.'],['ajji','raghu','Manjunath is Ajji’s elder son.'],['ajji','gopal','Mahesh is Ajji’s younger son.'],['raghu','saras','Manjunath and Sumathi are married.'],['gopal','vasanthi','Mahesh and Vasanthi are married.'],['raghu','meera','Deepa is Manjunath’s eldest child.'],['raghu','kiran','Kiran is Manjunath’s son.'],['raghu','chinnu','Sowmya is Manjunath’s youngest.'],['saras','meera','Deepa is Sumathi’s daughter.'],['saras','kiran','Kiran is Sumathi’s son.'],['saras','chinnu','Sowmya is Sumathi’s daughter.']];
const oFam=window.famHTML;window.famHTML=function(){const r=REL.filter(x=>S.fam[x[0]]&&S.fam[x[1]]);return oFam()+(r.length?`<h3>How they are related</h3><ul class="pl">${r.map(x=>`<li>${x[2]}</li>`).join('')}</ul>`:'')};

/* ---- written views beside photographs (words are the item's own) ---- */
const page=(k,head)=>()=>pp('',pr(head,'cap')+ITEMS[k].d.split('\n').filter(Boolean).map(l=>pr(l)).join(''));
DOCV.deeds=page('deeds','THE DEEDS');DOCV.spectacles=page('spectacles','WHAT WAS FOLDED BENEATH');DOCV.prayerbook=page('prayerbook','BETWEEN THE EVENING VERSES');DOCV.cap=page('cap','THE CAP AND ITS SLIP');
const WFIRST={birthrec:1,deeds:1};
const oShow=window.showEv;window.showEv=function(k){oShow(k);const e=document.getElementById('ev');if(!e||!EVI[k]||!DOCV[k])return;
 const z=e.querySelector('.zoomable'),row=e.querySelector('.evrow'),photo=z.innerHTML,b=document.createElement('button');b.dataset.act='view';let w=!!WFIRST[k];
 const show=()=>{z.innerHTML=w?DOCV[k]():photo;b.textContent=w?'📷 See the object':'📄 Read the writing';e.querySelector('.evm').classList.remove('zm')};
 b.onclick=ev=>{ev.stopPropagation();w=!w;show()};row.prepend(b);show()};

/* ---- exits: named, and locked ones marked ---- */
const EX={exterior:'Verandah',hall:'Main hall',study:'Study',courtyard:'Courtyard',stairs:'Landing',bedroom:'Parents’ room',kitchen:'Kitchen',attic:'Attic',gbed:'Grandparents’ room',cbed:'Chikkappa’s room',kbed:'Children’s room',basement:'Basement',studyroom:'Study Room'};
function exits(){const st=$('#stage'),R=st.getBoundingClientRect(),used=[];st.querySelectorAll('.ex').forEach(x=>x.remove());
 const els=[...st.querySelectorAll('.hs')],hs=SC[S.cur].hs.filter(h=>h.t!='clean');
 hs.forEach((h,i)=>{const e=els[i];if(!e||h.t!='go')return;const locked=h.lock&&!S.unl[h.id];
  const s=document.createElement('span');s.className='ex'+(locked?' lk':'');s.textContent=(locked?'🔒 ':'')+(EX[h.to]||h.to);st.append(s);
  const r=e.getBoundingClientRect(),w=s.offsetWidth,hh=s.offsetHeight;let x=r.left-R.left+r.width/2-w/2,y=Math.min(r.bottom-R.top-hh-2,r.top-R.top+r.height/2+22);
  x=Math.max(3,Math.min(R.width-w-3,x));y=Math.max(3,Math.min(R.height-hh-3,y));
  for(let n=0;n<8&&used.some(u=>x<u[0]+u[2]&&x+w>u[0]&&y<u[1]+u[3]&&y+hh>u[1]);n++)y+=(y+2*hh+4<R.height?1:-1)*(hh+2);
  used.push([x,y,w,hh]);s.style.left=x+'px';s.style.top=y+'px'})}
wrap('render',()=>{exits();setTimeout(exits,500)});addEventListener('resize',()=>{if(S.cur)exits()});

/* ---- damaged save: say so on the title screen ---- */
if(!window.__saved&&ls.g(SK)){const r=document.getElementById('tt-resume');const m=()=>{const t='Your earlier save could not be read. Enter begins a new game.';if(r.textContent!=t)r.textContent=t;if(r.style.display!='block')r.style.display='block'};m();new MutationObserver(m).observe(r,{childList:true,attributes:true})}
/* ---- loading ---- */
const oBoot=window.__boot;window.__boot=function(){oBoot();S.inv=[...new Set(S.inv)];S.hl=S.hl||{}};
})();
