import { scaleLinear } from 'd3-scale';
import { useState, type ReactNode } from 'react';

export type TvLicenceChartKind =
  | 'tiles'
  | 'fee'
  | 'inforce'
  | 'income'
  | 'sales'
  | 'evasion'
  | 'reach'
  | 'nln'
  | 'collection'
  | 'enforcement'
  | 'scale'
  | 'timeline';

const mono = { fontFamily: 'var(--font-mono)' } as const;
const n0 = (v: number) => Math.round(v).toLocaleString('en-GB');
const n1 = (v: number) =>
  v.toLocaleString('en-GB', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const n2 = (v: number) =>
  v.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/* ------------------------------------------------------------------ */
/* Data. Sources are named in each chart caption and in the post.      */
/* ------------------------------------------------------------------ */

// Colour licence fee in force from April of each year (£).
const FEE: [string, number][] = [
  ['2016', 145.5],
  ['2017', 147],
  ['2018', 150.5],
  ['2019', 154.5],
  ['2020', 157.5],
  ['2021', 159],
  ['2022', 159],
  ['2023', 159],
  ['2024', 169.5],
  ['2025', 174.5],
  ['2026', 180],
];

const YEARS = ['2019-20', '2020-21', '2021-22', '2022-23', '2023-24', '2024-25', '2025-26'];
// Licences in force at year end, millions (NAO Figure 1 in the Trust Statements).
const IN_FORCE = [25.67, 25.28, 24.81, 24.37, 24.1, 23.79, 23.25];
// Net licence fee income, £m. 2019-20 is excluded: it omits £253m of DWP grant payments.
const INCOME: [string, number][] = [
  ['2020-21', 3747],
  ['2021-22', 3800],
  ['2022-23', 3741],
  ['2023-24', 3660],
  ['2024-25', 3843],
  ['2025-26', 3879],
];
// Licences sold in the year, millions: paid-for and free over-75 (Pension Credit).
const SALES: [string, number, number][] = [
  ['2021-22', 23.92, 0.77],
  ['2022-23', 23.5, 0.76],
  ['2023-24', 22.94, 0.78],
  ['2024-25', 22.59, 0.83],
  ['2025-26', 22.01, 0.83],
];
// Total licences sold as published by the NAO (the parts above are rounded separately).
const SALES_TOTAL = [24.69, 24.26, 23.72, 23.42, 22.83];
// Estimated evasion rate, % (annual average). Two estimation bases overlap in 2023-24.
const EVASION_SURVEY = [6.95, 7.58, 9.38, 10.58, 11.3, null, null];
const EVASION_PANEL = [null, null, null, null, 12.04, 12.29, 11.93];
// Estimated proportion of households watching licensable content, %.
const REACH_SURVEY = [94.06, 93.02, 92.48, 91.54, 90.19, null, null];
const REACH_PANEL = [null, null, null, null, 91.45, 89.96, 87.22];
// "No licence needed" declarations, millions.
const NLN = [2.39, 2.42, 2.48, 2.84, 3.29, 3.64, 3.7];
// Cost of collection: £m and % of licence fee income. 2021-22 £m is derived (2022-23 £136.5m less the £14.3m rise).
const COLLECTION: [string, number, number][] = [
  ['2021-22', 122.2, 3.2],
  ['2022-23', 136.5, 3.7],
  ['2023-24', 145, 4.0],
  ['2024-25', 165.6, 4.3],
  ['2025-26', 190.5, 4.9],
];
// TV Licensing prosecutions for licence evasion, England and Wales (calendar years, published points only).
const PROSECUTIONS: [string, number][] = [
  ['2017', 137913],
  ['2019', 114000],
  ['2022', 40220],
  ['2025', 18246],
];
// Household visits by TV Licensing officers (2024-25 is "nearly 2 million", about +50% on 2023-24).
const VISITS: [string, number, string][] = [
  ['2022-23', 1.075, '1.08m'],
  ['2023-24', 1.314, '1.31m'],
  ['2024-25', 1.97, 'nearly 2m'],
];

/* ------------------------------------------------------------------ */
/* Primitives                                                           */
/* ------------------------------------------------------------------ */

function Fig({ label, title, children }: { label: string; title?: string; children: ReactNode }) {
  return (
    <figure
      className="not-prose border-border bg-card my-8 rounded-lg border p-4"
      aria-label={label}
    >
      {title && <h4 className="mb-3 text-sm font-semibold">{title}</h4>}
      {children}
    </figure>
  );
}

const Caption = ({ children }: { children: ReactNode }) => (
  <figcaption className="text-muted-foreground mt-3 text-xs leading-relaxed" style={mono}>
    {children}
  </figcaption>
);

function Legend({ items }: { items: { label: string; color: string }[] }) {
  return (
    <ul className="text-muted-foreground mb-3 flex flex-wrap gap-x-4 gap-y-1 text-xs" style={mono}>
      {items.map((i) => (
        <li key={i.label} className="flex items-center gap-1.5">
          <span
            className="inline-block h-2.5 w-2.5 rounded-sm"
            style={{ background: i.color }}
            aria-hidden
          />
          {i.label}
        </li>
      ))}
    </ul>
  );
}

type Col = {
  label: string;
  value: number;
  text: string;
  faded?: boolean;
  parts?: { v: number; c: string }[];
};

/** Columns drawn as HTML so labels never clip. Heights are relative to `max`, always from zero. */
function Columns({
  rows,
  max,
  color = 'var(--chart-1)',
  height = 208,
  sub,
}: {
  rows: Col[];
  max?: number;
  color?: string;
  height?: number;
  sub?: (r: Col) => string | undefined;
}) {
  const top = max ?? Math.max(...rows.map((r) => r.value));
  return (
    <ul className="flex items-end gap-1 sm:gap-2.5" style={{ height }}>
      {rows.map((r) => (
        <li key={r.label} className="flex h-full min-w-0 flex-1 flex-col justify-end text-center">
          <span
            className="text-muted-foreground mb-1 text-[10px] tabular-nums sm:text-[11px]"
            style={mono}
          >
            {r.text}
          </span>
          <span
            className="flex w-full flex-col-reverse overflow-hidden rounded-t"
            style={{
              height: `${String((r.value / top) * 78)}%`,
              minHeight: 2,
              opacity: r.faded ? 0.55 : 1,
            }}
          >
            {r.parts ? (
              r.parts.map((p, i) => (
                <span
                  key={i}
                  style={{ height: `${String((p.v / r.value) * 100)}%`, background: p.c }}
                  className="w-full"
                />
              ))
            ) : (
              <span className="h-full w-full" style={{ background: color }} />
            )}
          </span>
          <span
            className="text-muted-foreground mt-1 text-[10px] leading-tight sm:text-[11px]"
            style={mono}
          >
            {r.label}
          </span>
          {sub?.(r) && (
            <span className="text-muted-foreground text-[10px] tabular-nums" style={mono}>
              {sub(r)}
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

type Series = { name: string; color: string; values: (number | null)[]; dashed?: boolean };

function Lines({
  cats,
  series,
  min,
  max,
  step,
  unit,
  label,
}: {
  cats: string[];
  series: Series[];
  min: number;
  max: number;
  step: number;
  unit: string;
  label: string;
}) {
  const W = 720;
  const H = 280;
  const m = { t: 18, r: 24, b: 30, l: 44 };
  const x = scaleLinear()
    .domain([0, cats.length - 1])
    .range([m.l, W - m.r]);
  const y = scaleLinear()
    .domain([min, max])
    .range([H - m.b, m.t]);
  const ticks: number[] = [];
  for (let v = min; v <= max + 1e-9; v += step) ticks.push(v);
  const [hover, setHover] = useState<number>();
  const segments = (vals: (number | null)[]) => {
    const out: [number, number][][] = [];
    let cur: [number, number][] = [];
    vals.forEach((v, i) => {
      if (v == null) {
        if (cur.length) out.push(cur);
        cur = [];
      } else cur.push([i, v]);
    });
    if (cur.length) out.push(cur);
    return out;
  };
  const readout =
    hover == null
      ? 'Point at the chart for a year.'
      : `${cats[hover] ?? ''}: ${series
          .flatMap((s) => {
            const v = s.values[hover];
            return v == null ? [] : [`${s.name} ${n2(v)}${unit}`];
          })
          .join(' · ')}`;
  return (
    <>
      <svg
        viewBox={`0 0 ${String(W)} ${String(H)}`}
        role="img"
        aria-label={label}
        className="h-auto w-full"
      >
        {ticks.map((v) => (
          <g key={v} fontSize="11" fill="var(--muted-foreground)" fontFamily="var(--font-mono)">
            <line x1={m.l} x2={W - m.r} y1={y(v)} y2={y(v)} stroke="var(--border)" />
            <text x={m.l - 6} y={y(v) + 4} textAnchor="end">{`${String(v)}${unit}`}</text>
          </g>
        ))}
        {cats.map((c, i) => (
          <text
            key={c}
            x={x(i)}
            y={H - 8}
            textAnchor="middle"
            fontSize="11"
            fill="var(--muted-foreground)"
            fontFamily="var(--font-mono)"
          >
            {c}
          </text>
        ))}
        {series.map((s) =>
          segments(s.values).map((seg, k) => (
            <g key={`${s.name}-${String(k)}`}>
              <path
                d={seg
                  .map(([i, v], j) => `${j ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`)
                  .join('')}
                fill="none"
                stroke={s.color}
                strokeWidth={2}
                strokeDasharray={s.dashed ? '5 4' : undefined}
              />
              {seg.map(([i, v]) => (
                <circle
                  key={i}
                  cx={x(i)}
                  cy={y(v)}
                  r={3.5}
                  fill={s.color}
                  stroke="var(--card)"
                  strokeWidth={1.5}
                />
              ))}
            </g>
          )),
        )}
        {hover != null && (
          <line
            x1={x(hover)}
            x2={x(hover)}
            y1={m.t}
            y2={H - m.b}
            stroke="var(--muted-foreground)"
            strokeDasharray="3 3"
          />
        )}
        <rect
          x={m.l}
          y={m.t}
          width={W - m.l - m.r}
          height={H - m.t - m.b}
          fill="transparent"
          onPointerMove={(e) => {
            const box = e.currentTarget.getBoundingClientRect();
            const px = ((e.clientX - box.left) / box.width) * (W - m.l - m.r) + m.l;
            setHover(Math.max(0, Math.min(cats.length - 1, Math.round(x.invert(px)))));
          }}
          onPointerLeave={() => {
            setHover(undefined);
          }}
        />
      </svg>
      <div className="text-muted-foreground mt-1 min-h-5 text-xs" style={mono} aria-live="polite">
        {readout}
      </div>
    </>
  );
}

function Bars({
  rows,
  max,
}: {
  rows: { label: string; value: number; text: string; color: string }[];
  max: number;
}) {
  return (
    <ul className="flex flex-col gap-1.5">
      {rows.map((r) => (
        <li
          key={r.label}
          className="grid items-center gap-x-3 gap-y-0.5 text-[13px] sm:grid-cols-[minmax(0,40%)_1fr]"
        >
          <span className="leading-tight">{r.label}</span>
          <span className="flex min-w-0 items-center gap-2">
            <span
              className="h-4 shrink-0 rounded-r"
              style={{
                width: `max(2px, calc((100% - 80px) * ${String(r.value / max)}))`,
                background: r.color,
              }}
            />
            <span
              className="text-muted-foreground text-xs whitespace-nowrap tabular-nums"
              style={mono}
            >
              {r.text}
            </span>
          </span>
        </li>
      ))}
    </ul>
  );
}

function Tiles({ items }: { items: { label: string; value: string; note: string }[] }) {
  return (
    <div className="not-prose my-8 grid gap-3 sm:grid-cols-2">
      {items.map((t) => (
        <div key={t.label} className="border-border bg-card rounded-lg border p-4">
          <div className="text-muted-foreground text-xs" style={mono}>
            {t.label}
          </div>
          <div className="mt-1 text-3xl font-semibold tracking-tight tabular-nums">{t.value}</div>
          <div className="text-muted-foreground mt-1 text-xs leading-snug">{t.note}</div>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Charts                                                               */
/* ------------------------------------------------------------------ */

function Fee() {
  const rows: Col[] = FEE.map(([y, v], i) => ({
    label: y,
    value: v,
    text: `£${v % 1 ? n2(v) : String(v)}`,
    faded: i > 0 && v === FEE[i - 1]?.[1],
  }));
  return (
    <Fig
      label="Colour TV licence fee by year, 2016 to 2026"
      title="Colour TV licence fee in force from April, £"
    >
      <Columns rows={rows} max={190} />
      <Caption>
        Lighter columns are years in which the fee did not change: £145.50 was frozen from 2010
        until April 2017, and £159 was held from April 2021 to March 2024. Changes: +6.6% in April
        2024 (£159 to £169.50), +2.9% in April 2025 (£174.50), +3.1% in April 2026 (£180). Sources:
        Trust Statements 2022/23 to 2025/26 and DCMS for 2022 to 2026; published historical fee
        tables for 2016 to 2021.
      </Caption>
    </Fig>
  );
}

function InForce() {
  const rows: Col[] = YEARS.map((y, i) => ({
    label: y.slice(2),
    value: IN_FORCE[i] ?? 0,
    text: n2(IN_FORCE[i] ?? 0),
  }));
  return (
    <Fig
      label="TV licences in force at year end, 2019-20 to 2025-26"
      title="Licences in force at 31 March, millions"
    >
      <Columns rows={rows} max={28} color="var(--chart-2)" />
      <Caption>
        From 25.67 million in 2019-20 to 23.25 million in 2025-26, a fall of 2.42 million (9.4%).
        Includes free over-75 licences. Source: National Audit Office analysis in the Television
        Licence Fee Trust Statements (Figure 1); 2021-22 uses the corrected figure of 24.81 million.
      </Caption>
    </Fig>
  );
}

function Income() {
  const rows: Col[] = INCOME.map(([y, v]) => ({ label: y.slice(2), value: v, text: `£${n0(v)}m` }));
  return (
    <Fig
      label="Net licence fee income, 2020-21 to 2025-26"
      title="Net licence fee income for the Consolidated Fund, £m"
    >
      <Columns rows={rows} max={4300} />
      <Caption>
        Net revenue after refunds, revocations and credit losses. The fee was frozen at £159 in
        2022-23 and 2023-24. The BBC estimated in its Green Paper response that licence fee income
        was £1.2bn lower in real terms in 2024-25 than at the start of the current Charter. Source:
        Television Licence Fee Trust Statements; 2019-20 is left out because it excludes £253m of
        DWP grant payments for over-75 licences.
      </Caption>
    </Fig>
  );
}

function Sales() {
  const rows: Col[] = SALES.map(([y, paid, free], i) => ({
    label: y.slice(2),
    value: paid + free,
    text: n2(SALES_TOTAL[i] ?? paid + free),
    parts: [
      { v: paid, c: 'var(--chart-2)' },
      { v: free, c: 'var(--chart-1)' },
    ],
  }));
  return (
    <Fig
      label="Licences sold by year: paid-for and free over-75"
      title="Licences sold in the year, millions"
    >
      <Legend
        items={[
          { label: 'Paid-for licences', color: 'var(--chart-2)' },
          { label: 'Free over-75 (Pension Credit)', color: 'var(--chart-1)' },
        ]}
      />
      <Columns rows={rows} max={27} />
      <Caption>
        Paid-for licences fell from 23.92 million to 22.01 million between 2021-22 and 2025-26. Free
        over-75 licences were 0.77 million and 0.83 million. Excludes
        accommodation-for-residential-care licences (in 2025-26: 282,000 free and 123,000 at a
        concessionary rate). Source: Television Licence Fee Trust Statement 2025/26, Figure 1.
      </Caption>
    </Fig>
  );
}

function Evasion() {
  return (
    <Fig
      label="Estimated TV licence evasion rate, 2019-20 to 2025-26"
      title="Estimated evasion rate, % of licensable households"
    >
      <Legend
        items={[
          { label: 'Earlier basis (BARB Establishment Survey)', color: 'var(--chart-1)' },
          { label: 'Current basis (BARB panel)', color: 'var(--chart-3)' },
        ]}
      />
      <Lines
        cats={YEARS.map((y) => y.slice(2))}
        series={[
          { name: 'Survey basis', color: 'var(--chart-1)', values: EVASION_SURVEY },
          { name: 'Panel basis', color: 'var(--chart-3)', values: EVASION_PANEL },
        ]}
        min={6}
        max={14}
        step={2}
        unit="%"
        label="Line chart of the estimated TV licence evasion rate from 2019-20 to 2025-26"
      />
      <Caption>
        The BBC changed how it estimates evasion in 2019-20 and moved from the BARB Establishment
        Survey to the BARB panel in 2024-25, so 2023-24 is shown on both bases (11.30% and 12.04%).
        2024-25 was restated from 12.52% to 12.29%. The estimated error range is ±0.5 percentage
        points. 11.93% in 2025-26 is the first fall since 2019-20 and is worth about £525m of lost
        income. Source: Television Licence Fee Trust Statements, section A6 and NAO Figure 1.
      </Caption>
    </Fig>
  );
}

function Reach() {
  return (
    <Fig
      label="Households watching licensable content, 2019-20 to 2025-26"
      title="Estimated share of households watching licensable content, %"
    >
      <Legend
        items={[
          { label: 'Earlier basis (survey)', color: 'var(--chart-2)' },
          { label: 'Current basis (panel)', color: 'var(--chart-5)' },
        ]}
      />
      <Lines
        cats={YEARS.map((y) => y.slice(2))}
        series={[
          { name: 'Survey basis', color: 'var(--chart-2)', values: REACH_SURVEY },
          { name: 'Panel basis', color: 'var(--chart-5)', values: REACH_PANEL },
        ]}
        min={84}
        max={96}
        step={4}
        unit="%"
        label="Line chart of the estimated share of households watching licensable content"
      />
      <Caption>
        The BBC calls this the Reach of Licensable Content: the share of households that watch
        content for which a licence is legally required. Annual averages. It fell 2.74 percentage
        points in 2025-26, to 87.22%, against a fall of 1.49 points the year before. Source:
        Television Licence Fee Trust Statements; NAO Figure 1. The vertical axis starts at 84%.
      </Caption>
    </Fig>
  );
}

function Nln() {
  const rows: Col[] = YEARS.map((y, i) => ({
    label: y.slice(2),
    value: NLN[i] ?? 0,
    text: n2(NLN[i] ?? 0),
  }));
  return (
    <Fig
      label='"No licence needed" declarations, 2019-20 to 2025-26'
      title='Households declaring "no licence needed" at year end, millions'
    >
      <Columns rows={rows} max={4.2} color="var(--chart-4)" />
      <Caption>
        3.70 million declarations at 31 March 2026, up 62,000 (1.7%) on the year, against a rise of
        10.5% in 2024-25. BBC research indicated that around half of those declaring in 2024
        continued to watch licensable content; the NAO calculates that these households would have
        yielded up to £323m in 2025-26 had they bought a licence. Source: NAO Figure 1 and key
        findings 11, in the Television Licence Fee Trust Statements.
      </Caption>
    </Fig>
  );
}

function Collection() {
  const rows: Col[] = COLLECTION.map(([y, v]) => ({
    label: y.slice(2),
    value: v,
    text: `£${n1(v)}m`,
  }));
  return (
    <Fig
      label="Cost of collecting the licence fee, 2021-22 to 2025-26"
      title="Cost of collecting the licence fee, £m (and % of licence fee income)"
    >
      <Columns
        rows={rows}
        max={220}
        color="var(--chart-3)"
        sub={(r) => `${n1(COLLECTION.find(([y]) => y.slice(2) === r.label)?.[2] ?? 0)}%`}
      />
      <Caption>
        £190.5m in 2025-26, up £24.9m (15.0%) on 2024-25. The NAO attributes the rise to marketing
        (+33.6% in payments to RAPP and Havas), postage (+33.1% in payments to Whistl) and the
        Capita contract (+6.6%). The BBC expects collection costs to rise again in 2026-27. The
        2021-22 amount is derived from the NAO&apos;s 2022-23 figures (£136.5m, up £14.3m). Source:
        NAO reports on the Trust Statements.
      </Caption>
    </Fig>
  );
}

function Enforcement() {
  const pRows: Col[] = PROSECUTIONS.map(([y, v]) => ({
    label: y,
    value: v,
    text: v === 114000 ? '~114,000' : n0(v),
  }));
  const vRows: Col[] = VISITS.map(([y, v, t]) => ({ label: y, value: v, text: t }));
  return (
    <div className="not-prose my-8 grid gap-4 lg:grid-cols-2">
      <Fig
        label="Prosecutions for TV licence evasion in England and Wales"
        title="Prosecutions for licence evasion, England and Wales"
      >
        <Columns rows={pRows} max={150000} color="var(--chart-3)" height={190} />
        <Caption>
          Published points only, not a full series. 2017: 137,913 (72% women). 2019 and 2022: NAO.
          2025: 18,246 prosecutions and 16,489 convictions; 12,080 of those convicted (73%) were
          women. Enforcement visits were suspended during 2020 and early 2021.
        </Caption>
      </Fig>
      <Fig
        label="Household visits by TV Licensing officers"
        title="Household visits by TV Licensing officers, millions"
      >
        <Columns rows={vRows} max={2.4} color="var(--chart-5)" height={190} />
        <Caption>
          Average visiting officers rose from 159 (2022-23) to 172 (2023-24) and 229 (2024-25).
          Visits fell 7% in 2025-26. 2024-25 is reported as nearly 2 million, about 50% above
          2023-24. Source: NAO reports on the Trust Statements.
        </Caption>
      </Fig>
    </div>
  );
}

function Scale() {
  const rows = [
    {
      label: 'Net licence fee revenue, 2025-26',
      value: 3879,
      text: '£3,879m',
      color: 'var(--chart-1)',
    },
    {
      label: 'Gross revenue (value of licences issued)',
      value: 4008,
      text: '£4,008m',
      color: 'var(--chart-1)',
    },
    {
      label: 'Estimated income lost to evasion',
      value: 525,
      text: '£525m',
      color: 'var(--chart-3)',
    },
    {
      label: 'Up to, if half of "no licence needed" households bought a licence',
      value: 323,
      text: 'up to £323m',
      color: 'var(--chart-4)',
    },
    { label: 'Cost of collection', value: 190.5, text: '£190.5m', color: 'var(--chart-5)' },
    {
      label: 'Refunds, revocations and credit losses',
      value: 144,
      text: '£144m',
      color: 'var(--muted-foreground)',
    },
    {
      label: 'Ampere Analysis, streaming extension, by 2032 (upper estimate, modelled)',
      value: 1600,
      text: '£1,600m',
      color: 'var(--chart-2)',
    },
    {
      label: 'Ampere Analysis, at current evasion (modelled)',
      value: 1000,
      text: 'about £1,000m',
      color: 'var(--chart-2)',
    },
  ];
  return (
    <Fig label="Licence fee amounts compared, 2025-26" title="The amounts involved, £m a year">
      <Bars rows={rows} max={4100} />
      <Caption>
        The first six rows are 2025-26 figures from the Television Licence Fee Trust Statement and
        the NAO. The two Ampere Analysis rows are a model of a possible streaming extension, not a
        government estimate, and are not 2025-26 figures. Ampere also modelled a fee of about £150
        as an alternative use of the extra income.
      </Caption>
    </Fig>
  );
}

const EVENTS: {
  date: string;
  text: string;
  tag: 'In force' | 'Official' | 'Reported' | 'Scheduled';
}[] = [
  {
    date: '1 Sep 2016',
    text: 'A licence becomes required to use BBC iPlayer on any device (SI 2016/704).',
    tag: 'In force',
  },
  {
    date: '1 Aug 2020',
    text: 'Free licences for over-75s end, apart from those receiving Pension Credit. The BBC funds the concession.',
    tag: 'In force',
  },
  {
    date: 'Jan 2022',
    text: 'DCMS announces a two-year freeze at £159, then CPI rises to the end of the Charter.',
    tag: 'Official',
  },
  { date: '1 Apr 2024', text: 'Fee rises 6.6% to £169.50 after the freeze.', tag: 'In force' },
  {
    date: '16 Dec 2025',
    text: 'Green Paper "Britain\'s Story: The Next Chapter" published. Consultation closes 10 March 2026.',
    tag: 'Official',
  },
  {
    date: '1 Apr 2026',
    text: 'Fee rises 3.1% to £180 (colour) and £60.50 (black and white).',
    tag: 'In force',
  },
  {
    date: 'Jul 2026',
    text: 'Culture Secretary reportedly tells MPs a licence for streaming subscribers is one of the options.',
    tag: 'Reported',
  },
  {
    date: '22 to 29 Nov 2026',
    text: 'Times and Sunday Times reports, relayed by other outlets, on a licence for subscribers to named streaming services from 2028.',
    tag: 'Reported',
  },
  {
    date: 'Before Christmas 2026',
    text: 'White Paper expected, as reported. No final decisions have been made, according to DCMS.',
    tag: 'Scheduled',
  },
  {
    date: '1 Apr 2027',
    text: 'Next CPI rise in the fee, in the final year of the current settlement.',
    tag: 'Scheduled',
  },
  { date: '31 Dec 2027', text: 'The current BBC Royal Charter expires.', tag: 'Scheduled' },
];

function Timeline() {
  const colour = {
    'In force': 'var(--chart-4)',
    Official: 'var(--chart-2)',
    Reported: 'var(--chart-3)',
    Scheduled: 'var(--muted-foreground)',
  };
  return (
    <Fig label="Timeline of TV licence changes and the Charter review" title="TV licence timeline">
      <ol
        className="border-border relative ml-2 border-l"
        style={{ listStyle: 'none', paddingLeft: 0 }}
      >
        {EVENTS.map((e) => (
          <li key={e.date} className="relative pb-4 pl-5 last:pb-0">
            <span
              className="absolute top-1.5 -left-[5px] h-2.5 w-2.5 rounded-full"
              style={{ background: colour[e.tag] }}
              aria-hidden
            />
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
              <span className="text-xs font-semibold tabular-nums" style={mono}>
                {e.date}
              </span>
              <span className="text-[11px] font-semibold" style={{ ...mono, color: colour[e.tag] }}>
                {e.tag}
              </span>
            </div>
            <p className="mt-0.5 text-[13px] leading-snug">{e.text}</p>
          </li>
        ))}
      </ol>
      <Caption>
        &quot;Reported&quot; items come from press reports and are not government policy. Sources:
        legislation.gov.uk, DCMS, the Green Paper, Trust Statements and press reports named in the
        post.
      </Caption>
    </Fig>
  );
}

export function TvLicenceChart({ kind }: { kind: TvLicenceChartKind }) {
  switch (kind) {
    case 'tiles':
      return (
        <Tiles
          items={[
            {
              label: 'Colour licence, 2026-27',
              value: '£180',
              note: '£15 a month. £174.50 in 2025-26. Black and white £60.50.',
            },
            {
              label: 'Net licence fee revenue, 2025-26',
              value: '£3,879m',
              note: 'Gross £4,008m. £3,843m in 2024-25.',
            },
            {
              label: 'Licences in force, March 2026',
              value: '23.25m',
              note: '25.67m in 2019-20. 22.01m were paid-for licences sold in 2025-26.',
            },
            {
              label: 'Estimated evasion, 2025-26',
              value: '11.93%',
              note: 'About £525m a year. 12.29% in 2024-25 (restated).',
            },
            {
              label: '"No licence needed" declarations',
              value: '3.70m',
              note: 'At 31 March 2026, up from 2.39m in 2019-20.',
            },
            {
              label: 'Cost of collection, 2025-26',
              value: '£190.5m',
              note: '4.9% of licence fee income, up from 3.2% in 2021-22.',
            },
          ]}
        />
      );
    case 'fee':
      return <Fee />;
    case 'inforce':
      return <InForce />;
    case 'income':
      return <Income />;
    case 'sales':
      return <Sales />;
    case 'evasion':
      return <Evasion />;
    case 'reach':
      return <Reach />;
    case 'nln':
      return <Nln />;
    case 'collection':
      return <Collection />;
    case 'enforcement':
      return <Enforcement />;
    case 'scale':
      return <Scale />;
    case 'timeline':
      return <Timeline />;
  }
}
