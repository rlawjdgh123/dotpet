/* ===== 계정 저장 =====
   claude.ai 안에서 열면 claude 계정 저장(db), 웹 주소로 열면 수파베이스 + 구글 로그인 */
const SB_URL = 'https://licbbhlplqfqcwyvxuas.supabase.co', SB_KEY = 'sb_publishable_oEDoeb1NaC0u253_ty5UOg_tLY-wXOD';
var CL = {verified:null, reading:null, be:null, kind:'', ready:false, busy:false, again:false, last:0, t:null, cloudSaved:0, err:'', who:''};
const CHUNK = 50000;
function cloudInfo(){ const el = $('cloudInfo'); if (!el) return; const ago = t => { const m = Math.round((Date.now() - t) / 60000); return m < 1 ? '방금' : m < 60 ? `${m}분 전` : `${Math.round(m / 60)}시간 전`; };
  const who = CL.who ? ` (${CL.who})` : '';
  el.textContent = !CL.ready ? (CL.err || '계정 확인 중…') : !CL.be ? (CL.err || '로그인하면 기록이 계정에 저장되긔') : CL.busy ? '☁ 저장 중…' : CL.err ? `☁ ${CL.err}` : CL.cloudSaved ? `☁ 계정에 저장됨${who} · ${ago(CL.cloudSaved)}` : `☁ 계정 연결됨${who}`;
  ['bCloudUp', 'bCloudDown'].forEach(k => { if ($(k)) $(k).disabled = !CL.be; });
  const li = $('bLogin'), lo = $('bLogout'); if (li) li.hidden = !(CL.kind === 'sb' && SB && CL.ready && !CL.be); if (lo) lo.hidden = !(CL.kind === 'sb' && CL.be); }
// --- 백엔드 1: claude.ai 아티팩트 db (본인만 보는 data/users/<id>/) ---
function claudeBE(col){ return {
  async read(){ const m = await col.doc('dotpet').get(); if (!m.exists) return null; const M = m.data(); if (!M || !Number.isInteger(M.n) || M.n<1) throw Error('저장 목록 누락');
    const parts = await Promise.all(Array.from({length:M.n}, (_, i) => col.doc('dotpet_' + i).get()));
    let str = ''; for (const p of parts){ const d = p.exists && p.data(); if (!d || d.gen !== M.gen) throw Error('저장 조각 불일치'); str += d.s; } return {saved:M.saved, obj:JSON.parse(str)}; },
  async write(snapshot){ const str = JSON.stringify(snapshot), gen = Date.now().toString(36) + Math.random().toString(36).slice(2, 6), n = Math.ceil(str.length / CHUNK) || 1;
    for (let i = 0; i < n; i++) await col.doc('dotpet_' + i).set({gen, s:str.slice(i * CHUNK, (i + 1) * CHUNK)});
    await col.doc('dotpet').set({gen, n, saved:snapshot.saved, ver:snapshot.ver || 2}); } }; }
// --- 백엔드 2: 수파베이스 saves 표 (RLS로 본인 줄만) ---
function sbBE(sb, uid){ return {
  async read(){ const {data, error} = await sb.from('saves').select('data,client_saved').eq('user_id', uid).maybeSingle(); if (error) throw error; return data ? {saved:Number(data.client_saved) || 0, obj:data.data} : null; },
  async write(snapshot){ const {error} = await sb.from('saves').upsert({user_id:uid, data:snapshot, client_saved:snapshot.saved, updated_at:new Date().toISOString()}); if (error) throw error; } }; }
