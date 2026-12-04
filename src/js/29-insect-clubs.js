/* ===== 곤충 배틀 확장: 기술 슬롯 · 동호회 8곳(완장) · 3:3 팀전 · 짝 구하기 · 한카이 이벤트 =====
   - 기술: 종마다 고유 3개(타입기·타입 보조기·필살기) + 공용 3개(기습·껍질 굳히기·숨 고르기) 중 3개를 슬롯에 넣고 싸우긔.
     슬롯 기술을 다 쓰면 기본기 몸통치기는 언제나 쓸 수 있긔.
   - 대회 단계는 완장이 있어야 나갈 수 있긔: 구 대회 2개 · 전국 4개 · 세계 8개 */
Object.assign(MOVES, {
  charge:{n:'돌진', power:1.25, pp:2, desc:'위력 125 · 2회'},
  grip:{n:'물고 버티기', power:.8, pp:3, bleed:true, desc:'위력 80 · 조이기 2턴'},
  feint:{n:'허초', power:.65, priority:1, pp:3, weaken:true, desc:'위력 65 · 선제 · 상대 공격 하락'},
  spray:{n:'위협 분사', power:.5, pp:3, weaken:true, desc:'위력 50 · 상대 공격 하락'},
  roll:{n:'몸 말기', power:.5, pp:2, guardUp:true, heal:.2, desc:'위력 50 · 방어 상승 · 체력 20% 회복'},
});
const TYPE2 = {horn:'charge', jaw:'grip', blade:'feint', sting:'spray', venom:'spray', guard:'roll'};
function skillPool(spId){ const t = FTYPE[spId]; return [TYPE_MOVE[t] || 'crush', TYPE2[t] || 'charge', 'skill', 'quick', 'brace', 'mend']; }
function slotsOf(p){ const pool = skillPool(p.sp), s = (p.slots || []).filter(k => pool.includes(k)).slice(0, 3); return s.length === 3 ? s : [pool[0], 'skill', 'quick']; }
moveSet = function(u){ return ['basic', ...slotsOf(u.p)]; };
const oUsable = usable;
usable = function(u, k){ if (BAT && BAT.rule === 'wet' && MOVES[k] && MOVES[k].priority) return false; return oUsable(u, k); };

function openSlots(p){
  const pool = skillPool(p.sp); let sel = slotsOf(p).slice();
  const draw = () => {
    modal(`<h2>${p.name} 기술 슬롯</h2><p class="sub" style="margin:0">6개 중 3개를 골라 넣으시긔. 실전에서는 이 3개 + 기본기 몸통치기만 쓸 수 있긔.</p>
      <div class="slot-list">${pool.map((k, i) => { const m = MOVES[k], on = sel.includes(k); return `<button data-sk="${k}" class="${on ? 'sel' : ''}"><b>${k === 'skill' ? fStats(p).skill : m.n}</b><small>${i < 3 ? '고유' : '공용'} · ${k === 'skill' ? ((SKILLFX[p.sp] || {}).d || '필살 게이지 3 소모') : m.desc}</small></button>`; }).join('')}</div>
      <p class="sub" id="slotN">${sel.length}/3</p><div class="row"><button class="hi" id="slotOk" ${sel.length === 3 ? '' : 'disabled'}>저장</button><button id="slotX">취소</button></div>`);
    document.querySelectorAll('[data-sk]').forEach(b => b.onclick = () => { const k = b.dataset.sk; if (sel.includes(k)) sel = sel.filter(x => x !== k); else if (sel.length < 3) sel.push(k); else { toast('슬롯은 3칸이긔. 하나를 먼저 빼시긔'); return; } draw(); });
    $('slotOk').onclick = () => { p.slots = sel.slice(); save(); toast('기술 슬롯을 바꿨긔'); openArena(p); };
    $('slotX').onclick = () => openArena(p);
  };
  draw();
}

