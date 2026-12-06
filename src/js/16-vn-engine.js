/* 친밀도는 천천히 오르긔: 모든 상승에 VN_GAIN을 곱하긔 (깎이는 건 그대로) */
const VN_GAIN = .3;
let vnLast = 0;
function vnGain(rel, n){ const g = n > 0 ? Math.max(1, Math.round(n * VN_GAIN)) : n; rel.xp = Math.max(0, Math.min(VN_MAX, rel.xp + g)); vnLast = g; return g; }
/* ================= 인연 2.0 — 엔진 ================= */
function gameCal(day){ const d0 = (day == null ? dayOf() : day) - 1; return {y:Math.floor(d0 / 112), s:Math.floor((d0 % 112) / 28), d:d0 % 28 + 1, w:d0 % 7}; }
function calTxt(day){ const c = gameCal(day); return `${SEASONS[c.s]} ${c.d}일 (${WEEK[c.w]})`; }
function vnState(){ S.vn ||= {}; const V = S.vn; V.dates ||= []; V.news ||= []; V.pend ||= []; V.giftDay ||= {}; V.known ||= {}; V.fest ||= {}; V.grp ||= {}; V.crisis ||= {}; V.bday ||= {}; return V; }
function vnTier(x){ return x >= 200 ? '평생의 인연' : x >= 150 ? '특별한 사이' : x >= 100 ? '절친' : x >= 50 ? '친구' : x >= 20 ? '아는 사이' : '처음 본 사이'; }
function npcStatus(key, h, day){ const N = NPC[key]; h = h == null ? hourOf() : h; const w = gameCal(day).w;
  const [a0, a1] = N.after, after = a0 <= a1 ? h >= a0 && h < a1 : h >= a0 || h < a1;
  if (w === N.off && !after) return {in:false, after:false, txt:`오늘은 ${N.name} 쉬는 날이긔 (${WEEK[N.off]}요일 휴무)`};
  const inShop = h >= N.open && h < N.close;
  if (inShop) return {in:true, after:false, txt:`${N.place}에 있긔 · ${N.open}~${N.close}시`};
  if (after) return {in:false, after:true, txt:`마감 후 · ${a0}~${a1 % 24}시는 둘이 이야기할 수 있는 시간이긔`};
  return {in:false, after:false, txt:h < N.open ? `아직 출근 전이긔 · ${N.open}시에 나오긔` : `퇴근했긔 · 마감 후 이야기는 ${a0}~${a1 % 24}시`};
}
function vnCh(key){ const N = NPC[key]; if (key === 'rival') return N.ch.map(c => ({th:c[0], t:c[1], line:c[2], opts:c[3], reps:c[4]}));
  const old = [[20, AFTER_HOURS[key]], ...(AFTER_MORE[key] || [])].map(([th, s]) => ({th, t:s[0], line:s[1], opts:[s[2], s[3]], reps:[s[4], s[5]]}));
  return old.concat(N.ch.map(c => ({th:c[0], t:c[1], line:c[2], opts:c[3], reps:c[4]}))); }
function vnRel(key){ const r = shopRelation(key); r.after ||= {}; if (r.afterHours && !r.after[0]) r.after[0] = r.afterHours; r.mem ||= []; return r; }
function vnMem(rel, t, c, r){ rel.mem.unshift({d:dayOf(), t, c, r}); if (rel.mem.length > 60) rel.mem.length = 60; }
function vnPic(key){ return key === 'rival' ? `<div class="store-art rival-art" aria-hidden="true"><img src="rival_1.jpg" alt="" onerror="this.remove()"><span>한카이</span></div>` : storePicture(key); }
/* 오늘의 안부 대사 */
function vnTalkLine(key, rel){ const N = NPC[key], V = vnState(), today = dayOf(), h = hourOf(); rel.heard ||= [];
  if (rel.missLine){ const l = rel.missLine; delete rel.missLine; return l; }
  const c = gameCal(), fest = FESTS.find(f => f.s === c.s && f.d === c.d); if (fest && rnd() < .6) return fest.say[key];
  if (c.s === N.bday[0] && c.d === N.bday[1] && rnd() < .5) return pick(['오늘… 사실 좀 특별한 날이에요. 아니에요, 그냥요.', '오늘따라 다들 저한테 잘해 주네요. 무슨 날인가?']);
  const news = V.news.filter(n => today - n.day <= 2 && N.news[n.k] && !rel.heard.includes('news' + n.k + n.day));
  if (news.length && rnd() < .7){ const n = news[0]; rel.heard.unshift('news' + n.k + n.day); return N.news[n.k] + (n.who ? '' : ''); }
  const b = h >= 6 && h < 11 ? 'm' : h >= 11 && h < 17 ? 'a' : h >= 17 && h < 21 ? 'e' : 'n';
  const pool = [...N.talk[b], ...((SHOP_TALKS[key] || []).filter(t => rel.xp >= t[0]).map(t => t[1]))];
  const fresh = pool.filter(l => !rel.heard.includes(l)), ln = pick(fresh.length ? fresh : pool);
  rel.heard = [ln, ...rel.heard.filter(x => x !== ln)].slice(0, 40); return ln; }
