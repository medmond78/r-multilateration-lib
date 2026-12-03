// Run: node test.js
const assert = require("assert");
const { multilaterate } = require("./multilateration.js");

// example.R reference: R's optim gives (3.646588, 4.941838)
const r = multilaterate([6, 6.151, 8, 8], [[0, 0], [0, 10], [10, 0], [10, 10]]);
assert(Math.abs(r.position[0] - 3.646588) < 1e-3 && Math.abs(r.position[1] - 4.941838) < 1e-3, r.position);

// exact distances recover the true point
const T = [2.5, 7], A = [[0, 0], [10, 0], [5, 12]];
const e = multilaterate(A.map((a) => Math.hypot(a[0] - T[0], a[1] - T[1])), A);
assert(Math.hypot(e.position[0] - T[0], e.position[1] - T[1]) < 1e-4 && e.rss < 1e-8);

assert.throws(() => multilaterate([-1], [[0, 0]]));
assert.throws(() => multilaterate([1, 2], [[0, 0]]));
console.log("ok");
