// Deeper look at the "effective independent bets" count: sampling noise, stress weeks, hand-built supply chains,
// spurious links and stale prices. Usage: node scripts/diversification-fetch.mjs raw.json && node scripts/independent-bets.mjs raw.json
import { readFileSync } from 'node:fs';
const raw = JSON.parse(readFileSync(process.argv[2], 'utf8'));
let seed = 7;
const rnd = () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const mean = (a) => a.reduce((s, v) => s + v, 0) / a.length;
const std = (a) => {
  const m = mean(a);
  return Math.sqrt(a.reduce((s, v) => s + (v - m) ** 2, 0) / (a.length - 1));
};
const quant = (a, q) => {
  const s = [...a].sort((x, y) => x - y);
  const p = (s.length - 1) * q;
  const lo = Math.floor(p);
  return s[lo] + (s[Math.min(lo + 1, s.length - 1)] - s[lo]) * (p - lo);
};
function jacobi(C) {
  const n = C.length,
    A = C.map((r) => [...r]);
  const V = Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => (i === j ? 1 : 0)),
  );
  for (let sw = 0; sw < 60; sw++) {
    let off = 0;
    for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) off += A[p][q] ** 2;
    if (off < 1e-14) break;
    for (let p = 0; p < n; p++)
      for (let q = p + 1; q < n; q++) {
        const apq = A[p][q];
        if (Math.abs(apq) < 1e-15) continue;
        const th = (A[q][q] - A[p][p]) / (2 * apq);
        const t = (th >= 0 ? 1 : -1) / (Math.abs(th) + Math.sqrt(th * th + 1));
        const c = 1 / Math.sqrt(t * t + 1),
          s = t * c;
        for (let k = 0; k < n; k++) {
          const x = A[k][p],
            y = A[k][q];
          A[k][p] = c * x - s * y;
          A[k][q] = s * x + c * y;
        }
        for (let k = 0; k < n; k++) {
          const x = A[p][k],
            y = A[q][k];
          A[p][k] = c * x - s * y;
          A[q][k] = s * x + c * y;
        }
        for (let k = 0; k < n; k++) {
          const x = V[k][p],
            y = V[k][q];
          V[k][p] = c * x - s * y;
          V[k][q] = s * x + c * y;
        }
      }
  }
  const idx = A.map((r, i) => i).sort((a, b) => A[b][b] - A[a][a]);
  return { ev: idx.map((i) => A[i][i]), vec: idx.map((i) => V.map((r) => r[i])) };
}
const enb = (ev) => {
  const t = ev.reduce((s, v) => s + Math.max(v, 0), 0);
  return Math.exp(-ev.reduce((s, v) => (v > 1e-12 ? s + (v / t) * Math.log(v / t) : s), 0));
};
function corrM(cols) {
  const n = cols.length,
    T = cols[0].length,
    mu = cols.map(mean);
  const v = cols.map((c, k) => c.reduce((s, x) => s + (x - mu[k]) ** 2, 0));
  const C = Array.from({ length: n }, () => Array(n).fill(0));
  for (let a = 0; a < n; a++)
    for (let b = a; b < n; b++) {
      let s = 0;
      for (let t = 0; t < T; t++) s += (cols[a][t] - mu[a]) * (cols[b][t] - mu[b]);
      C[a][b] = C[b][a] = s / Math.sqrt(v[a] * v[b]);
    }
  return C;
}
// panel (same as scripts/diversification.mjs)
const START = '2015-04-03',
  END = '2024-07-19',
  LAST_OK = '2024-07-12';
const fri = (d, a) => {
  const t = new Date(`${d}T00:00:00Z`);
  t.setUTCDate(t.getUTCDate() + a);
  return t.toISOString().slice(0, 10);
};
const dates = [];
for (let d = START; d <= END; d = fri(d, 7)) dates.push(d);
const kept = raw.markets.filter((m) => {
  const ds = Object.keys(m.px).sort();
  return ds[0] <= START && ds.at(-1) >= LAST_OK;
});
const px = kept.map((m) => {
  let last = null;
  const c = dates.map((d) => {
    if (m.px[d] != null) last = m.px[d];
    return last;
  });
  const f = c.find((v) => v != null);
  for (let t = 0; t < c.length && c[t] == null; t++) c[t] = f;
  return c;
});
const n = kept.length,
  T = dates.length - 1;
