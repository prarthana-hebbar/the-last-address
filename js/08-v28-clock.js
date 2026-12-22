/* v28: a soft glint on the tall clock's face until its compartment has been opened (never shown on any other room) */
wrap('render',id=>{if(id!=='hall'||(S.unl&&S.unl.h_sec))return;const st=$('#stage');if(!st||st.querySelector('.clk-cue'))return;const c=el('div','clk-cue');c.setAttribute('aria-hidden','true');st.append(c)});
