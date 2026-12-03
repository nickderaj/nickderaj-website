"""Fundamental risk model on the Nasdaq-100, following the pipeline in Figure 4.2 of
Paleologo, "Advanced Portfolio Management", ch. 4.3. Writes public/data/risk-model.json.

  data -> characteristics B, returns r -> daily cross-sectional WLS r = B f + e
       -> factor returns f, idio returns e, factor-mimicking portfolios
       -> EWMA factor covariance Omega, EWMA idio vols sigma -> risk model (B, Omega, sigma)

Run:  pip install yfinance pandas numpy scipy && python3 scripts/risk-model.py
"""
import json, pathlib, numpy as np, pandas as pd, yfinance as yf
from scipy.optimize import minimize

OUT = pathlib.Path(__file__).resolve().parent.parent / "public/data/risk-model.json"
SECTORS = {
    "Software": "MSFT ADBE INTU CRWD SNPS CDNS PANW FTNT ADSK WDAY DDOG TEAM ZS MDB APP TTD PLTR CTSH CDW AAPL CSCO",
    "Semis": "NVDA AVGO AMD TXN QCOM ADI MU LRCX KLAC AMAT MRVL NXPI MCHP ON INTC ASML ARM GFS",
    "Comm & Media": "GOOGL META NFLX TMUS CMCSA CHTR EA TTWO WBD",
    "Consumer Disc.": "AMZN TSLA BKNG SBUX ORLY MAR ABNB DASH LULU MELI PDD DLTR ROST",
    "Staples": "PEP COST MDLZ MNST KDP KHC CCEP",
    "Health Care": "AMGN ISRG GILD VRTX REGN AZN IDXX GEHC BIIB DXCM",
    "Industrials & Svcs": "HON ADP CSX CTAS PCAR CPRT PAYX FAST ODFL VRSK CSGP ROP LIN PYPL",
    "Utilities & Energy": "EXC AEP XEL CEG BKR FANG",
}
SECTOR = {t: s for s, v in SECTORS.items() for t in v.split()}
STYLES = ["Beta", "Momentum", "Size"]
HL_F, HL_E, BURN, BETA_W = 90, 60, 120, 120

# ---------------- 0. data ----------------
raw = yf.download(list(SECTOR) + ["QQQ"], period="5y", progress=False, auto_adjust=True)
px, vol = raw["Close"], raw["Volume"]
px = px.dropna(subset=["QQQ"]).ffill()
keep = [t for t in SECTOR if t in px and px[t].notna().mean() > 0.995]
dropped = sorted(set(SECTOR) - set(keep))
px, vol = px[keep + ["QQQ"]].dropna(), vol.reindex(px.index)[keep].ffill()
ret = np.log(px).diff().dropna()
mkt = ret.pop("QQQ"); ret = ret[keep]
T, N = ret.shape; tick = list(ret.columns)
print(f"{ret.index[0].date()} -> {ret.index[-1].date()}: {T} days, {N} stocks (dropped {dropped})")

# ---------------- 1. characteristics -> loadings B ----------------
def zs(x): return (x - x.mean(axis=1).values[:, None]) / x.std(axis=1).values[:, None]
beta = ret.rolling(BETA_W).cov(mkt).div(mkt.rolling(BETA_W).var(), axis=0)
mom = ret.rolling(231).sum().shift(21)                          # 12-1 month momentum
dvol = (px[tick] * vol[tick]).loc[ret.index].rolling(60).mean()  # size proxy: 60d average dollar volume
style = {"Beta": zs(beta), "Momentum": zs(mom), "Size": zs(np.log(dvol))}
secs = list(SECTORS); factors = ["Market"] + secs + STYLES
D = np.array([[1.0 if SECTOR[t] == s else 0.0 for s in secs] for t in tick])
S = len(secs); K = len(factors)
first = max(s.dropna().index[0] for s in style.values())
i0 = ret.index.get_loc(first) + 1                              # first day with lagged characteristics
dates = ret.index[i0:]

def B_at(prev):  # full loadings known at the close of `prev`
    return np.column_stack([np.ones(N), D] + [style[k].loc[prev].values for k in STYLES])

# ---------------- 2. daily cross-sectional WLS with sector constraint ----------------
# weights ~ sqrt(size); sector factors constrained so that weighted sector returns sum to zero,
# which makes "Market" the weighted market return (the standard country/industry identification).
F, E, R2, last = [], [], [], {}
for d in dates:
    p = ret.index.get_loc(d) - 1
    prev = ret.index[p]
    B = B_at(prev); w = np.sqrt(dvol.loc[prev].values); W = w / w.sum()
    c = W @ D                                                  # sector weights
    Tm = np.eye(K)[:, [0] + list(range(1, S)) + list(range(S + 1, K))].copy()   # K x (K-1)
    Tm[S, 1:S] = -c[:-1] / c[-1]                               # f_last_sector = -sum c_s f_s / c_last
    Br = B @ Tm; y = ret.loc[d].values
    G = np.linalg.solve(Br.T @ (W[:, None] * Br), (Br * W[:, None]).T)   # (K-1) x N, f = G y
    P = Tm @ G                                                 # K x N factor-mimicking portfolios
    f = P @ y; e = y - B @ f
    F.append(f); E.append(e)
    R2.append(1 - (W * e**2).sum() / (W * (y - W @ y) ** 2).sum())
    last = dict(P=P, B=B, W=W, date=d)
