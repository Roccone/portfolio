(()=>{
const box=document.querySelector('.fire-sticker'); if(!box)return;
const img=box.querySelector('img'), stop=document.querySelector('.fish button'), calm=matchMedia('(prefers-reduced-motion:reduce)');
const W=592, H=720, {sin,PI,hypot}=Math, ease=v=>(v=Math.min(1,Math.max(0,v)),v*v*(3-2*v));
const cv=document.createElement('canvas'); cv.width=W; cv.height=H; cv.setAttribute('aria-hidden','true');
const c=cv.getContext('2d',{willReadFrequently:true});

const free=(x,y)=>ease((hypot((x-295)/207,(y-503)/176)-1)/.7)*ease((hypot((x-300)/104,(y-288)/66)-1)/.9)*ease((565-y)/110);
const sparks=[[301,89,41,119,6.5,0],[137,95,43,95,5.6,2.2],[282,207,19,36,5,3.6]];
const drops=[[198,464,19,35,7,0],[239,495,21,50,8.5,3.1],[372,475,21,38,7.7,5.2],[402,426,17,31,6.6,1.8]];
let src, out, spots, rest, sweat, halo, eyes;

function prepare(){
  c.drawImage(img,0,0,W,H);
  const border=(w,h)=>{const e=[];for(let i=0;i<w;i++)e.push(i,(h-1)*w+i);for(let j=0;j<h;j++)e.push(j*w,j*w+w-1);return e};
  const flood=(w,h,is)=>{const on=new Uint8Array(w*h), todo=border(w,h);while(todo.length){const p=todo.pop();if(p<0||p>=w*h||on[p]||!is(p*4))continue;on[p]=1;if(p%w)todo.push(p-1);if(p%w<w-1)todo.push(p+1);todo.push(p-w,p+w)}return on};
  const cut=(x,y,w,h,find)=>{const d=c.getImageData(x,y,w,h), left=c.getImageData(x,y,w,h), under=find(d.data,w,h), s=Object.assign(document.createElement('canvas'),{width:w,height:h});
    for(let i=0;i<d.data.length;i+=4)if(d.data[i+3]&&left.data[i+3])for(let j=0;j<3;j++)left.data[i+j]=under[j];
    c.putImageData(left,x,y);s.getContext('2d').putImageData(d,0,0);return s};
  rest=sparks.map(([x,y,w,h])=>cut(x,y,w,h,(d,w,h)=>{const flame=flood(w,h,i=>d[i+3]&&d[i]+d[i+1]+d[i+2]<750);for(let i=0;i<d.length;i+=4)d[i+3]=flame[i/4]?0:Math.min(d[i+3],Math.max(0,765-d[i]-d[i+1]-d[i+2])*1.7);return [255,255,255]}));
  sweat=drops.map(([x,y,w,h])=>cut(x,y,w,h,(d,w,h)=>{
    const under=[d[0],d[1],d[2]], round=flood(w,h,i=>Math.abs(d[i]-under[0])<=16); round.forEach((v,p)=>{if(v)d[p*4+3]=0});
    return under}));
  const d=c.getImageData(0,0,W,H); src=d.data; for(let i=0;i<src.length;i+=4)if(!src[i+3])src[i]=src[i+1]=src[i+2]=255;
  const e=c.getImageData(190,215,220,140); for(let i=0;i<e.data.length;i+=4){const x=190+i/4%220,y=215+(i/4/220|0),R=e.data[i],G=e.data[i+1];if(free(x,y)>0||!(R<80||(G<75&&R<215)))e.data[i+3]=0}
  eyes=Object.assign(document.createElement('canvas'),{width:220,height:140}); eyes.getContext('2d').putImageData(e,0,0);
  const m=new ImageData(W,H); for(let i=0;i<src.length;i+=4)if(src[i]-src[i+2]>90){m.data[i]=255;m.data[i+1]=150;m.data[i+2]=50;m.data[i+3]=255}
  const big=Object.assign(document.createElement('canvas'),{width:W,height:H}); big.getContext('2d').putImageData(m,0,0);
  halo=Object.assign(document.createElement('canvas'),{width:W/16,height:H/16}); const hc=halo.getContext('2d'); hc.imageSmoothingQuality='high'; hc.drawImage(big,0,0,W/16,H/16);
  for(let i=3;i<src.length;i+=4)src[i]=255; // the shape of the sticker is cut at the end
  out=new ImageData(new Uint8ClampedArray(src),W,H);
  spots=[]; for(let y=0;y<H;y++)for(let x=0;x<W;x++){const k=free(x,y);if(k>.01)spots.push(x,y,k)}
  spots=Float32Array.from(spots);
}
function draw(t){
  const o=out.data, n=W*4;
  for(let i=0;i<spots.length;i+=3){
    const x=spots[i], y=spots[i+1], k=spots[i+2];
    const sx=Math.min(W-1.01,Math.max(0,x-k*(9*sin(t*1.5+y*.024+x*.009)+4*sin(t*2.6+y*.055)))), sy=Math.min(H-1.01,Math.max(0,y-k*6*sin(t*1.9+x*.035)));
    const ix=sx|0, iy=sy|0, fx=sx-ix, fy=sy-iy, p=(iy*W+ix)*4, q=(y*W+x)*4, A=(1-fx)*(1-fy), B=fx*(1-fy), C=(1-fx)*fy, D=fx*fy;
    for(let j=0;j<3;j++)o[q+j]=src[p+j]*A+src[p+4+j]*B+src[p+n+j]*C+src[p+n+4+j]*D;
  }
  c.putImageData(out,0,0);
  drops.forEach(([x,y,w,h,life,wait],i)=>{const p=((t+wait)%life)/life;c.globalAlpha=ease(p*6)*ease((1-p)*6);c.drawImage(sweat[i],x,y-3+20*ease((p-.3)/.7),w,h)});
  sparks.forEach(([x,y,w,h,life,wait],i)=>{const p=((t+wait)%life)/life;c.globalAlpha=ease(p*4)*ease((1-p)*3);c.drawImage(rest[i],x+sin(p*6+i)*3,y+10-24*p,w,h)});
  const b=(t%6)/6, g=(b<.35?ease(b/.35):1-ease((b-.45)/.55))*(.93+.07*sin(t*9)*sin(t*5.3));
  c.globalCompositeOperation='multiply'; c.globalAlpha=.1+.35*g; c.drawImage(halo,0,0,W,H);
  const f=c.createRadialGradient(295,330,20,295,330,330); f.addColorStop(0,'#ff7a1a'); f.addColorStop(1,'#ff7a1a00');
  c.globalCompositeOperation='color-dodge'; c.globalAlpha=.38*g; c.fillStyle=f; c.fillRect(0,0,W,H);
  c.globalAlpha=1; c.globalCompositeOperation='source-over'; c.drawImage(eyes,190,215); c.globalCompositeOperation='destination-in'; c.drawImage(img,0,0,W,H); c.globalCompositeOperation='source-over';
}
let seen=false, frame=0, last=0, clock=0;
function step(now){
  frame=requestAnimationFrame(step);
  if(now-last<40)return; // 25 pictures a second are enough for a fire
  clock+=Math.min(.1,(now-last)/1000); last=now; draw(clock);
}
function run(){cancelAnimationFrame(frame);frame=0;if(src&&seen&&!calm.matches&&stop?.getAttribute('aria-pressed')!=='true'){last=performance.now();frame=requestAnimationFrame(step)}}
async function start(){
  if(calm.matches)return;
  try{await img.decode();prepare();draw(clock)}catch{src=null;return} // no canvas: the still picture stays
  box.append(cv); box.classList.add('is-live'); run();
}
stop?.addEventListener('click',run);
calm.addEventListener('change',()=>src?run():start());
new IntersectionObserver(e=>{seen=e.at(-1).isIntersecting;if(seen&&!src)start();else run()},{rootMargin:'120px'}).observe(box);
})();
