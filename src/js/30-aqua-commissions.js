/* ===== 어항 세팅 의뢰 · 정기 관리 · 어항 통째로 팔기 =====
   강변 수족관(민재) 「세팅 의뢰」 탭에서 의뢰를 받고, 내 어항 하나를 작업 수조로 정해 조건·예산에 맞게 꾸며 납품하긔.
   원가 = 수조·장비·바닥재·소품·물고기 정가 합. 원가가 예산 안이어야 하고, 남긴 만큼 이익이긔. */
const AQ_REQ = {
  cycled:['물잡이 끝', tk => !!tk.cycled],
  noAggr:['공격적인 물고기 없음', tk => !tk.fish.some(g => FSI[g.sp].tm === 'aggr')],
  lowTech:['관리 쉽게 (CO2 없이)', tk => !tk.eq.co2],
  school:['한 종 8마리 이상 무리', tk => tk.fish.some(g => FSI[g.sp].sch >= 4 && g.n >= 8)],
  red:['빨간 수초 포인트', tk => tk.scape.some(o => !o.pend && AQD[o.k] && AQD[o.k].red)],
  kid:['작고 순한 물고기만 (6cm 이하)', tk => tk.fish.length > 0 && tk.fish.every(g => FSI[g.sp].sz <= 6 && FSI[g.sp].tm !== 'aggr')],
  plants:[n => `수초 ${n}개 이상`, (tk, n) => tk.scape.filter(o => !o.pend && AQD[o.k] && AQD[o.k].plant).length >= n],
  minFish:[n => `물고기 ${n}마리 이상`, (tk, n) => fishCount(tk) >= n],
  minSpecies:[n => `물고기 ${n}종 이상`, (tk, n) => new Set(tk.fish.map(g => g.sp)).size >= n],
  beauty:[n => `레이아웃 점수 ${n} 이상`, (tk, n) => aqScore(tk).score >= n],
  theme:[n => `「${AQ_THEMES[n].n}」 분위기`, (tk, n) => AQ_THEMES[n].f(tk) >= 20],
};
const AQ_CLIENTS = [
  {id:'cafe', n:'동네 카페 「온」', tier:0, budget:450, size:['t45', 't60'], days:4, req:['cycled', 'noAggr', ['minFish', 8], ['beauty', 50]], line:'카운터 옆에 작은 어항 하나 두고 싶어요. 손님들이 오래 보고 갈 수 있게요.'},
  {id:'dental', n:'치과 대기실', tier:0, budget:520, size:['t60'], days:4, req:['cycled', 'noAggr', 'lowTech', 'school', ['beauty', 50]], line:'긴장한 환자분들이 보면서 마음이 편해지는 어항이면 좋겠어요. 관리할 사람이 따로 없어요.'},
  {id:'flower', n:'꽃집 「봄날」', tier:0, budget:400, size:['t30', 't45'], days:3, req:['cycled', 'red', ['plants', 4]], line:'꽃이랑 어울리게 초록초록하고, 빨간 포인트도 하나 있었으면 해요.'},
  {id:'kinder', n:'해님 어린이집', tier:0, budget:480, size:['t45', 't60'], days:4, req:['cycled', 'kid', ['minSpecies', 3]], line:'아이들이 이름 붙여 줄 수 있게 여러 종류면 좋겠어요. 물리는 애는 절대 안 돼요!'},
  {id:'sushi', n:'일식집 「하루」 카운터', tier:1, budget:900, size:['t90'], days:5, req:['cycled', 'noAggr', ['theme', 1], ['beauty', 70]], line:'정갈한 돌 정원 느낌으로 부탁드립니다. 화려한 건 원하지 않아요.'},
  {id:'hotel', n:'호텔 로비', tier:1, budget:1400, size:['t90', 't120'], days:6, req:['cycled', 'school', ['minFish', 25], ['beauty', 70]], line:'로비에 들어서자마자 물고기 떼가 보였으면 합니다. 예산은 넉넉히 드리죠.'},
  {id:'clinic', n:'한의원 대기실', tier:1, budget:800, size:['t60', 't90'], days:5, req:['cycled', 'lowTech', ['theme', 0], ['minSpecies', 3]], line:'숲처럼 빽빽한 수초 어항이요. 다만 장비 만질 줄 아는 사람이 없어요.'},
  {id:'salon', n:'미용실 「레드」', tier:1, budget:750, size:['t60'], days:4, req:['cycled', ['theme', 2], 'noAggr', ['beauty', 60]], line:'가게 이름처럼 빨간 수초가 확 들어오는 어항이면 좋겠어요!'},
];
const AQ_TIER_REP = [0, 30];
function aqPro(){ S.aqPro ||= {rep:0, done:0, job:null, care:[], comp:[]}; return S.aqPro; }
function reqLabel(r){ const [k, n] = Array.isArray(r) ? r : [r]; const L = AQ_REQ[k][0]; return typeof L === 'function' ? L(n) : L; }
function reqOK(r, tk){ const [k, n] = Array.isArray(r) ? r : [r]; return AQ_REQ[k][1](tk, n); }
function tankCost(tk){ let c = TANKS[tk.size].price; for (const k in tk.eq) if (tk.eq[k] && AQEQ[k]) c += AQEQ[k].price; if (tk.sub && AQSUB[tk.sub]) c += AQSUB[tk.sub].price;
  tk.scape.forEach(o => { if (!o.pend && AQD[o.k]) c += AQD[o.k].price || 0; }); tk.fish.forEach(g => c += (FSI[g.sp].price || 0) * g.n); return c; }
