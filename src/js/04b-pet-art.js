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
  const frames = form[action] || form.idle;
  if (!frames) return null;
  const [width,height,encoded] = frames[frame % frames.length];
  const pixels = atob(encoded), colony = sp.g === 'iso';
  const scale = beetle ? 1 : [.72,.87,1][stage];
  const w = Math.max(1,Math.round(width * scale)), h = Math.max(1,Math.round(height * scale * (pose === 'sleep' && !form.sleep && !beetle ? .88 : 1)));
  const b = new Buf(colony ? 16 : 84,colony ? 12 : 52);
  const left = Math.floor((b.w-w)/2), ground = colony ? 10 : sp.spr.k === 'tara' ? 38 : 46;
  const colors = fire ? atlas.palette.map(col => col && shade(col,-.06*fire)) : atlas.palette;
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

// Merge isolated speckles only inside a single anatomical region. Eye,
// digit, contour and silhouette pixels never participate in the vote.
function tidyScalePixels(b){
  const source=b.c.slice(),width=b.w;
  b.each((x,y,i,tag)=>{
    if(tag!==1 && tag!==2 && tag!==3)return;
    const near=[i-width,i-1,i+1,i+width];
    if(near.some(j=>b.t[j]!==tag || source[j]===source[i]))return;
    for(const j of near){
      if(near.filter(n=>source[n]===source[j]).length>=3){b.c[i]=source[j];return;}
    }
  });
}
