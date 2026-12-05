/* ================= 모프 유전 (고증판) =================
   (이 파일은 저장 불러오기(07)보다 앞에 있어야 하긔: 새로 생긴 유전 모프를 불러오기 직후 바로 다시 만들어야 해서)
   개체마다 유전자형(gt)을 가지긔: gt.g = {유전자: 0·1·2}(가진 개수), gt.q = {다인자 형질: 0~100}.
   - rec(열성): 2개일 때만 보이고, 1개면 het(겉으론 노멀)
   - inc(불완전 우성·공우성): 1개면 보이고, 2개면 슈퍼 (lethal이면 2개는 부화 못 함)
   - dom(우성): 1개 이상이면 보임
   - poly(다인자·라인브리딩): 부모 평균 ± 흔들림. 좋은 개체끼리 붙이면 점점 진해지긔
   겉모습 색은 종 기본색에 유전자마다 색 규칙(op)을 차례로 얹어서 만들긔(그림은 그대로, 색만 바뀜).
   이름은 콤보 이름(랩터·스노우 등)을 먼저 찾고, 남은 유전자 이름을 앞에 붙이긔. */
const GEN = {
  leo:{
    genes:{
      mack:{n:'마크 스노우', t:'inc', sup:'슈퍼 스노우', op:'snow', v:1.6, v2:2.6, f:.12, het:0},
      wy:{n:'화이트&옐로우', t:'dom', op:'wy', v:1.5, f:.05},
      enigma:{n:'에니그마', t:'dom', op:'enigma', v:1.6, f:.04},
      tremper:{n:'트렘퍼 알비노', t:'rec', op:'tremper', v:1.6, f:.1, het:.12},
      bell:{n:'벨 알비노', t:'rec', op:'bell', v:1.8, f:.04, het:.06},
      rainwater:{n:'레인워터 알비노', t:'rec', op:'rainwater', v:1.8, f:.03, het:.05},
      eclipse:{n:'이클립스', t:'rec', op:'eclipse', v:1.7, f:.05, het:.1},
      blizzard:{n:'블리자드', t:'rec', op:'blizzard', v:1.9, f:.05, het:.08},
      murphy:{n:'머피 패턴리스', t:'rec', op:'murphy', v:1.8, f:.04, het:.08},
    },
    poly:{
      tang:{n:'탠저린', at:62, op:'tang', v:1.5, base:[0, 45], shop:.25},
      mel:{n:'블랙나이트', at:88, op:'mel', v:6, base:[0, 30], shop:.02, line:1, full:1},
    },
    combos:[
      {need:{tremper:2, eclipse:2, blizzard:2}, n:'다이아블로 블랑코', v:1.5},
      {need:{mack:1, tremper:2, eclipse:2, murphy:2}, n:'스노우플레이크', v:1.4},
      {need:{enigma:1, mack:1, tremper:2, eclipse:2}, n:'드림시클', v:1.4},
      {need:{bell:2, blizzard:2, eclipse:2}, n:'화이트 나이트', v:1.4},
      {need:{enigma:1, mack:1, eclipse:2}, n:'블랙홀', v:1.3},
      {need:{enigma:1, tremper:2, eclipse:2}, n:'노바', v:1.3},
      {need:{tremper:2, eclipse:2, murphy:2}, n:'엠버', v:1.3},
      {need:{rainwater:2, eclipse:2, murphy:2}, n:'사이클론', v:1.3},
      {need:{mack:2, eclipse:2}, n:'토탈 이클립스', v:1.3},
      {need:{tremper:2, eclipse:2}, n:'랩터', v:1.3},
      {need:{bell:2, eclipse:2}, n:'레이더', v:1.3},
      {need:{rainwater:2, eclipse:2}, n:'타이푼', v:1.3},
      {need:{enigma:1, eclipse:2}, n:'비(BEE)', v:1.2},
      {need:{tremper:2, blizzard:2}, n:'블레이징 블리자드', v:1.2},
      {need:{bell:2, blizzard:2}, n:'벨 블레이징 블리자드', v:1.2},
      {need:{mack:1, tang:1}, n:'크림시클', v:1.2},
    ],
  },
  crested:{
    genes:{
      lilly:{n:'릴리화이트', t:'inc', lethal:1, op:'lilly', v:4, f:.06},
      capp:{n:'카푸치노', t:'inc', sup:'슈퍼 카푸치노', op:'capp', v:3.2, v2:4.5, f:.05},
      sable:{n:'세이블', t:'inc', sup:'슈퍼 세이블', op:'sable', v:3, v2:4.2, f:.04},
      axan:{n:'아잔틱', t:'rec', op:'anery', v:3.5, f:.02, het:.06},
    },
    poly:{
      harle:{n:'할리퀸', at:60, hi:88, hiN:'익스트림 할리퀸', op:'harle', v:1.8, v2:2.6, base:[5, 70], shop:.3},
      pin:{n:'핀스트라이프', at:66, op:'pin', v:1.9, base:[0, 60], shop:.18},
      dalma:{n:'달마시안', at:70, hi:92, hiN:'슈퍼 달마시안', op:'dalma', v:1.6, v2:2.4, base:[0, 65], shop:.22},
    },
    combos:[
      {need:{capp:1, sable:1}, n:'루왁', v:1.3},
      {need:{capp:1, lilly:1}, n:'프라푸치노', v:1.3},
      {need:{harle:1, pin:1}, n:'할리퀸 핀스트라이프', v:1.4},
    ],
  },
  fattail:{
    genes:{
      stripe:{n:'스트라이프', t:'dom', op:'ftStripe', v:1.4, f:.15},
      whiteout:{n:'화이트아웃', t:'dom', op:'whiteout', v:2, f:.08},
      amel:{n:'알비노', t:'rec', op:'amel', v:1.8, f:.08, het:.12},
      caramel:{n:'캐러멜 알비노', t:'rec', op:'caramel', v:2, f:.04, het:.06},
      oreo:{n:'오레오', t:'rec', op:'anery', v:2, f:.06, het:.1},
      pless:{n:'패턴리스', t:'rec', op:'ftPless', v:2.2, f:.03, het:.08},
      ghost:{n:'고스트', t:'rec', op:'ghost', v:2, f:.03, het:.06},
      zulu:{n:'줄루', t:'rec', op:'zulu', v:2.2, f:.02, het:.05},
    },
    poly:{},
    combos:[],
  },
  ballpy:{
    genes:{
      pastel:{n:'파스텔', t:'inc', sup:'슈퍼 파스텔', op:'pastel', v:1.3, v2:2, f:.2},
      mojave:{n:'모하비', t:'inc', sup:'블루아이 루시스틱', op:'mojave', op2:'bel', v:1.4, v2:5, f:.1},
      lesser:{n:'레서', t:'inc', sup:'블루아이 루시스틱', op:'lesser', op2:'bel', v:1.4, v2:5, f:.1},
      banana:{n:'바나나', t:'inc', sup:'슈퍼 바나나', op:'banana', v:1.6, v2:3, f:.1},
      yb:{n:'옐로벨리', t:'inc', sup:'아이보리', op:'yb', op2:'ivory', v:1.3, v2:2.5, f:.1},
      fire:{n:'파이어', t:'inc', sup:'블랙아이 루시스틱', op:'fire', op2:'blkleu', v:1.3, v2:4, f:.08},
      enchi:{n:'엔치', t:'inc', sup:'슈퍼 엔치', op:'enchi', v:1.4, v2:2.2, f:.08},
      cinnamon:{n:'시나몬', t:'inc', sup:'슈퍼 시나몬', op:'cinnamon', op2:'supercin', v:1.3, v2:2.4, f:.08},
      spider:{n:'스파이더', t:'dom', op:'spider', v:1.3, f:.12},
      pin:{n:'핀스트라이프', t:'dom', op:'bpPin', v:1.3, f:.08},
      albino:{n:'알비노', t:'rec', op:'bpAlb', v:2.2, f:.05, het:.12},
      pied:{n:'파이볼드', t:'rec', op:'pied', v:3, f:.04, het:.1},
      clown:{n:'클라운', t:'rec', op:'clown', v:2.8, f:.03, het:.08},
      axan:{n:'아잔틱', t:'rec', op:'anery', v:2.2, f:.03, het:.08},
    },
    poly:{},
    combos:[
      {need:{mojave:1, lesser:1}, n:'블루아이 루시스틱', v:1, op:'bel'},
      {need:{pastel:2, spider:1}, n:'킬러비', v:1.3},
      {need:{pastel:1, spider:1}, n:'범블비', v:1.2},
      {need:{albino:2, axan:2}, n:'스노우', v:1.3},
    ],
  },
  corn:{
    genes:{
      amel:{n:'아멜', t:'rec', op:'amel', v:1.5, f:.18, het:.2},
      anery:{n:'앤어리', t:'rec', op:'anery', v:1.5, f:.12, het:.18},
      hypo:{n:'하이포', t:'rec', op:'hypo', v:1.5, f:.06, het:.12},
      charcoal:{n:'차콜', t:'rec', op:'charcoal', v:1.7, f:.04, het:.08},
      caramel:{n:'캐러멜', t:'rec', op:'caramel', v:1.6, f:.04, het:.08},
      lavender:{n:'라벤더', t:'rec', op:'lavender', v:1.9, f:.03, het:.08},
      diffused:{n:'디퓨즈드', t:'rec', op:'diffused', v:1.7, f:.03, het:.06},
      motley:{n:'모틀리', t:'rec', op:'motley', v:1.5, f:.05, het:.1},
      tessera:{n:'테세라', t:'dom', op:'tessera', v:1.8, f:.04},
      stripe:{n:'스트라이프', t:'rec', op:'cnStripe', v:1.5, f:.05, het:.1},
    },
    poly:{},
    combos:[
      {need:{amel:2, anery:2, diffused:2}, n:'애벌랜치', v:1.4},
      {need:{amel:2, anery:2}, n:'스노우', v:1.2},
      {need:{amel:2, caramel:2}, n:'버터', v:1.2},
      {need:{amel:2, charcoal:2}, n:'블리자드', v:1.3},
      {need:{amel:2, lavender:2}, n:'오팔', v:1.3},
      {need:{amel:2, diffused:2}, n:'파이어', v:1.3},
      {need:{anery:2, hypo:2}, n:'고스트', v:1.2},
      {need:{anery:2, diffused:2}, n:'그라나이트', v:1.2},
      {need:{caramel:2, hypo:2}, n:'앰버', v:1.2},
      {need:{charcoal:2, hypo:2}, n:'팬텀', v:1.2},
    ],
  },
  hognose:{
    genes:{
      conda:{n:'아나콘다', t:'inc', sup:'슈퍼콘다', op:'conda', op2:'superconda', v:1.5, v2:2.6, f:.18},
      arctic:{n:'아크틱', t:'inc', sup:'슈퍼 아크틱', op:'arctic', op2:'superarctic', v:1.5, v2:2.6, f:.1},
      albino:{n:'알비노', t:'rec', op:'amel', v:1.6, f:.12, het:.2},
      axan:{n:'아잔틱', t:'rec', op:'anery', v:1.7, f:.06, het:.15},
      toffee:{n:'토피벨리', t:'rec', op:'toffee', v:1.8, f:.04, het:.1},
      lavender:{n:'라벤더', t:'rec', op:'lavender', v:2.2, f:.03, het:.08},
    },
    poly:{},
    combos:[
      {need:{albino:2, axan:2}, n:'스노우', v:1.3},
      {need:{axan:2, toffee:2}, n:'톡식', v:1.3},
      {need:{axan:2, lavender:2}, n:'머큐리', v:1.3},
    ],
  },
};
/* 예전 저장의 모프 이름 → 유전자형 (예전 기록을 그대로 살리긔) */
const GEN_LEGACY = {
  leo:{'노멀':{}, '탠저린':{q:{tang:78}}, '마크 스노우':{g:{mack:1}}, '블리자드':{g:{blizzard:2}}, '블랙나이트':{q:{mel:95}}, '슈퍼 스노우':{g:{mack:2}}, '크림시클':{g:{mack:1}, q:{tang:78}}},
  crested:{'노멀':{}, '할리퀸':{q:{harle:75}}, '달마시안':{q:{dalma:80}}, '핀스트라이프':{q:{pin:75}}, '릴리화이트':{g:{lilly:1}}, '할리퀸 핀스트라이프':{q:{harle:75, pin:75}}},
  fattail:{'노멀 밴드':{}, '스트라이프':{g:{stripe:1}}, '화이트아웃':{g:{whiteout:1}}, '오레오':{g:{oreo:2}}},
  ballpy:{'노멀':{}, '파스텔':{g:{pastel:1}}, '바나나':{g:{banana:1}}, '파이볼드':{g:{pied:2}}},
  corn:{'노멀':{}, '아멜':{g:{amel:2}}, '앤어리':{g:{anery:2}}, '스노우':{g:{amel:2, anery:2}}},
  hognose:{'노멀':{}, '아나콘다':{g:{conda:1}}, '알비노':{g:{albino:2}}},
};

