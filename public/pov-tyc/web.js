{
const $=i=>document.getElementById(i),TAU=Math.PI*2,still=matchMedia('(prefers-reduced-motion: reduce)'),coarse=matchMedia('(pointer: coarse)').matches;
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,k)=>a+(b-a)*k,smooth=(a,b,v)=>{v=clamp((v-a)/(b-a));return v*v*(3-2*v)},mod=(a,n)=>((a%n)+n)%n;
const mk=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
// Barvy světla: duha kaleidoskopu a další palety, které střídá ťuknutí o zem.
const PALS=[[[255,60,205],[165,70,255],[70,90,255],[40,205,245],[50,235,110],[250,225,50]],[[20,70,255],[0,200,255],[130,90,255],[0,120,255]],[[255,45,25],[255,150,0],[255,60,130],[255,90,0]],[[40,255,130],[190,255,60],[0,205,190],[60,255,90]]];
const pal=(k,t)=>{const p=PALS[k],n=p.length;t=mod(t,n);const i=t|0,a=p[i],b=p[(i+1)%n],f=t-i;return[mix(a[0],b[0],f),mix(a[1],b[1],f),mix(a[2],b[2],f)]};
const rgb=c=>`rgb(${c[0]|0},${c[1]|0},${c[2]|0})`;

// Obrázky v tex.webp: [první řádek, počet snímků, snímků za sekundu, prolínat tam a zpět]
const PICS={kaleido:['Kaleidoskop',0,6,.45,1],kocky:['Kočky',14,1],flower:['Slunečnice',7,1],plasma:['Plazma',8,4,1.6,1],kostka:['Kostka ve 3D',19,8,7],duch:['Duch',16,1],cells:['Buňky',6,1],galaxy:['Galaxie',12,1],mandala:['Mandala',13,1],mesic:['Kočky na měsíci',15,1],dyne:['Dýně',17,1],vanoce:['Vánoce',18,1]};
const HERO=['kaleido','kocky','flower','plasma','duch','cells','kostka','galaxy'],BASE=27,TXT=27,END=28;
let light=null,px=null;const cv=$('light');
try{light=makeLight(cv,29)}catch(e){console.warn(e)}
if(!light)document.documentElement.classList.add('nogl');

// ---------- Tyč: kde na stránce je a co dělá ----------
const stages=[...document.querySelectorAll('[data-stage]')].map(el=>({el,kind:el.dataset.stage})),SPIN={spin:1,play:1,end:1};
let ang=.12,om=still.matches?0:2.5,paint=1,use=0,gain=1,fix=.8,tau=.5,camera=true,kind='spin',near=0,mx=-1e4,my=-1e4,user=performance.now()+1500,dirMem=1;
let heroPic='kaleido',playPic='kaleido',cur={l0:0,l1:0,m:0},from=null,fromT=0,shownPic='',endText=false;
let tapT=-9,tapU=0,act='',actT=-9,palNow=0,palOld=0,handPic='mandala',scanX=0,scanGoal=null,scanT=-1e9,armed=false;
const layerOf=(id,t)=>{if(id==='txt')return[TXT,TXT,0];if(id==='end')return[END,END,0];const[,f,n,fps,pp]=PICS[id];if(n===1||still.matches)return[f,f,0];let p=t*fps;if(pp){p=mod(p,2*n-2);if(p>n-1)p=2*n-2-p;const i=Math.min(n-2,p|0);return[f+i,f+i+1,p-i]}const i=mod(p,n)|0;return[f+i,f+i,0]};
const picFor=k=>k==='play'?playPic:k==='end'?'end':k==='hand'?handPic:heroPic;

function poseOf(s){const r=s.el.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
 if(SPIN[s.kind])return{x,y,R:Math.min(r.width,r.height)/2/1.03,cy:y};
 if(s.kind==='hand')return{x,y,R:Math.max(r.width*.468,430),cy:y};
 if(s.kind==='lamp')return{x,y,R:Math.max(r.width*.56,520),cy:y};
 const p=r.height/72;return{x:r.left+scanX,y:r.bottom+190*p/6.9444,R:690*p/6.9444,cy:y}}
