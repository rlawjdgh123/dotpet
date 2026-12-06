/* ================= 내 방 꾸미기 ================= */
/* 방 단계(방 넓히기): 칸 수와 쾌적도 한도는 여기서 정하고, 기능은 32번 파일 */
const ROOM_LV = [
  {n:'원룸', price:0, enc:12, tank:6, cf:60, fx:'', d:'처음 시작하는 방'},
  {n:'투룸', price:2000, enc:15, tank:7, cf:75, fx:'사육 선반', d:'사육장을 선반에 정리해서 사육장이 15% 천천히 더러워지긔'},
  {n:'거실 있는 집', price:5000, enc:18, tank:8, cf:90, fx:'어항 작업실', d:'작업대에서 다듬어서 어항 감정가(판매·박람회)가 10% 올라가긔'},
  {n:'사육실 딸린 집', price:12000, enc:24, tank:10, cf:110, fx:'항온 사육실', d:'모든 사육장 온도가 적정 범위로 천천히 저절로 맞춰지긔'},
];
const WALLS = {dusk:{n:'황혼 갤러리',price:165,c:['#655477','#76628A']}, ink:{n:'청록 전시실',price:165,c:['#355C61','#47747A']}, cream:{n:'크림 벽지', price:0, c:['#E8DCC0', '#D8C8A8']}, mint:{n:'민트 벽지', price:80, c:['#BFE0CC', '#A8CCB8']}, night:{n:'밤하늘 벽지', price:120, c:['#2E2A50', '#3A3462']}, jungle:{n:'정글 벽지', price:150, c:['#3E6A40', '#4E7E4E']}, brick:{n:'벽돌 벽', price:140, c:['#A8584A', '#8A4438']}};
const FLOORS = {walnut:{n:'월넛 마루',price:140,c:['#694C3C','#53372E']}, slate:{n:'차콜 석재',price:140,c:['#51515B','#3E3D48']}, wood:{n:'원목 마루', price:0, c:['#A8784A', '#8A5E36']}, tile:{n:'타일', price:90, c:['#D8D8D2', '#B8B8B2']}, carpet:{n:'카펫', price:110, c:['#7A5AA8', '#6A4A98']}, grass:{n:'인조잔디', price:100, c:['#5EA84A', '#4E9A3A']}};
const FURN = {
  reeds:{n:'키 큰 수변 화분',price:95,cf:4,fl:1,w:7,h:28,d(g,x,y){ g.fillStyle='#655374'; g.fillRect(x-5,y-8,10,8); for(let i=0;i<5;i++){g.fillStyle=i%2?'#79A965':'#527D59';g.fillRect(x-4+i*2,y-26+i%3*3,2,17);g.fillRect(x-6+i*2,y-24+i%3*3,4,2);} }},
  gallery:{n:'갤러리 액자',price:120,cf:4,w:14,h:15,wall:1,d(g,x,y){g.fillStyle='#B88E62';g.fillRect(x-14,y-15,28,15);g.fillStyle='#233C48';g.fillRect(x-12,y-13,24,11);g.fillStyle='#73AFA9';g.fillRect(x-8,y-8,16,4);g.fillStyle='#F3DC95';g.fillRect(x+5,y-12,3,3);}},
  rug:{n:'동그란 러그', price:60, cf:4, fl:1, w:22, h:6, d(g, x, y){ E(g, x, y - 3, 22, 6, '#C86A5A'); E(g, x, y - 3, 17, 4.4, '#E8A070'); E(g, x, y - 3, 10, 2.6, '#F2D08A'); }},
  sofa:{n:'소파', price:180, cf:10, fl:1, w:18, h:16, d(g, x, y){ R(g, x - 18, y - 14, 36, 8, '#5A7AB8'); R(g, x - 18, y - 14, 36, 2, '#7A9AD8'); R(g, x - 20, y - 10, 4, 10, '#4A6AA8'); R(g, x + 16, y - 10, 4, 10, '#4A6AA8'); R(g, x - 16, y - 7, 32, 5, '#6A8AC8'); R(g, x - 17, y - 2, 2, 2, '#3A2A1E'); R(g, x + 15, y - 2, 2, 2, '#3A2A1E'); }},
  desk:{n:'책상 & 모니터', price:150, cf:6, fl:1, w:15, h:24, d(g, x, y){ R(g, x - 15, y - 12, 30, 3, '#8A5A34'); R(g, x - 14, y - 9, 2, 9, '#6A4428'); R(g, x + 12, y - 9, 2, 9, '#6A4428'); R(g, x - 7, y - 24, 14, 10, '#1A1A22'); R(g, x - 6, y - 23, 12, 8, '#1D6F42'); R(g, x - 5, y - 22, 4, 1, '#FFFFFF'); R(g, x - 5, y - 20, 8, 1, '#8ED8A8'); R(g, x - 1, y - 14, 2, 2, '#2A2A30'); }},
  plant:{n:'큰 화분', price:70, cf:5, fl:1, w:7, h:24, d(g, x, y){ R(g, x - 5, y - 8, 10, 8, '#C8784A'); R(g, x - 5, y - 8, 10, 2, '#E0905A'); [[-8, -20], [0, -24], [7, -19], [-4, -16], [4, -14]].forEach(([a, b]) => { E(g, x + a, y + b, 4, 2.4, '#4E9A3A'); E(g, x + a - 1, y + b - 1, 2, 1, '#7ACB5A'); R(g, x + Math.round(a / 2), y + Math.round(b / 2) - 4, 1, Math.round(-b / 2) - 4, '#3E7A30'); }); }},
  lamp:{n:'스탠드 조명', price:60, cf:4, fl:1, w:6, h:30, d(g, x, y){ R(g, x - 4, y - 2, 8, 2, '#2A2A30'); R(g, x, y - 26, 1, 24, '#3A3A40'); R(g, x - 5, y - 32, 11, 6, '#F2D08A'); R(g, x - 4, y - 31, 9, 4, '#FFE8A8'); g.fillStyle = 'rgba(255,230,160,.18)'; g.fillRect(x - 12, y - 26, 25, 26); }},
  shelf:{n:'책장', price:120, cf:5, fl:1, w:11, h:30, d(g, x, y){ R(g, x - 11, y - 30, 22, 30, '#7A4E2C'); for (let k = 0; k < 3; k++){ R(g, x - 9, y - 27 + k * 9, 18, 7, '#4A2E18'); for (let i = 0; i < 6; i++) R(g, x - 8 + i * 3, y - 26 + k * 9 + (i % 2), 2, 6 - (i % 2), ['#C84A4A', '#4A8AC8', '#E8C84A', '#5EA84A', '#A86AC8', '#E8E0D0'][(i + k) % 6]); } }},
  fridge:{n:'먹이 냉장고', price:140, cf:3, fl:1, w:8, h:28, d(g, x, y){ R(g, x - 8, y - 28, 16, 28, '#E8ECF0'); R(g, x - 8, y - 28, 16, 1, '#FFFFFF'); R(g, x - 8, y - 17, 16, 1, '#A8B0B8'); R(g, x + 4, y - 25, 1, 5, '#8A929A'); R(g, x + 4, y - 14, 1, 6, '#8A929A'); R(g, x - 5, y - 26, 6, 3, '#FFD447'); }},
  cat:{n:'고양이 쿠션', price:90, cf:6, fl:1, w:9, h:9, d(g, x, y, f){ E(g, x, y - 2, 9, 3, '#C86A8A'); E(g, x, y - 5, 6, 4, '#F2F0EA'); E(g, x + 5, y - 8, 3, 3, '#F2F0EA'); R(g, x + 3, y - 11, 1, 2, '#F2F0EA'); R(g, x + 6, y - 11, 1, 2, '#F2F0EA'); R(g, x + 5, y - 8, 1, 1, '#1A1410'); R(g, x - 6, y - 6, 4, 1, '#F2F0EA'); }},
  poster:{n:'도마뱀 포스터', price:40, cf:3, wall:1, w:9, h:13, d(g, x, y){ R(g, x - 9, y - 13, 18, 13, '#F2EEDC'); R(g, x - 8, y - 12, 16, 11, '#8ED8A8'); R(g, x - 6, y - 7, 9, 3, '#E8C04A'); R(g, x + 3, y - 8, 3, 3, '#E8C04A'); R(g, x + 4, y - 8, 1, 1, '#1A1410'); R(g, x - 9, y - 6, 4, 1, '#E8C04A'); }},
  window:{n:'창문', price:100, cf:6, wall:1, w:13, h:18, d(g, x, y){ R(g, x - 13, y - 18, 26, 18, '#F2EEDC'); R(g, x - 11, y - 16, 22, 14, isNight() ? '#1E2450' : '#8AC8F0'); R(g, x - 1, y - 16, 2, 14, '#F2EEDC'); R(g, x - 11, y - 10, 22, 1, '#F2EEDC'); if (isNight()){ R(g, x + 5, y - 14, 2, 2, '#FFF2B0'); } else { R(g, x - 8, y - 13, 5, 2, '#FFFFFF'); } }},
  clock:{n:'벽시계', price:35, cf:2, wall:1, w:5, h:10, d(g, x, y){ E(g, x, y - 5, 5, 5, '#3A3A40'); E(g, x, y - 5, 4, 4, '#F2EEDC'); const h = hourOf(); R(g, x, y - 5, 1, 1, '#1A1410'); R(g, x + Math.round(Math.sin(h / 12 * Math.PI * 2) * 2), y - 5 - Math.round(Math.cos(h / 12 * Math.PI * 2) * 2), 1, 1, '#C84A4A'); }},
  neon:{n:'네온사인', price:160, cf:7, wall:1, w:16, h:9, d(g, x, y, f){ const on = !f || f % 40 > 3; g.fillStyle = on ? 'rgba(255,90,180,.25)' : 'rgba(0,0,0,0)'; g.fillRect(x - 18, y - 11, 36, 12); R(g, x - 16, y - 9, 32, 8, '#1A1428'); const c = on ? '#FF6ACB' : '#6A3A5A'; [[-14, 3, 1, 4], [-14, 0, 3, 1], [-12, 0, 1, 2], [-14, 2, 3, 1], [-12, 3, 1, 2]].forEach(([a, b, w, h]) => R(g, x + a, y - 8 + b, w, h, c)); for (let i = 0; i < 6; i++) R(g, x - 9 + i * 4, y - 8 + (i % 2), 2, 5 - (i % 2), i % 2 ? '#6AE8FF' : c); }},
  aqua:{n:'작은 어항', price:110, cf:5, fl:1, w:9, h:16, d(g, x, y, f){ R(g, x - 10, y - 4, 20, 4, '#6A4428'); R(g, x - 9, y - 16, 18, 12, '#9AD8F0'); R(g, x - 9, y - 16, 18, 2, '#C8ECF8'); R(g, x - 7, y - 7, 2, 3, '#4E9A3A'); R(g, x + 5, y - 8, 1, 4, '#4E9A3A'); const fx = x - 4 + ((f || 0) >> 3) % 8; R(g, fx, y - 11, 3, 2, '#FF8A3A'); R(g, fx - 1, y - 11, 1, 2, '#E86A2A'); }},
};
let rTab = 'furn', rSel = -1, rDrag = null;
function roomComfort(){ const r = S.room; let c = (r.items || []).filter(o => !o.pend).reduce((t, o) => t + ((FURN[o.k] || {}).cf || 0), 0); if (r.wall !== 'cream') c += 3; if (r.floor !== 'wood') c += 3; return Math.min(comfortCap(), c + (typeof roomExtraComfort === 'function' ? roomExtraComfort() : 0)); }
function roomMood(){ return Math.round(roomComfort() / 12 * 10) / 10 + (typeof roomSetOn === 'function' && roomSetOn('jungle') ? .3 : 0); }
const TCACHE = new Map();
function thumbCache(p){ const k = [p.sp, p.morph, p.stage].join('|'); let c = TCACHE.get(k); if (!c){ c = document.createElement('canvas'); drawThumb(c, p.sp, false, p.morph, p.stage); TCACHE.set(k, c); } return c; }
function thumbInto(cv, p){ const c = thumbCache(p); if (cv.width !== c.width) cv.width = c.width; if (cv.height !== c.height) cv.height = c.height; cv.style.imageRendering = 'auto'; const g = cv.getContext('2d'); g.clearRect(0, 0, cv.width, cv.height); g.drawImage(c, 0, 0); }
/* ================= 내 방 2.0 =================
   사육장·어항을 방 어디든 끌어다 놓고 받침(서랍장·철제 스탠드·선반·바닥)을 고르긔.
   사육장 안에는 실제 배경·바닥재와 움직이는 친구가 보이고, 어항은 실시간으로 헤엄치긔. 밤엔 조명이 은은하게 빛나긔 */
