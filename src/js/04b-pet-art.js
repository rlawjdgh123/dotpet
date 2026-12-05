// Sprite Studio art shares the original actors' ground and colony anchors.
/* 파이어업·다운: 대부분은 살짝, 할마헤라처럼 차이가 큰 종은 확 (업 = 진하고 선명, 다운 = 창백한 크림빛) */
const FIRE_K = {halma:1};
function fireArt(col, fire, id){
  const k = FIRE_K[id]; if (!k) return shade(col, -.06 * fire);
  const [r, g, b] = hex2rgb(col); if ((Math.max(r, g, b) + Math.min(r, g, b)) / 510 < .16) return col;   // 외곽선은 그대로
  return fire > 0 ? satur(shade(col, -.28 * k), .4 * k) : mix(satur(col, -.45 * k), '#EFE6D0', .5 * k);
}
/* 발 기준 바닥선: 꼬리 쪽(왼쪽)을 뺀 앞부분에서 가장 아래 칸을 발로 보고, 그만큼 그림을 내리긔 (값 = 앞부분이 시작하는 폭 비율) */
const FOOT_X = {satanic:.55, treegold:.68, treeblue:.68, treegreen:.68, treeblack:.68, veiled:.38, ackie:.62, chahoua:.4, emperor:.4};
const FOOT_C = new Map();
function footSink(id, w, h, px){
  const fr = FOOT_X[id]; if (!fr) return 0; const key = id + px; if (FOOT_C.has(key)) return FOOT_C.get(key);
  let x0 = w, x1 = -1; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (px.charCodeAt(y * w + x)){ if (x < x0) x0 = x; if (x > x1) x1 = x; }
  const xs = x0 + fr * (x1 - x0); let bot = 0; for (let y = 0; y < h; y++) for (let x = Math.ceil(xs); x <= x1; x++) if (px.charCodeAt(y * w + x)) bot = y;
  const v = Math.max(0, Math.min(10, h - 1 - bot)); FOOT_C.set(key, v); return v;
}
const OUTLINE = '#000000';
function referenceSprite(sp, morph, stage, frame, pose, extra, fire) {
  const atlas = referencePets[sp.id];
  if (!atlas || extra.rolled) return null;
  const NA = atlas.newArt && atlas.blk;   // 새 도트는 탈피·꼬리 끊김·뒤집힘도 같은 그림으로 처리하긔
  if (NA ? !['idle','sleep','shed','molt','curl'].includes(pose)
         : extra.glow || extra.cheek || (extra.noTail && sp.spr.k === 'liz') || !['idle','sleep'].includes(pose)) return null;
  const flip = NA && (pose === 'molt' || (pose === 'curl' && sp.handle === 'dead'));   // 탈피하는 거미·죽은 척은 배를 위로
  const beetle = sp.spr.k === 'beetle';
  if (beetle && stage === 2 && extra.female) return null;
  const form = atlas.forms[morph.n] || (morph === sp.morphs[0] && Object.values(atlas.forms)[0]);
  if (!form) return null;
  let action = extra.artAction || 'idle';
  if (beetle && stage < 2) action = stage === 0 ? 'larva' : 'pupa';
  else if (pose === 'sleep' || (pose === 'curl' && !flip)) action = 'sleep';
  else if (flip) action = 'idle';
  else if (action === 'idle' && frame % 4 === 3 && form.breathe) action = 'breathe';
  const frames = form[action] || (action === 'larva' || action === 'pupa' ? null : form.idle);
  if (!frames) return null;
  const seqI = atlas.seq && !['walk','idle','breathe','sleep'].includes(action) ? Math.min(frames.length - 1, Math.floor((frame % 48) / 48 * frames.length)) : frame % frames.length;   // 동작 시퀀스는 진행도대로
  const [width,height,encoded] = frames[seqI];
  if (atlas.blk){   // 정수 칸 수로만 키워서 그리긔: 어른 blk칸, 청소년은 한 칸 작게, 새끼는 절반(최소 1칸)
    const px = atob(encoded), B = beetle || stage === 2 ? atlas.blk : stage === 1 ? Math.max(1, atlas.blk - 1) : Math.max(1, Math.floor(atlas.blk / 2));
    if (sp.g === 'iso'){   // 등각류 군체: 한 마리는 16×12 칸에 1칸=반 픽셀로 작게 그리긔
      const R = 2, bb = new Buf(16 * R, 12 * R, R), left = Math.floor((bb.w - width) / 2), ground = 10 * R, pal = form.palette || atlas.palette;
      for (let y = 0; y < height; y++) for (let x = 0; x < width; x++){ const i = px.charCodeAt(y * width + x); if (i) bb.set(left + x, ground - height + y, !x || !y || x === width - 1 || y === height - 1 || !px.charCodeAt(y * width + x - 1) || !px.charCodeAt(y * width + x + 1) || !px.charCodeAt((y - 1) * width + x) || !px.charCodeAt((y + 1) * width + x) ? OUTLINE : pal[i]); }
      bb.referenceArt = true; return bb;
    }
    const sink = flip ? 0 : footSink(sp.id, width, height, px) * B;   // 꼬리가 발보다 아래로 늘어진 종은 발을 바닥에 맞추고 꼬리는 바닥재 위로 내리긔
    const R = 2, bb = new Buf(84 * R, (52 + (sink ? 10 : 0)) * R, R), w = width * B, h = height * B, left = Math.floor((bb.w - w) / 2), ground = (sp.spr.k === 'tara' ? 38 : 46) * R + sink;
    const pal0 = form.palette || atlas.palette;
    let colors = fire ? pal0.map(col => col && fireArt(col, fire, sp.id)) : pal0;
    const dark = col => { const [r, g, b] = hex2rgb(col); return (Math.max(r, g, b) + Math.min(r, g, b)) / 510 < .28; };
    if (pose === 'shed') colors = colors.map(col => col && !dark(col) ? mix(satur(col, -.25), '#EAE4D8', .32) : col);   // 탈피 중: 허옇고 뿌옇게
    if (pose === 'molt') colors = colors.map(col => col && !dark(col) ? satur(shade(col, .08), -.3) : col);
    if (extra.glow) colors = colors.map(col => col && (dark(col) ? '#1E8A4A' : mix(col, '#7CFF9A', .55)));
    let cut = 0;   // 꼬리 끊김: 왼쪽(꼬리 쪽) 가는 기둥을 잘라내고 짧은 꼬리만 남기긔
    if (extra.noTail && sp.spr.k === 'liz'){
      const cnt = []; for (let x = 0; x < width; x++){ let n = 0; for (let y = 0; y < height; y++) if (px.charCodeAt(y * width + x)) n++; cnt.push(n); }
      const M = Math.max(...cnt); cut = Math.max(0, cnt.findIndex(n => n >= Math.max(4, M * .45)) - 2);
    }
    let top = 0; if (flip) while (top < height - 1 && ![...Array(width).keys()].some(x => px.charCodeAt(top * width + x))) top++;   // 뒤집을 때 위쪽 빈칸만큼 내려서 바닥에 붙이긔
    const edge = (x, y) => x <= cut || y === 0 || x === width - 1 || y === height - 1 || !px.charCodeAt(y * width + x - 1) || !px.charCodeAt(y * width + x + 1) || !px.charCodeAt((y - 1) * width + x) || !px.charCodeAt((y + 1) * width + x);   // 가장자리 칸 = 외곽선 → 검정
    for (let y = 0; y < height; y++) for (let x = cut; x < width; x++){ const i = px.charCodeAt(y * width + x); if (i) bb.rect(left + x * B, ground - h + (flip ? height - 1 - y + top : y) * B, B, B, extra.glow ? colors[i] : edge(x, y) ? OUTLINE : colors[i]); }
    bb.referenceArt = true; return bb;
  }
  const pixels = atob(encoded), colony = sp.g === 'iso';
  const scale = beetle ? 1 : [.72,.87,1][stage];
  const w = Math.max(1,Math.round(width * scale)), h = Math.max(1,Math.round(height * scale * (pose === 'sleep' && !form.sleep && !beetle ? .88 : 1)));
  const R = atlas.res || 1;   // res:2 그림은 2배 버퍼에 그려서 2배 캔버스에서 1:1로 보이게
  const b = new Buf((colony ? 16 : 84) * R,(colony ? 12 : 52) * R, R);
  const left = Math.floor((b.w-w)/2), ground = (colony ? 10 : sp.spr.k === 'tara' ? 38 : 46) * R;
  const pal0 = form.palette || atlas.palette, colors = fire ? pal0.map(col => col && fireArt(col, fire, sp.id)) : pal0;
  for (let y=0;y<h;y++) for (let x=0;x<w;x++) {
    const i = pixels.charCodeAt(Math.floor(y*height/h)*width+Math.floor(x*width/w));
    if (i) b.set(left+x,ground-h+y,colors[i]);
  }
  b.referenceArt = true;
  return b;
}

// Keep species markings and eye pixels. Give bright planes a warm light and
// consolidate near-identical procedural shades into larger pixel clusters.
function finishPetPixels(b) {
  const tones = new Map();
  b.each((x,y,i,tag) => {
    if (tag === 5 || tag === 6 || tag === 9) return;
    if (tag === 8) { b.c[i] = '#39292b'; return; }
    const color = b.c[i];
    let mapped = tones.get(color);
    if (!mapped) {
      const [r,g,bl] = hex2rgb(color);
      const light = (r*3+g*6+bl)/10;
      const cluster = n => Math.max(0,Math.min(255,Math.round(n/16)*16));
      mapped = rgb2hex(cluster(r*1.04+7),cluster(g*.99+2),cluster(bl*.91+(light<80?8:1)));
      tones.set(color,mapped);
    }
    b.c[i] = mapped;
  });
  return b;
}
