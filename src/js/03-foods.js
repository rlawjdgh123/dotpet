/* ================= 먹이 ================= */
const FOODS = {
  cricket:{n:'귀뚜라미', ins:true, v:32, col:'#7A5232'},
  dubia:{n:'듀비아', ins:true, v:40, col:'#4B2E1C'},
  meal:{n:'밀웜', ins:true, v:30, col:'#D9A54A'},
  cgd:{n:'슈퍼푸드(CGD)', v:40, col:'#E99B5A', calc:14},
  fruit:{n:'과일 퓨레', v:28, col:'#F06A7A'},
  veg:{n:'채소', v:30, col:'#6FBF4A', dust:1},
  leaf:{n:'낙엽·발효목', v:34, col:'#A8652E'},
  jelly:{n:'곤충젤리', v:36, col:'#F2C14E'},
  mouse:{n:'냉동 마우스', v:70, col:'#E8B8B0'},
  pellet:{n:'거북 펠렛', v:34, col:'#5A8A3A', calc:10},
  seed:{n:'씨앗·펠렛', v:34, col:'#D7B98A'},
  worm:{n:'냉동 블러드웜', v:36, col:'#B8283A'},
  ff:{n:'초파리', ins:true, v:24, col:'#3A3020'},
  bramble:{n:'블랙베리 잎', v:32, col:'#4A8A3A'},
  mat2:{n:'고급 발효매트', v:34, col:'#5A3A22'},
  hay:{n:'티모시 건초', v:26, col:'#C8B860'},
  kinshi:{n:'균사병', v:34, col:'#E8DCC0'}
};
const LARVA_DIET = {mat2:1.05, kinshi:1.05, leaf:1};

