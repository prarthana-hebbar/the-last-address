/* keep the bag where the player scrolled it, keep the held tool in view, and let a mouse wheel scroll it sideways */
(()=>{const bag=$('#inv'),_hud=window.hud;
window.hud=function(){const x=bag.scrollLeft;const r=_hud.apply(this,arguments);bag.scrollLeft=x;const t=bag.querySelector('.sel');
 if(t){const a=t.getBoundingClientRect(),b=bag.getBoundingClientRect();if(a.left<b.left||a.right>b.right)bag.scrollLeft+=a.left-b.left-24}return r};
/* exits along the very bottom edge: lift their arrow above the bag on tall screens */
const _render=window.render;window.render=function(id){const r=_render.apply(this,arguments);const hs=SC[id].hs.filter(h=>h.t!='clean');
 document.querySelectorAll('#stage .hs').forEach((e,i)=>{const h=hs[i];if(h&&h.t=='go'&&h.y>=88)e.classList.add('low')});return r};
/* a hover label must not stay on top of a window that has just opened */
const _modal=window.modal;window.modal=function(){$('#tip').style.display='none';return _modal.apply(this,arguments)};
bag.addEventListener('wheel',e=>{if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){bag.scrollLeft+=e.deltaY;e.preventDefault()}},{passive:false});
})();
