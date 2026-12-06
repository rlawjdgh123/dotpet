/* 모프 번호는 재구성되므로 기록은 종과 표현형 이름으로 찾는다. */
function morphEntry(id, baby, nest){
  const name = SPI[id].morphs[baby.morph].n;
  const book = S.morphBook ||= {};
  const key = id + ':' + name;
  const fresh = !book[key];
  const entry = book[key] ||= {id, name, day:realDay()};
  if (nest && !entry.hatched) {
    entry.hatched = nest.hatchDay||realDay();
    if(nest.par?.d) breederBook().discoveries++;
    entry.parents = [nest.par?.m?.n || nest.from, nest.par?.d?.n].filter(Boolean);
  }
  return fresh;
}
function openClutch(n){
  if (!n.unopened || !S.nursery.includes(n)) return;
  const open = () => revealMorphs(n.sp,n.babies,n);
  if (n.kind === 'live' || S.quickFX || n.seen) return open();
  modal('<div class="unseal"><h2>작은 소리가 들리긔</h2><button id="crack"><canvas></canvas><span>알을 톡톡 두드리긔</span></button><div class="bt"><button id="skipEgg">건너뛰기</button><button id="mClose">나중에</button></div></div>');
  const cv = $('crack').querySelector('canvas');
  const src = document.createElement('canvas');
  src.width = 128; src.height = 80;
  const g = src.getContext('2d');
  let taps = 0, last = -1;
  function paint(time){
    if (!cv.isConnected || $('modal').hidden) return;
    const tick = Math.floor(time/120);
    if (tick !== last) {
      last = tick;
      const x = 64 + (tick%7 < 3 ? tick%3-1 : 0);
      g.clearRect(0,0,128,80);
      g.fillStyle='#1b2a22'; g.fillRect(39,61,50,4);
      for (let y=-22;y<=22;y++){
        const w=Math.round(Math.sqrt(484-y*y)*(.8+y*.006));
        g.fillStyle='#473626'; g.fillRect(x-w-1,39+y,2*w+3,1);
        g.fillStyle=y>13?'#d39460':y>7?'#efc282':'#fff0c4';
        g.fillRect(x-w,39+y,2*w+1,1);
      }
      g.fillStyle='#613927';
      for(let i=0;i<taps*10;i++) g.fillRect(x-15+i,37+(i%8<4?i%8:8-i%8),2,2);
      g.fillStyle='#fffef1';g.fillRect(x-8,28,3,5);g.fillRect(x-6,26,4,3);
      presentPixels(src,cv);
    }
    requestAnimationFrame(paint);
  }
  $('crack').onclick=()=>{ if (++taps>=4) open(); else last=-1; };
  $('skipEgg').onclick=open;
  paint(performance.now());
}
function revealMorphs(id, babies, nest){
  const sp=SPI[id], state=S;
  let index=nest?.seen || 0;
  function done(){
    if(nest){
      nest.unopened=false;
      delete nest.seen;
      renderNursery();
    }
    save();
  }
  function showCard(){
    if(state!==S || index>=babies.length) return;
    const baby=babies[index], m=sp.morphs[baby.morph];
    const value=morphValue(sp,baby.morph);
    const tier=value>=3?2:value>=1.5?1:0;
    const het=baby.gt && GEN_ON(id) ? genHetLabel(id,baby.gt) : '';
    const sex=baby.sex==='M'?'수컷':baby.sex==='F'?'암컷':'군체';
    const first=morphEntry(id,baby,nest);
    if(nest) nest.seen=index+1;
    const last=index+1===babies.length;
    if(last) done(); else save();
    modal(`<section class="reveal"><div class="sub">${sp.n} · ${index+1} / ${babies.length}</div>
      <button id="turnCard" class="tier${tier}" aria-label="모프 카드 열기">
        <span class="card-back">✦<br>?</span><span class="card-face">
        <small>${first?'신규 모프!':'모프 기록'} · ${['일반','희귀','특별'][tier]}</small>
        <canvas></canvas><strong>${m.n}</strong><span>${sex}</span><small>${het || '숨은 유전자 없음'}</small></span>
      </button><div class="bt"><button class="hi" id="nextMorph">${last?(nest?'새끼 만나기':'사육장 보기'):'다음 카드'}</button>
      ${last?'':'<button id="allMorph">다 열기</button>'}</div></section>`);
    const card=$('turnCard'), cv=card.querySelector('canvas');
    const src=document.createElement('canvas'); src.width=128; src.height=76;
    const g=src.getContext('2d');
    const sprite=thumbSprite(id,baby.morph,baby.stage??0);
    const {art,left,top,w,h}=portraitBounds(sprite);
    const scale=Math.max(1,Math.min(5,Math.floor(Math.min(104/w,48/h))));
    g.imageSmoothingEnabled=false;
    let lastTick=-1;
    function paint(time){
      if (!card.isConnected || $('modal').hidden) return;
      const tick=Math.floor(time/150);
      if (tick!==lastTick){
        lastTick=tick;
        g.clearRect(0,0,128,76);
        g.fillStyle='#857451';g.fillRect(30,60,68,2);
        if(w>0 && h>0) g.drawImage(art,left,top,w,h,64-Math.floor(w*scale/2),60-h*scale,w*scale,h*scale);
        for(let i=0;i<[2,6,12][tier];i++){
          const x=(i%2?105:4)+i*7%18, y=(i*23+9)%58+5, r=(tick+i)%4;
          g.fillStyle=i%2?'#fffbe0':['#aecc99','#91f3f9','#ffcd57'][tier];
          g.fillRect(x-r,y,2*r+1,1);g.fillRect(x,y-r,1,2*r+1);
        }
        presentPixels(src,cv);
      }
      if (!S.quickFX) requestAnimationFrame(paint);
    }
    paint(performance.now());
    const flip=()=>{card.classList.add('shown');};
    card.onclick=()=>{flip();card.getAnimations({subtree:true}).forEach(a=>a.finish());};
    if(S.quickFX) card.onclick(); else setTimeout(flip,420);
    $('nextMorph').onclick=()=>{
      if(!card.classList.contains('shown')) return card.onclick();
      if(last) closeModal(); else {index++;showCard();}
    };
    if ($('allMorph')) $('allMorph').onclick=()=>{
      for (const b of babies.slice(index+1)) morphEntry(id,b,nest);
      done(); closeModal();
    };
  }
  showCard();
}
$('quickFX').onchange=()=>{S.quickFX=$('quickFX').checked;save();};
$('morphBook').onclick=()=>{
  const rows=Object.values(S.morphBook||{}).reverse();
  modal('<h2>모프 기록장 · '+rows.length+'</h2><div id="morphRows"></div><button id="mClose">닫기</button>');
  if (!rows.length) $('morphRows').textContent='알을 깨거나 가게에서 모프를 열어보시긔';
  for(const r of rows){
    const row=document.createElement('div');
    row.className='ib';
    row.innerHTML='<b></b><div class="sub"></div>';
    row.firstChild.textContent='✦ '+SPI[r.id].n+' · '+r.name;
    row.lastChild.textContent=r.hatched?'첫 해칭 '+r.hatched+' · '+r.parents.join(' × '):'첫 만남 '+r.day;
    $('morphRows').append(row);
  }
};

function portraitBounds(sprite,res=1){
    const art=document.createElement('canvas');
    art.width=84*res;art.height=62*res;
    const ctx=art.getContext('2d');
    ctx.scale(res,res);sprite.draw(ctx,0,0,false);
    const pixels=ctx.getImageData(0,0,art.width,art.height).data;
    let left=art.width,right=0,top=art.height,bottom=0;
    for(let i=0;i<pixels.length;i+=4){
      if(!pixels[i+3])continue;
      const x=i/4%art.width,y=Math.floor(i/4/art.width);
      left=Math.min(left,x);right=Math.max(right,x);
      top=Math.min(top,y);bottom=Math.max(bottom,y);
    }
    const w=right-left+1,h=bottom-top+1;
    return {art,left,top,w,h};
}
