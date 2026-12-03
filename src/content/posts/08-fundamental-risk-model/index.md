---
title: 'Building a fundamental risk model, the Paleologo way'
date: '2026-12-03'
description: 'A toy factor risk model for 93 Nasdaq-100 stocks, built step by step from the pipeline in Paleologo’s Advanced Portfolio Management: characteristics, a daily cross-sectional regression, factor and idiosyncratic returns, and EWMA covariance estimates, then tested out of sample.'
tags: ['risk models', 'factor models', 'portfolio construction', 'equities']
---

Chapter 4.3 of Giuseppe Paleologo's _Advanced Portfolio Management_ describes how a fundamental (characteristic-based) risk model is built, and Figure 4.2 summarises it in one diagram. This post builds that diagram for real on a small universe, to see how the pieces fit together and whether the result forecasts risk.

It is a teaching build, not a production model and not a trading strategy. The choices are mine, the data is free, and the universe is small. Where a result disagrees with the textbook story, I say so.

<table-of-contents>
  <li><a href="#the-pipeline">The pipeline</a></li>
  <li><a href="#data-and-universe">Data and universe</a></li>
  <li><a href="#step-1-characteristics-become-a-loadings-matrix">Step 1: characteristics become a loadings matrix</a></li>
  <li><a href="#step-2-a-regression-every-day">Step 2: a regression every day</a></li>
  <li><a href="#step-3-from-return-histories-to-risk">Step 3: from return histories to risk</a></li>
  <li><a href="#does-it-forecast-risk">Does it forecast risk?</a></li>
  <li><a href="#where-the-factor-model-does-not-win">Where the factor model does not win</a></li>
  <li><a href="#what-the-model-is-for">What the model is for</a></li>
  <li><a href="#limits">Limits</a></li>
  <li><a href="#reproduce-it">Reproduce it</a></li>
</table-of-contents>

## The pipeline

<risk-chart kind="pipeline"></risk-chart>

The book's idea is that every stock return is a sum of effects. A large shock hits everything (the market), a few smaller ones hit groups of stocks (sectors, styles such as momentum), and a last part belongs to one stock only. Writing this down for $n$ stocks and $k$ factors on one day gives

$$
r = B f + \epsilon
$$

where $r$ is the vector of stock returns, $B$ is the $n \times k$ loadings matrix built from stock characteristics, $f$ is the vector of factor returns and $\epsilon$ is the vector of idiosyncratic (residual) returns. The risk model is then three objects: $B$, the covariance matrix $\Omega$ of the factor returns, and the idiosyncratic volatilities $\sigma$. A covariance matrix for all stocks follows from them:

$$
\Sigma = B\,\Omega\,B^\top + \mathrm{diag}(\sigma^2)
$$

With 93 stocks, $\Sigma$ would have 4,371 distinct entries to estimate. The factor model replaces them with 78 distinct entries in $\Omega$ (12 variances and 66 covariances), plus 93 idiosyncratic variances.

## Data and universe

The universe is the Nasdaq-100 (the index behind QQQ). I assembled a list of 98 of its tickers by hand, from memory, so it may not match the current membership exactly. Of those, 93 have a full price history over the 5 years from December 2021 to December 2026, so 93 stocks is the count, not 100. ARM, CEG, EA, GEHC and WBD were dropped for short or incomplete histories. The list is a set of survivors by construction, since a current membership is applied to the past, which makes the stocks look a little more stable than a real point-in-time universe would be.

Prices are daily adjusted closes from Yahoo Finance, and returns are log returns, 1,254 days in all. The first year is used to build characteristics and a further 120 days to warm up the volatility estimates, leaving **882 out-of-sample days**, from roughly mid-2023 to December 2026. Every number in the tests below is out of sample in the sense that the forecast for a day only uses data from before that day.

The free data has no fundamentals, so two characteristics are approximations. Sectors are assigned by hand into 8 groups (software, semiconductors, communications and media, consumer discretionary, staples, health care, industrials and services, utilities and energy). Size is proxied by the 60-day average dollar volume, not by market capitalisation.