/* 동호회 8곳: 순서대로 도전, 이기면 완장 */
const CLUBS = [
  {n:'동네 풍뎅이 동호회', leader:'풍뎅이 할아버지', team:['kabuto'], mult:.8, d:'규칙 없음 · 1:1', pre:'허허, 젊은 사람이 왔구먼. 한 판 해 보세.', lose:'좋은 뿔이야. 완장 받아 가게.', win:'아직 힘이 부족해. 젤리 좀 더 먹이고 오게.'},
  {n:'사슴벌레 연구회', leader:'대학원생 서진', team:['stag'], mult:.9, d:'1:1 · 상대는 큰턱 타입 (뿔 타입이 유리)', pre:'데이터로는 제가 이길 확률이 63%예요.', lose:'…표본을 다시 모아야겠네요. 완장 드릴게요.', win:'역시 큰턱이죠. 다음엔 상성을 보고 오세요.'},
  {n:'갑옷곤충 클럽', leader:'철갑 수집가 문씨', team:['darkling'], mult:1, rule:'armor', d:'1:1 · 상대가 방어 +1로 시작', pre:'우리 애 껍질은 안 뚫려.', lose:'뚫렸네… 인정이다. 완장 가져가.', win:'단단함이 곧 힘이지. 방어 깎는 기술을 챙겨 와.'},
  {n:'젖은 나무 동호회', leader:'계곡 캠핑족 은비', team:['mantis'], mult:1.05, rule:'wet', d:'1:1 · 젖은 나무 위: 모두 속도 −30%, 선제기 금지', pre:'여긴 미끄러워요. 서두르면 넘어져요!', lose:'와, 미끄러운데도 잘 버텼네요! 완장이요!', win:'젖은 나무에선 빠른 게 다가 아니에요~'},
  {n:'독충 애호회', leader:'독충 마니아 류', team:['scorp'], mult:1.12, rule:'toxic', d:'1:1 · 시작부터 서로 중독 2턴', pre:'독은 기다리는 자의 무기지.', lose:'해독제는 필요 없겠군. 완장이다.', win:'회복 기술을 챙겨. 독은 오래 가거든.'},
  {n:'곤충 카페 「숲」 동호회', leader:'카페 사장 노을', team:['stag', 'kabuto', 'roach'], mult:1.18, rule:'team', d:'3:3 팀전 · 한 마리가 쓰러지면 다음 친구가 나와요', pre:'오늘은 세 마리씩 붙어 볼까요? 커피는 서비스예요.', lose:'팀워크가 좋네요! 완장이랑 쿠키 챙겨 가세요.', win:'세 마리 고루 키워야 해요. 한 마리만 세면 금방 밀려요.'},
  {n:'야행성 동호회', leader:'올빼미 회장 강', team:['ghost'], mult:1.3, rule:'night', d:'1:1 · 밤 경기: 둘 다 필살 게이지 2칸으로 시작', pre:'밤엔 필살기가 빨리 차지. 첫 수가 중요해.', lose:'…해가 뜨겠군. 완장, 받아.', win:'밤엔 선수를 잡는 쪽이 이겨.'},
  {n:'원정 채집 동호회', leader:'탐험가 미하', team:['giraffa', 'caucasus', 'herc'], mult:1.42, rule:'team', d:'3:3 팀전 · 상대가 해외 희귀종', pre:'정글에서 데려온 애들이야. 각오해!', lose:'대단해. 너라면 원정 가도 되겠어. 마지막 완장이야!', win:'원정에서 강한 혈통을 데려와 봐. 판이 달라질 거야.'},
];
const BAND_REQ = [0, 2, 4, 8];
function club(){ S.club ||= {bands:0, win:{}}; S.club.win ||= {}; return S.club; }
const HK_EV = {
  2:['한카이와 마주침', '"완장 두 개? 동호회 돌고 있구나. …난 열 살 때 다 돌았어." 한카이가 괜히 먼 산을 봤긔.'],
  4:['젖은 나무 위의 한카이', '"은비 누나 동호회 미끄럽지? 나도 처음엔 거기서 세 번 졌어. 비밀이다." 한카이가 기습 대신 버티는 법을 슬쩍 알려 줬긔.'],
  6:['카페 「숲」에서', '"팀전은 한 마리 에이스로 안 돼. 내 아틀라스도 거기서 혼자 지고 울었어… 아니, 내가 운 게 아니라." 한카이가 커피를 들이켰긔.'],
  8:['여덟 번째 완장', '"다 모았네. 이제 세계 대회에서 보자. 거기선 진짜 안 봐줘." 한카이가 처음으로 먼저 손을 내밀었긔.'],
};