const R = px.map((c) => Array.from({ length: T }, (_, t) => Math.log(c[t + 1] / c[t])));
const sd = R.map(std);
const Zc = R.map((r, i) => r.map((v) => v / sd[i])); // [market][week]
const ids = kept.map((m) => m.id);
const ix = Object.fromEntries(ids.map((id, i) => [id, i]));
console.log('n', n, 'T', T);

const C0 = corrM(Zc);
const e0 = jacobi(C0);
console.log('ENB sample', enb(e0.ev).toFixed(1), 'PC1 share', (e0.ev[0] / n).toFixed(3));

// A. noise: truly independent series (circular shifts) and block bootstrap
const shifted = () =>
  Zc.map((c) => {
    const k = Math.floor(rnd() * T);
    return c.map((_, t) => c[(t + k) % T]);
  });
const nullE = Array.from({ length: 30 }, () => enb(jacobi(corrM(shifted())).ev));
console.log(
  'A. ENB of independent series, same shape: mean',
  mean(nullE).toFixed(1),
  'range',
  quant(nullE, 0.05).toFixed(1),
  quant(nullE, 0.95).toFixed(1),
);
const boot = [];
for (let b = 0; b < 60; b++) {
  const wk = [];
  while (wk.length < T) {
    const s = Math.floor(rnd() * (T - 13));
    for (let j = 0; j < 13 && wk.length < T; j++) wk.push(s + j);
  }
  boot.push(enb(jacobi(corrM(Zc.map((c) => wk.map((w) => c[w])))).ev));
}
console.log('A. bootstrap ENB 5-95%', quant(boot, 0.05).toFixed(1), quant(boot, 0.95).toFixed(1));

// B. stress: worst 20% weeks of equal-risk basket vs random weeks
const F = Array.from({ length: T }, (_, t) => mean(Zc.map((c) => c[t])));
const order = F.map((v, t) => t).sort((a, b) => F[a] - F[b]);
const k20 = Math.floor(T * 0.2);
const sub = (w) => Zc.map((c) => w.map((t) => c[t]));
const avgCorr = (C) => {
  let s = 0,
    c = 0;
  for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) ((s += C[a][b]), c++);
  return s / c;
};
const worst = sub(order.slice(0, k20)),
  best = sub(order.slice(-k20));
const Cw = corrM(worst),
  Cb = corrM(best);
const rndE = Array.from({ length: 40 }, () => {
  const w = [];
  const all = F.map((_, t) => t);
  for (let i = 0; i < k20; i++) {
    const j = i + Math.floor(rnd() * (T - i));
    [all[i], all[j]] = [all[j], all[i]];
    w.push(all[i]);
  }
  return enb(jacobi(corrM(sub(w))).ev);
});
console.log(
  'B. worst-20% weeks: ENB',
  enb(jacobi(Cw).ev).toFixed(1),
  'avg corr',
  avgCorr(Cw).toFixed(3),
  '| best-20%: ENB',
  enb(jacobi(Cb).ev).toFixed(1),
  'avg corr',
  avgCorr(Cb).toFixed(3),
  '| random 20% control ENB',
  mean(rndE).toFixed(1),
  quant(rndE, 0.05).toFixed(1),
  quant(rndE, 0.95).toFixed(1),
  'avg corr full',
  avgCorr(C0).toFixed(3),
);
// stress defined by the 20% largest absolute basket moves
const absOrder = F.map((v, t) => t).sort((a, b) => Math.abs(F[b]) - Math.abs(F[a]));
console.log(
  'B. big-move 20% weeks ENB',
  enb(jacobi(corrM(sub(absOrder.slice(0, k20)))).ev).toFixed(1),
);