const PACK = {cricket:[20, 35], dubia:[15, 42], meal:[25, 28], cgd:[20, 48], fruit:[15, 25], veg:[15, 17], leaf:[20, 17], jelly:[15, 25], seed:[30, 21], worm:[20, 31], ff:[30, 17], bramble:[20, 17], mouse:[8, 52], pellet:[30, 24], mat2:[10, 32], kinshi:[5, 38], hay:[20, 20]};
// 먹이 농장: 산 먹이를 직접 번식시켜 수확하긔 (r: 시간당 번식률, cap: 최대 개체수, per: 1회분당 마리 수)
const FARM = {
  cricket:{n:'귀뚜라미 농장', price:120, start:30, cap:300, r:.035, per:5, d:'번식이 제일 빠르긔. 대신 더러워지는 속도도 빠르긔'},
  meal:{n:'밀웜 농장', price:80, start:40, cap:360, r:.022, per:6, d:'밀기울 통 하나면 끝. 느리지만 손이 별로 안 가긔'},
  dubia:{n:'듀비아 농장', price:180, start:20, cap:240, r:.016, per:4, d:'느리게 늘지만 냄새도 없고 영양 최고긔'},
  ff:{n:'초파리 배양통', price:50, start:50, cap:400, r:.06, per:10, d:'개구리·슬링용. 금방 늘고 관리 안 하면 금방 망하긔'},
};
const FARM_FEED = 8;
const BIG = ['savannah', 'tegu', 'iguana', 'sulcata', 'beardie', 'bts', 'leachie', 'tokay', 'pacman', 'budgett', 'hedge', 'tiger', 'giraffa', 'caucasus', 'herc'];
const CALC_PACK = [30, 21];
// 성체 기준 체중(g). 표에 없으면 그룹 기본값
const WT = {marpissa:1, cyrio:3, jewel:3, leo:70, crested:45, gargoyle:60, frogeye:25, pristurus:6, dune:4, viper:5, fattail:55, tokay:150, dayg:60, leachie:300, chahoua:70, satanic:15, beardie:450, bts:450, savannah:3000, ackie:250, tegu:5000, veiled:150, iguana:4000, uro:350, halma:110, gtp:950, treegreen:280, treeblue:320, treeblack:290, treegold:280, ballpy:1500, corn:600, hognose:300, king:700, milksn:700, rosy:400, sulcata:30000, russian:600, res:1500, musk:250, hermann:900, redfoot:5000, pignose:10000, syrian:130, dwarf:40, robo:25, gerbil:70, mouse:25, degu:250, hedge:350, chin:550, guinea:900, glider:120, pacman:350, whites:80, axo:120, budgett:300, xeno:150, chubby:40, bombina:12};
// 사육장: fam = 장비·바닥재 호환 계열, cap = 최대 몸집(1 소형~4 초대형), dim = 크기
const ENC = {
  glass:{n:'유리 사육장 2자', fam:'glass', cap:2, dim:'60×45×45', price:80, d:'소·중형 도마뱀·양서류 기본 사육장'},
  glass3:{n:'유리 사육장 3자', fam:'glass', cap:3, dim:'90×45×45', price:150, d:'중·대형용. 소형이 쓰면 넓어서 기분↑'},
  vert:{n:'세로형 사육장', fam:'glass', cap:2, vert:1, dim:'45×45×60', price:110, d:'나무 타는 친구 전용. 높이가 있어서 기분↑'},
  vertXL:{n:'대형 세로형 사육장',fam:'glass',cap:4,vert:1,dim:'90×60×120',price:285,d:'긴 가지와 수직 이동 공간이 필요한 수목성 종용'},
  rack:{n:'렉 사육통', fam:'rack', cap:2, rack:1, dim:'서랍식 렉', price:45, d:'뱀·땅게코용 서랍. 싸고 청소 쉽지만 꾸미기 불가, 기분↓'},
  big:{n:'대형 사육장', fam:'glass', cap:4, dim:'180×90×90', price:220, d:'모니터·이구아나·설카타급 대형종'},
  bin:{n:'아크릴 사육통', fam:'bin', cap:2, dim:'30×20×20', price:30, d:'절지류·등각류용 작은 통'},
  tank:{n:'수조', fam:'tank', cap:4, dim:'60×30×36', price:100, d:'물속 친구들 전용'},
  cage:{n:'소동물 케이지', fam:'cage', cap:3, dim:'60×40×40', price:70, d:'햄스터·친칠라 같은 소동물용'},
};
const famOf = t => (ENC[t] || {}).fam || t;
function sizeOf(sp){ if (sp.bigEnc) return 4; if (sp.g === 'iso' || sp.g === 'arth') return 1; const w = WT[sp.id] || {liz:60, snake:500, turt:800, rod:100, amph:30}[sp.g] || 30; return w < 100 ? 1 : w < 700 ? 2 : w < 4000 ? 3 : 4; }
function encOK(sp, t){
  const E2 = ENC[t]; if (!E2 || sizeOf(sp) > E2.cap) return false;
  if (sp.aq) return E2.fam === 'tank';
  if (sp.g === 'rod') return E2.fam === 'cage';
  if (sp.g === 'iso' || (sp.g === 'arth' && !sp.arb)) return E2.fam === 'bin';
  if (sp.g === 'arth') return E2.fam === 'bin' || t === 'vert';
  if (E2.rack) return !sp.arb && (sp.g === 'snake' || (sp.g === 'liz' && sp.spr.toe !== 'pad' && sizeOf(sp) <= 2));
  if (E2.vert) return !!sp.arb;
  return E2.fam === 'glass';
}
function encFit(p){ const sp = SPI[p.sp], e = encOf(p); if (!e) return {mood:0, t:''}; const E2 = ENC[e.type] || {}; let m = 0, t = '';
  if (E2.vert && sp.arb){ m += 4; t = '높이가 있어서 좋아하긔'; }
  else if (E2.rack){ m -= 5; t = '렉이라 좀 심심해하긔'; }
  else if (E2.cap - sizeOf(sp) >= 1 && E2.fam === 'glass'){ m += 2; t = '넓어서 좋아하긔'; }
  return {mood:m, t}; }
