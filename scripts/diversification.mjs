// How many commodity markets does diversification need? Commodity version of Blitz, Hanauer & Lohre,
// "(I Can't Get No) Diversification: Why Twenty Stocks Are Not Enough" (Robeco, Nov 2026).
//
// Real panel: every free commodity future with continuous weekly history from Apr 2015 to Jul 2024 (76 markets).
// Extended panel: the real markets plus simulated markets up to 300. The simulated markets copy the common-factor and
// sector loadings of randomly chosen real markets and get their own residual risk (real residual history, shifted
// in time so it is uncorrelated with every other market). Everything beyond 76 markets is simulation, not data.
//
// Mirrors the paper's exhibits:
//   1  total volatility vs tracking error against the full universe as the number of markets N grows
//   2  random vs sector-stratified selection (paper: neutral vs non-neutral)
//   3  long/short portfolios with N markets per leg: tracking error, mean return and information ratio
//      (real price-based signals on the 76 markets; a fixed-strength simulated signal on the 300)
// Usage: node scripts/diversification-fetch.mjs raw.json && node scripts/diversification.mjs raw.json
import { readFileSync, writeFileSync } from 'node:fs';

const raw = JSON.parse(readFileSync(process.argv[2], 'utf8'));
const OUT = 'public/data/diversification.json';
const SEED = 20261201;
const M_EXT = 300;
const IC = 0.01; // weekly information coefficient of the simulated signal
const SECTORS = ['EN', 'PM', 'IM', 'GR', 'SO', 'LV', 'CH'];
const SECTOR_NAME = {
  EN: 'Energy',
  PM: 'Precious metals',
  IM: 'Industrial metals',
  GR: 'Grains & oilseeds',
  SO: 'Softs & fibres',
  LV: 'Livestock & dairy',
  CH: 'Chemicals',
};

