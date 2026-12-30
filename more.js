(()=>{
  const rail=$('.rail'), first=rail?.querySelector('ul');if(!first)return;
  first.insertAdjacentHTML('beforeend','<li class="more"><button type="button" aria-expanded="false" aria-controls="more"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3.500" stroke-linecap="round"/></svg><span>More</span></button></li>');
  const btn=first.querySelector('.more button'), sheet=document.createElement('ul');
  sheet.className='more-sheet';sheet.id='more';sheet.hidden=true;rail.append(sheet);
  const items=['.theme','.say button','.links [href*="linkedin"]','.links :is([href$="_CV.pdf"],[aria-label="Download CV"])','.links [data-mail]'].map(s=>rail.querySelector(s)?.closest('li')).filter(Boolean);
  const marks=items.map(li=>{const m=document.createComment('');li.before(m);return m});
  const open=o=>{sheet.hidden=!o;btn.setAttribute('aria-expanded',o)};
  const phone=matchMedia('(max-width:767px)');
  const place=()=>{open(false);phone.matches?sheet.append(...items):items.forEach((li,i)=>marks[i].after(li))};
  phone.addEventListener('change',place);place();
  btn.onclick=()=>open(sheet.hidden);
  sheet.addEventListener('click',e=>{if(e.target.closest('.say'))open(false)});
  const say=rail.querySelector('.say button');
  if(say)say.focus=o=>sheet.hidden&&sheet.contains(say)?btn.focus(o):HTMLElement.prototype.focus.call(say,o);
  document.addEventListener('click',e=>{const m=e.target.closest('[data-mail]');if(m)$('.copied').classList.toggle('from-more',sheet.contains(m))},true);
  clickAway(e=>{if(sheet.hidden||e.target.closest('.more-sheet,.more'))return false;open(false);return true});
  addEventListener('keydown',e=>{if(e.key==='Escape'&&!sheet.hidden){open(false);btn.focus()}});
})();
