# 도트 사육일기 — 작업 규칙

## 구조
- 게임 코드는 `src/`에 나뉘어 있고, `node build.mjs`가 이어 붙여 루트 `index.html` 한 파일을 만든다. GitHub Pages는 루트 `index.html`을 그대로 서비스한다.
- **`index.html`을 직접 고치지 말 것.** 항상 `src/`를 고치고 `node build.mjs`로 다시 빌드한 뒤 둘 다 커밋한다. CI(`node build.mjs --check`)가 둘이 다르면 실패한다.
- `src/shell-head.html` · `src/shell-body.html` · `src/shell-tail.html`: 화면 뼈대(HTML)
- `src/styles/*.css`: 스타일 (파일 이름 순서대로 합쳐짐)
- `src/js/NN-이름.js`: 게임 코드. **파일 이름 앞 번호 순서대로 하나의 `<script>`로 합쳐진다.** 모듈이 아니라 전역을 공유하는 한 스크립트이므로, 위쪽 파일의 최상위 코드에서 아래쪽 파일의 `const`를 쓰면 안 된다(함수 선언은 괜찮다).
- 그림(`*.jpg`)은 루트에 두고 코드에서 파일 이름으로 바로 부른다.
- 앱(PWA): `manifest.webmanifest`·`icons/`는 루트. `sw.js`는 `node build.mjs`가 `src/sw-template.js`로 만든다(게임 파일이 바뀌면 버전이 바뀜). `sw.js`도 직접 고치지 말고 같이 커밋한다. 루트 그림은 오프라인용으로 자동 저장 목록에 들어간다.