/* ---------- 색 규칙 ---------- */
function gHsl(h){ let [r, g, b] = hex2rgb(h).map(v => v / 255); const M = Math.max(r, g, b), m = Math.min(r, g, b), l = (M + m) / 2; if (M === m) return [0, 0, l];
  const d = M - m, s = l > .5 ? d / (2 - M - m) : d / (M + m); const hh = M === r ? (g - b) / d + (g < b ? 6 : 0) : M === g ? (b - r) / d + 2 : (r - g) / d + 4; return [hh / 6, s, l]; }
function gHex(h, s, l){ const f = n => { const k = (n + h * 12) % 12, a = s * Math.min(l, 1 - l); return l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)); }; return rgb2hex(f(0) * 255, f(8) * 255, f(4) * 255); }
const gGrey = h => { const [, , l] = gHsl(h); return gHex(0, 0, l); };
const gSat = (h, k) => { const [a, s, l] = gHsl(h); return gHex(a, Math.max(0, Math.min(1, s * k)), l); };
const GEN_OPS = {
  snow:c => ({...c, base:mix(gSat(c.base, .35), '#F0ECDC', .55), light:mix(c.light, '#FFFFFF', .5), belly:'#F6F4EE'}),
  supersnow:c => ({...c, base:'#EEEDE6', light:'#FFFFFF', belly:'#FFFFFF', dark:'#262422'}),
  wy:c => ({...c, base:mix(c.base, '#F4E6A8', .4), dark:mix(c.dark, c.base, .35), belly:'#FFFFFF', spot:'#5A4634', patch:'#FFF8E8'}),
  enigma:c => ({...c, dark:mix(c.dark, c.base, .55), light:mix(c.light, '#FFFFFF', .3), spot:'#8A7458', pp:(c.pp || []).concat([{k:'speck', col:'#2A2018', d:110, seed:3, from:.05, to:.95}])}),
  tremper:c => ({...c, base:mix(c.base, '#F2C27A', .45), dark:mix(c.dark, '#C8763A', .8), spot:'#9A643A', eye:'#E8506A'}),
  bell:c => ({...c, base:mix(c.base, '#F2C8A0', .5), dark:mix(c.dark, '#A8687A', .8), spot:'#A0687E', eye:'#F07A9A'}),
  rainwater:c => ({...c, base:mix(c.base, '#F6E2B8', .6), dark:mix(c.dark, '#D8A07A', .8), spot:'#C89C78', eye:'#E8506A'}),
  bpAlb:c => ({...c, base:'#F6E7B0', dark:'#F2C24A', light:'#FFFBEA', belly:'#FFFFFF', spot:'#F0B830', eye:'#E8506A'}),   // 볼파이톤 알비노: 하얀 바탕 + 샛노란 무늬
  amel:c => ({...c, base:mix(c.base, '#F2B07A', .5), dark:mix(c.dark, '#E86A3A', .8), light:mix(c.light, '#FFFFFF', .6), spot:'#E0603A', eye:'#E8506A'}),
  eclipse:c => ({...c, dark:mix(c.dark, c.base, .2), base:shade(c.base, -.08), eye:'#101010', dots:c.spot || '#1A1410'}),
  blizzard:c => ({...c, base:'#D8D2C6', dark:'#B8B0A4', light:'#EEEAE2', belly:'#F4F2EE', spot:'#C4BCB0'}),
  murphy:c => ({...c, dark:mix(c.dark, c.base, .78), light:mix(c.light, c.base, .3), spot:shade(c.base, -.12)}),
  tang:(c, t) => ({...c, base:mix(c.base, '#F0842A', .65 * t), light:mix(c.light, '#F8C060', .5 * t)}),
  mel:(c, t) => t >= .95 ? {...c, base:'#161412', dark:'#0A0908', light:'#2A2723', belly:'#221F1C', spot:'#0E0D0C', deep:1} : ({...c, base:mix(c.base, '#24201C', .9 * t), dark:mix(c.dark, '#0E0C0A', t), light:mix(c.light, '#3A3430', .85 * t), belly:mix(c.belly, '#3A3430', .7 * t)}),
  lilly:c => ({...c, light:'#FFFFFF', belly:'#FFFFFF'}),
  capp:c => ({...c, base:mix(c.base, '#4A3424', .55), dark:mix(c.dark, '#1E140C', .5), light:mix(c.light, '#E8D8C0', .3)}),
  supercapp:c => ({...c, base:'#2E2018', dark:'#140C08', light:'#C8B49A', belly:'#D8C8B0'}),
  sable:c => ({...c, base:mix(c.base, '#3A3834', .55), dark:mix(c.dark, '#141210', .5), light:mix(c.light, '#F2F0EA', .4)}),
  supersable:c => ({...c, base:'#26241F', dark:'#100E0C', light:'#F4F2EC', belly:'#E8E4DC'}),
  anery:c => ({...c, base:gGrey(c.base), dark:gGrey(c.dark), light:gGrey(c.light), belly:gGrey(c.belly), eye:gGrey(c.eye || c.dark), spot:c.spot && gGrey(c.spot), dots:c.dots && gGrey(c.dots), patch:c.patch && gGrey(c.patch)}),
  harle:(c, t) => ({...c, light:mix(c.light, '#F4E0B4', .55 * t), belly:mix(c.belly, '#F4E2BC', .4 * t)}),
  pin:(c, t) => ({...c, light:mix(c.light, '#FFF0CE', .5 * t)}),
  dalma:(c, t) => ({...c, dark:mix(c.dark, '#141010', .4 * t)}),
  ftPless:c => ({...c, dark:c.base, spot:c.base, light:mix(c.light, c.base, .5), dots:null}),
  ftStripe:c => ({...c, pp:(c.pp || []).concat([{k:'dorsal', col:'#F6EAD8', w:2, from:.05, to:.9}])}),
  whiteout:c => ({...c, base:mix(c.base, '#F0E6D8', .55), dark:mix(c.dark, '#A8907A', .45)}),
  caramel:c => ({...c, base:mix(c.base, '#D0A848', .55), dark:mix(c.dark, '#8A6A24', .6)}),
  ghost:c => ({...c, base:mix(c.base, '#D8CCB8', .5), dark:mix(c.dark, c.base, .5), spot:'#B8A890'}),
  zulu:c => ({...c, dark:mix(c.dark, '#3A2A1E', .3), pp:(c.pp || []).concat([{k:'dorsal', col:'#F2E8D8', w:1, from:.1, to:.7}, {k:'flank', col:'#3A2A1E', w:1, from:.1, to:.8}])}),
  pastel:c => ({...c, base:mix(c.base, '#D8A83A', .35), light:mix(c.light, '#F6E05A', .4), dark:mix(c.dark, c.base, .2)}),
  superpastel:c => ({...c, base:mix(c.base, '#E8C04A', .6), light:'#FAEC8A', dark:mix(c.dark, c.base, .4)}),
  mojave:c => ({...c, base:mix(c.base, '#3A2E26', .35), light:mix(c.light, '#E8D8B0', .5)}),
  lesser:c => ({...c, base:mix(c.base, '#8A6A4A', .4), light:mix(c.light, '#F0E2C0', .5), dark:mix(c.dark, c.base, .25)}),
  bel:c => ({...c, base:'#F4F4F0', dark:'#E6E6E0', light:'#FFFFFF', belly:'#FFFFFF', eye:'#4A8AE8'}),
  banana:c => ({...c, base:'#E8C8A0', dark:'#C88A4A', light:'#F6E8A0', belly:'#FFF6E0'}),
  superbanana:c => ({...c, base:'#F2DCB8', dark:'#E0B07A', light:'#FAF0C0', belly:'#FFFAEE'}),
  yb:c => ({...c, belly:'#FFFDF6', light:mix(c.light, '#F0E0B0', .3)}),
  ivory:c => ({...c, base:'#F2EAC8', dark:'#E0D2A0', light:'#FFFBEA', belly:'#FFFFFF'}),
  fire:c => ({...c, base:mix(c.base, '#B88A4A', .4), dark:mix(c.dark, c.base, .25), light:mix(c.light, '#F6E8B0', .4)}),
  blkleu:c => ({...c, base:'#F6F2E6', dark:'#E8E0CC', light:'#FFFFFF', belly:'#FFFFFF', eye:'#101010'}),
  enchi:c => ({...c, base:mix(c.base, '#C8742A', .4), light:mix(c.light, '#F0B860', .3)}),
  cinnamon:c => ({...c, base:mix(c.base, '#5A3020', .5), light:mix(c.light, '#C08A5A', .3)}),
  supercin:c => ({...c, base:'#2A1A12', dark:'#160E0A', light:'#4A3424', belly:'#6A5040'}),
  spider:c => ({...c, dark:shade(c.dark, -.3), light:mix(c.light, '#F2E2B0', .4), base:mix(c.base, c.light, .25), dots:'#1A120C'}),
  bpPin:c => ({...c, dark:mix(c.dark, c.base, .45), light:mix(c.light, '#E8D09A', .3)}),
  pied:c => ({...c, belly:'#FFFFFF', light:'#FFFFFF', pp:(c.pp || []).concat([{k:'blob', col:'#F6F4EE', cell:4, d:55, seed:5, from:.02, to:.72}])}),
  clown:c => ({...c, base:mix(c.base, '#C8964A', .5), dark:mix(c.dark, '#4A2A14', .3), light:mix(c.light, '#F0D8A0', .3), spot:mix(c.base, '#C8964A', .6), pp:(c.pp || []).concat([{k:'dorsal', col:'#3A2414', w:1, from:.1, to:.9}])}),
  hypo:c => ({...c, dark:mix(c.dark, c.base, .45), base:shade(c.base, .12), spot:'#7A5232'}),
  charcoal:c => ({...gSatAll(c, .25), base:shade(gSat(c.base, .25), -.1)}),
  lavender:c => ({...c, base:mix(c.base, '#C8A8C8', .6), dark:mix(c.dark, '#8A6A8A', .6), light:mix(c.light, '#F0E0F0', .4)}),
  diffused:c => ({...c, belly:mix(c.belly, c.base, .7), light:mix(c.light, c.base, .55)}),
  motley:c => ({...c, dark:mix(c.dark, c.base, .35), belly:mix(c.belly, '#FFFFFF', .4), spot:shade(c.base, -.2)}),
  cnStripe:c => ({...c}),
  tessera:c => ({...c, light:mix(c.light, '#F8E8C8', .5), dark:shade(c.dark, -.15), dots:'#F8E8C8'}),
  conda:c => ({...c, dark:mix(c.dark, c.base, .3), base:shade(c.base, .06), spot:shade(c.base, -.35)}),
  superconda:c => ({...c, dark:mix(c.dark, c.base, .75), light:mix(c.light, c.base, .4), spot:shade(c.base, -.1)}),
  arctic:c => ({...c, base:mix(gSat(c.base, .5), '#D8D4CC', .35), dark:shade(c.dark, -.3)}),
  superarctic:c => ({...c, base:'#E8E6E0', dark:'#1A1816', light:'#FFFFFF'}),
  toffee:c => ({...c, belly:'#B07A4A', base:mix(c.base, '#C89A6A', .35), dark:mix(c.dark, '#8A5A3A', .4)}),
};
function gSatAll(c, k){ return {...c, base:gSat(c.base, k), dark:gSat(c.dark, k), light:gSat(c.light, k), belly:gSat(c.belly, k)}; }

