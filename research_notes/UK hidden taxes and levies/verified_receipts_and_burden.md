# Verified UK tax receipts and household tax burden: figures read from primary official tables (checked 29 November 2026)

> **What was and was not reachable.** I could reach and parse the following primary sources directly:
> - the OBR *Economic and fiscal outlook – October 2026* web page, including its HTML tables (Table A.5 current receipts, Table 4.1, Table A.3, Table A.9 and Chapter 4 text);
> - the March 2026 and November 2025 EFO web pages;
> - the HMRC receipts statistics table `NS_Table.ods`, published 20 Nov 2026;
> - the HMRC annual bulletin page, updated 20 Nov 2026;
> - the HMRC Annual Report & Accounts 2025-26 PDF (Trust Statement);
> - the ONS *Effects of taxes and benefits* FYE 2024 reference tables (xlsx) and the ONS release calendar.
>
> **Blocked.** Every `obr.uk/download/...` file (the "Detailed forecast tables: receipts" xlsx, the zip, the EFO PDF and the **Public Finances Databank November 2026**) redirected to `https://obr.uk/no-access/download-id/…`, a page that says "You do not have permission to access this download". This happened even with the network allowlist open. I did not try to bypass it. As a result, sub-lines that exist only in the supplementary receipts tables could not be read from the OBR (see Gaps in §1). These include the split of "Environmental levies" into RO, CfD, FiT, CM, WHD and ECO; SDIL, PPT, landfill, aggregates, customs, RPDT, CBAM and vaping inside "Other HMRC taxes"; and the long databank series. For 2025-26 outturn I fill the small-tax lines from HMRC's cash table instead.
>
> **Vintage labels used below.** "Oct-26 EFO" means the OBR October 2026 forecast (Autumn Budget 2026, published 28 Oct 2026). In it, 2025-26 is labelled **Outturn** and 2026-27 to 2031-32 are **Forecast**. The 2024-25 column comes from the OBR **March 2026 EFO** Table A.5, where it is labelled Outturn, because the Oct-26 table starts at 2025-26.

## 1. Every receipt line: 2024-25 outturn, 2025-26 outturn, 2026-27 to 2031-32 forecast (£bn and % GDP)

### Takeaway
On the OBR's October 2026 forecast, public sector current receipts rise from £1,231bn (40.1% of GDP) in 2025-26 to £1,316bn (41.4%) in 2026-27 and £1,629bn (42.9%) in 2031-32. National Accounts taxes (the "tax take") rise from £1,105bn (36.0%) to £1,183bn (37.2%) and then £1,468bn (38.6%) over the same years. Income tax is the fastest-growing big line, rising from £329bn to £464bn (10.7% to 12.2% of GDP).

### Cited Findings

