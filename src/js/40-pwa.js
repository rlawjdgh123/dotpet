/* 앱(PWA): 서비스워커 등록 + 설정 화면 "앱으로 설치" */
let PWA_EVT = null;
const PWA_ON = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
if ('serviceWorker' in navigator && /^https:|^http:\/\/localhost/.test(location.href)) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
addEventListener('beforeinstallprompt', e => { e.preventDefault(); PWA_EVT = e; pwaBox(); });
addEventListener('appinstalled', () => { PWA_EVT = null; toast('앱으로 설치됐긔! 홈 화면에서 여시긔'); pwaBox(); });
function pwaBox(){
  const t = $('pwaTxt'), b = $('pwaBtn'); if (!t || !b) return;
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent);
  if (PWA_ON()){ t.textContent = '지금 앱으로 실행 중이긔. 인터넷이 없어도 켜지고, 게임이 업데이트되면 다음에 열 때 바로 반영되긔.'; b.hidden = true; return; }
  if (PWA_EVT){ b.hidden = false; b.onclick = async () => { const e = PWA_EVT; PWA_EVT = null; b.hidden = true; e.prompt(); try { await e.userChoice; } catch (_) {} pwaBox(); }; return; }
  b.hidden = true;
  t.textContent = ios ? '사파리 아래쪽 공유 버튼(□↑)을 누르고 "홈 화면에 추가"를 고르면 앱으로 깔리긔.'
    : '크롬 오른쪽 위 ⋮ 메뉴에서 "앱 설치" 또는 "홈 화면에 추가"를 누르면 앱으로 깔리긔.';
}
pwaBox();