/* ---------- 겉모습(이름·색·값) ---------- */
function genLevel(D, gt, k){ const G = D.genes[k]; if (G){ const n = (gt.g || {})[k] || 0; return G.t === 'rec' ? (n === 2 ? 2 : 0) : G.t === 'dom' ? (n ? 1 : 0) : n; }
  const P = D.poly[k]; if (P){ const q = (gt.q || {})[k] || 0; return q >= (P.hi || 999) ? 2 : q >= P.at ? 1 : 0; } return 0; }
function genPheno(id, gt){
  const D = GEN[id], sp = SPI[id]; if (!D || !sp) return null; gt = gt || {};
  const vis = {}; Object.keys(D.genes).concat(Object.keys(D.poly)).forEach(k => { const L = genLevel(D, gt, k); if (L) vis[k] = L; });
  const used = new Set(), names = [], combosHit = []; let mult = 1;
  // 큰 콤보부터 (겹치지 않게)
  D.combos.slice().sort((a, b) => Object.keys(b.need).length - Object.keys(a.need).length).forEach(C => {
    const ks = Object.keys(C.need); if (ks.some(k => used.has(k) || (vis[k] || 0) < C.need[k])) return;
    if (ks.some(k => D.genes[k] && D.genes[k].t === 'inc' && C.need[k] === 1 && vis[k] === 2 && !(id === 'ballpy' && C.op === 'bel'))) return;   // 슈퍼는 슈퍼 이름으로
    ks.forEach(k => used.add(k)); combosHit.push(C); mult *= C.v || 1;
  });
  const order = Object.keys(D.genes).concat(Object.keys(D.poly));
  order.forEach(k => { if (!vis[k] || used.has(k)) return; const G = D.genes[k] || D.poly[k];
    names.push(vis[k] === 2 && (G.sup || G.hiN) ? (G.sup || G.hiN) : G.n); mult *= vis[k] === 2 && G.v2 ? G.v2 : G.v; });
  combosHit.forEach(C => { names.push(C.n); Object.keys(C.need).forEach(k => { const G = D.genes[k] || D.poly[k]; mult *= vis[k] === 2 && G.v2 ? G.v2 : G.v; }); });
  // 색: 종 기본색 → 유전자 규칙
  let c = Object.assign({}, sp.morphs[0].c);
  const apply = (op, t) => { if (GEN_OPS[op]) c = GEN_OPS[op](c, t); };
  order.forEach(k => { const L = vis[k]; if (!L) return; const G = D.genes[k];
    if (G){ if (L === 2 && G.t === 'inc'){ const s = G.op2 || 'super' + G.op; if (GEN_OPS[s]) apply(s, 1); else { apply(G.op, 1); apply(G.op, 1); } } else apply(G.op, 1); }
    else { const P = D.poly[k], q = gt.q[k]; apply(P.op, P.full ? 1 : Math.min(1, .55 + (q - P.at) / 60)); } });
  combosHit.forEach(C => { if (C.op) apply(C.op, 1); });
  // 다인자는 기준 미만이어도 조금씩 색에 묻어나긔
  Object.entries(D.poly).forEach(([k, P]) => { const q = (gt.q || {})[k] || 0; if (!vis[k] && q > 30) apply(P.op, (q - 30) / (P.at - 30) * .35); });
  if (id === 'crested') c.src = vis.lilly ? 'lilly' : vis.harle ? 'harle' : vis.pin ? 'pin' : vis.dalma ? 'dalma' : 'normal';   // 크레 무늬는 PixelLab 무늬 틀
  else {   // 다른 종도 무늬가 바뀌는 모프는 PixelLab 무늬 틀을 쓰고, 규칙 무늬는 빼긔
    const SRC = {ballpy:['pied', 'clown', 'spider', 'pin'], corn:['stripe', 'motley'], hognose:['conda'], fattail:['stripe'], leo:['enigma']}[id] || [];
    const k = SRC.find(g => vis[g]); const A = typeof NEW_ART !== 'undefined' && NEW_ART[id];
    if (k && A && A.srcs && A.srcs[k]){ c.src = k; delete c.pp; delete c.dots; delete c.patch; if (Object.keys(vis).every(g => SRC.includes(g)) && !combosHit.some(C => C.op)) c.raw = 1; }   // 무늬 유전자만 있으면 틀 그림 색 그대로
  }
  const hets = Object.entries(D.genes).filter(([k, G]) => G.t === 'rec' && (gt.g || {})[k] === 1).map(([k, G]) => G.n);
  const name = names.length ? names.join(' ') : (sp.morphs[0].n);
  mult = Math.pow(mult, .75);   // 유전자가 많이 붙을수록 값이 곱으로 폭주하지 않게 살짝 눌러주긔
  return {name, c, mult:Math.round(Math.min(12, mult) * 100) / 100, hets, vis};
}
function genHetLabel(id, gt){ const P = genPheno(id, gt); return P && P.hets.length ? 'het ' + P.hets.join('·') : ''; }

