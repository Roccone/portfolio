(()=>{
const path=document.querySelector('.path'), line=path.querySelector('.dots path'), stops=[...path.querySelectorAll('.stop')];

function draw(){
  const o=path.getBoundingClientRect(), pts=[...path.querySelectorAll('.tile,.way>i')].flatMap(e=>{
    const r=e.getBoundingClientRect(), x=r.left-o.left+r.width/2, y=r.top-o.top;
    if(e.parentNode.matches('.straight'))return [[x,y],[x,y+r.height,'straight']];
    return [[x,y+r.height*(e.tagName==='I'?.5:200/296)]];
  });
  const next=document.querySelector('.after h2').getBoundingClientRect();
  pts.push([next.left-o.left+Math.min(120,next.width/3), next.top-o.top-28]);
  line.setAttribute('d',pts.map(([x,y,how],i)=>{
    if(!i)return `M${x} ${y}`;
    if(how)return `V${y}`;
    const [a,b]=pts[i-1], h=(y-b)*(Math.abs(x-a)>300?.8:.55);
    return `C${a} ${b+h} ${x} ${y-h} ${x} ${y}`;
  }).join(''));
}
new ResizeObserver(draw).observe(path);document.fonts.ready.then(draw);addEventListener('resize',draw);draw();

const mouse=matchMedia('(hover:hover)');let over=null, on=null, asked=false;
function choose(){
  asked=false;
  let best=over;
  if(!best){
    let near=innerHeight*.24;
    for(const s of stops){const r=s.querySelector('.tile').getBoundingClientRect(), d=Math.abs(r.top+r.height*.6-innerHeight/2);if(d<near){near=d;best=s}}
  }
  if(best===on)return;
  on?.classList.remove('is-on');best?.classList.add('is-on');on=best;
}
const ask=()=>{if(!asked){asked=true;requestAnimationFrame(choose)}};
stops.forEach(s=>{
  s.addEventListener('pointerenter',e=>{if(mouse.matches&&e.pointerType!=='touch'){over=s;ask()}});
  s.addEventListener('pointerleave',()=>{if(over===s){over=null;ask()}});
});
addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);choose();
})();
