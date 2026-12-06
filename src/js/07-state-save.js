/* ================= 상태 ================= */
const KEY = 'dotpet-v1';
let S = null;
function fresh(){ return {ver:2, coins:120, gh:8, speed:1, pets:[], encs:[], cur:0, dex:{}, log:[], inv:{calc:0}, nursery:[], inc:{owned:false, temp:'low'}, job:{day:0, n:0, best:0, total:0, trust:50, shifts:0, ban:0}, q:{}, memorial:[], farm:{}, isoMarket:{}, ach:{}, stat:{}, album:[], room:{wall:'cream', floor:'wood', items:[], own:{walls:['cream'], floors:['wood']}}, rep:{xp:0}, orders:[], saved:Date.now(), started:false}; }
/* 저장 데이터 버전: 구조가 바뀌면 SAVE_VER를 올리고 MIGRATIONS에 변환 함수를 추가하긔 */
const SAVE_VER = 54;
const MIGRATIONS = {
  54: st => {   // 현실 시간 → 게임 시간: 남은 기간은 그대로 게임 기간으로 옮기고, '날짜' 기록은 오늘(게임)로
    const now = Date.now(), g = Math.floor((st.gh || 0) * 3600e3), key = 'D' + String(Math.floor(g / 864e5) + 1).padStart(5, '0'), mv = t => t ? g + Math.max(0, t - now) : t;
    for (const n of st.nursery || []) if (n.dueAt) n.dueAt = mv(n.dueAt);
    for (const a of st.breeder?.offers || []) if (a.due) a.due = mv(a.due);
    for (const e of st.encounters?.pending || []) if (e.until) e.until = mv(e.until);
    if (st.encounters){ st.encounters.day = key; st.encounters.slots = []; }
    for (const k of ['trap', 'trip']) if (st[k]){ st[k].day = key; st[k].t = g; }
    for (const k in st.resv || {}) if (st.resv[k]){ st.resv[k].day = key; st.resv[k].t = g; }
    if (st.stam) st.stam.t = g;
    if (st.aq) st.aq.mt = g;
    delete st.shopPick;
  },
  53: st => {
    const b=st.breeder ||= freshBreeder();
    b.honors ||= b.result?.points ? [{...b.result,day:b.expoDay}] : [];
  },
  52: st => { st.breeder ||= freshBreeder();
    st.breeder.discoveries=Object.values(st.morphBook||{}).filter(e=>e.hatched&&e.parents?.length===2).length; },
  51: st => {
    st.encounters ||= {slots:[],pending:[],skins:[]};
    for(const p of st.pets||[]) p.gentleness ??= 0;
  },
  50: st => {
    for(const n of st.nursery||[]){
      if(n.ready || n.kind==='live' || n.dueAt) continue;
      n.dueAt=(st.saved||Date.now())+Math.max(0,n.t||0)*60000/Math.max(.1,st.speed||1);
    }
  },
  49: st => { for (const p of st.pets || []) p.visits ||= {}; },
  48: st => { st.morphBook ||= {}; st.quickFX ??= false; },
  // 예) 42: st => { st.newField ??= 0; },
  // 42: 곤충 동호회 완장 도입. 이미 대회를 올라간 기록이면 그 단계에 필요한 완장만큼 채워주긔
  // 43: 배속을 1·2·3·5로. 12배속이던 기록은 5배속, 4배속이던 기록은 3배속으로
  43: st => { if (st.speed >= 5) st.speed = 5; else if (st.speed === 4) st.speed = 3; },
  44: st => { st.babyMkt = st.babyMkt || {}; },
  45: st => { (st.encs || []).forEach(e => syncEncW(e)); },   // 3자·대형 사육장이 넓어져서 소품 위치를 폭에 맞춰 옮기긔
  47: st => { st.syncOwner ??= null; st.syncRevision ??= null; },
  46: st => { st.trip ??= null; st.trap ??= null; st.resv ??= {}; st.souv ??= {}; st.cards ??= []; },   // 다음날 장치: 나들이·덫·입고 예약·기념품·엽서
  42: st => { if (st.arena && !st.club) st.club = {bands:Math.min(8, [0, 2, 4, 8, 8][st.arena.tier || 0] || 0), win:{}}; },
};
function runMigrations(st){ let v = st.ver || 0; Object.keys(MIGRATIONS).map(Number).sort((a, b) => a - b).forEach(k => { if (v < k){ MIGRATIONS[k](st); v = k; } }); st.ver = SAVE_VER; return st; }
function migrate(st){
  runMigrations(st);
  for(const e of [...(st.encs||[]),...(st.storedEncs||[])])clearDecorPreview(e);
  for(const tank of st.aq?.tanks||[]){
    tank.scape=(tank.scape||[]).filter(item=>!item.pend);
    delete tank._psub;
  }
  if(st.room?.items)st.room.items=st.room.items.filter(item=>!item.pend);
  st.pets.forEach(p => { if (!p.tag){ const sp = SPI[p.sp]; p.tag = sp && sp.colony ? 'breed' : (p.customNamed || (p.bond || 0) >= 40 || !PET_NAMES.includes(p.name)) ? 'keep' : 'none'; } }); (st.nursery || []).forEach(n => (n.babies || []).forEach(b => { if (b.sale == null) b.sale = false; }));
  st.pets.forEach(p => { if (!p.unl){ p.unl = {}; const lv = Math.min(5, Math.floor((p.bond || 0) / 20)); for (let l = 1; l <= lv; l++) p.unl[l] = 1; if (lv >= 4){ st.dinv = st.dinv || {}; st.dinv['sign:M'] = (st.dinv['sign:M'] || 0) + 1; } if (lv >= 5) p.bff = 1; } });
  st.pets.forEach(p => { if (p.bond == null) p.bond = 15; if (p.wk == null) p.wk = .9 + Math.random() * .2; p.diary = p.diary || []; if (p.bornDay == null) p.bornDay = 0; });
  st.isoMarket = st.isoMarket || {}; st.farm = st.farm || {}; st.room = st.room || {wall:'cream', floor:'wood', items:[], own:{walls:['cream'], floors:['wood']}}; st.pets.forEach(p => { if (p.colony > 195) p.colony = 195; });
  st.q = st.q || {}; st.memorial = st.memorial || []; if (st.job && st.job.trust == null){ st.job.trust = 50; st.job.shifts = 0; st.job.ban = 0; }
  st.encs = st.encs || []; st.inv = st.inv || {calc:0}; st.nursery = st.nursery || []; st.inc = st.inc || {owned:false, temp:'low'}; st.job = st.job || {day:0, n:0, best:0, total:0};
  st.pets.forEach(p => {
    const sp = SPI[p.sp];
    if (!p.pers) p.pers = mkPers(sp);
    if (p.sex === undefined) p.sex = sp.colony ? null : (['stick', 'leafins'].includes(sp.id) ? 'F' : (rnd() < .5 ? 'M' : 'F'));
    if (p.breedCD === undefined) p.breedCD = 0;
    if (!p.known) p.known = {fav:1, hate:1, trait:1, pref:1};
    if (p.cohab && !st.encs.some(e => e.id === p.cohab && e.pid)) delete p.cohab;   // 합사하던 사육장이 사라졌으면 해제
    if (!p.cohab && !st.encs.some(e => e.pid === p.id)) st.encs.push({id:'e' + p.id, type:encTypeFor(sp), eq:{gauge:1, heat:sp.temp[0] >= 22 ? 1 : 0, cool:sp.temp[0] < 19 ? 1 : 0, wheel:sp.play ? 1 : 0}, sub:SUB_DEFAULT[sp.hab], decor:p.decor || [], pid:p.id});
    delete p.decor;
  });
  if (!st.ver || st.ver < 2){ ['cricket', 'cgd', 'seed', 'leaf', 'worm'].forEach(k => st.inv[k] = (st.inv[k] || 0) + 10); st.inv.calc = (st.inv.calc || 0) + 20; st.ver = 2; }
  return st;
}
// The editor keeps unpaid previews in live state. Persist purchased objects only.
function serializeSave(state){
  return JSON.stringify(state,(key,value)=>{
    if(key==='_pv'||key==='_psub')return undefined;
    if(['decor','scape','items'].includes(key)&&Array.isArray(value))return value.filter(item=>!item?.pend);
    return value;
  });
}
function load(){ try { const r = localStorage.getItem(KEY); if (r) return migrate(Object.assign(fresh(), JSON.parse(r))); } catch(e){} return fresh(); }
function save(){ S.saved = Math.max(Date.now(), (S.saved || 0) + 1); S.ver = SAVE_VER; try { localStorage.setItem(KEY, serializeSave(S)); } catch(e){} if (typeof cloudSoon === 'function') cloudSoon(); }
S = load();
genPre();   // 유전 모프 번호는 41번에서 다시 맞추긔 (04c)