/* 인연 카드 (상점 안·대회장 공통) */
function vnCard(el, key, intro){
  const N = NPC[key], rel = vnRel(key), V = vnState(), today = dayOf(), st = npcStatus(key);
  const card = document.createElement('div'); card.className = 'vn';
  card.innerHTML = vnPic(key) + '<div class="vn-box"><div class="vn-name"><b></b><span></span></div><div class="vn-st sub"></div><p class="vn-line"></p><div class="vn-choices"></div></div>';
  el.append(card); card.querySelector('b').textContent = N.name; card.querySelector('.vn-name span').textContent = '♥ ' + rel.xp + '/' + VN_MAX + ' · ' + vnTier(rel.xp); card.querySelector('.vn-st').textContent = st.txt;
  const line = card.querySelector('.vn-line'), choices = card.querySelector('.vn-choices');
  const button = (label, fn, dis) => { const b = document.createElement('button'); b.textContent = label; if (dis) b.disabled = true; else b.onclick = fn; choices.append(b); return b; };
  const finish = (words, gain = 10) => {
    rel.lastLine = words;
    vnGain(rel, gain);
    save();
    renderAll();
    if (storeKey) renderShop();
    // The owner dialog lives outside the shop that renderShop rebuilds.
    if (el.isConnected && el.id === 'pRel') {
      el.replaceChildren();
      shopTrustPanel(el, key.startsWith('aq'));
      const reply = el.querySelector('.vn-line');
      if (!reply.textContent.includes(words)) reply.prepend(words + ' ');
      reply.scrollIntoView({block:'nearest'});
    }
  };
  line.textContent = st.in || st.after ? (rel.lastLine || intro || N.talk.a[0]) : `(${N.name}은(는) 지금 자리에 없긔) ${rel.lastLine ? '· 마지막으로 들은 말: "' + rel.lastLine + '"' : ''}`;
  const here = st.in || st.after;
  // 이야기(챕터)
  const chs = vnCh(key), nextI = chs.findIndex((c, i) => !rel.after[i]);
  if (nextI >= 0){ const c = chs[nextI];
    if (rel.xp < c.th) button(`다음 이야기 · ♥${c.th}`, null, true);
    else if (rel.afterDay === today) button('다음 이야기는 내일 이어지긔', null, true);
    else if (S.speed !== 1) button('다음 이야기 · 1배속에서만 볼 수 있긔', null, true);
    else if (!st.after) button(`다음 이야기 · 마감 후 ${N.after[0]}~${N.after[1] % 24}시`, null, true);
    else button(`💌 ${nextI + 1}장 · ${c.t}`, () => vnScene(key, nextI)); }
  if (here){
    if (rel.talkDay !== today) button('오늘의 안부', () => { if (rel.talkDay === today) return; rel.talkDay = today; finish(vnTalkLine(key, rel), 6); });
    if (V.giftDay[key] !== today) button('🎁 선물하기', () => vnGift(key));
    const active = V.dates.find(d => d.key === key);
    if (active) button(`📅 약속 · ${calTxt(active.day)} ${active.h}시`, null, true);
    else if (rel.xp >= 40) button('📅 약속 잡기', () => vnDatePick(key));
  }
  if (rel.mem.length || Object.keys(rel.after).length) button(`둘의 추억 ${Object.keys(rel.after).length}/${chs.length}`, () => vnMemories(key));
  return {rel, line, choices, button, finish, today, st, card};
}
function vnScene(key, i){ const N = NPC[key], c = vnCh(key)[i], rel = vnRel(key), today = dayOf(); if (rel.after[i] || rel.afterDay === today) return;
  modal(`<h2>${i + 1}장 · ${c.t}</h2>${vnPic(key)}<p>${c.line}</p><div class="all">${c.opts.map((o, k) => `<button data-vo="${k}">${o}</button>`).join('')}</div><button id="mClose">다음에</button>`);
  document.querySelectorAll('[data-vo]').forEach(b => b.onclick = () => { if (rel.after[i]) return; const k = +b.dataset.vo; rel.after[i] = {day:today, choice:k}; rel.afterDay = today; if (!i && key !== 'rival') rel.afterHours = rel.after[0];
    rel.rt = rel.rt || [0, 0, 0]; rel.rt[k]++; const gift = [0, 60, 120, 300][i] || (i >= 4 ? 80 : 0); if (gift){ addCoins(gift, 'exhibit'); S.rep ||= {xp:0}; S.rep.xp += 5; }
    rel.lastLine = c.reps[k]; vnGain(rel, 12); vnMem(rel, `${i + 1}장 ${c.t}`, c.opts[k], c.reps[k]);
    const last = i === vnCh(key).length - 1;
    if (last){ rel.ending = today; addCoins(500, 'exhibit'); S.rep.xp += 50; }
    save(); closeModal();
    modal(`<h2>${c.t}</h2>${vnPic(key)}<p><b>${N.name}</b> ${c.reps[k]}</p>${gift ? `<p class="sub">선물 ${gift}코인 · 평판 +5</p>` : ''}${last ? `<div class="ib"><b>엔딩 · ${N.name}</b><p style="margin:4px 0">${N.end}</p><p class="sub">엔딩 보상 500코인 · 평판 +50 · 앞으로 매주 ${N.name}의 선물이 도착하긔</p></div>` : ''}<button id="mClose">닫기</button>`);
    renderAll(); if (storeKey) renderShop(); }); }
