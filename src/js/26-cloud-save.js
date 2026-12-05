/* ===== 계정 저장 =====
   claude.ai 안에서 열면 claude 계정 저장(db), 웹 주소로 열면 수파베이스 + 구글 로그인 */
const SB_URL = 'https://licbbhlplqfqcwyvxuas.supabase.co', SB_KEY = 'sb_publishable_oEDoeb1NaC0u253_ty5UOg_tLY-wXOD';
var CL = {verified:null, reading:null, be:null, kind:'', ready:false, busy:false, again:false, last:0, t:null, cloudSaved:0, err:'', who:''};
const CHUNK = 50000;
function cloudInfo(){ const el = $('cloudInfo'); if (!el) return; const ago = t => { const m = Math.round((Date.now() - t) / 60000); return m < 1 ? '방금' : m < 60 ? `${m}분 전` : `${Math.round(m / 60)}시간 전`; };
  const who = CL.who ? ` (${CL.who})` : '';
  el.textContent = !CL.ready ? (CL.err || '계정 확인 중…') : !CL.be ? (CL.err || '로그인하면 기록이 계정에 저장되긔') : CL.busy ? '☁ 저장 중…' : CL.err ? `☁ ${CL.err}` : CL.cloudSaved ? `☁ 계정에 저장됨${who} · ${ago(CL.cloudSaved)}` : `☁ 계정 연결됨${who}`;
  $('saveChoice').hidden = !CL.choice;
  $('recoverSave').hidden = !CL.be || !CL.previous || !!CL.choice || CL.busy;
  $('recoverDevice').hidden = !CL.be || !getArchive(CL.owner,'backup') || !!CL.choice || CL.busy;
  if (CL.choice){
    const c = CL.choice;
    const summary = obj => obj ? new Date(obj.saved).toLocaleString('ko-KR') + ' · 생물 ' + ((obj.pets?.length || 0) + (obj.trip ? 1 : 0)) + '마리 · 어항 ' + (obj.aq?.tanks?.length || 0) + '개' : '빈 기록';
    $('saveCompare').textContent = (c.guest ? '이 기기의 친구들을 이 계정으로 옮길까긔?' : '두 기록이 달라 자동 저장을 멈췄긔.') + ' 기기 ' + summary(S) + ' / 계정 ' + summary(c.remote?.obj);
    $('useAccount').textContent = c.remote ? '계정 기록 사용' : '이 계정으로 새로 시작';
  }
  ['bCloudUp', 'bCloudDown'].forEach(k => { if ($(k)) $(k).disabled = !CL.be || !!CL.choice || CL.busy; });
  const li = $('bLogin'), lo = $('bLogout'); if (li) li.hidden = !(CL.kind === 'sb' && SB && CL.ready && !CL.be); if (lo) lo.hidden = !(CL.kind === 'sb' && CL.be); }