function tankEco(tk){ const issues = []; if (bioload(tk) > capacity(tk)) issues.push('물고기에 비해 여과가 부족하긔'); if (tk.fish.some(g => g.sick || g.hp < 60)) issues.push('아픈 물고기가 있긔');
  if (!['sponge', 'hang', 'canister'].some(k => tk.eq[k])) issues.push('여과기가 없긔'); if (tk.fish.some(g => { const o = fishOK(FSI[g.sp], tk); return !o.t || !o.ph; })) issues.push('수온·pH가 안 맞는 물고기가 있긔'); return issues; }
function aqOffers(){ const P = aqPro(), slot = stockSlot(), pool = AQ_CLIENTS.filter(c => P.rep >= AQ_TIER_REP[c.tier]);
  const out = []; for (let j = 0; out.length < Math.min(3, pool.length) && j < 40; j++){ const c = pool[Math.floor(hash(slot, j, 61) * pool.length)]; if (!out.includes(c)) out.push(c); } return out; }
function workTank(){ const P = aqPro(); return P.job ? (S.aq && S.aq.tanks.find(t => t.id === P.job.tk)) : null; }

function renderAqJobs(el){
  const P = aqPro(), A = aqInit(), J = P.job, tk = workTank();
  let h = `<div class="panel" style="grid-column:1/-1"><h3>어항 세팅 의뢰</h3><div class="sub" style="margin-bottom:6px">수족관 평판 ${P.rep} · 납품 ${P.done}건${P.rep < AQ_TIER_REP[1] ? ` · 평판 ${AQ_TIER_REP[1]}부터 시내 의뢰가 들어오긔` : ''}</div>`;
  if (J){ const C = AQ_CLIENTS.find(c => c.id === J.id);
    h += `<div class="ib"><div class="t"><b>진행 중: ${C.n}</b><span class="sub">${Math.max(0, J.due - dayOf())}일 남음 · 예산 ${C.budget}</span></div><div class="d">작업 수조: ${tk ? tk.name : '없음'} · 어항 화면에서 조건을 확인하고 납품하시긔</div><div class="bt"><button id="aqjGo" class="hi">작업 수조 보러 가긔</button><button id="aqjDrop">의뢰 포기</button></div></div>`; }
  else h += aqOffers().map(c => `<div class="ib"><div class="t"><b>${c.n}</b><span class="sub">${uiChip('🪙'+c.budget)} ${uiChip(c.days+'일')}</span></div><div class="d">수조: ${c.size.map(s => TANKS[s].n).join(' 또는 ')}<br>${c.req.map(r=>uiChip(reqLabel(r))).join('')}<details><summary>의뢰인 메모</summary>${c.line}</details></div><div class="bt"><button data-aqj="${c.id}" class="hi">맡기</button></div></div>`).join('') + '<p class="sub">의뢰는 현실 6시간마다 바뀌긔. 수조는 지금 가진 어항 중에서 고르거나, 새로 사서 세팅하면 되긔.</p>';
  if (P.care.length) h += `<h3 style="margin-top:12px">정기 관리 계약</h3>` + P.care.map((c, i) => { const due = dayOf() >= c.next; return `<div class="ib"><div class="t"><b>${c.n}</b><span class="sub">${c.every}일마다 ${c.pay}코인</span></div><div class="d">${due ? '오늘 관리하러 갈 날이긔!' : `다음 방문 ${c.next - dayOf()}일 뒤`}</div>${due ? `<div class="bt"><button data-care="${i}" class="hi">관리 다녀오기</button></div>` : ''}</div>`; }).join('');
  el.innerHTML = h + '</div>';
  el.querySelectorAll('[data-aqj]').forEach(b => b.onclick = () => aqjPickTank(AQ_CLIENTS.find(c => c.id === b.dataset.aqj)));
  if ($('aqjGo')) $('aqjGo').onclick = () => { const i = A.tanks.indexOf(tk); if (i >= 0) A.cur = i; S.zone = 'aq'; show('vAqua'); };
  if ($('aqjDrop')) $('aqjDrop').onclick = () => { P.job = null; P.rep = Math.max(0, P.rep - 3); addLog('세팅 의뢰를 포기했긔 (수족관 평판 −3)'); save(); renderShop(); };
  el.querySelectorAll('[data-care]').forEach(b => b.onclick = () => { const c = P.care[+b.dataset.care]; if (!c || dayOf() < c.next) return; addCoins(c.pay, 'aq_sale'); c.next = dayOf() + c.every; c.visits = (c.visits || 0) + 1; addLog(`${c.n} 정기 관리 다녀왔긔 +${c.pay}코인`); toast(`${c.n} 관리 완료 · +${c.pay}코인`); save(); renderShop(); renderTop(); });
}
function aqjPickTank(C){
  const A = aqInit(), ok = A.tanks.filter(t => C.size.includes(t.size));
  modal(`<h2>${C.n}</h2><p>"${C.line}"</p><p class="sub" style="margin:0">${C.size.map(s=>uiChip(TANKS[s].n)).join('')}<br>납품 시 물고기·수초도 함께 보내긔.</p>
    <div class="slot-list">${ok.length ? ok.map(t => `<button data-wt="${t.id}"><b>${t.name}</b><small>${TANKS[t.size].n} · 물고기 ${fishCount(t)}마리 · ${t.cycled ? '물잡이 끝' : '물잡이 전'}</small></button>`).join('') : '<p class="sub">맞는 크기의 어항이 없긔</p>'}</div><button id="mClose">닫기</button>`);
  document.querySelectorAll('[data-wt]').forEach(b => b.onclick = () => { const P = aqPro(); P.job = {id:C.id, tk:b.dataset.wt, due:dayOf() + C.days, at:dayOf()}; addLog(`「${C.n}」 세팅 의뢰를 맡았긔 (예산 ${C.budget}, ${C.days}일)`); save(); closeModal(); renderShop(); toast('의뢰를 맡았긔! 어항 화면에서 조건을 확인하시긔'); });
}
function aqjDeliver(){
  const P = aqPro(), J = P.job, tk = workTank(), A = aqInit(); if (!J || !tk) return; const C = AQ_CLIENTS.find(c => c.id === J.id);
  const reqs = C.req.map(r => [reqLabel(r), reqOK(r, tk)]), pass = reqs.every(r => r[1]), cost = tankCost(tk), over = cost > C.budget, eco = tankEco(tk), sc = aqScore(tk).score;
  const mult = pass ? (1 + (sc >= 90 ? .2 : sc >= 70 ? .1 : 0)) : .5, pay = Math.round(C.budget * mult), rep = pass ? (over ? 2 : 6 + (sc >= 70 ? 4 : 0)) : -3;
  addCoins(pay, 'aq_sale'); P.rep = Math.max(0, P.rep + rep); P.done++; P.job = null; bump('aqjob');
  A.tanks.splice(A.tanks.indexOf(tk), 1); A.cur = Math.max(0, Math.min(A.cur, A.tanks.length - 1));
  let extra = '';
  if (pass && sc >= 70 && !over && P.care.length < 4){ const c = {n:C.n, pay:Math.round(C.budget * .05), every:3, next:dayOf() + 3}; P.care.push(c); extra += `<p>「${C.n}」에서 정기 관리를 맡겨 왔긔! ${c.every}일마다 ${c.pay}코인</p>`; }
  if (eco.length){ P.comp.push({n:C.n, day:dayOf() + 2, refund:Math.round(C.budget * .2), why:eco[0]}); extra += `<p class="sub">⚠ ${eco.join(', ')} — 이대로면 며칠 뒤 연락이 올 수도 있긔</p>`; }
  addLog(`「${C.n}」 납품! ${pay}코인 · 수족관 평판 ${rep >= 0 ? '+' : ''}${rep}`);
  modal(`<h2>납품 완료 · ${C.n}</h2>${reqs.map(([l, o]) => `<div class="d">${o ? '✓' : '✗'} ${l}</div>`).join('')}<p>원가 ${cost} / 예산 ${C.budget}${over ? ' · <b style="color:var(--bad)">예산 초과!</b>' : ` · 남긴 돈 ${C.budget - cost}`} · 레이아웃 ${sc}점</p><p><b>${pay}코인</b> · 수족관 평판 ${rep >= 0 ? '+' : ''}${rep}${pass ? '' : ' (조건을 못 맞춰서 절반만 받았긔)'}</p>${extra}<button id="mClose" class="hi">확인</button>`);
  save(); renderAll();
}
function tankAppraise(tk){ const c = tankCost(tk), sc = aqScore(tk).score; return Math.round(c * .55 + c * .25 * sc / 100 + (tk.cycled ? 20 : 0)); }
function tankSell(tk){ const A = aqInit(), v = tankAppraise(tk);
  modal(`<h2>${tk.name} 통째로 팔기</h2><p>원가 ${tankCost(tk)}코인 · 레이아웃 ${aqScore(tk).score}점${tk.cycled ? ' · 물잡이 끝' : ''}</p><p>감정가 <b>${v}코인</b></p><p class="sub">안의 물고기·수초·장비까지 모두 함께 넘어가긔. 되돌릴 수 없긔.</p><div class="row"><button id="tsOk" class="hi">${v}코인에 팔기</button><button id="mClose">취소</button></div>`);
  $('tsOk').onclick = () => { const i = A.tanks.indexOf(tk); if (i < 0) return; A.tanks.splice(i, 1); A.cur = Math.max(0, Math.min(A.cur, A.tanks.length - 1)); addCoins(v, 'aq_sale'); aqPro().rep += 1; bump('tanksold'); addLog(`${tk.name}을(를) 통째로 ${v}코인에 팔았긔`); save(); closeModal(); renderAll(); if (!A.tanks.length) show('vRoom'); };
}
/* 어항 화면: 작업 수조면 조건 체크리스트 + 납품, 아니면 통째로 팔기 */
const _raJob = renderAqua;
renderAqua = function(){ const r = _raJob.apply(this, arguments); const A = aqInit(), tk = A.tanks[A.cur], host = document.querySelector('#aqMain .aqL'); if (!tk || !host) return r;
  let box = $('aqJobBox'); if (!box){ box = document.createElement('div'); box.id = 'aqJobBox'; host.querySelector('.aqhd').after(box); }
  const P = aqPro(), J = P.job;
  if (J && J.tk === tk.id){ const C = AQ_CLIENTS.find(c => c.id === J.id), cost = tankCost(tk);
    box.className = 'ib aqjob'; box.innerHTML = `<div class="t"><b>작업 수조 · ${C.n}</b><span class="sub">${Math.max(0, J.due - dayOf())}일 남음</span></div>${C.req.map(rq => `<div class="d">${reqOK(rq, tk) ? '✓' : '□'} ${reqLabel(rq)}</div>`).join('')}<div class="d">${cost <= C.budget ? '✓' : '✗'} 원가 ${cost} / 예산 ${C.budget}</div><div class="bt"><button id="aqjDeliver" class="hi">납품하기</button></div>`;
    $('aqjDeliver').onclick = () => { const miss = C.req.filter(rq => !reqOK(rq, tk)).length; if (miss && !confirmLike(`조건 ${miss}개를 못 맞췄긔. 그래도 납품하면 절반만 받긔`)) return; aqjDeliver(); };
  } else { box.className = 'aqsell'; box.innerHTML = `<button id="aqSellTk">통째로 팔기 · 감정가 ${tankAppraise(tk)}코인</button>`; $('aqSellTk').onclick = () => tankSell(tk); }
  return r; };