function vnMemories(key){ const N = NPC[key], rel = vnRel(key);
  modal(`<h2>${N.name}와의 추억</h2><p class="sub" style="margin:0">♥ ${rel.xp}/${VN_MAX} · ${vnTier(rel.xp)}${rel.ending ? ' · 엔딩 완료' : ''}</p>${rel.mem.map(m => `<div class="ib"><b>${m.t}</b><p class="sub" style="margin:2px 0">${calTxt(m.d)} · ${m.c}</p><p style="margin:2px 0">${m.r}</p></div>`).join('') || '<p class="sub">아직 추억이 없긔</p>'}<button id="mClose">닫기</button>`); }
/* 선물 */
function vnGift(key){ const N = NPC[key], V = vnState(), rel = vnRel(key), today = dayOf(), c = gameCal(), bday = c.s === N.bday[0] && c.d === N.bday[1], bk = key + c.y;
  modal(`<h2>${N.name}에게 선물</h2>${bday && !V.bday[bk] ? '<p class="sub" style="color:var(--coin)">🎂 오늘은 생일이긔! 선물 효과 2배</p>' : ''}<p class="sub" style="margin:0">하루에 한 번만 줄 수 있긔. 좋아하는 걸 주면 더 기뻐하긔.</p><div class="all">${Object.entries(GIFTS).map(([k, G]) => { const kn = (V.known[key] || {})[k]; return `<button data-gf="${k}" ${S.coins < G.price ? 'disabled' : ''}>${G.n} · ${G.price}코인${kn ? ` · ${{love:'💖', like:'🙂', meh:'😐', hate:'😣'}[kn]}` : ''}</button>`; }).join('')}</div><button id="mClose">닫기</button>`);
  document.querySelectorAll('[data-gf]').forEach(b => b.onclick = () => { const k = b.dataset.gf, G = GIFTS[k]; if (V.giftDay[key] === today || S.coins < G.price) return; spendCoins(G.price, 'gift'); V.giftDay[key] = today;
    const r = N.love.includes(k) ? 'love' : N.like.includes(k) ? 'like' : N.hate.includes(k) ? 'hate' : 'meh'; (V.known[key] ||= {})[k] = r;
    let gain = {love:15, like:8, meh:3, hate:-5}[r], words = pick(N.gift[r]);
    if (bday && !V.bday[bk]){ V.bday[bk] = 1; gain = Math.max(gain, 0) * 2 + 10; words = N.bdayLine; vnMem(rel, '생일', G.n, N.bdayLine); }
    rel.lastLine = words; vnGain(rel, gain); save(); closeModal();
    modal(`<h2>${G.n}</h2>${vnPic(key)}<p><b>${N.name}</b> ${words}</p><p class="sub">친밀도 ${gain >= 0 ? '+' : ''}${gain}</p><button id="mClose">닫기</button>`); renderTop(); if (storeKey) renderShop(); }); }
