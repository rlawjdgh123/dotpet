/* ================= 엑셀 위장 모드 ================= */
let XL = false, xlSel = null;
const realTitle = document.title;
function setXL(on){
  XL = on; document.body.classList.toggle('xl', on); $('xl').hidden = !on;
  document.title = on ? '2026_4분기_매출분석_최종_진짜최종.xlsx - Excel' : realTitle;
  if (on){ closeModal(); renderXL(); }
}
$('bXL').onclick = () => setXL(true);
$('xlBack').onclick = () => setXL(false);
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !(e.target.closest && e.target.closest('input'))) setXL(!XL); });
function stat(p){ const sp = SPI[p.sp]; const st = []; if (p.sick) st.push('불량'); if (p.food < 30) st.push('재고부족'); if (!sp.aq && p.water < 30) st.push('수분부족'); if (p.clean < 30) st.push('정리필요'); if (p.shed > 0 || p.molt) st.push('점검중'); if (p.gravid) st.push('입고예정'); if (!awake(sp)) st.push('휴무'); return st.join(', ') || '정상'; }
/* 한 번에 돌보기: 사람이 누르면(전체 관리) 또는 도우미가 몇 시간마다 */
/* 브리더 평판 & 단골 주문 */
const REPL = [[0, '동네 손님'], [100, '단골 생김'], [300, '입소문'], [700, '지역 명소'], [1500, '전국구 브리더']];
const WHO = ['동네 초등학생', '파충류 유튜버', '옆 동네 샵 사장님', '대학원생', '단골 아저씨', '수집가 누나', '동물원 사육사', '처음 키워보는 직장인'];
function repLv(){ const x = (S.rep && S.rep.xp) || 0; let l = 0; REPL.forEach(([t], i) => { if (x >= t) l = i; }); return l; }
function needText(o){ const sp = SPI[o.sp]; if (o.colony) return `${sp.n} ${o.colony}마리`; return `${sp.n}${o.morph != null ? ` 「${sp.morphs[o.morph].n}」` : ''}${o.sex ? (o.sex === 'M' ? ' 수컷' : ' 암컷') : ''} · ${['새끼도 OK', '아성체 이상', '성체'][o.stage]}`; }
function makeOrder(){
  const lv = repLv(), pool = SP.filter(sp => sp.rar <= Math.min(4, 1 + lv) && sp.morphs.length);
  const seen = pool.filter(sp => S.dex[sp.id]); const sp = (seen.length && rnd() < .7) ? pick(seen) : pick(pool);
  const o = {id:'o' + Math.floor(S.gh) + Math.floor(rnd() * 9999), sp:sp.id, who:pick(WHO), exp:S.gh + 72};
  if (sp.colony){ o.colony = 20 + 5 * Math.floor(rnd() * 5); o.reward = Math.round(sp.price * .12 * o.colony / 10 * 1.6 * (1 + lv * .1)); }
  else {
    o.stage = rnd() < .4 ? 0 : rnd() < .6 ? 1 : 2;
    if (lv >= 1 && rnd() < .35){ const ms = sp.morphs.map((m, i) => i).filter(i => i > 0 && (sp.morphs[i].w > 0 || lv >= 3)); if (ms.length) o.morph = pick(ms); }
    if (sp.g !== 'iso' && !['stick', 'leafins'].includes(sp.id) && rnd() < .3) o.sex = rnd() < .5 ? 'M' : 'F';
    o.reward = Math.round(sp.price * (1.25 + .3 * o.stage + (o.morph != null ? .4 * morphValue(sp, o.morph) : 0) + (o.sex ? .1 : 0)) * (1 + lv * .1));
  }
  if (!sp.colony && lv >= 2 && rnd() < .3){ if (lv >= 3 && rnd() < .4){ o.gen = 2; o.reward = Math.round(o.reward * 1.4); } else { o.bred = 1; o.reward = Math.round(o.reward * 1.2); } }
  o.rep = 10 + sp.rar * 8 + (o.morph != null ? 15 : 0) + (o.bred ? 8 : 0) + (o.gen ? 15 : 0);
  return o;
}
function dayTick(){
  S.orders = (S.orders || []).filter(o => o.exp > S.gh);
  while (S.orders.length < 3){ let o; for (let t = 0; t < 8; t++){ o = makeOrder(); if (!S.orders.some(x => x.sp === o.sp)) break; } S.orders.push(o); }
}
function orderMatches(o){
  const out = [];
  S.pets.forEach(p => { if (p.sp !== o.sp || !canSell(p)) return; if ((o.bred || o.gen) && !(p.par && p.par.d)) return; if (o.gen && (p.gen || 1) < o.gen) return; if (o.colony){ if (p.colony >= o.colony + 10) out.push({p}); return; } if (p.stage < o.stage) return; if (o.morph != null && p.morph !== o.morph) return; if (o.sex && p.sex !== o.sex) return; out.push({p}); });
  if (!o.colony && o.stage === 0) S.nursery.forEach(n => { if (n.unopened || n.sp !== o.sp || !n.babies) return; if ((o.bred || o.gen) && !(n.par && n.par.d)) return; if (o.gen && Math.max(n.par.m.gen || 0, n.par.d.gen || 0) + 1 < o.gen) return; n.babies.forEach((bb, bi) => { if (bb.sale && (o.morph == null || bb.morph === o.morph) && (!o.sex || bb.sex === o.sex)) out.push({n, bi, b:bb}); }); });
  return out;
}
function fulfill(o, m){
  if(!S.orders.includes(o)||!(m.p?S.pets.includes(m.p)&&canSell(m.p):S.nursery.includes(m.n)&&m.n.babies[m.bi]===m.b))return;
  recordSupply(o.sp,m.p||m.b);
  const sp = SPI[o.sp];
  if (m.p){ if (o.colony) m.p.colony -= o.colony; else { const i = S.pets.indexOf(m.p); const e = encOf(m.p); if (e && e.pid === m.p.id) encFree(e); S.pets.splice(i, 1); S.cur = Math.max(0, Math.min(S.cur, S.pets.length - 1)); } }
  else { m.n.babies.splice(m.bi, 1); if (!m.n.babies.length) S.nursery.splice(S.nursery.indexOf(m.n), 1); }
  const before = repLv();
  addCoins(o.reward, 'order'); S.rep = S.rep || {xp:0}; S.rep.xp += o.rep; bump('order');
  S.orders.splice(S.orders.indexOf(o), 1);
  addLog(`${o.who}의 주문(${needText(o)}) 완료! +${o.reward}코인, 평판 +${o.rep}`);
  if (repLv() > before) toast(`브리더 평판 상승! 「${REPL[repLv()][1]}」`);
  save(); renderJob(); renderTop(); renderAll();
}
function confirmSend(o, m){
  const who = m.p ? (o.colony ? `${m.p.name} 군체에서 ${o.colony}마리` : m.p.name) : `해칭한 새끼(${SPI[o.sp].morphs[m.n.babies[m.bi].morph].n})`;
  modal(`<h2>정말 보내긔?</h2><p style="margin:0;line-height:1.6"><b>${who}</b>을(를) ${o.who}에게 <b>분양(판매)</b>하긔.<br>${o.colony ? '보낸 만큼 군체 수가 줄어들긔.' : '<span style="color:var(--bad)">한 번 보내면 다시 돌아오지 않긔.</span> 이름 붙여서 키우던 애라면 한 번 더 생각해보시긔.'}</p><p style="margin:8px 0">받는 돈: <b style="color:var(--coin)">${o.reward}코인</b> · 평판 +${o.rep}</p><div style="display:flex;gap:6px"><button class="hi" id="mSendY" style="flex:1">보내기</button><button id="mClose" style="flex:1">취소</button></div>`);
  $('mSendY').onclick = () => { closeModal(); fulfill(o, m); };
}
/* 해외 원정 의뢰 2차: 8일마다 의뢰 3건 (WC 산지 개체 · 한정 모프 · 산지 혈통 F1) */
const EXP_CLIENTS = {sea:['동남아 야생생물 전시관', '방콕 곤충 박물관'], newcal:['뉴칼레도니아 사육연구센터', '누메아 자연사박물관'], desert:['건조지 생태연구관', '사막 동물원 보전팀'], mada:['마다가스카르 생물연구소', '안다시베 보전센터'], latam:['열대 곤충 박물관', '양서류 보전 프로젝트']};
const EXP_REGS = ['mada', 'sea', 'newcal', 'desert', 'latam'];
const r50 = v => Math.round(v / 50) * 50;
function expContracts(){
  const cycle = Math.floor((dayOf() - 1) / 8), h = k => { const x = Math.sin(cycle * 97.13 + k * 31.7) * 43758.5453; return x - Math.floor(x); };
  const out = [];
  { const r = EXP_REGS[cycle % 5], pool = COLLECT[r].loot.filter(l => l[0] === 's' && SPI[l[1]] && SPI[l[1]].rar >= 2), id = pool[Math.floor(h(1) * pool.length)][1], sp = SPI[id];
    out.push({k:'wc', origin:r, id, client:EXP_CLIENTS[r][0], reward:r50(Math.max(700, sp.price * 4)), rep:40, txt:`${lineageNames([r])} 산지 ${sp.n} 1마리 (WC, 모프 무관)`}); }
  { const all = Object.entries(EXP_LIST).flatMap(([r, L]) => L.map(x => ({...x, r}))), x = all[Math.floor(h(2) * all.length)], sp = SPI[x.sp];
    out.push({k:'morph', origin:x.r, id:x.sp, morph:x.name, client:EXP_CLIENTS[x.r][1], reward:r50(x.tier === 2 ? Math.max(2500, sp.price * 10) : Math.max(1200, sp.price * 6)), rep:x.tier === 2 ? 150 : 80, txt:`${lineageNames([x.r])} 한정 모프 「${x.tier === 2 ? '★' : ''}${x.name}」 ${sp.n} 1마리`}); }
  { const all = Object.entries(EXP_LIST).flatMap(([r, L]) => L.filter(x => !SPI[x.sp].colony).map(x => ({sp:x.sp, r}))), x = all[Math.floor(h(3) * all.length)], sp = SPI[x.sp];
    out.push({k:'f1', origin:x.r, id:x.sp, client:EXP_CLIENTS[x.r][Math.floor(h(4) * 2)], reward:r50(Math.max(900, sp.price * 5)), rep:100, txt:`${lineageNames([x.r])} 산지 혈통이 섞인 ${sp.n} (집에서 번식한 새끼)`}); }
  return {cycle, list:out};
}
function expCands(c){
  const mo = c.morph ? mIdx(SPI[c.id], c.morph) : -1, out = [];
  if (c.k === 'f1'){
    S.nursery.forEach(n => { if (n.sp === c.id && !n.wc && !n.unopened && n.ready && (n.origins || []).includes(c.origin)) (n.babies || []).forEach(b => out.push({n, b, label:`${n.label || '새끼'} · ${SPI[c.id].morphs[b.morph].n}`})); });
    S.pets.forEach(p => { if (p.sp === c.id && p.par && (p.origins || []).includes(c.origin)) out.push({p, label:`${p.name} · ${SPI[c.id].morphs[p.morph].n}`}); });
  } else {
    S.nursery.forEach(n => { if (n.sp === c.id && n.wc && n.ready) (n.babies || []).forEach(b => { if (b.origin === c.origin && (mo < 0 || b.morph === mo)) out.push({n, b, label:`보관함 · ${SPI[c.id].morphs[b.morph].n}`}); }); });
    S.pets.forEach(p => { if (p.sp === c.id && !p.par && (p.origins || []).includes(c.origin) && (mo < 0 || p.morph === mo)) out.push({p, label:`${p.name} · ${SPI[c.id].morphs[p.morph].n}`}); });
  }
  return out;
}
function expSend(c, m){
  if(!(m.p?S.pets.includes(m.p):S.nursery.includes(m.n)&&m.n.babies.includes(m.b)))return false;
  recordSupply(m.p?.sp||m.n.sp,m.p||m.b);
  if (m.p){ const i = S.pets.indexOf(m.p); if (i < 0) return false; const e0 = encOf(m.p); if (e0 && e0.pid === m.p.id) encFree(e0); S.pets.splice(i, 1); S.cur = Math.max(0, Math.min(S.cur, S.pets.length - 1)); }
  else { const i = m.n.babies.indexOf(m.b); if (i < 0) return false; m.n.babies.splice(i, 1); if (!m.n.babies.length) S.nursery.splice(S.nursery.indexOf(m.n), 1); }
  return true;
}
function renderExpeditionOrder(){
  const el = $('expeditionOrder'); if (!el) return;
  const C = expContracts(); if (roomHas('desk')) C.list.forEach(c => c.reward = Math.round(c.reward * 1.1)); if (!S.expDone || S.expDone.cycle !== C.cycle) S.expDone = {cycle:C.cycle, k:[]};
  const left = 8 - (dayOf() - 1) % 8;
  el.innerHTML = `<div class="ib"><div class="t"><b>해외 원정 의뢰</b><span class="sub">갱신 ${left}일</span></div>${C.list.map((c, i) => { const done = S.expDone.k.includes(c.k), ms = done ? [] : expCands(c);
    return `<article class="request-card"><div>${uiChip({wc:'채집', morph:'한정 모프', f1:'번식'}[c.k])} <b>${c.client}</b></div><div>${c.txt}</div><div>${uiChip('🪙'+c.reward)} ${uiChip('평판 +'+c.rep)}</div><div class="bt">${done ? '<span class="tagok">납품 완료</span>' : ms.length ? `<button class="hi" data-xo="${i}">보내기 (${ms.length})</button>` : `<button data-xg="${c.origin}">${c.k === 'f1' ? '산지 개체 구하러 원정 가긔' : '원정 가긔'}</button>`}</div></article>`; }).join('')}</div>`;
  el.querySelectorAll('[data-xg]').forEach(b => b.onclick = () => { selectJobPane('travel'); S.colTab = 'abr'; renderCollect(); $('colL').scrollIntoView({block:'start'}); });
  el.querySelectorAll('[data-xo]').forEach(b => b.onclick = () => { const c = C.list[+b.dataset.xo], ms = expCands(c);
    modal(`<h2>원정 의뢰 납품</h2><p>${c.client} · ${c.txt}</p>${uiChip('🪙'+c.reward)} ${uiChip('평판 +'+c.rep)}<p>보낸 개체는 돌아오지 않긔.</p><div class="all">${ms.map((m, j) => `<button data-xs="${j}">${m.label}${m.b && m.b.sex ? (m.b.sex === 'M' ? ' ♂' : ' ♀') : m.p ? (m.p.sex === 'M' ? ' ♂' : m.p.sex === 'F' ? ' ♀' : '') : ''}</button>`).join('')}</div><button id="mClose">닫기</button>`);
    document.querySelectorAll('[data-xs]').forEach(x => x.onclick = () => { if (expContracts().cycle !== C.cycle || S.expDone.k.includes(c.k)) return; const m = ms[+x.dataset.xs]; if (!m || !expSend(c, m)) return;
      S.expDone.k.push(c.k); S.rep ||= {xp:0}; S.rep.xp += c.rep; addCoins(c.reward, 'order'); bump('order'); addLog(`해외 원정 의뢰 완료 · ${c.client} · ${c.reward}코인 · 평판 +${c.rep}`);
      save(); closeModal(); resetActor(); renderAll(); renderJob(); toast(`${c.reward}코인을 받았긔!`); }); }); }