const RW = 240, RH = 150, RFL = 84;
const RK = 4;   // 방 캔버스는 RK배 크기로 그리긔: 방 안 생물(반 크기)·2배 그림도 픽셀이 안 빠지게
// 새 가구 (기존 FURN에 추가)
Object.assign(FURN, {
  cwin:{n:'커튼 창문', price:130, cf:7, wall:1, w:17, h:24, d(g, x, y){ R(g, x - 13, y - 22, 26, 20, '#F2EEDC'); R(g, x - 11, y - 20, 22, 16, isNight() ? '#1E2450' : '#9AD0F2'); if (!isNight()){ R(g, x - 9, y - 18, 6, 2, '#FFFFFF'); R(g, x + 3, y - 15, 4, 1, '#FFFFFF'); } else { R(g, x + 5, y - 17, 2, 2, '#FFF2B0'); R(g, x - 6, y - 12, 1, 1, '#FFF2B0'); } R(g, x - 1, y - 20, 2, 16, '#F2EEDC'); R(g, x - 17, y - 24, 34, 2, '#7A5232'); for (const s of [-1, 1]){ for (let i = 0; i < 6; i++) R(g, x + s * (12 + i % 2) - (s < 0 ? 4 : 0), y - 22 + i * 4, 4, 4, i % 2 ? '#C85A5A' : '#D86A6A'); R(g, x + s * 13 - 1, y - 2, 3, 3, '#B84A4A'); } }},
  frame:{n:'게코 액자', price:45, cf:3, wall:1, w:8, h:11, d(g, x, y){ R(g, x - 8, y - 11, 16, 11, '#8A5A34'); R(g, x - 6, y - 9, 12, 7, '#F2E8D0'); R(g, x - 4, y - 6, 6, 2, '#E8B848'); R(g, x + 2, y - 7, 2, 2, '#E8B848'); R(g, x + 3, y - 7, 1, 1, '#1A1410'); R(g, x - 5, y - 5, 2, 1, '#E8B848'); R(g, x - 1, y - 4, 2, 1, '#E8B848'); }},
  wshelf:{n:'벽 선반', price:70, cf:4, wall:1, w:15, h:12, d(g, x, y){ R(g, x - 15, y - 2, 30, 2, '#8A5A34'); R(g, x - 12, y, 2, 3, '#6A4428'); R(g, x + 10, y, 2, 3, '#6A4428'); R(g, x - 12, y - 7, 6, 5, '#C8784A'); E(g, x - 9, y - 10, 4, 3, '#4E9A3A'); E(g, x - 10, y - 11, 2, 1, '#7ACB5A'); R(g, x - 2, y - 8, 4, 6, '#BFE0F0'); R(g, x - 2, y - 8, 4, 1, '#8A5A34'); R(g, x - 1, y - 5, 2, 2, '#E8B848'); R(g, x + 5, y - 6, 3, 4, '#E8E0D0'); R(g, x + 9, y - 9, 3, 7, '#4A8AC8'); R(g, x + 12, y - 8, 2, 6, '#C84A4A'); }},
  hang:{n:'행잉 플랜트', price:65, cf:4, wall:1, w:7, h:26, d(g, x, y){ R(g, x, y - 26, 1, 14, '#8A7A60'); R(g, x - 4, y - 12, 9, 6, '#E8D8B8'); R(g, x - 4, y - 12, 9, 1, '#F2E8D0'); for (let i = 0; i < 7; i++){ const yy = y - 8 + i * 2 + (i % 2); R(g, x - 5 + (i * 3) % 11, yy, 2, 2, i % 2 ? '#4E9A3A' : '#6ABA4A'); } E(g, x - 2, y - 13, 3, 2, '#5EAA3E'); E(g, x + 3, y - 13, 3, 2, '#4E9A3A'); }},
  lights:{n:'줄전구', price:85, cf:6, wall:1, glow:'#FFD27A', w:26, h:8, d(g, x, y, f){ for (let i = -26; i <= 26; i++){ const yy = y - 8 + Math.round((1 - (i / 26) ** 2) * 5); R(g, x + i, yy, 1, 1, '#3A3A3A'); if ((i + 26) % 6 === 0){ const on = ((i + 26) / 6 + Math.floor((f || 0) / 16)) % 4 !== 0; R(g, x + i, yy + 1, 2, 2, on ? '#FFE08A' : '#C8A060'); } } }},
  table:{n:'원목 테이블', price:90, cf:5, fl:1, w:14, h:14, d(g, x, y){ R(g, x - 14, y - 12, 28, 3, '#B07A48'); R(g, x - 14, y - 12, 28, 1, '#C8925A'); R(g, x - 12, y - 9, 2, 9, '#7A5232'); R(g, x + 10, y - 9, 2, 9, '#7A5232'); R(g, x - 4, y - 16, 4, 4, '#F2EEDC'); R(g, x, y - 15, 1, 2, '#F2EEDC'); R(g, x - 3, y - 16, 2, 1, '#8A5A34'); R(g, x + 4, y - 14, 6, 2, '#5A7AB8'); }},
  beanbag:{n:'빈백', price:110, cf:7, fl:1, w:12, h:12, d(g, x, y){ E(g, x, y - 5, 12, 6, '#E8A04A'); E(g, x - 2, y - 7, 9, 5, '#F2B860'); E(g, x - 4, y - 9, 4, 2, '#F8D08A'); }},
  drawer:{n:'서랍장', price:120, cf:5, fl:1, w:12, h:28, d(g, x, y){ R(g, x - 12, y - 20, 24, 20, '#C8925A'); for (let k = 0; k < 3; k++){ R(g, x - 10, y - 18 + k * 6, 20, 5, '#B07A48'); R(g, x - 2, y - 16 + k * 6, 4, 1, '#E8D8B8'); } R(g, x - 12, y - 20, 24, 1, '#E0AA70'); R(g, x - 8, y - 26, 6, 6, '#E8E0D0'); E(g, x - 5, y - 28, 4, 3, '#4E9A3A'); R(g, x + 3, y - 25, 6, 5, '#F2D08A'); R(g, x + 4, y - 27, 4, 2, '#FFF2C8'); }},
  feedrack:{n:'먹이 선반', price:100, cf:3, fl:1, w:11, h:24, d(g, x, y){ R(g, x - 11, y - 24, 22, 24, '#5A5A64'); for (let k = 0; k < 3; k++){ R(g, x - 10, y - 22 + k * 8, 20, 1, '#8A8A94'); for (let i = 0; i < 3; i++){ R(g, x - 9 + i * 6, y - 21 + k * 8, 5, 6, '#E8E4DC'); R(g, x - 9 + i * 6, y - 21 + k * 8, 5, 1, ['#E8B848', '#5EA84A', '#C84A4A'][(i + k) % 3]); R(g, x - 8 + i * 6, y - 18 + k * 8, 1, 1, '#6A4A2A'); } } }},
  rug2:{n:'체크 러그', price:70, cf:4, fl:1, w:24, h:8, d(g, x, y){ for (let j = 0; j < 7; j++) for (let i = 0; i < 24; i++){ g.fillStyle = (Math.floor(i / 3) + Math.floor(j / 2)) % 2 ? '#5A8A6A' : '#E8E0C8'; g.fillRect(x - 24 + i * 2, y - 7 + j, 2, 1); } }},
});
/* ================= 내 방 2.0: 새 가구 · 세트 효과 · 가구 기능 · 방 산책 · 손님 ================= */
Object.assign(FURN, {
  vinewall:{n:'덩굴 벽장식', price:75, cf:4, wall:1, w:16, h:18, d(g, x, y){ for (let i = -15; i <= 15; i += 3){ const h = 6 + ((i * 7 + 21) % 11); for (let j = 0; j < h; j++){ R(g, x + i + Math.round(Math.sin(j / 3 + i) * 1), y - 18 + j, 1, 1, '#3E7A3A'); if (j % 3 === 0) E(g, x + i + 1, y - 18 + j, 1.6, 1, j % 2 ? '#5EA04A' : '#7AC05A'); } } R(g, x - 16, y - 19, 32, 2, '#6A4428'); }},
  monpot:{n:'몬스테라 화분', price:95, cf:5, fl:1, w:11, h:28, d(g, x, y){ R(g, x - 6, y - 9, 12, 9, '#E8E0D0'); R(g, x - 6, y - 9, 12, 2, '#F8F2E8'); R(g, x - 6, y - 2, 12, 2, '#C8C0B0'); [[-9, -24, 6], [3, -27, 7], [8, -16, 5], [-6, -15, 5]].forEach(([a, b, r], i) => { R(g, x, y - 9, 1, 1, '#3A6A2A'); for (let t = 0; t < 1; t += .1) R(g, x + a * t * .6, y - 9 + (b + 9) * t * .6, 1, 1, '#3A6A2A'); E(g, x + a, y + b, r, r * .75, i % 2 ? '#3E8A3A' : '#4EA04A'); R(g, x + a - 1, y + b - r * .4, 1, r * .7, '#2A5A22'); R(g, x + a + 2, y + b, 2, 1, '#2A5A22'); }); }},
  terralamp:{n:'테라리움 무드등', price:110, cf:6, fl:1, glow:'#9AF0A8', w:7, h:16, d(g, x, y){ R(g, x - 6, y - 3, 12, 3, '#5A4030'); E(g, x, y - 9, 6, 7, '#B8E8D8'); E(g, x, y - 8, 5, 5.5, '#D8F4EA'); R(g, x - 4, y - 5, 8, 2, '#6A4A2A'); E(g, x - 1, y - 8, 2, 3, '#4EA04A'); E(g, x + 2, y - 7, 1.5, 2, '#7AC05A'); R(g, x - 2, y - 16, 4, 1, '#3A3A3A'); }},
  coffee:{n:'커피머신', price:120, cf:5, fl:1, w:8, h:20, d(g, x, y){ R(g, x - 10, y - 8, 20, 8, '#8A5A34'); R(g, x - 10, y - 8, 20, 1, '#A87A4A'); R(g, x - 6, y - 20, 12, 12, '#2A2A30'); R(g, x - 5, y - 19, 10, 3, '#4A4A54'); R(g, x - 2, y - 13, 4, 1, '#C8C8D0'); R(g, x - 2, y - 11, 4, 3, '#F2EEE6'); R(g, x - 1, y - 10, 2, 1, '#6A3A1A'); R(g, x + 3, y - 18, 1, 1, '#E8402A'); }},
  chair:{n:'카페 의자', price:55, cf:3, fl:1, w:6, h:16, d(g, x, y){ R(g, x - 5, y - 16, 2, 16, '#3A3A40'); R(g, x - 5, y - 16, 9, 2, '#3A3A40'); R(g, x - 5, y - 8, 11, 2, '#B07A48'); R(g, x + 4, y - 7, 2, 7, '#3A3A40'); }},
  menu:{n:'칠판 메뉴판', price:45, cf:3, wall:1, w:10, h:13, d(g, x, y){ R(g, x - 10, y - 13, 20, 13, '#8A5A34'); R(g, x - 9, y - 12, 18, 11, '#2A3A2E'); for (let i = 0; i < 4; i++) R(g, x - 7, y - 10 + i * 2.5, 6 + (i * 5) % 8, 1, '#E8E8DC'); R(g, x + 4, y - 9, 3, 3, '#F2C84A'); }},
  micro:{n:'현미경 책상', price:140, cf:5, fl:1, w:14, h:22, d(g, x, y){ R(g, x - 14, y - 12, 28, 3, '#D8D8DC'); R(g, x - 13, y - 9, 2, 9, '#8A8A94'); R(g, x + 11, y - 9, 2, 9, '#8A8A94'); R(g, x - 4, y - 14, 8, 2, '#2A2A32'); R(g, x - 1, y - 22, 3, 8, '#3A3A44'); R(g, x - 3, y - 23, 6, 2, '#2A2A32'); R(g, x + 1, y - 17, 3, 1, '#5A5A64'); R(g, x + 6, y - 15, 5, 3, '#E8F0F8'); R(g, x + 7, y - 14, 3, 1, '#8AD8F0'); }},
  incub:{n:'인큐베이터', price:160, cf:4, fl:1, glow:'#FFB070', w:9, h:18, d(g, x, y){ R(g, x - 9, y - 18, 18, 18, '#E8ECF0'); R(g, x - 9, y - 18, 18, 1, '#FFFFFF'); R(g, x - 7, y - 15, 14, 10, '#3A2A22'); R(g, x - 6, y - 14, 12, 8, '#6A4030'); for (let i = 0; i < 3; i++) E(g, x - 4 + i * 4, y - 9, 1.5, 2, '#F2EEDC'); R(g, x - 6, y - 4, 4, 2, '#2A2A30'); R(g, x - 5, y - 4, 2, 1, '#E8302A'); }},
  wboard:{n:'사육 화이트보드', price:60, cf:3, wall:1, w:14, h:12, d(g, x, y){ R(g, x - 14, y - 12, 28, 12, '#B8B8C0'); R(g, x - 13, y - 11, 26, 10, '#F8F8F4'); for (let i = 0; i < 3; i++) R(g, x - 11, y - 9 + i * 3, 10 + i * 3, 1, ['#2A4AC8', '#E8302A', '#2A8A3A'][i]); R(g, x + 5, y - 9, 5, 5, '#F2E06A'); }},
  bubble:{n:'버블 램프', price:90, cf:5, fl:1, glow:'#8AD8FF', w:5, h:26, d(g, x, y, f){ R(g, x - 4, y - 4, 8, 4, '#3A3A44'); R(g, x - 3, y - 24, 6, 20, '#8AD8F0'); R(g, x - 3, y - 24, 1, 20, '#C8F0FA'); R(g, x - 4, y - 26, 8, 2, '#3A3A44'); for (let i = 0; i < 4; i++){ const by = y - 6 - ((i * 6 + (f || 0) / 3) % 18); E(g, x + (i % 2 ? 1 : -1), by, 1, 1, '#F2FAFF'); } }},
  fposter:{n:'열대어 포스터', price:40, cf:3, wall:1, w:9, h:13, d(g, x, y){ R(g, x - 9, y - 13, 18, 13, '#F2EEDC'); R(g, x - 8, y - 12, 16, 11, '#4A8AC8'); E(g, x - 1, y - 7, 4, 2.5, '#F2803A'); R(g, x + 3, y - 9, 3, 5, '#F2803A'); R(g, x - 3, y - 8, 1, 1, '#1A1A22'); for (let i = 0; i < 3; i++) R(g, x - 6 + i * 5, y - 3, 1, 2, '#3E8A3A'); }},
  aqshelf:{n:'어항 선반장', price:130, cf:5, fl:1, w:13, h:26, d(g, x, y, f){ R(g, x - 13, y - 26, 26, 26, '#4A3A2E'); R(g, x - 12, y - 25, 24, 11, '#8AD0E8'); R(g, x - 12, y - 25, 24, 2, '#C8ECF8'); R(g, x - 12, y - 16, 24, 2, '#D8C49A'); const fx = ((f || 0) % 40) / 2; R(g, x - 10 + fx, y - 21, 3, 2, '#F2803A'); R(g, x + 6 - fx / 2, y - 19, 2, 1, '#E8302A'); R(g, x - 12, y - 12, 24, 1, '#2A2018'); for (let k = 0; k < 2; k++) R(g, x - 10 + k * 11, y - 9, 8, 7, '#5A4A3A'); }},
});
const RSETS = {
  jungle:{n:'정글 세트', items:['plant', 'reeds', 'hang', 'vinewall', 'monpot', 'terralamp'], fx:'모든 친구 기분 +0.3/시간 추가'},
  cafe:{n:'카페 세트', items:['table', 'beanbag', 'sofa', 'lights', 'coffee', 'chair', 'menu'], fx:'최대 체력 +10'},
  lab:{n:'연구실 세트', items:['desk', 'shelf', 'fridge', 'feedrack', 'micro', 'incub', 'wboard'], fx:'동물병원비 −30%'},
  aqua:{n:'아쿠아 세트', items:['aqua', 'gallery', 'bubble', 'fposter', 'aqshelf'], fx:'어항 물고기 기분이 매시간 조금씩 오르긔'},
};
const RFX = {clock:'약속 1시간 전에 알려 주긔', fridge:'매일 아침 먹이 1회분이 냉장고에서 나오긔', shelf:'상담 알바 급여 +5%', desk:'원정 의뢰 보상 +10%', sofa:'최대 체력 +5', beanbag:'최대 체력 +5', window:'낮에 쾌적도 +2', cwin:'낮에 쾌적도 +2', lamp:'밤에 쾌적도 +2', lights:'밤에 쾌적도 +2', neon:'밤에 쾌적도 +2', incub:'알·새끼 보관함 부화 시간 −10%', cat:'방 산책 친구가 쿠션에서 낮잠을 자긔'};
function roomHas(k){ return !!(S.room && (S.room.items || []).some(o => o.k === k && !o.pend)); }
function roomSetCount(id){ return RSETS[id].items.filter(roomHas).length; }
function roomSetOn(id){ return roomSetCount(id) >= 3; }
function roomExtraComfort(){ let c = 0; if (!S.room) return 0; if (!isNight() && (roomHas('window') || roomHas('cwin'))) c += 2; if (isNight() && (roomHas('lamp') || roomHas('lights') || roomHas('neon'))) c += 2; return c; }
/* 방 산책 · 손님 */
const RWALK = new Map();
function roomWalkers(){ return S.pets.filter(p => { if(isMissing(p))return false; const sp = SPI[p.sp]; if (!sp || sp.aq || sp.colony || boarded(p) || p.sick) return false; if (ROD[p.sp]) return (p.tame || 0) >= 4; return ['liz', 'turt'].includes(sp.g) && bondLv(p) >= 4; }).slice(0, 3); }
function roomWalkDraw(g, list){ const ws = roomWalkers(); ws.forEach((p, i) => { let w = RWALK.get(p.id); if (!w){ w = {x:40 + i * 50, y:RFL + 30 + i * 12, tx:120, ty:RFL + 40, dir:1, nap:0}; RWALK.set(p.id, w); }
    if (!awake(SPI[p.sp]) || p.fastK==='brum'){ list.push({y:w.y,walk:{p,w,pose:'sleep',action:'idle'}}); return; }
    const previousX=w.x, previousY=w.y;
    if (Math.hypot(w.tx - w.x, w.ty - w.y) < 1.5){ if (rnd() < .02){ const cat = roomHas('cat') && rnd() < .4 && (S.room.items || []).find(o => o.k === 'cat'); w.tx = cat ? cat.x : 20 + rnd() * (RW - 40); w.ty = cat ? cat.y : RFL + 14 + rnd() * (RH - RFL - 20); } }
    else { const sp = ROD[p.sp] ? .45 : .2; const dx = w.tx - w.x, dy = w.ty - w.y, d = Math.hypot(dx, dy); w.x += dx / d * sp; w.y += dy / d * sp; w.dir = dx > 0 ? 1 : -1; }
    list.push({y:w.y, walk:{p,w,pose:'idle',action:w.x!==previousX || w.y!==previousY ? 'walk' : 'idle'}}); }); }
