/* ===== 방 넓히기: 단계마다 사육장·어항 칸, 쾌적도 한도가 늘고 방 기능이 하나씩 생기긔 + 트로피 진열장 =====
   0 원룸 · 1 투룸 · 2 거실 있는 집 · 3 사육실 딸린 집 */
function roomLv(){ return (S.room && S.room.lv) || 0; }
function encCap(){ return ROOM_LV[roomLv()].enc; }
function tankCap(){ return ROOM_LV[roomLv()].tank; }
function comfortCap(){ return ROOM_LV[roomLv()].cf; }
/* 트로피 진열장: 완장·대회 우승·자격증 하나당 쾌적도 +1 (최대 +12) */
function trophyCount(){ return ((S.club && S.club.bands) || 0) + Object.keys(S.cups || {}).length + Object.keys(S.lic || {}).length; }
const _extraCf = roomExtraComfort;
roomExtraComfort = function(){ return _extraCf() + Math.min(12, trophyCount()); };
/* 방 기능 */
const _hourRoom = hourTick;
hourTick = function(p){ const lv = roomLv(), c0 = p.clean, r = _hourRoom.apply(this, arguments);
  if (lv >= 1 && p.clean < c0) p.clean = Math.min(100, p.clean + (c0 - p.clean) * .15);
  if (lv >= 3 && SPI[p.sp] && !boarded(p)){ const sp = SPI[p.sp], mid = (sp.temp[0] + sp.temp[1]) / 2; if (p.temp < sp.temp[0] || p.temp > sp.temp[1]) p.temp += Math.sign(mid - p.temp) * Math.min(1, Math.abs(mid - p.temp)); }
  return r; };
const _apprRoom = tankAppraise;
tankAppraise = function(tk){ const v = _apprRoom(tk); return roomLv() >= 2 ? Math.round(v * 1.1) : v; };
/* 꾸미기 패널 맨 위: 방 넓히기 + 진열장 */
function roomUpPanel(){
  const lv = roomLv(), nx = ROOM_LV[lv + 1], L = ROOM_LV[lv], t = trophyCount();
  return `<div class="ib room-up"><div class="t"><b>🏠 ${L.n}</b><span class="sub">사육장 ${S.encs.length}/${L.enc} · 어항 ${S.aq ? S.aq.tanks.length : 0}/${L.tank} · 쾌적도 한도 ${L.cf}</span></div>
    <div class="d">방 기능: ${ROOM_LV.slice(1, lv + 1).map(x => x.fx).join(' · ') || '아직 없음'}</div>
    <div class="d"><i class="ic reward-icon ic-trophy" aria-hidden="true"></i> 트로피 진열장: 완장·우승·자격증 ${t}개 → 쾌적도 +${Math.min(12, t)}${t < 12 ? ' (최대 +12)' : ''}</div>
    ${nx ? `<div class="d" style="margin-top:6px"><b>다음: ${nx.n}</b> · 사육장 ${nx.enc}칸 · 어항 ${nx.tank}칸 · 쾌적도 한도 ${nx.cf}<br>새 기능 「${nx.fx}」: ${nx.d}</div><div class="bt"><button id="roomUp" class="hi" ${S.coins < nx.price ? 'disabled' : ''}>${nx.n}(으)로 넓히기 · ${nx.price.toLocaleString()}코인</button></div>` : '<div class="d">가장 넓은 집이긔!</div>'}</div>`;
}
const _renderRoomUp = renderRoom;
renderRoom = function(){ const r = _renderRoomUp.apply(this, arguments); const host = document.querySelector('#vRoom .pdecoP') || document.querySelectorAll('#vRoom .panel')[1]; if (!host) return r;
  let el = $('roomUpBox'); if (!el){ el = document.createElement('div'); el.id = 'roomUpBox'; host.prepend(el); }
  el.innerHTML = roomUpPanel();
  if ($('roomUp')) $('roomUp').onclick = () => { const nx = ROOM_LV[roomLv() + 1]; if (!nx || S.coins < nx.price) return; spendCoins(nx.price, 'room'); S.room.lv = roomLv() + 1; bump('roomup');
    addLog(`방을 「${nx.n}」(으)로 넓혔긔! 사육장 ${nx.enc}칸 · 어항 ${nx.tank}칸 · 새 기능 「${nx.fx}」`); modal(`<h2>${nx.n}(으)로 이사했긔!</h2><p>사육장 ${nx.enc}칸 · 어항 ${nx.tank}칸 · 쾌적도 한도 ${nx.cf}</p><p><b>${nx.fx}</b> — ${nx.d}</p><button id="mClose" class="hi">좋긔</button>`); save(); renderTop(); renderRoom(); };
  return r; };
/* 목표 수첩에 방 단계 */
const _goalRoom = goalRows;
goalRows = function(){ const R = _goalRoom(); R.splice(6, 0, ['방 넓히기', 'pi-home', roomLv(), 3, `${ROOM_LV[roomLv()].n} · ${roomLv()}/3`, () => { show('vRoom'); document.body.classList.add('pdeco-open'); renderRoom(); }]); return R; };