let openTownNotice=null;
function renderOrders(){
  renderExpeditionOrder();
  if (!S.orders || !S.orders.length) dayTick();
  const lv = repLv(), x = (S.rep && S.rep.xp) || 0, nx = REPL[lv + 1];
  $('repName').textContent = '평판 Lv.'+lv; $('repInfo').textContent = `평판 ${x}`;
  $('repPerk').innerHTML = uiChip('주문 +'+lv*10+'%')+uiChip('분양 +'+lv*8+'%');
  $('repBar').style.width = nx ? `${(x - REPL[lv][0]) / (nx[0] - REPL[lv][0]) * 100}%` : '100%';
  const el = $('orderL'); el.innerHTML = '';
  S.orders.forEach(o => {
    const ms = orderMatches(o), box = document.createElement('div'); box.className = 'notice-sheet';
    box.innerHTML = `<div class="t"><b>${o.who}</b><span class="sub">${uiChip(Math.max(0,Math.ceil((o.exp-S.gh)/24))+"일 남음")}</span></div><div class="d">${needText(o)}${o.gen ? ` · F${o.gen} 이상 혈통` : o.bred ? ' · 집에서 번식한 개체만' : ''} ${uiChip('🪙'+o.reward)} ${uiChip('평판 +'+o.rep)}</div>`;
    const bt = document.createElement('div'); bt.className = 'bt';
    if (!ms.length) bt.innerHTML = `<span class="sub">조건에 맞는 친구가 없긔${S.dex[o.sp] ? '' : ' (아직 안 키워본 종)'}</span>`;
    ms.slice(0, 4).forEach(m => { const b = document.createElement('button'); b.className = 'hi'; b.textContent = m.p ? (o.colony ? `${m.p.name} 군체에서 보내기` : `${m.p.name} 보내기`) : `해칭한 새끼(${SPI[o.sp].morphs[m.n.babies[m.bi].morph].n}) 보내기`; b.onclick = () => confirmSend(o, m); bt.appendChild(b); });
    const cv=document.createElement('canvas');cv.width=48;cv.height=36;cv.className='order-pet';cv.setAttribute('aria-hidden','true');box.prepend(cv);drawThumb(cv,o.sp,false,o.morph||0);
    const note=document.createElement('details'),pin=document.createElement('summary');
    note.className='town-notice';note.open=openTownNotice===o.id;
    pin.innerHTML='<b>'+SPI[o.sp].n+'</b><small>'+uiChip('🪙'+o.reward)+uiChip(Math.max(0,Math.ceil((o.exp-S.gh)/24))+'일')+'</small>';
    pin.prepend(cv);note.append(pin,box);box.appendChild(bt);el.appendChild(note);
    pin.onclick=e=>{e.preventDefault();const opening=!note.open;for(const n of el.children)n.open=false;note.open=opening;openTownNotice=opening?o.id:null;};

  });
}