function clubBox(p){
  const C = club(), i = Math.min(7, C.bands), K = CLUBS[i], done = C.bands >= 8;
  const box = document.createElement('div'); box.className = 'ib club-box';
  box.innerHTML = `<div class="t"><b>동호회 완장 ${C.bands}/8</b><span class="sub">구 대회 2개 · 전국 4개 · 세계 8개 필요</span></div>
    <div class="bands">${CLUBS.map((c, j) => `<span class="${j < C.bands ? 'got' : j === C.bands ? 'next' : ''}" title="${c.n}">${j + 1}</span>`).join('')}</div>
    ${done ? '<div class="d">모든 동호회 완장을 모았긔! 연습 경기로 다시 붙을 수 있긔</div>' : `<div class="d"><b>${K.n}</b> · 회장 ${K.leader}<br>${K.d}</div>`}`;
  const bt = document.createElement('div'); bt.className = 'bt';
  const b = document.createElement('button'); b.className = 'hi'; b.textContent = done ? '연습 경기 (8번 동호회)' : `${K.leader}에게 도전`; b.onclick = () => clubEnter(p, i, done); bt.appendChild(b);
  const sl = document.createElement('button'); sl.textContent = '기술 슬롯'; sl.onclick = () => openSlots(p); bt.appendChild(sl);
  const mt = document.createElement('button'); mt.textContent = '짝 구하기 의뢰'; mt.onclick = () => openMateRent(p); bt.appendChild(mt);
  box.appendChild(bt); return box;
}
const oOpenArena = openArena;
openArena = function(p){ oOpenArena(p); const L = $('tierL'); if (!L) return; L.prepend(clubBox(p));
  const a = arena(), bands = club().bands;
  [...L.children].filter(x => !x.classList.contains('club-box')).slice(0, 4).forEach((box, i) => { if (i === a.tier && bands < BAND_REQ[i]){ const d = document.createElement('div'); d.className = 'd'; d.style.color = 'var(--warn)'; d.textContent = `완장 ${BAND_REQ[i]}개가 있어야 도전할 수 있긔 (지금 ${bands}개)`; box.appendChild(d); box.querySelectorAll('button.hi').forEach(b => b.disabled = true); } });
};
const oStartBattle = startBattle;
startBattle = function(p, ti, practice){ const a = arena(); if (!practice && ti < 4 && ti === a.tier && club().bands < BAND_REQ[ti]){ toast(`${TIERS[ti].n}은 완장 ${BAND_REQ[ti]}개가 있어야 나갈 수 있긔`); return; } return oStartBattle(p, ti, practice); };