function roomWalkPaint(g, it){
  const {p,w,pose,action}=it.walk;
  const step=pose==='sleep' ? 0 : Math.floor(frame/(action==='walk' ? 3 : 12))%4;
  const b=petSprite(p,step,pose,{artAction:action,noTail:p.tail===false});
  const x=Math.round(w.x), y=Math.round(w.y);
  g.fillStyle='rgba(30,20,10,.2)'; g.fillRect(x-8,y-1,16,2);
  g.save(); g.imageSmoothingEnabled=false;
  g.translate(x,y); g.scale(.5,.5); b.draw(g,-42,-46,w.dir<0); g.restore();
}
function roomVisitorPaint(g){ const V = S.vn && S.vn.pend && S.vn.pend.find(p => p.type === 'visit'); if (!V) return; const x = 18, y = RFL + 26, col = {pet0:'#6A4A2A', pet1:'#C8C8D0', pet2:'#C8783A', aq0:'#3A4A8A', aq1:'#2A2A30', work:'#8A6A4A', rival:'#1A1A22'}[V.key] || '#3A3A3A';
  R(g, x - 4, y - 22, 8, 8, '#F2D2B0'); R(g, x - 5, y - 24, 10, 4, col); R(g, x - 5, y - 14, 10, 10, ['#5E8A5A', '#3A3A4A', '#E8A040', '#4A7AB8', '#3A5A6A', '#8A5A34', '#B8302A'][VN_KEYS.indexOf(V.key)] || '#5A5A6A'); R(g, x - 4, y - 4, 3, 4, '#2A2A30'); R(g, x + 1, y - 4, 3, 4, '#2A2A30'); R(g, x - 2, y - 19, 1, 1, '#1A1A22'); R(g, x + 2, y - 19, 1, 1, '#1A1A22');
  if (frame % 20 < 14){ R(g, x + 6, y - 32, 18, 9, '#FFFDF3'); R(g, x + 8, y - 29, 2, 2, '#E8402A'); R(g, x + 12, y - 29, 2, 2, '#E8402A'); R(g, x + 16, y - 29, 2, 2, '#E8402A'); } }
