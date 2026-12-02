---
title: 'How many commodity markets does diversification really need?'
date: '2026-12-01'
description: 'A commodity version of the Robeco "twenty stocks are not enough" paper: total volatility, tracking error, sector balance and long/short information ratios for 76 real futures, extended by simulation to 300 markets.'
tags: ['commodities', 'diversification', 'portfolio construction']
---

In November 2026 Blitz, Hanauer and Lohre at Robeco published _(I Can't Get No) Diversification: Why Twenty Stocks Are Not Enough_ ([SSRN 7771338](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7771338)). Their argument has three parts that matter here. A fourth, on long-only low-volatility portfolios, is not tested below.

- Total volatility flattens after a few dozen stocks, which is where the "20 to 30 stocks" rule comes from. But total volatility mixes risk that cannot be diversified away with risk that can. Measured as tracking error against the market portfolio, risk keeps falling: about 4% at 100 stocks and still about 2% at 300, against a total volatility near 15%.
- The same holds for long/short factor portfolios. Volatility keeps falling out to hundreds of stocks per leg, but each extra stock sits further down the ranking and dilutes the signal. For their multi-factor portfolio the information ratio rises to roughly 100 names per leg and is flat beyond that.
- Portfolio construction matters as much as the count. Neutralising the factor scores by region and sector reached the same tracking error with about one fifth of the stocks.

This post runs similar tests on commodities, where baskets are often built from a few liquid front-curve contracts and some sectors, such as precious metals, move closely together. It extends [How alternative commodities move together and apart](/blog/04-alternative-commodities-correlations), and the universe now includes Chinese onshore markets such as bitumen, rubber, rebar, eggs and PVC, plus Western dairy, coal and ethanol. Some of these have stale prices (ethanol returns zero in 34% of weeks) and may not be tradable at size.

<diversification-chart kind="tiles"></diversification-chart>

## Data and method

**Real data.** Every commodity future with free weekly history from April 2015 to July 2024: 76 markets, 485 weeks. Thin markets have gaps that are forward-filled (China blockboard is missing 48% of weeks). Thirty-six are Western futures (Yahoo Finance) and 40 are Chinese onshore main contracts (Sina Finance), in seven sectors: energy (10 markets), precious metals (6), industrial metals (17), grains and oilseeds (18), softs and fibres (10), livestock and dairy (9) and chemicals (6). Ten series with shorter or discontinued histories were left out, and the free Chinese feed ends in July 2024. Series are front-month continuous futures in price terms, with no carry, roll yield or costs. The average market has an annualised volatility of 29.6% (27.1% for the median market, because a few glitchy series pull the mean up).

**Simulation beyond 76.** Free data does not contain 150 to 300 commodity markets. To reach that scale, the real universe is extended to 300 with 224 simulated markets. Each simulated market copies the common-factor and sector loadings of a randomly chosen real market and gets its own residual risk, taken from real residual history shifted in time so that it is uncorrelated with every other market. The average pairwise correlation stays at 0.12. Everything beyond 76 markets in this post is simulation, and each chart says so.

**Tests**, modelled on the paper's exhibits but not identical: total volatility and tracking error as the number of markets N grows (using random baskets rather than the paper's N largest cap-weighted stocks), sector-balanced against random selection, and long/short portfolios with N markets per leg.

<callout variant="note" title="Tracking error">The volatility of the difference between a basket and the equal-risk basket of the whole universe. Each market is scaled to the same volatility, so every market has the same risk weight. In the paper the long-only baskets are cap-weighted and measured against the cap-weighted market portfolio, while its long/short legs are equally weighted. Commodities have no market cap, so this post uses equal-risk weights against the whole universe.</callout>

<callout variant="note" title="Effective independent bets">A count of how many separate sources of risk a group of markets has, taken from the eigenvalues of the correlation matrix (the exponential of their entropy). Independent markets give a count equal to the number of markets. Identical markets give 1.</callout>

<callout variant="warning" title="Two limits on the comparison with equities">Tracking error is measured against the universe itself, so it must reach zero when the basket is the whole universe. Compare the shape of the curves, not the point where they hit zero. And carry, which needs the futures curve, is not in this data. The signals tested below are price-based.</callout>

## Total volatility flattens, tracking error does not

<diversification-chart kind="realrisk"></diversification-chart>

A single market has 29.6% volatility. An equal-risk basket of 5 random markets has 16.0%, 20 markets 12.0% and 40 markets 11.2%, against 10.8% for all 76. Basket volatility is within 10% of its final level by 25 markets. That is close to the 20-stock rule for equities.

