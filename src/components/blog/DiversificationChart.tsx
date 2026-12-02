import { scaleLinear } from 'd3-scale';
import { useEffect, useState, type ReactNode } from 'react';

type Marks = {
  n: number[];
  vol: number[];
  te: number[];
  teLo: number[];
  teHi: number[];
  teStrat: number[];
  volStrat: number[];
};
type LsCurve = {
  k: number[];
  ir: number[];
  vol: number[];
  mean: number[];
  lo?: number[];
  hi?: number[];
};
type SimCurve = {
  k: number[];
  ir: number[];
  lo: number[];
  hi: number[];
  vol: number[];
  mean: number[];
};
type Data = {
  meta: {
    start: string;
    end: string;
    weeks: number;
    nReal: number;
    nExt: number;
    universes: number;
    ic: number;
    sectorShare: number;
    avgAnnVol: number;
    dropped: string[];
    rhoReal: number;
    rhoExt: number;
    signalWeeks: number;
  };
  sectors: Record<string, string>;
  markets: { id: string; name: string; sector: string; region: string }[];
  corr: number[][];
  real: Marks;
  ext: Marks;
  thresholds: Record<
    'real' | 'ext',
    {
      te20: number | null;
      te10: number | null;
      te20Strat: number | null;
      te10Strat: number | null;
      volFlat: number;
    }
  >;
  bets: {
    groups: Record<string, { n: number; enb: number; rho: number; pc1: number }>;
    curve: { n: number[]; mean: number[] };
  };
  realSig: Record<string, LsCurve>;
  sim: { neutral: SimCurve; non: SimCurve };
};

export type DiversificationChartKind =
  | 'tiles'
  | 'realrisk'
  | 'extrisk'
  | 'strat'
  | 'heat'
  | 'bets'
  | 'betscurve'
  | 'lsvol'
  | 'sigreal'
  | 'simte'
  | 'simir';

const C = {
  vol: 'var(--chart-2)',
  te: 'var(--chart-3)',
  neutral: 'var(--chart-4)',
  non: 'var(--chart-1)',
  purple: 'var(--chart-5)',
};
const FG = 'var(--foreground)';
const MUTED = 'var(--muted-foreground)';
const BORDER = 'var(--border)';

let cache: Promise<Data> | undefined;
const load = (dir: string): Promise<Data> =>
  (cache ??= fetch(`${dir}/diversification.json`).then((r) => r.json() as Promise<Data>));

function useNarrow() {
  const [narrow, setNarrow] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 640,
  );
  useEffect(() => {
    const f = () => {
      setNarrow(window.innerWidth < 640);
    };
    window.addEventListener('resize', f);
    return () => {
      window.removeEventListener('resize', f);
    };
  }, []);
  return narrow;
}
const at = (a: number[] | undefined, i: number) => a?.[i] ?? 0;
const f1 = (v: number) => v.toFixed(1);
const f2 = (v: number) => v.toFixed(2).replace('-', '−');
const pct = (v: number, d = 0) => `${(v * 100).toFixed(d)}%`.replace('-', '−');
const yearTicks = (lo: number, hi: number) => {
  const y0 = new Date(lo).getUTCFullYear() + 1;
  const y1 = new Date(hi).getUTCFullYear();
  const step = y1 - y0 > 12 ? 4 : 2;
  const out: number[] = [];
  for (let y = y0; y <= y1; y += step) out.push(Date.UTC(y, 0, 1));
  return out;
};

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

const Legend = ({ items }: { items: { label: string; color: string; dash?: boolean }[] }) => (
  <div className="text-muted-foreground mt-2 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px]">
    {items.map((it) => (
      <span key={it.label} className="inline-flex items-center gap-1.5">
        <span
          className="inline-block w-4"
          style={{ borderTop: `2.5px ${it.dash ? 'dashed' : 'solid'} ${it.color}` }}
        />
        {it.label}
      </span>
    ))}
  </div>
);

/* ---------- generic line chart ---------- */
type Line = {
  id: string;
  label: string;
  color: string;
  pts: [number, number][];
  band?: [number, number, number][];
  dash?: boolean;
  width?: number;
};
type HLine = { y: number; label: string; color?: string; below?: boolean };