F = pd.DataFrame(F, index=dates, columns=factors); E = pd.DataFrame(E, index=dates, columns=tick)
R2 = pd.Series(R2, index=dates)

# ---------------- 3. Omega (factor cov) and sigma (idio vol): EWMA, forecast made before each day ----------------
def ewma_cov(X, hl, seed=40):
    lam = 0.5 ** (1 / hl); Sg = np.cov(X[:seed].T); out = []
    for x in X:
        out.append(Sg.copy()); Sg = lam * Sg + (1 - lam) * np.outer(x, x)
    return np.array(out)
Om = ewma_cov(F.values, HL_F)                                  # (T,K,K)
Sg2 = ewma_cov(E.values, HL_E)                                 # full residual-free baseline below
sig2 = np.array([np.diag(s) for s in Sg2])                     # idio variances only (diag)
Sample = ewma_cov(ret.loc[dates].values, HL_F)                 # baseline: EWMA sample covariance of raw returns

Bs = np.array([B_at(ret.index[ret.index.get_loc(d) - 1]) for d in dates])   # (T,N,K)
rv = ret.loc[dates].values
def fm_var(Wt):  # Wt: (P,N) fixed weights -> predicted daily variance, (T,P)
    X = np.einsum("pn,tnk->tpk", Wt, Bs)
    return np.einsum("tpk,tkj,tpj->tp", X, Om, X) + np.einsum("pn,tn->tp", Wt**2, sig2)
def sc_var(Wt): return np.einsum("pn,tnm,pm->tp", Wt, Sample, Wt)
real = lambda Wt: rv @ Wt.T                                    # (T,P) realised daily returns
ann = np.sqrt(252)
test = slice(BURN, None)

# ---------------- 4. validation on random portfolios ----------------
rng = np.random.default_rng(7)
def norm(w): return w / np.abs(w).sum()
ports, kind = [], []
for _ in range(100):  # long-only, 20 random names, equal weight
    w = np.zeros(N); w[rng.choice(N, 20, replace=False)] = 1; ports.append(norm(w)); kind.append("Long-only, 20 names")
for _ in range(100):  # long/short, random Gaussian
    ports.append(norm(rng.normal(size=N))); kind.append("Random long/short")
for _ in range(100):  # sector bets: long one sector, short another
    a, b = rng.choice(S, 2, replace=False); w = D[:, a] / D[:, a].sum() - D[:, b] / D[:, b].sum(); ports.append(norm(w)); kind.append("Sector long/short")
Wp = np.array(ports)
Rp = real(Wp)[test]
def evalm(var):
    pr = np.sqrt(var[test]); z = Rp / pr
    return pr.mean(0) * ann, Rp.std(0) * ann, z.std(0)
pf, rf, bf = evalm(fm_var(Wp)); ps, rs, bs = evalm(sc_var(Wp))
scatter = [dict(kind=k, pred=a, real=b, bias=c, predS=d_, biasS=e_) for k, a, b, c, d_, e_ in zip(kind, pf, rf, bf, ps, bs)]

# equal-weight portfolio: predicted vs 60d realised vol through time
ew = np.ones((1, N)) / N
ew_pred = np.sqrt(fm_var(ew)[:, 0]) * ann
ew_ret = real(ew)[:, 0]
ew_rv = pd.Series(ew_ret, index=dates).rolling(60).std() * ann
ew_bias = (ew_ret[test] / (ew_pred[test] / ann)).std()

# ---------------- 5. min-variance test: where covariance noise bites ----------------
def minvar(Sig, cap=0.05):
    r = minimize(lambda w: w @ Sig @ w, np.ones(N) / N, jac=lambda w: 2 * Sig @ w, method="SLSQP",
                 bounds=[(0, cap)] * N, constraints=[{"type": "eq", "fun": lambda w: w.sum() - 1}], options=dict(maxiter=200))
    return r.x
mv = {"Factor model": [], "Sample covariance": []}
idx = list(range(BURN, len(dates), 21))
for model in mv:
    pr, rl = [], []
    for j in idx:
        d_ = j; e_ = min(j + 21, len(dates))
        Bj = Bs[d_]
        Sig = Bj @ Om[d_] @ Bj.T + np.diag(sig2[d_]) if model == "Factor model" else Sample[d_]
        w = minvar(Sig)
        for t in range(d_, e_):
            Sg_t = (Bs[t] @ Om[t] @ Bs[t].T + np.diag(sig2[t])) if model == "Factor model" else Sample[t]
            pr.append(np.sqrt(w @ Sg_t @ w)); rl.append(rv[t] @ w)
    pr, rl = np.array(pr), np.array(rl)
    mv[model] = dict(pred=pr.mean() * ann, real=rl.std() * ann, bias=(rl / pr).std())
