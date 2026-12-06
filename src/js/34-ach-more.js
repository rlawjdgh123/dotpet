/* ===== 업적 대량 추가: 자잘한 업적(코인) + 인연 업적(사장님마다 특색 있는 한정판) · 업적 목록 분류 =====
   ※ 종에 일반 모프를 새로 추가할 땐 이 파일보다 뒤(35번 이후)에서 push */
/* 행동 횟수 세기 */
const _actAch = act;
act = function(kind){ bump('act_' + kind); return _actAch.apply(this, arguments); };
const dexIn = g => SP.filter(sp => sp.g === g && S.dex[sp.id]).length;
const jobSum = () => (S.job && S.job.shifts || 0) + ST('job2') + ST('job3') + ['mist', 'larva', 'water', 'judge', 'build'].reduce((t, k) => t + ST('job_' + k), 0);
const bwSum = () => S.pets.reduce((t, p) => t + (p.bw || 0), 0);
const placed = () => ((S.room && S.room.items) || []).filter(o => !o.pend && !o.st).length;   // 처음 받은 기본 가구(st)는 빼고 세긔
const ACH_CAT = {};
function achAdd(cat, list){ list.forEach(a => { ACH.push(a); ACH_CAT[a[0]] = cat; }); }
const step = (key, name, desc, c, fn, ns) => ns.map(([n, cc, nm]) => [`${key}${n}`, nm || `${name} ${n}`, desc.replace('#', n), cc || c, () => fn() >= n]);