let confirmArm = '';
function confirmLike(msg){ if (confirmArm === msg){ confirmArm = ''; return true; } confirmArm = msg; toast(msg + ' · 한 번 더 누르면 납품하긔'); setTimeout(() => { if (confirmArm === msg) confirmArm = ''; }, 4000); return false; }
/* 강변 수족관 탭에 「세팅 의뢰」 */
const _tabsAq = storeTabs;
storeTabs = function(){ const t = _tabsAq(); if (storeKey === 'aq1'){ const i = t.findIndex(x => x[0] === 'hotel'); t.splice(i < 0 ? t.length : i, 0, ['aqjob', '세팅 의뢰']); } return t; };
const _shopAq = renderShop;
renderShop = function(){ if (shopSeg !== 'aqjob') return _shopAq(); shopSeg = _tabsAq()[0][0]; _shopAq(); shopSeg = 'aqjob';
  $('shopSeg').querySelectorAll('button').forEach(b => b.classList.toggle('sel', b.dataset.s === 'aqjob')); $('shopHead').hidden = true; renderAqJobs($('shopG')); };
/* 하루마다: 기한 지난 의뢰, 항의 전화, 오래 안 간 관리 계약 */
const _dayAq = dayTick;
dayTick = function(){ const r = _dayAq.apply(this, arguments); const P = aqPro(), d = dayOf();
  if (P.job && d > P.job.due){ const C = AQ_CLIENTS.find(c => c.id === P.job.id); P.job = null; P.rep = Math.max(0, P.rep - 5); addLog(`「${C.n}」 의뢰 기한을 넘겼긔… 취소됐긔 (수족관 평판 −5)`); }
  P.comp = P.comp.filter(c => { if (d < c.day) return true; P.rep = Math.max(0, P.rep - 5); const f = Math.min(S.coins, c.refund); if (f) spendCoins(f, 'aq_sale'); addLog(`「${c.n}」에서 항의 전화가 왔긔: ${c.why}. 환불 ${f}코인 · 수족관 평판 −5`); return false; });
  P.care = P.care.filter(c => { if (d > c.next + 3){ addLog(`「${c.n}」 정기 관리를 너무 오래 안 가서 계약이 끊겼긔`); return false; } return true; });
  return r; };