async function cloudPush(){
  const backend=CL.be;
  if (!backend) return;
  if (CL.verified!==backend){await cloudSync();return;}
  if (CL.busy){ CL.again = true; return; }
  CL.busy = true; cloudInfo();
  try {
    const snapshot=JSON.parse(serializeSave(S));
    await backend.write(snapshot);
    if(CL.be===backend){CL.cloudSaved=snapshot.saved;CL.last=Date.now();CL.err='';}
  }
  catch(e){ if(CL.be===backend) CL.err = (e && (e.code === 'rate_limited' || e.status === 429)) ? '잠깐 뒤에 다시 저장하긔' : '계정 저장 실패 · 이 기기엔 저장돼 있긔'; }
  CL.busy = false; cloudInfo();
  if (CL.again){ CL.again = false; cloudSoon(); }
}
function cloudSoon(){ if (!CL || !CL.be || CL.t) return; const wait = Math.max(3000, 20000 - (Date.now() - CL.last)); CL.t = setTimeout(() => { CL.t = null; cloudPush(); }, wait); }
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
async function cloudSync(){
  const backend=CL.be;
  if(!backend||CL.reading===backend)return;
  CL.reading=backend;
  let c;
  try {c=await backend.read();}
  catch(e){
    if(CL.be===backend){CL.verified=null;CL.last=Date.now();CL.err='계정 기록 확인 실패 · 업로드 대기';cloudInfo();}
    return;
  }finally{if(CL.reading===backend)CL.reading=null;}
  if(CL.be!==backend)return;
  CL.verified=backend;CL.err='';
  const localReal = BOOT_SAVED > 0 && (S.pets.length || (S.aq && S.aq.tanks.length) || S.started);
  if (c){ CL.cloudSaved = c.saved;
    if (!localReal || c.saved > BOOT_SAVED + 5000){ adoptCloud(c.obj); say('계정에 저장된 기록을 불러왔긔!'); }
    else cloudNow(); }
  else if (localReal || S.pets.length) cloudNow();
  cloudInfo();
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
    if (sess && sess.user){ const fresh = !CL.be || CL.uid !== sess.user.id; CL.uid = sess.user.id; CL.who = sess.user.email || ''; if(fresh){CL.be=sbBE(SB,sess.user.id);CL.cloudSaved=0;CL.verified=null;} CL.ready = true; CL.err = ''; if (fresh) await cloudSync(); }
    else { CL.be = null;CL.verified=null;CL.cloudSaved=0;CL.err=''; CL.uid = null; CL.who = ''; CL.ready = true; }
    cloudInfo(); renderLoginHint();
  };
  const {data} = await SB.auth.getSession(); await use(data && data.session);
  SB.auth.onAuthStateChange((ev, sess) => { if (ev === 'SIGNED_IN' || ev === 'SIGNED_OUT') use(sess); });
  if (location.search.includes('code=') || location.hash.includes('access_token')) history.replaceState(null, '', location.pathname);
}
function sbLogin(){ if (!SB) return; cloudNow(); SB.auth.signInWithOAuth({provider:'google', options:{redirectTo:location.origin + location.pathname}}); }
async function sbLogout(){ if (!SB) return; await cloudPush(); await SB.auth.signOut(); say('로그아웃했긔. 이 기기 기록은 그대로 있긔'); }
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
      CL.be = claudeBE(db.collection('data/users/' + id)); CL.ready = true; await cloudSync();
    } catch(e){ CL.ready = true; CL.be = null; CL.err = '계정 연결 실패 · 이 기기에만 저장되긔'; cloudInfo(); }
  } else sbStart();
})();
$('bCloudUp').onclick = () => { save(); cloudNow(); };
$('bCloudDown').onclick = () => { $('cloudConfirm').hidden = false; };
$('bCloudDown3').onclick = () => { $('cloudConfirm').hidden = true; };
$('bCloudDown2').onclick = async () => { $('cloudConfirm').hidden = true; try { const c = await CL.be.read(); if (!c){ $('cloudInfo').textContent = '☁ 계정에 저장된 기록이 아직 없긔'; return; } adoptCloud(c.obj); say('계정 기록을 불러왔긔!'); } catch(e){ $('cloudInfo').textContent = '☁ 불러오기 실패했긔'; } };
$('bLogin').onclick = sbLogin; $('bLogout').onclick = sbLogout;
setInterval(cloudInfo, 30000);

requestAnimationFrame(tick);
})();
