// 도트 사육일기 빌드: src/ 조각들을 이어 붙여 index.html 한 파일로 만든다.
//   node build.mjs           → index.html
//   node build.mjs --debug   → dist/debug.html (테스트용: window.__ev 훅 포함)
//   node build.mjs --check   → index.html이 src와 같은지 확인 (CI용)
import {readFileSync, writeFileSync, readdirSync, mkdirSync} from 'node:fs';
const rd = p => readFileSync(new URL(p, import.meta.url), 'utf8').replace(/\r\n/g, '\n');
const list = d => readdirSync(new URL(d, import.meta.url)).filter(f => !f.startsWith('.')).sort();
// Embed the Korean pixel face and its redistribution notice in the standalone game.
const fontData = readFileSync(new URL('./src/fonts/Galmuri11.woff2', import.meta.url)).toString('base64');
const fontLicense = rd('./src/fonts/Galmuri-LICENSE.txt');
const koreanFont = '/* Galmuri11\n' + fontLicense + '\n*/\n' +
  "@font-face{font-family:Galmuri11;src:url(data:font/woff2;base64," + fontData + ") format('woff2');font-display:swap}\n";
const css = koreanFont + list('./src/styles/').filter(f => f.endsWith('.css')).map(f => rd('./src/styles/' + f)).join('\n');
import {deflateSync} from 'node:zlib';
/* 큰 그림 데이터(NEW_ART2 한 줄)는 압축해서 넣고 실행할 때 inflateTxt로 풀긔 (index.html 크기를 1/3로) */
const packArt = t => t.replace(/^const NEW_ART2 = (\{.*\});$/m, (m, j) => 'const NEW_ART2 = JSON.parse(inflateTxt("' + deflateSync(Buffer.from(j), {level:9}).toString('base64') + '"));');
const js = list('./src/js/').filter(f => f.endsWith('.js')).map(f => packArt(rd('./src/js/' + f))).join('\n');
let out = rd('./src/shell-head.html') + '<style>' + css + '</style>' + rd('./src/shell-body.html') + '<script>' + js + '</script>' + rd('./src/shell-tail.html');
const arg = process.argv[2];
if (arg === '--debug'){
  const anchor = '\nrenderAll();\nif (!S.pets.length && !S.aq?.tanks.length) starter();';
  if (!out.includes(anchor)) throw new Error('debug anchor not found');
  out = out.replace(anchor, '\nwindow.__ev = s => eval(s);' + anchor);
  mkdirSync(new URL('./dist/', import.meta.url), {recursive:true});
  writeFileSync(new URL('./dist/debug.html', import.meta.url), out); console.log('dist/debug.html', out.length);
} else if (arg === '--check'){
  const cur = rd('./index.html'); if (cur !== out){ console.error('index.html이 src와 다르긔. node build.mjs로 다시 빌드하시긔'); process.exit(1); } console.log('index.html 최신 상태');
} else { writeFileSync(new URL('./index.html', import.meta.url), out); console.log('index.html', out.length); }