/* ===== 수족관 박람회: 계절마다 9일·23일. 이날 어항을 박람회 부스에서 팔면 감정가의 1.3배 + 레이아웃 90점 이상이면 상금 ===== */
const AQ_EXPO_DAYS = [9, 23];
function isAqExpo(day){ return AQ_EXPO_DAYS.includes(gameCal(day).d); }
const _appraise = tankAppraise;
tankAppraise = function(tk){ const v = _appraise(tk); return isAqExpo() ? Math.round(v * 1.3) : v; };
const _sell = tankSell;
tankSell = function(tk){ _sell(tk); if (!isAqExpo()) return; const h = document.querySelector('#mbox h2'); if (h) h.textContent = `아쿠아 박람회 · ${tk.name} 출품`;
  const ok = $('tsOk'); if (!ok) return; const sc = aqScore(tk).score, prize = sc >= 90 ? 100 : 0;
  ok.insertAdjacentHTML('beforebegin', `<p class="sub">박람회 날이라 감정가 1.3배긔!${prize ? ' 레이아웃 90점 이상이라 「베스트 레이아웃 상」 100코인도 받긔' : ''}</p>`);
  const run = ok.onclick; ok.onclick = () => { run(); if (prize) addCoins(prize, 'aq_sale'); toast(pick(['구경꾼들이 사진을 찍어 갔긔!', '수집가가 바로 사 갔긔!', '부스 앞에 줄이 섰긔!'])); }; };
