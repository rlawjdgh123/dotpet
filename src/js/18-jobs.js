/* ================= 알바 ================= */
let JOB = null, jobTimer = null;
const RANKS = [['알바생', 1], ['시니어 알바', 1.2], ['매니저', 1.45], ['점장 대리', 1.7]];
function jobRank(){ const j = S.job; return j.trust >= 95 && j.shifts >= 15 ? 3 : j.trust >= 85 ? 2 : j.trust >= 70 ? 1 : 0; }
// 하루 체력: 알바·채집이 같은 체력을 나눠 쓰고, 다음 날 아침에 회복하긔 (방이 쾌적할수록 더 많이)
const COST = {job:40, job2:25, job3:25};
const JGEAR = {
  shoes:{n:'편한 운동화', price:240, d:'모든 알바 체력 소모 −10'},
  cert:{n:'반려파충류 상담 자격증', price:480, d:'상담 알바 급여 +30%, 오답 때 신뢰 감소 −6'},
  badge:{n:'명찰·앞치마', price:180, d:'상담 알바 팁 +3, 단골이 생길 확률 ↑'},
  gloves:{n:'고무장갑·집게', price:150, d:'청소 알바 똥당 +1.5코인, 실수해도 점수 차감 없음'},
  net:{n:'고급 미세망 뜰채', price:210, d:'수족관 알바 시간 +10초, 뜰채 판정이 넓어지긔'},
};
const hasJG = k => !!(S.jgear && S.jgear[k]);
function jobCost(k){ return Math.max(5, COST[k] - (hasJG('shoes') ? 10 : 0)); }
function renderJGear(el){
  el.innerHTML = Object.entries(JGEAR).map(([k,g])=>'<div class="ib"><div class="t"><b>'+g.n+'</b><button data-jg="'+k+'" '+(hasJG(k)||S.coins<g.price?'disabled':'')+'>'+(hasJG(k)?'보유 중':g.price+'코인 · 구매')+'</button></div><div class="d">'+g.d+'</div></div>').join('');
  el.querySelectorAll('[data-jg]').forEach(b => b.onclick = () => { const k = b.dataset.jg, G = JGEAR[k]; if (hasJG(k)){ toast(`${G.n}: ${G.d}`); return; } if (S.coins < G.price){ toast('코인이 부족하긔'); return; } spendCoins(G.price, 'gear'); S.jgear = S.jgear || {}; S.jgear[k] = 1; addLog(`알바 장비 「${G.n}」을(를) 샀긔`); save(); renderTop(); renderShop(); }); }
const STAM_RE = {n:15, ms:10 * 60e3};   // 실제 10분마다 +15 (배속과 무관)
function stam(){ const mx = stamMax(), now = Date.now(); let st = S.stam; if (!st || st.t == null){ st = S.stam = {v:Math.min(mx, st ? st.v : mx), t:now}; }
  if (st.v >= mx){ st.t = now; } else { const k = Math.floor((now - st.t) / STAM_RE.ms); if (k > 0){ st.v = Math.min(mx, st.v + k * STAM_RE.n); st.t = st.v >= mx ? now : st.t + k * STAM_RE.ms; } }
  return st; }