function LineChart({
  lines,
  hlines = [],
  xLabel,
  yLabel,
  xDomain,
  yDomain,
  time,
  yFmt = f2,
  xFmt,
  h = 280,
  w = 640,
  fs = 9,
  tooltipX,
  marks = [],
}: {
  lines: Line[];
  hlines?: HLine[];
  xLabel: string;
  yLabel: string;
  xDomain?: [number, number];
  yDomain?: [number, number];
  time?: boolean;
  yFmt?: (v: number) => string;
  xFmt?: (v: number) => string;
  h?: number;
  w?: number;
  fs?: number;
  tooltipX?: (v: number) => string;
  marks?: { x: number; y: number; label: string; color: string }[];
}) {
  const [hov, setHov] = useState<number | null>(null);
  const narrow = useNarrow();
  const W = narrow ? Math.min(w, 380) : w;
  const fsz = narrow ? Math.max(fs, 10) : fs;
  const allX = lines.flatMap((l) => l.pts.map((p) => p[0]));
  const allY = lines.flatMap((l) => [
    ...l.pts.map((p) => p[1]),
    ...(l.band ?? []).flatMap((b) => [b[1], b[2]]),
    ...hlines.map((hl) => hl.y),
  ]);
  const xd = xDomain ?? [Math.min(...allX), Math.max(...allX)];
  const yd = yDomain ?? [Math.min(...allY), Math.max(...allY)];
  const yPad = yDomain ? 0 : (yd[1] - yd[0]) * 0.06;
  const yTicks = scaleLinear()
    .domain([yd[0] - yPad, yd[1] + yPad])
    .range([h - 38, 12])
    .ticks(5);
  const labelW = Math.max(...yTicks.map((t) => yFmt(t).length)) * fsz * 0.62;
  const m = { l: Math.max(46, labelW + 24), r: 12, t: 12, b: 38 };
  const xs = scaleLinear()
    .domain(xd)
    .range([m.l, W - m.r]);
  const X = (v: number) => xs(v);
  const ys = scaleLinear()
    .domain([yd[0] - yPad, yd[1] + yPad])
    .range([h - m.b, m.t]);
  const xTicks: number[] = time ? yearTicks(xd[0], xd[1]) : xs.ticks(8);
  const path = (pts: [number, number][]) =>
    pts.map((p, i) => `${i ? 'L' : 'M'}${X(p[0]).toFixed(1)},${ys(p[1]).toFixed(1)}`).join('');
  const first = lines[0];
  const nearest =
    hov == null || !first
      ? null
      : first.pts.reduce(
          (b, p) => (Math.abs(p[0] - hov) < Math.abs(b - hov) ? p[0] : b),
          first.pts[0]?.[0] ?? 0,
        );
  const readout =
    nearest == null
      ? []
      : lines.flatMap((l) => {
          const p =
            l.pts.find((q) => q[0] === nearest) ??
            l.pts.reduce(
              (b, q) => (Math.abs(q[0] - nearest) < Math.abs(b[0] - nearest) ? q : b),
              l.pts[0] ?? [0, 0],
            );
          return [{ label: l.label, color: l.color, v: p[1] }];
        });
  const leftHalf = nearest != null && xs(nearest) < (m.l + W - m.r) / 2;
  const fx = xFmt ?? ((v: number) => (time ? new Date(v).getUTCFullYear().toString() : String(v)));
  return (
    <div className="relative">
      <svg
        viewBox={`0 0 ${String(W)} ${String(h)}`}
        className="h-auto w-full"
        role="img"
        aria-label={`${yLabel} against ${xLabel}: ${lines.map((l) => l.label).join(', ')}`}
        onMouseLeave={() => {
          setHov(null);
        }}
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          const px = ((e.clientX - r.left) / r.width) * W;
          const v = xs.invert(px);
          setHov(v);
        }}
      >
        <g fontFamily="var(--font-mono)" fontSize={fsz} fill={MUTED}>
          {yTicks.map((t) => (
            <g key={t}>
              <line x1={m.l} x2={W - m.r} y1={ys(t)} y2={ys(t)} stroke={BORDER} />
              <text x={m.l - 6} y={ys(t) + 3} textAnchor="end">
                {yFmt(t)}
              </text>
            </g>
          ))}
          {xTicks.map((t) => (
            <text key={t} x={X(t)} y={h - m.b + 14} textAnchor="middle">
              {fx(t)}
            </text>
          ))}
          <text x={(m.l + W - m.r) / 2} y={h - 4} textAnchor="middle">
            {xLabel}
          </text>
          <text
            transform={`translate(11 ${String((m.t + h - m.b) / 2)}) rotate(-90)`}
            textAnchor="middle"
          >
            {yLabel}
          </text>
        </g>
        {hlines.map((hl) => (
          <g key={hl.label}>
            <line
              x1={m.l}
              x2={W - m.r}
              y1={ys(hl.y)}
              y2={ys(hl.y)}
              stroke={hl.color ?? MUTED}
              strokeDasharray="4 4"
              opacity={0.7}
            />
            <text
              x={W - m.r - 2}
              y={ys(hl.y) + (hl.below ? 11 : -3)}
              textAnchor="end"
              fontSize={8.5}
              fontFamily="var(--font-mono)"
              fill={hl.color ?? MUTED}
            >
              {hl.label}
            </text>
          </g>
        ))}
        {lines.map((l) =>
          l.band ? (
            <path
              key={`${l.id}-b`}
              d={`${l.band.map((b, i) => `${i ? 'L' : 'M'}${X(b[0]).toFixed(1)},${ys(b[2]).toFixed(1)}`).join('')}${[
                ...l.band,
              ]
                .reverse()
                .map((b) => `L${X(b[0]).toFixed(1)},${ys(b[1]).toFixed(1)}`)
                .join('')}Z`}
              fill={l.color}
              opacity={0.14}
            />
          ) : null,
        )}
        {lines.map((l) => (
          <path
            key={l.id}
            d={path(l.pts)}
            fill="none"
            stroke={l.color}
            strokeWidth={l.width ?? 2.2}
            strokeDasharray={l.dash ? '5 4' : undefined}
            strokeLinejoin="round"
          />
        ))}
        {marks.map((mk) => (
          <g key={mk.label}>
            <circle
              cx={X(mk.x)}
              cy={ys(mk.y)}
              r={4}
              fill={mk.color}
              stroke="var(--card)"
              strokeWidth={1.5}
            />
            <text
              x={X(mk.x) + 7}
              y={ys(mk.y) + 3}
              fontSize={9}
              fontFamily="var(--font-mono)"
              fill={FG}
            >
              {mk.label}
            </text>
          </g>
        ))}
        {nearest != null ? (
          <line x1={X(nearest)} x2={X(nearest)} y1={m.t} y2={h - m.b} stroke={FG} opacity={0.35} />
        ) : null}
      </svg>
      {nearest != null ? (
        <div
          className={`bg-popover text-popover-foreground border-border pointer-events-none absolute top-2 ${leftHalf ? 'right-2' : 'left-12'} rounded border px-2 py-1 font-mono text-[10px] leading-snug shadow`}
        >
          <div className="mb-0.5 opacity-70">
            {tooltipX ? tooltipX(nearest) : `${xLabel}: ${fx(nearest)}`}
          </div>
          {readout.map((r) => (
            <div key={r.label} className="flex items-center gap-1.5">
              <span className="inline-block h-2 w-2 rounded-full" style={{ background: r.color }} />
              {r.label}: {yFmt(r.v)}
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}

const zip = (x: number[], y: number[]): [number, number][] => x.map((v, i) => [v, at(y, i)]);
const band = (x: number[], lo: number[], hi: number[]): [number, number, number][] =>
  x.map((v, i) => [v, at(lo, i), at(hi, i)]);

const SECTOR_COLOR: Record<string, string> = {
  EN: 'var(--chart-3)',
  PM: 'var(--chart-1)',
  IM: 'var(--chart-2)',
  GR: 'var(--chart-4)',
  SO: 'var(--chart-5)',
  LV: 'oklch(0.62 0.12 350)',
  CH: 'oklch(0.55 0.02 260)',
};

/* ---------- tiles ---------- */
function Tiles({ d }: { d: Data }) {
  const a = d.meta.avgAnnVol;
  const i100 = d.ext.n.indexOf(100);
  const tiles = [
    {
      big: `${f1(d.bets.groups.all?.enb ?? 0)} of ${String(d.meta.nReal)}`,
      label: 'effective independent bets in the 76 real commodity futures',
      c: C.vol,
    },
    {
      big: String(d.thresholds.real.volFlat),
      label: 'markets after which basket volatility is within 10% of its final level',
      c: C.non,
    },
    {
      big: String(d.thresholds.real.te10 ?? '–'),
      label: 'random markets needed for tracking error below 10% of one market’s volatility',
      c: C.te,
    },
    {
      big: pct(at(d.ext.te, i100) * a, 1),
      label: `tracking error of a 100-market basket against all ${String(d.meta.nExt)} (volatility ${pct(at(d.ext.vol, i100) * a, 1)})`,
      c: C.neutral,
    },
  ];
  return (
    <div
      role="group"
      aria-label="Key figures"
      className="not-prose my-8 grid grid-cols-2 gap-3 sm:grid-cols-4"
    >
      {tiles.map((t) => (
        <div
          key={t.label}
          className="border-border bg-card rounded-lg border p-3"
          style={{ borderTop: `3px solid ${t.c}` }}
        >
          <div className="font-mono text-2xl font-semibold tracking-tight">{t.big}</div>
          <div className="text-muted-foreground mt-1 text-xs leading-snug">{t.label}</div>
        </div>
      ))}
    </div>
  );
}

/* ---------- Exhibit 1: volatility vs tracking error ---------- */
function RiskChart({ d, ext }: { d: Data; ext?: boolean }) {
  const m = ext ? d.ext : d.real;
  const a = d.meta.avgAnnVol;
  const top = Math.max(...m.te) * a;
  const lines: Line[] = [
    {
      id: 'vol',
      label: 'Total volatility of the basket',
      color: C.vol,
      pts: zip(
        m.n,
        m.vol.map((v) => v * a),
      ),
    },
    {
      id: 'te',
      label: 'Tracking error vs the full universe',
      color: C.te,
      pts: zip(
        m.n,
        m.te.map((v) => v * a),
      ),
      band: band(
        m.n,
        m.teLo.map((v) => v * a),
        m.teHi.map((v) => v * a),
      ),
    },
    ...(ext
      ? [
          {
            id: 'real',
            label: 'Size of the real universe (76)',
            color: MUTED,
            dash: true,
            width: 1.2,
            pts: [
              [d.meta.nReal, 0],
              [d.meta.nReal, top],
            ] as [number, number][],
          },
        ]
      : []),
  ];
  return (
    <Figure
      caption={
        ext
          ? `Equal-risk baskets of N markets from the extended universe of ${String(d.meta.nExt)} (76 real + 224 simulated), against the equal-risk basket of all ${String(d.meta.nExt)}. Mean of random draws, shaded 10–90% for tracking error. Expressed as a share of the average market's annualised volatility (${pct(a, 0)}). Tracking error is measured against the 300-market basket, so it reaches zero only at 300; a 76-market basket here is a random draw from all 300, not the real 76. Beyond 76 markets the data is simulated.`
          : `Equal-risk baskets of N randomly drawn markets from the 76 real futures, against the equal-risk basket of all 76. Mean of 200 draws, shaded 10–90% for tracking error. Expressed as a share of the average market's annualised volatility (${pct(a, 0)}). Weekly, ${d.meta.start} to ${d.meta.end}.`
      }
    >
      <LineChart
        lines={lines}
        xLabel="number of markets in the basket"
        yLabel="annualised risk"
        xDomain={[1, ext ? d.meta.nExt : d.meta.nReal]}
        yDomain={[0, 0.3]}
        yFmt={(v) => pct(v)}
        xFmt={(v) => String(v)}
        tooltipX={(v) => `${String(Math.round(v))} markets`}
      />
      <Legend
        items={lines.map((l) => ({ label: l.label, color: l.color, dash: l.dash ?? false }))}
      />
    </Figure>
  );
}

/* ---------- Exhibit 2 analogue: random vs sector-stratified ---------- */
function Strat({ d }: { d: Data }) {
  const a = d.meta.avgAnnVol;
  const panel = (title: string, m: Marks, xmax: number) => {
    const lines: Line[] = [
      {
        id: 'r',
        label: 'Random draw',
        color: C.non,
        pts: zip(
          m.n,
          m.te.map((v) => v * a),
        ),
      },
      {
        id: 's',
        label: 'Sector-stratified',
        color: C.neutral,
        pts: zip(
          m.n,
          m.teStrat.map((v) => v * a),
        ),
      },
    ];
    return (
      <div>
        <div className="mb-1 font-mono text-[11px] font-semibold">{title}</div>
        <LineChart
          lines={lines}
          xLabel="number of markets"
          yLabel="tracking error"
          h={250}
          w={420}
          fs={10}
          xDomain={[1, xmax]}
          yDomain={[0, 0.3]}
          yFmt={(v) => pct(v)}
          xFmt={(v) => String(v)}
          tooltipX={(v) => `${String(Math.round(v))} markets`}
        />
      </div>
    );
  };
  return (
    <Figure caption="Tracking error against the full universe when markets are drawn at random, and when the basket keeps the universe's sector mix (the commodity version of the paper's region-sector neutralisation).">
      <div className="grid gap-4 md:grid-cols-2">
        {panel('76 real markets', d.real, d.meta.nReal)}
        {panel('Extended to 300 (simulated beyond 76)', d.ext, d.meta.nExt)}
      </div>
      <Legend
        items={[
          { label: 'Random draw', color: C.non },
          { label: 'Sector-stratified', color: C.neutral },
        ]}
      />
    </Figure>
  );
}

/* ---------- correlation heat map ---------- */
const heat = (v: number, diag: boolean) => {
  if (diag) return BORDER;
  return v >= 0
    ? `color-mix(in oklab, var(--chart-2) ${String(Math.round(Math.min(1, v / 0.8) * 100))}%, var(--card))`
    : `color-mix(in oklab, var(--chart-3) ${String(Math.round(Math.min(1, -v / 0.3) * 100))}%, var(--card))`;
};
function Heat({ d }: { d: Data }) {
  const [hov, setHov] = useState<[number, number] | null>(null);
  const mk = d.markets;
  const n = mk.length;
  const cell = 6.4;
  const left = 104;
  const top = 8;
  const W = left + n * cell + 8;
  const H = top + n * cell + 8;
  const bands: { s: string; from: number; to: number }[] = [];
  mk.forEach((m, i) => {
    const last = bands[bands.length - 1];
    if (last?.s === m.sector) last.to = i;
    else bands.push({ s: m.sector, from: i, to: i });
  });
  const a = hov ? mk[hov[0]] : undefined;
  const b = hov ? mk[hov[1]] : undefined;
  const v = hov ? (d.corr[hov[0]]?.[hov[1]] ?? 0) : null;
  return (
    <Figure
      scroll={600}
      caption="Weekly return correlations of the 76 real futures, grouped by sector (within each sector, Western contracts first, then Chinese). Blue is positive, red negative. Hover or tap a cell for the pair; on a phone, scroll sideways for the full matrix."
    >
      <svg
        viewBox={`0 0 ${String(W)} ${String(H)}`}
        className="h-auto w-full"
        role="img"
        aria-label="Correlation matrix of 76 commodity futures grouped by sector"
        onMouseLeave={() => {
          setHov(null);
        }}
      >
        <g fontFamily="var(--font-mono)" fontSize={7.5}>
          {bands.map((bd) => (
            <g key={bd.s}>
              <rect
                x={left - 4}
                y={top + bd.from * cell}
                width={2.5}
                height={(bd.to - bd.from + 1) * cell - 1}
                fill={SECTOR_COLOR[bd.s]}
              />
              <text
                x={left - 8}
                y={top + ((bd.from + bd.to + 1) / 2) * cell + 2.5}
                textAnchor="end"
                fill={FG}
              >
                {d.sectors[bd.s]}
              </text>
            </g>
          ))}
          {d.corr.map((row, i) =>
            row.map((c, j) => (
              <rect
                key={`${String(i)}-${String(j)}`}
                x={left + j * cell}
                y={top + i * cell}
                width={cell - 0.4}
                height={cell - 0.4}
                fill={heat(c, i === j)}
                onMouseEnter={() => {
                  setHov([i, j]);
                }}
                onClick={() => {
                  setHov([i, j]);
                }}
              />
            )),
          )}
          {hov ? (
            <rect
              x={left + hov[1] * cell}
              y={top + hov[0] * cell}
              width={cell - 0.4}
              height={cell - 0.4}
              fill="none"
              stroke={FG}
              strokeWidth={1.2}
            />
          ) : null}
        </g>
      </svg>
      <div className="text-muted-foreground mt-1 h-4 font-mono text-[11px]">
        {a && b && v != null
          ? `${a.name} / ${b.name}: ${f2(v)}`
          : `Average pairwise correlation ${f2(d.meta.rhoReal)}`}
      </div>
    </Figure>
  );
}

/* ---------- independent bets ---------- */
function Bets({ d }: { d: Data }) {
  const g = d.bets.groups;
  const rows = [
    ...Object.keys(d.sectors).map((k) => ({
      k,
      label: d.sectors[k] ?? k,
      c: SECTOR_COLOR[k] ?? C.vol,
    })),
    { k: 'west', label: 'Western futures', c: C.vol },
    { k: 'china', label: 'Chinese onshore', c: C.te },
    { k: 'all', label: 'All 76 markets', c: FG },
  ];
  const max = 80;
  const narrow = useNarrow();
  const W = narrow ? 420 : 640;
  const left = narrow ? 112 : 124;
  const sx = scaleLinear()
    .domain([0, max])
    .range([left, W - (narrow ? 124 : 110)]);
  return (
    <Figure caption="Grey bar: number of markets. Coloured bar: effective independent bets (entropy of the correlation-matrix eigenvalues).">
      <svg
        viewBox={`0 0 ${String(W)} ${String(rows.length * 38 + 12)}`}
        className="h-auto w-full"
        role="img"
        aria-label="Markets versus effective independent bets by group"
      >
        <g fontFamily="var(--font-mono)" fontSize={10}>
          {rows.map((r, i) => {
            const s = g[r.k];
            if (!s) return null;
            const y = 8 + i * 38;
            return (
              <g key={r.k}>
                <text x={left - 8} y={y + 17} textAnchor="end" fill={FG}>
                  {r.label}
                </text>
                <rect x={left} y={y} width={sx(s.n) - left} height={12} fill={BORDER} rx={2} />
                <rect
                  x={left}
                  y={y + 14}
                  width={Math.max(2, sx(s.enb) - left)}
                  height={12}
                  fill={r.c}
                  rx={2}
                />
                <text x={sx(s.n) + 5} y={y + 10} fill={MUTED}>{`${String(s.n)} markets`}</text>
                <text
                  x={sx(s.enb) + 5}
                  y={y + 24}
                  fill={FG}
                >{`${f1(s.enb)} bets (${String(Math.round((s.enb / s.n) * 100))}%)`}</text>
              </g>
            );
          })}
        </g>
      </svg>
    </Figure>
  );
}
function BetsCurve({ d }: { d: Data }) {
  const c = d.bets.curve;
  const lines: Line[] = [
    {
      id: 'diag',
      label: 'Independent markets (bets = markets)',
      color: MUTED,
      dash: true,
      width: 1.5,
      pts: [
        [1, 1],
        [d.meta.nReal, d.meta.nReal],
      ],
    },
    { id: 'enb', label: 'Real futures', color: C.vol, pts: zip(c.n, c.mean) },
  ];
  return (
    <Figure caption="Effective independent bets of N randomly drawn real markets (mean of 20 draws). The dashed line is what uncorrelated markets would give.">
      <LineChart
        lines={lines}
        xLabel="number of markets"
        yLabel="effective independent bets"
        xDomain={[1, d.meta.nReal]}
        yDomain={[0, d.meta.nReal]}
        yFmt={(v) => String(Math.round(v))}
        xFmt={(v) => String(v)}
        tooltipX={(v) => `${String(Math.round(v))} markets`}
      />
      <Legend
        items={lines.map((l) => ({ label: l.label, color: l.color, dash: l.id === 'diag' }))}
      />
    </Figure>
  );
}

/* ---------- long/short: volatility (tracking error) ---------- */
function LsVol({ d }: { d: Data }) {
  const rn = d.realSig.multi_neutral ?? { k: [], ir: [], vol: [], mean: [] };
  const ro = d.realSig.multi_non ?? { k: [], ir: [], vol: [], mean: [] };
  const sn = d.sim.neutral;
  const so = d.sim.non;
  const mk = (a: LsCurve | SimCurve, b: LsCurve | SimCurve, xmax: number, title: string) => {
    const lines: Line[] = [
      { id: 'n', label: 'Sector-neutral sort', color: C.neutral, pts: zip(a.k, a.vol) },
      { id: 'o', label: 'Non-neutral sort', color: C.non, pts: zip(b.k, b.vol) },
    ];
    return (
      <div>
        <div className="mb-1 font-mono text-[11px] font-semibold">{title}</div>
        <LineChart
          lines={lines}
          xLabel="markets per leg"
          yLabel="long/short volatility"
          h={250}
          w={420}
          fs={10}
          xDomain={[1, xmax]}
          yDomain={[0, 0.5]}
          yFmt={(v) => pct(v)}
          xFmt={(v) => String(v)}
          tooltipX={(v) => `${String(Math.round(v))} per leg`}
        />
      </div>
    );
  };
  return (
    <Figure caption="Annualised volatility of an equal-weight long/short book that is long the top N and short the bottom N markets by score, as a share of an average market's volatility (this is its tracking error, since a long/short book is already an active return). Left: real multi-factor score (momentum, reversal, low volatility). Right: simulated 300-market universe.">
      <div className="grid gap-4 md:grid-cols-2">
        {mk(rn, ro, 38, 'Real: 76 markets')}
        {mk(sn, so, 150, 'Simulated: 300 markets')}
      </div>
      <Legend
        items={[
          { label: 'Sector-neutral sort', color: C.neutral },
          { label: 'Non-neutral sort', color: C.non },
        ]}
      />
    </Figure>
  );
}

/* ---------- real signals IR ---------- */
function SigReal({ d }: { d: Data }) {
  const names: [string, string][] = [
    ['mom', 'Momentum (12–1 months)'],
    ['rev', 'Reversal (1 month)'],
    ['lowvol', 'Low volatility'],
    ['multi', 'Multi-factor (equal blend)'],
  ];
  const panel = ([key, title]: [string, string]) => {
    const nn = d.realSig[`${key}_neutral`];
    const no = d.realSig[`${key}_non`];
    if (!nn || !no) return null;
    const lines: Line[] = [
      {
        id: 'n',
        label: 'Sector-neutral',
        color: C.neutral,
        pts: zip(nn.k, nn.ir),
        ...(nn.lo && nn.hi ? { band: band(nn.k, nn.lo, nn.hi) } : {}),
      },
      { id: 'o', label: 'Non-neutral', color: C.non, pts: zip(no.k, no.ir) },
    ];
    return (
      <div key={key}>
        <div className="mb-1 font-mono text-[11px] font-semibold">{title}</div>
        <LineChart
          lines={lines}
          xLabel="markets per leg"
          yLabel="information ratio"
          h={250}
          w={420}
          fs={10}
          xDomain={[1, 38]}
          xFmt={(v) => String(v)}
          tooltipX={(v) => `${String(Math.round(v))} per leg`}
          hlines={[{ y: 0, label: '' }]}
        />
      </div>
    );
  };
  return (
    <Figure
      caption={`Information ratio of long/short books on the 76 real futures as markets per leg grow (${String(d.meta.signalWeeks)} weeks to ${d.meta.end}; weekly rebalancing, weights scaled by trailing volatility, no costs). Shaded: 90% block-bootstrap interval for the sector-neutral book. Front-month price series only; carry is not in the data.`}
    >
      <div className="grid gap-4 md:grid-cols-2">{names.map(panel)}</div>
      <Legend
        items={[
          { label: 'Sector-neutral', color: C.neutral },
          { label: 'Non-neutral', color: C.non },
        ]}
      />
    </Figure>
  );
}

/* ---------- simulated signal ---------- */
function SimTe({ d }: { d: Data }) {
  const { neutral: n, non: o } = d.sim;
  const mk = (key: 'vol' | 'mean', title: string, yd: [number, number]) => {
    const lines: Line[] = [
      { id: 'n', label: 'Sector-neutral', color: C.neutral, pts: zip(n.k, n[key]) },
      { id: 'o', label: 'Non-neutral', color: C.non, pts: zip(o.k, o[key]) },
    ];
    return (
      <div>
        <div className="mb-1 font-mono text-[11px] font-semibold">{title}</div>
        <LineChart
          lines={lines}
          xLabel="markets per leg"
          yLabel={key === 'vol' ? 'volatility' : 'annual return'}
          h={250}
          w={420}
          fs={10}
          xDomain={[1, 150]}
          yDomain={yd}
          yFmt={(v) => pct(v)}
          xFmt={(v) => String(v)}
          tooltipX={(v) => `${String(Math.round(v))} per leg`}
        />
      </div>
    );
  };
  return (
    <Figure
      caption={`Simulation: 300 markets, a synthetic score with a weekly information coefficient of ${String(d.meta.ic)} and a sector component that explains ${pct(d.meta.sectorShare)} of its variance (the measured share for real commodity momentum). Long the top N, short the bottom N. Volatility keeps falling to 150 per leg while the average return falls with it, as the paper describes for equities.`}
    >
      <div className="grid gap-4 md:grid-cols-2">
        {mk('vol', 'Volatility (tracking error)', [0, 0.45])}
        {mk('mean', 'Average annual return', [0, 0.14])}
      </div>
      <Legend
        items={[
          { label: 'Sector-neutral', color: C.neutral },
          { label: 'Non-neutral', color: C.non },
        ]}
      />
    </Figure>
  );
}
function SimIr({ d }: { d: Data }) {
  const { neutral: n, non: o } = d.sim;
  const lines: Line[] = [
    {
      id: 'n',
      label: 'Sector-neutral sort',
      color: C.neutral,
      pts: zip(n.k, n.ir),
      band: band(n.k, n.lo, n.hi),
    },
    {
      id: 'o',
      label: 'Non-neutral sort',
      color: C.non,
      pts: zip(o.k, o.ir),
      band: band(o.k, o.lo, o.hi),
    },
  ];
  return (
    <Figure
      caption={`Information ratio of the simulated long/short book as markets per leg grow (72 runs per point, shaded 10–90%). The level depends on the assumed information coefficient (${String(d.meta.ic)}); the shape does not.`}
    >
      <LineChart
        lines={lines}
        xLabel="markets per leg"
        yLabel="information ratio"
        xDomain={[1, 150]}
        xFmt={(v) => String(v)}
        tooltipX={(v) => `${String(Math.round(v))} per leg`}
      />
      <Legend items={lines.map((l) => ({ label: l.label, color: l.color }))} />
    </Figure>
  );
}

export function DiversificationChart({
  kind,
  dataDir = '/data',
}: {
  kind: DiversificationChartKind;
  dataDir?: string;
}) {
  const [data, setData] = useState<Data>();
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    load(dataDir).then(setData, () => {
      setFailed(true);
    });
  }, [dataDir]);
  if (failed)
    return (
      <div className="text-muted-foreground my-6 font-mono text-xs">Chart data failed to load.</div>
    );
  if (!data)
    return <div className="text-muted-foreground my-6 font-mono text-xs">Loading chart…</div>;
  switch (kind) {
    case 'tiles':
      return <Tiles d={data} />;
    case 'realrisk':
      return <RiskChart d={data} />;
    case 'extrisk':
      return <RiskChart d={data} ext />;
    case 'strat':
      return <Strat d={data} />;
    case 'heat':
      return <Heat d={data} />;
    case 'bets':
      return <Bets d={data} />;
    case 'betscurve':
      return <BetsCurve d={data} />;
    case 'lsvol':
      return <LsVol d={data} />;
    case 'sigreal':
      return <SigReal d={data} />;
    case 'simte':
      return <SimTe d={data} />;
    case 'simir':
      return <SimIr d={data} />;
  }
}