function archiveKey(owner, kind){ return KEY + ':' + (owner || 'guest') + ':' + kind; }
function getArchive(owner, kind){ try { return JSON.parse(localStorage.getItem(archiveKey(owner,kind))); } catch { return null; } }
function archiveRecord(owner, kind, obj){ localStorage.setItem(archiveKey(owner,kind), serializeSave(obj)); }
function cloudConflict(){ return Object.assign(new Error('계정 기록이 변경됐긔'), {conflict:true}); }
function cleanSnapshot(state){
  const obj = JSON.parse(serializeSave(state));
  delete obj.syncOwner; delete obj.syncRevision; delete obj.syncSaved; delete obj._previous;
  return obj;
}
// --- 백엔드 1: claude.ai 아티팩트 db (본인만 보는 data/users/<id>/) ---
function claudeBE(col, db){
  const head = col.doc('dotpet');
  async function readParts(m){
    if (!Number.isInteger(m.n) || m.n < 1) throw Error('저장 목록 누락');
    const parts = await Promise.all(Array.from({length:m.n}, (_, i) => col.doc((m.prefix || 'dotpet_') + i).get()));
    return JSON.parse(parts.map(p => { const d = p.exists && p.data(); if (!d || d.gen !== m.gen) throw Error('저장 조각 불일치'); return d.s; }).join(''));
  }
  return {
    async read(){
      const doc = await head.get(); if (!doc.exists) return null;
      const m = doc.data(); return {saved:m.saved, obj:await readParts(m), previous:m.previous ? await readParts(m.previous) : null};
    },
    async write(snapshot, expected){
      const doc = await head.get(), before = doc.exists ? doc.data() : null;
      if ((before?.saved ?? null) !== expected) throw cloudConflict();
      const gen = crypto.randomUUID(), prefix = 'dotpet_' + gen + '_', str = JSON.stringify(snapshot), n = Math.ceil(str.length / CHUNK);
      for (let i = 0; i < n; i++) await col.doc(prefix + i).set({gen,s:str.slice(i * CHUNK,(i + 1) * CHUNK)});
      const next = {gen,prefix,n,saved:snapshot.saved,ver:snapshot.ver};
      if (before){ const {previous, ...prior} = before; next.previous = prior; }
      if (typeof db.runTransaction === 'function'){
        await db.runTransaction(async tx => {
          const latest = await tx.get(head); if ((latest.exists ? latest.data().saved : null) !== expected) throw cloudConflict();
          tx.set(head,next);
        });
      } else {
        const latest = await head.get(); if ((latest.exists ? latest.data().saved : null) !== expected) throw cloudConflict();
        await head.set(next);
      }
      const obsolete = before?.previous;
      if (obsolete?.prefix) for (let i = 0; i < obsolete.n; i++){
        const part = col.doc(obsolete.prefix + i);
        if (typeof part.delete === 'function') await part.delete().catch(() => {});
      }
    }
  };
}
function sbBE(sb, uid){ return {
  async read(){
    const {data,error} = await sb.from('saves').select('data,client_saved').eq('user_id',uid).maybeSingle();
    if (error) throw error; if (!data) return null;
    const {_previous:previous, ...obj} = data.data;
    return {saved:Number(data.client_saved), obj, previous};
  },
  async write(snapshot, expected, prior){
    const row = {data:{...snapshot, _previous:prior || null},client_saved:snapshot.saved,updated_at:new Date().toISOString()};
    const q = expected == null ? sb.from('saves').insert({...row,user_id:uid})
      : sb.from('saves').update(row).eq('user_id',uid).eq('client_saved',expected);
    const {data,error} = await q.select('client_saved').maybeSingle();
    if (error?.code === '23505' || (!error && !data)) throw cloudConflict();
    if (error) throw error;
  }
}; }
function rememberCloud(record){
  CL.record = record; CL.cloudSaved = record?.saved || 0; CL.previous = record?.previous || null;
}
function bindLocal(){
  S.syncOwner = CL.owner; S.syncRevision = CL.record?.saved ?? null;
  localStorage.setItem(KEY, serializeSave(S));
}
function useCloudRecord(c){
  const obj = {...(c?.obj || fresh()), syncOwner:CL.owner, syncRevision:c?.saved ?? null, syncSaved:Date.now()};
  adoptCloud(obj); S.syncSaved = S.saved; bindLocal();
}
function devId(){ let d = localStorage.getItem(KEY + ':dev'); if (!d){ d = Math.random().toString(36).slice(2, 10); localStorage.setItem(KEY + ':dev', d); } return d; }
function chooseSave(backend, remote, guest){
  CL.choice = {backend,remote,guest}; CL.err = '저장할 기록을 골라주시긔';
  cloudInfo();   // 설정 화면으로 넘기지 않고 지금 화면 위에 고르는 창만 띄우긔
  modal(`<h2>어느 기록으로 이어할까긔?</h2><p class="sub">${$('saveCompare').textContent}</p><p class="sub">고르지 않은 기록은 백업에 남겨두긔 (설정 → 계정에서 되돌리기)</p><div class="row"><button id="mDev" class="hi">이 기기 기록</button><button id="mAcc">${remote ? '계정 기록' : '이 계정으로 새로 시작'}</button></div>`);
  $('mDev').onclick = () => { closeModal(); resolveSave(true); }; $('mAcc').onclick = () => { closeModal(); resolveSave(false); };
}
async function cloudPush(){
  const backend = CL.be;
  if (!backend || CL.choice) return;
  if (CL.verified !== backend){ await cloudSync(); return; }
  if (CL.busy){ CL.again = true; return; }
  if (S.syncOwner !== CL.owner || (CL.record && S.syncSaved === S.saved)) return;
  CL.busy = true; cloudInfo();
  const base = CL.record, state = S;
  try {
    const snapshot = cleanSnapshot(state), localSaved = state.saved;
    snapshot.saved = Math.max(Date.now(), (base?.saved || 0) + 1); snapshot.dev = devId(); snapshot.localSaved = localSaved;   // 이 기기가 올린 기록인지 알아보게
    await backend.write(snapshot, base?.saved ?? null, base?.obj);
    if (CL.be === backend && state === S){
      rememberCloud({saved:snapshot.saved,obj:snapshot,previous:base?.obj});
      S.syncSaved = localSaved; bindLocal(); CL.last = Date.now(); CL.err = '';
    }
  } catch(e){
    if (CL.be === backend){
      CL.err = '계정 저장 실패 · 기기 기록 유지'; CL.last = Date.now();
      if (e.conflict){ CL.verified = null; await cloudSync(true); }
    }
  } finally { CL.busy = false; cloudInfo(); if (CL.again){ CL.again = false; cloudSoon(); } }
}
function cloudSoon(){ if (!CL || !CL.be || CL.t || CL.choice) return; const wait = Math.max(3000, 20000 - (Date.now() - CL.last)); CL.t = setTimeout(() => { CL.t = null; cloudPush(); }, wait); }
function cloudNow(){ if (!CL) return; if (CL.t){ clearTimeout(CL.t); CL.t = null; } cloudPush(); }
function adoptCloud(obj){
  S = migrate(Object.assign(fresh(), obj));
  const hrs = Math.min(12, (Date.now() - (S.saved || Date.now())) / 60000 * (S.speed || 1));
  if (hrs >= 1 && (S.pets.length || (S.aq && S.aq.tanks.length))){ advance(hrs); addLog(`자리 비운 사이 ${Math.floor(hrs)}시간이 지났긔`); }
  S.saved = Date.now(); try { localStorage.setItem(KEY, serializeSave(S)); } catch(e){}
  if (S.pets.length) S.started = true;
  closeModal(); resetActor(); show('vHome'); renderAll(); if (!S.pets.length && !(S.aq && S.aq.tanks.length)) starter();
}
// 로그인 직후: 계정 기록과 이 기기 기록 중 최신 걸로 맞추기
async function cloudSync(forceChoice = false){
  const backend = CL.be;
  if (!backend || CL.reading === backend || CL.choice) return;
  CL.reading = backend;
  try {
    const c = await backend.read();
    if (CL.be !== backend) return;
    rememberCloud(c);
    if (S.syncOwner && S.syncOwner !== CL.owner){
      archiveRecord(S.syncOwner, 'device', S);
      const prior = getArchive(CL.owner, 'device');
      if (prior){ adoptCloud(prior); }
      else { useCloudRecord(c); CL.verified = backend; return; }
    }
    const played = !!(S.started || S.pets.length || S.aq?.tanks?.length);
    if (forceChoice || (!S.syncOwner && played)){
      chooseSave(backend,c,!S.syncOwner); return;
    }
    if (!played && !S.syncOwner){ useCloudRecord(c); }
    else if (S.syncRevision !== (c?.saved ?? null) && c?.obj?.dev === devId() && S.saved >= (c.obj.localSaved || 0)){ bindLocal(); }   // 이 기기가 올리고 앱이 닫힌 경우: 고를 필요 없이 그대로 이어가긔
    else if (S.syncRevision !== (c?.saved ?? null)){
      if (c && S.syncSaved && S.saved <= S.syncSaved){ useCloudRecord(c); }
      else { chooseSave(backend,c,false); return; }
    } else bindLocal();
    CL.verified = backend; CL.err = '';
    if (played && S.saved !== S.syncSaved) cloudSoon();
  } catch(e){ if (CL.be === backend){ CL.verified = null; CL.err = '계정 기록 확인 실패 · 업로드 대기'; CL.last = Date.now(); } }
  finally { if (CL.reading === backend) CL.reading = null; cloudInfo(); }
}
function resolveSave(device){
  const c = CL.choice;
  if (!c || CL.be !== c.backend) return;
  try {
    if (device){ if (c.remote) archiveRecord(CL.owner,'backup',c.remote.obj); S.syncSaved = null; bindLocal(); }
    else { archiveRecord(S.syncOwner,'backup',S); if (!S.syncOwner) archiveRecord(CL.owner,'backup',S); useCloudRecord(c.remote); }
    CL.choice = null; CL.verified = c.backend; CL.err = ''; cloudInfo();
    if (device) cloudNow(); else say('계정 기록을 불러왔긔!');
  } catch { CL.err = '기기에 복사본을 저장할 공간이 필요하긔'; cloudInfo(); }
}
function resetCloudSession(owner){
  CL.owner = owner; CL.choice = null; CL.verified = null; rememberCloud(null);
  if (CL.t) clearTimeout(CL.t); CL.t = null; CL.last = 0; CL.err = '';
}
document.addEventListener('visibilitychange', () => { if (document.hidden) cloudNow(); });
window.addEventListener('pagehide', () => cloudNow());
let SB = null;
function loadScript(src){ return new Promise((ok, no) => { const t = document.createElement('script'); t.src = src; t.onload = ok; t.onerror = no; document.head.appendChild(t); }); }
async function sbStart(){
  CL.kind = 'sb';
  try { if (!window.supabase) await loadScript('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js'); }
  catch(e){ CL.ready = true; CL.err = '로그인 서버에 연결 못 했긔 · 이 기기에만 저장되긔'; cloudInfo(); return; }
  SB = window.supabase.createClient(SB_URL, SB_KEY, {auth:{persistSession:true, autoRefreshToken:true, detectSessionInUrl:true, flowType:'pkce'}});
  const use = async sess => {
    if (sess && sess.user){ const fresh = !CL.be || CL.uid !== sess.user.id; CL.uid = sess.user.id; CL.who = sess.user.email || ''; if(fresh){resetCloudSession('sb:'+sess.user.id);CL.be=sbBE(SB,sess.user.id);} CL.ready = true; CL.err = ''; if (fresh) await cloudSync(); }
    else { resetCloudSession(null); CL.be = null; CL.uid = null; CL.who = ''; CL.ready = true; }
    cloudInfo(); renderLoginHint();
  };
  const {data} = await SB.auth.getSession(); await use(data && data.session);
  SB.auth.onAuthStateChange((ev, sess) => { if (ev === 'SIGNED_IN' || ev === 'SIGNED_OUT') setTimeout(() => use(sess), 0); });
  if (location.search.includes('code=') || location.hash.includes('access_token')) history.replaceState(null, '', location.pathname);
}
function sbLogin(){ if (!SB) return; cloudNow(); SB.auth.signInWithOAuth({provider:'google', options:{redirectTo:location.origin + location.pathname}}); }
async function sbLogout(){
  if (!SB) return;
  const backend = CL.be;
  while (CL.busy && CL.be === backend) await new Promise(done => setTimeout(done,50));
  if (CL.be !== backend) return;
  await cloudPush();
  if (CL.be !== backend) return;
  const {error} = await SB.auth.signOut();
  say(error ? '로그아웃하지 못했긔. 다시 시도해주시긔' : '로그아웃했긔. 이 기기 기록은 그대로 있긔');
}
// 첫 화면(친구 고르기)에 "이미 하던 기록 불러오기" 버튼
function renderLoginHint(){ const st = $('stG'); if (!st || $('stLogin')) { if ($('stLogin') && CL.be) $('stLogin').remove(); return; }
  if (CL.kind !== 'sb' || !SB || CL.be) return; const d = document.createElement('div'); d.id = 'stLogin'; d.style.cssText = 'margin-top:10px;text-align:center';
  d.innerHTML = '<button class="hi" style="width:100%">구글로 로그인하고 기록 이어하기</button><div class="sub" style="margin-top:4px">다른 기기에서 하던 기록이 있으면 로그인만 하면 되긔</div>';
  d.querySelector('button').onclick = sbLogin; st.after(d); }