// C. fundamental chains (hand-built; supply-chain / economic driver)
const CH = {
  'Crude & products': ['wti', 'brent', 'heatoil', 'gasoline', 'cn_fuel', 'cn_bitumen', 'ethanol'],
  'US natural gas': ['natgas'],
  'Thermal coal': ['coal'],
  'China ferrous chain': [
    'iron',
    'cn_iron',
    'cn_coke',
    'cn_coking',
    'cn_rebar',
    'cn_hrc',
    'cn_wire',
    'cn_sife',
    'cn_simn',
  ],
  'US steel': ['hrc'],
  'Base metals': [
    'copper',
    'cn_copper',
    'alu',
    'cn_alu',
    'cn_zinc',
    'cn_lead',
    'cn_nickel',
    'cn_tin',
  ],
  'Gold & silver': ['gold', 'cn_gold', 'silver', 'cn_silver'],
  PGMs: ['platinum', 'palladium'],
  'Oilseeds & veg oils': [
    'soybeans',
    'soymeal',
    'soyoil',
    'cn_soy1',
    'cn_soy2',
    'cn_soymeal',
    'cn_soyoil',
    'cn_palm',
    'cn_rapeoil',
    'cn_rapemeal',
    'cn_rapeseed',
  ],
  'Feed grains': ['corn', 'cn_corn', 'cn_starch', 'oats'],
  Wheat: ['wheat', 'kcwheat'],
  Rice: ['rice'],
  Sugar: ['sugar', 'cn_sugar'],
  Cotton: ['cotton', 'cn_cotton'],
  Coffee: ['coffee'],
  Cocoa: ['cocoa'],
  'Orange juice': ['oj'],
  Rubber: ['cn_rubber'],
  Cattle: ['cattle', 'feeder'],
  Hogs: ['hogs'],
  Eggs: ['cn_eggs'],
  Dairy: ['milk', 'butter', 'cheese', 'whey', 'nfdm'],
  'China petrochemicals': ['cn_lldpe', 'cn_pvc', 'cn_pp', 'cn_pta', 'cn_methanol'],
  'Construction materials': ['cn_fibre', 'cn_block', 'cn_glass'],
};
const chainOf = {};
for (const [k, v] of Object.entries(CH)) for (const id of v) chainOf[id] = k;
const missing = ids.filter((i) => !chainOf[i]);
console.log('C. chains', Object.keys(CH).length, 'unassigned', JSON.stringify(missing));
const within = [],
  across = [],
  acrossSig = [];
const crit = 1.96 / Math.sqrt(T);
const crossPairs = [],
  weakWithin = [];
for (let a = 0; a < n; a++)
  for (let b = a + 1; b < n; b++) {
    const c = C0[a][b];
    if (chainOf[ids[a]] === chainOf[ids[b]]) {
      within.push(c);
      weakWithin.push([c, ids[a], ids[b]]);
    } else {
      across.push(c);
      if (Math.abs(c) > crit) acrossSig.push(c);
      crossPairs.push([c, ids[a], ids[b]]);
    }
  }
console.log(
  'C. within-chain pairs',
  within.length,
  'avg corr',
  mean(within).toFixed(3),
  '| cross-chain pairs',
  across.length,
  'avg corr',
  mean(across).toFixed(3),
);
console.log(
  'C. cross-chain pairs with |rho| >',
  crit.toFixed(3),
  ':',
  acrossSig.length,
  'of',
  across.length,
  '=',
  ((acrossSig.length / across.length) * 100).toFixed(1) + '% (5% expected if truly unrelated)',
);
console.log(
  '   share of cross-chain pairs with rho>0:',
  ((across.filter((c) => c > 0).length / across.length) * 100).toFixed(1) + '%',
  '| mean |rho|',
  mean(across.map(Math.abs)).toFixed(3),
);
crossPairs.sort((x, y) => y[0] - x[0]);
console.log(
  'C. top cross-chain pairs',
  crossPairs
    .slice(0, 12)
    .map(([c, a, b]) => `${a}/${b} ${c.toFixed(2)}`)
    .join('; '),
);
weakWithin.sort((x, y) => x[0] - y[0]);
console.log(
  'C. weakest within-chain pairs',
  weakWithin
    .slice(0, 8)
    .map(([c, a, b]) => `${a}/${b} ${c.toFixed(2)}`)
    .join('; '),
);
// chain-level ENB
const chains = Object.keys(CH);
const chainSeries = chains.map((k) => {
  const m = CH[k].map((id) => Zc[ix[id]]);
  const s = Array.from({ length: T }, (_, t) => mean(m.map((c) => c[t])));
  return s;
});
const Cc = corrM(chainSeries);
console.log(
  'C. chain-level: chains',
  chains.length,
  'ENB of chain-average returns',
  enb(jacobi(Cc).ev).toFixed(1),
  'avg cross-chain corr',
  avgCorr2(Cc).toFixed(3),
);
function avgCorr2(C) {
  let s = 0,
    c = 0;
  for (let a = 0; a < C.length; a++) for (let b = a + 1; b < C.length; b++) ((s += C[a][b]), c++);
  return s / c;
}

