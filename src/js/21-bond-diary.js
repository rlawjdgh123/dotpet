/* ================= 유대감 · 일기 · 체중 · 개체 이벤트 ================= */
const BONDT = ['처음 본 사이', '얼굴 아는 사이', '익숙한 사이', '믿는 사이', '단짝', '영혼의 단짝'];
/* 유대감: 개체별 실제 하루 상한 (교감 6 + 같이 지낸 시간 2). 배속·연타로 몰아서 못 올리긔 */
const BOND_DAY = {act:18, passive:6};

/* ===== 유대감 단계 해금 ===== 1(20) 이름표 색 · 2(40) 부르기 · 3(60) 사진 프레임 · 4(80) 기념 팻말 · 5(100) 평생 친구 */
const NAMECOL = ['#F2C84A', '#F28A8A', '#8AC8F2', '#9AD88A', '#C8A0F0', '#F0F0F0'];
const BUNL = {1:'이름표 색을 고를 수 있게 됐긔 (정보 창)', 2:'이름을 부르면 다가오긔 (교감 → 이름 부르기)', 3:'이 친구 사진에 특별 프레임이 생겼긔', 4:'기념 이름 팻말을 받았긔 (꾸미기 보관함)', 5:'「평생 친구」가 됐긔'};
function bondUnlock(p, lv){
  if (BUNL[lv]){ diaryAdd(p, `🔓 ${BUNL[lv]}`); toast(`${p.name}: ${BUNL[lv]}`); }
  if (lv === 4){ S.dinv = S.dinv || {}; S.dinv['sign:M'] = (S.dinv['sign:M'] || 0) + 1; }
  if (lv === 5){ p.bff = 1; diaryAdd(p, `📖 ${p.name}와(과) 함께한 날들: 우리 집에 온 지 ${Math.max(1, dayOf() - (p.bornDay || 0))}일. 이제 서로 없으면 안 되는 사이이긔`); }
}
function bondAdd(p, v, src = 'act'){ if (!p || !v) return;
  v *= v > 0 ? 2.5 : .5;
  if (v > 0){ const k = realDay(); if (!p.bd || p.bd.d !== k) p.bd = {d:k, act:0, passive:0, told:0}; const room = (BOND_DAY[src] || 6) - (p.bd[src] || 0); if (room <= 0){ if (src === 'act' && !p.bd.told){ p.bd.told = 1; toast(`${p.name}와(과)는 오늘 충분히 교감했긔. 내일 또 놀아주시긔`); } return; } v = Math.min(v, room); p.bd[src] = (p.bd[src] || 0) + v; }
  const l0 = bondLv(p); p.bond = Math.max(0, Math.min(100, (p.bond || 0) + v)); const l1 = bondLv(p); if (l1 > l0){ for (let l = l0 + 1; l <= l1; l++) if (!(p.unl || {})[l]){ p.unl = p.unl || {}; p.unl[l] = 1; bondUnlock(p, l); } diaryAdd(p, `유대감이 깊어졌긔 → 「${BONDT[l1]}」`); toast(`${p.name}와(과) 「${BONDT[l1]}」이(가) 됐긔!`); } }
