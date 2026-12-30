(()=>{
const box=document.querySelector('.fish'); if(!box)return;
const img=box.querySelector('img'), stop=box.querySelector('button'), calm=matchMedia('(prefers-reduced-motion:reduce)');
const W=980, H=720, P=24, S=W+2*P, V=H+2*P, TOP=260, {sin,cos,PI,min,max,abs}=Math, clamp=v=>min(1,max(0,v)), ease=v=>(v=clamp(v),v*v*(3-2*v));
const work=document.createElement('canvas'); work.width=S; work.height=V+TOP; const c=work.getContext('2d',{willReadFrequently:true});
const cv=document.createElement('canvas'), show=cv.getContext('2d'); cv.setAttribute('aria-hidden','true');
function fit(){const w=Math.min(S,Math.round(box.offsetWidth*Math.max(1.5,devicePixelRatio))), h=Math.round(w*(V+TOP)/S);if(w&&(cv.width!==w||cv.height!==h)){cv.width=w;cv.height=h;show.imageSmoothingQuality='high'}}

const root=[[0,798],[330,798],[375,775],[420,825],[470,866],[500,872],[540,862],[600,815],[720,790]];
const rootAt=y=>{let i=1;while(i<root.length-1&&root[i][0]<y)i++;const [a,b]=root[i-1],[p,q]=root[i];return b+(q-b)*clamp((y-a)/(p-a))};
const dreads=[[476,672,505,62,9,1.15,0],[561,566,440,40,6,1.35,1.3],[582,380,310,26,4,1.5,2.4],[632,388,300,28,5,1.25,.7],[671,440,335,32,6,1.05,3.3]];
const areas=[{r:[750,106,254,538],tail:1},{r:[400,495,155,249]},{r:[508,428,106,172]},{r:[540,290,180,185]}];
let src;

function bend(a,t){
  const [X,Y,w,h]=a.r, out=a.out??=c.createImageData(w,h), o=out.data;
  for(let y=0;y<h;y++){
    const yy=Y+y, r=a.tail?rootAt(yy):0, lobe=(yy-485)/200;
    const on=a.tail?[]:dreads.map(d=>[d[0],d[3],1.5*d[4]*ease((yy-d[2])/(d[1]-d[2]))*(d[1]<600?ease((d[1]+36-yy)/28):1)*sin(t*d[5]-d[6]-(yy-d[2])*.012)]).filter(d=>abs(d[2])>.02);
    for(let x=0;x<w;x++){
      const xx=X+x; let dx=0, dy=0, k=1;
      if(a.tail){
        const u=max(0,xx-r)/200;
        if(u>0){
          const s=sin(t*1.5-u*1.3-abs(lobe)*.5), g=u*u*(3-min(u,1)*1.2)*.5;
          dx=-42*g*(.5+.5*s); dy=-lobe*14*g*(.5+.5*s);
          k=1-.3*ease(u*2.2)*clamp(.5+.8*sin(t*1.5-u*3.2+.6)); // the shadow that runs along the tail
        }
      }else for(const d of on)dx+=d[2]*ease(1.6*(1-abs(xx-d[0])/d[1]));
      const sx=min(S-1.01,max(0,xx-dx+P)), sy=min(V-1.01,max(0,yy-dy+P)), ix=sx|0, iy=sy|0, fx=sx-ix, fy=sy-iy;
      const p=(iy*S+ix)*4, q=(y*w+x)*4, A=(1-fx)*(1-fy), B=fx*(1-fy), C=(1-fx)*fy, D=fx*fy, n=S*4;
      const R=src[p]*A+src[p+4]*B+src[p+n]*C+src[p+n+4]*D, G=src[p+1]*A+src[p+5]*B+src[p+n+1]*C+src[p+n+5]*D, L=src[p+2]*A+src[p+6]*B+src[p+n+2]*C+src[p+n+6]*D;
      if(R+G+L>690)k=1; // the white edge stays white
      o[q]=R*k; o[q+1]=G*k; o[q+2]=L*k; o[q+3]=src[p+3]*A+src[p+7]*B+src[p+n+3]*C+src[p+n+7]*D;
    }
  }
  (a.cv??=Object.assign(document.createElement('canvas'),{width:w,height:h})).getContext('2d').putImageData(out,0,0);
  c.clearRect(X,Y,w,h); c.drawImage(a.cv,X,Y);
}

const bubbles=[[0,30,120,90,7.5],[1.1,18,200,95,6.2],[2.5,24,80,60,7],[3.6,15,165,140,5.8],[4.4,34,150,70,8],[5.6,17,95,120,6.4],[6.5,21,215,60,7.2]];
function bubble([wait,r,from,away,life],t){
  const p=((t+wait*1.37)%(life+1.2))/life; if(p>1)return;
  const x=from+away*ease(p*1.15)+sin(p*15+wait*5)*12*p, y=450-(610+r)*p, pop=clamp((p-.95)/.05);
  c.lineCap='round';
  if(pop){ // six short lines
    c.strokeStyle='#5fa9b3'; c.lineWidth=6; c.globalAlpha=1-pop*.7; c.beginPath();
    for(let i=0;i<6;i++){const a=i*PI/3+.3, m=r*(.8+pop*.5), n=r*(1.1+pop*.7);c.moveTo(x+cos(a)*m,y+sin(a)*m);c.lineTo(x+cos(a)*n,y+sin(a)*n)}
    c.stroke(); c.globalAlpha=1; return;
  }
  const s=r*(.55+.45*ease(p*3)), q=1+sin(p*22+wait)*.05;
  c.beginPath(); c.ellipse(x-s*.35,y-s*.38,s*.24,s*.15,-.7,0,7); c.fillStyle='#fff'; c.fill();
  c.beginPath(); c.arc(x,y,s*.66,.3,1.5); c.lineWidth=s*.16; c.strokeStyle='#7fbcc4'; c.stroke();
  c.beginPath(); c.ellipse(x,y,s*q,s/q,0,0,7); c.lineWidth=5; c.strokeStyle='#0d1321'; c.stroke(); c.fillStyle='#bfe3e6'; c.fill();
  c.beginPath(); c.ellipse(x,y,s*q+18,s/q+18,0,0,7); c.fillStyle='#fff'; c.fill();
}

const breath=t=>{const p=t%5.5;return p<1.3?ease(p/1.3):p<1.9?1:1-ease((p-1.9)/1.7)};
function ember(t){
  const g=breath(t)*(.9+.1*sin(t*31)*sin(t*17)), x=321.500, y=548;
  const glow=(mode,r,a,b,al)=>{c.globalCompositeOperation=mode;c.globalAlpha=al;const f=c.createRadialGradient(x,y,0,x,y,r);f.addColorStop(0,a);f.addColorStop(1,b);c.fillStyle=f;c.fillRect(x-r,y-r,r*2,r*2)};
  c.save();
  glow('multiply',19,'#5a3a38','#5a3a3800',.75*(1-g));
  glow('screen',62,'#ff6a10','#ff6a1000',.6*g);
  glow('lighter',21,'#ff7a00','#ff7a0000',.9*g);
  glow('lighter',10,'#ffd060','#ffd06000',.95*g);
  c.restore();
}

function smoke(t){
  const N=44, mid=[], puff=.8+.45*breath(t-1.6);
  for(let i=0;i<=N;i++){
    const s=i/N, f=s*15-t*2.3, zig=Math.asin(sin(f)*.93)*.62+sin(f*.5+t*.7)*.22;
    mid.push([303-72*s+zig*31*s**.7,527-205*s+cos(f)*5*s, 12*puff*sin(PI*s**.8)**.8*(.6+.4*abs(cos(f)))]);
  }
  const side=(a,b)=>mid.map(([x,y,w],i)=>{const p=mid[max(0,i-1)],q=mid[min(N,i+1)],l=Math.hypot(q[0]-p[0],q[1]-p[1])||1;const n=[-(q[1]-p[1])/l,(q[0]-p[0])/l];return [[x+n[0]*w*a,y+n[1]*w*a],[x+n[0]*w*b,y+n[1]*w*b]]});
  const fill=(a,b,col)=>{const e=side(a,b);c.beginPath();e.forEach(p=>c.lineTo(...p[0]));e.reverse().forEach(p=>c.lineTo(...p[1]));c.closePath();c.fillStyle=col;c.fill()};
  c.lineJoin='round'; fill(-1,1,'#f6f1e8'); fill(.1,.95,'#cfccca'); fill(-.25,.2,'#e3e0dc');
}

function draw(t){
  c.clearRect(0,0,S,V+TOP); c.save(); c.translate(P,TOP+P);
  c.drawImage(img,-P,-P,S,V);
  areas.forEach(a=>bend(a,t));
  ember(t); smoke(t);
  c.globalCompositeOperation='destination-over'; bubbles.forEach(b=>bubble(b,t));
  c.restore();
  show.clearRect(0,0,cv.width,cv.height); show.drawImage(work,0,0,cv.width,cv.height);
}

let seen=false, paused=false, frame=0, last=0, clock=3.2;
function step(now){
  frame=requestAnimationFrame(step);
  if(now-last<31)return; // about 30 pictures a second are enough
  clock+=min(.1,(now-last)/1000); last=now; draw(clock);
}
function run(){cancelAnimationFrame(frame);frame=0;if(src&&seen&&!paused&&!calm.matches){last=performance.now();frame=requestAnimationFrame(step)}}
async function start(){
  try{
    await img.decode(); const s=document.createElement('canvas'); s.width=S; s.height=V; const k=s.getContext('2d',{willReadFrequently:true}); k.drawImage(img,0,0,S,V);
    const d=k.getImageData(0,0,S,V).data; for(let i=0;i<d.length;i+=4)if(!d[i+3])d[i]=d[i+1]=d[i+2]=255; src=d;
  }catch{return} // no canvas: the still picture stays
  fit(); draw(clock); box.append(cv); box.classList.add('is-live'); run();
}
stop.onclick=()=>{paused=!paused;stop.setAttribute('aria-pressed',paused);run()};
calm.addEventListener('change',run);
addEventListener('resize',()=>{if(src){fit();draw(clock)}});
new IntersectionObserver(e=>{seen=e.at(-1).isIntersecting;if(seen&&!src)start();else run()},{rootMargin:'120px'}).observe(box);
})();
