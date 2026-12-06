/* ================= 어항 2.0: 물고기 18종 추가 ================= */
[
  {id:'emberT', n:'엠버 테트라', sci:'Hyphessobrycon amandae', from:'브라질 아라과이아강', t:[24, 28], ph:[5.5, 7], sz:2, sch:8, tm:'peace', lv:'mid', br:'egg', price:3, rar:1, diet:{flake:1, brine:.9},
   spr:{k:'torp'}, morphs:[FM('엠버', 1, {base:'#F2803A', fin:'#F29A5A'})], fact:'2cm밖에 안 되는 불씨 같은 테트라이긔. 수초 사이를 무리 지어 다니면 어항에 불이 켜진 것 같긔.'},
  {id:'rummy', n:'러미노즈 테트라', sci:'Hemigrammus rhodostomus', from:'아마존', t:[24, 27], ph:[5.5, 7], sz:4, sch:8, tm:'peace', lv:'mid', br:'egg', price:5, rar:2, sens:1, diet:{flake:1, brine:.9},
   spr:{k:'torp'}, morphs:[FM('러미노즈', 1, {base:'#D8D8DC', lines:'#1A1A22', fin:'#F2F2F2', belly2:'#E8302A'})], fact:'코끝이 빨갛긔. 물이 나빠지면 빨간색이 옅어져서 "수질 경보기"라고 불리긔.'},
  {id:'glowlight', n:'글로라이트 테트라', sci:'Hemigrammus erythrozonus', from:'가이아나', t:[24, 28], ph:[5.8, 7.5], sz:4, sch:6, tm:'peace', lv:'mid', br:'egg', price:3, rar:1, diet:{flake:1, brine:.8},
   spr:{k:'torp'}, morphs:[FM('글로라이트', 1, {base:'#E8E0D0', stripe:'#F28A3A', fin:'#F2E8D8'})], fact:'몸 옆에 주황빛 네온 줄이 있긔. 튼튼하고 순해서 입문용 군영어로 좋긔.'},
  {id:'chili', n:'칠리 라스보라', sci:'Boraras brigittae', from:'보르네오', t:[22, 28], ph:[5, 7], sz:2, sch:10, tm:'peace', lv:'mid', br:'egg', price:4, rar:2, diet:{flake:1, brine:1},
   spr:{k:'torp', deep:1}, morphs:[FM('칠리', 1, {base:'#E8402A', wedge:'#1A1A22', fin:'#F2603A'})], fact:'고추처럼 새빨간 초소형 물고기이긔. 작은 수초 어항의 주인공이긔.'},
  {id:'galaxy', n:'갤럭시 라스보라', sci:'Danio margaritatus', from:'미얀마', t:[20, 26], ph:[6.5, 7.5], sz:2.5, sch:8, tm:'peace', lv:'mid', br:'egg', price:6, rar:2, diet:{flake:1, brine:1},
   spr:{k:'torp'}, morphs:[FM('갤럭시', 1, {base:'#2A3A5A', spots:'#F2E8C8', fin:'#E8502A'})], fact:'2006년에 발견된 물고기이긔. 몸에 은하수 같은 점이 박혀 있어서 이 이름이 붙었긔.'},
  {id:'endler', n:'엔들러 구피', sci:'Poecilia wingei', from:'베네수엘라', t:[22, 28], ph:[7, 8.2], sz:3, sch:1, tm:'peace', lv:'top', br:'live', price:4, rar:1, diet:{flake:1, brine:.9},
   spr:{k:'live', tail:'fan'}, morphs:[FM('블랙 바', 2, {base:'#3AC84A', fin:'#E8402A', fin2:'#1A1A22'}), FM('타이거', 1, {base:'#F2A83A', fin:'#E8302A', fin2:'#2A2A30'})], fact:'구피의 작은 사촌이긔. 몸은 작은데 색이 형광처럼 진하긔.'},
  {id:'killi', n:'가드너 킬리', sci:'Fundulopanchax gardneri', from:'나이지리아', t:[22, 26], ph:[6, 7.5], sz:5, sch:1, tm:'semi', lv:'top', br:'egg', price:12, rar:2, diet:{brine:1, worm:1, flake:.6},
   spr:{k:'torp'}, morphs:[FM('블루', 1, {base:'#3A7AD8', spots:'#E8302A', fin:'#F2C83A'})], fact:'아프리카 웅덩이에 사는 물고기이긔. 알이 말라도 버티는 종류가 있어서 "건조한 알"로 거래되기도 하긔.'},
  {id:'kuhli', n:'쿨리 로치', sci:'Pangio kuhlii', from:'말레이시아·인도네시아', t:[24, 30], ph:[5.5, 7], sz:8, sch:3, tm:'peace', lv:'bot', br:'egg', price:5, rar:1, diet:{sink:1, worm:.9},
   spr:{k:'torp', long:1}, morphs:[FM('쿨리', 1, {base:'#F2B84A', lines:'#2A2018', fin:'#E8A83A'})], fact:'뱀처럼 길쭉한 미꾸라지 친척이긔. 바닥재 속에 숨는 걸 좋아해서 모래를 깔아 주면 좋긔.'},
  {id:'honey', n:'허니 구라미', sci:'Trichogaster chuna', from:'인도·방글라데시', t:[22, 28], ph:[6, 7.5], sz:4, sch:1, tm:'peace', lv:'top', br:'egg', price:8, rar:1, diet:{flake:1, brine:.9},
   spr:{k:'gourami'}, morphs:[FM('허니', 1, {base:'#F2B83A', lines:'#E8A02A', fin:'#F2C84A'})], fact:'수컷이 수면에 거품으로 둥지를 만들고 알을 지키긔. 꿀처럼 노란색이긔.'},
  {id:'pearl', n:'펄 구라미', sci:'Trichopodus leerii', from:'태국·말레이시아', t:[24, 28], ph:[6, 7.5], sz:11, sch:1, tm:'peace', lv:'mid', br:'egg', price:14, rar:2, diet:{flake:1, worm:.8},
   spr:{k:'gourami'}, morphs:[FM('펄', 1, {base:'#C8B8A0', lines:'#F2F2EA', fin:'#E8A86A'})], fact:'몸 전체에 진주 같은 점이 박혀 있긔. 수컷은 번식기에 가슴이 주황색으로 물들긔.'},
  {id:'altum', n:'알텀 엔젤', sci:'Pterophyllum altum', from:'오리노코강', t:[28, 31], ph:[4.8, 6.5], sz:18, minW:90, sch:1, tm:'semi', lv:'mid', br:'egg', price:180, rar:3, sens:1, eatsSmall:3, diet:{worm:1, flake:.6},
   spr:{k:'tall'}, morphs:[FM('알텀', 1, {base:'#D8D0B8', bar:'#4A3A2A', fin:'#C8B898'})], fact:'엔젤피시 중 제일 키가 큰 야생종이긔. 아주 무른 산성 물이 필요해서 고수들의 물고기라고 하긔.'},
  {id:'oscar', n:'오스카', sci:'Astronotus ocellatus', from:'아마존', t:[24, 28], ph:[6, 7.5], sz:30, minW:120, sch:1, tm:'aggr', lv:'mid', br:'egg', price:90, rar:3, eatsSmall:8, dirty:2, diet:{worm:1, sink:1},
   spr:{k:'disc'}, morphs:[FM('타이거', 2, {base:'#3A3028', wave:'#E8602A', fin:'#2A2420'}), FM('알비노', 1, {base:'#F2EEE6', wave:'#E8602A', fin:'#F2E8D8'})], fact:'주인 얼굴을 알아보고 꼬리를 흔든다는 "물속의 강아지"이긔. 대신 어항 속 장식을 다 옮겨 놓긔.'},
  {id:'clown', n:'크라운 로치', sci:'Chromobotia macracanthus', from:'인도네시아', t:[25, 30], ph:[6, 7.5], sz:15, minW:90, sch:3, tm:'peace', lv:'bot', br:'none', price:20, rar:2, diet:{sink:1, worm:1},
   spr:{k:'tall'}, morphs:[FM('크라운', 1, {base:'#F2A02A', bar:'#1A1A22', fin:'#E8402A'})], fact:'자다가 옆으로 누워서 죽은 척하는 버릇이 있어서 처음 키우는 사람을 깜짝 놀라게 하긔. 달팽이를 좋아하긔.'},
  {id:'zpleco', n:'제브라 플레코', sci:'Hypancistrus zebra', from:'브라질 싱구강', t:[26, 30], ph:[6, 7.5], sz:8, sch:1, tm:'peace', lv:'bot', br:'egg', price:260, rar:4, diet:{sink:1, worm:1},
   spr:{k:'pleco'}, morphs:[FM('L046', 1, {base:'#F2F2EE', dots:'#1A1A22', fin:'#E8E8E4'})], fact:'흑백 줄무늬가 선명한 전설의 플레코이긔. 원산지 강이 댐으로 막혀서 야생에서 보기 힘들어졌긔.'},
  {id:'crystal', n:'크리스탈 레드 새우', sci:'Caridina cantonensis', from:'일본 개량종', t:[20, 25], ph:[6, 7], sz:2, sch:1, tm:'peace', lv:'bot', br:'live', price:12, rar:2, sens:1, algae:.6, inv:1, diet:{wafer:1, flake:.6},
   spr:{k:'shrimp'}, morphs:[FM('크리스탈 레드', 1, {base:'#F2EEE6', dots:'#D8302A'})], fact:'흰색과 빨간 띠가 있는 개량 새우이긔. 물에 예민해서 새우 키우기의 꽃이라고 하긔.'},
  {id:'mystery', n:'사과 우렁이', sci:'Pomacea bridgesii', from:'남미', t:[20, 28], ph:[7, 8.2], sz:5, sch:1, tm:'peace', lv:'glass', br:'none', price:4, rar:1, algae:1, inv:1, diet:{wafer:1, veg:1},
   spr:{k:'snail'}, morphs:[FM('골드', 2, {base:'#F2C83A', lines:'#C8902A'}), FM('블루', 1, {base:'#5A7AA8', lines:'#3A4A6A'})], fact:'수면 위 유리에 분홍색 알 덩어리를 낳긔. 호흡관을 수면 위로 쭉 뻗어 숨을 쉬긔.'},
  {id:'poly', n:'비키르 폴립테루스', sci:'Polypterus bichir', from:'나일강', t:[24, 29], ph:[6.5, 8], sz:40, minW:120, sch:1, tm:'semi', lv:'bot', br:'none', price:70, rar:3, eatsSmall:5, dirty:2, diet:{worm:1, sink:1},
   spr:{k:'lung'}, morphs:[FM('비키르', 1, {base:'#8A8060', scale:'#5A5040', fin:'#6A6048', tail:'#5A5040'})], fact:'공룡 시대부터 모습이 거의 안 변한 "살아 있는 화석"이긔. 폐가 있어서 수면에서 공기를 마시긔.'},
  {id:'apple', n:'블루 벨벳 새우', sci:'Neocaridina davidi', from:'대만 개량종', t:[20, 27], ph:[6.5, 8], sz:2, sch:1, tm:'peace', lv:'bot', br:'live', price:6, rar:1, algae:.6, inv:1, diet:{wafer:1, flake:.7},
   spr:{k:'shrimp'}, morphs:[FM('블루 벨벳', 1, {base:'#1E4AC8'})], fact:'진한 파란색 체리새우 개량종이긔. 체리새우랑 섞이면 색이 흐려져서 따로 키우는 게 좋긔.'},
].forEach(f => { if (!FSI[f.id]){ FISH.push(f); FSI[f.id] = f; } });

