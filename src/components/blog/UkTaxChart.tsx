import { scaleLinear } from 'd3-scale';
import { useId, useMemo, useState, type ReactNode } from 'react';
import raw from './uk-tax/data.json';

export type UkTaxChartKind =
  | 'tiles'
  | 'buckets'
  | 'receipts'
  | 'gdp'
  | 'drag'
  | 'household'
  | 'quintiles'
  | 'petrol'
  | 'energy'
  | 'policy'
  | 'licence'
  | 'inventory';

type Group = 'household' | 'prices' | 'firms' | 'charges' | 'unallocated';
type Receipt = { name: string; group: Group; bn: number };
type Forecast = { year: string; taxesBn: number; pct: number; status: string };
type Hist = { year: string; pct: number; approx: boolean; forecast: boolean };
type Drag = { year: string; bn: number; forecast: boolean };
type Household = { tax: string; gbp: number; kind: 'direct' | 'indirect' | 'passed' };
type Quintile = {
  quintile: string;
  gross_income: number;
  disposable_income: number;
  direct_taxes: number;
  indirect_taxes: number;
  direct_pct_gross: number;
  indirect_pct_gross: number;
  all_taxes_pct_gross: number;
  indirect_pct_disposable: number;
};
type EnergyRow = { c: string; gbp: number; levy: boolean };
type Item = {
  name: string;
  cat: string;
  vis: string;
  rate: string;
  bn: number | null;
  year: string;
  status: string;
};

const data = raw as unknown as {
  receipts: Receipt[];
  forecast: Forecast[];
  history: Hist[];
  drag: Drag[];
  household: Household[];
  quintiles: Quintile[];
  energy: Record<string, EnergyRow[]>;
  energyTotals: Record<string, number>;
  policy: { c: string; gbp: number }[];
  inventory: Item[];
};

const mono = { fontFamily: 'var(--font-mono)' } as const;
const GROUPS: { key: Group; label: string; color: string }[] = [
  { key: 'household', label: 'Paid directly by households', color: 'var(--chart-1)' },
  { key: 'prices', label: 'Built into prices', color: 'var(--chart-2)' },
  { key: 'firms', label: 'Charged to businesses and employers', color: 'var(--chart-4)' },
  { key: 'charges', label: 'Charges not legally taxes', color: 'var(--chart-5)' },
  { key: 'unallocated', label: 'Not allocated', color: 'var(--muted-foreground)' },
];

