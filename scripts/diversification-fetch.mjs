// Fetches weekly (Friday) closes for every free commodity futures series we can reach, with a sector tag:
//   Yahoo Finance continuous front-month futures (US/EU/global) and Sina Finance Chinese onshore main contracts.
// Writes { markets: [{ id, name, region, sector, px: { 'YYYY-MM-DD': close } }] } to argv[2].
// Usage: NODE_USE_ENV_PROXY=1 node scripts/diversification-fetch.mjs <out.json>
import { writeFileSync } from 'node:fs';
import { weekFri } from './lib.mjs';

const START = '2005-01-01';
const END = '2026-11-27';

// sector codes: EN energy, PM precious metals, IM industrial metals, GR grains & oilseeds,
//               SO softs & fibres, LV livestock & dairy, CH chemicals
const YAHOO = [
  ['gold', 'Gold', 'GC=F', 'PM'],
  ['silver', 'Silver', 'SI=F', 'PM'],
  ['platinum', 'Platinum', 'PL=F', 'PM'],
  ['palladium', 'Palladium', 'PA=F', 'PM'],
  ['copper', 'Copper (COMEX)', 'HG=F', 'IM'],
  ['alu', 'Aluminium (COMEX)', 'ALI=F', 'IM'],
  ['hrc', 'US hot-rolled steel', 'HRC=F', 'IM'],
  ['iron', 'Iron ore 62%', 'TIO=F', 'IM'],
  ['wti', 'WTI crude', 'CL=F', 'EN'],
  ['brent', 'Brent crude', 'BZ=F', 'EN'],
  ['heatoil', 'Heating oil', 'HO=F', 'EN'],
  ['gasoline', 'RBOB gasoline', 'RB=F', 'EN'],
  ['natgas', 'Natural gas', 'NG=F', 'EN'],
  ['coal', 'Coal (API2)', 'MTF=F', 'EN'],
  ['ethanol', 'Ethanol', 'EH=F', 'EN'],
  ['corn', 'Corn', 'ZC=F', 'GR'],
  ['wheat', 'Wheat (CBOT)', 'ZW=F', 'GR'],
  ['kcwheat', 'Wheat (KC HRW)', 'KE=F', 'GR'],
  ['soybeans', 'Soybeans', 'ZS=F', 'GR'],
  ['soymeal', 'Soybean meal', 'ZM=F', 'GR'],
  ['soyoil', 'Soybean oil', 'ZL=F', 'GR'],
  ['oats', 'Oats', 'ZO=F', 'GR'],
  ['rice', 'Rough rice', 'ZR=F', 'GR'],
  ['cotton', 'Cotton', 'CT=F', 'SO'],
  ['coffee', 'Coffee', 'KC=F', 'SO'],
  ['sugar', 'Sugar #11', 'SB=F', 'SO'],
  ['cocoa', 'Cocoa', 'CC=F', 'SO'],
  ['oj', 'Orange juice', 'OJ=F', 'SO'],
  ['hogs', 'Lean hogs', 'HE=F', 'LV'],
  ['cattle', 'Live cattle', 'LE=F', 'LV'],
  ['feeder', 'Feeder cattle', 'GF=F', 'LV'],
  ['milk', 'Class III milk', 'DC=F', 'LV'],
  ['butter', 'Butter', 'CB=F', 'LV'],
  ['cheese', 'Cheese', 'CSC=F', 'LV'],
  ['whey', 'Dry whey', 'DY=F', 'LV'],
  ['nfdm', 'Nonfat dry milk', 'GNF=F', 'LV'],
];
const SINA = [
  ['cn_copper', 'China copper', 'CU0', 'IM'],
  ['cn_alu', 'China aluminium', 'AL0', 'IM'],
  ['cn_zinc', 'China zinc', 'ZN0', 'IM'],
  ['cn_lead', 'China lead', 'PB0', 'IM'],
  ['cn_nickel', 'China nickel', 'NI0', 'IM'],
  ['cn_tin', 'China tin', 'SN0', 'IM'],
  ['cn_gold', 'China gold', 'AU0', 'PM'],
  ['cn_silver', 'China silver', 'AG0', 'PM'],
  ['cn_rebar', 'China rebar', 'RB0', 'IM'],
  ['cn_wire', 'China wire rod', 'WR0', 'IM'],
  ['cn_hrc', 'China hot-rolled coil', 'HC0', 'IM'],
  ['cn_coke', 'China coke', 'J0', 'IM'],
  ['cn_iron', 'China iron ore', 'I0', 'IM'],
  ['cn_sife', 'China ferrosilicon', 'SF0', 'IM'],
  ['cn_simn', 'China silicomanganese', 'SM0', 'IM'],
  ['cn_fuel', 'China fuel oil', 'FU0', 'EN'],
  ['cn_bitumen', 'China bitumen', 'BU0', 'EN'],
  ['cn_coking', 'China coking coal', 'JM0', 'EN'],
  ['cn_rubber', 'China rubber', 'RU0', 'SO'],
  ['cn_sugar', 'China sugar', 'SR0', 'SO'],
  ['cn_cotton', 'China cotton', 'CF0', 'SO'],
  ['cn_fibre', 'China fibreboard', 'FB0', 'SO'],
  ['cn_block', 'China blockboard', 'BB0', 'SO'],
  ['cn_soy1', 'China soybean No.1', 'A0', 'GR'],
  ['cn_soy2', 'China soybean No.2', 'B0', 'GR'],
  ['cn_soymeal', 'China soybean meal', 'M0', 'GR'],
  ['cn_soyoil', 'China soybean oil', 'Y0', 'GR'],
  ['cn_corn', 'China corn', 'C0', 'GR'],
  ['cn_starch', 'China corn starch', 'CS0', 'GR'],
  ['cn_rapeoil', 'China rapeseed oil', 'OI0', 'GR'],
  ['cn_rapemeal', 'China rapeseed meal', 'RM0', 'GR'],
  ['cn_rapeseed', 'China rapeseed', 'RS0', 'GR'],
  ['cn_palm', 'China palm oil', 'P0', 'GR'],
  ['cn_eggs', 'China eggs', 'JD0', 'LV'],
  ['cn_lldpe', 'China LLDPE', 'L0', 'CH'],
  ['cn_pvc', 'China PVC', 'V0', 'CH'],
  ['cn_pp', 'China polypropylene', 'PP0', 'CH'],
  ['cn_pta', 'China PTA', 'TA0', 'CH'],
  ['cn_methanol', 'China methanol', 'MA0', 'CH'],
  ['cn_glass', 'China glass', 'FG0', 'CH'],
  // short or discontinued histories, kept so the availability filter can report them
  ['cn_pulp', 'China pulp', 'SP0', 'SO'],
  ['cn_crude', 'China crude oil (INE)', 'SC0', 'EN'],
  ['cn_eg', 'China ethylene glycol', 'EG0', 'CH'],
  ['cn_cyarn', 'China cotton yarn', 'CY0', 'SO'],
  ['cn_apples', 'China apples', 'AP0', 'SO'],
  ['cn_dates', 'China red dates', 'CJ0', 'SO'],
  ['cn_wheat', 'China wheat', 'WH0', 'GR'],
  ['cn_rice1', 'China early rice', 'RI0', 'GR'],
  ['cn_rice2', 'China late rice', 'LR0', 'GR'],
  ['cn_rice3', 'China japonica rice', 'JR0', 'GR'],
];

