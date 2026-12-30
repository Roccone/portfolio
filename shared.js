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

(()=>{
  const b=$('.theme'), calm=matchMedia('(prefers-reduced-motion:reduce)');
  b.innerHTML=`<span>Theme</span><svg class="plug" viewBox="0 0 56 72" aria-hidden="true">
<path class="solid" d="M24.200 2c9.800 7.700 19.300 16.200 28.700 24.700.1 9.700.3 19.500 0 29.300-9.400-8.500-19-16.800-28.800-24.900.2-9.700-.2-19.400.1-29.100z"/><path d="M24.200 2c10.400 6.500 20.600 13.700 30.700 20.900.2 9.900.3 19.800 0 29.700l-2 3.400M52.900 26.700l2-3.800"/>
<g class="hole" transform="rotate(-14 37 26.500)"><ellipse class="solid" cx="37" cy="26.500" rx="6.200" ry="9.300"/><path d="M33.300 21.300c-1 4.600-.2 8.900 3 11.900" stroke-width="1.200"/><path class="dot" d="M36.300 24.300v3.400M39.600 24.300v3.400"/></g>
<g class="lead"><path class="cable"/><path class="core"/><g class="body"><path class="pins"/><path class="solid" d="M-7 3.200c-.2 4.600 1.600 8.200 4.500 10.300 1.600.7 3.400.7 5 0 2.900-2.100 4.700-5.700 4.500-10.300"/><path class="solid" d="M-7.100 0c0-1.700 3.100-2.900 7.100-2.900S7.100-1.700 7.100 0v3.200c0 1.700-3.100 3-7.100 3s-7.100-1.300-7.100-3z"/><path class="band" d="M-7.100 0c0 1.700 3.100 2.900 7.100 2.900S7.100 1.700 7.100 0v3.200c0 1.700-3.100 3-7.100 3s-7.100-1.300-7.100-3z"/></g></g></svg><span></span>`;
  const plug=b.querySelector('.body'), pins=b.querySelector('.pins'), lines=[b.querySelector('.cable'),b.querySelector('.core')], word=b.lastChild;
  const FLOOR=[16,50,-7,1,5], LIFT=[18,43.500,16,1,8], NEAR=[25.500,28.500,80,1,9], IN=[35.300,26.800,80,0,11], TUG=[33.300,27.200,80,.25,11];
  let at, run=0, over=false, busy=false, pop, want='dark';
  try{if(localStorage.getItem('theme')==='light')want='light'}catch{}
  function pose(p){
    at=p;const [x,y,r,show,stiff]=p, a=r*Math.PI/180, s=Math.sin(a), c=Math.cos(a);
    plug.setAttribute('transform',`translate(${x} ${y}) rotate(${r})`);
    pins.setAttribute('d',show>.05?`M-2.700-1v${-7*show}M2.700-1v${-7*show}`:'');
    const n=v=>v.toFixed(2), tx=x-13.500*s, ty=y+13.500*c, d=`M${n(tx)} ${n(ty)}C${n(tx-stiff*s)} ${n(ty+stiff*c)} 13 60 -4 60.500S-30 59 -60 60`;
    lines.forEach(l=>l.setAttribute('d',d));
  }
  function move(to,ms,curve,done){
    const from=at, start=performance.now(), me=++run;
    if(calm.matches){pose(to);done?.();return}
    requestAnimationFrame(function step(now){
      if(me!==run)return;
      const x=Math.min(1,Math.max(0,(now-start)/ms)), e=curve(x);pose(from.map((v,i)=>v+(to[i]-v)*e));
      x<1?requestAnimationFrame(step):done?.();
    });
  }
  const soft=x=>x*x*(3-2*x), push=x=>x**2.200, out=x=>1-(1-x)**3;
  const fall=x=>x<.7?(x/.7)**2:1-.09*Math.sin(Math.PI*(x-.7)/.3);
  const rest=()=>want==='light'?(over&&!calm.matches?TUG:IN):(over&&!calm.matches?LIFT:FLOOR);
  function click(){
    pop?.remove();
    const wall=b.querySelector('.plug .solid').getBoundingClientRect(), i=document.createElement('i');
    const say=want==='light'?'click':'clack', l=want==='light'?7.500:5.500, r=44-l;
    pop=i;i.className='click';i.setAttribute('aria-hidden','true');
    const art=`<path d="M${l} 8l-4-2.200M${l-.500} 11.700l-4.500.1M${l} 15.200l-4 2.300M${r} 8l4-2.200M${r+.500} 11.700l4.500-.1M${r} 15.200l4 2.300"/><text x="22" y="16" text-anchor="middle">${say}</text>`;
    i.innerHTML=`<svg viewBox="0 0 44 22"><g class="halo">${art}</g>${art}</svg>`;
    i.style.left=wall.left+wall.width*.5+15.500-22+'px';
    i.style.top=wall.top+wall.height*.23-2-11+'px';
    document.body.append(i);setTimeout(()=>i.remove(),900);
  }
  function name(){document.documentElement.dataset.theme=want;const w=want==='light'?'Light':'Dark';word.textContent=w;b.setAttribute('aria-label',`Theme: ${w}. Switch to ${want==='light'?'dark':'light'}`)}
  const contact=()=>{name();click()}, end=()=>{busy=false;if(at!==rest())move(rest(),160,soft)};
  b.onclick=()=>{
    want=want==='light'?'dark':'light';busy=true;
    try{localStorage.setItem('theme',want)}catch{}
    if(calm.matches){run++;pose(rest());contact();busy=false;return}
    if(want==='light')move(NEAR,230,soft,()=>move(IN,90,push,()=>{contact();end()}));
    else move(NEAR,110,push,()=>{contact();move(FLOOR,330,fall,end)});
  };
  b.addEventListener('pointerenter',e=>{if(e.pointerType==='touch')return;over=true;if(!busy)move(rest(),180,out)});
  b.addEventListener('pointerleave',()=>{over=false;if(!busy)move(rest(),want==='dark'?240:120,want==='dark'?fall:soft)});
  b.addEventListener('focus',()=>{if(b.matches(':focus-visible')){over=true;if(!busy)move(rest(),180,out)}});
  b.addEventListener('blur',()=>{over=false;if(!busy)move(rest(),160,soft)});
  name();pose(rest());
})();