// ---------- utils ----------
function mulberry32(a) {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rnd = mulberry32(SEED);
const gauss = () => Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(2 * Math.PI * rnd());
const mean = (a) => a.reduce((s, v) => s + v, 0) / a.length;
const std = (a) => {
  const m = mean(a);
  let s = 0;
  for (const v of a) s += (v - m) ** 2;
  return Math.sqrt(s / (a.length - 1));
};
const quant = (a, q) => {
  const s = [...a].sort((x, y) => x - y);
  const p = (s.length - 1) * q;
  const lo = Math.floor(p);
  return s[lo] + (s[Math.min(lo + 1, s.length - 1)] - s[lo]) * (p - lo);
};
const r3 = (x) => Math.round(x * 1e3) / 1e3;
const r2 = (x) => Math.round(x * 1e2) / 1e2;
function sampleIdx(n, k) {
  const a = Array.from({ length: n }, (_, i) => i);
  for (let i = 0; i < k; i++) {
    const j = i + Math.floor(rnd() * (n - i));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a.slice(0, k);
}
function strat(sec, k) {
  // proportional allocation across sectors (largest remainder), random within sector
  const by = {};
  sec.forEach((s, i) => (by[s] ??= []).push(i));
  const keys = Object.keys(by);
  const q = keys.map((s) => (k * by[s].length) / sec.length);
  const base = q.map(Math.floor);
  let left = k - base.reduce((a, b) => a + b, 0);
  // remaining slots are drawn at random with probability proportional to each sector's fractional part
  const rem = q.map((v) => v - Math.floor(v));
  while (left > 0) {
    const tot = rem.reduce((a, b) => a + b, 0);
    let u = rnd() * tot;
    let i = 0;
    while (i < rem.length - 1 && u >= rem[i]) {
      u -= rem[i];
      i++;
    }
    base[i]++;
    rem[i] = 0;
    left--;
  }
  const out = [];
  keys.forEach((s, i) => {
    const pick = sampleIdx(by[s].length, Math.min(base[i], by[s].length));
    for (const p of pick) out.push(by[s][p]);
  });
  return out;
}
function eigvals(C) {
  const n = C.length;
  const A = C.map((r) => [...r]);
  for (let sweep = 0; sweep < 60; sweep++) {
    let off = 0;
    for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) off += A[p][q] ** 2;
    if (off < 1e-14) break;
    for (let p = 0; p < n; p++)
      for (let q = p + 1; q < n; q++) {
        const apq = A[p][q];
        if (Math.abs(apq) < 1e-15) continue;
        const theta = (A[q][q] - A[p][p]) / (2 * apq);
        const t = (theta >= 0 ? 1 : -1) / (Math.abs(theta) + Math.sqrt(theta * theta + 1));
        const c = 1 / Math.sqrt(t * t + 1);
        const s = t * c;
        for (let k = 0; k < n; k++) {
          const akp = A[k][p],
            akq = A[k][q];
          A[k][p] = c * akp - s * akq;
          A[k][q] = s * akp + c * akq;
        }
        for (let k = 0; k < n; k++) {
          const apk = A[p][k],
            aqk = A[q][k];
          A[p][k] = c * apk - s * aqk;
          A[q][k] = s * apk + c * aqk;
        }
      }
  }
  return A.map((r, i) => r[i]).sort((a, b) => b - a);
}
const enb = (ev) => {
  const t = ev.reduce((s, v) => s + Math.max(v, 0), 0);
  return Math.exp(-ev.reduce((s, v) => (v > 1e-12 ? s + (v / t) * Math.log(v / t) : s), 0));
};
function qnorm(p) {
  const a = [
    -39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269, -30.66479806614716,
    2.506628277459239,
  ];
  const b = [
    -54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972,
    -13.28068155288572,
  ];
  const c = [
    -0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734,
    4.374664141464968, 2.938163982698783,
  ];
  const d = [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416];
  const pl = 0.02425;
  if (p < pl) {
    const q = Math.sqrt(-2 * Math.log(p));
    return (
      (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) /
      ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1)
    );
  }
  if (p > 1 - pl) {
    const q = Math.sqrt(-2 * Math.log(1 - p));
    return (
      -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) /
      ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1)
    );
  }
  const q = p - 0.5;
  const r = q * q;
  return (
    ((((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q) /
    (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1)
  );
}
// rank-based normal transform of an array (average rank for ties)
function rankNormal(v) {
  const n = v.length;
  const idx = v.map((x, i) => i).sort((a, b) => v[a] - v[b]);
  const out = new Array(n);
  let i = 0;
  while (i < n) {
    let j = i;
    while (j + 1 < n && v[idx[j + 1]] === v[idx[i]]) j++;
    const r = (i + j) / 2 + 1; // average 1-based rank
    for (let k = i; k <= j; k++) out[idx[k]] = qnorm(r / (n + 1));
    i = j + 1;
  }
  return out;
}

// ---------- real panel ----------
const START = '2015-04-03';
const END = '2024-07-19';
const LAST_OK = '2024-07-12';
function friday(d, add) {
  const t = new Date(`${d}T00:00:00Z`);
  t.setUTCDate(t.getUTCDate() + add);
  return t.toISOString().slice(0, 10);
}
const dates = [];
for (let d = START; d <= END; d = friday(d, 7)) dates.push(d);
const kept = raw.markets.filter((m) => {
  const ds = Object.keys(m.px).sort();
  return ds[0] <= START && ds.at(-1) >= LAST_OK;
});
const dropped = raw.markets.filter((m) => !kept.includes(m)).map((m) => m.id);
const pxCols = kept.map((m) => {
  let last = null;
  return dates.map((d) => {
    if (m.px[d] != null) last = m.px[d];
    return last;
  });
});
// markets whose first price is after START (e.g. started on the first Friday) fall back to first available
pxCols.forEach((c, i) => {
  const f = c.find((v) => v != null);
  for (let t = 0; t < c.length && c[t] == null; t++) c[t] = f;
  void i;
});
const n = kept.length;
const T = dates.length - 1;
const R = Array.from({ length: T }, (_, t) => pxCols.map((px) => Math.log(px[t + 1] / px[t])));
const rdates = dates.slice(1);
const sec = kept.map((m) => m.sector);
console.log(
  `real panel: ${String(n)} markets, ${String(T)} weeks, ${rdates[0]} to ${rdates.at(-1)}; dropped ${dropped.join(',')}`,
);

const sd = kept.map((_, i) => std(R.map((r) => r[i])));
const Z = R.map((r) => r.map((v, i) => v / sd[i]));
const avgAnnVol = mean(sd) * Math.sqrt(52);
console.log('average annualised single-market volatility', r3(avgAnnVol));

// ---------- helpers on a standardised panel Zm (T x M) ----------
function curveStats(Zm, secs, grid, draws, doStrat) {
  const M = secs.length;
  const bench = Zm.map((z) => mean(z));
  const out = { n: [], vol: [], te: [], teLo: [], teHi: [], teStrat: [], volStrat: [] };
  for (const N of grid) {
    if (N > M) break;
    const vs = [],
      ts = [],
      tss = [],
      vss = [];
    const d = N === M ? 1 : draws;
    for (let k = 0; k < d; k++) {
      const s = N === M ? Array.from({ length: M }, (_, i) => i) : sampleIdx(M, N);
      const p = Zm.map((z) => {
        let a = 0;
        for (const i of s) a += z[i];
        return a / N;
      });
      vs.push(std(p));
      ts.push(std(p.map((v, t) => v - bench[t])));
      if (doStrat) {
        const s2 = N === M ? s : strat(secs, N);
        const p2 = Zm.map((z) => {
          let a = 0;
          for (const i of s2) a += z[i];
          return a / N;
        });
        vss.push(std(p2));
        tss.push(std(p2.map((v, t) => v - bench[t])));
      }
    }
    out.n.push(N);
    out.vol.push(r3(mean(vs)));
    out.te.push(r3(mean(ts)));
    out.teLo.push(r3(quant(ts, 0.1)));
    out.teHi.push(r3(quant(ts, 0.9)));
    if (doStrat) {
      out.teStrat.push(r3(mean(tss)));
      out.volStrat.push(r3(mean(vss)));
    }
  }
  return out;
}
const firstBelow = (c, key, x) => {
  const k = c[key].findIndex((v) => v <= x);
  return k < 0 ? null : c.n[k];
};

// ---------- 1 & 2: real panel ----------
const gridReal = [1, 2, 3, 4, 5, 7, 10, 15, 20, 25, 30, 40, 50, 60, 76];
const real = curveStats(Z, sec, gridReal, 200, true);
console.log('real vol', real.vol.join(' '));
console.log('real te ', real.te.join(' '));
console.log('real teS', real.teStrat.join(' '));

// correlation structure of the real universe, ordered by sector then region
const order = kept
  .map((m, i) => i)
  .sort(
    (a, b) =>
      SECTORS.indexOf(sec[a]) - SECTORS.indexOf(sec[b]) ||
      (kept[a].region === kept[b].region ? a - b : kept[a].region === 'west' ? -1 : 1),
  );
function corrOf(Zm, ids) {
  const cols = ids.map((i) => Zm.map((z) => z[i]));
  const mu = cols.map(mean);
  const T_ = Zm.length;
  const C = ids.map(() => Array(ids.length).fill(0));
  const v = cols.map((c, k) => c.reduce((s, x) => s + (x - mu[k]) ** 2, 0));
  for (let a = 0; a < ids.length; a++)
    for (let b = a; b < ids.length; b++) {
      let s = 0;
      for (let t = 0; t < T_; t++) s += (cols[a][t] - mu[a]) * (cols[b][t] - mu[b]);
      C[a][b] = C[b][a] = s / Math.sqrt(v[a] * v[b]);
    }
  return C;
}
const Call = corrOf(Z, order);
let sumC = 0,
  cntC = 0;
for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) ((sumC += Call[a][b]), cntC++);
const rhoAll = sumC / cntC;
const groupEnb = {};
const grp = (name, pred) => {
  const ids = kept.map((m, i) => (pred(m) ? i : -1)).filter((i) => i >= 0);
  const C = corrOf(Z, ids);
  let s = 0,
    c = 0;
  for (let a = 0; a < ids.length; a++)
    for (let b = a + 1; b < ids.length; b++) ((s += C[a][b]), c++);
  const ev = eigvals(C);
  groupEnb[name] = { n: ids.length, enb: r3(enb(ev)), rho: r3(s / c), pc1: r3(ev[0] / ids.length) };
};
for (const s of SECTORS) grp(s, (m) => m.sector === s);
grp('west', (m) => m.region === 'west');
grp('china', (m) => m.region === 'china');
grp('all', () => true);
console.log(
  'rho all',
  r3(rhoAll),
  JSON.stringify(groupEnb.all),
  'west',
  JSON.stringify(groupEnb.west),
  'china',
  JSON.stringify(groupEnb.china),
);
// ENB as the real universe grows
const enbCurve = { n: [], mean: [] };
for (const N of [2, 3, 5, 8, 12, 20, 30, 40, 50, 60, 76]) {
  const vals = [];
  for (let k = 0; k < (N === n ? 1 : 20); k++) {
    const s = N === n ? Array.from({ length: n }, (_, i) => i) : sampleIdx(n, N);
    vals.push(enb(eigvals(corrOf(Z, s))));
  }
  enbCurve.n.push(N);
  enbCurve.mean.push(r3(mean(vals)));
}
console.log('enb curve', enbCurve.mean.join(' '));

// ---------- calibrated extension to M_EXT markets ----------
// z_i = beta_i F + gamma_i S_sector(i) + e_i, loadings fitted leave-one-out so a market does not load on itself.
function ols2(y, x1, x2) {
  const T_ = y.length;
  let s11 = 0,
    s12 = 0,
    s22 = 0,
    s1y = 0,
    s2y = 0;
  for (let t = 0; t < T_; t++) {
    s11 += x1[t] * x1[t];
    s12 += x1[t] * x2[t];
    s22 += x2[t] * x2[t];
    s1y += x1[t] * y[t];
    s2y += x2[t] * y[t];
  }
  const det = s11 * s22 - s12 * s12;
  return [(s22 * s1y - s12 * s2y) / det, (s11 * s2y - s12 * s1y) / det];
}
const Fsum = Z.map((z) => z.reduce((a, b) => a + b, 0));
const secIdx = {};
sec.forEach((s, i) => (secIdx[s] ??= []).push(i));
const Ssum = {};
for (const s of SECTORS) Ssum[s] = Z.map((z) => secIdx[s].reduce((a, i) => a + z[i], 0));
const loads = [];
const resid = [];
for (let i = 0; i < n; i++) {
  const s = sec[i];
  const Fi = Z.map((z, t) => (Fsum[t] - z[i]) / (n - 1));
  const Si = Z.map((z, t) => (Ssum[s][t] - z[i]) / (secIdx[s].length - 1));
  // the sector factor is the raw leave-one-out sector average; the joint regression on both factors handles the overlap
  const [b, g] = ols2(
    Z.map((z) => z[i]),
    Fi,
    Si,
  );
  loads.push({ b, g });
  resid.push(Z.map((z, t) => z[i] - b * Fi[t] - g * Si[t]));
}
const residSd = resid.map((r) => std(r));
console.log(
  'mean beta',
  r3(mean(loads.map((l) => l.b))),
  'mean gamma',
  r3(mean(loads.map((l) => l.g))),
  'mean resid sd',
  r3(mean(residSd)),
);
// factor series used by simulated markets (real-universe factors)
const Fall = Z.map((z) => mean(z));
const Sall = {};
for (const s of SECTORS) {
  Sall[s] = Z.map((z) => mean(secIdx[s].map((i) => z[i])));
}
function buildExtended() {
  const K = M_EXT - n;
  const cols = [];
  const secs = [...sec];
  for (let k = 0; k < K; k++) {
    const j = Math.floor(rnd() * n);
    const src = Math.floor(rnd() * n);
    const shift = Math.floor(rnd() * T);
    const scale = residSd[j] / residSd[src];
    const s = sec[j];
    const z = Array.from(
      { length: T },
      (_, t) =>
        loads[j].b * Fall[t] + loads[j].g * Sall[s][t] + resid[src][(t + shift) % T] * scale,
    );
    const sdz = std(z);
    cols.push(z.map((v) => v / sdz));
    secs.push(s);
  }
  const Zm = Z.map((row, t) => [...row, ...cols.map((c) => c[t])]);
  return { Zm, secs };
}
const UNIVERSES = 3;
const universes = Array.from({ length: UNIVERSES }, buildExtended);

// ---------- 1 & 2: extended panel ----------
const gridExt = [1, 2, 3, 5, 10, 20, 30, 50, 76, 100, 150, 200, 250, 300];
const extRuns = universes.map((u) => curveStats(u.Zm, u.secs, gridExt, 40, true));
const ext = { n: extRuns[0].n };
for (const key of ['vol', 'te', 'teLo', 'teHi', 'teStrat', 'volStrat'])
  ext[key] = ext.n.map((_, k) => r3(mean(extRuns.map((r) => r[key][k]))));
console.log('ext n   ', ext.n.join(' '));
console.log('ext vol ', ext.vol.join(' '));
console.log('ext te  ', ext.te.join(' '));
console.log('ext teS ', ext.teStrat.join(' '));
// average pairwise correlation of the extended universe (from the equal-weight variance identity)
const extRho = mean(
  universes.map((u) => {
    const p = u.Zm.map((z) => mean(z));
    const v = std(p) ** 2;
    const M = u.secs.length;
    return (v * M - 1) / (M - 1);
  }),
);
console.log('ext average correlation', r3(extRho));

// ---------- 3a: long/short portfolios, generic ----------
// scores[t][i] -> long top k, short bottom k, in units X[t][i]; returns ret[kIdx][t]
function lsReturns(scores, X, grid) {
  const M = scores[0].length;
  const out = grid.map(() => []);
  for (let t = 0; t < scores.length; t++) {
    const idx = Array.from({ length: M }, (_, i) => i).sort((a, b) => scores[t][b] - scores[t][a]);
    const pre = [0];
    for (let r = 0; r < M; r++) pre.push(pre[r] + X[t][idx[r]]);
    grid.forEach((k, g) => {
      const top = pre[k] / k;
      const bot = (pre[M] - pre[M - k]) / k;
      out[g].push(top - bot);
    });
  }
  return out;
}
const irOf = (r) => (mean(r) / std(r)) * Math.sqrt(52);
function bootIr(r, B = 200, block = 13) {
  const nn = r.length;
  const o = [];
  for (let b = 0; b < B; b++) {
    const s = [];
    while (s.length < nn) {
      const st = Math.floor(rnd() * (nn - block + 1));
      for (let j = 0; j < block && s.length < nn; j++) s.push(r[st + j]);
    }
    o.push(irOf(s));
  }
  return [r3(quant(o, 0.05)), r3(quant(o, 0.95))];
}
// scale: dispersion of the unit the returns are measured in (1 for standardised returns; for volatility-scaled
// real returns it is the pooled standard deviation of the scaled returns, which is above 1 because trailing
// volatility is a noisy estimate)
const summarise = (rets, grid, ci, scale = 1) => {
  const b = ci ? rets.map((r) => bootIr(r)) : null;
  return {
    k: grid,
    ir: rets.map((r) => r3(irOf(r))),
    vol: rets.map((r) => r3((std(r) / scale) * avgAnnVol)),
    mean: rets.map((r) => r3((mean(r) / scale) * Math.sqrt(52) * avgAnnVol)),
    ...(b ? { lo: b.map((x) => x[0]), hi: b.map((x) => x[1]) } : {}),
  };
};

// ---------- 3b: real price-based signals ----------
const LB = 52,
  SKIP = 4,
  REV = 4;
const SIG_T0 = LB + 3;
const sig = { mom: [], rev: [], lowvol: [], X: [], dates: [] };
for (let t = SIG_T0; t < T - 1; t++) {
  const mom = [],
    rev = [],
    lv = [],
    X = [];
  for (let i = 0; i < n; i++) {
    let m = 0,
      rv = 0,
      s1 = 0;
    for (let u = t - LB + 1; u <= t; u++) {
      s1 += R[u][i];
      if (u <= t - SKIP) m += R[u][i];
      if (u > t - REV) rv += R[u][i];
    }
    const mu = s1 / LB;
    let v = 0;
    for (let u = t - LB + 1; u <= t; u++) v += (R[u][i] - mu) ** 2;
    const vol = Math.max(Math.sqrt(v / (LB - 1)), 0.3 * sd[i]); // floor: some illiquid series are flat for a year
    mom.push(m);
    rev.push(-rv);
    lv.push(-vol);
    X.push(R[t + 1][i] / vol);
  }
  sig.mom.push(mom);
  sig.rev.push(rev);
  sig.lowvol.push(lv);
  sig.X.push(X);
  sig.dates.push(rdates[t + 1]);
}
const transform = (v, neutral) => {
  if (!neutral) return rankNormal(v);
  const out = new Array(v.length);
  for (const s of SECTORS) {
    const ids = secIdx[s];
    const rn = rankNormal(ids.map((i) => v[i]));
    ids.forEach((i, k) => (out[i] = rn[k]));
  }
  return out;
};
const gridSig = [1, 2, 3, 5, 8, 10, 15, 20, 25, 30, 38];
const sdX = std(sig.X.flat());
console.log('pooled std of volatility-scaled real returns', r3(sdX));
function realScores(neutral) {
  const sc = { mom: [], rev: [], lowvol: [], multi: [] };
  for (let t = 0; t < sig.X.length; t++) {
    const a = transform(sig.mom[t], neutral);
    const b = transform(sig.rev[t], neutral);
    const c = transform(sig.lowvol[t], neutral);
    sc.mom.push(a);
    sc.rev.push(b);
    sc.lowvol.push(c);
    sc.multi.push(rankNormal(a.map((_, i) => (a[i] + b[i] + c[i]) / 3)));
  }
  return sc;
}
const realSig = {};
let momSectorShare = 0;
for (const neutral of [true, false]) {
  const sc = realScores(neutral);
  for (const name of ['mom', 'rev', 'lowvol', 'multi']) {
    realSig[`${name}_${neutral ? 'neutral' : 'non'}`] = summarise(
      lsReturns(sc[name], sig.X, gridSig),
      gridSig,
      true,
      sdX,
    );
  }
}
// share of cross-sectional momentum-score variance explained by sector membership (average over weeks)
{
  const shares = [];
  for (let t = 0; t < sig.mom.length; t++) {
    const v = rankNormal(sig.mom[t]);
    const m = mean(v);
    let sst = 0,
      ssb = 0;
    for (const x of v) sst += (x - m) ** 2;
    for (const s of SECTORS) {
      const ids = secIdx[s];
      const ms = mean(ids.map((i) => v[i]));
      ssb += ids.length * (ms - m) ** 2;
    }
    shares.push(ssb / sst);
  }
  momSectorShare = mean(shares);
}
console.log('real momentum sector share', r3(momSectorShare));
for (const k of Object.keys(realSig))
  console.log('real', k, 'IR', realSig[k].ir.join(' '), '| vol', realSig[k].vol.join(' '));

// ---------- 3c: simulated signal on the extended universe ----------
const gridSim = [1, 2, 3, 5, 10, 20, 30, 50, 75, 100, 150];
const shSec = Math.min(0.6, momSectorShare);
const icPrime = IC / Math.sqrt(1 - shSec);
const simRuns = { neutral: [], non: [] };
const REPS = 24;
for (const u of universes) {
  const M = u.secs.length;
  const sIdx = {};
  u.secs.forEach((s, i) => (sIdx[s] ??= []).push(i));
  const Tn = u.Zm.length - 1;
  for (let rep = 0; rep < REPS; rep++) {
    const scN = [];
    const scO = [];
    const X = [];
    for (let t = 0; t < Tn; t++) {
      const znext = u.Zm[t + 1];
      const b = {};
      for (const s of SECTORS) b[s] = gauss();
      const raw = new Array(M);
      for (let i = 0; i < M; i++)
        raw[i] =
          Math.sqrt(1 - shSec) * (icPrime * znext[i] + Math.sqrt(1 - icPrime * icPrime) * gauss()) +
          Math.sqrt(shSec) * b[u.secs[i]];
      // non-neutral: standardise across the universe
      const m = mean(raw);
      const s0 = std(raw);
      scO.push(raw.map((v) => (v - m) / s0));
      // neutral: standardise within sector
      const nz = new Array(M);
      for (const s of SECTORS) {
        const ids = sIdx[s];
        const vals = ids.map((i) => raw[i]);
        const mm = mean(vals);
        const ss = std(vals);
        ids.forEach((i, k) => (nz[i] = (vals[k] - mm) / ss));
      }
      scN.push(nz);
      X.push(znext);
    }
    simRuns.neutral.push(lsReturns(scN, X, gridSim));
    simRuns.non.push(lsReturns(scO, X, gridSim));
  }
}
const simOut = {};
for (const key of ['neutral', 'non']) {
  const runs = simRuns[key];
  const irs = gridSim.map((_, g) => runs.map((r) => irOf(r[g])));
  const vols = gridSim.map((_, g) => runs.map((r) => std(r[g]) * avgAnnVol));
  const means = gridSim.map((_, g) => runs.map((r) => mean(r[g]) * Math.sqrt(52) * avgAnnVol));
  simOut[key] = {
    k: gridSim,
    ir: irs.map((a) => r3(mean(a))),
    lo: irs.map((a) => r3(quant(a, 0.1))),
    hi: irs.map((a) => r3(quant(a, 0.9))),
    vol: vols.map((a) => r3(mean(a))),
    mean: means.map((a) => r3(mean(a))),
  };
}
console.log('sim ic', IC, 'sector share', r3(shSec));
console.log('sim k      ', gridSim.join(' '));
console.log('sim IR neut', simOut.neutral.ir.join(' '));
console.log('sim IR non ', simOut.non.ir.join(' '));
console.log('sim vol nt ', simOut.neutral.vol.join(' '));
console.log('sim vol non', simOut.non.vol.join(' '));
console.log('sim mean nt', simOut.neutral.mean.join(' '));

// ---------- write ----------
const thresholds = {};
for (const [name, c] of [
  ['real', real],
  ['ext', ext],
]) {
  thresholds[name] = {
    te20: firstBelow(c, 'te', 0.2),
    te10: firstBelow(c, 'te', 0.1),
    te20Strat: firstBelow(c, 'teStrat', 0.2),
    te10Strat: firstBelow(c, 'teStrat', 0.1),
    volFlat: (() => {
      const final = c.vol.at(-1);
      const k = c.vol.findIndex((v) => v <= final * 1.1);
      return c.n[k];
    })(),
  };
}
console.log('thresholds', JSON.stringify(thresholds));

writeFileSync(
  OUT,
  JSON.stringify({
    meta: {
      start: rdates[0],
      end: rdates.at(-1),
      weeks: T,
      nReal: n,
      nExt: M_EXT,
      universes: UNIVERSES,
      ic: IC,
      sectorShare: r3(shSec),
      avgAnnVol: r3(avgAnnVol),
      dropped,
      rhoReal: r3(rhoAll),
      rhoExt: r3(extRho),
      signalWeeks: sig.dates.length,
    },
    sectors: SECTOR_NAME,
    markets: order.map((i) => ({
      id: kept[i].id,
      name: kept[i].name,
      sector: kept[i].sector,
      region: kept[i].region,
    })),
    corr: Call.map((r) => r.map(r2)),
    real,
    ext,
    thresholds,
    bets: { groups: groupEnb, curve: enbCurve },
    realSig,
    sim: simOut,
  }),
);
console.log('wrote', OUT);
