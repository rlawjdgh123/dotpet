# 도트 사육일기 — 작업 규칙

## 구조
- 게임 코드는 `src/`에 나뉘어 있고, `node build.mjs`가 이어 붙여 루트 `index.html` 한 파일을 만든다. GitHub Pages는 루트 `index.html`을 그대로 서비스한다.
- **`index.html`을 직접 고치지 말 것.** 항상 `src/`를 고치고 `node build.mjs`로 다시 빌드한 뒤 둘 다 커밋한다. CI(`node build.mjs --check`)가 둘이 다르면 실패한다.
- `src/shell-head.html` · `src/shell-body.html` · `src/shell-tail.html`: 화면 뼈대(HTML)
- `src/styles/*.css`: 스타일 (파일 이름 순서대로 합쳐짐)
- `src/js/NN-이름.js`: 게임 코드. **파일 이름 앞 번호 순서대로 하나의 `<script>`로 합쳐진다.** 모듈이 아니라 전역을 공유하는 한 스크립트이므로, 위쪽 파일의 최상위 코드에서 아래쪽 파일의 `const`를 쓰면 안 된다(함수 선언은 괜찮다).
- 그림(`*.jpg`)은 루트에 두고 코드에서 파일 이름으로 바로 부른다.

## 파일 지도 (src/js)
00 core · 01 color · 02 pixel-buffer · 03 foods(먹이·벌레 애벌레) · 04 species(생물 데이터) · 05 sprites · 06 backgrounds · 07 state-save(저장·불러오기·SAVE_VER) · 08 actions(돌봄 행동) · 09 decor(비바리움 소품) · 10 room(내 방·가구·세트) · 11 scene-fx · 12 motions · 13 render · 14 zones(사육장↔어항) · 15 vn-data(인연 대사·이야기 데이터) · 16 vn-engine(인연 시스템) · 17 smallpets-shops-trips(소동물·상점·상점 이야기) · 18 jobs(알바) · 19 insect-battle(곤충 배틀·리그·라이벌) · 20 excel-mode · 21 bond-diary · 22 collecting(채집·원정) · 23 aquarium · 24 aquarium-fish2 · 25 aquarium-decor-events · 26 cloud-save(Supabase 계정 저장)

## 저장 데이터
- 저장 키 `dotpet-v1`. 구조를 바꾸면 `07-state-save.js`의 `SAVE_VER`를 올리고 `MIGRATIONS`에 변환 함수를 넣는다. 예전 기록이 깨지면 안 된다.
- `tests/fixtures/save-v33.json`은 예전 버전 저장 기록이다. 불러오기 테스트가 이걸로 확인한다.

## 테스트
- `npm test` = 디버그 빌드(`dist/debug.html`, `window.__ev` 훅 포함) + `tests/smoke.cjs` 실행.
- 새 시작, 알바 3종, 곤충 배틀, 인연 약속, 어항·방, 열흘 진행, 막 누르기, 예전 저장 불러오기를 확인한다. 페이지 오류가 하나라도 나면 실패.
- 기능을 고치면 이 테스트를 통과시킨 뒤 커밋한다.

## 말투
- 게임 안 시스템 문구는 "~긔" 말투. 상점 사장님·한카이·손님 대사는 캐릭터 말투("~요" 등)를 유지한다.
