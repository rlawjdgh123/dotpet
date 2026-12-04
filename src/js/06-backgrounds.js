/* ================= 배경 ================= */
const BG = {};
function makeBG(hab){
  const cv = document.createElement('canvas'); cv.width = 128; cv.height = 96; const g = cv.getContext('2d');
  const px = (x, y, c, w = 1, h = 1) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
  const band = (y0, y1, cols) => { for (let y = y0; y < y1; y++){ const t = (y - y0) / (y1 - y0); px(0, y, cols[Math.min(cols.length - 1, Math.floor(t * cols.length))], 128, 1); } };
  if (hab === 'desert'){
    band(0, 70, ['#E9D2A6', '#E2C696', '#D9BA88']);
    for (let i = 0; i < 40; i++) px(Math.floor(hash(i, 1) * 128), Math.floor(hash(i, 2) * 66), '#D2B07E');
    // 바위 배경
    g.fillStyle = '#B8946A'; g.beginPath(); g.moveTo(80, 70); g.lineTo(92, 46); g.lineTo(108, 40); g.lineTo(126, 52); g.lineTo(128, 70); g.fill();
    px(96, 46, '#CBA87C', 10, 3); px(110, 44, '#CBA87C', 8, 2);
    band(70, 96, ['#E8C88E', '#E2BE82', '#D8B276']);
    for (let i = 0; i < 160; i++) px(Math.floor(hash(i, 3) * 128), 70 + Math.floor(hash(i, 4) * 26), hash(i, 5) < .5 ? '#CFA86C' : '#F2D8A2');
    // 물그릇
    px(96, 86, '#7A7A7A', 18, 4); px(98, 85, '#9AC8E8', 14, 2);
  } else if (hab === 'trop'){
    band(0, 74, ['#2E5A3A', '#336340', '#2A5234']);
    for (let i = 0; i < 60; i++){ const x = Math.floor(hash(i, 1) * 128), y = Math.floor(hash(i, 2) * 70); px(x, y, '#3E7A4A', 2, 1); }
    // 잎들
    for (let i = 0; i < 9; i++){ const x = Math.floor(hash(i, 7) * 120), y = 4 + Math.floor(hash(i, 8) * 40); g.fillStyle = i % 2 ? '#4E9A52' : '#5FB060'; g.beginPath(); g.ellipse(x, y, 7, 3, hash(i, 9) * 3, 0, 7); g.fill(); g.fillStyle = '#3A7A40'; g.fillRect(x - 5, y, 10, 1); }
    // 나뭇가지
    g.fillStyle = '#6A4A2E'; g.beginPath(); g.moveTo(8, 60); g.lineTo(120, 52); g.lineTo(120, 57); g.lineTo(8, 65); g.fill();
    g.fillStyle = '#8A6640'; for (let x = 10; x < 118; x += 6) g.fillRect(x, 60 - (x - 8) * 8 / 112, 3, 1);
    g.fillStyle = '#6A4A2E'; g.fillRect(100, 54, 5, 30);
    band(74, 96, ['#4A6A2E', '#3E5A26', '#34501E']);
    for (let i = 0; i < 120; i++) px(Math.floor(hash(i, 3) * 128), 74 + Math.floor(hash(i, 4) * 22), hash(i, 5) < .5 ? '#5E8A36' : '#2E4A1A');
    px(84, 86, '#6A6A6A', 16, 4); px(86, 85, '#8AC0E0', 12, 2);
  } else if (hab === 'forest'){
    band(0, 66, ['#3A2A1E', '#33261C', '#2C2018']);
    for (let i = 0; i < 50; i++) px(Math.floor(hash(i, 1) * 128), Math.floor(hash(i, 2) * 64), '#46342A', 2, 1);
    // 나무껍질 조각
    g.fillStyle = '#6A4A32'; g.fillRect(70, 58, 50, 10); g.fillStyle = '#8A6446'; for (let x = 72; x < 118; x += 5) g.fillRect(x, 58, 2, 10);
    band(66, 96, ['#4A3424', '#3E2C1E', '#342418']);
    // 낙엽
    for (let i = 0; i < 70; i++){ const x = Math.floor(hash(i, 3) * 126), y = 68 + Math.floor(hash(i, 4) * 26); const cols = ['#B8682E', '#8A4A1E', '#C88A3A', '#6A3A1A']; g.fillStyle = cols[i % 4]; g.fillRect(x, y, 3, 2); }
    // 이끼
    px(10, 66, '#5E8A36', 18, 3); px(14, 64, '#6E9A3E', 10, 2);
  } else if (hab === 'cage'){
    band(0, 72, ['#F0E6D6', '#EADFCC', '#E2D6C2']);
    for (let x = 0; x < 128; x += 8) px(x, 0, '#D8CCB8', 1, 72);
    // 쳇바퀴
    g.strokeStyle = '#6AA8D8'; g.lineWidth = 2; g.beginPath(); g.arc(100, 58, 16, 0, 7); g.stroke(); g.strokeStyle = '#8AC0E8'; g.lineWidth = 1; for (let a = 0; a < 6.28; a += .5){ g.beginPath(); g.moveTo(100, 58); g.lineTo(100 + Math.cos(a) * 15, 58 + Math.sin(a) * 15); g.stroke(); }
    px(98, 74, '#5A8AB8', 4, 8);
    band(80, 96, ['#F6EEDC', '#EEE2CC', '#E6D8BE']);
    for (let i = 0; i < 120; i++) px(Math.floor(hash(i, 3) * 128), 78 + Math.floor(hash(i, 4) * 18), hash(i, 5) < .5 ? '#FFFFFF' : '#D8C8AA', 2, 1);
    px(50, 84, '#B8B8C8', 14, 4); px(52, 83, '#E8D4A0', 10, 2);
  } else {
    band(0, 96, ['#7EC8D8', '#6AB8CC', '#5AA8C0', '#4A98B4', '#3E88A6']);
    for (let i = 0; i < 30; i++) px(Math.floor(hash(i, 1) * 128), Math.floor(hash(i, 2) * 80), '#A8E0EC');
    // 수초
    for (let k = 0; k < 6; k++){ const x = 6 + k * 22 + Math.floor(hash(k, 3) * 8); for (let y = 88; y > 50 + hash(k, 4) * 20; y -= 2) px(x + Math.round(Math.sin(y / 6 + k) * 2), y, k % 2 ? '#3E8A4A' : '#4EA05A', 2, 2); }
    // 바닥
    for (let y = 86; y < 96; y++) for (let x = 0; x < 128; x += 2) px(x, y, hash(x, y) < .5 ? '#C8B89A' : '#A8987A', 2, 1);
    // 돌
    g.fillStyle = '#7A7A80'; g.beginPath(); g.ellipse(100, 84, 18, 8, 0, 0, 7); g.fill(); g.fillStyle = '#9A9AA2'; g.fillRect(92, 78, 12, 2);
  }
  return cv;
}
function bg(hab){ return BG[hab] || (BG[hab] = makeBG(hab)); }
const SUBY = {desert:87, trop:85, forest:85, cage:89, aqua:88};
/* 사육장 세계 크기: 3자·대형은 진짜로 넓긔(가로:세로 = 2:1). 기본 화면은 전체를 한눈에, 확대하면 카메라가 생물을 따라가긔 */
function encW(e){ const t = e?.type; return t === 'big' ? 256 : t === 'glass3' ? 192 : 128; }
function enclosureExtra(e){const t=e?.type;return ENC[t]?.vert ? 74 : t==='rack' ? -30 : t==='big' ? 32 : 0;}
/* 예전 기록(128칸 기준)의 소품 위치를 넓어진 폭에 맞춰 한 번 옮기긔. 사육장을 바꿔도 비율대로 따라가긔 */
function syncEncW(e){ if (!e) return; const W = encW(e), W0 = e.dw || 128; if (W0 === W) { e.dw = W; return; } const k = W / W0; (e.decor || []).forEach(o => { if (typeof o.x === 'number') o.x = Math.round(o.x * k); }); e.dw = W; }
/* 128칸 그림을 넓은 폭으로: 왼쪽 반·오른쪽 반은 그대로, 가운데는 32~96칸 띠를 반복 */
function widenCanvas(src, W){ if (W <= src.width) return src; const cv = document.createElement('canvas'); cv.width = W; cv.height = src.height; const g = cv.getContext('2d'); g.imageSmoothingEnabled = false; const h = src.height;
  g.drawImage(src, 0, 0, 64, h, 0, 0, 64, h); for (let x = 64; x < W - 64; x += 64) g.drawImage(src, 32, 0, Math.min(64, W - 64 - x), h, x, 0, Math.min(64, W - 64 - x), h); g.drawImage(src, 64, 0, 64, h, W - 64, 0, 64, h); return cv; }