## Step 1: characteristics become a loadings matrix

Each day, before the market opens, every stock gets a number for each characteristic. These are the columns of $B$:

- **Market**: a column of ones, so every stock has a loading of 1.
- **Sectors**: 8 dummy columns, with a 1 where the stock is in that sector.
- **Beta**: the stock's 120-day regression slope on QQQ returns.
- **Momentum**: the return from 12 months ago to 1 month ago (skipping the last month).
- **Size**: the log of the dollar-volume proxy.

The three style characteristics are standardised across stocks each day so that their average is zero and their standard deviation is one, as the book describes. All characteristics are lagged: the loadings used to explain day $t$'s returns are those known at the close of day $t-1$. That gives $k = 12$ factors: market, 8 sectors and 3 styles.

## Step 2: a regression every day

Each day, the stock returns are regressed on the lagged loadings across the 93 stocks. The coefficients are that day's factor returns. The residuals are that day's idiosyncratic returns. It is a cross-sectional regression: one observation per stock, rather than one time series per stock.

Two details matter. The regression is weighted, with weights proportional to the square root of the size proxy, so that large stocks count more than small ones. And the market column and the 8 sector columns are perfectly collinear, since the sector dummies sum to the market column. The standard fix, which I use, is a constraint that the weighted sum of the sector factor returns is zero. This makes the market factor return the weighted average stock return, and makes the sector factor returns relative to it.

On average the loadings explain 39% of each day's weighted cross-sectional variation in returns (median 36%). The rest is idiosyncratic or comes from sources the model does not capture.

<risk-chart kind="factors"></risk-chart>

Accumulating the daily factor returns gives the panels above. Annualised factor volatility is 18% for the market, 20% for semiconductors, 20% for utilities and energy (6 stocks), and between 12% and 17% for the other sectors. Among the styles, beta has 15.5%, momentum 9.5% and size 6.2%. Only the market, momentum and consumer discretionary factors have t-statistics above 1 in absolute value (1.4, 1.7 and −1.1), and none is significant at the usual 5% level, which is typical for 3.5 years of data.

The regression also produces one portfolio per factor, the factor-mimicking portfolio (FMP). Its weights are the row of $(B^\top W B)^{-1} B^\top W$ (with the sector constraint built in) for that factor, and its return is that factor's return by construction. It has exposure of 1 to its own factor and 0 to every other one. For momentum on the last day, the largest positions are long Micron (10.5%), Apple (3.4%) and CrowdStrike (3.0%), and short Nvidia (−5.0%), AppLovin (−4.9%) and Tesla (−4.7%). The portfolio has zero net exposure and gross exposure of 91%. It is not the "buy the winners" list that the word momentum suggests, because the regression has also removed the market, beta and sector tilts. FMPs are used for performance attribution and hedging, which is why the book spends time on them.

## Step 3: from return histories to risk

The third step takes the time series of factor returns and idiosyncratic returns and estimates the risk parameters. I use exponentially weighted moving averages (EWMA), which weight recent days more. The factor covariance matrix $\Omega$ has a half-life of 90 days, and each stock's idiosyncratic variance has a half-life of 60 days. These were set before looking at the tests and not tuned.

| Factor             | Volatility, full period | Volatility forecast, last day |
| ------------------ | ----------------------: | ----------------------------: |
| Market             |                   18.4% |                         19.3% |
| Software           |                   13.0% |                         18.6% |
| Semis              |                   19.6% |                         22.4% |
| Comm & Media       |                   15.0% |                         19.6% |
| Consumer Disc.     |                   12.6% |                         13.9% |
| Staples            |                   16.5% |                         18.9% |
| Health Care        |                   16.0% |                         19.7% |
| Industrials & Svcs |                   12.0% |                         13.1% |
| Utilities & Energy |                   20.2% |                         23.1% |
| Beta               |                   15.5% |                         21.4% |
| Momentum           |                    9.5% |                         11.3% |
| Size               |                    6.2% |                          7.1% |

