/* ================= 사육장 ↔ 어항 구역 전환 =================
   사육장 탭·샵 위에 [사육장 | 어항] 스위치. 어항도 사육장처럼 샵에서 수조·물고기·먹이를 사고, 탭에서 돌보긔 */
function zone(){ return S.zone === 'aq' ? 'aq' : 'viv'; }
function setZone(z){ S.zone = z; save(); renderZone(); const v = curView(); if (v === 'vHome' || v === 'vAqua') show(z === 'aq' ? 'vAqua' : 'vHome');  }
function curView(){ return ['vHome', 'vAqua', 'vRoom', 'vShop', 'vJob', 'vDex', 'vSet'].find(id => !$(id).hidden); }
function renderZone(){

  const v = curView(), bar = $('zoneBar'); if (!bar) return;
  bar.hidden = !(v === 'vHome' || v === 'vAqua');
  const aqN = S.aq ? S.aq.tanks.reduce((t, tk) => t + fishCount(tk), 0) : 0, aqAl = S.aq ? S.aq.tanks.filter(aqAlert).length : 0, vAl = S.pets.filter(petAlert).length;
  bar.innerHTML = `<button data-z="viv" class="${zone() === 'viv' ? 'on' : ''}"><b>사육장</b><span>파충류·양서류·절지류·소동물 ${S.pets.length}${vAl ? ` <em>⚠${vAl}</em>` : ''}</span></button><button data-z="aq" class="${zone() === 'aq' ? 'on' : ''}"><b>어항</b><span>물고기·새우 ${aqN}${aqAl ? ` <em>⚠${aqAl}</em>` : ''}</span></button>`;
  bar.querySelectorAll('[data-z]').forEach(b => b.onclick = () => setZone(b.dataset.z));
}
/* ---------- 어항 샵 ---------- */
let aqShopTk = 0;
function renderAqShop(el){
  const A = aqInit();
  $('shopHead').hidden = true;
  if (!A.tanks.length && shopSeg !== 'tank'){ el.innerHTML = `<div class="panel" style="grid-column:1/-1"><h3>먼저 어항이 필요하긔</h3><div class="sub" style="line-height:1.7">「어항·장비」 탭에서 수조를 사고, 여과기를 달고 물잡이를 하면 물고기를 들일 수 있긔.</div><button class="hi" id="goTank" style="margin-top:8px">어항 사러 가기</button></div>`; $('goTank').onclick = () => { shopSeg = 'tank'; renderShop(); }; return; }
  aqShopTk = Math.min(aqShopTk, Math.max(0, A.tanks.length - 1));
  const pickTk = () => A.tanks.length ? `<div class="sub" style="margin-bottom:6px">넣을 어항 <select id="aqTkSel">${A.tanks.map((t, i) => `<option value="${i}" ${i === aqShopTk ? 'selected' : ''}>${t.name.replace(/</g, '&lt;')} (${fishCount(t)}마리${t.cycled ? '' : ' · 물잡이 중'})</option>`).join('')}</select></div>` : '';
  if (shopSeg === 'fish'){
    const tk = A.tanks[aqShopTk];
    const head = document.createElement('div'); head.className = 'panel'; head.style.gridColumn = '1/-1';
    const stock = specialStock(fishStock(fishStore), FISH, fishStore, 'aq' + fishStore);
    head.innerHTML = `<h3><span>물고기 가게</span><span class="sub">수용량 ${Math.round(bioload(tk) / capacity(tk) * 100)}%</span></h3>${pickTk()}<div class="all">${stock.map(f => { const w = compatWarn(f, tk); return `<div class="fr"><canvas width="48" height="30" data-f="${f.id}"></canvas><div class="en"><b>${f.n}${A.dex[f.id] ? '' : ' <span class="tagok">NEW</span>'}</b><span class="sub">${f.t[0]}~${f.t[1]}°C · pH ${f.ph[0]}~${f.ph[1]} · ${f.sz}cm${f.sch > 1 ? ` · 무리 ${f.sch}+` : ''}${f.solo ? ' · 수컷 1마리' : ''}</span><span class="d">${w.length ? '⚠ ' + w.join(' · ') : '이 어항에 잘 맞긔'}</span></div><span class="bt">${(f.solo ? [1] : f.br === 'colony' || f.sch > 1 ? [1, 5, 10] : [1, 2]).map(n => `<button data-buy="${f.id}" data-n="${n}" ${S.coins < f.price * n ? 'disabled' : ''}>${n}마리 ${f.price * n}</button>`).join('')}</span></div>`; }).join('')}</div>`;
    el.appendChild(head);

    head.querySelectorAll('canvas[data-f]').forEach(cv => { const f = FSI[cv.dataset.f]; fishSprite(f.id, 0, Math.min(1.2, fishScale(f)), 1).draw(cv.getContext('2d'), 0, 0); });
    head.querySelectorAll('[data-buy]').forEach(b => b.onclick = () => { A.cur = aqShopTk; if (specialStock(fishStock(fishStore), FISH, fishStore, 'aq' + fishStore).some(f => f.id === b.dataset.buy) && buyFish(FSI[b.dataset.buy], +b.dataset.n)) shopTrade('aq' + fishStore); save(); renderShop(); renderTop(); });
  }
  else if (shopSeg === 'tank'){
    const own = document.createElement('div'); own.className = 'panel'; own.style.gridColumn = '1/-1';
    own.innerHTML = `<h3><span>내 어항</span><span class="sub">${A.tanks.length}/${tankCap()}</span></h3><div class="encl">${A.tanks.map((t, i) => `<div class="enc"><canvas width="160" height="100" data-tk="${i}"></canvas><div class="en"><b>${t.name.replace(/</g, '&lt;')}</b><span>${TANKS[t.size].n} · ${fishCount(t)}마리</span><span class="sub">${Object.keys(t.eq).map(k => AQEQ[k].n).join(', ') || '장비 없음'}</span></div><span class="bt"><button data-go="${i}">보러 가기</button>${fishCount(t) ? '' : `<button data-sell="${i}">팔기 +${Math.floor(TANKS[t.size].price * .8)}</button>`}</span></div>`).join('') || '<span class="sub">아직 어항이 없긔</span>'}</div>`;
    el.appendChild(own);
    own.querySelectorAll('canvas[data-tk]').forEach(cv => aqDraw(cv, A.tanks[+cv.dataset.tk], false));
    own.querySelectorAll('[data-go]').forEach(b => b.onclick = () => { A.cur = +b.dataset.go; S.zone = 'aq'; show('vAqua'); });
    own.querySelectorAll('[data-sell]').forEach(b => b.onclick = () => { const i = +b.dataset.sell, t = A.tanks[i]; if (fishCount(t)) return; addCoins(Math.floor(TANKS[t.size].price * .8), 'refund'); storeBackscreen(t); A.tanks.splice(i, 1); A.cur = 0; save(); renderShop(); renderTop(); });
    const buy = document.createElement('div'); buy.className = 'panel'; buy.style.gridColumn = '1/-1';
    buy.innerHTML = `<h3><span>어항 사기</span><span class="sub">클수록 수질이 안정되고 큰 물고기를 키울 수 있긔</span></h3><div class="encbuy">${Object.entries(TANKS).map(([k, T]) => `<div class="eb"><canvas width="48" height="36" data-tt="${k}"></canvas><div class="en"><b>${T.n}</b><span class="sub">${T.L}L · 가로 ${T.w}cm</span><span class="d">${T.w <= 30 ? '새우·베타·소형어 한 무리' : T.w <= 60 ? '구피·테트라 무리 + 수초 어항' : T.w <= 90 ? '엔젤·디스커스·금붕어' : '아로와나 같은 대형어까지'}</span></div><button class="${S.coins >= T.price ? 'hi' : ''}" data-bt="${k}" ${S.coins < T.price || A.tanks.length >= 6 ? 'disabled' : ''}><i class="coin"></i> ${T.price}</button></div>`).join('')}</div>`;
    el.appendChild(buy);
    buy.querySelectorAll('canvas[data-tt]').forEach(cv => { const g = cv.getContext('2d'), T = TANKS[cv.dataset.tt], w = Math.round(14 + T.w / 120 * 32), h = Math.round(12 + T.L / 240 * 14); g.fillStyle = '#1A1A22'; g.fillRect(24 - w / 2 - 1, 32 - h - 1, w + 2, h + 2); g.fillStyle = '#7AC0E8'; g.fillRect(24 - w / 2, 32 - h, w, h); g.fillStyle = '#D8C8A6'; g.fillRect(24 - w / 2, 29, w, 3); g.fillStyle = '#6A4428'; g.fillRect(24 - w / 2 - 2, 32, w + 4, 3); });
    buy.querySelectorAll('[data-bt]').forEach(b => b.onclick = () => { const k = b.dataset.bt; if (S.coins < TANKS[k].price || A.tanks.length >= tankCap()) return; spendCoins(TANKS[k].price, 'aquarium'); A.tanks.push(newTank(k)); A.cur = A.tanks.length - 1; aqShopTk = A.cur; aqLog(`${TANKS[k].n}을(를) 들였긔. 여과기를 달고 레이아웃에서 바닥재를 깔면 물잡이가 시작되긔`); save(); renderShop(); renderTop(); renderZone(); });
    if (A.tanks.length){
      const tk = A.tanks[aqShopTk], eq = document.createElement('div'); eq.className = 'panel'; eq.style.gridColumn = '1/-1';
      eq.innerHTML = `<h3><span>어항 장비</span></h3>${pickTk()}<div class="encbuy">${Object.entries(AQEQ).map(([k, Q]) => { const has = !!tk.eq[k], other = Q.slot && Object.keys(AQEQ).find(x => x !== k && AQEQ[x].slot === Q.slot && tk.eq[x]); return `<div class="eb"><div class="en" style="grid-column:1/3"><b>${Q.n}</b><span class="d">${Q.d}</span></div>${has ? '<span class="tagok">설치됨</span>' : `<button class="${S.coins >= Q.price ? 'hi' : ''}" data-eq="${k}" ${S.coins < Q.price ? 'disabled' : ''}>${other ? '교체 ' : ''}<i class="coin"></i> ${Q.price}</button>`}</div>`; }).join('')}</div>`;
      el.appendChild(eq);
      eq.querySelectorAll('[data-eq]').forEach(b => b.onclick = () => { const k = b.dataset.eq, Q = AQEQ[k]; if (S.coins < Q.price) return; spendCoins(Q.price, 'aquarium'); if (Q.slot) Object.keys(AQEQ).forEach(x => { if (AQEQ[x].slot === Q.slot) delete tk.eq[x]; }); tk.eq[k] = 1; save(); renderShop(); renderTop(); });
    }
  }
  else if (shopSeg === 'aqfood'){
    const head = document.createElement('div'); head.className = 'panel'; head.style.gridColumn = '1/-1';
    head.innerHTML = `<h3>물고기 먹이 창고</h3><div class="sub">${Object.keys(AQFOOD).map(k => `${AQFOOD[k].n} ${A.food[k] || 0}`).join(' · ')}</div>`;
    el.appendChild(head);
    Object.entries(AQFOOD).forEach(([k, Q]) => { const who = FISH.filter(f => (f.diet[k] || 0) >= 1).map(f => f.n.split(' ')[0]).slice(0, 4).join(', ');
      el.appendChild(shopCard(`${Q.n} ${Q.pack[0]}회분`, `재고 ${A.food[k] || 0} · 최애: ${who || '-'}`, '사기', Q.pack[1], () => { if (S.coins < Q.pack[1]) return; spendCoins(Q.pack[1], 'shop'); A.food[k] = (A.food[k] || 0) + Q.pack[0]; save(); renderShop(); renderTop(); })); });
  }
  if ($('aqTkSel')) $('aqTkSel').onchange = ev => { aqShopTk = +ev.target.value; renderShop(); };
}