## 파일 지도 (src/js)
00 core · 01 color · 02 pixel-buffer · 02a inflate(`inflateTxt`: 빌드가 `NEW_ART2` 한 줄을 deflate+base64로 압축해 넣고 실행 때 동기로 풀긔. 그래서 35번의 `const NEW_ART2 = {...};`는 반드시 한 줄로 둘 것) · 03 foods(먹이·벌레 애벌레) · 04 species(생물 데이터) · 04c genetics(모프 유전 고증판: 6종 레오·크레·팻테일·볼파이톤·콘·호그노즈. 개체마다 유전자형 `p.gt`({g:{유전자:0·1·2}, q:{다인자:0~100}}), 열성·불완전우성(슈퍼·치사)·우성·다인자, 콤보 이름, het. 겉모습은 `genPheno` → 종 기본색에 유전자 색 규칙(spot·dots·patch·pp 무늬 규칙). 새 조합 모프는 `genMorphIdx`가 sp.morphs 끝에 만들고(저장 안 함) 열 때마다 `genSync`가 다시 만듦. 크레 무늬는 PixelLab 무늬 틀(srcs.harle·pin·lilly·dalma)) · 05 sprites · 06 backgrounds(사육장 세계 크기 `encW(e)`: 2자 등 128칸·3자 192칸·대형 256칸(가로:세로 2:1). 지금 보는 폭은 전역 `SW`. 위치 숫자를 128로 쓰지 말고 `SW`·`encW(e)`를 쓸 것. 소품 위치는 `syncEncW`가 폭 비율대로 맞춤) · 06a enclosure-art(사육장 벽 6종·바닥재 10종 1배 그림, `encImg()`) · 07 state-save(저장·불러오기·SAVE_VER) · 08 actions(돌봄 행동) · 09 decor(비바리움 소품) · 10 room(내 방·가구·세트. 방 캔버스는 `RK`(4)배로 그려서 방 안 생물도 픽셀이 안 빠짐) · 11 scene-fx · 12 motions · 13 render · 14 zones(사육장↔어항) · 15 vn-data(인연 대사·이야기 데이터) · 16 vn-engine(인연 시스템) · 17 smallpets-shops-trips(소동물·상점·상점 이야기) · 18 jobs(상담 알바·뜰채 알바·알바 화면. 청소 알바는 없앰) · 19 insect-battle(곤충 배틀·리그·라이벌) · 20 excel-mode · 21 bond-diary · 22 collecting(채집·원정) · 23 aquarium · 24 aquarium-fish2 · 25 aquarium-decor-events · 26 cloud-save(Supabase 계정 저장) · 27 ui-town(화면 구성: 집·동네 지도·도감 3탭, 가게 선택지, 알바 친밀도) · 28 jobs-more(가게별 미니 알바 5종 `SHOPJOB`: 온실 습도 맞추기·애벌레 분류·수질 검사·심판 보조·사육장 조립(공방). 실수가 점수보다 많으면 급여 70%·친밀도 −2) · 29 insect-clubs(곤충 배틀 확장: 기술 슬롯 3칸, 동호회 8곳·완장, 3:3 팀전, 짝 구하기 대여, 한카이 이벤트) · 30 aqua-commissions(어항 세팅 의뢰·정기 관리·항의, 어항 통째로 팔기, 아쿠아 박람회(계절 9·23일 1.3배), 달력(시계 누르면)) · 31 guide(처음 안내 10단계, 종별 돌보는 법 카드, 새 기능 알림, 도감 탭 목표 수첩. 테스트에선 `S.noGuide = 1`로 끔) · 32 room-levels(방 넓히기 4단계: 사육장·어항 칸과 쾌적도 한도, 방 기능(사육 선반·어항 작업실·항온 사육실), 트로피 진열장. 칸 수는 `encCap()`/`tankCap()`) · 33 ach-rewards(업적 보상: 200 미만은 코인, 200 이상은 한정 모프·가구·벽지·바닥. 한정 모프는 33·34번에서 push) · 34 ach-more(자잘한 업적 대량 + 인연 업적(♥150·엔딩은 사장님별 한정판), 업적 분류 목록. **종에 일반 모프를 추가할 땐 34번보다 뒤 파일에서 push**) · 35 new-pet-art(새 생물 도트 — 전부 PixelLab: 크레·레오·프록아이·비어디드·볼파이톤·호그노즈·설카타·아홀로틀·헤라클레스·골든햄스터·칠리안로즈·토케이. 뱀은 9장(0 똬리·1~4 기어감·5 잠·6 두리번·7 고개듦·8 쭉뻗기), 곤충·햄스터·거미 9장, 거북 11장(3 숨기·10 목빼기). 프레임 11장 순서: 0 기본·1·2 걷기·3 엎드림·4 고개 듦·5 일어섬·6 기지개·7·8 꼬리·9 팔굽혀펴기·10 땅파기, acts는 레오와 같은 표. 확정 시트 1배 그림(`NEW_ART2`, 프레임 RLE)을 `blk`칸(정수)으로만 키워 그려서 안 뭉개지게. 뱀은 움직일 때 똬리를 풀고 기어감. 외곽선·안쪽 테두리는 그림 픽셀 단위 자리표시 색(#010101·#020202)으로 모프마다 칠함. `referencePets`에 넣고, 모프 색은 종 데이터 색으로 그라데이션 매핑. 행동 프레임은 이름이 ACTS 키와 같아야 쓰임) · 36 crisp-lcd(도트 표시: 사육장 캔버스는 논리 128폭 × `RES`(`fitLcd`가 화면 폭에 맞춰 4의 배수로 정함)로 그리고 브라우저가 화면 폭에 딱 맞게 줄여 표시(샤프 스케일링, 폭 100%·칸 두께 고름). 집·어항은 원래 해상도로 그린 뒤 `presentPixels(src, dst)`로 같은 방식 표시. 사진 저장은 `lcdShot()`. 확대·축소(`S.zoomI`, 1·1.5·2배) 와 생물 터치 판정(`lcdHitsPet`)) · 37 ui-pass(UI 정리 1차: 설정 톱니, 위쪽 알림, 집 화면 오늘 할 일 쪽지, 동네 장소 열림 `TOWN_OPEN`(게임 날짜 기준, 1일차부터: 곤충 쪽 2일·아쿠아리움 쪽 4일)·`S.townAll`) · 38 ui-scenes(가게 진열대를 선반 위 유리 사육장으로 + 입양 창, 도감 책 펼침면, 새 방 기본 가구) · 39 daily-hooks(다음날 기대 장치 — 전부 게임 날짜 기준: 요일 장날 `MARKET_DAY`(가게 화면에서만 `MKT_ON`으로 할인), 입고 예약 `S.resv`, 떠돌이 상인 `wmHere()`(이틀에 한 번)·`openMerchant()`, 생물 나들이 `S.trip`·`TRIPS`·엽서첩, 채집 덫 `S.trap`, 동네 지도 아래 소식판 `renderTownNews()`) · 40 pwa(앱 설치: 서비스워커 등록, 설정 화면 "앱으로 설치") · 41 genetics 화면 연결(newPet·가게 개체 모프·미확인 해츨링·메이팅 확률·개체 정보 het, 첫 화면에서 genSync)
- 42 reveal — 알 깨기와 가게 공통 모프 공개(`openClutch`, `revealMorphs`), 첫 부화 기록(`S.morphBook`), 썸네일 여백 계산(`portraitBounds`).
- 43 hunt — 직접 급여 시 종별 사냥·거절 연출(`drawMeal`, `finishMeal`). 08번 급여와 12번 동작에 연결.
- 44 habits — 소품별 쓰임(`spotUse`), 이용 효과(`useSpot`), 좋아하는 자리(`favoritePlace`). 09번 배치·12번 행동과 연결.
- 45 return — 게임 부화 시각(`eggDeadline`, 게임 1~3일), 로컬·클라우드 복귀 정산과 결과 창(`resumeLife`), 보관함 이동.
- 46 encounters — 게임 반나절별 돌발 사건(`rollIncidents`), 탈출·의뢰·산란·탈피 껍질·이상 행동 처리(`S.encounters`).
- 47 hand — 길게 누르기, 손 위 교감과 관찰 전용 종(`openHand`, `canHold`), 순함(`p.gentleness`).
- 48 breeder — 판매대(손님 게임 3~4시간)·게임 주간 시세·명성·박람회(`openBreeder`, `settleStall`, `S.breeder`), 혈통서(`openFamily`), 승급 안내(`promoteBreeder`), 최근 수상 20건(`S.breeder.honors`), 시작 시 복귀 처리.
- 99 end(전체 스크립트를 닫는 줄, 항상 마지막)

## 정해진 운영 규칙
- 실시간 운영형으로 간다(현실 1분 = 게임 1시간).
- **모든 일정은 게임 시간 기준**(07번 `gNow()`·`realDay()`(게임 날짜 키 'D00012')·`gDow()`·`gWhen()`·`gLeft()`). `Date.now()`는 저장 시각·ID·백업·자리 비운 실제 시간 계산에만 쓴다.
- 가게 입고는 게임 하루(0시)마다 바뀐다(`STOCK_H` = 24). 생물 가게 6종, 물고기 가게 7종. 종마다 흔함 3·보통 2·희귀 이상 1마리.
- 희귀(rar 3) 종은 분류별 자격증 또는 인증 등급, 전설(rar 4)은 마스터 자격증 또는 마스터 등급으로 입고된다(`LICENSES`·`speciesLocked`, 14번과 48번).
- 곤충 대회는 완장이 있어야 나간다: 구 대회 2개 · 전국 4개 · 세계 8개(`BAND_REQ`, 29번 파일).
- 사육장·어항 최대 칸은 숫자로 쓰지 말고 `encCap()`·`tankCap()`을 쓴다(방 단계마다 달라짐).
- 인연 친밀도 상승은 `vnGain()`으로만 올린다(`VN_GAIN` = 0.3배).

## 저장 데이터
- 저장 키 `dotpet-v1`. 구조를 바꾸면 `07-state-save.js`의 `SAVE_VER`를 올리고 `MIGRATIONS`에 변환 함수를 넣는다. 예전 기록이 깨지면 안 된다.
- `tests/fixtures/save-v33.json`은 예전 버전 저장 기록이다. 불러오기 테스트가 이걸로 확인한다.

## 테스트
- `npm test` = 디버그 빌드(`dist/debug.html`, `window.__ev` 훅 포함) + `tests/smoke.cjs` 실행.
- 새 시작, 알바(상담·뜰채·미니 5종), 곤충 배틀, 인연 약속, 어항·방, 열흘 진행, 막 누르기, 예전 저장 불러오기를 확인한다. 페이지 오류가 하나라도 나면 실패.
- 기능을 고치면 이 테스트를 통과시킨 뒤 커밋한다.

## 화면
- 화면은 **폭 390px로 고정**하고(`<meta name="viewport" content="width=390">`), 폰 폭에 맞춰 브라우저가 통째로 확대·축소한다. 그래서 어느 폰에서든 줄바꿈 위치가 같다. 폭 미디어쿼리(min-width·max-width)는 쓰지 않는다. 모달은 최대 358px.
- 캔버스 선명도 계산에는 `devicePixelRatio` 대신 `realDpr()`(36번)를 쓴다(확대·축소 배율 포함).
- 한글은 낱말 중간에서 끊지 않는다(`word-break: keep-all` 전역).
- 도트 캔버스를 CSS `image-rendering: pixelated`로 어중간한 배율로 늘리지 말 것. 정수배로 그린 뒤 줄여서 보여준다(36번).

## 도트 그림
- PixelLab(도트 AI)은 **생물 도트에만** 쓴다. 배경·소품·UI·엽서 같은 다른 그림은 PixelLab에 맡기지 않는다.

## 말투
- 게임 안 시스템 문구는 "~긔" 말투. 상점 사장님·한카이·손님 대사는 캐릭터 말투("~요" 등)를 유지한다.