function fitEnclosure(cv,e){const R=cv.id==='lcd'?RES:1,h=(96+enclosureExtra(e))*R,w=encW(e)*R;if(cv.width!==w)cv.width=w;if(cv.height!==h)cv.height=h;if(R!==1){const g=cv.getContext('2d');g.setTransform(R,0,0,R,0,0);g.imageSmoothingEnabled=false;}}
function bg2(hab, sub, screen, extra=0, W=128){
  if (W > 128){ const kw = [hab, sub, screen, extra, W].join('|'); return BG[kw] || (BG[kw] = widenCanvas(bg2(hab, sub, screen, extra), W)); }
  const key = [hab, sub, screen, extra].join('|'); if (BG[key]) return BG[key];
  const cv = document.createElement('canvas'); cv.width = 128; cv.height = 96+extra; const g = cv.getContext('2d');
  const wk = screen && ENC_ART.walls[screen] ? screen : hab === 'aqua' ? 'aqua' : hab === 'cage' ? 'cage' : 'glass', WI = encImg('walls', wk);
  if (WI){   // 새 벽·바닥재 그림
    const y0 = SUBY[hab], RIM = 20;   // 위 20줄은 테두리, 20~60줄을 세로로 반복하는 무늬로 쓰긔
    g.drawImage(WI, 0, RIM, 128, 84 - RIM, 0, extra + RIM, 128, 84 - RIM);
    for (let y = extra + RIM; y > RIM; y -= 40){ const hh = Math.min(40, y - RIM); g.drawImage(WI, 0, 60 - hh, 128, hh, 0, y - hh, 128, hh); }
    g.drawImage(WI, 0, 0, 128, RIM, 0, Math.min(0, extra), 128, RIM);
    for (let y = 84; y < y0; y++) g.drawImage(WI, 0, 83, 128, 1, 0, y + extra, 128, 1);
    const sk = SUBS[sub] && SUBS[sub].col && ENC_ART.subs[sub] ? sub : 'glassf', SI = encImg('subs', sk);
    g.drawImage(SI, 0, y0 - 2 + extra);
    return (BG[key] = cv);
  }
  g.fillStyle = hab === 'aqua' ? '#abcacb' : '#c2ceca'; g.fillRect(0,0,128,cv.height);
  if(!screen){
    const water=hab==='aqua';
    g.fillStyle=water?'#aac5c4':'#b7c4bc';g.fillRect(0,Math.floor(cv.height*.58),128,cv.height);
    g.fillStyle=water?'#98b7b8':'#aab9b0';g.fillRect(0,SUBY[hab]+extra-5,128,5);
    g.fillStyle=water?'#b9d4d0':'#ced8cb';
    for(let n=0;n<6;n++)g.fillRect(8+n*2,8+n*2,2,3);
    g.fillRect(18,7,2,2);g.fillRect(20,9,2,2);
  }
  if(screen && BGW[screen]) drawBackWall(g,screen,hab,extra);
  g.translate(0,extra);
  g.fillStyle = '#afbebb'; g.fillRect(0,SUBY[hab],128,96-SUBY[hab]);
  const y0 = SUBY[hab], S2 = SUBS[sub];
  if (!S2 && hab !== 'aqua'){ g.fillStyle = '#B8C8CC'; g.fillRect(0, y0, 128, 96 - y0); g.fillStyle = '#D8E6EA'; for (let x = 0; x < 128; x += 9) g.fillRect(x, y0 + 2, 5, 1); }
  else if (S2 && S2.col){
    drawBedding(g,sub,y0);
  }
  return (BG[key] = cv);
}
const TOPV = new Set(['tara', 'roach', 'dark', 'whip', 'centi', 'leafins']);
const GROUND = {desert:86, trop:84, forest:84, cage:88, aqua:66};

