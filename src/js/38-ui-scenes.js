/* ================= UI 장면 개편 2차 =================
   - 가게 진열대: 상품 카드 목록 → 나무 선반 위 유리 사육장. 누르면 사장님이 소개하는 입양 창(사육장이 없으면 사육장 보러 가긔)
   - 도감: 책 펼침면(종이 바탕, 분류는 책갈피)
   - 집: 새로 시작한 방에 기본 가구(창문·러그·책상·화분·벽 선반)를 놓아서 빈 방이 아니게 */
function shelfStock(){ const skey = 'pet' + petStore; return specialStock(petStock(petStore), SP, petStore, skey).filter(s => shopG === 'all' || s.g === shopG); }
function openShelfItem(sp){
  const skey = 'pet' + petStore, left = stockLeft(skey, sp), free = freeEncFor(sp), owner = (PET_SHOPS[petStore] || {}).owner || '사장님', poor = S.coins < sp.price;
  const line = !left ? '이번 입고분은 다 나갔어요. 다음 입고 때 다시 봐요.' : !free ? `이 친구는 ${ENC[encChoices(sp)[0]].n} 이상이 필요해요. 사육장부터 보러 가실래요?` : poor ? `${sp.price}코인이에요. 조금만 더 모아서 와요.` : `${G[sp.g]}이고 ${RAR[sp.rar]} 등급이에요. 데려갈래요?`;
  modal(`<div class="sheet-adopt"><canvas id="saCv" width="84" height="52"></canvas><h2>${sp.n} <span class="rar">${RAR[sp.rar]}</span></h2><p class="sub">${G[sp.g]} · ${sp.temp[0]}~${sp.temp[1]}°C · 남은 ${left}마리</p>
    <div class="owner-say"><b>${owner}</b>${line}</div>
    <div class="row">${left && free ? `<button id="saGo" class="hi"${poor ? ' disabled' : ''}><i class="coin"></i>${sp.price} 입양</button>` : ''}${left && !free ? '<button id="saEnc" class="hi">사육장 보러 가긔</button>' : ''}<button id="saInfo">자세히</button><button id="mClose">닫기</button></div></div>`);
  drawThumb($('saCv'), sp.id, false);
  if ($('saGo')) $('saGo').onclick = () => { closeModal(); adoptPick(sp, petStore); };
  if ($('saEnc')) $('saEnc').onclick = () => { closeModal(); shopSeg = 'gear'; renderShop(); };
  $('saInfo').onclick = () => { closeModal(); openInfo(sp.id); };
}
const _renderShop38 = renderShop;
renderShop = function(){
  _renderShop38();
  const g = $('shopG'); if (!g) return;
  const shelf = shopSeg === 'pet' && storeKey && storeKey.startsWith('pet');
  g.classList.toggle('pshelf', shelf); if (!shelf) return;
  const list = shelfStock(), skey = 'pet' + petStore;
  g.querySelectorAll(':scope > .card').forEach((card, i) => {
    const sp = list[i]; if (!sp) return; const left = stockLeft(skey, sp), cv = card.querySelector('canvas');
    card.classList.add('ptank'); card.classList.toggle('sold', !left);
    const tank = document.createElement('div'); tank.className = 'tank-glass'; if (cv) tank.appendChild(cv);
    const tag = document.createElement('div'); tag.className = 'tank-tag'; tag.innerHTML = `<b>${sp.n}</b><span><i class="coin"></i>${sp.price}</span>`;
    const cnt = document.createElement('span'); cnt.className = 'tank-left'; cnt.textContent = left ? `×${left}` : '품절';
    const rar = document.createElement('span'); rar.className = 'tank-rar r' + sp.rar; rar.title = RAR[sp.rar];
    card.replaceChildren(tank, tag, cnt, rar);
    card.onclick = () => openShelfItem(sp);
  });
};
/* 도감: 책 펼침면 */
const _renderDex38 = renderDex;
renderDex = function(){ _renderDex38(); const d = $('dexG'); if (d) d.classList.add('pbook'); const f = $('dexF'); if (f) f.classList.add('pbookmarks'); };
/* 집: 기본 가구 (처음 한 번) */
(function(){
  const r = S.room; if (!r || S.roomStarter) return; S.roomStarter = 1;
  if ((r.items || []).length) return;
  r.items = [{k:'window', x:150, y:50, st:1}, {k:'wshelf', x:70, y:46, st:1}, {k:'rug', x:128, y:126, st:1}, {k:'desk', x:205, y:112, st:1}, {k:'plant', x:228, y:104, st:1}];   // st: 처음 받은 가구(업적 개수에서 빼긔)
})();