const yahoo = async (t) => {
  const p1 = Math.floor(Date.parse(START) / 1000);
  const p2 = Math.floor(Date.parse(END) / 1000);
  const r = await fetch(
    `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(t)}?period1=${String(p1)}&period2=${String(p2)}&interval=1d`,
    { headers: { 'User-Agent': 'Mozilla/5.0' } },
  );
  const j = (await r.json()).chart.result[0];
  const c = j.indicators.quote[0].close;
  return j.timestamp
    .map((x, i) => [new Date(x * 1000).toISOString().slice(0, 10), c[i]])
    .filter(([, v]) => v != null && v > 0);
};
const sina = async (s) => {
  const r = await fetch(
    `https://stock2.finance.sina.com.cn/futures/api/json.php/IndexService.getInnerFuturesDailyKLine?symbol=${s}`,
  );
  return (await r.json())
    .map((x) => [x[0], +x[4]])
    .filter(([d, v]) => d >= START && d <= END && v > 0);
};
const weekly = (rows) => {
  const m = {};
  for (const [d, v] of rows) m[weekFri(d)] = v;
  return m;
};

const out = [];
for (const [region, list, get] of [
  ['west', YAHOO, yahoo],
  ['china', SINA, sina],
])
  for (const [id, name, t, sector] of list) {
    try {
      out.push({ id, name, region, sector, px: weekly(await get(t)) });
    } catch (e) {
      console.log('failed', id, String(e));
    }
  }
writeFileSync(process.argv[2], JSON.stringify({ markets: out }));
for (const m of out) {
  const d = Object.keys(m.px).sort();
  console.log(m.region.padEnd(6), m.sector, m.id.padEnd(12), d[0], d.at(-1), d.length);
}
console.log('markets', out.length);