const _raExpo = renderAqua;
renderAqua = function(){ const r = _raExpo.apply(this, arguments); const b = $('aqSellTk'); if (b && isAqExpo()){ b.textContent = `박람회에서 팔기 · ${tankAppraise(aqInit().tanks[aqInit().cur])}코인`; b.classList.add('hi'); } return r; };

/* ===== 달력: 위쪽 날짜를 누르면 이번 계절 28일이 보이긔 ===== */
function calEvents(day){ const c = gameCal(day), out = [], V = vnState(), P = aqPro();
  FESTS.forEach(f => { if (f.s === c.s && f.d === c.d) out.push(['🎆', f.n]); });
  if (expoToday(day)) out.push(['🏆','파충류 박람회 · 보관함 판매대에서 출품하긔']);
  if (isAqExpo(day)) out.push(['🐠', '아쿠아 박람회 · 어항을 비싸게 팔 수 있긔']);
  VN_KEYS.forEach(k => { const N = NPC[k]; if (N.bday && N.bday[0] === c.s && N.bday[1] === c.d) out.push(['🎂', `${N.name} 생일`]); });
  V.dates.forEach(d => { if (d.day === day) out.push(['💌', `${NPC[d.key].name}와 약속 ${d.h}시`]); });
  if (P.job && P.job.due === day){ const C = AQ_CLIENTS.find(x => x.id === P.job.id); out.push(['📦', `「${C.n}」 납품 마감`]); }
  P.care.forEach(x => { if (x.next === day) out.push(['🧽', `${x.n} 정기 관리`]); });
  if (c.d % 7 === 0) out.push(['🏆', '주간 레이아웃 콘테스트 마감']);
  return out; }