function pose(){const P=stages.map(poseOf),yc=innerHeight/2;let i=0;while(i<P.length-1&&P[i+1].cy<=yc)i++;
 const a=P[i],b=P[i+1];if(!b||yc<a.cy)return{...a,kind:stages[i].kind,fly:0};
 const t=(yc-a.cy)/(b.cy-a.cy),e=smooth(.36,.7,t);return{x:mix(a.x,b.x,e),y:mix(a.y,b.y,e),R:mix(a.R,b.R,e),kind:stages[e<.5?i:i+1].kind,fly:Math.sin(Math.PI*e)}}

const leds=new Uint8Array(576);
// Co svítí na 144 diodách, když tyč drží ruka. Stejné reakce jako ve firmwaru.
function handLeds(now,t){for(let i=0;i<144;i++){const d=Math.abs(i-71.5)/71.5,flow=i/144*3.4+now*.00022;let c=pal(palNow,flow);
  if(act==='tuk'){const k=clamp((Math.max(0,t-.16)*1.9-d)*7);c=mix3(pal(palOld,flow),c,k);const w=Math.exp(-(((d-(t-.16)*1.9)/.07)**2));if(t>.16)c=mix3(c,[255,255,255],w)}
  if(act==='hod'&&t<1.5){const f=clamp((1.5-t)*3),k=Math.max(0,Math.sin(i*.55+t*9)*Math.sin(i*.21-t*13))**3*f;c=mix3(mix3(c,[30,50,190],.8*f),[215,230,255],Math.min(1,k*1.6))}
  if(act==='osma')c=mix3(c,i<72?[255,30,20]:[25,85,255],clamp((t*2.4-d)*7)*clamp((4.2-t)*2));
  leds.set([c[0],c[1],c[2],255],i*4)}}
const mix3=(a,b,k)=>[mix(a[0],b[0],k),mix(a[1],b[1],k),mix(a[2],b[2],k)];
// Pohyb tyče při gestu: posun x, y a pootočení v otáčkách
function gesture(t){if(still.matches)return[0,0,0];
 if(act==='tuk'&&t<.7){const k=t<.16?(t/.16)**2:Math.exp(-(t-.16)*9)*Math.cos((t-.16)*26);return[0,30*k,.006*k]}
 if(act==='klep'&&t<.6)return[0,5*Math.exp(-t*12)*Math.sin(t*75),0];
 if(act==='hod'&&t<.95){const k=t/.95;return[0,-Math.min(150,innerHeight*.17)*4*k*(1-k),.5*(k*k*(3-2*k))]}
 if(act==='osma'&&t<4.2)return[Math.sin(t*4.5)*26*clamp((4.2-t)*2),0,.04*Math.sin(t*4.5+1)*clamp((4.2-t)*2)];
 return[0,0,0]}

