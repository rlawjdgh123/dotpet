/* 도트 사육일기 서비스워커 (build.mjs가 src/sw-template.js로 만든다. 직접 고치지 말 것)
   - 게임 화면(index.html): 인터넷 먼저, 안 되면 저장해둔 것 → 업데이트는 바로, 인터넷 없으면 그대로 켜지긔
   - 그림·아이콘: 저장해둔 것 먼저
   - 다른 주소(계정 저장 Supabase 등)는 건드리지 않긔 */
const VER = 'dotpet-__VER__', ASSETS = __ASSETS__;
self.addEventListener('install', e => { e.waitUntil(caches.open(VER).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VER).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  if (r.mode === 'navigate' || u.pathname.endsWith('/index.html')){
    e.respondWith(fetch(r).then(res => { const c = res.clone(); caches.open(VER).then(k => k.put('./', c)); return res; })
      .catch(() => caches.match('./', {ignoreSearch:true}).then(m => m || caches.match(r))));
    return;
  }
  e.respondWith(caches.match(r, {ignoreSearch:true}).then(m => m || fetch(r).then(res => { if (res.ok){ const c = res.clone(); caches.open(VER).then(k => k.put(r, c)); } return res; })));
});
