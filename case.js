const parts=all('[data-name]'), list=$('.right'), index=$('.index');
$('.layers ul').innerHTML=parts.map(p=>`<li><a class="l${p.dataset.level||0}" href="#${p.id}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3v18M16 3v18M3 8h18M3 16h18"/></svg>${p.dataset.name}</a></li>`).join('');
const links=all('.layers a');
let since=0;
function open(o){if(o&&!list.classList.contains('is-open'))since=Date.now();list.classList.toggle('is-open',o);index.setAttribute('aria-expanded',o)}
let mouse=false, wait;
[index,list].forEach(el=>{
  el.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){mouse=true;clearTimeout(wait);open(true)}});
  el.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'){mouse=false;wait=setTimeout(()=>open(false),250)}});
  el.addEventListener('focusout',e=>{if(e.relatedTarget&&!e.relatedTarget.closest('.right,.index'))open(false)});
});
index.onclick=e=>{
  open(mouse||!list.classList.contains('is-open'));
  if(!e.detail)(links.find(a=>a.hasAttribute('aria-current'))||links[0]).focus();
};
links.forEach(a=>a.addEventListener('click',e=>{if(e.detail&&Date.now()-since<400)e.preventDefault();else open(false)}));
addEventListener('keydown',e=>{if(e.key==='Escape'&&list.classList.contains('is-open')){open(false);index.focus()}});
clickAway(e=>{
  if(!list.classList.contains('is-open')||e.target.closest('.right,.index'))return false;
  open(false);return e.pointerType!=='mouse';
});

$('.index-bar').insertAdjacentHTML('beforeend','<svg class="index-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6h11M13 12h7M13 18h7"/><path d="M4 6h.01M8 12h.01M8 18h.01" stroke-width="3" stroke-linecap="round"/></svg>');
$('.layers').insertAdjacentHTML('beforeend','<hr><label class="index-only"><input type="checkbox">Icon only</label>');
const only=$('.index-only input'), saved=()=>{try{return localStorage.getItem('index-icon')}catch{return null}};
function shape(){const s=saved()??only.dataset.now, on=s?s==='yes':innerWidth<1200;only.checked=on;document.documentElement.dataset.index=on?'icon':'bar'}
only.onchange=()=>{const v=only.checked?'yes':'no';only.dataset.now=v;try{localStorage.setItem('index-icon',v)}catch{}shape()};
only.parentElement.addEventListener('click',e=>{if(e.detail&&Date.now()-since<400)e.preventDefault()});
addEventListener('resize',shape);shape();

function where(){
  let n=parts.filter(p=>p.getBoundingClientRect().top<100).length-1;
  if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)n=parts.length-1;
  n=Math.max(0,n);
  parts.forEach((p,i)=>p.classList.toggle('is-now',i===n));
  links.forEach((a,i)=>i===n?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));
  $('.index b').textContent=parts[n].dataset.name;
  const cover=$('.cover'), top=innerWidth<768?n<1:cover&&cover.getBoundingClientRect().bottom>innerHeight-108;
  index.classList.toggle('is-off',top&&!list.classList.contains('is-open'));
}
addEventListener('scroll',where,{passive:true});addEventListener('resize',where);where();