const sizeCanvas=()=>{if(light)light.size(Math.max(1,Math.round(cv.clientWidth*q)),Math.max(1,Math.round(cv.clientHeight*q)),q)};
let q=Math.min(1.75,devicePixelRatio||1),slow=0,lastSig='',last=0,frames=0;
function frame(now){requestAnimationFrame(frame);const raw=(now-last)/1000||.016,dt=Math.min(.05,raw);last=now;const T=now/1000;
 const p=pose(),spin=SPIN[p.kind];
 if(p.kind!==kind){kind=p.kind;if(spin&&!still.matches){om=2.1*dirMem;user=now}if(kind!=='hand')act='';}
 // otáčení
 const at=T-actT;
 if(spin||act==='stop'&&at<1.15){
  if(!still.matches){const idle=kind==='end'?1.25:kind==='play'?.95:.3;
   if(act==='stop')om=2.3*(1-at/1.15)+.1;else{om+=(Math.sign(om||1)*idle-om)*Math.min(1,dt*(Math.abs(om)>idle?.42:2))}
   ang+=om*dt;dirMem=Math.sign(om||1)}
  if(kind==='spin'){if(Math.abs(om)<.5)armed=true;if(armed&&Math.abs(om)>1.1){armed=false;nextHero()}
   if(!still.matches&&now-user>7000&&Math.abs(om)<.4){om=2.3*dirMem;user=now}}
 }else{const target=kind==='scan'?0:kind==='lamp'?.236:.25,n=kind==='scan'?1:.5,d=mod(target-ang+n/2,n)-n/2;
  if(still.matches){ang+=d;om=0}else{om+=(d*70-om*13)*dt;ang+=om*dt}}
 const g=kind==='hand'?gesture(at):[0,0,0],show=spin||act==='stop'&&at<1.15,k=still.matches?1:1-Math.exp(-dt*7);
 paint=mix(paint,show?1:0,k);use=mix(use,spin||act==='stop'?0:1,k);gain=mix(gain,1-.72*p.fly,k);
 const cam=kind!=='play'||camera,wt=kind==='play'?(camera?2.4:.11):kind==='end'?.6:.55;tau=mix(tau,wt,k);
 fix=mix(fix,still.matches?1:Math.max(kind==='play'&&camera?.92:kind==='end'?.8:0,smooth(.95,1.8,Math.abs(om))*(cam?.92:.75)),k);
 // obrázek
 const id=picFor(kind);if(id!==shownPic){from=shownPic?cur:null;fromT=now;shownPic=id}
 const L=layerOf(id,T);cur={l0:L[0],l1:L[1],m:L[2]};let u=cur;if(from){const f=(now-fromT)/260;if(f<1)u={l0:from.m>.5?from.l1:from.l0,l1:cur.m>.5?cur.l1:cur.l0,m:f};else from=null}
 if(kind==='hand')handLeds(now,at);else if(kind==='scan')scanLeds();else if(kind==='lamp'){act='';handLeds(now,9)}
 scan(now,dt);
 near=mix(near,(now-moved<900&&!still.matches)?1:0,1-Math.exp(-dt*(now-moved<900?14:3)));
 const vis=p.y+p.R*1.25>0&&p.y-p.R*1.25<innerHeight&&(kind!=='scan'||p.y-p.R<innerHeight);
 if(light&&ready){const tap=(T-tapT)*1700;
  const U={uC:[p.x+g[0],p.y+g[1]],uR:p.R,uA:mod(ang+g[2],1),uW:om,uTau:tau,uFix:fix,uPaint:paint*(kind==='hand'?.42:1),uGain:vis?gain:0,uL0:u.l0,uL1:u.l1,uMix:u.m,uUse:use,uTap:tap<1500?tap:-1,uTapU:tapU,uM:[mx,my],uMe:near*(kind==='scan'?0:1),uCut:kind==='scan'?165:0,uT:0};
  const sig=JSON.stringify(U)+q+cv.clientWidth+cv.clientHeight;if(sig!==lastSig){lastSig=sig;sizeCanvas();if(use>.002)light.leds(leds);light.draw(U)}
  // Pomalejší grafika dostane menší rozlišení.
  if(vis&&raw<.2&&++frames>40){slow=mix(slow,raw,.05);if(slow>.03&&q>.75){q=Math.max(.75,q*.8);slow=.016;frames=0}}}
 headline(p,now,dt);hud(now);const d=$('parametry').getBoundingClientRect(),den=d.top<70&&d.bottom>6;if(den!==frame.den)document.querySelector('header').classList.toggle('den',frame.den=den)}

// ---------- Ovládání ----------
let moved=-1e9;const spinArea=(el,k)=>{let d=null;
 el.addEventListener('pointermove',e=>{if(e.target.closest('a,button,input,label')||still.matches)return;const t=e.timeStamp;if(!d||t-d.t>120){d={...d,x:e.clientX,y:e.clientY,t};return}const s=t-d.t;if(s<8)return;
  const b=poseOf(stages.find(s=>s.kind===k)),rx=e.clientX-b.x,ry=e.clientY-b.y,r=Math.hypot(rx,ry)||1,dx=e.clientX-d.x,dy=e.clientY-d.y,len=Math.hypot(dx,dy),v=(rx*dy-ry*dx)/r/(s/1000),w=v/(TAU*clamp(r,70,b.R*.62));
  if(len>1.5&&Math.abs(w)>.12){om=clamp(om+(clamp(w*1.15,-4.6,4.6)-om)*clamp(len/70,0,.5),-4.6,4.6);user=performance.now()}d.x=e.clientX;d.y=e.clientY;d.t=t});
 el.addEventListener('pointerdown',e=>{d={x:e.clientX,y:e.clientY,t:e.timeStamp,sx:e.clientX,sy:e.clientY,st:e.timeStamp}});
 el.addEventListener('click',e=>{if(e.target.closest('a,button,input,label'))return;if(d&&d.sx!==undefined&&Math.hypot(e.clientX-d.sx,e.clientY-d.sy)>14)return;tap(0);user=performance.now();if(k==='spin')nextHero();if(k==='play'){const ids=Object.keys(PICS);pick(ids[(ids.indexOf(playPic)+1)%ids.length])}})};
