/* ================= 모프 유전: 게임 화면 연결 (뒤쪽) — 데이터·계산은 04c-genetics.js ================= */
let GEN_NEXT = null;   // 가게에서 고른 개체의 유전자형을 newPet에 넘기는 통로
const _newPet41 = newPet;
newPet = function(spId, o = {}){
  const p = _newPet41(spId, o); if (!GEN_ON(spId)) return p; const sp = SPI[spId];
  const nx = GEN_NEXT; GEN_NEXT = null;
  if (o.gt || nx){ p.gt = genClone(o.gt || nx.gt); if (nx && nx.mystery) p.hetHidden = 1; }
  else if (o.morph != null){ const m = sp.morphs[o.morph]; if (m && !m.gen && !genIsLegacyName(spId, m.n)) return p; p.gt = m && m.gt0 ? genClone(m.gt0) : genFromLegacy(spId, m ? m.n : sp.morphs[0].n); }
  else p.gt = genRandom(spId, 'shop');
  p.morph = genMorphIdx(spId, p.gt); return p;
};
/* 메이팅 예상 확률 (겉모습 이름별) */
function genOddsHTML(id, a, b){
  const R = genOdds(id, a.gt, b.gt).filter(x => x[1] >= .01).slice(0, 6);
  const hb = [a, b].map(p => genHetLabel(id, p.gt)).filter(Boolean);
  return '<div class="d">새끼 예상: ' + R.map(([n, v]) => `<span style="white-space:nowrap;${/치사/.test(n) ? 'color:var(--bad)' : ''}">${n} ${Math.round(v * 100)}%</span>`).join(' · ') + (hb.length ? `<br><span class="sub">숨은 유전자: ${hb.join(' / ')}</span>` : '') + '</div>';
}

