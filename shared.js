const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const note=$('.note');let noteTimer;
function say(m){note.textContent=m;clearTimeout(noteTimer);noteTimer=setTimeout(()=>note.textContent='',5000)}
all('[data-note]').forEach(a=>a.onclick=e=>{e.preventDefault();say(a.dataset.note)});

(()=>{
  const pop=document.createElement('p');pop.className='copied';pop.setAttribute('role','status');document.body.append(pop);
  let ctx,timer,label;
  function name(text,on){
    label.textContent=text;label.classList.toggle('is-copied',on);
    if(!matchMedia('(prefers-reduced-motion:reduce)').matches)label.animate([{transform:'translateY(8px)',opacity:0},{transform:'none',opacity:1}],{duration:250,easing:'ease-out'});
  }
  function plin(){
    if(ctx?.state!=='running')return;
    [[1318.5,0],[1975.5,.08]].forEach(([hz,wait])=>{
      const o=ctx.createOscillator(), g=ctx.createGain(), t=ctx.currentTime+wait;
      o.frequency.value=hz;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.09,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+.6);
      o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+.65);
    });
  }
  function older(m,b){
    const f=document.createElement('textarea');f.value=m;f.style.cssText='position:fixed;top:0;opacity:0';document.body.append(f);f.select();
    let ok=false;try{ok=document.execCommand('copy')}catch{}
    f.remove();b.focus({preventScroll:true});return ok;
  }
  function put(b){
    const r=b.getBoundingClientRect(), rail=b.closest('.rail')?.getBoundingClientRect(), w=pop.offsetWidth, h=pop.offsetHeight, y=r.top+r.height/2;
    const left=rail?rail.right+12:Math.max(16,Math.min(r.left+r.width/2-w/2,innerWidth-w-16)), top=rail?Math.min(y-h/2,innerHeight-h-8):r.bottom+12;
    pop.style.cssText=`left:${left}px;top:${top}px;transform-origin:${rail?'left center':r.left+r.width/2-left+'px top'}`;
  }
  function hide(){pop.classList.remove('is-on');if(label)name('Email',false);timer=setTimeout(()=>pop.textContent='',200)}
  all('[data-mail]').forEach(b=>b.onclick=async()=>{
    const m=b.dataset.mail;
    try{ctx??=new AudioContext();ctx.resume()}catch{}
    try{await navigator.clipboard.writeText(m)}catch{if(!older(m,b)){say('Could not copy. The address is '+m);return}}
    clearTimeout(timer);pop.classList.remove('is-on');
    pop.innerHTML='<svg viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="14"/><path pathLength="1" d="M8.500 14.500l3.700 3.700 7.300-7.900"/></svg><span>Email copied to your clipboard</span>';
    put(b);pop.classList.add('is-on');plin();
    label=b.querySelector('span');if(label&&!label.classList.contains('is-copied'))name('Copied!',true);
    timer=setTimeout(hide,3000);
  });
})();

function theme(v){document.documentElement.dataset.theme=v;const n=v==='dark'?'Light':'Dark';$('.theme span').textContent=n;$('.theme').setAttribute('aria-label',n+' theme')}
$('.theme').onclick=()=>{const v=document.documentElement.dataset.theme==='dark'?'light':'dark';theme(v);try{localStorage.setItem('theme',v)}catch{}};
theme(document.documentElement.dataset.theme||'light');

function clickAway(closer){
  let eat=false;
  document.addEventListener('pointerdown',e=>{eat=closer(e);if(eat)e.stopPropagation()},true);
  document.addEventListener('click',e=>{if(eat&&e.detail){e.preventDefault();e.stopPropagation()}eat=false},true);
}

