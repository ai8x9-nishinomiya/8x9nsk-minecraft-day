// Small, silent surprises. The album and preview share the same animation code.
(()=>{
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const cover=document.querySelector('.cover'), footer=document.querySelector('#footer');
 if(!cover || !footer || !Element.prototype.animate || reduced.matches)return;
 const letters=[...cover.querySelectorAll('.name i')], wink=cover.querySelector('.wink');
 const soil=['#99603e','#ab7049','#804d34','#bf8757','#925b3c'];
 const aqua=['#ecffff','#80f8ef','#2bc4c6','#176783'];
 const gold=['#fffdd4','#ffe15d','#f59c25','#a25125'];
 const grass=['#b6ea60','#74be39','#419439','#275b33','#bc8050','#905133','#653823'];
 const block=['0100110101','1121011112','2122112212','3252125423','6456344546','5544556545','4655544456','5546456555','6455554456','6665666666'];
 const gem=['...3333...','..300013..','.30011113.','3011111223','3111122223','.31122223.','..312223..','...3223...','....33....'];
 function sprite(parent,x,y,size,pattern,palette){
  const el=document.createElement('canvas');
  el.className='fx';
  el.setAttribute('aria-hidden','true');
  el.width=el.height=pattern.length;
  el.style.cssText='width:'+size+'px;left:'+Math.round(x-size/2)+'px;top:'+Math.round(y-size/2)+'px';
  const ctx=el.getContext('2d');
  pattern.forEach((row,j)=>[...row].forEach((n,i)=>{
   if(n!=='.'){ctx.fillStyle=palette[n];ctx.fillRect(i,j,1,1)}
  }));
  parent.append(el);
  return el;
 }
 function play(el,frames,duration,delay=0){
  const a=el.animate(frames,{duration,delay,fill:'backwards'});
  if(el.classList.contains('fx')){
   const cleanup=setTimeout(()=>el.remove(),duration+delay+250);
   a.onfinish=a.oncancel=()=>{clearTimeout(cleanup);el.remove()};
  }
  return a;
 }
 function burst(parent,x,y,colors,count){
  const limit=parent.clientWidth;
  for(let i=0;i<count;i++){
   const dx=Math.min(limit-x-6,Math.max(6-x,(i%2?1:-1)*(12+Math.random()*32)));
   const h=12+Math.random()*28;
   const bit=sprite(parent,x,y,4+i%3*2,['0'],[colors[i%colors.length]]);
   play(bit,Array.from({length:13},(_,j)=>{
    const t=j/12;
    return {transform:'translate('+Math.round(t*dx)+'px,'+Math.round(h*(3*t*t-3.6*t))+'px)',opacity:j<9?1:(12-j)/3};
   }),420+Math.random()*200);
  }
 }
 function treasure(parent,x,y){
  const colors=Math.random()<.5?aqua:gold;
  const jewel=sprite(parent,x,y,30,gem,colors);
  play(jewel,[{transform:'scale(.3)'},{transform:'translateY(-58px)',offset:.38,easing:'ease-in'},
   {transform:'translateY(-50px)',offset:.76,opacity:1},{transform:'translateY(-42px) scale(.5)',opacity:0}],950);
  burst(parent,x,y,colors,9);
 }
 function shake(letter){
  play(letter,[0,-3,3,-2,2,0].map(x=>({translate:x+'px 0'})),280);
 }
 let hits=0, busy=false;
 letters.forEach(letter=>letter.addEventListener('click',()=>{
  if(reduced.matches)return;
  const r=letter.getBoundingClientRect(), c=cover.getBoundingClientRect();
  const x=r.left-c.left+r.width/2,y=r.top-c.top+r.height*.55;
  shake(letter);
  if(++hits%3===0)treasure(cover,x,y);
  else burst(cover,x,y,[getComputedStyle(letter).color,'#fff','#ffcf72'],6);
 }));
 function drop(){
  if(busy || reduced.matches || document.hidden || document.querySelector('dialog[open]'))return;
  const letter=letters[Math.floor(Math.random()*letters.length)];
  const r=letter.getBoundingClientRect(),c=cover.getBoundingClientRect();
  const edge=frameBox.getBoundingClientRect().top;
  if(r.top<0 || edge>innerHeight)return;
  busy=true;
  shake(letter);
  const size=r.width>45?40:30;
  const x=r.left-c.left+r.width/2,y=r.bottom-c.top-10,d=edge-c.top-y-size/2;
  const ore=Math.random()<.18;
  const colors=ore?(Math.random()<.5?aqua:gold):grass;
  const cube=sprite(cover,x,y,size,ore?['3333333333','3103321333','3213322333','3333333103','3331233213','3332233333','3133332133','3233332233','3331233333','3333333333']:block,colors);
  const frame=(offset,dy,scale,easing)=>({offset,transform:'translateY('+dy+'px) scale('+scale+')',easing});
  play(cube,[frame(0,0,0,'ease-in'),frame(.19,6,1,'ease-in'),frame(.58,d,1,'ease-out'),
   frame(.79,d-17,1,'ease-in'),frame(1,d,1,'linear')],820,250);
  setTimeout(()=>{
   if(!reduced.matches)play(wink,[{transform:'none'},{transform:'translateY(-12px) rotate(5deg)',offset:.45},{transform:'none'}],350);
  },726);
  setTimeout(()=>{
   if(!reduced.matches)burst(cover,x,y+d,colors,11);
   busy=false;
  },1070);
 }
 let timer;
 function schedule(){
  clearTimeout(timer);
  if(!document.hidden && !reduced.matches)timer=setTimeout(()=>{drop();schedule()},20000+Math.random()*20000);
 }
 document.addEventListener('visibilitychange',schedule);
 reduced.addEventListener('change',schedule);
 schedule();

 document.querySelector('#drop')?.addEventListener('click',()=>{window.scrollTo(0,0);requestAnimationFrame(drop)});

 const rock=['#66767b','#74888b','#506268','#849398','#687b7e'];
 // Keep the first fracture intact when the second hit adds branches.
 function fracture(){
  const x=4+Math.floor(Math.random()*4),y=5+Math.floor(Math.random()*3);
  function branch(dx,dy,length){
   const points=[];
   let px=x,py=y;
   for(let i=0;i<length && px>=0 && px<12 && py>=0 && py<12;i++){
    points.push([px,py]);
    const drift=Math.floor(Math.random()*3)-1;
    px+=dx||drift;
    py+=dy||drift;
   }
   return points;
  }
  const dir=Math.random()<.5?1:-1;
  return [branch(0,1,8).concat(branch(dir,0,4)),branch(0,-1,8).concat(branch(-dir,0,6))];
 }
 function paint(cell){
  const ctx=cell.querySelector('canvas').getContext('2d');
  const palette=cell.ore?rock:soil;
  let seed=cell.seed;
  function random(){seed=seed*16807%2147483647;return seed/2147483647}
  for(let y=0;y<12;y++)for(let x=0;x<12;x++){
   ctx.fillStyle=palette[Math.floor(random()*5)];
   ctx.fillRect(x,y,1,1);
  }
  ctx.fillStyle='#ffc18e44';ctx.fillRect(0,0,12,1);ctx.fillRect(0,1,1,10);
  ctx.fillStyle='#291a1944';ctx.fillRect(11,0,1,12);ctx.fillRect(0,11,11,1);
  if(cell.ore){
   for(const [x,y] of [[2,2],[7,4],[3,7],[9,9]]){
    ctx.fillStyle=aqua[3];ctx.fillRect(x,y,2,3);
    ctx.fillStyle=aqua[2];ctx.fillRect(x-1,y+1,3,1);
    ctx.fillStyle=aqua[1];ctx.fillRect(x,y,2,2);
    ctx.fillStyle=aqua[0];ctx.fillRect(x,y,1,1);
   }
  }
  ctx.fillStyle='#291d1a';
  for(const path of cell.cracks.slice(0,cell.hits)){
   for(const [x,y] of path)ctx.fillRect(x,y,1,1);
  }
  cell.setAttribute('aria-label',(cell.ore?'ダイヤモンド鉱石':'土')+'、あと'+(3-cell.hits)+'回');
 }
 function mine(parent,side=''){
  const strip=side==='upper'||side==='lower';
  let rows=0,cols=0;
  const turf=document.createElement('div');
  turf.className=side?'turf bank '+side:'turf';
  turf.setAttribute('role','group');
  turf.setAttribute('aria-label','ブロックを採掘。矢印キーで移動、同じ場所を3回押すと壊れます');
  parent.append(turf);
  reduced.addEventListener('change',()=>{turf.hidden=reduced.matches});
  function tile(){
   const w=turf.clientWidth;
   if(!w)return;
   const compact=matchMedia('(max-width:600px)').matches;
   const n=Math.max(1,Math.round(w/(compact?32:46)));
   if(!side)footer.style.setProperty('--depth',Math.ceil(2*w/n)+'px');
   const depth=strip?1:side?Math.max(2,Math.round(turf.clientHeight*n/w)):2;
   if(cols===n && rows===depth)return;
   rows=depth;
   if(side)turf.style.gridTemplateRows='repeat('+rows+',minmax(0,1fr))';
   cols=n;
   turf.replaceChildren();
   turf.style.gridTemplateColumns='repeat('+cols+',1fr)';
   const veins=new Set();
   // The side panels grow in two dimensions. Keep the grass strip clear.
   const count=side==='lower'?Math.max(1,Math.round(cols/14)):
    side?Math.max(1,Math.round(cols*rows/28)):Math.max(2,Math.round(cols/5));
   for(let j=0;j<count && side!=='upper';j++){
    const col=Math.floor((j+.25+Math.random()*.5)*cols/count);
    const row=strip?0:side?Math.floor(Math.random()*rows):j%2?0:1;
    veins.add(col+cols*row);
   }
   for(let i=0;i<cols*rows;i++){
    const cell=document.createElement('button');
    cell.type='button';
    cell.tabIndex=i===0?0:-1;
    cell.ore=veins.has(i);
    cell.seed=1+Math.floor(Math.random()*1000000);
    cell.hits=0;
    cell.cracks=fracture();
    cell.innerHTML='<canvas width="12" height="12"></canvas>';
    if((!side || side==='upper') && i<cols && !cell.ore){
     const grassTop=document.createElement('i');
     grassTop.style.backgroundPositionX=-i*(compact?36:48)+'px';
     cell.append(grassTop);
    }
    paint(cell);
    turf.append(cell);
   }
  }
  tile();
  new ResizeObserver(tile).observe(turf);
  turf.addEventListener('focusin',e=>{
   if(!e.target.matches('button'))return;
   turf.querySelector('[tabindex="0"]').tabIndex=-1;
   e.target.tabIndex=0;
  });
  turf.addEventListener('keydown',e=>{
   const move={ArrowLeft:-1,ArrowRight:1,ArrowUp:-cols,ArrowDown:cols}[e.key];
   if(!move)return;
   e.preventDefault();
   turf.children[Array.from(turf.children).indexOf(e.target)+move]?.focus();
  });
  function hop(cell,delay){
   if(!cell || cell.hits===3)return;
   play(cell,[{transform:'none'},{transform:'translateY(-10px)',filter:'brightness(1.35)',offset:.4},{transform:'none'}],380,delay);
  }
  function wave(){
   if(reduced.matches)return;
   for(let i=0;i<cols;i++){
    const delay=100+i*1000/cols;
    hop(turf.children[i],delay);
    if(i%Math.max(3,Math.floor(cols/6))===1){
     const spark=sprite(turf,(i+.5)*turf.clientWidth/cols,0,15,['.0.','000','.0.'],['#9ad137']);
     play(spark,[{opacity:0},{opacity:1,transform:'translateY(-20px)',offset:.45},{opacity:0,transform:'translateY(-36px) scale(.5)'}],500,delay+80);
    }
   }
  }
  function prize(x,y,diamond,col){
   const lift=side?Math.min(y,46):y;
   const pattern=diamond?gem:['.11.','1012','2113','.33.'];
   const jewel=sprite(turf,x,y,diamond?36:16,pattern,diamond?aqua:gold);
   play(jewel,[{transform:'scale(.35)',easing:'ease-out'},
    {transform:'translateY(-'+(lift+47)+'px)',offset:.42},
    {transform:'translateY(-'+(lift+37)+'px)',offset:.76,opacity:1},
    {transform:'translateY(-'+(lift+54)+'px) scale(.4)',opacity:0}],1150);
   if(!diamond)return;
   for(let k=0;k<6;k++){
    const dx=(k%2?1:-1)*(24+8*(k%3));
    if(x+dx<10 || x+dx>turf.clientWidth-10)continue;
    const star=sprite(turf,x+dx,y-lift-19-(k%3)*16,k%2?15:12,['.0.','000','.0.'],[k%2?'#fff':'#29d5eb']);
    play(star,[{transform:'scale(0)'},{transform:'scale(1.2)',offset:.4},{transform:'translateY(-14px) scale(0)'}],490,260+k*62);
   }
   const grassRow=side?frameBox.querySelector('.upper'):turf;
   const grassCells=grassRow.querySelectorAll('button');
   const near=side?Math.floor((turf.offsetLeft+x)*grassCells.length/frameBox.clientWidth):col;
   for(let j=Math.max(0,near-3);j<=near+3;j++)hop(grassCells[j],100+Math.abs(j-near)*95);
  }
  turf.addEventListener('click',e=>{
   const cell=e.target.closest('button');
   if(!cell || cell.hits===3 || reduced.matches)return;
   const x=cell.offsetLeft+cell.offsetWidth/2,y=cell.offsetTop+cell.offsetHeight/2;
   const broken=++cell.hits===3;
   burst(turf,x,y,cell.ore?aqua:soil,broken?15:4);
   if(!broken){
    paint(cell);
    play(cell,[{transform:'scale(1)'},{transform:'scale(.91)'},{transform:'scale(1)'}],150);
    return;
   }
   cell.setAttribute('aria-disabled','true');
   cell.setAttribute('aria-label','採掘済み');
   if(cell.ore || Math.random()<.08)prize(x,y,cell.ore,Math.floor(x*cols/turf.clientWidth));
   setTimeout(()=>{
    if(!cell.isConnected)return;
    cell.hits=0;
    cell.cracks=fracture();
    paint(cell);
    cell.removeAttribute('aria-disabled');
    if(!reduced.matches)play(cell.querySelector('canvas'),[{transform:'scale(.4)',opacity:0},{transform:'scale(1)',opacity:1}],280);
   },20000+Math.random()*10000);
  });
  if(side)return;
  const observer=new IntersectionObserver(entries=>{
   if(entries.some(e=>e.intersectionRatio>=.2)){wave();observer.disconnect()}
  },{threshold:.2});
  observer.observe(footer);
  document.querySelector('#wave')?.addEventListener('click',()=>{footer.scrollIntoView();wave()});
 }
 mine(footer);
 const book=cover.querySelector('.book');
 const frameBox=document.createElement('div');
 frameBox.className='mine-frame';
 book.before(frameBox);
 frameBox.append(book);
 function fitFrame(){
  frameBox.style.setProperty('--page-width',document.documentElement.clientWidth+'px');
 }
 fitFrame();
 new ResizeObserver(fitFrame).observe(document.documentElement);
 for(const edge of ['upper','left','right','lower'])mine(frameBox,edge);

 // A tiny hen. All coordinates are in whole pixels, with the feet on row 15.
 const demo=document.querySelector('#chicken') || ((location.protocol==='file:' || ['localhost','127.0.0.1'].includes(location.hostname) || location.hostname.startsWith('192.168.')) && new URLSearchParams(location.search).has('chick'));
 const ridge=frameBox.querySelector('.upper');
 const run=document.createElement('div');
 run.className='chicken-run';
 run.setAttribute('aria-hidden','true');
 const hen=document.createElement('canvas');
 hen.width=22;
 hen.height=16;
 const pen=hen.getContext('2d');
 run.append(hen);
 frameBox.append(run);
 const colors={o:'#64625b',w:'#fffef4',s:'#dbded6',b:'#282520',r:'#ee5344',d:'#af352d',y:'#ffd65d',a:'#e8891b',p:'#ffba87'};
 function stamp(x,y,rows){
  rows.forEach((row,j)=>[...row].forEach((key,i)=>{
   if(key!=='.'){pen.fillStyle=colors[key];pen.fillRect(x+i,y+j,1,1)}
  }));
 }
 function drawHen(step,peck,air){
  pen.clearRect(0,0,22,16);
  const bob=air?0:step%2;
  if(air)stamp(6,13,['aa..aa']);
  else{
   const stride=peck?0:[-1,0,1,0][step];
   stamp(7+stride,13,step===1&&!peck?['a','ay']:['a','a','ayy']);
   stamp(10-stride,13,step===3&&!peck?['a','ay']:['a','a','ayy']);
  }
  stamp(3,7+bob,['oo.ooooooo','owowwwwwwo','oswwwwwwwo','.owwwwwwso','.ossssssoo','..ooooooo']);
  if(air)stamp(2,4,['oooo','owwwoo','oswwwwo','.osswwo','..oooso','....oo']);
  else stamp(5,8+bob,['ooooo','owwwo','ossso','.ooo.']);
  if(peck===2){
   stamp(11,6,['ooooooo','owwwwwo','owwwwwo','oswwbwo','oswpwwo','oswwwwo','oossyyo','.rdoyyo','....aa.','....aa.']);
  }else{
   const headX=8+(peck?2:step===1?1:0);
   stamp(headX,peck?4:1+bob,['..r.r...','..rrd...','oooooooo','owwwwwwo','owwwwwwo','oswwwbwo','oswwwoyyyy','oswppoyyya','oossssaaa','..oorr..','....dd..']);
  }
 }
 let walkId=0,waitId;
 function nextVisit(){
  clearTimeout(waitId);
  if(!reduced.matches)waitId=setTimeout(walk,demo?2600:60000+Math.random()*60000);
 }
 function walk(){
  cancelAnimationFrame(walkId);
  clearTimeout(waitId);
  if(reduced.matches)return;
  const cells=[...ridge.querySelectorAll('button')];
  if(!cells.length){nextVisit();return}
  const width=run.clientWidth,scale=width<601?1.25:1.75;
  const unit=width/cells.length;
  const speed=Math.min(126,Math.max(58,width/11));
  let x=-12*scale,prev=0,clock=0,jump=null,peckAt=null,ate=false;
  hen.style.width=22*scale+'px';
  hen.hidden=false;
  function tick(now){
   if(reduced.matches || width!==run.clientWidth || !cells[0].isConnected){
    hen.hidden=true;nextVisit();return;
   }
   const dt=prev?Math.min(50,now-prev):0;
   prev=now;
   if(document.hidden || document.querySelector('dialog[open]')){
    walkId=requestAnimationFrame(tick);return;
   }
   clock+=dt;
   const missing=i=>cells[i]?.hits===3;
   const ahead=Math.floor((x+6*scale)/unit);
   if(!jump && (missing(ahead)||missing(Math.floor(x/unit)))){
    let end=missing(ahead)?ahead:Math.floor(x/unit);
    while(missing(end))end++;
    const target=end*unit+7*scale;
    jump={from:x,to:target,start:clock,duration:Math.max(470,(target-x)*4)};
    peckAt=null;
   }
   let height=0,peck=0;
   if(jump){
    const t=Math.min(1,(clock-jump.start)/jump.duration);
    x=jump.from+(jump.to-jump.from)*t;
    height=4*t*(1-t)*Math.min(54,unit*.78+(jump.to-jump.from)*.07);
    if(t===1)jump=null;
   }else if(!ate && x>=width*.39 && !missing(Math.floor((x+9*scale)/unit))){
    peckAt??=clock;
    const elapsed=clock-peckAt;
    peck=[0,1,2,2,1,0][Math.floor(elapsed/75)%6];
    if(elapsed>=900)ate=true;
   }else x+=speed*dt/1000;
   drawHen(peckAt!==null&&!ate?0:Math.floor(clock/88)%4,peck,!!jump);
   hen.style.transform='translate('+Math.round(x-9*scale)+'px,'+(-Math.round(height))+'px)';
   if(x<width+24*scale)walkId=requestAnimationFrame(tick);
   else{hen.hidden=true;nextVisit()}
  }
  walkId=requestAnimationFrame(tick);
 }
 function previewWalk(){
  window.scrollTo(0,0);
  const cells=ridge.querySelectorAll('button');
  const gap=cells[Math.floor(cells.length*.17)];
  if(gap && !gap.hits)for(let i=0;i<3;i++)gap.click();
  walk();
 }
 hen.hidden=true;
 reduced.addEventListener('change',nextVisit);
 document.querySelector('#chicken')?.addEventListener('click',previewWalk);
 if(demo)waitId=setTimeout(previewWalk,850);
 else nextVisit();
})();
