const $ = selector => document.querySelector(selector);
const oct = [
 ['houses','午前｜海を見渡す木の家と石の階段'],
 ['tower','午前｜木のデッキの隣に、緑と銅の塔'],
 ['group','午前｜夜空の下で記念撮影'],
 ['shore','午後｜海にせり出す四角い区画'],
 ['sunset','午後｜水平線に沈む四角い太陽'],
 ['team','午後｜木々の間に集まった仲間たち']
];
const events = [
 {date:'2026-12-28',cover:'castle',thumbnail:'course.jpg',film:true,title:'チームで挑む！ 攻城戦',note:'攻城戦のコースの様子',
 lead:'お城を守るしかけをつくり、ほかのチームのお城にも挑戦するのが今回のミッション。動画には、緑のブロックの間にトゲが並ぶ道や、白いクモの巣が広がる階段が映っています。',
 ask:'足もとにトゲ、目の前にはクモの巣。きみならどこに逃げ道をつくる？',
 family:'作る側と挑む側を交代すると、設計したときには気づかなかった道の見え方を体験できます。「自分で歩いてみて、変えたくなったところは？」と聞いてみてください。',
 images:[['castle','12月のイベント告知イラスト']]},
 {date:'2026-11-23',cover:'village',title:'姉島と平島をつなごう',note:'ミッションのイメージイラスト',
 lead:'舞台は小笠原諸島の姉島（あねじま）と平島（ひらじま）。上陸した浜に港をつくり、動物を育てる牧場を用意して、二つの島を行き来できる村を目指す回です。',
 ask:'橋をかける？ 船で渡る？ 動物もいっしょに引っ越すなら、どっちがいいかな？',
 family:'移動する人や運ぶものを想像すると、橋の幅や船着き場の場所を決める理由が生まれます。下の絵は当日の課題を説明するためのイラストです。',
 images:[['harbor','海からの入口になる港'],['farm','動物が暮らす牧場'],['bridge','二つの島を結ぶ橋'],['village','夕暮れの開拓村']]},
 {date:'2026-10-31',cover:'group',title:'みんなで無人島を開拓！',note:'午前の部の集合写真',
 lead:'海に囲まれた島に、みんなの拠点をつくる一日。午前の写真には木の家と石の階段、その横には緑と銅を組み合わせた塔が見えます。午後の海辺には、水面を大きく囲う四角い区画が登場しました。',
 ask:'木の家から海まで、どんな道をつくりたい？ 初めて来た人にもわかる目印を探そう。',
 family:'島を上から眺めた写真と、建物に近づいた写真を見比べてみてください。「ここからどこに行けるの？」と聞くと、建物同士のつながりにも目を向けられます。',
 images:oct}
];
const report=$('#report'),viewer=$('#viewer');
// 開催日は YYYY-MM-DD。表示順と表紙は日付から決める。
events.sort((a,b)=>b.date.localeCompare(a.date));
const month=e=>Number(e.date.slice(5,7))+'月';
const date=e=>e.date.replaceAll('-','.')+'（'+'日月火水木金土'[new Date(e.date).getUTCDay()]+'）';
let slides,position;
function show(n){
 position=(n+slides.length)%slides.length;
 const [name,label]=slides[position];
 $('#viewer img').src='media/'+name+'.webp';
 $('#viewer img').alt=label;
 $('.controls span').textContent=(position+1)+' / '+slides.length+'　'+label;
}
function gallery(el,items){
 el.className='grid';
 el.innerHTML=items.map(([name,label])=>'<button><img loading="lazy" src="media/'+name+'.webp" alt=""><span>'+label+'</span></button>').join('');
 el.querySelectorAll("img").forEach((im,i)=>{const name=items[i][0];if(["team","group","castle","village","bridge"].includes(name)){im.srcset="media/"+name+"-sm.webp 800w, media/"+name+".webp 1600w";im.sizes="(max-width: 760px) 46vw, 440px"}});
 Array.from(el.children).forEach((button,i)=>button.onclick=()=>{slides=items;show(i);viewer.showModal()});
}
gallery($('#photos'),oct);
$('.controls button').onclick=()=>show(position-1);
$('.controls button:last-child').onclick=()=>show(position+1);
viewer.onkeydown=e=>{if(e.key==='ArrowRight')show(position+1);if(e.key==='ArrowLeft')show(position-1)};
let start;
viewer.ontouchstart=e=>start=e.touches[0].clientX;
viewer.ontouchend=e=>{let d=start-e.changedTouches[0].clientX;if(Math.abs(d)>55)show(position+Math.sign(d))};
for(const dialog of [report,viewer]){
 dialog.querySelector('.close').onclick=()=>dialog.close();
 dialog.onclick=e=>{if(e.target===dialog && dialog===report && (e.clientX<dialog.offsetLeft||e.clientX>dialog.offsetLeft+dialog.offsetWidth||e.clientY<dialog.offsetTop||e.clientY>dialog.offsetTop+dialog.offsetHeight))dialog.close()};
 dialog.onclose=()=>dialog.querySelector('video')?.pause();
}
events.forEach(e=>{
 const card=document.createElement('button');
 card.innerHTML='<b class="month">'+month(e)+'</b><img src="media/'+(e.thumbnail || e.cover+'-sm.webp')+'" alt="'+e.note+'"><span class="info"><b>'+date(e)+'</b><strong>'+e.title+'</strong><span>レポートをひらく　›</span></span>';
 $('#cards').append(card);
 card.onclick=()=>{
  $('main video').pause();
  $('#date').textContent=date(e);
  $('article').innerHTML='<h2 id="title">'+e.title+'</h2><p>'+e.lead+'</p><div id="feature"></div><aside><b>きみならどうする？</b><p>'+e.ask+'</p></aside><h3>保護者の方へ</h3><p>'+e.family+'</p><div id="more"></div>';
  if(e.film)$('#feature').append($('.film').cloneNode(true));
  gallery($("#more"),e.images.filter(item=>e.film || item[0]!==e.cover));
  if(!e.film)$('#feature').innerHTML='<figure><button aria-label="画像を拡大"><img alt="'+e.note+'" src="media/'+e.cover+'.webp"></button><figcaption>'+e.note+'</figcaption></figure>';
  if(!e.film)$("#feature button").onclick=()=>{slides=e.images;show(slides.findIndex(item=>item[0]===e.cover));viewer.showModal()};
  report.showModal();report.scrollTop=0;
 };
});

const covers=events.map(e=>[e.cover,month(e)+'　'+e.title]);
covers.push(['bridge','11月　島と島をつなぐ橋（イラスト）'],
 ['team','10月　森の中で、はいチーズ！'],['tower','10月　木のデッキと緑の塔']);
let cover=0;
function turn(step){
 cover=(cover+step+covers.length)%covers.length;
 const [key,label]=covers[cover],img=$('.coverPhoto img');
 img.srcset=['castle','village','bridge','team','group'].includes(key)
   ? 'media/'+key+'-sm.webp 800w, media/'+key+'.webp 1672w' : '';
 img.sizes='(max-width: 1260px) 92vw, 1160px';
 img.src='media/'+key+'.webp';
 img.alt=label;
 $('.book figcaption span').textContent=label;
}
$('.book figcaption button').onclick=()=>turn(-1);
$('.book figcaption button:last-child').onclick=()=>turn(1);
$('.coverPhoto').onclick=()=>{slides=covers;show(cover);viewer.showModal()};

turn(0);