/* ===== 어항 무리 태그 · 치어 칸 · 군체 유지 수량 ===== */
const FTAG = {keep:['❤️', '관상'], breed:['🧬', '브리딩'], sale:['🏷️', '판매 대기'], none:['·', '미분류']};
const gid = () => 'g' + Date.now().toString(36) + Math.floor(rnd() * 9999);
function fishTag(g){ return g.tag || 'none'; }
function aqMigrate(){ const A = aqInit(); A.tanks.forEach(tk => tk.fish.forEach(g => { if (!g.id) g.id = gid(); if (!g.tag) g.tag = 'none'; if (FSI[g.sp] && FSI[g.sp].br === 'colony' && g.res == null) g.res = 10; })); }
function fryLot(tk, g){ let L = tk.fish.find(x => x.fryOf === g.id && fishTag(x) === 'none'); if (!L){ L = {id:gid(), sp:g.sp, morph:g.morph, n:0, hp:80, hun:60, mood:g.mood, tag:'none', fryOf:g.id, born:Math.floor(S.gh)}; tk.fish.push(L); } return L; }
function sellable(g){ const f = FSI[g.sp]; if (fishTag(g) === 'sale') return g.n; if (f.br === 'colony' && fishTag(g) === 'breed') return Math.max(0, g.n - (g.res || 10)); return 0; }
function aqCrowd(tk){ return capacity(tk) > 0 ? bioload(tk) / capacity(tk) : 0; }
function buyFish(f, n){
  const A = aqInit(), tk = curTank(); if (!tk || S.coins < f.price * n) return;
  if (f.minW && TANKS[tk.size].w < f.minW){ toast(`${f.n}은 ${f.minW}cm급 수조가 필요하긔`); return; }
  if (f.minW && f.solo && (n > 1 || tk.fish.some(g => g.sp === f.id))){ toast('이 종은 한 수조에 한 마리만 둘 수 있긔'); return; } spendCoins(f.price * n, 'fish_buy');
  const tot = f.morphs.reduce((t, m) => t + m.w, 0); let r = rnd() * tot, mi = 0; for (let i = 0; i < f.morphs.length; i++){ r -= f.morphs[i].w; if (r <= 0){ mi = i; break; } }
  let grp = tk.fish.find(g => g.sp === f.id && g.morph === mi && fishTag(g) === 'keep' && !g.fryOf); if (!grp){ grp = {id:gid(), sp:f.id, morph:mi, n:0, hp:85, hun:60, mood:55, tag:'keep'}; if (f.br === 'colony') grp.res = 10; tk.fish.push(grp); } grp.n += n; grp.mood = Math.min(grp.mood, 50);
  if (!A.dex[f.id]){ A.dex[f.id] = 1; toast(`물고기 도감에 ${f.n} 등록!`); }
  if (!tk.cycled) tk.w.nh3 += .05 * n;
  aqLog(`${f.n} (${f.morphs[mi].n}) ${n}마리를 ${tk.name}에 넣었긔${tk.cycled ? '' : ' — 물잡이 전이라 위험하긔!'}`);
  toast(`${f.n} ${n}마리 → ${tk.name}`); save(); return true;
}