/* 약속 */
function vnSlots(key){ const N = NPC[key], out = [], d0 = dayOf();
  for (let d = d0 + 1; d <= d0 + 6 && out.length < 3; d++){ const w = gameCal(d).w; const h = w === N.off ? 14 : (N.after[0] % 24); out.push({day:d, h, place:out.length}); }
  return out; }
function vnDatePick(key){ const N = NPC[key], V = vnState(), sl = vnSlots(key);
  modal(`<h2>${N.name}와 약속 잡기</h2><p class="sub" style="margin:0">약속 시간이 되면 알림이 오고, 1배속으로 바뀌긔. 2시간 안에 가야 하고, 놓치면 서운해하긔.</p><div class="all">${sl.map((s, i) => `<button data-ds="${i}">${calTxt(s.day)} ${s.h}시 · ${N.dates[s.place][0]}</button>`).join('')}</div><button id="mClose">다음에</button>`);
  document.querySelectorAll('[data-ds]').forEach(b => b.onclick = () => { if (V.dates.some(d => d.key === key)) return; const s = sl[+b.dataset.ds]; V.dates.push({key, day:s.day, h:s.h, place:s.place}); const rel = vnRel(key);
    rel.lastLine = `그럼 ${calTxt(s.day)} ${s.h}시에 ${N.dates[s.place][0]}에서 봐요. 늦으면 안 돼요.`; save(); closeModal(); toast('약속을 잡았긔!'); renderAll(); if (storeKey) renderShop(); }); }
function vnDateScene(d){ const N = NPC[d.key], D = N.dates[d.place], rel = vnRel(d.key), V = vnState();
  modal(`<h2>📅 ${N.name} · ${D[0]}</h2>${vnPic(d.key)}<p><b>${N.name}</b> ${D[1]}</p><div class="all">${D[2].map((o, k) => `<button data-dc="${k}">${o}</button>`).join('')}</div>`);
  document.querySelectorAll('[data-dc]').forEach(b => b.onclick = () => { if (!V.dates.includes(d)) return; const k = +b.dataset.dc; V.dates = V.dates.filter(x => x !== d); vnGain(rel, 14); rel.lastLine = D[3][k]; rel.dates = (rel.dates || 0) + 1; vnMem(rel, '약속 · ' + D[0], D[2][k], D[3][k]);
    save(); closeModal(); modal(`<h2>${D[0]}</h2>${vnPic(d.key)}<p><b>${N.name}</b> ${D[3][k]}</p><p class="sub">친밀도 +${vnLast}</p><button id="mClose">닫기</button>`); renderAll(); }); }
