window.ART43={"sweet": {"src": "DATA", "w": 581, "h": 420}, "diya": {"src": "DATA", "w": 383, "h": 560}, "plate": {"src": "DATA", "w": 598, "h": 420}, "kk": {"src": "DATA", "w": 459, "h": 740}, "ks": {"src": "DATA", "w": 389, "h": 620}};
/* ===== v43: supplied sweet, plate, diya and kneeling art ===== */
(function(){
const A=window.ART43;
Object.values(A).forEach(a=>{const i=new Image();i.src=a.src});
EVI.lamp=[A.diya.src];
/* ---- kneeling: swap the picture while they kneel, then give the standing one back ---- */
window.__kneel=function(f,w,on){const im=f.querySelector('img');if(!im){f.style.setProperty('--sy',on?'.68':'1');return}
 const a=w=='k'?A.kk:A.ks,ov=f.querySelector('.art-ov');
 if(on){f._st=[im.src,f.style.height,f.style.aspectRatio];im.src=a.src;f.style.aspectRatio=a.w+'/'+a.h;f.style.height=parseFloat(f.style.height)*(w=='k'?.72:.7)+'%';f.classList.add('kneel')}
 else if(f._st){[im.src,f.style.height,f.style.aspectRatio]=f._st;f.classList.remove('kneel')}
 if(ov)ov.style.display=on?'none':'';if(f.animate)f.animate([{opacity:.15},{opacity:1}],450)};
/* ---- the same plates in the kitchen, the basement and when looked at ---- */
function plates(id){const st=$('#stage'),before=st.querySelector('.vig');
 const add=(css,cls)=>{const i=document.createElement('img');i.src=A.plate.src;i.alt='';i.className='rp '+(cls||'');i.style.cssText=css;st.insertBefore(i,before);return i};
 if(id=='kitchen')for(let n=0;n<5;n++)add(`left:36.9%;top:${71.6-n*.75}%;width:5.3%;height:3.6%`);
 if(id=='basement'){add('left:36.7%;top:53.3%;width:4.2%;height:8.2%','lean');
  const t=document.createElement('div');t.className='rp';const x=38.2,y=58.75,w=1.22,h=2.95;t.style.cssText=`left:${x}%;top:${y}%;width:${w}%;height:${h}%;background-image:url(${IMG[id]});background-size:${1e4/w}% ${1e4/h}%;background-position:${x/(100-w)*100}% ${y/(100-h)*100}%;border-radius:8% 8% 22% 22%`;st.insertBefore(t,before)}}
const oHit=window.hit;window.hit=function(h){const r=oHit.apply(this,arguments);
 if(h.l=='Look at the steel plates'||h.l=='Look at the plate and tumbler'){const p=document.querySelector('#rd p'),i=document.createElement('img');i.src=A.plate.src;i.alt='One of the plates';i.className='rdp';p.prepend(i)}return r};
wrap('render',id=>plates(id));
const oBoot=window.__boot;window.__boot=function(){oBoot();delete S.paint};
})();
