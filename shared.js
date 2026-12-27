const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const note=$('.note');let noteTimer;
function say(m){note.textContent=m;clearTimeout(noteTimer);noteTimer=setTimeout(()=>note.textContent='',5000)}
all('[data-note]').forEach(a=>a.onclick=e=>{e.preventDefault();say(a.dataset.note)});
all('[data-mail]').forEach(b=>b.onclick=async()=>{const m=b.dataset.mail;try{await navigator.clipboard.writeText(m);say('Email copied: '+m)}catch{say('Could not copy. The address is '+m)}});

function theme(v){document.documentElement.dataset.theme=v;const n=v==='dark'?'Light':'Dark';$('.theme span').textContent=n;$('.theme').setAttribute('aria-label',n+' theme')}
$('.theme').onclick=()=>{const v=document.documentElement.dataset.theme==='dark'?'light':'dark';theme(v);try{localStorage.setItem('theme',v)}catch{}};
theme(document.documentElement.dataset.theme||'light');

(()=>{
  if(getComputedStyle(document.documentElement).getPropertyValue('--menu-feedback')){
    const li=document.createElement('li');li.className='say';
    li.innerHTML='<button class="say-it" type="button" aria-pressed="false" aria-label="Leave feedback"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20v-8a8 8 0 118 8z"/></svg><span>Feedback</span></button>';
    $('.theme').closest('li').after(li);
  }
  const move=$('.move'), btns=all('.say-it');let layer,pin,form,place,at,btn=btns[0];
  function mode(o){
    move.setAttribute('aria-pressed',!o);btns.forEach(b=>b.setAttribute('aria-pressed',o));
    if(o&&!layer){layer=document.createElement('div');layer.className='catch';layer.onclick=e=>write(e.clientX,e.clientY);document.body.append(layer)}
    if(!o){layer?.remove();layer=null;close()}
  }
  function close(){form?.remove();pin?.remove();form=pin=null}
  function target(x,y){
    const el=document.elementsFromPoint(x,y).find(e=>!e.closest('.catch,.pin,.composer'))||document.body;
    const s=el.closest('[data-name],.cover,section,article,nav,header,aside')||el, r=s.getBoundingClientRect(), h=s.matches('.cover')?'Cover':s.dataset.name||s.getAttribute('aria-label')||s.querySelector('h1,h2,h3')?.textContent||s.id||'Page';
    return {page:location.pathname,section:h.trim(),on:(el.getAttribute('alt')||el.getAttribute('aria-label')||el.textContent).trim().replace(/\s+/g,' ').slice(0,80)||'Not on text',x:Math.round((x-r.left)/r.width*100),y:Math.round((y-r.top)/r.height*100),screen:innerWidth+'x'+innerHeight};
  }
  function write(x,y){
    note.textContent='';place=target(x,y);at=[x+scrollX,y+scrollY];
    if(!form){
      pin=document.createElement('div');pin.className='pin';
      form=document.createElement('form');form.className='composer';form.setAttribute('role','dialog');form.setAttribute('aria-label','Leave feedback');
      form.innerHTML='<label>Your feedback<textarea name="text" required maxlength="1000"></textarea></label><label>Name (optional)<input name="name" autocomplete="name" maxlength="80"></label><input class="trap" type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" aria-hidden="true"><small>René gets this by email through <a href="https://web3forms.com/privacy" target="_blank" rel="noopener">Web3Forms<span class="sr"> (privacy policy, new tab)</span></a>, which also stores your IP address.</small><p class="bad" role="alert"></p><div><button type="button">Cancel</button><button class="send">Send</button></div>';
      form.querySelector('button').onclick=()=>{mode(false);btn.focus()};
      form.onsubmit=e=>{e.preventDefault();send({...place,text:form.text.value.trim(),name:form.elements.name.value.trim()})};
      document.body.append(pin,form);
    }
    pin.style.left=at[0]+'px';pin.style.top=at[1]+'px';
    const w=form.offsetWidth,h=form.offsetHeight,clamp=(v,max)=>Math.max(8,Math.min(v,max)), foot=innerWidth<768?72:8;
    const W=document.documentElement.clientWidth, right=x+40+w<=W-8, left=x-w-16>=8;
    form.style.left=scrollX+(right?x+40:left?x-w-16:clamp(x-w/2,W-w-8))+'px';
    form.style.top=scrollY+clamp(right||left?y-28:y+12+h<=innerHeight-foot?y+12:y-h-40,innerHeight-h-foot)+'px';
    form.text.focus({preventScroll:true});
  }
  const KEY='99253eec-05ab-402e-ae61-341fb3ae87ce';
  async function send(comment){
    const f=form, b=f.querySelector('.send'), bad=f.querySelector('.bad');
    if(!comment.text){f.text.focus();return}
    if(b.getAttribute('aria-disabled')==='true')return;
    b.setAttribute('aria-disabled','true');b.textContent='Sending…';bad.textContent='';
    const stop=new AbortController(), late=setTimeout(()=>stop.abort(),15000);
    let ok=false;
    try{
      const r=await fetch('https://api.web3forms.com/submit',{method:'POST',signal:stop.signal,headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({
        access_key:KEY,subject:`Portfolio comment: ${document.title.split(' – ')[0]}, ${comment.section}`,from_name:'Portfolio feedback',
        message:comment.text,name:comment.name||'No name',page:location.origin+comment.page,section:comment.section,clicked:comment.on,
        position:`${comment.x}% from the left, ${comment.y}% from the top of the section`,screen:comment.screen,botcheck:f.elements.botcheck.checked})});
      ok=r.ok&&(await r.json()).success===true;
    }catch{}
    clearTimeout(late);
    if(ok){
      if(form===f){pin=null;mode(false);btn.focus()}
      say('Thank you! Your comment was sent to René.');
    }else{
      b.removeAttribute('aria-disabled');b.textContent='Send';
      const m='Not sent. Your text is still here: try again, or write to renecapuzzo@gmail.com.';
      if(form===f)bad.textContent=m;else say('Your comment was not sent. You can write to renecapuzzo@gmail.com.');
    }
  }
  btns.forEach(b=>b.onclick=e=>{
    btn=b;
    if(btn.getAttribute('aria-pressed')==='true')return mode(false);
    mode(true);
    if(e.detail===0)write(innerWidth/2,innerHeight/2);else say(matchMedia('(pointer:coarse)').matches?'Tap anywhere to leave feedback':'Click anywhere to leave feedback. Esc to stop');
  });
  move.onclick=()=>mode(false);
  addEventListener('keydown',e=>{if(e.key==='Escape'&&layer){e.stopImmediatePropagation();mode(false);btn.focus()}});
  let w=innerWidth;addEventListener('resize',()=>{if(innerWidth!==w){w=innerWidth;all('.pin').forEach(p=>p!==pin&&p.remove())}});
})();
