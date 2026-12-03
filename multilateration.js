// JS port of R/multilateration.R: least-squares position from distances, Nelder-Mead from the anchor centroid.
function multilaterate(distances, coords) {
  if (distances.length !== coords.length) throw new Error("Number of distances must match points.");
  if (distances.some((d) => !(d >= 0))) throw new Error("Distances must be non-negative.");
  if (!coords.length) throw new Error("Need at least one sensor.");
  const f = (p) => coords.reduce((s, c, i) => s + (Math.hypot(p[0] - c[0], p[1] - c[1]) - distances[i]) ** 2, 0);
  let best = [0, 1].map((k) => coords.reduce((s, c) => s + c[k], 0) / coords.length);
  const step = Math.max(1e-3, ...coords.map((c) => Math.hypot(c[0] - best[0], c[1] - best[1]))) * 0.1;
  for (let restart = 0; restart < 3; restart++) best = nelderMead(f, best, step);
  return { position: best, rss: f(best) };
}

function nelderMead(f, x0, step) {
  let s = [x0, [x0[0] + step, x0[1]], [x0[0], x0[1] + step]].map((p) => ({ p, v: f(p) }));
  const mix = (a, b, t) => [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])];
  for (let it = 0; it < 500; it++) {
    s.sort((a, b) => a.v - b.v);
    if (Math.abs(s[2].v - s[0].v) < 1e-14) break;
    const c = [(s[0].p[0] + s[1].p[0]) / 2, (s[0].p[1] + s[1].p[1]) / 2];
    const mk = (p) => ({ p, v: f(p) });
    const r = mk(mix(c, s[2].p, -1));
    if (r.v < s[0].v) {
      const e = mk(mix(c, s[2].p, -2));
      s[2] = e.v < r.v ? e : r;
    } else if (r.v < s[1].v) s[2] = r;
    else {
      const k = mk(mix(c, s[2].p, r.v < s[2].v ? -0.5 : 0.5));
      if (k.v < Math.min(r.v, s[2].v)) s[2] = k;
      else s = s.map((q, i) => (i ? mk(mix(s[0].p, q.p, 0.5)) : q));
    }
  }
  return s.sort((a, b) => a.v - b.v)[0].p;
}

if (typeof module !== "undefined") module.exports = { multilaterate };