function encChoices(sp){ return Object.keys(ENC).filter(t => encOK(sp, t)); }
const EQUIP = {
  gauge:{n:'온습도계', price:15, d:'온도·습도를 정확한 숫자로 보여주긔. 없으면 대충 느낌으로만 보이긔'},
  heat:{n:'히팅 램프', price:30, d:'히터 1~3단계를 쓸 수 있긔 (수조는 수중 히터)'},
  cool:{n:'쿨링 팬', price:60, d:'쿨러(−1단계)를 쓸 수 있긔. 서늘한 걸 좋아하는 종에 필요하긔'},
  uvb:{n:'UVB 조명', price:45, d:'칼슘 흡수가 좋아지긔. 낮에 활동하는 파충류는 없으면 칼슘이 빨리 빠지긔', only:['glass', 'tank']},
  mist:{n:'자동 미스팅', price:120, d:'습도가 적정 아래로 떨어지면 알아서 뿌려주긔', no:['tank', 'cage']},
  filter:{n:'여과기', price:50, d:'수질이 훨씬 천천히 나빠지긔', only:['tank']},
  wheel:{n:'쳇바퀴', price:25, d:'놀아주기가 가능해지고 기분이 더 잘 오르긔', only:['cage']}
};
const SUBS = {
  sand:{n:'사막 모래', price:20, only:['glass', 'bin'], col:['#E8C88E', '#D2AE72'], d:'건조하게 유지되긔. 사막 친구들 기분↑', hab:'desert', humK:1.4},
  soil:{n:'에코어스 흙', price:25, only:['glass', 'bin'], col:['#4A3424', '#5E4430'], d:'습도를 오래 붙잡아두긔. 열대·숲 친구들 기분↑', hab:'trop forest', humK:.5},
  bio:{n:'바이오액티브', price:110, only:['glass', 'bin'], col:['#3E2C1E', '#5E8A36'], d:'톡토기·등각류 청소부가 똥을 치워 청결이 오래가고 습도도 유지되긔', hab:'trop forest', humK:.5, cleanK:.4, mood:3},
  litter:{n:'낙엽 깔개', price:20, only:['bin'], col:['#8A4A1E', '#C88A3A'], d:'등각류 번식 1.5배, 숲 바닥 친구들 기분↑', hab:'forest', humK:.7, iso:1.5},
  towel:{n:'키친타올', price:5, only:['glass', 'bin', 'cage', 'rack'], col:['#F2F2EE', '#D8D8D2'], d:'싸고 청소는 편하지만 애들이 좀 심심해하긔', humK:1.2, mood:-4},
  paper:{n:'페이퍼 베딩', price:20, only:['cage', 'rack'], col:['#F6F2EA', '#DCD2C0'], d:'푹신해서 소동물 기분↑, 냄새도 잡아주긔', hab:'cage', cleanK:.8},
  aspen:{n:'아스펜 베딩', price:15, only:['cage', 'rack'], col:['#EED8A0', '#D2B676'], d:'굴 파기 좋은 나무 베딩이긔', hab:'cage'},
  fine:{n:'고운 수조 모래', price:25, only:['tank'], col:['#D8C8A6', '#BCA884'], d:'바닥이 부드러워서 물속 친구들 기분↑', hab:'aqua'},
  gravel:{n:'자갈', price:15, only:['tank'], col:['#8A8A90', '#5E5E66'], d:'예쁘지만 아홀로틀·뉴트가 삼키면 장폐색 위험이 있긔', risk:1},
  bare:{n:'베어탱크', price:0, only:['tank'], col:null, d:'바닥 없이 깔끔하게. 청소가 쉬워 수질이 조금 오래가긔', cleanK:.85}
};
const SUB_DEFAULT = {desert:'sand', trop:'soil', forest:'soil', cage:'aspen', aqua:'bare'};
const INC_PRICE = 60;
const TRAITS = {
  '겁쟁이':'만지면 더 놀라지만 은신처 소품이 있으면 마음이 편하긔',
  '대담함':'만져도 덜 놀라고 사람을 잘 따르긔',
  '먹보':'배가 빨리 고프지만 밥만 주면 기분이 확 좋아지긔',
  '까다로움':'최애 먹이가 아니면 잘 안 먹으려 하긔',
  '느긋함':'기분이 천천히 변하긔',
  '활발함':'잘 돌아다니고 소품·쳇바퀴를 좋아하긔',
  '예민함':'환경이 조금만 안 맞아도 스트레스를 받긔',
  '애교쟁이':'사람 손을 좋아하는 편이긔'
};