/* ---------- 유전자형 만들기 ---------- */
function genBlank(){ return {g:{}, q:{}}; }
function genFromLegacy(id, morphName){
  const D = GEN[id], L = (GEN_LEGACY[id] || {})[morphName]; if (!D) return null;
  const gt = genBlank(); if (L){ Object.assign(gt.g, L.g || {}); Object.assign(gt.q, L.q || {}); }
  Object.entries(D.poly).forEach(([k, P]) => { if (gt.q[k] == null) gt.q[k] = Math.round(P.base[0] + (P.base[1] - P.base[0]) * .4); });
  return gt;
}
/* mode: 'shop'(가게 입고: 가끔 모프, 몰래 het) · 'mystery'(미확인 해츨링: 겉은 노멀, het 확률 높음) · 'wild'(채집: 노멀) */
function genRandom(id, mode = 'shop', R = Math.random){
  const D = GEN[id]; if (!D) return null; const gt = genBlank();
  const vis = mode === 'shop', hetK = mode === 'mystery' ? 2.2 : mode === 'shop' ? 1 : .3;
  Object.entries(D.genes).forEach(([k, G]) => {
    if (vis && R() < G.f){ gt.g[k] = G.t === 'rec' ? 2 : G.t === 'inc' && !G.lethal && R() < .15 ? 2 : 1; }
    else if (G.t === 'rec' && R() < (G.het || 0) * hetK) gt.g[k] = 1;
  });
  Object.entries(D.poly).forEach(([k, P]) => {
    let q = P.base[0] + R() * (P.base[1] - P.base[0]);
    if (vis && R() < P.shop) q = P.at + R() * ((P.hi || 100) - P.at + 6);
    if (P.line && vis && R() > P.shop) q = Math.min(q, P.at - 30);   // 라인브리딩 형질(블랙나이트)은 가게엔 거의 없긔
    gt.q[k] = Math.round(Math.min(100, q));
  });
  if (mode === 'mystery') Object.keys(gt.g).forEach(k => { if (genLevel(D, gt, k)) delete gt.g[k]; });
  return gt;
}
/* 메이팅: 부모 둘의 유전자형으로 새끼 하나. 치사 조합이면 null */
function genBreed(id, a, b, R = Math.random){
  const D = GEN[id]; if (!D) return null; const gt = genBlank();
  const pass = n => n === 2 ? 1 : n === 1 ? (R() < .5 ? 1 : 0) : 0;
  for (const k of Object.keys(D.genes)){ const n = pass((a.g || {})[k] || 0) + pass((b.g || {})[k] || 0); if (n){ if (n === 2 && D.genes[k].lethal) return null; gt.g[k] = n; } }
  for (const [k, P] of Object.entries(D.poly)){ const m = (((a.q || {})[k] || 0) + ((b.q || {})[k] || 0)) / 2, sd = 9;
    const gauss = (R() + R() + R() - 1.5) / .5;   // 대충 정규분포
    gt.q[k] = Math.round(Math.max(0, Math.min(100, m + gauss * sd + (m > 60 ? 2 : 0)))); }
  return gt;
}
/* 새끼 예상: 겉모습 이름별 확률 (+ het 확률). 단일 유전자는 정확히, 다인자는 평균으로 */
function genOdds(id, a, b, N = 1600){
  const D = GEN[id]; if (!D) return [];
  let seed = 7; const R = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const out = {}; let dead = 0;
  for (let i = 0; i < N; i++){ const c = genBreed(id, a, b, R); if (!c){ dead++; continue; } const nm = genPheno(id, c).name; out[nm] = (out[nm] || 0) + 1; }
  const res = Object.entries(out).map(([n, v]) => [n, v / N]).sort((x, y) => y[1] - x[1]);
  if (dead) res.push(['부화 못 함(치사)', dead / N]);
  return res;
}


