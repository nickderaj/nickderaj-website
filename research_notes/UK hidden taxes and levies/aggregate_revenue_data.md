# UK aggregate tax receipts and household tax burden: chart-ready data (researched 29 November 2026)

> **Read this first: access limitation.** This session's network blocks `obr.uk` and `www.gov.uk` (direct downloads and page fetches both failed with "host not allowed"). As a result I could **not** open the OBR detailed receipts spreadsheets, the OBR Public Finances Databank, the HMRC annual bulletin tables, the ONS "Effects of taxes and benefits" datasets, or the MHCLG council tax tables. Every figure below comes from **web search result extracts** that quote or summarise those primary pages. The source URL given is the primary page the search engine attributed the figure to. Figures marked **[verify]** came through a search summary that looked garbled or conflicted with another source. Before charts are published, each table should be checked against the primary spreadsheet. Many line items requested are **not filled** and are listed in Gaps. I have not invented any numbers.
>
> **Forecast vintage.** The latest OBR forecast is the **Economic and fiscal outlook, October 2026** (Autumn Budget 2026). The OBR page dates it 28 October 2026; a gov.uk copy says "Updated 30 October 2026". There is **no November 2026 EFO**. Earlier vintages are the March 2026 EFO (spring forecast) and the November 2025 EFO. The October 2026 forecast horizon appears to run to **2031-32**. The OBR also published a *Welsh taxes outlook – November 2026* (17 Nov 2026), which covers only devolved Welsh taxes. — [OBR EFO Oct 2026](https://obr.uk/efo/economic-and-fiscal-outlook-october-2026/); [gov.uk EFO Oct 2026](https://www.gov.uk/government/publications/october-2026-economic-and-fiscal-outlook/economic-and-fiscal-outlook-october-2026); [OBR EFO Mar 2026](https://obr.uk/efo/economic-and-fiscal-outlook-march-2026/); [OBR EFO Nov 2025](https://obr.uk/efo/economic-and-fiscal-outlook-november-2025/)

## (1) Public sector current receipts by tax: 2024/25 outturn, 2025/26, 2026/27 forecast and out to 2030/31

### Takeaway
The OBR's October 2026 EFO forecasts income tax (excluding self-assessment) plus NICs at about £520bn in 2026-27 (16.2% of GDP), VAT at £186bn and onshore corporation tax at £107bn. Total receipts rise from 41.4% of GDP in 2026-27 to 42.9% in 2031-32. HMRC cash receipts for 2025-26 were £937.8bn, up 9.2%. I could not get the full line-by-line receipts table because obr.uk was blocked.

### Cited Findings

**Table 1a: OBR October 2026 EFO, selected receipts (£bn; 2025-26 is the OBR's outturn/estimate, 2026-27 onwards is forecast)**

| Receipt | 2025-26 | 2026-27 (f) | 2027-28 (f) | % GDP 2026-27 | Note | Source |
|---|---|---|---|---|---|---|
| Income tax (excl. SA) + NICs (PAYE/NICs combined) | n/f | ~520 | n/f | 16.2 | +£9bn vs March 2026 forecast | [OBR EFO Oct 2026](https://obr.uk/efo/economic-and-fiscal-outlook-october-2026/) |
| Self-assessed income tax | n/f | ~63 | n/f | n/f | | [OBR EFO Oct 2026](https://obr.uk/efo/economic-and-fiscal-outlook-october-2026/) |
| VAT | ~180 (implied by +3.3%) | ~186 | n/f | 5.9 | +3.3% on 2025-26 | [OBR EFO Oct 2026](https://obr.uk/efo/economic-and-fiscal-outlook-october-2026/) |
| Onshore corporation tax | ~96 (implied by +11%) | ~107 | n/f | 3.4 | +11% on 2025-26 | [OBR EFO Oct 2026](https://obr.uk/efo/economic-and-fiscal-outlook-october-2026/) |
| Fuel duties | 24.559 | 23.95 | 25.713 | n/f | Down £0.6bn in 2026-27 because higher pump prices cut demand (Table 4.8) | [OBR EFO Oct 2026](https://obr.uk/efo/economic-and-fiscal-outlook-october-2026/); [PolicyEngine GitHub issue #2720 quoting Table 4.8](https://github.com/PolicyEngine/policyengine-uk/issues/2720) |
| Inheritance tax | ~8.5 (implied by +7.2%) | ~9.1 | n/f | n/f | +7.2% on 2025-26; March 2026 forecast was £9.5bn | [The Intermediary, Nov 2026](https://theintermediary.co.uk/2026/11/inheritance-tax-receipts-reach-825m-in-october-hmrc/) |
| Stamp duty land tax | n/f | n/f | n/f | n/f | Revised down £3.2bn for 2026-27 vs March (Table 4.2) **[verify]** | [OBR EFO Oct 2026](https://obr.uk/efo/economic-and-fiscal-outlook-october-2026/) |

n/f = not found. Values marked "implied" are my own back-calculation from the stated growth rate. They are not published figures.

- IHT receipts for April–October 2026 (the first seven months of 2026-27) total £5.54bn; October 2026 alone was £825m. — [The Intermediary](https://theintermediary.co.uk/2026/11/inheritance-tax-receipts-reach-825m-in-october-hmrc/); [City AM](https://www.cityam.com/inheritance-tax-receipts-reach-fresh-record-high-as-autumn-budget-approaches/)
- The OBR calls income tax and NICs the "single largest driver" of the rising tax burden, mainly through frozen personal tax thresholds. — [OBR EFO Oct 2026](https://obr.uk/efo/economic-and-fiscal-outlook-october-2026/); [Brit Brief](https://britbrief.co.uk/business/economy/budget-2026-tax-burden-to-hit-record-high-obr-says.html)
- A June 2026 commentary, written before the October forecast, cites 2026-27 forecasts of £195.8bn for VAT, £206.6bn for NICs and £262.8bn for total income tax. That VAT figure conflicts with the October EFO's £186bn. It probably uses a different vintage or a gross/accrued basis. **[verify]** — [Tax Policy Associates, 5 Jun 2026](https://taxpolicy.org.uk/2026/06/05/taxing-other-people-uk/)
- Policy costings for Autumn Budget 2026 are published separately. — [AB26 Policy Costings PDF](https://assets.publishing.service.gov.uk/media/6ae1883fe4367e5c8b0467df/AB26_Policy_Costing.pdf)
- Full EFO PDF (Chapter 4 holds the receipts tables, including Table 4.8 "Current receipts" and Table 4.2 "changes since March"). — [EFO Oct 2026 accessible PDF](https://assets.publishing.service.gov.uk/media/6ae4a7a9ec36e258a1998484/economic-and-fiscal-outlook-october-2026-web-accessible.pdf); [Commons-laid version](https://commonsbusiness.parliament.uk/Document/108431/Pdf?subType=Standard)

**Table 1b: HMRC cash receipts, 2025-26 outturn (HMRC annual bulletin; HMRC-collected taxes only, cash basis)**

| Item | 2025-26 £bn | Change vs 2024-25 | Source |
|---|---|---|---|
| Total HMRC receipts | 937.8 | +9.2% | [HMRC annual bulletin](https://www.gov.uk/government/statistics/hmrc-tax-and-nics-receipts-for-the-uk/hmrc-tax-receipts-and-national-insurance-contributions-for-the-uk-new-annual-bulletin) |
| Income tax + CGT + NICs (share of total) | 59% of receipts | | [HMRC annual bulletin](https://www.gov.uk/government/statistics/hmrc-tax-and-nics-receipts-for-the-uk/hmrc-tax-receipts-and-national-insurance-contributions-for-the-uk-new-annual-bulletin) |
| VAT | 179.9 | n/f | [HMRC annual bulletin](https://www.gov.uk/government/statistics/hmrc-tax-and-nics-receipts-for-the-uk/hmrc-tax-receipts-and-national-insurance-contributions-for-the-uk-new-annual-bulletin) |
| Income tax | ~327–330 (secondary) | n/f | [accountingpeople.co.uk](https://accountingpeople.co.uk/hmrc-tax-receipts-2025-26/); [whereyourmoneygoes.co.uk](https://whereyourmoneygoes.co.uk/all-uk-taxes/) **[verify]** |
| Corporation tax | ~95.1 (secondary) | n/f | [accountingpeople.co.uk](https://accountingpeople.co.uk/hmrc-tax-receipts-2025-26/) **[verify]** |
| Capital gains tax | ~22.2 (secondary) | n/f | [accountingpeople.co.uk](https://accountingpeople.co.uk/hmrc-tax-receipts-2025-26/) **[verify]** |
| Excise duties (total) | ~61.6 (secondary) | n/f | [friendpartnership.com](https://www.friendpartnership.com/hmrc-tax-receipts-2025-26-a-quick-summary) **[verify]** |
| Employer Class 1 NICs | ~143.9 (secondary) | total NICs ~+16.3% (employer NICs rate rise from April 2025) | [accountingpeople.co.uk](https://accountingpeople.co.uk/hmrc-tax-receipts-2025-26/) **[verify]** |

- The bulletin was released 21 August 2026 and updated 21 October 2026; the next release is due early 2027. Its figures align with the HMRC Annual Report and Accounts (9 July 2026), which are on an accrued basis. — [HMRC annual bulletin](https://www.gov.uk/government/statistics/hmrc-tax-and-nics-receipts-for-the-uk/hmrc-tax-receipts-and-national-insurance-contributions-for-the-uk-new-annual-bulletin)
- The HMRC Annual Report and Accounts 2025-26 Trust Statement uses an accrued basis and is **not comparable** with the bulletin. It gives total tax revenue of £966.4bn; income tax £338.2bn; VAT £186.9bn (gross of £115.7bn repayments); corporation tax £95.4bn; CGT £25.2bn; SDLT £14.8bn; NICs £202.2bn (2024-25 restated: £168.8bn). — [HMRC ARA 2025-26 PDF](https://assets.publishing.service.gov.uk/media/6a4f66c406e7256c331df8a2/HMRC_annual_report_and_accounts_2025_to_2026.pdf); [ARA accounts and annexes](https://www.gov.uk/government/publications/hmrc-annual-report-and-accounts-2025-to-2026/hmrcs-annual-report-and-accounts-2025-to-2026-our-accounts-and-annexes)
- The Commons Library estimates total public sector receipts of about £1,232bn in 2025/26, around 40% of GDP. These receipts include non-tax items. — [Commons Library, Tax statistics overview CBP-8513](https://commonslibrary.parliament.uk/research-briefings/cbp-8513/)

### Inferences
- HMRC's £937.8bn against total public sector receipts of about £1,232bn leaves roughly £290bn of non-HMRC receipts. These include council tax (about £47bn in England alone), business rates, the BBC licence fee, environmental levies (RO, CfD, FiT), interest/dividends, gross operating surplus and other non-tax receipts. That gap is the natural "taxes HMRC doesn't collect" bar for a chart.
- Fuel duty is broadly flat at about £24–26bn across 2025-26 to 2027-28 while total receipts grow. That gives a clear shrinking-share series.

### Gaps
- **The full OBR Table 4.8 line-by-line receipts (all years 2024-25 to 2031-32) was not obtained.** Missing for every year: business rates, council tax, alcohol, tobacco, CGT, VED, APD, IPT, CCL, SDIL, PPT, bank levy, bank surcharge, EPL, DST, apprenticeship levy, licence fee, environmental levies (RO/CfD/FiT/CM), UK ETS, stamp duty on shares, landfill tax, aggregates levy, "other", total current receipts in £bn, and the 2024-25 outturn column. To get them, download "Detailed forecast tables: receipts" (Oct 2026) from https://obr.uk/efo/economic-and-fiscal-outlook-october-2026/ (Table 2.x/4.8, "Current receipts"), plus the March 2026 and November 2025 equivalents for vintage comparison. **obr.uk and www.gov.uk must be allowed in the session's network settings** for a researcher to pull these.
- I could not verify the HMRC bulletin's tax-by-tax table (income tax, NICs, CT, CGT, IHT, SDLT, duties) for 2024-25 and 2025-26. The secondary-site figures above are unverified.
- One search extract said the bulletin gives "Income Tax, CGT and NICs receipts as £101.5 billion (3.3% of GDP)… mainly to strong onshore Corporation Tax receipts". That is internally inconsistent; £101.5bn is probably the **corporation tax** figure. Not used.

## (2) Tax burden as % of GDP over time (1950s to the end of the forecast)

### Takeaway
In the October 2026 forecast, national accounts taxes rise from 36.0% of GDP in 2025-26 to 37.9% in 2027-28. That passes the previous high of 37.2%. The ratio then peaks at 38.6% at the end of the forecast (2031-32), almost 6 percentage points above the pre-pandemic level. Total receipts rise from 41.4% to 42.9% of GDP. The long historical series could not be downloaded.

### Cited Findings

**Table 2: Tax burden headline points (OBR, October 2026 vintage unless stated)**

| Year | National accounts taxes % GDP | Total receipts % GDP | Status | Source |
|---|---|---|---|---|
| Pre-pandemic (2019-20) | ~33 (implied: "almost 6pp" below 38.6%) | n/f | outturn | [OBR EFO Oct 2026](https://obr.uk/efo/economic-and-fiscal-outlook-october-2026/) |
| 2025-26 | 36.0 | n/f | outturn/estimate | [OBR EFO Oct 2026](https://obr.uk/efo/economic-and-fiscal-outlook-october-2026/) |
| 2026-27 | n/f | 41.4 ("this year") | forecast | [OBR EFO Oct 2026](https://obr.uk/efo/economic-and-fiscal-outlook-october-2026/) |
| 2027-28 | 37.9 (passes previous high of 37.2%) | n/f | forecast | [OBR EFO Oct 2026](https://obr.uk/efo/economic-and-fiscal-outlook-october-2026/) |
| 2031-32 | 38.6 (peak, end of forecast) | 42.9 | forecast | [OBR EFO Oct 2026](https://obr.uk/efo/economic-and-fiscal-outlook-october-2026/); [UK Fact Check / ING](https://www.ukfactcheck.com/live/budget-2026-live-latest-updates-analysis-and-fact-checks/obr-forecasts-record-tax-burden-of-42-9-of-gdp-by-2031-32) |

- Press coverage of Autumn Budget 2026 calls the tax burden a record high. — [Newbury Today/PA](https://www.newburytoday.co.uk/national/budget-2026-forecasts-which-records-have-been-set-and-milestones-passed-173572/); [Brit Brief](https://britbrief.co.uk/business/economy/budget-2026-tax-burden-to-hit-record-high-obr-says.html)
- Spending is not forecast to fall below 44% of GDP in any year from 2022-23 to 2031-32. — [OBR EFO Oct 2026](https://obr.uk/efo/economic-and-fiscal-outlook-october-2026/)
- The OBR forecasts a 2026-27 deficit of £133bn (4.2% of GDP). It is unclear whether this is the October 2026 or an earlier vintage **[verify]**. — [OBR brief guide: public finances](https://obr.uk/brief-guides/public-finances/)

### Inferences
- "Previous high of 37.2%" most likely refers to the post-war peak in the OBR databank's national accounts taxes series (late 1940s, around 1948-49). The year is not confirmed; see Gaps.
- "Tax burden" (national accounts taxes, about 36–39% of GDP) and "total receipts" (about 41–43% of GDP) differ by about 4–5pp. Charts must label which measure they show. The "38.6%" and "42.9%" headlines are both correct but measure different things.

### Gaps
- Not obtained: the annual historical series 1946-47 to 2024-25 from the OBR Public Finances Databank ("Receipts" / "National accounts taxes" % GDP), and the exact year of the 37.2% previous peak. Source to download: https://obr.uk/data/ (Public finances databank, xlsx).
- Not obtained: the November 2025 and March 2026 vintage tax-burden paths for a vintage-comparison chart. From memory (unverified, so do not chart without checking), the November 2025 EFO had the tax take reaching a record of about 38% of GDP in 2030-31.
- No sourced 2030-31 value for the October 2026 vintage.

## (3) Household burden by income decile/quintile: direct vs indirect taxes (ONS)

### Takeaway
The latest full ONS release found is for FYE 2024 (published 25 Sep 2025). The FYE 2025 edition is listed as a provisional November 2026 release, and I could not confirm it has been published or get its figures. Direct taxes were 22.7% of gross income across all households in FYE 2024. The long-standing finding is that the poorest fifth pay about twice the share of disposable income in indirect taxes that the richest fifth pay. The latest sourced figures for this are 29.7% vs 14.6% in FYE 2017.

### Cited Findings

**Table 3: ONS Effects of taxes and benefits, headline household figures**

| Measure | Value | Year | Source |
|---|---|---|---|
| Direct taxes as % of gross income, all households | 22.7% (stable vs FYE 2023) | FYE 2024 | [ONS ETB FYE 2024 bulletin (PDF)](https://www.ons.gov.uk/peoplepopulationandcommunity/personalandhouseholdfinances/incomeandwealth/bulletins/theeffectsoftaxesandbenefitsonhouseholdincome/2024/pdf) |
| Median equivalised household income before / after taxes and benefits | £38,900 / £41,900 | FYE 2024 | [ONS ETB FYE 2024](https://www.ons.gov.uk/peoplepopulationandcommunity/personalandhouseholdfinances/incomeandwealth/bulletins/theeffectsoftaxesandbenefitsonhouseholdincome/2024) |
| Richest vs poorest fifth, mean equivalised original income | £116,600 vs £9,600 (12.2x) | FYE 2024 | [ONS ETB FYE 2024 (PDF)](https://www.ons.gov.uk/peoplepopulationandcommunity/personalandhouseholdfinances/incomeandwealth/bulletins/theeffectsoftaxesandbenefitsonhouseholdincome/2024/pdf) |
| Richest vs poorest fifth, final income (after all taxes and benefits) | £85,100 vs £25,700 (3.3x) | FYE 2024 | same |
| Gini: original income → final income | 47.6% → 26.8% (−20.8pp) | FYE 2024 | same |
| Indirect taxes as % of disposable income, poorest vs richest fifth | 29.7% vs 14.6% | FYE 2017 | [ONS ETB FYE 2017](https://www.ons.gov.uk/peoplepopulationandcommunity/personalandhouseholdfinances/incomeandwealth/bulletins/theeffectsoftaxesandbenefitsonhouseholdincome/financialyearending2017) |
| Indirect taxes as % of disposable income, poorest vs richest fifth | ~31% vs ~15% | 2013/14 | [ONS ETB 2013/14 (Jun 2015)](https://www.ons.gov.uk/peoplepopulationandcommunity/personalandhouseholdfinances/incomeandwealth/bulletins/theeffectsoftaxesandbenefitsonhouseholdincome/2015-06-29) |

- The FYE 2025 release is listed as provisional for November 2026. It covers direct and indirect taxes and cash and in-kind benefits. — [ONS release calendar entry FYE 2025](https://www.ons.gov.uk/releases/effectsoftaxesandbenefitsonukhouseholdincomefinancialyearending2025)
- The Commons Library tax-statistics briefing reproduces ONS charts of indirect taxes as % of disposable income by quintile. — [Commons Library CBP-8513](https://commonslibrary.parliament.uk/research-briefings/cbp-8513/)
- Related datasets: [ONS ETB FYE 2024 related data](https://www.ons.gov.uk/peoplepopulationandcommunity/personalandhouseholdfinances/incomeandwealth/bulletins/theeffectsoftaxesandbenefitsonhouseholdincome/2024/relateddata)

### Inferences
- The regressivity of indirect taxes is a stable, decades-long ONS finding: the poorest fifth pay about 2x the richest fifth's share of disposable income in indirect taxes. FYE 2024 values are likely similar but are not sourced here.

### Gaps
- Not obtained: decile/quintile tables for FYE 2024 or FYE 2025 (direct taxes, indirect taxes, total taxes as % of gross and disposable income), and the £-per-household breakdown of indirect taxes by type (VAT, alcohol, tobacco, fuel duty, TV licence, IPT, VED, council tax treatment, intermediate taxes). These are in the ONS ETB reference tables (Table 14 / "Tables 2 and 3" xlsx), available at the related-data link above. ons.gov.uk was not tested for direct fetch because of the network restriction.
- Note for chart design: ONS classes **council tax as a direct tax** in ETB and **TV licence, VED and stamp duties as indirect taxes**. This is from my background knowledge; confirm against the ETB methodology.

## (4) Average household's annual tax bill broken down by tax

### Takeaway
No sourced figure was found. The ONS ETB reference tables give "average per household" £ for each tax, but they could not be accessed.

### Cited Findings
- None found from a reliable source in this session.

### Inferences
- A rough top-down proxy is total receipts divided by about 28–29 million UK households. With about £1,232bn of 2025-26 receipts ([Commons Library](https://commonslibrary.parliament.uk/research-briefings/cbp-8513/)), that gives about £42–44k per household. This includes business-paid taxes, so it is **not** comparable with the ONS household-incidence figure. The household count is not sourced here.

### Gaps
- Not obtained: the ONS ETB "average household" £ breakdown (income tax, employee NICs, council tax, VAT, duties on alcohol/tobacco/fuel, TV licence, VED, IPT, APD, "intermediate" indirect taxes on business inputs) for FYE 2024/2025.

## (5) Council tax

### Takeaway
Average Band D in England is £2,392 in 2026-27, up £111 (4.9%) from £2,280 in 2025-26. The English council tax requirement is £46.8bn. Wales averages £2,283 (+5.2%). Scotland's council element averages about £1,653 after rises of 4–10%, with no referendum cap. In England, rises of 5% or more need a referendum (3% core + 2% adult social care precept), but seven financially distressed councils were offered extra flexibility in 2026-27.

### Cited Findings

**Table 5a: Average Band D council tax (including adult social care and parish precepts unless stated)**

| Nation | 2024-25 | 2025-26 | 2026-27 | Change 25-26→26-27 | Source |
|---|---|---|---|---|---|
| England (incl. parish precepts) | £2,171 | £2,280 | £2,392 | +£111, +4.9% | [MHCLG Council Tax levels 2026-27](https://www.gov.uk/government/statistics/council-tax-levels-set-by-local-authorities-in-england-2026-to-2027/council-tax-levels-set-by-local-authorities-in-england-2026-to-2027) |
| England (excl. parish precepts) | n/f | n/f | £2,343 | n/f | same |
| Wales | n/f | ~£2,170 (implied) | £2,283 | +£113, +5.2% (smallest since 2022-23) | [Welsh Government council tax levels](https://www.gov.wales/council-tax-levels) (via [counciltaxbands.com](https://counciltaxbands.com/)) **[verify]** |
| Scotland (council element, excl. water/sewerage) | n/f | n/f | ~£1,653 | rises 4–10% | [counciltaxcost.com summary of Scottish Government data](https://counciltaxcost.com/scotland-and-wales) **[verify]** |

**Table 5b: England council tax aggregates, 2026-27**

| Measure | Value | Source |
|---|---|---|
| Council tax requirement (total England revenue to be raised) | £46.8bn (+£5.6bn vs 2025-26 per search extract **[verify]**: a 4.9% Band D rise implies about +£2.5bn, so "+£5.6bn" may be a cumulative or garbled figure) | [MHCLG 2026-27 release](https://www.gov.uk/government/statistics/council-tax-levels-set-by-local-authorities-in-england-2026-to-2027/council-tax-levels-set-by-local-authorities-in-england-2026-to-2027) |
| Tax base | 19.6m Band D-equivalent dwellings | same |
| Average council tax per dwelling | £1,868 | same |
| Average parish/town precept (Band D) | £99.79 (+8.2%) | same; [NALC](https://www.nalc.gov.uk/resource/parish-and-town-councils-are-investing-more-in-their-communities.html) |
| Trend in Band D rise | 5.1% (2024-25), 5.0% (2025-26), 4.9% (2026-27) | [MHCLG](https://www.gov.uk/government/statistics/council-tax-levels-set-by-local-authorities-in-england-2026-to-2027/council-tax-levels-set-by-local-authorities-in-england-2026-to-2027); [MHCLG blog](https://mhclgmedia.blog.gov.uk/2026/03/25/council-tax-levels-publication-2) |
| Authorities freezing/cutting average Band D | 21 | [MHCLG](https://www.gov.uk/government/statistics/council-tax-levels-set-by-local-authorities-in-england-2026-to-2027/council-tax-levels-set-by-local-authorities-in-england-2026-to-2027) |
| Highest Band D bill | Dorset, £2,765.02 | [LBC](https://www.lbc.co.uk/article/list-of-council-tax-england-2026-27-5HjdWrX_2/) |
| Councils setting the maximum allowed rise | 274 of 384 subject to referendum principles | [counciltaxbands.com](https://counciltaxbands.com/) **[verify]** |

**Table 5c: Referendum principles 2026-27 (England)**

| Rule | Detail | Source |
|---|---|---|
| Core principle | Rises of 3% or more need a referendum. Social care authorities can add a 2% adult social care precept, so the effective cap is 5% (most set 4.99%) | [Council Tax Referendum Principles Report 2026-27](https://assets.publishing.service.gov.uk/media/6989c723d3f57710b50a9bb4/Council_Tax_Referendum_Principles_Report_2026-27.pdf) |
| Fire and rescue authorities | £5 Band D limit | same |
| Parish/town councils | No referendum principles | same |
| Extra flexibility | Requests from 7 councils accepted for 2026-27; not all in full | [MHCLG press release "Communities set to benefit from fairer funding"](https://www.gov.uk/government/news/communities-set-to-benefit-from-fairer-funding); [Which?](https://www.which.co.uk/news/article/how-much-is-your-council-tax-rising-this-year-adgXA9f5uFpU) |

**Table 5d: Councils allowed rises above 4.99% in 2026-27 (partial list)**

| Council | Permitted/set rise | Source |
|---|---|---|
| North Somerset | 8.99% | [AOL/BBC](https://www.aol.com/articles/local-authority-granted-9-council-141838523.html) |
| Shropshire | 8.99% (proposed) | [Express & Star/PA](https://www.expressandstar.com/uk-news/fewer-maximum-hikes-in-council-tax-but-most-areas-face-sharp-rises-5633408) |
| Worcestershire | 8.98% (proposed) | same |
| Trafford | up to 7.49% | [Trafford Council](https://www.trafford.gov.uk/news/2026/trafford-councils-financial-settlement-revealed) |
| Windsor and Maidenhead | 7.49% | [RBWM](https://www.rbwm.gov.uk/news/2026/councils-response-local-government-finance-settlement-202627) |
| BCP (Bournemouth, Christchurch and Poole) | +1.75pp above 4.99% (about 6.74%) | [BCP Council](https://www.bcpcouncil.gov.uk/news-hub/news-articles/council-cautiously-welcomes-governments-send-and-council-tax-announcements) |
| Somerset | Request for 11% **refused**; capped at about 5% | [Somerset Council](https://www.somerset.gov.uk/news/government-confirms-council-tax-cap-will-remain-for-somerset-council/) |

- Scotland has no referendum cap. Wales has Senedd capping powers rather than referendums. — [counciltaxcost.com](https://counciltaxcost.com/scotland-and-wales) **[verify]**

### Inferences
- England Band D has risen about 10% in two years (£2,171 → £2,392, 2024-25 to 2026-27), and the 4.9–5.1% annual rises sit well above CPI.

### Gaps
- Seventh council with extra flexibility not identified.
- Official Scottish Government 2026-27 average Band D, Scottish and Welsh total council tax revenue, and England 2025-26 council tax requirement (to verify the +£5.6bn) not confirmed from primary sources.
- OBR's UK-wide council tax receipts line (national accounts, about £50bn+) not obtained.

## (6) Tax Freedom Day and international comparison

### Takeaway
The Adam Smith Institute puts UK Tax Freedom Day 2026 on 6 June, the latest on record. The OECD's Revenue Statistics 2025 puts the UK's 2024 tax-to-GDP ratio at 34.4%, just above the OECD average of 34.1%.

### Cited Findings

**Table 6a: Tax Freedom Day (Adam Smith Institute)**

| Year | Tax Freedom Day | Cost of Government Day | Source |
|---|---|---|---|
| 2026 | 6 June (latest on record) | 22 July per ASI 2026 page; 13 July per a press release **[conflict]** | [ASI Tax Freedom Day 2026](https://www.adamsmith.org/taxfreedomday); [ASI press release](https://www.adamsmith.org/press-releases/tax-freedom-day-6th-june-the-highest-on-record-this-year) |
| 2030 (projection, using OBR March 2026 forecasts) | 12 June | n/f | [ASI Tax Freedom Day 2026](https://www.adamsmith.org/taxfreedomday) |
| 2025 | n/f in this session | n/f | [ASI "latest Tax Freedom Day ever"](https://www.adamsmith.org/press-releases/tax-freedom-day-6th-june-the-highest-on-record-this-year) **[verify which year that release refers to]** |

**Table 6b: OECD Revenue Statistics 2025 (tax-to-GDP, %; OECD definition including social security contributions)**

| Year | UK | OECD average (unweighted) | Source |
|---|---|---|---|
| 2000 | 32.7 | n/f | [OECD Revenue Statistics 2025, Table 3.1](https://www.oecd.org/en/publications/revenue-statistics-2025_3a264267-en/full-report/tax-revenue-trends-1965-2024_98c75833.html) |
| 2022 | 35.2 | n/f | [OECD RS 2025, Table 1.1](https://www.oecd.org/en/publications/revenue-statistics-2025_3a264267-en/full-report/tax-levels-and-tax-structures-1965-2024_2033f3ea.html) |
| 2023 | 35.0 (RS 2024 edition: 35.3) | 33.9 (RS 2024 edition) | same |
| 2024 (provisional) | 34.4 | 34.1 (record high, +0.3pp) | same; [OECD press release Dec 2025](https://www.oecd.org/en/about/news/press-releases/2025/12/labour-taxes-drive-oecd-tax-revenues-to-record-high-in-2024.html) |
| 2024 highest / lowest | Denmark 45.2 / Mexico 18.3 | | [OECD RS 2025](https://www.oecd.org/en/publications/revenue-statistics-2025_3a264267-en/full-report/tax-revenue-trends-1965-2024_98c75833.html) |

- UK country note: [OECD Revenue Statistics – United Kingdom (PDF)](https://oecd.org/content/dam/oecd/en/topics/policy-sub-issues/global-tax-revenues/revenue-statistics-united-kingdom.pdf)

### Inferences
- The OECD measure (34.4% for 2024) is calendar-year and differs from the OBR's national accounts taxes measure (about 36% for 2025-26). The two should not be plotted on the same axis without explanation. The OBR forecast rise to about 38–39% would take the UK well above the OECD average, though still below France, the Nordics and Belgium.

### Gaps
- Not obtained: the ASI 2025 Tax Freedom Day date, and peer-country 2024 figures (France, Germany, Italy, US, etc.) for a comparison bar chart.

## Priority checklist for completing the dataset (requires obr.uk / gov.uk / ons.gov.uk access)
1. OBR Oct 2026 "Detailed forecast tables: receipts" xlsx, Table 2.x/4.8: every tax line, 2024-25 outturn to 2031-32, £bn and % GDP. Repeat for March 2026 and November 2025 for vintage comparison.
2. OBR Public Finances Databank xlsx: national accounts taxes and receipts % GDP from 1946-47, giving the year of the 37.2% previous high.
3. HMRC annual bulletin tables (Aug/Oct 2026 update): 2024-25 and 2025-26 by tax.
4. ONS ETB FYE 2025 (if released Nov 2026), otherwise FYE 2024 reference tables: decile direct/indirect % of gross and disposable income, and £ per household by tax.
5. MHCLG live tables (England council tax requirement 2025-26 and 2026-27); Scottish Government "Council Tax by band 2026-27"; Welsh Government "Council tax levels 2026-27".