function stamNext(){ const st = stam(); if (st.v >= stamMax()) return 0; return Math.max(1, Math.ceil((st.t + STAM_RE.ms - Date.now()) / 60e3)); }
function stamMax(){ return Math.min(150, 80 + Math.round((S.room ? roomComfort() : 0) * 2 / 3) + (S.room ? (roomSetOn('cafe') ? 10 : 0) + (roomHas('sofa') ? 5 : 0) + (roomHas('beanbag') ? 5 : 0) : 0)); }
function stamMult(v){ return v >= 70 ? 1 : v >= 40 ? .85 : .7; }
function useStam(n){ const st = stam(); if (st.v < n) return 0; const m = stamMult(st.v); if (st.v >= stamMax()) st.t = Date.now(); st.v -= n; return m; }
function fatigue(){ return stamMult(stam().v); }
function jobLeft(){ if (S.gh < (S.job.ban || 0)) return 0; return stam().v >= jobCost('job') ? 1 : 0; }
function renderStam(){ const st = stam(), mx = stamMax(), m = stamMult(st.v); $('stamV').textContent = `${st.v}/${mx}`; $('stamBar').style.width = Math.min(100, st.v / mx * 100) + '%'; $('stamBar').style.background = st.v >= 70 ? 'var(--good)' : st.v >= 40 ? 'var(--warn)' : 'var(--bad)'; $('stamTip').textContent = `${m < 1 ? `피곤해서 수입 ${Math.round(m * 100)}% · ` : ''}${st.v >= mx ? '체력 가득' : `실제 10분마다 +15 · 다음 충전 ${stamNext()}분 뒤`} · 오늘 돌봄 보상 ${CARE.cap - careLeft()}/${CARE.cap}${S.room && roomComfort() ? ` (방 쾌적도 보너스 +${mx - 80})` : ''}`; }
$('activityGear').onclick=()=>enterStore('work');
const activityIcons = {
  "camera": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAASCAYAAABWzo5XAAABQ0lEQVR42s2UP0vDQBiHn6alnTo4GnDJ4FA7iEIlhEQoTik4CYr1Qyi4xTVbv4ZiwdVMUmhKCF2kQ+3Q4UCEOvkFClIXc6R/kqZbD2649+6eu/u9v/dg21ouPjjcP5nFx4NxP5cVVIgDNMNanJ9lgQzG/ZwSv4Vum7KLwF8LeLi6lS8pREHNsLg4O5CLQs9CBD5N16FYUTlXd3h5+yD0eojARzMsju9q8Pyv0aIucfDp/SXdVhtAbtZtE4BHx51bryRdW7dNuq02IvARpTLUG4hSWQIW9SykaSACH+oNdmtVGfvJDwm93pKOyqZ+mf5WV8YTQcWKujqeHyb7aOXJowmaYSE6r3zHJzqf6O4Nodebd3ZS1gCariM3RFm73jvi6et9yWepoCg7um1SrKhMRxPpo6VaWwfK2pRNCjOt1rbuO+IPXJ9vnEBjkMIAAAAASUVORK5CYII=",
  "glass": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAASCAYAAABWzo5XAAAA6ElEQVR42p2ToROCMBjF3zjOTiUaCFponOdpMhlINv+U5f0pNBPZxB2BRtFAIFLpllkcN7YxN15i+9jvvn1vj8BBaZJxed12DVH/CV0Ad0bnBcq4CiQ2iAZQVFA2wYgL5HbZT9/lMOLzHjRY4AMBgDyOtD0ACGytmw4IbXYxxPzSJOMBViqPI/eOfGQFlcPoXNNAbdeQgjIAmLmjStSsrsnrx/OldaLuae8oTTK+PZ4BAIfr6e9cjA9Shgj1dQVTRMTV5YiES5BZQH/ZsoWWLEH6ujIe8LLfFwIAQds1RMxiLUSzXbXeR194mXa4p8q86QAAAABJRU5ErkJggg==",
  "tool": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAASCAYAAABWzo5XAAAAnklEQVR42qVUuRHAIAzDHLOkTpdhGMW1R2EYOmqWIU1CCK8BV8D5hKWTDCKr87jCe3begmCWykE04feAFLhgMr04b8Egxbsm/E04BOI2d6lFOkhbYCqlsVNy1MDVSeYCr4JBzT8tqgap6a2mRwpPJWA1w3bN1gKrTdgVe6Rfqh3L/pzJ1Ipn8hgVoZ2pKPQTbLmbMZbYM1sBZn7vLb0bzjtcHpahsmcAAAAASUVORK5CYII=",
  "case": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAASCAYAAABWzo5XAAAAw0lEQVR42mNkwAEM1Mz/YxO/cOskIzZxRlyG5EoLYbVg8tN3WA1jIsUQBgYGhlxpIayuZcHllclP3+E0CFk9zHWMMEEXxX8M5IA995kYLtw6ycgCM0TzlwhZBjEovmFgYDD/z8TAwEC+IUh6mRioBFjwSfLbxjEYF5oxMDAwMJztP8Xw8fAinGqZGBgYGK6zvSHbJTC9jJTEGHLMUTeMKIk1BgYGhj0M76jnokFo0IVbJxlxZVBiAKxYYSRUkBECsNwPAMDRRooKClb6AAAAAElFTkSuQmCC",
  "map": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAASCAYAAABWzo5XAAABNUlEQVR42s1TsWrDMBB9CkJbCJ4KgnQ0xVm8ac/UyaDFg3+ha/+nm4csgU6ZumvLYg8ZPRg6ldDNlLqLT5GVyAmdcmAwunfv7j3pgHsLBgBprHoA2B8MCwEJQ+FjWRqrfmtKAIBWRbAjYSgIS4SW6L39sqBMRqMiN7czDdZzDpFIAMCbfsH+YBgn4M40JzAaPKvHEVlXt/b/4/sHGPBbU0KroucueLXYoDrmZ7K6usXnrBwwp/PqmNtpuV+0WmyG4gIikaNJ3PAbzqaSFDTNw2/4Mnio21LJEQkAiESiMvltRDRVV7cQicTy6TUoLyjNl0MEIpH2uslH8nJSmivlFqPtRJmMsJ6POUPG+rizXXNfN/lz6ZX7rz2TEbQqwC4tpbtX1/ZPqyK87GmsevqmPLyW/1f8AUAthfM1QJBJAAAAAElFTkSuQmCC",
  "note": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAASCAYAAABWzo5XAAAAw0lEQVR42mNgIAAM1Mz/G6iZ/yekjgWXZhg7urUawqhuhYtduHWSEa9BMAPWn1wGFysumsGALhZoHvUf3UAWZEOaQ8UxXGdfEo4hBlNXu9r8P8wwJnRF5pZaKHw/KUEGPylBvGqwGvTVOpVQuGJVw8RAJYA11jY9e4/hPbIMIkbjwHqNGBdTzWtYDVqz5ypeTSEu2sQZhE0hWS4iJzlgGCR09QLDO20DvBqFrl4gbNCh7QsZGLYvJNlrjLjKIWIAcjECAL5zPzOlJe2bAAAAAElFTkSuQmCC",
  "chat": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAASCAYAAABWzo5XAAAA2klEQVR42mNgIAAM1Mz/G6iZ/yekjhGbRmT++pPLGBgYGBgCzaNQ1F24dZIRp0EGaub/YRoJgUDzKBTDmMgxBOZSZNczkWMINsOYyDUEHTBhE9z07D0KG52PzVUYBq3Zc5Vh/uRtcA07Tj5i2HHyEdyQ+ZO3MazZcxXDchZ0ATYtKYZoJL4TL6qSaGcDBjYtKcIG+UkJMjBICcL5IS7aOOVQwujCrZOM6ImNFABLT0ywVEqOYciJkgk5yZNiGHrKZiHHFXjzGnrCxOU6dAPwugjd2SQDYssemgIAqzpsVXJvlPMAAAAASUVORK5CYII=",
  "broom": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAASCAYAAABWzo5XAAAA3klEQVR42mNgoAAYqJn/h7GZKDGkOVQcbhgjJYbAQO3ql6S7CJshF26dZGSihiEkhRE+Q4g2iJAhOAMbOVoZGBgYCBmC1SADNfP/0a3VDFnKyxkYGBgYYifLMDAwMDAkSt3EaQiG1wzUzP93brRl2Pf5D8O0u5EMDAwMDItzn+B1CYZBBmrm/4+uUGKw+f6UwYmXBath+AATsiEwkKW8HMMwggahG0KuYYzYXIQMpt2NZFha3Yo3fFBiDZdh1hH3CBqCEtgXbp1ktI64R5YhOFPx13OR/9ETJcUFFrEAABw+g+BlPUxJAAAAAElFTkSuQmCC",
  "net": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABEAAAARCAYAAAA7bUf6AAAAs0lEQVR42mNgoAJgRBcwUDP/jy524dZJRnyGsKBrjm6tZtj3+Q9cgRMvCwNDdet/fIYxwQyIbq1mWH9yGcO+z38gGqEG7Pv8h0GyopwhurUaqytRXLLv8x8Ghj1XsToXZhguwISuEB9N0BBCBhB0yYVbJxmfd3TiVETIJYzYohc5hpx4WRiWVrfijWqsgthioTlUnKF29UuCaQYvMFAz/7+52u8/rmgeNQjVIEZKDWKgFgAAe/J1eDWEd8cAAAAASUVORK5CYII="
};
function activityIcon(k){
  return '<img class="action-icon" alt="" src="'+activityIcons[k]+'">';
}
function paintActivity(){
  const gear=$('activityGear');gear.innerHTML=activityIcon('tool')+'알바 장비';
  for(const [key,ico,label] of [['jobs','case','알바'],['travel','map','채집·출장'],['orders','note','의뢰']])document.querySelector('[data-job="'+key+'"]').innerHTML=activityIcon(ico)+label;
  for(const [id,shop,tool,label] of [['bJob2','pet0','broom','사육장 청소'],['bJob3','aq0','net','뜰채잡이'],['bJob','pet1','chat','사육 상담']]){
    const card=$(id).closest('.panel');card.classList.add('illustrated-job');
    if(card.querySelector('.job-picture'))continue;
    const picture=document.createElement('div');picture.className='job-picture';picture.innerHTML=storePicture(shop)+activityIcon(tool);card.prepend(picture);
    card.querySelector('h3>span').textContent=label;
    const p=card.querySelector('p'),d=document.createElement('details');d.innerHTML='<summary>일하는 방법</summary>';p.before(d);d.append(p);
    const stats=card.querySelector('.ib');if(stats)d.append(stats);
  }
}
let jobPane='jobs';
function selectJobPane(key){
  jobPane=key;
  for(const [id,kind] of Object.entries({colL:'travel',orderL:'orders',bJob2:'jobs',bJob3:'jobs',bJob:'jobs',jobRec:'jobs'})) $(id).closest('.panel').hidden=kind!==key;
  document.querySelectorAll('#activityTabs button').forEach(b=>{b.classList.toggle('sel',b.dataset.job===key);b.setAttribute('aria-pressed',String(b.dataset.job===key));b.onclick=()=>selectJobPane(b.dataset.job);});
}
function renderJob(){ paintActivity(); selectJobPane(jobPane); renderStam(); renderOrders(); renderJob2(); renderJob3(); renderCollect(); const l = jobLeft(), banned = S.gh < (S.job.ban || 0); $('jobLeft').textContent = banned ? '출근 금지 중' : `${isExpo() ? '🎪 오늘은 주말 박람회 부스! 손님 8명 · 급여 ×1.4 · ' : ''}체력 −${jobCost('job')}`; $('bJob').disabled = l <= 0; $('bJob').textContent = banned ? `잘렸긔… ${Math.ceil((S.job.ban - S.gh) / 24)}일 뒤 재입사 가능` : l > 0 ? `출근하기${fatigue() < 1 ? ` (피곤 ${Math.round(fatigue() * 100)}%)` : ''}` : `체력이 부족하긔 (${stamNext()}분 뒤 +${STAM_RE.n})`;
  const r = jobRank(); $('jobRank').textContent = RANKS[r][0]; $('jobPay').textContent = `시급 ×${RANKS[r][1]} · 신뢰도 ${Math.round(S.job.trust)}/100`; $('jobTrust').style.width = S.job.trust + '%'; $('jobTrust').style.background = S.job.trust < 25 ? 'var(--bad)' : S.job.trust < 50 ? 'var(--warn)' : 'var(--good)'; $('jobRec').textContent = S.job.total ? `지금까지 ${S.job.total}코인 벌었긔 · 최고 일당 ${S.job.best}코인` : '아직 출근한 적이 없긔'; }