/* ================= 게임에 연결 (앞쪽) ================= */
var GEN_ART = null;   /* 35번(새 도트)이 준비되면 모프 색 그림을 만드는 함수를 여기 걸어두긔 */
const GEN_ON = id => !!(GEN[id] && SPI[id]);
const genIsLegacyName = (id, n) => !!(GEN_LEGACY[id] && GEN_LEGACY[id][n]);
const genClone = gt => gt && {g:Object.assign({}, gt.g), q:Object.assign({}, gt.q)};
/* 유전자형 → 모프 번호. 이름이 같은 기본 모프가 있으면 그걸 쓰고(색은 유전 규칙으로 맞춤), 없으면 새 모프를 만들긔 */
function genMorphIdx(id, gt){
  const sp = SPI[id], P = genPheno(id, gt);
  let i = sp.morphs.findIndex(m => m.n === P.name && !m.lim);
  if (i >= 0){ const m = sp.morphs[i]; if (!m.genSet){ m.c = Object.assign({}, m.c, P.c); m.mult = P.mult; m.gen = 1; m.genSet = 1; m.gt0 = genClone(gt); if (GEN_ART && GEN_ART[id]) GEN_ART[id](m); } return i; }
  const m = {n:P.name, w:0, c:P.c, gen:1, genSet:1, mult:P.mult, gt0:genClone(gt)}; sp.morphs.push(m); if (GEN_ART && GEN_ART[id]) GEN_ART[id](m); return sp.morphs.length - 1;
}
/* 이 개체의 유전자형을 정하긔 (없으면 모프 이름으로) — 한정·산지 모프처럼 유전표에 없는 건 그대로 둠 */
function genEnsure(p){
  if (!p || !GEN_ON(p.sp)) return; const sp = SPI[p.sp], m = sp.morphs[p.morph];
  if (!p.gt){ if (m && !m.gen && !genIsLegacyName(p.sp, m.n)) return; p.gt = m && m.gt0 ? genClone(m.gt0) : genFromLegacy(p.sp, m ? m.n : sp.morphs[0].n); }
  p.morph = genMorphIdx(p.sp, p.gt);
}
/* 불러온 기록 맞추기: 새로 생긴 모프는 저장하지 않으니, 열 때마다 유전자형으로 모프 번호를 다시 계산하긔 */
const GEN_SYNCED = new WeakSet();
/* 불러온 직후(07): 아직 새 모프가 안 만들어졌으니, 범위 밖 모프 번호는 잠깐 노멀(0)로 두긔. 41번에서 genSync가 진짜 번호로 바꾸긔 */
function genPre(){
  if (!S) return; const fix = (id, i) => GEN_ON(id) && !(i < SPI[id].morphs.length) ? 0 : i;
  (S.pets || []).forEach(p => { if (p.gt) p.morph = fix(p.sp, p.morph); }); if (S.trip && S.trip.pet && S.trip.pet.gt) S.trip.pet.morph = fix(S.trip.pet.sp, S.trip.pet.morph);
  (S.nursery || []).forEach(n => { if (n.gts) n.morphs = n.morphs.map(m => fix(n.sp, m)); (n.babies || []).forEach(b => { if (b.gt) b.morph = fix(n.sp, b.morph); }); });
}
let GEN_STATIC = 0;
function genSync(){
  /* 기본 모프 색도 유전 규칙과 같게 (한정 모프가 다 들어온 뒤, 처음 한 번) — 새 모프는 늘 한정 모프 뒤에 붙어서 예전 저장 번호가 안 밀리긔 */
  if (!GEN_STATIC){ GEN_STATIC = 1; Object.keys(GEN).forEach(id => { const sp = SPI[id]; if (!sp) return; sp.morphs.slice().forEach(m => { if (!m.lim && genIsLegacyName(id, m.n)) genMorphIdx(id, genFromLegacy(id, m.n)); }); }); }
  if (!S || GEN_SYNCED.has(S)) return; GEN_SYNCED.add(S);
  (S.pets || []).forEach(genEnsure); if (S.trip && S.trip.pet) genEnsure(S.trip.pet);
  (S.nursery || []).forEach(n => { if (!GEN_ON(n.sp)) return; const sp = SPI[n.sp];
    if (n.gts) n.morphs = n.gts.map((gt, i) => gt ? genMorphIdx(n.sp, gt) : n.morphs[i]);
    (n.babies || []).forEach(b => { if (!b.gt){ const m = sp.morphs[b.morph]; if (m && (m.gen || genIsLegacyName(n.sp, m.n))) b.gt = m.gt0 ? genClone(m.gt0) : genFromLegacy(n.sp, m.n); } if (b.gt) b.morph = genMorphIdx(n.sp, b.gt); }); });
}

