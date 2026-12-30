const $ = selector => document.querySelector(selector);
const oct = [
 ['houses','午前｜海を見渡す木の家と石の階段'],
 ['tower','午前｜木のデッキの隣に、緑と銅の塔'],
 ['group','午前｜夜空の下で記念撮影'],
 ['shore','午後｜海にせり出す四角い区画'],
 ['sunset','午後｜水平線に沈む四角い太陽'],
 ['team','午後｜木々の間に集まった仲間たち']
];
const dec = [
 ['dec/p82','空から見た４つのお城'],
 ['dec/p10','緑の足場の間にはトゲがいっぱい'],
 ['dec/p67','オレンジの迷路を上からのぞくと…'],
 ['dec/p94','溶岩のしましま階段'],
 ['dec/p72','光る結晶とクモの巣のかべ'],
 ['dec/p24','ジャンプで抜けられるかな？'],
 ['dec/p83','氷の先に見えるゴールの光'],
 ['dec/p76','ピストンの裏には何がある？'],
 ['dec/p79','黄色と緑、どっちが登りやすい？']
];
const decPM = [
 ['pm/p20','空から見た５つのお城。どれに挑戦する？'],
 ['pm/p6','黒いかべに並ぶ７つの扉。どこから入ろう？'],
 ['pm/p38','溶岩の上の小さな足場をジャンプ！'],
 ['pm/p12','白い道とクモの巣、見分けられるかな？'],
 ['pm/p17','花の咲いたサボテンの間をすり抜けよう'],
 ['pm/p18','溶岩と水の向こうに、緑の足場が見えるよ'],
 ['pm/p16','パンダのとなりの石のかべ。ボタンはどこ？'],
 ['pm/p22','丸い空間に浮かぶコース。矢印をたどってみよう'],
 ['pm/p89','水の中で、手に持っているのは何かな？']
];
const routes = [
 ['トゲと迷路',['thorn',26,'トゲをよけて緑の足場をジャンプ！'],['purple',30,'黒いブロックの先は、クモの巣と迷路。']],
 ['はしごと結晶',['ladder',29,'溶岩の坂をこえて、はしごに挑戦！'],['crystal',34,'結晶の列を通り、水色の部屋へ。']],
 ['溶岩と水',['white',35,'溶岩に囲まれた白い道。どこを渡る？'],['water',48,'石の迷路と水の広場をこえて、上の階へ。']],
 ['ピストンとハチミツ',['piston',32,'動くピストンの間をすり抜けよう！'],['honey',50,'溶岩の向こうにカラフルな段差。光が見えたらゴール！']]
];
function mountFilms(root){
 root.innerHTML='<div class="routes" aria-label="お城を選ぶ"></div><video controls playsinline preload="none"></video><div class="chapters"></div><p aria-live="polite"></p>';
 const video=root.querySelector('video'),tabs=root.querySelector('.routes'),parts=root.querySelector('.chapters');
 function select(parent,options,action){
  parent.replaceChildren();
  options.forEach((label,i)=>{
   const b=document.createElement('button');
   if(parent===tabs){
    b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" shape-rendering="crispEdges"><path fill="var(--roof)" d="M11 1h9v4h-7v5h-2zM1 9h3v3h2V9h2v13H1zm15 0h2v3h2V9h3v13h-7z"/><path fill="#fff" d="M7 7h3v2h4V7h3v15H7zM3 15h2v3H3zm16 0h2v3h-2z"/><path fill="currentColor" d="M11 16h2v1h2v5H9v-5h2zm0-5h2v3h-2z"/></svg>';
   }
   b.append(label);
   b.onclick=()=>{
    for(const button of parent.children) button.setAttribute('aria-pressed',String(button===b));
    action(i);
   };
   parent.append(b);
  });
  parent.firstChild.click();
 }
 select(tabs,routes.map(r=>r[0]),i=>{
  root.dataset.castle=i;
  const [title,...clips]=routes[i];
  select(parts,clips.map((c,j)=>(j?'後半':'前半')+'　'+c[1]+'秒'),j=>{
   const [key,,description]=clips[j];
   video.pause();
   video.poster='media/dec/'+key+'.jpg';
   video.src='media/dec/'+key+'.mp4';
   video.setAttribute('aria-label',title+' '+description+'（音声なし）');
   root.querySelector('p').textContent=description;
  });
 });
}

