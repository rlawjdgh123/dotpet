
/* 사육장 화면 해상도 배율. 사육장 캔버스는 논리 128폭 × RES로 그리고, RES배 그림(res:2)만 정밀하게 그려지긔 */
var RES = 2;
(() => {
'use strict';
const $ = id => document.getElementById(id);
const rnd = Math.random;
const clamp = (v, a = 0, b = 100) => Math.max(a, Math.min(b, v));
const pick = a => a[Math.floor(rnd() * a.length)];