function vnVisit(p){ const N = NPC[p.key], V = vnState(), rel = vnRel(p.key), cf = roomComfort(), sets = Object.keys(RSETS).filter(roomSetOn), walk = roomWalkers();
  const lines = [cf >= 40 ? '와… 방이 진짜 아늑하네요. 여기서 살고 싶어요.' : cf >= 20 ? '깔끔하고 좋은데요? 애들이 편해 보여요.' : '아직 가구가 좀 적네요. 그래도 애들 사육장은 잘 해 놨어요.'];
  if (sets.length) lines.push(`${sets.map(s => RSETS[s].n).join(', ')}… 취향 확실하네요.`);
  if (walk.length) lines.push(`${walk[0].name}이(가) 방을 돌아다니네요! 엄청 잘 따르는데요?`);
  const gpool = Object.keys(FURN).filter(k => !roomHas(k)), gift = gpool.length ? pick(gpool) : 'plant';
  modal(`<h2>🚪 ${N.name}의 방문</h2>${vnPic(p.key)}<p><b>${N.name}</b> ${lines.join(' ')}</p><div class="all"><button data-vv="0">차 대접하기</button><button data-vv="1">사육장 구경시켜 주기</button><button data-vv="2">방 꾸미기 조언 구하기</button></div>`);
  const reps = ['차 맛있어요. 다음엔 제가 대접할게요.', '애들 상태 진짜 좋네요. 많이 배워 가요.', `여기에 ${FURN[gift].n} 있으면 딱이겠다. …마침 하나 가져왔어요.`];
  document.querySelectorAll('[data-vv]').forEach(b => b.onclick = () => { if (!V.pend.includes(p)) return; const k = +b.dataset.vv; V.pend = V.pend.filter(x => x !== p); vnGain(rel, 10); rel.lastLine = reps[k]; rel.visitDay = dayOf(); vnMem(rel, '방문', b.textContent, reps[k]);
    if (k === 2){ S.room.inv = S.room.inv || {}; S.room.inv[gift] = (S.room.inv[gift] || 0) + 1; } else addCoins(40, 'gift_in');
    save(); closeModal(); modal(`<h2>${N.name}</h2>${vnPic(p.key)}<p><b>${N.name}</b> ${reps[k]}</p><p class="sub">친밀도 +${vnLast} · ${k === 2 ? `선물: ${FURN[gift].n} (방 보관함)` : '선물 40코인'}</p><button id="mClose">닫기</button>`); renderAll(); }); }
function roomDaily(H){ const h = H % 24;
  if (h === 7 && roomHas('fridge')){ const p = S.pets.find(q => !SPI[q.sp].aq); if (p){ const k = (typeof bestFood === 'function' && Object.keys(SPI[p.sp].diet).find(x => SPI[p.sp].diet[x] >= 1 && FOODS[x])) || 'cricket'; S.inv[k] = (S.inv[k] || 0) + 1; } }
  if (h === 15 && S.started && roomComfort() >= 15 && rnd() < .18){ const V = vnState(); if (!V.pend.some(p => p.type === 'visit')){ const ks = VN_KEYS.filter(k => vnRel(k).xp >= 50 && dayOf() - (vnRel(k).visitDay || -99) >= 5); if (ks.length) V.pend.push({type:'visit', key:pick(ks), exp:H + 6}); } }
  if (roomHas('clock') && S.vn) S.vn.dates.forEach(d => { if ((d.day - 1) * 24 + d.h - 1 === H) setTimeout(() => toast(`⏰ 1시간 뒤 ${NPC[d.key].name}와 약속이긔`), 200); });
}

FURN.lamp.glow = '#FFE0A0'; FURN.neon.glow = '#FF6ACB'; FURN.aqua && (FURN.aqua.glow = '#8AD8FF');
FURN.rug.d = function(g, x, y){ E(g, x, y - 4, 24, 6, '#B85A4A'); E(g, x, y - 4, 19, 4.4, '#E89A6A'); E(g, x, y - 4, 12, 2.6, '#F2D08A'); for (let i = -22; i <= 22; i += 4) R(g, x + i, y + 1, 1, 2, '#B85A4A'); };
FURN.rug.w = 24;
// 가구 그림에 외곽선·그림자를 입혀서 굽기
const FCACHE2 = new Map();
function furnImg(k, f){
  const D = FURN[k], anim = ['clock', 'neon', 'window', 'cwin', 'aqua', 'lights', 'cat'].includes(k), key = k + '|' + (anim ? Math.floor((f || 0) / 8) % 64 + (isNight() ? 'n' : 'd') : '');
  let c = FCACHE2.get(key); if (c) return c;
  const W = (D.w + 6) * 2 + 4, H = D.h + 14; c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  D.d(g, W / 2, H - 4, f || 0);
  const id = g.getImageData(0, 0, W, H), a = id.data, out = new Uint8ClampedArray(a), A = i => a[i * 4 + 3] > 40;
  if (!D.fl || k === 'sofa' || k === 'beanbag' || k === 'table' || k === 'drawer' || k === 'shelf' || k === 'fridge' || k === 'plant' || k === 'feedrack' || k === 'cat' || k === 'desk' || k === 'lamp' || k === 'aqua' || k === 'wall'){
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++){ const i = y * W + x; if (A(i)) continue; if ((x > 0 && A(i - 1)) || (x < W - 1 && A(i + 1)) || (y > 0 && A(i - W)) || (y < H - 1 && A(i + W))){ out[i * 4] = 42; out[i * 4 + 1] = 30; out[i * 4 + 2] = 24; out[i * 4 + 3] = 255; } }
  }
  for (let y = 1; y < H - 1; y++) for (let x = 0; x < W; x++){ const i = y * W + x; if (!A(i) || (out[i * 4] === 42 && out[i * 4 + 1] === 30)) continue; const up = !A(i - W), dn = !A(i + W), k = up ? 1.18 : dn ? .78 : 1; if (k !== 1) for (let c = 0; c < 3; c++) out[i * 4 + c] = Math.min(255, out[i * 4 + c] * k); }
  g.putImageData(new ImageData(out, W, H), 0, 0);
  if (FCACHE2.size > 300) FCACHE2.clear(); FCACHE2.set(key, c); return c;
}
function drawFurn(g, o, f){ const D = FURN[o.k]; if (!D) return; const c = furnImg(o.k, f); if (D.fl && !['rug', 'rug2'].includes(o.k)){ g.fillStyle = 'rgba(30,20,10,.18)'; g.fillRect(o.x - D.w, o.y - 1, D.w * 2, 2); } g.drawImage(c, Math.round(o.x - c.width / 2), Math.round(o.y - c.height + 4)); }
/* ---------- 사육장·어항 오브젝트 ---------- */
const CAGE_SZ = {glass:[30, 18], glass3:[42, 18], vert:[22, 28], rack:[32, 21], big:[56, 26], vertXL:[33, 39], bin:[16, 10], tank:[32, 18], cage:[32, 20]};
const AQ_SZ = {t30:[18, 16], t45:[24, 18], t60:[32, 18], t90:[44, 22], t120:[58, 24], t300:[78,30], t450:[100,35]};
const STANDS = {floor:{n:'바닥에', h:0}, shelf:{n:'낮은 선반', h:9}, cabinet:{n:'서랍장', h:16}, metal:{n:'철제 스탠드', h:20}};
function roomObjs(){
  const r = S.room; r.cg = r.cg || {}; const out = [];
  S.encs.forEach(e => out.push({key:'e:' + e.id, e, sz:CAGE_SZ[e.type] || [30, 18], def:e.type === 'rack' || e.type === 'big' ? 'floor' : e.type === 'bin' ? 'shelf' : 'metal'}));
  (S.aq ? S.aq.tanks : []).forEach(t => out.push({key:'a:' + t.id, t, sz:[(AQ_SZ[t.size]||[30,18])[0],Math.round((AQ_SZ[t.size]||[30,18])[0]*AQH/tankWidth(t))], def:'cabinet'}));
  // 자리 없는 건 뒷벽을 따라 빈 곳에 (이미 놓인 것과 안 겹치게)
  const span = o => [r.cg[o.key].x - (o.sz[0] + 6) / 2, r.cg[o.key].x + (o.sz[0] + 6) / 2];
  const freeX = (o, y) => { const w = o.sz[0] + 6, taken = out.filter(q => q !== o && r.cg[q.key] && !r.cg[q.key].on && r.cg[q.key].y === y).map(span);
    for (let x = 8; x + w <= RW - 6; x += 2) if (!taken.some(([a, b]) => x < b + 2 && x + w > a - 2)) return x + w / 2; return null; };
  out.forEach((o, i) => { if (r.cg[o.key]) return; let y = RFL + 10, x = freeX(o, y); if (x == null){ y = RFL + 32; x = freeX(o, y); } r.cg[o.key] = {x:x == null ? 8 + o.sz[0] / 2 : x, y, st:o.def}; });
  // 예전 기록: 같은 자리에 겹쳐 놓여 안 보이던 것 한 번만 비켜 놓기
  if (!r.cgFix){ r.cgFix = 1; out.forEach((o, i) => { const c = r.cg[o.key]; if (c.on) return; const [a, b] = span(o);
    if (out.slice(0, i).some(q => { const d = r.cg[q.key]; if (d.on || d.y !== c.y) return false; const [qa, qb] = span(q); return Math.min(b, qb) - Math.max(a, qa) > Math.min(b - a, qb - qa) * .5; })){
      const keep = {...c}; delete r.cg[o.key]; let y = RFL + 10, x = freeX(o, y); if (x == null){ y = RFL + 32; x = freeX(o, y); } r.cg[o.key] = x == null ? keep : {...keep, x, y}; } }); }
  out.forEach(o => { Object.assign(o, r.cg[o.key]); o.st = o.st || o.def; o.lv = 0; o.root = o; });
  Object.keys(r.cg).forEach(k => { if (!out.some(o => o.key === k)) delete r.cg[k]; });
  // 쌓기: 아래 사육장 뚜껑 위에 올려놓긔 (아래가 움직이면 같이 움직임)
  const byKey = Object.fromEntries(out.map(o => [o.key, o]));
  const place = (o, seen = new Set()) => { const c = r.cg[o.key]; if (!c.on) return; const pa = byKey[c.on]; if (!pa || seen.has(c.on)){ delete c.on; return; } seen.add(o.key); place(pa, seen); const pb = cageBox(pa); o.x = pa.x + (c.ox || 0); o.y = pb.cy - 3; o.st = 'floor'; o.lv = pa.lv + 1; o.root = pa.root; o.under = pa; };
  out.forEach(o => place(o));
  return out;
}
/* 쌓기 도우미 */
function stackTop(key){ const cg = S.room.cg; let k = key, guard = 0; for (;;){ const up = Object.keys(cg).find(q => cg[q].on === k); if (!up || guard++ > 20) return k; k = up; } }
function isAbove(key, base){ const cg = S.room.cg; let q = cg[key], guard = 0; while (q && q.on && guard++ < 20){ if (q.on === base) return true; q = cg[q.on]; } return false; }
function stackHeight(key){ const cg = S.room.cg, objs = roomObjs(), o = objs.find(q => q.key === key); let h = o ? o.sz[1] + 4 : 0, k = key, guard = 0; for (;;){ const up = Object.keys(cg).find(q => cg[q].on === k); if (!up || guard++ > 20) return h; const u = objs.find(q => q.key === up); h += u.sz[1] + 4; k = up; } }
function stackWhyNot(childKey, baseKey){ const objs = roomObjs(), c = objs.find(q => q.key === childKey), top = objs.find(q => q.key === stackTop(baseKey)); if (!c || !top || top.key === childKey || isAbove(top.key, childKey)) return '여기엔 못 올리긔'; if (c.sz[0] > top.sz[0] + 14) return '아래보다 너무 커서 못 올리긔'; const tb = cageBox(top); if (tb.cy - 3 - stackHeight(childKey) < 2) return '천장에 닿아서 더 못 쌓긔'; return ''; }
function doStack(childKey, baseKey){ const why = stackWhyNot(childKey, baseKey); if (why){ toast(why); return false; } const c = S.room.cg[childKey]; c.on = stackTop(baseKey); c.ox = 0; return true; }
// 자동 정리: 큰 것부터 바닥 뒷줄에, 자리가 모자라면 작은 건 비슷한 폭 위에 쌓기
function autoArrange(){ const objs = roomObjs().slice().sort((a, b) => b.sz[0] * b.sz[1] - a.sz[0] * a.sz[1]), cg = S.room.cg; objs.forEach(o => { delete cg[o.key].on; cg[o.key].ox = 0; });
  let x = 6; const floor = [];
  objs.forEach(o => { const w = o.sz[0] + 6;
    if (x + w <= RW - 4){ Object.assign(cg[o.key], {x:x + w / 2, y:RFL + 12, st:cg[o.key].st && cg[o.key].st !== 'floor' ? cg[o.key].st : o.def}); x += w + 3; floor.push(o.key); }
    else { const base = floor.map(k => objs.find(q => q.key === k)).filter(b => o.sz[0] <= b.sz[0] + 14 && !stackWhyNot(o.key, b.key)).sort((a, b) => stackHeight(a.key) - stackHeight(b.key))[0];
      if (base) doStack(o.key, base.key); else Object.assign(cg[o.key], {x:20 + Math.random() * (RW - 40), y:RFL + 34, st:o.def}); } });
  save(); renderRoom(); toast('사육장을 정리했긔'); }
