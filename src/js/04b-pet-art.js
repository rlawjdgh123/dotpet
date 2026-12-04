// Sprite Studio art shares the original actors' ground and colony anchors.
/* 파이어업·다운: 대부분은 살짝, 할마헤라처럼 차이가 큰 종은 확 (업 = 진하고 선명, 다운 = 창백한 크림빛) */
const FIRE_K = {halma:1};
function fireArt(col, fire, id){
  const k = FIRE_K[id]; if (!k) return shade(col, -.06 * fire);
  const [r, g, b] = hex2rgb(col); if ((Math.max(r, g, b) + Math.min(r, g, b)) / 510 < .16) return col;   // 외곽선은 그대로
  return fire > 0 ? satur(shade(col, -.28 * k), .4 * k) : mix(satur(col, -.45 * k), '#EFE6D0', .5 * k);
}
function referenceSprite(sp, morph, stage, frame, pose, extra, fire) {
  const atlas = referencePets[sp.id];
  if (!atlas || extra.glow || extra.rolled || extra.cheek ||
      (extra.noTail && sp.spr.k === 'liz') || !['idle','sleep'].includes(pose)) return null;
  const beetle = sp.spr.k === 'beetle';
  if (beetle && stage === 2 && extra.female) return null;
  const form = atlas.forms[morph.n] || (morph === sp.morphs[0] && Object.values(atlas.forms)[0]);
  if (!form) return null;
  let action = extra.artAction || 'idle';
  if (beetle && stage < 2) action = stage === 0 ? 'larva' : 'pupa';
  else if (pose === 'sleep') action = 'sleep';
  else if (action === 'idle' && frame % 4 === 3 && form.breathe) action = 'breathe';
  const frames = form[action] || (action === 'larva' || action === 'pupa' ? null : form.idle);
  if (!frames) return null;
  const seqI = atlas.seq && !['walk','idle','breathe','sleep'].includes(action) ? Math.min(frames.length - 1, Math.floor((frame % 48) / 48 * frames.length)) : frame % frames.length;   // 동작 시퀀스는 진행도대로
  const [width,height,encoded] = frames[seqI];
  if (atlas.blk){   // 정수 칸 수로만 키워서 그리긔: 어른 blk칸, 청소년은 한 칸 작게, 새끼는 절반(최소 1칸)
    const px = atob(encoded), B = beetle || stage === 2 ? atlas.blk : stage === 1 ? Math.max(1, atlas.blk - 1) : Math.max(1, Math.floor(atlas.blk / 2));
    const R = 2, bb = new Buf(84 * R, 52 * R, R), w = width * B, h = height * B, left = Math.floor((bb.w - w) / 2), ground = (sp.spr.k === 'tara' ? 38 : 46) * R;
    const pal0 = form.palette || atlas.palette, colors = fire ? pal0.map(col => col && fireArt(col, fire, sp.id)) : pal0;
    for (let y = 0; y < height; y++) for (let x = 0; x < width; x++){ const i = px.charCodeAt(y * width + x); if (i) bb.rect(left + x * B, ground - h + y * B, B, B, colors[i]); }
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