const PET_SHOPS = [
  {n:'초록 온실', owner:'유리', groups:['liz','amph'], line:'새로 온 친구들이 온실에 적응하고 있어요.', favorite:0},
  {n:'밤의 파충류점', owner:'서윤', groups:['snake','liz','turt'], line:'조용한 친구들을 보고 있으면 시간 가는 줄 모르겠어요.', favorite:1},
  {n:'숲속 생물상회', owner:'하루', groups:['arth','iso','rod'], line:'올해는 힘 좋은 곤충들이 많이 들어왔어요!', favorite:2},
];
const AQUA_SHOPS = [
  {n:'푸른 물방울', owner:'다온', line:'수초 사이로 작은 물고기가 지나가는 게 참 예뻐요.', favorite:0},
  {n:'강변 수족관', owner:'민재', line:'큰 수조를 볼 때마다 강가에 앉은 기분이에요.', favorite:1},
];
let petStore = 0, fishStore = 0, lastShopSlot = -1;
/* 입고는 현실 시간으로 바뀌긔: 한국 시간 0·6·12·18시마다 새로 들어오긔 */
const STOCK_H = 6;
function stockSlot(){ return Math.floor((Date.now() + 9 * 3600e3) / (STOCK_H * 3600e3)); }
function stockNextTxt(){ const ms = (stockSlot() + 1) * STOCK_H * 3600e3 - (Date.now() + 9 * 3600e3), m = Math.ceil(ms / 60000); return m >= 60 ? `${Math.floor(m / 60)}시간 ${m % 60}분` : `${m}분`; }
/* 한 번 입고에 종마다 들어오는 마리 수: 흔함 3 · 보통 2 · 희귀 이상 1 */
function stockQty(sp){ return sp.rar <= 1 ? 3 : sp.rar === 2 ? 2 : 1; }
function stockLeft(key, sp){ const L = S.sold && S.sold[key]; const sold = L && L.slot === stockSlot() ? (L.ids[sp.id] || 0) : 0; return Math.max(0, stockQty(sp) - sold); }
function stockTake(key, sp){ S.sold ||= {}; let L = S.sold[key]; if (!L || L.slot !== stockSlot()) L = S.sold[key] = {slot:stockSlot(), ids:{}}; L.ids[sp.id] = (L.ids[sp.id] || 0) + 1; }
/* 사육 자격증: 키우기 어려운 종(희귀 이상)은 자격증을 따야 가게에 들어오긔 */
const LICENSES = {
  liz:{n:'도마뱀 사육사', g:['liz'], fee:150, need:[['adult_liz', 3, '도마뱀 성체로 키우기'], ['lay_liz', 1, '도마뱀 알 낳게 하기']]},
  scale:{n:'뱀·거북 사육사', g:['snake', 'turt'], fee:200, need:[['adult_snaketurt', 2, '뱀이나 거북 성체로 키우기'], ['adult_liz', 2, '도마뱀 성체로 키우기']]},
  amph:{n:'양서류 사육사', g:['amph'], fee:150, need:[['adult_amph', 3, '양서류 성체로 키우기'], ['lay_amph', 1, '양서류 알 낳게 하기']]},
  arth:{n:'곤충 사육사', g:['arth'], fee:120, need:[['adult_arth', 3, '곤충 성충(성체)으로 키우기']]},
  iso:{n:'등각류 사육사', g:['iso'], fee:100, need:[['iso_big', 2, '등각류 콜로니 50마리 넘기기']]},
  rod:{n:'소동물 사육사', g:['rod'], fee:120, need:[['tame4', 2, '소동물 교감 4단계까지 키우기']]},
  master:{n:'마스터 브리더', g:[], fee:500, need:[['hatch', 5, '알·새끼 태어나게 하기'], ['lic', 2, '다른 자격증 따기']]},
};
function licCount(k){
  const st = (S.stat && S.stat[k]) || 0, P = S.pets.filter(p => SPI[p.sp]);
  const now = k === 'lic' ? Object.keys(S.lic || {}).filter(x => x !== 'master').length
    : k.startsWith('adult_') ? P.filter(p => p.stage === 2 && (k === 'adult_snaketurt' ? ['snake', 'turt'].includes(SPI[p.sp].g) : SPI[p.sp].g === k.slice(6))).length
    : k === 'tame4' ? P.filter(p => (p.tame || 0) >= 4).length
    : k === 'iso_big' ? P.filter(p => SPI[p.sp].g === 'iso' && (p.colony || 0) >= 50).length : 0;
  return Math.max(st, now);
}
function licReady(id){ return LICENSES[id].need.every(([k, n]) => licCount(k) >= n); }
function hasLic(id){ return !!(S.lic && S.lic[id]); }
function speciesLocked(sp){
  if (!sp.rar || sp.rar < 3) return false;
  if (sp.rar >= 4) return !hasLic('master');
  const id = Object.keys(LICENSES).find(k => LICENSES[k].g.includes(sp.g));
  return id ? !hasLic(id) : false;
}
function shopRelation(key){
  S.shopRelations ||= {};
  return S.shopRelations[key] ||= {xp:0, talkDay:-1};
}
function rotatingStock(list, index, preferences, count, staples){
  const slot = stockSlot(), ordered = [...list].sort((a,b) => rank(a) - rank(b) || a.id.localeCompare(b.id));
  function rank(item){ return hash(list.indexOf(item) + index * 53, slot, 73) - (preferences(item) ? .28 : 0); }
  const local = ordered.filter(preferences).slice(0,Math.ceil(count*.55));
  return [...new Set([...list.filter(x => staples.includes(x.id)), ...local, ...ordered])].slice(0, count);
}
/* 가게마다 한 번에 들어오는 종 수: 생물 6종 · 물고기 7종 */
function petStock(index){
  const own = sp => PET_SHOPS[index].groups.includes(sp.g);
  return rotatingStock(SP.filter(sp => !EXPEDITION_ONLY.has(sp.id) && !speciesLocked(sp)), index, own, 6, ['crested','leo','syrian','kabuto'].filter(id => own(SPI[id])));
}
function fishStock(index){
  return rotatingStock(FISH, index, f => index ? f.sz >= 12 : f.sz < 12, 7, index ? [] : ['guppy','neon']);
}
function shopTrade(key){ const r = shopRelation(key); vnGain(r, 4); }
const SHOP_SCENES=['pet0','pet1','pet2','aq0','aq1','work'];
// Each project has two ways to exhibit a player's own husbandry work.
const SHOP_PROJECTS={
  pet0:['온실의 첫 공개일','처음 오는 아이가 게코를 찾을 수 있게 작은 전시를 열고 싶어요.','표정 사진전','돌봄 시연','사진 아래에 이름을 손으로 적어 뒀어요.','첫 손님이 물그릇부터 살피네요.'],
  pet1:['불을 끈 뒤의 가게','밤이 되면 가게가 조용해져요. 이때만 볼 수 있는 모습을 나누고 싶어요.','야간 사진첩','조용한 사육 교실','검은 종이 위에 사진을 붙이니 눈이 반짝여요.','다들 작은 목소리로 아이 이름을 불러 줬어요.'],
  pet2:['작은 숲의 선수 소개','경기표에는 승수만 있어요. 우리가 선수 소개란을 직접 채워 볼까요?','선수 프로필','공개 훈련','선수 옆에 붙인 기록을 어린 손님이 오래 읽었어요.','발을 딛고 버티는 순간에 다 같이 숨을 죽였어요.'],
  aq0:['물풀 사이의 엽서','수초 뒤에 숨던 물고기를 엽서 속 주인공으로 만들어 볼까요?','수중 엽서전','수조 관찰회','엽서 첫 장은 제 책상에 두고 싶어요.','작은 지느러미를 찾을 때마다 옆 사람에게 자리를 내줬어요.'],
  aq1:['강물 극장의 첫날','넓은 수조 앞 의자가 늘 비어 있어요. 잠깐 멈춰 볼 이유를 만들까요?','강물 사진관','해설 있는 상영회','사진 앞에 의자를 두니 사람들이 오래 머물렀어요.','한 바퀴 헤엄칠 때까지 아무도 일어나지 않았어요.'],
  work:['작업실 공개 수업','도구를 어디에 쓰는지 보여 주고 싶어요. 같이 첫 수업을 준비할래요?','현장 작품전','실습 작업대','벽에 붙인 작업 기록에 질문 쪽지가 가득해요.','손잡이마다 주인이 생겼어요. 다음 수업도 같이해요.']
};
// In each exhibition the host can prepare two stations for three visitor interests.
const EXHIBITS={
 pet0:['접사 사진','은신처 창','물그릇 시연','온실 지도','저는 사람 앞에서 말을 자주 더듬어요. 오늘은 첫 인사를 제가 해도 될까요?'],
 pet1:['야간 카메라','굴 관찰창','조도 비교대','밤 산책 지도','폐점하고도 불을 남겼던 건, 한 사람쯤 더 올 것 같아서였어요.'],
 pet2:['선수 카드','우화 관찰창','등반 코스','대진표','사실 제 첫 대회는 예선 탈락이었어요. 그 선수 이름은 아직 기억해요.'],
 aq0:['치어 접사','수초 관찰창','활착 실습대','치어 성장표','처음 태어난 치어는 한 장도 못 찍었어요. 이번에는 같이 기억해 줘서 좋아요.'],
 aq1:['강물 파노라마','낮은 관람석','물길 모형','유영 지도','이 의자, 처음부터 두 사람이 앉을 너비로 골랐어요.'],
 work:['공구 도해','작업 단면','손잡이 실습','제작 순서표','서랍에 실패한 손잡이를 모아 뒀어요. 다음에는 그것도 꺼내 볼게요.']
};
function planExhibit(key,done){
  const rel=shopRelation(key),p=rel.project,items=EXHIBITS[key];
  const visitors=['그림을 모으는 손님','조용히 지켜보는 손님','직접 해보고 싶은 손님','원리를 묻는 손님'];
  const start=((p.shows||0)+p.route+SHOP_SCENES.indexOf(key))%4;
  const audience=[start,(start+1)%4,(start+2)%4];
  p.stations||=[];let selected=Math.max(0,[0,1].find(i=>p.stations[i]==null)??0);
  const icons=['camera','glass','tool','map'];const icon=i=>activityIcon(icons[i]);
  function layout(){
    const ready=[0,1].every(i=>Number.isInteger(p.stations[i]));
    modal('<div class="ex-mobile"><header><h2>'+SHOP_PROJECTS[key][2+p.route]+'</h2><button id="mClose" aria-label="저장하고 닫기">×</button></header><div class="ex-room">'+storePicture(key)+'<div id="exhibitWork"></div><div class="ex-podium">'+[0,1].map((_,i)=>'<button data-place="'+i+'" aria-pressed="'+(selected===i)+'">'+(Number.isInteger(p.stations[i])?icon(p.stations[i]):'<strong>＋</strong>')+'<small>'+(i?'안쪽':'입구')+'</small></button>').join('')+'</div></div><div class="ex-guests"><b>예약 손님</b>'+audience.map(i=>'<span title="'+visitors[i]+'">'+icon(i)+'<small>'+['수집가','관찰가','체험객','탐구가'][i]+'</small></span>').join('')+'</div><div class="ex-pick">'+items.slice(0,4).map((n,i)=>'<button data-station="'+i+'" aria-pressed="'+p.stations.includes(i)+'">'+icon(i)+'<small>'+n+'</small></button>').join('')+'</div><small class="ex-tip">'+(selected?'안쪽':'입구')+'에 둘 소품을 누르세요</small><button class="hi ex-go" id="exOpen" '+(ready?'':'disabled')+'>개장하기 · '+p.stations.filter(Number.isInteger).length+'/2</button></div>');
    const art=$('exhibitWork'),shot=p.evidence?.shot&&[...(S.album||[]),...(S.aq?.photos||[])].find(o=>o.id===p.evidence.shot);
    if(shot?.image){const img=new Image();img.src=shot.image;img.alt=p.evidence.caption||'출품 사진';art.append(img);}else art.hidden=true;
    document.querySelectorAll('[data-place]').forEach(b=>b.onclick=()=>{selected=Number(b.dataset.place);layout();});
    document.querySelectorAll('[data-station]').forEach(b=>b.onclick=()=>{
      const n=Number(b.dataset.station),other=1-selected;
      if(p.stations[other]===n)p.stations[other]=p.stations[selected]??null;
      p.stations[selected]=n;if(p.stations[other]==null)selected=other;save();layout();
    });
    $('exOpen').onclick=()=>{if(p.phase!==2||!ready)return;
      const hits=audience.filter(i=>p.stations.includes(i)).length,first=p.stations[0]===audience[0];
      p.reviews=audience.map(i=>visitors[i]+' · '+(p.stations.includes(i)?items[i]+'에 오래 머물렀어요.':'한 바퀴 둘러보고 갔어요.'));
      p.score=hits+(first?1:0);p.history=[{day:dayOf(),route:p.route,stations:[...p.stations],score:p.score},...(p.history||[])].slice(0,8);p.phase=4;save();closeModal();done();
    };
  }
  layout();
}
const AFTER_HOURS={
 pet0:['닫힌 온실','손님 앞에서 설명하다가 이름을 잊어버렸어요. 오늘도 한참 떠올랐어요.','같이 천천히 연습하기','이름표 뒷면에 힌트 적기','두 번째에는 떨리지 않았어요. 들어 줘서 고마워요.','당신 글씨를 보니까 이상하게 마음이 놓여요.'],
 pet1:['밤 산책','어둠이 좋아서 가게를 냈는데 가끔은 닫고 나가는 길이 길어요.','한 블록 같이 걷기','가게 앞에서 차 한 잔','저 모퉁이까지만 더 걸을래요?','다음에는 제가 따뜻한 걸 준비할게요.'],
 pet2:['낡은 사육통','첫 대회 때 쓰던 통이에요. 흠집이 많아서 꺼내기 망설였어요.','흠집의 사연 물어보기','통 옆에 선수 이름 쓰기','이건 결승이 아니라 첫 연습 날 생긴 거예요.','이제야 제대로 된 명패를 달아 줬네요.'],
 aq0:['빈 엽서','첫 치어를 그리다가 지우기만 했어요. 꼬리가 이렇게 작았나 싶어서요.','기억나는 색부터 칠하기','작은 꼬리부터 그리기','파란 점 하나로 그날이 돌아왔어요.','그래, 꼭 이런 쉼표 같은 꼬리였어요.'],
 aq1:['두 번째 의자','마감 후 여기 앉아서 물소리를 들어요. 오늘은 어느 자리가 좋아요?','물결이 보이는 창가','여과기 소리 옆','내일 이 자리에서 저녁빛을 봐요.','말없이 같이 있어도 괜찮아서 좋아요.'],
 work:['첫 번째 시제품','이 손잡이는 제 손에도 안 맞아요. 버리려다가 자꾸 도로 챙겼어요.','손잡이를 같이 다듬기','첫 작품 그대로 전시하기','이제 두 사람 손에 닳은 자국이 남겠네요.','첫 실패에 날짜까지 적어 주니 제법 작품 같아요.']
};