achAdd('돌봄', [
  ...step('feed', '밥 주기', '먹이 #번 주기', 20, () => ST('act_feed'), [[1, 10, '첫 끼니'], [10, 20, '밥 당번'], [50, 40, '밥 전문가'], [200, 80, '급식 대장'], [1000, 150, '먹이 장인']]),
  ...step('clean', '청소', '청소 #번 하기', 20, () => ST('act_clean'), [[1, 10, '첫 청소'], [20, 30, '깔끔쟁이'], [100, 60, '청소 반장'], [500, 150, '무균실']]),
  ...step('mist', '분무', '분무 #번 하기', 20, () => ST('act_mist'), [[10, 20, '촉촉하게'], [100, 60, '안개 마술사']]),
  ...step('hand', '교감', '만지기 #번 하기', 20, () => ST('act_handle'), [[1, 10, '첫 터치'], [30, 40, '손 위의 친구'], [200, 100, '교감 달인']]),
  ...step('obs', '관찰', '지켜보기 #번 하기', 20, () => ST('act_observe'), [[10, 20, '관찰 일기'], [100, 60, '관찰의 신']]),
  ...step('vet', '병원', '병원 #번 다녀오기', 20, () => ST('act_vet'), [[1, 15, '첫 진료'], [10, 50, '단골 환자']]),
  ['allcare', '전체 관리 마스터', '「전체 관리」로 한 번에 돌보기', 20, () => ST('act_all') >= 1 || ST('allcare') >= 1],
]);
achAdd('수집', [
  ...step('pets', '식구', '친구 #마리 함께 키우기', 20, () => S.pets.length, [[2, 15, '둘이 된 집'], [3, 20, '셋이 된 집'], [10, 80, '대가족'], [15, 120, '작은 동물원']]),
  ...step('dexs', '도감', '도감 #종 채우기', 20, () => Object.keys(S.dex).length, [[5, 30, '도감 첫걸음'], [20, 80, '도감 중급'], [50, 150, '도감 고수'], [75, 180, '도감 마스터']]),
  ...Object.entries(G).map(([g, gn]) => [`first_${g}`, `첫 ${gn}`, `${gn} 처음 키워보기`, 25, () => dexIn(g) >= 1]),
  ...Object.entries(G).map(([g, gn]) => [`dex5_${g}`, `${gn} 수집가`, `${gn} 5종 도감에 올리기`, 60, () => dexIn(g) >= 5]),
  ...step('lic', '자격증', '사육 자격증 #개 따기', 40, () => Object.keys(S.lic || {}).length, [[1, 50, '첫 자격증'], [3, 100, '자격증 부자']]),
  ['wc1', '첫 채집', '야외에서 생물 처음 채집하기', 30, () => ST('wc') >= 1],
  ['wcabr', '해외 원정대', '해외 원정에서 생물 채집하기', 120, () => ST('wcabr') >= 1],
]);
achAdd('성장·번식', [
  ['stallFirst','첫 단골','브리더 판매대에서 처음 분양하기',30,()=>S.breeder?.sold>0],
  ['expoFirst','우리 집 스타','파충류 박람회에서 입상하기',50,()=>S.breeder?.awards>0],
  ...step('lay', '산란', '알·새끼를 #번 받기', 20, () => Object.keys(S.stat || {}).filter(k => k.startsWith('lay_')).reduce((t, k) => t + S.stat[k], 0), [[1, 30, '첫 산란'], [10, 80, '번식 궤도']]),
  ...step('hatchs', '해칭', '새끼 #마리 태어나게 하기', 20, () => ST('hatch'), [[5, 40, '북적북적'], [20, 100, '어린이집 원장']]),
  ...step('adults', '성체', '성체로 키운 친구 #마리', 20, () => Object.keys(S.stat || {}).filter(k => k.startsWith('adult_')).reduce((t, k) => t + S.stat[k], 0), [[3, 40, '잘 키웠긔'], [10, 100, '성장 전문가']]),
  ...step('tames', '길들이기', '소동물 교감 4단계 #마리', 30, () => ST('tame4'), [[1, 40, '손 위의 햄찌'], [3, 100, '소동물 조련사']]),
  ['vivA', '멋진 비바리움', '비바리움 점수 A 받기', 50, () => dayOf() >= 2 && S.pets.some(p => !SPI[p.sp].colony && ['A', 'S'].includes(vivCheck(p).grade))],
]);
achAdd('알바', [
  ...step('jobs', '출근', '알바 #번 하기', 20, jobSum, [[1, 10, '첫 출근'], [10, 40, '성실 알바생'], [100, 150, '알바의 신']]),
  ...[['mist', '온실 분무'], ['larva', '애벌레 분류'], ['water', '수질 검사'], ['judge', '심판 보조']].map(([k, n]) => [`job5_${k}`, `${n} 숙련`, `${n} 알바 5번 하기`, 40, () => ST('job_' + k) >= 5]),
  ['j2x10', '조립 숙련', '사육장 조립 알바 10번', 40, () => ST('job2') + ST('job_build') >= 10], ['j3x10', '뜰채 숙련', '뜰채 알바 10번', 40, () => ST('job3') >= 10],
  ['jalls', '만능 알바생', '7가지 알바 모두 해보기', 80, () => (ST('job2') || ST('job_build')) && ST('job3') && (S.job && S.job.shifts) && ['mist', 'larva', 'water', 'judge'].every(k => ST('job_' + k))],
]);
achAdd('곤충 배틀', [
  ...step('band', '완장', '동호회 완장 #개 모으기', 40, () => (S.club && S.club.bands) || 0, [[1, 30, '첫 완장'], [3, 60, '완장 셋'], [5, 100, '완장 다섯'], [8, 180, '완장 컬렉터']]),
  ...step('bw', '승리', '배틀 #번 이기기', 20, bwSum, [[1, 15, '첫 승리'], [10, 50, '연승 행진'], [50, 150, '투사']]),
  ['team1', '팀워크', '3:3 팀전 이기기', 60, () => (S.club && S.club.win && (S.club.win[5] || S.club.win[7])) ? true : false],
  ['slot1', '전략가', '기술 슬롯 바꿔보기', 15, () => S.pets.some(p => p.slots)],
  ...step('mates', '짝 구하기', '짝짓기 대여 #번 하기', 30, () => ST('mate'), [[1, 30, '중매인'], [5, 80, '인기 신랑감']]),
]);
achAdd('어항', [
  ...step('tanks', '어항', '어항 #개 갖기', 20, () => (S.aq ? S.aq.tanks.length : 0), [[1, 15, '첫 어항'], [3, 50, '어항 셋']]),
  ...step('aqjobs', '세팅 납품', '어항 세팅 의뢰 #건 납품', 40, () => ST('aqjob'), [[1, 40, '첫 납품'], [5, 100, '세팅 전문가'], [20, 180, '수족관 디자이너']]),
  ['care1', '정기 관리', '정기 관리 계약 따내기', 50, () => S.aqPro && S.aqPro.care && S.aqPro.care.length > 0],
  ['sold1', '어항 판매', '꾸민 어항 통째로 팔기', 30, () => ST('tanksold') >= 1],
  ['expo1', '박람회 데뷔', '아쿠아 박람회에서 어항 팔기', 80, () => ST('expo') >= 1],
  ...step('frys', '치어', '치어 #번 태어나게 하기', 30, () => ST('fry'), [[1, 30, '첫 치어'], [10, 80, '치어 보육원']]),
]);
achAdd('방·생활', [
  ...step('furn', '가구', '가구 #개 놓기', 20, placed, [[1, 15, '첫 가구'], [5, 40, '아늑한 방'], [15, 100, '인테리어 고수']]),
  ...step('rooms', '방 넓히기', '방 #번 넓히기', 60, () => ST('roomup'), [[1, 80, '이사했긔'], [3, 180, '내 집 마련']]),
  ...step('day', '함께한 날', '게임 속 #일 지나기', 20, () => dayOf(), [[7, 30, '일주일'], [28, 60, '한 계절'], [112, 150, '일 년']]),
  ...step('coin', '저금', '코인 #개 모으기', 20, () => S.coins, [[1000, 40, '천 코인'], [3000, 80, '삼천 코인']]),
  ...step('photos', '사진', '사진 #장 찍기', 20, () => ST('photo'), [[1, 15, '첫 사진'], [30, 80, '사진첩']]),
  ['tutdone', '이제 집사', '처음 안내 끝내기', 30, () => S.tut && S.tut.done && S.tut.step >= 10],
  ['calopen', '일정 관리', '달력 열어보기', 10, () => S.tut && S.tut.f && S.tut.f.cal],
]);