(()=>{
  if(getComputedStyle(document.documentElement).getPropertyValue('--menu-feedback')){
    const li=document.createElement('li');li.className='say';
    li.innerHTML='<button class="say-it" type="button" aria-pressed="false" aria-label="Leave feedback"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20v-8a8 8 0 118 8z"/></svg><span>Feedback</span></button>';
    $('.theme').closest('li').after(li);
  }
  $('.toolbar .say-it').insertAdjacentHTML('beforeend','<svg class="x" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg><b>Feedback</b>');
  const btns=all('.say-it');let layer,pin,form,place,at,btn=btns[0];
  function mode(o){
    btns.forEach(b=>b.setAttribute('aria-pressed',o));
    if(o&&!layer){layer=document.createElement('div');layer.className='catch';layer.onclick=e=>write(e.clientX,e.clientY);document.body.append(layer)}
    if(!o){layer?.remove();layer=null;close()}
  }
  function close(){form?.remove();pin?.remove();form=pin=null}
  function target(x,y){
    const under=document.elementsFromPoint(x,y).filter(e=>!e.closest('.catch,.pin,.composer')), inside=e=>{const r=e.getBoundingClientRect();return x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom};
    const hit=under.find(inside)||under[0]||document.body, el=hit.closest('svg')||hit;
    const empty=!hit.closest('svg,img,video,canvas,figure,a,button,input,label,[data-name],.cover,nav')&&![...hit.childNodes].some(n=>n.nodeType===3&&n.data.trim());
    const above=empty&&all('main h1,main h2,main h3').filter(t=>t.offsetHeight&&t.getBoundingClientRect().top<=y).pop();
    const s=empty?above||document.body:el.closest('[data-name],.cover,section,article,nav,header,aside')||el, r=(empty?document.documentElement:s).getBoundingClientRect(), h=empty?above?.textContent||'Top of the page':s.matches('.cover')?'Cover':s.dataset.name||s.getAttribute('aria-label')||s.querySelector('h1,h2,h3')?.textContent||s.id||'Page';
    return {page:location.pathname,link:pinLink(el,x,y),section:h.trim().replace(/\s+/g,' ').slice(0,60),of:empty?'page':'section',on:empty?'Empty space':(el.getAttribute('alt')||el.getAttribute('aria-label')||el.textContent).trim().replace(/\s+/g,' ').slice(0,80)||'Not on text',x:Math.round((x-r.left)/r.width*100),y:Math.round((y-r.top)/r.height*100),screen:innerWidth+'x'+innerHeight};
  }
  function pinLink(el,x,y){
    const r=el.getBoundingClientRect(), d=document.documentElement, pc=(v,all)=>all?Math.round(v/all*1000)/10:0, way=[];
    let n=el;while(n!==document.body&&n.parentElement&&!n.id){way.unshift([...n.parentElement.children].indexOf(n));n=n.parentElement}
    const q=new URLSearchParams({pin:[n===document.body?'':n.id,...way].join('.'),x:pc(x-r.left,r.width),y:pc(y-r.top,r.height),px:pc(x+scrollX,d.scrollWidth),py:pc(y+scrollY,d.scrollHeight),
      theme:d.dataset.theme,open:all('[role=tab][aria-selected=true]').map(t=>t.id).join('.'),screen:innerWidth+'x'+innerHeight});
    return location.origin+location.pathname+'#'+q;
  }
  function write(x,y){
    note.textContent='';place=target(x,y);at=[x+scrollX,y+scrollY];
    if(!form){
      pin=document.createElement('div');pin.className='pin';
      form=document.createElement('form');form.className='composer';form.setAttribute('role','dialog');form.setAttribute('aria-label','Leave feedback');
      form.innerHTML='<label>Your feedback<textarea name="text" required maxlength="1000"></textarea></label><label>Name (optional)<input name="name" autocomplete="name" maxlength="80"></label><input class="trap" type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" aria-hidden="true"><small>René gets this by email through Web3Forms, which also stores your IP address.</small><small><a href="https://web3forms.com/privacy" target="_blank" rel="noopener">Web3Forms privacy (opens a new tab)</a></small><p class="bad" role="alert"></p><div><button type="button">Cancel</button><button class="send">Send</button></div>';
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
    let ok=false, code='';
    const post=async more=>{
      const r=await fetch('https://api.web3forms.com/submit',{method:'POST',signal:stop.signal,headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({
        access_key:KEY,from_name:'Portfolio feedback',message:comment.text,name:comment.name||'No name',botcheck:f.elements.botcheck.checked,...more})});
      code=r.status;return r.ok&&(await r.json()).success===true;
    };
    const title=document.title.split(' – ')[0], position=`${comment.x}% from the left, ${comment.y}% from the top of the ${comment.of}`;
    try{
      ok=await post({subject:`Portfolio comment: ${title}, ${comment.section.slice(0,40)}`,see_the_pin:comment.link,page:location.origin+comment.page,section:comment.section,clicked:comment.on,position,screen:comment.screen});
      if(!ok&&code>=400&&code<500&&code!==429)ok=await post({subject:'Portfolio comment: '+title,position});
    }catch{}
    clearTimeout(late);
    if(ok){
      if(form===f){pin=null;mode(false);btn.focus()}
      say('Thank you! Your comment was sent to René.');
    }else{
      b.removeAttribute('aria-disabled');b.textContent='Send';
      const m='Not sent'+(code?` (error ${code})`:'')+'. Your text is still here: try again, or write to renecapuzzo@gmail.com.';
      if(form===f)bad.textContent=m;else say('Your comment was not sent. You can write to renecapuzzo@gmail.com.');
    }
  }
  btns.forEach(b=>b.onclick=e=>{
    btn=b;
    if(btn.getAttribute('aria-pressed')==='true')return mode(false);
    mode(true);
    if(e.detail===0)write(innerWidth/2,innerHeight/2);else say(matchMedia('(pointer:coarse)').matches?'Tap anywhere to leave feedback':'Click anywhere to leave feedback. Esc to stop');
  });
  addEventListener('keydown',e=>{if(e.key==='Escape'&&layer){e.stopImmediatePropagation();mode(false);btn.focus()}});
  let w=innerWidth;addEventListener('resize',()=>{if(innerWidth!==w){w=innerWidth;all('.pin:not(.is-linked)').forEach(p=>p!==pin&&p.remove())}});
})();

(()=>{
  let shown;
  function go(){
    const q=new URLSearchParams(location.hash.slice(1)), num=k=>(parseFloat(q.get(k))||0)/100;
    shown?.remove();shown=null;
    if(!q.has('pin'))return;
    if(['light','dark'].includes(q.get('theme')))theme(q.get('theme'));
    (q.get('open')||'').split('.').forEach(id=>{const t=document.getElementById(id);if(t?.matches('[role=tab][aria-selected=false]'))t.click()});
    const [id,...way]=q.get('pin').split('.');
    const el=way.reduce((n,i)=>n?.children[+i],id?document.getElementById(id):document.body);
    const mark=shown=document.createElement('div');mark.className='pin is-linked';document.body.append(mark);
    function put(){
      const r=el?.getBoundingClientRect(), d=document.documentElement, there=r&&r.width&&r.height;
      mark.style.left=(there?r.left+scrollX+r.width*num('x'):d.scrollWidth*num('px'))+'px';
      mark.style.top=(there?r.top+scrollY+r.height*num('y'):d.scrollHeight*num('py'))+'px';
      return there;
    }
    const there=put(), screen=q.get('screen')||'';
    scrollTo({top:parseFloat(mark.style.top)-innerHeight/2,behavior:'instant'});
    say((there?'The comment was left here':'This part of the page has changed. The comment was left around here')+(/^\d+x\d+$/.test(screen)?`, on a ${screen.replace('x',' x ')} screen`:'')+'.');
    const watch=new ResizeObserver(()=>mark.isConnected?put():watch.disconnect());watch.observe(document.body);
  }
  const start=()=>document.fonts.ready.then(go);
  if(document.readyState==='complete')start();else addEventListener('load',start);
  addEventListener('hashchange',go);
})();