**Table 1. OBR current receipts, £ billion.** 2025-26 to 2031-32 are from the Oct-26 EFO, [Table A.5 "Current receipts"](https://obr.uk/efo/economic-and-fiscal-outlook-october-2026/#table-a.5). 2024-25 is from the Mar-26 EFO, [Table A.5](https://obr.uk/efo/economic-and-fiscal-outlook-march-2026/). Nominal GDP is from Table A.3 of each EFO ("Nominal GDP (£ billion)"); 2024-25 GDP (£2,934bn) is the March 2026 vintage. f = forecast.

| Receipt line (OBR label) | 2024-25 outturn [Mar-26 EFO] | 2025-26 outturn | 2026-27 f | 2027-28 f | 2028-29 f | 2029-30 f | 2030-31 f | 2031-32 f |
|---|---|---|---|---|---|---|---|---|
| Income tax | 305.9 | 329.3 | 365.4 | 392.2 | 403.8 | 426.4 | 444.5 | 463.7 |
|   – Pay as you earn | 262.1 | 280.5 | 302.5 | 316.2 | 329.6 | 347.3 | 362.2 | 375.6 |
|   – Self assessment | 48.2 | 54.1 | 63.4 | 72.0 | 77.2 | 84.7 | 87.7 | 93.6 |
|   – Other income tax | -4.4 | -5.2 | -0.4 | 4.0 | -2.9 | -5.5 | -5.5 | -5.5 |
| National Insurance contributions | 171.4 | 204.4 | 214.2 | 220.8 | 228.6 | 240.5 | 249.5 | 257.7 |
| Value added tax | 173.3 | 180.3 | 186.4 | 196.2 | 204.5 | 213.2 | 221.6 | 229.8 |
| Corporation tax | 93.2 | 98.3 | 109.0 | 114.5 | 121.2 | 126.5 | 131.5 | 136.4 |
|   – Onshore | 91.0 | 96.5 | 107.2 | 113.6 | 120.7 | 125.9 | 131.1 | 136.2 |
|   – Offshore | 2.2 | 1.8 | 1.8 | 0.9 | 0.5 | 0.6 | 0.5 | 0.1 |
| Petroleum revenue tax | -0.4 | -0.4 | -0.4 | -0.4 | -0.3 | -0.2 | -0.2 | -0.2 |
| Fuel duties | 24.4 | 24.6 | 23.9 | 25.7 | 26.6 | 26.3 | 25.6 | 24.4 |
| Business rates | 32.1 | 33.6 | 35.1 | 36.9 | 38.3 | 41.1 | 42.1 | 43.1 |
| Council tax | 47.4 | 50.4 | 54.0 | 56.8 | 60.4 | 63.7 | 67.2 | 70.7 |
| VAT refunds | 29.4 | 30.5 | 31.3 | 32.8 | 33.3 | 33.9 | 35.2 | 36.3 |
| Capital gains tax | 13.7 | 24.3 | 25.6 | 29.2 | 32.4 | 34.2 | 37.7 | 41.3 |
| Inheritance tax | 8.3 | 8.5 | 9.1 | 10.8 | 12.3 | 13.3 | 14.2 | 15.1 |
| Property transaction taxes | 15.2 | 16.6 | 16.5 | 18.4 | 20.6 | 22.1 | 23.9 | 25.7 |
| Stamp taxes on shares | 4.3 | 4.7 | 5.1 | 5.2 | 5.4 | 5.5 | 5.7 | 5.9 |
| Tobacco duties | 7.9 | 7.5 | 7.4 | 7.3 | 7.1 | 6.8 | 6.5 | 6.3 |
| Alcohol duties | 12.5 | 12.4 | 12.8 | 13.1 | 13.4 | 13.7 | 13.9 | 14.1 |
| Air passenger duty | 4.1 | 4.6 | 4.9 | 5.2 | 5.5 | 5.8 | 6.1 | 6.4 |
| Insurance premium tax | 8.9 | 9.0 | 9.2 | 9.5 | 9.7 | 10.0 | 10.2 | 10.4 |
| Climate change levy | 1.8 | 1.7 | 1.8 | 1.7 | 1.5 | 1.5 | 1.6 | 1.6 |
| Bank levy | 1.3 | 1.5 | 1.6 | 1.6 | 1.6 | 1.6 | 1.6 | 1.6 |
| Bank surcharge | 1.0 | 1.2 | 1.6 | 2.4 | 1.7 | 1.5 | 1.5 | 1.6 |
| Apprenticeship levy | 4.1 | 4.3 | 4.6 | 4.8 | 4.9 | 5.1 | 5.3 | 5.5 |
| Digital services tax | 0.9 | 0.9 | 1.1 | 1.2 | 1.3 | 1.4 | 1.5 | 1.6 |
| Other HMRC taxes | 10.2 | 11.2 | 11.9 | 12.7 | 13.4 | 14.2 | 14.8 | 15.1 |
| Vehicle excise duties | 8.2 | 8.9 | 9.4 | 10.1 | 11.7 | 12.5 | 13.4 | 14.2 |
| Licence fee receipts | 3.8 | 3.9 | 3.9 | 3.9 | 3.9 | 3.9 | 3.9 | 3.8 |
| Environmental levies | 10.5 | 13.7 | 14.3 | 13.7 | 16.1 | 16.0 | 16.2 | 16.0 |
| Emissions trading scheme | 3.4 | 2.1 | 2.8 | 2.8 | 2.6 | 2.2 | 2.1 | 2.0 |
| Energy profits levy | 2.5 | 2.8 | 3.8 | 2.7 | 1.7 | 0.8 | 0.0 | 0.0 |
| Electricity generator levy | 0.7 | 0.0 | 0.6 | 0.2 | 0.0 | 0.0 | 0.0 | 0.0 |
| Other taxes | 13.0 | 13.6 | 15.9 | 16.6 | 17.6 | 17.8 | 18.1 | 18.3 |
| National Accounts taxes | 1,013 | 1,105 | 1,183 | 1,249 | 1,301 | 1,361 | 1,415 | 1,468 |
| Interest and dividends | 44.3 | 40.6 | 43.6 | 48.6 | 50.0 | 50.0 | 51.1 | 51.8 |
| Gross operating surplus | 78.9 | 82.9 | 86.3 | 91.2 | 94.6 | 98.2 | 101.6 | 105.4 |
| Other receipts | 2.5 | 3.1 | 3.2 | 3.5 | 3.6 | 3.6 | 3.7 | 3.7 |
| Current receipts | 1,139 | 1,231 | 1,316 | 1,392 | 1,449 | 1,513 | 1,571 | 1,629 |
| Memo: UK oil and gas revenues | 4.4 | 4.1 | 5.1 | 3.1 | 1.9 | 1.2 | 0.3 | 0.0 |
| Memo: nominal GDP, £bn (OBR Table A.3) | 2,934 | 3,070 | 3,180 | 3,291 | 3,414 | 3,543 | 3,673 | 3,802 |

| % of GDP (my calculation: £bn ÷ nominal GDP) | 2024-25 outturn | 2025-26 outturn | 2026-27 f | 2027-28 f | 2028-29 f | 2029-30 f | 2030-31 f | 2031-32 f |
|---|---|---|---|---|---|---|---|---|
| Income tax | 10.43 | 10.73 | 11.49 | 11.92 | 11.83 | 12.03 | 12.10 | 12.20 |
| National Insurance contributions | 5.84 | 6.66 | 6.74 | 6.71 | 6.70 | 6.79 | 6.79 | 6.78 |
| Value added tax | 5.91 | 5.87 | 5.86 | 5.96 | 5.99 | 6.02 | 6.03 | 6.04 |
| Corporation tax | 3.18 | 3.20 | 3.43 | 3.48 | 3.55 | 3.57 | 3.58 | 3.59 |
| Petroleum revenue tax | -0.01 | -0.01 | -0.01 | -0.01 | -0.01 | -0.01 | -0.01 | -0.01 |
| Fuel duties | 0.83 | 0.80 | 0.75 | 0.78 | 0.78 | 0.74 | 0.70 | 0.64 |
| Business rates | 1.09 | 1.09 | 1.10 | 1.12 | 1.12 | 1.16 | 1.15 | 1.13 |
| Council tax | 1.62 | 1.64 | 1.70 | 1.73 | 1.77 | 1.80 | 1.83 | 1.86 |
| VAT refunds | 1.00 | 0.99 | 0.98 | 1.00 | 0.98 | 0.96 | 0.96 | 0.95 |
| Capital gains tax | 0.47 | 0.79 | 0.81 | 0.89 | 0.95 | 0.97 | 1.03 | 1.09 |
| Inheritance tax | 0.28 | 0.28 | 0.29 | 0.33 | 0.36 | 0.38 | 0.39 | 0.40 |
| Property transaction taxes | 0.52 | 0.54 | 0.52 | 0.56 | 0.60 | 0.62 | 0.65 | 0.68 |
| Stamp taxes on shares | 0.15 | 0.15 | 0.16 | 0.16 | 0.16 | 0.16 | 0.16 | 0.16 |
| Tobacco duties | 0.27 | 0.24 | 0.23 | 0.22 | 0.21 | 0.19 | 0.18 | 0.17 |
| Alcohol duties | 0.43 | 0.40 | 0.40 | 0.40 | 0.39 | 0.39 | 0.38 | 0.37 |
| Air passenger duty | 0.14 | 0.15 | 0.15 | 0.16 | 0.16 | 0.16 | 0.17 | 0.17 |
| Insurance premium tax | 0.30 | 0.29 | 0.29 | 0.29 | 0.28 | 0.28 | 0.28 | 0.27 |
| Climate change levy | 0.06 | 0.06 | 0.06 | 0.05 | 0.04 | 0.04 | 0.04 | 0.04 |
| Bank levy | 0.04 | 0.05 | 0.05 | 0.05 | 0.05 | 0.05 | 0.04 | 0.04 |
| Bank surcharge | 0.03 | 0.04 | 0.05 | 0.07 | 0.05 | 0.04 | 0.04 | 0.04 |
| Apprenticeship levy | 0.14 | 0.14 | 0.14 | 0.15 | 0.14 | 0.14 | 0.14 | 0.14 |
| Digital services tax | 0.03 | 0.03 | 0.03 | 0.04 | 0.04 | 0.04 | 0.04 | 0.04 |
| Other HMRC taxes | 0.35 | 0.36 | 0.37 | 0.39 | 0.39 | 0.40 | 0.40 | 0.40 |
| Vehicle excise duties | 0.28 | 0.29 | 0.30 | 0.31 | 0.34 | 0.35 | 0.36 | 0.37 |
| Licence fee receipts | 0.13 | 0.13 | 0.12 | 0.12 | 0.11 | 0.11 | 0.11 | 0.10 |
| Environmental levies | 0.36 | 0.45 | 0.45 | 0.42 | 0.47 | 0.45 | 0.44 | 0.42 |
| Emissions trading scheme | 0.12 | 0.07 | 0.09 | 0.09 | 0.08 | 0.06 | 0.06 | 0.05 |
| Energy profits levy | 0.09 | 0.09 | 0.12 | 0.08 | 0.05 | 0.02 | 0.00 | 0.00 |
| Electricity generator levy | 0.02 | 0.00 | 0.02 | 0.01 | 0.00 | 0.00 | 0.00 | 0.00 |
| Other taxes | 0.44 | 0.44 | 0.50 | 0.50 | 0.52 | 0.50 | 0.49 | 0.48 |
| National Accounts taxes | 34.53 | 35.99 | 37.20 | 37.95 | 38.11 | 38.41 | 38.52 | 38.61 |
| Interest and dividends | 1.51 | 1.32 | 1.37 | 1.48 | 1.46 | 1.41 | 1.39 | 1.36 |
| Gross operating surplus | 2.69 | 2.70 | 2.71 | 2.77 | 2.77 | 2.77 | 2.77 | 2.77 |
| Other receipts | 0.09 | 0.10 | 0.10 | 0.11 | 0.11 | 0.10 | 0.10 | 0.10 |
| Current receipts | 38.82 | 40.10 | 41.38 | 42.30 | 42.44 | 42.70 | 42.77 | 42.85 |
| Memo: UK oil and gas revenues | 0.15 | 0.13 | 0.16 | 0.09 | 0.06 | 0.03 | 0.01 | 0.00 |

**Footnotes to Table A.5, quoted from the OBR table** ([Oct-26 EFO Table A.5](https://obr.uk/efo/economic-and-fiscal-outlook-october-2026/)):
- (1) Income tax includes PAYE, SA, tax on savings income and minor components such as repayments.
- (2) Corporation tax is the National Accounts measure and includes Pillar 2 taxes.
- (3) Council tax includes the high-value council tax surcharge.
- (4) Property transaction taxes = SDLT, devolved property transaction taxes (LBTT, LTT) and ATED.
- (5) APD includes Scottish air departure tax.
- (6) "Other HMRC taxes" = landfill tax and aggregates levy (ex devolved), betting and gaming duties, customs duties, diverted profits tax, soft drinks industry levy, residential property developer tax, the carbon border adjustment mechanism, vaping tax and plastic packaging tax.
- (7) Oil and gas = offshore CT + PRT + EPL.

**Cross-checks against the OBR's published % GDP.**
- My computed ratios reproduce the OBR's own [Table 4.1](https://obr.uk/efo/economic-and-fiscal-outlook-october-2026/#table-4.1) and [Table A.9](https://obr.uk/efo/economic-and-fiscal-outlook-october-2026/#table-a.9) to rounding.
- National Accounts taxes: 36.0 / 37.2 / 37.9 / 38.1 / 38.4 / 38.5 / 38.6%.
- Current receipts: 40.1 / 41.4 / 42.3 / 42.4 / 42.7 / 42.8 / 42.9% (2025-26 to 2031-32).
- The March 2026 EFO Table A.9 gives 2024-25 at 34.5% (NA taxes) and 38.8% (current receipts). — [OBR Mar-26 EFO Table A.9](https://obr.uk/efo/economic-and-fiscal-outlook-march-2026/)

**Table 1b. OBR Table 4.1, "Public sector receipts as a share of GDP" (Oct-26 EFO, per cent of GDP; 2025-26 outturn, rest forecast).** — [OBR Oct-26 EFO Table 4.1](https://obr.uk/efo/economic-and-fiscal-outlook-october-2026/#table-4.1)

| Group | 2025-26 | 2026-27 | 2027-28 | 2028-29 | 2029-30 | 2030-31 | 2031-32 |
|---|---|---|---|---|---|---|---|
| Income tax | 10.7 | 11.5 | 11.9 | 11.8 | 12.0 | 12.1 | 12.2 |
| NICs | 6.7 | 6.7 | 6.7 | 6.7 | 6.8 | 6.8 | 6.8 |
| VAT | 5.9 | 5.9 | 6.0 | 6.0 | 6.0 | 6.0 | 6.0 |
| Onshore CT (incl. Pillar 2) | 3.1 | 3.4 | 3.5 | 3.5 | 3.6 | 3.6 | 3.6 |
| Capital taxes (CGT, IHT, property transaction taxes, stamp taxes on shares) | 1.8 | 1.8 | 1.9 | 2.1 | 2.1 | 2.2 | 2.3 |
| Business rates | 1.1 | 1.1 | 1.1 | 1.1 | 1.2 | 1.1 | 1.1 |
| Fuel duties | 0.8 | 0.8 | 0.8 | 0.8 | 0.7 | 0.7 | 0.6 |
| Alcohol and tobacco duties | 0.6 | 0.6 | 0.6 | 0.6 | 0.6 | 0.6 | 0.5 |
| PSNB-neutral taxes (council tax, VAT refunds, EPR, CIL, most environmental levies) | 3.0 | 3.2 | 3.2 | 3.2 | 3.2 | 3.2 | 3.2 |
| Other taxes | 2.2 | 2.3 | 2.3 | 2.3 | 2.2 | 2.2 | 2.2 |
| **National Accounts taxes** | **36.0** | **37.2** | **37.9** | **38.1** | **38.4** | **38.5** | **38.6** |
| Interest and dividend receipts | 1.3 | 1.4 | 1.5 | 1.5 | 1.4 | 1.4 | 1.4 |
| Public sector depreciation (PSNB-neutral) | 2.4 | 2.5 | 2.5 | 2.5 | 2.5 | 2.5 | 2.5 |
| Other receipts | 0.4 | 0.4 | 0.4 | 0.3 | 0.3 | 0.3 | 0.3 |
| **Current receipts** | **40.1** | **41.4** | **42.3** | **42.4** | **42.7** | **42.8** | **42.9** |

**Table 1c. Lines bundled inside OBR aggregates, filled from HMRC cash outturn for 2025-26 (£bn, cash basis).** Source: HMRC `NS_Table.ods`, sheet **Receipts_Annually** (Table 2, £m, published 20 Nov 2026). — [HMRC NS_Table.ods](https://assets.publishing.service.gov.uk/media/6af706889be17c68c69ca800/NS_Table.ods); [collection page](https://www.gov.uk/government/statistics/hmrc-tax-and-nics-receipts-for-the-uk)

| HMRC cash line | 2023-24 | 2024-25 | 2025-26 |
|---|---|---|---|
| Soft Drinks Industry Levy | 0.338 | 0.327 | 0.354 |
| Plastic Packaging Tax | 0.270 | 0.253 | 0.256 |
| Landfill Tax (England & NI; Scotland/Wales devolved) | 0.489 | 0.486 | 0.623 |
| Aggregates Levy | 0.350 | 0.359 | 0.369 |
| Customs duties | 4.804 | 4.896 | 4.972 |
| Betting & Gaming | 3.389 | 3.616 | 3.831 |
| Diverted Profits Tax | 0.108 | 0.105 | 0.604 |
| Residential Property Developer Tax | 0.103 | 0.102 | 0.089 |
| Digital Services Tax | 0.678 | 0.808 | 0.944 |
| Bank Levy | 1.428 | 1.320 | 1.442 |
| Bank Surcharge | 1.446 | 0.974 | 1.170 |
| Energy Profits Levy | 3.587 | 2.857 | 2.564 |
| Electricity Generator Levy | 1.473 | 0.749 | 0.041 |
| Economic Crime Levy | 0.013 | 0.016 | 0.021 |
| Apprenticeship Levy | 3.841 | 4.100 | 4.391 |
| Climate Change Levy | 1.827 | 1.792 | 1.790 |
| Insurance Premium Tax | 8.146 | 8.883 | 9.037 |
| Air Passenger Duty | 3.811 | 4.125 | 4.618 |
| Stamp Duty Land Tax (UK-wide HMRC; excludes LBTT/LTT) | 11.614 | 13.883 | 15.159 |
| Stamp Duty on shares (SDRT + stamp duty) | 3.199 | 4.321 | 4.735 |
| ATED | 0.132 | 0.133 | 0.139 |
| Penalties | 1.168 | 0.826 | 0.996 |

**Small taxes and their forecasts from the Oct-26 EFO Chapter 4 text** — [OBR Oct-26 EFO, paras 4.37–4.51](https://obr.uk/efo/economic-and-fiscal-outlook-october-2026/):
- Vaping duty started in October 2026. It raises £0.2bn in 2026-27 and £0.7bn by 2031-32 (para 4.44).
- Betting and gaming raises £5bn in 2026-27, up 31% on 2025-26 because of the remote gambling rate rise announced at Budget 2025. It then grows about 3.4% a year to £6bn in 2031-32. The machine gaming rate rise announced in Budget 2026 adds about £0.1bn a year from 2027-28 (para 4.45).
- Environmental levies total £14bn in 2026-27 and rise to £16bn by 2031-32. The rise comes from capacity market and CfD forecasts plus about £1.1bn from Sizewell C RAB levy receipts. The total is £1.2bn a year lower than in March, mostly from lower CfD receipts after the Government decided to fund reductions in CfD levies on billpayers. Most environmental levy receipts are offset in spending, so they are PSNB-neutral (para 4.47).
- Carbon price support is abolished from April 2028, and the Low Carbon Contracts Company is funded to cut CfD levies. Together these cost about £0.4bn a year from 2027-28 (para 3.19 area).
- Council tax is £54bn in 2026-27 (+7%), rising to £70bn by 2031-32 (para 4.48).
- Home Office fees are £6bn in 2026-27 (para 4.49). These are not counted within National Accounts taxes in Table A.5.
- VAT refunds are £31bn in 2026-27, rising to £36bn in 2031-32. They are PSNB-neutral (para 4.46).
- Business rates are £35bn in 2026-27 (+4.5%). England's figure is £2bn lower than assumed in March (paras 4.41–4.42).
- Tobacco duty is £7bn in 2026-27 (−1%), falling to £6bn by 2031-32 (para 4.44). Alcohol duty is £13bn (+2.7%), rising to £14bn (para 4.43).
- Property transaction taxes are £17bn in 2026-27 (−0.6%) and £26bn in 2031-32. They are about £3.2bn below the March forecast in 2026-27 (paras 4.37–4.38).
- IHT is £9bn in 2026-27 (+7.2%) and £15bn in 2031-32. About one-sixth of IHT revenue by the end of the forecast comes from the pension and APR/BPR reforms (paras 4.39–4.40).
- Interest and dividends are £44bn in 2026-27 (+7.2%) (para 4.50).
- Gross operating surplus is £86bn in 2026-27 and £105bn in 2031-32. General government depreciation within it is £69bn, rising to £87bn (para 4.51).
- The cumulative cost of fuel duty freezes and the 5p cut from 2010-11 to 2027-28, against RPI indexation, is £139bn. Fuel duty rates were frozen for a further 10 months, to July 2027 (para 3.43).

**Revisions versus March 2026** (Oct-26 EFO [Table 4.2](https://obr.uk/efo/economic-and-fiscal-outlook-october-2026/#table-4.2) and [Table A.6](https://obr.uk/efo/economic-and-fiscal-outlook-october-2026/#table-a.6), £bn, 2026-27):
- Total current receipts +12.2; income tax and NICs +8.5; onshore CT +5.8; CGT +4.8.
- SDLT −3.2; VAT −2.3; business rates −2.0; environmental levies −1.6; EPL +2.1; EGL +0.6.
- By 2030-31, receipts are £20.0bn higher than in March.

**HMRC 2026-27 year to date (cash, provisional).** April–October 2026 HMRC receipts were **£546.6bn**, against £513.2bn for April–October 2025 (+6.5%). By tax:
- Income tax £188.2bn (vs £175.3bn)
- NICs £122.0bn (vs £114.4bn)
- VAT £110.7bn (vs £107.0bn)
- CT £57.2bn (vs £49.7bn)
- IHT £5.5bn (vs £5.2bn)
- Fuel duties £14.6bn (vs £14.4bn)

My sums from the monthly rows. — [HMRC NS_Table.ods, sheet Receipts_Monthly](https://assets.publishing.service.gov.uk/media/6af706889be17c68c69ca800/NS_Table.ods)

### Inferences
- **Not paid by households directly.** In the national accounts, "Total receipts" includes interest and dividends (£41bn in 2025-26) and gross operating surplus (£83bn, mostly notional depreciation). Together that is about £124bn, or 4.0% of GDP, of the 40.1%. For a "taxes" chart, use National Accounts taxes (£1,105bn, 36.0%), not current receipts.
- **Gap between OBR and HMRC totals.** The OBR's National Accounts taxes (£1,105bn) exceed HMRC's cash total (£937.8bn) by about £167bn in 2025-26. Most of this is non-HMRC taxes: council tax £50.4bn, business rates £33.6bn, VAT refunds £30.5bn (a grossing-up), environmental levies £13.7bn, VED £8.9bn, licence fee £3.9bn, UK ETS £2.1bn and other taxes £13.6bn. These sum to about £157bn. The rest is accrual and coverage differences. This is my arithmetic from Table 1, not an OBR reconciliation.
- **Shrinking-share lines.** Fuel duty falls from 0.80% to 0.64% of GDP and tobacco from 0.24% to 0.17% (2025-26 to 2031-32). Both give clean shrinking-share series. Capital gains tax (0.79% to 1.09%) and council tax (1.64% to 1.86%) rise faster than GDP.

### Gaps
- **Environmental levies split** (RO, CfD, FiT, Capacity Market, Warm Home Discount, ECO, Green Gas Levy, Sizewell C RAB) and the components of "Other HMRC taxes" by year (SDIL, PPT, landfill, aggregates, customs, RPDT, CBAM, vaping, betting & gaming, DPT) are only in the OBR's "Detailed forecast tables: receipts" (Table 2.x). That file is at `https://obr.uk/download/october-2026-economic-and-fiscal-outlook-detailed-forecast-tables-receipts/`, which returned OBR's "No Access" page. **Not obtained.** The only partial figures are the vaping, betting & gaming and environmental-levy totals above, from the EFO text.
- **CBAM** is not shown separately anywhere I could reach. It sits inside "Other HMRC taxes".
- **Stamp duty on shares** is shown (as "Stamp taxes on shares"). **SDLT on its own** is not separated from LBTT/LTT/ATED in the OBR table; HMRC cash SDLT for 2025-26 is £15.2bn.
- The Oct-26 EFO does not publish a revised 2024-25 column. The 2024-25 column is the March 2026 vintage and may have been revised since.

## 2. Tax-to-GDP and receipts-to-GDP, 1948-49 to 2031-32; the 37.2% previous record

### Takeaway
The OBR's National Accounts tax-to-GDP ratio reaches 37.2% in 2026-27 and is forecast to "surpass its historical high of 37.2 per cent in 2027-28" (37.9%). It then rises every year to a peak of 38.6% in 2031-32. The OBR text does not name the year of the 37.2% high. However, the OBR's own Chart 4.1 shows that the series' maximum before the forecast is its **first data point, 1948-49**, at about 37.2%. I could not download the OBR databank, so values before 2019-20 below are **digitised from the OBR chart image** (about ±0.2pp). They are not official numbers.

### Cited Findings
- The two passages from the Oct-26 EFO (Executive summary and Chapter 7): "The tax-to-GDP ratio is expected to surpass its historical high of 37.2 per cent in 2027-28 and to reach almost 6 per cent of GDP above the pre-pandemic level by 2031-32", and "...in 2027-28 and continue increasing in every year of the forecast." — [OBR Oct-26 EFO](https://obr.uk/efo/economic-and-fiscal-outlook-october-2026/)
- Para 4.1: the tax take rises "from 36.0 per cent of GDP in 2025-26 to 37.9 per cent of GDP in 2027-28, surpassing the previous historical high, before then rising more gradually to reach a peak of 38.6 per cent of GDP at the end of the forecast period… a 5.7 per cent of GDP increase on the pre-pandemic level of 32.9 per cent of GDP in 2019-20." — [OBR Oct-26 EFO para 4.1](https://obr.uk/efo/economic-and-fiscal-outlook-october-2026/)
- The alt text of Chart 4.1 ("National Accounts taxes as a share of GDP, 1948-49 to 2031-32") says: "Outturn falls from about 37% in 1948-49 to below 29% in the early 1960s, then fluctuates mostly between 29% and 35% before rising in the forecast to a historical high of about 39% by 2031-32." — [OBR Oct-26 EFO Chart 4.1](https://obr.uk/efo/economic-and-fiscal-outlook-october-2026/#chart-4.1); [chart image](https://obr.uk/docs/sodugn2q20l901oy19v1cz5e/efo2810/chart-4.1.svg)
- **Earlier vintages of the peak:**
  - Nov-25 EFO: "all-time high of 38.3 per cent of GDP in 2030-31", with 34.7% in 2024-25 (Table 4.1). — [OBR Nov-25 EFO](https://obr.uk/efo/economic-and-fiscal-outlook-november-2025/)
  - Mar-26 EFO: Table A.9 gives 38.5% in 2030-31 and 34.5% in 2024-25. The text calls the 2030-31 level "a historical high". — [OBR Mar-26 EFO](https://obr.uk/efo/economic-and-fiscal-outlook-march-2026/)

**Table 2. National Accounts taxes and current receipts, % of GDP.**
- **Status D** = digitised by me from the black outturn line in OBR Oct-26 Chart 4.1. The PNG is 3,993×1,962 px. I calibrated the y-axis from tick marks (27–40%, 129 px per pp) and the x-axis from category ticks (33.07 px per year). Validation: the right-hand panel digitised to within ±0.05pp of every published forecast value (e.g. 37.17 vs 37.2, 38.62 vs 38.6). The left panel is lower resolution and has sharp vertices, so treat its values as ±0.2–0.3pp.
- **Status P** = published number (source given).

| Year | NA taxes % GDP | Status | Current receipts % GDP | Source |
|---|---|---|---|---|
| 1948-49 | **37.2** (series maximum before the forecast) | D | — | Chart 4.1; matches the "historical high of 37.2 per cent" |
| 1950-51 | 36.0 | D | — | Chart 4.1 |
| 1955-56 | 29.8 | D | — | Chart 4.1 |
| 1960-61 | 27.9 (post-war low) | D | — | Chart 4.1 |
| 1965-66 | 30.6 | D | — | Chart 4.1 |
| 1969-70 | 35.1 (1960s–70s peak) | D | — | Chart 4.1 |
| 1970-71 | 33.7 | D | — | Chart 4.1 |
| 1975-76 | 33.3 | D | — | Chart 4.1 |
| 1980-81 | 32.3 | D | — | Chart 4.1 |
| 1981-82 | 33.8–34.0 (1980s peak) | D | — | Chart 4.1 |
| 1985-86 | 32.7 | D | — | Chart 4.1 |
| 1990-91 | 30.3 | D | — | Chart 4.1 |
| 1993-94 | 28.3 (1990s low) | D | — | Chart 4.1 |
| 1995-96 | 30.1 | D | — | Chart 4.1 |
| 2000-01 | 33.0 | D | — | Chart 4.1 |
| 2005-06 | 33.3 | D | — | Chart 4.1 |
| 2006-07 | 33.6 | D | — | Chart 4.1 |
| 2010-11 | 33.1 | D | — | Chart 4.1 |
| 2015-16 | 32.8 | D | — | Chart 4.1 |
| 2018-19 | 33.6 | D | — | Chart 4.1 |
| 2019-20 | **32.9** | P | — | Oct-26 EFO para 4.1 |
| 2020-21 | 33.8 | D | — | Chart 4.1 (right panel) |
| 2021-22 | 34.7 | D | — | Chart 4.1 (right panel) |
| 2022-23 | 35.3 | D | — | Chart 4.1 (right panel) |
| 2023-24 | 35.0 | D | — | Chart 4.1 (right panel) |
| 2024-25 | **34.5** | P (Mar-26 vintage; Nov-25 vintage gave 34.7) | **38.8** (Mar-26); 38.9 (Nov-25) | Mar-26 EFO Table A.9; Nov-25 EFO Table 4.1 |
| 2025-26 | **36.0** | P outturn (Oct-26) | **40.1** | Oct-26 EFO Tables 4.1/A.9 |
| 2026-27 | **37.2** | P forecast | **41.4** | Oct-26 EFO Tables 4.1/A.9 |
| 2027-28 | **37.9** | P forecast (new record) | **42.3** | same |
| 2028-29 | **38.1** | P forecast | **42.4** | same |
| 2029-30 | **38.4** | P forecast | **42.7** | same |
| 2030-31 | **38.5** | P forecast | **42.8** | same |
| 2031-32 | **38.6** | P forecast (peak) | **42.9** | same |

Full annual digitised series, 1948-49 to 2018-19 (D, ±0.2–0.3pp, from OBR Oct-26 Chart 4.1):
37.2, 36.9, 36.0, 34.9, 33.8, 31.9, 30.9, 29.8, 29.3, 28.9, 29.5, 28.5, 27.9, 29.6, 29.6, 28.7, 29.2, 30.6, 31.5, 32.6, 33.8, 35.1, 33.7, 32.0, 30.1, 30.1, 32.3, 33.3, 32.7, 31.6, 30.4, 31.2, 32.3, 33.8, 33.6, 33.0, 33.5, 32.7, 32.4, 31.6, 31.1, 30.6, 30.3, 30.1, 29.0, 28.3, 29.3, 30.1, 29.7, 31.0, 31.7, 32.5, 33.0, 32.2, 31.4, 32.2, 32.8, 33.3, 33.6, 33.4, 32.1, 32.3, 33.1, 33.3, 32.7, 32.6, 32.5, 32.8, 33.4, 33.3, 33.6
(These run in order from 1948-49 to 2018-19. Under my reading, 1969-70 is 35.1 and 1993-94 is 28.3.)

### Inferences
- **Claim 28 is CONFIRMED.** The OBR forecasts a 38.6% peak in 2031-32, on the National Accounts taxes measure. It is PARTLY RIGHT that "the previous record is 37.2%": the year is not stated in the text, but the OBR's chart shows it is **1948-49**, the first year of the series.
- Note that the 2026-27 forecast (37.2%) equals that record. That is why the OBR says the record is "surpassed" in 2027-28.
- On the digitised series, the post-1948 peaks before 2020 were 1969-70 (about 35.1%) and 1981-82 (about 34%).
- Do not mix the measures. Current receipts (about 40–43%) and National Accounts taxes (about 36–39%) differ by about 4pp. The "38.6%" and "42.9%" headlines are both correct for 2031-32.

### Gaps
- **The OBR Public Finances Databank (November 2026) and the Historical public finances database were not obtained.** `https://obr.uk/download/public-finances-databank-november-2026/` and `/download/historical-public-finances-database/` both returned OBR's "No Access" page. So:
  - official, unrounded annual values for 1948-49 to 2023-24 are missing (the values above are digitised);
  - values for 1946-47 and 1947-48 are missing (Chart 4.1 starts at 1948-49);
  - the **long current-receipts-to-GDP series** is missing (only 2024-25 onward is given above, from the EFO tables).
  
  Anyone with browser access should download the databank xlsx from https://obr.uk/data/ and replace the D rows.

## 3. HMRC 2025-26: reconcile VAT £179.9bn vs £186.9bn and check claim 14

### Takeaway
The two figures measure different things. **£179.9bn is VAT cash receipts** from the HMRC statistics. **£186.9bn is accrued net VAT revenue** in the HMRC Annual Report & Accounts Trust Statement: gross £302.6bn less £115.7bn repayable. The OBR's National Accounts VAT for 2025-26 is £180.3bn. Almost every tax-by-tax figure in claim 14 matches the **ARA accrued** Trust Statement exactly. But the claim's headline "total £937.8bn, up 9.2%" is the **cash** bulletin total; the matching ARA total is £966.4bn. **Claim 14 therefore mixes two bases: PARTLY RIGHT.**

### Cited Findings
- **The bulletin describes its own basis.** It is a cash measure: "Receipts are on a cash basis and so represent when a payment for a tax liability is received by HMRC… Receipts data… for 2025 to 2026 are now aligned to the HMRC annual report and accounts published on 9 July 2026. Differences between these two publications occur as the latter presents data on an accrued basis."
- **Bulletin key figures.** Released 21 Aug 2026; page updated 20 Nov 2026; next release early 2027.
  - Total £937.8bn, up 9.2%; 30.7% of GDP.
  - IT + CGT + NICs: £552.1bn, 59% of the total.
  - VAT: £179.9bn (5.9% of GDP), from £171.0bn in 2024-25.
  - Business taxes: £101.5bn.
  - Stamp taxes: £20.0bn.
  - Fuel: £24.6bn. Tobacco: £7.6bn. Alcohol: £12.4bn.
  - Environmental taxes: £3.0bn. APD: £4.6bn. IHT: £8.5bn.

  — [HMRC annual bulletin](https://www.gov.uk/government/statistics/hmrc-tax-and-nics-receipts-for-the-uk/hmrc-tax-receipts-and-national-insurance-contributions-for-the-uk-new-annual-bulletin)
- **HMRC ARA 2025-26 Trust Statement**, "Statement of Revenue, Other Income and Expenditure", year ended 31 March 2026 (£bn, accrued; 2024-25 restated in brackets):
  - Income Tax 338.2 (309.4), split into PAYE & other 274.9, SA 61.5 and Simple Assessment 1.8 (note 2.1).
  - VAT 186.9 (178.5): gross 302.6 less repayable 115.7 (note 2.2).
  - Corporation Tax 95.4 (89.7). CGT 25.2 (13.8). Hydrocarbon oils 24.9 (24.7).
  - Stamp taxes 19.7 (18.8): SDLT 14.8, SDRT 3.4, Stamp Duty 1.3, ATED 0.2 (note 2.6).
  - Alcohol 12.4 (12.8): wine/cider/perry 4.8, spirits 4.1, beer 3.5.
  - Other taxes and duties 53.5 (52.3). Note 2.8 itemises these: IPT 9.1, IHT 8.3, tobacco 7.4, customs 5.0, APD 4.5, apprenticeship levy 4.4, betting & gaming 3.9, EPL 2.6, CCL 1.8, bank levy 1.7, bank surcharge 1.2, DST 1.1, DPT 0.6, landfill 0.5, aggregates 0.4, SDIL 0.4, PPT 0.3, EGL 0.1, RPDT 0.1.
  - Total taxes and duties 756.2. NICs 202.2 (168.8). Student loan recoveries 5.0. Fines and penalties 3.0.
  - **Total revenue 966.4 (876.0).**

  — [HMRC ARA 2025-26 PDF, Trust Statement and notes 2.1–3.1](https://assets.publishing.service.gov.uk/media/6a4f66c406e7256c331df8a2/HMRC_annual_report_and_accounts_2025_to_2026.pdf)
- **HMRC cash, 2025-26** (NS_Table.ods, Receipts_Annually, £m):
  - Total 937,763; income tax 326,932 (PAYE 278,237; SA 54,071); CGT 24,310; NICs 200,829 (employer Class 1 143,903; employee 49,404; SA Class 2&4 2,617).
  - VAT 179,861; CT 95,105 (of which offshore 2,210); fuel 24,558; IHT 8,467.
  - SDLT 15,159; stamp duty shares 4,735; tobacco 7,567.
  - Spirits 4,069 + beer 3,461 + wine 4,609 + cider 296 = 12,435 alcohol.
  - IPT 9,037; APD 4,618.
  - 2024-25 total 858,648; 2023-24 total 828,584.

  — [HMRC NS_Table.ods](https://assets.publishing.service.gov.uk/media/6af706889be17c68c69ca800/NS_Table.ods)

**Table 3. Claim 14, item by item (2025-26, £bn)**

| Item | Claim 14 | ARA accrued | HMRC cash | OBR Oct-26 (NA basis) | Verdict |
|---|---|---|---|---|---|
| Income tax | 338.2 | 338.2 | 326.9 | 329.3 | Matches ARA (accrued) |
| NICs | 202.2 | 202.2 | 200.8 | 204.4 | Matches ARA |
| VAT | 186.9 | 186.9 (net of 115.7 repayments) | 179.9 | 180.3 | Matches ARA; the bulletin's 179.9 is cash |
| Corporation tax | 95.4 | 95.4 | 95.1 (incl. offshore) | 98.3 (incl. Pillar 2) | Matches ARA |
| CGT | 25.2 | 25.2 | 24.3 | 24.3 | Matches ARA |
| Fuel duty | 24.9 | 24.9 | 24.6 | 24.6 | Matches ARA |
| Stamp taxes | 19.7 | 19.7 | 20.0 | — | Matches ARA |
| SDLT | 14.8 | 14.8 | 15.2 | 16.6 (incl. LBTT/LTT/ATED) | Matches ARA |
| SDRT | 3.4 | 3.4 | 4.7 (SDRT + stamp duty on shares) | 4.7 | Matches ARA |
| Alcohol | 12.4 | 12.4 | 12.4 | 12.4 | Matches all |
| Tobacco | 7.4 | 7.4 | 7.6 | 7.5 | Matches ARA |
| Total, "£937.8bn up 9.2%" | 937.8 | **966.4** (+10.3% on 876.0, my calculation) | **937.8** (+9.2% on 858.6) | NA taxes 1,105 | Total and growth are the **cash** figures; the tax lines are **accrued**, so the bases are mixed |

- **Claim 4 (IPT about £9.1bn in 2025-26): PARTLY RIGHT.** The ARA accrued figure is £9.1bn; HMRC cash is £9.04bn; the OBR figure is £9.0bn.

### Inferences
- For a chart, use one basis throughout. HMRC cash (NS_Table) is published monthly and is the official statistics series. The ARA is accrued and includes student loan recoveries (£5.0bn) and fines (£3.0bn) in its £966.4bn. OBR National Accounts figures are needed for non-HMRC taxes.

### Gaps
- None material for 2025-26.

## 4. ONS Effects of taxes and benefits: £ per household by tax, by quintile

### Takeaway
The **FYE 2025 edition is not yet published**: the ONS release calendar gives **3 December 2026, 9:30am**, "This release is not yet published". The latest edition is **FYE 2024** (financial year 2023/24), published 25 September 2025. In FYE 2024 the average UK household paid **£15,743 in direct taxes and £7,363 in indirect taxes**, £23,106 in total. That is **33.6% of gross income** (£68,866).
- The poorest fifth paid 36.7% of gross income in all taxes and the richest fifth 36.2%.
- **Indirect taxes took 24.9% of the poorest fifth's disposable income**, against 10.5% for the richest fifth.

### Cited Findings
- **Release status.** The FYE 2025 release date is 3 December 2026 and it is not yet published. — [ONS release calendar](https://www.ons.gov.uk/releases/effectsoftaxesandbenefitsonukhouseholdincomefinancialyearending2025). The latest bulletin is FYE 2024, released 25 September 2025, with the next release "To be announced". — [ONS ETB latest](https://www.ons.gov.uk/peoplepopulationandcommunity/personalandhouseholdfinances/incomeandwealth/bulletins/theeffectsoftaxesandbenefitsonhouseholdincome/latest)
- **Source file:** *The Effects of Taxes and Benefits on Household Income, UK, 2023/24 – Reference Tables*, `etbreferencetablesfye202324final.xlsx`, dated 25 Sep 2025. Survey sources are the Household Finances Survey and the Living Costs and Food Survey. — [ONS ETB reference tables FYE 2024 (xlsx)](https://www.ons.gov.uk/file?uri=/peoplepopulationandcommunity/personalandhouseholdfinances/incomeandwealth/datasets/theeffectsoftaxesandbenefitsonhouseholdincomefinancialyearending2014/financialyearending2024/etbreferencetablesfye202324final.xlsx); [dataset page](https://www.ons.gov.uk/peoplepopulationandcommunity/personalandhouseholdfinances/incomeandwealth/datasets/theeffectsoftaxesandbenefitsonhouseholdincomefinancialyearending2014)

**Table 4a. ETB FYE 2024, Table 2a: average household taxes (£ per year, unequivalised), by equivalised household disposable income quintile, all individuals, UK, 2023/24.**
- Quintiles are of individuals ranked by equivalised disposable income; amounts are mean per household (notes 3 and 28).
- The ONS classes council tax as a **direct** tax. It classes VAT, duties, VED, TV licence, stamp duty, IPT and APD as **indirect taxes on final goods**. It treats employer NICs, business rates, part of fuel duty/VED and "other" as **indirect taxes on intermediate goods** passed through to households.

| Line | Bottom | 2nd | 3rd | 4th | Top | All |
|---|---|---|---|---|---|---|
| Households (thousands) | 5,875 | 5,902 | 5,559 | 5,298 | 5,806 | 28,440 |
| Gross income | 23,495 | 40,291 | 57,463 | 79,737 | 143,345 | 68,866 |
| **Direct taxes** | | | | | | |
| Income Tax | 1,674 | 3,162 | 5,857 | 10,333 | 31,949 | 10,595 |
| National Insurance contributions (employee + self-employed) | 652 | 1,564 | 2,837 | 4,527 | 6,698 | 3,256 |
| Student loan repayments | 34 | 62 | 84 | 221 | 390 | 158 |
| Council Tax and NI rates | 1,545 | 1,649 | 1,765 | 1,958 | 2,182 | 1,820 |
| less Council Tax benefit/rates rebates | −209 | −129 | −62 | −26 | −4 | −86 |
| **Total direct taxes** | **3,696** | **6,308** | **10,482** | **17,012** | **41,215** | **15,743** |
| Disposable income | 19,799 | 33,983 | 46,981 | 62,724 | 102,130 | 53,123 |
| **Indirect taxes on final goods and services** | | | | | | |
| VAT | 2,243 | 2,864 | 3,210 | 4,129 | 5,317 | 3,553 |
| Duty on tobacco | 204 | 360 | 288 | 305 | 232 | 278 |
| Duty on beer and cider | 77 | 90 | 107 | 138 | 222 | 127 |
| Duty on wines and spirits | 174 | 205 | 251 | 276 | 435 | 268 |
| Duty on hydrocarbon oils | 336 | 394 | 547 | 599 | 612 | 498 |
| Vehicle Excise Duty | 186 | 199 | 214 | 264 | 282 | 229 |
| Television licences | 59 | 60 | 62 | 63 | 68 | 62 |
| Stamp Duty on house purchase | .. | .. | .. | .. | 656 | 230 |
| Customs duties | 1 | 1 | 1 | 2 | 2 | 1 |
| Betting taxes | 69 | 79 | 139 | 107 | 99 | 98 |
| Insurance Premium Tax | 115 | 137 | 138 | 161 | 207 | 151 |
| Air Passenger Duty | 32 | 75 | 115 | 92 | 190 | 101 |
| Allwyn National Lottery Fund | 33 | 63 | 71 | 77 | 66 | 62 |
| Other | .. | .. | .. | .. | 56 | 44 |
| **Indirect taxes on intermediate goods and services** | | | | | | |
| Commercial and industrial rates | 238 | 256 | 283 | 318 | 406 | 300 |
| Employers' NICs | 655 | 703 | 779 | 874 | 1,116 | 825 |
| Duty on hydrocarbon oils | 105 | 113 | 125 | 140 | 179 | 132 |
| Vehicle Excise Duty | 28 | 30 | 34 | 38 | 48 | 36 |
| Other | 289 | 311 | 345 | 388 | 497 | 366 |
| **Total indirect taxes** | **4,929** | **6,072** | **6,856** | **8,268** | **10,688** | **7,363** |
| Post-tax income | 14,870 | 27,911 | 40,125 | 54,456 | 91,442 | 45,760 |
| Total benefits in kind (NHS, education etc.) | 21,434 | 16,169 | 15,433 | 12,648 | 10,857 | 15,308 |
| Final income | 36,304 | 44,080 | 55,558 | 67,104 | 102,299 | 61,068 |

".." = suppressed for low sample size (ONS). Check sums (my arithmetic): direct items sum to 15,743 for "All". Indirect items sum to 5,702 (final) + 1,659 (intermediate) = 7,361, against the published 7,363 (rounding).

**Table 4b. ETB FYE 2024, Table 8: taxes as % of gross income, disposable income and expenditure, by equivalised disposable income quintile (all individuals, 2023/24).**

| Measure | Bottom | 2nd | 3rd | 4th | Top | All |
|---|---|---|---|---|---|---|
| **% of gross income:** Direct taxes | 15.7 | 15.7 | 18.2 | 21.3 | 28.8 | 22.9 |
| – Income Tax | 7.1 | 7.8 | 10.2 | 13.0 | 22.3 | 15.4 |
| – NICs | 2.8 | 3.9 | 4.9 | 5.7 | 4.7 | 4.7 |
| – Council Tax and NI rates | 5.7 | 3.8 | 3.0 | 2.4 | 1.5 | 2.5 |
| Indirect taxes | 21.0 | 15.1 | 11.9 | 10.4 | 7.5 | 10.7 |
| – VAT | 9.6 | 7.1 | 5.6 | 5.2 | 3.7 | 5.2 |
| – Duty on alcohol | 1.1 | 0.7 | 0.6 | 0.5 | 0.5 | 0.6 |
| – Duty on tobacco | 0.9 | 0.9 | 0.5 | 0.4 | 0.2 | 0.4 |
| – Hydrocarbon oils + VED | 2.2 | 1.5 | 1.3 | 1.1 | 0.6 | 1.1 |
| – Other indirect | 7.3 | 4.9 | 3.9 | 3.2 | 2.5 | 3.5 |
| **All taxes, % of gross income** | **36.7** | **30.7** | **30.2** | **31.7** | **36.2** | **33.6** |
| **% of disposable income:** Indirect taxes | **24.9** | **17.9** | **14.6** | **13.2** | **10.5** | **13.9** |
| – VAT | 11.3 | 8.4 | 6.8 | 6.6 | 5.2 | 6.7 |
| – Alcohol | 1.3 | 0.9 | 0.8 | 0.7 | 0.6 | 0.7 |
| – Tobacco | 1.0 | 1.1 | 0.6 | 0.5 | 0.2 | 0.5 |
| – Hydrocarbon oils + VED | 2.6 | 1.7 | 1.6 | 1.4 | 0.9 | 1.4 |
| – Other indirect | 8.6 | 5.8 | 4.8 | 4.1 | 3.5 | 4.5 |
| **% of expenditure:** Indirect taxes | 16.5 | 17.4 | 17.2 | 16.6 | 15.4 | 16.4 |
| – VAT | 7.5 | 8.2 | 8.0 | 8.3 | 7.7 | 7.9 |

**Table 4c. ETB FYE 2024, Table 2b: decile summary (£ per household per year).**

| Decile | Bottom | 2nd | 3rd | 4th | 5th | 6th | 7th | 8th | 9th | Top | All |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Gross income | 17,938 | 29,053 | 36,591 | 43,991 | 53,140 | 61,786 | 72,812 | 86,662 | 101,710 | 184,980 | 68,866 |
| Income Tax | 1,783 | 1,565 | 2,603 | 3,721 | 5,265 | 6,450 | 8,944 | 11,721 | 15,609 | 48,289 | 10,595 |
| NICs | 493 | 812 | 1,362 | 1,766 | 2,580 | 3,094 | 3,865 | 5,188 | 5,595 | 7,802 | 3,256 |
| Council tax and NI rates | 1,544 | 1,546 | 1,612 | 1,685 | 1,747 | 1,784 | 1,915 | 2,002 | 2,070 | 2,293 | 1,820 |
| Total direct taxes | 3,640 | 3,753 | 5,483 | 7,133 | 9,595 | 11,369 | 14,846 | 19,179 | 23,742 | 58,688 | 15,743 |
| Disposable income | 14,298 | 25,300 | 31,109 | 36,858 | 43,545 | 50,417 | 57,966 | 67,482 | 77,968 | 126,292 | 53,123 |
| VAT | 2,217 | 2,270 | 3,073 | 2,655 | 2,994 | 3,426 | 3,621 | 4,637 | 4,747 | 5,887 | 3,553 |
| Employers' NICs (intermediate) | 670 | 639 | 728 | 679 | 717 | 841 | 782 | 966 | 1,017 | 1,214 | 825 |
| Total indirect taxes | 4,854 | 5,004 | 6,440 | 5,704 | 6,647 | 7,066 | 7,286 | 9,251 | 9,267 | 12,109 | 7,363 |
| Post-tax income | 9,444 | 20,296 | 24,669 | 31,154 | 36,898 | 43,351 | 50,680 | 58,231 | 68,701 | 114,183 | 45,760 |

- **ONS caveat (notes 5 and 6).** Direct taxes include lump-sum payments deferred from earlier years. This "can lead to high estimates of direct taxes paid for the lowest deciles or quintiles". That explains why the bottom decile's income tax (£1,783) exceeds the 2nd decile's (£1,565). Estimates from 2001/02 are adjusted for under-coverage of top earners (note 11). — [ONS ETB FYE 2024 xlsx, Notes tab](https://www.ons.gov.uk/file?uri=/peoplepopulationandcommunity/personalandhouseholdfinances/incomeandwealth/datasets/theeffectsoftaxesandbenefitsonhouseholdincomefinancialyearending2014/financialyearending2024/etbreferencetablesfye202324final.xlsx)
- **Bulletin context.** Income tax thresholds stayed at 2022 levels in FYE 2024, "creating fiscal drag". Wages and salaries rose 5.1% in nominal terms. — [ONS ETB FYE 2024 bulletin](https://www.ons.gov.uk/peoplepopulationandcommunity/personalandhouseholdfinances/incomeandwealth/bulletins/theeffectsoftaxesandbenefitsonhouseholdincome/latest)
- **Conflict with earlier notes.** Our earlier snippet-based note said direct taxes were "22.7% of gross income" in FYE 2024. ETB Table 8 gives **22.9%** for all individuals. Use 22.9% (the primary table).

### Inferences
- **"Where does the average household's money go" (FYE 2024, all households, £ per year), my grouping of Table 2a:**
  - Income tax 10,595; NICs 3,256; council tax (net) 1,734; student loans 158.
  - VAT 3,553; fuel duty 630 (498 final + 132 intermediate); VED 265 (229 + 36).
  - Alcohol 395 (127 + 268); tobacco 278; IPT 151; APD 101; TV licence 62; stamp duty on house purchase 230; betting 98; lottery 62.
  - Employers' NICs passed through 825; business rates passed through 300; other intermediate 366; other 45.
  - Total about £23,100, against gross income £68,866.
  - This is ONS's incidence allocation, not cash handed over by households.
- **Indirect taxes are regressive** relative to income. The bottom fifth pays 24.9% of disposable income against 10.5% for the top fifth, a ratio of about 2.4×. The ratio was about 2× (29.7% vs 14.6%) in FYE 2017 per our earlier notes. As a share of **expenditure**, indirect taxes are roughly flat (15.4–17.4%).

### Gaps
- **The FYE 2025 edition (due 3 Dec 2026)** was not available. Its tables should replace these figures once published.
- The ETB does not separately allocate environmental levies on energy bills, the RO/CfD costs or ETS. These sit within "Other" and intermediate taxes.

## 5. OBR fiscal-drag sensitivity (claim 3) and total yield of threshold freezes

### Takeaway
**Claim 3 is CONFIRMED** word for word in Oct-26 EFO para 4.14: about £7bn a year under frozen thresholds, about £2.5bn a year more than with CPI-indexed thresholds. The latest OBR estimate of the total yield of the personal tax threshold freezes is from the **November 2025 EFO, Box 3.3 Table A**: **£66.6bn (about £67bn, 1.8% of GDP) in 2030-31**. The March 2026 and October 2026 EFOs did not republish a total.

### Cited Findings
- **Para 4.14 (Oct-26 EFO):** "Budget 2025 extended the allowances and threshold freezes in income tax and NICs to April 2031… Using our standard ready reckoners, a 1 percentage point increase in nominal earnings and CPI would raise income tax and NICs receipts by an average of £7 billion a year under the current policy of frozen thresholds to April 2031. This is around £2.5 billion a year higher than if thresholds were increasing with CPI, reflecting the additional fiscal drag generated."
- **Footnote 41:** the estimate captures only the direct effect on IT (including SA) and NICs, excluding wider effects.
- **Labour supply:** the 2022-23 to 2030-31 freezes "could decrease labour supply by 215,000 in average-hours equivalent terms by 2030-31".

  — [OBR Oct-26 EFO para 4.14 and fn 41](https://obr.uk/efo/economic-and-fiscal-outlook-october-2026/)
- **Nov-25 EFO, Box 3.3 Table A, "Latest yield of tax threshold measures"** (£bn, higher taxes shown as positive):

| | 2022-23 | 2023-24 | 2024-25 | 2025-26 | 2026-27 | 2027-28 | 2028-29 | 2029-30 | 2030-31 |
|---|---|---|---|---|---|---|---|---|---|
| Existing threshold changes, total | −4.1 | 11.4 | 27.2 | 32.7 | 42.6 | 49.2 | 50.9 | 52.3 | 53.8 |
| – Income tax (basic, higher, additional) | 3.0 | 13.8 | 24.4 | 28.4 | 35.2 | 39.8 | 41.5 | 42.6 | 43.9 |
| – Employer NICs | 0.0 | 3.5 | 6.2 | 7.0 | 8.7 | 9.8 | 9.9 | 10.2 | 10.5 |
| – Employee NICs | −7.1 | −5.9 | −3.4 | −2.8 | −1.3 | −0.5 | −0.5 | −0.5 | −0.6 |
| Nov 2025 measures (extension to 2030-31) | | | | | | | 3.5 | 8.0 | 12.7 |
| **Total** | **−4.1** | **11.4** | **27.2** | **32.7** | **42.6** | **49.2** | **54.3** | **60.3** | **66.6** |

  — [OBR Nov-25 EFO, Box 3.3 Table A](https://obr.uk/efo/economic-and-fiscal-outlook-november-2025/)
- **Box 3.3 text:**
  - "the overall impact of the freezing of all allowances and thresholds on receipts is estimated to be £67 billion (1.8 per cent of GDP), of which the freezes announced at this Budget contribute £13 billion in 2030-31";
  - frozen thresholds are "responsible for almost three-fifths of the 3.1 per cent of GDP increase in taxes from 2022-23 to 2030-31";
  - income tax freezes yield "£56 billion in 2030-31" (basic, higher and additional rates, existing plus new);
  - the employer NICs secondary threshold freeze yields "around £11 billion in 2030-31";
  - the share of taxpayers at the higher or additional rate rises from 15% in 2021-22 to 24% in 2030-31.

  The analysis counts freezes from 2022-23 only. — [OBR Nov-25 EFO Box 3.3](https://obr.uk/efo/economic-and-fiscal-outlook-november-2025/)
- **Table 3.3 (Nov-25 EFO):** the costing of the Budget 2025 extension is £3.3bn in 2028-29, £7.6bn in 2029-30 and £12.1bn in 2030-31 (post-behavioural; the forecast used £3.1bn, £7.2bn and £11.6bn). — [OBR Nov-25 EFO Table 3.3](https://obr.uk/efo/economic-and-fiscal-outlook-november-2025/)
- **Mar-26 EFO:** updated modelling of state pensioners raised the number brought into tax by 600,000 in 2026-27 and 1 million in 2030-31. It added only £0.1bn to the yield of the November 2025 measures in 2030-31. — [OBR Mar-26 EFO](https://obr.uk/efo/economic-and-fiscal-outlook-march-2026/)

### Inferences
- Nominal earnings and CPI in the Oct-26 forecast are higher than in Nov-25 (the deflator is about 1pp higher cumulatively). So the true current yield of the freezes is likely **above** £67bn in 2030-31. The OBR has not published an updated figure, so do not chart one.

### Gaps
- There is no Oct-26 vintage of the total threshold-freeze yield. I searched the full EFO text for "freez…" near £ figures and found none.