let rStackPick = null;
function cageBox(o){ const sh = STANDS[o.st].h, [w, h] = o.sz; return {x0:o.x - w / 2 - 2, x1:o.x + w / 2 + 2, y0:o.y - sh - h - 4, y1:o.y + 1, cx:o.x - w / 2, cy:o.y - sh - h, w, h, sh}; }
const MINI = new Map();
function drawStand(g, o, b){
  const w = b.w + 4, x = Math.round(o.x - w / 2), y = Math.round(o.y);
  if (!o.lv){ g.fillStyle = 'rgba(30,20,10,.22)'; g.fillRect(x, y - 1, w, 2); }
  if (o.st === 'cabinet'){ R(g, x, y - b.sh, w, b.sh, '#8A5A34'); R(g, x, y - b.sh, w, 2, '#B07A48'); R(g, x + 2, y - b.sh + 3, w / 2 - 3, b.sh - 5, '#7A4E2C'); R(g, x + w / 2 + 1, y - b.sh + 3, w / 2 - 3, b.sh - 5, '#7A4E2C'); R(g, x + w / 2 - 2, y - b.sh / 2, 1, 2, '#E8D8B8'); R(g, x + w / 2 + 1, y - b.sh / 2, 1, 2, '#E8D8B8'); R(g, x, y - b.sh, 1, b.sh, '#2A1E18'); R(g, x + w - 1, y - b.sh, 1, b.sh, '#2A1E18'); R(g, x, y - 1, w, 1, '#2A1E18'); }
  else if (o.st === 'metal'){ R(g, x, y - b.sh, w, 2, '#2A2A30'); R(g, x + 1, y - b.sh + 2, 2, b.sh - 2, '#3A3A44'); R(g, x + w - 3, y - b.sh + 2, 2, b.sh - 2, '#3A3A44'); R(g, x + 1, y - 6, w - 2, 2, '#3A3A44'); R(g, x + 4, y - 9, 6, 3, '#E8E4DC'); R(g, x + 11, y - 8, 4, 2, '#C8B890'); }
  else if (o.st === 'shelf'){ R(g, x, y - b.sh, w, 2, '#B07A48'); R(g, x, y - 2, w, 2, '#B07A48'); R(g, x, y - b.sh, 2, b.sh, '#8A5A34'); R(g, x + w - 2, y - b.sh, 2, b.sh, '#8A5A34'); R(g, x + 4, y - 7, 5, 5, '#C8784A'); E(g, x + 6, y - 8, 3, 2, '#4E9A3A'); }
}
function drawCage(g, o, idx){
  const b = cageBox(o), x = Math.round(b.cx), y = Math.round(b.cy), w = b.w, h = b.h;
  drawStand(g, o, b);
  if (o.t){ // 어항: 실시간 수조 + 조명 후드 + 걸이식 여과기
    let m = MINI.get(o.key); if (!m){ m = document.createElement('canvas'); m.width = AQW; m.height = AQH; MINI.set(o.key, m); m._f = -99; }
    if (frame - m._f >= 3){ aqDraw(m, o.t, true); m._f = frame; }
    R(g, x - 1, y - 1, w + 2, h + 2, '#14141C'); g.imageSmoothingEnabled = false; g.drawImage(m, x, y, w, h);
    R(g, x - 1, y - 3, w + 2, 2, '#2A2A34'); R(g, x + 2, y - 2, w - 4, 1, o.t.eq.plight ? '#F2F2E0' : '#C8C8C0');
    if (o.t.eq.hang || o.t.eq.canister){ R(g, x + w - 5, y - 1, 4, 6, '#3A3A44'); }
    g.fillStyle = 'rgba(255,255,255,.22)'; g.fillRect(x + 2, y + 2, 1, h - 6); g.fillRect(x + 4, y + 2, 1, 3);
    if (aqAlert(o.t) && frame % 20 < 12) R(g, x + w - 4, y + 2, 3, 3, '#FF6B7F');
    return;
  }
  const e = o.e, p = S.pets.find(pp => pp.id === e.pid), sp = p ? SPI[p.sp] : null;
  if (e.type === 'rack'){ R(g, x - 1, y - 1, w + 2, h + 2, '#14141C'); R(g, x, y, w, h, '#3A3A44'); for (let k = 0; k < 3; k++){ R(g, x + 1, y + 1 + k * 7, w - 2, 6, '#E8E4DC'); R(g, x + 1, y + 1 + k * 7, w - 2, 1, '#FFFFFF'); R(g, x + w / 2 - 3, y + 3 + k * 7, 6, 2, '#9A968E'); } if (p){ R(g, x + 3, y + 2, 6, 3, '#F2D08A'); } }
  else {
    // 프레임 + 진짜 배경(축소) + 바닥재
    R(g, x - 1, y - 1, w + 2, h + 2, e.type === 'big' ? '#5A3A22' : '#14141C');
    const m = bg2(sp?.hab || e.hab || 'desert', e.sub, e.bgw,enclosureExtra(e));
    g.imageSmoothingEnabled = false; g.drawImage(m,x,y,w,h);
    // Render the same installed objects and front/back layers as the editor.
    const habitat=sp || {hab:e.hab || 'desert',aq:e.type==='tank'};
    const extra=enclosureExtra(e);
    g.save();g.beginPath();g.rect(x,y,w,h);g.clip();
    g.translate(x,y);g.scale(w/128,h/m.height);
    paintEquipment(g,e,m.height);g.translate(0,extra);
    const layer=front=>(e.decor||[]).forEach(item=>{
      const d=DECOR[item.k];
      if(d && !item.pend && !!(d.top || item.z)===front)decoDraw(g,item,decoYo(item,habitat,extra),frame);
    });
    layer(false);
    if(p && !isMissing(p)){
      const active=awake(sp) && p.fastK!=='brum',t=frame/60+idx*1.7;
      const px=active?64+Math.sin(t)*23:64;
      const actor=petSprite(p,active?Math.floor(frame/5)%4:0,active?'idle':'sleep',{artAction:active?'walk':'idle',noTail:p.tail===false});
      actor.draw(g,Math.round(px)-Math.floor(actor.w/2),(sp.aq?66:GROUND[sp.hab])-(sp.colony?10:TOPV.has(sp.spr.k)?38:46),active && Math.cos(t)<0);
    }
    layer(true);g.restore();
    if(e.type==='cage'){for(let i=2;i<w;i+=4)R(g,x+i,y,1,h-3,'rgba(200,200,210,.55)');R(g,x,y+h-4,w,4,'#5a8791');}
    if(e.type==='tank' || sp?.aq){g.fillStyle='rgba(90,170,220,.18)';g.fillRect(x,y+4,w,h-4);}
    // 뚜껑·조명
    R(g, x - 1, y - 2, w + 2, 1, '#8A8A94'); for (let i = 0; i < w; i += 2) R(g, x + i, y - 1, 1, 1, '#5A5A64');
    if (e.eq && (e.eq.heat || e.eq.dome)){ R(g, x + w - 9, y - 5, 6, 3, '#3A3A44'); R(g, x + w - 8, y - 3, 4, 1, '#FFE8A0'); }
    if (e.eq && e.eq.uvb){ R(g, x + 3, y - 3, 12, 1, '#C8E8FF'); }
    g.fillStyle = 'rgba(255,255,255,.22)'; g.fillRect(x + 2, y + 1, 1, h - 5); g.fillRect(x + 4, y + 1, 1, 3);
  }
  if (p && petAlert(p) && frame % 20 < 12) R(g, x + w - 4, y + 1, 3, 3, '#FF6B7F');
  if (p && S.pets.indexOf(p) === S.cur){ R(g, x - 1, y + h + 1, w + 2, 1, '#FFD447'); }
}
/* ---------- 방 그리기 ---------- */
let rCSel = null;
function drawRoom(cv = $('roomCv'), preview = false){
   if (!cv) return; if (cv.width !== RW * RK) cv.width = RW * RK; if (cv.height !== RH * RK) cv.height = RH * RK;
  const g = cv.getContext('2d'), r = S.room, W2 = WALLS[r.wall] || WALLS.cream, F2 = FLOORS[r.floor] || FLOORS.wood; g.setTransform(RK, 0, 0, RK, 0, 0); g.imageSmoothingEnabled = false;
  // 벽
  g.fillStyle = W2.c[0]; g.fillRect(0, 0, RW, RFL);
  if (r.wall === 'brick'){ for (let y = 0; y < RFL; y += 6){ g.fillStyle = W2.c[1]; g.fillRect(0, y, RW, 1); for (let x = (y / 6) % 2 * 6; x < RW; x += 12) g.fillRect(x, y, 1, 6); } }
  else { for (let x = 0; x < RW; x += 10){ g.fillStyle = W2.c[1]; g.fillRect(x, 0, 1, RFL - 16); } }
  if (r.wall === 'night') for (let i = 0; i < 40; i++){ g.fillStyle = i % 5 ? '#F2EEDC' : '#FFE08A'; g.fillRect(Math.floor(hash(i, 3) * RW), Math.floor(hash(i, 4) * (RFL - 18)), 1, 1); }
  if (r.wall === 'jungle') for (let i = 0; i < 24; i++){ E(g, hash(i, 5) * RW, hash(i, 6) * (RFL - 20), 4, 2, '#5E8E5A'); }
  if (r.wall === 'dusk' || r.wall === 'ink'){
    for(let x = 8; x < RW - 12; x += 38){ g.strokeStyle = shade(W2.c[0],-.15); g.strokeRect(x+.5,10.5,30,RFL-35); g.strokeStyle = W2.c[1]; g.strokeRect(x+2.5,12.5,26,RFL-39); }
  }
  // 걸레받이 아래 판벽
  g.fillStyle = shade(W2.c[0], -.08); g.fillRect(0, RFL - 16, RW, 14); for (let x = 0; x < RW; x += 8){ g.fillStyle = shade(W2.c[0], -.16); g.fillRect(x, RFL - 16, 1, 14); } g.fillStyle = shade(W2.c[0], .1); g.fillRect(0, RFL - 17, RW, 1);
  g.fillStyle = '#6A4428'; g.fillRect(0, RFL - 3, RW, 3); g.fillStyle = '#8A5A34'; g.fillRect(0, RFL - 3, RW, 1);
  // 바닥
  for (let y = RFL; y < RH; y++){ g.fillStyle = mix(F2.c[0], '#000000', (RH - y) / (RH - RFL) * .08); g.fillRect(0, y, RW, 1); }
  if (['wood','tile','walnut','slate'].includes(r.floor)){ for (let y = RFL; y < RH; y += 7){ g.fillStyle = F2.c[1]; g.fillRect(0, y, RW, 1); for (let x = ((y - RFL) / 7 % 2) * 14; x < RW; x += 28) g.fillRect(x, y, 1, 7); } }
  else if (r.floor === 'carpet'){ for (let i = 0; i < 400; i++){ g.fillStyle = F2.c[1]; g.fillRect(Math.floor(hash(i, 7) * RW), RFL + Math.floor(hash(i, 8) * (RH - RFL)), 1, 1); } }
  else if (r.floor === 'grass'){ for (let i = 0; i < 500; i++){ g.fillStyle = i % 3 ? F2.c[1] : '#7ACB5A'; g.fillRect(Math.floor(hash(i, 7) * RW), RFL + Math.floor(hash(i, 8) * (RH - RFL)), 1, 2); } }
  g.fillStyle = 'rgba(0,0,0,.14)'; g.fillRect(0, RFL, RW, 3);
  // 낮엔 창문에서 빛이 바닥으로
  if (!isNight()) (r.items || []).filter(o => (o.k === 'window' || o.k === 'cwin') && !o.pend).forEach(o => { g.fillStyle = 'rgba(255,250,220,.13)'; g.beginPath(); g.moveTo(o.x - 10, o.y - 4); g.lineTo(o.x + 10, o.y - 4); g.lineTo(o.x + 34, RH); g.lineTo(o.x + 6, RH); g.fill(); });
  // 벽 가구
  (r.items || []).forEach(o => { const D = FURN[o.k]; if (D && D.wall){ if (o.pend) g.globalAlpha = .55; drawFurn(g, o, frame); g.globalAlpha = 1; } });
  // 바닥 물건: 러그 먼저, 나머지는 바닥 y 순서(뒤→앞)
  const objs = roomObjs();
  (r.items || []).filter(o => FURN[o.k] && (o.k === 'rug' || o.k === 'rug2')).forEach(o => { if (o.pend) g.globalAlpha = .55; drawFurn(g, o, frame); g.globalAlpha = 1; });
  const list = [...(r.items || []).filter(o => FURN[o.k] && !FURN[o.k].wall && o.k !== 'rug' && o.k !== 'rug2').map(o => ({y:o.y, f:o})), ...objs.map((o, i) => ({y:o.root.y + o.lv * .01, c:o, i}))]; roomWalkDraw(g, list); list.sort((a, b) => a.y - b.y);
  list.forEach(it => { if (it.walk) roomWalkPaint(g, it); else if (it.f){ if (it.f.pend) g.globalAlpha = .55; drawFurn(g, it.f, frame); g.globalAlpha = 1; } else drawCage(g, it.c, it.i); });
  roomVisitorPaint(g);
  // 밤: 방을 어둡게 하고 조명은 은은하게
  if (isNight()){
    g.fillStyle = 'rgba(14,16,48,.45)'; g.fillRect(0, 0, RW, RH);
    g.save(); g.globalCompositeOperation = 'lighter';
    const glow = (x, y, rad, col, a) => { const gr = g.createRadialGradient(x, y, 0, x, y, rad); gr.addColorStop(0, col.replace(')', `,${a})`).replace('rgb', 'rgba')); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - rad, y - rad, rad * 2, rad * 2); };
    const rgb = h => { const [a, b, c] = hex2rgb(h); return `rgb(${a},${b},${c})`; };
    (r.items || []).filter(o => FURN[o.k] && FURN[o.k].glow && !o.pend).forEach(o => glow(o.x, o.y - FURN[o.k].h * .8, 30, rgb(FURN[o.k].glow), .35));
    objs.forEach(o => { const b = cageBox(o); if (o.t) glow(o.x, b.cy + b.h / 2, b.w * .9, 'rgb(110,190,255)', .28); else if (o.e && o.e.eq && (o.e.eq.heat || o.e.eq.dome)) glow(b.cx + b.w - 6, b.cy, 16, 'rgb(255,200,120)', .25); });
    g.restore();
  }
  if (preview) return;
  drawLostPet(g);
  // 선택 표시
  const sel = (x0, y0, x1, y1) => { g.fillStyle = '#FFD447'; for (let x = x0; x <= x1; x += 2){ g.fillRect(x, y0, 1, 1); g.fillRect(x, y1, 1, 1); } for (let y = y0; y <= y1; y += 2){ g.fillRect(x0, y, 1, 1); g.fillRect(x1, y, 1, 1); } };
  if (rSel >= 0 && r.items[rSel]){ const o = r.items[rSel], D = FURN[o.k]; sel(Math.round(o.x - D.w - 1), Math.round(o.y - D.h - 2), Math.round(o.x + D.w + 1), Math.round(o.y + 2)); }
  if (rCSel){ const o = objs.find(q => q.key === rCSel); if (o){ const b = cageBox(o); sel(Math.round(b.x0 - 1), Math.round(b.y0 - 1), Math.round(b.x1 + 1), Math.round(b.y1 + 1)); } }
  if (rStackPick) objs.filter(q => q.key !== rStackPick && !stackWhyNot(rStackPick, q.key)).forEach(q => { const b = cageBox(q); if (frame % 10 < 6) sel(Math.round(b.x0 - 1), Math.round(b.y0 - 1), Math.round(b.x1 + 1), Math.round(b.y1 + 1)); g.fillStyle = 'rgba(142,224,122,.35)'; g.fillRect(Math.round(b.x0), Math.round(b.y0), Math.round(b.x1 - b.x0), Math.round(b.y1 - b.y0)); });
}
$('bRoomView').onclick = () => {
  modal('<h2>내 방 관상</h2><div class="rwrap"><canvas id="roomViewCv" width="240" height="150"></canvas></div><button id="mClose">닫기</button>');
  const cv = $('roomViewCv');
  let lastFrame = -1;
  function paint(){
    if ($('modal').hidden || !cv.isConnected) return;
    if (lastFrame !== frame){ drawRoom(cv, true); lastFrame = frame; }
    requestAnimationFrame(paint);
  }
  paint();
};
function renderRoom(){
  S.room = S.room || {wall:'cream', floor:'wood', items:[], own:{walls:['cream'], floors:['wood']}};
  const r = S.room; r.inv = r.inv || {};
  if (r.v !== 2){ (r.items || []).forEach(o => { const D = FURN[o.k]; o.x = Math.round(o.x * RW / 192); o.y = D && D.wall ? Math.round(o.y * RFL / 70) : Math.round(RFL + (o.y - 70) / 50 * (RH - RFL)); }); r.v = 2; }
  const cf = roomComfort();
  $('roomInfo').textContent = `쾌적도 ${cf}/${comfortCap()} · 모든 친구 기분 +${roomMood()}/시간 · ` + Object.entries(RSETS).map(([id, Q]) => `${Q.n.replace(' 세트', '')} ${roomSetCount(id)}/3${roomSetOn(id) ? '✓' : ''}`).join(' ');
  drawRoom();
  document.querySelectorAll('#rSeg button').forEach(b => b.classList.toggle('sel', b.dataset.r === rTab));
  const sel = $('rSel');
  if (rCSel){ const o = roomObjs().find(q => q.key === rCSel);
    if (o){ const p = o.e ? S.pets.find(pp => pp.id === o.e.pid) : null, name = o.t ? o.t.name : p ? `${p.name} · ${ENC[o.e.type].n}` : `${ENC[o.e.type].n} (${enclosureStatus(o.e)})`;
      const up = objs => objs.filter(q => r.cg[q.key] && r.cg[q.key].on === o.key);
      sel.innerHTML = rStackPick ? `<b>어디 위에 올릴까긔?</b><span class="sub">초록색으로 빛나는 사육장을 누르시긔</span><span class="bb"><button id="rPickX">취소</button></span>` : `<b>${name.replace(/</g, '&lt;')}</b>${o.lv ? `<span class="sub">위에 쌓여 있음</span><span class="bb"><button id="rDown">↓ 내려놓기</button>` : `<span class="sub">받침</span><span class="szb">${Object.entries(STANDS).map(([k, s]) => `<button data-st="${k}" class="${o.st === k ? 'sel' : ''}">${s.n}</button>`).join('')}</span><span class="bb">`}<button id="rUp">↑ 위에 쌓기</button><button class="hi" id="rGo">보러 가긔</button></span>`;
      if ($('rPickX')) $('rPickX').onclick = () => { rStackPick = null; renderRoom(); };
      if ($('rUp')) $('rUp').onclick = () => { rStackPick = o.key; renderRoom(); };
      if ($('rDown')) $('rDown').onclick = () => { const c = r.cg[o.key]; delete c.on; c.x = Math.round(Math.max(20, Math.min(RW - 20, o.x + o.sz[0] + 6))); c.y = RFL + 30; c.st = o.def; save(); renderRoom(); };
      sel.querySelectorAll('[data-st]').forEach(b => b.onclick = () => { r.cg[o.key].st = b.dataset.st; save(); renderRoom(); });
      if ($('rGo')) $('rGo').onclick = () => { if (o.t){ S.aq.cur = S.aq.tanks.indexOf(o.t); S.zone = 'aq'; show('vAqua'); } else if (p){ S.cur = S.pets.indexOf(p); S.zone = 'viv'; show('vHome'); renderAll(); } else { shopDirectory('gear'); } };
    } else rCSel = null; }
  else if (rSel >= 0 && r.items[rSel]){ const o = r.items[rSel], D = FURN[o.k];
    if (o.pend){ sel.innerHTML = `<b>${D.n}</b> <span class="sub">미리보기 · 쾌적도 +${D.cf}</span><span class="bb"><button class="hi" id="rBuy" ${S.coins < D.price ? 'disabled' : ''}>구매 ${D.price}코인</button><button id="rCancel">취소</button></span>`; $('rBuy').onclick = () => { if (S.coins < D.price) return; spendCoins(D.price, 'shop'); delete o.pend; save(); renderRoom(); renderTop(); }; $('rCancel').onclick = () => { r.items.splice(rSel, 1); rSel = -1; renderRoom(); }; }
    else { sel.innerHTML = `<b>${D.n}</b> <span class="sub">쾌적도 +${D.cf}</span><span class="bb"><button id="rDel">↩ 보관하기</button></span>`; $('rDel').onclick = () => { r.items.splice(rSel, 1); r.inv[o.k] = (r.inv[o.k] || 0) + 1; rSel = -1; save(); renderRoom(); }; } }
  else { sel.innerHTML = '<span class="sub">사육장·어항·가구 모두 끌어서 옮기긔 · 사육장 위로 끌어가면 쌓이긔</span><span class="bb"><button id="rAuto">🧹 사육장 자동 정리</button></span>'; $('rAuto').onclick = autoArrange; }
  const grid = $('rGrid'); grid.innerHTML = '';
  if (rTab === 'furn'){
    Object.entries(FURN).filter(([k, D]) => !D.lim || (r.inv[k] || 0) > 0).forEach(([k, D]) => {
      const b = document.createElement('button'); b.className = 'dc' + (D.lim ? ' lim' : '');
      const cv = document.createElement('canvas'); cv.width = 56; cv.height = 40; const g = cv.getContext('2d'); g.imageSmoothingEnabled = false; g.fillStyle = D.wall ? '#E8DCC0' : '#C8A070'; g.fillRect(0, 0, 56, 40); const img = furnImg(k, 0), s = Math.min(1, 52 / img.width, 38 / img.height); g.drawImage(img, Math.round(28 - img.width * s / 2), Math.round(39 - img.height * s), Math.round(img.width * s), Math.round(img.height * s)); b.appendChild(cv);
      const own = r.inv[k] || 0;
      b.insertAdjacentHTML('beforeend', `${D.n}<small class="fxs">쾌적도 +${D.cf}${D.wall ? ' · 벽' : ''}${Object.values(RSETS).filter(Q => Q.items.includes(k)).map(Q => ' · ' + Q.n.replace(' 세트', '')).join('')}${RFX[k] ? ' · ' + RFX[k] : ''}</small><span class="dc-buy">${own ? `보관 ${own} · 놓기` : `사기 <i class="coin"></i>${D.price}`}</span>${own ? `<button class="mini" data-rs="${k}">팔기 +${Math.round(D.price * .8)}</button>` : ''}`);
      b.disabled = r.items.filter(o => !o.pend).length >= 20;
      b.onclick = ev => { if (ev.target.dataset.rs) return; r.items = r.items.filter(o => !o.pend); rCSel = null; const it = {k, x:30 + Math.round(rnd() * (RW - 60)), y:D.wall ? 50 : RFL + 40}; const direct = ev.target.closest && ev.target.closest('.dc-buy');   // '사기'를 누르면 바로 사서 방에 놓고, 카드를 누르면 먼저 놓아보기
        if (own){ r.inv[k]--; r.items.push(it); save(); }
        else if (direct){ if (S.coins < D.price){ toast('코인이 모자라긔'); return; } spendCoins(D.price, 'shop'); r.items.push(it); save(); renderTop(); toast(`${D.n} 샀긔! 방에서 끌어서 옮기긔`); }
        else r.items.push(Object.assign(it, {pend:1}));
        rSel = r.items.length - 1; renderRoom(); if (!own && !direct){ const bb = $('rBuy'); if (bb) bb.scrollIntoView({block:'center', behavior:'smooth'}); } };
      const rs = b.querySelector('[data-rs]'); if (rs) rs.onclick = ev => { ev.stopPropagation(); r.inv[k]--; addCoins(D.price * .8, 'refund'); save(); renderRoom(); renderTop(); };
      grid.appendChild(b);
    });
  } else {
    const L = rTab === 'wall' ? WALLS : FLOORS, key = rTab === 'wall' ? 'wall' : 'floor', own = r.own[key + 's'];
    Object.entries(L).filter(([k, D]) => !D.lim || own.includes(k)).forEach(([k, D]) => {
      const b = document.createElement('button'); b.className = 'dc' + (r[key] === k ? ' sel' : '') + (D.lim ? ' lim' : '');
      const cv = document.createElement('canvas'); cv.width = 48; cv.height = 36; const g = cv.getContext('2d'); g.fillStyle = D.c[0]; g.fillRect(0, 0, 48, 36); g.fillStyle = D.c[1]; for (let x = 0; x < 48; x += 8) g.fillRect(x, 0, 1, 36); b.appendChild(cv);
      const has = own.includes(k);
      b.insertAdjacentHTML('beforeend', `${D.n}<span>${r[key] === k ? '사용 중' : has ? '바꾸기' : `<i class="coin"></i>${D.price}`}</span>`);
      b.disabled = !has && S.coins < D.price;
      b.onclick = () => { if (!has){ if (S.coins < D.price) return; spendCoins(D.price, 'shop'); own.push(k); } r[key] = k; save(); renderRoom(); renderTop(); };
      grid.appendChild(b);
    });
  }
}
document.querySelectorAll('#rSeg button').forEach(b => b.onclick = () => { rTab = b.dataset.r; renderRoom(); });
(() => {
  const cv = $('roomCv'), pos = ev => { const r = cv.getBoundingClientRect(); return [(ev.clientX - r.left) / r.width * RW, (ev.clientY - r.top) / r.height * RH]; };
  cv.addEventListener('pointerdown', ev => {
    const [x, y] = pos(ev), r = S.room;
    if (findLostPet(x,y)) return;
    // 앞에 있는 것부터 (가구·사육장 섞어서 y 큰 순)
    const objs = roomObjs(), cand = [];
    (r.items || []).forEach((o, i) => { const D = FURN[o.k]; if (D && x > o.x - D.w - 1 && x < o.x + D.w + 1 && y > o.y - D.h - 2 && y < o.y + 3) cand.push({y:D.wall ? -1 : o.y, i}); });
    objs.forEach(o => { const b = cageBox(o); if (x > b.x0 && x < b.x1 && y > b.y0 && y < b.y1) cand.push({y:o.y + .5, c:o}); });
    cand.sort((a, b) => b.y - a.y);
    const h = cand[0];
    if (rStackPick){ if (h && h.c && h.c.key !== rStackPick){ if (doStack(rStackPick, h.c.key)){ rCSel = rStackPick; save(); } } rStackPick = null; renderRoom(); return; }
    if (h && h.c){ rCSel = h.c.key; rSel = -1; rDrag = {cage:h.c.key, dx:h.c.x - x, dy:h.c.y - y, moved:false, ox:x, oy:y}; cv.setPointerCapture(ev.pointerId); renderRoom(); return; }
    if (h){ rSel = h.i; rCSel = null; const o = r.items[h.i]; rDrag = {dx:o.x - x, dy:o.y - y, moved:false}; cv.setPointerCapture(ev.pointerId); renderRoom(); return; }
    rSel = -1; rCSel = null; renderRoom();
  });
  cv.addEventListener('pointermove', ev => {
    if (!rDrag) return; const [x, y] = pos(ev); rDrag.moved = true;
    if (rDrag.cage){ if (Math.hypot(x - rDrag.ox, y - rDrag.oy) < 3 && !rDrag.free) return;
      const c = S.room.cg[rDrag.cage]; rDrag.free = 1; delete c.on;
      let objs = roomObjs(), o = objs.find(q => q.key === rDrag.cage); const hw = o.sz[0] / 2 + 3;
      c.x = Math.round(Math.max(hw, Math.min(RW - hw, x + rDrag.dx))); c.y = Math.round(Math.max(RFL + 4, Math.min(RH - 2, y + rDrag.dy))); if (c.st === 'floor' && o.def !== 'floor') c.st = o.def;
      // 손가락이 다른 사육장(또는 그 위 허공)에 있으면 그 더미 맨 위에 올린 모습으로 미리 보여주긔
      objs = roomObjs();
      const tgt = objs.filter(q => q.key !== rDrag.cage && !isAbove(q.key, rDrag.cage)).map(q => [q, cageBox(q)]).filter(([q, b]) => x > b.x0 - 3 && x < b.x1 + 3 && y < b.y1 && y > b.cy - 40).sort((a, b) => Math.abs(a[0].x - x) - Math.abs(b[0].x - x))[0];
      rDrag.snap = null;
      if (tgt && !stackWhyNot(rDrag.cage, tgt[0].key)){ c.on = stackTop(tgt[0].key); c.ox = 0; rDrag.snap = c.on; }
      drawRoom(); return; }
    if (rSel < 0) return; const o = S.room.items[rSel], D = FURN[o.k];
    o.x = Math.round(Math.max(D.w, Math.min(RW - D.w, x + rDrag.dx)));
    o.y = Math.round(D.wall ? Math.max(D.h + 2, Math.min(RFL - 4, y + rDrag.dy)) : Math.max(RFL + 4, Math.min(RH - 2, y + rDrag.dy)));
    drawRoom();
  });
  cv.addEventListener('pointerup', () => {
    if (rDrag && rDrag.cage && rDrag.snap) toast('위에 쌓았긔');
    if (rDrag){ rDrag = null; save(); renderRoom(); } });
})();

