import { scaleLinear } from 'd3-scale';
import { useEffect, useState, type ReactNode } from 'react';

type Factor = {
  name: string;
  group: 'market' | 'sector' | 'style';
  ret: number;
  vol: number;
  t: number;
  volNow: number;
};
type Point = {
  kind: string;
  pred: number;
  real: number;
  bias: number;
  predS: number;
  biasS: number;
};
type Data = {
  meta: { start: string; end: string; stocks: number; testDays: number; hlF: number; hlE: number };
  factors: Factor[];
  cum: { dates: string[]; series: Record<string, number[]> };
  ew: { dates: string[]; pred: number[]; real: (number | null)[] };
  scatter: Point[];
};

export type RiskModelChartKind = 'pipeline' | 'factors' | 'forecast' | 'scatter';

const FG = 'var(--foreground)';
const MUTED = 'var(--muted-foreground)';
const BORDER = 'var(--border)';
const MONO = 'var(--font-mono)';

let cache: Promise<Data> | undefined;
const load = (dir: string): Promise<Data> =>
  (cache ??= fetch(`${dir}/risk-model.json`).then((r) => r.json() as Promise<Data>));

const pct = (v: number, d = 0) => `${(v * 100).toFixed(d)}%`.replace('-', '−');
const ts = (s: string) => Date.parse(`${s}T00:00:00Z`);

const Figure = ({
  children,
  caption,
  scroll,
}: {
  children: ReactNode;
  caption?: string;
  scroll?: number;
}) => (
  <figure className="not-prose border-border bg-card my-8 rounded-lg border p-3">
    <div
      className="overflow-x-auto"
      {...(scroll ? { tabIndex: 0, role: 'region', 'aria-label': 'Scrollable chart' } : {})}
    >
      <div style={scroll ? { minWidth: scroll } : undefined}>{children}</div>
    </div>
    {caption ? (
      <figcaption className="text-muted-foreground mt-2 font-mono text-[11px]">
        {caption}
      </figcaption>
    ) : null}
  </figure>
);

const Legend = ({ items }: { items: { label: string; color: string }[] }) => (
  <div className="text-muted-foreground mt-2 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px]">
    {items.map((it) => (
      <span key={it.label} className="inline-flex items-center gap-1.5">
        <span className="inline-block h-2 w-2 rounded-full" style={{ background: it.color }} />
        {it.label}
      </span>
    ))}
  </div>
);

/* ---------- Figure 4.2, annotated with what this post does at each step ---------- */
type Box = {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  note: string[];
};
const BOXES: Box[] = [
  {
    id: 'data',
    x: 0,
    y: 105,
    w: 120,
    h: 90,
    title: 'Data prep',
    note: ['Nasdaq-100 prices', 'lag, z-score'],
  },
  {
    id: 'B',
    x: 160,
    y: 55,
    w: 120,
    h: 50,
    title: 'Characteristics B',
    note: ['sector, beta,', 'momentum, size'],
  },
  { id: 'r', x: 160, y: 195, w: 120, h: 50, title: 'Stock returns r', note: ['daily log returns'] },
  {
    id: 'reg',
    x: 320,
    y: 105,
    w: 130,
    h: 90,
    title: 'Cross-section',
    note: ['r = Bf + ε', 'one WLS per day'],
  },
  { id: 'f', x: 490, y: 15, w: 120, h: 50, title: 'Factor returns f', note: ['12 per day'] },
  { id: 'e', x: 490, y: 125, w: 120, h: 50, title: 'Idio returns ε', note: ['93 per day'] },
  { id: 'fmp', x: 490, y: 235, w: 120, h: 50, title: 'Factor-mimicking', note: ['portfolios (P)'] },
  { id: 'om', x: 650, y: 15, w: 120, h: 50, title: 'Ω estimator', note: ['EWMA, 90d half-life'] },
  { id: 'sg', x: 650, y: 125, w: 120, h: 50, title: 'σ estimator', note: ['EWMA, 60d half-life'] },
  {
    id: 'rm',
    x: 810,
    y: 65,
    w: 120,
    h: 70,
    title: 'Risk model',
    note: ['B, Ω, σ', 'Σ = BΩBᵀ + diag σ²'],
  },
];
const ARROWS: [string, string][] = [
  ['data', 'B'],
  ['data', 'r'],
  ['B', 'reg'],
  ['r', 'reg'],
  ['reg', 'f'],
  ['reg', 'e'],
  ['reg', 'fmp'],
  ['f', 'om'],
  ['e', 'sg'],
  ['om', 'rm'],
  ['sg', 'rm'],
];

