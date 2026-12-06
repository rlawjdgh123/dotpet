/* ================= 다음날 기대 장치 =================
   모두 현실 날짜(한국 시간) 기준이긔. 게임 시간(1분=1시간)으로 재면 몇 분이면 끝나 버려서.
   - 요일 장날: 요일마다 할인 분류가 바뀌긔 (가게 가격에만 적용, 되팔기 값은 그대로)
   - 입고 예약: 가게에서 계약금 20%를 내고 예약하면 다음날 가게에 도착. 성별도 공짜로 고르긔
   - 떠돌이 상인: 예고 없이 하루만 동네에 오는 상인. 원정 전용 종·희귀 모프를 1마리씩 팔긔
   - 생물 나들이: 친구를 하루 동안 나들이 보내면 다음날 엽서·기념품·코인을 들고 돌아오긔
   - 채집 덫: 동네 채집 장소에 덫을 놓으면 다음날 걸린 먹이·생물을 거두긔 */
const KST = () => new Date(Date.now() + 9 * 3600e3);
const kstDayN = () => Math.floor((Date.now() + 9 * 3600e3) / 864e5);
function seedRng(n){ let a = Math.imul(n | 0, 2654435761 | 0) >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function readyAt(day, t, hours = 4){
  return Math.max(Date.parse(day + 'T00:00:00+09:00') + 864e5, (t || 0) + hours * 3600e3);
}
const nextDayReady = (day, t, hours = 4) => Date.now() >= readyAt(day, t, hours);
function readyLabel(day, t, hours = 4){
  const date = new Date(readyAt(day, t, hours) + 9 * 3600e3).toISOString();
  const today = realDay(), tomorrow = new Date(Date.parse(today + 'T00:00:00Z') + 864e5).toISOString().slice(0,10);
  return '현실 '+(date.startsWith(today) ? '오늘' : date.startsWith(tomorrow) ? '내일' : date.slice(5,10)) + ' ' + date.slice(11,16) + ' (한국 시간)';
}
function tripHome(T){
  const original = S.encs.find(e => e.id === T.enc), sp = SPI[T.pet.sp];
  if (original && encOK(sp, original.type) && (!original.pid || T.shared && encPets(original).every(p => p.sp === sp.id) && encPets(original).length < cohLimit(original, sp))) return original;
  return freeEncFor(sp);
}

/* ---------- 요일 장날 ---------- */
const MARKET_DAY = [
  {n:'일요 장날', g:['rod'], off:.2, t:'소동물 20% 할인'},
  {n:'월요 장날', g:['arth', 'iso'], off:.2, t:'곤충·등각류 20% 할인'},
  {n:'화요 장날', g:['amph'], off:.2, t:'양서류 20% 할인'},
  {n:'수요 장날', g:['liz'], off:.15, t:'도마뱀 15% 할인'},
  {n:'목요 장날', g:['snake', 'turt'], off:.15, t:'뱀·거북 15% 할인'},
  {n:'금요 장날', rare:1, off:.1, t:'희귀 이상 10% 할인'},
  {n:'토요 장날', all:1, off:.1, t:'모든 생물 10% 할인'},
];
const marketToday = () => MARKET_DAY[KST().getUTCDay()];
function marketOff(sp){ const m = marketToday(); return m.all || (m.rare && sp.rar >= 3) || (m.g && m.g.includes(sp.g)) ? m.off : 0; }
let MKT_ON = 0;   // 가게 화면·입양 계산 중일 때만 할인 가격을 보여주긔
SP.forEach(sp => { let base = sp.price; Object.defineProperty(sp, 'price', {configurable:true, enumerable:true,
  get(){ const o = MKT_ON ? marketOff(sp) : 0; return o ? Math.round(base * (1 - o)) : base; }, set(v){ base = v; }}); });
const withMkt = f => function(){ MKT_ON++; try { return f.apply(this, arguments); } finally { MKT_ON--; } };
renderShop = withMkt(renderShop); openShelfItem = withMkt(openShelfItem); adoptPick = withMkt(adoptPick); adopt = withMkt(adopt);
function basePrice(sp){ const k = MKT_ON; MKT_ON = 0; const p = sp.price; MKT_ON = k; return p; }

/* ---------- 입고 예약 ---------- */
const RESV_DEP = .2;
function resvOf(store){ S.resv ||= {}; return S.resv['pet' + store]; }
function resvReady(r){ return r && nextDayReady(r.day, r.t, 0); }
function openResv(store){
  const r = resvOf(store), shop = PET_SHOPS[store];
  if (r) return openResvPick(store);
  const list = SP.filter(sp => shop.groups.includes(sp.g) && !EXPEDITION_ONLY.has(sp.id) && !speciesLocked(sp) && !sp.colony).sort((a, b) => a.rar - b.rar || basePrice(a) - basePrice(b));
  modal(`<h2>입고 예약</h2><p class="sub" style="margin:0 0 8px;line-height:1.6">${shop.owner}: 원하는 친구를 말해주면 다음 입고 때 따로 빼둘게요. 계약금 20%만 먼저 받고, 성별도 골라드려요. <b>${readyLabel(realDay(), Date.now(), 0)}부터 찾으러 오세요.</b></p>
    <div class="resv-list">${list.map(sp => `<button class="resv-it" data-rv="${sp.id}"><canvas width="84" height="52"></canvas><b>${sp.n}</b><span>${RAR[sp.rar]} · <i class="coin"></i>${basePrice(sp)}</span></button>`).join('')}</div><button id="mClose">닫기</button>`);
  document.querySelectorAll('[data-rv]').forEach(b => { drawThumb(b.querySelector('canvas'), b.dataset.rv, false); b.onclick = () => resvSex(store, SPI[b.dataset.rv]); });
}
function resvSex(store, sp){
  const dep = Math.round(basePrice(sp) * RESV_DEP);
  modal(`<h2>${sp.n} 예약</h2><p class="sub" style="margin:0;line-height:1.6">계약금 ${dep}코인 · 찾을 때 잔금 ${basePrice(sp) - dep}코인. ${readyLabel(realDay(), Date.now(), 0)}부터 아무 때나 찾으러 오면 되긔.</p>
    <div style="display:flex;flex-direction:column;gap:6px;margin:12px 0">${(sexable(sp) ? [['', '상관없음'], ['M', '♂ 수컷'], ['F', '♀ 암컷']] : [['', '예약하기']]).map(([k, t]) => `<button class="hi" data-rs="${k}" ${S.coins < dep ? 'disabled' : ''}>${t} · 계약금 ${dep}코인</button>`).join('')}</div><button id="mClose">취소</button>`);
  document.querySelectorAll('[data-rs]').forEach(b => b.onclick = () => { if (S.coins < dep) return; spendCoins(dep, 'shop'); S.resv ||= {};
    S.resv['pet' + store] = {sp:sp.id, sex:b.dataset.rs || null, day:realDay(), t:Date.now(), dep, price:basePrice(sp)};
    closeModal(); addLog(`${PET_SHOPS[store].n}에 ${sp.n}을(를) 예약했긔. 내일 찾으러 가시긔`); toast('예약 완료 · ' + readyLabel(realDay(), Date.now(), 0) + '부터 수령'); save(); renderShop(); renderTop(); });
}
function openResvPick(store){
  const r = resvOf(store), sp = SPI[r.sp], shop = PET_SHOPS[store], left = r.price - r.dep;
  if (!resvReady(r)){ modal(`<h2>예약 확인</h2><div class="owner-say"><b>${shop.owner}</b>${sp.n}${r.sex ? (r.sex === 'M' ? ' 수컷' : ' 암컷') : ''}, ${readyLabel(r.day, r.t, 0)}에 들어와요.</div><div class="row"><button id="rvX">예약 취소 (계약금 반만 돌려받기)</button><button id="mClose">닫기</button></div>`);
    $('rvX').onclick = () => { addCoins(Math.round(r.dep / 2), 'refund'); delete S.resv['pet' + store]; closeModal(); save(); renderShop(); renderTop(); }; return; }
  const enc = freeEncFor(sp);
  modal(`<div class="sheet-adopt"><canvas id="rvCv" width="84" height="52"></canvas><h2>예약한 ${sp.n} 도착!</h2><div class="owner-say"><b>${shop.owner}</b>${enc ? `따로 빼뒀어요. 잔금 ${left}코인이에요.` : '데려가려면 빈 사육장이 하나 있어야 해요.'}</div>
    <div class="row">${enc ? `<button id="rvGo" class="hi" ${S.coins < left ? 'disabled' : ''}><i class="coin"></i>${left} 데려가긔</button>` : '<button id="rvEnc" class="hi">사육장 보러 가긔</button>'}<button id="mClose">닫기</button></div></div>`);
  drawThumb($('rvCv'), sp.id, false);
  if ($('rvEnc')) $('rvEnc').onclick = () => { closeModal(); shopSeg = 'gear'; renderShop(); };
  if ($('rvGo')) $('rvGo').onclick = () => { const e = freeEncFor(sp); if (!e || S.coins < left) return; spendCoins(left, 'shop'); delete S.resv['pet' + store];
    const p = newPet(sp.id, r.sex ? {sex:r.sex} : {}); S.pets.push(p); e.pid = p.id; S.cur = S.pets.length - 1; S.dex[sp.id] = 1; diaryAdd(p, `예약해둔 ${sp.n} ${p.name}, 우리 집에 왔긔!`);
    addLog(`예약한 ${sp.n} (${sp.morphs[p.morph].n}) 데려왔긔!`); autoLamp(p); closeModal(); save(); show('vHome'); resetActor(); renderAll(); say('기다리던 친구가 왔긔!', p); };
}

/* ---------- 떠돌이 상인 ---------- */
const WM_NAME = '루루';
function wmVisits(n){ return S.wmForce === n || n % 2 === 0; }   // 이틀에 한 번 (짝수 날)
function wmHere(){ return wmVisits(kstDayN()); }
function rareMorph(sp){ let best = -1; sp.morphs.forEach((m, i) => { if (i && m.w > 0 && (best < 0 || m.w < sp.morphs[best].w)) best = i; }); return best; }
function wmOffers(){
  const n = kstDayN(), R = seedRng(n * 31 + 5), pk = a => a[Math.floor(R() * a.length)], out = [];
  const ex = [...EXPEDITION_ONLY].filter(id => SPI[id] && SPI[id].rar <= 3);
  if (ex.length){ const sp = SPI[pk(ex)]; out.push({sp:sp.id, morph:0, price:Math.round(basePrice(sp) * 1.6), why:'원정에서만 보이는 친구'}); }
  const pool = SP.filter(sp => !sp.colony && !sp.aq && sp.rar <= 3 && !EXPEDITION_ONLY.has(sp.id) && rareMorph(sp) > 0);
  for (let k = 0; k < 2 && pool.length; k++){ const sp = pool.splice(Math.floor(R() * pool.length), 1)[0], mi = rareMorph(sp);
    out.push({sp:sp.id, morph:mi, price:Math.round(basePrice(sp) * (2 + R())), why:`가게엔 잘 안 나오는 「${sp.morphs[mi].n}」`}); }
  return out;
}
function wmSold(i){ return S.wm && S.wm.day === realDay() && S.wm.sold.includes(i); }
function openMerchant(){
  if (!wmHere()){ modal(`<h2>떠돌이 상인</h2><p>천막 자리가 비어 있긔. 언제 다시 올지는 아무도 모르긔…</p><button id="mClose">닫기</button>`); return; }
  const O = wmOffers(), rest = Math.ceil((864e5 - (Date.now() + 9 * 3600e3) % 864e5) / 3600e3);
  modal(`<h2>떠돌이 상인 ${WM_NAME}</h2><div class="owner-say"><b>${WM_NAME}</b>한 마리씩 데려왔어요. 자정까지 만나요. <span class="sub">(현실 ${rest}시간 남음)</span></div>
    <div class="wm-list">${O.map((o, i) => { const sp = SPI[o.sp], sold = wmSold(i), enc = freeEncFor(sp);
      return `<div class="wm-it${sold ? ' sold' : ''}"><canvas width="84" height="52" data-wmc="${i}"></canvas><div><b>${sp.n}</b><span class="sub">${sp.morphs[o.morph].n} · ${o.why}</span>
        <button class="hi" data-wmb="${i}" ${sold || !enc || S.coins < o.price ? 'disabled' : ''}>${sold ? '팔렸긔' : !enc ? '빈 사육장 필요' : `<i class="coin"></i>${o.price}`}</button></div></div>`; }).join('')}</div><button id="mClose">닫기</button>`);
  O.forEach((o, i) => drawThumb(document.querySelector(`[data-wmc="${i}"]`), o.sp, false, o.morph));
  document.querySelectorAll('[data-wmb]').forEach(b => b.onclick = () => { const i = +b.dataset.wmb, o = O[i], sp = SPI[o.sp], e = freeEncFor(sp);
    if (wmSold(i) || !e || S.coins < o.price) return; spendCoins(o.price, 'shop'); if (!S.wm || S.wm.day !== realDay()) S.wm = {day:realDay(), sold:[]}; S.wm.sold.push(i);
    const p = newPet(sp.id, {morph:o.morph, stage:1}); S.pets.push(p); e.pid = p.id; S.cur = S.pets.length - 1; S.dex[sp.id] = 1; bump('wm');
    diaryAdd(p, `떠돌이 상인 ${WM_NAME}에게서 데려온 ${sp.morphs[o.morph].n} ${sp.n}이긔`); addLog(`떠돌이 상인에게서 ${sp.n} (${sp.morphs[o.morph].n})을(를) 데려왔긔!`);
    autoLamp(p); save(); renderTop(); openMerchant(); toast(`${sp.n} 데려왔긔!`); });
}

/* ---------- 생물 나들이 ---------- */
const TRIPS = {
  school:{n:'초등학교 체험학습', c:['#F4E3B5', '#8BC66A'], coin:[70, 130], need:0, d:'아이들 앞에서 생물 소개 수업을 하고 오긔',
    ep:['{n}을(를) 보자마자 아이들이 "우와아!" 했긔', '{n}이(가) 반장 손바닥 위에서 꾸벅꾸벅 졸았긔', '쉬는 시간에 아이들이 {n} 그림을 그려줬긔', '선생님이 {n} 덕분에 수업이 제일 재밌었다고 하셨긔'],
    sv:[['crayon', '아이들이 그려준 그림'], ['badge', '명예 선생님 배지'], ['letter', '삐뚤빼뚤 감사 편지'], ['sticker', '칭찬 스티커']]},
  photo:{n:'광고 촬영장', c:['#2E2A3A', '#F2C14E'], coin:[130, 260], need:2, d:'파충류 용품 광고 모델로 촬영하고 오긔 (성체만)',
    ep:['조명 앞에서 {n}이(가) 고개를 딱 돌렸긔. 감독님이 "컷! 완벽해!"', '{n} 컷이 광고 포스터 메인으로 뽑혔긔', '분장실 간식을 {n}이(가) 몰래 노렸긔', '촬영 끝나고 스태프들이 {n}이랑 사진 찍겠다고 줄을 섰긔'],
    sv:[['poster', '광고 포스터'], ['clap', '미니 슬레이트'], ['sign', '감독님 사인'], ['pass', '스태프 출입증']]},
  fair:{n:'파충류 박람회', c:['#DCE8F2', '#5A86B8'], coin:[50, 100], need:1, d:'박람회 부스 구경을 하고, 브리더들과 인사하고 오긔',
    ep:['{n}이(가) 옆 부스 브리더한테 칭찬을 잔뜩 받았긔', '{n} 덕분에 유명 브리더랑 명함을 주고받았긔', '{n}이(가) 경품 추첨에 당첨됐긔!', '사람이 너무 많아서 {n}이(가) 가방 속에서 낮잠만 잤긔'],
    sv:[['card', '브리더 명함'], ['bag', '박람회 에코백'], ['ticket', '경품 응모권'], ['pin', '한정 핀버튼']]},
  camp:{n:'숲속 캠프', c:['#2F5A3A', '#E8B04A'], coin:[30, 70], need:0, d:'숲속 캠프장에서 하룻밤 자고 오긔. 먹이를 잔뜩 얻어오긔',
    ep:['캠프파이어 불빛에 모인 벌레를 {n}이(가) 냠냠 했긔', '{n}이(가) 이슬 맺힌 이끼 위에서 신나게 놀았긔', '밤하늘 별 아래서 {n}이랑 같이 잤긔', '{n}이(가) 텐트 밖으로 탈출할 뻔했긔'],
    sv:[['leaf', '단풍잎 책갈피'], ['stone', '반들반들 강돌'], ['acorn', '도토리 모자'], ['feather', '파랑새 깃털']]},
};
const TRIP_FEE = 30;   // 도시락값
function tripOK(p){ if(isMissing(p))return false; const sp = SPI[p.sp]; return sp && !sp.colony && !sp.aq && !p.cohab && !p.gravid && !(p.molt && p.molt.ph === 'molt') && !p.sick && (p.health || 0) >= 50 && (p.stage || 0) >= 1; }
function tripState(){ const T = S.trip; return !T ? 'none' : nextDayReady(T.day, T.t) ? 'back' : 'away'; }
function openTripSend(){
  if (S.trip) return tripState() === 'back' ? openTripBack() : toast(`${S.trip.pet.name}은(는) 나들이 중이긔. ${readyLabel(S.trip.day, S.trip.t)} 귀가`);
  const P = S.pets.filter(tripOK);
  if (S.pets.length <= 1){ toast('혼자 남은 친구는 나들이를 못 보내긔. 친구가 둘 이상일 때 보내시긔'); return; }
  if (!P.length){ toast('나들이 갈 수 있는 친구가 없긔 (건강하고, 새끼가 아닌 친구만)'); return; }
  modal(`<h2>나들이 보내기</h2><p class="sub" style="margin:0 0 8px;line-height:1.6">${uiChip('도시락 🪙'+TRIP_FEE)} ${uiChip('엽서·기념품')}<br>${readyLabel(realDay(), Date.now())} 귀가</p>
    <div class="trip-pets">${P.map(p => `<button class="trip-pet" data-tp="${p.id}"><canvas width="84" height="52"></canvas><b>${p.name}</b><span>${SPI[p.sp].n}</span></button>`).join('')}</div><button id="mClose">닫기</button>`);
  document.querySelectorAll('[data-tp]').forEach(b => { const p = S.pets.find(x => x.id === b.dataset.tp); drawThumb(b.querySelector('canvas'), p.sp, false, p.morph, p.stage); b.onclick = () => tripDest(p); });
}
function tripDest(p){
  modal(`<h2>${p.name}, 어디로 갈까긔?</h2><div class="trip-dests">${Object.entries(TRIPS).map(([k, T]) => { const no = (p.stage || 0) < T.need;
    const got = T.sv.filter(([id]) => S.souv && S.souv[id]).length;
    return `<button class="trip-dest" data-td="${k}" ${no || S.coins < TRIP_FEE ? 'disabled' : ''} style="--c1:${T.c[0]};--c2:${T.c[1]}"><b>${T.n}</b><span>${no ? '성체만 갈 수 있긔' : T.d}</span><em>기념품 ${got}/${T.sv.length}</em></button>`; }).join('')}</div><button id="mClose">취소</button>`);
  document.querySelectorAll('[data-td]').forEach(b => b.onclick = () => tripGo(p, b.dataset.td));
}
function tripGo(p, k){
  const i = S.pets.indexOf(p); if (i < 0 || S.trip || S.coins < TRIP_FEE) return; spendCoins(TRIP_FEE, 'trip');
  const e = encOf(p), shared = e && encPets(e).length > 1; if (e && e.pid === p.id) encFree(e);
  S.pets.splice(i, 1); S.cur = Math.max(0, Math.min(S.cur, S.pets.length - 1));
  S.trip = {pet:p, dest:k, day:realDay(), t:Date.now(), enc:e && e.id, shared};
  closeModal(); addLog(`${p.name}이(가) 도시락 들고 「${TRIPS[k].n}」 나들이를 떠났긔. 내일 돌아오긔`); toast(`${p.name} 출발! ${readyLabel(S.trip.day, S.trip.t)} 귀가`);
  save(); resetActor(); renderAll(); renderTownNews();
}
function tripRoll(T){
  const D = TRIPS[T.dest], R = seedRng(Math.floor(T.t / 1000)), p = T.pet;
  const coin = Math.round(D.coin[0] + R() * (D.coin[1] - D.coin[0])) * ((p.stage || 0) === 2 ? 1 : .7) | 0;
  const svPool = D.sv, sv = svPool[Math.floor(R() * svPool.length)];
  const ep = D.ep[Math.floor(R() * D.ep.length)].replace(/\{n\}/g, p.name);
  const food = T.dest === 'camp' ? [['cricket', 4 + Math.floor(R() * 5)], ['worm', 2 + Math.floor(R() * 3)]] : [];
  return {coin, sv, ep, food};
}
function drawPostcard(cv, T){
  const D = TRIPS[T.dest], W = 168, H = 104, R = seedRng(Math.floor(T.t / 1000) + 9), dpr = realDpr();
  const K = Math.max(2, 2 * Math.ceil(((cv.clientWidth || 336) * dpr / W) / 2)); cv.width = W * K; cv.height = H * K; cv.style.imageRendering = 'auto';
  const g = cv.getContext('2d'); g.setTransform(K, 0, 0, K, 0, 0); g.imageSmoothingEnabled = false; g.fillStyle = '#FBF6EA'; g.fillRect(0, 0, W, H);
  const x0 = 4, y0 = 4, w = W - 8, h = H - 8; g.fillStyle = D.c[0]; g.fillRect(x0, y0, w, h);
  g.fillStyle = D.c[1]; g.fillRect(x0, y0 + Math.round(h * .66), w, h - Math.round(h * .66));
  // 장소마다 간단한 배경 소품
  if (T.dest === 'school'){ g.fillStyle = '#3E6B4A'; g.fillRect(x0 + 10, y0 + 6, w - 20, 22); g.fillStyle = '#F2F2E8'; for (let i = 0; i < 6; i++) g.fillRect(x0 + 16 + i * 14, y0 + 12 + (i % 2) * 6, 8, 1); }
  if (T.dest === 'photo'){ for (const sx of [x0 + 14, x0 + w - 18]){ g.fillStyle = '#555'; g.fillRect(sx + 1, y0 + 14, 2, 40); g.fillStyle = '#FFF4C8'; g.fillRect(sx - 3, y0 + 8, 10, 7); } g.fillStyle = 'rgba(255,244,200,.25)'; g.fillRect(x0 + 24, y0 + 10, w - 48, 60); }
  if (T.dest === 'fair'){ ['#E86A5A', '#F2C14E', '#6AB0E8', '#8BC66A'].forEach((c, i) => { g.fillStyle = c; g.fillRect(x0 + i * (w / 4), y0, w / 4, 5); }); g.fillStyle = '#FFF'; g.fillRect(x0 + 12, y0 + 12, 30, 18); g.fillRect(x0 + w - 42, y0 + 12, 30, 18); }
  if (T.dest === 'camp'){ g.fillStyle = '#FFF8D8'; for (let i = 0; i < 14; i++) g.fillRect(x0 + Math.floor(R() * w), y0 + Math.floor(R() * h * .5), 1, 1); g.fillStyle = '#1E3A26'; for (let i = 0; i < 5; i++){ const tx = x0 + 6 + i * 30; g.beginPath(); g.moveTo(tx, y0 + h * .66); g.lineTo(tx + 10, y0 + 14); g.lineTo(tx + 20, y0 + h * .66); g.fill(); } g.fillStyle = '#E86A2A'; g.fillRect(x0 + w - 30, y0 + h * .66 - 4, 6, 4); }
  const t = document.createElement('canvas'); t.width = 84; t.height = 52; drawThumb(t, T.pet.sp, false, T.pet.morph, T.pet.stage);
  g.drawImage(t, 0, Math.round(y0 + h * .66 - 84), 168, 104);
  g.fillStyle = '#C8402A'; g.fillRect(W - 22, 8, 14, 16); g.fillStyle = '#FBF6EA'; g.fillRect(W - 20, 10, 10, 12);   // 우표
}
function openTripBack(){
  const T = S.trip; if (!T || tripState() !== 'back') return;
  const r = T.res || (T.res = tripRoll(T)), D = TRIPS[T.dest], p = T.pet, sp = SPI[p.sp];
  const home = tripHome(T);
  modal(`<h2>${p.name}이(가) 돌아왔긔!</h2><canvas id="pcCv" class="postcard" width="168" height="104"></canvas>
    <p style="margin:8px 0;line-height:1.6">📮 「${D.n}」에서 온 엽서<br>${r.ep}</p>
    <div class="trip-loot"><span><i class="coin"></i>+${r.coin}</span><span>기념품: ${r.sv[1]}${S.souv && S.souv[r.sv[0]] ? ' (또 받았긔)' : ' ✨새로!'}</span>${r.food.map(([k, n]) => `<span>${FOODS[k].n} ${n}회분</span>`).join('')}</div>
    ${home ? '' : '<p class="sub">빈 사육장이 없어서 아직 들여보낼 데가 없긔. 사육장을 하나 비우거나 사 오시긔.</p>'}
    <div class="row"><button id="tbGo" class="hi" ${home ? '' : 'disabled'}>집으로 들이기</button><button id="mClose">나중에</button></div>`);
  drawPostcard($('pcCv'), T);
  $('tbGo').onclick = () => { const e = tripHome(T); if (!e) return;
    addCoins(r.coin, 'trip'); S.souv ||= {}; const isNew = !S.souv[r.sv[0]]; S.souv[r.sv[0]] = (S.souv[r.sv[0]] || 0) + 1;
    r.food.forEach(([k, n]) => S.inv[k] = (S.inv[k] || 0) + n);
    p.mood = 100; p.food = Math.max(p.food, 60); p.water = Math.max(p.water, 60); p.bond = Math.min(100, (p.bond || 0) + 4);
    S.pets.push(p); if (e.pid) p.cohab = e.id; else e.pid = p.id; S.cur = S.pets.length - 1;
    S.cards ||= []; S.cards.unshift({dest:T.dest, sp:p.sp, morph:p.morph, stage:p.stage, name:p.name, ep:r.ep, t:T.t}); if (S.cards.length > 60) S.cards.length = 60;
    diaryAdd(p, `「${D.n}」 나들이: ${r.ep}`); bump('trip');
    S.trip = null; closeModal();
    if (isNew && D.sv.every(([id]) => S.souv[id])){ addCoins(300, 'trip'); toast(`「${D.n}」 기념품을 다 모았긔! +300코인`); addLog(`「${D.n}」 기념품 4종을 전부 모았긔! 보너스 300코인`); }
    else toast(`${p.name} 다녀왔긔! +${r.coin}코인`);
    save(); show('vHome'); resetActor(); renderAll(); say('다녀왔긔! 재밌었긔', p); };
}
function openCards(){
  const C = S.cards || [];
  modal(`<h2>엽서첩</h2><p class="sub" style="margin:0 0 6px">${uiChip("엽서 "+C.length+"장")}${uiChip("기념품 "+Object.keys(S.souv || {}).length+"/16")}</p>
    <div class="souv">${Object.values(TRIPS).map(D => `<div><b>${D.n}</b>${D.sv.map(([id, n]) => `<span class="${S.souv && S.souv[id] ? 'on' : ''}">${S.souv && S.souv[id] ? n : '???'}</span>`).join('')}</div>`).join('')}</div>
    <div class="cards">${C.map((c, i) => `<figure><canvas width="168" height="104" data-pc="${i}"></canvas><figcaption>${c.name} · ${TRIPS[c.dest].n}<br>${c.ep}</figcaption></figure>`).join('') || '<p>아직 엽서가 없긔. 친구를 나들이 보내보시긔!</p>'}</div><button id="mClose">닫기</button>`);
  C.forEach((c, i) => drawPostcard(document.querySelector(`[data-pc="${i}"]`), {dest:c.dest, t:c.t, pet:{sp:c.sp, morph:c.morph, stage:c.stage}}));
}

/* ---------- 채집 덫 ---------- */
const TRAP_SPOTS = ['park', 'night', 'hill'];
const TRAP_BAIT = 20;
function trapState(){ const T = S.trap; return !T ? 'none' : nextDayReady(T.day, T.t) ? 'ready' : 'set'; }
function openTrap(){
  const st = trapState();
  if (st === 'set'){ toast(`${COLLECT[S.trap.k].n}에 덫을 놓아뒀긔. ${readyLabel(S.trap.day, S.trap.t)}부터 확인하시긔`); return; }
  if (st === 'ready') return trapHarvest();
  modal(`<h2>채집 덫 놓기</h2><p class="sub" style="margin:0 0 8px;line-height:1.6">미끼(${TRAP_BAIT}코인)를 넣은 덫을 놓아두면, <b>${readyLabel(realDay(), Date.now())}</b>부터 걸린 먹이랑 생물을 거둘 수 있긔. 밤새 무엇이 걸릴지는 아무도 모르긔.</p>
    <div style="display:flex;flex-direction:column;gap:6px">${TRAP_SPOTS.map(k => `<button class="hi" data-trp="${k}" ${S.coins < TRAP_BAIT ? 'disabled' : ''}>${COLLECT[k].ic} ${COLLECT[k].n}</button>`).join('')}</div><button id="mClose" style="margin-top:8px">닫기</button>`);
  document.querySelectorAll('[data-trp]').forEach(b => b.onclick = () => { if (S.coins < TRAP_BAIT) return; spendCoins(TRAP_BAIT, 'trip');
    S.trap = {k:b.dataset.trp, day:realDay(), t:Date.now()}; closeModal(); addLog(`${COLLECT[b.dataset.trp].n}에 덫을 놓았긔. 내일 확인하시긔`); toast('덫 설치 완료 · ' + readyLabel(S.trap.day, S.trap.t) + '부터 수확'); save(); renderTop(); renderTownNews(); });
}
function trapHarvest(){
  const T = S.trap, C = Object.assign({id:T.k}, COLLECT[T.k]), R = seedRng(Math.floor(T.t / 1000) + 3), got = [];
  const batch = gid(); S.nursery ||= [];
  for (let i = 0; i < 3 + (hasGear('trap') ? 1 : 0); i++){
    const l = rollLoot(C, {luck:1 + (hasGear('trap') ? 1 : 0), wetBonus:0});
    if (l[0] === 'f'){ const n = l[3] + Math.floor(R() * (l[4] - l[3] + 1)); S.inv[l[1]] = (S.inv[l[1]] || 0) + n; got.push(`${FOODS[l[1]].n} ${n}회분`); }
    else if (l[0] === 's'){ const sp = SPI[l[1]]; if (!sp) continue; const st = sp.beetle ? (R() < .5 ? 0 : 2) : sp.colony ? 2 : (R() < .4 ? 1 : 2);
      let n = S.nursery.find(x => x.captureBatch === batch); if (!n){ n = {id:gid(), sp:sp.id, wc:1, ready:true, from:'채집 덫', captureBatch:batch, babies:[], label:'채집'}; S.nursery.push(n); }
      if (n.sp !== sp.id){ n = {id:gid(), sp:sp.id, wc:1, ready:true, from:'채집 덫', captureBatch:batch + sp.id, babies:[], label:'채집'}; S.nursery.push(n); }
      n.babies.push({morph:0, origin:null, sex:sp.colony ? null : (R() < .5 ? 'M' : 'F'), stage:st, sale:false}); S.dex[sp.id] = S.dex[sp.id] || 0; bump('wc'); got.push(`${sp.n} (보관함으로)`); }
  }
  S.trap = null; bump('trapHarvest');
  modal(`<h2>${C.ic} 덫 확인!</h2><p>${C.n}에 놓은 덫을 열어봤긔.</p><div style="line-height:1.8;margin:8px 0">${got.length ? got.map(x => '· ' + x).join('<br>') : '…텅 비었긔. 미끼만 사라졌긔'}</div><button id="mClose">닫기</button>`);
  save(); renderTop(); renderTownNews();
}

/* ---------- 동네 소식판 (지도 아래) ---------- */
// Hand-pixeled market cart. The canopy, counter and wheels share the town palette.
function merchantCart(){
  const rows = [
    '       bb                     ',
    '       byy                    ',
    '       by                     ',
    '     bbbbbbbbbbbbbbbbbbb      ',
    '    brrrcccrrrcccrrrccchb     ',
    '   brrrccccrrrccccrrrccchb    ',
    '  brrrccccrrrccccrrrcccchb    ',
    ' brrrccccrrrrccccrrrrcccchb   ',
    ' bRRRCCCCRRRRCCCCRRRRCCCChb   ',
    '  bbb bbb bbb bbb bbb bbbb    ',
    '   bwb     bbbbb      bwb     ',
    '   bwb    byyyyyb     bwb     ',
    '   bwb   byyyyyyyb    bwb     ',
    '   bwb    bftftb      bwb     ',
    '   bwb     bffb       bwb     ',
    '   bwb gg bggggb  c   bwb     ',
    '   bwbgllgbgffgb btc  bwb     ',
    '  bbbbbbbbbbbbbbbbbbbbbbbb    ',
    '  byyyyyyyyyyyyyyyyyyyyyyb    ',
    '  bwwwhwwwhwwwhwwwhwwwhwwb bb ',
    '  bwwwhwwwbyyybwwwhwwwhwwbbwwb',
    '  bhhhbhhhbycybhhhbhhhbhhb    ',
    '   bbbbbbbbyyybbbbbbbbbbb     ',
    '    bbb              bbb      ',
    '   bhyhb            bhyhb     ',
    '   bybyb            bybyb     ',
    '   bhyhb            bhyhb     ',
    '    bbb              bbb      '
  ];
  const colors={b:'#342b27',w:'#b47a48',h:'#79523b',y:'#edbf74',r:'#cb684d',R:'#994c3c',c:'#f5e9c5',C:'#d6c594',g:'#41694f',l:'#94b96a',f:'#e3a16d',t:'#422c28'};
  const canvas=document.createElement('canvas'); canvas.width=30; canvas.height=28; canvas.setAttribute('aria-hidden','true');
  const g=canvas.getContext('2d');
  rows.forEach((row,y)=>Array.from(row).forEach((key,x)=>{if(colors[key]){g.fillStyle=colors[key];g.fillRect(x,y,1,1);}}));
  return canvas;
}
function renderTownNews(){
  const town = $('vTown'); if (!town) return; let box = $('townNews');
  if (!box){ box = document.createElement('div'); box.id = 'townNews'; box.className = 'tnews'; const map = town.querySelector('.pmap'); (map || town).after(box); }
  refreshHomeNote();
  const m = marketToday(), here = wmHere(), ts = tripState(), tr = trapState();
  const K0 = KST(), real = `${K0.getUTCMonth() + 1}월 ${K0.getUTCDate()}일 ${'일월화수목금토'[K0.getUTCDay()]}요일`;
  const rows = [
    [`<b class="tn-real">📅 오늘 (현실 날짜) ${real}</b><span>현실은 한국 시각, 게임은 사육일기 달력을 따르긔</span>`, ''],
    [`<b>${m.n}</b><span>${m.t} · 현실 요일 기준</span>`, ''],
    here ? [`<b>떠돌이 상인이 왔긔!</b><span>오늘 밤 12시(현실)까지 · 이틀에 한 번</span>`, '<button class="hi" data-tn="wm">천막 가긔</button>']
         : [`<b>떠돌이 상인</b><span>오늘은 휴무 · 내일(현실) 와요</span>`, ''],
    ts === 'none' ? [`<b>생물 나들이</b><span>현실 내일 엽서·기념품</span>`, '<button data-tn="trip">보내기</button>']
      : ts === 'away' ? [`<b>${S.trip.pet.name} 나들이 중</b><span>「${TRIPS[S.trip.dest].n}」 · ${readyLabel(S.trip.day, S.trip.t)} 귀가</span>`, '']
      : [`<b>${S.trip.pet.name}이(가) 돌아왔긔!</b><span>엽서가 도착했긔</span>`, '<button class="hi" data-tn="trip">맞이하기</button>'],
    tr === 'none' ? [`<b>채집 덫</b><span>현실 내일 수확</span>`, '<button data-tn="trap">덫 놓기</button>']
      : tr === 'set' ? [`<b>덫 설치 중</b><span>${COLLECT[S.trap.k].n} · ${readyLabel(S.trap.day, S.trap.t)} 수확</span>`, '']
      : [`<b>덫에 뭔가 걸렸긔!</b><span>${COLLECT[S.trap.k].n}</span>`, '<button class="hi" data-tn="trap">확인하기</button>'],
  ];
  if(expoToday()||S.breeder?.offers.length) rows.splice(2,0,[expoToday()?'<b>파충류 박람회</b><span>게임 '+gameCal().d+'일 · '+(S.breeder?.expoDay===dayOf()?'심사 완료':'한 마리 출품 가능')+'</span>':'<b>판매대 · '+S.breeder.offers.length+'마리</b>', '<button data-tn="stall">보러 가긔</button>']);
  const rv = Object.entries(S.resv || {}).filter(([k, r]) => resvReady(r));
  rv.forEach(([k, r]) => rows.push([`<b>예약한 ${SPI[r.sp].n} 도착!</b><span>${PET_SHOPS[+k.slice(3)].n}에 찾으러 가시긔</span>`, `<button class="hi" data-tn="${k}">가게로</button>`]));
  const clutch=nextClutch();
  if (clutch) rows.splice(1,0,['<b>'+hatchLabel(clutch)+'</b><span>'+SPI[clutch.sp].n+'</span>','<button data-tn="nest">보관함</button>']);
  box.innerHTML = rows.map(([a, b]) => `<div class="tn-row">${a ? `<div class="tn-t">${a}</div>` : ''}${b}</div>`).join('') + '<div class="tn-row tn-foot"><button data-tn="cards">엽서첩</button></div>';
  box.querySelectorAll('[data-tn]').forEach(b => b.onclick = () => { const k = b.dataset.tn;
    if(k==='stall')openBreeder(expoToday()?2:0);else if (k==='nest') visitNest(nextClutch()); else if (k === 'wm') openMerchant(); else if (k === 'trip') openTripSend(); else if (k === 'trap') openTrap(); else if (k === 'cards') openCards();
    else if (k.startsWith('pet')){ const t = town.querySelector(`[data-pl="${k}"]`); if (t) t.click(); } });
  // 지도 위 천막
  const map = town.querySelector('.pmap'); let tent = $('wmTent');
  if (map && here && !tent){ tent = document.createElement('button'); tent.id = 'wmTent'; tent.type = 'button'; tent.className = 'pplace wm-tent'; tent.setAttribute('aria-label','떠돌이 상인 루루 만나기');
    const sign = document.createElement('span'); sign.textContent = '떠돌이 상인'; tent.append(merchantCart(),sign); tent.onclick = openMerchant; map.append(tent); }
  if (tent && !here) tent.remove();
}
/* 가게 안: 예약 버튼 */
const _renderShop39 = renderShop;
renderShop = function(){
  _renderShop39();
  const top = $('storeTop'); if (!top || top.hidden || !storeKey || !storeKey.startsWith('pet') || shopSeg !== 'pet') return;
  const store = +storeKey.slice(3), r = resvOf(store), b = document.createElement('button'); b.className = 'counter-job resv-btn' + (resvReady(r) ? ' ready' : '');
  b.innerHTML = `<span>${!r ? '입고 예약' : resvReady(r) ? '예약 도착!' : '예약 확인'}</span>`; b.onclick = () => openResv(store); top.querySelector(".store-tools").prepend(b);
  const m = marketToday(), on = SP.some(sp => PET_SHOPS[store].groups.includes(sp.g) && marketOff(sp));
  if (on){ const t = document.createElement('div'); t.className = 'mkt-tag'; t.textContent = `${m.n} · ${m.t}`; top.querySelector(".store-tools").append(t); }
};
const _show39 = show;
show = function(v){ const r = _show39.apply(this, arguments); if (v === 'vTown') renderTownNews(); return r; };
/* 날짜가 바뀌거나 돌아올 때 알려주긔 (접속했을 때 한 번) */
setTimeout(() => {
  if (!S.started) return; const msg = [];
  if (wmHere() && S.wmSeen !== realDay()){ S.wmSeen = realDay(); msg.push('오늘 떠돌이 상인이 동네에 왔긔!'); }
  if (tripState() === 'back') msg.push(`${S.trip.pet.name}이(가) 나들이에서 돌아왔긔!`);
  if (trapState() === 'ready') msg.push('덫에 뭔가 걸렸긔!');
  if (msg.length){ toast(msg.join(' · ')); addLog(msg.join(' · ')); }
}, 2500);

function refreshHomeNote(){
  const note = $('pNote'); if (!note) return;
  const todo = () => $('bTodo').click();
  const clutch=nextClutch();
  if (!clutch && dayOf() <= 2 && !S.tut?.done && QUESTS.some(([key]) => !S.q[key])){ note.onclick = todo; return; }
  let title = '오늘의 동네 · 현실', message = marketToday().t, action = () => show('vTown');
  const order = Object.entries(S.resv || {}).find(([, r]) => resvReady(r));
  if(expoToday()&&!clutch?.unopened&&S.breeder?.expoDay!==dayOf()){title='파충류 박람회';message='게임 '+gameCal().d+'일 · 출품하긔';action=()=>openBreeder(2);}
  else if(clutch?.unopened){title='알이 흔들리긔';message=SPI[clutch.sp].n+' 만나기';action=()=>visitNest(clutch);}
  else if (tripState() === 'back'){ title = '엽서가 왔긔'; message = S.trip.pet.name + ' 맞이하기'; action = openTripBack; }
  else if (trapState() === 'ready'){ title = '덫에 뭔가 걸렸긔'; message = '수확하러 가긔'; action = openTrap; }
  else if (order){ title = '예약한 친구 도착'; message = SPI[order[1].sp].n + ' 데리러 가긔'; action = () => openResv(+order[0].slice(3)); }
  else if(clutch){title='부화 예정 · '+SPI[clutch.sp].n;message=hatchLabel(clutch).replace(' 깨는 알','');action=()=>visitNest(clutch);}
  else if (wmHere()){ title = '떠돌이 상인이 왔긔'; message = '현실 자정까지 구경하긔'; action = openMerchant; }
  const event=S.encounters?.pending?.[0];
  if(event && !clutch?.unopened && tripState()!=='back' && trapState()!=='ready'){
    title='사육장 소식';message=incidentName(event);action=showIncidents;
  }
  const heading = document.createElement('b'), line = document.createElement('span');
  heading.textContent = title; line.textContent = message; note.replaceChildren(heading, line); note.onclick = action;
}
const renderDailyQuests = renderQuests;
renderQuests = function(){ renderDailyQuests(); refreshHomeNote(); };
refreshHomeNote();
setInterval(() => { if (!document.hidden){ renderQuests(); if (!$('vTown').hidden) renderTownNews(); } }, 60000);