function fitOK(q){ return canFight(q) && !boarded(q) && !q.sick && q.health >= 40 && !(q.molt && q.molt.ph !== 'done'); }
function clubEnter(p, i, practice){
  const a = arena(); if (a.n >= 5){ toast('오늘 배틀은 다 했긔 (실제 하루 5판, 자정에 초기화)'); return; }
  if (!fitOK(p)){ toast('지금 컨디션으로는 못 나가긔'); return; }
  if (CLUBS[i].rule !== 'team') return startClub([p], i, practice);
  const cand = S.pets.filter(fitOK); if (cand.length < 3){ toast('3:3 팀전은 싸울 수 있는 성충이 3마리 있어야 하긔'); return; }
  let sel = [p.id];
  const draw = () => { modal(`<h2>팀 고르기 (3마리)</h2><p class="sub" style="margin:0">먼저 고른 순서대로 나가긔. 한 마리가 쓰러지면 다음 친구가 나와긔.</p><div class="slot-list">${cand.map(q => `<button data-tm="${q.id}" class="${sel.includes(q.id) ? 'sel' : ''}"><b>${sel.includes(q.id) ? (sel.indexOf(q.id) + 1) + '. ' : ''}${q.name}</b><small>${SPI[q.sp].n} · ${TNAME[FTYPE[q.sp]]} · Lv.${fStats(q).level}</small></button>`).join('')}</div><div class="row"><button class="hi" id="tmGo" ${sel.length === 3 ? '' : 'disabled'}>출전 (${sel.length}/3)</button><button id="tmX">취소</button></div>`);
    document.querySelectorAll('[data-tm]').forEach(b => b.onclick = () => { const id = b.dataset.tm; if (sel.includes(id)) sel = sel.filter(x => x !== id); else if (sel.length < 3) sel.push(id); draw(); });
    $('tmGo').onclick = () => startClub(sel.map(id => S.pets.find(q => q.id === id)), i, practice); $('tmX').onclick = () => openArena(p); };
  draw();
}
function startClub(team, i, practice){
  const a = arena(), K = CLUBS[i]; if (a.n >= 5) return; a.n++; save();
  const mk = (sp, j) => { const pool = skillPool(sp); return {sp, morph:0, stage:2, sex:'M', health:100, mood:80, bxp:4 + i * 5, pers:{trait:'활발함'}, name:`${K.leader}의 ${SPI[sp].n.split(' ').pop()}`, bgenes:{hp:4 + i * .6, atk:4 + i * .6, def:4 + i * .5, spd:4 + i * .5}, slots:[pool[0], 'skill', j % 2 ? 'mend' : pool[1]]}; };
  const meTeam = team.map(q => fighter(q, fStats(q))), enTeam = K.team.map((sp, j) => { const ep = mk(sp, j); return fighter(ep, fStats(ep, K.mult)); });
  BAT = {ti:0, club:i, rule:K.rule || null, practice, boss:false, rival:false, meTeam, enTeam, mi:0, ei:0, me:meTeam[0], en:enTeam[0], round:0, anim:null, over:false, lock:false};
  if (K.rule === 'armor') enTeam.forEach(u => u.armor = 1);
  if (K.rule === 'toxic') [...meTeam, ...enTeam].forEach(u => u.toxin = 2);
  if (K.rule === 'night') [...meTeam, ...enTeam].forEach(u => u.g = 2);
  if (K.rule === 'wet') [...meTeam, ...enTeam].forEach(u => u.st.spd *= .7);
  const side = (id, label, sp) => `<section class="fighter-card ${id}"><header>${label}<span id="${id}Type">${TNAME[FTYPE[sp]]}</span></header><strong id="${id}Name"></strong><div class="fighter-hp">HP <b id="b${id}Hp"></b></div><div class="hpb"><i id="b${id}Bar"></i></div><div class="charge" id="b${id}G"></div></section>`;
  modal(`<div class="bat duel"><div class="duel-heading"><strong>${K.n}</strong><span id="clubTeam">${practice ? '연습 경기' : '완장전'}${K.rule === 'team' ? ' · 팀전' : ''}</span></div><div class="ib"><p style="margin:0"><b>${K.leader}</b> ${K.pre}</p></div><div class="duel-pair">${side('Me', '내 곤충', BAT.me.p.sp)}${side('En', '상대 곤충', BAT.en.p.sp)}</div>
    <div class="duel-stage"><canvas id="bCv" width="128" height="72" aria-label="곤충 경기장"></canvas><span>${K.d.split(' · ').slice(1).join(' · ') || '규칙 없음'}</span></div>
    <div class="duel-strip"><b id="bRound"></b><span id="bHint" role="status"></span></div><div class="bmoves" id="bMoves"></div>
    <div id="bLatest" aria-live="polite" hidden></div><details class="battle-history"><summary>전체 전투 기록</summary><div class="blog" id="bLog">경기 시작</div></details></div>`);
  clubNames(); planRound(); batUI(); cancelAnimationFrame(batRaf); batLoop();
}
function clubNames(){ const B = BAT; $('MeName').textContent = B.me.p.name; $('EnName').textContent = B.en.p.name; $('MeType').textContent = TNAME[FTYPE[B.me.p.sp]]; $('EnType').textContent = TNAME[FTYPE[B.en.p.sp]];
  if (B.meTeam.length > 1) $('clubTeam').textContent = `팀전 · 내 ${B.mi + 1}/${B.meTeam.length} · 상대 ${B.ei + 1}/${B.enTeam.length}`; }