function openCalendar(off = 0){
  const today = dayOf(), c0 = gameCal(today), base = today - (c0.d - 1) + off * 28, c = gameCal(base);
  const cells = Array.from({length:28}, (_, i) => { const d = base + i, ev = calEvents(d); return `<button class="cal-d${d === today ? ' today' : ''}${d < today ? ' past' : ''}" data-cd="${d}"><b>${i + 1}</b><span>${ev.map(e => e[0]).join('')}</span></button>`; }).join('');
  modal(`<h2>게임 ${c.y + 1}년차 ${SEASONS[c.s]}</h2><p class="sub" style="margin:0 0 6px">게임 달력이긔 (게임 하루 = 현실 24분). 장날·떠돌이 상인·가게 입고는 현실 날짜 기준이라 여기 없긔</p><div class="cal-nav"><button id="calP">‹ 이전 계절</button><button id="calN">다음 계절 ›</button></div><div class="cal-w">${WEEK.map(w => `<span>${w}</span>`).join('')}</div><div class="cal-g">${cells}</div><div id="calInfo" class="sub">날짜를 누르면 그날 일정이 보이긔</div><button id="mClose">닫기</button>`);
  $('calP').onclick = () => openCalendar(off - 1); $('calN').onclick = () => openCalendar(off + 1);
  document.querySelectorAll('[data-cd]').forEach(b => b.onclick = () => { const d = +b.dataset.cd, ev = calEvents(d); $('calInfo').innerHTML = `<b>${calTxt(d)}</b><br>` + (ev.length ? ev.map(e => `${e[0]} ${e[1]}`).join('<br>') : '일정 없음'); });
}
$('cClock').style.cursor = 'pointer'; $('cClock').title = '달력'; $('cClock').onclick = () => openCalendar(0);