function hourOf(){ return Math.floor(S.gh) % 24; }
function dayOf(){ return Math.floor(S.gh / 24) + 1; }
function isNight(){ const h = hourOf(); return h < 7 || h >= 19; }
function awake(sp){ const h = hourOf(); if (sp.act === 'd') return h >= 7 && h < 20; if (sp.act === 'n') return h >= 18 || h < 7; return (h >= 17 || h < 9); }
function tstamp(){ return `D${dayOf()} ${String(hourOf()).padStart(2, '0')}:00`; }


/* ===== 경제 공통: 실제 날짜(KST) · 코인 장부 ===== */
/* 게임 시계: 모든 일정(입고·장날·떠상·알·판매대·체력 등)은 게임 시간 기준이긔. gNow()는 게임 시간을 ms로 (게임 하루 = 864e5, 1일차 0시 = 0) */
function gNow(){ return Math.floor(S.gh * 3600e3); }
function gDayKey(t){ return 'D' + String(Math.floor(t / 864e5) + 1).padStart(5, '0'); }
function realDay(){ return gDayKey(gNow()); }   // 이름은 예전 그대로지만 이제 '게임 날짜' 키
function gDow(){ return (Math.floor(S.gh / 24) % 7 + 1) % 7; }   // 0=일 ~ 6=토 (게임 달력: 1일차 = 월요일)
function gHM(t){ const h = Math.floor(t % 864e5 / 3600e3), m = Math.floor(t % 3600e3 / 60e3); return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0'); }
function gWhen(t){ const d = Math.floor(t / 864e5) + 1, td = dayOf(); return '게임 ' + (d === td ? '오늘' : d === td + 1 ? '내일' : d + '일차') + ' ' + gHM(t); }
function gLeft(ms){ const h = Math.max(0, ms) / 3600e3; return '게임 ' + (h >= 24 ? Math.floor(h / 24) + '일 ' + Math.round(h % 24) + '시간' : h >= 1 ? Math.ceil(h) + '시간' : Math.max(1, Math.ceil(h * 60)) + '분'); }
function econDay(){ S.econ = S.econ || {d:{}, tot:{in:{}, out:{}}}; const k = realDay(); if (!S.econ.d[k]){ S.econ.d[k] = {in:{}, out:{}, care:0}; const ks = Object.keys(S.econ.d).sort(); while (ks.length > 60) delete S.econ.d[ks.shift()]; } return S.econ.d[k]; }
function addCoins(n, src){ n = Math.round(n) || 0; if (!n) return 0; S.coins += n; const d = econDay(); d.in[src] = (d.in[src] || 0) + n; S.econ.tot.in[src] = (S.econ.tot.in[src] || 0) + n; return n; }
function spendCoins(n, sink){ n = Math.round(n) || 0; if (!n) return 0; S.coins -= n; const d = econDay(); d.out[sink] = (d.out[sink] || 0) + n; S.econ.tot.out[sink] = (S.econ.tot.out[sink] || 0) + n; return n; }
/* 돌봄 보상: 상태가 낮을 때 직접 챙기면 소액, 실제 하루 상한 (도우미·오프라인은 없음) */
const CARE = {each:2, cap:40, th:60};
function careLeft(){ return Math.max(0, CARE.cap - (econDay().care || 0)); }
function careReward(p, pre){
  if (!p || !pre) return 0; let n = 0;
  if (pre.food < CARE.th && p.food > pre.food + 5) n++;
  if (pre.clean < CARE.th && p.clean > pre.clean + 5) n++;
  if (pre.water != null && pre.water < CARE.th && p.water > pre.water + 5) n++;
  if (!n) return 0; const d = econDay(), give = Math.min(careLeft(), n * CARE.each); if (give <= 0) return 0;
  d.care = (d.care || 0) + give; addCoins(give, 'care');
  if (careLeft() === 0) addLog('오늘 돌봄 보상은 다 받았긔 (내일 다시)');
  return give;
}
function careSnap(p){ return p ? {food:p.food, clean:p.clean, water:p.water} : null; }

/* ===== 판매 보호 태그 ===== keep: 분양 보호 · breed: 브리딩 참여 · sale: 분양 대기 · none: 미분류(판매 불가) */
const PET_NAMES = ['콩이', '두부', '망고', '호떡', '깨비', '모찌', '젤리', '라떼', '보리', '감자', '쿠키', '도토리', '콩떡', '솜이', '먼지', '꼬물', '방울', '단추', '깜이', '누룽지', '알밤', '찹쌀', '쑥떡', '봉봉', '치즈', '구름'];
const TAG = {keep:['❤️', '분양 보호'], breed:['🧬', '브리딩 참여'], sale:['🏷️', '분양 대기'], none:['·', '미분류']};
function petTag(p){ return p.tag || (SPI[p.sp] && SPI[p.sp].colony ? 'breed' : 'keep'); }
function canSell(p){ if(isMissing(p))return false; const t = petTag(p); return t === 'sale' || (SPI[p.sp].colony && t === 'breed'); }
function tagRow(p){ return `<div class="row tagrow" style="display:flex;gap:4px;flex-wrap:wrap">${Object.entries(TAG).filter(([k])=>k!=='none').map(([k, [e, n]]) => `<button class="mini${petTag(p) === k ? ' on' : ''}" aria-pressed="${petTag(p) === k}" data-tag="${k}">${e} ${n}</button>`).join('')}</div>`; }
function newPet(spId, o = {}){
  const sp = SPI[spId];
  const extraP = {tag:SPI[spId].colony ? 'breed' : 'keep', bond:5, wk:.88 + rnd() * .24, bornDay:(() => { try { return dayOf(); } catch (e){ return 0; } })(), diary:[]};
  let mi = o.morph;
  if (mi == null){ const tot = sp.morphs.reduce((a, m) => a + m.w, 0); let r = rnd() * tot; mi = 0; for (let i = 0; i < sp.morphs.length; i++){ if (!sp.morphs[i].w) continue; r -= sp.morphs[i].w; if (r <= 0){ mi = i; break; } } }
  const mid = (sp.temp[0] + sp.temp[1]) / 2;
  const sex = sp.colony ? null : (['stick', 'leafins'].includes(sp.id) ? 'F' : (o.sex || (rnd() < .5 ? 'M' : 'F')));
  return Object.assign(extraP, {id:Date.now().toString(36) + Math.floor(rnd() * 99999), sp:spId, morph:mi, name:pick(PET_NAMES), stage:o.stage || 0, xp:0,
    food:70, water:80, clean:100, mood:70, health:95, calc:70, temp:23, hum:(sp.hum[0] + sp.hum[1]) / 2, lamp:0, poop:0, poopT:-1,
    shedT:48 + Math.floor(rnd() * 24), shed:0, stuck:false, molt:null, tail:true, colony:sp.colony ? 12 : 0, sick:false, coinAcc:0, born:S.gh, sex, pers:mkPers(sp), gravid:null, breedCD:0, known:{}, ownH:0, crit:0});
}
const QUESTS = [['feed', '먹이 한 번 주기', 10], ['temp', '온도를 적정 범위로 맞추기', 15], ['clean', '청소하기', 10], ['job', '알바 한 번 하기', 15], ['mg', '사육장 관리 열어보기', 10], ['deco', '소품 하나 놓기', 15], ['shop', '두 번째 친구 입양하기', 30], ['grow', '한 친구를 아성체로 키우기', 40]];
function quest(k){ if(k==='job')projectProgress('job'); if (!S.q || S.q[k]) return; const q = QUESTS.find(x => x[0] === k); if (!q) return; S.q[k] = 1; addCoins(q[2], 'quest'); addLog(`할 일 완료: ${q[1]} (+${q[2]}코인)`); renderQuests(); }
/* 업적 (장기 목표) */
const ST = k => (S.stat && S.stat[k]) || 0;
function bump(k, n = 1){ S.stat = S.stat || {}; S.stat[k] = (S.stat[k] || 0) + n; }
const ACH = [
  ['pet5', '다섯 식구', '친구 5마리 함께 키우기', 80, () => S.pets.length >= 5],
  ['adult', '다 컸긔', '한 친구를 성체까지 키우기', 60, () => S.pets.some(p => p.stage === 2 && !SPI[p.sp].colony)],
  ['dex10', '초보 도감', '도감 10종 채우기', 100, () => Object.keys(S.dex).length >= 10],
  ['dex30', '열혈 수집가', '도감 30종 채우기', 300, () => Object.keys(S.dex).length >= 30],
  ['dexAll', '살아있는 도감', `도감 ${SP.length}종 전부 채우기`, 1500, () => SP.every(sp => S.dex[sp.id])],
  ['hatch1', '첫 해칭', '번식으로 새끼 태어나게 하기', 80, () => ST('hatch') >= 1],
  ['hatch50', '브리더', '새끼 50마리 태어나게 하기', 400, () => ST('hatch') >= 50],
  ['rare', '대박 모프', '조합 모프(희귀 유전) 새끼 얻기', 200, () => ST('combo') >= 1],
  ['scale', '스케일업', '모든 그룹(도마뱀·뱀·거북·등각류·절지류·소동물·양서류) 키워보기', 250, () => Object.keys(G).every(g => SP.some(sp => sp.g === g && S.dex[sp.id]))],
  ['giant', '방 하나 내줬긔', '대형 사육장 친구 입양하기', 80, () => S.pets.some(p => SPI[p.sp].bigEnc)],
  ['iso150', '등각류 왕국', '군체 150마리 만들기', 100, () => S.pets.some(p => p.colony >= 150)],
  ['farm100', '자급자족', '먹이 농장에서 100회분 수확하기', 120, () => ST('harvest') >= 100],
  ['old30', '오래오래', '한 친구와 30일 함께하기', 200, () => S.pets.some(p => S.gh - (p.born || S.gh) >= 720)],
  ['deco10', '인테리어 장인', '소품 10개 배치하기', 60, () => S.encs.reduce((t, e) => t + (e.decor || []).length, 0) >= 10],
  ['job30', '샵의 기둥', '알바 30번 출근하기', 150, () => (S.job.shifts || 0) + ST('job2') + ST('job_build') >= 30],
  ['cup1', '충공 챔피언', '배틀 대회 하나 우승하기', 150, () => ST('cup') >= 1],
  ['cupAll', '전설의 충공왕', '모든 배틀 대회 우승하기', 600, () => ST('cup') >= 4],
  ['rich', '부자 집사', '코인 1만 모으기', 300, () => S.coins >= 10000],
  ['bond5', '영혼의 단짝', '한 친구와 유대감 최고 단계 달성', 300, () => S.pets.some(p => bondLv(p) >= 5)],
  ['vivS', '완벽한 비바리움', '비바리움 점수 S 받기', 200, () => S.pets.some(p => !SPI[p.sp].colony && vivCheck(p).grade === 'S')],
  ['room40', '꿈의 파충류 방', '내 방 쾌적도 40 이상', 200, () => S.room && roomComfort() >= 40],
  ['photo10', '집사 사진가', '사진 10장 찍기', 100, () => ST('photo') >= 10],
  ['wc5', '채집왕', '야외에서 생물 5마리 채집하기', 120, () => ST('wc') >= 5],
  ['order10', '단골 장인', '단골 주문 10건 처리하기', 200, () => ST('order') >= 10],
  ['aqCycle', '물잡이 완료', '어항 하나 물잡이 끝내기', 80, () => ST('cycle') >= 1],
  ['aqGuppy', '구피 왕국', '한 어항에 구피 50마리', 200, () => S.aq && S.aq.tanks.some(t => t.fish.filter(g => g.sp === 'guppy').reduce((a, g) => a + g.n, 0) >= 50)],
  ['aqS', '아쿠아스케이퍼', '어항 레이아웃 점수 S 받기', 200, () => S.aq && S.aq.tanks.some(t => aqScore(t).grade === 'S')],
  ['aqDiscus', '열대어의 왕', '디스커스 3마리 이상 키우기', 250, () => S.aq && S.aq.tanks.some(t => t.fish.filter(g => g.sp === 'discus').reduce((a, g) => a + g.n, 0) >= 3)],
  ['aqTrim', '트리밍 장인', '수초 트리밍 20번 하기', 120, () => ST('trim') >= 20],
  ['aqDex', '물고기 박사', '물고기 도감 전부 채우기', 600, () => S.aq && FISH.every(f => S.aq.dex[f.id])],
  ['repMax', '전국구 브리더', '브리더 평판 최고 단계 달성', 800, () => repLv() >= REPL.length - 1],
];
function checkAch(){
  S.ach = S.ach || {}; let got = false;
  ACH.forEach(([k, n, d, c, fn]) => { if (S.ach[k]) return; let ok = false; try { ok = fn(); } catch (e){} if (ok){ S.ach[k] = Math.floor(S.gh); const rw = achReward(k, c); addLog(`🏆 업적 달성: 「${n}」 ${rw}`); got = true; toast(`업적 달성! 「${n}」 ${rw}`); } });
  return got;
}
function toast(msg){ if (XL) return; let t = $('toast'); if (!t){ t = document.createElement('div'); t.id = 'toast'; t.style.cssText = 'position:fixed;left:50%;top:14px;transform:translateX(-50%);background:#2A2450;color:#FFD447;border:2px solid #FFD447;border-radius:12px;padding:10px 14px;z-index:99;font-size:14px;max-width:90vw;text-align:center;transition:opacity .4s'; document.body.appendChild(t); } t.textContent = msg; t.style.opacity = 1; clearTimeout(t._h); t._h = setTimeout(() => t.style.opacity = 0, 2600); }
function renderAch(){
  S.ach = S.ach || {};
  const n = ACH.filter(a => S.ach[a[0]]).length; $('achInfo').textContent = `${n}/${ACH.length}`;
  $('achList').innerHTML = ACH.map(([k, nm, d, c]) => `<div class="ach ${S.ach[k] ? 'got' : 'lock'}"><div><div>${S.ach[k] ? '🏆 ' : ''}${nm}</div><div class="d">${d}${S.ach[k] ? ` · DAY ${Math.floor(S.ach[k] / 24) + 1} 달성` : ''}</div></div><b>${achRewardTag(k, c, !!S.ach[k])}</b></div>`).join('');
}
function renderQuests(){
  const done = QUESTS.filter(q => S.q[q[0]]).length;
  $('todoDone').hidden = done < QUESTS.length;
  $('questInfo').textContent = `${done}/${QUESTS.length}`;
  $('quests').innerHTML = QUESTS.map(([k, n, c]) => `<div class="qrow${S.q[k] ? ' done' : ''}"><span>${n}</span><b>+${c}</b></div>`).join('');
}
function autoLamp(p){ const sp = SPI[p.sp], e = EQ(p); const want = Math.round(((sp.temp[0] + sp.temp[1]) / 2 + (p.pers ? p.pers.t : 0) - (isNight() ? 20 : 23)) / 4); p.lamp = Math.max(e.cool ? -1 : 0, Math.min(e.heat ? 3 : 0, want)); }
function encOf(p){ return p ? S.encs.find(e => e.pid === p.id || (p.cohab && e.id === p.cohab)) : null; }
/* ===== 합사: 함께 살 수 있는 종만, 사육장 크기만큼, 수컷은 한 마리까지 ===== */
const COH = {frogeye:'무리 생활을 하긔. 수컷 1 + 암컷 여럿이 기본', dune:'무리로 키우기 좋긔. 수컷은 한 마리만', viper:'수컷 1 + 암컷 여럿 그룹 사육이 기본', crested:'암컷끼리는 잘 지내긔. 수컷은 한 마리만', leo:'암컷끼리는 가능. 수컷끼리는 절대 안 되긔', fattail:'암컷끼리는 가능', russian:'암컷끼리 넓은 곳이면 가능', hermann:'암컷끼리 넓은 곳이면 가능',
  stick:'여럿이 같이 키우는 게 기본이긔', leafins:'여럿이 같이 키워도 되긔', darkling:'무리로 키우긔', guinea:'무리 동물이라 같이 있으면 행복하긔', degu:'무리 동물이긔', gerbil:'짝이나 가족 단위로 지내긔', mouse:'암컷끼리 무리로 지내긔', robo:'같이 자란 사이면 무리로 지내긔',
  whites:'여럿이 같이 키워도 되긔', redeye:'여럿이 같이 키워도 되긔', azureus:'암컷끼리는 다툴 수 있으니 넓게', bumble:'무리로 키우기 좋긔', milk:'여럿이 같이 키워도 되긔', tomato:'비슷한 크기끼리면 가능', chubby:'여럿이 같이 키워도 되긔', firesal:'비슷한 크기끼리면 가능', emperor:'비슷한 크기끼리면 가능'};
function encPets(e){ return e ? S.pets.filter(m => encOf(m) === e) : []; }
function cohLimit(e, sp){ return Math.max(2, Math.floor(((ENC[e.type] || {}).cap || 2) * 1.5 / sizeOf(sp))); }
function encFree(e){ if (!e) return; const mate = S.pets.find(m => m.cohab === e.id); if (mate){ delete mate.cohab; e.pid = mate.id; } else e.pid = null; }
function cohTargets(p){ const sp = SPI[p.sp], mine = encOf(p); return S.encs.filter(e => e !== mine && !tripReserves(e) && e.pid && encOK(sp, e.type) && encPets(e).length < cohLimit(e, sp) && encPets(e).every(m => m.sp === p.sp)); }
function cohJoin(p, e){ const old = encOf(p); if (old && old.pid === p.id) encFree(old); p.cohab = e.id; diaryAdd(p, `${encPets(e).filter(m => m !== p).map(m => m.name).join(', ')}와(과) 같은 사육장에서 살게 됐긔`); }
function cohSplit(p){ const sp = SPI[p.sp], e = encOf(p), e2 = S.encs.find(x => encAvailable(x) && encOK(sp, x.type)); if (!e2) return false; if (p.cohab) delete p.cohab; else if (e && e.pid === p.id) encFree(e); e2.pid = p.id; return true; }
function cohabTick(){ const d = realDay();
  S.encs.forEach(e => { const ms = encPets(e); if (ms.length < 2) return; const sp = SPI[ms[0].sp], males = ms.filter(m => m.sex === 'M' && m.stage === 2);
    if (males.length > 1){ males.forEach(m => { m.mood = clamp(m.mood - 6); if (rnd() < .05){ m.health = clamp(m.health - 8); } }); if (e.fightD !== d){ e.fightD = d; addLog(`${males.map(m => m.name).join('·')} 수컷끼리 싸우긔! 따로 분리해주시긔`); } }
    else ms.forEach(m => { if (m.mood < 90) m.mood = clamp(m.mood + .4); });
    if (ms.length > cohLimit(e, sp)) ms.forEach(m => m.mood = clamp(m.mood - 3)); }); }
const MATES = {};
function drawMates(p, sp, aw, gy){
  const e = encOf(p); if (!e || sp.aq) return; const ms = encPets(e).filter(m => m !== p); if (!ms.length) return;
  ms.forEach((m, i) => { const st = MATES[m.id] = MATES[m.id] || {x:30 + i * 25, tx:30 + i * 25, dir:1, wait:0};
    const awm = awake(SPI[m.sp]) && m.fastK !== 'brum';
    if (awm){ if (st.wait > 0) st.wait--; else if (Math.abs(st.x - st.tx) > 1){ st.dir = st.tx > st.x ? 1 : -1; st.x += st.dir * .4; } else { st.wait = 60 + Math.floor(rnd() * 120); st.tx = 16 + rnd() * 96; } }
    const walking = awm && st.wait <= 0 && Math.abs(st.x - st.tx) > 1, f = walking ? Math.floor(frame / 2) : (frame % 48 < 2 ? 0 : 1 + Math.floor(frame / 12) % 3);
    const msp = SPI[m.sp], top = TOPV.has(msp.spr.k), yy = gy;
    const b = petSprite(m, f, awm ? 'idle' : 'sleep', {noTail:!m.tail,artAction:walking ? 'walk' : 'idle'});
    L.fillStyle = 'rgba(30,20,10,.22)'; L.fillRect(Math.round(st.x - 10), Math.round(yy), 20, 1);
    drawPetM(b, st.x, top ? yy - 38 : yy - 46, st.dir < 0, {sx:1, sy:1, rot:0, top}); });
}

function tripReserves(e){ return !!(e && S.trip && e.id === S.trip.enc); }
function encAvailable(e){ return !e.pid && !tripReserves(e); }
function enclosureStatus(e){ return tripReserves(e) ? '나들이 중 · ' + S.trip.pet.name + '의 자리' : '비어 있음'; }
function freeEncFor(sp){ const ok = S.encs.filter(e => encAvailable(e) && encOK(sp, e.type)); const pref = encTypeFor(sp); return ok.find(e => e.type === pref) || ok[0]; }
function EQ(p){ const e = encOf(p); return (e && e.eq) || {}; }
function SUBOF(p){ const e = encOf(p); return e && e.sub ? SUBS[e.sub] : null; }
function sexMark(p){ return p.sex === 'M' ? '<span class="sexm">♂</span>' : p.sex === 'F' ? '<span class="sexf">♀</span>' : ''; }
function addLog(t, p){ S.log.unshift({t:tstamp(), m:(p ? `[${p.name}] ` : '') + t}); if (S.log.length > 40) S.log.length = 40; renderLog(); }
let bubT = 0;
function showBubble(t){
  const b=$('bubble'); b.textContent=t; b.classList.remove('off'); bubT=performance.now()+2600;
}
function say(t, p){
  if (p && p===curPet() && actor.meal) {
    actor.meal.reply=t;
    $('bubble').classList.add('off');
  } else showBubble(t);
  addLog(t, p); const xm = $('xlMsg'); if (xm) xm.textContent = '메모: ' + (p ? p.name + ' - ' : '') + t; }

function effLamp(p){ const e = EQ(p); let l = p.lamp; if (!e.heat) l = Math.min(l, 0); if (!e.cool) l = Math.max(l, 0); return l; }
function targetTemp(p){ const room = isNight() ? 20 : 23; return room + effLamp(p) * 4; }
// 히터는 오른쪽 위에 달려 있어서 오른쪽이 핫존, 왼쪽이 쿨존. p.temp = 핫존 온도
function zoneT(p){ const l = effLamp(p), hot = p.temp, cool = l > 0 ? hot - l * 3 : hot - .5; return {hot, cool}; }
// 개체는 깨어 있으면 자기가 좋아하는 온도 쪽으로 스스로 이동하긔 (체온 조절)
function bodyT(p){ const z = zoneT(p), want = prefT(p); return Math.max(z.cool, Math.min(z.hot, want)); }
function zoneOf(p){ const z = zoneT(p); if (z.hot - z.cool < 2) return 'mid'; const t = p.bt != null ? p.bt : bodyT(p); return t >= z.hot - (z.hot - z.cool) * .35 ? 'hot' : t <= z.cool + (z.hot - z.cool) * .35 ? 'cool' : 'mid'; }

/* 1시간 경과 처리 */
// 등각류 시장: 종별 수요(1=정상). 분양할 때마다 떨어지고 시간이 지나면 회복
function isoDemand(id){ S.isoMarket = S.isoMarket || {}; return S.isoMarket[id] == null ? 1 : S.isoMarket[id]; }
function isoCap(p){ const sub = SUBOF(p); return Math.round(150 * (sub && sub.iso ? 1.3 : 1)); }
// 종별 고유 이벤트 (거식·브루메이션·탈수·저체온)
const BRUM = ['beardie', 'sulcata', 'russian', 'tegu', 'corn'];
function speciesEvent(p, sp){
  if (p.fast > 0){ p.fast--; if (p.fast <= 0){ say(p.fastK === 'brum' ? '브루메이션에서 깨어났긔! 다시 배고파하긔' : '거식이 끝났긔! 다시 먹이에 반응하긔', p); p.fastK = null; } return; }
  if (p.stage === 2 && sp.id === 'ballpy' && rnd() < .0015){ p.fast = 24 * (4 + Math.floor(rnd() * 6)); p.fastK = 'fast'; say('볼파이톤이 갑자기 밥을 거부하긔. 볼파이톤은 몇 주씩 거식하는 게 흔하니 체중만 지켜보면 되긔', p); }
  else if (p.stage === 2 && BRUM.includes(sp.id) && isNight() && rnd() < .0015){ p.fast = 24 * (3 + Math.floor(rnd() * 3)); p.fastK = 'brum'; say('브루메이션(파충류 겨울잠)에 들어갔긔. 잘 안 먹고 계속 자는 게 정상이긔. 깨면 물부터 챙겨주시긔', p); }
  if (sp.id === 'veiled' && p.water < 30 && rnd() < .12){ p.health = clamp(p.health - 1); say('눈이 움푹 들어갔긔. 탈수 신호이긔! 카멜레온은 분무 물방울로만 물을 마시긔', p); }
  if (sp.id === 'hedge'){ if (p.temp < 22){ p.hib = (p.hib || 0) + 1; if (p.hib > 4){ p.health = clamp(p.health - 2); if (p.hib % 4 === 1) say('몸이 차갑고 축 늘어졌긔! 저체온 동면 시도는 고슴도치한테 위험하긔. 히터를 올려주시긔', p); } } else p.hib = 0; }
}
function hourTick(p){
  const sp = SPI[p.sp];
  // 환경
  if (EQ(p).thermo) autoLamp(p);   // 자동 온도조절기: 밤낮이 바뀌어도 적정 온도로 히터·쿨러 단계를 맞추긔
  p.temp += (targetTemp(p) - p.temp) * .5;
  const eq = EQ(p), sub = SUBOF(p), enc = encOf(p), pr = p.pers || {};
  const baseHum = sp.aq ? 100 : sp.g === 'rod' ? 50 : 35, rate = (sp.colony || sp.hab === 'trop' || sp.hab === 'forest' ? .05 : .1) * (sub ? (sub.humK || 1) : 1.2);
  p.hum += (baseHum - p.hum) * Math.min(.5, rate * decoFx(p).hum);
  if (eq.mist && !sp.aq && p.hum < sp.hum[0] + 2){ p.hum = clamp(p.hum + 22); if (sp.mist) p.water = clamp(p.water + 15); }
  if (p.breedCD > 0) p.breedCD--;
  p.ownH = (p.ownH || 0) + 1; p.known = p.known || {};
  if (!p.known.trait && p.ownH >= 24){ p.known.trait = 1; say(`며칠 지켜보니 ${pr.trait} 성격인 것 같긔. ${TRAITS[pr.trait]}`, p); }
  if (!p.known.pref && eq.gauge && p.ownH >= 36){ p.known.pref = 1; say(`온습도계로 지켜보니 ${prefT(p).toFixed(1)}°C${sp.aq ? '' : `, 습도 ${prefH(p)}%`} 근처에서 제일 편해 보이긔 (취향 발견)`, p); }
  if (p.gravid){ p.gravid.t--; if (p.gravid.t <= 0) lay(p); }
  // 탈피/몰팅 상태
  const fasting = (p.molt && p.molt.ph !== 'done') || p.fast > 0;
  if (S.room) p.mood = clamp(p.mood + roomMood() * .15);
  speciesEvent(p, sp); evTick(p, sp);
  if (p.food > 50 && p.clean > 50 && p.mood > 55 && (sp.aq || p.water > 50)) bondAdd(p, .04, 'passive'); else if (p.food < 20 || p.clean < 20) bondAdd(p, -.05);
  const pupa = sp.beetle && p.stage === 1;
  if (!fasting && !pupa) p.food = clamp(p.food - 3.2 * sp.met * (pr.trait === '먹보' ? 1.25 : 1) * (sp.colony ? 1 + p.colony / 150 : 1));
  if (!sp.aq) p.water = clamp(p.water - 3 * sp.wd); else p.water = 100;
  const ck = ((sub && sub.cleanK) || 1) * decoFx(p).clean;
  p.clean = clamp(p.clean - ((sp.colony ? .8 : 1.4) + p.poop * 1.2) * ck);
  if (sp.aq) p.clean = clamp(p.clean - .6 * (eq.filter ? .3 : 1.6));
  if (sub && sub.risk && ['axo', 'newt', 'budgett'].includes(sp.id) && rnd() < .03){ p.health = clamp(p.health - 15); say('자갈을 삼킨 것 같긔! 장폐색 위험이 있으니 바닥재를 바꿔주시긔', p); }
  if (p.poopT > 0){ p.poopT--; if (p.poopT === 0){ p.poop = Math.min(5, p.poop + 1); p.poopT = -1; } }
  const needUV = (sp.g === 'liz' || sp.g === 'turt' || sp.g === 'amph') && sp.act === 'd';
  if (sp.calc) p.calc = clamp(p.calc - 1.1 * (eq.uvb ? .6 : needUV ? 2 : 1) * (sp.g === 'turt' ? .5 : 1));   // 거북은 칼슘이 천천히 빠지긔
  // 적정 범위
  p.bt = bodyT(p); const tOff = p.bt < sp.temp[0] ? sp.temp[0] - p.bt : p.bt > sp.temp[1] ? p.bt - sp.temp[1] : 0;
  // 소동물은 실내 습도면 충분해서 습도 영향이 작긔 (너무 축축할 때만 문제)
  const hOff0 = sp.aq ? 0 : (p.hum < sp.hum[0] ? sp.hum[0] - p.hum : p.hum > sp.hum[1] ? p.hum - sp.hum[1] : 0);
  const hOff = sp.g === 'rod' ? (p.hum > sp.hum[1] ? hOff0 : hOff0 * .2) : hOff0;
  let issues = 0;
  if (p.food < 15) issues++; if (!sp.aq && p.water < 15) issues++; if (p.clean < 20) issues++;
  if (tOff > 3) issues += tOff > 6 ? 2 : 1; if (hOff > 15) issues++; if (sp.calc && p.calc < 15) issues++;
  // 기분 목표
  let mt = 80 - tOff * 6 - hOff * .8 - (p.clean < 50 ? 15 : 0) - (p.food < 35 ? 15 : 0) - (!sp.aq && p.water < 35 ? 10 : 0);
  if (p.sick) mt -= 30;
  const dec = enc ? enc.decor : [];
  const fx = decoFx(p);
  mt += fx.mood;
  if (!sp.aq && !sub) mt -= 6;
  if (sub){ if (sub.hab && sub.hab.includes(sp.hab)) mt += 5; mt += sub.mood || 0; }
  if (needUV && !eq.uvb) mt -= 6;
  const sens = pr.trait === '예민함' ? 1.6 : 1;
  mt -= Math.abs(p.temp - prefT(p)) * 1.1 * sens;
  if (!sp.aq) mt -= Math.max(0, Math.abs(p.hum - prefH(p)) - 5) * .3 * sens;
  if (pr.trait === '활발함' && (dec.length >= 3 || eq.wheel)) mt += 5;
  p.mood = clamp(p.mood + (clamp(mt) - p.mood) * (pr.trait === '느긋함' ? .12 : .25));
  p.health = clamp(p.health + (issues ? -2.2 * issues : 1.4));
  if (p.health <= 20 && !p.sick){ p.sick = true; say('몸이 안 좋아 보이긔… 병원에 데려가야 하긔', p); }
  if (p.health <= 0){ p.crit = (p.crit || 0) + 1; if (p.crit === 1 || p.crit % 8 === 0) say(`위독하긔!! 지금 바로 병원에 데려가야 하긔 (${36 - p.crit}시간 남음)`, p); if (p.crit >= 36){ rainbow(p); return; } } else p.crit = 0;
  if (p.stuck){ p.stuckH = (p.stuckH || 0) + 1; if (p.stuckH === 48 && !p.toeLoss){ p.toeLoss = true; p.health = clamp(p.health - 10); say('탈피 껍질을 너무 오래 뒀긔… 발가락 끝이 상해버렸긔. 되돌릴 수 없긔', p); } } else p.stuckH = 0;
  // 경고 (가끔)
  if (tOff > 3 && rnd() < .25) say(p.bt > sp.temp[1] ? `쿨존까지 가도 덥긔 (${zoneT(p).cool.toFixed(0)}°C). 적정 ${sp.temp[0]}~${sp.temp[1]}°C이긔` : `핫존에 붙어 있어도 춥긔 (${p.temp.toFixed(0)}°C). 히터를 올려주시긔`, p);
  if (sp.calc && p.calc < 20 && rnd() < .15) { const cf = Object.keys(sp.diet).filter(k => sp.diet[k] > 0 && FOODS[k] && (FOODS[k].ins || FOODS[k].dust || FOODS[k].calc)).map(k => FOODS[k].n); say(`칼슘이 부족하긔. 뼈 약해지는 병(MBD) 오기 전에 챙겨주시긔${cf.length ? ` · 칼슘 되는 먹이: ${cf.slice(0, 3).join(', ')}` : ''} (곤충·채소는 칼슘 파우더 켜고 주기)`, p); }
  if (sp.g === 'rod' && ROD[sp.id]) rodHour(p);
  // 성장
  const avg = (p.food + (sp.aq ? 100 : p.water) + p.clean + p.mood + p.health) / 5;
  if (avg > 58 && !p.sick) p.xp += 1 + p.mood / 120;
  const need = [70, 200];
  if (p.stage < 2 && p.xp >= need[p.stage]){
    if (sp.shed === 2 && sp.id !== 'mantis' && !p.molt){ p.molt = {ph:'pre', t:18}; say('먹이를 거부하긔… 탈피가 다가오는 신호일 수 있긔', p); }
    else if (!p.molt){ p.stage++; growMsg(p); quest('grow'); }
  }
  // 탈피(파충류)
  if (sp.shed === 1){
    if (p.shed > 0){ p.shed--; if (p.shed === 0){ if (p.hum < sp.hum[0] - (decoFx(p).shed ? 12 : 5) - (p.dampUntil>=S.gh?3:0)){ p.stuck = true; say('탈피 껍질이 발가락에 남았긔! 습도가 너무 낮았긔. "탈피 돕기"를 눌러주시긔', p); } else { say(sp.g === 'liz' ? '탈피 완료! 벗은 허물은 냠냠 먹어버렸긔' : '탈피 완료긔', p); p.sheds = (p.sheds || 0) + 1; if (p.sheds === 1 || p.sheds % 5 === 0) diaryAdd(p, `${p.sheds}번째 탈피를 깔끔하게 끝냈긔`); } } }
    else { p.shedT--; if (p.shedT <= 0){ p.shed = 6; p.shedT = (p.stage === 0 ? 50 : 90) + Math.floor(rnd() * 30); say('몸이 하얗게 뿌옇긔. 탈피 시작이긔! 습도를 올려주시긔', p); } }
    if (p.stuck) p.health = clamp(p.health - 1);
  }
  // 몰팅(타란튤라/사마귀)
  if (p.molt){
    p.molt.t--;
    if (p.molt.t <= 0){
      if (p.molt.ph === 'pre'){ p.molt = {ph:'molt', t:6}; say('벌러덩 뒤집혔긔! 죽은 거 아니고 탈피 중이긔. 절대 건드리지 마시긔', p); }
      else if (p.molt.ph === 'molt'){ p.molt = {ph:'post', t:30}; if (p.stage < 2 && p.xp >= [70, 200][p.stage]){ p.stage++; growMsg(p); } else say('탈피 끝! 몸이 한 단계 커졌긔. 송곳니가 굳을 때까지 먹이는 참으시긔', p); }
      else p.molt = null;
    }
  }
  if (sp.shed === 2 && sp.id === 'mantis' && p.stage < 2 && p.xp >= [70, 200][p.stage]){ p.stage++; growMsg(p); }
  // 꼬리 재생 (레오/가고일/팻테일 등, 크레·리키 제외)
  if (!p.tail && !['crested', 'leachie'].includes(sp.id)){ p.tailRegen = (p.tailRegen || 0) + 1; if (p.tailRegen > 96){ p.tail = true; p.tailRegen = 0; say('꼬리가 다시 자랐긔! (원래보다 좀 뭉툭하긔)', p); } }
  // 군체
  if (sp.colony){
    const good = p.food > 40 && p.hum >= sp.hum[0] - 5 && p.clean > 30 && tOff < 3;
    const K = isoCap(p);
    if (good) p.colony = Math.min(K, p.colony + (p.colony * .012 * (1 - p.colony / K) + (p.colony < 20 ? .08 : 0)) * ((sub && sub.iso) || 1));
    else if (p.health < 40) p.colony = Math.max(4, p.colony * .985);
  }
}
function lay(p){
  const sp = SPI[p.sp], g = p.gravid; p.gravid = null; p.breedCD = 72;
  bump('lay_' + sp.g);
  let kind = 'egg', n = 2, t = 60, label = '알';
  if (sp.clutch){ n = sp.clutch[0] + Math.floor(rnd() * (sp.clutch[1] - sp.clutch[0] + 1)); t = sp.g === 'turt' ? 80 : 60; if (sp.live){ kind = 'live'; t = 6; label = '새끼'; } }
  else if (sp.g === 'liz'){ if (sp.id === 'bts'){ kind = 'live'; n = 2 + Math.floor(rnd() * 3); t = 6; label = '새끼'; } else { n = sp.id === 'beardie' ? 4 + Math.floor(rnd() * 3) : 2; t = 60; } }
  else if (sp.g === 'rod'){ kind = 'live'; n = 3 + Math.floor(rnd() * 4); t = 14; label = '새끼'; }
  else if (sp.g === 'amph'){ kind = 'spawn'; n = 5 + Math.floor(rnd() * 5); t = 48; label = sp.id === 'firesal' ? '유생' : '알'; }
  else if (sp.spr.k === 'tara'){ kind = 'sac'; n = 8 + Math.floor(rnd() * 8); t = 96; label = '에그색'; }
  else if (sp.spr.k === 'scorp'){ kind = 'live'; n = 4 + Math.floor(rnd() * 4); t = 24; label = '새끼(엄마 등에 업힘)'; }
  else { n = 4 + Math.floor(rnd() * 4); t = 72; label = sp.spr.k === 'mantis' ? '알집(우테카)' : '알'; }
  const morphs = []; let dead = 0;
  const gts = [], useGen = typeof GEN_ON === 'function' && GEN_ON(sp.id) && p.gt;
  for (let i = 0; i < n; i++){
    if (useGen){ const dg = (g.dadP && g.dadP.gt) || genFromLegacy(sp.id, (sp.morphs[g.dad] || sp.morphs[0]).n), c = genBreed(sp.id, p.gt, dg); if (!c) dead++; else { morphs.push(genMorphIdx(sp.id, c)); gts.push(c); } continue; }
    const m = childMorph(sp, p.morph, g.dad); if (m < 0) dead++; else morphs.push(m); }
  const need = kind === 'egg' && REP(sp.g);
  vnNews('birth'); S.nursery.push({id:'n' + Date.now().toString(36) + Math.floor(rnd() * 999), sp:p.sp, kind, label, morphs, gts:useGen ? gts : null, t, dueAt:kind==='live'?null:eggDeadline(sp,need && S.inc.owned), need, inInc:need && S.inc.owned, from:p.name, origins:[...new Set([...(p.origins || []), ...(g.dadP?.origins || [])])], ready:false, babies:null, par:{m:{...familySnapshot(p),id:p.id, parentIds:parentIds(p), n:p.name, mo:p.morph, gen:p.gen || 0, genes:FIGHT[p.sp] ? battleGenes(p) : null, gp:p.par ? [p.par.m.n, p.par.d.n] : null}, d:g.dadP || null}});
  if (p.pairs && p.pairs[0] && p.pairs[0].ok && p.pairs[0].n == null) p.pairs[0].n = morphs.length;
  let msg = `${label} ${n}${kind === 'sac' ? '개 분량' : '개'}를 낳았긔!`;
  if (kind === 'live') msg = `${label} ${n}마리가 태어났긔!`;
  if (need) msg += S.inc.owned ? ' 인큐베이터로 옮겼긔' : ' 인큐베이터가 없으면 부화율이 낮긔';
  if (dead) msg += ` (치사 유전자로 ${dead}개는 부화 못 하긔)`;
  say(msg, p);
  renderNursery();
}
function drawFarm(cv, k){
  const g = cv.getContext('2d'), F = S.farm[k], D = FARM[k], col = FOODS[k].col, W = 128, H = 28;
  g.fillStyle = F.clean < 30 ? '#4A3A22' : '#6A4A2A'; g.fillRect(0, 0, W, H);
  g.fillStyle = k === 'meal' ? '#C8A86A' : k === 'ff' ? '#8A6A4A' : '#5A3E26'; g.fillRect(0, H - 8, W, 8);
  for (let i = 0; i < 40; i++){ g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(Math.floor(hash(i, 1, 3) * W), H - 8 + Math.floor(hash(i, 2, 3) * 8), 1, 1); }
  if (k === 'cricket' || k === 'dubia'){ g.fillStyle = '#8A6A4A'; [[18, 6], [64, 9], [100, 5]].forEach(([x, y]) => { for (let j = 0; j < 4; j++) g.fillRect(x + j * 3, H - 8 - y + j % 2, 2, y); }); }
  if (F.food > 15){ g.fillStyle = '#7ACB4A'; g.fillRect(W - 20, H - 11, 10, 3); }
  const n = Math.min(70, Math.round(F.pop / D.cap * 70)), t = Math.floor(performance.now() / 400);
  for (let i = 0; i < n; i++){
    const x = Math.floor(hash(i, 7, 11) * (W - 4)) + ((t + i) % 3 === 0 ? 1 : 0), y = k === 'ff' ? Math.floor(hash(i, 9, 11) * (H - 6)) : H - 6 - Math.floor(hash(i, 9, 11) * 10);
    g.fillStyle = shade(col, hash(i, 3, 5) * .3 - .1);
    if (k === 'meal') g.fillRect(x, y, 3, 1); else if (k === 'ff') g.fillRect(x, y, 1, 1); else { g.fillRect(x, y, 2, 1); g.fillRect(x + (k === 'cricket' ? 2 : 0), y - 1, 1, 1); }
  }
}
function farmTick(){
  Object.entries(S.farm).forEach(([k, F]) => {
    const D = FARM[k], fill = F.pop / D.cap;
    F.food = Math.max(0, F.food - (.6 + fill * 1.6)); F.clean = Math.max(0, F.clean - (.4 + fill * 1.3));
    if (F.food > 15 && F.clean > 20) F.pop = Math.min(D.cap, F.pop + F.pop * D.r * (1 - fill) + .05);
    else { F.pop = Math.max(0, F.pop * (F.food <= 0 ? .975 : .992)); if (!F.warned && F.pop > 3){ F.warned = 1; addLog(`${D.n}이 ${F.food <= 15 ? '배고프긔' : '너무 더럽긔'}. 개체수가 줄고 있긔`); } }
    if (F.food > 15 && F.clean > 20) F.warned = 0;
  });
}
function nurseryTick(realOnly=false){
  let changed = false;
  S.nursery.forEach(n => {
    if (n.ready) return;
    if (n.dueAt) {
      if(gNow()<n.dueAt) return;
      n.t=0;
    } else if(realOnly) return;
    else n.t -= roomHas('incub') && rnd() < .1 ? 2 : 1;
    if (n.t <= 0){
      const sp = SPI[n.sp];
      const ok = (n.need ? (n.inInc ? .92 : .4) : .9) * Math.min(1, Math.sqrt(10 / Math.max(1, n.morphs.length)));   // 알이 많을수록 다 부화하진 않긔
      const tsd = ['leo', 'fattail'].includes(n.sp) && n.inInc;
      n.babies = n.morphs.map((m, i) => [m, n.gts ? n.gts[i] : null]).filter(() => rnd() < ok).map(([m, gt]) => ({morph:m, gt, sex:sp.colony ? null : ['stick', 'leafins'].includes(sp.id) ? 'F' : tsd ? (rnd() < .8 ? (S.inc.temp === 'low' ? 'F' : 'M') : (S.inc.temp === 'low' ? 'M' : 'F')) : (rnd() < .5 ? 'M' : 'F')})); bump('hatch', n.babies.length); if (n.babies.some(bb => sp.morphs[bb.morph] && sp.morphs[bb.morph].w === 0)) bump('combo');
      n.ready = true; changed = true;
      n.hatchDay = koreanDate(n.dueAt || gNow());
      n.unopened = n.babies.length > 0;
      addLog(`${sp.n} ${n.label}에서 ${n.babies.length}마리가 ${n.kind === 'live' ? '젖을 뗐긔' : '부화했긔'}!${n.need && !n.inInc ? ' (인큐베이터 없이 부화율이 낮았긔)' : ''}`);
    }
  });
  if (changed) renderNursery();
  return changed;
}
/* 분양 시세: 같은 종을 팔수록 값이 내려가고 하루에 20%씩 회복되긔 (MKT_K마리 팔면 반값) */
const MKT_K = 12;
function mktSold(id){ S.babyMkt = S.babyMkt || {}; return S.babyMkt[id] || 0; }
function mktMult(id, extra = 0){ return 1 / (1 + (mktSold(id) + extra) / MKT_K); }
function mktSell(id, k){ S.babyMkt = S.babyMkt || {}; S.babyMkt[id] = mktSold(id) + k; }
function mktHour(){ const M = S.babyMkt; if (!M) return; for (const k in M){ M[k] *= Math.pow(.8, 1 / 24); if (M[k] < .05) delete M[k]; } }
function mktTotal(sp, n, list){ let t = 0; list.forEach((b, i) => { t += babyPrice(sp, n, b.morph) * mktMult(sp.id, i); }); return t; }
function babyPrice(sp, n, m){ const k = {sac:.07, spawn:.14, egg:.24, live:.2}[n.kind] || .2; return Math.max(3, Math.round(familyPremium(n) * sp.price * k * morphValue(sp, m) * (n.origins?.length ? 1.3 : 1))); }
function renderNursery(){
  const el = $('nursery'); if (!el) return;
  $('nurseryPanel').hidden = !S.nursery.length && !S.inc.owned && !S.pets.some(p => petTag(p) === 'breed' && !SPI[p.sp].colony);
  refreshNestCount();
  $('incInfo').innerHTML = (S.inc.owned ? `인큐베이터 ${S.inc.temp === 'low' ? '27°C' : '32°C'} <button class="mini" id="incT">온도 바꾸기</button>` : '인큐베이터 없음') + ' <button class="mini" id="bBreeders">🧬 브리딩 후보</button>'; $('bBreeders').onclick = openBreeders;
  if ($('incT')) $('incT').onclick = () => { S.inc.temp = S.inc.temp === 'low' ? 'high' : 'low'; save(); renderNursery(); say(S.inc.temp === 'low' ? '27°C로 맞췄긔. 레오·팻테일은 암컷이 많이 나오긔' : '32°C로 맞췄긔. 레오·팻테일은 수컷이 많이 나오긔'); };
  el.innerHTML = S.nursery.length ? '' : '<div class="sub">비어 있긔. 메이팅에 성공하면 여기로 알이나 새끼가 들어오긔</div>';
  S.nursery.forEach((n, ni) => {
    const sp = SPI[n.sp];
    const box = document.createElement('div'); box.className = 'ib';
    if (!n.ready){
      box.innerHTML = `<div class="t"><b>${sp.n} ${n.label}</b><span class="sub">${n.dueAt ? hatchLabel(n) : '젖 떼기까지 게임 '+Math.max(0,Math.ceil(n.t))+'시간'}</span></div><div class="d">엄마: ${n.from} · ${n.morphs.length}개${n.need ? (n.inInc ? ' · 인큐베이터 안' : ' · <span class="tagno">인큐베이터 밖 (부화율 40%)</span>') : ''}</div>`;
      if (n.need && !n.inInc && S.inc.owned){ const bt = document.createElement('div'); bt.className = 'bt'; const b = document.createElement('button'); b.textContent = '인큐베이터로 옮기기'; b.onclick = () => { n.inInc = true;
        if(n.dueAt>gNow()) n.dueAt=gNow()+Math.round((n.dueAt-gNow())*.75);
        save(); renderNursery(); }; bt.appendChild(b); box.appendChild(bt); }
    } else {
      if (!n.babies.length) {
        const clear=document.createElement('button');
        clear.textContent=sp.n+' · 이번에는 부화하지 못했긔 · 정리';
        clear.onclick=()=>{S.nursery=S.nursery.filter(x=>x!==n);save();renderNursery();};
        box.append(clear);el.append(box);return;
      }
      if (n.unopened) {
        const egg = document.createElement('button');
        egg.className = 'ready-egg';
        egg.innerHTML = '<i></i><b>'+sp.n+'</b><span>'+(n.kind==='live'?'만나기':'알 깨기')+' ›</span>';
        egg.onclick = () => openClutch(n);
        box.append(egg);
        el.append(box);
        return;
      }
      const saleB = n.babies.filter(b => b.sale), total = Math.round(mktTotal(sp, n, saleB) * (1 + repLv() * .08)), mkt = Math.round(mktMult(sp.id) * 100);
      box.innerHTML = n.wc ? `<div class="t"><b>${n.rescue ? '구조한' : '채집한'} ${sp.n} ${n.babies.length}마리</b><span class="sub">${n.from}</span></div><div class="d">야생 개체(WC) · 처음엔 예민하고 기생충이 있을 수 있긔</div>` : `<div class="t"><b>${sp.n} 새끼 ${n.babies.length}마리</b><span class="sub">엄마: ${n.from}</span></div><div class="d">지금 ${sp.n} 분양 시세 <b style="color:${mkt >= 80 ? 'var(--good,#7c6)' : mkt >= 50 ? 'var(--coin)' : 'var(--bad)'}">${mkt}%</b>${mkt < 100 ? ' · 같은 종을 많이 팔면 값이 내려가고 하루에 조금씩 회복되긔' : ''}</div>`;
      if (n.origins?.length) box.insertAdjacentHTML('beforeend', `<div class="d">산지 혈통 ${lineageNames(n.origins)} · 새끼 분양가 +30%</div>`);
      const list = document.createElement('div'); list.className = 'bt';
      n.babies.forEach((bb, bi) => {
        const b = document.createElement('button');
        b.innerHTML = `${n.wc ? (bb.stage === 0 ? '유체' : bb.stage === 1 ? '아성체' : '성체') + (bb.origin ? ' · ' + sp.morphs[bb.morph].n : '') : sp.morphs[bb.morph].n}${bb.sex === 'M' ? ' ♂' : bb.sex === 'F' ? ' ♀' : ''} 데려오기`;
        const enc = freeEncFor(sp);
        b.disabled = !enc;
        b.onclick = () => { const e2 = freeEncFor(sp); if (!e2) return; const np = newPet(n.sp, {morph:bb.morph, sex:bb.sex, gt:bb.gt}); if (n.par && n.par.d){ if (n.par.m.genes && n.par.d.genes) np.bgenes = inheritBattleGenes(n.par.m.genes,n.par.d.genes); np.par = n.par; np.line=n.par.m.line||n.par.d.line||''; np.gen = Math.max(n.par.m.gen || 0, n.par.d.gen || 0) + 1; } if (n.origins?.length){ np.origins = [...n.origins]; np.health = 100; } if (bb.origin){ np.origins = [bb.origin]; np.expeditionWC = bb.origin; } if (n.cb) np.cb = 1; if (n.wc){ np.wc = 1; if (n.abr && FIGHT[n.sp]) np.bgenes = Object.fromEntries(BATTLE_GENES.map(k => [k, 7 + Math.floor(rnd() * 4)])); np.stage = bb.stage || 0; np.xp = [0, 70, 200][np.stage]; np.mood = 40; np.bond = 0; if (rnd() < (n.kit ? .1 : .3)) np.sick = true; diaryAdd(np, `${n.from}에서 채집해 왔긔 (야생 개체)`); } else diaryAdd(np, '우리 집에서 태어났긔!'); S.pets.push(np); e2.pid = np.id; autoLamp(np); S.dex[n.sp] = 1; n.babies.splice(bi, 1); if (!n.babies.length) S.nursery.splice(ni, 1); S.cur = S.pets.length - 1; save(); resetActor(); renderAll(); renderNursery(); say(`${sp.morphs[bb.morph].n} 새끼를 데려왔긔! 이름을 지어주시긔`, np); };
        list.appendChild(b);
        if (!n.wc){ const tg = document.createElement('button'); tg.className = 'mini' + (bb.sale ? ' on' : ''); tg.title = '분양 대기'; tg.textContent = bb.sale ? '🏷️ 분양 대기' : '· 미분류'; tg.onclick = () => { bb.sale = !bb.sale; save(); renderNursery(); }; list.appendChild(tg); }
      });
      box.appendChild(list);
      if (!n.wc){
        const bat = document.createElement('div'); bat.className = 'bt';
        const mo = [...new Set(n.babies.map(b => b.morph))], hasSex = n.babies.some(b => b.sex);
        bat.innerHTML = `<button class="mini" data-b="all">🏷️ 한 배 전체 분양 대기</button><button class="mini" data-b="none">전부 미분류</button><select class="mini" data-f="m" aria-label="모프"><option value="">모든 모프</option>${mo.map(m => `<option value="${m}">${sp.morphs[m].n}</option>`).join('')}</select>${hasSex ? '<select class="mini" data-f="s" aria-label="성별"><option value="">모든 성별</option><option value="M">♂</option><option value="F">♀</option></select>' : ''}<button class="mini" data-b="flt">조건 맞는 새끼만 분양 대기</button>`;
        bat.querySelector('[data-b=all]').onclick = () => { n.babies.forEach(b => b.sale = true); save(); renderNursery(); };
        bat.querySelector('[data-b=none]').onclick = () => { n.babies.forEach(b => b.sale = false); save(); renderNursery(); };
        bat.querySelector('[data-b=flt]').onclick = () => { const fm = bat.querySelector('[data-f=m]').value, fs = bat.querySelector('[data-f=s]') ? bat.querySelector('[data-f=s]').value : ''; let k = 0; n.babies.forEach(b => { if ((fm === '' || b.morph === +fm) && (fs === '' || b.sex === fs)){ b.sale = true; k++; } }); save(); renderNursery(); say(`조건에 맞는 새끼 ${k}마리를 분양 대기로 올렸긔`); };
        box.appendChild(bat);
      }
      const row = document.createElement('div'); row.className = 'bt';
      const sell = document.createElement('button'); sell.className = 'hi'; sell.textContent = n.wc ? (n.rescue ? '구조 단체에 맡기기' : '전부 놓아주기') : saleB.length ? `분양 대기 ${saleB.length}마리 분양 (+${total})` : '분양 대기 새끼 없음'; if (!n.wc && !saleB.length) sell.disabled = true;
      sell.onclick = () => { if (n.wc){ S.nursery.splice(ni, 1); save(); renderNursery(); renderHomeTab(); say('잡았던 곳에 조심히 놓아줬긔. 잘 살아라긔'); return; } if (!sell.dataset.ok){ sell.dataset.ok = 1; sell.textContent = `정말 ${saleB.length}마리 보내긔? (되돌릴 수 없긔)`; return; } if(!S.nursery.includes(n)||saleB.some(b=>!n.babies.includes(b)))return renderNursery();
      for(const b of saleB) recordSupply(n.sp,b);
      addCoins(total, 'baby_sale'); mktSell(sp.id, saleB.length); n.babies = n.babies.filter(b => !b.sale); if (!n.babies.length) S.nursery.splice(ni, 1); save(); renderNursery(); renderTop(); say(`분양 대기 새끼 ${saleB.length}마리를 좋은 집사들에게 보내고 ${total}코인 받았긔${n.babies.length ? ` · 남은 ${n.babies.length}마리는 그대로 있긔` : ''}`); };
      row.appendChild(sell); box.appendChild(row);
      if (!freeEncFor(sp)) box.insertAdjacentHTML('beforeend', `<div class="d">데려오려면 빈 사육장(${encChoices(sp).map(t => ENC[t].n).join(' / ')})이 필요하긔</div>`);
    }
    el.appendChild(box);
  });
}

function rainbow(p){
  const sp = SPI[p.sp], i = S.pets.indexOf(p); if (i < 0) return;
  const e = encOf(p); if (e && e.pid === p.id) encFree(e);
  S.pets.splice(i, 1); S.memorial.push({name:p.name, sp:p.sp, days:Math.floor((p.ownH || 0) / 24)});
  S.cur = Math.max(0, Math.min(S.cur, S.pets.length - 1));
  addLog(`${p.name}(${sp.n})이(가) 무지개다리를 건넜긔… 함께한 ${Math.floor((p.ownH || 0) / 24)}일 고마웠긔`);
  resetActor(); renderAll();
}
function givePrice(p){ return Math.round(givePrice0(p) * (SPI[p.sp].colony ? 1 : mktMult(p.sp))); }
function givePrice0(p){ const sp = SPI[p.sp]; const bzv = BSIZE[p.sp] && p.stage === 2 ? .8 + .6 * beetleR(p) : 1; const group = sp.colony ? Math.min(1.65, Math.floor(p.colony || 0) * .019) : 1; return Math.round(familyPremium(p) * sp.price * .55 * [.3, .6, 1][p.stage] * morphValue(sp, p.morph) * (p.health / 100) * group * bzv * (p.gen && p.origins?.length ? 1.3 : 1)); }
function vetCost(sp){ return Math.round((30 + sp.rar * 15) * (S.room && typeof roomSetOn === 'function' && roomSetOn('lab') ? .7 : 1)); }
function growMsg(p){
  const sp = SPI[p.sp];
  if (p.stage === 2) bump(['snake', 'turt'].includes(sp.g) ? 'adult_snaketurt' : 'adult_' + sp.g);
  diaryAdd(p, `${stageName(sp, p.stage)}(으)로 자랐긔! (체중 약 ${fmtW(wtOf(p))})`);
  if (sp.beetle){ if (p.stage === 1){ beetleR(p); say('번데기가 됐긔! 이 기간엔 먹지도 움직이지도 않긔. 애벌레 때 먹은 매트로 크기가 정해졌긔', p); return; }
    const mm = beetleMM(p); if (mm){ S.bigRec ||= {}; const rec = !S.bigRec[sp.id] || mm > S.bigRec[sp.id]; if (rec) S.bigRec[sp.id] = mm; diaryAdd(p, `성충 체장 ${mm}mm${rec ? ' · 우리 집 최대 기록!' : ''}`); say(`성충이 됐긔!! 체장 ${mm}mm${rec ? ' — 우리 집 최대 기록이긔!' : ''} 이제 곤충젤리를 먹긔`, p); return; }
    say('성충이 됐긔!! 이제 곤충젤리를 먹긔', p); return; }
  say(`${stageName(sp, p.stage)}(으)로 자랐긔!`, p);
}