const oFinish = finishBattle;
finishBattle = function(win){
  if (!BAT || BAT.club == null) return oFinish(win);
  const B = BAT; if (B.over) return;
  if (!win && B.mi < B.meTeam.length - 1){ B.mi++; B.me = B.meTeam[B.mi]; battleLine(`${B.me.p.name} 출전!`); clubNames(); planRound(); batUI(); return; }
  if (win && B.ei < B.enTeam.length - 1){ B.ei++; B.en = B.enTeam[B.ei]; battleLine(`상대 ${B.en.p.name} 출전!`); clubNames(); planRound(); batUI(); return; }
  B.over = true; projectProgress('battle');
  const K = CLUBS[B.club], C = club(), first = !B.practice && B.club === C.bands; let msg;
  if (win){ const prize = B.practice ? 20 : 40 + B.club * 25; addCoins(prize, 'battle'); B.meTeam.forEach(u => { u.p.bw = (u.p.bw || 0) + 1; u.p.bxp = (u.p.bxp || 0) + (first ? 3 : 1); u.p.mood = clamp(u.p.mood + 6); });
    msg = `승리!! ${prize}코인`;
    if (first){ C.bands++; C.win[B.club] = dayOf(); S.inv.jelly = (S.inv.jelly || 0) + 3; msg += ` · 「${K.n}」 완장 획득! (${C.bands}/8) · 곤충젤리 3개`; addLog(`「${K.n}」 완장을 받았긔! (${C.bands}/8)`);
      const ev = HK_EV[C.bands]; if (ev){ S.hkEv ||= {}; if (!S.hkEv[C.bands]){ S.hkEv[C.bands] = 1; setTimeout(() => toast(`한카이 이야기 「${ev[0]}」`), 900); B.hkPending = C.bands; } } }
    battleLine(`${K.leader}: ${K.lose}`); addLog(`${K.n} 승리! +${prize}코인`);
  } else { const u = B.me; u.p.bl = (u.p.bl || 0) + 1; u.p.bxp = (u.p.bxp || 0) + .3; u.p.mood = clamp(u.p.mood - 10); u.p.health = clamp(u.p.health - 6);
    msg = '졌긔… 기분이랑 건강이 조금 깎였긔'; battleLine(`${K.leader}: ${K.win}`); addLog(`${K.n} 패배…`); }
  battleLine(msg); $('bHint').textContent = win ? '승리' : '패배'; save(); renderTop(); batUI();
  if (B.hkPending){ const bt = document.createElement('button'); bt.className = 'hi'; bt.textContent = '한카이 이야기 보기'; bt.onclick = () => { const ev = HK_EV[B.hkPending], p = B.me.p; cancelAnimationFrame(batRaf); BAT = null; modal(`<h2>${ev[0]}</h2>${rivalBox(ev[1], 4)}<button id="hkBack" class="hi">아레나로</button>`); $('hkBack').onclick = () => openArena(p); }; $('bMoves').prepend(bt); }
};