/* 인연 업적: 친구(50) · 절친(100) 은 코인, 특별한 사이(150)·엔딩은 그 사장님다운 한정판 */
const VN_LIM = {
  pet0:{n:'유리', near:['유리의 행잉 플랜트', 'furn', 'yuri_plant'], end:['크레스티드 게코 「유리의 벚꽃」', 'morph', 'crested_sakura']},
  pet1:{n:'서윤', near:['서윤의 자수정 램프', 'furn', 'seoyun_lamp'], end:['웨스턴 호그노즈 「문라이트」', 'morph', 'hog_moon']},
  pet2:{n:'하루', near:['하루의 곤충 표본 액자', 'furn', 'haru_frame'], end:['하루의 숲속 매트 바닥', 'floor', 'haru_mat']},
  aq0:{n:'다온', near:['다온의 미니 수초 어항', 'furn', 'daon_tank'], end:['다온의 수초 정원 벽지', 'wall', 'daon_wall']},
  aq1:{n:'민재', near:['민재의 아로와나 액자', 'furn', 'minjae_frame'], end:['아홀로틀 「민재의 은빛」', 'morph', 'axo_silver']},
  work:{n:'태오', near:['태오의 수제 공구벽', 'furn', 'teo_tools'], end:['태오가 짠 원목 마루', 'floor', 'teo_floor']},
  rival:{n:'한카이', near:['한카이 사인 유니폼', 'furn', 'hankai_jersey'], end:['한카이와의 우승 깃발', 'furn', 'hankai_flag']},
};
Object.assign(LIM_MORPH, {
  crested_sakura:{sp:'crested', n:'유리의 벚꽃 (한정)', c:{base:'#F7C8D6', dark:'#E8789C', light:'#FFFFFF', belly:'#FFFFFF', eye:'#8A5A6A', pat:'dalma', mix2:{lo:'#EE86A8', hi:'#FFFFFF'}}},
  hog_moon:{sp:'hognose', n:'문라이트 (한정)', c:{base:'#C8C8E8', dark:'#6A6A9A', light:'#F0F0FF', belly:'#2A2A3A', eye:'#8A8AC8'}},
  axo_silver:{sp:'axo', n:'민재의 은빛 (한정)', c:{base:'#C8D0D8', dark:'#8A98A8', light:'#F0F4F8', belly:'#FFFFFF', gill:'#7AB8E8'}},
});
['crested_sakura', 'hog_moon', 'axo_silver'].forEach(key => { const L = LIM_MORPH[key], sp = SPI[L.sp]; if (!sp || sp.morphs.some(m => m.limKey === key)) return; const m = M(L.n, 0, Object.assign({}, sp.morphs[0].c, L.c)); m.lim = 1; m.limKey = key; sp.morphs.push(m); });
Object.assign(FURN, {
  yuri_plant:{n:'유리의 행잉 플랜트 (한정)', price:0, cf:7, lim:1, wall:1, w:8, h:18, d(g, x, y){ R(g, x, y - 18, 1, 6, '#8A6A4A'); R(g, x - 5, y - 12, 10, 5, '#C8784A'); [[-7, -8], [-3, -5], [2, -4], [6, -7], [-1, -2]].forEach(([a, b]) => { R(g, x + a, y + b, 2, 5, '#6AB850'); R(g, x + a, y + b + 4, 2, 2, '#F2B8C8'); }); }},
  seoyun_lamp:{n:'서윤의 자수정 램프 (한정)', price:0, cf:7, lim:1, fl:1, w:6, h:16, d(g, x, y){ R(g, x - 4, y - 3, 8, 3, '#3A2A4A'); [[-3, -10, 3, 7], [0, -14, 3, 11], [3, -9, 2, 6]].forEach(([a, b, w, h]) => { R(g, x + a, y + b, w, h, '#9A6AD8'); R(g, x + a, y + b, 1, h, '#C8A8F8'); }); }},
  haru_frame:{n:'하루의 곤충 표본 액자 (한정)', price:0, cf:6, lim:1, wall:1, w:14, h:12, d(g, x, y){ R(g, x - 14, y - 12, 28, 12, '#6A4428'); R(g, x - 12, y - 10, 24, 8, '#F2E8D0'); [[-9, '#3A2418'], [-1, '#2A4A2A'], [7, '#4A2A18']].forEach(([a, c]) => { R(g, x + a, y - 8, 4, 4, c); R(g, x + a + 1, y - 9, 1, 1, c); }); }},
  daon_tank:{n:'다온의 미니 수초 어항 (한정)', price:0, cf:7, lim:1, fl:1, w:9, h:12, d(g, x, y){ R(g, x - 9, y - 3, 18, 3, '#E8E0D0'); R(g, x - 8, y - 12, 16, 9, '#8ACBE0'); R(g, x - 8, y - 5, 16, 2, '#4A3A2A'); [[-6, 5], [-3, 7], [2, 6], [5, 4]].forEach(([a, h]) => R(g, x + a, y - 5 - h, 1, h, '#4EA84A')); R(g, x - 1, y - 9, 2, 1, '#E8302A'); }},
  minjae_frame:{n:'민재의 아로와나 액자 (한정)', price:0, cf:7, lim:1, wall:1, w:16, h:12, d(g, x, y){ R(g, x - 16, y - 12, 32, 12, '#2A2A3A'); R(g, x - 15, y - 11, 30, 10, '#1A3A5A'); E(g, x, y - 6, 10, 2.4, '#C8D0D8'); R(g, x + 9, y - 7, 3, 2, '#C8D0D8'); R(g, x - 11, y - 7, 2, 1, '#1A1A1A'); }},
  teo_tools:{n:'태오의 수제 공구벽 (한정)', price:0, cf:6, lim:1, wall:1, w:14, h:14, d(g, x, y){ R(g, x - 14, y - 14, 28, 14, '#B88A5A'); for (let i = 0; i < 6; i++) R(g, x - 12 + i * 5, y - 12, 1, 1, '#6A4A2A'); R(g, x - 10, y - 10, 2, 8, '#8A8A90'); R(g, x - 11, y - 10, 4, 2, '#5A5A60'); R(g, x - 2, y - 11, 1, 9, '#C8784A'); R(g, x + 5, y - 10, 5, 2, '#8A8A90'); R(g, x + 7, y - 8, 1, 6, '#8A8A90'); }},
  hankai_jersey:{n:'한카이 사인 유니폼 (한정)', price:0, cf:7, lim:1, wall:1, w:12, h:14, d(g, x, y){ R(g, x - 8, y - 13, 16, 13, '#C8302A'); R(g, x - 12, y - 13, 4, 5, '#C8302A'); R(g, x + 8, y - 13, 4, 5, '#C8302A'); R(g, x - 3, y - 13, 6, 2, '#F2E8D8'); R(g, x - 3, y - 9, 6, 5, '#F2E8D8'); R(g, x - 2, y - 8, 4, 1, '#1A1A1A'); R(g, x - 5, y - 3, 8, 1, '#2A2A6A'); }},
  hankai_flag:{n:'한카이와의 우승 깃발 (한정)', price:0, cf:10, lim:1, fl:1, w:10, h:26, d(g, x, y){ R(g, x - 1, y - 26, 2, 26, '#8A6A4A'); R(g, x + 1, y - 25, 12, 8, '#E8B830'); R(g, x + 1, y - 25, 12, 1, '#FFF0A0'); R(g, x + 4, y - 23, 6, 4, '#C8302A'); R(g, x - 4, y - 2, 8, 2, '#5A3A22'); }},
});
Object.assign(WALLS, {daon_wall:{n:'다온의 수초 정원 벽지 (한정)', price:0, lim:1, c:['#2E5A3A', '#3E7A4A']}});
Object.assign(FLOORS, {haru_mat:{n:'하루의 숲속 매트 바닥 (한정)', price:0, lim:1, c:['#5A4230', '#4A3424']}, teo_floor:{n:'태오가 짠 원목 마루 (한정)', price:0, lim:1, c:['#C8945A', '#A8743A']}});
achAdd('인연', VN_KEYS.flatMap(k => { const V = VN_LIM[k], N = V.n;
  ACH_LIM[`vn150_${k}`] = {t:V.near[1], k:V.near[2]}; ACH_LIM[`vnEnd_${k}`] = {t:V.end[1], k:V.end[2]};
  return [[`vn20_${k}`, `${N}와 인사`, `${N}와 아는 사이 되기 (♥20)`, 15, () => vnRel(k).xp >= 20],
    [`vn50_${k}`, `${N}의 친구`, `${N}와 친구 되기 (♥50)`, 40, () => vnRel(k).xp >= 50],
    [`vn100_${k}`, `${N}의 절친`, `${N}와 절친 되기 (♥100)`, 120, () => vnRel(k).xp >= 100],
    [`vn150_${k}`, `${N}와 특별한 사이`, `${N}와 특별한 사이 되기 (♥150)`, 300, () => vnRel(k).xp >= 150],
    [`vnEnd_${k}`, `${N} 엔딩`, `${N}의 이야기 끝까지 보기`, 800, () => !!vnRel(k).ending]]; }));
