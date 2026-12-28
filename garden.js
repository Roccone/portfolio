(()=>{
const view=document.querySelector('.view'), canvas=view.querySelector('canvas'), toggle=view.querySelector('.play'), ctx=canvas.getContext('2d');
const root=document.documentElement, calm=matchMedia('(prefers-reduced-motion:reduce)');
const narrow=matchMedia('(max-width:767px),(min-width:1200px) and (max-width:1411px)');   // the same as in <picture>
const night=()=>root.dataset.theme==='dark';
let left=0;                                              // x of the first column: the narrow drawing starts later

const dot=(x,y,c,w=1,h=1)=>{ctx.fillStyle=c;ctx.fillRect(Math.round(x)-left,Math.round(y),w,h)};
const rows=(x,y,lines,pal,flip)=>lines.forEach((l,j)=>[...l].forEach((k,i)=>pal[k]&&dot(x+(flip?l.length-1-i:i),y+j,pal[k])));
const tint=h=>{const c=[0,2,4].map(i=>parseInt(h.substr(i,2),16)),g=(c[0]+c[1]+c[2])/3;return'rgb('+c.map((v,i)=>Math.round((v+(g-v)*.2)*[.42,.44,.68][i]))+')'};

const GLASS=['...wwwww...','..wggggcw..','.wggwgggcw.','.wgwggrrcw.','.wgggrrrcw.','.wggggrgcw.','..w.ggg.w..'];
const PAPER=['wwwwd','wwwwd','wrrwd','wrrwd','wwwwd','wwbwd','wwbwd','wwbwd','wwwwd','wwwwd'];
const INK={w:'f4fbfd',g:'b5dfe8',c:'7fbccd',r:'d8483c'}, SHEET={w:'f7f1df',d:'d5caaa',r:'d8483c',b:'5c6f8a'};
const evening=p=>Object.fromEntries(Object.entries(p).map(([k,c])=>[k,tint(c)])), day=p=>Object.fromEntries(Object.entries(p).map(([k,c])=>[k,'#'+c]));
const furinInk=[[day(INK),day(SHEET),'#c9b98a','#f3efe2'],[evening(INK),evening(SHEET),tint('c9b98a'),tint('f3efe2')]];
function furin(t,dark){
  const [ink,sheet,cord,top]=furinInk[+dark];
  const wind=dark?0:.45+.55*Math.sin(t*.5)**2;           // gusts
  const at=y=>Math.round(wind*(y<19?1.4*(y-10)/8:1.4+(y-18)*.26)*Math.sin(t*3-(y-10)*.05));
  dot(247,10,top);dot(247,11,top);
  const g=at(16);GLASS.forEach((l,j)=>rows(242+g,12+j,[l],ink));
  for(let y=19;y<23;y++)dot(247+at(y),y,cord);
  PAPER.forEach((l,j)=>rows(245+at(23+j),23+j,[l],sheet));
}

const PUFF=[[0,0,1],[-.8,.35,.7],[.75,.4,.75],[.1,-.55,.6]], LIFE=10, EVERY=2.5;
function smoke(t){
  dot(269,38,'#e0562f',2,2);dot(269,38,Math.sin(t*1.2)>-.3?'#ffb066':'#f08a48');
  const air=new Map();
  for(let n=0;n<LIFE/EVERY;n++){
    const age=(t+n*EVERY)%LIFE, u=age/LIFE, id=Math.floor((t+n*EVERY)/LIFE)*7+n;
    const x=266-age*3-Math.sin(age*.7+id)*u*2, y=35-age*.9-age*age*.14, r=1+u*3;
    const a=.62*Math.min(1,age/.6)*(1-u)**.8;
    PUFF.forEach(([px,py,s],i)=>{const cx=x+px*r*(i%2===id%2?1.15:.9), cy=y+py*r, q=r*s;
      for(let j=Math.floor(cy-q);j<=cy+q;j++)for(let k=Math.floor(cx-q*1.2);k<=cx+q*1.2;k++){
        const d=((k-cx)/1.2)**2+(j-cy)**2;if(d>q*q)continue;
        const key=k+','+j, v=a*(d>q*q*.55?.6:1);if(v>(air.get(key)||0))air.set(key,v)}});
  }
  for(const [key,a] of air){const [x,y]=key.split(',');dot(+x,+y,`rgba(226,222,240,${(Math.ceil(a*8)/8).toFixed(2)})`)}
}

const REST=['...k...k..............', '..kkk.kkk...h.hh.h....', '..kkkkkkk.hhhhhhhhh...', '.kkkkkkkkhhkskkskkhh..', 'kkkkkkkkkhkkskkskkskk.', '.kyykyykkhkkskkskkskkk', 'kkzzkzzkkhkkkkkkkkkkk.', '.kkkkkkkhhhkkkkkkkkkkk', '..hkhkhhhhhhhhhhkkkkk.', '.hhhhhhhhhhhhhhhhkkk..'];
const OUT=[REST[0],...['..kkk.kkk.............', '..kkkkkkk..h.hh.hh.h..', '.kkkkkkkkhhhhhhhhhhh..'],...REST.slice(4)];           // breathing out: the back is one pixel lower
const BODY=['hk....................', 'khk..............k..k.', 'kskk.............kkkk.', '.kkk............kkkkkk', '.hskk..hh.hh.h.hkkkyk.', '..kkhhhhhhhhhhhhkkkkkk', '..kkkskkskkskkhhhkkkk.', '...kkskkskkskkkhhkk...', '...kkhkkkhkkkhkkkh....'];
const STAND=['....kkk......kkk......', '....kkk......kkk......', '....kkkk.....kkkk.....'];
const LEGS=[['...kkk.kk....kk.kkk...', '...kk...kk..kk...kk...', '..kk....kk.kk....kk...'],STAND,['....kkkk.....kkkk.....', '....kk.kk....kk.kk....', '....kkk.k....kkk.k....'],STAND];
const LEAP=['.kkkk...........kkkkk.', 'kkk.................kk'], CROUCH=['...kkkkk.....kkkkkk...'];
const coat=[{k:'#f3e3c3',h:'#fffaf0',s:'#b9793f',e:'#f0d048',z:'#2a1c14'},{k:'#272c3f',h:'#30364c',s:'#1f2334',e:'#ffe14a',z:'#1f2334'}];

const BED=204, UP=224, FLOOR=250, HOME=312;             // sleeps, jumps from, lands on the veranda, is inside
const DOOR=296, PANEL=13;
const ground=x=>x<=UP?58:x<FLOOR?58-11*(x-UP)/(FLOOR-UP)-8*Math.sin(Math.PI*(x-UP)/(FLOOR-UP)):x<262?47:Math.max(45,47-(x-262)/5);
const cat={x:BED,dir:-1,wait:0,wake:0,pose:'rest'}; let door=0;
const BLINKS=[1.7,2.9,3.25], GO=4.2;

function step(dt){
  const dark=night(), goal=dark?HOME:BED, air=cat.x>UP&&cat.x<FLOOR;
  const open=cat.x>258&&!(cat.x===HOME&&dark);
  door=Math.min(1,Math.max(0,door+(open?dt:-dt)/.45));
  if(cat.x===goal){cat.pose=dark?'in':'rest';if(!dark){cat.wake=0;cat.settle=Math.max(0,(cat.settle||0)-dt)}return}
  if(cat.x===BED){cat.settle=0;cat.wake+=dt;if(cat.wake<GO){cat.pose='rest';return}if(cat.wake<GO+.4){cat.pose='stand';cat.dir=1;return}}
  if(cat.wait>0){cat.wait-=dt;return}
  const dir=air?cat.dir:Math.sign(goal-cat.x);           // never turns in the air
  if(dir!==cat.dir){cat.dir=dir;if(cat.x!==HOME){cat.pose='stand';cat.wait=.3;return}}
  if((cat.x===HOME||cat.x>=270&&cat.x<276&&dir>0)&&door<1){cat.pose='stand';return}
  let x=cat.x+dir*dt*(air||cat.pose==='crouch'?46:19);
  const stop=(edge,pose,wait)=>{if((cat.x-edge)*(x-edge)<0||x===edge&&cat.x!==edge){x=edge;cat.pose=pose;cat.wait=wait;return true}};
  if(dir>0?stop(UP,'crouch',.35)||stop(FLOOR,'crouch',.18):stop(FLOOR,'crouch',.35)||stop(UP,'crouch',.18)){cat.x=x;return}
  cat.x=dir>0?Math.min(x,HOME):Math.max(x,BED);
  cat.pose=cat.x>UP&&cat.x<FLOOR?'leap':'walk';
  if(cat.x===BED)cat.settle=.5;
}
const Z=[['zzzz','..z.','.z..','zzzz'],['zzzzz','...z.','..z..','.z...','zzzzz'],['zzzzzz','....z.','...z..','..z...','.z....','zzzzzz']];
function snore(t){
  for(let n=0;n<3;n++){
    const u=((t+3+n*2)%6)/6, z=Z[Math.min(2,Math.floor(u*3))];
    rows(BED+1-u*5+Math.sin(u*9)*1.2,45-u*20-z.length,z,{z:`rgba(20,20,20,${(Math.ceil(Math.min(1,u*8,(1-u)*3)*5)/5).toFixed(1)})`});
  }
}
function drawCat(t,dark){
  if(cat.x===HOME)return;
  const c={...coat[+dark]}, y=ground(cat.x);
  if(cat.pose==='rest'&&!(cat.settle>0)){
    const open=dark&&(paused||cat.wake>.6)&&!BLINKS.some(b=>cat.wake>b&&cat.wake<b+.22);
    const pal={...c,y:open?c.e:c.k,z:open?c.e:c.z};
    rows(cat.x,y-REST.length,!dark&&Math.sin(t*1.7)<0?OUT:REST,pal);if(!dark)snore(t);return;
  }
  const legs=cat.pose==='leap'?LEAP:cat.pose==='crouch'?CROUCH:cat.pose==='walk'?LEGS[Math.floor(cat.x/2.6)&3]:STAND;
  rows(cat.x,Math.round(y)-BODY.length-legs.length,[...BODY,...legs],{...c,y:c.e},cat.dir<0);
}

function draw(t){
  const dark=night(), bg=view.querySelector(dark?'.dusk':'.day');
  ctx.clearRect(0,0,canvas.width,canvas.height);
  if(door>0)dot(DOOR,12,dark?'#c98a45':'#3d2a20',PANEL,33);
  furin(t,dark);if(dark)smoke(t);drawCat(t,dark);
  if(door>0&&bg.complete&&bg.naturalWidth===canvas.width){  // the open panel, and the fixed one, are in front of the cat
    ctx.drawImage(bg,DOOR+PANEL-left,12,7,33,DOOR+PANEL-left,12,7,33);
    const d=Math.round(door*PANEL);ctx.drawImage(bg,DOOR-left,12,PANEL,32,DOOR+d-left,12,PANEL,32);
  }
}

let paused=calm.matches, seen=false, time=0, last=0, frame=0;
function tick(now){
  frame=0;if(paused||!seen)return;
  const dt=(now-last)/1000;
  if(dt>=.08){last=now;for(let d=Math.min(dt,1);d>0;d-=.1){const part=Math.min(d,.1);time+=part;step(part)}draw(time)}   // small steps, so a slow device keeps the same speed
  frame=requestAnimationFrame(tick);
}
const run=()=>{if(!frame&&!paused&&seen){last=performance.now();frame=requestAnimationFrame(tick)}};
function label(){toggle.classList.toggle('is-paused',paused);toggle.setAttribute('aria-label',(paused?'Play':'Pause')+' animation')}
function size(){left=narrow.matches?42:-64;canvas.width=316-left;canvas.height=64;draw(time)}
toggle.onclick=()=>{paused=!paused;label();draw(time);run()};
calm.addEventListener('change',()=>{paused=calm.matches;label();draw(time);run()});
narrow.addEventListener('change',size);
new MutationObserver(()=>draw(time)).observe(root,{attributes:true,attributeFilter:['data-theme']});
new IntersectionObserver(e=>{seen=e.at(-1).isIntersecting;run()}).observe(view);
label();size();
})();