function clickAway(closer){
  let eat=false;
  document.addEventListener('pointerdown',e=>{eat=closer(e);if(eat)e.stopPropagation()},true);
  document.addEventListener('click',e=>{if(eat&&e.detail){e.preventDefault();e.stopPropagation()}eat=false},true);
}

const PIN='<svg viewBox="0 0 24 24" aria-hidden="true"><g transform="rotate(45 12 12)"><path class="body" d="M8 2.500h8M9.200 2.500v6L6.500 12.500h11l-2.700-4v-6"/><path d="M12 12.500V21"/></g></svg>';

(()=>{
  $('.toolbar')?.remove();
  const row=$('.theme').closest('li'), group=row.parentElement, wall=document.createElement('ul');
  const li=document.createElement('li');li.className='say';
  li.innerHTML='<button class="say-it" type="button" aria-pressed="false" aria-label="Leave feedback"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20v-8a8 8 0 118 8z"/></svg><svg class="x" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg><span>Feedback</span></button>';
  group.prepend(li);wall.className='wall';wall.append(row);group.after(wall);
  const btns=all('.say-it');let layer,pin,form,place,at,btn=btns[0];
  function mode(o){
    btns.forEach(b=>b.setAttribute('aria-pressed',o));
    if(o&&!layer){layer=document.createElement('div');layer.className='catch';layer.onclick=e=>write(e.clientX,e.clientY);document.body.append(layer);hold()}
    if(!o){layer?.remove();layer=null;drop();close()}
  }
  const mouse=()=>matchMedia('(hover:hover) and (pointer:fine)').matches, words=()=>(mouse()?'Click':'Tap')+' where you want to leave the feedback';
  let held, hand=[0,0];
  function carry(){
    if(!held)return;
    held.style.transform=`translate(${hand[0]}px,${hand[1]}px)`;
    held.classList.toggle('left',hand[0]+54+held.lastChild.offsetWidth>innerWidth);held.classList.toggle('low',hand[1]<68);
  }
  function hold(){
    if(!mouse())return;
    held=document.createElement('div');held.className='held';held.setAttribute('aria-hidden','true');held.innerHTML=`<i>${PIN}</i><p>${words()}</p>`;
    document.body.append(held);carry();
  }
  function drop(){held?.remove();held=null}
  const seen=e=>{hand=[e.clientX,e.clientY];if(held)held.hidden=!e.target.closest?.('.catch,.say-it');carry()};
  addEventListener('pointermove',seen);addEventListener('pointerdown',seen,true);
  document.documentElement.addEventListener('pointerleave',()=>{if(held)held.hidden=true});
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
    note.textContent='';drop();place=target(x,y);at=[x+scrollX,y+scrollY];
    if(!form){
      pin=document.createElement('div');pin.className='pin';pin.innerHTML=PIN;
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
    if(e.detail===0)write(innerWidth/2,innerHeight/2);else say(words()+(mouse()?'. Esc to stop':''));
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
    const mark=shown=document.createElement('div');mark.className='pin is-linked';mark.innerHTML=PIN;document.body.append(mark);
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