const tap=u=>{if(!still.matches){tapT=performance.now()/1000;tapU=u}};
function nextHero(){heroPic=HERO[(HERO.indexOf(heroPic)+1)%HERO.length]}
spinArea($('uvod'),'spin');spinArea($('disc'),'play');spinArea($('konec'),'end');
addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;moved=performance.now();rules(e);glowText(e.clientX,e.clientY)},{passive:true});
let sy=scrollY;addEventListener('scroll',()=>{const d=scrollY-sy;sy=scrollY;if(coarse&&SPIN[kind]&&!still.matches){om=clamp(om+d*.006*dirMem,-3,3);user=performance.now()}},{passive:true});
if(coarse)$('hint').textContent='Roztoč ji prstem, ťukni na další';

let best=0,hudT='';function hud(now){if(kind!=='spin')return;const w=still.matches?0:Math.abs(om);if(now-user<1500&&w>best)best=w;const s=w.toFixed(1).replace('.',',')+' ot/s';if(s!==hudT)$('rps').textContent=hudT=s;if(best>3.9&&!hud.d){hud.d=1;$('hint').textContent='Skutečný rekord je 3,9. Máš ho!'}}

// Linky z diod
const RU=()=>document.querySelectorAll('.rule');function rules(e){for(const r of RU()){if(r.closest('.acts'))continue;const b=r.getBoundingClientRect();if(b.bottom<-80||b.top>innerHeight+80)continue;const d=Math.abs(e.clientY-b.top-5),k=clamp(1-d/130);if(k>0){r.style.transitionDuration='.12s';r.style.setProperty('--x',(e.clientX-b.left).toFixed(0)+'px');r.style.setProperty('--k',k.toFixed(2));clearTimeout(r.t);r.t=setTimeout(()=>{r.style.transitionDuration='1.1s';r.style.setProperty('--k',0)},140)}}}

// ---------- Nadpisy z diod ----------
// Text zůstává v HTML, přes něj se nakreslí rastr: jedna tečka je jedna dioda.
const heads=[];
function ledText(el){const cs=getComputedStyle(el),fs=parseFloat(cs.fontSize),dpr=Math.min(2,devicePixelRatio||1),p=Math.max(2.5,Math.round(fs/(el.dataset.n||23)*dpr)/dpr),K=4,box=el.getBoundingClientRect(),pad=Math.ceil(fs*.3/p)*p,W=Math.ceil((box.width+2*pad)/p),HH=Math.ceil((box.height+2*pad)/p);
 const s=mk(W*K,HH*K),x=s.getContext('2d',{willReadFrequently:true});x.font=`800 ${fs/p*K}px "Sofia Sans Extra Condensed","Arial Narrow",sans-serif`;const m=x.measureText('H');
 const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),r=document.createRange();let n;
 while(n=w.nextNode())for(const g of n.data.matchAll(/[^\s\u00a0]+/g)){for(let i=0;i<g[0].length;i++){r.setStart(n,g.index+i);r.setEnd(n,g.index+i+1);const b=r.getClientRects()[0];if(!b)continue;
  const base=Math.round((b.top-box.top+pad+b.height*m.fontBoundingBoxAscent/(m.fontBoundingBoxAscent+m.fontBoundingBoxDescent))/p)*K;x.fillText(g[0][i],Math.round((b.left-box.left+pad)/p)*K,base)}}
 const d=x.getImageData(0,0,s.width,s.height).data,dots=[];
 for(let j=0;j<HH;j++)for(let i=0;i<W;i++){let a=0;for(let v=0;v<K;v++)for(let u=0;u<K;u++)a+=d[((j*K+v)*s.width+i*K+u)*4+3];a/=255*K*K;if(a>.44)dots.push({x:(i+.5)*p,y:(j+.5)*p,r:p*(p*dpr<4.5?.49:.44),e:0,c:0})}
 let c=el.querySelector('canvas');if(!c){c=mk(1,1);c.setAttribute('aria-hidden','true');el.append(c)}c.width=Math.round(W*p*dpr);c.height=Math.round(HH*p*dpr);c.style.cssText=`left:${-pad}px;top:${-pad}px;width:${W*p}px;height:${HH*p}px`;
 const h=heads.find(h=>h.el===el)||heads[heads.push({el})-1];Object.assign(h,{c,g:c.getContext('2d'),dots,p,pad,dpr,ink:el.closest('.day')?'#0c0c0e':'#f3f3f0',day:!!el.closest('.day'),on:false});h.g.setTransform(dpr,0,0,dpr,0,0);paintHead(h)}