bench = real(ew)[test, 0].std() * ann

# ---------------- 6. outputs for the post ----------------
fs = pd.DataFrame({"ret": F.mean() * 252, "vol": F.std() * ann})
fs["t"] = F.mean() / F.std() * np.sqrt(len(F)); fs["volNow"] = np.sqrt(np.diag(Om[-1])) * ann
group = lambda k: "market" if k == "Market" else ("style" if k in STYLES else "sector")

def decompose(w):
    x = Bs[-1].T @ w; Ox = Om[-1] @ x; tot = x @ Ox + (w**2) @ sig2[-1]
    c = x * Ox / tot; idio = (w**2) @ sig2[-1] / tot
    return dict(vol=float(np.sqrt(tot) * ann), market=float(c[0]), sector=float(c[1:S + 1].sum()),
                style=float(c[S + 1:].sum()), idio=float(idio), byFactor={k: float(v) for k, v in zip(factors, c)})
mo = style["Momentum"].iloc[-1].values
top, bot = np.argsort(-mo)[:20], np.argsort(mo)[:20]
wm = np.zeros(N); wm[top] = 1 / 20; wm[bot] = -1 / 20
wc = np.sqrt(dvol.iloc[-1].values); wc = wc / wc.sum()
dec = {"Equal-weight index (QQQE-like)": decompose(ew[0]), "Size-weighted index": decompose(wc),
       "Long top-20 / short bottom-20 momentum": decompose(wm),
       "Semis only (equal weight)": decompose(D[:, 1] / D[:, 1].sum())}

P = last["P"]; fmp = {}
for k in ["Market", "Momentum", "Semis"]:
    row = P[factors.index(k)]; o = np.argsort(row)
    fmp[k] = dict(long=[(tick[i], float(row[i])) for i in o[::-1][:5]], short=[(tick[i], float(row[i])) for i in o[:5]],
                  gross=float(np.abs(row).sum()), net=float(row.sum()))
wk = F.cumsum().iloc[::5]
idv = pd.Series(np.sqrt(sig2[-1] * 252), index=tick).sort_values()

out = dict(
    meta=dict(start=str(ret.index[0].date()), end=str(ret.index[-1].date()), days=T, stocks=N, dropped=dropped,
              factors=K, sectors=S, testDays=len(dates) - BURN, hlF=HL_F, hlE=HL_E, burn=BURN,
              r2Mean=float(R2.mean()), r2Median=float(R2.median()), universe=tick, sectorOf=SECTOR),
    factors=[dict(name=k, group=group(k), ret=float(fs.loc[k, "ret"]), vol=float(fs.loc[k, "vol"]),
                  t=float(fs.loc[k, "t"]), volNow=float(fs.loc[k, "volNow"])) for k in factors],
    cum=dict(dates=[str(d.date()) for d in wk.index], series={k: [round(float(v), 4) for v in wk[k]] for k in factors}),
    r2=dict(dates=[str(d.date()) for d in R2.rolling(21).mean().iloc[::10].dropna().index],
            v=[round(float(v), 3) for v in R2.rolling(21).mean().iloc[::10].dropna()]),
    ew=dict(dates=[str(d.date()) for d in dates[BURN::5]], pred=[round(float(v), 4) for v in ew_pred[BURN::5]],
            real=[None if np.isnan(v) else round(float(v), 4) for v in ew_rv.iloc[BURN::5]], bias=float(ew_bias),
            predMean=float(ew_pred[test].mean()), realVol=float(ew_ret[test].std() * ann)),
    scatter=scatter, minvar=dict(models=mv, bench=float(bench)), decomp=dec, fmp=fmp,
    idio=dict(low=[(k, float(v)) for k, v in idv.head(5).items()], high=[(k, float(v)) for k, v in idv.tail(5).items()]),
)
OUT.write_text(json.dumps(out, separators=(",", ":")))
pd.set_option("display.width", 200, "display.float_format", "{:.3f}".format)
print(fs); print("R2 mean", R2.mean())
sc = pd.DataFrame(scatter); sc["rf"] = sc.real
print(sc.groupby("kind").agg(bias=("bias", "median"), biasS=("biasS", "median"), pred=("pred", "mean"), real=("real", "mean")))
print("within 0.9-1.1:", ((sc.bias > .9) & (sc.bias < 1.1)).mean(), ((sc.biasS > .9) & (sc.biasS < 1.1)).mean())
print("EW bias", ew_bias, "pred", ew_pred[test].mean(), "real", ew_ret[test].std() * ann)
print("minvar", mv, "EW bench vol", bench)
for k, v in dec.items(): print(k, {a: round(b, 3) for a, b in v.items() if a != "byFactor"})
print(json.dumps(fmp["Momentum"])[:400]); print(OUT.stat().st_size / 1e3, "kB")