['pet5', 'adult', 'old30', 'bond5', 'deco10', 'vivS', 'giant', 'iso150'].forEach(k => ACH_CAT[k] ||= '돌봄');
['dex10', 'dex30', 'dexAll', 'scale', 'wc5', 'rare'].forEach(k => ACH_CAT[k] ||= '수집');
['hatch1', 'hatch50', 'farm100'].forEach(k => ACH_CAT[k] ||= '성장·번식');
['job30', 'order10', 'repMax', 'rich'].forEach(k => ACH_CAT[k] ||= '알바');
['cup1', 'cupAll'].forEach(k => ACH_CAT[k] ||= '곤충 배틀');
['aqCycle', 'aqGuppy', 'aqS', 'aqDiscus', 'aqTrim', 'aqDex'].forEach(k => ACH_CAT[k] ||= '어항');
['room40', 'photo10'].forEach(k => ACH_CAT[k] ||= '방·생활');
/* 박람회 판매·전체 관리 세기 */
const _sellExpo = tankSell;
tankSell = function(tk){ _sellExpo(tk); const ok = $('tsOk'); if (!ok || !isAqExpo()) return; const run = ok.onclick; ok.onclick = () => { run(); bump('expo'); }; };
if ($('bAll')){ const _ba = $('bAll').onclick; if (_ba) $('bAll').onclick = function(){ bump('allcare'); return _ba.apply(this, arguments); }; }
/* 업적 목록: 분류별로 접어서 보기 */
const categoryIcon = {'돌봄':'ic-a-feed', '수집':'pi-dex', '성장·번식':'ic-a-parth', '알바':'ic-a-gear', '곤충 배틀':'ic-a-fight', '어항':'pi-fish', '방·생활':'pi-home', '인연':'ic-mood'};
const ACH_ORDER = ['돌봄', '수집', '성장·번식', '알바', '곤충 배틀', '어항', '방·생활', '인연'];
renderAch = function(){
  S.ach = S.ach || {}; const n = ACH.filter(a => S.ach[a[0]]).length; $('achInfo').textContent = `${n}/${ACH.length}`;
  const open = S.achOpen || {};
  $('achList').innerHTML = ACH_ORDER.map(cat => { const L = ACH.filter(a => (ACH_CAT[a[0]] || '방·생활') === cat), got = L.filter(a => S.ach[a[0]]).length;
    return `<details class="ach-cat" data-cat="${cat}"${open[cat] ? ' open' : ''}><summary><b><i class="ic category-icon ${categoryIcon[cat]}" aria-hidden="true"></i>${cat}</b><span class="sub">${got}/${L.length}</span><span class="gb"><i style="width:${L.length ? got / L.length * 100 : 0}%"></i></span></summary>${L.map(([k, nm, d, c]) => `<div class="ach ${S.ach[k] ? 'got' : 'lock'}"><div><div><i class="ic reward-icon ${S.ach[k] ? 'ic-trophy' : 'ic-lockmark'}" aria-hidden="true"></i>${nm}</div><div class="d">${d}${S.ach[k] ? ` · DAY ${Math.floor(S.ach[k] / 24) + 1} 달성` : ''}</div></div><b>${achRewardTag(k, c, !!S.ach[k])}</b></div>`).join('')}</details>`; }).join('');
  $('achList').querySelectorAll('details').forEach(d => d.ontoggle = () => { S.achOpen ||= {}; S.achOpen[d.dataset.cat] = d.open; });
};
/* 저장할 때 이름표, 불러올 때 번호 보정 (이 파일에서 더한 한정 모프 포함) */
S.pets.forEach(p => { if (p.limM){ const i = limMorphIdx(p.limM); if (i >= 0) p.morph = i; } });