function paintHead(h){const g=h.g;g.clearRect(0,0,h.c.width,h.c.height);g.fillStyle=h.ink;g.beginPath();for(const d of h.dots)if(d.e<.02){g.moveTo(d.x+d.r,d.y);g.arc(d.x,d.y,d.r,0,TAU)}g.fill();
 const base=h.day?[12,12,14]:[243,243,240];B={};for(const d of h.dots)if(d.e>=.02)(B[mod(d.c*8|0,48)*16+(d.e*15|0)]??=[]).push(d);
 for(const k in B){const D=B[k],e=((k%16)+.5)/15;g.fillStyle=rgb(mix3(base,pal(0,(k>>4)/8),Math.min(1,e*1.25)));g.beginPath();for(const d of D){const r=d.r+h.p*.09*e;g.moveTo(d.x+r,d.y);g.arc(d.x,d.y,r,0,TAU)}g.fill()}}
function glowText(x,y){if(still.matches)return;for(const h of heads){const b=h.c.getBoundingClientRect(),X=x-b.left,Y=y-b.top,R=h.p*13;if(X<-R||Y<-R||X>b.width+R||Y>b.height+R)continue;h.on=true;const hue=(x+y)*.006+performance.now()*.0004;for(const d of h.dots){const k=1-Math.hypot(d.x-X,d.y-Y)/R;if(k>d.e){d.e=Math.min(1,k*1.5);d.c=hue+(d.x-X)*.008}}}}
let sweep=0;function headline(p,now,dt){
 // Tyč v úvodu při každém průchodu na chvíli obarví nadpis.
 const h=heads[0];if(h&&kind==='spin'&&!still.matches&&Math.abs(om)<1.3){const b=h.c.getBoundingClientRect();if(b.bottom>0){const a=mod(ang,.5),w=clamp(Math.abs(om)*dt+.004,0,.1);for(const d of h.dots){const t=mod(Math.atan2(b.left+d.x-p.x,-(b.top+d.y-p.y))/TAU,.5),f=Math.abs(mod(a-t+.25,.5)-.25);if(f<w&&d.e<.62){d.e=.62;d.c=ang*6+Math.hypot(b.left+d.x-p.x,b.top+d.y-p.y)*.004}}h.on=true}}
 for(const h of heads)if(h.on){let live=false;const f=Math.exp(-dt*2.6);for(const d of h.dots)if(d.e){d.e*=f;if(d.e<.015)d.e=0;else live=true}paintHead(h);h.on=live}}
const drawHeads=()=>{for(const e of document.querySelectorAll('.led'))ledText(e)};
document.fonts.load('800 60px "Sofia Sans Extra Condensed"','Tyčěřžš').then(()=>{drawHeads();textLayer(END,'AHOJ');if($('napis').value.trim())typed()}).catch(drawHeads);
let rw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==rw){rw=innerWidth;drawHeads()}rodDraw();scanSize()});

// ---------- Pět pohybů ----------
const GR='<path class="l" d="M10 60h64"/>',MOVES=[['tuk','Ťukneš o\u00a0zem','Další barva se rozlije od středu.','<path class="d" d="M42 6v46"/>'+GR+'<path class="l" d="M30 52a14 14 0 0 0-8-8M54 52a14 14 0 0 1 8-8"/>'],
 ['klep','Klepneš prstem','Tyčí proletí záblesk.','<path class="d" d="M6 48h73"/><path class="l" d="M42 38v-9M31 38l-6-7M53 38l6-7"/>'],
 ['hod','Přehodíš ji z\u00a0ruky do\u00a0ruky','Přeskočí po ní blesky.','<path class="d" d="M24 54 60 30"/><path class="l" d="M12 34C20 6 58 2 73 25M73 25l1-10M73 25l-10-3"/>'],
 ['osma','Točíš osmičku','Na levé straně svítí červeně, na pravé modře.','<path class="l" d="M42 32C30 10 6 14 6 32s24 22 36 0 36-18 36 0-24 22-36 0"/><path class="d" d="M29 45 55 19"/>'],
 ['stop','Přestaneš točit','Připraví další obrázek z\u00a0představení.','<path class="d" d="M42 6v52"/><path class="l" d="M62 14a26 26 0 0 1 0 36M22 50a26 26 0 0 1 0-36M62 50l9-1M62 50l1-9"/>']];