/* 매 게임 시간 */
function vnHour(H){ if (!S.started) return; const V = vnState(), h = H % 24, day = Math.floor(H / 24) + 1; roomDaily(H);
  V.dates.slice().forEach(d => { const abs = (d.day - 1) * 24 + d.h;
    if (H >= abs && H < abs + 2 && !d.ready){ d.ready = 1; if (S.speed !== 1){ S.speed = 1; setTimeout(() => toast('약속 시간이라 1배속으로 바꿨긔'), 300); } setTimeout(() => toast(`💌 ${NPC[d.key].name}와 약속 시간이긔! 위 알림을 눌러 가시긔`), 500); }
    if (H >= abs + 2){ V.dates = V.dates.filter(x => x !== d); const rel = vnRel(d.key); rel.xp = Math.max(0, rel.xp - 8); rel.missLine = NPC[d.key].miss; addLog(`${NPC[d.key].name}와의 약속을 놓쳤긔… 친밀도 −8`); } });
  V.pend = V.pend.filter(p => !p.exp || H < p.exp);
  if (h === 9){
    GROUP_EV.forEach(g => { if (!V.grp[g.id] && g.who.every(k => vnRel(k).xp >= 60) && !V.pend.some(p => p.id === g.id)) V.pend.push({type:'grp', id:g.id}); });
    VN_KEYS.forEach(k => { const rel = vnRel(k); if (rel.xp >= 40 && !V.crisis[k] && !V.pend.some(p => p.type === 'crisis') && rnd() < .05) V.pend.push({type:'crisis', key:k, exp:H + 48}); });
    if (typeof roomDaily === 'function') 0;
    if (gameCal(day).w === 0) VN_KEYS.forEach(k => { const rel = vnRel(k); if ((rel.perk || rel.ending) && rel.weekGift !== day){ rel.weekGift = day; vnWeekly(k); } });
  } }
function vnWeekly(k){ const N = NPC[k]; let t = '';
  if (k === 'pet2'){ S.inv.jelly = (S.inv.jelly || 0) + 10; t = '곤충젤리 10개'; }
  else if (k === 'rival'){ S.drillVouchers ||= {}; ['atk', 'def', 'spd'].forEach(x => S.drillVouchers[x] = (S.drillVouchers[x] || 0) + 1); t = '훈련 무료권 3장'; }
  else if (k === 'aq0' || k === 'aq1'){ const A = aqInit(); A.food.flake = (A.food.flake || 0) + 10; addCoins(60, 'gift_in'); t = '물고기 먹이 10회분 · 60코인'; }
  else { addCoins(k === 'work' ? 100 : 80, 'gift_in'); t = `${k === 'work' ? 100 : 80}코인`; }
  addLog(`📦 ${N.name}의 주간 선물이 도착했긔 · ${t}`); }
function vnEnc(kind){ if (!S.started || rnd() > .25) return; const V = vnState(), keys = VN_KEYS.filter(k => vnRel(k).xp >= 15 && NPC[k].enc[kind]); if (!keys.length) return; const k = pick(keys);
  V.pend.push({type:'enc', key:k, kind, exp:Math.floor(S.gh) + 10}); save(); }
function vnNews(k){ if (!S.started) return; const V = vnState(); V.news.unshift({k, day:dayOf()}); if (V.news.length > 12) V.news.length = 12; }
/* 상단 알림 막대 */
function vnItems(){ const V = vnState(), out = [], c = gameCal(), h = hourOf(), H = Math.floor(S.gh);
  V.dates.filter(d => d.ready).forEach(d => out.push({t:`💌 ${NPC[d.key].name}와 약속 · ${NPC[d.key].dates[d.place][0]} (지금!)`, f:() => vnDateScene(d)}));
  const fi = FESTS.findIndex(f => f.s === c.s && f.d === c.d), fk = c.y + '-' + fi;
  if (fi >= 0 && !V.fest[fk]){ const F = FESTS[fi]; out.push(h >= 17 && h < 23 ? (S.speed === 1 ? {t:`🎆 ${F.n} — 같이 갈 사람 고르기`, f:() => vnFest(fi, fk)} : {t:`🎆 ${F.n}은 1배속에서 함께할 수 있긔`, f:null}) : {t:`🎆 오늘은 ${F.n}! 저녁 5시부터 열리긔`, f:null}); }
  VN_KEYS.forEach(k => { const N = NPC[k]; if (c.s === N.bday[0] && c.d === N.bday[1] && vnRel(k).xp >= 20 && !V.bday[k + c.y]) out.push({t:`🎂 오늘은 ${N.name} 생일이긔 · 선물을 주면 2배로 기뻐하긔`, f:() => k === 'rival' ? enterStore('rival') : enterStore(k)}); });
  V.pend.forEach(p => {
    if (p.type === 'enc') out.push({t:`✨ ${NPC[p.key].name}을(를) 우연히 만났긔`, f:() => vnEncScene(p)});
    if (p.type === 'grp'){ const g = GROUP_EV.find(x => x.id === p.id); out.push(S.speed === 1 && h >= 10 && h < 22 ? {t:`👥 ${g.t}`, f:() => vnGroup(p, g)} : {t:`👥 ${g.t} · 1배속 낮 시간에 열리긔`, f:null}); }
    if (p.type === 'visit') out.push({t:`🚪 ${NPC[p.key].name}이(가) 방에 놀러 왔긔`, f:() => vnVisit(p)});
    if (p.type === 'crisis') out.push({t:`🚨 ${NPC[p.key].name}에게 문제가 생겼긔! (${Math.max(1, Math.ceil((p.exp - H) / 24))}일 안에)`, f:() => vnCrisis(p)}); });
  return out; }
