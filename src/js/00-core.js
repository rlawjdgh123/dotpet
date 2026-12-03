
(() => {
'use strict';
const $ = id => document.getElementById(id);
const rnd = Math.random;
const clamp = (v, a = 0, b = 100) => Math.max(a, Math.min(b, v));
const pick = a => a[Math.floor(rnd() * a.length)];