/* 사장님 이야기 2차: 친밀도 45·70·95에서 열리는 마감 후 이야기 + 오늘의 안부 대사 */
const AFTER_MORE={
 pet0:[[45,['비 오는 오후','온실 지붕에 비가 오면 손님이 없어요. 이럴 때 몰래 크레스티드한테 말을 걸어요.','무슨 얘기 하는지 물어보기','같이 빗소리 듣기','…오늘은 당신 얘기 했어요. 좋은 얘기만요.','말 안 해도 편한 사람은 처음이에요.']],
  [70,['첫 손님 명단','가게 연 첫 주에 온 손님 이름을 다 적어 뒀어요. 맨 아래 칸이 하나 비어 있어요.','내 이름 적기','유리 씨 이름 적기','이제 이 명단은 다 찼네요. 절대 안 버릴게요.','주인 이름을 손님 칸에 쓰다니… 이상하게 자꾸 웃음이 나요.']],
  [95,['온실 열쇠','저… 이거 여분 열쇠예요. 제가 없을 때 애들 좀 봐 줄 수 있어요?','소중히 받기','"같이 있을 때 열게요"','열 번은 연습했는데, 막상 하니까 한 번에 말했어요.','…그 말이 더 좋네요. 그래도 열쇠는 가져가요.']]],
 pet1:[[45,['정전','가게 불이 다 나갔어요. 어둠은 익숙한데, 오늘은 혼자가 아니라서 신기해요.','손전등 켜기','어둠 속에서 같이 기다리기','불빛에 눈이 반짝이는 거 봤어요? 다들 당신 쪽을 보고 있었어요.','어둠 속에서도 누가 옆에 있는지는 알 수 있네요.']],
  [70,['진열하지 않는 아이','진열장에 안 두는 아이가 하나 있어요. 처음 이 가게를 열게 만든 아이요.','이름 물어보기','조용히 인사만 하기','"달"이에요. 이 이름을 말한 건 당신이 처음이에요.','이 아이도 당신을 처음부터 알았던 것 같네요.']],
  [95,['새벽 첫 차','오늘은 불을 끄고 나서도 집에 가기 싫어요. 첫 차까지 같이 있어 줄래요?','끝까지 있어 주기','집까지 데려다 주기','해 뜨는 걸 이렇게 오래 본 건 처음이에요. 밤만 좋아했는데.','다음엔 제가 데려다 줄 차례예요. 약속해요.']]],
 pet2:[[45,['야간 채집 약속','오늘 밤 가로등 밑에 사슴벌레가 뜬대요! 같이 갈래요? 아니, 가요!','랜턴 챙겨서 따라가기','간식 챙겨서 따라가기','봤어요? 제 손바닥만 했어요! 다음에도 꼭 같이 가요!','채집보다 간식이 더 기억에 남는 건 비밀이에요.']],
  [70,['우승 트로피','드디어 지역 대회 우승했어요! …근데 제일 먼저 생각난 게 당신이었어요.','트로피 같이 들어 주기','축하 저녁 사 주기','트로피 반은 당신 거예요. 진짜로요.','다음 대회도 우승하면 이번엔 제가 살게요!']],
  [95,['첫 선수의 은퇴식','첫 선수가 은퇴해요. 같이 이름 불러 줄래요? 혼자 부르면 울 것 같아서요.','같이 이름 불러 주기','말없이 손 잡아 주기','…괜찮아요. 우는 건 이따 둘이 있을 때 할게요.','이 손, 다음 대회 때도 빌려줘요.']]],
 aq0:[[45,['수초 트리밍','자란 수초를 자르는 게 아까워요. 잘라낸 것도 다 살려 주고 싶은데.','작은 병에 옮겨 심기','엽서에 눌러 붙이기','병 속 수초가 뿌리를 내렸어요. 당신 덕분에 작은 어항이 하나 생겼네요.','초록색이 종이에 번진 게 꼭 물속 같아요.']],
  [70,['첫 치어의 생일','오늘이 처음 태어난 치어 1년 되는 날이에요. 기억하는 사람은 저밖에 없었는데.','축하 노래 불러 주기','엽서에 축하 적기','물고기가 노래를 들을까요? 그래도 저는 들었어요.','이 엽서는 액자에 넣을래요. 둘이 같이 쓴 첫 엽서니까.']],
  [95,['마지막 엽서','엽서 시리즈 마지막 장이에요. 주인공을 아직 못 정했어요.','다온 씨를 그려 주기','둘이 같이 있는 그림 그리기','…저를 그리면 반칙이에요. 너무 예쁘게 그렸잖아요.','물고기도 수초도 아니고 우리라니. 이게 제일 마음에 들어요.']]],
 aq1:[[45,['강가 산책','쉬는 날엔 강에 가서 물고기 대신 물살을 봐요. 오늘 같이 갈래요?','같이 물살 보기','물수제비 시합하기','물이 어디서 오는지 생각하다 보면 마음이 가라앉아요. 오늘은 옆이 따뜻하네요.','져 놓고 그렇게 웃는 사람은 처음 봐요. 한 판 더 해요.']],
  [70,['대형 수조 청소','2톤 수조 청소는 혼자 하면 하루가 걸려요. …도와줄 거죠?','호스 잡기','유리 닦기','둘이 하니까 반나절이네요. 남은 반나절은 같이 써요.','유리 너머로 웃는 얼굴이 보여서 계속 닦게 되더라고요.']],
  [95,['강물의 끝','이 강이 바다에 닿는 곳까지 가 본 적이 없어요. 처음은 같이 가고 싶었어요.','지금 같이 떠나기','지도에 길 그려 두기','바다 앞에서도 결국 당신 쪽을 보고 있었네요.','지도는 제가 들고 다닐게요. 출발하는 날은 당신이 정해요.']]],
 work:[[45,['손 다친 날','조각칼이 미끄러졌어요. 별거 아닌데… 오늘 작업은 못 하겠네요.','반창고 붙여 주기','대신 손이 되어 주기','반창고에 그림까지 그려 주면 어떡해요. 아까워서 못 떼겠어요.','제 말대로 깎는 당신 손, 생각보다 좋네요. 재능 있어요.']],
  [70,['주문 제작','손님 주문 말고, 당신 걸 하나 만들고 싶어요. 뭐가 필요해요?','튼튼한 먹이 핀셋','둘이 쓰는 작업 의자','핀셋 끝을 일부러 살짝 굽혔어요. 당신 손버릇에 맞춰서.','등받이 하나에 앉는 자리 둘. 설계하는 내내 웃었어요.']],
  [95,['공방 간판','간판을 새로 달려고요. 제 이름 옆에 한 사람 이름을 더 넣어도 될까요?','고개 끄덕이기','"작게 넣어 주세요"','그럼 크게 넣을게요. 제가 만든 것 중에 제일 잘 만든 간판이 될 거예요.','작게 넣어도 제일 잘 보이는 자리에 둘 거예요.']]]
};
const SHOP_TALKS={
 pet0:[[0,'어서 오세요… 아, 아니 어서 오세요! 두 번 말했네요.'],[0,'오늘 들어온 아이들, 아직 낯을 가려요. 저처럼요.'],[0,'물그릇 갈아 주는 소리를 좋아하는 아이가 있어요.'],[0,'크레스티드는 속눈썹처럼 생긴 돌기가 있어요. 한번 보세요.'],[30,'당신이 오는 요일을 외워 버렸어요. 이상한가요?'],[30,'오늘은 손님 앞에서 한 번도 안 더듬었어요!'],[60,'온실 화분 하나에 당신 이름표를 꽂아 뒀어요.'],[60,'요즘엔 문 종소리가 나면 당신인가 먼저 봐요.'],[85,'오늘도 와 줬네요. …오늘도라는 말이 좋아요.']],
 pet1:[[0,'…어서 와요. 여긴 조금 어두워도 괜찮죠?'],[0,'뱀은 귀가 밖으로 없어요. 그래서 여기선 작게 말해도 돼요.'],[0,'낮에 자는 아이들이 깨는 시간이 제일 좋아요.'],[0,'거북이는 생각보다 사람 얼굴을 잘 기억해요.'],[30,'이제 당신 발소리는 구분돼요.'],[30,'창가 불 하나는 당신 오는 날 켜 둬요.'],[60,'밤이 길다고 생각한 적이 없어졌어요.'],[60,'오늘은 제가 먼저 말 걸고 싶었어요. 어서 와요.'],[85,'달이는 당신이 오면 꼭 고개를 들어요. 저도요.']],
 pet2:[[0,'어서 와요! 오늘 장수풍뎅이 컨디션 최고예요!'],[0,'곤충 젤리 새 맛 들어왔어요. 저도 맛… 아니 냄새만 맡아 봤어요.'],[0,'등각류는 말리면 안 돼요! 그것만 기억해 줘요!'],[0,'햄스터 쳇바퀴는 클수록 좋아요. 허리가 안 휘어야 해요.'],[30,'당신 선수 요즘 폼 좋던데요? 라이벌로 인정할게요!'],[30,'훈련장 기록판에 당신 이름이 제일 많이 보여요.'],[60,'당신 오는 날은 왠지 다들 힘이 넘쳐요. 저도요!'],[60,'다음 시즌엔 당신이랑 결승에서 만나고 싶어요.'],[85,'오늘 하루 중에 지금이 제일 신나요. 진짜로!']],
 aq0:[[0,'어서 오세요~ 오늘 구피가 새끼를 낳았어요.'],[0,'수초 냄새 좋죠? 손님들이 다 비 온 뒤 냄새래요.'],[0,'네온테트라는 무리 지어야 예뻐요. 혼자면 쓸쓸해해요.'],[0,'새우는 물이 깨끗해야 탈피를 잘해요.'],[30,'당신 어항 사진, 엽서로 만들어도 돼요?'],[30,'엽서 그리다가 당신 어항 색을 썼어요.'],[60,'요즘 그리는 물고기들이 다 웃고 있대요. 왜일까요.'],[60,'당신 오는 시간에 맞춰서 먹이 시간을 바꿨어요.'],[85,'어서 와요. 오늘은 제일 좋은 수조 앞자리를 비워 뒀어요.']],
 aq1:[[0,'천천히 보고 가세요. 큰 애들은 서두르면 숨어요.'],[0,'아로와나는 점프를 잘해요. 뚜껑은 꼭 닫아야 해요.'],[0,'물살 소리 들리세요? 이 소리 들으려고 여과기를 골랐어요.'],[0,'큰 물고기일수록 물갈이는 작게, 자주가 좋아요.'],[30,'두 번째 의자에 요즘 먼지가 안 쌓여요.'],[30,'당신이 오면 수조 조명을 한 단계 밝혀요. 물고기들도 좋아해요.'],[60,'강에 갈 때마다 당신한테 보여 줄 돌을 하나씩 주워 와요.'],[60,'오늘은 의자 대신 같이 서서 볼까요?'],[85,'물소리보다 당신 목소리가 더 편해진 것 같아요.']],
 work:[[0,'어, 왔어요? 손 조심해요. 대패밥 날려요.'],[0,'도구는 손에 맞아야 해요. 비싼 거 말고 맞는 거.'],[0,'핀셋 끝이 1mm만 달라도 먹이가 안 떨어져요.'],[0,'뜰채 망은 촘촘할수록 물고기 지느러미가 안 다쳐요.'],[30,'당신 장비는 따로 손봐 뒀어요. 무료예요, 단골이니까.'],[30,'작업대 한쪽, 당신 자리로 비워 뒀어요.'],[60,'요즘 실패작이 줄었어요. 옆에서 봐 주는 사람이 있어서.'],[60,'당신 손 크기에 맞춘 손잡이 본을 떠 뒀어요.'],[85,'오늘은 일 말고 그냥 얘기해요. 그래도 되죠?']]
};
function talkLine(key, rel, shop){ const pool = (SHOP_TALKS[key] || []).filter(t => rel.xp >= t[0]); if (!pool.length) return shop.line; rel.heard ||= [];
  const fresh = pool.filter(t => !rel.heard.includes(t[1])), use = fresh.length ? fresh : pool, top = Math.max(...use.map(t => t[0])), L = use.filter(t => t[0] === top), ln = L[Math.floor(rnd() * L.length)][1];
  rel.heard = [ln, ...rel.heard.filter(x => x !== ln)].slice(0, 12); return ln; }