(async () => {
  const cl = window.claude;
  if (cl && cl.use){
    CL.kind = 'claude';
    try {
      const [db, user] = await Promise.all([cl.use('db'), cl.use('user')]);
      const id = user && await user.id();
      if (!db || !id){ CL.ready = true; CL.err = 'claude.ai 로그인이 안 돼 있어서 이 기기에만 저장되긔'; cloudInfo(); return; }
      resetCloudSession('claude:'+id); CL.be = claudeBE(db.collection('data/users/' + id), db); CL.ready = true; await cloudSync();
    } catch(e){ CL.ready = true; CL.be = null; CL.err = '계정 연결 실패 · 이 기기에만 저장되긔'; cloudInfo(); }
  } else sbStart();
})();
$('bCloudUp').onclick = () => { save(); cloudNow(); };
$('bCloudDown').onclick = () => { $('cloudConfirm').hidden = false; };
$('bCloudDown3').onclick = () => { $('cloudConfirm').hidden = true; };
$('bCloudDown2').onclick = async () => {
  $('cloudConfirm').hidden = true; const backend = CL.be; if (!backend || CL.busy || CL.choice) return;
  CL.busy = true; cloudInfo();
  try { const c = await backend.read(); if (CL.be !== backend) return;
    if (!c){ toast('계정에 저장된 기록이 아직 없긔'); return; }
    rememberCloud(c); chooseSave(backend,c,false);
  } catch { toast('불러오기 실패했긔'); } finally { CL.busy = false; cloudInfo(); }
};
$('useDevice').onclick = () => resolveSave(true);
$('useAccount').onclick = () => resolveSave(false);
function restorePrior(prior){
  if (!prior || CL.busy || CL.choice || !CL.be) return;
  const backend = CL.be, revision = CL.record?.saved;
  modal('<h2>저장본 복구</h2><p id="restoreWhen"></p><div class="row"><button id="restoreApply" class="hi">복구하기</button><button id="mClose">취소</button></div>');
  $('restoreWhen').textContent = new Date(prior.saved).toLocaleString('ko-KR') + ' 저장본으로 복구할까긔?';
  $('restoreApply').onclick = () => {
    if (backend !== CL.be || revision !== CL.record?.saved || CL.busy || CL.choice){ closeModal(); toast('계정 상태가 바뀌었긔. 다시 확인해주시긔'); return; }
  try { archiveRecord(CL.owner,'backup',S); useCloudRecord({obj:prior,saved:CL.record?.saved}); S.syncSaved = null; bindLocal(); cloudNow(); }
  catch { toast('복구할 기록을 보관하지 못했긔'); }
  };
}
$('recoverSave').onclick = () => restorePrior(CL.previous);
$('recoverDevice').onclick = () => restorePrior(getArchive(CL.owner,'backup'));
$('bLogin').onclick = sbLogin; $('bLogout').onclick = sbLogout;
setInterval(cloudInfo, 30000);

requestAnimationFrame(tick);