Tracking error against the 76-market basket falls much further: 12.0% with 5 markets, 5.3% with 20, 3.0% with 40, 2.3% with 50 and 1.6% with 60, and zero at 76 by construction, because the benchmark is the basket of all 76. Expressed as a share of one market's volatility, it needs about 20 random markets to get below 20% and about 40 to 50 to get below 10%.

## Extending to 300 markets

<diversification-chart kind="extrisk"></diversification-chart>

In the extended universe, basket volatility is 12.0% at 20 markets and 11.1% at 50, and it ends at 10.4% with all 300. Tracking error against the 300-market basket is 5.9% at 20 markets, 3.6% at 50, 2.3% at 100, 1.6% at 150 and 1.1% at 200. It is still falling at every point, while volatility moved by under a percentage point between 50 and 300 markets. In the paper's equity result, volatility of about 15% sits alongside tracking error of about 4% at 100 stocks. Here, 100 of 300 commodity markets give volatility of 10.7% and tracking error of 2.3%. That 100 is a third of this universe but under a tenth of the paper's.

Tracking error here is measured against the 300-market basket, so it reaches zero only at 300. A 76-market basket on this chart is a random draw from all 300, with a tracking error of 2.8%, not the 76 real markets that were the benchmark in the chart above.

## How clustered are commodities?

<diversification-chart kind="heat"></diversification-chart>

The average pairwise correlation among the 76 real markets is 0.12. It is far higher inside some sectors: 0.56 among precious metals (6 markets), 0.45 among chemicals, 0.29 among industrial metals and 0.28 among energy. It is 0.06 among the softs. The 40 Chinese markets average 0.18 and the 36 Western markets 0.11.

<diversification-chart kind="bets"></diversification-chart>

The 76 markets are worth 41.3 effective independent bets, 54% of their count. The Western futures give 23.7 bets from 36 markets (66%) and the Chinese futures 22.8 from 40 (57%). Six precious metals contracts give only 3.1 bets, six chemicals 3.9, and ten softs 9.4.

<diversification-chart kind="betscurve"></diversification-chart>

The curve bends away from the dashed line of independent markets: 20 random markets give 15.6 bets, 40 give 26.4, and all 76 give 41.3.

## Is 41 really 41?

The count of effective bets is a statistical object: it comes from in-sample correlations, not from knowing what drives each market. Four checks show how far it can be trusted.

- **Estimation noise pulls the count down a little.** Independent series of the same shape measure about 70 effective bets, not 76, so the 41 is probably biased down by around 8%. A block bootstrap puts it at roughly 36 to 41.
- **Most markets are positively correlated through a common factor.** Of the pairs from different supply chains (24 chains grouped by hand, see below), 87% are positively correlated. 48% are statistically significant against 5% expected by chance, but when one factor explains this much of the variance nearly any pair passes that test, and some of the pairs are close substitutes, such as silver and platinum or corn and wheat. The common factor, the first principal component, explains 16.6% of variance and loads positively on 75 of the 76 markets, most heavily on base metals, steel and some chemicals. For example, China palm oil and US natural gas (a stand-in for power) correlate at 0.10 with a standard error of 0.045: detectable, but about 1% of variance. Removing the common factor leaves 22.5% of the cross-chain correlation.
- **Stale prices make individual markets look independent.** Ten markets have a zero return in more than 8% of weeks (China blockboard 53%, ethanol 34%, China wire rod 29%). The more stale a market, the less it correlates with the others (−0.27). Dropping those ten leaves 35.2 effective bets from 66 markets, which is the same 53% to 54% share of independent bets, so removing them does not change how independent the rest look. Other series have glitches: China fibreboard has a single 279% weekly log move in December 2019 that makes it look unrelated to everything, and China rubber has weekly jumps that look like contract rolls.
- **Fundamental chains give a lower count.** Grouping the 76 markets into 24 supply chains (crude and products, China ferrous, base metals, oilseeds and vegetable oils, dairy and so on) gives an average correlation of 0.39 inside a chain and 0.10 across chains. The effective bets in the chains' average returns number 19.8. The grouping is my judgement.

Clustering is also heavier when the market moves. In the 20% of weeks with the largest absolute basket moves the count is 22.3, but 97 weeks of data give a lower count than 485 weeks: random weeks of the same size give about 32. Selecting weeks by the size of the common move also changes correlations mechanically, so this is not clean evidence of a crisis effect. The worst 20% of weeks give 34, close to the 32 from random weeks.

So the 76 markets are worth roughly 20 to 40 independent bets, with the statistical count (41) at the top of that range. The lower figure comes from grouping by supply chain, a count capped at 24 by construction.

