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
function genShopIndiv(sp, store){
  const left = stockLeft('pet' + store, sp), idx = Math.max(0, stockQty(sp) - left);
  const seed = Math.abs(((String(stockSlot()) + store + sp.id + idx).split('').reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) | 0, 7)));
  const R = seedRng(seed), gt = genRandom(sp.id, 'shop', R), sex = R() < .5 ? 'M' : 'F';
  return {gt, sex, idx, left};
}
const _adoptPick41 = adoptPick;
adoptPick = function(sp, store){
  if (!GEN_ON(sp.id) || store == null) return _adoptPick41.apply(this, arguments);
  MKT_ON++; const base = sp.price; MKT_ON--;
  const I = genShopIndiv(sp, store), P = genPheno(sp.id, I.gt), mi = genMorphIdx(sp.id, I.gt), price = Math.round(base * P.mult), mys = Math.round(base * .6);
  const het = genHetLabel(sp.id, I.gt);
  modal(`<div class="sheet-adopt"><canvas id="gaCv" width="84" height="52"></canvas><h2>${P.name} ${I.sex === 'M' ? '♂' : '♀'}</h2>
    <div class="trip-loot" style="justify-content:center">${het ? `<span>${het}</span>` : ''}<span>남은 ${I.left}마리</span>${P.mult > 1 ? `<span>모프 ×${P.mult}</span>` : ''}</div>
    <div style="display:flex;flex-direction:column;gap:6px;margin:12px 0">
      <button class="hi" id="gaGo" ${S.coins < price ? 'disabled' : ''}>이 친구 데려오기 · <i class="coin"></i>${price}</button>
      <button id="gaMy" ${S.coins < mys ? 'disabled' : ''}>미확인 해츨링 · <i class="coin"></i>${mys}<br><span class="sub">성별·숨은 유전자 모름, 겉은 노멀</span></button>
    </div><button id="mClose">취소</button></div>`);
  drawThumb($('gaCv'), sp.id, false, mi, 2);
  $('gaGo').onclick = () => { closeModal(); GEN_NEXT = {gt:I.gt}; adopt(sp.id, price, I.sex, store); GEN_NEXT = null; };
  $('gaMy').onclick = () => { closeModal(); GEN_NEXT = {gt:genRandom(sp.id, 'mystery'), mystery:1}; adopt(sp.id, mys, null, store); GEN_NEXT = null; };
};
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