$('acts').innerHTML=MOVES.map(([i,a,b,s])=>`<button type="button" data-m="${i}" aria-pressed="false"><span class="rule" style="display:block"></span><svg viewBox="0 0 84 64" aria-hidden="true">${s}</svg><b>${a}</b><span>${b}</span></button>`).join('');
function doAct(m){act=m;actT=performance.now()/1000;if(m==='tuk'){palOld=palNow;palNow=(palNow+1)%PALS.length}if(m==='klep')tap(0);if(m==='stop'){const l=['mandala','kaleido','cells','flower'];handPic=l[(l.indexOf(handPic)+1)%l.length]}for(const x of $('acts').children)x.setAttribute('aria-pressed',x.dataset.m===m)}
$('acts').addEventListener('click',e=>{const b=e.target.closest('button');if(b)doAct(b.dataset.m)});
$('hand').addEventListener('click',e=>{const b=poseOf(stages.find(s=>s.kind==='hand'));doAct('klep');tapU=(e.clientX-b.x)/(b.R/690)});

// ---------- Vyzkoušej ----------
const small=(id,N)=>{const c=mk(N,N),x=c.getContext('2d'),im=x.createImageData(N,N),o=im.data,row=PICS[id][1];for(let j=0;j<N;j++)for(let i=0;i<N;i++){const u=(i+.5)/N*2-1,v=(j+.5)/N*2-1,r=Math.hypot(u,v);if(r>1||r<.275)continue;const a=mod(Math.atan2(u,-v)/TAU,1),k=((row*72+Math.min(71,((r-.275)/.725*72)|0))*720+(a*720|0))*4,z=(j*N+i)*4;o[z]=px[k];o[z+1]=px[k+1];o[z+2]=px[k+2];o[z+3]=255}x.putImageData(im,0,0);return c};
$('pics').innerHTML=Object.entries(PICS).map(([i,v])=>`<button type="button" data-id="${i}" aria-label="${v[0]}" title="${v[0]}" aria-pressed="${i==='kaleido'}"></button>`).join('');
function pick(id){playPic=id;for(const b of $('pics').children)b.setAttribute('aria-pressed',b.dataset.id===id);if(id!=='txt')$('napis').value=''}
$('pics').addEventListener('click',e=>{const b=e.target.closest('button');if(b){pick(b.dataset.id);tap(0)}});
// Nápis dokola, vršek písmen míří ke špičce tyče
function textLayer(l,s){const c=mk(720,72),x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,720,72);let z=74;const S=1.75,f=()=>x.font=`800 ${z}px "Sofia Sans Extra Condensed","Arial Narrow",sans-serif`;f();while(x.measureText(s).width*S>690&&z>10){z--;f()}
 const w=x.measureText(s).width,n=Math.max(1,Math.min(2,Math.floor(720/(w*S+36))));x.textBaseline='alphabetic';x.setTransform(S,0,0,-1,0,36-z*.36);
 for(let i=0;i<n;i++)for(const o of [-720,0,720]){let X=(i*720/n+o)/S-w/2;[...s].forEach((ch,j)=>{x.fillStyle=rgb(pal(0,j*.75+i*1.5));x.fillText(ch,X+x.measureText([...s].slice(0,j).join('')).width,0)})}
 if(light){light.layer(l,c);light.mips()}}
function typed(){const s=$('napis').value.trim();if(!s)return pick('kaleido');textLayer(TXT,s);pick('txt')}
$('napis').addEventListener('input',typed);
const EYE={oko:'Oko si světlo pamatuje asi desetinu sekundy, takže vidíš jen kus. Zrychli a uvidíš ho víc.',fotak:'Foťák sbírá světlo celou otáčku, proto je na fotce celý obrázek najednou.'};
const eye=()=>{const v=document.querySelector('[name=oko]:checked').value;camera=v==='fotak';$('okoTxt').textContent=EYE[v]};
for(const r of document.querySelectorAll('[name=oko]'))r.addEventListener('change',eye);eye();