/* 짝 구하기: 다른 브리더가 배틀 DNA 좋은 개체를 빌려 가고, 돌려줄 때 사례하긔. 현실 6시간마다 의뢰가 바뀌긔 */
const MATE_CLIENTS = ['장수풍뎅이 브리더 오씨', '사슴벌레 농장 「참나무」', '곤충 카페 「숲」 노을', '중학생 브리더 준호', '원정 채집 동호회 미하'];
function mateReqs(){ const slot = stockSlot(), ids = Object.keys(FIGHT).filter(id => SPI[id]);
  return [0, 1, 2].map(j => { const sp = ids[Math.floor(hash(slot, j, 91) * ids.length)], need = 18 + Math.floor(hash(slot, j, 92) * 10);
    return {id:slot + '-' + j, sp, sex:hash(slot, j, 93) < .6 ? 'M' : 'F', need, days:2 + Math.floor(hash(slot, j, 94) * 3), reward:30 + need * 3, client:MATE_CLIENTS[Math.floor(hash(slot, j, 95) * MATE_CLIENTS.length)]}; }); }
function geneSum(p){ const g = battleGenes(p); return BATTLE_GENES.reduce((t, k) => t + g[k], 0); }
function openMateRent(p0, from){
  const done = S.mateDone || [];
  modal(`<h2>짝 구하기 의뢰</h2><p class="sub" style="margin:0">다른 브리더가 짝짓기용으로 개체를 빌려 가긔. 빌려준 동안은 배틀·돌봄에서 빠지고, 돌아오면 사례를 받긔. 배틀 DNA 합이 높을수록 좋은 의뢰를 받을 수 있긔. 의뢰는 현실 6시간마다 바뀌긔.</p>
    ${mateReqs().map(r => { const own = S.pets.filter(q => q.sp === r.sp && q.sex === r.sex && q.stage === 2 && !boarded(q) && geneSum(q) >= r.need), took = done.includes(r.id);
      return `<div class="ib"><div class="t"><b>${r.client}</b><span class="sub">${r.reward}코인 · ${r.days}일</span></div><div class="d">${SPI[r.sp].n} ${r.sex === 'M' ? '수컷' : '암컷'} · 배틀 DNA 합 ${r.need} 이상</div><div class="bt">${took ? '<span class="sub">이미 맡겼긔</span>' : own.length ? own.map(q => `<button data-mt="${r.id}" data-q="${q.id}">${q.name} (DNA ${geneSum(q)}) 빌려주기</button>`).join('') : '<span class="sub">조건에 맞는 개체가 없긔</span>'}</div></div>`; }).join('')}
    <button id="mateBack">${from === 'mate' ? '뒤로' : '아레나로'}</button>`);
  document.querySelectorAll('[data-mt]').forEach(b => b.onclick = () => { const r = mateReqs().find(x => x.id === b.dataset.mt), q = S.pets.find(x => x.id === b.dataset.q); if (!r || !q || boarded(q)) return;
    q.hotel = {shop:'mate', name:`${r.client} 댁(짝짓기 대여)`, special:false, nextService:S.gh + 6, until:S.gh + 24 * r.days, mate:{reward:r.reward, client:r.client}};
    S.mateDone = [...(S.mateDone || []), r.id].slice(-12); addLog(`${q.name}을(를) ${r.client}에게 ${r.days}일 빌려줬긔`); save(); toast('빌려줬긔! 며칠 뒤 돌아오긔'); openMateRent(p0, from); });
  $('mateBack').onclick = () => from === 'mate' ? mateChoice(p0) : openArena(p0);
}
const oCheckout = checkoutHotel;
checkoutHotel = function(t){ const m = t.hotel && t.hotel.mate; oCheckout(t);
  if (m){ addCoins(m.reward, 'battle'); S.rep ||= {xp:0}; S.rep.xp += 4; S.drillVouchers ||= {}; S.drillVouchers.atk = (S.drillVouchers.atk || 0) + 1; bump('mate');
    addLog(`${t.name}이(가) 돌아왔긔! ${m.client}가 사례로 ${m.reward}코인과 훈련 무료권을 줬긔 (평판 +4)`); } };