/* ===== 업적 난이도 다시 매기기: 쉬운 건 코인, 몇 주 걸리는 것만 한정판 ===== */
/* 생각보다 쉬운 건 한정판에서 코인으로 */
['scale', 'old30', 'room40', 'vivS', 'order10', 'aqGuppy', 'aqDiscus'].forEach(k => delete ACH_LIM[k]);
/* 오래 걸리는 것에 한정판 */
Object.assign(ACH_LIM, {dexs75:{t:'morph', k:'leo_knight'}, day112:{t:'furn', k:'memwall'}, jobs100:{t:'furn', k:'plaque'}, expo1:{t:'furn', k:'discusposter'},
  clean500:{t:'floor', k:'mossfl'}, feed1000:{t:'wall', k:'starviv'}, aqjobs20:{t:'floor', k:'glasstile'}, aqS:{t:'wall', k:'ripple'}});
Object.keys(ACH_LIM).forEach(k => { const a = ACH.find(x => x[0] === k); if (a && a[3] < 200) a[3] = 250; });
const ACH_EXPO = ACH.find(x => x[0] === 'expo1'); if (ACH_EXPO){ ACH_EXPO[1] = '박람회 스타'; ACH_EXPO[2] = '아쿠아 박람회에서 어항 5개 팔기'; ACH_EXPO[4] = () => ST('expo') >= 5; }
/* 보상 없는 업적은 「기록」으로 */
const _achRw0 = achReward;
achReward = function(k, c){ if (!c && !(ACH_LIM && ACH_LIM[k])) return '(기록)'; return _achRw0(k, c); };
const _achTag0 = achRewardTag;
achRewardTag = function(k, c, got){ if (!c && !(ACH_LIM && ACH_LIM[k])) return got ? '완료' : '<span class="sub">기록</span>'; return _achTag0(k, c, got); };

/* 이미 해둔 것들로 바로 달성되는 업적은 조용히 처리 (예전 기록에서 알림 폭탄 방지) */
if (S.started && !S.achBulk){ S.achBulk = 1; S.ach ||= {}; let cnt = 0; ACH.forEach(([k, n, d, c, fn]) => { if (S.ach[k]) return; let ok = false; try { ok = fn(); } catch (e){} if (ok){ S.ach[k] = Math.floor(S.gh); achReward(k, c); cnt++; } }); if (cnt) addLog(`🏆 그동안 해온 것으로 업적 ${cnt}개를 한꺼번에 달성했긔!`); }