function Pipeline() {
  const by = Object.fromEntries(BOXES.map((b) => [b.id, b]));
  return (
    <Figure
      scroll={640}
      caption="The steps of Figure 4.2 and the choice made at each one in this post. Every step repeats each trading day."
    >
      <svg
        viewBox="-4 0 938 300"
        className="h-auto w-full"
        role="img"
        aria-label="Pipeline: data preparation produces characteristics and returns, a cross-sectional regression gives factor returns, idiosyncratic returns and factor-mimicking portfolios, and two estimators turn those into the risk model."
      >
        <defs>
          <marker
            id="rm-arrow"
            viewBox="0 0 8 8"
            refX="7"
            refY="4"
            markerWidth="7"
            markerHeight="7"
            orient="auto"
          >
            <path d="M0,0 L8,4 L0,8 Z" fill={MUTED} />
          </marker>
        </defs>
        {ARROWS.map(([a, b]) => {
          const p = by[a];
          const q = by[b];
          if (!p || !q) return null;
          const x1 = p.x + p.w;
          const y1 = p.y + p.h / 2;
          const y2 = q.y + q.h / 2;
          const mx = (x1 + q.x) / 2;
          return (
            <path
              key={`${a}-${b}`}
              d={`M${String(x1)},${String(y1)} C${String(mx)},${String(y1)} ${String(mx)},${String(y2)} ${String(q.x - 2)},${String(y2)}`}
              fill="none"
              stroke={MUTED}
              strokeWidth={1.3}
              markerEnd="url(#rm-arrow)"
            />
          );
        })}
        {BOXES.map((b) => (
          <g key={b.id} fontFamily={MONO}>
            <rect
              x={b.x}
              y={b.y}
              width={b.w}
              height={b.h}
              rx={
                b.id === 'B' || b.id === 'r' || b.id === 'f' || b.id === 'e' || b.id === 'fmp'
                  ? 3
                  : 10
              }
              fill="var(--card)"
              stroke={b.id === 'rm' ? 'var(--chart-1)' : BORDER}
              strokeWidth={b.id === 'rm' ? 2 : 1.2}
            />
            <text
              x={b.x + b.w / 2}
              y={b.y + b.h / 2 - (b.note.length - 1) * 6 - 2}
              textAnchor="middle"
              fontSize={11}
              fontWeight={600}
              fill={FG}
            >
              {b.title}
            </text>
            {b.note.map((n, i) => (
              <text
                key={n}
                x={b.x + b.w / 2}
                y={b.y + b.h / 2 + 12 + i * 12 - (b.note.length - 1) * 6}
                textAnchor="middle"
                fontSize={9.5}
                fill={MUTED}
              >
                {n}
              </text>
            ))}
          </g>
        ))}
      </svg>
    </Figure>
  );
}

/* ---------- small multiples of cumulative factor returns ---------- */
function Factors({ d }: { d: Data }) {
  const x0 = ts(d.cum.dates[0] ?? d.meta.start);
  const x1 = ts(d.cum.dates[d.cum.dates.length - 1] ?? d.meta.end);
  return (
    <Figure
      caption={`Cumulative log factor return, ${d.meta.start} to ${d.meta.end}. Each panel has its own y-scale; the dashed line is zero. "vol" is annualised factor volatility.`}
    >
      <div className="grid grid-cols-2 gap-x-3 gap-y-4 sm:grid-cols-3 lg:grid-cols-4">
        {d.factors.map((f) => {
          const ys = d.cum.series[f.name] ?? [];
          const lo = Math.min(0, ...ys);
          const hi = Math.max(0, ...ys);
          const pad = (hi - lo) * 0.1 || 0.01;
          const X = scaleLinear().domain([x0, x1]).range([2, 158]);
          const Y = scaleLinear()
            .domain([lo - pad, hi + pad])
            .range([62, 4]);
          const path = ys
            .map(
              (v, i) =>
                `${i ? 'L' : 'M'}${X(ts(d.cum.dates[i] ?? '')).toFixed(1)},${Y(v).toFixed(1)}`,
            )
            .join('');
          const end = ys[ys.length - 1] ?? 0;
          const color =
            f.group === 'market'
              ? 'var(--chart-1)'
              : f.group === 'style'
                ? 'var(--chart-5)'
                : 'var(--chart-2)';
          return (
            <div key={f.name}>
              <div className="flex items-baseline justify-between font-mono text-[10px]">
                <span className="text-foreground font-semibold">{f.name}</span>
                <span className="text-muted-foreground">vol {pct(f.vol)}</span>
              </div>
              <svg
                viewBox="0 0 160 66"
                className="h-auto w-full"
                role="img"
                aria-label={`${f.name} cumulative return ${pct(end)}`}
              >
                <line
                  x1={2}
                  x2={158}
                  y1={Y(0)}
                  y2={Y(0)}
                  stroke={MUTED}
                  strokeDasharray="3 3"
                  opacity={0.6}
                />
                <path
                  d={path}
                  fill="none"
                  stroke={color}
                  strokeWidth={1.6}
                  strokeLinejoin="round"
                />
              </svg>
              <div className="text-muted-foreground -mt-1 text-right font-mono text-[10px]">
                {pct(end)}
              </div>
            </div>
          );
        })}
      </div>
      <Legend
        items={[
          { label: 'Market', color: 'var(--chart-1)' },
          { label: 'Sector', color: 'var(--chart-2)' },
          { label: 'Style', color: 'var(--chart-5)' },
        ]}
      />
    </Figure>
  );
}