On the last day of the sample, every factor's forecast volatility is above its full-period average. Beta is the largest jump, from 15.5% to 21.4%. This is the EWMA at work: the model reads recent volatility as a better guide to tomorrow than the 5-year average.

The idiosyncratic volatilities are the other half. The lowest on the last day belong to Pepsi (12%), Mondelez (14%), American Electric Power (14%), Costco (15%) and Xcel (16%). The highest are AppLovin (70%), MongoDB (64%), Zscaler (59%), Atlassian (56%) and The Trade Desk (56%).

## Does it forecast risk?

The test is the one in the book's spirit: take a portfolio, use the model to forecast its volatility each day from the data before that day, then compare with what the portfolio really did. The summary statistic is the **bias statistic**: the standard deviation of the portfolio's daily return divided by the model's forecast volatility for that day. If the forecasts are right on average, it is 1.0. Over 882 days the sampling error on it is about 0.024.

<risk-chart kind="forecast"></risk-chart>

For an equal-weight portfolio of all 93 stocks, the model's average forecast is 17.9% a year and the realised volatility is 17.3%, a bias statistic of 0.97. The chart above shows the forecast against the realised 60-day volatility through the sample. The model is slow at the extremes, which is what a 90-day half-life implies. After the April 2025 sell-off the forecast rose from 17% to about 25%, while the 60-day realised volatility peaked at 36% in mid-May. By late July the forecast was still 22% when realised volatility was back to 14%. (The 60-day realised line is itself a trailing window, so it lags the daily moves too.)

One portfolio proves little, so the next test uses 300 random portfolios: 100 long-only with 20 random stocks, 100 random long/short portfolios, and 100 "sector bets" that are long one sector and short another. I compare the factor model with a baseline that needs no factors: the EWMA sample covariance matrix of the 93 stocks' own returns, with the same 90-day half-life.

<risk-chart kind="scatter"></risk-chart>

| Portfolios (100 each) | Factor model: median bias | Within ±10% | EWMA sample covariance: median bias | Within ±10% |
| --------------------- | ------------------------: | ----------: | ----------------------------------: | ----------: |
| Long-only, 20 names   |                      0.97 |        100% |                                1.00 |        100% |
| Random long/short     |                      0.99 |         95% |                                1.05 |         96% |
| Sector long/short     |                      0.89 |         49% |                                1.05 |         80% |

The factor model is well calibrated for portfolios that mostly carry market risk or random bets: the points sit on the diagonal. It is worse on sector long/short portfolios, where its daily forecasts are too high relative to the returns that follow (median bias 0.89, and only 49% of portfolios within 10%), even though its average level is only 4% above realised. The sample covariance matrix has the better bias statistic there, but it understates average volatility by 9% for those portfolios and by 6% for the random long/short ones, where the factor model is within about 1% to 4% of realised. So neither is clearly better: they miss in different directions.

## Where the factor model does not win

The usual argument for a factor model is that a sample covariance matrix is noisy, and an optimiser seeks out the noise. So the harder test is a portfolio built to exploit the covariance matrix: the long-only minimum-variance portfolio, with a 5% cap per stock, rebalanced every 21 trading days using each model's own forecast.

| Model                 | Predicted volatility | Realised volatility | Bias statistic |
| --------------------- | -------------------: | ------------------: | -------------: |
| Factor model          |                14.1% |               13.6% |           0.97 |
| EWMA sample covariance |               12.1% |               12.5% |           1.04 |
| Equal-weight index    |                    – |               17.3% |              – |

Both models find a portfolio with much lower volatility than the equal-weight index (17.3%). But the sample covariance matrix finds a better one, with 12.5% realised against 13.6%, and its forecast is only about 4% too low. Here the simple baseline wins.

I do not think this means factor models are not worth building, but this build does not show their advantage. Two likely reasons, which I did not test: 93 stocks against roughly 130 effective days of EWMA data is not the regime where a sample covariance matrix breaks down (that is when the stock count is much bigger than the history), and my factor model is crude, with hand-made sectors and no fundamentals such as value or leverage. It also ignores correlation between residuals, which the 39% average $R^2$ suggests is substantial. Correlation between the residuals of two stocks in the same industry is something a sample covariance matrix captures and this model sets to zero.