const AQFOOD = {flake:{n:'플레이크', pack:[60, 12], col:'#E8A04A'}, sink:{n:'침강 펠렛', pack:[50, 15], col:'#8A6A3A'}, worm:{n:'냉동 블러드웜', pack:[30, 18], col:'#B8283A'}, brine:{n:'브라인 쉬림프', pack:[30, 16], col:'#E8705A'}, wafer:{n:'조류 웨이퍼', pack:[40, 14], col:'#4A7A3A'}, veg:{n:'데친 시금치', pack:[20, 6], col:'#3E8A3A'}};
const TANKS = {t30:{n:'30큐브', L:27, price:60, w:30}, t45:{n:'45 큐브', L:60, price:90, w:45}, t60:{n:'60 수조', L:64, price:140, w:60}, t90:{n:'90 수조', L:160, price:260, w:90}, t120:{n:'120 대형 수조', L:240, price:420, w:120}, t300:{n:'300 와이드 쇼수조', L:1900, price:1900, w:300}, t450:{n:'450 초대형 전시 수조', L:4800, price:3600, w:450}};
const AQEQ = {
  sponge:{n:'스펀지 여과기', price:15, slot:'filter', k:.8, d:'싸고 새끼에게 안전하지만 여과력은 약하긔'},
  hang:{n:'걸이식 여과기', price:40, slot:'filter', k:1.1, d:'무난한 여과력'},
  canister:{n:'외부 여과기', price:120, slot:'filter', k:1.6, d:'여과력 최강. 대형 수조나 금붕어에 좋긔'},
  heater:{n:'히터', price:25, d:'수온을 원하는 온도로 맞출 수 있긔'},
  plight:{n:'수초 조명', price:80, d:'수초가 빨리 자라고 색이 예뻐지지만 이끼도 잘 끼긔'},
  co2:{n:'CO2 시스템', price:110, d:'수초 성장 2배, 이끼 억제. 고급 수초(쿠바펄·로탈라)에 필수'},
  air:{n:'에어펌프', price:15, d:'산소 공급. 금붕어·고밀도 어항에서 스트레스↓'},
  kit:{n:'수질 시약 키트', price:20, d:'암모니아·아질산·질산염·pH를 정확히 볼 수 있긔'},
  feeder:{n:'자동 급여기', price:45, d:'12시간마다 배고픈 애들이 있으면 창고 먹이 중 제일 잘 먹는 걸 조금씩 주긔'},
  autowc:{n:'자동 환수 장치', price:150, d:'매일 아침 질산염이 쌓였으면 15%씩 물을 갈아주긔'},
};
const AQSUB = {sand:{n:'모래', price:10, col:['#E8D8B0', '#D2C098'], ph:0}, gravel:{n:'자갈', price:8, col:['#8A8A90', '#B8B8C0'], ph:.1}, soil:{n:'수초 소일', price:30, col:['#3A2E24', '#5A4634'], ph:-.6, plant:1.4}};
// 레이아웃 소품: 돌·유목(하드스케이프)과 수초. layer: fg 전경 / mid 중경 / bg 후경
const AQD = {
  arch:{n:'현무암 아치',price:48,hard:1,hide:1,w:15,h:18,d(g,x,y){ E(g,x,y-8,15,10,'#505561'); E(g,x,y-5,9,8,'#29343C'); R(g,x-14,y-3,6,3,'#69717A'); R(g,x+8,y-3,6,3,'#69717A'); R(g,x-5,y-16,10,2,'#818990'); } },
  seiryu:{n:'세이류석', price:20, hard:1, ph:.15, w:9, h:12, d(g, x, y){ g.fillStyle = '#6A6A72'; g.beginPath(); g.moveTo(x - 9, y); g.lineTo(x - 5, y - 9); g.lineTo(x + 1, y - 12); g.lineTo(x + 8, y - 4); g.lineTo(x + 9, y); g.fill(); g.fillStyle = '#9A9AA2'; g.fillRect(x - 3, y - 9, 4, 1); g.fillRect(x + 2, y - 7, 3, 1); g.fillStyle = '#4A4A52'; g.fillRect(x - 1, y - 8, 1, 7); }},
  dragon:{n:'드래곤스톤', price:25, hard:1, w:8, h:10, d(g, x, y){ E(g, x, y - 5, 8, 5.5, '#8A6A4A'); for (let i = 0; i < 9; i++) R(g, x - 6 + (i * 5) % 12, y - 9 + (i * 3) % 8, 1, 1, '#5A3E2A'); R(g, x - 4, y - 9, 5, 1, '#A88A6A'); }},
  wood:{n:'유목', price:30, hard:1, ph:-.15, w:16, h:18, d(g, x, y){ g.strokeStyle = '#5A3E26'; g.lineWidth = 3; g.beginPath(); g.moveTo(x - 14, y); g.lineTo(x - 2, y - 8); g.lineTo(x + 4, y - 18); g.moveTo(x - 2, y - 8); g.lineTo(x + 14, y - 12); g.stroke(); g.strokeStyle = '#7A5636'; g.lineWidth = 1; g.beginPath(); g.moveTo(x - 13, y - 1); g.lineTo(x - 2, y - 9); g.stroke(); }},
  cave:{n:'코코넛 은신처', price:12, hard:1, hide:1, w:7, h:7, d(g, x, y){ E(g, x, y - 3, 7, 5, '#6A4428'); E(g, x, y - 3, 6, 4, '#8A5A34'); E(g, x + 2, y - 1, 2.5, 2, '#1A1410'); g.fillStyle = '#6A4428'; g.fillRect(x - 7, y - 1, 14, 1); }},
  moss:{n:'윌로우 모스', price:15, plant:'fg', easy:1, cover:1.5, w:8, h:5, d(g, x, y, gr){ const s = gr; for (let i = 0; i < 14 * s; i++){ g.fillStyle = i % 3 ? '#3E7A30' : '#5E9A3E'; g.fillRect(Math.round(x - 7 * s + (i * 7) % (14 * s)), Math.round(y - 1 - (i * 3) % (4 * s)), 2, 1); } }},
  cuba:{n:'쿠바펄', price:30, plant:'fg', co2:1, cover:1, w:12, h:3, d(g, x, y, gr){ const w = 12 * gr; for (let i = 0; i < w * 2; i++){ g.fillStyle = i % 2 ? '#7ACB4A' : '#5EB03A'; g.fillRect(Math.round(x - w + i), Math.round(y - 1 - (i % 3 === 0 ? 1 : 0) - (gr > 1 ? 1 : 0)), 1, 1); } }},
  anubias:{n:'아누비아스 나나', price:20, plant:'mid', easy:1, cover:1, w:7, h:8, d(g, x, y, gr){ const s = .6 + gr * .5; [[-4, -5], [0, -8], [4, -6], [-2, -3], [3, -3]].forEach(([a, b]) => { E(g, x + a * s, y + b * s, 2.4 * s, 1.4 * s, '#2E6A2A'); E(g, x + a * s - .5, y + b * s - .5, 1, .6, '#4E8A3A'); }); }},
  crypt:{n:'크립토코리네', price:18, plant:'mid', cover:1, w:6, h:9, d(g, x, y, gr){ const s = .6 + gr * .5; [[-3, -8], [0, -10], [3, -8], [-5, -5], [5, -5]].forEach(([a, b], i) => { g.fillStyle = i % 2 ? '#8A4A3A' : '#6A6A2A'; for (let k = 0; k < 4; k++) g.fillRect(Math.round(x + a * s * k / 3), Math.round(y + b * s * k / 3), 1 + (k === 2 ? 1 : 0), 1); }); }},
  rotala:{n:'로탈라 (빨간 유경초)', price:22, plant:'bg', co2:.5, red:1, cover:1, w:8, h:30, d(g, x, y, gr){ const h = 10 + gr * 18; for (let k = -3; k <= 3; k += 2){ for (let i = 0; i < h; i++){ g.fillStyle = i > h * .6 ? (i % 2 ? '#E8603A' : '#C8402A') : (i % 2 ? '#5E9A3A' : '#4E8A2E'); g.fillRect(x + k + Math.round(Math.sin(i / 5 + k) * .6), Math.round(y - i), 1, 1); if (i % 3 === 0){ g.fillRect(x + k - 1, Math.round(y - i), 1, 1); g.fillRect(x + k + 1, Math.round(y - i), 1, 1); } } } }},
  vallis:{n:'발리스네리아', price:15, plant:'bg', easy:1, cover:1, w:7, h:34, d(g, x, y, gr){ const h = 12 + gr * 20; for (let k = -4; k <= 4; k += 2) for (let i = 0; i < h - Math.abs(k); i++){ g.fillStyle = (i + k) % 4 ? '#5EAA3E' : '#4E9A3A'; g.fillRect(Math.round(x + k + Math.sin(i / 7 + k + frame * .05) * 1.5), Math.round(y - i), 1, 1); } }},
  float:{n:'부상수초', price:10, plant:'float', easy:1, cover:.5, w:12, h:3, d(g, x, y, gr){ for (let i = 0; i < 6 * gr; i++){ E(g, x - 10 + (i * 5) % 22, 13 + (i % 2), 2.2, 1.2, i % 2 ? '#6EBA4A' : '#5EA03A'); g.fillStyle = '#4E7A3A'; g.fillRect(x - 10 + (i * 5) % 22, 15, 1, 3); } }},
};
const AQH = 100, AQW = 160, AQY = 86;
function tankWidth(tk){return ({t30:110,t45:132,t60:160,t90:200,t120:240,t300:280,t450:340})[tk.size] || AQW;}
function tankX(tk,x){return x*tankWidth(tk)/AQW;} // 수조 화면 크기, 바닥 높이
function aqInit(){ S.aq = S.aq || {tanks:[], cur:0, food:{flake:20}, dex:{}, market:{}, log:[]}; return S.aq; }
function curTank(){ const A = aqInit(); return A.tanks[A.cur] || null; }
function tankL(tk){ return TANKS[tk.size].L; }
function fishCount(tk){ return tk.fish.reduce((t, g) => t + g.n, 0); }
function bioload(tk){ return tk.fish.reduce((t, g) => { const f = FSI[g.sp]; return t + g.n * Math.pow(f.sz, 1.4) * (f.dirty || 1) * (f.inv ? .2 : 1); }, 0) * .02; }
function capacity(tk){ const flt = ['sponge', 'hang', 'canister'].find(k => tk.eq[k]); return tankL(tk) * (flt ? AQEQ[flt].k : .3) * .05 * (1 + plantMass(tk) * .15); }
function plantMass(tk){ return tk.scape.filter(o => AQD[o.k] && AQD[o.k].plant).reduce((t, o) => t + (o.g || .5) * (AQD[o.k].cover || 1), 0); }
function aqTargetT(tk){ const room = isNight() ? 20 : 23; return tk.eq.heater ? tk.set : room; }
function newTank(size){ return {id:'k' + Date.now().toString(36) + Math.floor(rnd() * 999), size, name:TANKS[size].n, eq:{}, sub:null, scape:[], fish:[], w:{t:22, nh3:0, no2:0, no3:5, ph:7.2}, bac:0, algae:0, set:25, food0:0, hist:[], born:S.gh}; }
function fishOK(f, tk){ const w = tk.w; return {t:w.t >= f.t[0] - .5 && w.t <= f.t[1] + .5, ph:w.ph >= f.ph[0] - .2 && w.ph <= f.ph[1] + .2}; }
// 한 시간 경과
function aqTick(){ if (S.aq && S.aq.tanks && S.aq.tanks.some(t => t.fish.some(g => !g.id))) aqMigrate();
  const A = S.aq; if (!A) return;
  { const now = gNow(), dm = A.mt ? Math.min(600, Math.max(0, now - A.mt) / 3600e3) : 0; A.mt = now; if (dm > 0) for (const k in A.market) A.market[k] = Math.min(1, A.market[k] + .02 * dm); }
  A.tanks.forEach(tk => {
    const w = tk.w, L = tankL(tk), flt = ['sponge', 'hang', 'canister'].find(k => tk.eq[k]);
    // 수온
    w.t += (aqTargetT(tk) - w.t) * .25;
    // 노폐물 → 암모니아
    const load = bioload(tk) + tk.food0 * .5; tk.food0 = Math.max(0, tk.food0 * .5);
    w.nh3 += load / L * 1.6 + (tk.sub === 'soil' && S.gh - tk.born < 72 ? .01 : 0);
    // 박테리아(물잡이): 여과기 + 암모니아가 있어야 자라긔
    if (flt) tk.bac = Math.min(1, tk.bac + (.009 + (w.nh3 > .05 || w.no2 > .05 ? .01 : 0)) * AQEQ[flt].k);
    if (!flt) tk.bac = Math.max(0, tk.bac - .01);
    const conv = tk.bac * (flt ? AQEQ[flt].k : .2) * .5, pm = plantMass(tk);
    const a = w.nh3 * Math.min(.95, conv); w.nh3 -= a; w.no2 += a;
    const b = w.no2 * Math.min(.95, conv * .9); w.no2 -= b; w.no3 += b * 3;
    w.no3 = Math.max(0, w.no3 - pm * .06 * (tk.eq.co2 ? 1.6 : 1)); w.nh3 = Math.max(0, w.nh3 - pm * .004);
    // pH: 질산염이 쌓이면 산성으로, 소일·유목은 낮추고 세이류석은 올리긔
    const base = 7.2 + (tk.sub ? AQSUB[tk.sub].ph : 0) + tk.scape.reduce((t, o) => t + ((AQD[o.k] || {}).ph || 0), 0) - Math.min(.8, w.no3 / 80) - (tk.eq.co2 ? .3 : 0);
    w.ph += (base - w.ph) * .05;
    // 이끼
    const day = !isNight(), light = tk.eq.plight ? 1.5 : 1;
    if (day) tk.algae = Math.min(100, tk.algae + light * (w.no3 > 20 ? 1.6 : 1) * (1 - Math.min(.7, pm * .08)) * (tk.eq.co2 ? .6 : 1) * .25);
    const eat = tk.fish.reduce((t, g) => t + (FSI[g.sp].algae || 0) * g.n, 0);
    tk.algae = Math.max(0, tk.algae - eat * .06);
    // 수초 성장
    tk.scape.forEach(o => { const D = AQD[o.k]; if (!D || !D.plant || !day) return; let r = .006 * light * (tk.eq.co2 ? 2 : 1) * (tk.sub === 'soil' ? 1.4 : 1) * (w.no3 > 2 ? 1 : .4); if (D.co2 && !tk.eq.co2) r *= D.co2 >= 1 ? -.5 : .4; o.g = Math.max(.2, Math.min(1.8, (o.g || .5) + r)); });
    // 물고기
    const crowd = bioload(tk) / capacity(tk);
    const aggr = tk.fish.filter(g => FSI[g.sp].tm === 'aggr').length;
    tk.fish.forEach(g => {
      const f = FSI[g.sp], ok = fishOK(f, tk); let st = 0;
      if (w.nh3 > .25) st += (w.nh3 - .25) * 30; if (w.no2 > .5) st += (w.no2 - .5) * 15; if (w.no3 > 40) st += (w.no3 - 40) * .2;
      if (!ok.t) st += 4; if (!ok.ph) st += 2;
      if (f.minW && TANKS[tk.size].w < f.minW) st += 7; if (f.sens && (w.nh3 > .1 || w.no3 > 25)) st += 3;
      if (f.sch > 1 && g.n < f.sch && !f.inv) st += (f.sch - g.n) * .8;
      if (crowd > 1) st += (crowd - 1) * 6; if (f.cold && tk.eq.air) st -= 1;
      if (f.tm !== 'aggr' && aggr && f.sz < 6) st += 2;
      if (f.solo && tk.fish.filter(x => x.sp === g.sp).reduce((t, x) => t + x.n, 0) > 1) st += 5;
      g.hun = Math.max(0, (g.hun == null ? 60 : g.hun) - 2.2);
      if (g.hun < 20) st += 2;
      g.mood = clamp((g.mood == null ? 70 : g.mood) + (st > 0 ? -st * .4 : 1.5));
      g.hp = clamp((g.hp == null ? 90 : g.hp) + (st > 6 ? -(st - 6) * .6 : .8) - (g.sick ? 1.5 : 0));
      if (!g.sick && g.hp < 45 && rnd() < .02){ g.sick = 1; aqLog(`${f.n}에게 흰점병이 생겼긔! 온도를 2도 올리고 약을 넣어주시긔`); }
      if (g.sick && g.med > 0){ g.med--; if (g.med <= 0){ g.sick = 0; aqLog(`${f.n} 흰점병이 나았긔`); } }
      if (g.hp <= 0 && g.n > 0){ g.n--; g.hp = 50; w.nh3 += .3; aqLog(`${f.n} 한 마리가 죽었긔… 수질을 확인해주시긔`); }
    });
    // 먹고 먹히기: 큰 공격성 물고기가 작은 물고기를 잡아먹긔
    tk.fish.filter(g => FSI[g.sp].eatsSmall).forEach(pred => { const P = FSI[pred.sp]; tk.fish.forEach(g => { const f = FSI[g.sp]; if (g !== pred && f.sz <= P.eatsSmall && g.n > 0 && pred.hun < 50 && rnd() < .04){ g.n--; pred.hun = 90; aqLog(`${P.n}이(가) ${f.n} 한 마리를 잡아먹었긔!`); } }); });
    tk.fish.filter(g => FSI[g.sp].snails).forEach(() => tk.fish.forEach(g => { if (g.sp === 'nerite' && g.n > 0 && rnd() < .02){ g.n--; aqLog('콩복어가 네리타 고둥을 아작아작 먹었긔'); } }));
    // 번식
    const cover = tk.scape.filter(o => AQD[o.k] && (AQD[o.k].plant === 'fg' || o.k === 'moss')).reduce((t, o) => t + (o.g || .5), 0);
    tk.fish.forEach(g => {
      const f = FSI[g.sp]; if (g.mood < 60 || g.n < 2 || g.fryOf) return;
      const eaters = tk.fish.some(x => x !== g && !FSI[x.sp].inv && FSI[x.sp].sz >= 4 && x.n > 0) ? .5 : 1;
      if (f.br === 'live' && rnd() < .03){ const n = Math.max(0, Math.round((2 + rnd() * 5) * Math.min(1, .3 + cover * .25) * eaters)); if (n){ fryLot(tk, g).n += n; bump('fry', n); aqLog(`${f.n}가 새끼 ${n}마리를 낳았긔! (치어 칸으로)${cover < 1 ? ' (숨을 수초가 적어서 많이 잡아먹혔긔)' : ''}`); } }
      else if (f.br === 'colony'){ const K = L * 3; const add = g.n * .015 * (1 - g.n / K) * eaters; g.acc = (g.acc || 0) + add; if (g.acc >= 1){ const n = Math.floor(g.acc); g.n += n; g.acc -= n; } }
      else if (f.br === 'egg' && g.mood > 75 && rnd() < .006){ const n = Math.max(0, Math.round((2 + rnd() * 6) * Math.min(1, .2 + cover * .25) * eaters * (tk.eq.sponge ? 1.3 : 1))); if (n){ fryLot(tk, g).n += n; bump('fry', n); aqLog(`${f.n}가 알을 낳아서 치어 ${n}마리가 살아남았긔! (치어 칸으로)`); } }
    });
    tk.fish = tk.fish.filter(g => g.n > 0);
    aqAuto(tk);
    if (Math.floor(S.gh) % 6 === 0){ tk.hist.push({nh3:+w.nh3.toFixed(2), no2:+w.no2.toFixed(2), no3:Math.round(w.no3)}); if (tk.hist.length > 40) tk.hist.shift(); }
    if (!tk.cycled && tk.bac > .85 && w.nh3 < .1 && w.no2 < .1){ tk.cycled = 1; aqLog(`${tk.name} 물잡이 완료! 이제 박테리아가 똥을 잘 분해하긔`); bump('cycle'); }
  });
}
function aqFoodFor(tk){ const A = S.aq; let best = null, bs = 0; Object.keys(AQFOOD).forEach(f => { if ((A.food[f] || 0) < 1) return; const v = tk.fish.reduce((t, g) => t + (FSI[g.sp].diet[f] || 0) * g.n, 0); if (v > bs){ bs = v; best = f; } }); return best; }
function aqFeedAuto(tk, k){ const f = aqFoodFor(tk); if (!f) return 0; S.aq.food[f]--; tk.fish.forEach(g => { const e = FSI[g.sp].diet[f]; if (e) g.hun = clamp((g.hun || 0) + k * e); }); tk.food0 += .2; tk.noFoodW = 0; return 1; }
function aqAuto(tk){ if (!tk.fish.length) return; aqEvent(tk); if (typeof roomSetOn === 'function' && roomSetOn('aqua')) tk.fish.forEach(g => g.mood = clamp((g.mood == null ? 60 : g.mood) + .3)); const h = CUR_H, w = tk.w, hun = g => g.hun == null ? 60 : g.hun;
  if (tk.eq.feeder && h % 12 === 0 && tk.fish.some(g => hun(g) < 55)){ if (aqFeedAuto(tk, 35)) tk.autoN = (tk.autoN || 0) + 1; else if (!tk.noFoodW){ tk.noFoodW = 1; aqLog(`${tk.name} 자동 급여기에 넣을 먹이가 다 떨어졌긔`); } }
  if (tk.eq.autowc && h % 24 === 8 && (w.no3 > 20 || w.nh3 > .1 || w.no2 > .1)){ w.nh3 *= .85; w.no2 *= .85; w.no3 *= .85; w.t = w.t * .9 + 21 * .1; tk.autoN = (tk.autoN || 0) + 1; }
  if (helperOn(h) && !boarded(tk,h) && h % 3 === 0){ if (tk.fish.some(g => hun(g) < 30) && aqFeedAuto(tk, 45)) S.helper.n = (S.helper.n || 0) + 1;
    if (h % 24 === 10 && (w.nh3 > .25 || w.no2 > .5 || w.no3 > 40)){ w.nh3 *= .7; w.no2 *= .7; w.no3 *= .7; S.helper.n = (S.helper.n || 0) + 1; aqLog(`도우미가 ${tk.name} 물을 30% 갈았긔`); } } }