// ---------- Jedna čárka ----------
const sc=$('scan').firstChild,sg=sc.getContext('2d');let par=null,parD=null,lit=null,cols=[],pan=0,sp=6,prevX=-1,auto=0,dirS=1;
function scanSize(){const w=$('scan').clientWidth,h=$('scan').clientHeight,d=Math.min(2,devicePixelRatio||1);sc.width=Math.round(w*d);sc.height=Math.round(h*d);sp=h/72;cols=new Float64Array(Math.ceil(w/sp)+1).fill(-1e9);if(!par)return;
 const P=sp*d;lit=mk(Math.ceil(par.width*P),sc.height);const x=lit.getContext('2d');for(let i=0;i<par.width;i++)for(let j=0;j<72;j++){const k=(j*par.width+i)*4,r=parD[k],g=parD[k+1],b=parD[k+2];if(r+g+b<60)continue;x.fillStyle=`rgb(${r},${g},${b})`;x.beginPath();x.arc((i+.5)*P,(j+.5)*P,P*.43,0,TAU);x.fill()}
 if(!scanX)scanX=w*.3}
const scanCol=()=>mod(Math.floor(scanX/sp)+pan,par?par.width:1);
function scanLeds(){if(!par)return;const c=scanCol();for(let j=0;j<72;j++){const k=(j*par.width+c)*4,i=(143-j)*4;leds[i]=parD[k];leds[i+1]=parD[k+1];leds[i+2]=parD[k+2];leds[i+3]=255}leds.fill(0,0,288)}
function scan(now,dt){if(!par||!lit)return;const b=$('scan').getBoundingClientRect();if(b.bottom<-50||b.top>innerHeight+50)return;const w=b.width;
 if(still.matches){cols.fill(now);scanX=w*.5}
 else if(scanGoal!==null&&now-scanT<2600){scanX+=(scanGoal-scanX)*(1-Math.exp(-dt*26));auto=0}
 else{// sám: jednou pomalu, jednou rychle
  scanGoal=null;auto+=dt;const L=w*.96,f=w*.02;if(auto<3.4)scanX=mix(scanX,f+L*(auto/3.4),Math.min(1,auto*3));else if(auto<4.1)scanX=f+L*(1-smooth(3.4,4.05,auto));else if(auto>5){auto=0}}
 if(scanX>w-sp*6&&dirS>0){dirS=-1}else if(scanX<sp*6&&dirS<0){dirS=1;pan+=0}
 const c=Math.floor(scanX/sp);if(prevX<0)prevX=c;for(let i=Math.min(prevX,c);i<=Math.max(prevX,c);i++)if(i>=0&&i<cols.length)cols[i]=now-(prevX===c?0:Math.abs(i-c)/Math.abs(prevX-c)*dt*1000);prevX=c;
 const g=sg,P=sc.height/72,W=lit.width;g.clearRect(0,0,sc.width,sc.height);
 for(let i=0;i<cols.length;i++){const a=still.matches?1:Math.exp(-(now-cols[i])/420);if(a<.02||(!still.matches&&Math.abs(i-c)<1))continue;g.globalAlpha=a;const s=mod(i+pan,par.width)*P;g.drawImage(lit,s,0,P,sc.height,i*P,0,P,sc.height)}g.globalAlpha=1}
$('scan').addEventListener('pointermove',e=>{scanGoal=e.clientX-$('scan').getBoundingClientRect().left;scanT=performance.now()});
$('scan').addEventListener('pointerdown',e=>{scanGoal=e.clientX-$('scan').getBoundingClientRect().left;scanT=performance.now()});