// D. the palm oil example
const probe = (id) => {
  const a = ix[id];
  const rows = ids
    .map((o, b) => [C0[a][b], o])
    .filter(([, o]) => o !== id)
    .sort((x, y) => y[0] - x[0]);
  const sig = rows.filter(([c]) => Math.abs(c) > crit).length;
  return `${id}: top ${rows
    .slice(0, 5)
    .map(([c, o]) => `${o} ${c.toFixed(2)}`)
    .join(', ')} | bottom ${rows
    .slice(-3)
    .map(([c, o]) => `${o} ${c.toFixed(2)}`)
    .join(
      ', ',
    )} | significant vs ${rows.length}: ${sig} (chance alone ~${(rows.length * 0.05).toFixed(0)})`;
};
console.log('D.', probe('cn_palm'));
console.log('D. natgas (US power fuel proxy):', probe('natgas'));
const cp = C0[ix.cn_palm][ix.natgas];
console.log('D. palm vs natgas corr', cp.toFixed(3), 'std error', (1 / Math.sqrt(T)).toFixed(3));

// E. common (macro) factor: PC1 loadings
const v1 = e0.vec[0];
const sign = Math.sign(v1.reduce((a, b) => a + b, 0)) || 1;
const l1 = v1.map((x) => x * sign * Math.sqrt(e0.ev[0]));
console.log(
  'E. PC1 share',
  ((e0.ev[0] / n) * 100).toFixed(1) + '%',
  '| markets with positive PC1 loading',
  l1.filter((x) => x > 0).length,
  'of',
  n,
  '| mean loading',
  mean(l1).toFixed(2),
);
const lo = l1.map((x, i) => [x, ids[i]]).sort((a, b) => a[0] - b[0]);
console.log(
  '   lowest loadings',
  lo
    .slice(0, 6)
    .map(([x, id]) => `${id} ${x.toFixed(2)}`)
    .join(', '),
  '| highest',
  lo
    .slice(-6)
    .map(([x, id]) => `${id} ${x.toFixed(2)}`)
    .join(', '),
);
// ENB after removing PC1
console.log('E. ENB of the spectrum without PC1:', enb(e0.ev.slice(1)).toFixed(1), 'of', n - 1);
// share of cross-chain correlation explained by PC1
const resC = C0.map((r, a) => r.map((c, b) => (a === b ? 1 : c - l1[a] * l1[b])));
let ss0 = 0,
  ss1 = 0;
for (let a = 0; a < n; a++)
  for (let b = a + 1; b < n; b++)
    if (chainOf[ids[a]] !== chainOf[ids[b]]) {
      ss0 += C0[a][b] ** 2;
      ss1 += resC[a][b] ** 2;
    }
console.log(
  'E. cross-chain correlation (sum of squares) left after removing PC1:',
  ((ss1 / ss0) * 100).toFixed(1) + '%',
);

// F. is low correlation partly an illiquidity/stale-price artefact?
const zeroShare = R.map((r) => r.filter((v) => v === 0).length / T);
const avgAbs = ids.map((_, a) =>
  mean(ids.map((__, b) => (a === b ? null : Math.abs(C0[a][b]))).filter((x) => x != null)),
);
const mz = mean(zeroShare),
  ma = mean(avgAbs);
let sxy = 0,
  sxx = 0,
  syy = 0;
zeroShare.forEach((z, i) => {
  sxy += (z - mz) * (avgAbs[i] - ma);
  sxx += (z - mz) ** 2;
  syy += (avgAbs[i] - ma) ** 2;
});
console.log(
  'F. corr(share of zero-return weeks, average |correlation| with other markets) =',
  (sxy / Math.sqrt(sxx * syy)).toFixed(2),
);
const rows = ids.map((id, i) => [zeroShare[i], id, avgAbs[i]]).sort((a, b) => b[0] - a[0]);
console.log(
  'F. most stale markets (zero-return weeks, avg |corr|):',
  rows
    .slice(0, 10)
    .map(([z, id, c]) => `${id} ${(z * 100).toFixed(0)}% ${c.toFixed(2)}`)
    .join('; '),
);
const stale = ids.filter((_, i) => zeroShare[i] > 0.08);
const liquid = ids.filter((_, i) => zeroShare[i] <= 0.08);
console.log(
  'F. markets with >8% zero-return weeks:',
  stale.length,
  '| avg |corr| stale',
  mean(stale.map((id) => avgAbs[ix[id]])).toFixed(3),
  'vs liquid',
  mean(liquid.map((id) => avgAbs[ix[id]])).toFixed(3),
);
// ENB with stale markets removed
const keepIdx = ids.map((_, i) => i).filter((i) => zeroShare[i] <= 0.08);
console.log(
  'F. ENB of the',
  keepIdx.length,
  'markets with <=8% zero-return weeks:',
  enb(jacobi(corrM(keepIdx.map((i) => Zc[i]))).ev).toFixed(1),
);