/* ---------- equal-weight portfolio: predicted vs realised vol ---------- */
function Forecast({ d }: { d: Data }) {
  const [hov, setHov] = useState<number | null>(null);
  const W = 640;
  const H = 260;
  const m = { l: 46, r: 12, t: 12, b: 28 };
  const xs = d.ew.dates.map(ts);
  const real = d.ew.real;
  const all = [...d.ew.pred, ...real.filter((v): v is number => v != null)];
  const X = scaleLinear()
    .domain([xs[0] ?? 0, xs[xs.length - 1] ?? 1])
    .range([m.l, W - m.r]);
  const Y = scaleLinear()
    .domain([0, Math.max(...all) * 1.08])
    .range([H - m.b, m.t]);
  const line = (v: (number | null)[]) => {
    let s = '';
    let pen = false;
    v.forEach((y, i) => {
      if (y == null) return;
      s += `${pen ? 'L' : 'M'}${X(xs[i] ?? 0).toFixed(1)},${Y(y).toFixed(1)}`;
      pen = true;
    });
    return s;
  };
  const years: number[] = [];
  for (
    let y = new Date(xs[0] ?? 0).getUTCFullYear() + 1;
    y <= new Date(xs[xs.length - 1] ?? 0).getUTCFullYear();
    y++
  )
    years.push(Date.UTC(y, 0, 1));
  const hi =
    hov == null
      ? null
      : xs.reduce((b, v, i) => (Math.abs(v - hov) < Math.abs((xs[b] ?? 0) - hov) ? i : b), 0);
  return (
    <Figure caption="Equal-weight portfolio of the 93 stocks. Forecast = the model's one-day-ahead volatility, annualised, made from data up to the previous day. Realised = 60-day rolling volatility of the portfolio's actual returns.">
      <div className="relative">
        <svg
          viewBox={`0 0 ${String(W)} ${String(H)}`}
          className="h-auto w-full"
          role="img"
          aria-label="Predicted and realised volatility of an equal-weight portfolio over time"
          onMouseLeave={() => {
            setHov(null);
          }}
          onMouseMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            setHov(X.invert(((e.clientX - r.left) / r.width) * W));
          }}
        >
          <g fontFamily={MONO} fontSize={9} fill={MUTED}>
            {Y.ticks(5).map((t) => (
              <g key={t}>
                <line x1={m.l} x2={W - m.r} y1={Y(t)} y2={Y(t)} stroke={BORDER} />
                <text x={m.l - 6} y={Y(t) + 3} textAnchor="end">
                  {pct(t)}
                </text>
              </g>
            ))}
            {years.map((t) => (
              <text key={t} x={X(t)} y={H - 10} textAnchor="middle">
                {new Date(t).getUTCFullYear()}
              </text>
            ))}
          </g>
          <path d={line(d.ew.pred)} fill="none" stroke="var(--chart-2)" strokeWidth={2} />
          <path d={line(real)} fill="none" stroke="var(--chart-3)" strokeWidth={2} />
          {hi != null ? (
            <line
              x1={X(xs[hi] ?? 0)}
              x2={X(xs[hi] ?? 0)}
              y1={m.t}
              y2={H - m.b}
              stroke={FG}
              opacity={0.35}
            />
          ) : null}
        </svg>
        {hi != null ? (
          <div className="bg-popover text-popover-foreground border-border pointer-events-none absolute top-2 left-12 rounded border px-2 py-1 font-mono text-[10px] leading-snug shadow">
            <div className="mb-0.5 opacity-70">{d.ew.dates[hi]}</div>
            <div>Forecast: {pct(d.ew.pred[hi] ?? 0, 1)}</div>
            <div>Realised (60d): {real[hi] == null ? '–' : pct(real[hi], 1)}</div>
          </div>
        ) : null}
      </div>
      <Legend
        items={[
          { label: 'Model forecast', color: 'var(--chart-2)' },
          { label: 'Realised, 60-day', color: 'var(--chart-3)' },
        ]}
      />
    </Figure>
  );
}

