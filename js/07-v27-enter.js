/* v27: ENTER simply presses the existing Continue (if a save exists) or New Game button */
(function(){const e=document.getElementById('tt-enter'),c=document.getElementById('tt-cont'),n=document.getElementById('tt-new'),r=document.getElementById('tt-resume');
 e.addEventListener('click',function(){(window.__saved?c:n).click()});
 function sync(){const sv=c.getAttribute('aria-disabled')==='false';r.textContent=sv?(c.title||''):'';r.style.display=sv&&c.title?'block':'none';e.setAttribute('aria-label',sv?'Enter: continue your saved game':'Enter: begin a new game')}
 new MutationObserver(sync).observe(c,{attributes:true,attributeFilter:['aria-disabled','title']});sync()})();