const n0 = (v: number) => Math.round(v).toLocaleString('en-GB');
const n1 = (v: number) =>
  v.toLocaleString('en-GB', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const bn = (v: number) =>
  `${v < 0 ? '−' : ''}£${Math.abs(v) >= 100 ? n0(Math.abs(v)) : n1(Math.abs(v))}bn`;
const gbp = (v: number) => `£${n0(v)}`;
const pct = (v: number) => `${n1(v)}%`;

function Fig({ label, children }: { label: string; children: ReactNode }) {
  return (
    <figure
      className="not-prose border-border bg-card my-8 rounded-lg border p-4"
      aria-label={label}
    >
      {children}
    </figure>
  );
}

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

type Bar = {
  label: string;
  value: number;
  color: string;
  text: string;
  parts?: { v: number; c: string }[];
};

/** Horizontal bars as HTML so labels wrap and nothing clips on a phone. */
function Bars({ rows, max }: { rows: Bar[]; max?: number }) {
  const top = max ?? Math.max(...rows.map((r) => Math.abs(r.value)), 1);
  return (
    <ul className="flex flex-col gap-1.5">
      {rows.map((r) => (
        <li
          key={r.label}
          className="grid items-center gap-x-3 gap-y-0.5 text-[13px] sm:grid-cols-[minmax(0,38%)_1fr]"
        >
          <span className="leading-tight">{r.label}</span>
          <span className="flex min-w-0 items-center gap-2">
            <span
              className="flex h-4 shrink-0 overflow-hidden rounded-r"
              style={{
                width: `max(2px, calc((100% - 72px) * ${String(Math.abs(r.value) / top)}))`,
              }}
            >
              {r.parts ? (
                r.parts.map((p, i) => (
                  <span
                    key={i}
                    style={{ width: `${String((p.v / r.value) * 100)}%`, background: p.c }}
                    className="mr-px h-full last:mr-0"
                  />
                ))
              ) : (
                <span className="h-full w-full" style={{ background: r.color }} />
              )}
            </span>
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

const Caption = ({ children }: { children: ReactNode }) => (
  <figcaption className="text-muted-foreground mt-3 text-xs leading-relaxed" style={mono}>
    {children}
  </figcaption>
);

/* ------------------------------------------------------------------ */

const totals = () => {
  const sums: Record<Group, number> = {
    household: 0,
    prices: 0,
    firms: 0,
    charges: 0,
    unallocated: 0,
  };
  for (const r of data.receipts) sums[r.group] += r.bn;
  const total = Object.values(sums).reduce((a, b) => a + b, 0);
  return { sums, total };
};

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

function Buckets() {
  const { sums, total } = useMemo(() => totals(), []);
  return (
    <Fig label="Share of 2025-26 UK taxes by who legally pays">
      <div
        className="flex h-8 w-full gap-0.5 overflow-hidden rounded"
        role="img"
        aria-label={GROUPS.map((g) => `${g.label} ${pct((sums[g.key] / total) * 100)}`).join(', ')}
      >
        {GROUPS.map((g) => (
          <div
            key={g.key}
            style={{ flex: `${String(sums[g.key])} 1 0`, background: g.color }}
            title={`${g.label}: ${bn(sums[g.key])}`}
          />
        ))}
      </div>
      <ul className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
        {GROUPS.map((g) => (
          <li key={g.key} className="flex items-start gap-2">
            <span
              className="mt-1.5 inline-block h-2.5 w-2.5 shrink-0 rounded-sm"
              style={{ background: g.color }}
              aria-hidden
            />
            <span>
              <span className="text-muted-foreground block text-xs">{g.label}</span>
              <span className="text-lg font-semibold tabular-nums">{bn(sums[g.key])}</span>{' '}
              <span className="text-muted-foreground text-xs tabular-nums" style={mono}>
                {pct((sums[g.key] / total) * 100)}
              </span>
            </span>
          </li>
        ))}
      </ul>
      <Caption>
        2025-26, £bn, OBR national-accounts basis (October 2026 forecast, Table A.5). Total
        allocated: {bn(total)}. Each line is counted once, under whoever legally pays it.
      </Caption>
    </Fig>
  );
}

function Receipts() {
  const { sums } = useMemo(() => totals(), []);
  return (
    <Fig label="Every tax line in 2025-26, grouped by who legally pays">
      <div className="flex flex-col gap-6">
        {GROUPS.map((g) => {
          const rows = data.receipts
            .filter((r) => r.group === g.key && Math.abs(r.bn) >= 0.05)
            .sort((a, b) => b.bn - a.bn);
          return (
            <section key={g.key}>
              <h4 className="mb-2 flex items-baseline justify-between gap-2 text-sm font-semibold">
                <span className="flex items-center gap-2">
                  <span
                    className="inline-block h-2.5 w-2.5 rounded-sm"
                    style={{ background: g.color }}
                    aria-hidden
                  />
                  {g.label}
                </span>
                <span
                  className="text-muted-foreground text-xs font-normal tabular-nums"
                  style={mono}
                >
                  {bn(sums[g.key])}
                </span>
              </h4>
              <Bars
                max={330}
                rows={rows.map((r) => ({
                  label: r.name,
                  value: r.bn,
                  color: g.color,
                  text: bn(r.bn),
                }))}
              />
            </section>
          );
        })}
      </div>
      <Caption>
        £bn, 2025-26 outturn. Source: OBR Economic and fiscal outlook, October 2026, Table A.5.
        National Insurance is split with HMRC cash receipts and car tax with ONS figures, because
        the OBR does not split them. Electricity generator levy (£0.0bn) not drawn.
      </Caption>
    </Fig>
  );
}

function Gdp() {
  const W = 720;
  const H = 320;
  const m = { t: 20, r: 56, b: 30, l: 40 };
  const rows = data.history.map((r) => ({ ...r, x: parseInt(r.year.slice(0, 4), 10) }));
  const x = scaleLinear()
    .domain([rows[0]?.x ?? 1948, rows.at(-1)?.x ?? 2031])
    .range([m.l, W - m.r]);
  const y = scaleLinear()
    .domain([26, 40])
    .range([H - m.b, m.t]);
  const line = rows
    .map((r, i) => `${i ? 'L' : 'M'}${x(r.x).toFixed(1)},${y(r.pct).toFixed(1)}`)
    .join('');
  const fc = rows.filter((r) => r.forecast);
  const fx = fc[0] ? x(fc[0].x) : W;
  const last = rows.at(-1);
  const [hover, setHover] = useState<(typeof rows)[number]>();
  return (
    <Fig label="UK taxes as a share of GDP, 1948-49 to 2031-32">
      <svg
        viewBox={`0 0 ${String(W)} ${String(H)}`}
        role="img"
        className="h-auto w-full"
        aria-label="Line chart of UK taxes as a share of GDP from 1948-49 to the 2031-32 forecast"
      >
        <rect x={fx} y={m.t} width={W - m.r - fx} height={H - m.t - m.b} fill="var(--muted)" />
        {[28, 32, 36, 40].map((v) => (
          <g key={v} fontSize="11" fill="var(--muted-foreground)" fontFamily="var(--font-mono)">
            <line x1={m.l} x2={W - m.r} y1={y(v)} y2={y(v)} stroke="var(--border)" />
            <text x={m.l - 6} y={y(v) + 4} textAnchor="end">{`${String(v)}%`}</text>
          </g>
        ))}
        {[1950, 1970, 1990, 2010, 2030].map((v) => (
          <text
            key={v}
            x={x(v)}
            y={H - 8}
            textAnchor="middle"
            fontSize="11"
            fill="var(--muted-foreground)"
            fontFamily="var(--font-mono)"
          >
            {v}
          </text>
        ))}
        <line
          x1={m.l}
          x2={W - m.r}
          y1={y(37.2)}
          y2={y(37.2)}
          stroke="var(--muted-foreground)"
          strokeDasharray="4 3"
        />
        <text x={m.l + 8} y={y(37.2) - 6} fontSize="11" fill="var(--muted-foreground)">
          37.2% in 1948-49
        </text>
        <text
          x={W - m.r - 4}
          y={m.t + 12}
          textAnchor="end"
          fontSize="11"
          fill="var(--muted-foreground)"
        >
          OBR forecast
        </text>
        <path d={line} fill="none" stroke="var(--chart-2)" strokeWidth={2} strokeLinejoin="round" />
        {last && (
          <>
            <circle cx={x(last.x)} cy={y(last.pct)} r={4} fill="var(--chart-2)" />
            <text
              x={x(last.x) + 8}
              y={y(last.pct) + 4}
              fontSize="12"
              fontWeight={600}
              fill="var(--foreground)"
            >
              {pct(last.pct)}
            </text>
          </>
        )}
        {hover && <circle cx={x(hover.x)} cy={y(hover.pct)} r={4.5} fill="var(--chart-1)" />}
        <rect
          x={m.l}
          y={m.t}
          width={W - m.l - m.r}
          height={H - m.t - m.b}
          fill="transparent"
          onPointerMove={(e) => {
            const box = e.currentTarget.getBoundingClientRect();
            const px = ((e.clientX - box.left) / box.width) * (W - m.l - m.r) + m.l;
            const v = x.invert(px);
            setHover(rows.reduce((a, b) => (Math.abs(b.x - v) < Math.abs(a.x - v) ? b : a)));
          }}
          onPointerLeave={() => {
            setHover(undefined);
          }}
        />
      </svg>
      <div className="text-muted-foreground mt-1 min-h-5 text-xs" style={mono} aria-live="polite">
        {hover
          ? `${hover.year}: ${pct(hover.pct)} of GDP${hover.forecast ? ' (OBR forecast)' : hover.approx ? ' (read from the OBR chart, about ±0.3 points)' : ''}`
          : 'Point at the line for a year.'}
      </div>
      <Caption>
        National-accounts taxes as a share of GDP. Source: OBR Economic and fiscal outlook, October
        2026, Chart 4.1 and Table 4.1. Years before 2019-20 are read off the OBR chart (accurate to
        about ±0.3 points). The shaded area is the OBR forecast for 2026-27 to 2031-32.
      </Caption>
    </Fig>
  );
}

function DragChart() {
  const rows = data.drag;
  const top = Math.max(...rows.map((r) => r.bn));
  return (
    <Fig label="Extra revenue from frozen tax thresholds, 2022-23 to 2030-31">
      <ul className="flex h-52 items-end gap-1.5 sm:gap-3">
        {rows.map((r) => (
          <li key={r.year} className="flex h-full min-w-0 flex-1 flex-col justify-end text-center">
            <span className="text-muted-foreground mb-1 text-[11px] tabular-nums" style={mono}>
              {n1(r.bn)}
            </span>
            <span
              className="w-full rounded-t"
              style={{
                height: `${String((Math.max(r.bn, 0) / top) * 82)}%`,
                minHeight: 2,
                background: 'var(--chart-1)',
                opacity: r.forecast ? 1 : 0.55,
              }}
            />
            <span className="text-muted-foreground mt-1 text-[10px] sm:text-[11px]" style={mono}>
              {r.year.slice(2)}
            </span>
          </li>
        ))}
      </ul>
      <Caption>
        £bn a year: extra income tax and National Insurance compared with raising thresholds in line
        with inflation. Lighter columns are OBR estimates for past years; solid columns are
        forecasts. 2022-23 is {n1(rows[0]?.bn ?? 0)} because the 2022 rise in the National Insurance
        threshold outweighed the freeze that year. Source: OBR Economic and fiscal outlook, November
        2025, Box 3.3 (the latest published total).
      </Caption>
    </Fig>
  );
}

function HouseholdBars() {
  const colour = { direct: 'var(--chart-1)', indirect: 'var(--chart-2)', passed: 'var(--chart-4)' };
  const rows = [...data.household].filter((r) => r.gbp > 0).sort((a, b) => b.gbp - a.gbp);
  return (
    <Fig label="Average UK household tax bill by tax, 2023/24">
      <Legend
        items={[
          { label: 'Direct (payslip or bill)', color: colour.direct },
          { label: 'Indirect (in the price)', color: colour.indirect },
          { label: 'Passed on by businesses (ONS allocation)', color: colour.passed },
        ]}
      />
      <Bars
        rows={rows.map((r) => ({
          label: r.tax,
          value: r.gbp,
          color: colour[r.kind],
          text: gbp(r.gbp),
        }))}
      />
      <Caption>
        £ per household per year, all UK households, financial year ending 2024. Source: ONS,
        Effects of taxes and benefits on UK household income, Table 2a. ONS counts student loan
        repayments among direct deductions.
      </Caption>
    </Fig>
  );
}

const QNAME: Record<string, string> = {
  Bottom: 'Lowest income fifth',
  '2nd': 'Second fifth',
  '3rd': 'Middle fifth',
  '4th': 'Fourth fifth',
  Top: 'Highest income fifth',
  All: 'All households',
};

function Quintiles() {
  const rows = data.quintiles;
  return (
    <div className="not-prose my-8 grid gap-4 lg:grid-cols-2">
      <figure
        className="border-border bg-card rounded-lg border p-4"
        aria-label="All taxes as a share of gross income by income fifth"
      >
        <h4 className="mb-2 text-sm font-semibold">All taxes as a share of gross income</h4>
        <Legend
          items={[
            { label: 'Direct', color: 'var(--chart-1)' },
            { label: 'Indirect', color: 'var(--chart-2)' },
          ]}
        />
        <Bars
          max={40}
          rows={rows.map((r) => ({
            label: QNAME[r.quintile] ?? r.quintile,
            value: r.direct_pct_gross + r.indirect_pct_gross,
            color: 'var(--chart-1)',
            text: pct(r.all_taxes_pct_gross),
            parts: [
              { v: r.direct_pct_gross, c: 'var(--chart-1)' },
              { v: r.indirect_pct_gross, c: 'var(--chart-2)' },
            ],
          }))}
        />
      </figure>
      <figure
        className="border-border bg-card rounded-lg border p-4"
        aria-label="Indirect taxes as a share of disposable income by income fifth"
      >
        <h4 className="mb-2 text-sm font-semibold">
          Indirect taxes as a share of disposable income
        </h4>
        <Legend items={[{ label: 'Indirect taxes', color: 'var(--chart-2)' }]} />
        <Bars
          max={40}
          rows={rows.map((r) => ({
            label: QNAME[r.quintile] ?? r.quintile,
            value: r.indirect_pct_disposable,
            color: 'var(--chart-2)',
            text: pct(r.indirect_pct_disposable),
          }))}
        />
      </figure>
      <p className="text-muted-foreground text-xs leading-relaxed lg:col-span-2" style={mono}>
        Households ranked into fifths by equivalised disposable income, financial year ending 2024.
        Average gross income: {gbp(rows[0]?.gross_income ?? 0)} (lowest fifth) to{' '}
        {gbp(rows[4]?.gross_income ?? 0)} (highest fifth). Source: ONS, Effects of taxes and
        benefits on UK household income, Tables 2a and 8.
      </p>
    </div>
  );
}

function Petrol() {
  const price = 162.0;
  const duty = 52.95;
  const vat = 27.0;
  const vatOnDuty = 10.59;
  const base = price - duty - vat;
  const parts = [
    { l: 'Fuel, distribution and retail margin', v: base, c: 'var(--muted-foreground)' },
    { l: 'Fuel duty', v: duty, c: 'var(--chart-1)' },
    { l: 'VAT', v: vat, c: 'var(--chart-2)' },
  ];
  return (
    <Fig label="Tax in a litre of petrol at 162.0p">
      <div
        className="flex h-9 w-full gap-0.5 overflow-hidden rounded"
        role="img"
        aria-label={parts.map((p) => `${p.l} ${p.v.toFixed(2)}p`).join(', ')}
      >
        {parts.map((p) => (
          <div
            key={p.l}
            style={{ flex: `${String(p.v)} 1 0`, background: p.c }}
            className="flex items-center px-2 text-xs font-semibold text-white"
          >
            {p.v >= 25 ? `${p.v.toFixed(2)}p` : ''}
          </div>
        ))}
      </div>
      <Legend items={parts.map((p) => ({ label: `${p.l}: ${p.v.toFixed(2)}p`, color: p.c }))} />
      <Caption>
        Pump price 162.0p a litre (23 November 2026). Fuel duty 52.95p plus VAT of {vat.toFixed(1)}p
        (the VAT includes {vatOnDuty.toFixed(2)}p charged on the duty). Duty plus VAT is{' '}
        {(duty + vat).toFixed(2)}p, or 49% of the price. Source: HMRC duty rate, VAT at 20%, pump
        price from whereyourmoneygoes.co.uk.
      </Caption>
    </Fig>
  );
}

function Energy({ period }: { period: 'Jan-Mar 2027' | 'Oct-Dec 2026' }) {
  const rows = [...(data.energy[period] ?? [])].sort((a, b) => b.gbp - a.gbp);
  const total = data.energyTotals[period] ?? 0;
  const levy = rows.filter((r) => r.levy).reduce((s, r) => s + r.gbp, 0);
  return (
    <Fig label={`Typical dual-fuel energy bill, ${period}`}>
      <Legend
        items={[
          { label: 'Levy or tax line', color: 'var(--chart-1)' },
          { label: 'Energy, networks and supplier costs', color: 'var(--muted-foreground)' },
        ]}
      />
      <Bars
        rows={rows.map((r) => ({
          label: r.c.replace(' (incl. CfD and backwardation)', ''),
          value: r.gbp,
          color: r.levy ? 'var(--chart-1)' : 'var(--muted-foreground)',
          text: `${r.gbp < 0 ? '−' : ''}£${n0(Math.abs(r.gbp))}`,
        }))}
      />
      <Caption>
        £ a year, Ofgem price cap for a typical dual-fuel home on Direct Debit, Great Britain,{' '}
        {period}. Total {gbp(total)}. The three levy or tax lines in Ofgem&apos;s model (policy
        costs, Capacity Market and VAT on gas) add up to £{levy.toFixed(2)}. The Contracts for
        Difference allowance sits inside the wholesale line and is not counted here. Electricity VAT
        is 0% from 1 October 2026 to 30 June 2027. Source: Ofgem default tariff cap model, November
        2026.
      </Caption>
    </Fig>
  );
}

function Policy() {
  return (
    <Fig label="What the policy costs line pays for, January to March 2027">
      <Bars
        rows={[...data.policy]
          .sort((a, b) => b.gbp - a.gbp)
          .map((r) => ({
            label: r.c,
            value: r.gbp,
            color: 'var(--chart-1)',
            text: `£${r.gbp.toFixed(2)}`,
          }))}
      />
      <Caption>
        £ a year within Ofgem&apos;s policy costs line (£96.39). Split calculated from Ofgem&apos;s
        unit rates applied to typical usage, so amounts are approximate. Source: Ofgem default
        tariff cap model and summary letter, 25 November 2026.
      </Caption>
    </Fig>
  );
}

const CAT: Record<string, string> = {
  household_direct: 'Direct tax on households',
  property_wealth: 'Property and wealth',
  consumption_indirect: 'Built into prices',
  business_passthrough: 'Charged to businesses',
  levy_fee: 'Levy or fee',
};
const VIS: Record<string, string> = {
  visible: 'On a bill or payslip',
  partly_visible: 'Partly visible',
  embedded: 'Inside prices',
  invisible: 'Not itemised for individuals',
};
const STATUS: Record<string, string> = {
  in_force: 'In force',
  announced: 'Announced',
  proposed: 'Proposed',
  reported: 'Press-reported only',
};

function Inventory() {
  const id = useId();
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('');
  const [vis, setVis] = useState('');
  const [status, setStatus] = useState('');
  const rows = useMemo(
    () =>
      data.inventory
        .filter(
          (r) =>
            (!cat || r.cat === cat) &&
            (!vis || r.vis === vis) &&
            (!status || r.status === status) &&
            (!q || `${r.name} ${r.rate}`.toLowerCase().includes(q.toLowerCase())),
        )
        .sort((a, b) => (b.bn ?? -1) - (a.bn ?? -1)),
    [q, cat, vis, status],
  );
  const sel = 'border-border bg-background rounded border px-2 py-1 text-xs';
  return (
    <Fig label="Inventory of UK taxes and charges">
      <div className="mb-3 flex flex-wrap gap-2">
        <label htmlFor={`${id}-q`} className="sr-only">
          Search
        </label>
        <input
          id={`${id}-q`}
          type="search"
          placeholder="Search, e.g. duty or levy"
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
          }}
          className={`${sel} min-w-0 flex-1 basis-40`}
        />
        <label htmlFor={`${id}-c`} className="sr-only">
          Type
        </label>
        <select
          id={`${id}-c`}
          value={cat}
          onChange={(e) => {
            setCat(e.target.value);
          }}
          className={sel}
        >
          <option value="">All types</option>
          {Object.entries(CAT).map(([k, v]) => (
            <option key={k} value={k}>
              {v}
            </option>
          ))}
        </select>
        <label htmlFor={`${id}-v`} className="sr-only">
          Visibility
        </label>
        <select
          id={`${id}-v`}
          value={vis}
          onChange={(e) => {
            setVis(e.target.value);
          }}
          className={sel}
        >
          <option value="">Any visibility</option>
          {Object.entries(VIS).map(([k, v]) => (
            <option key={k} value={k}>
              {v}
            </option>
          ))}
        </select>
        <label htmlFor={`${id}-s`} className="sr-only">
          Status
        </label>
        <select
          id={`${id}-s`}
          value={status}
          onChange={(e) => {
            setStatus(e.target.value);
          }}
          className={sel}
        >
          <option value="">Any status</option>
          {Object.entries(STATUS).map(([k, v]) => (
            <option key={k} value={k}>
              {v}
            </option>
          ))}
        </select>
      </div>
      <div className="text-muted-foreground mb-2 text-xs" style={mono} aria-live="polite">
        {rows.length} of {data.inventory.length} items
      </div>
      <div className="border-border max-h-[32rem] overflow-auto rounded border">
        <table className="w-full text-left text-[13px]">
          <thead
            className="bg-secondary text-muted-foreground sticky top-0 text-[11px] uppercase"
            style={mono}
          >
            <tr>
              <th className="px-3 py-2">Tax or charge</th>
              <th className="px-3 py-2">Type</th>
              <th className="px-3 py-2">Visibility</th>
              <th className="px-3 py-2">Rate, 2026-27</th>
              <th className="px-3 py-2 text-right">£bn</th>
              <th className="px-3 py-2">Year</th>
              <th className="px-3 py-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.name} className="border-border border-t align-top">
                <td className="px-3 py-2">{r.name}</td>
                <td className="px-3 py-2">{CAT[r.cat] ?? r.cat}</td>
                <td className="px-3 py-2">{VIS[r.vis] ?? r.vis}</td>
                <td className="text-muted-foreground min-w-48 px-3 py-2 text-xs">{r.rate}</td>
                <td className="px-3 py-2 text-right tabular-nums">
                  {r.bn == null ? '' : n1(r.bn)}
                </td>
                <td className="px-3 py-2 whitespace-nowrap">{r.year}</td>
                <td className="px-3 py-2 whitespace-nowrap">{STATUS[r.status] ?? r.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Caption>
        Revenue is the latest published figure for each item, on the basis noted in the sources
        (OBR, HMRC cash or accrued, ONS, or the collecting body). A blank means no figure was found.
      </Caption>
    </Fig>
  );
}

export function UkTaxChart({ kind, period }: { kind: UkTaxChartKind; period?: string }) {
  switch (kind) {
    case 'tiles': {
      const f = (y: string) => data.forecast.find((r) => r.year === y);
      return (
        <Tiles
          items={[
            {
              label: 'Taxes raised, 2025-26',
              value: bn(f('2025-26')?.taxesBn ?? 0),
              note: 'OBR national-accounts measure, 36.0% of GDP',
            },
            {
              label: 'Taxes in 2031-32 (OBR forecast)',
              value: bn(f('2031-32')?.taxesBn ?? 0),
              note: '38.6% of GDP',
            },
            {
              label: 'Average household tax, 2023/24',
              value: '£23,106',
              note: '33.6% of £68,866 gross income (ONS)',
            },
            {
              label: 'Threshold freezes, 2030-31',
              value: '£66.6bn',
              note: 'Extra income tax and NICs compared with indexed thresholds (OBR)',
            },
          ]}
        />
      );
    }
    case 'licence':
      return (
        <Tiles
          items={[
            { label: 'Colour TV licence, 2026-27', value: '£180', note: '£174.50 in 2025-26' },
            {
              label: 'Licence fee revenue, 2025-26',
              value: '£3,879m',
              note: 'From 23.3 million licences in force',
            },
            {
              label: 'Estimated evasion',
              value: '11.93%',
              note: 'About £525m a year; collection cost £190.5m',
            },
            {
              label: 'Convictions in 2025',
              value: '16,489',
              note: '73% of those convicted were women (England and Wales)',
            },
          ]}
        />
      );
    case 'buckets':
      return <Buckets />;
    case 'receipts':
      return <Receipts />;
    case 'gdp':
      return <Gdp />;
    case 'drag':
      return <DragChart />;
    case 'household':
      return <HouseholdBars />;
    case 'quintiles':
      return <Quintiles />;
    case 'petrol':
      return <Petrol />;
    case 'energy':
      return <Energy period={period === 'Oct-Dec 2026' ? 'Oct-Dec 2026' : 'Jan-Mar 2027'} />;
    case 'policy':
      return <Policy />;
    case 'inventory':
      return <Inventory />;
  }
}