function vnBarRender(){ let bar = $('vnBar'); if (!bar){ const top = document.querySelector('.top'); if (!top) return; bar = document.createElement('div'); bar.id = 'vnBar'; top.after(bar); }
  const it = S.started ? vnItems() : []; bar.hidden = !it.length; bar.replaceChildren();
  it.forEach(o => { const b = document.createElement('button'); b.textContent = o.t; if (o.f) b.onclick = o.f; else b.disabled = true; bar.append(b); }); }
function vnFest(fi, fk){ const F = FESTS[fi], V = vnState(), ks = VN_KEYS.filter(k => vnRel(k).xp >= 30);
  modal(`<h2>🎆 ${F.n}</h2><p>${F.line}</p>${ks.length ? `<div class="all">${ks.map(k => `<button data-fs="${k}">${NPC[k].name}와 가긔 (♥${vnRel(k).xp})</button>`).join('')}</div>` : '<p class="sub">같이 갈 만큼 친한 사람이 아직 없긔 (친밀도 30 이상)</p>'}<button data-fs="">혼자 구경하기</button><button id="mClose">닫기</button>`);
  document.querySelectorAll('[data-fs]').forEach(b => b.onclick = () => { if (V.fest[fk]) return; V.fest[fk] = 1; const k = b.dataset.fs; closeModal();
    if (!k){ addLog(`${F.n}을(를) 혼자 구경했긔`); S.rep ||= {xp:0}; S.rep.xp += 3; save(); renderAll(); return; }
    const rel = vnRel(k), w = F.say[k]; vnGain(rel, 15); rel.lastLine = w; vnMem(rel, F.n, '같이 가긔', w); save();
    modal(`<h2>${F.n} · ${NPC[k].name}</h2>${vnPic(k)}<p><b>${NPC[k].name}</b> ${w}</p><p class="sub">친밀도 +${vnLast}</p><button id="mClose">닫기</button>`); renderAll(); }); }
function vnEncScene(p){ const N = NPC[p.key], E = N.enc[p.kind], rel = vnRel(p.key), V = vnState();
  modal(`<h2>✨ 우연한 만남</h2>${vnPic(p.key)}<p>${E[0]}</p><div class="all">${E[1].map((o, k) => `<button data-ec="${k}">${o}</button>`).join('')}</div>`);
  document.querySelectorAll('[data-ec]').forEach(b => b.onclick = () => { if (!V.pend.includes(p)) return; const k = +b.dataset.ec; V.pend = V.pend.filter(x => x !== p); vnGain(rel, 7); rel.lastLine = E[2][k]; vnMem(rel, '우연한 만남', E[1][k], E[2][k]); save(); closeModal();
    modal(`<h2>${N.name}</h2>${vnPic(p.key)}<p><b>${N.name}</b> ${E[2][k]}</p><p class="sub">친밀도 +${vnLast}</p><button id="mClose">닫기</button>`); renderAll(); }); }
function vnGroup(p, g){ const V = vnState();
  modal(`<h2>👥 ${g.t}</h2><div class="vn-duo">${g.who.map(k => vnPic(k)).join('')}</div><p>${g.line}</p><div class="all">${g.o.map((o, k) => `<button data-gc="${k}">${o[0]}</button>`).join('')}</div>`);
  document.querySelectorAll('[data-gc]').forEach(b => b.onclick = () => { if (V.grp[g.id]) return; const k = +b.dataset.gc; V.grp[g.id] = 1; V.pend = V.pend.filter(x => x !== p); g.who.forEach(w => { const r = vnRel(w); vnGain(r, 10); vnMem(r, g.t, g.o[k][0], g.o[k][1]); });
    save(); closeModal(); modal(`<h2>${g.t}</h2><p>${g.o[k][1]}</p><p class="sub">${g.who.map(w => NPC[w].name).join(', ')} 친밀도 +10</p><button id="mClose">닫기</button>`); renderAll(); }); }
