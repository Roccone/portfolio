(()=>{
const root=document.documentElement, still=matchMedia('(prefers-reduced-motion:reduce)');

const rail=$('.rail'), track=rail.querySelector('ul'), here=track.querySelector('[aria-current]');
const solid=(d,x,y,deep,face,side)=>{
  const copies=Array.from({length:deep+1},(_,i)=>deep-i).map(i=>`<path d="${d}" transform="matrix(.84 .54 0 1 ${x+i*.84} ${y-i*.54})"/>`).join('');
  return `<g fill="${side}" stroke-width="2.600">${copies}</g><g fill="${side}" stroke="none">${copies}</g><path d="${d}" fill="${face}" stroke-width=".9" transform="matrix(.84 .54 0 1 ${x} ${y})"/>`;
};
const BASE='<path fill="#a36a34" d="M2 24v5l34 22 34-22v-5z"/><path fill="#7d4c22" stroke="none" d="M36 46v4l33-21.500v-4z"/><path fill="url(#space)" d="M36 2l34 22-34 22L2 24z"/><path fill="none" stroke="#fff8e6" stroke-opacity=".8" stroke-width="1.200" d="M5 24L36 4.300 67 24"/>', ART=[
  '<path fill="url(#wood)" d="M22 14v10l14 9V20z"/><path fill="url(#wood2)" d="M50 14v10l-14 9V20z"/><path fill="#2a160a" stroke="none" d="M26 27v-7.500l6 3.800v7.500z"/><path fill="url(#straw)" d="M36-6L18 13.500l2 2.500 3.300-.2 2.200 3 3.300-.1 2.200 2.800 2.800-.2L36 23.500z"/><path fill="url(#straw2)" d="M36-6l18 19.500-2 2.500-3.300-.2-2.200 3-3.300-.1-2.200 2.800-2.800-.2L36 23.500z"/><path fill="none" stroke-width="1" stroke-opacity=".6" d="M27.500 4l2.500 3 2.500-.1L36 10l3.500-3.100 2.500.1 2.500-3"/>',
  '<path fill="#6b3d1a" stroke="none" d="M28 27l6-2.500 7 1.500 3.500 3.500-5.500 2.500-7-1.500z"/>'+solid('M-2.400 0L-3.800-22.500H3.800L2.400 0z',35.2,29,2,'url(#steel)','#66757e')+solid('M-8.500-21.500V-25.500H8.500V-21.500z',34.8,29.2,3,'url(#gold)','#8a5516')+solid('M-2-25.500V-33H2V-25.500z',35.4,29,2,'url(#red)','#5c1a0f'),
  solid('M0-26.500c3.400 0 5.200 2.600 4.800 5.400-.2 1.400-.7 2.500-1.400 3.200 4 1.300 8.600 3.200 9.100 5.800.2 2.300-2.500 2.600-6.500 2.100.8 2.800 2.800 5.300 3.700 8.200.4 1.200-.3 1.700-1.200 1.700H3.900c-1.100 0-1.600-.5-2-1.400L0-4.700-1.900-1.500c-.4.900-.9 1.400-2 1.400h-4.600c-.9 0-1.600-.5-1.200-1.700.9-2.900 2.900-5.400 3.700-8.200-4 .5-6.700.2-6.500-2.100.5-2.600 5.100-4.500 9.100-5.800-.7-.7-1.200-1.800-1.400-3.200C-5.200-23.900-3.400-26.500 0-26.500z',33.8,26.5,4,'url(#coral)','#84200f')];
track.querySelectorAll('a').forEach((a,i)=>a.insertAdjacentHTML('afterbegin',`<svg class="base" viewBox="0 0 72 52" aria-hidden="true">${BASE}<g filter="url(#cut)">${ART[i]}</g></svg>`));
track.querySelector('.more button')?.insertAdjacentHTML('afterbegin',`<svg class="base" viewBox="0 0 72 52" aria-hidden="true">${BASE}<g filter="url(#cut)"><path fill="#2a160a" stroke-width="1.500" d="M14 22v3.500a7 4.500 0 0014 0V22z"/><ellipse cx="21" cy="22" rx="7" ry="4.500" fill="url(#coral)"/><path fill="#2a160a" stroke-width="1.500" d="M29 22v3.500a7 4.500 0 0014 0V22z"/><ellipse cx="36" cy="22" rx="7" ry="4.500" fill="url(#gold)"/><path fill="#2a160a" stroke-width="1.500" d="M44 22v3.500a7 4.500 0 0014 0V22z"/><ellipse cx="51" cy="22" rx="7" ry="4.500" fill="url(#blue)"/></g></svg>`);
track.insertAdjacentHTML('beforeend','<svg class="cube" viewBox="0 0 40 46" aria-hidden="true"><path fill="#8cc1f7" d="M20 1.500L38 13 20 24.500 2 13z"/><path fill="#2f7fe0" d="M2 13l18 11.500v20L2 33z"/><path fill="#1b57a6" d="M38 13L20 24.500v20L38 33z"/></svg>');
const cube=track.lastElementChild;
const ray=(d,n,from,fill)=>Array.from({length:n},(_,i)=>`<path fill="${fill}" d="${d}" transform="rotate(${from+i*360/n} 50 50)"/>`).join('');
$('.theme').insertAdjacentHTML('beforeend',`<i class="coin" aria-hidden="true">
<svg viewBox="0 0 100 100"><path fill="#27406b" stroke="none" d="M0 0h100v100H0z"/>
<g stroke="#f3dfae" stroke-width="2.600">${Array.from({length:12},(_,i)=>`<path d="M50 5v7" transform="rotate(${i*30} 50 50)"/>`).join('')}</g>
<path fill="#f6e3b0" stroke-linejoin="round" d="M60 17C36 13 17 29 17 50s19 37 43 33c-7-2-12-6-13-11 0-3 3-3 5-5-3 0-3-2-1-3 2 0 3-1 3-2-3-1-3-3 0-4 4 0 7-1 7-3-1-4-6-7-7-12-1-10 1-19 6-26z"/>
<path d="M36 44c3-4 8-5 12-3M37 48c3-2 7-2 9 0-2 3-7 3-9 0zM44 64c2 2 4 2 6 1"/><circle cx="42" cy="48.500" r="1.300" fill="#241c15"/>
<path fill="#f6e3b0" stroke-width="1.500" d="M76 34l2 5 5 1-4 3 1 6-4-3-5 3 1-6-4-3 6-1zM74 59l1.500 4 4 .5-3 2.500 1 4-3.500-2-4 2 1-4-3-2.500 4-.5z"/></svg>
<svg viewBox="0 0 100 100"><path fill="#f7ead0" stroke="none" d="M0 0h100v100H0z"/>
${ray('M50 5c6 6-5 10 1 16 3 3 4 5 4 9H45c0-7 5-8 2-14-2-5 0-8 3-11z',8,22.5,'#e2582a')}${ray('M50 4l6.500 27h-13z',8,0,'#f5b52e')}
<circle cx="50" cy="50" r="23" fill="#f9ce54"/>
<path d="M34 44c3-4 8-4 11-1M55 43c3-3 8-3 11 1M36 48c2-2 6-2 8 0-2 3-6 3-8 0zM56 48c2-2 6-2 8 0-2 3-6 3-8 0zM47 44c1 4 0 8-2 11 1 2 4 2 6 1M43 62c4-2 10-2 14 0-4 4-10 4-14 0z"/>
<g fill="#241c15"><circle cx="40" cy="48.200" r="1.200"/><circle cx="60" cy="48.200" r="1.200"/></g></svg></i>`);
const token=(b,name,art)=>{if(b){b.classList.add('tok',name);b.insertAdjacentHTML('afterbegin',`<svg class="pic" viewBox="0 0 48 48" aria-hidden="true">${art}</svg>`)}};
token(rail.querySelector('[data-mail]'),'t-mail','<g transform="rotate(-24 24 24)"><path fill="url(#roll)" d="M5 16.500h37v15H5c-2.200 0-3.700-3.400-3.700-7.500S2.800 16.500 5 16.500z"/><ellipse cx="42" cy="24" rx="4.200" ry="7.500" fill="#e6bf7c"/><path fill="none" stroke-width="1.200" d="M42.300 19.800c2 .6 2.500 7.200-.2 8-1.900.2-2.500-5-.6-5.800 1.200-.2 1.400 2.600.5 3.400"/><path fill="none" stroke="#8a5a2c" stroke-width="1.200" d="M3 28c10-1.600 24-1.300 36.500-.4"/><path fill="url(#band)" d="M18.500 16.500h7c-1.200 4.600-1.200 10.400 0 15h-7c-1.200-4.600-1.200-10.400 0-15z"/></g><path fill="url(#red)" d="M19 28.500l-3.500 11.800 4.300-2 2.700 3.700 2.500-11z"/><path fill="url(#red)" d="M21.500 18.300c2.300-.9 3.800.4 5.200 1.700 1.900.8 2.200 2.700 2 4.500.3 2.100-.9 3.500-2.500 4.600-1.500 1.500-3.300 1.500-5.100.8-2.100-.2-3.400-1.600-3.800-3.500-.8-1.900-.2-3.600 1-5 .6-1.700 1.600-2.700 3.200-3.100z"/><circle cx="22.800" cy="24.300" r="3" fill="none" stroke="#7a1a10" stroke-width="1.200"/>');
const SAY='<path fill="#fffaf0" d="M9 8h30c3 0 5 2 5 5v15c0 3-2 5-5 5H24l-10 8 1.500-8H9c-3 0-5-2-5-5V13c0-3 2-5 5-5z"/><g stroke-width="1.300"><circle cx="14" cy="20.500" r="3.300" fill="url(#coral)"/><circle cx="24" cy="20.500" r="3.300" fill="url(#gold)"/><circle cx="34" cy="20.500" r="3.300" fill="url(#blue)"/></g>';
token(rail.querySelector('.say button'),'t-say',SAY);
const say=$('.toolbar .say-it');
if(say){
  say.querySelector('svg').classList.add('a');
  say.insertAdjacentHTML('afterbegin',`<svg class="pic b" viewBox="0 0 48 48" aria-hidden="true">${SAY}</svg>`);
  say.dataset.side=rail.dataset.side;
}
{
  let held, at=[0,0];
  const place=()=>{
    if(!held)return;
    const p=held.lastChild;
    held.style.transform=`translate(${at[0]}px,${at[1]}px)`;
    held.classList.toggle('left',at[0]+54+p.offsetWidth>innerWidth);held.classList.toggle('low',at[1]<68);
  };
  const drop=()=>{held?.remove();held=null};
  const seen=e=>{
    at=[e.clientX,e.clientY];
    if(held)held.hidden=!e.target.closest?.('.catch,.toolbar');
    place();
  };
  addEventListener('pointermove',seen);addEventListener('pointerdown',seen,true);
  document.documentElement.addEventListener('pointerleave',()=>{if(held)held.hidden=true});
  new MutationObserver(()=>{
    const choosing=$('.catch')&&!$('.composer');
    if(!choosing)return drop();
    if(held||root.dataset.profile!=='game')return;
    const mouse=matchMedia('(hover:hover) and (pointer:fine)').matches, words=(mouse?'Click':'Tap')+' where you want to leave the feedback';
    $('.note').textContent=words+(mouse?'. Esc to stop':'');
    if(!mouse)return;
    held=document.createElement('div');held.className='held';held.setAttribute('aria-hidden','true');held.innerHTML=`<i></i><p>${words}</p>`;
    document.body.append(held);place();
  }).observe(document.body,{childList:true});
}
token(rail.querySelector('[href*="linkedin"]'),'t-in','<path fill="url(#in)" d="M7 5h34c1.200 0 2 .8 2 2v34c0 1.200-.8 2-2 2H7c-1.200 0-2-.8-2-2V7c0-1.200.8-2 2-2z"/><path fill="#fff" stroke="none" d="M14.500 10.500a3.200 3.200 0 110 6.400 3.200 3.200 0 010-6.400zM10.500 19.500h7.200v15.300l1.500 2.200h-8.700l1.300-2.200V21.700zM21 19.500h6v2.200c1.400-1.700 3.200-2.600 5.300-2.600 3.700 0 5.500 2.500 5.500 6.500v9.200l1.300 2.200h-8l1.200-2.200v-8.300c0-2.100-.8-3.100-2.300-3.100-1.700 0-2.700 1.200-2.700 3.300v8.100l1.200 2.200H21l1.300-2.200V21.700z"/>');
rail.querySelectorAll('[aria-label="Download CV"]').forEach(b=>token(b,'t-cv','<path fill="url(#sheet)" d="M9.500 9c1.500 9-1 19 .5 30h28.500c1.200-10-1.200-20 0-30z"/><path fill="url(#roll)" d="M6.500 4h35v8.500h-35z"/><path fill="url(#roll)" d="M6.500 36h35v8.500h-35z"/><g fill="#d9a962"><ellipse cx="6.500" cy="8.250" rx="2.800" ry="4.250"/><ellipse cx="41.500" cy="8.250" rx="2.800" ry="4.250"/><ellipse cx="6.500" cy="40.250" rx="2.800" ry="4.250"/><ellipse cx="41.500" cy="40.250" rx="2.800" ry="4.250"/></g><g fill="#5a2f14" stroke="none"><ellipse cx="6.500" cy="8.250" rx="1" ry="1.900"/><ellipse cx="41.500" cy="8.250" rx="1" ry="1.900"/><ellipse cx="6.500" cy="40.250" rx="1" ry="1.900"/><ellipse cx="41.500" cy="40.250" rx="1" ry="1.900"/></g><path fill="url(#red)" stroke-width="1.200" d="M14 16.500h7v7h-7z"/><path fill="none" stroke="#5a2f14" stroke-width="1.900" stroke-linecap="round" d="M25 18h9M25 22.500h7M15 27.500h19M15 32h14"/>'));
function to(a){
  if(!a)return;
  const s=a.querySelector('.base'), q=s.getBoundingClientRect(), t=track.getBoundingClientRect();
  if(!q.width)return;
  const k=parseFloat(getComputedStyle(cube).width)/40;if(!k)return;
  cube.style.transform=`translate(${q.left-t.left+q.width/2-20*k}px,${q.top-t.top+q.height*24/52-33*k}px)`;
}
const settle=()=>{cube.classList.remove('is-ready');to(here);cube.getBoundingClientRect();cube.classList.add('is-ready')};
track.querySelectorAll('a').forEach(a=>{a.addEventListener('pointerenter',()=>to(a));a.addEventListener('focus',()=>to(a))});
track.addEventListener('pointerleave',()=>to(here));track.addEventListener('focusout',()=>to(here));
addEventListener('resize',settle);settle();document.fonts.ready.then(settle);

const pop=$('.pop');
if(pop){
  const parts=[['.top','X'],['h1','X'],['.rail','Y'],['.slot','Y'],['.col','Y'],['.wins','X'],['.toolbar .say-it','Y']].map(([s,axis])=>({el:$(s),axis}));
  const [designer,maker]=pop.querySelectorAll(':scope>button'), prof=$('.prof');
  function mark(p){
    [[designer,p==='design'],[maker,p==='game']].forEach(([b,on])=>{b.setAttribute('aria-pressed',on);b.querySelector('span').textContent=on?'✓':''});
    prof.setAttribute('aria-label','Switch profile. Now: '+(p==='game'?'Board game designer':'Product designer'));
  }
  let busy=false, next=null;
  async function go(p){
    profiles(false);prof.focus({preventScroll:true});
    if(busy){next=p;return}
    if(root.dataset.profile===p)return;
    busy=true;
    if(pic.classList.contains('is-selected'))select(false);tools(false);
    mark(p);try{localStorage.setItem('profile',p)}catch{}
    if(p==='game')root.dataset.profile=p;
    const swap=el=>{el.dataset.side=p;if(el===rail)settle()};
    if(still.matches)parts.forEach(x=>swap(x.el));
    else await Promise.all(parts.map(async({el,axis},i)=>{
      const at=d=>({transform:`perspective(1400px) rotate${axis}(${d}deg)`}), wait=i*70;
      await el.animate([at(0),at(90)],{duration:230,delay:wait,easing:'cubic-bezier(.5,0,.9,.6)',fill:'forwards'}).finished.then(a=>{swap(el);a.cancel()});
      await el.animate([at(-90),at(8),at(0)],{duration:420,easing:'cubic-bezier(.2,.7,.3,1)'}).finished;
    }));
    root.dataset.profile=p;settle();draw();busy=false;
    if(next){const n=next;next=null;go(n)}
  }
  designer.onclick=()=>go('design');maker.onclick=()=>go('game');
  mark(root.dataset.profile);
}

const show=$('.show');
if(!show)return;
const big=show.querySelector('.big'), canvas=show.querySelector('canvas'), ctx=canvas.getContext('2d');
const AURA={sukkube:[[70,255,140],[20,190,95]],so24:[[77,179,255],[245,95,195]],spara:[[255,70,45],[255,140,60]]};
let from=null, frame=0, closing=false;

function place(li){
  const r=li.getBoundingClientRect(), b=big.offsetWidth, turn=parseFloat(getComputedStyle(li).getPropertyValue('--r'))||0;
  return `translate(${r.left+r.width/2-innerWidth/2}px,${r.top+r.height/2-innerHeight/2}px) scale(${li.offsetWidth*scale()/b}) rotateZ(${turn}deg) rotateY(0deg)`;
}
const DONE='translate(0px,0px) scale(1) rotateZ(0deg) rotateY(180deg)';
function open(li){
  from=li;const g=li.dataset.game;
  show.className='show g-'+g;show.setAttribute('aria-label',li.querySelector('.gname').textContent);
  big.replaceChildren(li.querySelector('.gface').cloneNode(true),li.querySelector('template').content.firstElementChild.cloneNode(true));
  show.showModal();
  const read=big.querySelector('.gread');(read||show.querySelector('.shut')).focus({preventScroll:true});
  big.style.transform=DONE;
  if(still.matches)return;
  const start=place(li);li.firstElementChild.classList.add('is-out');
  big.animate([{transform:start},{transform:DONE}],{duration:750,easing:'cubic-bezier(.25,.8,.25,1)'});
  show.querySelector('.halo').animate([{opacity:0},{opacity:0,offset:.45},{opacity:1}],{duration:900});
  aura(AURA[g],g==='so24');
}
async function close(){
  if(closing||!show.open)return;closing=true;
  if(!still.matches){
    cancelAnimationFrame(frame);ctx.clearRect(0,0,canvas.width,canvas.height);
    show.querySelector('.halo').animate([{opacity:1},{opacity:0}],{duration:150,fill:'forwards'});
    await big.animate([{transform:DONE},{transform:place(from)}],{duration:380,easing:'cubic-bezier(.4,0,.3,1)'}).finished;
    show.querySelector('.halo').getAnimations().forEach(a=>a instanceof CSSAnimation||a.cancel());
  }
  const b=from.querySelector('button');b.classList.remove('is-out');show.close();b.focus({preventScroll:true});closing=false;
}
all('.games li').forEach(li=>li.querySelector('button').onclick=()=>open(li));
show.addEventListener('cancel',e=>{e.preventDefault();close()});
show.onclick=e=>{if(!e.target.closest('.big')||e.target.closest('.shut'))close()};

function aura([one,two],turns){
  const soft=c=>{const s=document.createElement('canvas');s.width=s.height=64;const x=s.getContext('2d'), g=x.createRadialGradient(32,32,0,32,32,32);
    g.addColorStop(0,`rgba(${c},.55)`);g.addColorStop(.4,`rgba(${c},.2)`);g.addColorStop(1,`rgba(${c},0)`);x.fillStyle=g;x.fillRect(0,0,64,64);return s};
  const sprites=[soft(one),soft(two)], bits=[], t0=performance.now();let last=t0, owed=0;
  cancelAnimationFrame(frame);
  (function tick(now){
    if(!show.open)return;
    frame=requestAnimationFrame(tick);
    if(canvas.width!==innerWidth||canvas.height!==innerHeight){canvas.width=innerWidth;canvas.height=innerHeight}
    const dt=Math.min(.05,Math.max(0,(now-last)/1000)), t=(now-t0)/1000;last=now;
    const w=big.offsetWidth, h=big.offsetHeight, cx=innerWidth/2, cy=innerHeight/2, k=w/360;
    const burst=t>.35&&t<.75;
    owed+=dt*(t<.35?0:burst?620:170);
    for(;owed>1;owed--){
      let p=Math.random()*2*(w+h), x, y, nx=0, ny=0;
      if(p<w){x=p;y=0;ny=-1}else if((p-=w)<h){x=w;y=p;nx=1}else if((p-=h)<w){x=p;y=h;ny=1}else{x=0;y=p-w;nx=-1}
      const v=(burst?90+Math.random()*260:18+Math.random()*55)*k, side=(Math.random()-.5)*60*k;
      bits.push({x:cx-w/2+x-nx*8,y:cy-h/2+y-ny*8,vx:nx*v+ny*side,vy:ny*v+nx*side-22*k,age:0,life:.7+Math.random()*1.1,size:(Math.random()<.22?7+Math.random()*9:42+Math.random()*62)*k,
        c:Math.random()<(turns?.5-.5*Math.cos(t*Math.PI/2.200):.4)?1:0});
    }
    ctx.clearRect(0,0,canvas.width,canvas.height);ctx.globalCompositeOperation='lighter';
    for(let i=bits.length;i--;){
      const b=bits[i];b.age+=dt;if(b.age>b.life){bits.splice(i,1);continue}
      b.x+=(b.vx+Math.sin(now/400+b.y/40)*14*k)*dt;b.y+=b.vy*dt;b.vx*=1-1.2*dt;
      const a=b.age/b.life, s=b.size*(1-.35*a);ctx.globalAlpha=Math.sin(Math.PI*Math.min(1,a*1.150+.08))*.8;if(ctx.globalAlpha>0)ctx.drawImage(sprites[b.c],b.x-s/2,b.y-s/2,s,s);
    }
    ctx.globalAlpha=1;
  })(t0);
}
})();

document.querySelector('.stat.hp')?.addEventListener('click',e=>{
  if(!matchMedia('(max-width:767px)').matches)return;
  const hide=e.currentTarget.getBoundingClientRect().bottom+110-(innerHeight-72);
  if(hide>0)scrollBy({top:hide,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
});
