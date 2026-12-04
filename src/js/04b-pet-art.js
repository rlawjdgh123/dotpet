// Sprite Studio art shares the original actors' ground and colony anchors.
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
  const [width,height,encoded] = frames[frame % frames.length];
  const pixels = atob(encoded), colony = sp.g === 'iso';
  const scale = beetle ? 1 : [.72,.87,1][stage];
  const w = Math.max(1,Math.round(width * scale)), h = Math.max(1,Math.round(height * scale * (pose === 'sleep' && !form.sleep && !beetle ? .88 : 1)));
  const R = atlas.res || 1;   // res:2 그림은 2배 버퍼에 그려서 2배 캔버스에서 1:1로 보이게
  const b = new Buf((colony ? 16 : 84) * R,(colony ? 12 : 52) * R, R);
  const left = Math.floor((b.w-w)/2), ground = (colony ? 10 : sp.spr.k === 'tara' ? 38 : 46) * R;
  const pal0 = form.palette || atlas.palette, colors = fire ? pal0.map(col => col && shade(col,-.06*fire)) : pal0;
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
