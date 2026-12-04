/* ===== 업적 보상: 쉬운 업적은 코인, 어려운 업적(200 이상)은 가게에서 절대 못 사는 한정판 =====
   한정 모프는 종의 morphs 끝에 붙고(뽑기 확률 0), 한정 가구·벽지·바닥은 받은 사람에게만 보이긔.
   ※ 종에 일반 모프를 새로 추가할 땐 이 파일보다 뒤(34번 이후)에서 push 해야 한정 모프 번호가 안 밀리긔 */
var LIM_MORPH = {
  crested_charcoal:{sp:'crested', n:'차콜 (한정)', c:{base:'#3C3C42', dark:'#1C1C20', light:'#6E6E78', belly:'#8A8A92', eye:'#C8C8D8', pat:'harle'}},
  leo_knight:{sp:'leo', n:'블랙 나이트 (한정)', c:{base:'#2A2622', dark:'#0E0C0A', light:'#4A443C', belly:'#3A3430', eye:'#1A1A1A'}},
  frogeye_aurora:{sp:'frogeye', n:'오로라 (한정)', c:{base:'#9ED8D0', dark:'#4A8AA8', light:'#E8F8F4', belly:'#FFFFFF', eye:'#8A6AD8'}},
  syrian_galaxy:{sp:'syrian', n:'은하수 (한정)', c:{base:'#3A3A6A', dark:'#1E1E3A', belly:'#E8E8FF'}},
  axo_copper:{sp:'axo', n:'코퍼 골드 (한정)', c:{base:'#D8904A', dark:'#A8602A', light:'#F8C88A', belly:'#FFE0B0', gill:'#FF6A3A'}},
  beardie_zero:{sp:'beardie', n:'제로 (전설 한정)', c:{base:'#F4F4F0', dark:'#C8C8C4', light:'#FFFFFF', belly:'#FFFFFF', eye:'#1A1A1A'}},
  crested_legend:{sp:'crested', n:'골든 레전드 (전설 한정)', c:{base:'#F0B820', dark:'#7A4808', light:'#FFF8C8', belly:'#FFE878', eye:'#FFFFFF', pat:'pin', shine:1}},
};
for (const [key, L] of Object.entries(LIM_MORPH)){ const sp = SPI[L.sp]; if (!sp) continue; const m = M(L.n, 0, Object.assign({}, sp.morphs[0].c, L.c)); m.lim = 1; m.limKey = key; sp.morphs.push(m); }
function limMorphIdx(key){ const L = LIM_MORPH[key], sp = L && SPI[L.sp]; return sp ? sp.morphs.findIndex(m => m.limKey === key) : -1; }
/* 한정 가구 */
Object.assign(FURN, {
  memwall:{n:'추억 사진 벽 (한정)', price:0, cf:8, lim:1, w:16, h:16, wall:1, d(g, x, y){ R(g, x - 16, y - 16, 32, 16, '#8A6A4A'); [[-14, -14, '#F2E8D8'], [-4, -15, '#F8F0E0'], [6, -13, '#F2E8D8'], [-10, -7, '#F8F0E0'], [2, -6, '#F2E8D8']].forEach(([a, b, c]) => { R(g, x + a, y + b, 8, 7, c); R(g, x + a + 1, y + b + 1, 6, 4, ['#7AB8D8', '#E8A070', '#8EC86A'][(a + 20) % 3]); }); }},
  plaque:{n:'단골 감사패 (한정)', price:0, cf:6, lim:1, w:9, h:12, wall:1, d(g, x, y){ R(g, x - 9, y - 12, 18, 12, '#5A3A22'); R(g, x - 7, y - 10, 14, 8, '#E8C84A'); R(g, x - 5, y - 8, 10, 1, '#8A6A1A'); R(g, x - 5, y - 6, 8, 1, '#8A6A1A'); R(g, x - 4, y - 4, 6, 1, '#8A6A1A'); }},
  goldsafe:{n:'황금 금고 (한정)', price:0, cf:8, lim:1, fl:1, w:10, h:14, d(g, x, y){ R(g, x - 10, y - 14, 20, 14, '#B88A1A'); R(g, x - 10, y - 14, 20, 2, '#F2D45A'); R(g, x - 8, y - 11, 16, 9, '#E8B830'); E(g, x, y - 7, 3, 3, '#7A5A10'); R(g, x - 1, y - 8, 2, 2, '#FFF0A0'); R(g, x - 9, y - 1, 3, 1, '#5A4010'); R(g, x + 6, y - 1, 3, 1, '#5A4010'); }},
  discusposter:{n:'디스커스 아트 포스터 (한정)', price:0, cf:6, lim:1, w:12, h:16, wall:1, d(g, x, y){ R(g, x - 12, y - 16, 24, 16, '#1A2A4A'); R(g, x - 11, y - 15, 22, 14, '#2A5A8A'); E(g, x, y - 8, 7, 6, '#E86A3A'); E(g, x, y - 8, 5, 4, '#F8A85A'); R(g, x - 4, y - 9, 8, 1, '#5AB8E8'); R(g, x + 5, y - 10, 1, 1, '#1A1A1A'); }},
  trophy:{n:'전설의 충공왕 트로피 (한정)', price:0, cf:10, lim:1, fl:1, w:8, h:20, d(g, x, y){ R(g, x - 7, y - 4, 14, 4, '#5A3A22'); R(g, x - 3, y - 9, 6, 5, '#C8A030'); R(g, x - 7, y - 20, 14, 11, '#E8B830'); R(g, x - 7, y - 20, 14, 2, '#FFF0A0'); R(g, x - 10, y - 18, 3, 6, '#C8A030'); R(g, x + 7, y - 18, 3, 6, '#C8A030'); R(g, x - 2, y - 16, 4, 4, '#7A3A1A'); }},
  goldtank:{n:'황금 디스커스 수조 (한정)', price:0, cf:10, lim:1, fl:1, w:16, h:20, d(g, x, y){ R(g, x - 16, y - 6, 32, 6, '#5A3A22'); R(g, x - 15, y - 20, 30, 14, '#C8A030'); R(g, x - 14, y - 19, 28, 12, '#5AB8E0'); E(g, x - 4, y - 13, 4, 3, '#F2C83A'); E(g, x + 6, y - 15, 3, 2.4, '#F2C83A'); R(g, x - 14, y - 9, 28, 2, '#D8C49A'); }},
});
/* 한정 벽지·바닥 */
Object.assign(WALLS, {
  starviv:{n:'별빛 비바리움 벽지 (한정)', price:0, lim:1, c:['#1E2A4A', '#2E3E6A']},
  ripple:{n:'물결 빛 벽지 (한정)', price:0, lim:1, c:['#2A6A8A', '#3A8AAA']},
});
Object.assign(FLOORS, {
  mossfl:{n:'이끼 정원 바닥 (한정)', price:0, lim:1, c:['#4E7A3A', '#3E6A2E']},
  glasstile:{n:'수족관 유리 타일 (한정)', price:0, lim:1, c:['#8ACBE0', '#6AB0C8']},
});
/* 어려운 업적 → 한정판 */
var ACH_LIM = {
  rare:{t:'morph', k:'crested_charcoal'}, scale:{t:'morph', k:'leo_knight'}, dex30:{t:'morph', k:'frogeye_aurora'}, hatch50:{t:'morph', k:'axo_copper'},
  bond5:{t:'morph', k:'syrian_galaxy'}, repMax:{t:'morph', k:'beardie_zero'}, dexAll:{t:'morph', k:'crested_legend'},
  old30:{t:'furn', k:'memwall'}, order10:{t:'furn', k:'plaque'}, rich:{t:'furn', k:'goldsafe'}, aqDiscus:{t:'furn', k:'discusposter'}, cupAll:{t:'furn', k:'trophy'}, aqDex:{t:'furn', k:'goldtank'},
  vivS:{t:'floor', k:'mossfl'}, aqGuppy:{t:'floor', k:'glasstile'}, room40:{t:'wall', k:'starviv'}, aqS:{t:'wall', k:'ripple'},
};
function limName(L){ return L.t === 'morph' ? `${SPI[LIM_MORPH[L.k].sp].n} 「${LIM_MORPH[L.k].n}」` : L.t === 'furn' ? FURN[L.k].n : L.t === 'wall' ? WALLS[L.k].n : FLOORS[L.k].n; }
function achStars(c){ const count = c >= 800 ? 4 : c >= 300 ? 3 : 2; return '<span role="img" aria-label="별 ' + count + '개">' + '<i class="ic ic-star rank-pixel" aria-hidden="true"></i>'.repeat(count) + '</span>'; }
function achRewardTag(k, c, got){ const L = ACH_LIM && ACH_LIM[k]; if (!L) return got ? '완료' : '+' + c; return `<span class="ach-lim">${achStars(c)} 한정</span>${got ? '' : `<small>${limName(L).replace(/ \((전설 )?한정\)/, '')}</small>`}`; }
function achReward(k, c){
  if (!ACH_LIM){ (S.achPend ||= []).push([k, c]); return '(보상은 곧 들어오긔)'; }
  const L = ACH_LIM[k]; if (!L){ addCoins(c, 'ach'); return `+${c}코인`; }
  const r = S.room; r.inv ||= {}; r.own ||= {walls:['cream'], floors:['wood']};
  if (L.t === 'morph'){ const D = LIM_MORPH[L.k], mi = limMorphIdx(L.k); if (mi >= 0) S.nursery.push({id:gid(), sp:D.sp, ready:true, label:'한정판 선물', gift:1, babies:[{morph:mi, sex:rnd() < .5 ? 'M' : 'F', limM:L.k}]}); }
  else if (L.t === 'furn') r.inv[L.k] = (r.inv[L.k] || 0) + 1;
  else { const arr = r.own[L.t + 's'] ||= []; if (!arr.includes(L.k)) arr.push(L.k); }
  setTimeout(() => { if ($('modal').hidden && !S.noGuide) modal(`<h2>🏆 한정판 획득!</h2><p style="font-size:18px;margin:6px 0"><b>${limName(L)}</b></p><p class="sub">가게에서는 절대 살 수 없는 업적 보상이긔. ${L.t === 'morph' ? '사육장의 「보관함」에서 데려오시긔 (빈 사육장 필요).' : L.t === 'furn' ? '방 꾸미기 「가구」 탭에 들어왔긔.' : `방 꾸미기 「${L.t === 'wall' ? '벽지' : '바닥'}」 탭에 들어왔긔.`}</p><button id="mClose" class="hi">좋긔!</button>`); }, 300);
  return `→ 한정판 「${limName(L)}」`;
}
/* 한정 모프 개체는 저장할 때 이름표(limM)를 달고, 불러올 때 이름으로 번호를 다시 맞추긔 (모프 목록이 바뀌어도 안전하게) */
S.pets.forEach(p => { if (p.limM){ const i = limMorphIdx(p.limM); if (i >= 0) p.morph = i; } });
const _saveLim = save;
save = function(){ S.pets.forEach(p => { const m = SPI[p.sp] && SPI[p.sp].morphs[p.morph]; if (m && m.lim) p.limM = m.limKey; }); return _saveLim.apply(this, arguments); };

/* 불러오는 중에 달성된 업적 보상은 여기서 지급 */
if (S.achPend && S.achPend.length){ const P = S.achPend; S.achPend = []; P.forEach(([k, c]) => achReward(k, c)); }