function diaryAdd(p, t){ p.diary = p.diary || []; p.diary.unshift({d:dayOf(), h:hourOf(), t}); if (p.diary.length > 40) p.diary.length = 40; }
function wtOf(p){ const sp = SPI[p.sp]; if (sp.colony) return 0; const base = WT[sp.id] || {liz:60, snake:500, turt:800, arth:15, rod:100, amph:30}[sp.g] || 20; const k = p.wk || 1; return base * [.08, .35, 1][p.stage] * k * (.88 + (p.food || 50) / 420) * (1 + Math.min(.15, (p.xp || 0) / 3000)); }
function fmtW(w){ return w >= 1000 ? (w / 1000).toFixed(2) + 'kg' : w >= 100 ? Math.round(w) + 'g' : w.toFixed(1) + 'g'; }
function weigh(p){
  p.wlog = p.wlog || []; const w = wtOf(p), last = p.wlog[p.wlog.length - 1], d = dayOf();
  if (last && last.d === d){ say(`오늘은 이미 쟀긔 (${fmtW(last.w)}). 하루 한 번이면 충분하긔`, p); return; }
  p.wlog.push({d, w}); if (p.wlog.length > 30) p.wlog.shift();
  const diff = last ? w - last.w : 0;
  say(`체중 ${fmtW(w)}${last ? ` (지난번보다 ${diff >= 0 ? '+' : ''}${fmtW(Math.abs(diff)).replace(/^/, diff < 0 ? '-' : '')})` : ''}이긔`, p);
  if (!last) diaryAdd(p, `처음으로 체중을 쟀긔: ${fmtW(w)}`);
  bondAdd(p, .3); save();
}
// 개체 이벤트: 가끔 그 친구만의 순간이 찾아오긔
const EVT = {
  peek:{c:(p, sp) => !sp.colony, t:p => `${p.name}이(가) 유리 앞에 붙어서 빤히 보고 있긔`, o:[['hand', '핸드피딩 해보기'], ['photo', '사진 찍기'], ['hi', '손 흔들어주기']]},
  bask:{c:(p, sp) => sp.act === 'd' && REP(sp.g) && decoFx(p).viv.L.some(x => x.t === '바스킹 자리' && x.ok), t:p => `${p.name}이(가) 바스킹 자리에서 배를 깔고 일광욕 중이긔`, o:[['photo', '사진 찍기'], ['leave', '방해 안 하기']]},
  dig:{c:(p, sp) => p.sex === 'F' && p.stage === 2 && !sp.aq && !sp.colony && sp.g !== 'rod', t:p => `${p.name}이(가) 바닥재를 열심히 파고 있긔. 산란 자리를 찾는 걸까긔`, o:[['laybox', '산란통 넣어주기'], ['leave', '지켜보기']]},
  yawn:{c:(p, sp) => !sp.colony && (REP(sp.g) || sp.g === 'amph' || sp.g === 'rod'), t:p => `${p.name}이(가) 입을 쩍 벌리고 하품을 했긔!`, o:[['photo', '희귀 컷 찍기'], ['leave', '귀엽다 하고 넘기기']]},
  hide:{c:(p, sp) => !sp.colony && decoFx(p).viv.score < 55, t:p => `${p.name}이(가) 구석에 웅크리고 안 나오긔… 숨을 곳이 부족한 것 같긔`, o:[['build', '사육장 꾸미러 가긔'], ['leave', '나중에']]},
  lick:{c:(p, sp) => ['liz', 'snake'].includes(sp.g) && bondLv(p) >= 2, t:p => `${p.name}이(가) 혀로 손가락을 날름 맛봤긔`, o:[['hi', '가만히 있어주기'], ['photo', '사진 찍기']]},
  explore:{c:(p, sp) => !sp.colony && ((encOf(p) || {}).decor || []).length >= 3, t:p => `${p.name}이(가) 소품 사이를 탐험하고 있긔`, o:[['watch', '지켜보기'], ['photo', '사진 찍기']]},
  shed:{c:(p, sp) => p.shed > 0, t:p => `${p.name}의 몸이 하얗게 들떴긔. 곧 탈피하긔`, o:[['mist', '분무해주기'], ['leave', '알아서 하게 두기']]},
};
function evTick(p, sp){
  if (p.ev && S.gh - p.ev.t > 24) p.ev = null;
  if (p.ev || !awake(sp) || rnd() > 1 / 30) return;
  const ks = Object.keys(EVT).filter(k => { try { return EVT[k].c(p, sp); } catch (e){ return false; } });
  if (ks.length) p.ev = {k:pick(ks), t:S.gh};
}
function evDo(p, k){
  if(!p.ev || !EVT[p.ev.k]?.o.some(([choice])=>choice===k))return;
  const sp=SPI[p.sp], kn=p.ev.k;
  let shot;
  if(k==='photo'){
    if(curPet()!==p)return;
    if(displayedEvent?.pet!==p || displayedEvent.event!==p.ev)drawScene();
    shot=portraitMoments.get(p.ev)?.image || lcdShot();
  }
  p.ev=null;
  if (k === 'photo'){ S.album = S.album || []; S.album.unshift({id:gid(),image:shot,event:kn,pid:p.id, name:p.name, sp:p.sp, morph:p.morph, stage:p.stage, d:dayOf(), cap:EVT[kn] ? EVT[kn].t(p) : ''}); if (S.album.length > 40) S.album.length = 40; diaryAdd(p, `📷 사진을 찍었긔 — ${kn === 'yawn' ? '하품하는 희귀 컷!' : kn === 'lick' ? '혀를 날름!' : kn === 'bask' ? '일광욕하는 모습' : kn === 'explore' ? '소품 탐험' : '눈 맞춤'}`); bondAdd(p, 1); p.mood = clamp(p.mood + 3); say('찰칵! 앨범에 저장했긔 (일기 탭)', p); bump('photo'); projectProgress('photo'); }
  else if (k === 'hand'){
    const fav = (p.pers || {}).fav, food = fav && (S.inv[fav] || 0) > 0 ? fav : Object.keys(sp.diet).find(f => sp.diet[f] >= 1 && (S.inv[f] || 0) > 0);
    if (!food){ say('줄 먹이가 창고에 없긔…', p); return evAfter(); }
    S.inv[food]--; const ch = .25 + bondLv(p) * .12 + (sp.handle === 'love' ? .15 : sp.handle === 'hate' ? -.15 : 0);
    if (rnd() < ch){ p.food = clamp(p.food + FOODS[food].v * .8); bondAdd(p, 5); heartT = 14; say(`${FOODS[food].n}을(를) 손에서 받아먹었긔!!`, p); if (!p.hand1){ p.hand1 = 1; diaryAdd(p, `처음으로 내 손에서 ${FOODS[food].n}을(를) 받아먹었긔!`); } }
    else { bondAdd(p, .8); say('먹이만 빤히 보다가 숨어버렸긔. 조금 더 친해져야 하긔', p); }
  }
  else if (k === 'hi'){ bondAdd(p, 1.5); heartT = 8; say(pick(['고개를 갸웃했긔', '눈을 천천히 깜빡였긔', '잠깐 멈춰서 바라봤긔']), p); }
  else if (k === 'watch'){ p.mood = clamp(p.mood + 5); bondAdd(p, .5); say('이리저리 냄새를 맡으며 신나게 돌아다니긔', p); }
  else if (k === 'laybox'){ p.mood = clamp(p.mood + 6); bondAdd(p, 1); diaryAdd(p, '산란통을 넣어줬더니 안에 쏙 들어가서 자리를 잡았긔'); say('산란통에 쏙 들어갔긔. 안심한 표정이긔', p); }
  else if (k === 'mist'){ p.hum = clamp(p.hum + 20); p.water = clamp(p.water + 15); mistT = 12; bondAdd(p, .5); say('촉촉해져서 허물이 잘 벗겨지겠긔', p); }
  else if (k === 'build'){ save(); renderAll(); return openBuild(); }
  else say('그래, 오늘은 그냥 두자긔', p);
  evAfter();
}
function evAfter(){ save(); renderAll(); }
function renderEvCard(){
  const p = curPet(), el = $('evCard'); if (!p || !p.ev || !EVT[p.ev.k]){ el.innerHTML = ''; return; }
  const E2 = EVT[p.ev.k];
  el.innerHTML = `<div class="evc"><div class="et">✦ 오늘의 순간</div><div class="ed">${E2.t(p)}</div><div class="eo">${E2.o.map(([k, n]) => `<button data-e="${k}">${n}</button>`).join('')}</div></div>`;
  const moment=portraitMoments.get(p.ev);
  if(moment){const img=new Image();img.src=moment.image;img.alt='포착한 순간';img.style.cssText='width:80px;float:right;image-rendering:pixelated;margin-left:8px';el.querySelector('.evc').prepend(img);}
  el.querySelectorAll('button').forEach(b => b.onclick = () => evDo(p, b.dataset.e));
}
// Immutable atlas keys prevent a later morph or pet rename from changing an album entry.
const PHOTO_ATLASES={"crested":{"cols":3,"rows":5,"image":"photo_crested.jpg"},"leo":{"cols":3,"rows":5,"image":"photo_leo.jpg"},"rare":{"cols":3,"rows":4,"image":"photo_rare.jpg"},"b0":{"cols":5,"rows":5,"image":"photo_b0.jpg"},"b1":{"cols":5,"rows":5,"image":"photo_b1.jpg"},"b2":{"cols":5,"rows":5,"image":"photo_b2.jpg"},"b5":{"cols":5,"rows":5,"image":"photo_b5.jpg"}};
const PHOTO_INDEX={"crested/0/peek":["crested",0],"crested/0/yawn":["crested",1],"crested/0/lick":["crested",2],"crested/1/peek":["crested",3],"crested/1/yawn":["crested",4],"crested/1/lick":["crested",5],"crested/2/peek":["crested",6],"crested/2/yawn":["crested",7],"crested/2/lick":["crested",8],"crested/3/peek":["crested",9],"crested/3/yawn":["crested",10],"crested/3/lick":["crested",11],"crested/4/peek":["crested",12],"crested/4/yawn":["crested",13],"crested/4/lick":["crested",14],"crested/5/peek":["rare",0],"crested/5/yawn":["rare",1],"crested/5/lick":["rare",2],"crested/6/peek":["rare",3],"crested/6/yawn":["rare",4],"crested/6/lick":["rare",5],"leo/0/peek":["leo",0],"leo/0/yawn":["leo",1],"leo/0/lick":["leo",2],"leo/1/peek":["leo",3],"leo/1/yawn":["leo",4],"leo/1/lick":["leo",5],"leo/2/peek":["leo",6],"leo/2/yawn":["leo",7],"leo/2/lick":["leo",8],"leo/3/peek":["leo",9],"leo/3/yawn":["leo",10],"leo/3/lick":["leo",11],"leo/4/peek":["leo",12],"leo/4/yawn":["leo",13],"leo/4/lick":["leo",14],"leo/5/peek":["rare",6],"leo/5/yawn":["rare",7],"leo/5/lick":["rare",8],"leo/6/peek":["rare",9],"leo/6/yawn":["rare",10],"leo/6/lick":["rare",11],"crested/0/explore":["b0",0],"crested/1/explore":["b0",1],"crested/2/explore":["b0",2],"crested/3/explore":["b0",3],"crested/4/explore":["b0",4],"crested/5/explore":["b0",5],"crested/6/explore":["b0",6],"gargoyle/0/peek":["b0",7],"gargoyle/0/yawn":["b0",8],"gargoyle/0/lick":["b0",9],"gargoyle/0/explore":["b0",10],"gargoyle/1/peek":["b0",11],"gargoyle/1/yawn":["b0",12],"gargoyle/1/lick":["b0",13],"gargoyle/1/explore":["b0",14],"gargoyle/2/peek":["b0",15],"gargoyle/2/yawn":["b0",16],"gargoyle/2/lick":["b0",17],"gargoyle/2/explore":["b0",18],"frogeye/0/peek":["b0",19],"frogeye/0/yawn":["b0",20],"frogeye/0/lick":["b0",21],"frogeye/0/explore":["b0",22],"frogeye/1/peek":["b0",23],"frogeye/1/yawn":["b0",24],"frogeye/1/lick":["b1",0],"frogeye/1/explore":["b1",1],"frogeye/2/peek":["b1",2],"frogeye/2/yawn":["b1",3],"frogeye/2/lick":["b1",4],"frogeye/2/explore":["b1",5],"dune/0/peek":["b1",6],"dune/0/yawn":["b1",7],"dune/0/lick":["b1",8],"dune/0/explore":["b1",9],"viper/0/peek":["b1",10],"viper/0/yawn":["b1",11],"viper/0/lick":["b1",12],"viper/0/explore":["b1",13],"pristurus/0/peek":["b1",14],"pristurus/0/yawn":["b1",15],"pristurus/0/lick":["b1",16],"pristurus/0/explore":["b1",17],"pristurus/0/bask":["b1",18],"leo/0/explore":["b1",19],"leo/1/explore":["b1",20],"leo/2/explore":["b1",21],"leo/3/explore":["b1",22],"leo/4/explore":["b1",23],"leo/5/explore":["b1",24],"leo/6/explore":["b2",0],"fattail/0/peek":["b2",1],"fattail/0/yawn":["b2",2],"fattail/0/lick":["b2",3],"fattail/0/explore":["b2",4],"fattail/1/peek":["b2",5],"fattail/1/yawn":["b2",6],"fattail/1/lick":["b2",7],"fattail/1/explore":["b2",8],"fattail/2/peek":["b2",9],"fattail/2/yawn":["b2",10],"fattail/2/lick":["b2",11],"fattail/2/explore":["b2",12],"fattail/3/peek":["b2",13],"fattail/3/yawn":["b2",14],"fattail/3/lick":["b2",15],"fattail/3/explore":["b2",16],"halma/0/peek":["b2",17],"halma/0/yawn":["b2",18],"halma/0/lick":["b2",19],"halma/0/explore":["b2",20],"halma/1/peek":["b2",21],"halma/1/yawn":["b2",22],"halma/1/lick":["b2",23],"halma/1/explore":["b2",24],"beardie/1/bask":["b5",0],"beardie/2/peek":["b5",1],"beardie/2/yawn":["b5",2],"beardie/2/lick":["b5",3],"beardie/2/explore":["b5",4],"beardie/2/bask":["b5",5],"beardie/3/peek":["b5",6],"beardie/3/yawn":["b5",7],"beardie/3/lick":["b5",8],"beardie/3/explore":["b5",9],"beardie/3/bask":["b5",10],"beardie/4/peek":["b5",11],"beardie/4/yawn":["b5",12],"beardie/4/lick":["b5",13],"beardie/4/explore":["b5",14],"beardie/4/bask":["b5",15],"bts/0/peek":["b5",16],"bts/0/yawn":["b5",17],"bts/0/lick":["b5",18],"bts/0/explore":["b5",19],"bts/0/bask":["b5",20],"bts/1/peek":["b5",21],"bts/1/yawn":["b5",22],"bts/1/lick":["b5",23],"bts/1/explore":["b5",24]};
function photoPlate(a){
  const ref=PHOTO_INDEX[[a.sp,a.morph,a.event].join('/')];if(!ref)return null;
  const [atlas,cell]=ref,info=PHOTO_ATLASES[atlas];if(!info)return null;
  const tile=document.createElement('div');tile.className='photo-plate';tile.setAttribute('role','img');tile.setAttribute('aria-label',SPI[a.sp].n+' · '+(SPI[a.sp].morphs[a.morph]?.n||'')+' · '+(a.cap||''));
  tile.style.backgroundImage='url("'+info.image+'")';tile.style.backgroundSize=(info.cols*100)+'% '+(info.rows*100)+'%';
  tile.style.backgroundPosition=((cell%info.cols)*100/(info.cols-1))+'% '+(Math.floor(cell/info.cols)*100/(info.rows-1))+'%';
  return tile;
}
function renderDiary(){
  const p = curPet(), el = $('diary'); if (!p){ el.innerHTML = ''; return; }
  const sp = SPI[p.sp], lv = bondLv(p), days = dayOf() - (p.bornDay != null ? p.bornDay : dayOf());
  let h = '';
  if (!sp.colony) h += `<div class="ib" style="margin-top:0"><div class="t"><b>${p.name}와(과)의 사이</b><span class="bond">${bondHearts(p)}</span></div><div class="d">「${BONDT[lv]}」 · 유대감 ${Math.round(p.bond || 0)}/100${lv < 5 ? ` · 다음 단계까지 ${Math.ceil((lv + 1) * 20 - (p.bond || 0))}` : ''}</div><div class="tbar"><i style="width:${p.bond || 0}%;background:#FF6B8A"></i></div><div class="d">좋아하는 돌봄·핸드피딩으로 유대감 ↑</div></div>`;
  // 체중 그래프
  const wl = p.wlog || [];
  if (!sp.colony){
    let chart = '<div class="sub">아직 체중 기록이 없긔.</div>';
    if (wl.length){ const mx = Math.max(...wl.map(x => x.w)) * 1.1, mn = Math.min(...wl.map(x => x.w)) * .9, W = 280, H = 60; const pt = wl.map((x, i) => `${wl.length === 1 ? W / 2 : i / (wl.length - 1) * W},${H - (x.w - mn) / (mx - mn || 1) * H}`).join(' ');
      chart = `<svg viewBox="-6 -6 ${W + 12} ${H + 12}" style="width:100%;height:76px;display:block"><polyline points="${pt}" fill="none" stroke="#8EE07A" stroke-width="2" shape-rendering="crispEdges"/>${wl.map((x, i) => `<rect x="${(wl.length === 1 ? W / 2 : i / (wl.length - 1) * W) - 2}" y="${H - (x.w - mn) / (mx - mn || 1) * H - 2}" width="4" height="4" fill="#FFD447"/>`).join('')}</svg><div class="sub">DAY ${wl[0].d} ${fmtW(wl[0].w)} → DAY ${wl[wl.length - 1].d} ${fmtW(wl[wl.length - 1].w)}</div>`; }
    h += `<div class="ib"><div class="t"><b>체중 기록</b><button class="mini" id="bWeigh">체중 재기</button></div>${chart}</div>`;
  }
  const logs = p.diary || [];
  const diaryRows = rows => rows.map(x => `<div><time>DAY ${x.d}</time><span>${x.t.replace(/</g, '&lt;')}</span></div>`).join('');
  const al = (S.album || []).filter(a => a.pid === p.id);
  if (al.length) h += `<div class="ib"><div class="t"><b>앨범</b><span class="sub">${al.length}장</span></div><div class="album">${al.map((a, i) => `<figure${bondLv(p) >= 3 ? ' style="outline:3px double #E8B848;outline-offset:2px"' : ''}><canvas data-al="${i}" width="84" height="52"></canvas><figcaption>${bondLv(p) >= 3 ? '💛 ' : ''}DAY ${a.d}</figcaption></figure>`).join('')}</div></div>`;
  h += `<div class="ib"><div class="t"><b>${p.name}의 일기</b><span class="sub">${(p.diary || []).length}개</span></div><div class="dl">${diaryRows(logs.slice(0,3)) || '<span class="sub">아직 쓴 일기가 없긔</span>'}</div>${logs.length > 3 ? `<details><summary>이전 기록 ${logs.length-3}개</summary><div class="dl">${diaryRows(logs.slice(3))}</div></details>` : ''}</div>`;
  el.innerHTML = h;
  if ($('bWeigh')) $('bWeigh').onclick = () => { weigh(p); renderDiary(); };
  el.querySelectorAll('canvas[data-al]').forEach(cv=>{
    const a=al[+cv.dataset.al];
    if(!a.image?.startsWith('data:image/png;base64,')){drawThumb(cv,a.sp,false,a.morph,a.stage);return;}
    const img=new Image();img.src=a.image;img.alt=a.cap||'사육 사진';
    const b=document.createElement('button');b.className='album-shot';b.append(photoPlate(a)||img);cv.replaceWith(b);
    b.onclick=()=>{
      const plate=photoPlate(a),sp=SPI[a.sp],mo=sp.morphs[a.morph];
      modal('<h2>DAY '+a.d+' · 사육 사진</h2><div id="photoFull"></div><p id="photoCaption"></p>'+(plate?'<div class="tabseg" style="grid-template-columns:repeat(2,minmax(0,1fr))"><button id="photoArt">기념 일러스트</button><button id="photoOriginal">촬영 원본</button></div>':'')+'<button id="mClose">닫기</button>');
      const full=$('photoFull');full.append(plate||img.cloneNode());$('photoCaption').textContent=sp.n+' · '+(mo?.n||'')+' ｜ '+(a.cap||'');
      if(plate){$('photoArt').onclick=()=>full.replaceChildren(plate);$('photoOriginal').onclick=()=>full.replaceChildren(img.cloneNode());}
    };
  });
}