// ---------- Tyč při rozsvíceném světle, v měřítku ----------
function rodDraw(){const m=innerWidth<700?1.55:1,led=s=>Array.from({length:72},(_,j)=>{const x=s*(190+(j+.5)*6.9444);return`<rect x="${(x-2.6).toFixed(2)}" y="-2.6" width="5.2" height="5.2" rx=".9" fill="#f4f4f0"/><circle cx="${x.toFixed(2)}" r="1.9" fill="#d9d9a8"/>`}).join('');
 const tube=s=>`<g><rect x="${s>0?160:-698}" y="-9.5" width="538" height="19" fill="url(#sklo)"/><rect x="${s>0?186:-694}" y="-5.6" width="508" height="11.2" rx="1" fill="#16161a"/>${led(s)}<rect x="${s>0?160:-698}" y="-7.6" width="538" height="2" fill="#fff" opacity=".55"/><rect x="${s>0?160:-698}" y="-9.5" width="538" height="19" fill="none" stroke="#8d8d88" stroke-width=".7"/><path d="M${s*697}-9.5h${s*2}q${s*8} 0 ${s*8} 9.5t${-s*8} 9.5h${-s*2}z" fill="#17171b"/></g>`;
 $('tyc').innerHTML=`<svg viewBox="-707 ${-34*m} 1414 ${84*m}" role="img" aria-label="Zhasnutá tyč v měřítku: černá rukojeť uprostřed, po stranách průhledné trubky s diodami"><defs><linearGradient id="sklo" x2="0" y2="1"><stop stop-color="#fdfdfb"/><stop offset=".5" stop-color="#d3d3ce"/><stop offset="1" stop-color="#b0b0aa"/></linearGradient><linearGradient id="ruk" x2="0" y2="1"><stop stop-color="#3b3b42"/><stop offset=".16" stop-color="#5d5d66"/><stop offset=".3" stop-color="#2a2a30"/><stop offset=".75" stop-color="#121215"/><stop offset="1" stop-color="#26262b"/></linearGradient><radialGradient id="stin"><stop stop-color="#000" stop-opacity=".34"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs>
 <ellipse cy="25" rx="700" ry="9" fill="url(#stin)"/><g transform="scale(1 ${m})">${tube(-1)}${tube(1)}<path d="M-163-9.5C-146-9.5-138-17.5-120-17.5H120C138-17.5 146-9.5 163-9.5V9.5C146 9.5 138 17.5 120 17.5H-120C-138 17.5-146 9.5-163 9.5Z" fill="url(#ruk)"/>${[-1,1].map(s=>Array.from({length:11},(_,j)=>`<path d="M${s*(30+j*7.4)}-17.5v35" stroke="#000" stroke-opacity=".4" stroke-width="2.2"/>`).join('')).join('')}<path d="M0-17.5v35" stroke="#000" stroke-width="1.6"/><path d="M1.6-17v34" stroke="#fff" stroke-opacity=".25" stroke-width=".8"/><circle cx="17" r="2.2" fill="#7ee8a6"/></g></svg>`}
rodDraw();

// ---------- Formulář ----------
$('proc').innerHTML=['Večer s kamarády','Vystoupení','Focení a video','Dárek'].map((t,i)=>`<label><input type="radio" name="proc" id="proc-${i}" value="${i}"><span>${t}</span></label>`).join('');
$('form').addEventListener('submit',e=>{e.preventDefault();const ok=/^\S+@\S+\.\S+$/.test($('mail').value.trim());$('done').textContent=ok?'Tohle je zatím návrh stránky, takže se e-mail nikam neposlal.':'Zkontroluj prosím e-mail, něco v něm chybí.';if(ok){textLayer(END,'DÍKY');tap(0)}else $('mail').focus()});
for(const s of document.querySelectorAll('details')){const h=document.createElement('div');h.className='rule';s.before(h)}$('faq').append(Object.assign(document.createElement('div'),{className:'rule'}));

// ---------- Start ----------
let ready=false;const load=s=>new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=j;i.src=s});
load('tex.webp').then(i=>{const c=mk(i.width,i.height),x=c.getContext('2d',{willReadFrequently:true});x.drawImage(i,0,0);px=x.getImageData(0,0,c.width,c.height).data;
 if(light){for(let l=0;l<BASE;l++)light.layer(l,new ImageData(px.subarray(l*72*720*4,(l+1)*72*720*4),720,72));light.mips();ready=true}
 for(const b of $('pics').children)b.append(small(b.dataset.id,150));if(!still.matches){om=2.5;ang=.12}user=performance.now()});
load('pruvod.png').then(i=>{const c=mk(i.width,i.height),x=c.getContext('2d',{willReadFrequently:true});x.drawImage(i,0,0);parD=x.getImageData(0,0,c.width,c.height).data;par=c;scanSize()});
requestAnimationFrame(frame);
}