/* 가게: 진열된 개체마다 모프가 정해져 있긔(입고 때 랜덤). 고르는 게 아니라 이번 입고에 뭐가 왔는지 보는 재미 */
/* 가게 개체: 입고마다 종별 마리 수만큼 개체(모프·성별)가 정해져 있고, 골라서 데려오긔. 따로 "랜덤 모프" 상품이 하나씩 있긔 */
function genShopAt(sp, store, idx){
  const seed = Math.abs(((String(stockSlot()) + store + sp.id + idx).split('').reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) | 0, 7)));
  const R = seedRng(seed), gt = genRandom(sp.id, 'shop', R), sex = R() < .5 ? 'M' : 'F';
  return {gt, sex, idx};
}
function shopPicked(store, sp){ const L = S.shopPick; return L && L.slot === stockSlot() ? (L.ids['pet' + store + ':' + sp.id] || []) : []; }
function shopPick(store, sp, key, v){ if (!S.shopPick || S.shopPick.slot !== stockSlot()) S.shopPick = {slot:stockSlot(), ids:{}}; const k = key + store + ':' + sp.id; (S.shopPick.ids[k] ||= []).push(v); }
function genShopList(sp, store){   // 아직 남은 개체들 (골라서 산 개체는 빠지고, 예전 방식으로 산 수만큼은 앞에서부터 빠지긔)
  const taken = shopPicked(store, sp), all = [...Array(stockQty(sp)).keys()].filter(i => !taken.includes(i)), left = stockLeft('pet' + store, sp);
  return all.slice(all.length - Math.min(all.length, left)).map(i => genShopAt(sp, store, i));
}
function rndLeft(store, sp){ const L = S.shopPick; return !(L && L.slot === stockSlot() && (L.ids['rnd' + store + ':' + sp.id] || []).length); }
const _adoptPick41 = adoptPick;
adoptPick = function(sp, store){
  if (!GEN_ON(sp.id) || store == null) return _adoptPick41.apply(this, arguments);
  MKT_ON++; const base = sp.price; MKT_ON--;
  const mystOK = !mysteryTaken(store, sp);
  const slot = stockSlot();
  const list = genShopList(sp, store), rp = Math.round(base * 1.3), rOk = rndLeft(store, sp);
  const rows = list.map((I, k) => { const P = genPheno(sp.id, I.gt), price = Math.round(base * P.mult), het = genHetLabel(sp.id, I.gt);
    return `<div class="gen-row"><canvas id="gaCv${k}" width="84" height="52"></canvas><div class="gen-txt"><b>${P.name} ${I.sex === 'M' ? '♂' : '♀'}</b><span class="sub">${het || '숨은 유전자 없음'}</span></div><button class="hi" data-k="${k}" ${S.coins < price ? 'disabled' : ''}><i class="coin"></i>${price.toLocaleString()}</button></div>`; }).join('');
  modal(`<div class="sheet-adopt"><h2>${sp.n} 고르기</h2><p class="sub">이번 입고 개체 ${list.length}마리 · 다음 입고 ${stockNextTxt()} 뒤 (현실 시간)</p>
    <div class="gen-list">${rows || '<p class="sub">이번 입고는 다 데려갔긔</p>'}
    <div class="gen-row gen-rnd"><div class="gen-q">?</div><div class="gen-txt"><b>랜덤 모프</b><span class="sub">열어서 확인하긔 · 입고마다 1마리</span></div><button id="gaRnd" ${!rOk || S.coins < rp ? 'disabled' : ''}>${rOk ? `<i class="coin"></i>${rp.toLocaleString()}` : '품절'}</button></div>
    <div class="gen-row"><div class="gen-q">?</div><div class="gen-txt"><b>미확인 해츨링</b><span class="sub">겉은 노멀 · 숨은 유전자 확인</span></div><button id="gaMyst" ${!mystOK || S.coins < base ? 'disabled' : ''}>${mystOK ? '<i class="coin"></i>'+base : '품절'}</button></div></div>
    <button id="mClose">닫기</button></div>`);
  list.forEach((I, k) => drawThumb($('gaCv' + k), sp.id, false, genMorphIdx(sp.id, I.gt), 2));
  document.querySelectorAll('.gen-row [data-k]').forEach(b => b.onclick = () => { const I = list[+b.dataset.k], price = Math.round(base * genPheno(sp.id, I.gt).mult);
    if (!freeEncFor(sp)){ toast('빈 사육장이 없긔'); return; }
    closeModal(); const n0 = S.pets.length; GEN_NEXT = {gt:I.gt}; adopt(sp.id, price, I.sex, store); GEN_NEXT = null; if (S.pets.length > n0) shopPick(store, sp, 'pet', I.idx); save(); });
  function buySurprise(mystery){
    const price = mystery ? base : rp;
    if (slot !== stockSlot() || (mystery ? mysteryTaken(store,sp) : !rndLeft(store,sp))) {
      closeModal(); renderShop(); return toast('입고를 다시 확인해주시긔');
    }
    if (S.coins < price) return toast('코인이 부족하긔');
    if (!freeEncFor(sp)) return toast('빈 사육장이 없긔');
    const count = S.pets.length;
    closeModal();
    GEN_NEXT = {gt:genRandom(sp.id, mystery ? 'mystery' : 'shop')};
    try { adopt(sp.id, price, null, null); } finally { GEN_NEXT = null; }
    if (S.pets.length === count) return;
    const p = S.pets[count];
    if (mystery) { p.stage = 0; p.xp = 0; }
    shopPick(store, sp, mystery ? 'myst' : 'rnd', 1);
    shopTrade('pet' + store);
    save();
    revealMorphs(sp.id, [p]);
  }
  $('gaRnd').onclick = () => buySurprise(false);
  $('gaMyst').onclick = () => buySurprise(true);
};
function mysteryTaken(store, sp){
  return S.shopPick?.slot === stockSlot() && S.shopPick.ids['myst'+store+':'+sp.id]?.length;
}
/* 개체 정보: 숨은 유전자 한 줄 */
const _openInfo41 = openInfo;
openInfo = function(id, p){
  const r = _openInfo41.apply(this, arguments);
  if (p && p.gt && GEN_ON(id)){ const h = genHetLabel(id, p.gt), box = document.querySelector('#mbox h2'); if (box && h) box.insertAdjacentHTML('afterend', `<div class="sub" style="margin:2px 0 4px">유전: ${p.hetHidden && (p.stage || 0) < 2 ? 'het ??? (자라면 알 수 있긔)' : h}</div>`); }
  return r;
};

const _renderAll41 = renderAll;
renderAll = function(){ genSync(); return _renderAll41.apply(this, arguments); };   // 계정·세이브 코드로 기록을 새로 불러왔을 때
genSync(); renderAll();   // 처음 열 때: 한정 모프까지 다 들어온 뒤 유전 모프를 만들고 다시 그리긔