/* ---------- predicted vs realised volatility, 300 random portfolios, two models ---------- */
const KIND_COLOR: Record<string, string> = {
  'Long-only, 20 names': 'var(--chart-2)',
  'Random long/short': 'var(--chart-1)',
  'Sector long/short': 'var(--chart-5)',
};

function Scatter({ d }: { d: Data }) {
  const panels = [
    { title: 'Factor model', p: (q: Point) => q.pred, b: (q: Point) => q.bias },
    { title: 'EWMA sample covariance', p: (q: Point) => q.predS, b: (q: Point) => q.biasS },
  ];
  const max = Math.max(...d.scatter.flatMap((q) => [q.pred, q.real, q.predS])) * 1.05;
  const W = 300;
  const M = { l: 40, r: 10, t: 10, b: 34 };
  const Yv = scaleLinear()
    .domain([0, max])
    .range([W - M.b, M.t]);
  const Xv = scaleLinear()
    .domain([0, max])
    .range([M.l, W - M.r]);
  return (
    <Figure caption="Each dot is one of 300 random portfolios. x = average volatility the model predicted, y = volatility actually realised, both annualised and measured over the same out-of-sample days. Dots on the diagonal are well forecast.">
      <div className="grid gap-4 sm:grid-cols-2">
        {panels.map((pn) => {
          const within =
            d.scatter.filter((q) => Math.abs(pn.b(q) - 1) <= 0.1).length / d.scatter.length;
          return (
            <div key={pn.title}>
              <div className="font-mono text-xs">
                <span className="text-foreground font-semibold">{pn.title}</span>
                <span className="text-muted-foreground"> · {pct(within)} within ±10% bias</span>
              </div>
              <svg
                viewBox={`0 0 ${String(W)} ${String(W)}`}
                className="h-auto w-full"
                role="img"
                aria-label={`${pn.title}: predicted against realised volatility for 300 random portfolios`}
              >
                <g fontFamily={MONO} fontSize={9} fill={MUTED}>
                  {Yv.ticks(4).map((t) => (
                    <g key={t}>
                      <line x1={M.l} x2={W - M.r} y1={Yv(t)} y2={Yv(t)} stroke={BORDER} />
                      <text x={M.l - 5} y={Yv(t) + 3} textAnchor="end">
                        {pct(t)}
                      </text>
                      <text x={Xv(t)} y={W - M.b + 13} textAnchor="middle">
                        {pct(t)}
                      </text>
                    </g>
                  ))}
                  <text x={(M.l + W - M.r) / 2} y={W - 3} textAnchor="middle">
                    predicted vol
                  </text>
                  <text
                    transform={`translate(9 ${String((M.t + W - M.b) / 2)}) rotate(-90)`}
                    textAnchor="middle"
                  >
                    realised vol
                  </text>
                </g>
                <line
                  x1={Xv(0)}
                  y1={Yv(0)}
                  x2={Xv(max)}
                  y2={Yv(max)}
                  stroke={FG}
                  strokeDasharray="4 4"
                  opacity={0.5}
                />
                {d.scatter.map((q, i) => (
                  <circle
                    key={i}
                    cx={Xv(pn.p(q))}
                    cy={Yv(q.real)}
                    r={2.6}
                    fill={KIND_COLOR[q.kind] ?? MUTED}
                    opacity={0.65}
                  />
                ))}
              </svg>
            </div>
          );
        })}
      </div>
      <Legend items={Object.entries(KIND_COLOR).map(([label, color]) => ({ label, color }))} />
    </Figure>
  );
}

export function RiskModelChart({
  kind,
  dataDir = '/data',
}: {
  kind: RiskModelChartKind;
  dataDir?: string;
}) {
  const [data, setData] = useState<Data>();
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    load(dataDir).then(setData, () => {
      setFailed(true);
    });
  }, [dataDir]);
  if (kind === 'pipeline') return <Pipeline />;
  if (failed)
    return (
      <div className="text-muted-foreground my-6 font-mono text-xs">Chart data failed to load.</div>
    );
  if (!data)
    return <div className="text-muted-foreground my-6 font-mono text-xs">Loading chart…</div>;
  switch (kind) {
    case 'factors':
      return <Factors d={data} />;
    case 'forecast':
      return <Forecast d={data} />;
    case 'scatter':
      return <Scatter d={data} />;
  }
}
