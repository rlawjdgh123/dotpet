/* ================= 사육장 화면 또렷하게 =================
   사육장 캔버스(128×96·128×170)를 화면에 1.76배처럼 딱 안 떨어지는 배율로 늘리면 픽셀마다 크기가 달라져서 도트가 깨져 보이긔.
   기기 픽셀 기준으로 정수 배율(2·3·4…배)이 되도록 화면 크기를 맞추긔. 남는 폭은 가운데 정렬. */
function fitLcd(){
  const c = $('lcd'); if (!c || !c.parentElement) return;
  const dpr = window.devicePixelRatio || 1, W = c.width, H = c.height;
  const boxW = c.parentElement.clientWidth || 360, tall = c.classList.contains('tall-enclosure');
  const maxH = tall ? Math.max(Math.min(innerHeight * .46, 380), 2 * H / dpr) : 1e9;
  const k = Math.max(1, Math.floor(Math.min(boxW * dpr / W, maxH * dpr / H)));
  const w = k * W / dpr + 'px', h = k * H / dpr + 'px';
  if (c.style.width !== w) c.style.width = w;
  if (c.style.height !== h) c.style.height = h;
  c.style.marginLeft = c.style.marginRight = 'auto';
}
(function(){
  const c = $('lcd'); if (!c) return;
  new MutationObserver(fitLcd).observe(c, {attributes:true, attributeFilter:['width', 'height', 'class']});
  if (window.ResizeObserver && c.parentElement) new ResizeObserver(fitLcd).observe(c.parentElement);
  addEventListener('resize', fitLcd);
  fitLcd();
})();