function swapCost(e, t){ return Math.max(0, ENC[t].price - Math.floor(ENC[e.type].price * .8)); }
function storedEnclosures(){return S.storedEncs ||= [];}
function storeEnclosure(e){
  if(!e || !S.encs.includes(e) || !encAvailable(e) || encPets(e).length)return false;
  clearDecorPreview(e);S.encs.splice(S.encs.indexOf(e),1);storedEnclosures().push(e);
  const positions=S.room?.cg,key='e:'+e.id;
  if(positions){delete positions[key];for(const c of Object.values(positions))if(c.on===key)delete c.on;}
  return true;
}
function restoreEnclosure(e){
  const a=storedEnclosures(),i=a.indexOf(e);if(i<0||S.encs.length>=encCap())return false;
  a.splice(i,1);S.encs.push(e);return true;
}
function renderStoredEnclosures(){
  const el=$('storedHouses'),a=storedEnclosures();el.replaceChildren();el.hidden=!a.length;
  if(!a.length)return;
  const h=document.createElement('h3');h.textContent='사육장 보관함 · '+a.length;el.append(h);
  for(const e of a){
    const row=document.createElement('div');row.className='eb';row.innerHTML='<canvas width="48" height="36"></canvas><div class="en"><b>'+ENC[e.type].n+'</b><span>'+ (SUBS[e.sub]?.n||'바닥재 없음')+' · 장비 '+Object.keys(e.eq).length+' · 소품 '+e.decor.length+'</span></div><button>방에 꺼내기</button>';el.append(row);drawEncIcon(row.firstChild,e.type,e);
    const b=row.lastChild;b.disabled=S.encs.length>=encCap();if(b.disabled)b.textContent='방 '+encCap()+'칸 가득';
    b.onclick=()=>{if(restoreEnclosure(e)){save();renderAll();toast('빈 사육장을 방에 꺼냈긔.');}};
  }
}
function openSwap(mode){
  const p=curPet(),e=encOf(p);if(!e)return;
  const sp=SPI[p.sp],empty=[...S.encs,...storedEnclosures()].filter(h=>h!==e&&encAvailable(h)&&encOK(sp,h.type));
  mode=mode || (empty.length?'owned':'new');
  const types=encChoices(sp).filter(t=>mode==='new'||t!==e.type);
  modal('<h2>사육장 변경</h2><div id="movingPet"></div><div class="move-tabs"><button data-mode="owned">보유 빈집 ('+empty.length+')</button><button data-mode="new">새 집 구매</button><button data-mode="trade">보상 판매</button></div><div id="moveList"></div><button id="mClose">닫기</button>');
  $('movingPet').textContent=p.name+' · 현재 '+ENC[e.type].n;
  document.querySelectorAll('[data-mode]').forEach(b=>{b.classList.toggle('sel',b.dataset.mode===mode);b.onclick=()=>openSwap(b.dataset.mode);});
  const list=$('moveList'),owned=mode==='owned',trade=mode==='trade',alone=encPets(e).length===1&&!tripReserves(e);
  if(owned&&!empty.length)list.textContent='이 개체가 들어갈 수 있는 빈 사육장이 없긔.';
  if(!owned&&!types.length)list.textContent='교체할 수 있는 다른 모델이 없긔.';
  for(const item of owned?empty:types){
    const type=owned?item.type:item,q=ENC[type],cost=owned?0:trade?swapCost(e,type):q.price;
    const crowded=trade&&(tripReserves(e)||encPets(e).length>1&&encPets(e).length>cohLimit({type},sp));
    const row=document.createElement('div');row.className='eb';row.innerHTML='<canvas width="48" height="36"></canvas><div class="en"><b>'+q.n+'</b><span>'+q.dim+'</span><small>'+(owned?(storedEnclosures().includes(item)?'보관함':'방 '+(S.encs.indexOf(item)+1)+'번')+' · 소품 '+(item.decor||[]).length+'개':crowded?'합사 공간 부족':cost+'코인')+'</small></div><button>선택</button>';
    list.append(row);drawEncIcon(row.querySelector('canvas'),type,owned?item:e);
    const pick=row.querySelector('button');pick.disabled=crowded||S.coins<cost||(!trade&&!alone&&S.encs.length>=encCap()&&!S.encs.includes(item));
    pick.onclick=()=>{
      const ft=q.fam, invalidEq=Object.keys(e.eq).filter(k=>{const a=EQUIP[k];return a&&((a.only&&!a.only.includes(ft))||(a.no&&a.no.includes(ft)));});
      const invalidSub=e.sub && !SUBS[e.sub]?.only.includes(ft);
      const removed=!trade?[]:invalidEq.map(k=>EQUIP[k].n);
      const stored=!trade?[]:[...(invalidSub?[SUBS[e.sub].n]:[]),...(q.rack&&e.bgw?[BGW[e.bgw].n]:[]),...(q.rack?(e.decor||[]).slice(1).map(o=>DECOR[o.k].n):[])];
      modal('<h2>'+q.n+'</h2><div class="move-preview"><canvas id="movePic" width="48" height="36"></canvas><div><b>'+q.dim+'</b><p>'+(owned?'무료 이사':cost+(trade?'코인 · 보상 판매 적용':'코인 · 새 빈집'))+'</p></div></div><p class="sub">'+(!trade?(alone?'장비·바닥재·장식은 각 집에 그대로 남긔.':'합사 친구가 있어 기존 집은 방에 남긔.'):'현재 집을 새 모델로 바꾸긔. 함께 사는 개체도 같은 집을 사용하긔.')+'</p>'+(!trade&&alone?'<label>이전 집 <select id="oldHome"><option value="store">보관함에 넣기</option>'+((S.encs.includes(item)||S.encs.length<12)?'<option value="room">방에 두기</option>':'')+'</select></label>':'')+(removed.length?'<p>해제되는 장비 · '+removed.join(', ')+'</p>':'')+(stored.length?'<p>보관함으로 · '+stored.join(', ')+'</p>':'')+'<div class="move-tabs"><button id="moveBack">다시 고르기</button><button class="hi" id="moveApply">'+(owned?'이 집으로 이사':cost+(trade?'코인으로 교체':'코인으로 구매·이사'))+'</button></div>');
      drawEncIcon($('movePic'),type,owned?item:e);$('moveBack').onclick=()=>openSwap(mode);
      $('moveApply').onclick=()=>{
        if(encOf(p)!==e||!S.encs.includes(e))return openSwap();
        if(!trade){
          const pack=$('oldHome')?.value==='store'&&encPets(e).length===1;
          const active=owned&&S.encs.includes(item);
          if(owned&&(!active&&!storedEnclosures().includes(item)||!encAvailable(item)))return openSwap(mode);
          if(!active && S.encs.length>=encCap() && !pack || !owned&&S.coins<cost)return openSwap(mode);
          if(e.pid===p.id)encFree(e);delete p.cohab;
          if(pack)storeEnclosure(e);
          if(owned){if(!active)restoreEnclosure(item);item.pid=p.id;}
          else{spendCoins(cost,'enclosure');S.encs.push({id:gid(),type,pid:p.id,eq:{},sub:null,decor:[]});}
        }else{
          if(e.type===type||S.coins<cost)return openSwap(mode);
          spendCoins(cost,'shop');e.type=type;invalidEq.forEach(k=>delete e.eq[k]);
          S.dinv ||= {};
          const keep=k=>S.dinv[k]=(S.dinv[k]||0)+1;
          if(invalidSub){keep('sub:'+e.sub);e.sub=null;}
          if(q.rack){storeBackscreen(e);(e.decor||[]).splice(1).forEach(o=>{if(!o.pend)keep(invKey(o.k,o.sz));});}
          for(const o of e.decor||[])if(DECOR[o.k]?.wall && o.y!=null)o.y=Math.max(14-enclosureExtra(e),o.y);
        }
        diaryAdd(p,'새 집으로 이사 · '+q.n);addLog(p.name+'의 새 집 · '+q.n);save();closeModal();resetActor();renderAll();drawScene();toast(q.n+'으로 이사했긔.');
      };
    };
  }
}
function renderMg(){
  quest('mg');
  const p = curPet(); if (!p) return; const e = encOf(p); if (!e) return; const sp = SPI[p.sp];
  $('mgHead').innerHTML = `<canvas width="48" height="36" id="mgIc"></canvas><div class="en"><b>${ENC[e.type].n}</b><span class="sub">${ENC[e.type].dim}${encFit(p).t ? ' · ' + encFit(p).t : ''}</span></div><button class="hi" id="bSwap">교체</button>`;
  drawEncIcon($('mgIc'), e.type, e); $('bSwap').onclick = ()=>openSwap();
  const installed = Object.keys(EQUIP).filter(k => e.eq[k]).map(k => EQUIP[k].n);
  $('mgSummary').textContent = `현재 바닥재 ${SUBS[e.sub]?.n || (sp.aq ? '베어탱크' : '없음')} · 설치 장비 ${installed.join(', ') || '없음'}`;
  document.querySelectorAll('#mgSeg button').forEach(b => b.classList.toggle('sel', b.dataset.m === mgTab));
  $('mgEq').hidden = mgTab !== 'eq'; $('mgSub').hidden = mgTab !== 'sub';
  const box = mgTab === 'eq' ? $('mgEq') : $('mgSub'); box.innerHTML = `<div class="sub" style="margin-top:8px">${ENC[e.type].n} · ${mgTab === 'eq' ? '장비는 한 번 사면 이 사육장에 계속 남긔' : '새 바닥재를 깔면 기존 바닥재는 버려지긔'}</div>`;
  const ft = famOf(e.type), items = mgTab === 'eq' ? Object.entries(EQUIP).filter(([k, q]) => (!q.only || q.only.includes(ft)) && (!q.no || !q.no.includes(ft))) : Object.entries(SUBS).filter(([k, q]) => q.only.includes(ft));
  items.forEach(([k, q]) => {
    const has = mgTab === 'eq' ? !!e.eq[k] : e.sub === k;
    const good = mgTab === 'sub' && q.hab && q.hab.includes(sp.hab);
    const d = document.createElement('div'); d.className = 'ib';
    let need = '';
    if (mgTab === 'eq'){
      if (k === 'heat' && sp.temp[0] > 23) need = '<span class="tagno">이 친구는 필요하긔</span>';
      if (k === 'cool' && sp.temp[1] < 23) need = '<span class="tagno">이 친구는 필요하긔</span>';
      if (k === 'uvb' && (sp.g === 'liz' || sp.g === 'turt' || sp.g === 'amph') && sp.act === 'd') need = '<span class="tagno">이 친구는 필수</span>';
    }
    d.innerHTML = `<div class="t"><b>${q.n}</b>${has ? '<span class="tagok">' + ('설치됨') + '</span>' : need || (good ? '<span class="tagok">이 친구한테 잘 맞음</span>' : '')}</div><div class="d">${q.d.split(" · ").map(uiChip).join("")}</div>`;
    if(mgTab==='eq')d.querySelector('.t b').prepend(equipmentIcon(k));
    if (!has){
      const bt = document.createElement('div'); bt.className = 'bt';
      const b = document.createElement('button'); b.className = S.coins >= q.price ? 'hi' : ''; b.disabled = S.coins < q.price;
      b.innerHTML = `${mgTab === 'eq' ? '설치' : '깔기'} · ${q.price}코인`;
      b.onclick = () => { if (S.coins < q.price) return; spendCoins(q.price, 'shop'); if (mgTab === 'eq') e.eq[k] = 1; else e.sub = k; save(); renderMg(); renderTop(); renderPet(); say(`${q.n} ${mgTab === 'eq' ? '설치했긔!' : '깔았긔!'}`, p); };
      bt.appendChild(b); d.appendChild(bt);
    }
    box.appendChild(d);
  });
}
document.querySelectorAll('#mgSeg button').forEach(b => b.onclick = () => { if (b.dataset.m === 'deco') return openBuild(); mgTab = b.dataset.m; renderMg(); });