function aqLog(m){ const A = aqInit(); A.log.unshift({t:`D${dayOf()} ${String(hourOf()).padStart(2, '0')}시`, m}); if (A.log.length > 40) A.log.length = 40; }
/* ---------- 물고기 도트 ---------- */
function makeFish(f, c, s, fr){
  const d = f.spr, W = s>1.2 ? 2*Math.ceil(21*s) : 48, H = s>1.2 ? 2*Math.ceil(17*s) : 30, b = new Buf(W, H), S = v => v * s, cx = W/2, cy = H/2, sw = Math.sin(fr * .9) * .8;
  const base = c.base, fin = c.fin || shade(base, -.1), fin2 = c.fin2 || shade(fin, -.25);
  if (d.k === 'shrimp'){
    const L = S(d.big ? 9 : 6.5), hh = S(d.big ? 2.6 : 2.2);
    for (let i = 0; i <= 10; i++){ const u = i / 10, x = cx + L / 2 - u * L, y = cy - Math.sin(u * Math.PI) * hh * .8; b.ell(x, y, hh * (1 - u * .5), hh * (1 - u * .4), c.clear ? mix(base, '#E8E4DC', .4) : base, 1); }
    b.line(cx - L / 2 - 1, cy - 1, cx - L / 2 - S(2), cy + 1, shade(base, -.2), 3, 1); b.line(cx - L / 2 - S(2), cy + 1, cx - L / 2 - S(1), cy + 2, shade(base, -.2), 3, 1);
    b.line(cx + L / 2, cy - 1, cx + L / 2 + S(4), cy - S(3), shade(base, .2), 9, 1); b.line(cx + L / 2, cy, cx + L / 2 + S(4.5), cy - S(1), shade(base, .2), 9, 1);
    for (let k = 0; k < 5; k++) b.line(cx + L / 2 - 1 - k * L / 6, cy + hh * .6, cx + L / 2 - 1 - k * L / 6 + (fr % 2 ? 1 : 0), cy + hh * .6 + S(1.6), shade(base, -.15), 4, 1);
    b.set(cx + L / 2 - 1, cy - hh * .5, '#120E0A', 5);
    if (c.dots) b.recolor((x, y, col, t) => t === 1 && (x * 3 + y) % 5 === 0 ? c.dots : null);
    b.outline(OUT); return b;
  }
  if (d.k === 'snail'){
    b.ell(cx - S(1), cy, S(5), S(4.5), base, 1); b.recolor((x, y, col, t) => t === 1 && Math.floor((x + y) / Math.max(1, S(1.3))) % 2 === 0 ? c.lines : null);
    b.ell(cx + S(4), cy + S(3), S(4), S(1.5), '#5A5048', 2); b.set(cx + S(7), cy + S(2), '#120E0A', 5);
    b.outline(OUT); return b;
  }
  // 몸 모양
  const shape = {torp:[7, 2.4], live:[6, 2.6], tall:[5.5, 4.5], disc:[6, 5.5], veil:[6, 2.8], gold:[6.5, 4.6], cory:[6, 2.8], pleco:[7.5, 2.4], gourami:[6.5, 3.4], puffer:[4.5, 3.8], arow:[11, 2.6], lung:[12,3.5]}[d.k] || [6, 2.6];
  let bl = S(shape[0]) * (d.long ? 1.15 : 1) * (d.small ? .7 : 1), bh = S(shape[1]) * (d.deep ? 1.25 : 1) * (d.tall ? 1.2 : 1) * (d.small ? .8 : 1);
  // 꼬리
  const tx = cx - bl, tail = d.tail || (d.k === 'veil' ? 'veil' : d.k === 'gold' ? 'double' : d.k === 'disc' || d.k === 'puffer' || d.k === 'pleco' ? 'round' : d.tailFan ? 'fan' : 'fork');
  if (tail === 'fan' || tail === 'veil'){ const tl = S(tail === 'veil' ? (c.short ? 4 : 9) : 6.5), th = S(tail === 'veil' ? (c.short ? 4 : 8) : 5.5); for (let i = 0; i <= 8; i++){ const u = i / 8; b.line(tx + 1, cy, tx - tl, cy - th + u * th * 2 + sw, u < .2 || u > .8 ? fin2 : fin, 3, 1.6); } b.ell(tx - tl * .55, cy + sw * .5, tl * .5, th * .85, fin, 3); }
  else if (tail === 'double'){ [-1, 1].forEach(k => { for (let i = 0; i <= 5; i++) b.line(tx + 1, cy, tx - S(7), cy + k * S(1) + k * i * S(.9) + sw, fin, 3, 1.4); }); }
  else if (tail === 'round'){ b.ell(tx - S(1.8), cy + sw * .4, S(2.6), S(2.6) * (c.lyre ? 1.4 : 1), fin, 3); }
  else { b.line(tx + 1, cy, tx - S(3.5), cy - S(2.6) + sw, fin, 3, 1.6); b.line(tx + 1, cy, tx - S(3.5), cy + S(2.6) + sw, fin, 3, 1.6); }
  // 등·배 지느러미
  if (d.k === 'tall'){ b.line(cx - bl * .2, cy - bh * .8, cx - bl * .9, cy - bh * 2.2, fin, 3, 1.6); b.line(cx - bl * .2, cy + bh * .8, cx - bl * .9, cy + bh * 2.3, fin, 3, 1.6); b.line(cx + bl * .2, cy + bh * .6, cx - bl * .3, cy + bh * 2.6, shade(fin, -.1), 3, 1); }
  else if (d.k === 'veil'){ if (!c.short){ b.ell(cx - bl * .4, cy - bh * 1.2, bl * .6, bh * .8, fin, 3); b.ell(cx - bl * .4, cy + bh * 1.3, bl * .6, bh * .9, fin2, 3); } else { b.ell(cx - bl * .3, cy - bh * 1.1, bl * .35, bh * .5, fin, 3); b.ell(cx - bl * .3, cy + bh * 1.1, bl * .35, bh * .5, fin2, 3); } }
  else if (d.k === 'pleco' || d.k === 'cory'){ b.line(cx - bl * .1, cy - bh * .9, cx - bl * .4, cy - bh * 1.9, fin, 3, 1.4); }
  else if (d.k !== 'puffer'){ b.line(cx - bl * .1, cy - bh * .9, cx - bl * .45, cy - bh * 1.5, fin, 3, 1.2); b.line(cx - bl * .2, cy + bh * .9, cx - bl * .5, cy + bh * 1.4, fin, 3, 1.2); }
  if (d.k === 'gourami'){ b.line(cx + bl * .3, cy + bh * .7, cx - bl * .2, cy + bh * 2.6, shade(fin, .2), 3, 1); }
  // 몸
  b.ell(cx, cy, bl, bh, base, 1);
  if (d.k === 'live' && !d.tall) b.ell(cx + bl * .1, cy + bh * .2, bl * .8, bh * .9, base, 1);
  if (d.k === 'lung'){ b.ell(cx + bl * .7, cy, S(3.8), S(2.5), base, 2); b.ell(cx + S(3), cy + S(3), S(3), S(1.2), fin, 4); b.ell(cx - S(4), cy + S(3), S(2), S(1), fin, 4); }
  if (d.k === 'arow'){ b.ell(cx + bl * .8, cy - bh * .2, S(3), bh * .9, base, 2); b.line(cx + bl, cy - bh * .4, cx + bl + S(2), cy - bh * 1.1, shade(base, -.2), 6, 1); b.line(cx + bl + 1, cy - bh * .1, cx + bl + S(3), cy - bh * .2, shade(base, -.3), 6, 1); }
  if (d.k === 'cory'){ b.line(cx + bl * .9, cy + bh * .5, cx + bl + S(1.5), cy + bh + S(.8), '#D8C8A8', 6, 1); }
  // 무늬
  b.recolor((x, y, col, t) => {
    if (t !== 1) return null;
    const nx = (x - cx) / bl, ny = (y - cy) / bh;
    if (c.stripe && Math.abs(ny + .1) < .22 && nx > -.9) return c.stripe;
    if (c.belly2 && ny > .15 && nx < (c.red ? .5 : -.1)) return c.belly2;
    if (c.lines && (Math.floor((y - cy) / Math.max(1.5, S(1.1))) % 2 === 0) && d.k !== 'gourami') return c.lines;
    if (c.lines && d.k === 'gourami' && Math.floor((x + y * .5) / Math.max(2, S(1.5))) % 2 === 0) return c.lines;
    if (c.back && nx < -.05) return c.back;
    if (c.wedge && nx < .1 && nx > -.8 && ny > -.6 + (nx + .8) * .6 && ny < .5) return c.wedge;
    if (c.patch && ((nx > .4 && ny < .2 && nx < .75) || (nx < -.55 && ny < .5) || (Math.abs(nx + .05) < .18 && ny < -.4))) return c.patch;
    if (c.bar && (Math.abs(nx - .35) < .12 || Math.abs(nx + .25) < .12)) return c.bar;
    if (c.koi && hash(Math.floor(x / 3), Math.floor(y / 3), 77) < .4) return c.koi;
    if (c.cap && nx > .5 && ny < -.1) return c.cap;
    if (c.wave && (Math.floor(x + Math.sin(y) * 2) % 3 === 0)) return c.wave;
    if ((c.spots || c.dots) && hash(x, y, 31) < .18) return c.spots || c.dots;
    if (c.scale && (x + y) % 3 === 0) return shade(col, .2);
    if (c.mickey && nx < -.75 && Math.abs(ny) < .5) return '#1A1A20';
    if (c.spotb && nx > -.1 && nx < .15 && Math.abs(ny) < .25) return '#1A1A20';
    return null;
  });
  // 눈
  const ex = cx + bl * (d.k === 'arow' ? .95 : .62), ey = cy - bh * (d.k === 'pleco' ? .55 : .25), er = Math.max(.8, S(d.k === 'puffer' ? 1.3 : .95));
  b.ell(ex, ey, er, er, c.eye || '#F2F0E8', 5); b.set(ex + .3, ey, c.eye ? '#7A1A2A' : '#120E0A', 5);
  if (d.k === 'puffer'){ b.set(cx + bl, cy + S(.6), shade(base, -.4), 6); }
  if (c.glow) b.recolor((x, y, col, t) => t === 1 || t === 3 ? satur(col, .3) : null);
  b.shade3d(); b.outline(OUT);
  return b;
}
const FCACHE = new Map();
function fishSprite(spId, mi, s, fr){ const k = [spId, mi, s, fr % 4].join('|'); let b = FCACHE.get(k); if (!b){ const f = FSI[spId]; b = makeFish(f, (f.morphs[mi] || f.morphs[0]).c, s, fr % 4); finishPetPixels(b); FCACHE.set(k, b); if (FCACHE.size > 400) FCACHE.clear(); } return b; }
function fishScale(f, tk, width){ if (!tk) return f.inv ? .9 : Math.max(.55, Math.min(2.4, .45 + f.sz * .11)); const T = TANKS[tk.size] || {w:60}, px = f.sz * ((width || 160) / T.w) * 1.45; return Math.max(f.inv ? .36 : .4, Math.min(3, px / 21)); }
/* ---------- 수조 그리기 ---------- */
const SWIM = new Map(); // 물고기 위치 (화면용)
const AQSRC = document.createElement('canvas'); AQSRC.width = AQW; AQSRC.height = AQH;
function aqShow(tk, live){ const dst = $('aqCv'); if (!dst) return; aqDraw(AQSRC, tk, live); const ar = AQSRC.width + ' / ' + AQSRC.height; if (dst.style.aspectRatio !== ar) dst.style.aspectRatio = ar; presentPixels(AQSRC, dst); }
function aqDraw(cv, tk, live){
  const width=tankWidth(tk);if(cv.width!==width)cv.width=width;
  const g = cv.getContext('2d'); g.imageSmoothingEnabled = false;
  const night = isNight(), algae = tk.algae / 100, murky = Math.min(.5, tk.w.nh3 * .4 + tk.w.no3 / 300);
  // 물
  const look = AQLOOK[tk.look] || AQLOOK.clear;
  const top = night ? look.night : look.day;
  for (let y = 0; y < AQH; y++){ const t = y / AQH; g.fillStyle = mix(mix(top[0], top[1], t), '#5A7A3A', algae * .45 + murky * .4); g.fillRect(0, y, width, 1); }
  const printed=BGW[tk.bgw]?.scene;
  if(printed){g.save();g.globalAlpha=night ? .32 : .55;const src=bg(printed),scale=Math.max(width/src.width,AQY/src.height),w=width/scale,h=AQY/scale;g.drawImage(src,(src.width-w)/2,(src.height-h)/2,w,h,0,0,width,AQY);g.restore();}
  // 빛줄기
  if (!night){ g.fillStyle = 'rgba(255,255,230,.08)'; for (let i = 0; i < Math.ceil(width/38); i++){ const x = 20 + i * 38 + Math.sin(frame * .02 + i) * 4; g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 8, 0); g.lineTo(x + 20, AQY); g.lineTo(x + 10, AQY); g.fill(); } }
  for (let i = 0; i < 13; i++){
    const x = Math.round(hash(i, 21) * width), y = (Math.floor(hash(i, 31) * 86) + 86 - ((frame >> 2) % 86)) % 86;
    g.fillStyle = i % 3 ? 'rgba(213,249,255,.20)' : 'rgba(220,252,255,.42)';
    g.fillRect(x, y, i % 3 ? 1 : 2, 1);
  }
  g.fillStyle = 'rgba(220,250,255,.22)'; g.fillRect(0, 3, width, 1);
  // 바닥재
  const sk = (live === 'build' && tk._psub) || tk.sub, sub = AQSUB[sk]; g.fillStyle = sub ? sub.col[0] : '#C8D8DC'; g.fillRect(0, AQY, width, AQH - AQY);
  if (sub) for (let i = 0; i < 260; i++){ g.fillStyle = i % 5 === 0 ? shade(sub.col[1], .25) : sub.col[1]; const x = Math.floor(hash(i, 5) * width), y = AQY - 1 + Math.floor(hash(i, 6) * (AQH - AQY + 1)); g.fillRect(x, y, sk === 'gravel' ? 2 : 1, sk === 'gravel' ? 2 : 1); if (sk === 'gravel' && i % 3 === 0){ g.fillStyle = '#D8D8E0'; g.fillRect(x, y, 1, 1); } }
  g.fillStyle = 'rgba(0,0,0,.15)'; g.fillRect(0, AQY, width, 1);
  // 레이아웃 (뒤→앞: 후경, 하드스케이프, 중경, 전경)
  const order = {bg:0, float:5}, lay = o => { const D = AQD[o.k]; return D.hard ? 1 : order[D.plant] != null ? order[D.plant] : D.plant === 'mid' ? 2 : 3; };
  tk.scape.filter(o => AQD[o.k] && (!o.pend || live === 'build')).slice().sort((a, b) => lay(a) - lay(b)).forEach(o => { if (!AQD[o.k]) return; if (o.pend) g.globalAlpha = .55; AQD[o.k].d(g, tankX(tk,o.x), o.y != null ? o.y : AQY + 2, o.g || .6); g.globalAlpha = 1; });
  // 물고기
  if (live !== 'build'){
    const now = frame;
    tk.fish.forEach((grp, gi) => {
      const f = FSI[grp.sp], sc = fishScale(f, tk, width), show = Math.min(grp.n, f.inv ? 14 : 10);
      const key = tk.id + ':' + width + ':' + gi + grp.sp + grp.morph;
      let st = SWIM.get(key); if (!st || st.length !== show){ st = Array.from({length:show}, (_, i) => ({x:15 + rnd() * (width-30), y:30 + rnd() * 40, tx:15 + rnd() * (width-30), ty:40, ph:rnd() * 10})); SWIM.set(key, st); }
      const lv = f.lv, yr = lv === 'top' ? [14, 34] : lv === 'bot' ? [AQY - 8, AQY - 1] : lv === 'glass' ? [20, AQY - 4] : [30, 66];
      const lead = st[0];
      st.forEach((o, i) => {
        if (live){
          if (Math.hypot(o.tx - o.x, o.ty - o.y) < 2 || (now + i) % 200 === 0){
            if (f.sch > 1 && i > 0){ o.tx = Math.min(width-8,Math.max(8,lead.tx+(rnd()-.5)*18)); o.ty = Math.max(yr[0], Math.min(yr[1], lead.ty + (rnd() - .5) * 10)); }
            else { o.tx = 10 + rnd() * (width - 20); o.ty = yr[0] + rnd() * (yr[1] - yr[0]); }
          }
          const spd = (f.inv ? .15 : f.spr.k === 'arow' ? .5 : .35) * (grp.mood < 40 ? .4 : 1) * (night ? .4 : 1);
          const dx = o.tx - o.x, dy = o.ty - o.y, dd = Math.hypot(dx, dy) || 1; o.x += dx / dd * spd; o.y += dy / dd * spd * .6; o.dir = dx >= 0 ? 1 : -1;
        }
        const b = fishSprite(grp.sp, grp.morph, sc, Math.floor((now + o.ph * 3) / 3));
        g.globalAlpha = grp.sick && frame % 20 < 10 ? .8 : 1;
        b.draw(g, Math.round(o.x - b.w/2), Math.round(o.y - b.h/2), (o.dir || 1) < 0); g.globalAlpha = 1;
        if (grp.sick){ g.fillStyle = '#FFFFFF'; g.fillRect(Math.round(o.x - 2 + (i % 3)), Math.round(o.y - 1), 1, 1); g.fillRect(Math.round(o.x + 2), Math.round(o.y + 1), 1, 1); }
      });
    });
    // 먹이
    (tk.fx || []).forEach(p => { if(live)p.y = Math.min(AQY, p.y + .5); g.fillStyle = p.c; g.fillRect(Math.round(tankX(tk,p.x)), Math.round(p.y), 2, 1); if(live)p.t--; }); tk.fx = (tk.fx || []).filter(p => p.t > 0);
  }
  // 부상수초는 수면에
  // 기포
  if (tk.eq.air || tk.eq.sponge){ g.fillStyle = 'rgba(255,255,255,.7)'; for (let i = 0; i < 8; i++){ const y = (AQY - ((frame * 1.5 + i * 13) % AQY)); g.fillRect(6 + (i % 2), Math.round(y), 1, 1); } }
  // 이끼 (유리면)
  if (tk.algae > 15){ g.fillStyle = `rgba(70,120,40,${Math.min(.5, algae * .6)})`; for (let i = 0; i < tk.algae * 3; i++) g.fillRect(Math.floor(hash(i, 9) * width), Math.floor(hash(i, 8) * AQY), 2, 2); }
  // 수면
  g.fillStyle = 'rgba(255,255,255,.35)'; for (let x = 0; x < width; x += 6) g.fillRect(x + Math.round(Math.sin(frame * .1 + x) * 1), 4, 3, 1);
  g.fillStyle = '#1A1A22'; g.fillRect(0, 0, width, 3);
  if (tk.eq.plight || true){ g.fillStyle = tk.eq.plight ? '#F2F2E0' : '#C8C8C0'; g.fillRect(10, 0, width - 20, 2); }
  if (night){ g.fillStyle = 'rgba(10,14,40,.35)'; g.fillRect(0, 0, width, AQH); }
}
/* ---------- 화면 ---------- */
let aqTab = 'fish';
function renderAqua(){
  const A = aqInit(), tk = curTank();
  if(tk)aqShow(tk,false);
  // 수조 목록
  $('aqStrip').innerHTML = A.tanks.map((t, i) => `<button class="sc${i === A.cur ? ' on' : ''}" data-t="${i}"><canvas width="160" height="100"></canvas><span>${t.name.replace(/</g, '&lt;')}</span>${aqAlert(t) ? '<i class="al"></i>' : ''}</button>`).join('') + `<button class="sc add" id="aqAdd">＋</button>`;
  $('aqStrip').querySelectorAll('[data-t]').forEach(b => { aqDraw(b.querySelector('canvas'), A.tanks[+b.dataset.t], false); b.onclick = () => { A.cur = +b.dataset.t; renderAqua(); }; });
  $('aqAdd').onclick = () => { shopDirectory('tank'); };
  $('aqMain').hidden = !tk; $('aqEmpty').hidden = !!tk;
  if (!tk) return;
  $('aqName').textContent = tk.name === TANKS[tk.size].n ? `${tk.name} (${tankL(tk)}L)` : `${tk.name} · ${TANKS[tk.size].n} (${tankL(tk)}L)`;
  $('aqCycle').innerHTML = tk.cycled ? '<span class="tagok">물잡이 완료</span>' : `<span class="tagno">물잡이 중 ${Math.round(tk.bac * 100)}%</span>`;
  // 수질
  const kit = !!tk.eq.kit, w = tk.w;
  const m = (lbl, v, txt, cls, pct) => `<div class="mt ${cls}"><span class="ml" style="grid-row:1/3;font-size:10px">${lbl}</span><span class="mb"><i style="width:${pct}%"></i></span><span class="ml">${txt}</span></div>`;
  const lvl = (v, a, b) => v < a ? '' : v < b ? 'w' : 'b';
  $('aqMeters').innerHTML = [
    m('온도', w.t, `${w.t.toFixed(1)}°C${tk.eq.heater ? ` (설정 ${tk.set})` : ''}`, tk.fish.some(g => !fishOK(FSI[g.sp], tk).t) ? 'w' : '', Math.min(100, (w.t - 15) / 17 * 100)),
    m('pH', w.ph, kit ? w.ph.toFixed(1) : '?', tk.fish.some(g => !fishOK(FSI[g.sp], tk).ph) ? 'w' : '', Math.min(100, (w.ph - 5) / 4 * 100)),
    m('암모니아', w.nh3, kit ? w.nh3.toFixed(2) + 'ppm' : (w.nh3 > .5 ? '냄새남!' : '?'), lvl(w.nh3, .25, .8), Math.min(100, w.nh3 * 50)),
    m('아질산', w.no2, kit ? w.no2.toFixed(2) + 'ppm' : '?', lvl(w.no2, .5, 1.5), Math.min(100, w.no2 * 30)),
    m('질산염', w.no3, kit ? Math.round(w.no3) + 'ppm' : '?', lvl(w.no3, 30, 60), Math.min(100, w.no3)),
    m('이끼', tk.algae, Math.round(tk.algae) + '%', lvl(tk.algae, 30, 60), tk.algae),
  ].join('');
  const crowd = bioload(tk) / capacity(tk);
  $('aqLoad').innerHTML = `수용량 ${Math.round(crowd * 100)}% ${crowd > 1 ? '<span class="tagno">과밀!</span>' : ''} · 물고기 ${fishCount(tk)}마리 · 수초 ${tk.scape.filter(o => AQD[o.k] && AQD[o.k].plant).length}종${kit ? '' : ' · <span class="sub">시약 키트가 있으면 수질이 정확히 보이긔</span>'}`;
  // 행동
  if(boarded(tk))$('aqCycle').append(' · '+tk.hotel.name+' 호텔링 중');
  $('aqWatch').onclick=()=>aqAct('view');
  $('aqInfo').onclick=()=>{modal('<h2>어항 정보</h2><p id="tankInfoText"></p><button id="tankRename">이름 바꾸기</button><button id="mClose">닫기</button>');$('tankInfoText').textContent=tk.name+' · '+TANKS[tk.size].n+' · '+tankL(tk)+'L';$('tankRename').onclick=()=>{closeModal();aqAct('rename');};};
  const acts = [['feed','먹이'],['wc','환수 30%'],['scrub','이끼 청소'],['trim','수초 손질'],['med','치료']];
  const tankTools = {feed:'feed', wc:'change', scrub:'clean', trim:'shears', med:'vet'};
  $('aqActs').innerHTML = acts.filter(([k]) => k !== 'med' || tk.fish.some(g => g.sick)).map(([k, n]) => `<button data-q="${k}" class="${k === 'med' ? 'hi' : ''}"><i aria-hidden="true" class="ic ic-a-${tankTools[k]}"></i><span>${n}</span></button>`).join('');
  $('aqActs').querySelectorAll('button').forEach(b => b.onclick = () => aqAct(b.dataset.q));
  // 탭
  document.querySelectorAll('#aqSeg button').forEach(b => b.classList.toggle('sel', b.dataset.a === (aqTab==='log'?'water':aqTab)));
  const pane = $('aqPane');
  if (aqTab === 'fish'){
    aqMigrate(); const crowd = aqCrowd(tk), fryN = tk.fish.filter(g => g.fryOf && fishTag(g) === 'none').reduce((t, g) => t + g.n, 0);
    const head = `<div class="bt" style="flex-wrap:wrap;gap:4px;margin-bottom:4px"><span class="sub">수조 전체:</span>${Object.entries(FTAG).map(([k, [e, nm]]) => `<button class="mini" data-fall="${k}">${e} ${nm}</button>`).join('')}</div>` + (crowd > .8 ? `<div class="ib" style="border-color:var(--warn)"><div class="t"><b>⚠ 수조가 붐비긔 (${Math.round(crowd * 100)}%)</b></div><div class="d">${fryN ? `미분류 치어 ${fryN}마리가 있긔. ` : ''}물이 빨리 더러워져서 위험하긔</div>${fryN ? '<div class="bt"><button class="hi" id="aqFrySale">치어 전부 판매 대기로</button></div>' : ''}</div>` : '');
    pane.innerHTML = head + (tk.fish.length ? tk.fish.map((grp, gi) => { const f = FSI[grp.sp], ok = fishOK(f, tk), warn = []; if (!ok.t) warn.push(`수온 ${f.t[0]}~${f.t[1]}°C`); if (!ok.ph) warn.push(`pH ${f.ph[0]}~${f.ph[1]}`); if (f.sch > 1 && grp.n < f.sch && !f.inv) warn.push(`무리 ${f.sch}마리 이상`); if (f.solo && grp.n > 1) warn.push('수컷끼리 싸움'); if (f.minW && TANKS[tk.size].w < f.minW) warn.push(`폭 ${f.minW}cm급 수조 필요`); if (grp.sick) warn.push('흰점병'); if (grp.hun < 25) warn.push('배고픔');
      return `<div class="fr"><canvas width="48" height="30" data-g="${gi}"></canvas><div class="en"><b>${f.n} <span class="sub">${f.morphs[grp.morph].n}</span> ×${grp.n}</b><span class="amb"><i style="--v:${grp.hp}%" class="${grp.hp < 40 ? 'b' : ''}"></i><i style="--v:${grp.hun}%" class="${grp.hun < 25 ? 'w' : ''}"></i><i style="--v:${grp.mood}%" class="${grp.mood < 40 ? 'w' : ''}"></i></span><span class="d">${grp.fryOf ? '🐣 치어 칸 · ' : ''}${warn.length ? '⚠ ' + warn.join(' · ') : '건강·포만·기분 좋음'}</span><span class="bt" style="gap:3px">${Object.entries(FTAG).map(([k, [e, nm]]) => `<button class="mini${fishTag(grp) === k ? ' on' : ''}" data-ft="${gi}:${k}" title="${nm}">${e}${fishTag(grp) === k ? ' ' + nm : ''}</button>`).join('')}${FSI[grp.sp].br === 'colony' ? `<span class="sub">유지 ${grp.res || 10}</span>` : ''}<button class="mini" data-fnm="${gi}">${grp.pet ? '★ ' + grp.pet.name : '이름 짓기'}</button></span></div>${sellable(grp) ? `<button data-sell="${gi}">분양</button>` : ''}</div>`; }).join('') + '<div class="sub" style="margin-top:4px">막대: 건강 · 포만 · 기분</div>' : '<div class="sub">아직 물고기가 없긔. 물잡이(박테리아 키우기)를 먼저 하고 넣으면 안전하긔</div>');
    pane.querySelectorAll('[data-fnm]').forEach(b => b.onclick = () => aqNameFish(tk, +b.dataset.fnm));
    pane.querySelectorAll('[data-ft]').forEach(b => b.onclick = () => { const [gi, k] = b.dataset.ft.split(':'), g = tk.fish[+gi]; if (!g) return; if (g.fryOf && fishTag(g) === 'none' && k !== 'none'){ g.fryOf = null; } g.tag = k; const tw = tk.fish.find(x => x !== g && !x.fryOf && x.sp === g.sp && x.morph === g.morph && fishTag(x) === k); if (tw && !g.fryOf){ tw.n += g.n; tk.fish = tk.fish.filter(x => x !== g); } save(); renderAqua(); });
    pane.querySelectorAll('[data-fall]').forEach(b => b.onclick = () => { const k = b.dataset.fall; tk.fish.forEach(g => { g.tag = k; if (k !== 'none') g.fryOf = null; }); save(); renderAqua(); toast(`이 수조의 모든 무리를 ${FTAG[k][1]}(으)로 바꿨긔`); });
    if ($('aqFrySale')) $('aqFrySale').onclick = () => { tk.fish.forEach(g => { if (g.fryOf && fishTag(g) === 'none'){ g.tag = 'sale'; g.fryOf = null; } }); save(); renderAqua(); };
    pane.querySelectorAll('canvas[data-g]').forEach(cv => { const grp = tk.fish[+cv.dataset.g], b = fishSprite(grp.sp, grp.morph, Math.min(1.2, fishScale(FSI[grp.sp])), 1); const g = cv.getContext('2d'); g.clearRect(0, 0, 48, 30); b.draw(g, 0, 0); });
    pane.querySelectorAll('[data-sell]').forEach(b => b.onclick = () => openFishSell(+b.dataset.sell));
    const add=document.createElement('button');add.textContent='＋ 물고기 입수';add.onclick=()=>aqAct('add');pane.prepend(add);
  } else if(aqTab==='equipment'){
    pane.innerHTML='<h3>어항 장비</h3><p class="sub">'+(Object.keys(tk.eq).filter(k=>tk.eq[k]&&AQEQ[k]).map(k=>AQEQ[k].n).join(' · ') || '설치한 장비 없음')+'</p><div class="tank-tools"><button data-tool="eq">장비 관리</button><button data-tool="layout">레이아웃 꾸미기</button><button data-tool="upgrade">수조 확장</button></div>';
    pane.querySelectorAll('button').forEach(b=>b.onclick=()=>aqAct(b.dataset.tool));
  } else if (aqTab === 'water'){
    const H2 = tk.hist; const line = (k, mx, col) => H2.length > 1 ? `<polyline fill="none" stroke="${col}" stroke-width="1.5" points="${H2.map((h, i) => `${i / (H2.length - 1) * 280},${60 - Math.min(1, h[k] / mx) * 58}`).join(' ')}"/>` : '';
    pane.innerHTML = `<div class="ib" style="margin-top:0"><div class="t"><b>수질 기록</b><span class="sub">최근 ${H2.length * 6}시간</span></div><svg viewBox="-4 -4 288 68" style="width:100%;height:90px">${line('nh3', 2, '#FF6B7F')}${line('no2', 3, '#FFC857')}${line('no3', 80, '#8EE07A')}</svg><div class="sub"><span style="color:#FF6B7F">■ 암모니아</span> <span style="color:#FFC857">■ 아질산</span> <span style="color:#8EE07A">■ 질산염</span></div></div>
      <div class="ib"><div class="d" style="line-height:1.6">🐟 물고기 똥·남은 먹이 → <b>암모니아</b>(독) → 박테리아 → <b>아질산</b>(독) → 박테리아 → <b>질산염</b>(약함). 질산염은 수초가 먹거나 <b>환수</b>로만 빠지긔. 새 어항은 박테리아가 없어서 먼저 "물잡이"가 필요하긔.</div></div>`;
  } else {
    pane.innerHTML = `<div class="log">${A.log.map(l => `<div><time>${l.t}</time><span>${l.m}</span></div>`).join('') || '<span class="sub">아직 기록이 없긔</span>'}</div>`;
  }
  if(aqTab==='water'||aqTab==='log'){
    const nav=document.createElement('div');nav.className='journal-tabs';
    for(const [key,label] of [['water','수질 변화'],['log','관찰 기록']]){const b=document.createElement('button');b.textContent=label;b.classList.toggle('sel',key===aqTab);b.onclick=()=>{aqTab=key;renderAqua();};nav.append(b);}pane.prepend(nav);
  }
}
function aqAlert(t){ return t.w.nh3 > .3 || t.w.no2 > .6 || t.fish.some(g => g.sick || g.hun < 20 || g.hp < 40) || t.algae > 60; }
document.querySelectorAll('#aqSeg button').forEach(b => b.onclick = () => { aqTab = b.dataset.a; renderAqua(); });
function aqSay(m){ const el = $('aqBubble'); el.textContent = m; el.classList.remove('off'); clearTimeout(el._t); el._t = setTimeout(() => el.classList.add('off'), 2600); }
function aqAct(k){
  const A = aqInit(), tk = curTank(); if (!tk) return;
  if (k === 'feed'){
    const foods = Object.keys(AQFOOD);
    modal(`<h2>먹이 주기</h2><p class="sub" style="margin:0">물고기마다 좋아하는 먹이가 다르긔. 많이 주면 남은 먹이가 썩어서 암모니아가 올라가니 조금씩!</p><div class="foods">${foods.map(f => { const fans = tk.fish.filter(g => FSI[g.sp].diet[f]).map(g => FSI[g.sp].n); return `<button data-f="${f}" ${(A.food[f] || 0) < 1 ? 'disabled' : ''}>${AQFOOD[f].n} ×${A.food[f] || 0}<small class="fxs">${fans.slice(0, 3).join('·') || '먹는 애 없음'}</small></button>`; }).join('')}</div><div class="sub">먹이 사기</div><div class="foods">${foods.map(f => `<button data-b="${f}" ${S.coins < AQFOOD[f].pack[1] ? 'disabled' : ''}>${AQFOOD[f].n} ${AQFOOD[f].pack[0]}회분 · ${AQFOOD[f].pack[1]}코인</button>`).join('')}</div><button id="mClose">닫기</button>`);
    document.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { const f = b.dataset.f; if ((A.food[f] || 0) < 1) return; A.food[f]--; let ate = 0; tk.fish.forEach(g => { const e = FSI[g.sp].diet[f]; if (e){ g.hun = clamp((g.hun || 0) + 45 * e); g.mood = clamp((g.mood || 60) + 3 * e); ate++; } }); const full = tk.fish.every(g => (g.hun || 0) > 85); tk.food0 += full ? 1 : .3; tk.fx = (tk.fx || []).concat(Array.from({length:10}, () => ({x:30 + rnd() * 100, y:6, c:AQFOOD[f].col, t:60}))); closeModal(); aqSay(ate ? (full ? '배부른데 또 줬긔… 남은 먹이가 썩을 수 있긔' : '와구와구! 다들 몰려들었긔') : '이 먹이는 아무도 안 먹긔'); quest('feed'); save(); renderAqua(); });
    document.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { const f = b.dataset.b, [n, p] = AQFOOD[f].pack; if (S.coins < p) return; spendCoins(p, 'aquarium'); A.food[f] = (A.food[f] || 0) + n; save(); renderTop(); aqAct('feed'); });
  }
  else if (k === 'wc'){ const w = tk.w; w.nh3 *= .7; w.no2 *= .7; w.no3 *= .7; w.t = w.t * .7 + 21 * .3; w.ph = w.ph * .7 + 7.2 * .3; tk.fish.forEach(g => { if (FSI[g.sp].id === 'cory' && g.mood > 60 && g.n >= 3 && rnd() < .2){ const n = 2 + Math.floor(rnd() * 4); g.n += n; aqLog(`시원한 새 물이 들어오자 코리도라스가 알을 낳았긔! 치어 ${n}마리`); } }); aqSay('30% 환수 완료! 수질이 좋아졌긔'); quest('clean'); save(); renderAqua(); }
  else if (k === 'scrub'){ tk.algae = Math.max(0, tk.algae - 40); aqSay('유리 이끼를 박박 닦았긔'); save(); renderAqua(); }
  else if (k === 'trim'){ const over = tk.scape.filter(o => AQD[o.k] && AQD[o.k].plant && (o.g || 0) > 1.1); if (!over.length){ aqSay('아직 다듬을 만큼 안 자랐긔'); return; } let coin = 0; over.forEach(o => { coin += Math.round((o.g - .8) * AQD[o.k].price * .6); o.g = .8; }); addCoins(coin, 'refund'); bump('trim'); aqSay(`수초를 다듬고 잘라낸 줄기를 팔아서 ${coin}코인 벌었긔`); save(); renderTop(); renderAqua(); }
  else if (k === 'layout') openAqBuild();
  else if (k === 'eq') openAqEq();
  else if (k === 'upgrade') openTankUpgrade(tk);
  else if (k === 'view') openTankView(tk);
  else if (k === 'add'){ aqShopTk = A.cur; shopDirectory('fish'); }
  else if (k === 'med'){ if (S.coins < 15) return aqSay('약값 15코인이 부족하긔'); spendCoins(15, 'shop'); tk.fish.forEach(g => { if (g.sick) g.med = 48; }); if (tk.eq.heater) tk.set = Math.min(31, tk.set + 2); aqSay('흰점병 약을 넣고 수온을 2도 올렸긔. 이틀이면 나을 거긔'); save(); renderTop(); renderAqua(); }
  else if (k === 'rename'){ modal('<h2>어항 이름</h2><form id="tankNameForm" class="rename-form"><input id="tankName" aria-label="어항 이름" maxlength="12" required><button class="hi">저장</button><button type="button" id="mClose">취소</button></form>');
    const field = $('tankName'); field.value = tk.name; field.focus(); field.select();
    $('tankNameForm').onsubmit = event => { event.preventDefault(); const name = field.value.trim(); if (!name) return; tk.name = name.slice(0,12); save(); closeModal(); renderAqua(); }; }
}
function openTankUpgrade(tk){
  const old = TANKS[tk.size];
  modal(`<h2>수조 확장</h2><p class="sub">물고기, 여과기, 레이아웃을 새 수조로 옮기긔.</p><div class="all">${Object.entries(TANKS).filter(([, t]) => t.L > old.L).map(([k, t]) => `<button data-up="${k}">${t.n} · ${t.L}L · ${t.price - Math.round(old.price * .8)}코인</button>`).join('') || '<p>이미 가장 큰 수조이긔.</p>'}</div><button id="mClose">닫기</button>`);
  document.querySelectorAll('[data-up]').forEach(b => b.onclick = () => {
    const next = TANKS[b.dataset.up], cost = next.price - Math.round(old.price * .8);
    if (S.coins < cost){ toast('코인이 부족하긔'); return; }
    spendCoins(cost, 'aquarium');
    if (tk.name === old.n) tk.name = next.n;
    tk.size = b.dataset.up;
    save(); closeModal(); renderAll(); renderAqua();
  });
}
const AQLOOK = {
  clear:{n:'맑은 연못', day:['#85D4E6','#388D9E'], night:['#27546D','#142E44']},
  amber:{n:'블랙워터',day:['#9B7547','#422C29'],night:['#57433F','#271E26']},
  dusk:{n:'푸른 달빛',day:['#698ECA','#344685'],night:['#384678','#20274F']},
};
function openTankView(tk){
  modal(`<h2>어항 관상</h2><canvas id="aqViewCv" width="160" height="100"></canvas><div class="tabseg" style="grid-template-columns:repeat(3,1fr)">${Object.entries(AQLOOK).map(([key,look]) => `<button data-look="${key}" class="${(tk.look || 'clear') === key ? 'sel' : ''}">${look.n}</button>`).join('')}</div><button id="mClose">닫기</button>`);
  const cv = $('aqViewCv');
  document.querySelectorAll('[data-look]').forEach(b => b.onclick = () => {
    tk.look = b.dataset.look; save();
    document.querySelectorAll('[data-look]').forEach(tab => tab.classList.toggle('sel', tab === b));
  });
  const controls=document.createElement('div');cv.after(controls);
  controls.innerHTML='<div class="bt"><select id="aqLens" aria-label="관찰 대상"><option value="-1">수조 전경</option>'+tk.fish.map((g,i)=>'<option value="'+i+'">'+FSI[g.sp].n+' 따라가긔</option>').join('')+'</select><button id="aqHold">일시 정지</button><button id="aqShot">사진 남기기</button></div><p id="aqSubject" class="sub"></p><details><summary>관찰 수첩 · 사진</summary><div id="aqNotes"></div></details>';
  const world=document.createElement('canvas');world.height=AQH;let held=false,lastFrame=-1,observed=[];
  const lens=$('aqLens'),notes=$('aqNotes'),status=$('aqSubject');lens.value=String(tk.fish.findIndex(g=>g.sp===tk.focusSp));
  function entries(){notes.replaceChildren();for(const o of (tk.sightings||[])){const p=document.createElement('p');p.textContent='Day '+o.day+' · '+o.title;notes.append(p);}
    for(const o of (aqInit().photos||[]).filter(o=>o.tank===tk.id)){const img=new Image();img.src=o.image;img.alt=o.title;img.style.cssText='width:45%;image-rendering:pixelated';notes.append(img);}
    const hint=document.createElement('p');hint.className='sub';hint.textContent='관찰 주제 · 첫 만남 / 세 마리 가까이 유영 / 바닥 탐색 / 수면 가까이 / 수초 곁 통과. 따라가긔에서 장면을 찍으면 수첩에 남긔.';notes.prepend(hint);}
  function paintScene(){
    aqDraw(world,tk,false);const width=world.width,gi=Number(lens.value),g=tk.fish[gi];
    const swimmers=g?SWIM.get(tk.id+':'+width+':'+gi+g.sp+g.morph):null,lead=swimmers?.[0];
    const zoom=lead?2:1,w=Math.floor(width/zoom),h=AQH/zoom;
    const x=lead?Math.max(0,Math.min(width-w,Math.round(lead.x-w/2))):0,y=lead?Math.max(0,Math.min(AQH-h,Math.round(lead.y-h/2))):0;
    if(cv.width!==width)cv.width=width;const ctx=cv.getContext('2d');ctx.imageSmoothingEnabled=false;ctx.drawImage(world,x,y,w,h,0,0,width,AQH);
    observed=[];
    if(lead){const species=FSI[g.sp].n;observed.push(species+' 첫 관찰');
      if(swimmers.filter(o=>Math.hypot(o.x-lead.x,o.y-lead.y)<22).length>=3)observed.push(species+' · 함께 유영');
      if(lead.y>AQY-12)observed.push(species+' · 바닥 탐색');
      if(lead.y<32)observed.push(species+' · 수면 가까이');
      if(tk.scape.some(o=>!o.pend&&AQD[o.k]?.plant&&Math.abs(tankX(tk,o.x)-lead.x)<12&&lead.y>AQY-25))observed.push(species+' · 수초 사이');
    }
    status.textContent=(observed.at(-1)||'수조 전경')+' · '+(tk.sightings||[]).length+'종의 장면 기록';
  }
  lens.onchange=()=>{tk.focusSp=tk.fish[Number(lens.value)]?.sp;paintScene();save();};
  $('aqHold').onclick=e=>{held=!held;e.target.textContent=held?'다시 재생':'일시 정지';};
  $('aqShot').onclick=()=>{
    const title=observed.at(-1)||'수조 전경',a=aqInit();a.photos=[{id:gid(),tank:tk.id,title,image:cv.toDataURL('image/png')},...(a.photos||[])].slice(0,12);
    tk.sightings||=[];for(const title of observed)if(!tk.sightings.some(o=>o.title===title))tk.sightings.push({title,day:dayOf()});
    if(observed.length)projectProgress('sighting');projectProgress('aquaPhoto');save();entries();toast(title+' 저장');};
  function paint(){if(!$('modal').hidden&&cv.isConnected){if(!held&&lastFrame!==frame){paintScene();lastFrame=frame;}requestAnimationFrame(paint);}}
  entries();paint();
}
function openAqEq(){
  const tk = curTank();
  modal(`<h2>어항 장비</h2><div class="encbuy">${Object.entries(AQEQ).map(([k, Q]) => { const has = !!tk.eq[k], other = Q.slot && Object.keys(AQEQ).find(x => x !== k && AQEQ[x].slot === Q.slot && tk.eq[x]); return `<div class="eb"><div class="en" style="grid-column:1/3"><b>${Q.n}</b><span class="d">${Q.d}</span></div>${has ? '<span class="tagok">설치됨</span>' : `<button class="${S.coins >= Q.price ? 'hi' : ''}" data-eq="${k}" ${S.coins < Q.price ? 'disabled' : ''}>${other ? '교체 ' : ''}<i class="coin"></i> ${Q.price}</button>`}</div>`; }).join('')}</div>
    ${tk.eq.heater ? `<div class="ib"><div class="t"><b>히터 온도</b><span>${tk.set}°C</span></div><div class="bt"><button id="hD">−</button><button id="hU">＋</button></div></div>` : ''}
    <div class="sub" style="margin-top:6px">바닥재는 「레이아웃」에서 깔 수 있긔</div><button id="mClose">닫기</button>`);
  document.querySelectorAll('[data-eq]').forEach(b => b.onclick = () => { const k = b.dataset.eq, Q = AQEQ[k]; if (S.coins < Q.price) return; spendCoins(Q.price, 'aquarium'); if (Q.slot) Object.keys(AQEQ).forEach(x => { if (AQEQ[x].slot === Q.slot) delete tk.eq[x]; }); tk.eq[k] = 1; save(); renderTop(); openAqEq(); renderAqua(); });
  if ($('hD')){ $('hD').onclick = () => { tk.set = Math.max(20, tk.set - 1); save(); openAqEq(); }; $('hU').onclick = () => { tk.set = Math.min(32, tk.set + 1); save(); openAqEq(); }; }
}
function compatWarn(f, tk){
  const w = []; const T = TANKS[tk.size];
  if (f.minW ? T.w < f.minW : f.sz * 4 > T.w * 1.2) w.push(f.minW ? `폭 ${f.minW}cm급 게임 수조 필요` : `${T.n}엔 너무 크긔`);
  if (!tk.eq.heater && f.t[0] > 23) w.push('히터 필요');
  if (tk.fish.some(g => FSI[g.sp].eatsSmall && f.sz <= FSI[g.sp].eatsSmall)) w.push('잡아먹힐 수 있긔');
  if (f.eatsSmall && tk.fish.some(g => FSI[g.sp].sz <= f.eatsSmall)) w.push('작은 물고기를 먹긔');
  if (f.tm === 'aggr' && tk.fish.length) w.push('공격적이긔');
  if (f.cold && tk.fish.some(g => FSI[g.sp].t[0] > 24)) w.push('열대어와 수온이 안 맞긔');
  if (!tk.cycled) w.push('물잡이 전');
  return w;
}
function openFishSell(gi){
  const tk = curTank(), A = aqInit(), grp = tk.fish[gi], f = FSI[grp.sp]; const d = A.market[f.id] == null ? 1 : A.market[f.id];
  const each = Math.max(1, Math.round(f.price * .45 * d * (grp.mood > 70 ? 1.2 : 1))), can = sellable(grp);
  if (!can){ toast(f.br === 'colony' ? `유지 수량 ${grp.res || 10}마리를 넘는 만큼만 팔 수 있긔` : '🏷️ 판매 대기로 지정한 무리만 팔 수 있긔'); return; }
  modal(`<h2>${f.n} 분양</h2><p class="sub" style="margin:0">${f.morphs[grp.morph].n} · ${grp.n}마리 · 한 마리 ${each}코인 (시장 수요 ${Math.round(d * 100)}%, 기분 좋으면 +20%)</p><p class="sub" style="margin:0;line-height:1.6">${f.fact}</p><div class="bt">${[1, 5, 10, can].filter((n, i, a) => n <= can && a.indexOf(n) === i).map(n => `<button data-n="${n}" class="hi">${n === grp.n ? '전부' : n + '마리'} +${each * n}</button>`).join('')}</div><button id="mClose">닫기</button>`);
  document.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { const n = +b.dataset.n; if (n > sellable(grp)) return; grp.n -= n; addCoins(each * n, 'fish_sale'); { const ed = econDay(); const r = Math.min(Math.max(0, 10 - (ed.repAq || 0)), Math.ceil(n / 5)); if (r > 0){ ed.repAq = (ed.repAq || 0) + r; S.rep = S.rep || {xp:0}; S.rep.xp += r; } } A.market[f.id] = Math.max(.2, d - n * .03); bump('fishsold', n); aqLog(`${f.n} ${n}마리를 분양 보내고 ${each * n}코인 받았긔`); tk.fish = tk.fish.filter(g => g.n > 0); closeModal(); save(); renderTop(); renderAqua(); });
}
/* ---------- 레이아웃 꾸미기 (드래그, 미리보기 구매, 보관함) ---------- */
let qSel = -1, qDrag = null, qTab = 'hard';
const QCAT = {screen:['백스크린', []], sub:['바닥재', []], hard:['돌·유목', ['seiryu', 'dragon', 'wood', 'cave', 'arch']], fg:['전경 수초', ['moss', 'cuba']], mid:['중경 수초', ['anubias', 'crypt']], bg:['후경 수초', ['rotala', 'vallis', 'float']], inv:['보관함', []]};