## What the model is for

A factor model's main use is to explain risk, not to beat a sample covariance matrix at forecasting it. For a portfolio with weights $w$, the factor exposures are $x = B^\top w$, and the variance splits into a factor part $x^\top \Omega x$ and an idiosyncratic part $\sum_i w_i^2 \sigma_i^2$. Each factor's contribution to variance is $x_k (\Omega x)_k$. That gives a risk decomposition for any portfolio, on the last day of the sample:

| Portfolio                                | Volatility | Market | Sectors | Styles | Idiosyncratic |
| ---------------------------------------- | ---------: | -----: | ------: | -----: | ------------: |
| Equal-weight index                       |      18.2% |   102% |     −6% |     0% |            4% |
| Index weighted by √dollar volume         |      25.6% |    68% |      0% |    29% |            3% |
| Long top-20 / short bottom-20 momentum   |      45.4% |     0% |     15% |    78% |            7% |
| Semiconductors only (equal weight)       |      54.8% |    26% |     19% |    53% |            3% |

Shares are percentages of each portfolio's forecast variance and add to 100%. A negative share means that group of factors hedges the others. Three things stand out.

- **The equal-weight index is almost all market risk** (102% of variance), by construction. Its style exposures are zero because the styles are standardised to average zero across the stocks, and equal weights are the average.
- **Weighting by size tilts the index toward high beta.** The index weighted by the square root of dollar volume has 29% of its variance from styles, almost all from beta (27%), and is more volatile than the equal-weight one, at 25.6% against 18.2%.
- **The momentum long/short book is not a pure momentum bet.** It has zero market risk, but 39% of its variance comes from beta and 39% from momentum, so it carries a net beta exposure. To get a pure momentum exposure, you would hold the factor-mimicking portfolio, or hedge the beta explicitly with the loadings in $B$.

The semiconductor-only portfolio is a check of the forecast: its 54.8% volatility forecast compares with 63% realised over the last 60 days and 51% over the last 252 days, for the same 17 stocks.

## Limits

- **The universe is small and survivor-biased.** It is 93 current Nasdaq-100 stocks, applied to the past, and it is mostly large-cap growth. The Nasdaq-100 is also concentrated in technology, so sector factors are thin: the utilities and energy factor is estimated from 6 stocks, and the 8 sector buckets are my own judgement.
- **Two characteristics are approximations.** Size is dollar volume, not market capitalisation, and there is no value, leverage, growth or dividend-yield characteristic. A production model has dozens of factors built from fundamentals.
- **The estimators are simple.** The book discusses more careful treatments of the factor covariance matrix (for example, adjustments for serial correlation and shrinkage) and of idiosyncratic volatility. I use plain EWMAs, with half-lives of 90 and 60 days chosen in advance.
- **The tests have limited power.** 882 days and 300 portfolios that overlap in the same 93 stocks give a rough picture. The ±10% band around a bias statistic of 1 is about four standard errors on each side for any single portfolio, which is a loose test.
- **Nothing here is a trading result.** There are no costs, no point-in-time constituents and no returns forecast. The long-only minimum-variance portfolio is a risk test, not a strategy.
- **I did not check the factor model against any commercial model.** The comparison is only with an EWMA sample covariance matrix built from the same data.

## Reproduce it

The whole model is one Python script, `scripts/risk-model.py` in this site's repository, which downloads prices with `yfinance` and writes the JSON file the charts on this page read.

```bash
pip install yfinance pandas numpy scipy
python3 scripts/risk-model.py
```

The weighted regression, the sector constraint, the EWMA estimators, the 300-portfolio test and the minimum-variance test are each a few lines. The point of the exercise was to see how short the path from characteristics to a covariance matrix is: the book's Figure 4.2 really is the whole pipeline, and everything else in a production model is a better version of one of its boxes.
