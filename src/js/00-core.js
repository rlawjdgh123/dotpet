
/* 사육장 화면 해상도 배율. 사육장 캔버스는 논리 128폭 × RES로 그리고(36번 fitLcd가 화면 폭에 맞춰 정함), 2배 그림(res:2)은 칸 그대로 그려지긔 */
var SW = 128;   // 지금 보는 사육장 세계 폭(칸). 3자 192·대형 256, 나머지 128 (encW)
var RES = 4;   // 화면 크기에 맞춰 fitLcd가 4의 배수로 바꾸긔
(() => {
'use strict';
const $ = id => document.getElementById(id);
const rnd = Math.random;
const clamp = (v, a = 0, b = 100) => Math.max(a, Math.min(b, v));
const pick = a => a[Math.floor(rnd() * a.length)];