Tom Babbedge of Gresham Quant [mentioned on a podcast](https://www.toptradersunplugged.com/podcast/the-hidden-edge-in-markets-no-one-is-trading-ft-tom-babbedge/) the quant-industry view that more markets means more diversification: "If you've got 100 markets, you should trade 200." He pushed back on it: "incrementally adding one market to your 301st market really makes no difference for diversification", because a marginal market that gets a very small allocation adds little. His own program trades "in the order of 150 markets", and he said it dropped 44 markets and added 31 in 2025. He also said that trading commodities on their own "maybe won't give you a very diversified portfolio" unless the manager limits capacity ("unless you marry it to a capacity discipline"), and argued that there is "as much, I would argue, even more diversification within the commodity space" than in the wider universe. He said financialised markets such as FX indices and fixed income tend to collapse into one bet in macro shocks, which less financialised commodities sidestep.

This post tests commodity markets only, so it cannot say whether commodities diversify better than financial markets. It does not model his capacity point either, and its tracking-error results show gains continuing out to hundreds of equal-risk markets, so the two views are related but not the same.

## Does sector balance help?

<diversification-chart kind="strat"></diversification-chart>

Choosing markets in proportion to the sector mix lowers tracking error at nearly every size, but only modestly: at 20 markets 5.0% against 5.3% for a random draw, and at 40 markets 2.8% against 3.0%. At 15 markets the tracking error is 20.2% of one market's volatility for a stratified basket and 21.6% for a random one. The paper's much larger gain comes from neutralising factor scores by region and sector before a long/short sort (about one fifth of the stocks for the same tracking error), which is a different test from choosing a basket in proportion to sector weights. The long/short sections below test the closer analogue.

## Long/short portfolios on real data

<diversification-chart kind="sigreal"></diversification-chart>

These are long/short books on the 76 real markets, long the top N and short the bottom N by score, with a sector-neutral sort (scores ranked within each sector) and a non-neutral sort (ranked across the whole universe). The signals are 12–1 month momentum, 1-month reversal and 52-week volatility (long the lowest), plus an equal blend of the three. The sample is 429 weeks, from May 2016 to July 2024 (the first year is used to build the signals). Momentum is ranked on raw returns, which favours high-volatility markets; ranking on volatility-scaled returns is less negative (−0.42 with one market per leg and −0.69 with 38 for the neutral sort, −0.12 and −0.08 for the non-neutral sort) but still not positive.

- **Momentum** is negative in this sample: the neutral book has an information ratio of −0.96 with one market per leg and −0.80 with 38. The 90% interval stays below zero at every size.
- **Reversal** is positive and rises with N: 0.77 with one market per leg, 0.92 with 10 and 1.13 with 38. Treat this one with care. Front-month series include stale prices, daily limit moves and roll gaps, which create negative autocorrelation that a trader may not be able to capture.
- **Low volatility** has an information ratio of 0.69 with one market per leg, dips to 0.29 at 3 and returns to 0.70 at 38, with an interval that includes zero from 2 to 20 markets per leg and only just excludes it from 25 up.
- **The multi-factor blend** peaks at 0.68 with 15 per leg and falls to 0.35 at 38. Its interval includes zero at every size.

The picture is noisy, because 429 weeks of data cannot separate information ratios of this size. Two things are clearer than the information ratios:

<diversification-chart kind="lsvol"></diversification-chart>

Volatility of the multi-factor book keeps falling as markets are added, from 39% with one per leg to 7.1% with 38 for the neutral sort. The sector-neutral sort has lower volatility at every size: 13.4% against 16.2% with 10 per leg. Matching the neutral book's 10-per-leg volatility takes a non-neutral book about 17 per leg. The real non-neutral books are not uniformly worse on information ratio, though: the non-neutral low-volatility book reaches 0.95 with 15 per leg against 0.64 for the neutral one.

## What a fixed-strength signal would do in 300 markets

Real signals here are weak or negative, and 76 markets is too small to see the effect on the information ratio at the scale the paper reports. The simulation below uses the extended universe of 300 markets and a synthetic signal with a weekly information coefficient of 0.01, plus a sector component that explains 28% of the score's variance, the share measured for real commodity momentum (random sector labels would give about 8%). It is a simulation: the signal strength is an assumption.

<diversification-chart kind="simte"></diversification-chart>

For the sector-neutral book, volatility falls from 39.6% with one market per leg to 8.5% at 20, 3.7% at 100 and 3.1% at 150, while the average return falls from 11.6% to 7.3% at 20, 4.0% at 100 and 2.9% at 150. From 1 to 20 markets per leg, volatility falls by 79% and the average return by 37%. From 100 to 150, volatility falls by 16% and return by 28%, so the trade-off turns against adding names. The non-neutral sort carries more volatility at every size, if only slightly at one market per leg (39.9% against 39.6%): 11.5% against 8.5% at 20 per leg, and it takes about 50 per leg to reach what the neutral sort gets at 20, more than twice as many.

<diversification-chart kind="simir"></diversification-chart>

The neutral information ratio rises from 0.29 with one market per leg to 0.86 at 20 and 1.06 at 50, is roughly flat from 50 to 100 per leg (1.06 to 1.10, with overlapping intervals), and is 0.95 at 150, when each leg is half the universe. The non-neutral sort plateaus lower and earlier, at about 0.7 from 20 per leg. In the paper the multi-factor ratio levels off from about 100 stocks per leg, around 7% of its 1,500-stock universe. Here the neutral plateau starts at about a sixth of the universe. Where it starts depends on the assumed signal, so it is a feature of the simulation, not a commodity result. The simulated curves also move by about 0.1 between runs with different random seeds, so small differences, such as whether the curve dips at 150, should not be read into.

The neutral sort's advantage in the simulation is built in. The sector component of the score is noise by assumption, and ranking within sectors removes it. On real data the non-neutral books are mixed, as above.

## Limits

- Beyond 76 markets the data is simulated. The simulated markets share the real factors and have no residual correlation with each other, which removes near-duplicates such as WTI and Brent, or COMEX and Shanghai copper, and probably flatters the tracking-error curve. The simulated universe still has fewer effective bets per market than the real one, because its markets share the same factors.
- Tracking error is measured against the universe itself, so the curves must reach zero at the full universe. The paper has the same feature, with a 1,500-stock universe and baskets up to 500.
- The real signals use front-month price series with roll gaps, and no carry. Results for reversal and low volatility may reflect data quirks rather than a tradable edge.
- The Chinese feed ends on 19 July 2024. Prices are main-contract closes, and no transaction costs, margin or liquidity limits are applied. Many of the alternative markets may not be tradable at the size that makes them diversifying.
- The real sample is 485 weeks, against 40 years of monthly data in the paper. The simulation's intervals only reflect signal draws on the same real return history, not sampling error in the returns themselves.
- Front-month series contain roll jumps, stale prices and a few glitches (China fibreboard, rubber). These lower measured correlations and make some markets look more independent. The Chinese and US contracts also close at different times, which biases their weekly correlations down.
- Baskets are weighted by full-sample volatility, which is not implementable in real time, and each basket is part of the benchmark it is measured against, which understates tracking error somewhat at large N.
- The real sector-neutral sort ranks within each sector, which leaves small sectors somewhat under-represented among the extremes.

## Conclusion

The risk-side argument of the Robeco paper carries over to commodities. Total volatility flattens after about 25 markets, but tracking error against the whole universe keeps falling out to hundreds of markets. In a long/short book, volatility keeps falling while the average return dilutes, a sector-neutral sort has lower volatility on real data and a higher information ratio in the simulation, though there the advantage is built in because the sector component of the score is noise by assumption. For an assumed signal strength the simulated information ratio plateaus from about 50 markets per leg. The logic is the same as for equities.

The canvas is smaller. The paper draws on 1,500 stocks. I could find 76 free commodity futures with continuous history, so breadth is capped by the markets that exist and can be traded, not only by diminishing returns. Commodities also have no natural market portfolio to measure diversification against, and the count of independent bets depends on the definition: 41 statistically (35 from the 66 markets left once stale ones are dropped, the same share) and about 20 across 24 hand-grouped supply chains (a count capped at 24 by construction). In the weeks with the biggest moves the count is 22, against about 32 for random weeks of the same size. Seventy-six markets are worth roughly 20 to 40 independent bets, with the statistical count at the top of that range.

What this post cannot conclude is the return side. Price-based signals on the real data are noisy or negative, and carry, the signal that prompted the study, needs futures-curve data I do not have. The shape of the information-ratio curve comes from a simulation with an assumed signal strength. Whether alternative commodity markets add return, and not only lower risk, is an open question.

The limits that matter most:

- Everything beyond 76 markets is simulated, and the simulated markets have no residual correlation with each other, which probably flatters the tracking-error curve.
- Tracking error is measured against the universe itself, so it must reach zero at the full universe. Compare the shapes of the curves, not where they end.
- The series are front-month prices with roll gaps and some glitches, no carry and no costs. The Chinese feed ends in July 2024, and stale prices in thin markets can look like independence.
- The sample is 485 weeks, and the information-ratio intervals are wide.
- The supply-chain grouping is a judgement, and the bets count depends on correlation estimates that are themselves noisy.
- Many alternative markets may not be tradable at the size that makes them diversifying, so the diversification may not be capturable.

The test that would settle it is the same exercise on first and second contract prices for a few hundred markets, which would give real carry and a real information-ratio curve.