function vnCrisis(p){ const N = NPC[p.key], C = N.crisis, V = vnState(), rel = vnRel(p.key);
  modal(`<h2>🚨 ${N.name}의 위기</h2>${vnPic(p.key)}<p>${C[0]}</p><div class="all">${C[1].map((o, k) => `<button data-cc="${k}" ${o[1] > 0 ? (S.coins < o[1] ? 'disabled' : '') : (stam().v < -o[1] ? 'disabled' : '')}>${o[0]}</button>`).join('')}</div><p class="sub">도와주면 보상: ${C[2]}</p><button id="mClose">나중에</button>`);
  document.querySelectorAll('[data-cc]').forEach(b => b.onclick = () => { if (!V.pend.includes(p)) return; const o = C[1][+b.dataset.cc];
    if (o[1] > 0){ if (S.coins < o[1]) return; spendCoins(o[1], 'gift'); } else { const s = stam(); if (s.v < -o[1]) return; s.v += o[1]; }
    V.pend = V.pend.filter(x => x !== p); V.crisis[p.key] = 1; rel.perk = 1; vnGain(rel, 20); rel.lastLine = o[2]; vnMem(rel, '위기', o[0], o[2]); save(); closeModal();
    modal(`<h2>${N.name}</h2>${vnPic(p.key)}<p><b>${N.name}</b> ${o[2]}</p><p class="sub">친밀도 +${vnLast} · ${C[2]}</p><button id="mClose">닫기</button>`); renderAll(); }); }
/* 인연 수첩 */
function vnNotebook(){ const V = vnState(), c = gameCal(), today = dayOf();
  const up = []; for (let d = today; d < today + 28; d++){ const g = gameCal(d); FESTS.forEach(f => { if (f.s === g.s && f.d === g.d) up.push(`${calTxt(d)} · 🎆 ${f.n}`); }); VN_KEYS.forEach(k => { const N = NPC[k]; if (vnRel(k).xp >= 20 && N.bday[0] === g.s && N.bday[1] === g.d) up.push(`${calTxt(d)} · 🎂 ${N.name} 생일`); }); }
  V.dates.forEach(d => up.push(`${calTxt(d.day)} ${d.h}시 · 📅 ${NPC[d.key].name}와 ${NPC[d.key].dates[d.place][0]}`));
  modal(`<h2>인연 수첩</h2><p class="sub" style="margin:0">오늘은 ${calTxt()} ${hourOf()}시 · 이야기·약속·축제는 1배속에서 진행되긔</p>
    <h3>다가오는 일정</h3>${up.length ? up.map(x => `<div class="sub">· ${x}</div>`).join('') : '<div class="sub">4주 안에 일정이 없긔</div>'}
    <h3>사람들</h3>${VN_KEYS.map(k => { const N = NPC[k], r = vnRel(k), st = npcStatus(k), ch = vnCh(k), ni = ch.findIndex((x, i) => !r.after[i]), kn = V.known[k] || {};
      return `<div class="ib"><div class="t"><b>${N.name} · ${N.place}</b><span class="sub">♥${r.xp} ${vnTier(r.xp)}</span></div><div class="d">${st.txt}<br>휴무 ${WEEK[N.off]}요일 · 마감 후 ${N.after[0]}~${N.after[1] % 24}시${r.xp >= 20 ? ` · 생일 ${SEASONS[N.bday[0]]} ${N.bday[1]}일` : ''}<br>이야기 ${Object.keys(r.after).length}/${ch.length}${ni >= 0 ? ` · 다음 ${ni + 1}장은 ♥${ch[ni].th}` : ' · 엔딩 완료'}${Object.keys(kn).length ? '<br>선물 반응: ' + Object.entries(kn).map(([g, v]) => GIFTS[g].n + ({love:'💖', like:'🙂', meh:'😐', hate:'😣'}[v])).join(' ') : ''}</div></div>`; }).join('')}<button id="mClose">닫기</button>`); }