$('bJob').onclick = () => startJob();
/* 청소 알바 (쉬움) */
let CJ = null;
function job2(){ S.job2 = S.job2 || {day:0, n:0, best:0, total:0}; if (S.job2.day !== dayOf()){ S.job2.day = dayOf(); S.job2.n = 0; } return S.job2; }
function job2Left(){ return stam().v >= jobCost('job2') ? 1 : 0; }
function renderJob2(){ const l = job2Left(); $('job2Left').textContent = `체력 −${jobCost('job2')}`; $('bJob2').disabled = l <= 0; $('bJob2').textContent = l > 0 ? `출근하기${fatigue() < 1 ? ` (피곤 ${Math.round(fatigue() * 100)}%)` : ''}` : `체력이 부족하긔 (${stamNext()}분 뒤 +${STAM_RE.n})`; }
$('bJob2').onclick = () => {
  if (job2Left() <= 0 || CJ) return;
  const j = job2(); const fat = useStam(jobCost('job2')); if (!fat) return; j.n++;
  CJ = {t:20, score:0, miss:0, cells:Array(16).fill(null), fat};
  CJ.ani = shuffle(SP.filter(s => !s.aq && s.spr && s.spr.k !== 'iso' && !s.colony).slice()).slice(0, 6).map(s => bufFit(thumbSprite(s.id), 32, 32)); CJ.poo = [bufFit(poopBuf(0), 32, 32), bufFit(poopBuf(1), 32, 32)];
  modal(`<div class="job"><div class="jobst"><span>남은 시간 <b id="cjT">20</b>초</span><span>치운 똥 <b id="cjS">0</b></span></div><div class="tbar"><i id="cjBar" style="width:100%"></i></div><div class="cgrid" id="cjG"></div><div class="sub" id="cjFb">똥만 누르시긔! 애들은 누르면 안 되긔</div></div>`);
  const G2 = $('cjG');
  for (let i = 0; i < 16; i++){ const b = document.createElement('button'); b.dataset.i = i; b.onclick = () => {
    const c = CJ && CJ.cells[i]; if (!c) return;
    if (c.k === 'p'){ CJ.score++; b.className = 'hit'; $('cjFb').textContent = pick(['깔끔!', '슥슥', '반짝반짝', '좋긔!']); }
    else { const pn = hasJG('gloves') ? 0 : 2; CJ.score = Math.max(0, CJ.score - pn); CJ.miss++; b.className = 'oops'; $('cjFb').textContent = `애들을 누르면 깜짝 놀라긔! −${pn}`; }
    CJ.cells[i] = null; cjPaint(b, null); setTimeout(() => { if (CJ && !CJ.cells[i]) b.className = ''; }, 200); $('cjS').textContent = CJ.score; };
    G2.appendChild(b); }
  let tick = 0;
  CJ.timer = setInterval(() => {
    if (!CJ) return; tick++; CJ.t -= .1;
    CJ.cells.forEach((c, i) => { if (c && (c.until -= .1) <= 0){ CJ.cells[i] = null; const b = G2.children[i]; cjPaint(b, null); b.className = ''; } });
    if (tick % 5 === 0){ const free = CJ.cells.map((c, i) => c ? -1 : i).filter(i => i >= 0); for (let k = 0; k < (CJ.t < 8 ? 2 : 1); k++){ if (!free.length) break; const i = free.splice(Math.floor(rnd() * free.length), 1)[0]; const an = rnd() < .2; CJ.cells[i] = {k:an ? 'a' : 'p', until:an ? 1.6 : 2.6}; const b = G2.children[i]; cjPaint(b, an ? pick(CJ.ani) : pick(CJ.poo)); b.className = an ? 'an' : 'pp'; } }
    $('cjT').textContent = Math.ceil(CJ.t); $('cjBar').style.width = Math.max(0, CJ.t / 20 * 100) + '%';
    if (CJ.t <= 0) endJob2();
  }, 100);
};
function bufFit(b, W, H){ let x0 = b.w, y0 = b.h, x1 = -1, y1 = -1; for (let y = 0; y < b.h; y++) for (let x = 0; x < b.w; x++) if (b.c[y * b.w + x]){ if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H; if (x1 < 0) return cv;
  const bw = x1 - x0 + 1, bh = y1 - y0 + 1; let k = Math.min(W / bw, H / bh); if (k >= 1) k = Math.floor(k);
  const t = document.createElement('canvas'); t.width = b.w; t.height = b.h; b.draw(t.getContext('2d'), 0, 0);
  const g = cv.getContext('2d'); g.imageSmoothingEnabled = false; const dw = Math.round(bw * k), dh = Math.round(bh * k); g.drawImage(t, x0, y0, bw, bh, Math.floor((W - dw) / 2), Math.floor((H - dh) / 2), dw, dh); return cv; }
function poopBuf(kind){ const b = new Buf(16, 12);
  if (kind){ b.ell(5.5, 8.5, 4.2, 2.4, '#5A3A22'); b.ell(4.8, 7.6, 2.6, 1.4, '#7A5232'); b.set(3, 7, '#9A6E44'); b.ell(11.5, 8.5, 2.8, 2.2, '#EDE8D8'); b.ell(11, 7.8, 1.3, 1, '#FFFFFF'); }
  else { b.ell(8, 9.5, 5.5, 2, '#5A3A22'); b.ell(8, 7.2, 4.2, 1.8, '#6E4A2A'); b.ell(8, 5, 2.8, 1.5, '#7E5632'); b.set(8, 3, '#7E5632'); b.set(9, 2, '#7E5632'); b.set(6, 4, '#A0744A'); b.set(5, 6, '#A0744A'); b.set(4, 8, '#8A6038'); }
  b.outline(OUT); return b; }
function cjPaint(btn, src){ let c = btn.querySelector('canvas'); if (!c){ c = document.createElement('canvas'); c.width = 32; c.height = 32; btn.appendChild(c); } const g = c.getContext('2d'); g.clearRect(0, 0, 32, 32); if (src){ g.imageSmoothingEnabled = false; g.drawImage(src, 0, 0); } }
function endJob2(){
  clearInterval(CJ.timer);
  const j = job2(), CJf = CJ.fat, pay = Math.round((12 + CJ.score * (hasJG('gloves') ? 3 : 1.5)) * CJ.fat), sc = CJ.score, miss = CJ.miss; CJ = null;
  addCoins(pay, 'job_clean'); j.total += pay; j.best = Math.max(j.best, pay); bump('job2'); quest('job');
  addLog(`사육장 청소 알바 끝! 똥 ${sc}개 치우고 ${pay}코인 받았긔`);
  save(); renderTop(); renderJob();
  modal(`<h2>청소 끝!</h2><p style="margin:0">똥 ${sc}개를 치웠긔${miss ? ` (애들 ${miss}번 놀래킴)` : ''}.</p><p style="margin:0">기본급 12 + 똥당 ${hasJG('gloves') ? 3 : 1.5}${CJf < 1 ? ` · 피곤 ${Math.round(CJf * 100)}%` : ''} = <b>${pay}코인</b></p><p class="sub" style="margin:0">남은 체력 ${stam().v}</p><button id="mClose" class="hi">퇴근하기</button>`);
}
/* 수족관 뜰채 알바 */
var AJ = null;
function job3Left(){ return stam().v >= jobCost('job3') ? 1 : 0; }
function renderJob3(){ const b = $('bJob3'); if (!b) return; const l = job3Left(); $('job3Left').textContent = `체력 −${jobCost('job3')}`; b.disabled = !l; b.textContent = l ? `출근하기${fatigue() < 1 ? ` (피곤 ${Math.round(fatigue() * 100)}%)` : ''}` : `체력이 부족하긔 (${stamNext()}분 뒤 +${STAM_RE.n})`; }
function ajSpawn(f, edge){ const d = rnd() < .5 ? -1 : 1; return {sp:f.id, s:Math.min(1, fishScale(f)), x:edge ? (d > 0 ? 8 : 152) : 14 + rnd() * 132, y:12 + rnd() * 66, vx:d * (.25 + rnd() * .35), ph:rnd() * 6, gone:0}; }
function ajQ(){ const q = $('ajQ'); if (q && AJ && AJ.order) q.innerHTML = `<span><b>${FSI[AJ.order.sp].n}</b> ${AJ.order.n}마리 주세요! <span class="sub">(${AJ.order.got}/${AJ.order.n})</span></span>`; }
function ajOrder(){ const live = AJ.fish.filter(o => !o.gone); const sp = pick(live).sp, cnt = live.filter(o => o.sp === sp).length; AJ.order = {sp, n:Math.max(1, Math.min(cnt, 1 + Math.floor(rnd() * 3))), got:0}; AJ.lock = 0;
  const cv = $('ajO'); if (cv){ const g = cv.getContext('2d'); g.clearRect(0, 0, 48, 30); fishSprite(sp, 0, 1, 1).draw(g, 0, 0); } ajQ(); }
$('bJob3').onclick = () => startAqJob();
function startAqJob(){
  if (AJ || CJ || !job3Left()) return; const fat = useStam(jobCost('job3')); if (!fat) return;
  const pool = shuffle(FISH.filter(f => f.spr && f.spr.k !== 'snail' && f.sz <= 16)).slice(0, 5), T = hasJG('net') ? 40 : 30;
  AJ = {t:T, T, done:0, got:0, miss:0, fat, fish:[], fx:[], fr:0};
  pool.forEach(f => { for (let i = 0, n = 3 + Math.floor(rnd() * 2); i < n; i++) AJ.fish.push(ajSpawn(f)); });
  modal(`<div class="job aqj"><div class="jobst"><span>남은 시간 <b id="ajT">${T}</b>초</span><span>끝낸 주문 <b id="ajS">0</b></span></div><div class="tbar"><i id="ajBar" style="width:100%"></i></div><div class="ord"><canvas id="ajO" width="48" height="30"></canvas><div id="ajQ"></div></div><canvas id="ajCv" width="160" height="100"></canvas><div class="sub" id="ajFb">주문한 물고기만 콕 눌러서 건지시긔!</div></div>`);
  $('ajCv').onpointerdown = ajNet; ajOrder(); ajDraw();
  AJ.timer = setInterval(ajLoop, 50);
}
function ajNet(ev){ if (!AJ || AJ.lock) return; const cv = $('ajCv'), r = cv.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width * 160, y = (ev.clientY - r.top) / r.height * 100, Rr = hasJG('net') ? 15 : 9;
  AJ.fx.push({x, y, t:8});
  let best = null, bd = Rr * Rr; AJ.fish.forEach(o => { if (o.gone) return; const d = (o.x - x) ** 2 + (o.y - y) ** 2; if (d < bd){ bd = d; best = o; } });
  const fb = $('ajFb'); if (!best){ fb.textContent = '허탕! 물만 떴긔'; return; }
  if (best.sp === AJ.order.sp){ best.gone = 1; AJ.order.got++; AJ.got++;
    if (AJ.order.got >= AJ.order.n){ AJ.done++; AJ.lock = 1; $('ajS').textContent = AJ.done; fb.textContent = pick(['손님이 봉투를 받아갔긔!', '감사합니다~ 다음 손님!', '포장 완료긔!']); const f = FSI[AJ.order.sp]; for (let i = 0; i < AJ.order.n; i++) AJ.fish.push(ajSpawn(f, 1)); AJ.fish = AJ.fish.filter(o => !o.gone); ajQ(); setTimeout(() => { if (AJ) ajOrder(); }, 300); }
    else { fb.textContent = pick(['쏙!', '건졌긔!', '살살 담았긔']); ajQ(); } }
  else { AJ.miss++; best.vx = (best.x < x ? -1 : 1) * 1.4; fb.textContent = `그건 ${FSI[best.sp].n}이긔! 손님이 고개를 젓긔 −2`; }
}
function ajDraw(){ const cv = $('ajCv'); if (!cv || !AJ) return; const g = cv.getContext('2d'); g.imageSmoothingEnabled = false;
  for (let y = 0; y < 100; y += 4){ g.fillStyle = mix('#6AB4D4', '#2A6A94', y / 100); g.fillRect(0, y, 160, 4); }
  g.fillStyle = 'rgba(255,255,255,.07)'; for (let i = 0; i < 4; i++){ const x0 = (i * 47 + AJ.fr * .2) % 190 - 20; g.fillRect(Math.round(x0), 0, 6, 88); }
  g.fillStyle = '#D8C49A'; g.fillRect(0, 88, 160, 12); g.fillStyle = '#B8A47A'; for (let x = 0; x < 160; x += 3) g.fillRect(x, 90 + (x * 7) % 9, 1, 1); g.fillStyle = '#EAD8B0'; g.fillRect(0, 88, 160, 1);
  [[10, 30], [20, 22], [140, 36], [150, 24], [84, 12]].forEach(([x, h], k) => { for (let i = 0; i < h; i++){ g.fillStyle = (i + k) % 3 ? '#3E8A3A' : '#5EAA4A'; g.fillRect(Math.round(x + Math.sin(i / 5 + AJ.fr * .05 + k) * 1.5), 88 - i, 2, 1); } });
  AJ.fish.forEach(o => { if (o.gone) return; const b=fishSprite(o.sp,0,o.s,Math.floor(AJ.fr/4));b.draw(g,Math.round(o.x-b.w/2),Math.round(o.y-b.h/2),o.vx<0); });
  AJ.fx.forEach(f => { g.fillStyle = '#FFFFFF'; const Rr = 10 - f.t; for (let a = 0; a < 18; a++) g.fillRect(Math.round(f.x + Math.cos(a / 18 * 6.283) * Rr), Math.round(f.y + Math.sin(a / 18 * 6.283) * Rr), 1, 1); });
}
function ajLoop(){ if (!AJ) return; if (!$('ajCv')) return endAqJob(); AJ.t -= .05; AJ.fr++;
  AJ.fish.forEach(o => { if (o.gone) return; o.ph += .05; o.x += o.vx; o.y += Math.sin(o.ph) * .25; if (Math.abs(o.vx) > .7) o.vx *= .97;
    if (o.x < 8){ o.x = 8; o.vx = Math.abs(o.vx); } if (o.x > 152){ o.x = 152; o.vx = -Math.abs(o.vx); } o.y = Math.max(10, Math.min(82, o.y)); if (rnd() < .004) o.vx *= -1; });
  AJ.fx = AJ.fx.filter(f => --f.t > 0); ajDraw();
  $('ajT').textContent = Math.ceil(AJ.t); $('ajBar').style.width = Math.max(0, AJ.t / AJ.T * 100) + '%';
  if (AJ.t <= 0) endAqJob(); }
function endAqJob(){ if (!AJ) return; clearInterval(AJ.timer); const fat = AJ.fat, done = AJ.done, got = AJ.got, miss = AJ.miss; AJ = null;
  const pay = Math.max(8, Math.round((16 + done * 5 + got * 2 - miss * 2) * fat));
  S.job3 = S.job3 || {n:0, total:0, best:0}; S.job3.n++; S.job3.total += pay; S.job3.best = Math.max(S.job3.best, pay);
  addCoins(pay, 'job_aqua'); bump('job3'); quest('job'); addLog(`수족관 뜰채 알바 끝! 주문 ${done}건 처리하고 ${pay}코인 받았긔`);
  save(); renderTop(); renderJob();
  modal(`<h2>수족관 알바 끝!</h2><p style="margin:0">주문 ${done}건을 끝내고 물고기 ${got}마리를 건졌긔${miss ? ` (엉뚱한 애 ${miss}번)` : ''}.</p><p style="margin:0">기본급 16 + 주문당 5 + 마리당 2${miss ? ' − 실수당 2' : ''}${fat < 1 ? ` · 피곤 ${Math.round(fat * 100)}%` : ''} = <b>${pay}코인</b></p><p class="sub" style="margin:0">남은 체력 ${stam().v}</p><button id="mClose" class="hi">퇴근하기</button>`); }
const CARE_Q = [
  {q:'탈피 껍질이 발가락에 남았어요. 어떡해요?', a:'미지근한 물에 불려서 살살 떼줘요', w:['그냥 두면 알아서 떨어져요', '손톱으로 바로 뜯어줘요', '먹이를 더 많이 줘요']},
  {q:'새로 데려온 애가 밥을 안 먹어요', a:'며칠은 건드리지 말고 적응할 시간을 줘요', w:['억지로 입을 벌려서 먹여요', '매일 손에 올려서 친해져요', '먹이를 매일 다른 걸로 바꿔요']},
  {q:'귀뚜라미를 그냥 줘도 돼요?', a:'칼슘 가루를 묻혀서 줘요', w:['물에 적셔서 줘요', '얼렸다가 녹여서 줘요', '다리를 다 떼고 줘요']},
  {q:'사육장 온도는 어디를 재야 해요?', a:'따뜻한 쪽과 시원한 쪽을 둘 다 재요', w:['천장 한 곳만 재요', '방 온도만 재면 돼요', '물그릇 안을 재요']},
  {q:'똥에 하얀 덩어리가 같이 나와요', a:'요산이라서 정상이에요', w:['기생충이라 바로 병원 가야 해요', '칼슘을 너무 많이 먹어서예요', '물을 끊어야 해요']},
  {q:'야생에서 잡은 애(WC)를 데려왔어요', a:'따로 두고 기생충 검사부터 해요', w:['바로 다른 애랑 합사해요', '바로 번식을 시켜요', '매일 목욕을 시켜요']},
  {q:'수컷 두 마리를 한 사육장에 같이 키워도 돼요?', a:'대부분 싸우니까 따로 키워요', w:['좁을수록 빨리 친해져요', '먹이만 많이 주면 괜찮아요', '밤에만 같이 두면 돼요']},
  {q:'어항 물을 한 번에 싹 갈아도 돼요?', a:'20~30%씩 나눠서 갈아요', w:['매주 100% 다 갈아요', '물은 안 갈아도 돼요', '수돗물을 바로 부어요']},
  {q:'새 어항에 물고기를 바로 넣어도 돼요?', a:'물잡이(사이클링)부터 끝내고 넣어요', w:['오늘 바로 많이 넣어요', '소금부터 한 컵 넣어요', '먹이를 잔뜩 넣고 바로 넣어요']},
  {q:'등각류 사육장이 바싹 말랐어요', a:'한쪽만 촉촉하게 적셔서 습도 차이를 줘요', w:['전체를 물에 잠기게 해요', '히터로 더 말려요', '통풍구를 다 막아요']},
  {q:'거북이 등껍질이 말랑말랑해요', a:'UVB 조명과 칼슘이 부족한지 봐요', w:['원래 그래서 괜찮아요', '물을 끊어요', '먹이를 줄여요']},
  {q:'먹이벌레는 얼마나 큰 걸 줘야 해요?', a:'눈과 눈 사이 폭보다 작은 걸 줘요', w:['몸통만 한 걸 줘요', '클수록 배불러서 좋아요', '크기는 상관없어요']},
  {q:'핸들링은 언제 시작하면 돼요?', a:'잘 먹고 적응한 뒤에 짧게 시작해요', w:['데려온 첫날부터 오래 해요', '밥 먹은 직후에 바로 해요', '탈피 중일 때 해요']},
  {q:'바스킹 조명이랑 히터, 밤에도 켜둬요?', a:'밤엔 조명은 끄고 필요한 보온만 유지해요', w:['24시간 밝게 켜둬요', '밤엔 보온도 다 꺼요', '낮에 끄고 밤에 켜요']},
  {q:'물그릇 물은 얼마나 자주 갈아요?', a:'매일 깨끗한 물로 갈아줘요', w:['한 달에 한 번이면 돼요', '줄어들 때만 채워요', '물은 안 줘도 돼요']},
];
const HD = {love:'좋아해요', ok:'괜찮아요', hate:'싫어해요', no:'만지면 안 돼요', roll:'건드리면 공처럼 말려요', run:'건드리면 도망가요', dead:'건드리면 죽은 척해요'};
const ACTN = {n:'밤에 활동해요', d:'낮에 활동해요', c:'새벽·저녁에 활동해요'};
function shuffle(a){ for (let i = a.length - 1; i > 0; i--){ const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function distinct(correct, pool, n = 3){ const out = []; shuffle(pool.slice()).forEach(x => { if (x !== correct && !out.includes(x) && out.length < n) out.push(x); }); return out; }
function makeQ(){
  const sp = pick(SP), nm = sp.n, intro = pick(['저기요~ ', '사장님, ', '혹시 ', '알바생님! ', '', '저 처음 키워보는데요, ']);
  const easy = JOB && JOB.easy;
  const ty = easy ? pick(['grp', 'grp', 'act', 'arb', 'handle']) : pick(['food', 'food', 'handle', 'act', 'from', 'hab', 'arb', 'grp', 'sub', 'morph', 'morph', 'fact', 'fact', 'care', 'care', 'care', 'temp', 'hum']);
  let text, ans, opts;
  if (ty === 'care'){ const c = pick(CARE_Q); return {text:intro + c.q, ans:c.a, opts:shuffle([c.a, ...c.w])}; }
  if (ty === 'fact' && sp.fact){ const same = SP.filter(x => x.id !== sp.id && x.g === sp.g), pool = (same.length >= 3 ? same : SP.filter(x => x.id !== sp.id)).map(x => x.n);
    const f = sp.fact.split(nm).join('이 친구'); return {text:`${intro}도감에서 "${f}" 라고 봤는데, 이거 어떤 친구 얘기예요?`, ans:nm, opts:shuffle([nm, ...distinct(nm, pool)])}; }
  if (ty === 'morph'){ const mine = sp.morphs.filter((m, i) => i > 0 && !m.expedition).map(m => m.n);
    if (mine.length){ const a = pick(mine), others = [...new Set(SP.filter(x => x.id !== sp.id).flatMap(x => x.morphs.filter(m => !m.expedition).map(m => m.n)))].filter(n => !sp.morphs.some(m => m.n === n)); return {text:`${intro}${nm} 모프 중에 실제로 있는 건 뭐예요?`, ans:a, opts:shuffle([a, ...distinct(a, others)])}; } }
  if (ty === 'hab'){ const H = {desert:'건조한 사막형', trop:'습한 열대우림형', forest:'촉촉하고 서늘한 숲 바닥형', cage:'케이지에서 키우는 소동물형', aqua:'물이 있는 수조형'}; ans = H[sp.hab]; return {text:`${intro}${nm} 사육장은 어떤 느낌으로 꾸며야 해요?`, ans, opts:shuffle([ans, ...distinct(ans, Object.values(H))])}; }
  if (ty === 'arb'){ const A3 = ['키가 높은 세로형', '바닥이 넓은 가로형', '물이 있는 수조형']; ans = sp.aq || sp.hab === 'aqua' ? A3[2] : sp.arb ? A3[0] : A3[1]; return {text:`${intro}${nm} 사육장은 세로형이 좋아요, 가로형이 좋아요?`, ans, opts:shuffle([...A3])}; }
  if (ty === 'grp'){ ans = G[sp.g]; return {text:`${intro}${nm}는 무슨 종류예요? 아이가 숙제로 물어봐서요`, ans, opts:shuffle([ans, ...distinct(ans, Object.values(G), easy ? 2 : 3)])}; }
  if (ty === 'sub' && SUBS[SUB_DEFAULT[sp.hab]]){ ans = SUBS[SUB_DEFAULT[sp.hab]].n; const pool = [...new Set(Object.values(SUB_DEFAULT).filter(k => SUBS[k]).map(k => SUBS[k].n))]; if (pool.length >= 3) return {text:`${intro}${nm} 바닥재는 뭘 깔아야 해요?`, ans, opts:shuffle([ans, ...distinct(ans, pool)])}; }
  if (ty === 'temp'){ ans = `${sp.temp[0]}~${sp.temp[1]}°C`; opts = distinct(ans, SP.map(x => `${x.temp[0]}~${x.temp[1]}°C`)); text = `${intro}${nm} 키우려면 온도를 몇 도로 맞춰야 해요?`; }
  else if (ty === 'hum'){ ans = sp.aq ? '물속에서 살아요' : `${sp.hum[0]}~${sp.hum[1]}%`; opts = distinct(ans, SP.filter(x => !x.aq).map(x => `${x.hum[0]}~${x.hum[1]}%`).concat(['물속에서 살아요'])); text = `${intro}${nm} 습도는 어느 정도가 좋아요?`; }
  else if (ty === 'food' && Object.keys(sp.diet).some(k => sp.diet[k] >= 1 && FOODS[k])){ const fav = Object.keys(sp.diet).filter(k => sp.diet[k] >= 1 && FOODS[k]); ans = FOODS[pick(fav)].n; opts = distinct(ans, Object.keys(FOODS).filter(k => !sp.diet[k] || sp.diet[k] < 0).map(k => FOODS[k].n)); text = `${intro}${nm}한테 뭘 먹이면 제일 잘 먹어요?`; }
  else if (ty === 'handle'){ ans = HD[sp.handle]; opts = distinct(ans, Object.values(HD)); text = `${intro}${nm} 손에 올려봐도 돼요?`; }
  else if (ty === 'act'){ ans = ACTN[sp.act]; opts = distinct(ans, Object.values(ACTN), 2); text = `${intro}${nm}는 언제 활동해요? 집에 없는 시간이 많아서요`; }
  else { ans = sp.from; opts = distinct(ans, SP.map(x => x.from)); text = `${intro}${nm}는 원래 어디 살던 애예요?`; }
  if (easy) opts = opts.slice(0, 2);
  return {text, ans, opts:shuffle([ans, ...opts])};
}
function drawCust(cv){
  cv.width = 16; cv.height = 16; const g = cv.getContext('2d'); g.clearRect(0, 0, 16, 16);
  const skin = pick(['#F6D2B0', '#E8B890', '#C89068', '#8A5A3A']), hair = pick(['#2A1E14', '#5A3A20', '#C8A060', '#E86A3A', '#3A3A6A', '#F2E2C0', '#D86A9A']), shirt = pick(['#4A8AD8', '#E86A6A', '#5EBA6A', '#F2C84A', '#8A6AD8', '#3A3A3A']);
  R(g, 3, 12, 10, 4, shirt); E(g, 8, 8, 4.5, 4.6, skin); R(g, 3, 2, 10, 4, hair); R(g, 3, 4, 2, 4, hair); R(g, 11, 4, 2, 4, hair);
  R(g, 6, 8, 1, 1, '#1A1410'); R(g, 10, 8, 1, 1, '#1A1410'); R(g, 7, 11, 3, 1, '#A8504A');
  if (rnd() < .35){ R(g, 5, 7, 3, 2, '#2A2A2A'); R(g, 9, 7, 3, 2, '#2A2A2A'); R(g, 8, 7, 1, 1, '#2A2A2A'); }
}

/* ===== 근무 중 이벤트: 손님 사이사이 선택지가 생기긔 ===== */
function isExpo(){ const d = new Date(Date.now() + 9 * 3600e3).getUTCDay(); return d === 0 || d === 6; }
const REG_NAMES = ['민지', '도윤', '서연', '하준', '지우', '은호', '수아', '태오'];
const JEV = [
  {t:'환불해달라며 큰소리 치는 손님이 왔긔. 산 지 한 달 된 레오가 밥을 안 먹는대요', o:[
    ['차분하게 온도·탈피 체크리스트부터 같이 보기', J => { S.job.trust = clamp(S.job.trust + 5); J.earn += Math.round(6 * J.mult); return '바닥 온도가 낮았던 거였긔! 손님이 머쓱해하며 히팅패드를 사갔긔 (신뢰 +5, 매출)'; }],
    ['사장님 호출하기', J => { S.job.trust = clamp(S.job.trust + 1); return '사장님이 정리했긔. 무난하게 넘어갔긔'; }],
    ['"그건 손님 잘못이에요" 하고 맞받아치기', J => { S.job.trust = clamp(S.job.trust - 10); return '손님이 리뷰에 별 하나를 남기겠다며 나갔긔… (신뢰 −10)'; }]]},
  {t:'귀뚜라미 통이 엎어져서 매장 바닥에 귀뚜라미가 쏟아졌긔!', o:[
    ['바로 쭈그려서 다 잡기', J => { S.job.trust = clamp(S.job.trust + 3); return '땀 뻘뻘… 그래도 손님들이 박수 쳐줬긔 (신뢰 +3)'; }],
    ['손님 응대 먼저 하기', J => { S.job.trust = clamp(S.job.trust - 4); return '다음 날 사장님 신발 속에서 귀뚜라미가 나왔긔… (신뢰 −4)'; }]]},
  {t:'아이 손님이 "도마뱀 만져봐도 돼요?" 하고 눈을 반짝이긔', o:[
    ['손 씻고 앉아서 안전하게 체험시켜주기', J => { const tip = Math.round(8 * J.mult); J.earn += tip; S.job.trust = clamp(S.job.trust + 4); return `아이가 너무 좋아해서 부모님이 팁 ${tip}코인을 줬긔`; }],
    ['"만지면 안 돼요" 하고 돌려보내기', J => '아이가 시무룩하게 돌아갔긔']]},
  {t:'사장님이 근처 손님 집에 사육장 배송을 부탁하긔', o:[
    ['다녀오기 (남은 손님 −1)', J => { const g = Math.round(18 * J.mult); J.earn += g; J.total = Math.max(J.i, J.total - 1); return `세팅까지 도와드리고 수고비 ${g}코인을 받았긔`; }],
    ['가게 지키기', J => '가게를 지켰긔']]},
  {t:'파충류 유튜버가 매장 촬영을 해도 되냐고 묻긔', o:[
    ['출연해서 사육 팁 설명하기', J => { if (rnd() < .7){ S.rep = S.rep || {xp:0}; S.rep.xp += 6; return '영상이 반응이 좋았긔! 가게 평판이 올라갔긔 (평판 +6)'; } S.job.trust = clamp(S.job.trust - 3); return '말을 더듬어서 편집됐긔… (신뢰 −3)'; }],
    ['정중히 거절하기', J => '촬영은 다음에 하기로 했긔']]},
  {t:'사장님이 살짝 아픈 개체도 "그냥 팔아"라고 하긔. 손님은 그 개체가 마음에 든대요', o:[
    ['손님한테 솔직하게 상태 말하기', J => { S.job.trust = clamp(S.job.trust + 7); return '손님이 고맙다며 건강한 개체로 골랐긔. 사장님은 좀 언짢아했지만 손님 신뢰가 올랐긔 (신뢰 +7)'; }],
    ['모른 척 팔기', J => { const g = Math.round(15 * J.mult); J.earn += g; S.job.trust = clamp(S.job.trust - 12); return `매출 ${g}코인… 그런데 일주일 뒤 손님이 화나서 다시 왔긔 (신뢰 −12)`; }]]},
  {t:'유통기한 임박 귀뚜라미를 직원가로 정리한대요 (20코인에 20회분)', o:[
    ['사가기', J => { if (S.coins < 20) return '코인이 부족해서 못 샀긔'; spendCoins(20, 'food'); S.inv.cricket = (S.inv.cricket || 0) + 20; return '귀뚜라미 20회분을 챙겼긔'; }],
    ['괜찮아요', J => '지나갔긔']]},
  {turt:1, t:'가게 앞에 누가 상자에 거북이를 두고 갔긔…', o:[
    ['구조 단체에 연락하기', J => { S.rep = S.rep || {xp:0}; S.rep.xp += 4; return '구조 단체가 데려갔긔. 사장님이 잘했다며 칭찬했긔 (평판 +4)'; }],
    ['내가 데려가서 키우기', J => { if (rescuedTurts() >= 2) return '이미 구조한 거북이 둘이나 있긔… 이번엔 사장님이 구조 단체에 연락했긔'; let n = S.nursery.find(x => x.rescue); if (!n){ n = {sp:'russian', ready:true, rescue:1, wc:1, from:'가게 앞 구조', label:'구조', babies:[]}; S.nursery.push(n); } n.babies.push({morph:0, sex:rnd() < .5 ? 'M' : 'F', stage:2, sale:false}); return '러시안 육지거북을 보관함으로 데려왔긔. 사육장이 있어야 데려올 수 있긔'; }]]},
  {t:'택배로 온 사육장 유리가 금이 가 있긔. 반품 서류를 써야 하긔', o:[
    ['사진 찍고 꼼꼼히 반품 처리하기', J => { S.job.trust = clamp(S.job.trust + 4); return '업체에서 새 유리를 바로 보내준대요. 사장님이 든든해했긔 (신뢰 +4)'; }],
    ['테이프로 붙여서 진열하기', J => { S.job.trust = clamp(S.job.trust - 6); return '손님이 금 간 걸 발견했긔… (신뢰 −6)'; }]]},
  {t:'처음 키워본다는 손님이 "제일 싸고 안 죽는 애로 주세요" 하긔', o:[
    ['사육 환경부터 물어보고 맞는 종 추천하기', J => { const g = Math.round(14 * J.mult); J.earn += g; S.job.trust = clamp(S.job.trust + 3); return `레오파드 게코랑 사육장 세트를 사갔긔 (매출 ${g}, 신뢰 +3)`; }],
    ['제일 싼 애 바로 꺼내주기', J => { const g = Math.round(5 * J.mult); J.earn += g; return `싸게 팔았긔. 뭔가 찜찜하긔 (매출 ${g})`; }]]},
  {t:'정전이 됐긔! 매장 히터가 다 꺼졌긔', o:[
    ['핫팩이랑 담요로 사육장 감싸기', J => { S.job.trust = clamp(S.job.trust + 6); return '전기가 들어올 때까지 다 무사했긔. 사장님이 핫팩값을 줬긔 (신뢰 +6)'; }],
    ['곧 들어오겠지 하고 기다리기', J => { S.job.trust = clamp(S.job.trust - 3); return '한 시간 뒤에 들어왔긔. 몇몇 친구가 추워서 웅크려 있었긔 (신뢰 −3)'; }]]},
  {t:'손님이 키우던 크레스티드 꼬리가 떨어졌다며 울먹이긔', o:[
    ['크레는 꼬리가 다시 안 나지만 건강엔 괜찮다고 안심시키기', J => { S.job.trust = clamp(S.job.trust + 5); const tip = Math.round(5 * J.mult); J.earn += tip; return `손님이 한결 편해졌다며 먹이를 잔뜩 사갔긔 (신뢰 +5, 매출 ${tip})`; }],
    ['병원 가보시라고만 하기', J => '손님이 걱정 가득한 얼굴로 나갔긔']]},
  {t:'근처 학교 선생님이 교실에서 키울 생물을 추천해달래요', o:[
    ['손이 덜 가는 등각류·대벌레 세트 추천하기', J => { const g = Math.round(16 * J.mult); J.earn += g; S.rep = S.rep || {xp:0}; S.rep.xp += 3; return `아이들 관찰용으로 딱이라며 세트로 사갔긔 (매출 ${g}, 평판 +3)`; }],
    ['비싼 카멜레온 추천하기', J => { S.job.trust = clamp(S.job.trust - 4); return '방학 땐 누가 돌보냐며 그냥 가셨긔 (신뢰 −4)'; }]]},
  {t:'사장님이 진열대 정리를 맡겼긔. 마감 전에 끝내야 하긔', o:[
    ['종류별·가격별로 싹 정리하기', J => { S.job.trust = clamp(S.job.trust + 3); J.total = Math.max(J.i, J.total - 1); const g = Math.round(10 * J.mult); J.earn += g; return `깔끔해졌긔! 정리 수당 ${g}코인 (남은 손님 −1, 신뢰 +3)`; }],
    ['손님 받으면서 틈틈이 하기', J => '반쯤 정리했긔. 내일 마저 하기로 했긔']]},
  {reg:1, t:J => `단골 ${J.reg}님이 또 왔긔! 지난번에 데려간 친구가 잘 크고 있대요`, o:[
    ['사진 보여달라고 하며 수다 떨기', J => { S.job.trust = clamp(S.job.trust + 4); const tip = Math.round(6 * J.mult); J.earn += tip; return `한참 자랑을 들었긔. 기분 좋다며 팁 ${tip}코인 (신뢰 +4)`; }],
    ['새 용품 추천하기', J => { const g = Math.round(12 * J.mult); J.earn += g; return `바스킹 램프를 업그레이드해갔긔 (매출 ${g})`; }]]},
];
function rescuedTurts(){ return S.pets.filter(p => p.wc && p.sp === 'russian').length + S.nursery.filter(n => n.rescue).reduce((t, n) => t + n.babies.length, 0); }
function jobEvent(){
  const J = JOB; S.job.regs = S.job.regs || [];
  const turtOK = dayOf() - (S.job.turtDay ?? -99) >= 5 && rnd() < .5;   // 거북 상자는 5일에 한 번, 그것도 반반
  let pool = JEV.filter(e => (!e.reg || S.job.regs.length) && (!e.turt || turtOK) && e !== J.lastEv);
  const E = pick(pool); J.lastEv = E; if (E.turt) S.job.turtDay = dayOf(); if (E.reg) J.reg = pick(S.job.regs);
  const title = typeof E.t === 'function' ? E.t(J) : E.t;
  modal(`<div class="job"><div class="jobst"><span>${J.expo ? '🎪 주말 박람회 · ' : ''}잠깐!</span><span>번 돈 ${J.earn}</span></div><p style="margin:10px 0;font-size:17px;line-height:1.5">${title}</p><div class="opts" style="display:flex;flex-direction:column;gap:6px">${E.o.map((o, i) => `<button data-jo="${i}">${o[0]}</button>`).join('')}</div><div class="sub" id="jeFb" style="margin-top:8px"></div></div>`);
  document.querySelectorAll('[data-jo]').forEach(b => b.onclick = () => { document.querySelectorAll('[data-jo]').forEach(x => x.disabled = true); $('jeFb').textContent = E.o[+b.dataset.jo][1](J); renderTop();
    const nx = document.createElement('button'); nx.className = 'hi'; nx.style.marginTop = '8px'; nx.textContent = '다음 손님 받기'; nx.onclick = () => { J.skipEv = 1; nextCust(); }; $('jeFb').after(nx); });
}
function startJob(){
  if (jobLeft() <= 0 || JOB) return;
  save();
  const fm = useStam(jobCost('job')); if (!fm) return; const cm = (hasJG('cert') ? 1.3 : 1) * (roomHas('shelf') ? 1.05 : 1);
  const expo = isExpo(), easy = (S.job.shifts || 0) < 3;   // 처음 3번은 초보 근무
  JOB = {i:0, total:easy ? 4 : expo ? 8 : 6, expo, easy, earn:0, combo:0, ok:0, mult:RANKS[jobRank()][1] * fm * 2.1 * (expo ? 1.4 : 1) * cm, base:Math.round(25 * RANKS[jobRank()][1] * fm * (expo ? 1.4 : 1) * cm), rank0:jobRank()};
  S.job.n++;
  nextCust();
}
function nextCust(){
  clearInterval(jobTimer);
  if (!JOB) return;
  if (JOB.i >= JOB.total) return endJob();
  if (JOB.i > 0 && !JOB.easy && !JOB.skipEv && (JOB.ev || 0) < 2 && rnd() < .4){ JOB.ev = (JOB.ev || 0) + 1; return jobEvent(); }
  JOB.skipEv = 0;
  JOB.i++; JOB.q = makeQ(); JOB.left = JOB.lim = JOB.easy ? 20 : 12; JOB.locked = false;
  modal(`<div class="job"><div class="jobst"><span>${JOB.expo ? '🎪 ' : ''}손님 ${JOB.i}/${JOB.total}</span><span>콤보 ${JOB.combo}</span><span>번 돈 ${JOB.earn}</span></div><div class="cust"><canvas id="jCv"></canvas><div class="q">${JOB.q.text}</div></div><div class="tbar"><i id="jBar" style="width:100%"></i></div><div class="opts" id="jOpts"></div><div class="sub" id="jFb">&nbsp;</div></div>`);
  drawCust($('jCv'));
  JOB.q.opts.forEach(o => { const b = document.createElement('button'); b.textContent = o; b.onclick = () => answer(b, o); $('jOpts').appendChild(b); });
  jobTimer = setInterval(() => { if (!JOB) return clearInterval(jobTimer); if (!$('jFb')){ clearInterval(jobTimer); endJob(); return; } JOB.left -= .1; const bar = $('jBar'); if (bar) bar.style.width = Math.max(0, JOB.left / (JOB.lim || 12) * 100) + '%'; if (JOB.left <= 0) answer(null, null); }, 100);
}
function answer(btn, o){ if (!$('jFb')) return;
  if (!JOB || JOB.locked) return; JOB.locked = true; clearInterval(jobTimer);
  const right = o === JOB.q.ans;
  document.querySelectorAll('#jOpts button').forEach(b => { if (b.textContent === JOB.q.ans) b.classList.add('right'); else if (b === btn) b.classList.add('wrong'); b.disabled = true; });
  if (right){ S.job.trust = clamp(S.job.trust + 3); const tip = Math.max(0, Math.round(JOB.left / 3)) + (hasJG('badge') ? 3 : 0); const g = Math.round((5 + Math.min(5, JOB.combo) + tip) * JOB.mult); JOB.earn += g; JOB.combo++; JOB.ok++; $('jFb').textContent = pick(['감사합니다~!', '오 잘 아시네요!', '역시 전문가시네요!', '사장님보다 잘 아시는 듯?']) + ` +${g}코인 (팁 ${tip})`; }
  else { JOB.combo = 0; S.job.trust = clamp(S.job.trust - (o ? 12 : 16) + (hasJG('cert') ? 6 : 0)); $('jFb').textContent = (o ? '음… 아닌 것 같은데요? ' : '손님이 기다리다 그냥 갔긔… ') + `정답: ${JOB.q.ans}`; }
  if (S.job.trust <= 0){ setTimeout(fired, 1600); return; }
  setTimeout(nextCust, right ? 900 : 1800);
}
function fired(){
  clearInterval(jobTimer);
  const pay = JOB.base + Math.round(JOB.earn / 2);
  addCoins(pay, 'job_advice'); S.job.total += pay; S.job.ban = S.gh + 72; S.job.trust = 30; JOB = null;
  addLog(`점장한테 잘렸긔… 3일 동안 출근 금지. 마지막 일당 ${pay}코인`);
  save(); renderTop(); renderJob();
  modal(`<h2>해고 통보</h2><p style="margin:0">"손님들이 자꾸 이상한 소리를 듣고 간다는데… 미안하지만 오늘까지만 나와요."</p><p style="margin:0">마지막 일당 ${pay}코인을 받고 3일 동안 출근 금지이긔. 그동안 도감 보면서 공부하시긔.</p><button id="mClose" class="hi">짐 싸기</button>`);
}
function endJob(){
  clearInterval(jobTimer);
  const bonus = JOB.ok === JOB.total ? Math.round(10 * JOB.mult) : 0;
  if (JOB.ok === JOB.total) S.job.trust = clamp(S.job.trust + 5);
  S.job.shifts = (S.job.shifts || 0) + 1;
  S.job.regs = S.job.regs || []; if (JOB.ok >= 4 && S.job.regs.length < 6 && rnd() < (hasJG('badge') ? .9 : .5)){ const nm = pick(REG_NAMES.filter(x => !S.job.regs.includes(x))); if (nm){ S.job.regs.push(nm); addLog(`${nm}님이 단골이 됐긔! 다음 근무 때 또 올지도 모르긔`); } }
  const pay = JOB.base + JOB.earn + bonus;
  const promo = jobRank() > JOB.rank0 ? `<p style="margin:0;color:var(--coin)">점장이 「${RANKS[jobRank()][0]}」으로 승진시켜줬긔! 시급 ×${RANKS[jobRank()][1]}</p>` : '';
  quest('job'); addCoins(pay, 'job_advice'); S.job.total += pay; S.job.best = Math.max(S.job.best, pay);
  addLog(`파충류샵 알바 끝! ${JOB.ok}/${JOB.total}명 응대하고 ${pay}코인 받았긔`);
  const ok = JOB.ok, tot = JOB.total, earn = JOB.earn, base0 = JOB.base; JOB = null;
  save(); renderTop(); renderJob();
  modal(`<h2>오늘 알바 끝!</h2><p style="margin:0">손님 ${ok}/${tot}명을 제대로 응대했긔.</p><p style="margin:0">기본급 ${base0} + 응대·팁 ${earn}${bonus ? ` + 만점 보너스 ${bonus}` : ''} = <b>${pay}코인</b></p>${promo}<p class="sub" style="margin:0">점장 신뢰도 ${Math.round(S.job.trust)}/100 · 남은 체력 ${stam().v}</p><button id="mClose" class="hi">퇴근하기</button>`);
}