const events = [
 {date:'2026-12-28',cover:'castle',thumbnail:'course.jpg',film:true,title:'チームで挑む！ 攻城戦',note:'攻城戦のコースの様子',
 lead:'お城を守るしかけをつくり、ほかのチームのお城にも挑戦するのが今回のミッション。動画には、緑のブロックの間にトゲが並ぶ道や、白いクモの巣が広がる階段が映っています。',
 ask:'足もとにトゲ、目の前にはクモの巣。きみならどこに逃げ道をつくる？',
 family:'作る側と挑む側を交代すると、設計したときには気づかなかった道の見え方を体験できます。「自分で歩いてみて、変えたくなったところは？」と聞いてみてください。',
 images:dec},
 {date:'2026-11-23',cover:'village',title:'姉島と平島をつなごう',note:'ミッションのイメージイラスト',
 lead:'舞台は小笠原諸島の姉島（あねじま）と平島（ひらじま）。上陸した浜に港をつくり、動物を育てる牧場を用意して、二つの島を行き来できる村を目指す回です。',
 ask:'橋をかける？ 船で渡る？ 動物もいっしょに引っ越すなら、どっちがいいかな？',
 family:'移動する人や運ぶものを想像すると、橋の幅や船着き場の場所を決める理由が生まれます。下の絵は当日の課題を説明するためのイラストです。',
 images:[['harbor','海からの入口になる港'],['farm','動物が暮らす牧場'],['bridge','二つの島を結ぶ橋'],['village','夕暮れの開拓村']]},
 {date:'2026-10-31',cover:'group',title:'みんなで無人島を開拓！',note:'午前の部の集合写真',
 lead:'海に囲まれた島に、みんなの拠点をつくる一日。午前の写真には木の家と石の階段、その横には緑と銅を組み合わせた塔が見えます。午後の海辺には、水面を大きく囲う四角い区画が登場しました。',
 ask:'木の家から海まで、どんな道をつくりたい？ 初めて来た人にもわかる目印を探そう。',
 family:'島を上から眺めた写真と、建物に近づいた写真を見比べてみてください。「ここからどこに行けるの？」と聞くと、建物同士のつながりにも目を向けられます。',
 images:oct},
 {date:'2026-08-13',cover:'aug/scene4',thumbnail:'aug/scene4-sm.jpg',title:'みんなでチャンクを解放せよ！ 目指せエンドラ討伐！',note:'雪の村をぐるりと囲む青いかべ。どうやって外に出よう？',
 lead:'今回の実行委員は、ハック西宮北口校の上級コースに通う生徒たち。イベントを企画し、冒険の舞台になるワールドも用意しました。みんなの目標は、力を合わせてエンダードラゴン（エンドラ）をたおすこと！',
 greeting:true,
 ask:'次のチャンクを開くには、原木があと13個。仲間とどうやって分担する？',
 family:'同じ目標に向かって、必要な数を確かめる人、材料を集める人など、いろいろな役割が生まれる遊びです。原木や雪玉の写真を見ながら、「何が足りないか、どうやって仲間に伝えた？」と聞いてみてください。',
 images:[
  ['aug/scene4','雪の村をぐるりと囲む青いかべ。どうやって外に出よう？'],
  ['aug/scene10','かべに原木と「13」の数字を発見！'],
  ['aug/scene15','今度は雪玉を投げてチャンクを解放！'],
  ['aug/scene19','空から見下ろすと、雪の村の道がこんなに遠くまで！'],
  ['aug/scene24','紫のゲートをくぐってネザーへ'],
  ['aug/scene33','ネザー要塞でブレイズに遭遇！'],
  ['aug/scene41','いよいよエンドへ。炎をよけて、みんなでエンドラに挑戦！'],
  ['aug/scene48','ついにエンドラの体力ゲージがゼロに！'],
  ['aug/scene49','討伐成功！ 空いっぱいに広がる紫の光']
 ]}
];
const report=$('#report'),viewer=$('#viewer');
// 開催日は YYYY-MM-DD。表示順と表紙は日付から決める。
events.sort((a,b)=>b.date.localeCompare(a.date));
const month=e=>Number(e.date.slice(5,7))+'月';
const date=e=>e.date.replaceAll('-','.')+'（'+'日月火水木金土'[new Date(e.date).getUTCDay()]+'）';
const photoURL=key=>'media/'+key+(/^(aug|pm)\//.test(key)?'.jpg':'.webp');
let slides,position;
function show(n){
 position=(n+slides.length)%slides.length;
 const [name,label]=slides[position];
 $('#viewer img').src=photoURL(name);
 $('#viewer img').alt=label;
 $('.controls span').textContent=(position+1)+' / '+slides.length+'　'+label;
}
function gallery(el,items,album=items){
 el.className='grid';
 el.innerHTML=items.map(([name,label])=>'<button><img loading="lazy" src="'+photoURL(name)+'" alt=""><span>'+label+'</span></button>').join('');
 el.querySelectorAll("img").forEach((im,i)=>{const name=items[i][0];if(["team","group","castle","village","bridge"].includes(name)){im.srcset="media/"+name+"-sm.webp 800w, media/"+name+".webp 1600w";im.sizes="(max-width: 760px) 46vw, 440px"}});
 Array.from(el.children).forEach((button,i)=>button.onclick=()=>{slides=album;show(album.indexOf(items[i]));viewer.showModal()});
}
gallery($('#photos'),dec);
gallery($('#photos-pm'),decPM);
mountFilms($('.movies'));
$('.controls button').onclick=()=>show(position-1);
$('.controls button:last-child').onclick=()=>show(position+1);
viewer.onkeydown=e=>{if(e.key==='ArrowRight')show(position+1);if(e.key==='ArrowLeft')show(position-1)};
let start;
viewer.ontouchstart=e=>start=e.touches[0].clientX;
viewer.ontouchend=e=>{let d=start-e.changedTouches[0].clientX;if(Math.abs(d)>55)show(position+Math.sign(d))};
function pauseVideos(root,except){
 root.querySelectorAll('video').forEach(v=>{if(v!==except && !v.paused)v.pause()});
}
document.addEventListener('play',event=>{
 if(event.target instanceof HTMLVideoElement)pauseVideos(document,event.target);
},true);
for(const dialog of [report,viewer]){
 dialog.querySelector('.close').onclick=()=>dialog.close();
 dialog.onclick=e=>{if(e.target===dialog && dialog===report && (e.clientX<dialog.offsetLeft||e.clientX>dialog.offsetLeft+dialog.offsetWidth||e.clientY<dialog.offsetTop||e.clientY>dialog.offsetTop+dialog.offsetHeight))dialog.close()};
 dialog.onclose=()=>pauseVideos(dialog);
}
events.forEach(e=>{
 const card=document.createElement('button');
 card.innerHTML='<b class="month">'+month(e)+'</b><img src="media/'+(e.thumbnail || e.cover+'-sm.webp')+'" alt="'+e.note+'"><span class="info"><b>'+date(e)+'</b><strong>'+e.title+'</strong><span>レポートをひらく　›</span></span>';
 $('#cards').append(card);
 card.onclick=()=>{
  pauseVideos(document);
  $('#date').textContent=date(e);
  $('article').innerHTML='<h2 id="title">'+e.title+'</h2><p>'+e.lead+'</p><div id="feature"></div><aside><b>きみならどうする？</b><p>'+e.ask+'</p></aside><h3>保護者の方へ</h3><p>'+e.family+'</p><div id="more"></div>';
  if(e.film){
   $('#feature').className='movies';
   mountFilms($('#feature'));
   const classroom=$('#classroom').cloneNode(true);
   classroom.removeAttribute('id');
   const afternoon=$('#afternoon').cloneNode(true);
   afternoon.removeAttribute('id');
   const morning=document.createElement('h3');
   morning.textContent='午前　４つのお城に挑戦！';
   $('#feature').before(morning);
   const playPM=$('#play-pm').cloneNode(true);
   playPM.removeAttribute('id');
   const amTitle=document.createElement('h3'),pmTitle=document.createElement('h3');
   amTitle.textContent='午前のアルバム';
   pmTitle.textContent='午後のアルバム';
   const pmPhotos=document.createElement('div');
   gallery(pmPhotos,decPM);
   $('#feature').after(classroom,amTitle,$('#more'),afternoon,playPM,pmTitle,pmPhotos);
  }
  const remaining=e.images.filter(item=>e.film || item[0]!==e.cover);
  gallery($("#more"),remaining,e.greeting ? e.images : remaining);
  if(!e.film)$('#feature').innerHTML='<figure><button aria-label="画像を拡大"><img alt="'+e.note+'" src="'+photoURL(e.cover)+'"></button><figcaption>'+e.note+'</figcaption></figure>';
  if(!e.film)$("#feature button").onclick=()=>{slides=e.images;show(slides.findIndex(item=>item[0]===e.cover));viewer.showModal()};
  if(e.greeting){
   $('#feature').insertAdjacentHTML('afterbegin',`<section class="classroom">
    <h3>実行委員がルールを説明！</h3>
    <p>最初は、かべの向こうに進めません。指定されたアイテムをかべに向かって投げると、となりの区画（チャンク）が開いて、行ける場所が広がります。進むほど、必要な数が増えたり、レアなアイテムが求められたりするよ！</p>
    <small>約53秒・音声あり</small>
    <video controls playsinline preload="none" poster="media/aug/greeting.jpg" src="media/aug/greeting.mp4" aria-label="8月13日 実行委員のあいさつ（音声あり）"></video>
   </section><h3>雪の村からエンドまで</h3>`);
   $('#feature').after($('#more'));
  }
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
 img.src=photoURL(key);
 img.alt=label;
 $('.book figcaption span').textContent=label;
}
$('.book figcaption button').onclick=()=>turn(-1);
$('.book figcaption button:last-child').onclick=()=>turn(1);
$('.coverPhoto').onclick=()=>{slides=covers;show(cover);viewer.showModal()};

turn(0);
